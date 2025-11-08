const express = require('express');
const router = express.Router();
const PersonalController = require('../controllers/personalController');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, PersonalController.getAll);
router.get('/:id', auth, PersonalController.getById);
router.post('/', auth, PersonalController.create);
router.put('/:id', auth, PersonalController.update);
router.delete('/:id', auth, PersonalController.delete);

module.exports = router;