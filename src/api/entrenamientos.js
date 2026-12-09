import { consultarGraphql, pedirJson } from './http.js'

/**
 * Caché en memoria por clave: evita repetir peticiones al volver a una vista
 * ya visitada. Se guarda la Promise (no el resultado) para que dos componentes
 * que piden lo mismo al mismo tiempo compartan una sola petición.
 */
const cache = new Map()

function conCache(clave, pedir) {
  if (!cache.has(clave)) {
    const promesa = pedir().catch((error) => {
      cache.delete(clave) // un error no se cachea: "Reintentar" vuelve a pedir
      throw error
    })
    cache.set(clave, promesa)
  }
  return cache.get(clave)
}

export const limpiarCache = () => cache.clear()

/** REST: GET /api/entrenamientos → [{ id, titulo, duracionMin, categoria, nivel, resumen }] */
export const listarEntrenamientos = () => conCache('lista', () => pedirJson('api/entrenamientos'))

export const QUERY_DETALLE = /* GraphQL */ `
  query EntrenamientoDetalle($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      duracionMin
      categoria
      nivel
      resumen
      equipamiento
      caloriasEstimadas
      ejercicios {
        nombre
        series
        repeticiones
        descansoSeg
        calorias
        musculo
      }
    }
  }
`

/** GraphQL: detalle con ejercicios, repeticiones y calorías. */
export const obtenerDetalle = (id) =>
  conCache(`detalle:${id}`, async () => (await consultarGraphql(QUERY_DETALLE, { id })).entrenamiento)
