import { expect, fn } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { IconComponent } from '../../../../Components/Atoms/Icon/index'
import {
  iconNames,
  iconSources,
  type IconName,
} from '../../../../Components/Atoms/Icon/icons'
import { TypographyComponent } from '../../../../Components/Atoms/Typography/index'
import {
  typographyColors,
  type TypographyColor,
} from '../../../../Utils/Types/TypographyType'
import { IconCatalog } from './IconCatalog'
import catalogStyles from './IconCatalog.module.css'

const onIconClick = fn()

const seen = { current: null as SVGSVGElement | null }

const toneHex: Record<TypographyColor, string> = {
  'text-primary': '#1d1d1d',
  'text-secondary': '#919191',
  'text-muted': '#e3e3e3',
  'text-accent': '#433A30',
  'text-strong': '#171717',
  'text-inverse': '#eaeaea',
  'text-faint': '#cccccc',
  'text-white': '#fff',
  'text-black': '#000',
}

const darkTones = new Set<TypographyColor>([
  'text-muted',
  'text-inverse',
  'text-faint',
  'text-white',
])

const hexToRgb = (hex: string) => {
  let value = hex.slice(1)
  if (value.length === 3) {
    value = value
      .split('')
      .map((channel) => `${channel}${channel}`)
      .join('')
  }
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  return `rgb(${r},${g},${b})`
}

const rgb = (color: string) => color.replace(/\s/g, '')

const swatchStyle = (color: TypographyColor) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  background: darkTones.has(color) ? '#171717' : 'transparent',
  padding: 8,
})

const sizes = [16, 24, 32, 48, 64]

const meta = {
  title: 'Atoms/Icon',
  component: IconComponent,
  args: {
    name: 'discord',
    size: 32,
    color: 'text-primary',
  },
  argTypes: {
    name: {
      control: 'select',
      options: [...iconNames],
    },
    color: {
      control: 'select',
      options: [...typographyColors],
    },
    size: {
      control: { type: 'number', min: 8, max: 128, step: 1 },
    },
    strokeWidth: {
      control: { type: 'number', min: 0, max: 8, step: 0.05 },
    },
  },
  parameters: {
    layout: 'fullscreen',
    controls: {
      include: [
        'name',
        'size',
        'color',
        'title',
        'fill',
        'stroke',
        'strokeWidth',
        'strokeLinecap',
        'strokeLinejoin',
        'width',
        'height',
        'viewBox',
        'className',
      ],
    },
    docs: {
      description: {
        component:
          'Draws an svg from the icons folder. name is the file name. size sets the width and height in pixels. color selects a global text token. Other svg attributes are props. Every story includes a responsive list of every icon.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className={catalogStyles.frame}>
        <Story />
        <IconCatalog />
      </div>
    ),
  ],
} satisfies Meta<typeof IconComponent>

export default meta

type Story = StoryObj<typeof meta>

type StoryContext = Parameters<NonNullable<Story['play']>>[0]

const playCatalog = async ({ canvas, canvasElement }: StoryContext) => {
  const list = await canvas.findByRole('list', { name: 'All icons' })
  const marks = [...list.querySelectorAll('[data-icon]')]
  await expect(marks.length).toBe(iconNames.length)
  await expect(getComputedStyle(list).display).toBe('grid')
  await expect(getComputedStyle(list).gridTemplateColumns.includes(' ')).toBe(
    true,
  )

  for (const name of iconNames) {
    const icon = list.querySelector(`[data-icon="${name}"]`)
    await expect(icon).toBeTruthy()
    await expect(icon?.querySelector('path')).toBeTruthy()
    await expect(getComputedStyle(icon as Element).width).toBe('32px')
    await expect(getComputedStyle(icon as Element).height).toBe('32px')
    await expect(rgb(getComputedStyle(icon as Element).color)).toBe(
      hexToRgb(toneHex['text-primary']),
    )
  }

  const discord = list.querySelector('[data-icon="discord"] path')
  const x = list.querySelector('[data-icon="x"] path')
  await expect(rgb(getComputedStyle(discord as Element).fill)).toBe(
    hexToRgb(toneHex['text-primary']),
  )
  await expect(rgb(getComputedStyle(x as Element).fill)).toBe(
    hexToRgb(toneHex['text-primary']),
  )

  const outside = [...canvasElement.querySelectorAll('[data-icon]')].filter(
    (icon) => !list.contains(icon),
  )
  await expect(outside.length).toBeGreaterThan(0)
}

const previewIcon = (context: StoryContext, name: string) => {
  const list = context.canvasElement.querySelector('[aria-label="All icons"]')
  return [...context.canvasElement.querySelectorAll(`[data-icon="${name}"]`)].find(
    (icon) => !list?.contains(icon),
  )
}

export const Default: Story = {
  play: async (context) => {
    await playCatalog(context)
    const preview = previewIcon(context, context.args.name)
    await expect(preview).toBeTruthy()
    await expect(getComputedStyle(preview as Element).width).toBe('32px')
    await expect(getComputedStyle(preview as Element).height).toBe('32px')
    await expect(rgb(getComputedStyle(preview as Element).color)).toBe(
      hexToRgb(toneHex['text-primary']),
    )
  },
}

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'size is the width and height in pixels. name from the controls picks the mark in every size. The list under the row is every icon.',
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'end' }}>
      {sizes.map((size) => (
        <div key={size} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <IconComponent
            data-testid={`icon-size-${size}`}
            name={args.name}
            size={size}
            color="text-primary"
          />
          <TypographyComponent variant="span" size={0.75} color="text-primary">
            {`${size}px`}
          </TypographyComponent>
        </div>
      ))}
    </div>
  ),
  play: async (context) => {
    await playCatalog(context)
    for (const size of sizes) {
      const icon = await context.canvas.findByTestId(`icon-size-${size}`)
      await expect(icon.getAttribute('data-icon')).toBe(context.args.name)
      await expect(getComputedStyle(icon).width).toBe(`${size}px`)
      await expect(getComputedStyle(icon).height).toBe(`${size}px`)
    }
  },
}

export const Colors: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each color reads a token from index.css. name from the controls picks the mark in every swatch. Light tokens sit on #171717 so they stay visible. The list under the swatches is every icon.',
      },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 12 }}>
      {typographyColors.map((color) => (
        <div key={color} style={swatchStyle(color)}>
          <IconComponent
            data-testid={`tone-${color}`}
            name={args.name}
            size={28}
            color={color}
          />
          <TypographyComponent color={color}>{color}</TypographyComponent>
        </div>
      ))}
    </div>
  ),
  play: async (context) => {
    await playCatalog(context)
    for (const color of typographyColors) {
      const icon = await context.canvas.findByTestId(`tone-${color}`)
      await expect(icon.getAttribute('data-icon')).toBe(context.args.name)
      await expect(rgb(getComputedStyle(icon).color)).toBe(hexToRgb(toneHex[color]))
    }
  },
}

export const Coverage: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Exercises every prop branch, the svg pass-through, and the icon list.',
      },
    },
  },
  render: (args) => (
    <div data-testid="icon-coverage" style={{ color: 'rgb(1, 2, 3)' }}>
      <IconComponent data-testid="icon-default" name={args.name} />
      <IconComponent
        data-testid="icon-full"
        name={args.name}
        size={40}
        color="text-accent"
        title="Tom & Jerry <tag>"
        className="is-custom"
        id="icon-full-id"
        style={{ letterSpacing: '0.2em', color: 'rgb(9, 9, 9)' }}
        onClick={onIconClick}
        ref={(element) => {
          seen.current = element
        }}
      />
      <IconComponent data-testid="icon-box" name={args.name} size={40} width={18} height={30} />
      <IconComponent data-testid="icon-width-text" name={args.name} width="3rem" height="2rem" />
      <IconComponent data-testid="icon-fill" name={args.name} fill="#ff0000" />
      <IconComponent data-testid="icon-stroke" name={args.name} stroke="#008000" />
      <IconComponent
        data-testid="icon-stroke-attrs"
        name={args.name}
        strokeWidth={4}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <IconComponent data-testid="icon-view" name={args.name} viewBox="0 0 10 10" />
      <IconComponent data-testid="icon-label" name={args.name} aria-label="Discord label" />
      <span id="icon-caption">Discord caption</span>
      <IconComponent
        data-testid="icon-labelledby"
        name={args.name}
        aria-labelledby="icon-caption"
      />
      <IconComponent
        data-testid="icon-role"
        name={args.name}
        title="Presented"
        role="presentation"
      />
      <IconComponent data-testid="icon-hidden" name={args.name} title="Hidden title" aria-hidden />
      <IconComponent data-testid="icon-shown" name={args.name} aria-hidden={false} />
      <IconComponent data-testid="icon-hidden-string" name={args.name} aria-hidden="true" />
      <IconComponent data-testid="icon-shown-string" name={args.name} aria-hidden="false" />
      <IconComponent data-testid="icon-focus" name={args.name} focusable="true" />
      <IconComponent
        data-testid="icon-style"
        name={args.name}
        style={{ color: 'rgb(4, 5, 6)', letterSpacing: '0.08em' }}
      />
      <IconComponent data-testid="icon-missing" name={'missing' as IconName} />
    </div>
  ),
  play: async (context) => {
    onIconClick.mockClear()
    await playCatalog(context)

    const { canvas, userEvent } = context
    const iconDefault = await canvas.findByTestId('icon-default')
    const iconFull = await canvas.findByTestId('icon-full')
    const iconBox = await canvas.findByTestId('icon-box')
    const iconWidthText = await canvas.findByTestId('icon-width-text')
    const iconFill = await canvas.findByTestId('icon-fill')
    const iconStroke = await canvas.findByTestId('icon-stroke')
    const iconStrokeAttrs = await canvas.findByTestId('icon-stroke-attrs')
    const iconView = await canvas.findByTestId('icon-view')
    const iconLabel = await canvas.findByTestId('icon-label')
    const iconLabelledBy = await canvas.findByTestId('icon-labelledby')
    const iconRole = await canvas.findByTestId('icon-role')
    const iconHidden = await canvas.findByTestId('icon-hidden')
    const iconShown = await canvas.findByTestId('icon-shown')
    const iconHiddenString = await canvas.findByTestId('icon-hidden-string')
    const iconShownString = await canvas.findByTestId('icon-shown-string')
    const iconFocus = await canvas.findByTestId('icon-focus')
    const iconStyle = await canvas.findByTestId('icon-style')

    await expect(canvas.queryByTestId('icon-missing')).toBeNull()

    await expect(iconDefault.getAttribute('data-icon')).toBe(context.args.name)
    await expect(getComputedStyle(iconDefault).width).toBe('24px')
    await expect(getComputedStyle(iconDefault).height).toBe('24px')
    await expect(rgb(getComputedStyle(iconDefault).color)).toBe('rgb(1,2,3)')
    await expect(iconDefault.getAttribute('aria-hidden')).toBe('true')
    await expect(iconDefault.getAttribute('role')).toBeNull()
    await expect(iconDefault.getAttribute('focusable')).toBe('false')
    await expect(iconDefault.querySelector('title')).toBeNull()
    await expect(iconDefault.getAttribute('viewBox')).toBe(
      iconSources[context.args.name].viewBox,
    )
    await expect(iconDefault.getAttribute('class')).not.toContain('is-custom')
    await expect(iconDefault.getAttribute('data-fill')).toBeNull()
    await expect(iconDefault.getAttribute('data-stroke')).toBeNull()
    await expect(iconDefault.getAttribute('data-stroke-width')).toBeNull()
    await expect(iconDefault.getAttribute('data-stroke-linecap')).toBeNull()
    await expect(iconDefault.getAttribute('data-stroke-linejoin')).toBeNull()
    await expect(rgb(getComputedStyle(iconDefault.querySelector('path') as Element).fill)).toBe(
      'rgb(1,2,3)',
    )

    await expect(getComputedStyle(iconFull).width).toBe('40px')
    await expect(getComputedStyle(iconFull).height).toBe('40px')
    await expect(rgb(getComputedStyle(iconFull).color)).toBe(hexToRgb(toneHex['text-accent']))
    await expect(iconFull.getAttribute('class')).toContain('is-custom')
    await expect(iconFull).toHaveAttribute('id', 'icon-full-id')
    await expect(iconFull.querySelector('title')?.textContent).toBe('Tom & Jerry <tag>')
    await expect(iconFull.innerHTML).toContain('Tom &amp; Jerry &lt;tag&gt;')
    await expect(iconFull.getAttribute('role')).toBe('img')
    await expect(iconFull.getAttribute('aria-hidden')).toBe('false')
    await expect(iconFull.getAttribute('style')).toContain('letter-spacing')
    await expect(seen.current).toBe(iconFull)

    await userEvent.click(iconFull)
    await expect(onIconClick).toHaveBeenCalledTimes(1)

    await expect(getComputedStyle(iconBox).width).toBe('18px')
    await expect(getComputedStyle(iconBox).height).toBe('30px')

    await expect(getComputedStyle(iconWidthText).width).toBe('48px')
    await expect(getComputedStyle(iconWidthText).height).toBe('32px')

    await expect(iconFill.getAttribute('data-fill')).toBe('true')
    await expect(rgb(getComputedStyle(iconFill.querySelector('path') as Element).fill)).toBe(
      'rgb(255,0,0)',
    )

    await expect(iconStroke.getAttribute('data-stroke')).toBe('true')
    await expect(rgb(getComputedStyle(iconStroke.querySelector('path') as Element).stroke)).toBe(
      'rgb(0,128,0)',
    )

    await expect(iconStrokeAttrs.getAttribute('data-stroke-width')).toBe('true')
    await expect(iconStrokeAttrs.getAttribute('data-stroke-linecap')).toBe('true')
    await expect(iconStrokeAttrs.getAttribute('data-stroke-linejoin')).toBe('true')
    await expect(getComputedStyle(iconStrokeAttrs).getPropertyValue('--icon-stroke-width').trim()).toBe(
      '4',
    )
    await expect(getComputedStyle(iconStrokeAttrs.querySelector('path') as Element).strokeLinecap).toBe(
      'square',
    )
    await expect(getComputedStyle(iconStrokeAttrs.querySelector('path') as Element).strokeLinejoin).toBe(
      'miter',
    )
    await expect(
      Number.parseFloat(getComputedStyle(iconStrokeAttrs.querySelector('path') as Element).strokeWidth),
    ).toBeGreaterThan(3)

    await expect(iconView.getAttribute('viewBox')).toBe('0 0 10 10')

    await expect(iconLabel).toHaveAttribute('aria-label', 'Discord label')
    await expect(iconLabel.getAttribute('aria-hidden')).toBe('false')
    await expect(iconLabel.getAttribute('role')).toBe('img')
    await expect(iconLabel.querySelector('title')).toBeNull()

    await expect(iconLabelledBy).toHaveAttribute('aria-labelledby', 'icon-caption')
    await expect(iconLabelledBy.getAttribute('aria-hidden')).toBe('false')
    await expect(iconLabelledBy.getAttribute('role')).toBe('img')

    await expect(iconRole.getAttribute('role')).toBe('presentation')
    await expect(iconRole.getAttribute('aria-hidden')).toBe('false')
    await expect(iconRole.querySelector('title')?.textContent).toBe('Presented')

    await expect(iconHidden.getAttribute('aria-hidden')).toBe('true')
    await expect(iconHidden.querySelector('title')?.textContent).toBe('Hidden title')
    await expect(iconHidden.getAttribute('role')).toBe('img')

    await expect(iconShown.getAttribute('aria-hidden')).toBe('false')
    await expect(iconShown.getAttribute('role')).toBeNull()

    await expect(iconHiddenString.getAttribute('aria-hidden')).toBe('true')
    await expect(iconHiddenString.getAttribute('role')).toBeNull()

    await expect(iconShownString.getAttribute('aria-hidden')).toBe('false')
    await expect(iconShownString.getAttribute('role')).toBeNull()

    await expect(iconFocus.getAttribute('focusable')).toBe('true')

    await expect(rgb(getComputedStyle(iconStyle).color)).toBe('rgb(4,5,6)')
    await expect(iconStyle.getAttribute('style')).toContain('letter-spacing')
    await expect(getComputedStyle(iconStyle).width).toBe('24px')
  },
}
