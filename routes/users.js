const express = require('express');
const router = express.Router();
const User = require('../schemas/users');

// Create User
router.post('/', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Users (not deleted)
router.get('/', async (req, res) => {
  try {
    const users = await User.find({ deleted: { $ne: true } }).populate('role');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get User by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('role');
    if (!user || user.deleted) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update User
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user || user.deleted) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Soft Delete User
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { deleted: true }, { new: true });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User soft deleted', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Enable User
router.post('/enable', async (req, res) => {
  const { email, username } = req.body;
  try {
    const user = await User.findOne({ email, username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.status = true;
    await user.save();
    res.json({ message: 'User enabled', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Disable User
router.post('/disable', async (req, res) => {
  const { email, username } = req.body;
  try {
    const user = await User.findOne({ email, username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.status = false;
    await user.save();
    res.json({ message: 'User disabled', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
