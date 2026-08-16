import { Link } from 'react-router-dom';
import { TOTAL_ESPACIOS, COLUMNAS, ESPACIOS_POR_COLUMNA, DIMENSIONES } from '../utils/geometria';

const BLIPS = [
  { top: '30%', left: '38%', color: 'var(--state-libre)' },
  { top: '58%', left: '62%', color: 'var(--state-ocupado)' },
  { top: '68%', left: '32%', color: 'var(--state-libre)' },
  { top: '42%', left: '70%', color: 'var(--state-libre)' },
  { top: '22%', left: '58%', color: 'var(--state-ocupado)' },
];

export default function Inicio() {
  return (
    <div className="layout">
      <section className="hero">
        <div>
          <div className="eyebrow">Campus UTEQ · Quevedo</div>
          <h1>Telemetría en vivo de {TOTAL_ESPACIOS} plazas de estacionamiento</h1>
          <p>
            Cada una de las {TOTAL_ESPACIOS} plazas del parqueadero, distribuidas en {COLUMNAS} columnas de{' '}
            {ESPACIOS_POR_COLUMNA}, está asociada a un sensor ultrasónico simulado. Las lecturas de distancia se
            escriben en Firebase Realtime Database y se reflejan aquí en tiempo real, junto con el historial de
            cada espacio.
          </p>
          <Link to="/estacionamiento" className="btn btn-primary">
            Ver estacionamiento en vivo →
          </Link>
        </div>

        <div className="radar-card" aria-hidden="true">
          <div className="radar-sweep" />
          <div className="radar-ring" style={{ width: '30%', height: '30%' }} />
          <div className="radar-ring" style={{ width: '60%', height: '60%' }} />
          <div className="radar-ring" style={{ width: '90%', height: '90%' }} />
          {BLIPS.map((blip, i) => (
            <span
              key={i}
              className="radar-blip"
              style={{ top: blip.top, left: blip.left, background: blip.color, color: blip.color }}
            />
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-eyebrow">Sobre el proyecto</div>
            <div className="panel-title">Cómo funciona la simulación</div>
          </div>
        </div>
        <div className="dato-fila">
          <span className="dato-label">Distribución</span>
          <span className="dato-valor">{COLUMNAS} columnas × {ESPACIOS_POR_COLUMNA} espacios</span>
        </div>
        <div className="dato-fila">
          <span className="dato-label">Área aproximada del terreno</span>
          <span className="dato-valor">{DIMENSIONES.areaAproximadaM2} m²</span>
        </div>
        <div className="dato-fila">
          <span className="dato-label">Superficie por celda</span>
          <span className="dato-valor">{DIMENSIONES.areaCeldaM2} m²</span>
        </div>
        <div className="dato-fila">
          <span className="dato-label">Regla de estado</span>
          <span className="dato-valor">distancia ≤ 50 cm → ocupado</span>
        </div>
        <div className="dato-fila">
          <span className="dato-label">Fuente de datos</span>
          <span className="dato-valor">Firebase Realtime Database</span>
        </div>
      </section>
    </div>
  );
}
