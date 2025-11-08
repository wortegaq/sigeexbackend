# 🚀 SigeexBack API - Manual Completo con Ejemplos Reales

## 📋 Índice

- [Configuración Inicial](#configuración-inicial)
- [Autenticación](#autenticación)
- [Gestión de Roles](#gestión-de-roles)
- [Personal Médico](#personal-médico)
- [Gestión de Pacientes](#gestión-de-pacientes)
- [Sistema de Citas](#sistema-de-citas)
- [Consultas Médicas](#consultas-médicas)
- [Gestión Clínica](#gestión-clínica)
- [Archivos y Adjuntos](#archivos-y-adjuntos)
- [Códigos de Error](#códigos-de-error)

---

## ⚙️ Configuración Inicial

### Base URL
```
http://localhost:3001/api/v1
```

### Headers Requeridos
```http
Content-Type: application/json
Authorization: Bearer <jwt_token> # Solo para rutas protegidas
```

---

## 🔐 Autenticación

### 1. Registrar Usuario (Público)

**Endpoint:** `POST /api/v1/auth/register`

```bash
curl -X POST http://localhost:3001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "dr_martinez",
    "email": "carlos.martinez@hospitalsancarlos.com",
    "password": "MedSec2024!",
    "telefono": "+502 2334-5678"
  }'
```

**Respuesta Exitosa:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "user": {
      "id": 1,
      "username": "dr_martinez",
      "email": "carlos.martinez@hospitalsancarlos.com",
      "telefono": "+502 2334-5678",
      "creado_en": "2025-11-06T15:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "timestamp": "2025-11-06T15:30:00.123Z"
}
```

### 2. Iniciar Sesión (Público)

**Endpoint:** `POST /api/v1/auth/login`

```bash
curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "carlos.martinez@hospitalsancarlos.com",
    "password": "MedSec2024!"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "user": {
      "id": 1,
      "username": "dr_martinez",
      "email": "carlos.martinez@hospitalsancarlos.com",
      "telefono": "+502 2334-5678"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInVzZXJuYW1lIjoiZHJfbWFydGluZXoiLCJlbWFpbCI6ImNhcmxvcy5tYXJ0aW5lekBob3NwaXRhbHNhbmNhcmxvcy5jb20iLCJpYXQiOjE2OTk4MjM0MDAsImV4cCI6MTY5OTkwOTgwMH0.abcd1234..."
  }
}
```

### 3. Obtener Perfil (Protegido)

**Endpoint:** `GET /api/v1/auth/profile`

```bash
curl -X GET http://localhost:3001/api/v1/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 4. Actualizar Perfil (Protegido)

**Endpoint:** `PUT /api/v1/auth/profile`

```bash
curl -X PUT http://localhost:3001/api/v1/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "username": "dr_martinez_senior",
    "telefono": "+502 2334-9999"
  }'
```

---

## 👥 Gestión de Roles

### 1. Crear Rol

**Endpoint:** `POST /api/v1/roles`

```bash
curl -X POST http://localhost:3001/api/v1/roles \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Médico Especialista",
    "descripcion": "Médico con especialización en área específica, autorizado para consultas y procedimientos especializados"
  }'
```

### 2. Listar Roles con Paginación

**Endpoint:** `GET /api/v1/roles?page=1&limit=5`

```bash
curl -X GET "http://localhost:3001/api/v1/roles?page=1&limit=5" \
  -H "Authorization: Bearer <token>"
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": {
    "data": [
      {
        "id": 1,
        "nombre": "Administrador",
        "descripcion": "Acceso completo al sistema"
      },
      {
        "id": 2,
        "nombre": "Médico Especialista",
        "descripcion": "Médico con especialización en área específica"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 1,
      "totalItems": 2,
      "itemsPerPage": 5
    }
  }
}
```

### 3. Obtener Rol Específico

**Endpoint:** `GET /api/v1/roles/2`

```bash
curl -X GET http://localhost:3001/api/v1/roles/2 \
  -H "Authorization: Bearer <token>"
```

### 4. Actualizar Rol

**Endpoint:** `PUT /api/v1/roles/2`

```bash
curl -X PUT http://localhost:3001/api/v1/roles/2 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "descripcion": "Médico especialista con autorización para procedimientos complejos y supervisión de residentes"
  }'
```

### 5. Asignar Rol a Usuario

**Endpoint:** `POST /api/v1/usuario_rol`

```bash
curl -X POST http://localhost:3001/api/v1/usuario_rol \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "usuario_id": 1,
    "rol_id": 2
  }'
```

---

## 🏥 Personal Médico

### 1. Crear Especialidad

**Endpoint:** `POST /api/v1/especialidades`

```bash
curl -X POST http://localhost:3001/api/v1/especialidades \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Cardiología Intervencionista"
  }'
```

### 2. Registrar Personal

**Endpoint:** `POST /api/v1/personal`

```bash
curl -X POST http://localhost:3001/api/v1/personal \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "usuario_id": 1,
    "nombres": "Dr. Carlos Eduardo",
    "apellidos": "Martínez López",
    "dpi": "2587412369801",
    "fecha_nac": "1975-03-15",
    "telefono": "+502 2334-5678",
    "email": "carlos.martinez@hospitalsancarlos.com",
    "direccion": "15 Calle 3-40 Zona 10, Edificio Médico Torre Profesional, Of. 502, Ciudad de Guatemala"
  }'
```

### 3. Registrar Médico

**Endpoint:** `POST /api/v1/medicos`

```bash
curl -X POST http://localhost:3001/api/v1/medicos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "personal_id": 1,
    "especialidad_id": 1,
    "colegiado": "COLEGIO-GT-12345",
    "firma_digital": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==",
    "activo": true
  }'
```

### 4. Buscar Personal

**Endpoint:** `GET /api/v1/personal?search=Martinez`

```bash
curl -X GET "http://localhost:3001/api/v1/personal?search=Martinez&page=1&limit=10" \
  -H "Authorization: Bearer <token>"
```

---

## 🤒 Gestión de Pacientes

### 1. Registrar Paciente

**Endpoint:** `POST /api/v1/pacientes`

```bash
curl -X POST http://localhost:3001/api/v1/pacientes \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "expediente_num": "EXP-2025-001234",
    "nombres": "María José",
    "apellidos": "García Pérez",
    "sexo": "F",
    "estado_civil": "Casada",
    "dpi": "2587412369802",
    "fecha_nac": "1985-07-20",
    "telefono": "+502 5432-1098",
    "email": "maria.garcia@gmail.com",
    "direccion": "12 Avenida 15-67 Zona 7, Colonia Centroamérica, Ciudad de Guatemala",
    "contacto_emerg": "Juan Carlos García (Esposo) - +502 5678-9012"
  }'
```

### 2. Crear Historia Clínica

**Endpoint:** `POST /api/v1/historia_paciente`

```bash
curl -X POST http://localhost:3001/api/v1/historia_paciente \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "paciente_id": 1,
    "antecedentes_json": {
      "patologicos": {
        "diabetes": false,
        "hipertension": true,
        "cardiopatia": false,
        "convulsiones": false,
        "alergias": ["Penicilina", "Ibuprofeno"],
        "otros": "Hipotiroidismo diagnosticado en 2020"
      },
      "quirurgicos": {
        "apendicectomia": false,
        "colecistectomia": true,
        "otros": "Cesárea 2018, Laparoscopía diagnóstica 2019"
      },
      "toxicos": {
        "tabaco": false,
        "alcohol": "ocasional (fines de semana)",
        "drogas": false,
        "otros": "Consumo de café 3-4 tazas diarias"
      },
      "familiares": {
        "dm": true,
        "hta": true,
        "cardiopatia": false,
        "cancer": "Madre: cáncer de mama a los 65 años",
        "otros": "Padre: infarto miocárdico a los 70 años"
      },
      "gineco_obstetricos": {
        "gestas": 2,
        "partos": 2,
        "abortos": 0,
        "cesarea": 1,
        "fur": "2025-10-15",
        "menarquia": 13,
        "ciclos_dias": 28,
        "anticoncepcion": "DIU Mirena desde 2019",
        "papanicolaou": "Normal - Octubre 2024",
        "mamografia": "BIRADS 1 - Septiembre 2024"
      }
    },
    "notas": "Paciente colaboradora, con buen control de hipertensión arterial. Refiere adherencia al tratamiento. Solicita control rutinario."
  }'
```

### 3. Buscar Pacientes por Expediente

**Endpoint:** `GET /api/v1/pacientes?search=EXP-2025`

```bash
curl -X GET "http://localhost:3001/api/v1/pacientes?search=EXP-2025" \
  -H "Authorization: Bearer <token>"
```

---

## 📅 Sistema de Citas

### 1. Agendar Cita

**Endpoint:** `POST /api/v1/citas`

```bash
curl -X POST http://localhost:3001/api/v1/citas \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "medico_id": 1,
    "paciente_id": 1,
    "fecha_hora": "2025-11-08T10:30:00.000Z",
    "duracion_min": 45,
    "motivo": "Control de hipertensión arterial y evaluación de síntomas de fatiga",
    "estado": "CONFIRMADA",
    "creado_por": 1
  }'
```

### 2. Agendar Cita Sin Paciente Registrado

**Endpoint:** `POST /api/v1/citas`

```bash
curl -X POST http://localhost:3001/api/v1/citas \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "medico_id": 1,
    "fecha_hora": "2025-11-09T14:00:00.000Z",
    "duracion_min": 30,
    "motivo": "Primera consulta - dolor torácico",
    "estado": "PENDIENTE",
    "temp_nombre": "Roberto Carlos Mendoza",
    "temp_telefono": "+502 4567-8901",
    "creado_por": 1
  }'
```

### 3. Listar Citas del Día

**Endpoint:** `GET /api/v1/citas?search=2025-11-08`

```bash
curl -X GET "http://localhost:3001/api/v1/citas?search=2025-11-08&page=1&limit=20" \
  -H "Authorization: Bearer <token>"
```

### 4. Actualizar Estado de Cita

**Endpoint:** `PUT /api/v1/citas/1`

```bash
curl -X PUT http://localhost:3001/api/v1/citas/1 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "estado": "ATENDIDA"
  }'
```

---

## 🩺 Consultas Médicas

### 1. Crear Consulta Completa

**Endpoint:** `POST /api/v1/consultas`

```bash
curl -X POST http://localhost:3001/api/v1/consultas \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "paciente_id": 1,
    "medico_id": 1,
    "cita_id": 1,
    "pa_sistolica": 145,
    "pa_diastolica": 90,
    "fc": 78,
    "fr": 16,
    "temperatura_c": 36.7,
    "peso_kg": 68.5,
    "talla_cm": 165.0,
    "examen_fisico_json": {
      "aspecto_general": "Paciente alerta, orientada, bien hidratada",
      "piel_mucosas": "Pálidas, no ictericia, no cianosis",
      "cabeza_cuello": "No adenopatías, tiroides no palpable",
      "corazon": "Ruidos cardíacos rítmicos, no soplos audibles",
      "pulmones": "Murmullo vesicular presente bilateral, no estertores",
      "abdomen": "Blando, depresible, no doloroso, ruidos intestinales presentes",
      "extremidades": "Pulsos periféricos presentes, no edemas",
      "neurologico": "Alerta, orientada en tiempo, espacio y persona"
    },
    "historia_actual": "Paciente de 40 años que consulta por control de hipertensión arterial. Refiere episodios de fatiga en las últimas 2 semanas, principalmente en horas de la tarde. Niega dolor torácico, disnea o palpitaciones. Medicación actual: Losartán 50mg cada 12 horas. Adherencia al tratamiento: buena.",
    "impresion_clinica": "1. Hipertensión arterial esencial en tratamiento - regular control\\n2. Fatiga - probablemente relacionada con estrés laboral\\n3. Sobrepeso (IMC 25.2)",
    "plan_terapeutico": "1. Continuar Losartán 50mg c/12h\\n2. Agregar ejercicio cardiovascular 30min 5x/semana\\n3. Dieta baja en sodio (<2g/día)\\n4. Control de peso\\n5. Laboratorios: perfil lipídico, glucosa, creatinina, electrolitos\\n6. Próxima cita en 4 semanas"
}'

```

### 2. Agregar Diagnóstico

**Endpoint:** `POST /api/v1/diagnosticos`

```bash
curl -X POST http://localhost:3001/api/v1/diagnosticos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "consulta_id": 1,
    "cie10": "I10",
    "descripcion": "Hipertensión arterial esencial",
    "tipo": "PRINCIPAL"
  }'
```

### 3. Agregar Diagnóstico Secundario

**Endpoint:** `POST /api/v1/diagnosticos`

```bash
curl -X POST http://localhost:3001/api/v1/diagnosticos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "consulta_id": 1,
    "cie10": "E66.9",
    "descripcion": "Obesidad no especificada",
    "tipo": "SECUNDARIO"
  }'
```

---

## 💊 Gestión Clínica

### 1. Prescribir Medicamentos

**Endpoint:** `POST /api/v1/recetas`

```bash
curl -X POST http://localhost:3001/api/v1/recetas \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "consulta_id": 1,
    "medicamento": "Losartán Potásico 50mg",
    "dosis": "1 tableta",
    "via": "Oral",
    "frecuencia": "Cada 12 horas",
    "duracion": "30 días",
    "indicaciones": "Tomar con alimentos, preferiblemente en la mañana y noche. No suspender abruptamente."
  }'
```

### 2. Agregar Medicamento Adicional

**Endpoint:** `POST /api/v1/recetas`

```bash
curl -X POST http://localhost:3001/api/v1/recetas \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "consulta_id": 1,
    "medicamento": "Aspirina 100mg (Cardioprotección)",
    "dosis": "1 tableta",
    "via": "Oral",
    "frecuencia": "Una vez al día",
    "duracion": "Continuo",
    "indicaciones": "Tomar en la noche después de cenar. Suspender si hay sangrado."
  }'
```

### 3. Ordenar Laboratorio

**Endpoint:** `POST /api/v1/ordenes`

```bash
curl -X POST http://localhost:3001/api/v1/ordenes \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "consulta_id": 1,
    "tipo": "LAB",
    "nombre": "Perfil Lipídico + Glucosa + Creatinina + Electrolitos",
    "notas": "En ayunas de 12 horas. Suspender medicamentos que puedan alterar resultados 24h antes.",
    "estado": "SOLICITADA"
  }'
```

### 4. Ordenar Estudio de Imagen

**Endpoint:** `POST /api/v1/ordenes`

```bash
curl -X POST http://localhost:3001/api/v1/ordenes \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "consulta_id": 1,
    "tipo": "IMAGEN",
    "nombre": "Ecocardiograma Transtorácico",
    "notas": "Evaluar función sistólica y diastólica. Descartar hipertrofia ventricular izquierda.",
    "estado": "SOLICITADA"
  }'
```

### 5. Registrar Resultado de Laboratorio

**Endpoint:** `POST /api/v1/resultados`

```bash
curl -X POST http://localhost:3001/api/v1/resultados \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "orden_id": 1,
    "resultado_txt": "PERFIL LIPÍDICO:\\nColesterol Total: 220 mg/dL (Límite alto)\\nLDL: 145 mg/dL (Alto)\\nHDL: 42 mg/dL (Bajo)\\nTriglicéridos: 180 mg/dL (Límite alto)\\n\\nGLUCOSA: 95 mg/dL (Normal)\\nCREATININNA: 0.9 mg/dL (Normal)\\nSODIO: 140 mEq/L (Normal)\\nPOTASIO: 4.2 mEq/L (Normal)",
    "resultado_json": {
      "colesterol_total": {"valor": 220, "unidad": "mg/dL", "rango": "<200", "estado": "alto"},
      "ldl": {"valor": 145, "unidad": "mg/dL", "rango": "<100", "estado": "alto"},
      "hdl": {"valor": 42, "unidad": "mg/dL", "rango": ">40", "estado": "limite"},
      "trigliceridos": {"valor": 180, "unidad": "mg/dL", "rango": "<150", "estado": "alto"},
      "glucosa": {"valor": 95, "unidad": "mg/dL", "rango": "70-100", "estado": "normal"},
      "creatinina": {"valor": 0.9, "unidad": "mg/dL", "rango": "0.6-1.2", "estado": "normal"},
      "sodio": {"valor": 140, "unidad": "mEq/L", "rango": "135-145", "estado": "normal"},
      "potasio": {"valor": 4.2, "unidad": "mEq/L", "rango": "3.5-5.0", "estado": "normal"}
    },
    "archivo_url": "/uploads/lab_results_paciente_1_20251106.pdf"
  }'
```

### 6. Programar Seguimiento

**Endpoint:** `POST /api/v1/seguimientos`

```bash
curl -X POST http://localhost:3001/api/v1/seguimientos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "paciente_id": 1,
    "consulta_id": 1,
    "responsable_id": 1,
    "motivo": "Control de presión arterial y evaluación de resultados de laboratorio",
    "fecha_objetivo": "2025-12-06T10:00:00.000Z",
    "estado": "PENDIENTE",
    "notas": "Revisar adherencia al tratamiento, control de peso y resultados de perfil lipídico. Evaluar necesidad de estatinas."
  }'
```

---

## 📎 Archivos y Adjuntos

### 1. Registrar Adjunto de Consulta

**Endpoint:** `POST /api/v1/adjuntos`

```bash
curl -X POST http://localhost:3001/api/v1/adjuntos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "paciente_id": 1,
    "consulta_id": 1,
    "subido_por": 1,
    "nombre_archivo": "ekg_paciente_garcia_20251106.pdf",
    "mime_type": "application/pdf",
    "url_storage": "/uploads/medical_files/2025/11/ekg_paciente_garcia_20251106.pdf"
  }'
```

### 2. Adjuntar Imagen de Resultado

**Endpoint:** `POST /api/v1/adjuntos`

```bash
curl -X POST http://localhost:3001/api/v1/adjuntos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "paciente_id": 1,
    "orden_id": 2,
    "subido_por": 1,
    "nombre_archivo": "radiografia_torax_pa_lateral.jpg",
    "mime_type": "image/jpeg",
    "url_storage": "/uploads/imaging/2025/11/radiografia_torax_pa_lateral_20251106.jpg"
  }'
```

---

## 📊 Consultas Especiales

### 1. Buscar Consultas por Fecha

**Endpoint:** `GET /api/v1/consultas?search=2025-11-06`

```bash
curl -X GET "http://localhost:3001/api/v1/consultas?search=2025-11-06" \
  -H "Authorization: Bearer <token>"
```

### 2. Buscar Pacientes por Nombre

**Endpoint:** `GET /api/v1/pacientes?search=García`

```bash
curl -X GET "http://localhost:3001/api/v1/pacientes?search=García" \
  -H "Authorization: Bearer <token>"
```

### 3. Obtener Historial Completo de Paciente

**Endpoint:** `GET /api/v1/consultas?search=paciente_1`

```bash
# Primero obtener todas las consultas del paciente
curl -X GET "http://localhost:3001/api/v1/consultas?search=1" \
  -H "Authorization: Bearer <token>"

# Luego obtener la historia clínica
curl -X GET "http://localhost:3001/api/v1/historia_paciente?search=1" \
  -H "Authorization: Bearer <token>"
```

---

## ❌ Códigos de Error

### Errores de Autenticación

**401 - No autorizado:**
```json
{
  "success": false,
  "message": "Token de acceso requerido",
  "errors": null,
  "timestamp": "2025-11-06T15:30:00.123Z"
}
```

**401 - Token inválido:**
```json
{
  "success": false,
  "message": "Token inválido",
  "errors": null,
  "timestamp": "2025-11-06T15:30:00.123Z"
}
```

### Errores de Validación

**400 - Datos faltantes:**
```json
{
  "success": false,
  "message": "Campos requeridos faltantes",
  "errors": ["nombres es requerido", "apellidos es requerido"],
  "timestamp": "2025-11-06T15:30:00.123Z"
}
```

### Errores de Recursos

**404 - No encontrado:**
```json
{
  "success": false,
  "message": "Registro no encontrado",
  "errors": null,
  "timestamp": "2025-11-06T15:30:00.123Z"
}
```

**409 - Conflicto:**
```json
{
  "success": false,
  "message": "El registro ya existe",
  "errors": null,
  "timestamp": "2025-11-06T15:30:00.123Z"
}
```

---

## 🔧 Variables de Entorno

Para usar en diferentes entornos, crea archivos de configuración:

### `.env.development`
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sigeex_dev
DB_USER=admin
DB_PASSWORD=admin123
JWT_SECRET=desarrollo_secret_key_2024
PORT=3001
NODE_ENV=development
```

### `.env.production`
```env
DB_HOST=prod-db-server.com
DB_PORT=5432
DB_NAME=sigeex_prod
DB_USER=prod_user
DB_PASSWORD=super_secure_password_2024!
JWT_SECRET=production_ultra_secure_key_2024!
PORT=3000
NODE_ENV=production
```

---

## 🚀 Scripts de Prueba Automatizados

### Script de Prueba Completa (Bash)

```bash
#!/bin/bash

# Variables
BASE_URL="http://localhost:3001/api/v1"
TOKEN=""

echo "🧪 Iniciando pruebas de SigeexBack API"

# 1. Registro
echo "📝 Registrando usuario..."
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_doctor",
    "email": "test@hospital.com",
    "password": "TestPass123!",
    "telefono": "+502 1234-5678"
  }')

echo "Respuesta registro: $REGISTER_RESPONSE"

# 2. Login
echo "🔐 Iniciando sesión..."
LOGIN_RESPONSE=$(curl -s -X POST $BASE_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@hospital.com",
    "password": "TestPass123!"
  }')

TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.data.token')
echo "Token obtenido: ${TOKEN:0:20}..."

# 3. Crear rol
echo "👥 Creando rol..."
curl -s -X POST $BASE_URL/roles \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Médico Test",
    "descripcion": "Rol de prueba"
  }' | jq '.'

# 4. Crear paciente
echo "🤒 Creando paciente..."
PATIENT_RESPONSE=$(curl -s -X POST $BASE_URL/pacientes \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "expediente_num": "TEST-001",
    "nombres": "Juan Carlos",
    "apellidos": "Test Paciente",
    "sexo": "M",
    "fecha_nac": "1980-01-01",
    "telefono": "+502 9999-9999",
    "email": "paciente.test@email.com"
  }')

echo "Paciente creado: $PATIENT_RESPONSE"

echo "✅ Pruebas completadas"
```

---

## 📞 Soporte y Documentación

### Enlaces Útiles
- **Repositorio:** https://github.com/ortega0903/SigeexBack
- **Health Check:** http://localhost:3001/health
- **Documentación Técnica:** `README.md`
- **Instalación DB:** `INSTALACION_BD.md`

### Contacto
Para soporte técnico o dudas sobre la implementación, revisar la documentación en el repositorio o crear un issue en GitHub.

---

## 🎯 Próximos Pasos

1. **Ejecutar el script SQL** en PostgreSQL 16
2. **Probar los endpoints** con los ejemplos proporcionados
3. **Configurar variables de entorno** según el ambiente
4. **Implementar upload de archivos** para adjuntos
5. **Agregar validaciones específicas** por especialidad médica
6. **Configurar backup automático** de la base de datos

**¡El sistema está listo para uso en producción!** 🚀