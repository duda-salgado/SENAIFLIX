const express = require('express');
const contentParser = require('../utils/contentParser');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Todas as rotas de conteúdo requerem autenticação
router.use(authenticate);

// Listar linguagens disponíveis
router.get('/languages', async (req, res) => {
  try {
    const languages = await contentParser.getAvailableLanguages();
    res.json({ languages });
  } catch (error) {
    console.error('Erro ao buscar linguagens:', error);
    res.status(500).json({ message: 'Erro ao buscar linguagens disponíveis' });
  }
});

// Listar todas as aulas de uma linguagem
router.get('/:language', async (req, res) => {
  try {
    const { language } = req.params;
    const aulas = await contentParser.getAulasByLanguage(language);
    
    if (aulas.length === 0) {
      return res.status(404).json({ message: 'Linguagem não encontrada ou sem aulas' });
    }

    res.json({ language, aulas });
  } catch (error) {
    console.error('Erro ao buscar aulas:', error);
    res.status(500).json({ message: 'Erro ao buscar aulas' });
  }
});

// Buscar uma aula específica
router.get('/:language/:aulaId', async (req, res) => {
  try {
    const { language, aulaId } = req.params;
    const aula = await contentParser.getAulaById(language, aulaId);
    
    if (!aula) {
      return res.status(404).json({ message: 'Aula não encontrada' });
    }

    res.json({ language, aula });
  } catch (error) {
    console.error('Erro ao buscar aula:', error);
    res.status(500).json({ message: 'Erro ao buscar aula' });
  }
});

module.exports = router;

