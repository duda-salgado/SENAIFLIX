const express = require('express');
const { authenticate, isAdmin } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// Todas as rotas admin requerem autenticação e permissão de admin
router.use(authenticate);
router.use(isAdmin);

// Listar todos os usuários
router.get('/users', async (req, res) => {
  try {
    const users = await User.getAll();
    res.json({ users });
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    res.status(500).json({ message: 'Erro ao buscar usuários' });
  }
});

// Estatísticas da plataforma
router.get('/stats', async (req, res) => {
  try {
    const users = await User.getAll();
    const stats = {
      totalUsers: users.length,
      totalAdmins: users.filter(u => u.role === 'admin').length,
      totalRegularUsers: users.filter(u => u.role === 'user').length
    };
    res.json({ stats });
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    res.status(500).json({ message: 'Erro ao buscar estatísticas' });
  }
});

module.exports = router;

