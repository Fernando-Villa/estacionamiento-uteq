import { calcularGeometriaEspacio, COLUMNAS, ESPACIOS_POR_COLUMNA } from './geometria';

export const UMBRAL_OCUPADO_CM = 50;

/** ESP-C01-01, ESP-C01-02, ..., ESP-C04-20 */
export function idEspacio(columna, numero) {
  return `ESP-C${String(columna).padStart(2, '0')}-${String(numero).padStart(2, '0')}`;
}

export function calcularEstado(distanciaDetectada) {
  return distanciaDetectada <= UMBRAL_OCUPADO_CM ? 'ocupado' : 'libre';
}

function distanciaAleatoria(estadoDeseado) {
  return estadoDeseado === 'ocupado'
    ? Math.round((Math.random() * 45 + 5) * 10) / 10 // 5 - 50 cm
    : Math.round((Math.random() * 350 + 51) * 10) / 10; // 51 - 401 cm
}

/**
 * Genera los 80 espacios iniciales. Aproximadamente el 55% libres / 45% ocupados,
 * mezclados aleatoriamente para que la cuadrícula no arranque en bloques uniformes.
 */
export function generarEspaciosIniciales() {
  const espacios = [];

  for (let columna = 1; columna <= COLUMNAS; columna += 1) {
    for (let numero = 1; numero <= ESPACIOS_POR_COLUMNA; numero += 1) {
      const estadoDeseado = Math.random() < 0.55 ? 'libre' : 'ocupado';
      const distanciaDetectada = distanciaAleatoria(estadoDeseado);
      const geometria = calcularGeometriaEspacio(columna, numero);
      const fechaHora = Date.now();

      espacios.push({
        id: idEspacio(columna, numero),
        columna,
        numero,
        ubicacion: {
          nombre: 'Parqueadero UTEQ',
          latitud: geometria.latitud,
          longitud: geometria.longitud,
          boundingBox: geometria.boundingBox,
        },
        distanciaDetectada,
        estado: calcularEstado(distanciaDetectada),
        fechaHora,
      });
    }
  }

  return espacios;
}
