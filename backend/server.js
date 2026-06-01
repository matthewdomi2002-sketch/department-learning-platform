const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function(req, res) {
  res.send("Backend server is working");
});

app.post("/register", function(req, res) {
  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], function(error, result) {
    if (error) {
      console.log(error);
      res.json({ success: false, message: "Registration failed" });
    } else {
      res.json({ success: true, message: "Registration successful" });
    }
  });
});

app.post("/login", function(req, res) {
  const email = req.body.email;
  const password = req.body.password;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], function(error, results) {
    if (error) {
      console.log(error);
      res.json({ success: false, message: "Login failed" });
    } else if (results.length > 0) {
      res.json({
        success: true,
        message: "Login successful",
        user: results[0]
      });
    } else {
      res.json({ success: false, message: "Invalid email or password" });
    }
  });
});

app.post("/courses", function(req, res) {
  const title = req.body.title;
  const video_link = req.body.video_link;
  const description = req.body.description;

  const sql = "INSERT INTO courses (title, video_link, description) VALUES (?, ?, ?)";

  db.query(sql, [title, video_link, description], function(error, result) {
    if (error) {
      console.log(error);
      res.json({ success: false, message: "Course upload failed" });
    } else {
      res.json({ success: true, message: "Course added successfully" });
    }
  });
});

app.get("/courses", function(req, res) {
  const sql = "SELECT * FROM courses ORDER BY id DESC";

  db.query(sql, function(error, results) {
    if (error) {
      console.log(error);
      res.json({ success: false, message: "Could not fetch courses" });
    } else {
      res.json(results);
    }
  });
});

app.post("/progress", function(req, res) {
  const user_id = req.body.user_id;
  const course_id = req.body.course_id;
  const completed_lessons = req.body.completed_lessons;

  const sql = "INSERT INTO progress (user_id, course_id, completed_lessons) VALUES (?, ?, ?)";

  db.query(sql, [user_id, course_id, completed_lessons], function(error, result) {
    if (error) {
      console.log(error);
      res.json({ success: false, message: "Progress could not be saved" });
    } else {
      res.json({ success: true, message: "Progress saved successfully" });
    }
  });
});

app.post("/quiz-results", function(req, res) {
  const user_id = req.body.user_id;
  const course_id = req.body.course_id;
  const score = req.body.score;
  const total_questions = req.body.total_questions;

  const sql = "INSERT INTO quiz_results (user_id, course_id, score, total_questions) VALUES (?, ?, ?, ?)";

  db.query(sql, [user_id, course_id, score, total_questions], function(error, result) {
    if (error) {
      console.log(error);
      res.json({ success: false, message: "Quiz result could not be saved" });
    } else {
      res.json({ success: true, message: "Quiz result saved successfully" });
    }
  });
});

app.listen(3000, function() {
  console.log("Backend server running on http://localhost:3000");
});