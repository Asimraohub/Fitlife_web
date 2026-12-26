import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Dumbbell,
  Flame,
  HeartPulse,
  Move3d,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";
import { workouts } from "../data/data";
import WorkoutCard from "../components/WorkoutCard";
import TiltCard from "../components/TiltCard";
import Hero3DCanvas from "../components/three/Hero3DCanvas";
import { useSaved } from "../context/SavedContext";

const categoryMeta = [
  {
    name: "Strength",
    desc: "Build lean muscle and resilient everyday power.",
    count: "3 routines",
    icon: Dumbbell,
    accent: "rgba(183, 243, 74, 0.14)",
    color: "#b7f34a"
  },
  {
    name: "Cardio",
    desc: "High-energy bursts to lift stamina and burn calories.",
    count: "2 routines",
    icon: HeartPulse,
    accent: "rgba(44, 230, 166, 0.14)",
    color: "#2ce6a6"
  },
  {
    name: "Yoga",
    desc: "Restore mobility, balance, and calm focus.",
    count: "2 routines",
    icon: Sparkles,
    accent: "rgba(87, 230, 255, 0.14)",
    color: "#57e6ff"
  },
  {
    name: "Core",
    desc: "Stabilize posture and unlock total-body control.",
    count: "1 routine",
    icon: ShieldCheck,
    accent: "rgba(216, 255, 130, 0.14)",
    color: "#d8ff82"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }
  })
};

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clock, setClock] = useState(new Date());
  const { isSaved, toggleSaved } = useSaved();

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setItems(workouts);
      setLoading(false);
    }, 450);
    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow-dot" />
              YOUR 3D FITNESS COMPANION
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Build your
              <br />
              <em>stronger</em> self.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              Guided routines, immersive 3D motion, and real progress. Choose the right workout and make strength part of your everyday life.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <Link className="button button-primary" to="/workouts">
                <span>Explore workouts</span>
                <ArrowUpRight size={17} />
              </Link>
              <Link className="button button-ghost" to="/about">
                <span>Our approach</span>
              </Link>
            </motion.div>

            <motion.div
              className="hero-telemetry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              <div className="hero-note">
                <span className="live-dot" />
                <span>Local time</span>
                <strong>{clock.toLocaleTimeString()}</strong>
              </div>
              <div className="hero-note">
                <Activity size={14} style={{ color: "var(--lime)" }} />
                <span>8 guided sessions ready</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hero-stage"
            initial={{ opacity: 0, scale: 0.94, rotateY: -6 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <Hero3DCanvas />

            <div className="hero-stage-hint">
              <Move3d size={14} />
              <span>Drag to rotate 3D</span>
            </div>

            <div className="hero-round-label">
              <span>
                MOVE
                <br />
                WITH
                <br />
                <b>INTENT</b>
              </span>
            </div>

            <div className="hero-stat">
              <span className="stat-label">
                <Zap size={12} style={{ color: "var(--lime)" }} />
                TODAY&apos;S ENERGY
              </span>
              <strong>
                100<span>%</span>
              </strong>
              <div className="stat-bars">
                <i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
              </div>
              <small>Show up for yourself.</small>
            </div>

            <div className="hero-burn-pill">
              <div className="hero-burn-icon">
                <Flame size={18} />
              </div>
              <div>
                <strong>1,400+</strong>
                <span>Total kcal library</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {[
            { val: "08", label: "Curated workout plans" },
            { val: "04", label: "Training disciplines" },
            { val: "12–35", label: "Minutes per session" }
          ].map((stat, i) => (
            <motion.div
              key={stat.val}
              className="stat-tile"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              custom={i}
            >
              <strong>{stat.val}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
          <motion.div
            className="stat-tile stat-tile-accent"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            custom={3}
          >
            <div className="stats-message">
              Small steps
              <br />
              <em>add up fast.</em>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section container" style={{ paddingBottom: 24 }}>
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              TRAINING STYLES
            </span>
            <h2>
              Choose your <em>focus</em>
            </h2>
          </div>
          <Link className="text-link" to="/workouts">
            <span>Browse library</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="category-launcher">
          {categoryMeta.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                custom={i}
              >
                <Link className="category-tile-link" to={`/workouts?category=${cat.name}`}>
                  <TiltCard maxTilt={10}>
                    <div className="category-tile">
                      <div
                        className="category-tile-icon"
                        style={{ background: cat.accent, color: cat.color }}
                      >
                        <Icon size={22} />
                      </div>
                      <h3>{cat.name}</h3>
                      <p>{cat.desc}</p>
                      <span className="category-tile-meta">
                        <span>{cat.count}</span>
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </TiltCard>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              PICK YOUR ROUTINE
            </span>
            <h2>
              Featured <em>workouts</em>
            </h2>
          </div>
          <Link className="text-link" to="/workouts">
            <span>View all workouts</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="workout-grid">
            {[0, 1, 2].map((n) => (
              <div key={n} className="skeleton-card">
                <div className="skeleton-img" />
                <div className="skeleton-body">
                  <div className="skeleton-line short" />
                  <div className="skeleton-line title" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line btn" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="workout-grid">
            {items.slice(0, 3).map((workout, i) => (
              <motion.div
                key={workout.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                custom={i}
              >
                <WorkoutCard
                  workout={workout}
                  saved={isSaved(workout.id)}
                  onToggleSave={toggleSaved}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <section className="cta-band">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cta-orbit-ring" aria-hidden="true" />
            <div className="cta-orbit-ring ring-2" aria-hidden="true" />
            <div className="cta-inner">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  YOUR NEXT REP STARTS HERE
                </span>
                <h2>
                  Ready to get <em>moving?</em>
                </h2>
                <p>Filter by style, check off every exercise in real time, and use the built-in session timer.</p>
              </div>
              <Link className="button button-primary" to="/workouts">
                <span>Find your workout</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
