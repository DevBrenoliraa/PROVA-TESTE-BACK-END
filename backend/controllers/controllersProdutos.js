const path = require('path');
const fs = require('fs');

const dadosProdutos = path.join(__dirname, '../data/produtos.json');

const listarProdutos = (req, res) => {
    try {
        if(!fs.existsSync(dadosProdutos)) {
            return res.json([]);
        };

        const produtos = JSON.parse(fs.readFileSync(dadosProdutos, 'utf-8'));
        res.json(produtos);

    } catch (error) {
        res.status(500).json({
            error: 'erro ao ler o arquivo produtos.json',
            datails: error.message
        });
    };
};

module.exports = { listarProdutos };