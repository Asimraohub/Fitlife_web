
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const workoutRoutes = require("./routes/WorkoutRoutes");
const authRoutes = require("./routes/authRoutes");
const savedRoutes = require("./routes/savedRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("FitLife Backend is running!");
});

// Workout CRUD API
app.use("/api/workouts", workoutRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/saved", savedRoutes);

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Check MongoDB connection string
    if (!MONGO_URI) {
      throw new Error(
        "MONGO_URI is missing. Please check your backend/.env file."
      );
    }

    if (!JWT_SECRET) {
      throw new Error(
        "JWT_SECRET is missing. Please set it in your backend/.env file."
      );
    }

    // Connect to MongoDB Atlas
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB Atlas Connected Successfully!");

    // Start Express server
    app.listen(PORT, () => {
      console.log(`FitLife Backend running on port ${PORT}`);
      console.log(`API URL: http://localhost:${PORT}/api/workouts`);
    });

  } catch (error) {
    console.error("Backend Startup Error:", error.message);
    process.exit(1);
  }
};

// Start application
startServer();
