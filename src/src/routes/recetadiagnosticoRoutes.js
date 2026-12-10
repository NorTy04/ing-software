
const express = require('express');
const router = express.Router();

const recetaDiagnostico = require('../controllers/recetadiagnosticoController');

router.get('/', recetaDiagnostico.obtenerRecetaDiagnosticos);
router.get('/receta/:id', recetaDiagnostico.obtenerDiagnosticosPorReceta);
router.post('/', recetaDiagnostico.crearRecetaDiagnostico);


module.exports = router;
