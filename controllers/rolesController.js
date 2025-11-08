const db = require('../config/database');
const pool = require('../config/db');
const ApiResponse = require('../utils/apiResponse');

class RolesController {
  
  // Asignar rol a usuario
  static async asignarRol(req, res) {
    const { usuario_id, rol_id } = req.body;
    
    // Validar campos obligatorios
    if (!usuario_id || !rol_id) {
      return res.status(400).json({ 
        success: false, 
        message: 'usuario_id y rol_id son requeridos' 
      });
    }

    try {
      // Verificar que el usuario existe
      const usuarioExiste = await pool.query(
        'SELECT id FROM usuarios WHERE id = $1',
        [usuario_id]
      );
      
      if (usuarioExiste.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
      }

      // Verificar que el rol existe
      const rolExiste = await pool.query(
        'SELECT id FROM roles WHERE id = $1',
        [rol_id]
      );
      
      if (rolExiste.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Rol no encontrado'
        });
      }

      // Verificar si ya existe la asignación
      const asignacionExiste = await pool.query(
        'SELECT * FROM usuario_rol WHERE usuario_id = $1 AND rol_id = $2',
        [usuario_id, rol_id]
      );

      if (asignacionExiste.rows.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'El usuario ya tiene asignado este rol'
        });
      }

      // Insertar la asignación
      await pool.query(
        'INSERT INTO usuario_rol (usuario_id, rol_id) VALUES ($1, $2)',
        [usuario_id, rol_id]
      );
      
      res.status(201).json({ 
        success: true, 
        message: 'Rol asignado exitosamente',
        data: {
          usuario_id: parseInt(usuario_id),
          rol_id: parseInt(rol_id)
        }
      });
    } catch (error) {
      if (error.code === '23505') {
        return res.status(409).json({ 
          success: false, 
          message: 'El usuario ya tiene asignado este rol'
        });
      }
      console.error('Error asignando rol:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error interno del servidor',
        error: error.message 
      });
    }
  }

  // Obtener todos los registros
  static async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search = '' } = req.query;
      const offset = (page - 1) * limit;
      
      let query = 'SELECT * FROM roles';
      let countQuery = 'SELECT COUNT(*) FROM roles';
      const values = [];
      
      if (search) {
        query += ' WHERE CAST(id AS TEXT) ILIKE $1';
        countQuery += ' WHERE CAST(id AS TEXT) ILIKE $1';
        values.push('%' + search + '%');
      }
      
      query += ' ORDER BY id LIMIT $' + (values.length + 1) + ' OFFSET $' + (values.length + 2);
      values.push(limit, offset);
      
      const [data, count] = await Promise.all([
        db.query(query, values),
        db.query(countQuery, search ? [values[0]] : [])
      ]);
      
      const totalPages = Math.ceil(count.rows[0].count / limit);
      
      ApiResponse.success(res, {
        data: data.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems: parseInt(count.rows[0].count),
          itemsPerPage: parseInt(limit)
        }
      });
    } catch (error) {
      console.error('Error en getAll roles:', error);
      ApiResponse.error(res, 'Error al obtener registros');
    }
  }

  // Obtener un registro por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('SELECT * FROM roles WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0]);
    } catch (error) {
      console.error('Error en getById roles:', error);
      ApiResponse.error(res, 'Error al obtener registro');
    }
  }

  // Crear un nuevo registro
  static async create(req, res) {
    try {
      const data = req.body;
      
      // Construir la query de inserción dinámicamente
      const fields = Object.keys(data).filter(key => key !== 'id');
      const values = fields.map(field => data[field]);
      const placeholders = fields.map((_, i) => '$' + (i + 1)).join(', ');
      
      const query = 'INSERT INTO roles (' + fields.join(', ') + ') VALUES (' + placeholders + ') RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.created(res, result.rows[0], 'Registro creado exitosamente');
    } catch (error) {
      console.error('Error en create roles:', error);
      ApiResponse.error(res, 'Error al crear registro');
    }
  }

  // Actualizar un registro
  static async update(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Verificar que el registro existe
      const existingRecord = await db.query('SELECT * FROM roles WHERE id = $1', [id]);
      
      if (existingRecord.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      // Construir la query de actualización dinámicamente
      const updateFields = [];
      const values = [];
      let paramIndex = 1;
      
      Object.keys(updates).forEach(key => {
        if (key !== 'id' && updates[key] !== undefined) {
          updateFields.push(key + ' = $' + paramIndex++);
          values.push(updates[key]);
        }
      });
      
      if (updateFields.length === 0) {
        return ApiResponse.badRequest(res, 'No hay campos para actualizar');
      }
      
      values.push(id);
      
      const query = 'UPDATE roles SET ' + updateFields.join(', ') + ' WHERE id = $' + paramIndex + ' RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.success(res, result.rows[0], 'Registro actualizado exitosamente');
    } catch (error) {
      console.error('Error en update roles:', error);
      ApiResponse.error(res, 'Error al actualizar registro');
    }
  }

  // Eliminar un registro
  static async delete(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('DELETE FROM roles WHERE id = $1 RETURNING *', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0], 'Registro eliminado exitosamente');
    } catch (error) {
      console.error('Error en delete roles:', error);
      ApiResponse.error(res, 'Error al eliminar registro');
    }
  }
}

module.exports = RolesController;