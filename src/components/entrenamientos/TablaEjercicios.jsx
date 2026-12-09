import { formatearDescanso } from '../../utils/formato.js'

/** Ejercicios del entrenamiento (dato obtenido por GraphQL). */
export default function TablaEjercicios({ ejercicios }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-tinta-200/70">
      <table className="min-w-full text-sm">
        <caption className="sr-only">Ejercicios del entrenamiento</caption>
        <thead className="bg-tinta-50 text-left text-xs font-semibold uppercase tracking-wide text-tinta-500">
          <tr>
            <th scope="col" className="px-4 py-3">
              #
            </th>
            <th scope="col" className="px-4 py-3">
              Ejercicio
            </th>
            <th scope="col" className="px-4 py-3 text-center">
              Series
            </th>
            <th scope="col" className="px-4 py-3">
              Repeticiones
            </th>
            <th scope="col" className="px-4 py-3">
              Descanso
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Kcal
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-tinta-100">
          {ejercicios.map((e, i) => (
            <tr key={e.nombre}>
              <td className="px-4 py-3 font-display font-semibold text-tinta-500 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </td>
              <td className="px-4 py-3">
                <p className="font-medium text-tinta-900">{e.nombre}</p>
                <p className="text-xs text-tinta-500">{e.musculo}</p>
              </td>
              <td className="px-4 py-3 text-center tabular-nums">{e.series}</td>
              <td className="whitespace-nowrap px-4 py-3">{e.repeticiones}</td>
              <td className="whitespace-nowrap px-4 py-3 text-tinta-500">
                {formatearDescanso(e.descansoSeg)}
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums">{e.calorias * e.series}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
