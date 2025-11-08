const express = require('express');
const router = express.Router();
const SeguimientosController = require('../controllers/seguimientosController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, SeguimientosController.getAll);
router.get('/:id', auth, SeguimientosController.getById);
router.post('/', auth, SeguimientosController.create);
router.put('/:id', auth, SeguimientosController.update);
router.delete('/:id', auth, SeguimientosController.delete);

module.exports = router;