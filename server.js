require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Serve public folder
app.use(express.static(path.join(__dirname, "public")));

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL Database");
  }
});

// Insert Movie
app.post("/add-movie", (req, res) => {
  const { title, director, release_year, genre, rating } = req.body;

  const sql =
    "INSERT INTO movie (title, director, release_year, genre, rating) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [title, director, release_year, genre, rating], (err, result) => {
    if (err) {
      return res.status(500).send(err);
    }
    res.send("Movie Added Successfully");
  });
});

// Get Movies
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movie", (err, result) => {
    if (err) {
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});