import { Link } from 'react-router-dom'
import BadgeCategoria from '../ui/BadgeCategoria.jsx'
import BadgeNivel from '../ui/BadgeNivel.jsx'
import Boton from '../ui/Boton.jsx'
import { formatearMinutos } from '../../utils/formato.js'

export default function ItemPlan({ item, completadas, onQuitar }) {
  return (
    <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <Link to={`/entrenamientos/${item.id}`} className="font-display font-semibold hover:underline">
          {item.titulo}
        </Link>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-tinta-500">
          <BadgeCategoria categoria={item.categoria} />
          <span>⏱ {formatearMinutos(item.duracionMin)}</span>
          <BadgeNivel nivel={item.nivel} />
          <span>
            {completadas} {completadas === 1 ? 'sesión completada' : 'sesiones completadas'}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <Boton variante="secundario" tamano="sm" to={`/entrenamientos/${item.id}`}>
          Entrenar
        </Boton>
        <Boton
          variante="peligro"
          tamano="sm"
          onClick={onQuitar}
          aria-label={`Quitar ${item.titulo} del plan`}
        >
          Quitar
        </Boton>
      </div>
    </li>
  )
}
