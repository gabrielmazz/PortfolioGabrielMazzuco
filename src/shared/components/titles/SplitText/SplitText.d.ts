import type { CSSProperties, ElementType, ReactElement } from 'react'

export interface SplitTextProps {
	text: string
	fontFamily?: string
	className?: string
	delay?: number
	duration?: number
	ease?: string
	splitType?: string
	from?: Record<string, string | number>
	to?: Record<string, string | number>
	threshold?: number
	rootMargin?: string
	textAlign?: CSSProperties['textAlign']
	tag?: ElementType
	staggerFrom?: string
	mask?: boolean
	effect?: 'rise' | 'fade' | 'blur' | 'flip' | 'pop' | 'skew' | 'wave'
	trigger?: 'view' | 'load' | 'hover' | 'click'
	loop?: boolean
	loopDelay?: number
	hoverEffect?: 'none' | 'lift' | 'wave'
	color?: string
	accentColor?: string
	onLetterAnimationComplete?: () => void
}

declare function SplitText(props: SplitTextProps): ReactElement

export default SplitText
