/**
 * Estado del usuario:
 *  - plan:     entrenamientos que el usuario agregó a su plan semanal.
 *  - sesiones: historial de sesiones completadas (registro de seguimiento).
 */
export const estadoInicial = { plan: [], sesiones: [] }

export const ACCIONES = {
  AGREGAR_AL_PLAN: 'AGREGAR_AL_PLAN',
  QUITAR_DEL_PLAN: 'QUITAR_DEL_PLAN',
  REGISTRAR_SESION: 'REGISTRAR_SESION',
  ELIMINAR_SESION: 'ELIMINAR_SESION',
  REINICIAR: 'REINICIAR',
}

export function planReducer(state, { type, payload }) {
  switch (type) {
    case ACCIONES.AGREGAR_AL_PLAN: {
      if (state.plan.some((p) => p.id === payload.id)) return state
      const { id, titulo, categoria, duracionMin, nivel } = payload
      return { ...state, plan: [...state.plan, { id, titulo, categoria, duracionMin, nivel }] }
    }
    case ACCIONES.QUITAR_DEL_PLAN:
      return { ...state, plan: state.plan.filter((p) => p.id !== payload.id) }
    case ACCIONES.REGISTRAR_SESION:
      // Las sesiones más recientes quedan primero.
      return { ...state, sesiones: [payload, ...state.sesiones] }
    case ACCIONES.ELIMINAR_SESION:
      return { ...state, sesiones: state.sesiones.filter((s) => s.id !== payload.id) }
    case ACCIONES.REINICIAR:
      return estadoInicial
    default:
      return state
  }
}

const SIETE_DIAS = 7 * 24 * 60 * 60 * 1000

/** Indicadores de progreso derivados del historial. */
export function calcularResumen(sesiones, ahora = Date.now()) {
  const semana = sesiones.filter((s) => ahora - new Date(s.fecha).getTime() <= SIETE_DIAS)
  return {
    sesiones: sesiones.length,
    minutos: sesiones.reduce((t, s) => t + s.duracionMin, 0),
    calorias: sesiones.reduce((t, s) => t + s.calorias, 0),
    sesionesSemana: semana.length,
  }
}
