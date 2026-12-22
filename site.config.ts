/** The only file a new project needs to edit. */
export interface SiteConfig {
	/** Project name: the line at the top of the page and the browser tab title. */
	name: string
	/** The page heading. */
	headline: string
	/** One line under the headline. Also the page's meta description. */
	tagline: string
	/** Link colour as a hex value, e.g. `#0062cc`. */
	accentColor: `#${string}`
	/** Where visitors can reach you. */
	contact: {
		/** The link text. */
		label: string
		/** An `https://` or `mailto:` link. */
		href: `https://${string}` | `mailto:${string}`
	}
	/** The picture beside the text. */
	image: {
		/** A file in `public/`, without a leading slash. */
		src: string
		/** What the picture shows, for people who can't see it. */
		alt: string
	}
	/** The small line at the bottom of the page. Leave it out to hide it. */
	credit?: {
		/** The link text. */
		label: string
		/** An `https://` or `mailto:` link. */
		href: `https://${string}` | `mailto:${string}`
	}
}

export const site: SiteConfig = {
	name: 'Project Name',
	headline: 'Our new app is launching soon!',
	tagline: 'Forget everything you know about the old way, the new way is coming.',
	accentColor: '#0062cc',
	contact: {
		label: 'Request beta access',
		href: 'https://example.com/contact',
	},
	image: {
		src: 'placeholder.svg',
		alt: 'Placeholder picture',
	},
	credit: {
		label: 'Made by Your Company',
		href: 'https://example.com',
	},
}
