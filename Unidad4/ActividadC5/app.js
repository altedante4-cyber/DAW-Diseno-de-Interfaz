const botonesPestana = document.querySelectorAll('[role="tab"]');

botonesPestana.forEach((boton) => {
  boton.addEventListener('click', () => {
    botonesPestana.forEach((pestana) => {
      const activa = pestana === boton;
      pestana.setAttribute('aria-selected', activa);
      document.getElementById(pestana.getAttribute('aria-controls')).hidden = !activa;
    });
  });
});

const imagenes = [
  { src: 'images/cuaderno.svg', alt: 'Cuaderno A5' },
  { src: 'images/boligrafos.svg', alt: 'Pack de bolígrafos de colores' },
  { src: 'images/mochila.svg', alt: 'Mochila escolar' }
];
let indice = 0;
const imagen = document.querySelector('#imagen');
const descripcion = document.querySelector('#descripcion');

function mostrarImagen() {
  imagen.src = imagenes[indice].src;
  imagen.alt = imagenes[indice].alt;
  descripcion.textContent = imagenes[indice].alt;
}

document.querySelector('#siguiente').addEventListener('click', () => {
  indice = (indice + 1) % imagenes.length;
  mostrarImagen();
});

document.querySelector('#anterior').addEventListener('click', () => {
  indice = (indice - 1 + imagenes.length) % imagenes.length;
  mostrarImagen();
});
