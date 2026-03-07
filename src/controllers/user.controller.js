import User from '../models/User.js';
import { generateToken } from '../utils/jwt.utils.js';

// Crear un nuevo usuario
export const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body;
    
    // Validar campos requeridos
    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Todos los campos son requeridos'
      });
    }
    
    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'El email ya está registrado'
      });
    }
    
    // Crear nuevo usuario (la contraseña se encripta automáticamente en el pre-save hook)
    const newUser = new User({
      first_name,
      last_name,
      email: email.toLowerCase(),
      age,
      password, // Se encriptará automáticamente
      role: role || 'user'
    });
    
    await newUser.save();
    
    // Generar token JWT
    const token = generateToken(newUser);
    
    res.status(201).json({
      status: 'success',
      message: 'Usuario creado exitosamente',
      data: {
        user: newUser.toJSON(),
        token
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al crear usuario',
      error: error.message
    });
  }
};

// Obtener todos los usuarios (solo admin)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').populate('cart');
    
    res.status(200).json({
      status: 'success',
      data: {
        users,
        total: users.length
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuarios',
      error: error.message
    });
  }
};

// Obtener un usuario por ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findById(id).select('-password').populate('cart');
    
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }
    
    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuario',
      error: error.message
    });
  }
};

// Actualizar un usuario
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, age, password, role, cart } = req.body;
    
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }
    
    // Actualizar campos
    if (first_name) user.first_name = first_name;
    if (last_name) user.last_name = last_name;
    if (email) {
      // Verificar si el nuevo email ya existe
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser && existingUser._id.toString() !== id) {
        return res.status(400).json({
          status: 'error',
          message: 'El email ya está en uso'
        });
      }
      user.email = email.toLowerCase();
    }
    if (age !== undefined) user.age = age;
    if (password) user.password = password; // Se encriptará automáticamente
    if (role && req.user.role === 'admin') user.role = role;
    if (cart !== undefined) user.cart = cart;
    
    await user.save();
    
    res.status(200).json({
      status: 'success',
      message: 'Usuario actualizado exitosamente',
      data: {
        user: user.toJSON()
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar usuario',
      error: error.message
    });
  }
};

// Eliminar un usuario
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Usuario no encontrado'
      });
    }
    
    res.status(200).json({
      status: 'success',
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar usuario',
      error: error.message
    });
  }
};

