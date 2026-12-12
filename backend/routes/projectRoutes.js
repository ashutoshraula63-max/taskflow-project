const express = require("express");
const db = require("../db");
const requireAuth = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);

// GET /api/projects - List projects owned by logged-in user
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id AS project_id, owner_user_id, name, description, created_at, updated_at FROM projects WHERE owner_user_id = ? ORDER BY created_at DESC",
      [req.user.user_id]
    );
    return res.status(200).json({ projects: rows });
  } catch (err) {
    console.error("Get projects error:", err);
    return res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// POST /api/projects - Create project (owner_user_id from authenticated user)
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Project name is required" });
    }

    const [result] = await db.query(
      "INSERT INTO projects (owner_user_id, name, description) VALUES (?, ?, ?)",
      [req.user.user_id, name.trim(), description ? description.trim() : null]
    );

    const [rows] = await db.query(
      "SELECT id AS project_id, owner_user_id, name, description, created_at, updated_at FROM projects WHERE id = ?",
      [result.insertId]
    );

    return res.status(201).json({
      message: "Project created successfully",
      project: rows[0],
    });
  } catch (err) {
    console.error("Create project error:", err);
    return res.status(500).json({ error: "Failed to create project" });
  }
});

// GET /api/projects/:projectId - View project if owned by user
router.get("/:projectId", async (req, res) => {
  try {
    const projectId = Number(req.params.projectId);
    if (!Number.isInteger(projectId) || projectId <= 0) {
      return res.status(400).json({ error: "Invalid project ID" });
    }

    const [rows] = await db.query(
      "SELECT id AS project_id, owner_user_id, name, description, created_at, updated_at FROM projects WHERE id = ?",
      [projectId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }

    if (rows[0].owner_user_id !== req.user.user_id) {
      return res.status(403).json({ error: "Access denied: you do not own this project" });
    }

    return res.status(200).json({ project: rows[0] });
  } catch (err) {
    console.error("Get project detail error:", err);
    return res.status(500).json({ error: "Failed to fetch project details" });
  }
});

// PATCH /api/projects/:projectId - Edit project if owned by user
router.patch("/:projectId", async (req, res) => {
  try {
    const projectId = Number(req.params.projectId);
    if (!Number.isInteger(projectId) || projectId <= 0) {
      return res.status(400).json({ error: "Invalid project ID" });
    }

    const [rows] = await db.query(
      "SELECT id AS project_id, owner_user_id, name, description FROM projects WHERE id = ?",
      [projectId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }

    if (rows[0].owner_user_id !== req.user.user_id) {
      return res.status(403).json({ error: "Access denied: you cannot edit another user's project" });
    }

    const nextName =
      req.body.name !== undefined ? String(req.body.name).trim() : rows[0].name;
    const nextDescription =
      req.body.description !== undefined
        ? req.body.description === null
          ? null
          : String(req.body.description).trim()
        : rows[0].description;

    if (!nextName) {
      return res.status(400).json({ error: "Project name cannot be empty" });
    }

    await db.query(
      "UPDATE projects SET name = ?, description = ? WHERE id = ?",
      [nextName, nextDescription, projectId]
    );

    const [updated] = await db.query(
      "SELECT id AS project_id, owner_user_id, name, description, created_at, updated_at FROM projects WHERE id = ?",
      [projectId]
    );

    return res.status(200).json({
      message: "Project updated successfully",
      project: updated[0],
    });
  } catch (err) {
    console.error("Update project error:", err);
    return res.status(500).json({ error: "Failed to update project" });
  }
});

// DELETE /api/projects/:projectId - Delete project if owned by user
router.delete("/:projectId", async (req, res) => {
  try {
    const projectId = Number(req.params.projectId);
    if (!Number.isInteger(projectId) || projectId <= 0) {
      return res.status(400).json({ error: "Invalid project ID" });
    }

    const [rows] = await db.query(
      "SELECT id AS project_id, owner_user_id FROM projects WHERE id = ?",
      [projectId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Project not found" });
    }

    if (rows[0].owner_user_id !== req.user.user_id) {
      return res.status(403).json({ error: "Access denied: you cannot delete another user's project" });
    }

    await db.query("DELETE FROM projects WHERE id = ?", [projectId]);

    return res.status(200).json({ message: "Project deleted successfully" });
  } catch (err) {
    console.error("Delete project error:", err);
    return res.status(500).json({ error: "Failed to delete project" });
  }
});

module.exports = router;