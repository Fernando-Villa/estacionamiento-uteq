// Geometría del terreno del parqueadero UTEQ.
// Las 4 esquinas fueron levantadas en campo (ver documento del proyecto) y no forman
// un rectángulo perfectamente alineado a los ejes N-S / E-O, así que en vez de repartir
// las celdas con un simple promedio de norte/sur/este/oeste, interpolamos de forma
// bilineal sobre el cuadrilátero real P1-P2-P3-P4. Esto reparte las 80 plazas siguiendo
// la orientación real del terreno.

export const ESQUINAS = {
  P1: { lat: -1.0122617572453996, lng: -79.4682858877737 },
  P2: { lat: -1.0125032549290254, lng: -79.4682998912032 },
  P3: { lat: -1.012570971500396, lng: -79.46748620024898 },
  P4: { lat: -1.0123403901396444, lng: -79.46746240847104 },
};

export const BOUNDING_BOX_GENERAL = {
  norte: -1.0122617572453996,
  sur: -1.012570971500396,
  oeste: -79.4682998912032,
  este: -79.46746240847104,
};

export const COLUMNAS = 4;
export const ESPACIOS_POR_COLUMNA = 20;
export const TOTAL_ESPACIOS = COLUMNAS * ESPACIOS_POR_COLUMNA;

// Dimensiones estimadas del terreno (ver cálculo en el documento del proyecto).
export const DIMENSIONES = {
  largoPromedioM: 91.37,
  anchoPromedioM: 26.34,
  areaAproximadaM2: 2405.74,
  anchoPorColumnaM: 6.58,
  largoPorEspacioM: 4.57,
  areaCeldaM2: 30.08,
  estacionamientoDibujadoM: { ancho: 2.5, largo: 5.0 },
};

/**
 * Interpolación bilineal sobre el cuadrilátero P1-P2-P3-P4.
 * u avanza de la arista P1→P2 hacia la arista P4→P3 (dirección "columnas").
 * v avanza de la arista P1→P4 hacia la arista P2→P3 (dirección "a lo largo de la columna").
 */
function interpolarPunto(u, v) {
  const { P1, P2, P3, P4 } = ESQUINAS;
  const w1 = (1 - u) * (1 - v);
  const w2 = u * (1 - v);
  const w3 = u * v;
  const w4 = (1 - u) * v;

  return {
    lat: P1.lat * w1 + P2.lat * w2 + P3.lat * w3 + P4.lat * w4,
    lng: P1.lng * w1 + P2.lng * w2 + P3.lng * w3 + P4.lng * w4,
  };
}

/**
 * Calcula el centro y el bounding box de una celda (columna, número) dentro de la
 * cuadrícula de 4 columnas x 20 espacios.
 */
export function calcularGeometriaEspacio(columna, numero) {
  const uCentro = (columna - 0.5) / COLUMNAS;
  const vCentro = (numero - 0.5) / ESPACIOS_POR_COLUMNA;

  const uMin = (columna - 1) / COLUMNAS;
  const uMax = columna / COLUMNAS;
  const vMin = (numero - 1) / ESPACIOS_POR_COLUMNA;
  const vMax = numero / ESPACIOS_POR_COLUMNA;

  const centro = interpolarPunto(uCentro, vCentro);
  const esquinaA = interpolarPunto(uMin, vMin);
  const esquinaB = interpolarPunto(uMax, vMin);
  const esquinaC = interpolarPunto(uMax, vMax);
  const esquinaD = interpolarPunto(uMin, vMax);

  const lats = [esquinaA.lat, esquinaB.lat, esquinaC.lat, esquinaD.lat];
  const lngs = [esquinaA.lng, esquinaB.lng, esquinaC.lng, esquinaD.lng];

  return {
    latitud: centro.lat,
    longitud: centro.lng,
    boundingBox: {
      norte: Math.max(...lats),
      sur: Math.min(...lats),
      oeste: Math.min(...lngs),
      este: Math.max(...lngs),
    },
  };
}
