import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cron from "node-cron";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected");
});

// Add a task
app.post("/addTask", (req, res) => {
  const { title, description, start_time, end_time } = req.body;
  db.query(
    "INSERT INTO tasks (title, description, start_time, end_time, status) VALUES (?, ?, ?, ?, 'pending')",
    [title, description, start_time, end_time],
    err => {
      if (err) return res.status(500).send(err);
      res.send("✅ Task added");
    }
  );
});

// Get all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

// Auto generate timesheet every night at 11:59 PM
cron.schedule("59 23 * * *", () => {
  db.query(
    "INSERT INTO timesheets (date, total_hours) VALUES (CURDATE(), 8)",
    err => {
      if (err) console.error(err);
      else console.log("🕒 Timesheet generated for today");
    }
  );
});

app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
