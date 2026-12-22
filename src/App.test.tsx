import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { site } from '../site.config'
import { App } from './App'

it('renders the name from the config', () => {
	expect(renderToStaticMarkup(<App name={site.name} />)).toBe(
		renderToStaticMarkup(<h1>{site.name}</h1>)
	)
})
