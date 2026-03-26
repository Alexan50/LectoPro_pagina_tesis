const express      = require('express');
const jwt          = require('jsonwebtoken');
const User         = require('../models/User');
const { protect }  = require('../middleware/auth');
const router       = express.Router();

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    const existe = await User.findOne({ where: { email } });
    if (existe) return res.status(400).json({ message: 'El usuario ya existe' });

    const user = await User.create({ nombre, email, password, rol });
    res.status(201).json({
      token: generateToken(user.id),
      user:  { nombre: user.nombre, rol: user.rol }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Credenciales incorrectas' });

    res.json({
      token: generateToken(user.id),
      user:  { nombre: user.nombre, rol: user.rol }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/usuarios
router.get('/usuarios', protect, async (req, res) => {
  try {
    const usuarios = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['created_at', 'DESC']]
    });
    res.json(usuarios);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;