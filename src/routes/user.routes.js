import express from 'express';
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/user.controller.js';
import { authenticateJWT, authorize, isOwnerOrAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Ruta pública: crear usuario (registro)
router.post('/', createUser);

// Rutas protegidas: requieren autenticación
router.get('/', authenticateJWT, authorize('admin'), getAllUsers);
router.get('/:id', authenticateJWT, isOwnerOrAdmin, getUserById);
router.put('/:id', authenticateJWT, isOwnerOrAdmin, updateUser);
router.delete('/:id', authenticateJWT, isOwnerOrAdmin, deleteUser);

export default router;

