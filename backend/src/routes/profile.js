
const express = require("express");
const HealthProfile = require("../models/HealthProfile");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// All profile routes require authentication
router.use(authenticateToken);

// Get the logged-in user's health profile
router.get("/", async (req, res) => {
  try {
    const profile = await HealthProfile.findOne({
      where: { userId: req.userId },
    });

    return res.status(200).json({ profile });
  } catch (error) {
    console.error("Profile fetch error:", error);

    return res.status(500).json({
      message: "Could not fetch profile",
      error: error.message,
    });
  }
});

// Create or update the logged-in user's health profile
router.put("/", async (req, res) => {
  try {
    const allowedFields = [
      "ibsType",
      "symptoms",
      "suspectedTriggers",
      "mealsPerDay",
      "eatingOut",
      "routine",
      "activity",
      "stress",
    ];

    const data = {};

    for (const field of allowedFields) {
      if (Object.hasOwn(req.body, field)) {
        data[field] = req.body[field];
      }
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        message: "Provide at least one profile field",
      });
    }

    const [profile, created] = await HealthProfile.findOrCreate({
      where: { userId: req.userId },
      defaults: {
        userId: req.userId,
        ...data,
      },
    });

    if (!created) {
      await profile.update(data);
    }

    return res.status(created ? 201 : 200).json({
      message: created ? "Profile created" : "Profile updated",
      profile,
    });
  } catch (error) {
    console.error("Profile save error:", error);
    console.error(
      "Database error details:",
      error.original || error.parent || error
    );

    return res.status(500).json({
      message: "Could not save profile",
      error: error.message,
    });
  }
});

module.exports = router;
