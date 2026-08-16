import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useEspacios from '../hooks/useEspacios';
import ResumenEstacionamiento from '../components/ResumenEstacionamiento';
import CuadriculaEstacionamiento from '../components/CuadriculaEstacionamiento';
import FiltrosEspacios from '../components/FiltrosEspacios';
import LeyendaColores from '../components/LeyendaColores';
import MapaEstacionamiento from '../components/MapaEstacionamiento';
import { inicializarEspaciosSiNoExisten, iniciarSimulacionPeriodica } from '../utils/simulacion';

export default function Estacionamiento() {
  const { espacios, estadisticas, cargando, error, modoDemo } = useEspacios();
  const [filtroColumna, setFiltroColumna] = useState('todas');
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [seleccionadoId, setSeleccionadoId] = useState(null);
  const navigate = useNavigate();

  // Siembra los 80 espacios en Firebase la primera vez y arranca la simulación periódica.
  // En modo demo (sin credenciales) useEspacios ya maneja su propia simulación en memoria.
  useEffect(() => {
    if (modoDemo) return undefined;
    inicializarEspaciosSiNoExisten().catch((err) => console.error('Error inicializando espacios:', err));
    const detener = iniciarSimulacionPeriodica({ intervaloMs: 15000, cantidadAActualizar: 8 });
    return detener;
  }, [modoDemo]);

  const espaciosFiltrados = useMemo(
    () =>
      espacios.filter((e) => {
        const pasaColumna = filtroColumna === 'todas' || e.columna === filtroColumna;
        const pasaEstado = filtroEstado === 'todos' || e.estado === filtroEstado;
        return pasaColumna && pasaEstado;
      }),
    [espacios, filtroColumna, filtroEstado],
  );

  const espacioSeleccionado = espacios.find((e) => e.id === seleccionadoId) || null;

  return (
    <div className="layout">
      <div style={{ paddingTop: 32, marginBottom: 8 }}>
        <div className="eyebrow">Vista operativa</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '0 0 4px' }}>
          Disponibilidad por espacio
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>
          {cargando
            ? 'Conectando…'
            : modoDemo
              ? 'Modo demo: datos simulados en memoria (no hay credenciales de Firebase configuradas).'
              : 'Datos en vivo desde /espacios en Realtime Database.'}
        </p>
      </div>

      {modoDemo && !cargando && (
        <div
          className="panel"
          style={{ marginTop: 20, borderColor: 'var(--accent-amber)', display: 'flex', gap: 12, alignItems: 'baseline' }}
        >
          <span className="detalle-badge ocupado" style={{ color: 'var(--accent-amber)', borderColor: 'var(--accent-amber)', background: 'transparent' }}>
            demo
          </span>
          <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
            Estás viendo datos generados localmente. Copia <code>.env.example</code> a <code>.env</code>, agrega tus
            credenciales de Firebase y reinicia <code>npm run dev</code> para conectarte a Realtime Database.
          </span>
        </div>
      )}

      {error && (
        <div className="panel" style={{ marginTop: 20, borderColor: 'var(--state-ocupado)' }}>
          No se pudo conectar a Firebase. Verifica las credenciales en tu archivo <code>.env</code>.
        </div>
      )}

      <ResumenEstacionamiento estadisticas={estadisticas} />

      <div className="panel" style={{ marginBottom: 20 }}>
        <div className="panel-header">
          <div>
            <div className="panel-eyebrow">Cuadrícula</div>
            <div className="panel-title">80 espacios · 4 columnas</div>
          </div>
          <LeyendaColores />
        </div>
        <FiltrosEspacios
          filtroColumna={filtroColumna}
          setFiltroColumna={setFiltroColumna}
          filtroEstado={filtroEstado}
          setFiltroEstado={setFiltroEstado}
        />
        <CuadriculaEstacionamiento
          espacios={espaciosFiltrados}
          seleccionadoId={seleccionadoId}
          onSeleccionar={setSeleccionadoId}
        />
      </div>

      <div className="detalle-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-eyebrow">Sensor seleccionado</div>
              <div className="panel-title">{espacioSeleccionado ? espacioSeleccionado.id : 'Ninguno'}</div>
            </div>
            {espacioSeleccionado && (
              <span className={`detalle-badge ${espacioSeleccionado.estado}`}>{espacioSeleccionado.estado}</span>
            )}
          </div>

          {espacioSeleccionado ? (
            <>
              <div className="dato-fila">
                <span className="dato-label">Distancia detectada</span>
                <span className="dato-valor">{espacioSeleccionado.distanciaDetectada} cm</span>
              </div>
              <div className="dato-fila">
                <span className="dato-label">Columna / número</span>
                <span className="dato-valor">{espacioSeleccionado.columna} / {espacioSeleccionado.numero}</span>
              </div>
              <div className="dato-fila">
                <span className="dato-label">Centro geográfico</span>
                <span className="dato-valor">
                  {espacioSeleccionado.ubicacion.latitud.toFixed(6)}, {espacioSeleccionado.ubicacion.longitud.toFixed(6)}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-outline"
                style={{ marginTop: 14 }}
                onClick={() => navigate(`/espacios/${espacioSeleccionado.id}`)}
              >
                Ver detalle e historial completo →
              </button>
            </>
          ) : (
            <div className="estado-vacio">Selecciona un espacio en la cuadrícula para ver su información.</div>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-eyebrow">Ubicación</div>
              <div className="panel-title">Mapa del parqueadero</div>
            </div>
          </div>
          <MapaEstacionamiento espacioSeleccionado={espacioSeleccionado} />
        </div>
      </div>
    </div>
  );
}
