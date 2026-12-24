import mongoose from 'mongoose';

const text = { type: String, required: true, trim: true };
const schema = new mongoose.Schema({
  studentName: text,
  rollNumber: { ...text, uppercase: true },
  email: { ...text, lowercase: true, match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'] },
  department: text,
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
}, { timestamps: true });

// one registration per student per event
schema.index({ eventId: 1, rollNumber: 1 }, { unique: true });

export default mongoose.model('Registration', schema);
