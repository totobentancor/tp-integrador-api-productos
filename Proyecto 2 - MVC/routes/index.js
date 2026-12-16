const express = require('express');
const router = express.Router();
const { getInicio } = require('../controllers/controlador');

router.get('/', getInicio);

module.exports = router;