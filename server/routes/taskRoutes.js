const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  completeTask,
  deleteTask
} = require("../controllers/taskController");

const authMiddleware = require("../middleware/authMiddleware");

// Protected routes
router.post("/", authMiddleware, createTask);
router.get("/", authMiddleware, getTasks);
router.put("/:id", authMiddleware, completeTask);
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;