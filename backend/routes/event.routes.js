import { Router } from 'express';
import { addEvent, getEvents, deleteEvent } from '../controllers/event.controller.js';

const router = Router();
router.route('/').post(addEvent).get(getEvents);
router.delete('/:id', deleteEvent);
export default router;
