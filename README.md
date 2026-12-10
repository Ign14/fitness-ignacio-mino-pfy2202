# Pulso · Seguimiento de entrenamientos

[![Calidad](https://github.com/Ign14/fitness-ignacio-mino-pfy2202/actions/workflows/calidad.yml/badge.svg)](https://github.com/Ign14/fitness-ignacio-mino-pfy2202/actions/workflows/calidad.yml)
![Cobertura](https://img.shields.io/badge/cobertura-100%25%20stmts%20%C2%B7%20100%25%20funcs%20%C2%B7%20100%25%20lines-brightgreen)
![E2E](https://img.shields.io/badge/Cypress-8%20pruebas%20E2E-04C38E)

Aplicación **React** para registrar y seguir planes de ejercicio. Los entrenamientos se listan desde una **API REST mock**, el detalle de cada uno (ejercicios, repeticiones y calorías) se obtiene desde una **API GraphQL mock**, y el usuario puede armar su plan y registrar cada sesión completada.

> **Asignatura:** Desarrollo Frontend II (PFY2202) — Duoc UC
> **Actividad:** Semana 8 · Evaluación sumativa «Desarrollando componentes frontend con calidad en el código»
> **Autor:** Ignacio Miño Astorga

🔗 **Sitio publicado:** https://ign14.github.io/fitness-ignacio-mino-pfy2202/

| Entrenamientos (REST)                        | Detalle (GraphQL)                     |
| -------------------------------------------- | ------------------------------------- |
| ![Listado](docs/capturas/entrenamientos.png) | ![Detalle](docs/capturas/detalle.png) |

| Inicio                              | Mi plan (móvil)                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| ![Inicio](docs/capturas/inicio.png) | <img src="docs/capturas/mi-plan-movil.png" alt="Mi plan en móvil" width="260"> |

---

## Resultados de calidad

| Herramienta                         | Resultado                                                                        |
| ----------------------------------- | -------------------------------------------------------------------------------- |
| **Jest + React Testing Library**    | 65 pruebas en 11 suites, todas aprobadas                                         |
| **Cobertura** (mínimo exigido 70 %) | **100 % sentencias · 100 % funciones · 100 % líneas** · 94,4 % ramas             |
| **MSW**                             | Mockea **todas** las integraciones (REST y GraphQL) en pruebas y en el navegador |
| **Cypress** (mínimo 4 pruebas E2E)  | **8 pruebas E2E** en 4 archivos, todas aprobadas                                 |
| **ESLint + Prettier**               | 0 errores, 0 advertencias en 57 archivos                                         |
| **GitHub Actions**                  | Ejecuta lint, formato, cobertura y E2E en cada push                              |

El umbral de cobertura está configurado en `jest.config.cjs` (`coverageThreshold` de 90 %): si baja, la ejecución falla. La cobertura se mide solo sobre el código de la app: la carpeta `src/mocks/` (backend simulado) queda fuera.

![Reporte de cobertura](docs/capturas/cobertura.png)

---

## Funcionalidades

- **Listado de entrenamientos** (`/entrenamientos`): título, duración, categoría (Cardio, Fuerza, HIIT, Movilidad, Core) y nivel. Incluye búsqueda sin tildes, filtro por categoría y nivel (guardados en la URL) e indicador de carga.
- **Detalle** (`/entrenamientos/:id`): ejercicios con series, repeticiones, descanso, músculo y calorías; calorías totales estimadas y equipamiento.
- **Mi plan** (`/mi-plan`): entrenamientos agregados al plan, historial de sesiones registradas e indicadores de progreso (sesiones, últimos 7 días, tiempo y calorías). Se guarda en `localStorage`.
- **Manejo de errores**: mensajes claros por tipo de fallo (404, 500, 503, sin conexión), botón **Reintentar** y una salida alternativa.
- **Rendimiento**: caché de peticiones; al volver a una vista no se vuelve a llamar a la API, y dos componentes que piden lo mismo comparten una sola petición.
- **Accesibilidad**: navegación por teclado, enlace "Saltar al contenido", roles `status`/`alert`, etiquetas en controles y reglas `jsx-a11y` en ESLint.

## Backend mock

El backend se simula con **[MSW](https://mswjs.io)**. Los mismos handlers (`src/mocks/handlers.js`) se usan en dos lugares:

- **En el navegador:** un Service Worker (`public/mockServiceWorker.js`) intercepta las peticiones. Por eso el sitio funciona en GitHub Pages sin un servidor.
- **En Jest:** `setupServer` de `msw/node` intercepta las peticiones de las pruebas.

| Tipo    | Operación                              | Respuesta                                                                                                                               |
| ------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| REST    | `GET /api/entrenamientos`              | `[{ id, titulo, duracionMin, categoria, nivel, resumen }]`                                                                              |
| GraphQL | `query EntrenamientoDetalle($id: ID!)` | `{ entrenamiento { …, equipamiento, caloriasEstimadas, ejercicios { nombre, series, repeticiones, descansoSeg, calorias, musculo } } }` |

La API GraphQL se ejecuta contra un **esquema real** (`buildSchema` + `graphql()` del paquete `graphql`): solo devuelve los campos pedidos y valida la consulta. En cada ejercicio, `calorias` son **calorías por serie**; la tabla del detalle muestra `calorias × series` y `caloriasEstimadas` es la suma de esos valores. Las opciones de los filtros (categorías y niveles) se derivan de la respuesta REST, sin importar constantes del backend. La API REST también acepta `?categoria=`, pero la app filtra en el cliente para no repetir peticiones.

```graphql
query EntrenamientoDetalle($id: ID!) {
  entrenamiento(id: $id) {
    titulo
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
```

---

## Estructura

```
src/
├── api/            # http.js (cliente + ApiError), entrenamientos.js (REST, GraphQL, caché)
├── mocks/          # data.js, handlers.js (REST + GraphQL), browser.js, server.js
├── context/        # PlanContext.jsx (Provider + usePlan), planReducer.js (lógica pura)
├── hooks/          # useRecurso.js (carga / error / reintento)
├── components/
│   ├── ui/         # Boton, Tarjeta, Badges, Cargando, MensajeError, EstadoVacio, Estadistica…
│   ├── layout/     # Layout, Navbar
│   ├── entrenamientos/  # TarjetaEntrenamiento, FiltrosEntrenamientos, TablaEjercicios
│   └── plan/       # ItemPlan, HistorialSesiones
├── pages/          # Inicio, Entrenamientos, DetalleEntrenamiento, MiPlan, NoEncontrado
└── utils/          # formato.js
tests/
├── setupTests.js   # jest-dom + ciclo de vida del servidor MSW
├── utils.jsx       # renderApp(): app completa con MemoryRouter + PlanProvider
└── integracion/    # flujos completos: navegación, listado, detalle, mi plan
cypress/e2e/        # 01-navegacion, 02-listado-y-filtros, 03-detalle, 04-plan-y-seguimiento
```

## Pruebas

### Unitarias e integradas (Jest + RTL + MSW)

| Archivo                            | Qué valida                                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `src/api/http.test.js`             | Mensajes por código HTTP (404/500/503/otros), fallo de red, errores GraphQL                                        |
| `src/api/entrenamientos.test.js`   | Contrato REST y GraphQL, caché sin peticiones duplicadas, error no cacheado                                        |
| `src/context/planReducer.test.js`  | Todas las acciones del reducer y el cálculo del progreso                                                           |
| `src/context/PlanContext.test.jsx` | Persistencia, almacenamiento corrupto o lleno, uso fuera del Provider                                              |
| `src/hooks/useRecurso.test.jsx`    | Estados de carga/error, reintento, descarte de respuestas obsoletas                                                |
| `src/components/ui/ui.test.jsx`    | Componentes reutilizables                                                                                          |
| `src/utils/formato.test.js`        | Formato de minutos, descanso, números y fechas                                                                     |
| `tests/integracion/*.test.jsx`     | Flujos con interacción real (`user-event`): filtros, errores con reintento, agregar al plan, registrar sesión, 404 |

Los errores del servidor se simulan por prueba con `server.use(...)` y `{ once: true }`, así también se verifica que **Reintentar** recupere los datos.

### End-to-end (Cypress)

| Spec                          | Flujo del usuario                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------- |
| `01-navegacion.cy.js`         | Recorrer el sitio desde el menú; página 404 y retorno                                             |
| `02-listado-y-filtros.cy.js`  | Ver el catálogo; filtrar por categoría, nivel y texto; limpiar filtros                            |
| `03-detalle.cy.js`            | Abrir un entrenamiento y revisar ejercicios y calorías; id inexistente                            |
| `04-plan-y-seguimiento.cy.js` | Agregar al plan, registrar sesiones, ver el progreso, recargar (persistencia), quitar y reiniciar |

Las pruebas E2E se ejecutan contra el **build de producción** (`vite preview`), con el backend mock activo.

---

## Uso

Requisitos: **Node.js 20+**.

```bash
npm install
npm run dev            # desarrollo → http://localhost:5173
npm test               # pruebas unitarias
npm run test:coverage  # pruebas + reporte de cobertura (coverage/lcov-report/index.html)
npm run lint           # ESLint
npm run format:check   # Prettier
npm run e2e            # build + servidor + Cypress en modo headless
npm run cy:open        # Cypress interactivo (con `npm run build && npm run preview` en otra terminal)
npm run quality        # todo lo anterior en secuencia
npm run deploy         # publica en la rama gh-pages
```

Luego, en GitHub: **Settings → Pages → Deploy from a branch → `gh-pages` / root**.

## Pauta de evaluación: dónde revisar cada criterio

| #   | Criterio                                   | Evidencia                                                                                                                                |
| --- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Construcción y funcionamiento del frontend | REST: `api/entrenamientos.js` + `pages/Entrenamientos.jsx` · GraphQL: `pages/DetalleEntrenamiento.jsx` · seguimiento: `pages/MiPlan.jsx` |
| 2   | Jest                                       | `jest.config.cjs`, `babel.config.cjs`, 65 pruebas en 11 suites                                                                           |
| 3   | React Testing Library                      | `tests/integracion/*` (flujos con `user-event`, consultas por rol accesible)                                                             |
| 4   | Cobertura ≥ 70 % (90 % para CL)            | 100 % / 100 % / 100 % (Stmts / Funcs / Lines), umbral de 90 % configurado                                                                |
| 5   | Cypress configurado                        | `cypress.config.js`, `cypress/support/e2e.js`, script `npm run e2e`, job en CI                                                           |
| 6   | ≥ 4 pruebas E2E                            | 8 pruebas en 4 specs que cubren los flujos principales                                                                                   |

## Tecnologías

React 19 · React Router 7 · Tailwind CSS 4 · Vite 6 · MSW 2 · GraphQL · Jest 29 · React Testing Library · Cypress 14 · ESLint 9 (react, hooks, jsx-a11y, jest, cypress) · Prettier · GitHub Actions
