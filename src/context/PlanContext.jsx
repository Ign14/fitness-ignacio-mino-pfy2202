import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { ACCIONES, calcularResumen, estadoInicial, planReducer } from './planReducer.js'

const PlanContext = createContext(null)
export const CLAVE_STORAGE = 'pulso:plan:v1'

function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE))
    if (Array.isArray(guardado?.plan) && Array.isArray(guardado?.sesiones)) return guardado
  } catch {
    /* almacenamiento no disponible o corrupto: se parte de cero */
  }
  return estadoInicial
}

const nuevoId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

export function PlanProvider({ children }) {
  const [state, dispatch] = useReducer(planReducer, undefined, cargarEstado)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(state))
    } catch {
      /* sin persistencia la app sigue funcionando */
    }
  }, [state])

  const value = useMemo(
    () => ({
      plan: state.plan,
      sesiones: state.sesiones,
      resumen: calcularResumen(state.sesiones),
      estaEnPlan: (id) => state.plan.some((p) => p.id === id),
      agregarAlPlan: (entrenamiento) => dispatch({ type: ACCIONES.AGREGAR_AL_PLAN, payload: entrenamiento }),
      quitarDelPlan: (id) => dispatch({ type: ACCIONES.QUITAR_DEL_PLAN, payload: { id } }),
      registrarSesion: ({ id, titulo, categoria, duracionMin, caloriasEstimadas }) =>
        dispatch({
          type: ACCIONES.REGISTRAR_SESION,
          payload: {
            id: nuevoId(),
            entrenamientoId: id,
            titulo,
            categoria,
            duracionMin,
            calorias: caloriasEstimadas,
            fecha: new Date().toISOString(),
          },
        }),
      eliminarSesion: (id) => dispatch({ type: ACCIONES.ELIMINAR_SESION, payload: { id } }),
      reiniciar: () => dispatch({ type: ACCIONES.REINICIAR }),
    }),
    [state],
  )

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>
}

export function usePlan() {
  const ctx = useContext(PlanContext)
  if (!ctx) throw new Error('usePlan debe usarse dentro de <PlanProvider>')
  return ctx
}
