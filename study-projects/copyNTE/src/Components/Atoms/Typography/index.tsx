import type { CSSProperties, ElementType } from 'react'
import type {
  TypographyColor,
  TypographyType,
  TypographyVariant,
} from '../../../Utils/Types/TypographyType'
import styles from './Typography.module.css'

export const TypographyComponent = ({
  variant,
  size,
  color,
  className,
  style,
  children,
  ...props
}: TypographyType) => {
  // Keep this function out of the React compiler so coverage maps to these branches.
  'use no memo'
  let tag: TypographyVariant = 'p'
  if (variant) {
    tag = variant
  }

  let tone: TypographyColor = 'text-primary'
  if (color) {
    tone = color
  }

  const Tag = tag as ElementType
  let classes = `${styles.root} ${styles[tag]} ${styles[tone]}`
  if (className) {
    classes = `${classes} ${className}`
  }

  const nextStyle: CSSProperties = { ...style }
  if (size !== undefined) {
    nextStyle.fontSize = `${size}rem`
  }

  return (
    <Tag className={classes} style={nextStyle} {...props}>
      {children}
    </Tag>
  )
}
