// server.js
const express = require('express');
const { getRomsByDevice } = require('./romsData.js');

const app = express();
const PORT = 3000;

// ========================================
// rotas q eu usei
// ========================================

// Página inicial
app.get('/', (req, res) => {
  res.send('API de ROMs do Moto G34!');
});

// Listar todas as ROMs
app.get('/api/roms', (req, res) => {
  const roms = getRomsByDevice('motog34');
  res.json({
    total: roms.length,
    roms: roms
  });
});

// Buscar ROM por nome
app.get('/api/roms/:nome', (req, res) => {
  const roms = getRomsByDevice('motog34');
  const nome = req.params.nome;
  
  const rom = roms.find(r => 
    r.name.toLowerCase() === nome.toLowerCase()
  );
  
  if (rom) {
    res.json(rom);
  } else {
    res.status(404).json({ 
      erro: 'ROM não encontrada',
      nome_buscado: nome 
    });
  }
});

// Filtrar por versão do Android
app.get('/api/roms/versao/:android', (req, res) => {
  const roms = getRomsByDevice('motog34');
  const versao = req.params.android;
  
  const filtradas = roms.filter(r => 
    r.version.includes(versao)
  );
  
  res.json({
    versao_buscada: versao,
    total: filtradas.length,
    roms: filtradas
  });
});

// ========================================
// aqui tento iniciar o servidor
// ========================================
app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
  console.log(`Total de ROMs disponíveis: ${getRomsByDevice('motog34').length}`);
  console.log('\nRotas disponíveis:');
  console.log(`  GET /api/roms              - Lista todas ROMs`);
  console.log(`  GET /api/roms/:nome        - Busca ROM específica`);
  console.log(`  GET /api/roms/versao/:android - Filtra por Android`);
});
