import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import AuthScene from "../components/three/AuthScene";
import TiltCard from "../components/TiltCard";
import { useSaved } from "../context/SavedContext";
import "../style/Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshSaved } = useSaved();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("https://fitlife-web-cyan.vercel.app/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      await refreshSaved();

      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-3d-pane">
        <AuthScene />
        <div className="auth-pane-top">
          <Link to="/" className="brand">
            <span className="brand-mark">F</span>
            <span>
              FitLife<span className="brand-dot">.</span>
            </span>
          </Link>
        </div>

        <motion.div
          className="auth-pane-bottom"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            WELCOME BACK
          </span>
          <h2>
            Train in a new <em>dimension.</em>
          </h2>
          <p>
            Pick up where you left off with curated routines, interactive exercise checklists, and built-in session timing.
          </p>
          <div className="auth-pane-stats">
            <div className="auth-mini-stat">
              <strong>08</strong>
              <span>Guided plans</span>
            </div>
            <div className="auth-mini-stat">
              <strong>04</strong>
              <span>Training styles</span>
            </div>
            <div className="auth-mini-stat">
              <strong>3D</strong>
              <span>Kinetic UI</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="auth-form-pane">
        <motion.div
          className="auth-card-wrap"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltCard maxTilt={5} glare={false}>
            <div className="auth-card">
              <div className="auth-card-mobile-brand">
                <span className="brand-mark">F</span>
              </div>
              <h1>
                FIT<span>LIFE</span>
              </h1>
              <h2>Welcome Back</h2>
              <p className="auth-subtitle">Login to continue your fitness journey.</p>

              <form onSubmit={handleLogin}>
                <div className="auth-field">
                  <label htmlFor="login-email">Email Address</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Mail size={17} />
                    </span>
                    <input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="login-password">Password</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Lock size={17} />
                    </span>
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="auth-toggle-pw"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="auth-submit-btn" disabled={loading}>
                  <span>{loading ? "Logging in..." : "Login"}</span>
                  {!loading && <ArrowRight size={17} />}
                </button>
              </form>

              <p className="auth-footer">
                Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
              </p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
