import type { ButtonType, ButtonVariant } from '../../../Utils/Types/ButtonType'
import type { TypographyVariant } from '../../../Utils/Types/TypographyType'
import type { ReactNode } from 'react'
import { ButtonGlyph, buttonLabel } from './icons'
import { TypographyComponent } from '../Typography/index'
import gameScript from './game-script.svg?raw'
import styles from './Button.module.css'

export const ButtonComponent = ({
  variant,
  caption,
  href,
  icon,
  children,
  className,
  active,
  layout,
  disabled,
  ...props
}: ButtonType) => {
  // Keep this function out of the React compiler so coverage maps to these branches.
  'use no memo'
  let kind: ButtonVariant = 'primary'
  if (variant) {
    kind = variant
  }

  let classes = `${styles.button} ${styles[kind]}`
  if (active) {
    classes = `${classes} ${styles.active}`
  }
  if (layout === 'mobile') {
    classes = `${classes} ${styles.mobile}`
  } else if (layout === 'desktop') {
    classes = `${classes} ${styles.desktop}`
  }
  if (className) {
    classes = `${classes} ${className}`
  }

  let isDisabled = false
  if (disabled || kind === 'disabled') {
    isDisabled = true
  }

  const showScript =
    caption === undefined &&
    !isDisabled &&
    (kind === 'primary' || kind === 'secondary')

  let labelVariant: TypographyVariant = 'h6'
  if (kind === 'cleanSecondary' || kind === 'navIcons' || kind === 'menuButton') {
    labelVariant = 'span'
  }

  let graphic: ReactNode = buttonLabel(children)
  if (kind === 'menuButton' && active) {
    graphic = <ButtonGlyph name='close' />
  } else if (icon) {
    graphic = <ButtonGlyph name={icon} />
  }

  const content = (
    <>
      <TypographyComponent className={styles.label} variant={labelVariant}>
        {graphic}
      </TypographyComponent>
      {showScript ? (
        <span
          className={styles.script}
          data-caption='script'
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: gameScript }}
        />
      ) : caption ? (
        <TypographyComponent className={styles.caption} variant='span'>
          {caption}
        </TypographyComponent>
      ) : null}
    </>
  )

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} type='button' disabled={isDisabled} {...props}>
      {content}
    </button>
  )
}
