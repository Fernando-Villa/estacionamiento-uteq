export default function ResumenEstacionamiento({ estadisticas }) {
  const { total, libres, ocupados, porcentajeDisponible } = estadisticas;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">Total de espacios</div>
        <div className="stat-value">{total}</div>
        <div className="stat-sub">4 columnas × 20 espacios</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Disponibles</div>
        <div className="stat-value libre">{libres}</div>
        <div className="stat-sub">{total > 0 ? Math.round((libres / total) * 100) : 0}% del total</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Ocupados</div>
        <div className="stat-value ocupado">{ocupados}</div>
        <div className="stat-sub">{total > 0 ? Math.round((ocupados / total) * 100) : 0}% del total</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">% disponible</div>
        <div className="stat-value">{porcentajeDisponible.toFixed(1)}%</div>
        <div className="stat-sub">Actualizado en tiempo real</div>
      </div>
    </div>
  );
}
