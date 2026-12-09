/** Indicador de carga: esqueletos con la forma del contenido + texto accesible. */
export default function Cargando({ texto = 'Cargando…', filas = 3, variante = 'grilla' }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{texto}</span>
      <p className="mb-4 flex items-center gap-2 text-sm text-tinta-500" aria-hidden="true">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-tinta-200 border-t-tinta-900" />
        {texto}
      </p>
      <div
        className={variante === 'grilla' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-3'}
        aria-hidden="true"
      >
        {Array.from({ length: filas }, (_, i) => (
          <div key={i} className="h-36 animate-pulse rounded-2xl bg-tinta-100" />
        ))}
      </div>
    </div>
  )
}
