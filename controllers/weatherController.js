// controllers/weatherController.js

const axios = require("axios");
const Weather = require("../models/weather");
require("dotenv").config(); // environment variables ko access karne ke liye

// 📌 Controller function: Fetch weather data for a given city
const getWeatherData = async (req, res) => {
  try {
    const city = req.params.city; // user se city name lena (route se)
    const apiKey = process.env.WEATHER_API_KEY; // .env se API key lena

    // ✅ Step 1: OpenWeatherMap API call karna using axios
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    // ✅ Step 2: API response se required data nikalna
    const weatherData = {
      city: response.data.name,
      temperature: response.data.main.temp,
      description: response.data.weather[0].description,
    };

    // ✅ Step 3: MongoDB me data save karna
    const newWeather = new Weather(weatherData);
    await newWeather.save();

    // ✅ Step 4: User ko response dena
    res.status(200).json({
      success: true,
      message: "Weather data fetched successfully!",
      data: weatherData,
    });
  } catch (error) {
    console.error("❌ Error fetching weather data:", error.message);
    res.status(500).json({
      success: false,
      message: "Error fetching weather data. Check city name or API key.",
    });
  }
};

module.exports = { getWeatherData };
