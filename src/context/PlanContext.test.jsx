import { act, render, renderHook, screen } from '@testing-library/react'
import { CLAVE_STORAGE, PlanProvider, usePlan } from './PlanContext.jsx'

const wrapper = ({ children }) => <PlanProvider>{children}</PlanProvider>
const detalle = {
  id: '3',
  titulo: 'HIIT',
  categoria: 'HIIT',
  duracionMin: 20,
  nivel: 'Avanzado',
  caloriasEstimadas: 320,
}

describe('PlanContext', () => {
  test('registrar una sesión guarda calorías, duración y fecha, y persiste en localStorage', () => {
    const { result } = renderHook(() => usePlan(), { wrapper })
    act(() => result.current.agregarAlPlan(detalle))
    act(() => result.current.registrarSesion(detalle))

    expect(result.current.estaEnPlan('3')).toBe(true)
    expect(result.current.sesiones[0]).toMatchObject({ entrenamientoId: '3', calorias: 320, duracionMin: 20 })
    expect(result.current.resumen).toMatchObject({ sesiones: 1, calorias: 320, minutos: 20 })

    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE))
    expect(guardado.plan).toHaveLength(1)
    expect(guardado.sesiones).toHaveLength(1)
  })

  test('recupera el estado guardado al iniciar', () => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify({ plan: [{ id: '9' }], sesiones: [] }))
    const { result } = renderHook(() => usePlan(), { wrapper })
    expect(result.current.estaEnPlan('9')).toBe(true)
  })

  test('ignora un almacenamiento corrupto y parte de cero', () => {
    localStorage.setItem(CLAVE_STORAGE, '{no es json')
    const { result } = renderHook(() => usePlan(), { wrapper })
    expect(result.current.plan).toEqual([])
  })

  test('sigue funcionando si localStorage no permite escribir', () => {
    const espia = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('cuota excedida')
    })
    const { result } = renderHook(() => usePlan(), { wrapper })
    act(() => result.current.agregarAlPlan(detalle))
    expect(result.current.plan).toHaveLength(1)
    espia.mockRestore()
  })

  test('usePlan fuera del Provider lanza un error descriptivo', () => {
    const silencio = jest.spyOn(console, 'error').mockImplementation(() => {})
    const Componente = () => usePlan() && null
    expect(() => render(<Componente />)).toThrow('usePlan debe usarse dentro de <PlanProvider>')
    silencio.mockRestore()
    expect(screen.queryByText('x')).not.toBeInTheDocument()
  })
})
