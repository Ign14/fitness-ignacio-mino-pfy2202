import { delay, graphql, http, HttpResponse } from 'msw'
import { ENTRENAMIENTOS, caloriasTotales } from './data.js'

// Resumen que entrega la API REST (sin ejercicios: eso lo resuelve GraphQL).
const aResumen = ({ id, titulo, duracionMin, categoria, nivel, resumen }) => ({
  id,
  titulo,
  duracionMin,
  categoria,
  nivel,
  resumen,
})

export const handlers = [
  // ── REST ─────────────────────────────────────────────────────────────
  // GET /api/entrenamientos[?categoria=Cardio]
  http.get('*/api/entrenamientos', async ({ request }) => {
    await delay()
    const categoria = new URL(request.url).searchParams.get('categoria')
    const lista = categoria ? ENTRENAMIENTOS.filter((e) => e.categoria === categoria) : ENTRENAMIENTOS
    return HttpResponse.json(lista.map(aResumen))
  }),

  // ── GraphQL ──────────────────────────────────────────────────────────
  // query EntrenamientoDetalle($id: ID!) { entrenamiento(id: $id) { ... } }
  graphql.query('EntrenamientoDetalle', async ({ variables }) => {
    await delay()
    const encontrado = ENTRENAMIENTOS.find((e) => e.id === String(variables.id))
    if (!encontrado) {
      return HttpResponse.json({
        data: { entrenamiento: null },
        errors: [
          { message: `No existe un entrenamiento con id ${variables.id}`, extensions: { code: 'NOT_FOUND' } },
        ],
      })
    }
    return HttpResponse.json({
      data: {
        entrenamiento: {
          ...encontrado,
          caloriasEstimadas: caloriasTotales(encontrado.ejercicios),
        },
      },
    })
  }),
]
