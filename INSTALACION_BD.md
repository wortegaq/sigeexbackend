# 🗄️ Instalación de Base de Datos - SigeexBack

## ⚙️ Requisitos Previos

1. **PostgreSQL 16** instalado y ejecutándose
2. **Credenciales configuradas**:
   - Usuario: `admin` 
   - Contraseña: `admin123`
   - Puerto: `5432`

## 🚀 Pasos de Instalación

### 1. Conectar a PostgreSQL como superusuario
```bash
psql -U postgres
```

### 2. Crear usuario admin (si no existe)
```sql
CREATE USER admin WITH PASSWORD 'admin123';
ALTER USER admin CREATEDB;
ALTER USER admin WITH SUPERUSER;
```

### 3. Salir y reconectar como admin
```bash
\q
psql -U admin -d postgres
```

### 4. Ejecutar el script completo
```bash
psql -U admin -d postgres -f database_schema.sql
```

**O manualmente:**
```sql
-- Crear la base de datos
CREATE DATABASE sigeex;

-- Conectarse a la base
\c sigeex

-- Copiar y pegar todo el contenido de database_schema.sql
```

### 5. Verificar instalación
```sql
\c sigeex
\dt
```

Deberías ver **16 tablas**:
```
 adjuntos
 citas  
 consultas
 diagnosticos
 especialidades
 historia_paciente
 medicos
 ordenes
 pacientes
 personal
 recetas
 resultados
 roles
 seguimientos
 usuario_rol
 usuarios
```

### 6. Insertar datos iniciales (opcional)

```sql
-- Insertar roles básicos
INSERT INTO roles (nombre, descripcion) VALUES 
('Administrador', 'Acceso completo al sistema'),
('Médico', 'Acceso a consultas y pacientes'),
('Recepcionista', 'Gestión de citas y agenda'),
('Enfermero', 'Apoyo en consultas médicas');

-- Insertar especialidades básicas
INSERT INTO especialidades (nombre) VALUES 
('Medicina General'),
('Cardiología'),
('Pediatría'),
('Ginecología'),
('Dermatología'),
('Neurología'),
('Traumatología'),
('Psiquiatría');

-- Crear usuario administrador inicial
INSERT INTO usuarios (username, password_hash, email, telefono, activo) 
VALUES ('admin', '$2a$10$ejemplo_hash_aqui', 'admin@sigeex.com', '+502 1234-5678', true);

-- Asignar rol de administrador
INSERT INTO usuario_rol (usuario_id, rol_id) 
SELECT u.id, r.id FROM usuarios u, roles r 
WHERE u.username = 'admin' AND r.nombre = 'Administrador';
```

## 🔗 Configuración del Backend

Asegúrate que tu archivo `.env` tenga las credenciales correctas:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sigeex
DB_USER=admin
DB_PASSWORD=admin123

# JWT Configuration
JWT_SECRET=tu_clave_secreta_super_segura_cambiala_en_produccion
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3001
NODE_ENV=development
```

## ✅ Probar la Conexión

Ejecutar el servidor:
```bash
npm run dev
```

Si ves el mensaje:
```
✅ Conectado a PostgreSQL
🚀 Servidor corriendo en puerto 3001
```

¡La instalación fue exitosa! 🎉

## 🧪 Probar los Endpoints

### 1. Registrar primer usuario
```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com", 
    "password": "password123"
  }'
```

### 2. Hacer login
```bash
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Usar el token para acceder a endpoints protegidos
```bash
curl -X GET http://localhost:3001/api/v1/roles \
  -H "Authorization: Bearer TU_JWT_TOKEN_AQUI"
```

## ❗ Solución de Problemas

### Error de conexión:
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solución**: Verificar que PostgreSQL esté ejecutándose
```bash
# Windows
net start postgresql-x64-16

# Linux/Mac
sudo systemctl start postgresql
# o
brew services start postgresql@16
```

### Error de autenticación:
```
Error: password authentication failed for user "admin"
```
**Solución**: Recrear el usuario o verificar contraseña
```sql
ALTER USER admin PASSWORD 'admin123';
```

### Error "database does not exist":
```
FATAL: database "sigeex" does not exist
```
**Solución**: Crear la base de datos manualmente
```sql
CREATE DATABASE sigeex;
```

## 📞 Soporte

Si tienes problemas con la instalación:

1. Verificar logs del servidor: Ver terminal donde ejecutas `npm run dev`
2. Verificar logs de PostgreSQL
3. Confirmar que todas las tablas se crearon: `\dt` en psql
4. Probar conexión: `psql -U admin -d sigeex`