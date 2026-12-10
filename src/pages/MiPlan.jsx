import { usePlan } from '../context/PlanContext.jsx'
import { formatearMinutos, formatearNumero } from '../utils/formato.js'
import HistorialSesiones from '../components/plan/HistorialSesiones.jsx'
import ItemPlan from '../components/plan/ItemPlan.jsx'
import Boton from '../components/ui/Boton.jsx'
import EncabezadoPagina from '../components/ui/EncabezadoPagina.jsx'
import Estadistica from '../components/ui/Estadistica.jsx'
import EstadoVacio from '../components/ui/EstadoVacio.jsx'
import Tarjeta from '../components/ui/Tarjeta.jsx'

export default function MiPlan() {
  const { plan, sesiones, resumen, quitarDelPlan, eliminarSesion, reiniciar } = usePlan()
  const vacio = plan.length === 0 && sesiones.length === 0

  const confirmarReinicio = () => {
    if (window.confirm('¿Borrar tu plan y todo el historial de sesiones? Esta acción no se puede deshacer.'))
      reiniciar()
  }

  return (
    <>
      <EncabezadoPagina
        antetitulo="Seguimiento"
        titulo="Mi plan"
        descripcion="Tus entrenamientos elegidos y el registro de cada sesión completada."
      >
        {!vacio && (
          <Boton variante="peligro" onClick={confirmarReinicio}>
            Reiniciar progreso
          </Boton>
        )}
      </EncabezadoPagina>

      {vacio ? (
        <EstadoVacio
          icono="📋"
          titulo="Tu plan está vacío"
          descripcion="Explora el catálogo, agrega entrenamientos a tu plan y registra cada sesión que completes."
        >
          <Boton to="/entrenamientos">Explorar entrenamientos</Boton>
        </EstadoVacio>
      ) : (
        <>
          <section aria-label="Progreso" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Estadistica etiqueta="Sesiones" valor={resumen.sesiones} oscura />
            <Estadistica etiqueta="Últimos 7 días" valor={resumen.sesionesSemana} unidad="sesiones" />
            <Estadistica etiqueta="Tiempo entrenado" valor={formatearMinutos(resumen.minutos)} />
            <Estadistica etiqueta="Calorías" valor={formatearNumero(resumen.calorias)} unidad="kcal" />
          </section>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section aria-labelledby="titulo-plan">
              <h2 id="titulo-plan" className="mb-3 font-display text-xl font-semibold">
                Entrenamientos en mi plan ({plan.length})
              </h2>
              <Tarjeta>
                {plan.length ? (
                  <ul className="divide-y divide-tinta-100">
                    {plan.map((item) => (
                      <ItemPlan
                        key={item.id}
                        item={item}
                        completadas={sesiones.filter((s) => s.entrenamientoId === item.id).length}
                        onQuitar={() => quitarDelPlan(item.id)}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="p-6 text-sm text-tinta-500">Aún no agregas entrenamientos a tu plan.</p>
                )}
              </Tarjeta>
            </section>

            <section aria-labelledby="titulo-historial">
              <h2 id="titulo-historial" className="mb-3 font-display text-xl font-semibold">
                Historial de sesiones ({sesiones.length})
              </h2>
              <Tarjeta>
                {sesiones.length ? (
                  <HistorialSesiones sesiones={sesiones} onEliminar={eliminarSesion} />
                ) : (
                  <p className="p-6 text-sm text-tinta-500">Todavía no registras sesiones completadas.</p>
                )}
              </Tarjeta>
            </section>
          </div>
        </>
      )}
    </>
  )
}
