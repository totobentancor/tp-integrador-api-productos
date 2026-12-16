const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({ //Schema estructura de documento para mongoose. aca se define el esquema.

    nombre: {
        type: String,
        required: [true, "El nombre es obligatorio"],
        trim: true,
        minlength: [3, "El nombre debe tener al menos 3 caracteres"],
        maxlength: [50, "El nombre no puede exceder los 50 caracteres"]
    },

    email: {
        type: String,
        required: [true, "El email es obligatorio"],
        unique: true,
        lowercase: true,
        trim: true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/, //expresion regular compruba un formato basico de email
        "El formato del email no es válido"]
    },

    password: {
        type: String,
        required: [true, "La contraseña es obligatoria"]
    },

    perfil: {
        type: String,
        enum: ["administrador", "operador"],
        default: "operador"
    },

    activo: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

const Usuario = mongoose.model("Usuario", usuarioSchema);

module.exports = Usuario;