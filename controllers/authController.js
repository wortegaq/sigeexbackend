const db = require('../config/database');
const AuthUtils = require('../utils/auth');
const ApiResponse = require('../utils/apiResponse');

class AuthController {
  // Registro de usuario
  static async register(req, res) {
    try {
      const { username, email, password, ...otherFields } = req.body;

      // Validaciones básicas
      if (!username || !email || !password) {
        return ApiResponse.badRequest(res, 'Username, email y password son requeridos');
      }

      // Verificar si el usuario ya existe
      const existingUser = await db.query(
        'SELECT id FROM usuarios WHERE email = $1 OR username = $2',
        [email, username]
      );

      if (existingUser.rows.length > 0) {
        return ApiResponse.conflict(res, 'El usuario ya existe');
      }

      // Hashear la contraseña
      const hashedPassword = await AuthUtils.hashPassword(password);

      // Crear el usuario (ajustar campos según tu tabla usuarios)
      const newUser = await db.query(
        `INSERT INTO usuarios (username, email, password_hash, telefono, creado_en, actualizado_en) 
         VALUES ($1, $2, $3, $4, NOW(), NOW()) 
         RETURNING id, username, email, telefono, creado_en`,
        [username, email, hashedPassword, otherFields.telefono || null]
      );

      // Generar token
      const token = AuthUtils.generateToken({
        userId: newUser.rows[0].id,
        username: newUser.rows[0].username,
        email: newUser.rows[0].email
      });

      ApiResponse.created(res, {
        user: newUser.rows[0],
        token
      }, 'Usuario registrado exitosamente');

    } catch (error) {
      console.error('Error en register:', error);
      ApiResponse.error(res, 'Error al registrar usuario');
    }
  }

  // Login de usuario
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validaciones básicas
      if (!email || !password) {
        return ApiResponse.badRequest(res, 'Email y password son requeridos');
      }

      // Buscar el usuario
      const user = await db.query(
        'SELECT id, username, email, password_hash FROM usuarios WHERE email = $1',
        [email]
      );

      if (user.rows.length === 0) {
        return ApiResponse.unauthorized(res, 'Credenciales inválidas');
      }

      // Verificar la contraseña
      const isValidPassword = await AuthUtils.comparePassword(password, user.rows[0].password_hash);
      
      if (!isValidPassword) {
        return ApiResponse.unauthorized(res, 'Credenciales inválidas');
      }

      // Generar token
      const token = AuthUtils.generateToken({
        userId: user.rows[0].id,
        username: user.rows[0].username,
        email: user.rows[0].email
      });

      // Remover la contraseña de la respuesta
      const { password_hash: _, ...userWithoutPassword } = user.rows[0];

      ApiResponse.success(res, {
        user: userWithoutPassword,
        token
      }, 'Login exitoso');

    } catch (error) {
      console.error('Error en login:', error);
      ApiResponse.error(res, 'Error al iniciar sesión');
    }
  }

  // Obtener perfil del usuario actual
  static async getProfile(req, res) {
    try {
      const userId = req.user.id;

      const user = await db.query(
        'SELECT id, username, email, telefono, creado_en, actualizado_en FROM usuarios WHERE id = $1',
        [userId]
      );

      if (user.rows.length === 0) {
        return ApiResponse.notFound(res, 'Usuario no encontrado');
      }

      ApiResponse.success(res, user.rows[0], 'Perfil obtenido exitosamente');

    } catch (error) {
      console.error('Error en getProfile:', error);
      ApiResponse.error(res, 'Error al obtener perfil');
    }
  }

  // Actualizar perfil del usuario
  static async updateProfile(req, res) {
    try {
      const userId = req.user.id;
      const { username, email, telefono } = req.body;

      if (!username && !email && !telefono) {
        return ApiResponse.badRequest(res, 'Al menos un campo debe ser proporcionado');
      }

      let updateFields = [];
      let values = [];
      let paramIndex = 1;

      if (username) {
        updateFields.push(`username = $${paramIndex++}`);
        values.push(username);
      }

      if (email) {
        updateFields.push(`email = $${paramIndex++}`);
        values.push(email);
      }

      if (telefono) {
        updateFields.push(`telefono = $${paramIndex++}`);
        values.push(telefono);
      }

      updateFields.push(`actualizado_en = NOW()`);
      values.push(userId);

      const query = `
        UPDATE usuarios 
        SET ${updateFields.join(', ')} 
        WHERE id = $${paramIndex} 
        RETURNING id, username, email, telefono, actualizado_en
      `;

      const updatedUser = await db.query(query, values);

      ApiResponse.success(res, updatedUser.rows[0], 'Perfil actualizado exitosamente');

    } catch (error) {
      console.error('Error en updateProfile:', error);
      ApiResponse.error(res, 'Error al actualizar perfil');
    }
  }
}

module.exports = AuthController;