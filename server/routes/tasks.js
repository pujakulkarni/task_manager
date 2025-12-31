const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const { protect } = require("../middleware/auth");

// GET tasks with pagination
router.get("/", protect, async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const skip = (page - 1) * limit;

  const total = await Task.countDocuments({ user: req.user._id });
  const tasks = await Task.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({ tasks, page, totalPages: Math.ceil(total / limit) });
});

// Create task
router.post("/", protect, async (req, res) => {
  const { title, description, dueDate, priority } = req.body;
  const task = await Task.create({
    title,
    description,
    dueDate,
    priority,
    user: req.user._id
  });
  res.status(201).json(task);
});

// Get single task
router.get("/:id", protect, async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

// Update task
router.put("/:id", protect, async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

// Delete task
router.delete("/:id", protect, async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
});

module.exports = router;
