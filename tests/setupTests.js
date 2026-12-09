import '@testing-library/jest-dom'
import { server } from '../src/mocks/server.js'
import { limpiarCache } from '../src/api/entrenamientos.js'

// MSW intercepta TODAS las peticiones de las pruebas con los mismos handlers
// del navegador. Una petición sin handler hace fallar la prueba.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  server.resetHandlers() // descarta los overrides de cada prueba (errores simulados)
  limpiarCache()
  localStorage.clear()
})
afterAll(() => server.close())

// jsdom no implementa scrollTo (lo usa el Layout al cambiar de ruta).
window.scrollTo = jest.fn()
