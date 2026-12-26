import { useState, useCallback } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (error) {
      console.error("Could not read localStorage:", error);
      return initialValue;
    }
  });

  const updateValue = useCallback((nextValue) => {
    setValue((current) => {
      const valueToStore = typeof nextValue === "function" ? nextValue(current) : nextValue;
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error("Could not write localStorage:", error);
      }
      return valueToStore;
    });
  }, [key]);

  return [value, updateValue];
}
