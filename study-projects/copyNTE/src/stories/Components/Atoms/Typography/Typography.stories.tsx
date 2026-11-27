import { expect, fn } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { TypographyComponent } from '../../../../Components/Atoms/Typography/index'
import {
  typographyColors,
  typographyVariants,
  type TypographyColor,
  type TypographyVariant,
} from '../../../../Utils/Types/TypographyType'

const onTextClick = fn()

const variantSize: Record<TypographyVariant, number> = {
  h1: 3.5,
  h2: 2.5,
  h3: 2,
  h4: 1.5,
  h5: 1.25,
  h6: 1,
  p: 1,
  span: 1,
}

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
  background: darkTones.has(color) ? '#171717' : 'transparent',
  padding: 8,
})

const meta = {
  title: 'Atoms/Typography',
  component: TypographyComponent,
  args: {
    children: 'Neverness to Everness',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [...typographyVariants],
    },
    color: {
      control: 'select',
      options: [...typographyColors],
    },
    size: {
      control: { type: 'number', min: 0.75, max: 6, step: 0.125 },
    },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Renders an HTML text tag. variant is the tag. size is a number in rem and overrides the tag default. color selects a global text token from index.css. Every other prop is passed through to the tag.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#ffffff', padding: 32 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TypographyComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each variant is the HTML tag. Headings use the display face. Paragraph and span use the body face. Sizes below are the defaults, in rem.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {typographyVariants.map((variant) => (
        <TypographyComponent key={variant} variant={variant}>
          {`${variant} · ${variantSize[variant]}rem`}
        </TypographyComponent>
      ))}
    </div>
  ),
}

export const Colors: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each color reads a token from index.css. Light tokens sit on #171717 so they stay visible.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {typographyColors.map((color) => (
        <div key={color} style={swatchStyle(color)}>
          <TypographyComponent color={color}>
            {`${color} · ${toneHex[color]}`}
          </TypographyComponent>
        </div>
      ))}
    </div>
  ),
}

export const Size: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'size is a number. The component writes it as rem and that value replaces the tag default.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <TypographyComponent variant="h1" size={2}>
        Heading at 2rem
      </TypographyComponent>
      <TypographyComponent size={1.25}>Body at 1.25rem</TypographyComponent>
    </div>
  ),
}

const seen = { current: null as HTMLElement | null }

export const Coverage: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Exercises every tag, every text token, the rem override, className, style, ref, and the remaining text-tag attributes.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <TypographyComponent data-testid="type-default">Default copy</TypographyComponent>
      {typographyVariants.map((variant) => (
        <TypographyComponent
          key={variant}
          data-testid={`type-${variant}`}
          variant={variant}
        >
          {variant}
        </TypographyComponent>
      ))}
      {typographyColors.map((color) => (
        <div key={color} style={swatchStyle(color)}>
          <TypographyComponent data-testid={`tone-${color}`} color={color}>
            {color}
          </TypographyComponent>
        </div>
      ))}
      <TypographyComponent
        data-testid="type-sized"
        variant="h1"
        size={2}
        color="text-strong"
        className="is-custom"
        id="type-sized-id"
        title="Sized title"
        lang="en"
        style={{ letterSpacing: '0.2em' }}
        onClick={onTextClick}
        ref={(element) => {
          seen.current = element
        }}
      >
        Sized heading
      </TypographyComponent>
      <TypographyComponent data-testid="type-styled" style={{ letterSpacing: '0.08em' }}>
        Styled copy
      </TypographyComponent>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onTextClick.mockClear()

    const rootFont = Number.parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    )
    const rootStyle = getComputedStyle(document.documentElement)

    for (const color of typographyColors) {
      const token = rootStyle.getPropertyValue(`--${color}`).trim().toLowerCase()
      await expect(token).toBe(toneHex[color].toLowerCase())
    }

    const defaults = await canvas.findByTestId('type-default')
    await expect(defaults.tagName).toBe('P')
    await expect(rgb(getComputedStyle(defaults).color)).toBe(
      hexToRgb(toneHex['text-primary']),
    )
    await expect(Number.parseFloat(getComputedStyle(defaults).fontSize)).toBeCloseTo(
      rootFont * variantSize.p,
      2,
    )
    await expect(getComputedStyle(defaults).fontFamily).toContain('Bahnschrift')
    await expect(defaults.className.includes('is-custom')).toBe(false)

    for (const variant of typographyVariants) {
      const element = await canvas.findByTestId(`type-${variant}`)
      await expect(element.tagName).toBe(variant.toUpperCase())
      await expect(Number.parseFloat(getComputedStyle(element).fontSize)).toBeCloseTo(
        rootFont * variantSize[variant],
        2,
      )
      const family = getComputedStyle(element).fontFamily
      if (variant === 'p' || variant === 'span') {
        await expect(family).toContain('Bahnschrift')
        await expect(getComputedStyle(element).fontWeight).toBe('400')
      } else {
        await expect(family).toContain('HY NTE')
        await expect(getComputedStyle(element).fontWeight).toBe('500')
      }
    }

    for (const color of typographyColors) {
      const element = await canvas.findByTestId(`tone-${color}`)
      await expect(rgb(getComputedStyle(element).color)).toBe(hexToRgb(toneHex[color]))
    }

    const sized = await canvas.findByTestId('type-sized')
    await expect(sized.tagName).toBe('H1')
    await expect(Number.parseFloat(getComputedStyle(sized).fontSize)).toBeCloseTo(
      rootFont * 2,
      2,
    )
    await expect(rgb(getComputedStyle(sized).color)).toBe(hexToRgb(toneHex['text-strong']))
    await expect(sized.className.includes('is-custom')).toBe(true)
    await expect(sized).toHaveAttribute('id', 'type-sized-id')
    await expect(sized).toHaveAttribute('title', 'Sized title')
    await expect(sized).toHaveAttribute('lang', 'en')
    await expect(getComputedStyle(sized).letterSpacing).not.toBe('normal')
    await expect(seen.current).toBe(sized)

    const styled = await canvas.findByTestId('type-styled')
    await expect(Number.parseFloat(getComputedStyle(styled).fontSize)).toBeCloseTo(
      rootFont * 1,
      2,
    )
    await expect(getComputedStyle(styled).letterSpacing).not.toBe('normal')

    await userEvent.click(sized)
    await expect(onTextClick).toHaveBeenCalledTimes(1)
  },
}
