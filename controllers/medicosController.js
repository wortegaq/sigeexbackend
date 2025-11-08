const db = require('../config/database');
const pool = require('../config/db');
const ApiResponse = require('../utils/apiResponse');

class MedicosController {
  // Obtener todos los registros
  static async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search = '' } = req.query;
      const offset = (page - 1) * limit;
      
      let query = 'SELECT * FROM medicos';
      let countQuery = 'SELECT COUNT(*) FROM medicos';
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
      console.error('Error en getAll medicos:', error);
      ApiResponse.error(res, 'Error al obtener registros');
    }
  }

  // Obtener un registro por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('SELECT * FROM medicos WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0]);
    } catch (error) {
      console.error('Error en getById medicos:', error);
      ApiResponse.error(res, 'Error al obtener registro');
    }
  }

  // Crear un nuevo registro
  static async create(req, res) {
    try {
      const { personal_id, especialidad_id } = req.body;
      
      // 1. Validar campos requeridos
      if (!personal_id || !especialidad_id) {
        return res.status(400).json({
          success: false,
          message: "personal_id y especialidad_id son requeridos"
        });
      }
      
      // 2. Verificar que personal existe
      const personalExists = await pool.query(
        'SELECT id FROM personal WHERE id = $1',
        [personal_id]
      );
      
      if (personalExists.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "El registro de personal no existe"
        });
      }
      
      // 3. Verificar que no sea médico ya
      const medicoExists = await pool.query(
        'SELECT id FROM medicos WHERE personal_id = $1',
        [personal_id]
      );
      
      if (medicoExists.rows.length > 0) {
        return res.status(409).json({
          success: false,
          message: "Este personal ya tiene un registro de médico"
        });
      }
      
      // 4. Insertar médico
      const { colegiado, firma_digital, activo } = req.body;
      const result = await pool.query(
        `INSERT INTO medicos (personal_id, especialidad_id, colegiado, firma_digital, activo)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, personal_id, especialidad_id, colegiado, firma_digital, activo`,
        [personal_id, especialidad_id, colegiado || null, firma_digital || null, activo !== undefined ? activo : true]
      );
      
      // 5. Devolver médico creado
      return res.status(201).json({
        success: true,
        message: "Médico creado exitosamente",
        data: result.rows[0]
      });
      
    } catch (error) {
      console.error('Error al crear médico:', error);
      
      // Error de FK constraint
      if (error.code === '23503') {
        return res.status(404).json({
          success: false,
          message: "La especialidad no existe"
        });
      }
      
      return res.status(500).json({
        success: false,
        message: "Error al crear médico",
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Actualizar un registro
  static async update(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Verificar que el registro existe
      const existingRecord = await db.query('SELECT * FROM medicos WHERE id = $1', [id]);
      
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
      
      const query = 'UPDATE medicos SET ' + updateFields.join(', ') + ' WHERE id = $' + paramIndex + ' RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.success(res, result.rows[0], 'Registro actualizado exitosamente');
    } catch (error) {
      console.error('Error en update medicos:', error);
      ApiResponse.error(res, 'Error al actualizar registro');
    }
  }

  // Eliminar un registro
  static async delete(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('DELETE FROM medicos WHERE id = $1 RETURNING *', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0], 'Registro eliminado exitosamente');
    } catch (error) {
      console.error('Error en delete medicos:', error);
      ApiResponse.error(res, 'Error al eliminar registro');
    }
  }
}

module.exports = MedicosController;