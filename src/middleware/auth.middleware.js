import passport from 'passport';

// Middleware para autenticación JWT
export const authenticateJWT = passport.authenticate('jwt', { session: false });

// Middleware para autorización por roles
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        status: 'error', 
        message: 'Usuario no autenticado' 
      });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        status: 'error', 
        message: 'No tienes permisos para realizar esta acción' 
      });
    }
    
    next();
  };
};

// Atajos de autorización comunes
export const requireAdmin = authorize('admin');
export const requireUser = authorize('user');

// Middleware para verificar si el usuario es el propietario o admin
export const isOwnerOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ 
      status: 'error', 
      message: 'Usuario no autenticado' 
    });
  }
  
  const userId = req.params.id || req.params.userId;
  
  if (req.user.role === 'admin' || req.user._id.toString() === userId) {
    return next();
  }
  
  return res.status(403).json({ 
    status: 'error', 
    message: 'No tienes permisos para realizar esta acción' 
  });
};

