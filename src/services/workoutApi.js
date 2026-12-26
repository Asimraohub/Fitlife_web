const API_BASE = "http://localhost:5000/api";
const API_URL = `${API_BASE}/workouts`;
const SAVED_URL = `${API_BASE}/saved`;

const categoryImages = {
  Strength: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  Cardio: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=80",
  Yoga: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80",
  Core: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=900&q=80",
  "Full Body": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
};

const defaultImage =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80";

export function formatWorkout(workout) {
  if (!workout) return null;
  const duration = Number(workout.duration) || 20;
  const difficulty = workout.difficulty || workout.level || "Beginner";
  return {
    ...workout,
    id: workout._id || workout.id,
    difficulty,
    level: workout.level || difficulty,
    calories:
      workout.calories !== undefined && workout.calories !== null && workout.calories !== ""
        ? Number(workout.calories)
        : Math.round(duration * 8),
    image: workout.image?.trim()
      ? workout.image.trim()
      : categoryImages[workout.category] || defaultImage,
    exercises: Array.isArray(workout.exercises) ? workout.exercises : [],
  };
}

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token
    ? {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    : { "Content-Type": "application/json" };
}

// READ: Get all workouts from MongoDB
export async function getWorkouts() {
  const response = await fetch(API_URL);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load workouts");
  }

  return Array.isArray(data) ? data.map(formatWorkout) : [];
}

// READ: Get single workout from MongoDB
export async function getWorkoutById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Workout not found");
  }

  return formatWorkout(data);
}

// CREATE: Add new workout to MongoDB
export async function addWorkout(workout) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(workout),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add workout");
  }

  return formatWorkout(data);
}

// UPDATE: Edit existing workout in MongoDB
export async function updateWorkout(id, workout) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(workout),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update workout");
  }

  return formatWorkout(data);
}

// DELETE: Remove workout from MongoDB
export async function deleteWorkout(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete workout");
  }

  return data;
}

// SAVED: Get saved workout IDs for logged-in user from MongoDB
export async function getSavedWorkoutIds() {
  const response = await fetch(SAVED_URL, {
    headers: getAuthHeaders(),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load saved workouts");
  }

  return Array.isArray(data.savedIds) ? data.savedIds : [];
}

// SAVED: Toggle a saved workout ID in MongoDB for logged-in user
export async function toggleSavedWorkout(workoutId) {
  const response = await fetch(`${SAVED_URL}/toggle`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ workoutId }),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update saved workout");
  }

  return Array.isArray(data.savedIds) ? data.savedIds : [];
}
