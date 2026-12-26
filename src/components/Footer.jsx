import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link to="/" className="footer-brand">
          <span className="brand-mark">F</span>
          <span>
            FitLife<span className="brand-dot">.</span>
          </span>
        </Link>

        <div className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/workouts">Workouts</Link>
          <Link to="/saved">Saved</Link>
          <Link to="/about">About</Link>
        </div>

        <p>Move better. Feel stronger. Every day.</p>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} FitLife 3D Workout Portal</small>
          <small>Student Lab Project · Interactive Kinetic UI</small>
        </div>
      </div>
    </footer>
  );
}
