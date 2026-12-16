const createError = require('http-errors');

// deja pasar solo si hay un usuario en la sesión; si no, lo manda al login
const requiereLogin = (request, response, next) => {
    if (!request.session.usuario) {
        return response.redirect('/login');
    }
    next();
};

// deja pasar solo al administrador (se usa después de requiereLogin)
const requiereAdmin = (request, response, next) => {
    if (request.session.usuario.perfil.toLowerCase() !== 'administrador') {
        return next(createError(403, 'No tenés permiso para entrar a esta sección'));
    }
    next();
};

module.exports = { requiereLogin, requiereAdmin };