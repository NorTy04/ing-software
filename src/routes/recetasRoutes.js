const express = require('express');
const router = express.Router();

const recetas = require('../controllers/recetasController');

router.get('/', recetas.obtenerRecetas);

router.get('/paciente/:id', recetas.obtenerHistorialRecetas);

router.get('/:id', recetas.obtenerRecetaPorId);

router.post('/', recetas.crearReceta);

router.put('/:id', recetas.actualizarReceta);

router.delete('/:id', recetas.eliminarReceta);

module.exports = router;
