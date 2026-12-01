import { useId, type CSSProperties } from 'react'

import type { IconType } from '../../../Utils/Types/IconType'
import { escapeHtml, iconSources, scopeIds } from './icons'
import styles from './Icon.module.css'

type IconStyle = CSSProperties & {
  '--icon-fill'?: string
  '--icon-stroke'?: string
  '--icon-stroke-width'?: string | number
  '--icon-stroke-linecap'?: string
  '--icon-stroke-linejoin'?: string
}

export const IconComponent = ({
  name,
  size,
  color,
  title,
  className,
  style,
  width,
  height,
  fill,
  stroke,
  strokeWidth,
  strokeLinecap,
  strokeLinejoin,
  viewBox,
  role,
  focusable,
  ref,
  'aria-hidden': ariaHidden,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: IconType) => {
  // Keep this function out of the React compiler so coverage maps to these branches.
  'use no memo'
  const reactId = useId()
  const source = iconSources[name]

  if (!source) {
    return null
  }

  const prefix = reactId.replace(/:/g, '')
  let markup = scopeIds(source.body, prefix)
  if (title) {
    markup = `<title>${escapeHtml(title)}</title>${markup}`
  }

  let classes = styles.root
  if (className) {
    classes = `${classes} ${className}`
  }

  const nextStyle: IconStyle = { ...style }
  if (color) {
    nextStyle.color = `var(--${color})`
  }

  let markFill: 'true' | undefined
  if (fill !== undefined) {
    nextStyle['--icon-fill'] = fill
    markFill = 'true'
  }

  let markStroke: 'true' | undefined
  if (stroke !== undefined) {
    nextStyle['--icon-stroke'] = stroke
    markStroke = 'true'
  }

  let markStrokeWidth: 'true' | undefined
  if (strokeWidth !== undefined) {
    nextStyle['--icon-stroke-width'] = strokeWidth
    markStrokeWidth = 'true'
  }

  let markStrokeLinecap: 'true' | undefined
  if (strokeLinecap !== undefined) {
    nextStyle['--icon-stroke-linecap'] = strokeLinecap
    markStrokeLinecap = 'true'
  }

  let markStrokeLinejoin: 'true' | undefined
  if (strokeLinejoin !== undefined) {
    nextStyle['--icon-stroke-linejoin'] = strokeLinejoin
    markStrokeLinejoin = 'true'
  }

  let svgWidth: number | string = 24
  if (size !== undefined) {
    svgWidth = size
  }
  if (width !== undefined) {
    svgWidth = width
  }

  let svgHeight: number | string = 24
  if (size !== undefined) {
    svgHeight = size
  }
  if (height !== undefined) {
    svgHeight = height
  }

  if (typeof svgWidth === 'number') {
    nextStyle.width = `${svgWidth}px`
  } else {
    nextStyle.width = svgWidth
  }

  if (typeof svgHeight === 'number') {
    nextStyle.height = `${svgHeight}px`
  } else {
    nextStyle.height = svgHeight
  }

  let svgViewBox = source.viewBox
  if (viewBox !== undefined) {
    svgViewBox = viewBox
  }

  let labelled = false
  if (title) {
    labelled = true
  }
  if (ariaLabel) {
    labelled = true
  }
  if (ariaLabelledBy) {
    labelled = true
  }

  let svgRole = role
  if (!svgRole && labelled) {
    svgRole = 'img'
  }

  let hidden = true
  if (labelled) {
    hidden = false
  }
  if (ariaHidden !== undefined) {
    hidden = false
    if (ariaHidden === true) {
      hidden = true
    }
    if (ariaHidden === 'true') {
      hidden = true
    }
  }

  let svgFocusable = focusable
  if (svgFocusable === undefined) {
    svgFocusable = 'false'
  }

  let hiddenState: 'true' | 'false' = 'false'
  if (hidden) {
    hiddenState = 'true'
  }

  return (
    <svg
      {...props}
      ref={ref}
      className={classes}
      style={nextStyle}
      viewBox={svgViewBox}
      width={svgWidth}
      height={svgHeight}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      role={svgRole}
      aria-hidden={hiddenState}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      focusable={svgFocusable}
      data-icon={name}
      data-fill={markFill}
      data-stroke={markStroke}
      data-stroke-width={markStrokeWidth}
      data-stroke-linecap={markStrokeLinecap}
      data-stroke-linejoin={markStrokeLinejoin}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}
