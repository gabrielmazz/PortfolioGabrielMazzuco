import type { CSSProperties, ReactElement } from 'react'

export type AeroShardsProps = {
	shardColor?: string
	accentColor?: string
	backgroundColor?: string
	lightMode?: boolean
	placement?: 'full' | 'left' | 'right' | 'center'
	material?: 'glass' | 'chrome'
	markers?: 'plus' | 'dots' | 'none'
	count?: number
	shardSize?: number
	spread?: number
	twist?: number
	billow?: number
	speed?: number
	scale?: number
	depthOfField?: number
	glow?: number
	grain?: number
	vignette?: number
	intro?: boolean
	mouseInteraction?: boolean
	mouseStrength?: number
	pulseOnClick?: boolean
	holdToGather?: boolean
	parallax?: number
	paused?: boolean
	dpr?: number
	className?: string
	style?: CSSProperties
	onError?: (error: Error) => void
}

declare function AeroShards(props: AeroShardsProps): ReactElement

export default AeroShards
