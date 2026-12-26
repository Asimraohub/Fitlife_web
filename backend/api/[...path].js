const app = require("../server");
const connectDB = app.connectDB;

module.exports = async (req, res) => {
  try {
    // Handle CORS preflight before connecting to MongoDB
    if (req.method === "OPTIONS") {
      return app(req, res);
    }

    await connectDB();

    return app(req, res);
  } catch (error) {
    console.error("API Error:", error);

    return res.status(500).json({
      message: "Backend connection failed"
    });
  }
};