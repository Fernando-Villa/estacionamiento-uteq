import { ref, get, set, update } from 'firebase/database';
import { db } from '../services/firebase';
import { generarEspaciosIniciales, calcularEstado } from './generarEspacios';

/**
 * Siembra los 80 espacios en /espacios si la base todavía está vacía.
 * Seguro de llamar en cada arranque de la app: no sobreescribe datos existentes.
 */
export async function inicializarEspaciosSiNoExisten() {
  const espaciosRef = ref(db, 'espacios');
  const snapshot = await get(espaciosRef);

  if (snapshot.exists()) return;

  const espacios = generarEspaciosIniciales();
  const payload = {};
  espacios.forEach((espacio) => {
    payload[espacio.id] = espacio;
  });

  await set(espaciosRef, payload);
}

function nuevaDistancia(distanciaAnterior) {
  // Simula el "ruido" de un sensor ultrasónico: variación aleatoria, con una
  // probabilidad de cambio brusco (un vehículo entra o sale del espacio).
  const cambioBrusco = Math.random() < 0.35;

  if (cambioBrusco) {
    const pasaAOcupado = Math.random() < 0.5;
    return pasaAOcupado
      ? Math.round((Math.random() * 45 + 5) * 10) / 10
      : Math.round((Math.random() * 350 + 51) * 10) / 10;
  }

  const variacion = (Math.random() - 0.5) * 20; // +/- 10 cm de ruido
  const nueva = Math.max(2, distanciaAnterior + variacion);
  return Math.round(nueva * 10) / 10;
}

/**
 * Actualiza aleatoriamente un subconjunto de sensores: nueva distancia, nuevo estado,
 * nueva fecha, y agrega el registro correspondiente al historial de cada sensor.
 */
export async function simularCicloDeSensores({ cantidadAActualizar = 8 } = {}) {
  const espaciosRef = ref(db, 'espacios');
  const snapshot = await get(espaciosRef);
  if (!snapshot.exists()) return;

  const espacios = snapshot.val();
  const ids = Object.keys(espacios);
  const idsAActualizar = [...ids].sort(() => Math.random() - 0.5).slice(0, cantidadAActualizar);

  const actualizaciones = {};
  const ahora = Date.now();

  idsAActualizar.forEach((id) => {
    const espacio = espacios[id];
    const distanciaDetectada = nuevaDistancia(espacio.distanciaDetectada);
    const estado = calcularEstado(distanciaDetectada);

    actualizaciones[`espacios/${id}/distanciaDetectada`] = distanciaDetectada;
    actualizaciones[`espacios/${id}/estado`] = estado;
    actualizaciones[`espacios/${id}/fechaHora`] = ahora;

    actualizaciones[`historial/${id}/${ahora}`] = {
      distanciaDetectada,
      estado,
      fechaHora: ahora,
    };
  });

  await update(ref(db), actualizaciones);
}

/**
 * Arranca un intervalo que simula lecturas de sensores cada `intervaloMs`.
 * Devuelve una función de limpieza para detener la simulación (útil en useEffect).
 */
export function iniciarSimulacionPeriodica({ intervaloMs = 15000, cantidadAActualizar = 8 } = {}) {
  const intervalId = setInterval(() => {
    simularCicloDeSensores({ cantidadAActualizar }).catch((error) => {
      console.error('Error simulando ciclo de sensores:', error);
    });
  }, intervaloMs);

  return () => clearInterval(intervalId);
}
