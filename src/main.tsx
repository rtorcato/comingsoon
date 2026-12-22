import { createRoot } from 'react-dom/client'
import { site } from '../site.config'
import { App } from './App'
import './styles.css'

createRoot(document.querySelector('#root') as HTMLElement).render(<App config={site} />)
