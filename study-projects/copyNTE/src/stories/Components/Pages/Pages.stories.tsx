import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../../LayerOverview'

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
      'A page is a template filled with the homepage content. The app renders this. Markup snapshots of the full page come after it is built.',
    items: [
      {
        name: 'Home',
        detail: 'English homepage at /en/.',
      },
    ],
    folder: 'src/Components/Pages/{Name}',
  },
}
