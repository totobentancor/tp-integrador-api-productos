const api = require('../libs/api_usuarios');

// vuelve al listado mostrando un mensaje de éxito o de error
const volverAlListado = (response, mensaje, tipo) => {
    response.redirect('/users?tipo=' + tipo + '&mensaje=' + encodeURIComponent(mensaje));
};

const mostrarForm = (response, titulo, usuario, error) => {
    response.render('usuarios/form', { title: titulo, un_usuario: usuario, error: error });
};

const getListado = async (request, response, next) => {
    try {
        const rta = await api.listarUsuarios();

        response.render('usuarios/listado', {
            title: 'Usuarios',
            usuarios: rta.ok ? rta.datos.datos : [],
            mensaje: rta.ok ? (request.query.mensaje || null) : 'No se pudieron obtener los usuarios',
            tipo: rta.ok ? request.query.tipo : 'error'
        });
    } catch (error) {
        next(error);
    }
};

const getNuevo = (request, response) => {
    mostrarForm(response, 'Nuevo usuario', null, null);
};

const postUsuario = async (request, response, next) => {

    const { nombre, email, password, perfil } = request.body;

    try {
        const rta = await api.crearUsuario({ nombre, email, password, perfil });

        // si la API lo rechaza (email repetido, datos inválidos...) muestro su mensaje en el formulario
        if (!rta.ok) {
            return mostrarForm(response, 'Nuevo usuario', { nombre, email, perfil }, rta.datos.mensaje);
        }

        volverAlListado(response, 'Usuario registrado correctamente', 'exito');

    } catch (error) {
        next(error);
    }
};

const getEditar = async (request, response, next) => {
    try {
        const rta = await api.obtenerUsuario(request.params.id);

        if (!rta.ok) return volverAlListado(response, 'No se encontró el usuario', 'error');

        mostrarForm(response, 'Modificar usuario', rta.datos.datos, null);

    } catch (error) {
        next(error);
    }
};

const postModificar = async (request, response, next) => {

    const id = request.params.id;
    const { nombre, email, password, perfil } = request.body;

    const usuario = { nombre, email, perfil };

    // si deja la contraseña vacía, no se cambia
    if (password) usuario.password = password;

    try {
        const rta = await api.modificarUsuario(id, usuario);

        if (!rta.ok) {
            return mostrarForm(response, 'Modificar usuario', { _id: id, nombre, email, perfil }, rta.datos.mensaje);
        }

        volverAlListado(response, 'Usuario modificado correctamente', 'exito');

    } catch (error) {
        next(error);
    }
};

// habilita o deshabilita: invierte el valor de "activo"
const postEstado = async (request, response, next) => {

    const id = request.params.id;

    try {
        const rta = await api.obtenerUsuario(id);

        if (!rta.ok) return volverAlListado(response, 'No se encontró el usuario', 'error');

        const u = rta.datos.datos;

        // el administrador no puede deshabilitarse a sí mismo
        if (u.email === request.session.usuario.email) {
            return volverAlListado(response, 'No podés deshabilitar tu propio usuario', 'error');
        }

        // la API deshabilita o habilita según el valor de "activo" que le pasemos, así que le pasamos el opuesto
        const cambio = await api.modificarUsuario(id, {
            nombre: u.nombre, email: u.email, perfil: u.perfil, activo: !u.activo
        });

        if (!cambio.ok) return volverAlListado(response, cambio.datos.mensaje, 'error');

        volverAlListado(response, u.activo ? 'Usuario deshabilitado' : 'Usuario habilitado', 'exito');

    } catch (error) {
        next(error);
    }
};

module.exports = { getListado, getNuevo, postUsuario, getEditar, postModificar, postEstado };