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


router.get('/', obtenerPacientes);
router.get('/rut/:rut', buscarPacientePorRut);
router.get('/recetas', obtenerPaciente);
router.post('/', crearPaciente);
router.get('/:id',obtenerPacientePorId);
router.put('/:id', actualizarPaciente);
router.delete('/:id', eliminarPaciente);

module.exports = router;