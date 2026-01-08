
import { FileContent } from './types';

export const BACKEND_PROJECT_STRUCTURE = [
  { name: 'src/', type: 'folder', children: [
    { name: 'config/', type: 'folder', children: ['database.js'] },
    { name: 'controllers/', type: 'folder', children: ['user.controller.js', 'auth.controller.js'] },
    { name: 'middlewares/', type: 'folder', children: ['auth.middleware.js', 'error.middleware.js'] },
    { name: 'models/', type: 'folder', children: ['user.model.js'] },
    { name: 'routes/', type: 'folder', children: ['user.routes.js', 'auth.routes.js'] },
    { name: 'validations/', type: 'folder', children: ['user.validation.js'] },
    { name: 'app.js', type: 'file' },
    { name: 'server.js', type: 'file' },
  ]},
  { name: '.env', type: 'file' },
  { name: 'package.json', type: 'file' }
];

export const BACKEND_FILES: FileContent[] = [
  {
    path: '.env',
    description: 'Environment variables configuration',
    language: 'bash',
    content: `PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=gestion_utilisateurs_api
JWT_SECRET=your_super_secret_key_12345
JWT_EXPIRES_IN=24h`
  },
  {
    path: 'package.json',
    description: 'Project dependencies and scripts',
    language: 'json',
    content: `{
  "name": "gestion-utilisateurs-api",
  "version": "1.0.0",
  "description": "API REST de gestion d'utilisateurs avec Express et MySQL",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  },
  "dependencies": {
    "bcrypt": "^5.1.1",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "mysql2": "^3.6.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}`
  },
  {
    path: 'src/config/database.js',
    description: 'Database connection configuration using mysql2/promise',
    language: 'javascript',
    content: `const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;`
  },
  {
    path: 'src/models/user.model.js',
    description: 'Data access layer for User entity',
    language: 'javascript',
    content: `const db = require('../config/database');

class User {
  static async create({ name, email, password }) {
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, name, email, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async findAll() {
    const [rows] = await db.execute(
      'SELECT id, name, email, created_at, updated_at FROM users'
    );
    return rows;
  }

  static async update(id, { name, email }) {
    await db.execute(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, id]
    );
    return true;
  }

  static async delete(id) {
    await db.execute('DELETE FROM users WHERE id = ?', [id]);
    return true;
  }
}

module.exports = User;`
  },
  {
    path: 'src/validations/user.validation.js',
    description: 'Input validation logic',
    language: 'javascript',
    content: `const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/);
};

exports.validateRegister = (data) => {
  const errors = [];
  if (!data.name || data.name.length < 2) errors.push("Nom invalide");
  if (!data.email || !validateEmail(data.email)) errors.push("Email invalide");
  if (!data.password || data.password.length < 6) errors.push("Mot de passe (min 6 caractères)");
  return errors;
};

exports.validateLogin = (data) => {
  const errors = [];
  if (!data.email || !validateEmail(data.email)) errors.push("Email requis");
  if (!data.password) errors.push("Mot de passe requis");
  return errors;
};`
  },
  {
    path: 'src/middlewares/auth.middleware.js',
    description: 'JWT validation middleware',
    language: 'javascript',
    content: `const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    if (!token) throw new Error();
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userData = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Authentification échouée'
    });
  }
};`
  },
  {
    path: 'src/middlewares/error.middleware.js',
    description: 'Centralized error handling',
    language: 'javascript',
    content: `module.exports = (err, req, res, next) => {
  console.error(err.stack);
  
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Erreur interne du serveur',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};`
  },
  {
    path: 'src/controllers/auth.controller.js',
    description: 'Authentication logic (Register & Login)',
    language: 'javascript',
    content: `const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { validateRegister, validateLogin } = require('../validations/user.validation');

exports.register = async (req, res, next) => {
  try {
    const errors = validateRegister(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });

    const existingUser = await User.findByEmail(req.body.email);
    if (existingUser) return res.status(409).json({ message: "Email déjà utilisé" });

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const userId = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword
    });

    res.status(201).json({ message: "Utilisateur créé", userId });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const errors = validateLogin(req.body);
    if (errors.length > 0) return res.status(400).json({ errors });

    const user = await User.findByEmail(req.body.email);
    if (!user) return res.status(401).json({ message: "Identifiants incorrects" });

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Identifiants incorrects" });

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({ message: "Connexion réussie", token });
  } catch (err) { next(err); }
};`
  },
  {
    path: 'src/controllers/user.controller.js',
    description: 'User CRUD operations',
    language: 'javascript',
    content: `const User = require('../models/user.model');

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (err) { next(err); }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.status(200).json(user);
  } catch (err) { next(err); }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    await User.update(req.params.id, { name, email });
    res.status(200).json({ message: "Utilisateur mis à jour" });
  } catch (err) { next(err); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    await User.delete(req.params.id);
    res.status(200).json({ message: "Utilisateur supprimé" });
  } catch (err) { next(err); }
};`
  },
  {
    path: 'src/routes/auth.routes.js',
    description: 'Authentication endpoints',
    language: 'javascript',
    content: `const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;`
  },
  {
    path: 'src/routes/user.routes.js',
    description: 'Protected user management endpoints',
    language: 'javascript',
    content: `const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Appliquer le middleware d'authentification à toutes les routes
router.use(authMiddleware);

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;`
  },
  {
    path: 'src/app.js',
    description: 'Express application initialization',
    language: 'javascript',
    content: `const express = require('express');
const app = express();
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const errorMiddleware = require('./middlewares/error.middleware');

// Middleware JSON
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Middleware d'erreur global
app.use(errorMiddleware);

module.exports = app;`
  },
  {
    path: 'src/server.js',
    description: 'Entry point to start the server',
    language: 'javascript',
    content: `const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(\`Serveur démarré sur le port \${PORT}\`);
});`
  }
];

export const SQL_SCRIPT = `CREATE DATABASE IF NOT EXISTS gestion_utilisateurs_api;
USE gestion_utilisateurs_api;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;`;
