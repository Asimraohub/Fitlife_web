
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Workout = require("../models/Workout");

// CREATE workout
router.post("/", async (req, res) => {
  try {
    const workout = await Workout.create(req.body);

    return res.status(201).json(workout);

  } catch (error) {
    console.error("Create Workout Error:", error.message);

    return res.status(400).json({
      message: "Unable to create workout."
    });
  }
});

// READ all workouts
router.get("/", async (req, res) => {
  try {
    const workouts = await Workout.find();

    return res.json(workouts);

  } catch (error) {
    console.error("Get Workouts Error:", error.message);

    return res.status(500).json({
      message: "Unable to get workouts."
    });
  }
});

// READ single workout
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid workout ID."
      });
    }

    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found."
      });
    }

    return res.json(workout);

  } catch (error) {
    console.error("Get Single Workout Error:", error.message);

    return res.status(500).json({
      message: "Unable to get workout."
    });
  }
});

// UPDATE workout
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid workout ID."
      });
    }

    const workout = await Workout.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found."
      });
    }

    return res.json(workout);

  } catch (error) {
    console.error("Update Workout Error:", error.message);

    return res.status(400).json({
      message: "Unable to update workout."
    });
  }
});

// DELETE workout
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid workout ID."
      });
    }

    const workout = await Workout.findByIdAndDelete(
      req.params.id
    );

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found."
      });
    }

    return res.json({
      message: "Workout deleted successfully."
    });

  } catch (error) {
    console.error("Delete Workout Error:", error.message);

    return res.status(500).json({
      message: "Unable to delete workout."
    });
  }
});

module.exports = router;
