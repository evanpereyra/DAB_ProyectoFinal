import express from 'express';
import { login, logout, getCurrentUser } from '../controllers/auth.controller.js';
import { authenticateJWT } from '../middleware/auth.middleware.js';

const router = express.Router();

// Ruta de login
router.post('/login', login);

// Ruta de logout
router.post('/logout', authenticateJWT, logout);

// Ruta para obtener usuario actual (validado por JWT)
router.get('/current', authenticateJWT, getCurrentUser);

export default router;

