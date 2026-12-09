import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { PlanProvider } from './context/PlanContext.jsx'
import './index.css'

// El backend mock (MSW) corre en un Service Worker: se inicia antes de
// renderizar para que ninguna petición escape a la red real.
async function iniciarBackendMock() {
  const { worker } = await import('./mocks/browser.js')
  return worker.start({
    serviceWorker: { url: './mockServiceWorker.js' },
    onUnhandledRequest: 'bypass',
    quiet: true,
  })
}

iniciarBackendMock().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <HashRouter>
        <PlanProvider>
          <App />
        </PlanProvider>
      </HashRouter>
    </StrictMode>,
  )
})
