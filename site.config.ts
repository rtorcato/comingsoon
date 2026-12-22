/** The only file a new project needs to edit. */
export interface SiteConfig {
	/** Project name: the page heading and the browser tab title. */
	name: string
	/** One line under the name. Also the page's meta description. */
	tagline: string
	/** Accent colour as a hex value, e.g. `#4f46e5`. */
	accentColor: `#${string}`
	/** Where visitors can reach you. */
	contact: {
		/** The link text. */
		label: string
		/** An `https://` or `mailto:` link. */
		href: `https://${string}` | `mailto:${string}`
	}
}

export const site: SiteConfig = {
	name: 'Project Name',
	tagline: 'Something new is on the way.',
	accentColor: '#4f46e5',
	contact: {
		label: 'Contact us',
		href: 'https://example.com/contact',
	},
}
