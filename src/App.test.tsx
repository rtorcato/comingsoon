import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { type SiteConfig, site } from '../site.config'
import { App } from './App'

const config: SiteConfig = {
	name: 'Acme',
	headline: 'Launching soon',
	tagline: 'A better way.',
	accentColor: '#123456',
	contact: { label: 'Write to us', href: 'mailto:hello@example.com' },
	image: { src: 'hero.png', alt: 'The Acme app on a phone' },
	credit: { label: 'Made by Acme', href: 'https://example.com/acme' },
}

const render = (value: SiteConfig) => renderToStaticMarkup(<App config={value} />)

describe('App', () => {
	it('shows the name at the top and the headline as the only h1', () => {
		const html = render(config)
		expect(html).toContain('<header class="name">Acme</header>')
		expect(html.match(/<h1/g)).toHaveLength(1)
		expect(html).toContain('<h1>Launching soon</h1>')
	})

	it('shows the tagline, contact link and accent colour', () => {
		const html = render(config)
		expect(html).toContain('<p>A better way.</p>')
		expect(html).toContain('<a href="mailto:hello@example.com">Write to us</a>')
		expect(html).toContain('style="--accent:#123456"')
	})

	it('shows the picture with its alt text', () => {
		expect(render(config)).toContain('src="hero.png" alt="The Acme app on a phone"')
	})

	it('shows the credit link', () => {
		expect(render(config)).toContain('<a href="https://example.com/acme">Made by Acme</a>')
	})

	it('hides the credit line when it is unset', () => {
		const { credit, ...rest } = config
		expect(render(rest)).not.toContain('<footer')
	})

	it('renders the default config', () => {
		expect(render(site)).toContain(`<h1>${site.headline}</h1>`)
	})
})
