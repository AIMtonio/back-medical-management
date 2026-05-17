# 🏥 Back Medical Management API

API REST para gestión de citas médicas construida con **NestJS**, **TypeORM** y **MySQL**.

---

## 📋 Tabla de contenidos

- [Tecnologías](#tecnologías)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Variables de entorno](#variables-de-entorno)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Módulos y endpoints](#módulos-y-endpoints)
- [Autenticación JWT](#autenticación-jwt)
- [Esquema de base de datos](#esquema-de-base-de-datos)
- [Scripts disponibles](#scripts-disponibles)

---

## 🛠 Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| NestJS | ^11 | Framework principal |
| TypeORM | latest | ORM para MySQL |
| MySQL | 8+ | Base de datos |
| JWT (`@nestjs/jwt`) | latest | Autenticación |
| bcrypt | latest | Hash de contraseñas |
| class-validator | latest | Validación de DTOs |

---

## ✅ Requisitos previos

- Node.js >= 18
- MySQL 8+
- npm >= 9

---

## 🚀 Instalación

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd back-medical-management

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Iniciar en modo desarrollo
npm run start:dev
```

---

## 🔧 Variables de entorno

Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:

```env
# Servidor
PORT=3000
NODE_ENV=development

# Base de datos MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=medical_management

# JWT
JWT_SECRET=tu_secreto_muy_seguro
JWT_EXPIRES_IN=30s          # Acepta: 30s, 5m, 1h, 1d, etc.

# CORS
CORS_ORIGIN=http://localhost:4200
```

> ⚠️ **Nunca** subas el archivo `.env` al repositorio. Ya está en `.gitignore`.

---

## 📁 Estructura del proyecto

```
src/
├── auth/                          # Autenticación JWT
│   ├── decorators/
│   │   └── public.decorator.ts    # Decorador @Public() para excluir rutas del guard
│   ├── dto/
│   │   └── login.dto.ts
│   ├── guards/
│   │   └── jwt-auth.guard.ts      # Guard global JWT
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── bitacora-notificacion/         # Registro de notificaciones
├── catalogo-precio/               # Catálogo de servicios médicos y precios
├── cita/                          # Gestión de citas médicas
├── config/
│   └── database.config.ts         # Configuración TypeORM con variables de entorno
├── tipo-usuario/                  # Tipos: Administrador, Doctor, Paciente
├── usuario/                       # Usuarios del sistema (login)
├── usuario-info/                  # Información personal de usuarios
├── app.module.ts
└── main.ts
```

---

## 📡 Módulos y endpoints

> Todos los endpoints requieren `Authorization: Bearer <token>` excepto los marcados como **público**.

### 🔐 Auth

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/auth/login` | Inicio de sesión, retorna JWT | Público |

**Body login:**
```json
{
  "username": "jperez",
  "password": "MiPassword1"
}
```

**Respuesta:**
```json
{
  "accessToken": "eyJhbGci...",
  "expiresIn": "30s"
}
```

---

### 👤 Usuario

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/usuario/registro` | Registro de nuevo usuario + info personal | Público |
| GET | `/usuario` | Listar todos los usuarios activos | 🔒 |
| GET | `/usuario/pacientes/activos` | Listar pacientes activos | 🔒 |
| GET | `/usuario/doctores/activos` | Listar doctores activos | 🔒 |
| GET | `/usuario/:id` | Obtener usuario por ID | 🔒 |
| POST | `/usuario` | Crear usuario (solo credenciales) | 🔒 |
| PATCH | `/usuario/:id` | Actualizar usuario | 🔒 |
| DELETE | `/usuario/:id?usuarioBaja=admin` | Baja lógica | 🔒 |

**Body registro:**
```json
{
  "username": "jperez",
  "passwordHash": "MiPassword1",
  "idTipoUsuario": 3,
  "nombre": "Juan",
  "apellidos": "Pérez García",
  "correo": "juan@mail.com",
  "telefono": "5512345678",
  "fechaNacimiento": "1990-03-15",
  "usuarioAlta": "admin"
}
```

> **Reglas de contraseña:** mínimo 8 caracteres, al menos una mayúscula y un número.

---

### 📅 Cita

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/cita/asignar` | Crear nueva cita con validaciones | 🔒 |
| PATCH | `/cita/:id/editar` | Editar datos de una cita | 🔒 |
| GET | `/cita` | Listar todas las citas activas | 🔒 |
| GET | `/cita/:id` | Obtener cita por ID | 🔒 |
| GET | `/cita/usuario/:idUsuario` | Citas de un usuario (doctor o paciente) | 🔒 |
| DELETE | `/cita/:id?usuarioBaja=admin` | Baja lógica de cita | 🔒 |

**Body asignar cita:**
```json
{
  "idPaciente": 1,
  "idDoctor": 2,
  "fechaHora": "2026-05-20T10:00:00.000Z",
  "idPrecio": 1,
  "usuarioAlta": "admin"
}
```

**Validaciones de cita:**
- La fecha debe ser futura
- Paciente y doctor deben existir y estar activos
- Paciente ≠ Doctor
- El precio debe existir y estar activo
- El doctor no puede tener otra cita en un rango de ±1 hora

---

### 💰 Catálogo de Precios

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/catalogo-precio` | Listar precios activos | 🔒 |
| GET | `/catalogo-precio/:id` | Obtener precio por ID | 🔒 |
| POST | `/catalogo-precio` | Crear nuevo precio | 🔒 |
| PATCH | `/catalogo-precio/:id` | Actualizar precio | 🔒 |
| DELETE | `/catalogo-precio/:id?usuarioBaja=admin` | Baja lógica | 🔒 |

---

### 🏷️ Tipo de Usuario

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/tipo-usuario` | Listar tipos activos | 🔒 |
| POST | `/tipo-usuario` | Crear tipo | 🔒 |
| PATCH | `/tipo-usuario/:id` | Actualizar | 🔒 |
| DELETE | `/tipo-usuario/:id?usuarioBaja=admin` | Baja lógica | 🔒 |

**Tipos de usuario del sistema:**

| ID | Nombre |
|----|--------|
| 1 | Administrador |
| 2 | Doctor |
| 3 | Paciente |

---

### 📝 Usuario Info

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/usuario-info` | Listar info activa | 🔒 |
| POST | `/usuario-info` | Crear info de usuario | 🔒 |
| PATCH | `/usuario-info/:id` | Actualizar | 🔒 |
| DELETE | `/usuario-info/:id?usuarioBaja=admin` | Baja lógica | 🔒 |

---

### 🔔 Bitácora de Notificaciones

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/bitacora-notificacion` | Listar notificaciones activas | 🔒 |
| POST | `/bitacora-notificacion` | Registrar notificación | 🔒 |
| PATCH | `/bitacora-notificacion/:id` | Actualizar | 🔒 |
| DELETE | `/bitacora-notificacion/:id?usuarioBaja=admin` | Baja lógica | 🔒 |

---

## 🔑 Autenticación JWT

Todos los endpoints (excepto `/auth/login` y `/usuario/registro`) requieren un token JWT válido en el header:

```
Authorization: Bearer <token>
```

**Payload del token:**
```json
{
  "sub": 1,
  "idUsuario": 1,
  "username": "jperez",
  "tipoUsuario": "Paciente",
  "iat": 1716000000,
  "exp": 1716000030
}
```

**Errores de autenticación:**

| Caso | Código | Mensaje |
|------|--------|---------|
| Sin header Authorization | 401 | Token no proporcionado |
| Token inválido o manipulado | 401 | Token inválido o expirado |
| Token expirado | 401 | Token inválido o expirado |
| Cuenta inactiva | 401 | La cuenta está desactivada |

---

## 🗄️ Esquema de base de datos

```
TipoUsuario (1) ──── (N) Usuario (1) ──── (N) UsuarioInfo
                          │
                          ├── (N) Cita (como Doctor)
                          ├── (N) Cita (como Paciente)
                          └── (N) BitacoraNotificacion

CatalogoPrecio (1) ──── (N) Cita
```

Todas las tablas incluyen campos de auditoría:
- `Activo` — baja lógica
- `UsuarioAlta` / `FechaAlta`
- `UsuarioModificacion` / `FechaModificacion`
- `UsuarioBaja` / `FechaBaja`

---

## ⚙️ Scripts disponibles

```bash
# Desarrollo con hot-reload
npm run start:dev

# Compilar a producción
npm run build

# Iniciar en producción
npm run start:prod

# Linter
npm run lint

# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Cobertura de tests
npm run test:cov
```
