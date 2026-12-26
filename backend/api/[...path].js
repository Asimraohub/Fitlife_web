
const app = require("../server");
const connectDB = app.connectDB;

module.exports = async (req, res) => {
  // Handle CORS preflight request first
  if (req.method === "OPTIONS") {
    return app(req, res);
  }

  try {
    // Connect to MongoDB
    await connectDB();

    // Send request to Express app
    return app(req, res);

  } catch (error) {
    console.error("API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Backend connection failed",
      error: process.env.NODE_ENV === "development"
        ? error.message
        : undefined
    });
  }
};
