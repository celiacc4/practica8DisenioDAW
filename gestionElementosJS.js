//Pokémon de tipo agua
const IDS_AGUA = [
    7, 8, 9, 54, 55, 60, 61, 62, 72, 73, 86, 87, 90, 91, 98, 99,
    116, 117, 118, 119, 120, 121, 129, 130, 131, 134, 138, 139, 140, 141,
    158, 159, 160, 170, 171, 194, 195, 222, 223, 224, 226, 230,
    258, 259, 260, 278, 279, 318, 319, 339, 340, 341, 342, 364, 365, 369, 370,
    418, 419, 456, 457, 393, 501
];

const COLOR_INICIAL = "#1e90ff";
const PROBABILIDAD_SHINY = 1 / 20;

const selector = document.getElementById("selector-color");
const contenedor = document.getElementById("contenedor");
const btnCambiarColor = document.getElementById("btn-cambiar-color");
const btnAnadir = document.getElementById("btn-anadir");
const btnReset = document.getElementById("btn-reset");
const statTotal = document.getElementById("stat-total");
const statShiny = document.getElementById("stat-shiny");
const statProbabilidad = document.getElementById("stat-probabilidad");

//Elige un Pokémon al azar y decide si es shiny
function generarPokemon() {
    const id = IDS_AGUA[Math.floor(Math.random() * IDS_AGUA.length)];
    const shiny = Math.random() < PROBABILIDAD_SHINY;
    return { id: id, shiny: shiny };
}

//Pone la imagen del Pokémon en la tarjeta
function aplicarPokemon(tarjeta, imagen) {
    const pokemon = generarPokemon();
    const carpeta = pokemon.shiny ? "shiny/" : "";
    imagen.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" + carpeta + pokemon.id + ".png";
    tarjeta.classList.toggle("shiny", pokemon.shiny);
    actualizarEstadisticas();
}

//Crea una tarjeta con su imagen y sus botones
function crearElemento() {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const insignia = document.createElement("span");
    insignia.className = "insignia";
    insignia.textContent = "✨ Shiny";

    const imagen = document.createElement("img");
    imagen.alt = "Pokémon de tipo agua";

    const acciones = document.createElement("div");
    acciones.className = "acciones";

    const btnCambiar = document.createElement("button");
    btnCambiar.type = "button";
    btnCambiar.textContent = "Cambiar";
    btnCambiar.addEventListener("click", function () {
        aplicarPokemon(tarjeta, imagen);
    });

    const btnBorrar = document.createElement("button");
    btnBorrar.type = "button";
    btnBorrar.textContent = "Borrar";
    btnBorrar.className = "btn-borrar";
    btnBorrar.addEventListener("click", function () {
        tarjeta.remove();
        actualizarEstadisticas();
    });

    acciones.appendChild(btnCambiar);
    acciones.appendChild(btnBorrar);
    tarjeta.appendChild(insignia);
    tarjeta.appendChild(imagen);
    tarjeta.appendChild(acciones);

    aplicarPokemon(tarjeta, imagen);

    return tarjeta;
}

//Pasa un color hex a un array [r, g, b]
function hexARgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

//Pasa un array [r, g, b] a un color hex
function rgbAHex(rgb) {
    return "#" + rgb.map(function (c) {
        return Math.round(c).toString(16).padStart(2, "0");
    }).join("");
}

//Mezcla un color con otro según el peso
function mezclar(hex, destinoHex, peso) {
    const origen = hexARgb(hex);
    const destino = hexARgb(destinoHex);
    return rgbAHex(origen.map(function (c, i) {
        return c + (destino[i] - c) * peso;
    }));
}

//Crea las tonalidades del color y las aplica en el CSS
function aplicarColor(color) {
    const raiz = document.documentElement.style;
    raiz.setProperty("--color-base", color);
    raiz.setProperty("--color-claro", mezclar(color, "#ffffff", 0.5));
    raiz.setProperty("--color-oscuro", mezclar(color, "#000000", 0.15));
    raiz.setProperty("--color-fondo", mezclar(color, "#000000", 0.55));
}

//Actualiza los contadores de la página
function actualizarEstadisticas() {
    const tarjetas = contenedor.querySelectorAll(".tarjeta");
    const shinies = contenedor.querySelectorAll(".tarjeta.shiny");
    statTotal.textContent = tarjetas.length;
    statShiny.textContent = shinies.length;
    statProbabilidad.textContent = "1 de cada " + Math.round(1 / PROBABILIDAD_SHINY) + " (" + Math.round(PROBABILIDAD_SHINY * 100) + "%)";
}

//Vacía la lista y añade las 5 tarjetas iniciales
function cargarEstadoInicial() {
    contenedor.innerHTML = "";
    for (let i = 0; i < 5; i++) {
        contenedor.appendChild(crearElemento());
    }
    actualizarEstadisticas();
}

btnCambiarColor.addEventListener("click", function () {
    aplicarColor(selector.value);
});

btnAnadir.addEventListener("click", function () {
    contenedor.appendChild(crearElemento());
    actualizarEstadisticas();
});

btnReset.addEventListener("click", function () {
    selector.value = COLOR_INICIAL;
    aplicarColor(COLOR_INICIAL);
    cargarEstadoInicial();
});

aplicarColor(COLOR_INICIAL);
cargarEstadoInicial();

//Muestra u oculta la burbuja informativa
const btnInfo = document.getElementById("btn-info");
const burbuja = document.getElementById("burbuja-info");

btnInfo.addEventListener("click", function () {
    burbuja.classList.toggle("visible");
    btnInfo.setAttribute("aria-expanded", burbuja.classList.contains("visible"));
});
