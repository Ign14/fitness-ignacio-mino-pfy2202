import { delay, graphql, http, HttpResponse } from 'msw'
import { buildSchema, graphql as ejecutarGraphql, GraphQLError } from 'graphql'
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

const schema = buildSchema(/* GraphQL */ `
  type Ejercicio {
    nombre: String!
    series: Int!
    "Repeticiones o tiempo por serie (ej: 10, 20 s, 12 por lado)"
    repeticiones: String!
    descansoSeg: Int!
    "Calorías estimadas por serie"
    calorias: Int!
    musculo: String!
  }

  type Entrenamiento {
    id: ID!
    titulo: String!
    duracionMin: Int!
    categoria: String!
    nivel: String!
    resumen: String!
    equipamiento: [String!]!
    "Suma de calorías por serie × series de todos los ejercicios"
    caloriasEstimadas: Int!
    ejercicios: [Ejercicio!]!
  }

  type Query {
    entrenamiento(id: ID!): Entrenamiento
  }
`)

const rootValue = {
  entrenamiento: ({ id }) => {
    const encontrado = ENTRENAMIENTOS.find((e) => e.id === String(id))
    if (!encontrado) {
      throw new GraphQLError(`No existe un entrenamiento con id ${id}`, { extensions: { code: 'NOT_FOUND' } })
    }
    return { ...encontrado, caloriasEstimadas: caloriasTotales(encontrado.ejercicios) }
  },
}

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
  // La consulta se ejecuta contra un esquema real: solo se devuelven los campos pedidos.
  graphql.query('EntrenamientoDetalle', async ({ query, variables }) => {
    await delay()
    return HttpResponse.json(
      await ejecutarGraphql({ schema, source: query, rootValue, variableValues: variables }),
    )
  }),
]
