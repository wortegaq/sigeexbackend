const express = require('express');
const router = express.Router();
const MedicosController = require('../controllers/medicosController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, MedicosController.getAll);
router.get('/:id', auth, MedicosController.getById);
router.post('/', auth, MedicosController.create);
router.put('/:id', auth, MedicosController.update);
router.delete('/:id', auth, MedicosController.delete);

module.exports = router;