const Producto = require('../models/modelo');

const RUTA_LISTADO = '/productos_fotos';

// scripts que necesitan todas las pantallas de productos
const scriptsBase = [{ src: '/javascripts/varios.js' }];

// arma la respuesta JSON que leen los scripts del front
const responder = (response, estado, exito, mensaje) => {
    response.status(estado).json({ exito: exito, mensaje: mensaje });
};

// busca el producto de la URL (/:codigo); si el código no es un número o no existe, devuelve null
const buscarPorUrl = async (request) => {
    const codigo = parseInt(request.params.codigo);
    if (isNaN(codigo)) return null;
    return await Producto.obtenerUno(codigo);
};

// ---------- vistas ----------

const getInicio = async (request, response, next) => {
    try {
        const productos = await Producto.obtenerTodos();

        const total = productos.length;
        const categorias = new Set(productos.map(p => p.categoria)).size;
        const suma = productos.reduce((acum, p) => acum + p.precio, 0);
        const promedio = total > 0 ? Math.round(suma / total) : 0;

        response.render('index', { title: 'Inicio', total, categorias, promedio });
    } catch (error) {
        next(error);
    }
};

const getProductos = async (request, response, next) => {
    try {
        const productos = await Producto.obtenerTodos();
        const scripts = [...scriptsBase, { src: '/javascripts/productos_fotos.js' }];

        response.render('listado', { title: 'Listado de productos', scripts, productos });
    } catch (error) {
        next(error);
    }
};

const getNewPhotoController = (request, response) => {
    const scripts = [...scriptsBase, { src: '/javascripts/form_producto.js' }];

    response.render('formProducto', { title: 'Agregar producto', scripts, un_producto: null });
};

const getOnePhotoController = async (request, response, next) => {
    try {
        const producto = await buscarPorUrl(request);

        if (!producto) return response.redirect(RUTA_LISTADO);

        const scripts = [...scriptsBase, { src: '/javascripts/form_producto.js' }];

        response.render('formProducto', { title: 'Modificar producto', scripts, un_producto: producto });
    } catch (error) {
        next(error);
    }
};

const getDetalleController = async (request, response, next) => {
    try {
        const producto = await buscarPorUrl(request);

        if (!producto) return response.redirect(RUTA_LISTADO);

        response.render('detalle', { title: 'Detalle del producto', producto });
    } catch (error) {
        next(error);
    }
};

// ---------- operaciones que responden JSON ----------

const postProducto = async (request, response) => {

    const file = request.file;

    try {
        const producto = JSON.parse(request.body.obj_producto);

        if (!file) {
            return responder(response, 400, false, 'Tenés que elegir una foto para el producto');
        }

        if (await Producto.obtenerUno(producto.codigo)) {
            return responder(response, 409, false, 'Ya existe un producto con el código ' + producto.codigo);
        }

        const rta = await Producto.agregar(producto, file);

        if (rta) {
            responder(response, 201, true, 'Producto agregado correctamente');
        } else {
            responder(response, 400, false, 'No se pudo agregar el producto. Revisá los datos');
        }

    } catch (error) {
        console.log('Error al agregar producto:', error);
        responder(response, 500, false, 'Error al agregar el producto');
    }
};

const updateProducto = async (request, response) => {
    try {
        const producto = JSON.parse(request.body.obj_producto);

        const rta = await Producto.modificar(producto, request.file);

        if (rta) {
            responder(response, 200, true, 'Producto modificado correctamente');
        } else {
            responder(response, 400, false, 'No se pudo modificar el producto');
        }

    } catch (error) {
        console.log('Error al modificar producto:', error);
        responder(response, 500, false, 'Error al modificar el producto');
    }
};

const deleteProducto = async (request, response) => {
    try {
        const rta = await Producto.eliminar(request.body);

        if (rta) {
            responder(response, 200, true, 'Producto eliminado correctamente');
        } else {
            responder(response, 404, false, 'No se encontró el producto a eliminar');
        }

    } catch (error) {
        console.log('Error al eliminar producto:', error);
        responder(response, 500, false, 'Error al eliminar el producto');
    }
};

const buscarProductos = async (request, response) => {
    try {
        const productos = await Producto.buscar(request.query.texto || '');
        response.json(productos);

    } catch (error) {
        console.log('Error al buscar productos:', error);
        responder(response, 500, false, 'Error al buscar productos');
    }
};

module.exports = {
    getInicio, getProductos, getNewPhotoController, getOnePhotoController,
    getDetalleController, postProducto, updateProducto, deleteProducto, buscarProductos
};