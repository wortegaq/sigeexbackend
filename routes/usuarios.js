const express = require('express');
const router = express.Router();
const { list, getById, create, update, deleteUser, toggleStatus } = require('../controllers/usuariosController');

// Endpoint para listar usuarios
router.get('/', list);

// Endpoint para obtener usuario por ID
router.get('/:id', getById);

// Endpoint para crear un nuevo usuario
router.post('/', create);

// Endpoint para actualizar usuario
router.put('/:id', update);

// Endpoint para eliminar usuario (soft delete)
router.delete('/:id', deleteUser);

// Endpoint para toggle status
router.patch('/:id/toggle-status', toggleStatus);

module.exports = router;