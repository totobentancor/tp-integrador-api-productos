// muestra un mensaje de éxito o error en el div #mensaje de la pantalla
function avisar(texto, exito) {
  const clase = exito ? 'alert-success' : 'alert-danger';
  const contenedor = document.getElementById('mensaje');

  contenedor.innerHTML = '<div class="alert ' + clase + '"></div>';
  contenedor.firstChild.textContent = texto; // textContent: no interpreta HTML
}