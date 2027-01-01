import { withBase } from 'vitepress'
import type { InlineEmojiEntry } from './minecraftText'

interface McEmojiDef {
  src: string
  alt: string
  className?: string
}

export const MC_EMOJI_DEFS = {
  click: { src: '/textures/emoji/click.png', alt: '點擊' },
  currency: { src: '/textures/emoji/currency.png', alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: '/textures/emoji/diamond.png', alt: '鑽石', className: 'mc-inline-emoji-coin' },
  diamond_block: { src: '/textures/emoji/diamond_block.png', alt: '鑽石方塊', className: 'mc-inline-emoji-coin' },
  on: { src: '/textures/emoji/on.png', alt: '開啟' },
  off: { src: '/textures/emoji/off.png', alt: '關閉' },
  check: { src: '/textures/emoji/check.png', alt: '啟用' },
  close: { src: '/textures/emoji/close.png', alt: '停用' },
  command: { src: '/textures/emoji/command.png', alt: '指令' },
  online: { src: '/textures/emoji/online.png', alt: '在線上', className: 'mc-inline-emoji-coin' },
  offline: { src: '/textures/emoji/offline.png', alt: '離線', className: 'mc-inline-emoji-coin' },
  clock: { src: '/textures/emoji/clock.png', alt: '時間' },
  paperclip: { src: '/textures/emoji/paperclip.png', alt: '附件' },
  rank: { src: '/textures/emoji/rank.png', alt: '牌位點數', className: 'mc-inline-emoji-coin' },
  warning: { src: '/textures/emoji/warning.png', alt: '注意' },
  steve: { src: '/textures/emoji/mob/steve.png', alt: '玩家' },
  copper_rank: { src: '/textures/item/menu/rank/copper_rank.png', alt: '銅牌' },
  iron_rank: { src: '/textures/item/menu/rank/iron_rank.png', alt: '鐵牌' },
  mail_unread: { src: '/textures/item/menu/mail/entry_unread.png', alt: '未讀' }
} as const satisfies Record<string, McEmojiDef>

export type McEmojiKey = keyof typeof MC_EMOJI_DEFS

export function pickMcEmojis(
  keys: readonly McEmojiKey[],
  overrides?: Record<string, Partial<InlineEmojiEntry>>
): Record<string, InlineEmojiEntry> {
  const result: Record<string, InlineEmojiEntry> = {}
  const keySet = new Set<string>(keys)

  for (const key of keys) {
    const base = MC_EMOJI_DEFS[key]
    const ov = overrides?.[key]
    const entry: InlineEmojiEntry = {
      src: withBase(ov?.src ?? base.src),
      alt: ov?.alt ?? base.alt
    }
    const cls = ov && 'className' in ov ? ov.className : 'className' in base ? base.className : undefined
    if (cls) entry.className = cls
    result[key] = entry
  }

  if (overrides) {
    for (const [key, ov] of Object.entries(overrides)) {
      if (keySet.has(key) || !ov.src) continue
      const entry: InlineEmojiEntry = {
        src: withBase(ov.src),
        alt: ov.alt ?? key
      }
      if (ov.className) entry.className = ov.className
      result[key] = entry
    }
  }

  return result
}
