const express = require('express');
const router = express.Router();
const EspecialidadesController = require('../controllers/especialidadesController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, EspecialidadesController.getAll);
router.get('/:id', auth, EspecialidadesController.getById);
router.post('/', auth, EspecialidadesController.create);
router.put('/:id', auth, EspecialidadesController.update);
router.delete('/:id', auth, EspecialidadesController.delete);

module.exports = router;