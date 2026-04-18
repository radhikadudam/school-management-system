const Task = require("../models/Task");

// Create task
exports.createTask = async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
};

// Get all tasks
exports.getTasks = async (req, res) => {
  const tasks = await Task.find().populate("studentId");
  res.json(tasks);
};

// Mark as completed
exports.completeTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { completed: true },
    { new: true }
  );
  res.json(task);
};

// Delete task (optional)
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};