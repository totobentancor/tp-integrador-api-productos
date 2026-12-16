window.addEventListener('load', function () {

  const buscador = document.getElementById('buscador');
  const cuerpoTabla = document.getElementById('cuerpoTabla');
  const sinResultados = document.getElementById('sinResultados');

  // evita que un dato con símbolos como < o > rompa el HTML
  function escapar(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  function dibujarTabla(productos) {

    let filas = '';

    productos.forEach(function (p) {
      filas += `
        <tr>
          <td><img src="${escapar(p.path)}" alt="${escapar(p.modelo)}" width="60"></td>
          <td>${p.codigo}</td>
          <td>${escapar(p.marca)}</td>
          <td>${escapar(p.modelo)}</td>
          <td>${escapar(p.categoria)}</td>
          <td>$${p.precio}</td>
          <td>
            <a href="/productos_fotos/detalle/${p.codigo}" class="btn btn-sm btn-info">Ver</a>
            <a href="/productos_fotos/${p.codigo}" class="btn btn-sm btn-warning">Editar</a>
            <button class="btn btn-sm btn-danger btn-eliminar"
                    data-codigo="${p.codigo}" >Eliminar</button>
          </td>
        </tr>`;
    });

    cuerpoTabla.innerHTML = filas;
    sinResultados.hidden = productos.length > 0;
  }

  // BÚSQUEDA
  buscador.addEventListener('input', async function () {

    const texto = buscador.value.trim();

    try {
      const respuesta = await fetch('/productos_fotos/buscar?texto=' + encodeURIComponent(texto));
      const productos = await respuesta.json();

      dibujarTabla(productos);

    }catch (error) {
      avisar('No se pudo realizar la búsqueda', false);
    }
  });

  // ELIMINAR (escucho en la tabla entera, así también anda con las filas que dibuja la búsqueda)
  cuerpoTabla.addEventListener('click', async function (e) {

    const boton = e.target.closest('.btn-eliminar');

    if (!boton) return;

    if (!confirm('¿Seguro que querés eliminar este producto?')) return;

  try {
    const respuesta = await fetch('/productos_fotos', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codigo: Number(boton.dataset.codigo) })
      });
    const resultado = await respuesta.json();

    if (resultado.exito) {
      window.location.reload();
    } else {
      avisar(resultado.mensaje, false);
    }
    }catch (error) {
      avisar('No se pudo conectar con el servidor', false);
    }
  });
});