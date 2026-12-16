const express = require('express');
const router = express.Router();
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
        const tiposPermitidos = ['image/jpeg', 'image/png', 'image/webp']; // filtro para que solo se suban fotos JPG, PNG o WEBP

        if (tiposPermitidos.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('La foto debe ser JPG, PNG o WEBP'));
        }
    }
});

// envuelvo a multer para devolver un JSON con el error en vez de romper
const subirFoto = function (req, res, next) {
    upload.single('foto')(req, res, function (error) {
        if (error) {
            let mensaje = error.message;

            if (error.code === 'LIMIT_FILE_SIZE') {
                mensaje = 'La foto no puede pesar más de 2 MB';
            }

            return res.status(400).json({ exito: false, mensaje: mensaje });
        }
        next();
    });
};

const {
    getProductos,
    postProducto,
    updateProducto,
    deleteProducto,
    getNewPhotoController,
    getOnePhotoController,
    getDetalleController,
    buscarProductos
} = require('../controllers/controlador');

router.get('/', getProductos);
router.get('/nuevo', getNewPhotoController);
router.get('/buscar', buscarProductos);
router.get('/detalle/:codigo', getDetalleController);
router.get('/:codigo', getOnePhotoController);

router.post('/', subirFoto, postProducto);
router.put('/', subirFoto, updateProducto);
router.delete('/', deleteProducto);


module.exports = router;