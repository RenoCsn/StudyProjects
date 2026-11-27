import type { MouseEvent } from 'react'
import { expect, fn } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { ButtonComponent } from '../../../../Components/Atoms/Button/index'
import { buttonIcons, buttonVariants } from '../../../../Utils/Types/ButtonType'

const onDownloadClick = fn()
const onLinkClick = fn(
  (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event.preventDefault()
  },
)
const onDisabledClick = fn()
const onStoryClick = fn(
  (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event.preventDefault()
  },
)

const meta = {
  title: 'Atoms/Button',
  component: ButtonComponent,
  args: {
    children: 'DOWNLOAD FOR PC',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [...buttonVariants],
    },
    children: {
      control: 'text',
    },
    icon: {
      control: 'select',
      options: [...buttonIcons],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Homepage button. variant picks the frame. href renders a link. icon picks cart, menu, or close. layout forces desktop or mobile. Primary and secondary show the game script under the label unless caption is set.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          background:
            'radial-gradient(circle at 30% 20%, #2a1860 0%, #120818 55%, #07040f 100%)',
          padding: 32,
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ButtonComponent>

export default meta

type Story = StoryObj<typeof meta>

const playClick: NonNullable<Story['play']> = async ({
  canvas,
  userEvent,
  args,
}) => {
  const click = args.onClick as ReturnType<typeof fn> | undefined
  click?.mockClear()

  const control = await canvas.findByRole(args.href ? 'link' : 'button')
  await userEvent.click(control)

  if (args.disabled || args.variant === 'disabled') {
    await expect(click).not.toHaveBeenCalled()
    return
  }

  await expect(click).toHaveBeenCalledTimes(1)
}

const withClick = (story: Story): Story => ({
  ...story,
  args: {
    onClick: onStoryClick,
    ...story.args,
  },
  play: playClick,
})

export const Primary = withClick({})

export const Secondary = withClick({
  args: {
    children: 'OTHER PLATFORMS',
    variant: 'secondary',
  },
})

export const Tertiary = withClick({
  args: {
    children: 'MORE INTEL',
    variant: 'tertiary',
  },
})

export const CleanPrimary = withClick({
  args: {
    children: 'DOWNLOAD NOW',
    variant: 'cleanPrimary',
  },
})

export const CleanSecondary = withClick({
  args: {
    children: 'Subscribe',
    variant: 'cleanSecondary',
  },
})

export const Disabled = withClick({
  args: {
    children: 'COMING SOON',
    variant: 'disabled',
  },
})

export const NavIcons = withClick({
  args: {
    variant: 'navIcons',
    icon: 'cart',
    children: '',
    'aria-label': 'Shop',
  },
})

export const NavIconsActive = withClick({
  args: {
    variant: 'navIcons',
    icon: 'cart',
    active: true,
    children: '',
    'aria-label': 'Shop',
  },
})

export const Mobile = withClick({
  args: {
    layout: 'mobile',
  },
})

export const MobileCleanPrimary = withClick({
  args: {
    children: 'DOWNLOAD NOW',
    variant: 'cleanPrimary',
    layout: 'mobile',
  },
})

export const MobileCTA = withClick({
  args: {
    children: 'DOWNLOAD NOW',
    variant: 'mobileCTA',
  },
})

export const MobileNavIcons = withClick({
  args: {
    variant: 'navIcons',
    icon: 'cart',
    layout: 'mobile',
    children: '',
    'aria-label': 'Shop',
  },
})

export const MenuButton = withClick({
  args: {
    variant: 'menuButton',
    icon: 'menu',
    children: '',
    'aria-label': 'Menu',
  },
})

export const MenuButtonActive = withClick({
  args: {
    variant: 'menuButton',
    icon: 'menu',
    active: true,
    children: '',
    'aria-label': 'Menu',
  },
})

export const DownloadLink = withClick({
  args: {
    href: '#installer',
    onClick: onLinkClick,
  },
})

const rgb = (color: string) => color.replace(/\s/g, '')

const colorOf = (
  element: Element,
  property: 'backgroundColor' | 'borderColor' | 'color',
) => rgb(getComputedStyle(element)[property])

const waitForValue = async (read: () => string, expected: string) => {
  let last = read()
  const start = Date.now()

  while (last !== expected && Date.now() - start < 1000) {
    await new Promise((resolve) => setTimeout(resolve, 20))
    last = read()
  }

  await expect(last).toBe(expected)
}

export const Coverage: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Exercises every variant, the link and button renders, caption, className, hover colors, click, and disabled.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <ButtonComponent onClick={onDownloadClick}>
        DOWNLOAD FOR PC
      </ButtonComponent>
      <ButtonComponent variant='secondary'>OTHER PLATFORMS</ButtonComponent>
      <ButtonComponent variant='tertiary'>MORE INTEL</ButtonComponent>
      <ButtonComponent variant='cleanPrimary'>DOWNLOAD NOW</ButtonComponent>
      <ButtonComponent variant='cleanSecondary'>Subscribe</ButtonComponent>
      <ButtonComponent variant='primary' caption='CUSTOM'>
        LABELED
      </ButtonComponent>
      <ButtonComponent variant='primary' caption=''>
        PLAIN
      </ButtonComponent>
      <ButtonComponent variant='primary' className='is-custom'>
        CLASSED
      </ButtonComponent>
      <ButtonComponent href='#installer' onClick={onLinkClick}>
        INSTALLER
      </ButtonComponent>
      <ButtonComponent variant='disabled' onClick={onDisabledClick}>
        COMING SOON
      </ButtonComponent>
      <ButtonComponent disabled onClick={onDisabledClick}>
        LOCKED
      </ButtonComponent>
      <ButtonComponent variant='navIcons' icon='cart' aria-label='Shop' />
      <ButtonComponent
        variant='navIcons'
        icon='cart'
        active
        aria-label='Shop active'
      />
      <ButtonComponent layout='mobile'>MOBILE</ButtonComponent>
      <ButtonComponent layout='desktop'>DESKTOP</ButtonComponent>
      <ButtonComponent variant='cleanPrimary' layout='mobile'>
        PILL
      </ButtonComponent>
      <ButtonComponent variant='mobileCTA'>MOBILE CTA</ButtonComponent>
      <ButtonComponent
        variant='navIcons'
        icon='cart'
        layout='mobile'
        aria-label='Shop mobile'
      />
      <ButtonComponent variant='menuButton' icon='menu' aria-label='Menu' />
      <ButtonComponent
        variant='menuButton'
        icon='menu'
        active
        aria-label='Menu open'
      />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onDownloadClick.mockClear()
    onLinkClick.mockClear()
    onDisabledClick.mockClear()

    const download = await canvas.findByRole('button', {
      name: /download for pc/i,
    })
    const platforms = await canvas.findByRole('button', {
      name: /other platforms/i,
    })
    const nav = await canvas.findByRole('button', { name: /download now/i })
    const subscribe = await canvas.findByRole('button', { name: 'Subscribe' })
    const labeled = await canvas.findByRole('button', { name: /labeled/i })
    const plain = await canvas.findByRole('button', { name: 'PLAIN' })
    const classed = await canvas.findByRole('button', { name: /classed/i })
    const link = await canvas.findByRole('link', { name: /installer/i })
    const comingSoon = await canvas.findByRole('button', {
      name: /coming soon/i,
    })
    const locked = await canvas.findByRole('button', { name: 'LOCKED' })
    const tertiary = await canvas.findByRole('button', { name: /more intel/i })
    const shop = await canvas.findByRole('button', { name: 'Shop' })
    const shopActive = await canvas.findByRole('button', {
      name: 'Shop active',
    })
    const mobile = await canvas.findByRole('button', { name: 'MOBILE' })
    const desktop = await canvas.findByRole('button', { name: /desktop/i })
    const pill = await canvas.findByRole('button', { name: 'PILL' })
    const shopMobile = await canvas.findByRole('button', {
      name: 'Shop mobile',
    })
    const menu = await canvas.findByRole('button', { name: 'Menu' })
    const menuOpen = await canvas.findByRole('button', { name: 'Menu open' })

    const downloadLabel = download.querySelector('h6')
    const subscribeLabel = subscribe.querySelector('span')
    const caption = labeled.querySelector('span')
    await expect(downloadLabel).toBeTruthy()
    await expect(getComputedStyle(downloadLabel!).fontFamily).toContain(
      'HY NTE',
    )
    await expect(getComputedStyle(subscribeLabel!).fontFamily).toContain(
      'Bahnschrift',
    )
    await expect(getComputedStyle(caption!).fontFamily).toContain('Bahnschrift')
    await expect(download.querySelector('[data-caption="script"]')).toBeTruthy()
    await expect(
      platforms.querySelector('[data-caption="script"]'),
    ).toBeTruthy()
    await expect(nav.querySelector('[data-caption="script"]')).toBeNull()
    await expect(subscribe.querySelector('[data-caption="script"]')).toBeNull()
    await expect(labeled).toHaveTextContent('CUSTOM')
    await expect(labeled.querySelector('[data-caption="script"]')).toBeNull()
    await expect(plain.querySelector('[data-caption="script"]')).toBeNull()
    await expect(classed.classList.contains('is-custom')).toBe(true)

    await expect(download).toHaveStyle({ backgroundColor: 'rgb(57, 213, 252)' })

    let pointer: {
      hover: (element: Element) => Promise<void>
      unhover: (element: Element) => Promise<void>
    } | null = null

    try {
      pointer = (await import('vitest/browser')).userEvent
    } catch {
      // Storybook's interaction runner is outside Vitest browser mode.
    }

    if (pointer) {
      download.scrollIntoView({ block: 'center' })
      await pointer.hover(download)
      await waitForValue(
        () => colorOf(download, 'backgroundColor'),
        'rgb(207,137,255)',
      )
      await pointer.unhover(download)

      await expect(platforms).toHaveStyle({
        backgroundColor: 'rgb(207, 137, 255)',
      })
      platforms.scrollIntoView({ block: 'center' })
      await pointer.hover(platforms)
      await waitForValue(
        () => colorOf(platforms, 'backgroundColor'),
        'rgb(57,213,252)',
      )
      await pointer.unhover(platforms)

      nav.scrollIntoView({ block: 'center' })
      await pointer.hover(nav)
      await waitForValue(
        () => colorOf(nav, 'backgroundColor'),
        'rgb(106,186,255)',
      )
      await waitForValue(() => colorOf(nav, 'borderColor'), 'rgb(0,0,0)')
      await pointer.unhover(nav)

      subscribe.scrollIntoView({ block: 'center' })
      await pointer.hover(subscribe)
      await waitForValue(
        () => colorOf(subscribe, 'backgroundColor'),
        'rgb(251,86,146)',
      )
      await waitForValue(() => colorOf(subscribe, 'color'), 'rgb(234,234,234)')
      await pointer.unhover(subscribe)

      tertiary.scrollIntoView({ block: 'center' })
      await expect(colorOf(tertiary, 'backgroundColor')).toBe(
        'rgb(105,185,254)',
      )
      await pointer.hover(tertiary)
      await waitForValue(
        () => colorOf(tertiary, 'backgroundColor'),
        'rgb(253,226,144)',
      )
      await pointer.unhover(tertiary)

      shop.scrollIntoView({ block: 'center' })
      await expect(colorOf(shop, 'backgroundColor')).toBe('rgb(29,29,29)')
      await pointer.hover(shop)
      await waitForValue(
        () => colorOf(shop, 'backgroundColor'),
        'rgb(251,86,146)',
      )
      await pointer.unhover(shop)
      await expect(colorOf(shopActive, 'backgroundColor')).toBe(
        'rgb(251,86,146)',
      )
    }

    await userEvent.click(download)
    download.focus()
    await userEvent.keyboard('{Enter}')
    await expect(onDownloadClick).toHaveBeenCalledTimes(2)

    await expect(link).toHaveAttribute('href', '#installer')
    await expect(link.tagName).toBe('A')
    await userEvent.click(link)
    await expect(onLinkClick).toHaveBeenCalled()

    await expect(comingSoon).toBeDisabled()
    await expect(comingSoon.querySelector('[data-caption="script"]')).toBeNull()
    await expect(colorOf(comingSoon, 'backgroundColor')).toBe(
      'rgb(137,137,137)',
    )
    await expect(getComputedStyle(comingSoon).cursor).toBe('default')
    await userEvent.click(comingSoon)
    await userEvent.click(locked)
    await expect(onDisabledClick).not.toHaveBeenCalled()
    await expect(locked).toBeDisabled()
    await expect(getComputedStyle(tertiary).width).toBe('303px')
    await expect(getComputedStyle(mobile).width).toBe('263px')
    await expect(getComputedStyle(desktop).width).toBe('351px')
    await expect(getComputedStyle(pill).width).toBe('145px')
    await expect(colorOf(pill, 'backgroundColor')).toBe('rgb(29,29,29)')
    await expect(colorOf(pill, 'color')).toBe('rgb(254,254,254)')
    const mobileCta = await canvas.findByRole('button', { name: 'MOBILE CTA' })
    await expect(colorOf(mobileCta, 'backgroundColor')).toBe('rgb(251,86,146)')
    await expect(colorOf(mobileCta, 'color')).toBe('rgb(29,29,29)')
    await expect(getComputedStyle(mobileCta).width).toBe('226px')
    await expect(mobileCta.querySelector('[data-caption="script"]')).toBeNull()
    await expect(colorOf(shopMobile, 'backgroundColor')).toBe(
      'rgb(242,242,242)',
    )
    await expect(colorOf(shopMobile, 'color')).toBe('rgb(26,26,26)')
    await expect(menu.querySelector('[data-icon="menu"]')).toBeTruthy()
    await expect(menuOpen.querySelector('[data-icon="close"]')).toBeTruthy()
    await expect(getComputedStyle(menu).width).toBe('68px')
    await expect(getComputedStyle(shop).width).toBe('48px')
    await expect(getComputedStyle(shopMobile).width).toBe('60px')
  },
}
