const express = require('express');
const router = express.Router();
const ConsultasController = require('../controllers/consultasController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, ConsultasController.getAll);
router.get('/:id', auth, ConsultasController.getById);
router.post('/', auth, ConsultasController.create);
router.put('/:id', auth, ConsultasController.update);
router.delete('/:id', auth, ConsultasController.delete);

module.exports = router;