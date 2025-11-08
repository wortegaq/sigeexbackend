const express = require('express');
const router = express.Router();
const ResultadosController = require('../controllers/resultadosController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, ResultadosController.getAll);
router.get('/:id', auth, ResultadosController.getById);
router.post('/', auth, ResultadosController.create);
router.put('/:id', auth, ResultadosController.update);
router.delete('/:id', auth, ResultadosController.delete);

module.exports = router;