const mongoose = require("mongoose");
// Definición de la estructura y validaciones de la colección en MongoDB con Mongoose
const ProductoSchema = new mongoose.Schema({

    codigo: {
        type: Number,
        required: true,
        unique: true,
        min: 1,
        validate: { validator: Number.isInteger, message: "El código debe ser un número entero" }
    },
    marca: {type: String, required: true, trim: true},
    modelo: {type: String, required: true, trim: true},
    categoria: {type: String, required: true, trim: true},
    descripcion: {type: String, required: true, trim: true},
    precio: {type: Number, required: true, min: 1},
    path: {type: String, required: true}

    },
    {versionKey: false}
);

module.exports = mongoose.model("Producto", ProductoSchema);