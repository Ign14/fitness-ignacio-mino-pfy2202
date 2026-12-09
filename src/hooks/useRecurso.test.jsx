import { act, renderHook, waitFor } from '@testing-library/react'
import { useRecurso } from './useRecurso.js'

describe('useRecurso', () => {
  test('pasa de cargando a datos', async () => {
    const { result } = renderHook(() => useRecurso(() => Promise.resolve([1, 2]), 'k'))
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.datos).toEqual([1, 2])
    expect(result.current.error).toBeNull()
  })

  test('expone el error y permite reintentar', async () => {
    const cargar = jest.fn().mockRejectedValueOnce(new Error('falló')).mockResolvedValueOnce('ok')
    const { result } = renderHook(() => useRecurso(cargar, 'k'))
    await waitFor(() => expect(result.current.error?.message).toBe('falló'))

    act(() => result.current.reintentar())
    await waitFor(() => expect(result.current.datos).toBe('ok'))
    expect(result.current.error).toBeNull()
    expect(cargar).toHaveBeenCalledTimes(2)
  })

  test('descarta respuestas de una clave anterior (evita condiciones de carrera)', async () => {
    let resolverLenta
    const lenta = new Promise((r) => (resolverLenta = r))
    const { result, rerender } = renderHook(({ cargar, clave }) => useRecurso(cargar, clave), {
      initialProps: { cargar: () => lenta, clave: 'a' },
    })
    rerender({ cargar: () => Promise.resolve('nueva'), clave: 'b' })
    await waitFor(() => expect(result.current.datos).toBe('nueva'))

    await act(async () => resolverLenta('vieja'))
    expect(result.current.datos).toBe('nueva')
  })
})
