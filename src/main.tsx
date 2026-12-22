import { createRoot } from 'react-dom/client'
import { site } from '../site.config'
import { App } from './App'

createRoot(document.querySelector('#root') as HTMLElement).render(<App name={site.name} />)
