import { http, HttpResponse, graphql } from 'msw'
import { server } from '../mocks/server.js'
import { ApiError, consultarGraphql, pedirJson, urlApi } from './http.js'

describe('cliente HTTP', () => {
  test('urlApi resuelve rutas relativas contra el documento', () => {
    expect(urlApi('api/x')).toBe('http://localhost/api/x')
  })

  test('pedirJson devuelve el cuerpo JSON en una respuesta exitosa', async () => {
    const datos = await pedirJson('api/entrenamientos')
    expect(datos).toHaveLength(10)
  })

  test.each([
    [404, 'El recurso solicitado no existe.'],
    [500, 'El servidor tuvo un problema. Intenta nuevamente en unos segundos.'],
    [503, 'El servicio no está disponible en este momento.'],
    [418, 'Error inesperado (418).'],
  ])('traduce un HTTP %i a un mensaje claro', async (status, mensaje) => {
    server.use(http.get('*/api/entrenamientos', () => new HttpResponse(null, { status })))
    await expect(pedirJson('api/entrenamientos')).rejects.toMatchObject({
      name: 'ApiError',
      status,
      message: mensaje,
    })
  })

  test('un fallo de red se informa como problema de conexión', async () => {
    server.use(http.get('*/api/entrenamientos', () => HttpResponse.error()))
    const error = await pedirJson('api/entrenamientos').catch((e) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error.status).toBe(0)
    expect(error.message).toMatch(/conectarnos/)
  })

  test('consultarGraphql devuelve `data` de la operación', async () => {
    const data = await consultarGraphql(
      'query EntrenamientoDetalle($id: ID!) { entrenamiento(id: $id) { id } }',
      { id: '1' },
    )
    expect(data.entrenamiento.id).toBe('1')
  })

  test('los errores GraphQL NOT_FOUND se marcan como 404', async () => {
    const error = await consultarGraphql(
      'query EntrenamientoDetalle($id: ID!) { entrenamiento(id: $id) { id } }',
      { id: '999' },
    ).catch((e) => e)
    expect(error).toMatchObject({ status: 404, message: 'No existe un entrenamiento con id 999' })
  })

  test('otros errores GraphQL conservan status 200', async () => {
    server.use(
      graphql.query('EntrenamientoDetalle', () =>
        HttpResponse.json({ errors: [{ message: 'Fallo del resolver' }] }),
      ),
    )
    const error = await consultarGraphql('query EntrenamientoDetalle { entrenamiento(id: 1) { id } }').catch(
      (e) => e,
    )
    expect(error).toMatchObject({ status: 200, message: 'Fallo del resolver' })
  })
})
