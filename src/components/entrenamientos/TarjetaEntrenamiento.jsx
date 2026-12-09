import { Link } from 'react-router-dom'
import BadgeCategoria from '../ui/BadgeCategoria.jsx'
import BadgeNivel from '../ui/BadgeNivel.jsx'
import { formatearMinutos } from '../../utils/formato.js'

export default function TarjetaEntrenamiento({ entrenamiento, enPlan = false }) {
  const { id, titulo, duracionMin, categoria, nivel, resumen } = entrenamiento
  return (
    <li>
      <Link
        to={`/entrenamientos/${id}`}
        data-testid="tarjeta-entrenamiento"
        className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-tinta-200/70 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-tinta-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta-900"
      >
        <div className="flex items-center justify-between gap-2">
          <BadgeCategoria categoria={categoria} />
          {enPlan && (
            <span className="rounded-full bg-lima-400 px-2 py-0.5 text-xs font-bold text-tinta-900">
              En tu plan
            </span>
          )}
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:underline">
          {titulo}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-tinta-500">{resumen}</p>
        <div className="mt-4 flex items-center justify-between border-t border-tinta-100 pt-3 text-sm">
          <span className="font-semibold tabular-nums">⏱ {formatearMinutos(duracionMin)}</span>
          <BadgeNivel nivel={nivel} />
        </div>
      </Link>
    </li>
  )
}
