import { useEffect, useMemo, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db, firebaseConfigurado } from '../services/firebase';
import { suscribirseEspaciosDemo, iniciarSimulacionDemo } from '../utils/demoStore';

/**
 * Se suscribe en tiempo real a /espacios en Firebase RTDB.
 * Si no hay credenciales configuradas (.env vacío), usa un store local en memoria
 * con la misma forma de datos, para que la app siga siendo usable en modo demo.
 * Devuelve la lista de espacios, el estado de carga/error y las estadísticas agregadas.
 */
export default function useEspacios() {
  const [espacios, setEspacios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!firebaseConfigurado || !db) {
      const detenerSimulacion = iniciarSimulacionDemo({ intervaloMs: 15000, cantidadAActualizar: 8 });
      const desuscribir = suscribirseEspaciosDemo((lista) => {
        setEspacios([...lista].sort((a, b) => a.columna - b.columna || a.numero - b.numero));
        setCargando(false);
      });
      return () => {
        desuscribir();
        detenerSimulacion();
      };
    }

    const espaciosRef = ref(db, 'espacios');

    const unsubscribe = onValue(
      espaciosRef,
      (snapshot) => {
        const data = snapshot.val() || {};
        const lista = Object.values(data).sort(
          (a, b) => a.columna - b.columna || a.numero - b.numero,
        );
        setEspacios(lista);
        setCargando(false);
      },
      (err) => {
        console.error('Error leyendo /espacios:', err);
        setError(err);
        setCargando(false);
      },
    );

    return () => unsubscribe();
  }, []);

  const estadisticas = useMemo(() => {
    const total = espacios.length;
    const libres = espacios.filter((e) => e.estado === 'libre').length;
    const ocupados = espacios.filter((e) => e.estado === 'ocupado').length;
    const sinInformacion = total - libres - ocupados;
    const porcentajeDisponible = total > 0 ? (libres / total) * 100 : 0;

    return { total, libres, ocupados, sinInformacion, porcentajeDisponible };
  }, [espacios]);

  return { espacios, estadisticas, cargando, error, modoDemo: !firebaseConfigurado };
}
