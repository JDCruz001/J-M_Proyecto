/**
 * server.js — Servidor local para J&M Muebles
 * Ejecutar: npm install   (solo la primera vez)
 *           node server   (inicia el servidor)
 * Abre en:  http://localhost:3000
 */

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// Servir todos los archivos estáticos desde esta carpeta
app.use(express.static(path.join(__dirname)));

// Cualquier ruta desconocida → index.html (SPA fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log('');
  console.log('  ┌─────────────────────────────────────────┐');
  console.log('  │   J&M Muebles — Servidor iniciado ✓     │');
  console.log(`  │   http://localhost:${PORT}                  │`);
  console.log('  │   Ctrl+C para detener                   │');
  console.log('  └─────────────────────────────────────────┘');
  console.log('');
});
