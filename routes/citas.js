const express = require('express');
const router = express.Router();
const CitasController = require('../controllers/citasController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, CitasController.getAll);
router.get('/:id', auth, CitasController.getById);
router.post('/', auth, CitasController.create);
router.put('/:id', auth, CitasController.update);
router.delete('/:id', auth, CitasController.delete);

module.exports = router;