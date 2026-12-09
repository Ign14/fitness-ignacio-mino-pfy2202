import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerDetalle } from '../api/entrenamientos.js'
import { useRecurso } from '../hooks/useRecurso.js'
import { usePlan } from '../context/PlanContext.jsx'
import { formatearMinutos, formatearNumero } from '../utils/formato.js'
import TablaEjercicios from '../components/entrenamientos/TablaEjercicios.jsx'
import BadgeCategoria from '../components/ui/BadgeCategoria.jsx'
import BadgeNivel from '../components/ui/BadgeNivel.jsx'
import Boton from '../components/ui/Boton.jsx'
import Cargando from '../components/ui/Cargando.jsx'
import Estadistica from '../components/ui/Estadistica.jsx'
import MensajeError from '../components/ui/MensajeError.jsx'

export default function DetalleEntrenamiento() {
  const { id } = useParams()
  const { datos: e, error, cargando, reintentar } = useRecurso(() => obtenerDetalle(id), id)
  const { estaEnPlan, agregarAlPlan, quitarDelPlan, registrarSesion, sesiones } = usePlan()
  const [aviso, setAviso] = useState(null)

  if (cargando) return <Cargando texto="Cargando detalle del entrenamiento…" filas={2} variante="lista" />
  if (error) {
    return (
      <MensajeError
        titulo="No pudimos cargar este entrenamiento"
        error={error}
        onReintentar={error.status === 404 ? undefined : reintentar}
      >
        <Boton variante="secundario" to="/entrenamientos">
          Ver todos los entrenamientos
        </Boton>
      </MensajeError>
    )
  }

  const enPlan = estaEnPlan(e.id)
  const completadas = sesiones.filter((s) => s.entrenamientoId === e.id).length
  const seriesTotales = e.ejercicios.reduce((t, x) => t + x.series, 0)

  const alternarPlan = () => {
    if (enPlan) {
      quitarDelPlan(e.id)
      setAviso('Quitaste este entrenamiento de tu plan.')
    } else {
      agregarAlPlan(e)
      setAviso('Agregado a tu plan.')
    }
  }

  const registrar = () => {
    registrarSesion(e)
    setAviso(`¡Sesión registrada! Sumaste ${formatearNumero(e.caloriasEstimadas)} kcal a tu progreso.`)
  }

  return (
    <article>
      <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-tinta-500">
        <Link to="/entrenamientos" className="hover:text-tinta-900 hover:underline">
          Entrenamientos
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-tinta-900">{e.titulo}</span>
      </nav>

      <header className="rounded-3xl bg-tinta-900 p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <BadgeCategoria categoria={e.categoria} />
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium">{e.nivel}</span>
          {enPlan && (
            <span className="rounded-full bg-lima-400 px-2.5 py-0.5 text-xs font-bold text-tinta-900">
              En tu plan
            </span>
          )}
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">{e.titulo}</h1>
        <p className="mt-2 max-w-2xl text-tinta-200">{e.resumen}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Boton variante="acento" tamano="lg" onClick={registrar}>
            ✓ Registrar sesión completada
          </Boton>
          <Boton variante="secundario" tamano="lg" onClick={alternarPlan}>
            {enPlan ? 'Quitar de mi plan' : '+ Agregar a mi plan'}
          </Boton>
        </div>
        {aviso && (
          <p role="status" className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            {aviso}{' '}
            <Link to="/mi-plan" className="font-semibold text-lima-400 underline">
              Ver mi plan
            </Link>
          </p>
        )}
      </header>

      <section aria-label="Resumen" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Estadistica etiqueta="Duración" valor={formatearMinutos(e.duracionMin)} />
        <Estadistica
          etiqueta="Calorías estimadas"
          valor={formatearNumero(e.caloriasEstimadas)}
          unidad="kcal"
        />
        <Estadistica etiqueta="Ejercicios" valor={e.ejercicios.length} unidad={`· ${seriesTotales} series`} />
        <Estadistica etiqueta="Veces completado" valor={completadas} oscura />
      </section>

      <section className="mt-8" aria-labelledby="titulo-ejercicios">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <h2 id="titulo-ejercicios" className="font-display text-xl font-semibold">
            Ejercicios
          </h2>
          <p className="flex flex-wrap items-center gap-2 text-sm text-tinta-500">
            Equipamiento:
            {e.equipamiento.map((eq) => (
              <span key={eq} className="rounded-md bg-white px-2 py-0.5 text-tinta-700 ring-1 ring-tinta-200">
                {eq}
              </span>
            ))}
          </p>
        </div>
        <TablaEjercicios ejercicios={e.ejercicios} />
        <p className="mt-3 flex items-center gap-2 text-xs text-tinta-500">
          <BadgeNivel nivel={e.nivel} /> · Las calorías son estimaciones generales; varían según peso, edad e
          intensidad.
        </p>
      </section>
    </article>
  )
}
