window.addEventListener('load', function () {

  const form = document.getElementById('formProducto');
  const inputFoto = document.getElementById('foto');

  // en modificar el código viene bloqueado (readonly); en alta no
  const metodo = document.getElementById('codigo').readOnly ? 'PUT' : 'POST';

  // previsualización de la foto elegida
  inputFoto.addEventListener('change', function () {
    const archivo = inputFoto.files[0];
    if (archivo) {
      const imagen = document.getElementById('previewFoto');
      imagen.src = URL.createObjectURL(archivo);
      imagen.hidden = false;
    }
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const producto = {
      codigo: Number(document.getElementById('codigo').value),
      marca: document.getElementById('marca').value,
      modelo: document.getElementById('modelo').value,
      categoria: document.getElementById('categoria').value,
      descripcion: document.getElementById('descripcion').value,
      precio: Number(document.getElementById('precio').value)
    };

    const datos = new FormData();
    datos.append('obj_producto', JSON.stringify(producto));

    // la foto es obligatoria al agregar y opcional al modificar
    const archivo = inputFoto.files[0];
    if (archivo) {
      datos.append('foto', archivo);
    }

    try {
      const respuesta = await fetch('/productos_fotos', { method: metodo, body: datos });
      const resultado = await respuesta.json();

      avisar(resultado.mensaje, resultado.exito);

      if (resultado.exito) {
        setTimeout(function () { window.location.href = '/productos_fotos'; }, 1200);
      }
    } catch (error) {
      avisar('No se pudo conectar con el servidor', false);
    }
  });
});