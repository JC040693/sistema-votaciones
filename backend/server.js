
const express = require('express');

const app = express();
const PORT = 3000;

// Permitir comunicación con Angular
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

// Recibir datos JSON
app.use(express.json());

// Arreglo en memoria
let votos = [];

// GET: consultar todas las propuestas
app.get('/api/votos', (req, res) => {
  res.json(votos);
});

// POST: agregar una propuesta
app.post('/api/votos', (req, res) => {
  const { titulo, descripcion } = req.body;

  if (!titulo || !descripcion) {
    return res.status(400).json({
      success: false,
      mensaje: 'El título y la descripción son obligatorios.'
    });
  }

  const nuevoVoto = {
    id: Date.now(),
    titulo,
    descripcion,
    votosPositivos: 0,
    votosNegativos: 0
  };

  votos.push(nuevoVoto);

  res.status(201).json({
    success: true,
    mensaje: 'Propuesta registrada correctamente.',
    voto: nuevoVoto
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`API de votaciones ejecutándose en http://localhost:${PORT}`);
});
