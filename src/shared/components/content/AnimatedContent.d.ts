import type { HTMLAttributes, ReactElement } from 'react'

export interface AnimatedContentProps extends HTMLAttributes<HTMLDivElement> {
  distance?: number
  duration?: number
  ease?: string
  threshold?: number
  stagger?: number
  scrub?: 'in-view'
}

declare function AnimatedContent(props: AnimatedContentProps): ReactElement

export default AnimatedContent
