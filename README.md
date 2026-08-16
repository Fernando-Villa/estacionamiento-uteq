# Estacionamiento Inteligente UTEQ

Simulación de un estacionamiento inteligente de 80 espacios (4 columnas × 20 espacios) ubicado en el
campus de la UTEQ, con React y Firebase Realtime Database. Cada espacio está asociado a un sensor
ultrasónico simulado que reporta distancia detectada y estado (`libre` / `ocupado`) en tiempo real.

## Características

- Cuadrícula en vivo de los 80 espacios, organizada en 4 columnas, con colores por estado.
- Tarjetas de resumen: total, libres, ocupados y porcentaje disponible.
- Filtros por columna y por estado, y leyenda de colores.
- Página de detalle por espacio (`/espacios/:id`) con historial de cambios (tabla + gráfico).
- Mapa del parqueadero con `react-leaflet` / OpenStreetMap usando las coordenadas reales del lote.
- Simulación periódica que actualiza aleatoriamente un subconjunto de sensores en Firebase RTDB.

## Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── ResumenEstacionamiento.jsx
│   ├── CuadriculaEstacionamiento.jsx
│   ├── EspacioCard.jsx
│   ├── FiltrosEspacios.jsx
│   ├── LeyendaColores.jsx
│   ├── HistorialEspacio.jsx
│   └── MapaEstacionamiento.jsx
├── hooks/
│   ├── useEspacios.jsx
│   └── useHistorialEspacio.jsx
├── pages/
│   ├── Inicio.jsx
│   ├── Estacionamiento.jsx
│   └── DetalleEspacio.jsx
├── services/
│   └── firebase.js
├── utils/
│   ├── geometria.js        # cálculo de coordenadas de cada espacio
│   ├── generarEspacios.js  # generación de los 80 espacios iniciales
│   └── simulacion.js       # siembra y simulación periódica de sensores
├── App.jsx
└── main.jsx
```

## 1. Requisitos

- Node.js 18 o superior
- Un proyecto de Firebase con **Realtime Database** habilitado

## 2. Instalación

```bash
git clone <URL_DE_TU_REPOSITORIO>
cd estacionamiento-uteq
npm install
```

## 3. Configurar Firebase

1. En la [consola de Firebase](https://console.firebase.google.com/), crea un proyecto (o usa uno existente).
2. Habilita **Realtime Database** (modo de prueba está bien para el proyecto académico).
3. Ve a **Configuración del proyecto → Tus apps → SDK setup and configuration** y copia las credenciales.
4. Copia `.env.example` a `.env` y completa los valores:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://tu_proyecto-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxxxxxxx
VITE_FIREBASE_APP_ID=1:xxxxxxxxx:web:xxxxxxxxxxxxxxxx
```

> Reglas de Realtime Database sugeridas para desarrollo (ajústalas antes de producción):
>
> ```json
> {
>   "rules": {
>     ".read": true,
>     ".write": true
>   }
> }
> ```

## 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre `http://localhost:5173`. Al entrar a la página **Estacionamiento** por primera vez, la app siembra
automáticamente los 80 espacios en `/espacios` si la base está vacía, y arranca la simulación periódica
(cada 15 segundos actualiza 8 sensores al azar y agrega su registro a `/historial`).

## 5. Compilar para producción

```bash
npm run build
npm run preview
```

## Estructura de datos en Firebase RTDB

```
espacios/
  ESP-C01-01/
    id, columna, numero, distanciaDetectada, estado, fechaHora
    ubicacion: { nombre, latitud, longitud, boundingBox }

historial/
  ESP-C01-01/
    <timestamp>: { distanciaDetectada, estado, fechaHora }
```

## Regla de estado

```js
const estado = distanciaDetectada <= 50 ? 'ocupado' : 'libre';
```

## Geometría del lote

Las coordenadas de cada espacio se calculan por interpolación bilineal sobre el cuadrilátero real
levantado en campo (ver `src/utils/geometria.js`), en vez de un simple promedio de norte/sur/este/oeste,
para respetar la orientación real del terreno (~91,37 m de largo × ~26,34 m de ancho, ~2405,74 m² totales;
~30,08 m² por celda de la cuadrícula).
