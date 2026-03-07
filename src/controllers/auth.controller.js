import passport from 'passport';
import { generateToken } from '../utils/jwt.utils.js';

// Login de usuario
export const login = (req, res, next) => {
  passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) {
      return res.status(500).json({
        status: 'error',
        message: 'Error en el servidor',
        error: err.message
      });
    }
    
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: info.message || 'Credenciales inválidas'
      });
    }
    
    // Generar token JWT
    const token = generateToken(user);
    
    // Opcional: guardar token en cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 horas
    });
    
    res.status(200).json({
      status: 'success',
      message: 'Login exitoso',
      data: {
        user: user.toJSON(),
        token
      }
    });
  })(req, res, next);
};

// Logout de usuario
export const logout = (req, res) => {
  res.clearCookie('token');
  res.status(200).json({
    status: 'success',
    message: 'Logout exitoso'
  });
};

// Obtener usuario actual (validado por JWT)
export const getCurrentUser = (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Usuario no autenticado'
      });
    }
    
    res.status(200).json({
      status: 'success',
      data: {
        user: req.user.toJSON()
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuario actual',
      error: error.message
    });
  }
};

