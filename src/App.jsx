import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";

const Home = lazy(() => import("./views/Home.jsx"));
const HomeCare = lazy(() => import("./views/HomeCare.jsx"));
const HospitalVisit = lazy(() => import("./views/HospitalVisit.jsx"));
const Volunteers = lazy(() => import("./views/Volunteers.jsx"));
const Donations = lazy(() => import("./views/Donations.jsx"));
const Reports = lazy(() => import("./views/Reports.jsx"));

/**
 * Indicador mínimo mientras se carga el chunk de la vista activa.
 */
function RouteFallback() {
  return (
    <div className="grid min-h-[50vh] place-items-center bg-cream text-sm font-semibold text-slate-500">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-ministry-teal/25 border-t-ministry-teal" />
    </div>
  );
}

/**
 * Define la tabla de rutas de la aplicación envueltas en `Layout` con carga diferida por vista.
 * `/misiones` y `/hospital-infantil` comparten la vista `HospitalVisit`;
 * cualquier ruta desconocida redirige al inicio (`/`).
 */
export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/servicio-domiciliar" element={<HomeCare />} />
          <Route path="/misiones" element={<HospitalVisit />} />
          <Route path="/hospital-infantil" element={<HospitalVisit />} />
          <Route path="/voluntarios" element={<Volunteers />} />
          <Route path="/donaciones" element={<Donations />} />
          <Route path="/reportes" element={<Reports />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
