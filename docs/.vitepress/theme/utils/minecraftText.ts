export interface InlineEmojiEntry {
  src: string
  alt: string
  className?: string
}

const emojiRegexCache = new WeakMap<Record<string, InlineEmojiEntry>, RegExp | null>()

function escapeAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function getEmojiRegex(inlineEmojiMap: Record<string, InlineEmojiEntry>): RegExp | null {
  if (emojiRegexCache.has(inlineEmojiMap)) {
    return emojiRegexCache.get(inlineEmojiMap) ?? null
  }
  const keys = Object.keys(inlineEmojiMap)
  const regex =
    keys.length > 0
      ? new RegExp(`\\[(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\]`, 'g')
      : null
  emojiRegexCache.set(inlineEmojiMap, regex)
  return regex
}

const COLOR_MAP: Record<string, string> = {
  '0': '#000000',
  '1': '#0000aa',
  '2': '#00aa00',
  '3': '#00aaaa',
  '4': '#aa0000',
  '5': '#aa00aa',
  '6': '#ffaa00',
  '7': '#aaaaaa',
  '8': '#555555',
  '9': '#5555ff',
  'a': '#55ff55',
  'b': '#55ffff',
  'c': '#ff5555',
  'd': '#ff55ff',
  'e': '#ffff55',
  'f': '#ffffff'
}

function formatMinecraftLine(
  line: string,
  inlineEmojiMap?: Record<string, InlineEmojiEntry>
): string {
  let color: string | null = null
  let bold = false
  let italic = false
  let strikethrough = false
  let underline = false
  let openSpan = false

  function buildStyle(): string {
    const parts: string[] = []
    if (color) parts.push(`color: ${color}`)
    if (bold) parts.push('font-weight: bold')
    if (italic) parts.push('font-style: italic')
    if (strikethrough && underline) {
      parts.push('text-decoration: line-through underline')
    } else if (strikethrough) {
      parts.push('text-decoration: line-through')
    } else if (underline) {
      parts.push('text-decoration: underline')
    }
    return parts.join('; ')
  }

  let escaped = line.replace(
    /&(?:#([0-9a-f]{6})|([0-9a-fk-or]))|[&<>]/gi,
    (match, hex?: string, code?: string) => {
      if (match === '<') return '&lt;'
      if (match === '>') return '&gt;'
      if (hex) {
        color = `#${hex.toLowerCase()}`
        bold = false
        italic = false
        strikethrough = false
        underline = false
      } else if (!code) {
        return '&amp;'
      } else {
        const c = code.toLowerCase()
        if (COLOR_MAP[c]) {
          color = COLOR_MAP[c]
          bold = false
          italic = false
          strikethrough = false
          underline = false
        } else if (c === 'l') {
          bold = true
        } else if (c === 'o') {
          italic = true
        } else if (c === 'm') {
          strikethrough = true
        } else if (c === 'n') {
          underline = true
        } else if (c === 'r') {
          color = '#ffffff'
          bold = false
          italic = false
          strikethrough = false
          underline = false
        } else {
          return ''
        }
      }

      const closePrefix = openSpan ? '</span>' : ''
      const style = buildStyle()
      if (!style) {
        openSpan = false
        return closePrefix
      }
      openSpan = true
      return `${closePrefix}<span style="${style}">`
    }
  )

  if (openSpan) {
    escaped += '</span>'
  }

  if (inlineEmojiMap) {
    const emojiRegex = getEmojiRegex(inlineEmojiMap)
    if (emojiRegex) {
      emojiRegex.lastIndex = 0
      escaped = escaped.replace(emojiRegex, (match, key: string) => {
        const emoji = inlineEmojiMap[key]
        if (!emoji) return match
        const cls = emoji.className ? `mc-inline-emoji ${emoji.className}` : 'mc-inline-emoji'
        return `<img src="${escapeAttr(emoji.src)}" alt="${escapeAttr(emoji.alt)}" class="${escapeAttr(cls)}" />`
      })
    }
  }

  return escaped
}

/**
 * Convert Minecraft formatting codes (&0-&f, &#RRGGBB, &l, &m, &n, &o, &r), newlines,
 * and optional [emojiKey] placeholders into safe HTML. Formatting resets at each newline.
 */
export function formatMinecraftText(
  text: string,
  inlineEmojiMap?: Record<string, InlineEmojiEntry>
): string {
  if (!text) return ''
  const html = text
    .split('\n')
    .map((line) => formatMinecraftLine(line, inlineEmojiMap))
    .join('<br/>')
  return `<span style="color: #ffffff">${html}</span>`
}
