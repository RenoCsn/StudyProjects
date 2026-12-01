import type { Ref, SVGProps } from 'react'

import type { IconName } from '../../Components/Atoms/Icon/icons'
import type { TypographyColor } from './TypographyType'

type IconOwnProps = {
  /** File name from src/Components/Atoms/Icon/icons, without .svg. */
  name: IconName
  /** Width and height in pixels. Defaults to 24. width and height override it. */
  size?: number
  /** Global text token from index.css. The mark paints with currentColor. */
  color?: TypographyColor
  /** Accessible name. Without a name, the icon is hidden from assistive tech. */
  title?: string
}

type IconSvgProps = Omit<
  SVGProps<SVGSVGElement>,
  keyof IconOwnProps | 'color' | 'children' | 'ref'
>

/** Icon props plus the attributes of an svg element. */
export type IconType = IconOwnProps &
  IconSvgProps & {
    ref?: Ref<SVGSVGElement>
  }
