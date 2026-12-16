// Todas las llamadas a la API de usuarios están en este archivo.

// pregunta a la API si el email y la contraseña son correctos
async function login(email, password) {

    const respuesta = await fetch(process.env.API_URL + '/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });

    const datos = await respuesta.json();

    return { ok: respuesta.ok, datos: datos };
}

// llamada genérica a la API de usuarios: devuelve { ok, datos }
async function pedir(ruta, metodo, body) {

    const opciones = { method: metodo, headers: { 'Content-Type': 'application/json' } };

    if (body) opciones.body = JSON.stringify(body);

    const respuesta = await fetch(process.env.API_URL + '/api/usuarios' + ruta, opciones);
    const datos = await respuesta.json();

    return { ok: respuesta.ok, datos: datos };
}

const listarUsuarios = () => pedir('', 'GET');
const obtenerUsuario = (id) => pedir('/' + id, 'GET');
const crearUsuario = (usuario) => pedir('', 'POST', usuario);
const modificarUsuario = (id, usuario) => pedir('/' + id, 'PUT', usuario);
module.exports = { login, listarUsuarios, obtenerUsuario, crearUsuario, modificarUsuario };

// el controlador no sabe cómo se llama a la API, solo usa este módulo