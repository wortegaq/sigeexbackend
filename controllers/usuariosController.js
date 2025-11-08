const pool = require('../config/db');

// Controlador para listar usuarios
const listarUsuarios = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios LIMIT 100');
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// Controlador para obtener usuario por ID
const obtenerUsuarioPorId = (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  res.json({
    success: true,
    data: usuario
  });
};

// Controlador para buscar usuarios por nombre, correo o username
const buscarUsuarios = async (req, res) => {
  const { nombre, email, username } = req.query;

  try {
    const query = `
      SELECT * FROM usuarios
      WHERE ($1::text IS NULL OR username ILIKE '%' || $1 || '%')
        AND ($2::text IS NULL OR email ILIKE '%' || $2 || '%')
        AND ($3::text IS NULL OR telefono ILIKE '%' || $3 || '%');
    `;
    const values = [username, email, nombre];
    const result = await pool.query(query, values);

    // Agregar registros para depuración
    console.log('Parámetros recibidos:', req.query);
    console.log('Consulta SQL:', query);
    console.log('Valores:', values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error('Error al buscar usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
    });
  }
};

// Controlador para obtener todos los usuarios
const obtenerTodosLosUsuarios = async (req, res) => {
  try {
    const query = 'SELECT * FROM usuarios;';
    const result = await pool.query(query);

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error('Error al obtener todos los usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
    });
  }
};

// Eliminar datos simulados y usar exclusivamente la base de datos
const list = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios LIMIT 100');
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
  // Agregar registros para depuración
  console.log('Ejecutando consulta SQL para listar usuarios');
  console.log('Conexión pool:', pool);
};

// Obtener usuario por ID
const getById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// Crear un nuevo usuario
const create = async (req, res) => {
  const { username, password, email, telefono, activo } = req.body;
  
  // Validar campos obligatorios
  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username y password son requeridos' 
    });
  }

  try {
    // Hashear la contraseña
    const bcrypt = require('bcrypt');
    const password_hash = await bcrypt.hash(password, 10);

    // Insertar en la base de datos
    const result = await pool.query(
      'INSERT INTO usuarios (username, password_hash, email, telefono, activo) VALUES ($1, $2, $3, $4, $5) RETURNING id, username, email, telefono, activo, creado_en',
      [username, password_hash, email, telefono, activo !== undefined ? activo : true]
    );
    
    res.status(201).json({ 
      success: true, 
      message: 'Usuario creado exitosamente',
      data: result.rows[0] 
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ 
        success: false, 
        message: 'El username o email ya existe', 
        details: error.detail 
      });
    }
    console.error('Error creating user:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error',
      error: error.message 
    });
  }
};

// Actualizar usuario (PUT /api/v1/usuarios/:id) - Actualización parcial
const update = async (req, res) => {
  const { id } = req.params;
  const { username, password, email, telefono, activo } = req.body;

  try {
    // Verificar existencia y obtener datos actuales
    const existsResult = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);
    if (existsResult.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }

    const currentUser = existsResult.rows[0];

    // Validar username único (si cambia)
    if (username && username !== currentUser.username) {
      const q = await pool.query('SELECT id FROM usuarios WHERE username = $1 AND id <> $2', [username, id]);
      if (q.rows.length > 0) {
        return res.status(409).json({ success: false, message: 'El username ya está en uso' });
      }
    }

    // Validar email único (si se proporciona y cambia)
    if (email && email !== currentUser.email) {
      const q = await pool.query('SELECT id FROM usuarios WHERE email = $1 AND id <> $2', [email, id]);
      if (q.rows.length > 0) {
        return res.status(409).json({ success: false, message: 'El email ya está en uso' });
      }
    }

    // Construir query dinámicamente solo con campos proporcionados
    const updates = [];
    const values = [];
    let paramIndex = 1;

    if (username !== undefined) {
      updates.push(`username = $${paramIndex++}`);
      values.push(username);
    }

    if (password) {
      const bcrypt = require('bcrypt');
      const password_hash = await bcrypt.hash(password, 10);
      updates.push(`password_hash = $${paramIndex++}`);
      values.push(password_hash);
    }

    if (email !== undefined) {
      updates.push(`email = $${paramIndex++}`);
      values.push(email);
    }

    if (telefono !== undefined) {
      updates.push(`telefono = $${paramIndex++}`);
      values.push(telefono);
    }

    if (activo !== undefined) {
      updates.push(`activo = $${paramIndex++}`);
      values.push(activo);
    }

    // Si no hay campos para actualizar
    if (updates.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No se proporcionaron campos para actualizar' 
      });
    }

    // Agregar actualizado_en y el ID al final
    updates.push('actualizado_en = NOW()');
    values.push(id);

    const query = `UPDATE usuarios SET ${updates.join(', ')} WHERE id = $${paramIndex} RETURNING id, username, email, telefono, activo, actualizado_en`;

    const result = await pool.query(query, values);

    res.json({ 
      success: true, 
      message: 'Usuario actualizado exitosamente', 
      data: result.rows[0] 
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error interno del servidor', 
      error: error.message 
    });
  }
};

// Eliminar usuario (soft delete) - DELETE /api/v1/usuarios/:id
const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('UPDATE usuarios SET activo = false, actualizado_en = NOW() WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }
    return res.json({ success: true, message: 'Usuario eliminado exitosamente' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor', error: error.message });
  }
};

// Toggle status - PATCH /api/v1/usuarios/:id/toggle-status
const toggleStatus = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('UPDATE usuarios SET activo = NOT activo, actualizado_en = NOW() WHERE id = $1 RETURNING id, activo', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }
    res.json({ success: true, message: 'Estado actualizado exitosamente', data: result.rows[0] });
  } catch (error) {
    console.error('Error toggling user status:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor', error: error.message });
  }
};

module.exports = {
  listarUsuarios,
  obtenerUsuarioPorId,
  buscarUsuarios,
  obtenerTodosLosUsuarios,
  list,
  getById,
  create,
  update,
  deleteUser,
  toggleStatus
};