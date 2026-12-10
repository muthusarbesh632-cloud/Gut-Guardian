
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const sequelize = require("./config/database");
const User = require("./models/User");
const HealthProfile = require("./models/HealthProfile");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");

const app = express();

// Security and middleware
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:8081",
}));

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Gut Guardian API",
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/health-profile", profileRoutes);

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    await sequelize.authenticate();
    console.log("MySQL connected successfully");

    await User.sync();
    console.log("User table ready");

    await HealthProfile.sync();
    console.log("Health profile table ready");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Gut Guardian API running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
