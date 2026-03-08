import passport from 'passport';
import crypto from 'crypto';
import { generateToken } from '../utils/jwt.utils.js';
import userRepository from '../repositories/user.repository.js';
import { userToPublicDTO } from '../dto/user.dto.js';
import { sendPasswordResetEmail } from '../config/mailer.js';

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
    
    const userDTO = userToPublicDTO(req.user);
    
    res.status(200).json({
      status: 'success',
      data: {
        user: userDTO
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

// Solicitar recuperación de contraseña
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        status: 'error',
        message: 'El email es requerido'
      });
    }

    const user = await userRepository.getUserByEmail(email);

    // Para no filtrar si un email existe o no, devolvemos siempre éxito
    if (!user) {
      return res.status(200).json({
        status: 'success',
        message: 'Si el email existe, se enviará un enlace de recuperación'
      });
    }

    const token = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hora

    await userRepository.saveUser(user);
    await sendPasswordResetEmail(user, token);

    res.status(200).json({
      status: 'success',
      message: 'Si el email existe, se enviará un enlace de recuperación'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al solicitar recuperación de contraseña',
      error: error.message
    });
  }
};

// Restablecer contraseña usando token
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Token y nueva contraseña son requeridos'
      });
    }

    const user = await userRepository.getUserByResetToken(token);

    if (
      !user ||
      !user.resetPasswordExpires ||
      user.resetPasswordExpires.getTime() < Date.now()
    ) {
      return res.status(400).json({
        status: 'error',
        message: 'El enlace de recuperación es inválido o ha expirado'
      });
    }

    // Evitar que la nueva contraseña sea igual a la anterior
    if (user.comparePassword(password)) {
      return res.status(400).json({
        status: 'error',
        message: 'La nueva contraseña no puede ser igual a la anterior'
      });
    }

    user.password = password; // Se encriptará en el pre-save
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await userRepository.saveUser(user);

    res.status(200).json({
      status: 'success',
      message: 'Contraseña restablecida correctamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al restablecer contraseña',
      error: error.message
    });
  }
};


