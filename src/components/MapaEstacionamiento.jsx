import { MapContainer, TileLayer, Marker, Popup, Rectangle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { BOUNDING_BOX_GENERAL } from '../utils/geometria';

const CENTRO = [
  (BOUNDING_BOX_GENERAL.norte + BOUNDING_BOX_GENERAL.sur) / 2,
  (BOUNDING_BOX_GENERAL.oeste + BOUNDING_BOX_GENERAL.este) / 2,
];

const RECTANGULO = [
  [BOUNDING_BOX_GENERAL.norte, BOUNDING_BOX_GENERAL.oeste],
  [BOUNDING_BOX_GENERAL.sur, BOUNDING_BOX_GENERAL.este],
];

export default function MapaEstacionamiento({ espacioSeleccionado }) {
  const marcador = espacioSeleccionado
    ? [espacioSeleccionado.ubicacion.latitud, espacioSeleccionado.ubicacion.longitud]
    : CENTRO;

  return (
    <div className="map-wrap">
      <MapContainer center={marcador} zoom={19} style={{ height: '100%', width: '100%' }} key={marcador.join(',')}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Rectangle
          bounds={RECTANGULO}
          pathOptions={{ color: '#f5a623', weight: 2, fillOpacity: 0.08 }}
        />
        {espacioSeleccionado ? (
          <Marker position={marcador}>
            <Popup>
              {espacioSeleccionado.id} · {espacioSeleccionado.estado}
            </Popup>
          </Marker>
        ) : (
          <Marker position={CENTRO}>
            <Popup>Parqueadero UTEQ</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
