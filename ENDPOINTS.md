# 📋 SigeexBack API - Endpoints Completos

## 🔐 Autenticación (Públicos)

### Registro de Usuario
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@sigeex.com", 
  "password": "admin123",
  "telefono": "+502 1234-5678"
}
```

### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@sigeex.com",
  "password": "admin123"
}
```

### Perfil (Protegido)
```http
GET /api/v1/auth/profile
Authorization: Bearer <token>
```

### Actualizar Perfil (Protegido)
```http
PUT /api/v1/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "nuevo_username",
  "email": "nuevo@email.com",
  "telefono": "+502 9999-9999"
}
```

---

## 🏥 Endpoints CRUD (Todos requieren JWT)

Todos los endpoints CRUD siguen el mismo patrón y requieren autenticación JWT:

### 👥 Roles
- `GET /api/v1/roles` - Listar roles (con paginación)
- `GET /api/v1/roles/:id` - Obtener rol por ID
- `POST /api/v1/roles` - Crear rol
- `PUT /api/v1/roles/:id` - Actualizar rol
- `DELETE /api/v1/roles/:id` - Eliminar rol

**Ejemplo de creación:**
```json
{
  "nombre": "Médico",
  "descripcion": "Médico especialista"
}
```

### 👤 Usuario-Rol
- `GET /api/v1/usuario_rol` - Listar relaciones usuario-rol
- `GET /api/v1/usuario_rol/:id` - Obtener relación por ID
- `POST /api/v1/usuario_rol` - Asignar rol a usuario
- `PUT /api/v1/usuario_rol/:id` - Actualizar relación
- `DELETE /api/v1/usuario_rol/:id` - Eliminar relación

**Ejemplo:**
```json
{
  "usuario_id": 1,
  "rol_id": 2
}
```

### 🏥 Especialidades
- `GET /api/v1/especialidades` - Listar especialidades
- `GET /api/v1/especialidades/:id` - Obtener especialidad
- `POST /api/v1/especialidades` - Crear especialidad
- `PUT /api/v1/especialidades/:id` - Actualizar especialidad
- `DELETE /api/v1/especialidades/:id` - Eliminar especialidad

**Ejemplo:**
```json
{
  "nombre": "Cardiología"
}
```

### 👨‍💼 Personal
- `GET /api/v1/personal` - Listar personal
- `GET /api/v1/personal/:id` - Obtener personal por ID
- `POST /api/v1/personal` - Crear personal
- `PUT /api/v1/personal/:id` - Actualizar personal
- `DELETE /api/v1/personal/:id` - Eliminar personal

**Ejemplo:**
```json
{
  "usuario_id": 1,
  "nombres": "Dr. Juan Carlos",
  "apellidos": "García López",
  "dpi": "2587412369801",
  "fecha_nac": "1980-05-15",
  "telefono": "+502 1234-5678",
  "email": "dr.garcia@sigeex.com",
  "direccion": "Zona 10, Guatemala"
}
```

### 👨‍⚕️ Médicos
- `GET /api/v1/medicos` - Listar médicos
- `GET /api/v1/medicos/:id` - Obtener médico
- `POST /api/v1/medicos` - Crear médico
- `PUT /api/v1/medicos/:id` - Actualizar médico
- `DELETE /api/v1/medicos/:id` - Eliminar médico

**Ejemplo:**
```json
{
  "personal_id": 1,
  "especialidad_id": 2,
  "colegiado": "12345",
  "firma_digital": "base64_signature_here",
  "activo": true
}
```

### 🤒 Pacientes
- `GET /api/v1/pacientes` - Listar pacientes
- `GET /api/v1/pacientes/:id` - Obtener paciente
- `POST /api/v1/pacientes` - Crear paciente
- `PUT /api/v1/pacientes/:id` - Actualizar paciente
- `DELETE /api/v1/pacientes/:id` - Eliminar paciente

**Ejemplo:**
```json
{
  "expediente_num": "EXP-2025-001",
  "nombres": "María José",
  "apellidos": "Pérez González",
  "sexo": "F",
  "estado_civil": "Soltera",
  "dpi": "2587412369802",
  "fecha_nac": "1990-03-20",
  "telefono": "+502 9876-5432",
  "email": "maria.perez@email.com",
  "direccion": "Zona 7, Guatemala",
  "contacto_emerg": "Juan Pérez - +502 1111-2222"
}
```

### 📋 Historia del Paciente
- `GET /api/v1/historia_paciente` - Listar historias
- `GET /api/v1/historia_paciente/:id` - Obtener historia
- `POST /api/v1/historia_paciente` - Crear historia
- `PUT /api/v1/historia_paciente/:id` - Actualizar historia
- `DELETE /api/v1/historia_paciente/:id` - Eliminar historia

**Ejemplo:**
```json
{
  "paciente_id": 1,
  "antecedentes_json": {
    "patologicos": {
      "diabetes": false,
      "hipertension": true,
      "alergias": ["Penicilina"]
    },
    "quirurgicos": {
      "apendicectomia": true,
      "otros": "Cesárea 2019"
    },
    "familiares": {
      "dm": true,
      "hta": false
    }
  },
  "notas": "Paciente con antecedentes de hipertensión controlada"
}
```

### 📅 Citas
- `GET /api/v1/citas` - Listar citas
- `GET /api/v1/citas/:id` - Obtener cita
- `POST /api/v1/citas` - Crear cita
- `PUT /api/v1/citas/:id` - Actualizar cita
- `DELETE /api/v1/citas/:id` - Eliminar cita

**Ejemplo:**
```json
{
  "medico_id": 1,
  "paciente_id": 1,
  "fecha_hora": "2025-11-06T10:00:00Z",
  "duracion_min": 30,
  "motivo": "Control rutinario",
  "estado": "CONFIRMADA",
  "creado_por": 1
}
```

### 🩺 Consultas
- `GET /api/v1/consultas` - Listar consultas
- `GET /api/v1/consultas/:id` - Obtener consulta
- `POST /api/v1/consultas` - Crear consulta
- `PUT /api/v1/consultas/:id` - Actualizar consulta
- `DELETE /api/v1/consultas/:id` - Eliminar consulta

**Ejemplo:**
```json
{
  "paciente_id": 1,
  "medico_id": 1,
  "cita_id": 1,
  "pa_sistolica": 120,
  "pa_diastolica": 80,
  "fc": 72,
  "fr": 16,
  "temperatura_c": 36.5,
  "peso_kg": 65.5,
  "talla_cm": 165.0,
  "examen_fisico_json": {
    "corazon": "Ritmo regular",
    "pulmones": "MV presente"
  },
  "historia_actual": "Paciente refiere dolor de cabeza ocasional",
  "impresion_clinica": "Cefalea tensional",
  "plan_terapeutico": "Manejo del estrés, hidratación"
}
```

### 🏷️ Diagnósticos
- `GET /api/v1/diagnosticos` - Listar diagnósticos
- `GET /api/v1/diagnosticos/:id` - Obtener diagnóstico
- `POST /api/v1/diagnosticos` - Crear diagnóstico
- `PUT /api/v1/diagnosticos/:id` - Actualizar diagnóstico
- `DELETE /api/v1/diagnosticos/:id` - Eliminar diagnóstico

**Ejemplo:**
```json
{
  "consulta_id": 1,
  "cie10": "G44.2",
  "descripcion": "Cefalea tensional",
  "tipo": "PRINCIPAL"
}
```

### 💊 Recetas
- `GET /api/v1/recetas` - Listar recetas
- `GET /api/v1/recetas/:id` - Obtener receta
- `POST /api/v1/recetas` - Crear receta
- `PUT /api/v1/recetas/:id` - Actualizar receta
- `DELETE /api/v1/recetas/:id` - Eliminar receta

**Ejemplo:**
```json
{
  "consulta_id": 1,
  "medicamento": "Paracetamol 500mg",
  "dosis": "1 tableta",
  "via": "Oral",
  "frecuencia": "Cada 8 horas",
  "duracion": "5 días",
  "indicaciones": "Tomar con alimentos"
}
```

### 🧪 Órdenes (Lab/Imagen)
- `GET /api/v1/ordenes` - Listar órdenes
- `GET /api/v1/ordenes/:id` - Obtener orden
- `POST /api/v1/ordenes` - Crear orden
- `PUT /api/v1/ordenes/:id` - Actualizar orden
- `DELETE /api/v1/ordenes/:id` - Eliminar orden

**Ejemplo:**
```json
{
  "consulta_id": 1,
  "tipo": "LAB",
  "nombre": "Hemograma completo",
  "notas": "En ayunas",
  "estado": "SOLICITADA"
}
```

### 📊 Resultados
- `GET /api/v1/resultados` - Listar resultados
- `GET /api/v1/resultados/:id` - Obtener resultado
- `POST /api/v1/resultados` - Crear resultado
- `PUT /api/v1/resultados/:id` - Actualizar resultado
- `DELETE /api/v1/resultados/:id` - Eliminar resultado

**Ejemplo:**
```json
{
  "orden_id": 1,
  "resultado_txt": "Hemoglobina: 14.2 g/dL",
  "resultado_json": {
    "hemoglobina": 14.2,
    "hematocrito": 42.1,
    "leucocitos": 7500
  },
  "archivo_url": "/uploads/resultado_123.pdf"
}
```

### 📋 Seguimientos
- `GET /api/v1/seguimientos` - Listar seguimientos
- `GET /api/v1/seguimientos/:id` - Obtener seguimiento
- `POST /api/v1/seguimientos` - Crear seguimiento
- `PUT /api/v1/seguimientos/:id` - Actualizar seguimiento
- `DELETE /api/v1/seguimientos/:id` - Eliminar seguimiento

**Ejemplo:**
```json
{
  "paciente_id": 1,
  "consulta_id": 1,
  "responsable_id": 1,
  "motivo": "Control de presión arterial",
  "fecha_objetivo": "2025-12-06T10:00:00Z",
  "estado": "PENDIENTE",
  "notas": "Evaluar eficacia del tratamiento"
}
```

### 📎 Adjuntos
- `GET /api/v1/adjuntos` - Listar adjuntos
- `GET /api/v1/adjuntos/:id` - Obtener adjunto
- `POST /api/v1/adjuntos` - Crear adjunto
- `PUT /api/v1/adjuntos/:id` - Actualizar adjunto
- `DELETE /api/v1/adjuntos/:id` - Eliminar adjunto

**Ejemplo:**
```json
{
  "paciente_id": 1,
  "consulta_id": 1,
  "subido_por": 1,
  "nombre_archivo": "radiografia_torax.jpg",
  "mime_type": "image/jpeg",
  "url_storage": "/uploads/radiografia_torax_123.jpg"
}
```

---

## 🔍 Características de Búsqueda y Paginación

Todos los endpoints GET de listado soportan:

### Paginación:
```http
GET /api/v1/pacientes?page=1&limit=10
```

### Búsqueda:
```http
GET /api/v1/pacientes?search=María
```

### Combinado:
```http
GET /api/v1/pacientes?page=1&limit=5&search=García
```

---

## 🚀 Respuestas Estándar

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

### Con Paginación:
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": {
    "data": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 50,
      "itemsPerPage": 10
    }
  },
  "timestamp": "2025-11-05T..."
}
```

---

## 🔧 Headers Requeridos

Para todos los endpoints protegidos:
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```