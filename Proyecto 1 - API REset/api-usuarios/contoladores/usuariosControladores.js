const Usuario = require("../modelos/usuarios");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");


const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        // Verificar que los datos estén completos
        if (!nombre || !email || !password) {
            return res.status(400).json({ // 400 : solicitud incorrecta, el servidor no puede procesar la solicitud debido a un error del cliente
                exito: false,
                mensaje: "Todos los campos son obligatorios"
            });
        }

        // Verificar si el email ya existe
        const usuarioExistente = await Usuario.findOne({ email }); // findOne consulta la base de datos


        if (usuarioExistente) {
            return res.status(409).json({ // 409 : conflicto la solicitud no se pudo comppletar
                exito: false,
                mensaje: "El email ya está registrado"
            });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
            exito: false,
            mensaje: "La contraseña debe tener al menos 6 caracteres"
            });
        }
        // Encriptar la contraseña
        const passwordEncriptada = await bcrypt.hash(password, 10);

        // Crear el usuario
        const nuevoUsuario = new Usuario({
            nombre,
            email,
            password: passwordEncriptada
        });

        await nuevoUsuario.save();

        res.status(201).json({// 201 : creado, la solicitud se ha completado y ha resultado en la creación de un nuevo recurso
            exito: true,
            mensaje: "Usuario registrado correctamente",
            datos: {
                id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
                perfil: nuevoUsuario.perfil,
                activo: nuevoUsuario.activo
            }
        });

    } catch (error) {
        console.error("Error al registrar usuario:", error);
        if (error.name === "ValidationError") {  // ValidationError: error de validacion, se produce cuando los datos proporcionados no cumplen con las reglas definidas en el esquema del modelo de Mongoose.
            return res.status(400).json({
            exito: false,
            mensaje: error.message
        });
        }
        if (error.code === 11000) {
            return res.status(409).json({
            exito: false,
            mensaje: "El email ya está registrado"
        });
        }
        res.status(500).json({// 500 : error interno del servidor.
            exito: false,
            mensaje: "Error interno del servidor"
        });
    }
};





const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validar que se recibieron los datos
        if (!email || !password) {
            return res.status(400).json({
                exito: false,
                mensaje: "Email y contraseña son obligatorios"
            });
        }

        // Buscar el usuario por email
        const usuario = await Usuario.findOne({
            email: email.trim().toLowerCase()
        });

        if (!usuario) {
            return res.status(401).json({
                exito: false,
                mensaje: "Credenciales incorrectas"
            });
        }

        // Comprobar que el usuario esté activo
        if (!usuario.activo) {
            return res.status(403).json({
                exito: false,
                mensaje: "El usuario está desactivado"
            });
        }

        // Comparar la contraseña con el hash almacenado
        const passwordCorrecta = await bcrypt.compare(password, usuario.password);

        if (!passwordCorrecta) {
            return res.status(401).json({
                exito: false,
                mensaje: "Credenciales incorrectas"
            });
        }

        // Login correcto
        return res.status(200).json({
            exito: true,
            mensaje: "Inicio de sesión correcto",
            datos: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                perfil: usuario.perfil,
                activo: usuario.activo
            }
        });

    } catch (error) {
        console.error("Error al iniciar sesión:", error);

        return res.status(500).json({
            exito: false,
            mensaje: "Error interno del servidor"
        });
    }
};


const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find().select("-password");//find() consulta a la basey y devuelve todos los documentos
                                                    //select(-password) excluye el campo password de los resultados

        return res.status(200).json({
            exito: true,
            mensaje: "Usuarios obtenidos correctamente",
            datos: usuarios
        });

    } catch (error) {
        console.error("Error al listar usuarios:", error);

        return res.status(500).json({
            exito: false,
            mensaje: "Error interno del servidor"
        });
    }
};


const obtenerUsuarioPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                exito: false,
                mensaje: "ID de usuario inválido"
            });
        }

        const usuario = await Usuario.findById(id).select("-password -__v");

        if (!usuario) {
            return res.status(404).json({
                exito: false,
                mensaje: "Usuario no encontrado"
            });
        }

        return res.status(200).json({
            exito: true,
            mensaje: "Usuario encontrado correctamente",
            datos: usuario
        });

    } catch (error) {
        console.error("Error al obtener usuario:", error);

        return res.status(500).json({
            exito: false,
            mensaje: "Error interno del servidor"
        });
    }
};

const modificarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, password, perfil, activo } = req.body;

        // Validar el identificador
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                exito: false,
                mensaje: "ID de usuario inválido"
            });
        }

        // Buscar el usuario
        const usuario = await Usuario.findById(id);

        if (!usuario) {
            return res.status(404).json({
                exito: false,
                mensaje: "Usuario no encontrado"
            });
        }

        // Modificar solamente los campos recibidos
        if (nombre !== undefined) {
            usuario.nombre = nombre;
        }

        if (email !== undefined) {
            usuario.email = email;
        }

        if (password !== undefined) {

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                exito: false,
                mensaje: "La contraseña debe tener al menos 6 caracteres"
            });
        }

        usuario.password = await bcrypt.hash(password, 10);
        }

        if (perfil !== undefined) {
            usuario.perfil = perfil;
        }

        if (activo !== undefined) {

            if (typeof activo !== "boolean") {
                return res.status(400).json({
                    exito: false,
                mensaje: "El campo activo debe ser true o false"
                });
            }
        }

        usuario.activo = activo;
    

        // Guardar los cambios y ejecutar las validaciones del modelo
        await usuario.save();

        return res.status(200).json({
            exito: true,
            mensaje: "Usuario modificado correctamente",
            datos: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                perfil: usuario.perfil,
                activo: usuario.activo
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                exito: false,
                mensaje: "El email ya está registrado"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                exito: false,
                mensaje: error.message
            });
        }

        console.error("Error al modificar usuario:", error);

        return res.status(500).json({
            exito: false,
            mensaje: "Error interno del servidor"
        });
    }
};


const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar el identificador
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                exito: false,
                mensaje: "ID de usuario inválido"
            });
        }

        // Buscar el usuario
        const usuario = await Usuario.findById(id);

        if (!usuario) {
            return res.status(404).json({
                exito: false,
                mensaje: "Usuario no encontrado"
            });
        }

        // Verificar si ya está deshabilitado
        if (!usuario.activo) {
            return res.status(409).json({
                exito: false,
                mensaje: "El usuario ya está deshabilitado"
            });
        }

        // Realizar la baja lógica
        usuario.activo = false;

        await usuario.save();

        return res.status(200).json({
            exito: true,
            mensaje: "Usuario deshabilitado correctamente",
            datos: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                perfil: usuario.perfil,
                activo: usuario.activo
            }
        });

    } catch (error) {
        console.error("Error al deshabilitar usuario:", error);

        return res.status(500).json({
            exito: false,
            mensaje: "Error interno del servidor"
        });
    }
};

module.exports = {
    registrarUsuario,
    loginUsuario,
    listarUsuarios,
    obtenerUsuarioPorId,
    modificarUsuario,
    eliminarUsuario

};