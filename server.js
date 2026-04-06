// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Servir archivos estáticos desde la raíz del proyecto
app.use(express.static(__dirname));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Inicio del servidor para evaluación 
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});