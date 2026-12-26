import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Flame, Heart } from "lucide-react";
import WorkoutCard from "../components/WorkoutCard";
import { workouts as staticWorkouts } from "../data/data";
import { getWorkouts } from "../services/workoutApi";
import { useSaved } from "../context/SavedContext";

export default function Saved() {
  const { savedIds, isSaved, toggleSaved } = useSaved();
  const [dbWorkouts, setDbWorkouts] = useState([]);

  useEffect(() => {
    let active = true;
    getWorkouts()
      .then((data) => {
        if (active) setDbWorkouts(data);
      })
      .catch(() => {
        // Fallback silently to static workouts if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Merge MongoDB workouts and built-in workouts uniquely by id
  const byId = new Map();
  staticWorkouts.forEach((w) => byId.set(String(w.id), w));
  dbWorkouts.forEach((w) => byId.set(String(w.id), w));

  const savedWorkouts = savedIds
    .map((id) => byId.get(String(id)))
    .filter(Boolean);

  const totalMinutes = savedWorkouts.reduce((sum, w) => sum + (Number(w.duration) || 0), 0);
  const totalCalories = savedWorkouts.reduce((sum, w) => sum + (Number(w.calories) || 0), 0);

  return (
    <section className="section container saved-page">
      <div className="page-intro">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          YOUR PERSONAL COLLECTION
        </span>
        <h1>
          Saved <em>workouts.</em>
        </h1>
        <p>Keep your favourite routines saved securely in your MongoDB account.</p>
      </div>

      {savedWorkouts.length > 0 && (
        <div className="saved-summary-grid">
          <div className="saved-summary-card">
            <div className="saved-summary-icon">
              <Heart size={20} fill="currentColor" />
            </div>
            <div>
              <strong>{savedWorkouts.length}</strong>
              <span>Saved routines</span>
            </div>
          </div>
          <div className="saved-summary-card">
            <div className="saved-summary-icon">
              <Clock size={20} />
            </div>
            <div>
              <strong>{totalMinutes} min</strong>
              <span>Total training time</span>
            </div>
          </div>
          <div className="saved-summary-card">
            <div className="saved-summary-icon">
              <Flame size={20} />
            </div>
            <div>
              <strong>{totalCalories} kcal</strong>
              <span>Estimated burn</span>
            </div>
          </div>
        </div>
      )}

      <div className="results-row">
        <span>
          <strong>{savedWorkouts.length}</strong>{" "}
          {savedWorkouts.length === 1 ? "saved workout" : "saved workouts"}
        </span>
        <span>Synced with MongoDB database</span>
      </div>

      {savedWorkouts.length ? (
        <motion.div layout className="workout-grid">
          <AnimatePresence mode="popLayout">
            {savedWorkouts.map((workout) => (
              <motion.div
                key={workout.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.28 }}
              >
                <WorkoutCard
                  workout={workout}
                  saved={isSaved(workout.id)}
                  onToggleSave={toggleSaved}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon-wrap">
            <Heart size={28} />
          </div>
          <h3>Your list is waiting</h3>
          <p>Save any workout from the Workouts or Home page and it will be stored right in your database account.</p>
          <Link className="button button-primary" to="/workouts">
            <span>Browse workouts</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </section>
  );
}
