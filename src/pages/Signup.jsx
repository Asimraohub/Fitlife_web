
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User
} from "lucide-react";

import AuthScene from "../components/three/AuthScene";
import TiltCard from "../components/TiltCard";
import { useSaved } from "../context/SavedContext";
import "../style/Auth.css";

// Deployed backend URL
const API_BASE = "https://fitlife-web-cyan.vercel.app/api";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshSaved } = useSaved();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    // Clean input values
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // Validate name
    if (cleanName.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate password
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      // Send signup request to backend
      const response = await fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          password
        })
      });

      // Read server response safely
      const data = await response.json().catch(() => ({}));

      // Check API response
      if (!response.ok) {
        throw new Error(
          data.message || `Signup failed (${response.status})`
        );
      }

      // Check token
      if (!data.token || !data.user) {
        throw new Error("Invalid response from server.");
      }

      // Save login information
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Refresh saved workouts
      try {
        await refreshSaved();
      } catch (savedError) {
        console.error("Saved workouts refresh error:", savedError);
      }

      // Navigate after successful signup
      navigate(location.state?.from?.pathname || "/", {
        replace: true
      });

    } catch (err) {
      console.error("Signup Error:", err);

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
            START TODAY
          </span>

          <h2>
            Build momentum <em>every single day.</em>
          </h2>

          <p>
            Create your free FitLife profile to unlock interactive workouts,
            save your favourites, and track sessions seamlessly.
          </p>

          <div className="auth-pane-stats">

            <div className="auth-mini-stat">
              <strong>100%</strong>
              <span>Free access</span>
            </div>

            <div className="auth-mini-stat">
              <strong>12m+</strong>
              <span>Quick routines</span>
            </div>

            <div className="auth-mini-stat">
              <strong>Live</strong>
              <span>Session timer</span>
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

              <h2>Create Account</h2>

              <p className="auth-subtitle">
                Start your fitness journey today.
              </p>

              <form onSubmit={handleSignup}>

                {/* NAME */}
                <div className="auth-field">
                  <label htmlFor="signup-name">
                    Full Name
                  </label>

                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <User size={17} />
                    </span>

                    <input
                      id="signup-name"
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div className="auth-field">
                  <label htmlFor="signup-email">
                    Email Address
                  </label>

                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Mail size={17} />
                    </span>

                    <input
                      id="signup-email"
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
                  <label htmlFor="signup-password">
                    Password
                  </label>

                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Lock size={17} />
                    </span>

                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 6 characters"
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

                {/* CONFIRM PASSWORD */}
                <div className="auth-field">
                  <label htmlFor="signup-confirm">
                    Confirm Password
                  </label>

                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <Lock size={17} />
                    </span>

                    <input
                      id="signup-confirm"
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <p className="auth-error">
                    {error}
                  </p>
                )}

                {/* SIGNUP BUTTON */}
                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={loading}
                >
                  <span>
                    {loading ? "Creating Account..." : "Sign Up"}
                  </span>

                  {!loading && <ArrowRight size={17} />}
                </button>

              </form>

              <p className="auth-footer">
                Already have an account?{" "}
                <Link to="/login">Login</Link>
              </p>

            </div>

          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;
