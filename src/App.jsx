import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Entrenamientos from './pages/Entrenamientos.jsx'
import DetalleEntrenamiento from './pages/DetalleEntrenamiento.jsx'
import MiPlan from './pages/MiPlan.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="entrenamientos" element={<Entrenamientos />} />
        <Route path="entrenamientos/:id" element={<DetalleEntrenamiento />} />
        <Route path="mi-plan" element={<MiPlan />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}
