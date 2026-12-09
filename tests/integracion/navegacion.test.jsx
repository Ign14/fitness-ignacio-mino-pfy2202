import { screen, within } from '@testing-library/react'
import { renderApp, sesion } from '../utils.jsx'

describe('Navegación y página de inicio', () => {
  test('el inicio muestra el progreso del usuario', () => {
    renderApp('/', {
      estado: { plan: [], sesiones: [sesion(), sesion({ id: 's2', calorias: 200, duracionMin: 30 })] },
    })
    expect(screen.getByRole('heading', { level: 1, name: /entrena con un plan/i })).toBeInTheDocument()
    const progreso = screen.getByRole('region', { name: 'Tu progreso' })
    expect(within(progreso).getByText('Sesiones completadas').nextSibling).toHaveTextContent('2')
    expect(within(progreso).getByText('1 h 15 min')).toBeInTheDocument()
    expect(within(progreso).getByText('619')).toBeInTheDocument()
  })

  test('el menú navega entre páginas con React Router', async () => {
    const { user } = renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Principal' })

    await user.click(within(nav).getByRole('link', { name: 'Entrenamientos' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument()

    await user.click(within(nav).getByRole('link', { name: 'Mi plan' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Mi plan' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Pulso, inicio' }))
    expect(screen.getByRole('heading', { level: 1, name: /entrena con un plan/i })).toBeInTheDocument()
  })

  test('una ruta inexistente muestra la página 404', () => {
    renderApp('/no-existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
  })
})
