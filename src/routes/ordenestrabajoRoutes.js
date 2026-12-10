
const express = require('express');
const router = express.Router();

const ordenes = require('../controllers/ordenestrabajoController');

router.get('/', ordenes.obtenerOrdenes);
router.get('/:id', ordenes.obtenerOrdenPorId);
router.post('/', ordenes.crearOrden);
router.put('/:id/detalles', ordenes.agregarObservacionTecnica);

module.exports = router;
