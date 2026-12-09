const PUNTOS = { Principiante: 1, Intermedio: 2, Avanzado: 3 }

/** Nivel de dificultad representado con 1 a 3 barras. */
export default function BadgeNivel({ nivel }) {
  const activos = PUNTOS[nivel] ?? 0
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-tinta-500">
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`w-1 rounded-sm ${n <= activos ? 'bg-tinta-900' : 'bg-tinta-200'}`}
            style={{ height: 4 + n * 3 }}
          />
        ))}
      </span>
      {nivel}
    </span>
  )
}
