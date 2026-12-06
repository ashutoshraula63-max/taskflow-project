const express = require("express");
const router = express.Router();

let tasks = [
  { id: 1, title: "Setup Frontend", status: "Completed" },
  { id: 2, title: "Setup Backend", status: "In Progress" }
];

router.get("/tasks", (req, res) => {
  res.json(tasks);
});

router.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title || "New Task",
    status: req.body.status || "Pending"
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

module.exports = router;