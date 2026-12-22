/** The only file a new project needs to edit. */
export interface SiteConfig {
	/** Project name: the page heading and the browser tab title. */
	name: string
	/** One line under the name. Also the page's meta description. */
	tagline: string
	/** Accent colour as a hex value, e.g. `#4f46e5`. */
	accentColor: `#${string}`
	/** Where visitors can reach you: an `https://` or `mailto:` link. */
	contactUrl: `https://${string}` | `mailto:${string}`
}

export const site: SiteConfig = {
	name: 'Project Name',
	tagline: 'Something new is on the way.',
	accentColor: '#4f46e5',
	contactUrl: 'https://example.com/contact',
}
