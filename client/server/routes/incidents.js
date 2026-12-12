
import express from 'express';
import mongoose from 'mongoose';
import Incident from '../models/Incident.js';

const router = express.Router();

// Allow only these fields to be saved or updated
const allowedFields = ['title', 'service', 'severity', 'status', 'assignee'];

const getAllowedFields = (body) => {
  const data = {};

  allowedFields.forEach((field) => {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  });

  return data;
};

// GET: Fetch all incidents
router.get('/', async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ date: -1 });
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET: Fetch one incident by ID
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid incident ID' });
    }

    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json(incident);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST: Create a new incident
router.post('/', async (req, res) => {
  try {
    const data = getAllowedFields(req.body);

    if (!data.title || !data.service) {
      return res.status(400).json({
        message: 'Title and service are required'
      });
    }

    const incident = await Incident.create(data);
    res.status(201).json(incident);
  } catch (error) {
    res.status(400).json({
      message: 'Invalid incident data',
      error: error.message
    });
  }
});

// PUT: Update an existing incident
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid incident ID' });
    }

    const data = getAllowedFields(req.body);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided' });
    }

    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json(incident);
  } catch (error) {
    res.status(400).json({
      message: 'Invalid incident data',
      error: error.message
    });
  }
});

// DELETE: Delete an incident
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid incident ID' });
    }

    const incident = await Incident.findByIdAndDelete(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json({ message: 'Incident deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
