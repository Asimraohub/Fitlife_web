import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, X } from "lucide-react";
import { useSaved } from "../context/SavedContext";

const navItems = [
  ["Home", "/"],
  ["Workouts", "/workouts"],
  ["Saved", "/saved"],
  ["About", "/about"]
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { savedIds } = useSaved();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login", { replace: true });
  }

  const initial = user?.name?.trim()?.[0]?.toUpperCase() || "F";

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-wrap">
        <NavLink to="/" className="brand" aria-label="FitLife home">
          <span className="brand-mark">F</span>
          <span>
            FitLife<span className="brand-dot">.</span>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map(([label, path]) => {
            const isActive = path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(path);
            return (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-pill-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{label}</span>
                {path === "/saved" && savedIds.length > 0 && (
                  <span className="nav-count-badge">{savedIds.length}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {user ? (
          <div className="nav-auth">
            <div className="user-pill">
              <span className="user-avatar">{initial}</span>
              <span className="nav-greeting">{user.name}</span>
            </div>
            <button type="button" className="nav-cta" onClick={handleLogout}>
              <LogOut size={14} />
              <span>Log out</span>
            </button>
          </div>
        ) : (
          <div className="nav-auth">
            <NavLink to="/login" className="nav-cta">Log in</NavLink>
            <NavLink to="/signup" className="nav-cta nav-cta-primary">Sign up</NavLink>
          </div>
        )}

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
          >
            {navItems.map(([label, path]) => (
              <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => isActive ? "active" : ""}>
                <span>{label}</span>
                {path === "/saved" && savedIds.length > 0 && <span>{savedIds.length}</span>}
              </NavLink>
            ))}
            {user ? (
              <button type="button" onClick={handleLogout}>
                <span>Log out ({user.name})</span>
                <LogOut size={16} />
              </button>
            ) : (
              <>
                <NavLink to="/login">Log in</NavLink>
                <NavLink to="/signup">Sign up</NavLink>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
