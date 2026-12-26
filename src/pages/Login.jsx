
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail
} from "lucide-react";

import AuthScene from "../components/three/AuthScene";
import TiltCard from "../components/TiltCard";
import { useSaved } from "../context/SavedContext";
import "../style/Auth.css";

// Deployed backend URL
const API_BASE = "https://fitlife-web-cyan.vercel.app/api";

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

    const cleanEmail = email.trim().toLowerCase();

    // Validate email
    if (!cleanEmail || !password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      // Send login request
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: cleanEmail,
          password
        })
      });

      // Read response safely
      const data = await response.json().catch(() => ({}));

      // Check response
      if (!response.ok) {
        throw new Error(
          data.message || `Login failed (${response.status})`
        );
      }

      // Validate response
      if (!data.token || !data.user) {
        throw new Error("Invalid response from server.");
      }

      // Save user information
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Refresh saved workouts
      try {
        await refreshSaved();
      } catch (savedError) {
        console.error(
          "Saved workouts refresh error:",
          savedError
        );
      }

      // Navigate after successful login
      navigate(location.state?.from?.pathname || "/", {
        replace: true
      });

    } catch (err) {
      console.error("Login Error:", err);

      if (
        err.name === "TypeError" ||
        err.message.toLowerCase().includes("failed to fetch")
      ) {
        setError(
          "Cannot connect to server. Please check backend deployment and CORS settings."
        );
      } else {
        setError(err.message || "Something went wrong.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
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
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1]
          }}
        >

          <span className="eyebrow">
            <span className="eyebrow-dot" />
            WELCOME BACK
          </span>

          <h2>
            Train in a new <em>dimension.</em>
          </h2>

          <p>
            Pick up where you left off with curated routines,
            interactive exercise checklists, and built-in session timing.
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

      {/* RIGHT SIDE */}
      <div className="auth-form-pane">

        <motion.div
          className="auth-card-wrap"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1]
          }}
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

              <p className="auth-subtitle">
                Login to continue your fitness journey.
              </p>

              <form onSubmit={handleLogin}>

                {/* EMAIL */}
                <div className="auth-field">

                  <label htmlFor="login-email">
                    Email Address
                  </label>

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

                {/* PASSWORD */}
                <div className="auth-field">

                  <label htmlFor="login-password">
                    Password
                  </label>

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
                      onClick={() =>
                        setShowPassword((value) => !value)
                      }
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>

                  </div>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <p className="auth-error">
                    {error}
                  </p>
                )}

                {/* LOGIN BUTTON */}
                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={loading}
                >

                  <span>
                    {loading ? "Logging in..." : "Login"}
                  </span>

                  {!loading && <ArrowRight size={17} />}

                </button>

              </form>

              <p className="auth-footer">
                Don&apos;t have an account?{" "}
                <Link to="/signup">Sign Up</Link>
              </p>

            </div>

          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
