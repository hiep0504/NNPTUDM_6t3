const express = require('express');
const router = express.Router();
const Role = require('../schemas/roles');

// Create Role
router.post('/', async (req, res) => {
  try {
    const role = new Role(req.body);
    await role.save();
    res.status(201).json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Roles (not deleted)
router.get('/', async (req, res) => {
  try {
    const roles = await Role.find({ deleted: { $ne: true } });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Role by ID
router.get('/:id', async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role || role.deleted) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Role
router.put('/:id', async (req, res) => {
  try {
    const role = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!role || role.deleted) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Soft Delete Role
router.delete('/:id', async (req, res) => {
  try {
    const role = await Role.findByIdAndUpdate(req.params.id, { deleted: true }, { new: true });
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json({ message: 'Role soft deleted', role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
