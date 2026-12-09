import { screen, waitFor, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../../src/mocks/server.js'
import { renderApp, itemPlan } from '../utils.jsx'

const tarjetas = () => screen.getAllByTestId('tarjeta-entrenamiento')

describe('Listado de entrenamientos (API REST mock)', () => {
  test('muestra un indicador de carga y luego los entrenamientos del backend', async () => {
    renderApp('/entrenamientos')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')

    expect(await screen.findAllByTestId('tarjeta-entrenamiento')).toHaveLength(10)
    expect(screen.queryByText('Cargando entrenamientos…')).not.toBeInTheDocument()
    expect(screen.getByText('10 de 10 entrenamientos')).toBeInTheDocument()

    const primera = tarjetas()[0]
    expect(within(primera).getByText('Trote continuo base')).toBeInTheDocument()
    expect(within(primera).getByText('⏱ 30 min')).toBeInTheDocument()
    expect(within(primera).getByText('Cardio')).toBeInTheDocument()
    expect(primera).toHaveAttribute('href', '/entrenamientos/1')
  })

  test('filtra por categoría y vuelve a mostrar todo sin volver a pedir datos', async () => {
    const { user } = renderApp('/entrenamientos')
    await screen.findAllByTestId('tarjeta-entrenamiento')

    await user.click(screen.getByRole('button', { name: /fuerza/i }))
    expect(tarjetas()).toHaveLength(2)
    expect(screen.getByRole('button', { name: /fuerza/i })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: 'Todas' }))
    expect(tarjetas()).toHaveLength(10)
  })

  test('combina búsqueda (sin tildes) y nivel', async () => {
    const { user } = renderApp('/entrenamientos')
    await screen.findAllByTestId('tarjeta-entrenamiento')

    await user.type(screen.getByRole('searchbox'), 'gluteos')
    expect(tarjetas()).toHaveLength(1)
    expect(screen.getByText('Piernas y glúteos')).toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox'))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Filtrar por nivel' }), 'Principiante')
    expect(tarjetas()).toHaveLength(3)
  })

  test('sin resultados ofrece limpiar los filtros', async () => {
    const { user } = renderApp('/entrenamientos?categoria=Core&nivel=Principiante')
    expect(await screen.findByRole('heading', { name: 'Sin resultados' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }))
    expect(tarjetas()).toHaveLength(10)
  })

  test('marca los entrenamientos que ya están en el plan', async () => {
    renderApp('/entrenamientos', { estado: { plan: [itemPlan()], sesiones: [] } })
    const [, segunda] = await screen.findAllByTestId('tarjeta-entrenamiento')
    expect(within(segunda).getByText('En tu plan')).toBeInTheDocument()
  })

  test('si el backend falla muestra un error claro y permite reintentar', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), { once: true }),
    )
    const { user } = renderApp('/entrenamientos')

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('El servidor tuvo un problema')

    await user.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
    await waitFor(() => expect(tarjetas()).toHaveLength(10))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
