import type { ComponentPropsWithoutRef, ReactNode, Ref } from 'react'

/** HTML text tags this atom can render. */
export const typographyVariants = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'span',
] as const

export type TypographyVariant = (typeof typographyVariants)[number]

/**
 * Keys match the global tokens in index.css:
 * text-primary #1d1d1d, text-secondary #919191, text-muted #e3e3e3,
 * text-accent #433A30, text-strong #171717, text-inverse #eaeaea,
 * text-faint #cccccc, text-white #fff, text-black #000.
 */
export const typographyColors = [
  'text-primary',
  'text-secondary',
  'text-muted',
  'text-accent',
  'text-strong',
  'text-inverse',
  'text-faint',
  'text-white',
  'text-black',
] as const

export type TypographyColor = (typeof typographyColors)[number]

type TypographyOwnProps = {
  children: ReactNode
  /** HTML text tag to render. Defaults to p. */
  variant?: TypographyVariant
  /** Font size in rem. Overrides the size that belongs to the tag. */
  size?: number
  /** Global text token from index.css. Defaults to text-primary. */
  color?: TypographyColor
}

type TextTagProps = Omit<
  ComponentPropsWithoutRef<'p'>,
  keyof TypographyOwnProps | 'color'
>

/** Typography props plus the shared attributes of the HTML text tags. */
export type TypographyType = TypographyOwnProps &
  TextTagProps & {
    ref?: Ref<HTMLElement>
  }
