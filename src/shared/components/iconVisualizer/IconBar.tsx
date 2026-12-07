import { motion, useReducedMotion } from "motion/react"
import * as React from "react"

import { cn } from "@/lib/utils"

const componentThemeClassName =
  "[--color-background:#ffffff] [--color-foreground:#171715] [--color-muted:#f1f0ec] [--color-muted-foreground:#68665f] [--color-accent:#e8e6df] [--color-accent-foreground:#171715] [--color-ring:rgba(23,23,21,0.28)]"

const ICON_CELL_PX = 36
const EXPAND_DURATION = 0.62
const COLLAPSE_DURATION = 0.48
const FLUID_EASE = [0.16, 1, 0.3, 1] as const

type IconBarContextValue = {
  selectedValue: string | null
  setSelectedValue: (value: string) => void
}

const IconBarContext = React.createContext<IconBarContextValue | null>(null)

function useIconBarContext(componentName: string) {
  const context = React.useContext(IconBarContext)

  if (!context) {
    throw new Error(`${componentName} must be used within IconBar.`)
  }

  return context
}

type IconBarProps = {
  "aria-label"?: string
  className?: string
  children?: React.ReactNode
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  value?: string | null
}

function IconBar({
  "aria-label": ariaLabel = "Tecnologias do projeto",
  className,
  children,
  defaultValue,
  onValueChange,
  value: valueProp,
}: IconBarProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<string | null>(
    defaultValue ?? null
  )
  const isControlled = valueProp !== undefined
  const selectedValue = isControlled ? (valueProp ?? null) : uncontrolledValue

  const setSelectedValue = React.useCallback(
    (nextValue: string) => {
      const resolved = selectedValue === nextValue ? null : nextValue

      if (!isControlled) {
        setUncontrolledValue(resolved)
      }
      onValueChange?.(resolved)
    },
    [isControlled, onValueChange, selectedValue]
  )

  const contextValue = React.useMemo(
    () => ({ selectedValue, setSelectedValue }),
    [selectedValue, setSelectedValue]
  )

  return (
    <IconBarContext.Provider value={contextValue}>
      <div
        aria-label={ariaLabel}
        className={cn(
          componentThemeClassName,
          "flex flex-wrap items-center gap-2",
          className
        )}
        role="group"
      >
        {children}
      </div>
    </IconBarContext.Provider>
  )
}
IconBar.displayName = "IconBar"

type IconBarItemProps = Omit<
  React.ComponentPropsWithoutRef<typeof motion.button>,
  "children" | "aria-expanded" | "aria-label" | "aria-pressed"
> & {
  icon: React.ReactNode
  label: string
  value?: string
}

const IconBarItem = React.forwardRef<HTMLButtonElement, IconBarItemProps>(
  (
    {
      className,
      disabled = false,
      icon,
      label,
      onBlur: onBlurProp,
      onClick,
      onFocus: onFocusProp,
      value,
      ...buttonProps
    },
    ref
  ) => {
    const { selectedValue, setSelectedValue } = useIconBarContext("IconBarItem")
    const itemValue = value ?? label
    const [hoverPreview, setHoverPreview] = React.useState(false)
    const measureRef = React.useRef<HTMLSpanElement>(null)
    const [labelWidth, setLabelWidth] = React.useState(0)
    const reduceMotion = useReducedMotion()

    const isSelected = !disabled && selectedValue === itemValue
    const expanded = !disabled && (isSelected || hoverPreview)

    React.useLayoutEffect(() => {
      const node = measureRef.current
      if (!node) return

      const measure = () => {
        setLabelWidth(Math.ceil(node.getBoundingClientRect().width))
      }

      measure()

      const observer = new ResizeObserver(measure)
      observer.observe(node)

      const fonts = document.fonts
      if (fonts?.ready) {
        fonts.ready.then(measure).catch(() => undefined)
      }

      return () => observer.disconnect()
    }, [])

    const widthTransition = reduceMotion
      ? { duration: 0 }
      : {
          duration: expanded ? EXPAND_DURATION : COLLAPSE_DURATION,
          ease: FLUID_EASE,
        }

    const showLabel = expanded && labelWidth > 0

    return (
      <motion.button
        {...buttonProps}
        aria-expanded={showLabel}
        aria-label={label}
        aria-pressed={isSelected}
        className={cn(
          "relative inline-flex h-9 shrink-0 items-center overflow-hidden rounded-xl bg-muted text-muted-foreground outline-none",
          "transition-[background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "hover:bg-accent/60 hover:text-foreground",
          "disabled:pointer-events-none disabled:opacity-50",
          isSelected && "bg-accent text-foreground",
          className
        )}
        disabled={disabled}
        onBlur={(event) => {
          setHoverPreview(false)
          onBlurProp?.(event)
        }}
        onClick={(event) => {
          if (disabled) return

          const willDeselect = isSelected
          setSelectedValue(itemValue)

          if (willDeselect) {
            setHoverPreview(false)
            event.currentTarget.blur()
          }

          onClick?.(event)
        }}
        onFocus={(event) => {
          onFocusProp?.(event)
          if (disabled || event.defaultPrevented) return
          if (event.currentTarget.matches(":focus-visible")) {
            setHoverPreview(true)
          }
        }}
        onHoverEnd={() => {
          if (!disabled) setHoverPreview(false)
        }}
        onHoverStart={() => {
          if (!disabled) setHoverPreview(true)
        }}
        ref={ref}
        type="button"
      >
        <span className="flex size-9 shrink-0 items-center justify-center [&_svg]:size-[18px] [&_svg]:shrink-0">
          {icon}
        </span>

        <motion.div
          animate={{ width: showLabel ? labelWidth : 0 }}
          className="overflow-hidden"
          initial={false}
          transition={widthTransition}
        >
          <span className="block whitespace-nowrap pr-3 font-medium text-[14px] tracking-[-0.01em]">
            {label}
          </span>
        </motion.div>

        <span
          aria-hidden
          className="pointer-events-none absolute top-0 whitespace-nowrap pr-3 font-medium text-[14px] tracking-[-0.01em] opacity-0"
          ref={measureRef}
          style={{ left: ICON_CELL_PX }}
        >
          {label}
        </span>
      </motion.button>
    )
  }
)
IconBarItem.displayName = "IconBarItem"

export { IconBar, IconBarItem }
export type { IconBarItemProps, IconBarProps }
