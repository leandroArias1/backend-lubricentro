import { Router } from 'express';
import { createMovement } from '../controllers/movements.controller.js';

const router = Router();



router.post('/', createMovement);

export default router;
