import Product from '../models/Product.js';

// Obtener todos los productos (público)
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      status: 'success',
      data: { products }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener productos',
      error: error.message
    });
  }
};

// Crear producto (solo admin)
export const createProduct = async (req, res) => {
  try {
    const { title, description, price, stock } = req.body;

    if (!title || price === undefined || stock === undefined) {
      return res.status(400).json({
        status: 'error',
        message: 'Título, precio y stock son requeridos'
      });
    }

    const product = await Product.create({
      title,
      description,
      price,
      stock,
      owner: req.user?._id || null
    });

    res.status(201).json({
      status: 'success',
      message: 'Producto creado exitosamente',
      data: { product }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al crear producto',
      error: error.message
    });
  }
};

// Actualizar producto (solo admin)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true
    });

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Producto actualizado exitosamente',
      data: { product }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar producto',
      error: error.message
    });
  }
};

// Eliminar producto (solo admin)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Producto eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar producto',
      error: error.message
    });
  }
};

