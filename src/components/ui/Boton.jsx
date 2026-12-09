import { Link } from 'react-router-dom'

const VARIANTES = {
  primario: 'bg-tinta-900 text-white hover:bg-tinta-700',
  acento: 'bg-lima-400 text-tinta-900 hover:bg-lima-300',
  secundario: 'bg-white text-tinta-900 ring-1 ring-inset ring-tinta-200 hover:bg-tinta-50',
  peligro: 'bg-white text-red-700 ring-1 ring-inset ring-red-200 hover:bg-red-50',
  fantasma: 'text-tinta-700 hover:bg-tinta-100',
}

const TAMANOS = { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-sm', lg: 'h-12 px-6 text-base' }

/** Botón del sistema de diseño. Con `to` se renderiza como enlace de React Router. */
export default function Boton({
  variante = 'primario',
  tamano = 'md',
  to,
  className = '',
  type = 'button',
  ...props
}) {
  const clases = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta-900
    disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${TAMANOS[tamano]} ${className}`
  if (to) return <Link to={to} className={clases} {...props} />
  return <button type={type} className={clases} {...props} />
}
