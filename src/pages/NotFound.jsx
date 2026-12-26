import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found container">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          ERROR 404
        </span>
        <h1>
          Looks like
          <br />
          <em>you took a wrong turn.</em>
        </h1>
        <p>This page isn&apos;t part of the FitLife route. Let&apos;s get your session back on track.</p>
        <Link className="button button-primary" to="/">
          <span>Back to Home</span>
          <ArrowUpRight size={17} />
        </Link>
      </motion.div>
      <div className="not-found-number" aria-hidden="true">404</div>
    </section>
  );
}
