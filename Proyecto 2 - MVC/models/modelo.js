// Encapsula toda la lógica de datos (del CRUD y búsqueda en MongoDB) junto con la subida, reemplazo y borrado de fotos en Cloudinary.
// Para dejar al controlador limpio, sin que tenga que saber cómo se guardan los datos ni las imágenes.
const ProductoORM = require('./producto_orm_mongo');
const { subirFoto, borrarFoto } = require('../libs/cloudinary');

class Producto {

    static async obtenerTodos() {
        return await ProductoORM.find();
    }

    static async obtenerUno(codigo) {
        return await ProductoORM.findOne({ codigo: codigo });
    }

    static async agregar(producto, file) {

        if (!file) return false; // sin foto no se puede agregar

        try {
            // primero subo la foto a Cloudinary y me quedo con su URL
            producto.path = await subirFoto(file, producto.codigo);

            await ProductoORM.create({
                codigo: producto.codigo,
                marca: producto.marca,
                modelo: producto.modelo,
                categoria: producto.categoria,
                descripcion: producto.descripcion,
                precio: producto.precio,
                path: producto.path
            });

            return true;

        } catch (error) {
            console.log(error.message);
            return false;
        }
    }

    static async modificar(producto, file) {

        try {
            const actual = await Producto.obtenerUno(producto.codigo);

            // si el producto no existe, no hay nada que modificar
            if (!actual) return false;

            // con foto nueva la subo (pisa la vieja); sin foto dejo la que tenía
            producto.path = file ? await subirFoto(file, producto.codigo) : actual.path;

            await ProductoORM.updateOne(
                { codigo: producto.codigo },
                {
                    marca: producto.marca,
                    modelo: producto.modelo,
                    categoria: producto.categoria,
                    descripcion: producto.descripcion,
                    precio: producto.precio,
                    path: producto.path
                },
                { runValidators: true }
            );

            return true;

        } catch (error) {
            console.log(error.message);
            return false;
        }
    }

    static async eliminar(producto) {

        try {
            const actual = await Producto.obtenerUno(producto.codigo);

            if (!actual) return false;

            await ProductoORM.deleteOne({ codigo: actual.codigo });
            await borrarFoto(actual.codigo);

            return true;

        } catch (error) {
            console.log(error.message);
            return false;
        }
    }

    static async buscar(texto) {

        // escapo los caracteres especiales para que no rompan la búsqueda
        const textoSeguro = texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(textoSeguro, 'i');

        return await ProductoORM.find({
            $or: [
                { marca: regex },
                { modelo: regex },
                { categoria: regex }
            ]
        });
    }
}

module.exports = Producto;