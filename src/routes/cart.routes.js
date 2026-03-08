import express from 'express';
import {
  addProductToCart,
  purchaseCart
} from '../controllers/cart.controller.js';
import { authenticateJWT, requireUser } from '../middleware/auth.middleware.js';

const router = express.Router();

// Solo el usuario puede agregar productos a su carrito
router.post(
  '/:cartId/products/:productId',
  authenticateJWT,
  requireUser,
  addProductToCart
);

// Solo el usuario puede finalizar la compra de su carrito
router.post('/:cartId/purchase', authenticateJWT, requireUser, purchaseCart);

export default router;

