import { screen, waitFor, within } from '@testing-library/react'
import { graphql, HttpResponse } from 'msw'
import { server } from '../../src/mocks/server.js'
import { renderApp } from '../utils.jsx'

describe('Detalle de entrenamiento (API GraphQL mock)', () => {
  test('muestra ejercicios, series, repeticiones y calorías obtenidos por GraphQL', async () => {
    renderApp('/entrenamientos/2')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle')

    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' })).toBeInTheDocument()
    const tabla = screen.getByRole('table', { name: 'Ejercicios del entrenamiento' })
    const filas = within(tabla).getAllByRole('row').slice(1)
    expect(filas).toHaveLength(5)
    expect(within(filas[0]).getByText('Press de banca con mancuernas')).toBeInTheDocument()
    expect(within(filas[0]).getByText('90 s')).toBeInTheDocument()
    expect(within(filas[0]).getByText('128')).toBeInTheDocument() // 4 series × 32 kcal

    const resumen = screen.getByRole('region', { name: 'Resumen' })
    expect(within(resumen).getByText('45 min')).toBeInTheDocument()
    expect(within(resumen).getByText('419')).toBeInTheDocument()
    expect(within(resumen).getByText('· 17 series')).toBeInTheDocument()
    expect(screen.getByText('Mancuernas')).toBeInTheDocument()
  })

  test('agregar y quitar del plan actualiza la interfaz y el contador del menú', async () => {
    const { user } = renderApp('/entrenamientos/1')
    await screen.findByRole('heading', { level: 1, name: 'Trote continuo base' })

    await user.click(screen.getByRole('button', { name: '+ Agregar a mi plan' }))
    expect(screen.getByRole('status')).toHaveTextContent('Agregado a tu plan.')
    expect(screen.getByText('En tu plan')).toBeInTheDocument()
    expect(screen.getByLabelText('1 en el plan')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Quitar de mi plan' }))
    expect(screen.getByRole('status')).toHaveTextContent('Quitaste este entrenamiento de tu plan.')
    expect(screen.queryByLabelText('1 en el plan')).not.toBeInTheDocument()
  })

  test('registrar una sesión suma el contador y aparece en Mi plan', async () => {
    const { user } = renderApp('/entrenamientos/3')
    await screen.findByRole('heading', { level: 1, name: 'HIIT Tabata express' })

    await user.click(screen.getByRole('button', { name: /registrar sesión completada/i }))
    await user.click(screen.getByRole('button', { name: /registrar sesión completada/i }))
    expect(screen.getByRole('status')).toHaveTextContent('¡Sesión registrada! Sumaste 320 kcal')
    expect(screen.getByText('Veces completado').nextSibling).toHaveTextContent('2')

    await user.click(screen.getByRole('link', { name: 'Ver mi plan' }))
    const historial = screen.getByRole('list', { name: 'Historial de sesiones' })
    expect(within(historial).getAllByRole('listitem')).toHaveLength(2)
  })

  test('un id inexistente muestra el error del backend sin opción de reintentar', async () => {
    renderApp('/entrenamientos/999')
    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No existe un entrenamiento con id 999')
    expect(within(alerta).queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
    expect(within(alerta).getByRole('link', { name: 'Ver todos los entrenamientos' })).toBeInTheDocument()
  })

  test('un fallo del servidor GraphQL permite reintentar', async () => {
    server.use(
      graphql.query('EntrenamientoDetalle', () => new HttpResponse(null, { status: 503 }), { once: true }),
    )
    const { user } = renderApp('/entrenamientos/4')

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('El servicio no está disponible en este momento.')
    await user.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 1, name: 'Movilidad matinal' })).toBeInTheDocument(),
    )
  })
})
