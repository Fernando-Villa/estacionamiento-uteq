const COLUMNAS = [1, 2, 3, 4];
const ESTADOS = [
  { valor: 'todos', etiqueta: 'Todos' },
  { valor: 'libre', etiqueta: 'Libres' },
  { valor: 'ocupado', etiqueta: 'Ocupados' },
];

export default function FiltrosEspacios({ filtroColumna, setFiltroColumna, filtroEstado, setFiltroEstado }) {
  return (
    <div className="filtros">
      <div className="filtro-grupo">
        {ESTADOS.map((opcion) => (
          <button
            key={opcion.valor}
            type="button"
            className={`filtro-chip${filtroEstado === opcion.valor ? ' activo' : ''}`}
            onClick={() => setFiltroEstado(opcion.valor)}
          >
            {opcion.etiqueta}
          </button>
        ))}
      </div>
      <div className="filtro-grupo">
        <button
          type="button"
          className={`filtro-chip${filtroColumna === 'todas' ? ' activo' : ''}`}
          onClick={() => setFiltroColumna('todas')}
        >
          Todas
        </button>
        {COLUMNAS.map((col) => (
          <button
            key={col}
            type="button"
            className={`filtro-chip${filtroColumna === col ? ' activo' : ''}`}
            onClick={() => setFiltroColumna(col)}
          >
            Col. {col}
          </button>
        ))}
      </div>
    </div>
  );
}
