import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import BadgeCategoria from './BadgeCategoria.jsx'
import BadgeNivel from './BadgeNivel.jsx'
import Boton from './Boton.jsx'
import Cargando from './Cargando.jsx'
import MensajeError from './MensajeError.jsx'

describe('componentes de UI', () => {
  test('Boton se renderiza como botón o como enlace según `to`', async () => {
    const alHacerClic = jest.fn()
    render(
      <MemoryRouter>
        <Boton onClick={alHacerClic}>Guardar</Boton>
        <Boton to="/mi-plan">Ir</Boton>
      </MemoryRouter>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))
    expect(alHacerClic).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('link', { name: 'Ir' })).toHaveAttribute('href', '/mi-plan')
  })

  test('BadgeCategoria usa un estilo neutro para categorías desconocidas', () => {
    render(<BadgeCategoria categoria="Natación" />)
    expect(screen.getByText('Natación')).toHaveClass('bg-tinta-100')
  })

  test('BadgeNivel muestra el nivel', () => {
    render(<BadgeNivel nivel="Avanzado" />)
    expect(screen.getByText('Avanzado')).toBeInTheDocument()
  })

  test('Cargando anuncia el estado a lectores de pantalla', () => {
    render(<Cargando texto="Cargando datos…" variante="lista" filas={1} />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando datos…')
  })

  test('MensajeError sin onReintentar no muestra el botón y usa un mensaje genérico', () => {
    render(<MensajeError />)
    expect(screen.getByRole('alert')).toHaveTextContent('Ocurrió un error inesperado.')
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
  })
})
