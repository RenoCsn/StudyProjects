import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../LayerOverview'

const meta = {
  title: 'Pages',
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
    title: 'Pages',
    summary:
      'A page fills a template with the English copy and images. It is outside the atom and molecule tree. The app renders this page.',
    items: [
      {
        name: 'Home',
        detail: 'English homepage at /en/.',
      },
    ],
    folder: 'src/Pages/{Name}',
  },
}
