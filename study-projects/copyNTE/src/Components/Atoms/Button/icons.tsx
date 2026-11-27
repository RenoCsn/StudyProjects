import type { ReactNode } from 'react'
import { GrCart } from 'react-icons/gr'
import type { ButtonIcon } from '../../../Utils/Types/ButtonType'

/** Storybook's object control turns a missing child into {}. Ignore that. */
export const buttonLabel = (children: ReactNode): ReactNode => {
  if (
    typeof children === 'object' &&
    children !== null &&
    !Array.isArray(children) &&
    !('$$typeof' in children)
  ) {
    return undefined
  }

  return children
}

export const ButtonGlyph = ({ name }: { name: ButtonIcon }) => {
  if (name === 'cart') {
    return <GrCart aria-hidden='true' />
  }

  if (name === 'menu') {
    return (
      <svg data-icon='menu' viewBox='0 0 24 24' aria-hidden='true'>
        <path
          fill='none'
          stroke='currentColor'
          strokeWidth='2.4'
          strokeLinecap='round'
          d='M5 7.5h14M5 12h14M5 16.5h14'
        />
      </svg>
    )
  }

  return (
    <svg data-icon='close' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        fill='none'
        stroke='currentColor'
        strokeWidth='2.6'
        strokeLinecap='round'
        d='M7 7l10 10M17 7L7 17'
      />
    </svg>
  )
}
