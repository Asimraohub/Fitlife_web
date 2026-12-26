
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const workoutRoutes = require("./routes/WorkoutRoutes");
const authRoutes = require("./routes/authRoutes");
const savedRoutes = require("./routes/savedRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FitLife Backend is running!");
});

app.use("/api/workouts", workoutRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/saved", savedRoutes);

let connectionPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI)
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
}

// Local development
if (require.main === module) {
  connectDB()
    .then(() => {
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => {
        console.log(`FitLife Backend running on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Backend Startup Error:", error.message);
      process.exit(1);
    });
}

// Vercel needs the Express app as the default export.
module.exports = app;
module.exports.connectDB = connectDB;
