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

const $selector = $("#selector-color");
const $contenedor = $("#contenedor");

//Elige un Pokémon al azar y decide si es shiny
function generarPokemon() {
    const id = IDS_AGUA[Math.floor(Math.random() * IDS_AGUA.length)];
    const shiny = Math.random() < PROBABILIDAD_SHINY;
    return { id: id, shiny: shiny };
}

//Pone la imagen del Pokémon en la tarjeta
function aplicarPokemon($tarjeta) {
    const pokemon = generarPokemon();
    const carpeta = pokemon.shiny ? "shiny/" : "";
    const url = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" + carpeta + pokemon.id + ".png";
    $tarjeta.find("img").attr("src", url);
    $tarjeta.toggleClass("shiny", pokemon.shiny);
    actualizarEstadisticas();
}

//Crea una tarjeta con su imagen y sus botones
function crearElemento() {
    const $tarjeta = $('<article class="tarjeta"></article>');
    const $insignia = $('<span class="insignia">✨ Shiny</span>');
    const $imagen = $('<img alt="Pokémon de tipo agua">');
    const $acciones = $('<div class="acciones"></div>');
    const $btnCambiar = $('<button type="button">Cambiar</button>');
    const $btnBorrar = $('<button type="button" class="btn-borrar">Borrar</button>');

    $btnCambiar.on("click", function () {
        aplicarPokemon($tarjeta);
    });

    $btnBorrar.on("click", function () {
        $tarjeta.remove();
        actualizarEstadisticas();
    });

    $acciones.append($btnCambiar, $btnBorrar);
    $tarjeta.append($insignia, $imagen, $acciones);

    aplicarPokemon($tarjeta);

    return $tarjeta;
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
    const $raiz = $(document.documentElement);
    $raiz.css("--color-base", color);
    $raiz.css("--color-claro", mezclar(color, "#ffffff", 0.5));
    $raiz.css("--color-oscuro", mezclar(color, "#000000", 0.15));
    $raiz.css("--color-fondo", mezclar(color, "#000000", 0.55));
}

//Actualiza los contadores de la página
function actualizarEstadisticas() {
    $("#stat-total").text($contenedor.find(".tarjeta").length);
    $("#stat-shiny").text($contenedor.find(".tarjeta.shiny").length);
    $("#stat-probabilidad").text("1 de cada " + Math.round(1 / PROBABILIDAD_SHINY) + " (" + Math.round(PROBABILIDAD_SHINY * 100) + "%)");
}

//Vacía la lista y añade las 5 tarjetas iniciales
function cargarEstadoInicial() {
    $contenedor.empty();
    for (let i = 0; i < 5; i++) {
        $contenedor.append(crearElemento());
    }
    actualizarEstadisticas();
}

$(function () {
    $("#btn-cambiar-color").on("click", function () {
        aplicarColor($selector.val());
    });

    $("#btn-anadir").on("click", function () {
        $contenedor.append(crearElemento());
        actualizarEstadisticas();
    });

    $("#btn-reset").on("click", function () {
        $selector.val(COLOR_INICIAL);
        aplicarColor(COLOR_INICIAL);
        cargarEstadoInicial();
    });

    aplicarColor(COLOR_INICIAL);
    cargarEstadoInicial();
});

//Muestra u oculta la burbuja informativa
$(function () {
    $("#btn-info").on("click", function () {
        const $burbuja = $("#burbuja-info");
        $burbuja.toggleClass("visible");
        $(this).attr("aria-expanded", $burbuja.hasClass("visible"));
    });
});
