
/* ============================================
   CUMPLEAÑOS DE PAPÁ
   ARCHIVO: bloqueo.js

   FUNCIONES:
   1. Configurar fecha y hora de desbloqueo.
   2. Actualizar la cuenta regresiva.
   3. Mantener bloqueada la sorpresa.
   4. Desbloquear cuando llegue el momento.
============================================ */


/* ============================================
   1. FECHA Y HORA DE DESBLOQUEO
============================================ */

// CAMBIA ESTA FECHA POR LA FECHA REAL.
// Formato: AÑO-MES-DÍATHORA:MINUTOS:SEGUNDOS-06:00

const FECHA_DESBLOQUEO = "2027-01-18T19:00:00-06:00";


/* ============================================
   2. ELEMENTOS HTML
============================================ */

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

const mensajeEstado = document.getElementById("mensajeEstado");
const botonAbrir = document.getElementById("botonAbrir");

const pantallaBloqueo = document.getElementById("pantallaBloqueo");
const contenidoSorpresa = document.getElementById("contenidoSorpresa");


/* ============================================
   3. VALIDAR FECHA
============================================ */

const fechaObjetivo = new Date(FECHA_DESBLOQUEO).getTime();

if (
    Number.isNaN(fechaObjetivo) ||
    !dias ||
    !horas ||
    !minutos ||
    !segundos ||
    !mensajeEstado ||
    !botonAbrir ||
    !pantallaBloqueo ||
    !contenidoSorpresa
) {
    throw new Error("Revisa la fecha o los elementos HTML del bloqueo.");
}


/* ============================================
   4. ACTUALIZAR CUENTA REGRESIVA
============================================ */

function actualizarContador() {

    const ahora = Date.now();

    const diferencia = fechaObjetivo - ahora;

    // SI YA LLEGÓ LA FECHA

    if (diferencia <= 0) {

        dias.textContent = "00";
        horas.textContent = "00";
        minutos.textContent = "00";
        segundos.textContent = "00";

        mensajeEstado.textContent =
            "¡Llegó el momento que estábamos esperando! ❤️";

        botonAbrir.hidden = false;

        clearInterval(intervalo);

        return;
    }

    // CALCULAR TIEMPO RESTANTE

    const diasRestantes = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horasRestantes = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutosRestantes = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundosRestantes = Math.floor(
        (diferencia / 1000) % 60
    );

    // MOSTRAR RESULTADOS

    dias.textContent = String(diasRestantes).padStart(2, "0");

    horas.textContent = String(horasRestantes).padStart(2, "0");

    minutos.textContent = String(minutosRestantes).padStart(2, "0");

    segundos.textContent = String(segundosRestantes).padStart(2, "0");

}


/* ============================================
   5. INICIAR CUENTA REGRESIVA
============================================ */

let intervalo = null;

actualizarContador();

if (Date.now() < fechaObjetivo) {

    intervalo = setInterval(actualizarContador, 1000);

}


/* ============================================
   6. DESBLOQUEAR SORPRESA
============================================ */

botonAbrir.addEventListener("click", function () {

    // EVITAR APERTURA ANTES DE LA FECHA

    if (Date.now() < fechaObjetivo) {
        return;
    }

    // OCULTAR PANTALLA DE BLOQUEO

    pantallaBloqueo.hidden = true;

    // MOSTRAR CONTENIDO DE LA SORPRESA

    contenidoSorpresa.hidden = false;

});
const musicaFondo = document.getElementById("musicaFondo");

async function iniciarMusica() {
    try {
        await musicaFondo.play();
        document.removeEventListener("click", iniciarMusica);
        document.removeEventListener("touchstart", iniciarMusica);
    } catch (error) {
        console.log("Esperando interacción para reproducir música.");
    }
}

document.addEventListener("DOMContentLoaded", iniciarMusica);

document.addEventListener("click", iniciarMusica);
document.addEventListener("touchstart", iniciarMusica);
