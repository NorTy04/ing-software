
const express = require('express');
const router = express.Router();

const recetas = require('../controllers/recetasController');

router.get('/', recetas.obtenerRecetas);
router.get('/:id', recetas.obtenerRecetaPorId);
router.post('/', recetas.crearReceta);

module.exports = router;
