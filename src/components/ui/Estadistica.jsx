/** Indicador numérico. `oscura` destaca la métrica principal de una sección. */
export default function Estadistica({ etiqueta, valor, unidad, oscura = false }) {
  const fondo = oscura ? 'bg-tinta-900 text-white ring-tinta-900' : 'bg-white ring-tinta-200/70'
  return (
    <div className={`rounded-2xl p-5 shadow-sm ring-1 ${fondo}`}>
      <p className={`text-sm ${oscura ? 'text-tinta-200' : 'text-tinta-500'}`}>{etiqueta}</p>
      <p className="mt-1 font-display text-3xl font-bold tabular-nums">
        {valor}
        {unidad && (
          <span className={`ml-1 text-base font-medium ${oscura ? 'text-lima-400' : 'text-tinta-500'}`}>
            {unidad}
          </span>
        )}
      </p>
    </div>
  )
}
