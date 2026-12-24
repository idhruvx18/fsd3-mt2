import mongoose from 'mongoose';

const text = { type: String, required: true, trim: true };
const schema = new mongoose.Schema({
  title: text,
  description: text,
  category: { ...text, enum: ['Workshop', 'Seminar', 'Hackathon', 'Competition'] },
  venue: text,
  eventDate: { type: Date, required: true },
  maxParticipants: { type: Number, required: true, min: 1 },
}, { timestamps: true });

export default mongoose.model('Event', schema);
