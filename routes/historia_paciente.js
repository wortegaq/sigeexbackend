const express = require('express');
const router = express.Router();
const HistoriaPacienteController = require('../controllers/historia_pacienteController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, HistoriaPacienteController.getAll);
router.get('/:id', auth, HistoriaPacienteController.getById);
router.post('/', auth, HistoriaPacienteController.create);
router.put('/:id', auth, HistoriaPacienteController.update);
router.delete('/:id', auth, HistoriaPacienteController.delete);

module.exports = router;