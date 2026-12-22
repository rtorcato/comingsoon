import preset from '@rtorcato/repo-tooling/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, mergeConfig, type Plugin } from 'vite'
import { site } from './site.config'

// The tab title and description must be in the static HTML, so they are
// written from the config at build time rather than by the app.
const siteMeta = (): Plugin => ({
	name: 'site-meta',
	transformIndexHtml: () => [
		{ tag: 'title', children: site.name, injectTo: 'head' },
		{
			tag: 'meta',
			attrs: { name: 'description', content: site.tagline },
			injectTo: 'head',
		},
	],
})

export default mergeConfig(preset, defineConfig({ plugins: [react(), siteMeta()] }))
