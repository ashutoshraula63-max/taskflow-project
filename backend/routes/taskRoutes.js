const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/tasks", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tasks");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/tasks", async (req, res) => {
  try {
    const { title, description, status, priority, due_date, project_id, assigned_user_id } = req.body;
    const [result] = await db.query(
      "INSERT INTO tasks (title, description, status, priority, due_date, project_id, assigned_user_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        title || "New Task",
        description || null,
        status || "Pending",
        priority || "Medium",
        due_date || null,
        project_id || null,
        assigned_user_id || null
      ]
    );
    res.status(201).json({
      id: result.insertId,
      title: title || "New Task",
      status: status || "Pending"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;