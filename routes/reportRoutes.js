import express from "express";
import Report from "../models/Report.js";

const router = express.Router();

// 🔹 Create new report
router.post("/", (req, res) => {
  Report.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Report submitted successfully", id: result.insertId });
  });
});

// 🔹 Get all reports
router.get("/", (req, res) => {
  Report.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 🔹 Get a report by ID
router.get("/:id", (req, res) => {
  Report.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!result || result.length === 0) {
      return res.status(404).json({ message: "Report not found" });
    }
    res.json(result[0]);
  });
});

// 🔹 Update a report by ID
router.put("/:id", (req, res) => {
  Report.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Report updated successfully" });
  });
});

// 🔹 Delete a report by ID
router.delete("/:id", (req, res) => {
  Report.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Report deleted successfully" });
  });
});

export default router;
