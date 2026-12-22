import type { CSSProperties } from 'react'
import type { SiteConfig } from '../site.config'

export const App = ({ config }: { config: SiteConfig }) => {
	const { name, headline, tagline, accentColor, contact, image, credit } = config

	return (
		<div className="page" style={{ '--accent': accentColor } as CSSProperties}>
			<header className="name">{name}</header>
			<main className="content">
				<img className="picture" src={image.src} alt={image.alt} />
				<div className="text">
					<h1>{headline}</h1>
					<p>{tagline}</p>
					<a href={contact.href}>{contact.label}</a>
				</div>
			</main>
			{credit && (
				<footer className="credit">
					<a href={credit.href}>{credit.label}</a>
				</footer>
			)}
		</div>
	)
}
