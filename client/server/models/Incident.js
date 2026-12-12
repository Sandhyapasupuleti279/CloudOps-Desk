import mongoose from 'mongoose';

const IncidentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  service: {
    type: String,
    required: true,
  },
  severity: {
    type: String,
    enum: ['Critical', 'High', 'Medium', 'Low'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved'],
    default: 'Open',
  },
  assignee: {
    type: String,
    default: 'Unassigned',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Incident = mongoose.model('Incident', IncidentSchema);

export default Incident;
