const express = require('express');
const router = express.Router();
const AdjuntosController = require('../controllers/adjuntosController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, AdjuntosController.getAll);
router.get('/:id', auth, AdjuntosController.getById);
router.post('/', auth, AdjuntosController.create);
router.put('/:id', auth, AdjuntosController.update);
router.delete('/:id', auth, AdjuntosController.delete);

module.exports = router;