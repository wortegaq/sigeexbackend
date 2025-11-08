const express = require('express');
const router = express.Router();
const PacientesController = require('../controllers/pacientesController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, PacientesController.getAll);
router.get('/:id', auth, PacientesController.getById);
router.post('/', auth, PacientesController.create);
router.put('/:id', auth, PacientesController.update);
router.delete('/:id', auth, PacientesController.delete);

module.exports = router;