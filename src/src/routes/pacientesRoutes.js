
const express = require('express');
const router = express.Router();

const {
    crearPaciente,
    obtenerPacientePorId
} = require('../controllers/pacientesController');

// Registrar paciente
router.post('/', crearPaciente);

// Obtener paciente por ID
router.get('/:id', obtenerPacientePorId);

module.exports = router;
