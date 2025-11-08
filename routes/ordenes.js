const express = require('express');
const router = express.Router();
const OrdenesController = require('../controllers/ordenesController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, OrdenesController.getAll);
router.get('/:id', auth, OrdenesController.getById);
router.post('/', auth, OrdenesController.create);
router.put('/:id', auth, OrdenesController.update);
router.delete('/:id', auth, OrdenesController.delete);

module.exports = router;