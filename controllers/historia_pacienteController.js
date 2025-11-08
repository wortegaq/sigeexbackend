const db = require('../config/database');
const ApiResponse = require('../utils/apiResponse');

class HistoriaPacienteController {
  // Obtener todos los registros
  static async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search = '' } = req.query;
      const offset = (page - 1) * limit;
      
      let query = 'SELECT * FROM historia_paciente';
      let countQuery = 'SELECT COUNT(*) FROM historia_paciente';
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
      console.error('Error en getAll historia_paciente:', error);
      ApiResponse.error(res, 'Error al obtener registros');
    }
  }

  // Obtener un registro por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('SELECT * FROM historia_paciente WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0]);
    } catch (error) {
      console.error('Error en getById historia_paciente:', error);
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
      
      const query = 'INSERT INTO historia_paciente (' + fields.join(', ') + ') VALUES (' + placeholders + ') RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.created(res, result.rows[0], 'Registro creado exitosamente');
    } catch (error) {
      console.error('Error en create historia_paciente:', error);
      ApiResponse.error(res, 'Error al crear registro');
    }
  }

  // Actualizar un registro
  static async update(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Verificar que el registro existe
      const existingRecord = await db.query('SELECT * FROM historia_paciente WHERE id = $1', [id]);
      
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
      
      const query = 'UPDATE historia_paciente SET ' + updateFields.join(', ') + ' WHERE id = $' + paramIndex + ' RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.success(res, result.rows[0], 'Registro actualizado exitosamente');
    } catch (error) {
      console.error('Error en update historia_paciente:', error);
      ApiResponse.error(res, 'Error al actualizar registro');
    }
  }

  // Eliminar un registro
  static async delete(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('DELETE FROM historia_paciente WHERE id = $1 RETURNING *', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0], 'Registro eliminado exitosamente');
    } catch (error) {
      console.error('Error en delete historia_paciente:', error);
      ApiResponse.error(res, 'Error al eliminar registro');
    }
  }
}

module.exports = HistoriaPacienteController;