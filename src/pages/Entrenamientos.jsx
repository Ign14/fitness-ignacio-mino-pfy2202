import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { listarEntrenamientos } from '../api/entrenamientos.js'
import { useRecurso } from '../hooks/useRecurso.js'
import { usePlan } from '../context/PlanContext.jsx'
import { normalizar } from '../utils/formato.js'
import FiltrosEntrenamientos, { TODAS } from '../components/entrenamientos/FiltrosEntrenamientos.jsx'
import TarjetaEntrenamiento from '../components/entrenamientos/TarjetaEntrenamiento.jsx'
import Boton from '../components/ui/Boton.jsx'
import Cargando from '../components/ui/Cargando.jsx'
import EncabezadoPagina from '../components/ui/EncabezadoPagina.jsx'
import EstadoVacio from '../components/ui/EstadoVacio.jsx'
import MensajeError from '../components/ui/MensajeError.jsx'

export default function Entrenamientos() {
  const { datos, error, cargando, reintentar } = useRecurso(listarEntrenamientos, 'lista')
  const { estaEnPlan } = usePlan()
  const [params, setParams] = useSearchParams()

  // Los filtros viven en la URL: se pueden compartir y el botón "atrás" los respeta.
  const filtros = {
    busqueda: params.get('q') ?? '',
    categoria: params.get('categoria') ?? TODAS,
    nivel: params.get('nivel') ?? TODAS,
  }

  const cambiarFiltro = (cambio) => {
    const siguiente = { ...filtros, ...cambio }
    const nuevos = {}
    if (siguiente.busqueda) nuevos.q = siguiente.busqueda
    if (siguiente.categoria !== TODAS) nuevos.categoria = siguiente.categoria
    if (siguiente.nivel !== TODAS) nuevos.nivel = siguiente.nivel
    setParams(nuevos, { replace: true })
  }

  // Lista derivada: la respuesta original de la API no se modifica.
  const visibles = useMemo(() => {
    if (!datos) return []
    const texto = normalizar(filtros.busqueda)
    return datos.filter(
      (e) =>
        (filtros.categoria === TODAS || e.categoria === filtros.categoria) &&
        (filtros.nivel === TODAS || e.nivel === filtros.nivel) &&
        (!texto || normalizar(e.titulo).includes(texto)),
    )
  }, [datos, filtros.busqueda, filtros.categoria, filtros.nivel])

  return (
    <>
      <EncabezadoPagina
        antetitulo="Catálogo"
        titulo="Entrenamientos"
        descripcion="Elige una sesión para ver sus ejercicios, repeticiones y calorías estimadas."
      />

      <FiltrosEntrenamientos {...filtros} onCambiar={cambiarFiltro} />

      <section className="mt-6" aria-label="Resultados">
        {cargando && <Cargando texto="Cargando entrenamientos…" filas={6} />}
        {error && <MensajeError error={error} onReintentar={reintentar} />}
        {datos && (
          <>
            <p className="mb-3 text-sm text-tinta-500" aria-live="polite">
              {visibles.length} de {datos.length} entrenamientos
            </p>
            {visibles.length ? (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibles.map((e) => (
                  <TarjetaEntrenamiento key={e.id} entrenamiento={e} enPlan={estaEnPlan(e.id)} />
                ))}
              </ul>
            ) : (
              <EstadoVacio
                icono="🔎"
                titulo="Sin resultados"
                descripcion="Ningún entrenamiento coincide con los filtros seleccionados."
              >
                <Boton variante="secundario" onClick={() => setParams({}, { replace: true })}>
                  Limpiar filtros
                </Boton>
              </EstadoVacio>
            )}
          </>
        )}
      </section>
    </>
  )
}
