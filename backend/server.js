const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'frontend/public')));

app.get('/status/servidor', (req, res) => {
    res.json({
        status: 'ok',
        message: 'servidor rodando com sucesso',
        date: new Date(),
        version: 'v01.0.0'
    });
});

const controllersProdutos = require('./controllers/controllersProdutos.js');
app.get('/api/produtos', controllersProdutos.listarProdutos);

app.listen(port, () => {
    console.log(`Servidor rodando em: http://localhost:${port}`);
});