const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

// GET saved workout IDs for logged-in user
router.get("/", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("savedWorkouts");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res.json({ savedIds: user.savedWorkouts || [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// TOGGLE a saved workout ID in MongoDB for logged-in user
router.post("/toggle", requireAuth, async (req, res) => {
  try {
    const { workoutId } = req.body || {};
    if (typeof workoutId !== "string" || !workoutId.trim()) {
      return res.status(400).json({ message: "workoutId is required." });
    }

    const cleanId = workoutId.trim();
    const user = await User.findById(req.userId).select("savedWorkouts");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const current = user.savedWorkouts || [];
    const exists = current.includes(cleanId);
    user.savedWorkouts = exists
      ? current.filter((id) => id !== cleanId)
      : [...current, cleanId];

    await user.save();
    res.json({ savedIds: user.savedWorkouts, saved: !exists });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
