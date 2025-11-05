// routes/weatherRoutes.js

const express = require("express");
const router = express.Router();
const { getWeatherData } = require("../controllers/weatherController");

// ✅ Route: Fetch weather data by city name
router.get("/:city", getWeatherData);

module.exports = router;
