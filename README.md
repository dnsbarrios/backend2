# Entrega 1 – Backend 2  
CRUD de Usuarios + Autenticación y Autorización con Passport y JWT

## Descripción
Proyecto backend desarrollado con Node.js, Express y MongoDB.
Incluye gestión de usuarios, autenticación con JWT y validación de sesión mediante Passport.

---

## Tecnologías
- Node.js
- Express
- MongoDB + Mongoose
- Passport
- JWT (JSON Web Tokens)
- bcrypt
- Cookie-parser

---

## Modelo User
Campos:
- first_name: String
- last_name: String
- email: String (único)
- age: Number
- password: String (hash con bcrypt)
- cart: ObjectId (referencia a Carts)
- role: String (default: "user")

---

## Autenticación
- Login con email y password
- Generación de JWT
- Token almacenado en cookie HTTP Only
- Estrategia Passport JWT

---

## Endpoints

### Registrar usuario
**POST** `/api/sessions/register`

```json
{
  "first_name": "Denis",
  "last_name": "Barrios",
  "email": "denis@test.com",
  "age": 25,
  "password": "1234"
}