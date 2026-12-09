import { Link, NavLink } from 'react-router-dom'
import { usePlan } from '../../context/PlanContext.jsx'

const ENLACES = [
  { to: '/', texto: 'Inicio', end: true },
  { to: '/entrenamientos', texto: 'Entrenamientos' },
  { to: '/mi-plan', texto: 'Mi plan' },
]

export default function Navbar() {
  const { plan } = usePlan()
  const clase = ({ isActive }) =>
    `relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm sm:px-3 font-medium transition-colors ${
      isActive ? 'bg-white/10 text-white' : 'text-tinta-200 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-30 bg-tinta-900/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link
          to="/"
          aria-label="Pulso, inicio"
          className="flex items-center gap-2 font-display text-lg font-bold text-white"
        >
          <span
            className="grid h-8 w-8 place-items-center rounded-lg bg-lima-400 text-tinta-900"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h4l2-6 4 12 2-6h6" />
            </svg>
          </span>
          <span className="hidden sm:inline">Pulso</span>
        </Link>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-1">
            {ENLACES.map((e) => (
              <li key={e.to}>
                <NavLink to={e.to} end={e.end} className={clase}>
                  {e.texto}
                  {e.to === '/mi-plan' && plan.length > 0 && (
                    <span
                      className="ml-1.5 rounded-full bg-lima-400 px-1.5 text-xs font-bold text-tinta-900"
                      aria-label={`${plan.length} en el plan`}
                    >
                      {plan.length}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
