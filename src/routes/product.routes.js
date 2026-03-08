import express from 'express';
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/product.controller.js';
import { authenticateJWT, requireAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Público: listado de productos
router.get('/', getAllProducts);

// Solo administrador puede crear, actualizar y eliminar productos
router.post('/', authenticateJWT, requireAdmin, createProduct);
router.put('/:id', authenticateJWT, requireAdmin, updateProduct);
router.delete('/:id', authenticateJWT, requireAdmin, deleteProduct);

export default router;

