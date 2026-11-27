import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from 'react'

/** Visual styles taken from the NTE homepage buttons. */
export const buttonVariants = [
  'primary',
  'secondary',
  'tertiary',
  'cleanPrimary',
  'cleanSecondary',
  'disabled',
  'navIcons',
  'menuButton',
  'mobileCTA',
] as const

export type ButtonVariant = (typeof buttonVariants)[number]

/** Icons the nav and menu buttons can show. */
export const buttonIcons = ['cart', 'menu', 'close'] as const

export type ButtonIcon = (typeof buttonIcons)[number]

/** Forces a breakpoint. Omit it and the button follows the viewport. */
export const buttonLayouts = ['desktop', 'mobile'] as const

export type ButtonLayout = (typeof buttonLayouts)[number]

type ButtonOwnProps = {
  children?: ReactNode
  /** cart, menu, or close. Menu buttons show close while active. */
  icon?: ButtonIcon
  /** primary: PC CTA. secondary: other platforms. tertiary: more intel. cleanPrimary: header. cleanSecondary: email form. disabled: coming soon. navIcons: header icon. menuButton: round menu icon. mobileCTA: pink mobile download. */
  variant?: ButtonVariant
  /**
   * Line under the label. Primary and secondary default to the game script.
   * Pass an empty string to hide it.
   */
  caption?: ReactNode
  /** When set, the control renders as a link, matching the PC download anchor. */
  href?: string
  /** Header icon buttons. Active uses the pink frame; inactive stays dark. */
  active?: boolean
  /** desktop: from 769px. mobile: up to 768px. */
  layout?: ButtonLayout
}

type ButtonNativeProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement> &
    AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof ButtonOwnProps | 'onClick' | 'type'
>

/** Button props plus the shared attributes of button and anchor. */
export type ButtonType = ButtonOwnProps &
  ButtonNativeProps & {
    type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
    onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
  }
