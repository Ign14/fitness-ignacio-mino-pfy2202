import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import { listarEntrenamientos, obtenerDetalle } from './entrenamientos.js'

/** Cuenta cuántas peticiones llegan realmente al backend mock. */
function contarPeticiones() {
  const contador = { total: 0 }
  const escuchar = () => contador.total++
  server.events.on('request:start', escuchar)
  contador.detener = () => server.events.removeListener('request:start', escuchar)
  return contador
}

describe('API de entrenamientos', () => {
  test('REST: lista resúmenes con título, duración y categoría (sin ejercicios)', async () => {
    const lista = await listarEntrenamientos()
    expect(lista).toHaveLength(10)
    expect(lista[0]).toEqual({
      id: '1',
      titulo: 'Trote continuo base',
      duracionMin: 30,
      categoria: 'Cardio',
      nivel: 'Principiante',
      resumen: expect.any(String),
    })
    expect(lista[0]).not.toHaveProperty('ejercicios')
  })

  test('REST: el backend también permite filtrar por categoría', async () => {
    const res = await fetch('http://localhost/api/entrenamientos?categoria=Core')
    const lista = await res.json()
    expect(lista.map((e) => e.categoria)).toEqual(['Core', 'Core'])
  })

  test('GraphQL: el detalle incluye ejercicios, repeticiones y calorías', async () => {
    const detalle = await obtenerDetalle('3')
    expect(detalle.titulo).toBe('HIIT Tabata express')
    expect(detalle.ejercicios).toHaveLength(4)
    expect(detalle.ejercicios[0]).toMatchObject({ nombre: 'Burpees', series: 8, repeticiones: '20 s' })
    expect(detalle.caloriasEstimadas).toBe(8 * (12 + 10 + 9 + 9))
  })

  test('GraphQL: el esquema devuelve solo los campos solicitados', async () => {
    const res = await fetch('http://localhost/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query:
          'query EntrenamientoDetalle($id: ID!) { entrenamiento(id: $id) { titulo ejercicios { nombre } } }',
        variables: { id: '5' },
      }),
    })
    const { data } = await res.json()
    expect(data.entrenamiento).toEqual({
      titulo: 'Core de acero',
      ejercicios: [
        { nombre: 'Plancha frontal' },
        { nombre: 'Dead bug' },
        { nombre: 'Plancha lateral' },
        { nombre: 'Bird dog' },
      ],
    })
  })

  test('GraphQL: una consulta con un campo inexistente devuelve un error de validación', async () => {
    const res = await fetch('http://localhost/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'query EntrenamientoDetalle { entrenamiento(id: "1") { precio } }' }),
    })
    const { errors } = await res.json()
    expect(errors[0].message).toMatch(/Cannot query field "precio"/)
  })

  test('la caché evita repetir peticiones ya resueltas o en curso', async () => {
    const contador = contarPeticiones()
    await Promise.all([listarEntrenamientos(), listarEntrenamientos()])
    await listarEntrenamientos()
    await obtenerDetalle('1')
    await obtenerDetalle('1')
    contador.detener()
    expect(contador.total).toBe(2) // 1 REST + 1 GraphQL
  })

  test('un error no queda en caché: el reintento vuelve a consultar', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), { once: true }),
    )
    await expect(listarEntrenamientos()).rejects.toThrow(/servidor/)
    await expect(listarEntrenamientos()).resolves.toHaveLength(10)
  })
})
