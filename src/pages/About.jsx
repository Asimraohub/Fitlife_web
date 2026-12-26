import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Flame, Layers } from "lucide-react";
import TiltCard from "../components/TiltCard";

const pillars = [
  {
    icon: Compass,
    title: "Guided & Approachable",
    desc: "Every workout lists duration, intensity, estimated burn, and step-by-step exercises with zero clutter."
  },
  {
    icon: Layers,
    title: "Immersive 3D Design",
    desc: "Interactive WebGL scenes, depth-layered tilt cards, and kinetic feedback keep motivation high."
  },
  {
    icon: Flame,
    title: "Built for Momentum",
    desc: "Save your go-to sessions, track exercise checkboxes, and run the built-in countdown timer."
  }
];

export default function About() {
  return (
    <section className="section container about-page">
      <div className="page-intro">
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          ABOUT FITLIFE
        </span>
        <h1>
          Fitness that fits
          <br />
          your <em>real life.</em>
        </h1>
        <p>FitLife is an interactive 3D workout portal designed to make choosing a routine effortless, energizing, and approachable.</p>
      </div>

      <div className="about-grid">
        <TiltCard maxTilt={7}>
          <div className="about-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1100&q=85"
              alt="Person training with dumbbells"
            />
            <div className="details-image-shade" />
            <div className="about-photo-badge">
              <strong>12–35 min</strong>
              <span>Flexible daily routines</span>
            </div>
          </div>
        </TiltCard>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            OUR PHILOSOPHY
          </span>
          <h2>
            Progress over
            <br />
            <em>perfection.</em>
          </h2>
          <p>
            We believe fitness should be practical, flexible, and welcoming. Whether you have 12 minutes for a quick evening stretch or 35 minutes for a full leg day, you can always find a session that moves you forward.
          </p>

          <div className="about-values">
            <div className="about-value-card">
              <strong>01</strong>
              <span>Keep it simple and repeatable</span>
            </div>
            <div className="about-value-card">
              <strong>02</strong>
              <span>Stay consistent over chasing perfection</span>
            </div>
            <div className="about-value-card">
              <strong>03</strong>
              <span>Celebrate every completed session</span>
            </div>
          </div>

          <Link className="button button-primary" to="/workouts">
            <span>Find a workout</span>
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </div>

      <div className="about-pillars">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <TiltCard key={pillar.title} maxTilt={8}>
              <div className="pillar-card">
                <div className="pillar-icon">
                  <Icon size={21} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            </TiltCard>
          );
        })}
      </div>

      <div className="about-disclaimer">
        <strong>Student project note</strong>
        <p>
          FitLife is a demonstration application built with React JS, Three.js, and Framer Motion for a web development lab assignment. Workout information is educational and is not medical advice.
        </p>
      </div>
    </section>
  );
}
