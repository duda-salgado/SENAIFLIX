const fs = require('fs-extra');
const path = require('path');

/**
 * Extrai o ID do vídeo do YouTube a partir da URL
 */
function extractYouTubeId(url) {
  if (!url) return null;
  
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

/**
 * Converte URL do YouTube para formato de embed
 */
function convertToEmbedUrl(url) {
  const videoId = extractYouTubeId(url);
  if (!videoId) return null;
  return `https://www.youtube.com/embed/${videoId}`;
}

/**
 * Parse de arquivo .txt de aula
 */
async function parseAulaFile(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    
    const aula = {
      linkYoutube: null,
      embedUrl: null,
      texto: '',
      exercicio: ''
    };

    // Extrair link do YouTube
    const linkMatch = content.match(/Link Youtube:\s*(.+?)(?:\n|$)/i);
    if (linkMatch) {
      aula.linkYoutube = linkMatch[1].trim();
      aula.embedUrl = convertToEmbedUrl(aula.linkYoutube);
    }

    // Extrair texto explicativo
    const textoMatch = content.match(/Texto:\s*\n\n(.+?)(?:\n\nExercício|$)/is);
    if (textoMatch) {
      aula.texto = textoMatch[1].trim();
    }

    // Extrair exercício
    const exercicioMatch = content.match(/Exercício sugerido:\s*(.+?)$/is);
    if (exercicioMatch) {
      aula.exercicio = exercicioMatch[1].trim();
    }

    return aula;
  } catch (error) {
    console.error(`Erro ao ler arquivo ${filePath}:`, error);
    throw error;
  }
}

/**
 * Lista todas as aulas de uma linguagem
 */
async function getAulasByLanguage(language) {
  try {
    const aulasDir = path.join(__dirname, '../../Aulas', language);
    
    // Verificar se o diretório existe
    const exists = await fs.pathExists(aulasDir);
    if (!exists) {
      return [];
    }

    // Ler arquivos .txt do diretório
    const files = await fs.readdir(aulasDir);
    const txtFiles = files.filter(file => file.endsWith('.txt')).sort();

    const aulas = [];
    for (const file of txtFiles) {
      const filePath = path.join(aulasDir, file);
      const aulaData = await parseAulaFile(filePath);
      
      aulas.push({
        id: file.replace('.txt', ''),
        nome: `Aula ${file.replace('aula', '').replace('.txt', '')}`,
        arquivo: file,
        ...aulaData
      });
    }

    return aulas;
  } catch (error) {
    console.error(`Erro ao buscar aulas de ${language}:`, error);
    throw error;
  }
}

/**
 * Busca uma aula específica
 */
async function getAulaById(language, aulaId) {
  try {
    const filePath = path.join(__dirname, '../../Aulas', language, `${aulaId}.txt`);
    
    const exists = await fs.pathExists(filePath);
    if (!exists) {
      return null;
    }

    const aulaData = await parseAulaFile(filePath);
    return {
      id: aulaId,
      nome: `Aula ${aulaId.replace('aula', '')}`,
      arquivo: `${aulaId}.txt`,
      ...aulaData
    };
  } catch (error) {
    console.error(`Erro ao buscar aula ${aulaId} de ${language}:`, error);
    throw error;
  }
}

/**
 * Lista todas as linguagens disponíveis
 */
async function getAvailableLanguages() {
  try {
    const aulasDir = path.join(__dirname, '../../Aulas');
    const exists = await fs.pathExists(aulasDir);
    
    if (!exists) {
      return [];
    }

    const items = await fs.readdir(aulasDir, { withFileTypes: true });
    const languages = items
      .filter(item => item.isDirectory())
      .map(item => item.name);

    return languages;
  } catch (error) {
    console.error('Erro ao buscar linguagens:', error);
    throw error;
  }
}

module.exports = {
  parseAulaFile,
  getAulasByLanguage,
  getAulaById,
  getAvailableLanguages,
  extractYouTubeId,
  convertToEmbedUrl
};

