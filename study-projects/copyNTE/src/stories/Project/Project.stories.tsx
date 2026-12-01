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
      'Copy of the NTE homepage. Atoms and molecules are the design system. Organisms, templates, and the page sit outside that tree. Each piece is a CSS module, a type file, a story, and an MDX doc. Tests are added with the piece they cover.',
    items: [
      {
        name: 'Design system',
        detail:
          'src/Components/Atoms/{Name} and src/Components/Molecules/{Name}. Atoms import nothing above them. Molecules import atoms only.',
      },
      {
        name: 'Product',
        detail:
          'src/Organisms/{Name} is one homepage block. src/Templates/{Name} places the organisms. src/Pages/{Name} fills a template with copy and images. App renders the page.',
      },
      {
        name: 'Component files',
        detail: '{Name}/index.tsx exports {Name}Component, plus {Name}.module.css',
      },
      {
        name: 'Types',
        detail: 'src/Utils/Types/{Name}Type.ts',
      },
      {
        name: 'Story',
        detail:
          'src/stories/{same folders}/{Name}/{Name}.stories.tsx and {Name}.mdx. Register the MDX in .storybook/main.ts.',
      },
      {
        name: 'Unit',
        detail: 'Vitest. {Name}.unit.test.ts next to the component, for logic with no DOM.',
      },
      {
        name: 'Component tests',
        detail:
          'Vitest. {Name}.component.test.tsx next to the component, plus the Storybook play function.',
      },
      {
        name: 'Visual',
        detail: 'Playwright screenshots of each story, in e2e/visual/.',
      },
      {
        name: 'End to end',
        detail: 'Playwright flows in e2e/. Config is playwright.config.ts at the app root.',
      },
    ],
    folder: 'src/Components/{Atoms,Molecules}, src/Organisms, src/Templates, src/Pages',
  },
}
