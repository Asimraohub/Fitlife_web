const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

// Import routes
const workoutRoutes = require("./routes/WorkoutRoutes");
const authRoutes = require("./routes/authRoutes");
const savedRoutes = require("./routes/savedRoutes");

// Create Express app
const app = express();

// ======================================
// 1. CORS CONFIGURATION
// ======================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5000",
  "https://fitlife-web-s25w.vercel.app"
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests without origin
    // and requests from allowed frontend
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log("Blocked CORS Origin:", origin);

    return callback(
      new Error("Not allowed by CORS")
    );
  },

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS"
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ],

  credentials: true,

  optionsSuccessStatus: 204
};

// Apply CORS before all routes
app.use(cors(corsOptions));

// ======================================
// 2. MIDDLEWARE
// ======================================

// Receive JSON data from frontend
app.use(express.json());

// Receive form data
app.use(
  express.urlencoded({
    extended: true
  })
);

// Request logging
app.use((req, res, next) => {
  console.log(
    `${req.method} ${req.originalUrl}`
  );

  next();
});

// ======================================
// 3. BACKEND TEST ROUTE
// ======================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FitLife Backend is running!",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Not connected"
  });
});

// ======================================
// 4. API ROUTES
// ======================================

// Workout APIs
app.use("/api/workouts", workoutRoutes);

// Authentication APIs
app.use("/api/auth", authRoutes);

// Saved workout APIs
app.use("/api/saved", savedRoutes);

// ======================================
// 5. MONGODB CONNECTION
// ======================================

let connectionPromise = null;

async function connectDB() {
  // If already connected
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Check environment variables
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  // Reuse existing connection promise
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 10000
      })
      .then((connection) => {
        console.log(
          "MongoDB Atlas Connected Successfully!"
        );

        return connection;
      })
      .catch((error) => {
        connectionPromise = null;

        console.error(
          "MongoDB Connection Error:",
          error.message
        );

        throw error;
      });
  }

  return connectionPromise;
}

// ======================================
// 6. ROUTE NOT FOUND HANDLER
// ======================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
    path: req.originalUrl
  });
});

// ======================================
// 7. GLOBAL ERROR HANDLER
// ======================================

app.use((error, req, res, next) => {
  console.error(
    "Server Error:",
    error.message
  );

  if (error.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "Origin not allowed"
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// ======================================
// 8. LOCAL DEVELOPMENT SERVER
// ======================================

if (require.main === module) {
  connectDB()
    .then(() => {
      const PORT = process.env.PORT || 5000;

      app.listen(PORT, () => {
        console.log(
          `FitLife Backend running on port ${PORT}`
        );

        console.log(
          `http://localhost:${PORT}`
        );
      });
    })
    .catch((error) => {
      console.error(
        "Backend Startup Error:",
        error.message
      );

      process.exit(1);
    });
}

// ======================================
// 9. VERCEL EXPORTS
// ======================================

module.exports = app;
module.exports.connectDB = connectDB;