# Trabajo Práctico Integrador - Programación III

Sistema de catálogo de productos tecnológicos, hecho en pareja para la Tecnicatura en Programación (UTN FRA). Está formado por dos proyectos que trabajan juntos:

| Proyecto | Qué es | Quién lo hizo |
|---|---|---|
| `Proyecto 1 - API REset` | API REST de usuarios | Sebastián Camacho |
| `Proyecto 2 - MVC` | Aplicación web de productos | Thomas Bentancor |

La integración (el login de la app contra la API) y el despliegue se hicieron entre los dos.

## Proyecto 1: API de usuarios

- Registro, login, listado, consulta por ID, modificación y baja de usuarios.
- Contraseñas encriptadas con bcrypt y nunca devueltas en las respuestas.
- Validación de datos y códigos de estado HTTP (400, 401, 403, 404, 409).
- Perfiles `administrador` y `operador`.

Tecnologías: Node.js, Express, Mongoose y MongoDB Atlas.

## Proyecto 2: aplicación web de productos

- Alta, modificación, baja, detalle y búsqueda de productos, con validaciones.
- Fotos subidas a Cloudinary (JPG, PNG o WEBP, de hasta 2 MB).
- Login contra la API de usuarios, con sesiones.
- Permisos por perfil: la administración de usuarios es solo para administradores.

Tecnologías: Node.js, Express, EJS, Bootstrap, Mongoose, Multer, express-session y Cloudinary.

## Cómo ejecutarlo

En cada proyecto:

1. Instalar dependencias: `npm install`
2. Copiar el archivo de ejemplo (`.env.ejemplo` o `.env.ejemplos`) como `.env` y completar los datos.
3. Ejecutar: `npm run dev` (o `npm start`)

Primero hay que levantar la API y después la aplicación web, cuyo `.env` tiene que apuntar a la API en `API_URL`.

## Versión publicada

- API: https://api-usuarios-etqg.onrender.com/api/usuarios
- Aplicación: https://mvc-productos-integrador.onrender.com/login

Están en un servicio gratuito, así que la primera carga puede tardar unos segundos.

## Autores

- Sebastián Camacho: https://github.com/SeBaS2x
- Thomas Bentancor: https://github.com/totobentancor
