import type { Meta, StoryObj } from '@storybook/react-vite'

import { LayerOverview } from '../LayerOverview'

const meta = {
  title: 'Organisms',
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
    title: 'Organisms',
    summary:
      'One block of the homepage. An organism composes molecules and atoms. It sits outside the design system, and copy and images arrive as props.',
    items: [
      {
        name: 'Header',
        detail: 'Logo entry points plus the header actions.',
      },
      {
        name: 'Hero',
        detail: 'Logo, slogan, and download actions.',
      },
      {
        name: 'RoleShowcase',
        detail: 'Character slider.',
      },
      {
        name: 'FeatureCarousel',
        detail:
          'City Logistics, Tycoon’s Deck, Full Tank Ahead, Hunter’s Crucible, and Fishing Frenzy.',
      },
      {
        name: 'CityShowcase',
        detail: 'City slides.',
      },
      {
        name: 'EmailSubscribe',
        detail: 'Subscribe block under the city section.',
      },
      {
        name: 'FixedBar',
        detail: 'Bottom bar with the download link.',
      },
      {
        name: 'Footer',
        detail: 'Links, ratings, platform marks, and copyright.',
      },
      {
        name: 'CookieBanner',
        detail: 'First cookie notice.',
      },
      {
        name: 'CookieSettings',
        detail: 'Cookie preference dialog.',
      },
      {
        name: 'Dialog',
        detail: 'Shared popup for download, login, register, and age gates.',
      },
    ],
    folder: 'src/Organisms/{Name}',
  },
}
