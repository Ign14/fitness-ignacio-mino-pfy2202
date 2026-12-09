export default function EstadoVacio({ icono = '🗂️', titulo, descripcion, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-tinta-200 bg-white px-6 py-12 text-center">
      <div className="text-4xl" aria-hidden="true">
        {icono}
      </div>
      <h2 className="mt-3 font-display text-lg font-semibold text-tinta-900">{titulo}</h2>
      {descripcion && <p className="mx-auto mt-1 max-w-md text-sm text-tinta-500">{descripcion}</p>}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  )
}
