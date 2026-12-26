import { createContext, useContext, useCallback, useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { getSavedWorkoutIds, toggleSavedWorkout } from "../services/workoutApi";

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useLocalStorage("fitlife-saved-workouts", []);
  const [syncing, setSyncing] = useState(false);

  // Sync saved workout IDs from MongoDB whenever the user has a token
  const refreshSaved = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      setSyncing(true);
      const dbIds = await getSavedWorkoutIds();
      setSavedIds(dbIds);
    } catch (error) {
      console.warn("Could not sync saved workouts from MongoDB:", error.message);
    } finally {
      setSyncing(false);
    }
  }, [setSavedIds]);

  useEffect(() => {
    refreshSaved();
  }, [refreshSaved]);

  const toggleSaved = useCallback(
    async (id) => {
      const targetId = String(id);
      const token = localStorage.getItem("token");

      // Optimistic local update
      setSavedIds((current) =>
        current.includes(targetId)
          ? current.filter((savedId) => savedId !== targetId)
          : [...current, targetId]
      );

      if (!token) return;

      try {
        const dbIds = await toggleSavedWorkout(targetId);
        setSavedIds(dbIds);
      } catch (error) {
        console.warn("Could not persist saved workout to MongoDB:", error.message);
      }
    },
    [setSavedIds]
  );

  const isSaved = useCallback((id) => savedIds.includes(String(id)), [savedIds]);

  return (
    <SavedContext.Provider value={{ savedIds, toggleSaved, isSaved, refreshSaved, syncing }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const context = useContext(SavedContext);
  if (!context) throw new Error("useSaved must be used inside SavedProvider");
  return context;
}
