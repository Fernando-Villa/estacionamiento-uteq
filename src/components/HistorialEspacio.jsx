import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

function formatoFechaHora(timestamp) {
  return new Date(timestamp).toLocaleString('es-EC', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function HistorialEspacio({ historial, cargando }) {
  if (cargando) {
    return <div className="estado-vacio">Cargando historial…</div>;
  }

  if (historial.length === 0) {
    return <div className="estado-vacio">Este espacio todavía no registra historial.</div>;
  }

  const datosGrafico = [...historial]
    .sort((a, b) => a.fechaHora - b.fechaHora)
    .map((registro) => ({
      hora: new Date(registro.fechaHora).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' }),
      distancia: registro.distanciaDetectada,
    }));

  return (
    <div>
      <div style={{ height: 200, marginBottom: 20 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={datosGrafico}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-soft)" />
            <XAxis dataKey="hora" stroke="var(--text-faint)" fontSize={11} />
            <YAxis stroke="var(--text-faint)" fontSize={11} unit="cm" />
            <Tooltip
              contentStyle={{ background: 'var(--bg-panel-2)', border: '1px solid var(--border)', borderRadius: 8 }}
              labelStyle={{ color: 'var(--text-muted)' }}
            />
            <Line type="monotone" dataKey="distancia" stroke="var(--accent-amber)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <table className="historial-tabla">
        <thead>
          <tr>
            <th>Fecha / hora</th>
            <th>Distancia</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {historial.slice(0, 15).map((registro) => (
            <tr key={registro.fechaHora}>
              <td>{formatoFechaHora(registro.fechaHora)}</td>
              <td>{registro.distanciaDetectada} cm</td>
              <td className={`estado-texto ${registro.estado}`}>{registro.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
