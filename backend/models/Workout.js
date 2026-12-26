const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    duration: {
      type: Number,
      required: true,
      min: 1
    },

    difficulty: {
      type: String,
      required: true,
      default: "Beginner"
    },

    calories: {
      type: Number,
      min: 0
    },

    image: {
      type: String,
      trim: true,
      default: ""
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    exercises: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Workout", workoutSchema);
