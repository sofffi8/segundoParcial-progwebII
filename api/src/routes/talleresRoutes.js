import { Router } from 'express';
import { obtener, obtenerPorId } from '../controllers/talleresController.js';

const router = Router();

router.get('/', obtener);
router.get('/:id', obtenerPorId);

export default router;