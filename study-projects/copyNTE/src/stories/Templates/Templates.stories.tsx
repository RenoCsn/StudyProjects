import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../LayerOverview'

const meta = {
  title: 'Templates',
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
    title: 'Templates',
    summary:
      'A template places the organisms on the page. It does not own the English copy or the final images, and it does not import a page.',
    items: [
      {
        name: 'Home',
        detail:
          'Header, hero, role showcase, feature carousel, city showcase, email subscribe, fixed bar, footer, and dialogs.',
      },
    ],
    folder: 'src/Templates/{Name}',
  },
}
