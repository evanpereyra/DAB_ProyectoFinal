import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { Strategy as LocalStrategy } from 'passport-local';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Configuración de la estrategia JWT
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromExtractors([
    ExtractJwt.fromAuthHeaderAsBearerToken(),
    ExtractJwt.fromUrlQueryParameter('token'),
    (req) => {
      // También buscar en las cookies
      if (req && req.cookies && req.cookies.token) {
        return req.cookies.token;
      }
      return null;
    }
  ]),
  secretOrKey: process.env.JWT_SECRET || 'your-secret-key-change-in-production'
};

// Estrategia JWT para autenticación
passport.use('jwt', new JwtStrategy(jwtOptions, async (payload, done) => {
  try {
    const user = await User.findById(payload.userId).populate('cart');
    
    if (!user) {
      return done(null, false);
    }
    
    return done(null, user);
  } catch (error) {
    return done(error, false);
  }
}));

// Estrategia Local para login
passport.use('local', new LocalStrategy(
  {
    usernameField: 'email',
    passwordField: 'password'
  },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      
      if (!user) {
        return done(null, false, { message: 'Usuario no encontrado' });
      }
      
      if (!user.comparePassword(password)) {
        return done(null, false, { message: 'Contraseña incorrecta' });
      }
      
      return done(null, user);
    } catch (error) {
      return done(error, false);
    }
  }
));

// Serialización de usuario
passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id).populate('cart');
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;

