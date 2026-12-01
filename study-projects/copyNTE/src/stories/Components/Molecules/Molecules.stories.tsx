import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../../LayerOverview'

const meta = {
  title: 'Molecules',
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
    title: 'Molecules',
    summary:
      'A molecule is a few atoms with one job. It imports atoms only. It does not own a homepage block, and it does not import an organism, a template, or a page.',
    items: [
      {
        name: 'DownloadActions',
        detail: 'PC download and other platforms.',
      },
      {
        name: 'HeaderActions',
        detail: 'Login, language, music, share, countdown, and menu.',
      },
      {
        name: 'EmailForm',
        detail: 'Email field and subscribe button.',
      },
      {
        name: 'SlideControls',
        detail: 'Dots for the carousels.',
      },
      {
        name: 'FooterLinks',
        detail: 'Policy and support links.',
      },
      {
        name: 'CookieActions',
        detail: 'Customize, accept, and reject.',
      },
    ],
    folder: 'src/Components/Molecules/{Name}',
  },
}
