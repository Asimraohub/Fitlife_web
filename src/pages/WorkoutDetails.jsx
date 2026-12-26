import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Clock,
  Flame,
  Heart,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert
} from "lucide-react";
import { workouts as staticWorkouts } from "../data/data";
import { useSaved } from "../context/SavedContext";
import { getWorkoutById } from "../services/workoutApi";
import TiltCard from "../components/TiltCard";
import WorkoutCard from "../components/WorkoutCard";

export default function WorkoutDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useSaved();

  const staticMatch = staticWorkouts.find((item) => item.id === id) || null;
  const [workout, setWorkout] = useState(staticMatch);
  const [loading, setLoading] = useState(!staticMatch);

  const [completed, setCompleted] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(staticMatch ? staticMatch.duration * 60 : 0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let active = true;
    const local = staticWorkouts.find((item) => item.id === id) || null;

    setCompleted([]);
    setRunning(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (local) {
      setWorkout(local);
      setSecondsLeft(local.duration * 60);
      setLoading(false);
      return;
    }

    setLoading(true);
    getWorkoutById(id)
      .then((dbWorkout) => {
        if (!active) return;
        setWorkout(dbWorkout);
        setSecondsLeft((dbWorkout?.duration || 20) * 60);
      })
      .catch(() => {
        if (!active) return;
        setWorkout(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const totalSeconds = workout ? workout.duration * 60 : 0;

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, secondsLeft]);

  if (loading) {
    return (
      <section className="section container">
        <div className="empty-state">
          <h3>Loading workout...</h3>
          <p>Fetching details from MongoDB.</p>
        </div>
      </section>
    );
  }

  if (!workout) {
    return (
      <section className="section container">
        <div className="empty-state">
          <h2>Workout not found</h2>
          <p>We could not find that workout routine in your library.</p>
          <button
            type="button"
            className="button button-primary"
            onClick={() => navigate("/workouts")}
          >
            Back to Workouts
          </button>
        </div>
      </section>
    );
  }

  const exercises = Array.isArray(workout.exercises) ? workout.exercises : [];

  const toggleExercise = (exercise) => {
    setCompleted((curr) =>
      curr.includes(exercise) ? curr.filter((e) => e !== exercise) : [...curr, exercise]
    );
  };

  const progress = exercises.length
    ? Math.round((completed.length / exercises.length) * 100)
    : 0;
  const timerProgress = totalSeconds ? (totalSeconds - secondsLeft) / totalSeconds : 0;
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - timerProgress);

  const saved = isSaved(workout.id);
  const related = staticWorkouts
    .filter((item) => item.id !== workout.id)
    .sort((a, b) => (b.category === workout.category ? 1 : 0) - (a.category === workout.category ? 1 : 0))
    .slice(0, 3);

  return (
    <section className="section container details-page">
      <button type="button" className="back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        <span>Back</span>
      </button>

      <div className="details-layout">
        <div className="details-visual-col">
          <TiltCard maxTilt={7}>
            <div className="details-image">
              <img src={workout.image} alt={workout.title} />
              <div className="details-image-shade" />
              <span className="category-tag">{workout.category}</span>
              <span className="level-chip">{workout.level || workout.difficulty}</span>
            </div>
          </TiltCard>

          <div className="timer-card">
            <div className="timer-ring-wrap">
              <svg className="timer-svg" viewBox="0 0 68 68">
                <circle
                  cx="34"
                  cy="34"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.09)"
                  strokeWidth="5"
                />
                <circle
                  cx="34"
                  cy="34"
                  r={radius}
                  fill="none"
                  stroke="#b7f34a"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: "stroke-dashoffset 0.35s linear" }}
                />
              </svg>
              <div className="timer-display">
                <strong>
                  {mins}:{secs}
                </strong>
                <span>{running ? "Session active" : secondsLeft === 0 ? "Completed!" : "Session timer"}</span>
              </div>
            </div>

            <div className="timer-controls">
              <button
                type="button"
                className="timer-btn primary"
                aria-label={running ? "Pause timer" : "Start timer"}
                onClick={() => {
                  if (secondsLeft === 0) {
                    setSecondsLeft(totalSeconds);
                    setRunning(true);
                  } else {
                    setRunning((r) => !r);
                  }
                }}
              >
                {running ? <Pause size={17} /> : <Play size={17} style={{ marginLeft: 2 }} />}
              </button>
              <button
                type="button"
                className="timer-btn"
                aria-label="Reset timer"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(totalSeconds);
                }}
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
        </div>

        <motion.div
          className="details-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            WORKOUT DETAILS
          </span>
          <h1>{workout.title}</h1>
          <p className="details-description">{workout.description}</p>

          <div className="detail-stats">
            <div className="detail-stat-box">
              <Clock size={18} />
              <strong>{workout.duration}</strong>
              <span>Minutes</span>
            </div>
            <div className="detail-stat-box">
              <Flame size={18} />
              <strong>{workout.calories}</strong>
              <span>Approx. kcal</span>
            </div>
            <div className="detail-stat-box">
              <Award size={18} />
              <strong>{workout.level || workout.difficulty}</strong>
              <span>Intensity</span>
            </div>
          </div>

          {exercises.length > 0 && (
            <>
              <div className="plan-header">
                <h3>Workout plan</h3>
                <span className="plan-progress-label">
                  {completed.length}/{exercises.length} done ({progress}%)
                </span>
              </div>

              <div className="progress-track">
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                />
              </div>

              <ol className="exercise-list">
                {exercises.map((exercise, index) => {
                  const done = completed.includes(exercise);
                  return (
                    <li key={`${exercise}-${index}`}>
                      <button
                        type="button"
                        className={`exercise-item ${done ? "done" : ""}`}
                        onClick={() => toggleExercise(exercise)}
                      >
                        <span className="exercise-check">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span className="exercise-name">{exercise}</span>
                        <span className="exercise-num">{String(index + 1).padStart(2, "0")}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </>
          )}

          <div className="details-actions">
            <button
              type="button"
              className={`button ${saved ? "button-dark" : "button-primary"}`}
              onClick={() => toggleSaved(workout.id)}
            >
              <Heart size={16} fill={saved ? "currentColor" : "none"} />
              <span>{saved ? "Remove from saved" : "Save this workout"}</span>
            </button>
            <Link className="text-link" to="/workouts">
              <span>Explore more</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <p className="safety-note">
            <ShieldAlert size={15} style={{ flexShrink: 0, color: "var(--lime)" }} />
            <span>Train at your own pace. Warm up first and stop immediately if you feel pain.</span>
          </p>
        </motion.div>
      </div>

      <div className="related-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              KEEP GOING
            </span>
            <h2>
              More to <em>try</em>
            </h2>
          </div>
          <Link className="text-link" to="/workouts">
            <span>All workouts</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="workout-grid">
          {related.map((item) => (
            <WorkoutCard
              key={item.id}
              workout={item}
              saved={isSaved(item.id)}
              onToggleSave={toggleSaved}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
