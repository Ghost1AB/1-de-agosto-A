const inicio = document.getElementById("inicio");
const botonEntrar = document.getElementById("btnEntrar");

const visorFotos = document.getElementById("visorFotos");
const imagenVisor = document.getElementById("imagenVisor");
const tituloVisor = document.getElementById("tituloVisor");
const descripcionVisor = document.getElementById("descripcionVisor");
const mensajeVisor = document.getElementById("mensajeVisor");

const cerrarVisor = document.getElementById("cerrarVisor");
const fotoAnterior = document.getElementById("fotoAnterior");
const fotoSiguiente = document.getElementById("fotoSiguiente");

const polaroids = Array.from(document.querySelectorAll(".polaroid"));

let fotoActual = 0;

/* Entrada al museo */

botonEntrar.addEventListener("click", () => {

    inicio.style.opacity = "0";

    setTimeout(() => {

        inicio.style.display = "none";

    }, 1000);

});

/* Abrir una foto */

function mostrarFoto(indice) {

    fotoActual = indice;

    const polaroid = polaroids[fotoActual];
    const imagen = polaroid.querySelector("img");

    imagenVisor.src = imagen.src;
    imagenVisor.alt = imagen.alt || "Recuerdo ampliado";

    tituloVisor.textContent =
        polaroid.dataset.titulo || "Nuestro recuerdo ❤️";

    descripcionVisor.textContent =
        polaroid.dataset.descripcion || "";

    mensajeVisor.textContent =
        polaroid.dataset.texto || "";

}

/* Mostrar visor */

function abrirVisor(indice) {

    mostrarFoto(indice);

    visorFotos.classList.add("activo");

    document.body.style.overflow = "hidden";

}

/* Cerrar visor */

function cerrarVisorFotos() {

    visorFotos.classList.remove("activo");

    document.body.style.overflow = "hidden";

}

/* Foto anterior */

function mostrarAnterior() {

    fotoActual--;

    if (fotoActual < 0) {

        fotoActual = polaroids.length - 1;

    }

    mostrarFoto(fotoActual);

}

/* Foto siguiente */

function mostrarSiguiente() {

    fotoActual++;

    if (fotoActual >= polaroids.length) {

        fotoActual = 0;

    }

    mostrarFoto(fotoActual);

}

/* Eventos de las polaroids */

polaroids.forEach((polaroid, indice) => {

    polaroid.addEventListener("click", () => {

        abrirVisor(indice);

    });

});

/* Botones del visor */

cerrarVisor.addEventListener("click", cerrarVisorFotos);

fotoAnterior.addEventListener("click", mostrarAnterior);

fotoSiguiente.addEventListener("click", mostrarSiguiente);

/* Cerrar haciendo clic en el fondo */

visorFotos.addEventListener("click", (evento) => {

    if (evento.target === visorFotos) {

        cerrarVisorFotos();

    }

});

/* Controles del teclado */

document.addEventListener("keydown", (evento) => {

    if (!visorFotos.classList.contains("activo")) {

        return;

    }

    if (evento.key === "Escape") {

        cerrarVisorFotos();

    }

    if (evento.key === "ArrowLeft") {

        mostrarAnterior();

    }

    if (evento.key === "ArrowRight") {

        mostrarSiguiente();

    }

});

/*=========================
      CARTA ESPECIAL
==========================*/

const abrirCarta = document.getElementById("abrirCarta");
const modalCarta = document.getElementById("modalCarta");
const cerrarCarta = document.getElementById("cerrarCarta");

abrirCarta.addEventListener("click", () => {

    modalCarta.classList.add("activa");

});

function cerrarCartaEspecial() {

    modalCarta.classList.remove("activa");

}

cerrarCarta.addEventListener("click", cerrarCartaEspecial);

/* Cerrar al tocar el fondo oscuro */

modalCarta.addEventListener("click", (evento) => {

    if (evento.target === modalCarta) {

        cerrarCartaEspecial();

    }

});

/* Cerrar con la tecla Escape */

document.addEventListener("keydown", (evento) => {

    if (
        evento.key === "Escape" &&
        modalCarta.classList.contains("activa")
    ) {

        cerrarCartaEspecial();

    }

});