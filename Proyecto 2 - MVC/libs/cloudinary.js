const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// sube la foto (que Multer dejó en memoria) y devuelve su URL
// el nombre de la foto es el código del producto, así subir otra con el mismo código la reemplaza
function subirFoto(file, codigo) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            { folder: 'productos', public_id: String(codigo), overwrite: true, invalidate: true },
            (error, resultado) => error ? reject(error) : resolve(resultado.secure_url)
        ).end(file.buffer);
    });
}

// borra la foto del producto
function borrarFoto(codigo) {
    return cloudinary.uploader.destroy('productos/' + codigo, { invalidate: true });
}

module.exports = { subirFoto, borrarFoto };