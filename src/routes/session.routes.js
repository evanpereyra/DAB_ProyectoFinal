import express from 'express';
import {
  login,
  logout,
  getCurrentUser,
  forgotPassword,
  resetPassword
} from '../controllers/auth.controller.js';
import { authenticateJWT } from '../middleware/auth.middleware.js';

const router = express.Router();

// Ruta de login
router.post('/login', login);

// Ruta de logout
router.post('/logout', authenticateJWT, logout);

// Ruta para obtener usuario actual (validado por JWT)
router.get('/current', authenticateJWT, getCurrentUser);

// Recuperación de contraseña
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;

