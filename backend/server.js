const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const todoRoutes = require("./routes/todoRoutes");

const app = express();

// Middleware
app.use(cors()); // enable CORS for all routes
app.use(express.json()); // parse JSON bodies

// Routes
app.use("/api/todos", todoRoutes);

// Health check (optional but useful)
app.get("/", (req, res) => {
  res.status(200).json({ message: "Todo API is running" });
});

// Basic 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server only after DB connection
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
});