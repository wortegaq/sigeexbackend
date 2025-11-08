const express = require('express');
const router = express.Router();
const RolesController = require('../controllers/rolesController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, RolesController.getAll);
router.get('/:id', auth, RolesController.getById);
router.post('/', auth, RolesController.create);
router.put('/:id', auth, RolesController.update);
router.delete('/:id', auth, RolesController.delete);

// Endpoint para asignar rol a usuario
router.post('/asignar', auth, RolesController.asignarRol);

module.exports = router;