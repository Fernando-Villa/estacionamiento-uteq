import EspacioCard from './EspacioCard';

export default function CuadriculaEstacionamiento({ espacios, seleccionadoId, onSeleccionar }) {
  const columnas = [1, 2, 3, 4].map((col) =>
    espacios.filter((e) => e.columna === col).sort((a, b) => a.numero - b.numero),
  );

  if (espacios.length === 0) {
    return <div className="estado-vacio">No hay espacios que coincidan con los filtros seleccionados.</div>;
  }

  return (
    <div className="estacionamiento-cuadricula">
      <div className="entrada-marcador">← ENTRADA / SALIDA →</div>
      {columnas.map((espaciosColumna, index) => (
        <div className="columna-lote" key={`columna-${index + 1}`}>
          <div className="columna-header">Columna {index + 1}</div>
          {espaciosColumna.map((espacio) => (
            <EspacioCard
              key={espacio.id}
              espacio={espacio}
              seleccionado={espacio.id === seleccionadoId}
              onSeleccionar={onSeleccionar}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
