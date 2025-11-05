// models/Weather.js

const mongoose = require("mongoose");

// Weather Schema define karna
const weatherSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true, // city name dena zaroori hai
  },
  temperature: {
    type: Number, // degree Celsius me
    required: true,
  },
  description: {
    type: String, // e.g. "clear sky", "rain", etc.
    required: true,
  },
  date: {
    type: Date,
    default: Date.now, // automatic current date store karega
  },
});

// Model banana (Weather naam se)
const Weather = mongoose.model("Weather", weatherSchema);

module.exports = Weather;
