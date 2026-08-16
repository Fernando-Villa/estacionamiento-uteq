import { generarEspaciosIniciales, calcularEstado } from './generarEspacios';

// Store simple en memoria (patrón pub/sub) que reemplaza a Firebase RTDB cuando
// todavía no se han configurado credenciales. Así la app siempre es usable:
// arranca en modo demo y, en cuanto detecta un .env válido, pasa a leer de RTDB.

let espacios = generarEspaciosIniciales();
let historial = {}; // { [id]: [{ distanciaDetectada, estado, fechaHora }, ...] }
let intervaloId = null;

const listenersEspacios = new Set();
const listenersHistorial = new Map(); // id -> Set(listener)

function clonarEspacios() {
  return espacios.map((e) => ({ ...e, ubicacion: { ...e.ubicacion, boundingBox: { ...e.ubicacion.boundingBox } } }));
}

function notificarEspacios() {
  const snapshot = clonarEspacios();
  listenersEspacios.forEach((cb) => cb(snapshot));
}

function notificarHistorial(id) {
  const listeners = listenersHistorial.get(id);
  if (!listeners) return;
  const snapshot = [...(historial[id] || [])];
  listeners.forEach((cb) => cb(snapshot));
}

function nuevaDistancia(distanciaAnterior) {
  const cambioBrusco = Math.random() < 0.35;
  if (cambioBrusco) {
    const pasaAOcupado = Math.random() < 0.5;
    return pasaAOcupado
      ? Math.round((Math.random() * 45 + 5) * 10) / 10
      : Math.round((Math.random() * 350 + 51) * 10) / 10;
  }
  const variacion = (Math.random() - 0.5) * 20;
  return Math.round(Math.max(2, distanciaAnterior + variacion) * 10) / 10;
}

export function simularCicloDemo(cantidadAActualizar = 8) {
  const ids = espacios.map((e) => e.id);
  const idsAActualizar = [...ids].sort(() => Math.random() - 0.5).slice(0, cantidadAActualizar);
  const ahora = Date.now();

  espacios = espacios.map((espacio) => {
    if (!idsAActualizar.includes(espacio.id)) return espacio;

    const distanciaDetectada = nuevaDistancia(espacio.distanciaDetectada);
    const estado = calcularEstado(distanciaDetectada);
    const actualizado = { ...espacio, distanciaDetectada, estado, fechaHora: ahora };

    historial[espacio.id] = [
      { distanciaDetectada, estado, fechaHora: ahora },
      ...(historial[espacio.id] || []),
    ].slice(0, 50);

    notificarHistorial(espacio.id);
    return actualizado;
  });

  notificarEspacios();
}

export function iniciarSimulacionDemo({ intervaloMs = 15000, cantidadAActualizar = 8 } = {}) {
  if (intervaloId) return () => {};
  intervaloId = setInterval(() => simularCicloDemo(cantidadAActualizar), intervaloMs);
  return () => {
    clearInterval(intervaloId);
    intervaloId = null;
  };
}

export function suscribirseEspaciosDemo(callback) {
  listenersEspacios.add(callback);
  callback(clonarEspacios());
  return () => listenersEspacios.delete(callback);
}

export function suscribirseHistorialDemo(id, callback) {
  if (!listenersHistorial.has(id)) listenersHistorial.set(id, new Set());
  listenersHistorial.get(id).add(callback);
  callback([...(historial[id] || [])]);
  return () => listenersHistorial.get(id)?.delete(callback);
}
