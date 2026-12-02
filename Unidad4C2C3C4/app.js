const botonClic = document.querySelector("#boton-clic");
const mensaje = document.querySelector("#mensaje");

function cambiarMensaje() {
  console.log("Se ha hecho clic en el botón.");
  mensaje.textContent = "¡Has pulsado el botón!";
  mensaje.classList.toggle("cambiado");
}

botonClic.addEventListener("click", cambiarMensaje);

const elementoRaton = document.querySelector("#elemento-raton");
elementoRaton.addEventListener("mouseover", function () {
  elementoRaton.textContent = "El ratón está encima.";
});

const botonHamburguesa = document.querySelector(".btn-hamburguesa");
const nav = document.querySelector(".nav");

botonHamburguesa.addEventListener("click", function () {
  nav.classList.toggle("abierto");
});

const preguntas = document.querySelectorAll("#preguntas details");

preguntas.forEach(function (pregunta) {
  pregunta.addEventListener("toggle", function () {
    if (pregunta.open) {
      preguntas.forEach(function (otraPregunta) {
        if (otraPregunta !== pregunta) {
          otraPregunta.open = false;
        }
      });
    }
  });
});
