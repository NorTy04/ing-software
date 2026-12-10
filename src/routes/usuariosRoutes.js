
const express = require('express');
const router = express.Router();

const usuarios = require('../controllers/usuariosController');

router.get('/', usuarios.obtenerUsuarios);
router.get('/:id', usuarios.obtenerUsuarioPorId);
router.post('/', usuarios.crearUsuario);
router.post('/login', usuarios.login);

module.exports = router;
