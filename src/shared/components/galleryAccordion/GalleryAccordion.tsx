import { useState } from 'react'

import './gallery-accordion.css'

export type GalleryAccordionItem = {
	src: string
	alt: string
	caption?: string
}

type GalleryAccordionProps = {
	items: readonly GalleryAccordionItem[]
}

export function GalleryAccordion({ items }: GalleryAccordionProps) {
	const [activeIndex, setActiveIndex] = useState(0)

	return (
		<div className="gallery-accordion" role="group" aria-label="Galeria de imagens">
			{items.map(({ src, alt, caption }, index) => (
				<button
					key={src}
					type="button"
					className="gallery-accordion__item"
					data-active={activeIndex === index}
					aria-label={caption ? `${caption}: ${alt}` : alt}
					aria-pressed={activeIndex === index}
					onClick={() => setActiveIndex(index)}
					onFocus={() => setActiveIndex(index)}
					onMouseEnter={() => setActiveIndex(index)}
				>
					<img src={src} alt="" loading="lazy" />
					{caption && <span className="gallery-accordion__caption">{caption}</span>}
				</button>
			))}
		</div>
	)
}
