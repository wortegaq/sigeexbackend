const express = require('express');
const router = express.Router();
const UsuarioRolController = require('../controllers/usuario_rolController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, UsuarioRolController.getAll);
router.get('/:id', auth, UsuarioRolController.getById);
router.post('/', auth, UsuarioRolController.create);
router.put('/:id', auth, UsuarioRolController.update);
router.delete('/:id', auth, UsuarioRolController.delete);

module.exports = router;