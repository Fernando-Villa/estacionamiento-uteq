export default function LeyendaColores() {
  return (
    <div className="leyenda">
      <span className="leyenda-item">
        <span className="leyenda-dot" style={{ background: 'var(--state-libre)' }} />
        Libre
      </span>
      <span className="leyenda-item">
        <span className="leyenda-dot" style={{ background: 'var(--state-ocupado)' }} />
        Ocupado
      </span>
      <span className="leyenda-item">
        <span className="leyenda-dot" style={{ background: 'var(--state-sin-info)' }} />
        Sin información
      </span>
    </div>
  );
}
