function formatoHora(timestamp) {
  if (!timestamp) return '—';
  return new Date(timestamp).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' });
}

export default function EspacioCard({ espacio, seleccionado, onSeleccionar }) {
  const estado = espacio.estado || 'sin-informacion';
  const claseEstado = estado === 'libre' || estado === 'ocupado' ? estado : 'sin-informacion';

  return (
    <button
      type="button"
      className={`espacio-card ${claseEstado}${seleccionado ? ' seleccionado' : ''}`}
      onClick={() => onSeleccionar(espacio.id)}
      aria-pressed={seleccionado}
    >
      <div className="espacio-card-top">
        <span className="espacio-id">C{espacio.columna}·{String(espacio.numero).padStart(2, '0')}</span>
        <span className={`espacio-estado-dot ${claseEstado}`} />
      </div>
      <div className="espacio-distancia">
        {espacio.distanciaDetectada != null ? `${espacio.distanciaDetectada} cm` : 'sin datos'}
      </div>
      <div className="stat-sub" style={{ marginTop: 2 }}>{formatoHora(espacio.fechaHora)}</div>
    </button>
  );
}
