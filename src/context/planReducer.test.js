import { ACCIONES, calcularResumen, estadoInicial, planReducer } from './planReducer.js'

const resumen = {
  id: '1',
  titulo: 'Trote',
  categoria: 'Cardio',
  duracionMin: 30,
  nivel: 'Principiante',
  resumen: 'x',
}

describe('planReducer', () => {
  test('agrega un entrenamiento al plan guardando solo los campos necesarios', () => {
    const s = planReducer(estadoInicial, { type: ACCIONES.AGREGAR_AL_PLAN, payload: resumen })
    expect(s.plan).toEqual([
      { id: '1', titulo: 'Trote', categoria: 'Cardio', duracionMin: 30, nivel: 'Principiante' },
    ])
  })

  test('no duplica un entrenamiento que ya está en el plan', () => {
    const s1 = planReducer(estadoInicial, { type: ACCIONES.AGREGAR_AL_PLAN, payload: resumen })
    expect(planReducer(s1, { type: ACCIONES.AGREGAR_AL_PLAN, payload: resumen })).toBe(s1)
  })

  test('quita un entrenamiento del plan', () => {
    const s1 = planReducer(estadoInicial, { type: ACCIONES.AGREGAR_AL_PLAN, payload: resumen })
    expect(planReducer(s1, { type: ACCIONES.QUITAR_DEL_PLAN, payload: { id: '1' } }).plan).toEqual([])
  })

  test('registra sesiones con la más reciente primero y permite eliminarlas', () => {
    let s = planReducer(estadoInicial, { type: ACCIONES.REGISTRAR_SESION, payload: { id: 'a' } })
    s = planReducer(s, { type: ACCIONES.REGISTRAR_SESION, payload: { id: 'b' } })
    expect(s.sesiones.map((x) => x.id)).toEqual(['b', 'a'])
    expect(planReducer(s, { type: ACCIONES.ELIMINAR_SESION, payload: { id: 'b' } }).sesiones).toEqual([
      { id: 'a' },
    ])
  })

  test('reiniciar vuelve al estado inicial y una acción desconocida no cambia nada', () => {
    const s = planReducer(estadoInicial, { type: ACCIONES.AGREGAR_AL_PLAN, payload: resumen })
    expect(planReducer(s, { type: ACCIONES.REINICIAR })).toBe(estadoInicial)
    expect(planReducer(s, { type: 'OTRA' })).toBe(s)
  })
})

describe('calcularResumen', () => {
  test('suma sesiones, minutos y calorías, y cuenta las de los últimos 7 días', () => {
    const ahora = new Date('2026-12-09T12:00:00Z').getTime()
    const sesiones = [
      { duracionMin: 30, calorias: 250, fecha: '2026-12-08T10:00:00Z' },
      { duracionMin: 45, calorias: 400, fecha: '2026-11-20T10:00:00Z' },
    ]
    expect(calcularResumen(sesiones, ahora)).toEqual({
      sesiones: 2,
      minutos: 75,
      calorias: 650,
      sesionesSemana: 1,
    })
    expect(calcularResumen([])).toEqual({ sesiones: 0, minutos: 0, calorias: 0, sesionesSemana: 0 })
  })
})
