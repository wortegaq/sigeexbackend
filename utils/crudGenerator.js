const fs = require('fs');
const path = require('path');

class CrudGenerator {
  
  static generateController(tableName, fields) {
    const className = this.toPascalCase(tableName);
    
    return `const db = require('../config/database');
const ApiResponse = require('../utils/apiResponse');

class ${className}Controller {
  // Obtener todos los registros
  static async getAll(req, res) {
    try {
      const { page = 1, limit = 10, search = '' } = req.query;
      const offset = (page - 1) * limit;
      
      let query = 'SELECT * FROM ${tableName}';
      let countQuery = 'SELECT COUNT(*) FROM ${tableName}';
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
      console.error('Error en getAll ${tableName}:', error);
      ApiResponse.error(res, 'Error al obtener registros');
    }
  }

  // Obtener un registro por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('SELECT * FROM ${tableName} WHERE id = $1', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0]);
    } catch (error) {
      console.error('Error en getById ${tableName}:', error);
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
      
      const query = 'INSERT INTO ${tableName} (' + fields.join(', ') + ') VALUES (' + placeholders + ') RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.created(res, result.rows[0], 'Registro creado exitosamente');
    } catch (error) {
      console.error('Error en create ${tableName}:', error);
      ApiResponse.error(res, 'Error al crear registro');
    }
  }

  // Actualizar un registro
  static async update(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Verificar que el registro existe
      const existingRecord = await db.query('SELECT * FROM ${tableName} WHERE id = $1', [id]);
      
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
      
      const query = 'UPDATE ${tableName} SET ' + updateFields.join(', ') + ' WHERE id = $' + paramIndex + ' RETURNING *';
      
      const result = await db.query(query, values);
      
      ApiResponse.success(res, result.rows[0], 'Registro actualizado exitosamente');
    } catch (error) {
      console.error('Error en update ${tableName}:', error);
      ApiResponse.error(res, 'Error al actualizar registro');
    }
  }

  // Eliminar un registro
  static async delete(req, res) {
    try {
      const { id } = req.params;
      
      const result = await db.query('DELETE FROM ${tableName} WHERE id = $1 RETURNING *', [id]);
      
      if (result.rows.length === 0) {
        return ApiResponse.notFound(res, 'Registro no encontrado');
      }
      
      ApiResponse.success(res, result.rows[0], 'Registro eliminado exitosamente');
    } catch (error) {
      console.error('Error en delete ${tableName}:', error);
      ApiResponse.error(res, 'Error al eliminar registro');
    }
  }
}

module.exports = ${className}Controller;`;
  }

  static generateRoutes(tableName) {
    const className = this.toPascalCase(tableName);
    
    return `const express = require('express');
const router = express.Router();
const ${className}Controller = require('../controllers/${tableName}Controller');
const auth = require('../middleware/auth');

// Todas las rutas están protegidas por JWT (excepto las de auth)
router.get('/', auth, ${className}Controller.getAll);
router.get('/:id', auth, ${className}Controller.getById);
router.post('/', auth, ${className}Controller.create);
router.put('/:id', auth, ${className}Controller.update);
router.delete('/:id', auth, ${className}Controller.delete);

module.exports = router;`;
  }

  static toPascalCase(str) {
    return str
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');
  }

  static async createCrudFiles(tableName, fields) {
    const controllerContent = this.generateController(tableName, fields);
    const routesContent = this.generateRoutes(tableName);
    
    // Crear archivos
    const controllersDir = path.join(__dirname, '..', 'controllers');
    const routesDir = path.join(__dirname, '..', 'routes');
    
    fs.writeFileSync(
      path.join(controllersDir, tableName + 'Controller.js'),
      controllerContent
    );
    
    fs.writeFileSync(
      path.join(routesDir, tableName + '.js'),
      routesContent
    );
    
    console.log('✅ CRUD generado para tabla:', tableName);
  }
}

module.exports = CrudGenerator;