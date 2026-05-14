const express = require('express');
const Module = require('../models/Module');

const router = express.Router();

// GET /api/modules - Return all modules
router.get('/', async (req, res) => {
  try {
    const modules = await Module.find().sort({ createdAt: -1 });
    return res.json(modules);
  } catch (error) {
    return res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET /api/modules/:id - Return a single module by ID
router.get('/:id', async (req, res) => {
  try {
    const moduleId = req.params.id;
    const moduleDoc = await Module.findById(moduleId);

    if (!moduleDoc) {
      return res.status(404).json({ message: 'Module not found' });
    }

    return res.json(moduleDoc);
  } catch (error) {
    return res.status(400).json({ error: 'Invalid module id', details: error.message });
  }
});

// POST /api/modules - Add a new module (optional; allows unauthenticated create if mounted)
router.post('/', async (req, res) => {
  try {
    const { title, description, videoUrl, duration, questions } = req.body;

    const created = await Module.create({
      title,
      description,
      videoUrl,
      duration,
      questions,
    });

    return res.status(201).json({ message: 'Module created successfully', module: created });
  } catch (error) {
    return res.status(400).json({ error: 'Validation error', details: error.message });
  }
});

module.exports = router;

