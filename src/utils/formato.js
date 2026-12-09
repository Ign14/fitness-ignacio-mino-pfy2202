export const formatearMinutos = (min) => {
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

const fechaCorta = new Intl.DateTimeFormat('es-CL', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})
export const formatearFecha = (iso) => fechaCorta.format(new Date(iso))

export const formatearNumero = (n) => new Intl.NumberFormat('es-CL').format(n)

export const formatearDescanso = (seg) =>
  seg === 0 ? '—' : seg >= 60 && seg % 60 === 0 ? `${seg / 60} min` : `${seg} s`

/** Normaliza texto para búsquedas sin tildes ni mayúsculas. */
export const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
