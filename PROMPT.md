---

### **Prompt para Verificación de Endpoints**

#### **1. Lista de Endpoints Disponibles**
- **Usuarios:**
  - Listar: `GET /api/v1/usuarios`
  - Crear: `POST /api/v1/usuarios`
  - Obtener por ID: `GET /api/v1/usuarios/:id`
  - Actualizar: `PUT /api/v1/usuarios/:id`
  - Eliminar: `DELETE /api/v1/usuarios/:id`
- **Roles:**
  - Listar: `GET /api/v1/roles`
  - Obtener por ID: `GET /api/v1/roles/:id`
  - Asignar a usuario: `POST /api/v1/roles/asignar`
- **Personal:**
  - Listar: `GET /api/v1/personal`
  - Crear: `POST /api/v1/personal`
  - Obtener por ID: `GET /api/v1/personal/:id`
  - Actualizar: `PUT /api/v1/personal/:id`
  - Eliminar: `DELETE /api/v1/personal/:id`
- **Médicos:**
  - Listar: `GET /api/v1/medicos`
  - Crear: `POST /api/v1/medicos`
  - Obtener por ID: `GET /api/v1/medicos/:id`
  - Actualizar: `PUT /api/v1/medicos/:id`
  - Eliminar: `DELETE /api/v1/medicos/:id`
- **Especialidades:**
  - Listar: `GET /api/v1/especialidades`
  - Crear: `POST /api/v1/especialidades`

#### **2. Detalles de Cada Endpoint**
- **Usuarios:**
  - `GET /api/v1/usuarios`
    - Requiere: Token JWT
    - Respuesta:
      ```json
      {
        "success": true,
        "data": {
          "usuarios": [...],
          "pagination": {...}
        }
      }
      ```
  - `POST /api/v1/usuarios`
    - Requiere: Token JWT
    - Body:
      ```json
      {
        "nombres": "Juan",
        "apellidos": "Pérez",
        "email": "juan@example.com",
        "password": "123456",
        "telefono": "12345678"
      }
      ```
    - Respuesta:
      ```json
      {
        "success": true,
        "data": {
          "usuario_id": 1,
          "nombres": "Juan",
          "apellidos": "Pérez",
          "email": "juan@example.com"
        }
      }
      ```

- **Roles:**
  - `GET /api/v1/roles`
    - Requiere: Token JWT
    - Respuesta:
      ```json
      {
        "success": true,
        "data": {
          "roles": [...],
          "pagination": {...}
        }
      }
      ```

- **Personal:**
  - `POST /api/v1/personal`
    - Requiere: Token JWT
    - Body:
      ```json
      {
        "usuario_id": 1,
        "nombres": "Juan",
        "apellidos": "Pérez",
        "dpi": "1234567890123",
        "fecha_nac": "1990-01-01",
        "telefono": "12345678",
        "email": "juan@example.com",
        "direccion": "Ciudad"
      }
      ```
    - Respuesta:
      ```json
      {
        "success": true,
        "data": {
          "personal_id": 1,
          "usuario_id": 1,
          "nombres": "Juan",
          "apellidos": "Pérez"
        }
      }
      ```

#### **3. Respuestas a Preguntas Específicas**
- **¿Existe endpoint GET `/api/v1/usuarios` para listar usuarios?**
  - Sí, el endpoint correcto es `GET /api/v1/usuarios`.

- **¿Existe endpoint GET `/api/v1/roles`?**
  - Sí, el endpoint correcto es `GET /api/v1/roles`.

- **¿Existe endpoint GET `/api/v1/especialidades`?**
  - Sí, el endpoint correcto es `GET /api/v1/especialidades`.

- **¿Cómo se relacionan usuarios con personal y médicos?**
  - Primero se crea el usuario con `/auth/register` o `/api/v1/usuarios`.
  - Luego se crea el registro de personal con `/api/v1/personal`.
  - Finalmente, se crea el registro de médico con `/api/v1/medicos`.

#### **4. Flujo para Crear un Usuario Completo que Sea Médico**
- **Paso 1:** Crear el usuario.
  - Endpoint: `POST /api/v1/usuarios`
  - Body:
    ```json
    {
      "nombres": "Juan",
      "apellidos": "Pérez",
      "email": "juan@example.com",
      "password": "123456",
      "telefono": "12345678"
    }
    ```

- **Paso 2:** Crear el registro de personal.
  - Endpoint: `POST /api/v1/personal`
  - Body:
    ```json
    {
      "usuario_id": 1,
      "nombres": "Juan",
      "apellidos": "Pérez",
      "dpi": "1234567890123",
      "fecha_nac": "1990-01-01",
      "telefono": "12345678",
      "email": "juan@example.com",
      "direccion": "Ciudad"
    }
    ```

- **Paso 3:** Crear el registro de médico.
  - Endpoint: `POST /api/v1/medicos`
  - Body:
    ```json
    {
      "personal_id": 1,
      "especialidad_id": 2
    }
    ```

---