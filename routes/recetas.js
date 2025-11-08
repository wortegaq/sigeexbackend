const express = require('express');
const router = express.Router();
const RecetasController = require('../controllers/recetasController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, RecetasController.getAll);
router.get('/:id', auth, RecetasController.getById);
router.post('/', auth, RecetasController.create);
router.put('/:id', auth, RecetasController.update);
router.delete('/:id', auth, RecetasController.delete);

module.exports = router;