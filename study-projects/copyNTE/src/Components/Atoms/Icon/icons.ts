/**
 * Names are the svg file names in ./icons.
 * This list is checked against those files when the module loads.
 */
export const iconNames = [
  'broadcast',
  'cart',
  'discord',
  'home',
  'music',
  'person',
  'share',
  'timer',
  'world',
  'x',
] as const

export type IconName = (typeof iconNames)[number]

export type IconPaint = 'fill' | 'stroke'

export type IconSource = {
  viewBox: string
  body: string
  paint: IconPaint
}

const modules = import.meta.glob('./icons/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const fileName = (filePath: string) => {
  const file = filePath.split(/[/\\]/).pop() ?? filePath
  return file.replace(/\.svg$/, '')
}

const readSvg = (source: string) => {
  const open = source.match(/<svg\b([^>]*)>/i)
  const attrs = open?.[1] ?? ''
  const viewBoxMatch = attrs.match(/viewBox="([^"]+)"/i)
  let viewBox = '0 0 24 24'
  if (viewBoxMatch) {
    viewBox = viewBoxMatch[1]
  }

  const body = source
    .replace(/<svg\b[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '')
    .trim()

  let paint: IconPaint = 'fill'
  if (body.includes('stroke="currentColor"')) {
    paint = 'stroke'
  }

  return { viewBox, body, paint }
}

const loaded: Record<string, IconSource> = {}

for (const [filePath, source] of Object.entries(modules)) {
  if (typeof source === 'string') {
    loaded[fileName(filePath)] = readSvg(source)
  }
}

const extras = Object.keys(loaded).filter(
  (name) => !(iconNames as readonly string[]).includes(name),
)

if (extras.length > 0) {
  throw new Error(`Add these icon files to iconNames: ${extras.join(', ')}`)
}

export const iconSources = {} as Record<IconName, IconSource>

for (const name of iconNames) {
  const icon = loaded[name]
  if (!icon) {
    throw new Error(`Missing svg file for icon "${name}"`)
  }
  iconSources[name] = icon
}

export const scopeIds = (markup: string, prefix: string) =>
  markup
    .replace(/id="([^"]+)"/g, (_match, id: string) => `id="${prefix}-${id}"`)
    .replace(
      /url\(#([^)]+)\)/g,
      (_match, id: string) => `url(#${prefix}-${id})`,
    )

export const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
