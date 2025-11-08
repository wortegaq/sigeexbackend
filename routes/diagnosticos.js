const express = require('express');
const router = express.Router();
const DiagnosticosController = require('../controllers/diagnosticosController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, DiagnosticosController.getAll);
router.get('/:id', auth, DiagnosticosController.getById);
router.post('/', auth, DiagnosticosController.create);
router.put('/:id', auth, DiagnosticosController.update);
router.delete('/:id', auth, DiagnosticosController.delete);

module.exports = router;