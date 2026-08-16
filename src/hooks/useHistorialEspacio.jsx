import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db, firebaseConfigurado } from '../services/firebase';
import { suscribirseHistorialDemo } from '../utils/demoStore';

/**
 * Se suscribe en tiempo real a /historial/{id} para un espacio puntual.
 * Usa el store demo en memoria si no hay credenciales de Firebase configuradas.
 * Devuelve el historial ordenado cronológicamente (más reciente primero).
 */
export default function useHistorialEspacio(id) {
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!id) {
      setHistorial([]);
      setCargando(false);
      return undefined;
    }

    setCargando(true);

    if (!firebaseConfigurado || !db) {
      const desuscribir = suscribirseHistorialDemo(id, (lista) => {
        setHistorial([...lista].sort((a, b) => b.fechaHora - a.fechaHora));
        setCargando(false);
      });
      return desuscribir;
    }

    const historialRef = ref(db, `historial/${id}`);

    const unsubscribe = onValue(historialRef, (snapshot) => {
      const data = snapshot.val() || {};
      const lista = Object.values(data).sort((a, b) => b.fechaHora - a.fechaHora);
      setHistorial(lista);
      setCargando(false);
    });

    return () => unsubscribe();
  }, [id]);

  return { historial, cargando };
}
