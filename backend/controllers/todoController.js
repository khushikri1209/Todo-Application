const mongoose = require("mongoose");
const Todo = require("../models/Todo");

// GET /api/todos - fetch all todos
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return res.status(200).json(todos);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch todos", error: error.message });
  }
};

// POST /api/todos - create a new todo
// body: { title }
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Title is required" });
    }

    const todo = await Todo.create({ title: title.trim() });
    return res.status(201).json(todo);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create todo", error: error.message });
  }
};

// PUT /api/todos/:id - update a todo (title and/or completed)
// body can be: { title } or { completed } or both
const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId (prevents CastError)
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid todo id" });
    }

    const { title, completed } = req.body;

    // Build update object only with fields provided
    const updates = {};
    if (typeof title === "string") updates.title = title.trim();
    if (typeof completed === "boolean") updates.completed = completed;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Provide at least one field to update (title or completed)"
      });
    }

    if (updates.title === "") {
      return res.status(400).json({ message: "Title cannot be empty" });
    }

    const updated = await Todo.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ message: "Todo not found" });
    }

    return res.status(200).json(updated);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update todo", error: error.message });
  }
};

// DELETE /api/todos/:id - delete a todo
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid todo id" });
    }

    const deleted = await Todo.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Todo not found" });
    }

    return res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete todo", error: error.message });
  }
};

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo
};