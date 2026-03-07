# Ecommerce Project - Sistema de Usuarios y Autenticación

Este proyecto implementa un sistema completo de CRUD de usuarios con autenticación y autorización usando JWT y Passport.

## Características

- ✅ Modelo de Usuario con todos los campos requeridos
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Estrategias de Passport (JWT y Local)
- ✅ Sistema de login con JWT
- ✅ Ruta `/api/sessions/current` para validar usuario logueado
- ✅ Sistema de autorización por roles

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus configuraciones.

3. Iniciar servidor:
```bash
npm start
```

Para desarrollo con nodemon:
```bash
npm run dev
```

## Estructura del Proyecto

```
src/
├── app.js                 # Aplicación principal
├── config/
│   ├── database.js       # Configuración de MongoDB
│   └── passport.config.js # Configuración de Passport
├── controllers/
│   ├── auth.controller.js # Controladores de autenticación
│   └── user.controller.js  # Controladores de usuarios
├── middleware/
│   └── auth.middleware.js  # Middlewares de autenticación/autorización
├── models/
│   └── User.js            # Modelo de Usuario
├── routes/
│   ├── session.routes.js  # Rutas de sesión
│   └── user.routes.js     # Rutas de usuarios
└── utils/
    └── jwt.utils.js       # Utilidades JWT
```

## Modelo de Usuario

El modelo User incluye:
- `first_name`: String (requerido)
- `last_name`: String (requerido)
- `email`: String (requerido, único)
- `age`: Number (requerido)
- `password`: String (encriptado con bcrypt)
- `cart`: ObjectId (referencia a Cart)
- `role`: String (default: 'user', valores: 'user', 'admin', 'premium')

## Endpoints

### Usuarios (`/api/users`)

- `POST /api/users` - Crear nuevo usuario (público)
- `GET /api/users` - Obtener todos los usuarios (solo admin)
- `GET /api/users/:id` - Obtener usuario por ID (propietario o admin)
- `PUT /api/users/:id` - Actualizar usuario (propietario o admin)
- `DELETE /api/users/:id` - Eliminar usuario (propietario o admin)

### Sesiones (`/api/sessions`)

- `POST /api/sessions/login` - Login de usuario
- `POST /api/sessions/logout` - Logout de usuario
- `GET /api/sessions/current` - Obtener usuario actual (requiere JWT)

## Uso de la API

### Registro de Usuario

```bash
POST /api/users
Content-Type: application/json

{
  "first_name": "Juan",
  "last_name": "Pérez",
  "email": "juan@example.com",
  "age": 25,
  "password": "password123"
}
```

### Login

```bash
POST /api/sessions/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}
```

Respuesta incluye un token JWT que debe usarse en las siguientes peticiones.

### Obtener Usuario Actual

```bash
GET /api/sessions/current
Authorization: Bearer <token>
```

### Usar Token en Peticiones

Incluir el token en el header:
```
Authorization: Bearer <token>
```

O como query parameter:
```
GET /api/users/:id?token=<token>
```

## Autenticación y Autorización

- **Autenticación**: Se realiza mediante JWT tokens
- **Autorización**: Se basa en roles de usuario ('user', 'admin', 'premium')
- **Middleware**: `authenticateJWT` valida el token, `authorize` verifica roles

## Notas

- Las contraseñas se encriptan automáticamente usando `bcrypt.hashSync` antes de guardar
- El token JWT se puede enviar como Bearer token, query parameter o cookie
- Los usuarios solo pueden modificar sus propios datos, excepto los administradores

