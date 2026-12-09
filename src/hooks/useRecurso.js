import { useCallback, useEffect, useState } from 'react'

/**
 * Carga asíncrona con estados explícitos: cargando → datos | error.
 * - `reintentar()` vuelve a ejecutar la petición (respuesta alternativa ante fallos).
 * - Si el componente se desmonta o cambia la clave antes de responder, la
 *   respuesta antigua se descarta (evita estados inconsistentes).
 */
export function useRecurso(cargar, clave) {
  const [estado, setEstado] = useState({ datos: null, error: null, cargando: true })
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true
    setEstado((e) => ({ ...e, error: null, cargando: true }))
    cargar()
      .then((datos) => vigente && setEstado({ datos, error: null, cargando: false }))
      .catch((error) => vigente && setEstado({ datos: null, error, cargando: false }))
    return () => {
      vigente = false
    }
    // `cargar` se identifica por `clave`; así no se repite la petición en cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave, intento])

  const reintentar = useCallback(() => setIntento((n) => n + 1), [])
  return { ...estado, reintentar }
}
