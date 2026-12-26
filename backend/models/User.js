
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // User name
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2
    },

    // User email
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email"
      ]
    },

    // Hashed password
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: true
    },

    // Saved workouts
    savedWorkouts: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

// Create User model
module.exports = mongoose.model("User", userSchema);
