import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../../LayerOverview'

const meta = {
  title: 'Atoms',
  component: LayerOverview,
  parameters: {
    layout: 'padded',
    controls: { disable: true },
  },
} satisfies Meta<typeof LayerOverview>

export default meta

type Story = StoryObj<typeof meta>

export const Overview: Story = {
  args: {
    title: 'Atoms',
    summary:
      'Smallest pieces on the homepage. Button, Typography, and Icon are in place. Button text is set with Typography.',
    items: [
      {
        name: 'Button',
        detail: 'Primary, secondary, tertiary, clean, disabled, nav icons, menu, and mobile CTA. Text uses Typography.',
      },
      {
        name: 'Typography',
        detail: 'Titles and body copy. Tag, size in rem, and a text color token.',
      },
      {
        name: 'Icon',
        detail:
          'Marks from the icons folder. name is the svg file. Size, color, and the other svg attributes are props.',
      },
      {
        name: 'Logo',
        detail: 'Game logo.',
      },
      {
        name: 'Image',
        detail: 'Section art.',
      },
      {
        name: 'Input',
        detail: 'Email field.',
      },
      {
        name: 'Link',
        detail: 'Text links such as Privacy Policy and Customer Support.',
      },
    ],
    folder: 'src/Components/Atoms/{Name}',
  },
}
