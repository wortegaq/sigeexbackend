# SigeexBack API

Backend API para el sistema Sigeex con PostgreSQL 16 y autenticación JWT.

## 🚀 Características

- **Base de datos**: PostgreSQL 16
- **Autenticación**: JWT (JSON Web Tokens)
- **Arquitectura**: Controllers, Routes, Middleware, Utils
- **CRUD automático**: Generación automática de operaciones CRUD para todas las tablas
- **Validación**: Middleware de validación y manejo de errores
- **Paginación**: Soporte para paginación en listados
- **Búsqueda**: Funcionalidad de búsqueda en endpoints

## 📁 Estructura del Proyecto

```
SigeexBack/
├── config/
│   └── database.js          # Configuración de PostgreSQL
├── controllers/
│   └── authController.js    # Controlador de autenticación
├── middleware/
│   ├── auth.js             # Middleware de autenticación JWT
│   └── errorHandler.js     # Manejo global de errores
├── routes/
│   └── auth.js             # Rutas de autenticación
├── utils/
│   ├── auth.js             # Utilidades de autenticación
│   ├── apiResponse.js      # Respuestas estandarizadas
│   └── crudGenerator.js    # Generador automático de CRUDs
├── .env                    # Variables de entorno
├── app.js                  # Aplicación principal
└── package.json
```

## ⚙️ Instalación

1. **Clonar e instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar PostgreSQL:**
   - Asegúrate de tener PostgreSQL 16 instalado y ejecutándose
   - Crear la base de datos 'sigeex'
   - Las credenciales están configuradas en `.env`

3. **Configurar variables de entorno:**
   Revisa y ajusta el archivo `.env` según sea necesario.

## 🗄️ Base de Datos

### Credenciales por defecto:
- **Usuario**: admin
- **Contraseña**: admin123
- **Base de datos**: sigeex
- **Puerto**: 5432

### Base de datos completa implementada:
El sistema incluye **16 tablas** completamente implementadas:
- ✅ **usuarios** y **roles** (sistema de autenticación y permisos)
- ✅ **personal** y **medicos** (gestión de staff médico)
- ✅ **especialidades** (catálogos médicos)
- ✅ **pacientes** (información de pacientes)
- ✅ **historia_paciente** (antecedentes clínicos con JSON)
- ✅ **citas** (agenda médica)
- ✅ **consultas** (encounters médicos)
- ✅ **diagnosticos**, **recetas**, **ordenes**, **resultados** (flujo clínico)
- ✅ **seguimientos** (tareas de control)
- ✅ **adjuntos** (archivos y documentos)
- ✅ **usuario_rol** (relaciones muchos a muchos)

**Script SQL**: `database_schema.sql` (PostgreSQL 16)

## 🚀 Ejecución

### Desarrollo:
```bash
npm run dev
```

### Producción:
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## 🔗 API Endpoints

### Públicos (sin autenticación):
- `POST /api/v1/auth/register` - Registrar usuario
- `POST /api/v1/auth/login` - Iniciar sesión

### Protegidos (requieren JWT):
- `GET /api/v1/auth/profile` - Obtener perfil del usuario
- `PUT /api/v1/auth/profile` - Actualizar perfil del usuario

### CRUD Completos (todos protegidos por JWT):
- `📋 /api/v1/roles` - Gestión de roles del sistema
- `👤 /api/v1/usuario_rol` - Asignación de roles a usuarios
- `🏥 /api/v1/especialidades` - Especialidades médicas
- `👨‍💼 /api/v1/personal` - Personal del centro médico
- `👨‍⚕️ /api/v1/medicos` - Médicos especialistas
- `🤒 /api/v1/pacientes` - Información de pacientes
- `📋 /api/v1/historia_paciente` - Antecedentes clínicos
- `📅 /api/v1/citas` - Agenda y citas médicas
- `🩺 /api/v1/consultas` - Consultas y encounters
- `🏷️ /api/v1/diagnosticos` - Diagnósticos médicos
- `💊 /api/v1/recetas` - Prescripciones médicas
- `🧪 /api/v1/ordenes` - Órdenes de laboratorio/imagen
- `📊 /api/v1/resultados` - Resultados de estudios
- `📋 /api/v1/seguimientos` - Seguimiento de pacientes
- `📎 /api/v1/adjuntos` - Archivos y documentos

### Generales:
- `GET /health` - Estado del servidor
- `GET /` - Información de la API

**📖 Documentación completa**: Ver `ENDPOINTS.md` para ejemplos detallados

## 🔐 Autenticación

### Registro:
```json
POST /api/v1/auth/register
{
    "username": "usuario123",
    "email": "usuario@example.com",
    "password": "contraseña123"
}
```

### Login:
```json
POST /api/v1/auth/login
{
    "email": "usuario@example.com",
    "password": "contraseña123"
}
```

### Uso del token:
```bash
Authorization: Bearer tu_jwt_token_aqui
```

## 📊 CRUD Automático

Una vez que proporciones el script SQL de la base de datos, se generarán automáticamente:

1. **Controladores** para cada tabla con:
   - `GET /` - Listar todos (con paginación y búsqueda)
   - `GET /:id` - Obtener por ID
   - `POST /` - Crear nuevo
   - `PUT /:id` - Actualizar
   - `DELETE /:id` - Eliminar

2. **Rutas protegidas** por JWT para todas las operaciones

### Ejemplo de uso de paginación:
```bash
GET /api/v1/tabla?page=1&limit=10&search=texto
```

## 📝 Respuestas de API

Todas las respuestas siguen un formato estándar:

### Éxito:
```json
{
    "success": true,
    "message": "Operación exitosa",
    "data": { ... },
    "timestamp": "2025-11-05T..."
}
```

### Error:
```json
{
    "success": false,
    "message": "Descripción del error",
    "errors": null,
    "timestamp": "2025-11-05T..."
}
```

## 🛠️ Desarrollo

### Agregar nueva tabla:
1. Proporciona el script SQL de la tabla
2. El sistema generará automáticamente el CRUD
3. Las rutas se agregarán automáticamente al servidor

### Variables de entorno disponibles:
- `DB_HOST`: Host de PostgreSQL
- `DB_PORT`: Puerto de PostgreSQL
- `DB_NAME`: Nombre de la base de datos
- `DB_USER`: Usuario de PostgreSQL
- `DB_PASSWORD`: Contraseña de PostgreSQL
- `JWT_SECRET`: Clave secreta para JWT
- `JWT_EXPIRES_IN`: Tiempo de expiración del token
- `PORT`: Puerto del servidor
- `NODE_ENV`: Entorno (development/production)

## 📋 Estado del Proyecto

### ✅ Completado:
- ✅ Conexión a PostgreSQL 16
- ✅ Sistema de autenticación JWT completo
- ✅ **16 tablas** con CRUDs automáticos
- ✅ Middleware de autenticación y manejo de errores
- ✅ Paginación y búsqueda en todos los endpoints
- ✅ Estructura modular (controllers/routes/middleware/utils)
- ✅ Documentación completa de endpoints
- ✅ Script SQL de base de datos incluido

### 🔄 Próximos pasos sugeridos:
- [ ] Ejecutar script SQL en PostgreSQL
- [ ] Configurar validaciones específicas por tabla
- [ ] Implementar upload de archivos para adjuntos
- [ ] Agregar logs avanzados
- [ ] Implementar tests unitarios
- [ ] Documentación con Swagger/OpenAPI

## 🐛 Resolución de Problemas

1. **Error de conexión a PostgreSQL:**
   - Verificar que PostgreSQL esté ejecutándose
   - Confirmar credenciales en `.env`
   - Verificar que la base de datos 'sigeex' existe

2. **Error de token JWT:**
   - Verificar que el token se envíe en el header Authorization
   - Confirmar formato: `Bearer token_aqui`
   - Verificar que JWT_SECRET esté configurado

3. **Error de dependencias:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```