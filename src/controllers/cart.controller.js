import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Agregar producto al carrito (solo usuario)
export const addProductToCart = async (req, res) => {
  try {
    const { cartId, productId } = req.params;
    const { quantity = 1 } = req.body;

    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Usuario no autenticado'
      });
    }

    const cart = await Cart.findById(cartId);

    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    if (cart.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'No puedes modificar un carrito que no es tuyo'
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    const existingItem = cart.products.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.products.push({
        product: product._id,
        quantity: Number(quantity)
      });
    }

    cart.total = cart.products.reduce(
      (acc, item) => acc + item.quantity * (item.product.price || 0),
      0
    );

    await cart.save();

    res.status(200).json({
      status: 'success',
      message: 'Producto agregado al carrito',
      data: { cart }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al agregar producto al carrito',
      error: error.message
    });
  }
};

// Finalizar compra (solo usuario)
export const purchaseCart = async (req, res) => {
  try {
    const { cartId } = req.params;

    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Usuario no autenticado'
      });
    }

    const cart = await Cart.findById(cartId).populate('products.product');

    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    if (cart.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'No puedes comprar un carrito que no es tuyo'
      });
    }

    if (!cart.products.length) {
      return res.status(400).json({
        status: 'error',
        message: 'El carrito está vacío'
      });
    }

    const total = cart.products.reduce((acc, item) => {
      const price = item.product?.price || 0;
      return acc + item.quantity * price;
    }, 0);

    res.status(200).json({
      status: 'success',
      message: 'Compra realizada exitosamente',
      data: {
        cartId: cart._id,
        userId: req.user._id,
        total,
        items: cart.products
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al procesar la compra',
      error: error.message
    });
  }
};

