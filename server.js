// server.js

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// .env file  loding
dotenv.config();

// Express app initialization
const app = express();

// Middleware: JSON data handling
app.use(express.json());

// MongoDB se connection
connectDB();

// Routes importing
const weatherRoutes = require("./routes/weatherRoutes");
app.use("/api/weather", weatherRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🌤️ Weather App API is running...");
});

// for Server starting 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
