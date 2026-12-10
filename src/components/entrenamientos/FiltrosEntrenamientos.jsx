import { ESTILO_CATEGORIA } from '../ui/BadgeCategoria.jsx'

export const TODAS = 'Todas'

/**
 * Filtros controlados: búsqueda por texto, categoría y nivel.
 * Las opciones de categoría y nivel llegan desde la respuesta de la API.
 */
export default function FiltrosEntrenamientos({
  busqueda,
  categoria,
  nivel,
  categorias,
  niveles,
  onCambiar,
}) {
  const chip = (activa) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ring-inset transition-colors ${
      activa
        ? 'bg-tinta-900 text-white ring-tinta-900'
        : 'bg-white text-tinta-700 ring-tinta-200 hover:bg-tinta-100'
    }`

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Buscar entrenamiento</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => onCambiar({ busqueda: e.target.value })}
            placeholder="Buscar por nombre…"
            className="h-11 w-full rounded-xl border-0 bg-white px-4 text-sm ring-1 ring-inset ring-tinta-200 placeholder:text-tinta-500 focus:ring-2 focus:ring-tinta-900"
          />
        </label>
        <label className="sm:w-52">
          <span className="sr-only">Nivel</span>
          <select
            value={nivel}
            onChange={(e) => onCambiar({ nivel: e.target.value })}
            className="h-11 w-full rounded-xl border-0 bg-white px-3 text-sm ring-1 ring-inset ring-tinta-200 focus:ring-2 focus:ring-tinta-900"
            aria-label="Filtrar por nivel"
          >
            <option value={TODAS}>Todos los niveles</option>
            {niveles.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        role="group"
        aria-label="Filtrar por categoría"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {[TODAS, ...categorias].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === categoria}
            onClick={() => onCambiar({ categoria: c })}
            className={chip(c === categoria)}
          >
            {c !== TODAS && <span aria-hidden="true">{ESTILO_CATEGORIA[c]?.icono ?? '•'}</span>}
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
