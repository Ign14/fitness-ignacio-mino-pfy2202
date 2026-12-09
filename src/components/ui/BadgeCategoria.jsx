export const ESTILO_CATEGORIA = {
  Cardio: { clase: 'bg-rose-50 text-rose-700 ring-rose-600/20', icono: '🏃' },
  Fuerza: { clase: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20', icono: '🏋️' },
  HIIT: { clase: 'bg-amber-50 text-amber-800 ring-amber-600/20', icono: '⚡' },
  Movilidad: { clase: 'bg-teal-50 text-teal-700 ring-teal-600/20', icono: '🧘' },
  Core: { clase: 'bg-violet-50 text-violet-700 ring-violet-600/20', icono: '🎯' },
}

const POR_DEFECTO = { clase: 'bg-tinta-100 text-tinta-700 ring-tinta-500/20', icono: '•' }

export default function BadgeCategoria({ categoria }) {
  const { clase, icono } = ESTILO_CATEGORIA[categoria] ?? POR_DEFECTO
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${clase}`}
    >
      <span aria-hidden="true">{icono}</span>
      {categoria}
    </span>
  )
}
