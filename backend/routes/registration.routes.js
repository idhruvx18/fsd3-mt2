import { Router } from 'express';
import { register, getRegistrations } from '../controllers/registration.controller.js';

const router = Router();
router.route('/').post(register).get(getRegistrations);
export default router;
