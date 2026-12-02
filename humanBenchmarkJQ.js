const $area = $("#area");
const $mensaje = $("#mensaje");
const $detalle = $("#detalle");
const $btnInfo = $("#btn-info");
const $burbuja = $("#burbuja-info");

const TIEMPO_MINIMO = 2000;
const TIEMPO_MAXIMO = 5000;
const TEXTO_INICIAL = "Cuando la pantalla se ponga roja, pulsa lo más rápido que puedas.";

let estado = "inicial";
let temporizador = null;
let inicioRojo = 0;

//Cambia el estado y el color de la zona
function cambiarEstado(nuevo) {
    estado = nuevo;
    $area.attr("data-estado", nuevo);
}

//Escribe el título y el texto de la zona
function mostrar(titulo, texto) {
    $mensaje.text(titulo);
    $detalle.text(texto);
}

//Empieza la espera hasta que se ponga roja
function empezarEspera() {
    cambiarEstado("espera");
    mostrar("Espera...", "No pulses todavía, cuando se ponga roja será el momento.");
    const retraso = TIEMPO_MINIMO + Math.random() * (TIEMPO_MAXIMO - TIEMPO_MINIMO);
    temporizador = setTimeout(ponerRoja, retraso);
}

//Pone la pantalla roja y guarda la hora
function ponerRoja() {
    temporizador = null;
    cambiarEstado("rojo");
    mostrar("¡Pulsa ahora!", "");
    inicioRojo = performance.now();
}

//Informa del fallo si se pulsa antes de tiempo
function pulsarAntesDeTiempo() {
    clearTimeout(temporizador);
    temporizador = null;
    cambiarEstado("fallo");
    mostrar("¡Demasiado pronto!", "Has pulsado antes de que se pusiera roja. Pulsa para intentarlo otra vez.");
}

//Muestra el tiempo de reacción en milisegundos
function mostrarTiempo() {
    const ms = Math.round(performance.now() - inicioRojo);
    cambiarEstado("final");
    mostrar(ms + " ms", "Pulsa para volver a intentarlo.");
}

//Decide qué hacer según el estado actual
function alPulsar() {
    if (estado === "espera") {
        pulsarAntesDeTiempo();
    } else if (estado === "rojo") {
        mostrarTiempo();
    } else {
        empezarEspera();
    }
}

//Muestra u oculta la burbuja informativa
function alternarBurbuja() {
    $burbuja.toggleClass("visible");
    $btnInfo.attr("aria-expanded", $burbuja.hasClass("visible"));
}

$(function () {
    $area.on("click", alPulsar);
    $btnInfo.on("click", alternarBurbuja);

    cambiarEstado("inicial");
    mostrar("Pulsa para empezar", TEXTO_INICIAL);
});
