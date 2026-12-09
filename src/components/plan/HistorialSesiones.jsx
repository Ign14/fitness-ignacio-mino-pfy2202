import BadgeCategoria from '../ui/BadgeCategoria.jsx'
import { formatearFecha, formatearMinutos, formatearNumero } from '../../utils/formato.js'

export default function HistorialSesiones({ sesiones, onEliminar }) {
  return (
    <ol className="divide-y divide-tinta-100" aria-label="Historial de sesiones">
      {sesiones.map((s) => (
        <li key={s.id} className="flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="truncate font-medium">{s.titulo}</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-tinta-500">
              <time dateTime={s.fecha}>{formatearFecha(s.fecha)}</time>
              <BadgeCategoria categoria={s.categoria} />
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-sm">
            <span className="tabular-nums text-tinta-500">{formatearMinutos(s.duracionMin)}</span>
            <span className="font-semibold tabular-nums">{formatearNumero(s.calorias)} kcal</span>
            <button
              type="button"
              onClick={() => onEliminar(s.id)}
              className="rounded-lg px-2 py-1 text-tinta-500 hover:bg-red-50 hover:text-red-700"
              aria-label={`Eliminar sesión de ${s.titulo}`}
            >
              ✕
            </button>
          </div>
        </li>
      ))}
    </ol>
  )
}
