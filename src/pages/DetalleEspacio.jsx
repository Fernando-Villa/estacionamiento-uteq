import { useParams, Link } from 'react-router-dom';
import useEspacios from '../hooks/useEspacios';
import useHistorialEspacio from '../hooks/useHistorialEspacio';
import HistorialEspacio from '../components/HistorialEspacio';
import MapaEstacionamiento from '../components/MapaEstacionamiento';

export default function DetalleEspacio() {
  const { id } = useParams();
  const { espacios, cargando } = useEspacios();
  const { historial, cargando: cargandoHistorial } = useHistorialEspacio(id);

  const espacio = espacios.find((e) => e.id === id);

  if (cargando) {
    return (
      <div className="layout">
        <div className="estado-vacio" style={{ paddingTop: 60 }}>Cargando espacio…</div>
      </div>
    );
  }

  if (!espacio) {
    return (
      <div className="layout">
        <Link to="/estacionamiento" className="back-link" style={{ marginTop: 32 }}>
          ← Volver al estacionamiento
        </Link>
        <div className="panel">
          <div className="estado-vacio">No se encontró el espacio {id}.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="layout">
      <Link to="/estacionamiento" className="back-link" style={{ marginTop: 32 }}>
        ← Volver al estacionamiento
      </Link>

      <div className="panel-header" style={{ marginBottom: 20 }}>
        <div>
          <div className="panel-eyebrow">Columna {espacio.columna} · Espacio {espacio.numero}</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: 0 }}>{espacio.id}</h1>
        </div>
        <span className={`detalle-badge ${espacio.estado}`}>{espacio.estado}</span>
      </div>

      <div className="detalle-grid" style={{ marginBottom: 20 }}>
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">Información del sensor</div>
          </div>
          <div className="dato-fila">
            <span className="dato-label">Distancia detectada</span>
            <span className="dato-valor">{espacio.distanciaDetectada} cm</span>
          </div>
          <div className="dato-fila">
            <span className="dato-label">Ubicación</span>
            <span className="dato-valor">{espacio.ubicacion.nombre}</span>
          </div>
          <div className="dato-fila">
            <span className="dato-label">Latitud / Longitud</span>
            <span className="dato-valor">
              {espacio.ubicacion.latitud.toFixed(6)}, {espacio.ubicacion.longitud.toFixed(6)}
            </span>
          </div>
          <div className="dato-fila">
            <span className="dato-label">Bounding box (N/S)</span>
            <span className="dato-valor">
              {espacio.ubicacion.boundingBox.norte.toFixed(6)} / {espacio.ubicacion.boundingBox.sur.toFixed(6)}
            </span>
          </div>
          <div className="dato-fila">
            <span className="dato-label">Bounding box (O/E)</span>
            <span className="dato-valor">
              {espacio.ubicacion.boundingBox.oeste.toFixed(6)} / {espacio.ubicacion.boundingBox.este.toFixed(6)}
            </span>
          </div>
          <div className="dato-fila">
            <span className="dato-label">Última actualización</span>
            <span className="dato-valor">{new Date(espacio.fechaHora).toLocaleString('es-EC')}</span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">Ubicación en el mapa</div>
          </div>
          <MapaEstacionamiento espacioSeleccionado={espacio} />
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <div className="panel-eyebrow">Registro histórico</div>
            <div className="panel-title">Cambios de estado</div>
          </div>
        </div>
        <HistorialEspacio historial={historial} cargando={cargandoHistorial} />
      </div>
    </div>
  );
}
