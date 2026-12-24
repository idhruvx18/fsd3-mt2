import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export const addEvent = async (req, res, next) => {
  try { res.status(201).json(await Event.create(req.body)); }
  catch (err) { next(err); }
};

export const getEvents = async (req, res, next) => {
  try { res.json(await Event.find().sort({ eventDate: 1 })); }
  catch (err) { next(err); }
};

export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    await Registration.deleteMany({ eventId: event._id });
    res.json({ message: 'Event deleted' });
  } catch (err) { next(err); }
};
