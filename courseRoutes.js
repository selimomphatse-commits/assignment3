import express from "express";
import db from "../config/db.js";

const router = express.Router();

// Add new course
router.post("/", (req, res) => {
  const { course_name, course_code, faculty } = req.body;
  if (!course_name || !course_code || !faculty) {
    return res.status(400).json({ error: "All fields are required" });
  }

  db.query(
    "INSERT INTO courses (course_name, course_code, faculty) VALUES (?, ?, ?)",
    [course_name, course_code, faculty],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Course added successfully", id: result.insertId });
    }
  );
});

// Assign lecturer to course
router.post("/assign", (req, res) => {
  const { course_id, lecturer_id } = req.body;

  db.query(
    "INSERT INTO course_assignments (course_id, lecturer_id) VALUES (?, ?)",
    [course_id, lecturer_id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Lecturer assigned successfully" });
    }
  );
});

// Get all courses
router.get("/", (req, res) => {
  db.query("SELECT * FROM courses", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get courses with lecturers
router.get("/with-lecturers", (req, res) => {
  const sql = `
    SELECT c.id AS course_id, c.course_name, c.course_code, c.faculty,
           u.id AS lecturer_id, u.name AS lecturer_name
    FROM courses c
    LEFT JOIN course_assignments ca ON c.id = ca.course_id
    LEFT JOIN users u ON ca.lecturer_id = u.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

export default router;
