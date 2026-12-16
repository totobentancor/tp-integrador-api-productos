const express = require('express');
const router = express.Router();
const { getListado, getNuevo, postUsuario, getEditar, postModificar, postEstado } = require('../controllers/usuarios');

router.get('/', getListado);
router.get('/nuevo', getNuevo);   
router.post('/', postUsuario);
router.get('/:id', getEditar);
router.post('/:id', postModificar);
router.post('/:id/estado', postEstado);

module.exports = router;