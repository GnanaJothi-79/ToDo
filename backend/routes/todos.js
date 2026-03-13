const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// Get all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    console.error('Error fetching todos:', err);
    res.status(500).json({ message: 'Error fetching todos', error: err.message });
  }
});

// Create todo
router.post('/', async (req, res) => {
  try {
    const { text } = req.body;
    
    // Validate input
    if (!text || text.trim() === '') {
      return res.status(400).json({ message: 'Todo text is required' });
    }

    const todo = new Todo({
      text: text.trim()
    });
    
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    console.error('Error creating todo:', err);
    res.status(400).json({ message: 'Error creating todo', error: err.message });
  }
});

// Toggle todo completion
router.patch('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    
    todo.completed = !todo.completed;
    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (err) {
    console.error('Error updating todo:', err);
    res.status(400).json({ message: 'Error updating todo', error: err.message });
  }
});

// Delete a single todo
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    
    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    console.error('Error deleting todo:', err);
    res.status(500).json({ message: 'Error deleting todo', error: err.message });
  }
});

// Delete all completed todos (Finish Day)
router.delete('/completed/all', async (req, res) => {
  try {
    const result = await Todo.deleteMany({ completed: true });
    res.json({ 
      message: 'All completed todos deleted successfully',
      deletedCount: result.deletedCount 
    });
  } catch (err) {
    console.error('Error deleting completed todos:', err);
    res.status(500).json({ message: 'Error deleting completed todos', error: err.message });
  }
});

module.exports = router;