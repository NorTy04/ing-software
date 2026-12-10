const express = require('express');
const router = express.Router();

const {
  obtenerPacientes,
  crearPaciente,
  actualizarPaciente,
  eliminarPaciente,
  obtenerPacientePorId,
  obtenerPaciente,
  buscarPacientePorRut
} = require('../controllers/pacientesController');

// GET: Obtener pacientes
router.get('/', obtenerPacientes);

router.get('/rut/:rut', buscarPacientePorRut);

// GET: Obtener pacientes por búsqueda
router.get('/recetas', obtenerPaciente);

// POST: Crear paciente
router.post('/', crearPaciente);

// GET: Obtener paciente por ID
router.get('/:id',obtenerPacientePorId);

// PUT: Actualizar paciente
router.put('/:id', actualizarPaciente);

// DELETE: Eliminar paciente
router.delete('/:id', eliminarPaciente);

module.exports = router;