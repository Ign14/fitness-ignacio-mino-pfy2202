export default function Tarjeta({ as: Etiqueta = 'div', className = '', children, ...props }) {
  return (
    <Etiqueta className={`rounded-2xl bg-white shadow-sm ring-1 ring-tinta-200/70 ${className}`} {...props}>
      {children}
    </Etiqueta>
  )
}
