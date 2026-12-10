
const express = require('express');
const router = express.Router();

const diagnostico = require('../controllers/diagnosticoController');

router.get('/', diagnostico.obtenerDiagnosticos);
router.get('/:id', diagnostico.obtenerDiagnosticoPorId);
router.post('/', diagnostico.crearDiagnostico);

module.exports = router;
