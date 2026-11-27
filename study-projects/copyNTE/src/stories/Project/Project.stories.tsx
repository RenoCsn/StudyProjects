import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../LayerOverview'

const meta = {
  title: 'Project',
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
    title: 'Project',
    summary:
      'Copy of the NTE homepage. Each piece is a CSS module, a type file, and a story. Stories are grouped by atomic design. Tests are added with the piece they cover. Page snapshots wait until the page is built.',
    items: [
      {
        name: 'Component files',
        detail:
          'src/Components/{Layer}/{Name}/index.tsx and {Name}.module.css',
      },
      {
        name: 'Types',
        detail: 'src/Utils/Type/{Name}Type.ts',
      },
      {
        name: 'Story',
        detail:
          'src/stories/Components/{Layer}/{Name}/{Name}.stories.tsx — title {Layer}/{Name}',
      },
      {
        name: 'Unit',
        detail: 'Vitest. Colocated *.unit.test.ts for logic with no DOM.',
      },
      {
        name: 'Component tests',
        detail:
          'Vitest. Colocated *.component.test.tsx, plus the Storybook play function.',
      },
      {
        name: 'Visual',
        detail: 'Playwright screenshots of each story.',
      },
      {
        name: 'End to end',
        detail: 'Playwright specs in e2e/.',
      },
      {
        name: 'Snapshot',
        detail: 'Markup snapshots after the homepage is assembled.',
      },
    ],
    folder: 'src/Components/{Atoms,Molecules,Organisms,Templates,Pages}',
  },
}
