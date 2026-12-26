import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { SavedProvider } from "./context/SavedContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Workouts from "./pages/Workouts";
import WorkoutDetails from "./pages/WorkoutDetails";
import Saved from "./pages/Saved";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function RequireAuth({ children }) {
  const location = useLocation();

  return localStorage.getItem("token")
    ? children
    : <Navigate to="/login" replace state={{ from: location }} />;
}

function GuestOnly({ children }) {
  return localStorage.getItem("token") ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SavedProvider>
          <Routes>
            <Route element={<RequireAuth><Layout /></RequireAuth>}>
              <Route index element={<Home />} />
              <Route path="workouts" element={<Workouts />} />
              <Route path="details/:id" element={<WorkoutDetails />} />
              <Route path="saved" element={<Saved />} />
              <Route path="about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="login" element={<GuestOnly><Login /></GuestOnly>} />
            <Route path="signup" element={<GuestOnly><Signup /></GuestOnly>} />
          </Routes>
        </SavedProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
