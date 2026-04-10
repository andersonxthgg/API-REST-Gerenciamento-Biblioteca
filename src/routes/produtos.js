const express = require('express');
const router = express.Router();

// Simulação de banco de dados de livros
const livros = [
    { id: 1, titulo: "Dom Casmurro", autor: "Machado de Assis" },
    { id: 2, titulo: "O Alquimista", autor: "Paulo Coelho" }
];

// Rota para listar todos os livros (Exercício 2)
router.get('/', (req, res) => {
    res.status(200).json(livros);
});

module.exports = router;