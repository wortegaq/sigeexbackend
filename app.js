require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Inicializar conexión a la base de datos
const pool = require('./config/db');

// Middleware personalizado
const errorHandler = require('./middleware/errorHandler');

// Rutas
const authRoutes = require('./routes/auth');
const rolesRoutes = require('./routes/roles');
const usuario_rolRoutes = require('./routes/usuario_rol');
const especialidadesRoutes = require('./routes/especialidades');
const personalRoutes = require('./routes/personal');
const medicosRoutes = require('./routes/medicos');
const pacientesRoutes = require('./routes/pacientes');
const historia_pacienteRoutes = require('./routes/historia_paciente');
const citasRoutes = require('./routes/citas');
const consultasRoutes = require('./routes/consultas');
const diagnosticosRoutes = require('./routes/diagnosticos');
const recetasRoutes = require('./routes/recetas');
const ordenesRoutes = require('./routes/ordenes');
const resultadosRoutes = require('./routes/resultados');
const seguimientosRoutes = require('./routes/seguimientos');
const adjuntosRoutes = require('./routes/adjuntos');
const usuariosRoutes = require('./routes/usuarios');

// Configuración de la aplicación
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas principales
const apiPrefix = process.env.API_PREFIX || '/api/v1';

// Rutas públicas
app.use(`${apiPrefix}/auth`, authRoutes);

// Rutas CRUD generadas automáticamente
app.use(`${apiPrefix}/roles`, rolesRoutes);
app.use(`${apiPrefix}/usuario_rol`, usuario_rolRoutes);
app.use(`${apiPrefix}/especialidades`, especialidadesRoutes);
app.use(`${apiPrefix}/personal`, personalRoutes);
app.use(`${apiPrefix}/medicos`, medicosRoutes);
app.use(`${apiPrefix}/pacientes`, pacientesRoutes);
app.use(`${apiPrefix}/historia_paciente`, historia_pacienteRoutes);
app.use(`${apiPrefix}/citas`, citasRoutes);
app.use(`${apiPrefix}/consultas`, consultasRoutes);
app.use(`${apiPrefix}/diagnosticos`, diagnosticosRoutes);
app.use(`${apiPrefix}/recetas`, recetasRoutes);
app.use(`${apiPrefix}/ordenes`, ordenesRoutes);
app.use(`${apiPrefix}/resultados`, resultadosRoutes);
app.use(`${apiPrefix}/seguimientos`, seguimientosRoutes);
app.use(`${apiPrefix}/adjuntos`, adjuntosRoutes);
app.use(`${apiPrefix}/usuarios`, usuariosRoutes);

// Ruta de health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'SigeexBack API',
    version: '1.0.0'
  });
});

// Ruta por defecto
app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a SigeexBack API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: {
        login: 'POST /api/v1/auth/login',
        register: 'POST /api/v1/auth/register',
        profile: 'GET /api/v1/auth/profile (requires JWT)',
        updateProfile: 'PUT /api/v1/auth/profile (requires JWT)'
      }
    }
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    path: req.originalUrl
  });
});

// Middleware de manejo de errores (debe ir al final)
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📍 API Base URL: http://localhost:${PORT}${apiPrefix}`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Promise Rejection:', err);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  process.exit(1);
});

module.exports = app;