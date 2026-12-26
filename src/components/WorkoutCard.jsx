import { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Flame, Heart } from "lucide-react";
import TiltCard from "./TiltCard";

function WorkoutCard({ workout, saved, onToggleSave }) {
  return (
    <TiltCard maxTilt={8}>
      <article className="workout-card">
        <div className="card-image-wrap">
          <img
            className="card-image"
            src={workout.image}
            alt={`${workout.title} workout`}
            loading="lazy"
          />
          <div className="card-image-overlay" />
          <span className="category-tag">{workout.category}</span>
          <span className="level-chip">{workout.level}</span>
          <button
            type="button"
            className={`save-icon ${saved ? "is-saved" : ""}`}
            onClick={() => onToggleSave(workout.id)}
            aria-label={saved ? "Remove from saved" : "Save workout"}
            title={saved ? "Remove from saved" : "Save workout"}
          >
            <Heart size={16} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="card-body">
          <div className="card-meta">
            <span>
              <Clock size={13} /> {workout.duration} min
            </span>
            <span>{workout.exercises.length} exercises</span>
          </div>

          <h3>{workout.title}</h3>
          <p>{workout.description}</p>

          <div className="card-bottom">
            <span className="calories">
              <Flame size={16} style={{ color: "var(--lime)", marginRight: 2 }} />
              {workout.calories} <small>kcal</small>
            </span>
            <span style={{ fontSize: 11.5, color: "var(--muted)" }}>Est. burn</span>
          </div>

          <div className="card-actions-row">
            <Link className="card-view-btn" to={`/details/${workout.id}`}>
              <span>View workout</span>
              <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              className={`save-button ${saved ? "saved" : ""}`}
              onClick={() => onToggleSave(workout.id)}
            >
              <Heart size={14} fill={saved ? "currentColor" : "none"} />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export default memo(WorkoutCard);
