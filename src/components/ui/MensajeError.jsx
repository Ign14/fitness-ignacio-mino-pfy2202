import Boton from './Boton.jsx'

/** Error recuperable: explica qué pasó y ofrece reintentar y una salida alternativa. */
export default function MensajeError({
  titulo = 'No pudimos cargar la información',
  error,
  onReintentar,
  children,
}) {
  return (
    <div role="alert" className="rounded-2xl bg-red-50 p-6 ring-1 ring-inset ring-red-200">
      <h2 className="font-display text-lg font-semibold text-red-900">{titulo}</h2>
      <p className="mt-1 text-sm text-red-800">{error?.message ?? 'Ocurrió un error inesperado.'}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {onReintentar && <Boton onClick={onReintentar}>Reintentar</Boton>}
        {children}
      </div>
    </div>
  )
}
