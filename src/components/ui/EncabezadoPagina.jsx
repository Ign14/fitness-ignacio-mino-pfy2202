export default function EncabezadoPagina({ antetitulo, titulo, descripcion, children }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {antetitulo && (
          <p className="text-xs font-semibold uppercase tracking-widest text-tinta-500">{antetitulo}</p>
        )}
        <h1 className="font-display text-3xl font-bold tracking-tight text-tinta-900 sm:text-4xl">
          {titulo}
        </h1>
        {descripcion && <p className="mt-2 max-w-2xl text-tinta-500">{descripcion}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </header>
  )
}
