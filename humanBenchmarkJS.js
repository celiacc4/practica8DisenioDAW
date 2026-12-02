const area = document.getElementById("area");
const mensaje = document.getElementById("mensaje");
const detalle = document.getElementById("detalle");
const btnInfo = document.getElementById("btn-info");
const burbuja = document.getElementById("burbuja-info");

const TIEMPO_MINIMO = 2000;
const TIEMPO_MAXIMO = 5000;
const TEXTO_INICIAL = "Cuando la pantalla se ponga roja, pulsa lo más rápido que puedas.";

let estado = "inicial";
let temporizador = null;
let inicioRojo = 0;

//Cambia el estado y el color de la zona
function cambiarEstado(nuevo) {
    estado = nuevo;
    area.dataset.estado = nuevo;
}

//Escribe el título y el texto de la zona
function mostrar(titulo, texto) {
    mensaje.textContent = titulo;
    detalle.textContent = texto;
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
    burbuja.classList.toggle("visible");
    btnInfo.setAttribute("aria-expanded", burbuja.classList.contains("visible"));
}

area.addEventListener("click", alPulsar);
btnInfo.addEventListener("click", alternarBurbuja);

cambiarEstado("inicial");
mostrar("Pulsa para empezar", TEXTO_INICIAL);
