import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export const register = async (req, res, next) => {
  try {
    const registration = new Registration(req.body);
    await registration.validate();
    const event = await Event.findById(registration.eventId);
    if (!event) return res.status(404).json({ message: 'Selected event does not exist' });
    const { eventId, rollNumber } = registration;
    if (await Registration.exists({ eventId, rollNumber }))
      return res.status(409).json({ message: 'This student is already registered for this event' });
    if (await Registration.countDocuments({ eventId }) >= event.maxParticipants)
      return res.status(409).json({ message: 'This event is full' });
    res.status(201).json(await registration.save());
  } catch (err) { next(err); }
};

export const getRegistrations = async (req, res, next) => {
  try { res.json(await Registration.find().populate('eventId').sort({ createdAt: -1 })); }
  catch (err) { next(err); }
};
