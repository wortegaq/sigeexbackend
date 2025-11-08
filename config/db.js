const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'sigeex',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  // SSL requerido para Aiven Cloud y otras bases de datos remotas
  ssl: process.env.DB_HOST && process.env.DB_HOST !== 'localhost' 
    ? { rejectUnauthorized: false } 
    : false,
});

// Event listeners para monitorear la conexión
pool.on('connect', () => {
  console.log('✅ Conectado a PostgreSQL exitosamente');
  console.log(`📍 Host: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}`);
  console.log(`🗄️  Base de datos: ${process.env.DB_NAME || 'sigeex'}`);
});

pool.on('error', (err) => {
  console.error('❌ Error en la conexión a PostgreSQL:', err.message);
  console.error('Detalles del error:', err);
});

// Probar la conexión al inicializar
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Error al conectar a la base de datos:', err.message);
    console.error('🔧 Verifica las credenciales en el archivo .env');
  } else {
    console.log('✅ Conexión a la base de datos verificada');
    console.log('⏰ Hora del servidor DB:', res.rows[0].now);
  }
});

module.exports = pool;