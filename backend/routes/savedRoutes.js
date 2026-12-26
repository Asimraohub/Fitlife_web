
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Check user authentication
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ")
    ? header.slice(7).trim()
    : null;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required."
    });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      message: "Server authentication configuration error."
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.status(401).json({
        message: "Invalid token."
      });
    }

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
}

// GET saved workout IDs
router.get("/", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("savedWorkouts");

    if (!user) {
      return res.status(404).json({
        message: "User not found."
      });
    }

    return res.json({
      savedIds: user.savedWorkouts || []
    });

  } catch (error) {
    console.error("Get Saved Workouts Error:", error.message);

    return res.status(500).json({
      message: "Unable to get saved workouts."
    });
  }
});

// TOGGLE saved workout
router.post("/toggle", requireAuth, async (req, res) => {
  try {
    const { workoutId } = req.body || {};

    if (
      typeof workoutId !== "string" ||
      !workoutId.trim()
    ) {
      return res.status(400).json({
        message: "workoutId is required."
      });
    }

    const cleanId = workoutId.trim();

    const user = await User.findById(req.userId)
      .select("savedWorkouts");

    if (!user) {
      return res.status(404).json({
        message: "User not found."
      });
    }

    const current = user.savedWorkouts || [];
    const exists = current.includes(cleanId);

    if (exists) {
      user.savedWorkouts = current.filter(
        (id) => id !== cleanId
      );
    } else {
      user.savedWorkouts = [...current, cleanId];
    }

    await user.save();

    return res.json({
      savedIds: user.savedWorkouts,
      saved: !exists
    });

  } catch (error) {
    console.error("Toggle Saved Workout Error:", error.message);

    return res.status(500).json({
      message: "Unable to update saved workouts."
    });
  }
});

module.exports = router;
