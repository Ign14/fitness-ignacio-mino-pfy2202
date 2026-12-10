import { usePlan } from '../context/PlanContext.jsx'
import { formatearMinutos, formatearNumero } from '../utils/formato.js'
import Boton from '../components/ui/Boton.jsx'
import Estadistica from '../components/ui/Estadistica.jsx'

const PASOS = [
  { n: '01', titulo: 'Explora', texto: 'Catálogo de entrenamientos por categoría, nivel y duración.' },
  { n: '02', titulo: 'Planifica', texto: 'Agrega a tu plan las sesiones que quieres hacer esta semana.' },
  { n: '03', titulo: 'Registra', texto: 'Marca cada sesión completada y mira cómo crece tu progreso.' },
]

export default function Inicio() {
  const { resumen, plan } = usePlan()

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-tinta-900 px-6 py-12 text-white sm:px-10 sm:py-16">
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lima-400/20 blur-3xl"
          aria-hidden="true"
        />
        <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-lima-400">
          Seguimiento de entrenamientos
        </p>
        <h1 className="relative mt-4 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Entrena con un plan. Mide cada sesión.
        </h1>
        <p className="relative mt-4 max-w-xl text-tinta-200">
          Elige entrenamientos de cardio, fuerza, HIIT, movilidad o core, revisa cada ejercicio y lleva el
          registro de tu progreso.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <Boton variante="acento" tamano="lg" to="/entrenamientos">
            Ver entrenamientos
          </Boton>
          <Boton variante="secundario" tamano="lg" to="/mi-plan">
            Mi plan{plan.length ? ` (${plan.length})` : ''}
          </Boton>
        </div>
      </section>

      <section aria-label="Tu progreso" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Estadistica etiqueta="Sesiones completadas" valor={resumen.sesiones} />
        <Estadistica etiqueta="Últimos 7 días" valor={resumen.sesionesSemana} unidad="sesiones" />
        <Estadistica etiqueta="Tiempo total" valor={formatearMinutos(resumen.minutos)} />
        <Estadistica etiqueta="Calorías quemadas" valor={formatearNumero(resumen.calorias)} unidad="kcal" />
      </section>

      <section aria-label="Cómo funciona" className="mt-10 grid gap-4 sm:grid-cols-3">
        {PASOS.map((p) => (
          <div key={p.n} className="rounded-2xl border border-tinta-200 p-6">
            <p className="font-display text-sm font-bold text-tinta-500">{p.n}</p>
            <h2 className="mt-2 font-display text-lg font-semibold">{p.titulo}</h2>
            <p className="mt-1 text-sm text-tinta-500">{p.texto}</p>
          </div>
        ))}
      </section>
    </>
  )
}
