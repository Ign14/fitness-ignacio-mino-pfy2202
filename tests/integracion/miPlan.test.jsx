import { screen, within } from '@testing-library/react'
import { renderApp, itemPlan, sesion } from '../utils.jsx'

describe('Mi plan (seguimiento)', () => {
  test('sin datos muestra un estado vacío que lleva al catálogo', () => {
    renderApp('/mi-plan')
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explorar entrenamientos' })).toHaveAttribute(
      'href',
      '/entrenamientos',
    )
  })

  test('muestra el plan, el progreso y el historial', () => {
    renderApp('/mi-plan', {
      estado: {
        plan: [
          itemPlan(),
          itemPlan({
            id: '4',
            titulo: 'Movilidad matinal',
            categoria: 'Movilidad',
            duracionMin: 15,
            nivel: 'Principiante',
          }),
        ],
        sesiones: [sesion()],
      },
    })
    const progreso = screen.getByRole('region', { name: 'Progreso' })
    expect(within(progreso).getByText('Sesiones').nextSibling).toHaveTextContent('1')
    expect(within(progreso).getByText('419')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Entrenamientos en mi plan (2)' })).toBeInTheDocument()
    expect(screen.getByText('1 sesión completada')).toBeInTheDocument()
    expect(screen.getByText('0 sesiones completadas')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Entrenar' })[0]).toHaveAttribute('href', '/entrenamientos/2')
  })

  test('quitar del plan y eliminar sesiones actualiza la vista', async () => {
    const { user } = renderApp('/mi-plan', { estado: { plan: [itemPlan()], sesiones: [sesion()] } })

    await user.click(screen.getByRole('button', { name: 'Quitar Fuerza tren superior del plan' }))
    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Eliminar sesión de Fuerza tren superior' }))
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument()
  })

  test('muestra mensaje cuando hay plan pero aún no hay sesiones', () => {
    renderApp('/mi-plan', { estado: { plan: [itemPlan()], sesiones: [] } })
    expect(screen.getByText('Todavía no registras sesiones completadas.')).toBeInTheDocument()
  })

  test('reiniciar progreso pide confirmación y borra plan e historial', async () => {
    const confirmar = jest.spyOn(window, 'confirm').mockReturnValue(true)
    const { user } = renderApp('/mi-plan', { estado: { plan: [itemPlan()], sesiones: [sesion()] } })
    await user.click(screen.getByRole('button', { name: 'Reiniciar progreso' }))
    expect(confirmar).toHaveBeenCalledWith(expect.stringMatching(/no se puede deshacer/))
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument()
    confirmar.mockRestore()
  })

  test('si el usuario cancela la confirmación no se borra nada', async () => {
    const confirmar = jest.spyOn(window, 'confirm').mockReturnValue(false)
    const { user } = renderApp('/mi-plan', { estado: { plan: [itemPlan()], sesiones: [sesion()] } })
    await user.click(screen.getByRole('button', { name: 'Reiniciar progreso' }))
    expect(screen.getByRole('heading', { name: 'Historial de sesiones (1)' })).toBeInTheDocument()
    confirmar.mockRestore()
  })
})
