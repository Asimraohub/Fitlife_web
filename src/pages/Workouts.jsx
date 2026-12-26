import {
  useMemo,
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";

import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowUpRight,
  Search,
  X,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import WorkoutCard from "../components/WorkoutCard";
import { useSaved } from "../context/SavedContext";

import {
  getWorkouts,
  addWorkout,
  updateWorkout,
  deleteWorkout,
} from "../services/workoutApi";

import "../style/WorkoutManager.css";

const categories = [
  "All",
  "Strength",
  "Cardio",
  "Yoga",
  "Core",
  "Full Body",
];

const emptyForm = {
  title: "",
  category: "Strength",
  duration: "",
  difficulty: "Beginner",
  description: "",
  exercises: "",
};

export default function Workouts() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get("category");
  const validInitial = categories.includes(initialCat)
    ? initialCat
    : "All";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(validInitial);

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const searchRef = useRef(null);
  const { isSaved, toggleSaved } = useSaved();

  // READ: Load workouts from MongoDB
  const loadWorkouts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getWorkouts();
      setWorkouts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWorkouts();
  }, [loadWorkouts]);

  useEffect(() => {
    const paramCat = searchParams.get("category");

    if (paramCat && categories.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const handleSelectCategory = (item) => {
    setCategory(item);

    if (item === "All") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams(
        { category: item },
        { replace: true }
      );
    }
  };

  const filteredWorkouts = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return workouts.filter((workout) => {
      const matchesSearch =
        workout.title.toLowerCase().includes(searchText) ||
        workout.category.toLowerCase().includes(searchText) ||
        workout.description.toLowerCase().includes(searchText) ||
        workout.exercises.some((exercise) =>
          exercise.toLowerCase().includes(searchText)
        );

      const matchesCategory =
        category === "All" ||
        workout.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category, workouts]);

  const handleToggleSave = useCallback(
    (id) => toggleSaved(id),
    [toggleSaved]
  );

  // Form input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Open Add form
  const handleAddNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setError("");
    setShowForm(true);
  };

  // Open Edit form
  const handleEdit = (workout) => {
    setEditingId(workout.id);

    setForm({
      title: workout.title,
      category: workout.category,
      duration: workout.duration,
      difficulty: workout.difficulty,
      description: workout.description,
      exercises: workout.exercises.join(", "),
    });

    setMessage("");
    setError("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // CREATE and UPDATE
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    const workoutData = {
      title: form.title.trim(),
      category: form.category,
      duration: Number(form.duration),
      difficulty: form.difficulty,
      description: form.description.trim(),
      exercises: form.exercises
        .split(",")
        .map((exercise) => exercise.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await updateWorkout(editingId, workoutData);
        setMessage("Workout updated successfully!");
      } else {
        await addWorkout(workoutData);
        setMessage("Workout added successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);

      await loadWorkouts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this workout?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteWorkout(id);

      setMessage("Workout deleted successfully!");

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
        setShowForm(false);
      }

      await loadWorkouts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="section container list-page">

      {/* Page heading */}

      <div className="page-intro">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          TRAIN YOUR WAY
        </span>

        <h1>
          Find your <em>workout.</em>
        </h1>

        <p>
          Choose a routine that fits your goals,
          your schedule, and your energy today.
        </p>

        <button
          type="button"
          className="manager-primary"
          onClick={handleAddNew}
        >
          <Plus size={19} />
          Add Workout
        </button>
      </div>

      {/* Success and error messages */}

      {message && (
        <div className="manager-success">
          {message}
        </div>
      )}

      {error && (
        <div className="manager-error">
          {error}
        </div>
      )}

      {/* ADD / UPDATE FORM */}

      {showForm && (
        <motion.div
          className="manager-form"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="manager-form-heading">
            <h2>
              {editingId ? "Update Workout" : "Add New Workout"}
            </h2>

            <button
              type="button"
              className="manager-icon"
              onClick={() => setShowForm(false)}
            >
              <X size={22} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <label>Workout Name</label>

            <input
              name="title"
              placeholder="e.g. Push Ups"
              value={form.title}
              onChange={handleChange}
              required
            />

            <label>Category</label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {categories
                .filter((item) => item !== "All")
                .map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>

            <label>Duration (minutes)</label>

            <input
              type="number"
              name="duration"
              placeholder="e.g. 20"
              value={form.duration}
              onChange={handleChange}
              min="1"
              required
            />

            <label>Difficulty</label>

            <select
              name="difficulty"
              value={form.difficulty}
              onChange={handleChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <label>Description</label>

            <textarea
              name="description"
              placeholder="Enter workout description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              required
            />

            <label>Exercises (separate with commas)</label>

            <input
              name="exercises"
              placeholder="Push ups, Squats, Plank"
              value={form.exercises}
              onChange={handleChange}
            />

            <div className="manager-form-actions">
              <button
                type="submit"
                className="manager-primary"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Workout"
                  : "Save Workout"}
              </button>

              <button
                type="button"
                className="manager-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Existing search and filters */}

      <motion.div
        className="filter-panel"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="search-area">
          <label htmlFor="workout-search">
            Search workouts or exercises
          </label>

          <div className="search-box">
            <span className="search-box-icon">
              <Search size={18} />
            </span>

            <input
              id="workout-search"
              ref={searchRef}
              type="search"
              placeholder="Try cardio, yoga, squats..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch("")}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="focus-button"
            onClick={() => searchRef.current?.focus()}
          >
            <span>Jump to search</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="category-area">
          <span className="filter-label">
            Category
          </span>

          <div className="category-options">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`category-button ${
                  category === item ? "selected" : ""
                }`}
                onClick={() => handleSelectCategory(item)}
              >
                {category === item && (
                  <motion.span
                    layoutId="category-pill-bg"
                    className="category-pill-active"
                  />
                )}

                <span>{item}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Results */}

      <div className="results-row">
        <span>
          <strong>{filteredWorkouts.length}</strong>
          {" "}workouts found
        </span>

        <span>Live MongoDB data</span>
      </div>

      {loading ? (
        <div className="empty-state">
          <h3>Loading workouts...</h3>
          <p>Fetching data from MongoDB.</p>
        </div>
      ) : error && workouts.length === 0 ? (
        <div className="empty-state">
          <h3>Unable to load workouts</h3>
          <p>Check your backend connection.</p>

          <button
            className="manager-primary"
            onClick={loadWorkouts}
          >
            Try Again
          </button>
        </div>
      ) : filteredWorkouts.length > 0 ? (
        <motion.div layout className="workout-grid">
          <AnimatePresence mode="popLayout">
            {filteredWorkouts.map((workout, index) => (
              <motion.div
                key={workout.id}
                layout
                initial={{
                  opacity: 0,
                  scale: 0.94,
                  y: 16,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.92,
                }}
                transition={{
                  duration: 0.32,
                  delay: index * 0.03,
                }}
              >
                <WorkoutCard
                  workout={workout}
                  saved={isSaved(workout.id)}
                  onToggleSave={handleToggleSave}
                />

                {/* CRUD buttons */}

                <div className="manager-card-actions">
                  <button
                    type="button"
                    className="manager-edit"
                    onClick={() => handleEdit(workout)}
                  >
                    <Pencil size={17} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="manager-delete"
                    onClick={() => handleDelete(workout.id)}
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon-wrap">
            <Search size={28} />
          </div>

          <h3>No workouts found</h3>

          <p>
            Add your first workout or change the filters.
          </p>

          <button
            type="button"
            className="manager-primary"
            onClick={handleAddNew}
          >
            <Plus size={18} />
            Add Workout
          </button>
        </div>
      )}
    </section>
  );
}