import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App.jsx'
import { PlanProvider, CLAVE_STORAGE } from '../src/context/PlanContext.jsx'

/** Renderiza la aplicación completa en una ruta, con estado inicial opcional. */
export function renderApp(ruta = '/', { estado } = {}) {
  if (estado) localStorage.setItem(CLAVE_STORAGE, JSON.stringify(estado))
  const user = userEvent.setup()
  const utils = render(
    <MemoryRouter initialEntries={[ruta]}>
      <PlanProvider>
        <App />
      </PlanProvider>
    </MemoryRouter>,
  )
  return { user, ...utils }
}

export const sesion = (over = {}) => ({
  id: 's1',
  entrenamientoId: '2',
  titulo: 'Fuerza tren superior',
  categoria: 'Fuerza',
  duracionMin: 45,
  calorias: 419,
  fecha: new Date().toISOString(),
  ...over,
})

export const itemPlan = (over = {}) => ({
  id: '2',
  titulo: 'Fuerza tren superior',
  categoria: 'Fuerza',
  duracionMin: 45,
  nivel: 'Intermedio',
  ...over,
})
