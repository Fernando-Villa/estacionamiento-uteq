import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Estacionamiento from './pages/Estacionamiento';
import DetalleEspacio from './pages/DetalleEspacio';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/estacionamiento" element={<Estacionamiento />} />
        <Route path="/espacios/:id" element={<DetalleEspacio />} />
      </Routes>
      <div className="layout">
        <div className="footer-note">
          Proyecto académico UTEQ · Simulación de estacionamiento inteligente con React + Firebase RTDB
        </div>
      </div>
    </>
  );
}
