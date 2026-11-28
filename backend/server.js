
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const db = require("./db");
const authRoutes = require("./routes/auth");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Healthcare Hub backend is running!"
  });
});

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 AS ok");

    res.json({
      status: "success",
      message: "MySQL connection successful",
      database: process.env.DB_NAME || "healthcare_hub",
      result: rows[0].ok
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "MySQL connection failed",
      database: process.env.DB_NAME || "healthcare_hub",
      detail: error.message
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});