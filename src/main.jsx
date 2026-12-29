import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { pageFromPath } from './pages.js'

// Oude links zoals /#/contact blijven werken
const oldLink = window.location.hash.match(/^#(\/.*)$/)
if (oldLink) window.history.replaceState(null, '', oldLink[1])

const root = document.getElementById('root')
const page = pageFromPath(window.location.pathname)
const app = (
  <StrictMode>
    <App initialPage={page} />
  </StrictMode>
)

// Na de build staat de pagina al in de HTML; dan neemt React die over
if (root.dataset.page === page) hydrateRoot(root, app)
else createRoot(root).render(app)
