const apiUsuarios = require('../libs/api_usuarios.js');

const mostrarLogin = (response, estado, error) => {
    response.status(estado).render('login', { title: 'Iniciar sesión', error: error });
};

const getLogin = (request, response) => {
    // si ya inició sesión, lo mando al inicio
    if (request.session.usuario) return response.redirect('/');

    mostrarLogin(response, 200, null);
};

const postLogin = async (request, response) => {

    const { email, password } = request.body;

    try {
        const rta = await apiUsuarios.login(email, password);

        // la API dijo que las credenciales no son válidas
        if (!rta.ok) {
            return mostrarLogin(response, 401, rta.datos.mensaje || 'Email o contraseña incorrectos');
        }

        const usuario = rta.datos.datos; // se ajusta según lo que devuelva la API

        // un usuario deshabilitado no puede entrar
        if (usuario.activo === false) {
            return mostrarLogin(response, 403, 'Tu usuario está deshabilitado');
        }

        // guardo en la sesión solo lo necesario (nunca la contraseña)
        request.session.usuario = {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            perfil: usuario.perfil
        };

        response.redirect('/');

    } catch (error) {
        console.log('Error al iniciar sesión:', error);
        mostrarLogin(response, 500, 'No se pudo conectar con el servidor de usuarios');
    }
};

const logout = (request, response) => {
    request.session.destroy(() => response.redirect('/login'));
};

module.exports = { getLogin, postLogin, logout };