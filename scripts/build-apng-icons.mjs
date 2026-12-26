import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const CATREALM_TEX_DIR = path.join(ROOT_DIR, 'catrealm resourcepack', 'assets', 'minecraft', 'textures')
const PUBLIC_TEX_DIR = path.join(ROOT_DIR, 'docs', 'public', 'textures')

const TARGETS = [
  { id: 'bottle_rare', rel: 'item/custom/infinite_labyrinth/bottle_rare.png' },
  { id: 'bottle_legendary', rel: 'item/custom/infinite_labyrinth/bottle_legendary.png' },
  { id: 'bottle_mythic', rel: 'item/custom/infinite_labyrinth/bottle_mythic.png' },
  { id: 'key_rare', rel: 'item/custom/infinite_labyrinth/key_rare.png' },
  { id: 'key_legendary', rel: 'item/custom/infinite_labyrinth/key_legendary.png' },
  { id: 'key_mythic', rel: 'item/custom/infinite_labyrinth/key_mythic.png' },
  { id: 'pad_climb', rel: 'item/custom/infinite_labyrinth/pad_climb.png' },
  { id: 'pad_extract', rel: 'item/custom/infinite_labyrinth/pad_extract.png' },
  { id: 'mana_bottle', rel: 'item/custom/magic_system/mana_bottle.png' },
  { id: 'mana_ball_s', rel: 'item/custom/magic_system/mana_ball/s.png' },
  { id: 'mana_ball_m', rel: 'item/custom/magic_system/mana_ball/m.png' },
  { id: 'mana_ball_l', rel: 'item/custom/magic_system/mana_ball/l.png' }
]

const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }
  return table
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii')
  const lenBuf = Buffer.allocUnsafe(4)
  lenBuf.writeUInt32BE(data.length, 0)
  const crcInput = Buffer.concat([typeBuf, data])
  const crcBuf = Buffer.allocUnsafe(4)
  crcBuf.writeUInt32BE(crc32(crcInput), 0)
  return Buffer.concat([lenBuf, crcInput, crcBuf])
}

function paethPredictor(a, b, c) {
  const p = a + b - c
  const pa = Math.abs(p - a)
  const pb = Math.abs(p - b)
  const pc = Math.abs(p - c)
  if (pa <= pb && pa <= pc) return a
  if (pb <= pc) return b
  return c
}

function readPng(filePath) {
  const buf = fs.readFileSync(filePath)
  if (!buf.subarray(0, 8).equals(PNG_SIG)) {
    throw new Error(`Invalid PNG signature: ${filePath}`)
  }

  let offset = 8
  let width = 0
  let height = 0
  let bitDepth = 0
  let colorType = 0
  let interlace = 0
  let palette = null
  let trns = null
  const idatChunks = []

  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset)
    const type = buf.toString('ascii', offset + 4, offset + 8)
    const data = buf.subarray(offset + 8, offset + 8 + length)
    offset += 12 + length

    if (type === 'IHDR') {
      width = data.readUInt32BE(0)
      height = data.readUInt32BE(4)
      bitDepth = data[8]
      colorType = data[9]
      interlace = data[12]
    } else if (type === 'PLTE') {
      palette = data
    } else if (type === 'tRNS') {
      trns = data
    } else if (type === 'IDAT') {
      idatChunks.push(data)
    } else if (type === 'IEND') {
      break
    }
  }

  if (interlace !== 0) {
    throw new Error(`Interlaced PNG is not supported: ${filePath}`)
  }

  const channelsMap = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }
  const channels = channelsMap[colorType]
  if (!channels) {
    throw new Error(`Unsupported PNG colorType=${colorType}: ${filePath}`)
  }

  const raw = zlib.inflateSync(Buffer.concat(idatChunks))
  const bitsPerPixel = channels * bitDepth
  const stride = Math.ceil((width * bitsPerPixel) / 8)
  const filterBytesPerPixel = Math.max(1, Math.ceil(bitsPerPixel / 8))

  const recon = new Uint8Array(height * stride)
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1)
    const filter = raw[rowStart]
    const outRow = y * stride
    const prevRow = (y - 1) * stride

    for (let x = 0; x < stride; x++) {
      const val = raw[rowStart + 1 + x]
      const a = x >= filterBytesPerPixel ? recon[outRow + x - filterBytesPerPixel] : 0
      const b = y > 0 ? recon[prevRow + x] : 0
      const c = y > 0 && x >= filterBytesPerPixel ? recon[prevRow + x - filterBytesPerPixel] : 0

      let r
      if (filter === 0) r = val
      else if (filter === 1) r = (val + a) & 0xff
      else if (filter === 2) r = (val + b) & 0xff
      else if (filter === 3) r = (val + ((a + b) >> 1)) & 0xff
      else if (filter === 4) r = (val + paethPredictor(a, b, c)) & 0xff
      else throw new Error(`Unsupported PNG filter=${filter}: ${filePath}`)

      recon[outRow + x] = r
    }
  }

  const rgba = new Uint8Array(width * height * 4)

  const readSample = (rowOffset, sampleIndex) => {
    if (bitDepth === 8) return recon[rowOffset + sampleIndex]
    if (bitDepth === 16) return recon[rowOffset + sampleIndex * 2]
    const samplesPerByte = 8 / bitDepth
    const byteIndex = Math.floor(sampleIndex / samplesPerByte)
    const bitShift = 8 - bitDepth - (sampleIndex % samplesPerByte) * bitDepth
    const mask = (1 << bitDepth) - 1
    return (recon[rowOffset + byteIndex] >> bitShift) & mask
  }

  const maxSubByte = (1 << bitDepth) - 1
  const scaleGray = (v) => (bitDepth < 8 ? Math.round((v / maxSubByte) * 255) : v)

  for (let y = 0; y < height; y++) {
    const rowOffset = y * stride
    for (let x = 0; x < width; x++) {
      const dst = (y * width + x) * 4
      if (colorType === 6) {
        rgba[dst] = readSample(rowOffset, x * 4)
        rgba[dst + 1] = readSample(rowOffset, x * 4 + 1)
        rgba[dst + 2] = readSample(rowOffset, x * 4 + 2)
        rgba[dst + 3] = readSample(rowOffset, x * 4 + 3)
      } else if (colorType === 2) {
        const r = readSample(rowOffset, x * 3)
        const g = readSample(rowOffset, x * 3 + 1)
        const b = readSample(rowOffset, x * 3 + 2)
        let a = 255
        if (trns && trns.length >= 6) {
          const tr = trns.readUInt16BE(0) & maxSubByte
          const tg = trns.readUInt16BE(2) & maxSubByte
          const tb = trns.readUInt16BE(4) & maxSubByte
          if (readSample(rowOffset, x * 3) === tr && readSample(rowOffset, x * 3 + 1) === tg && readSample(rowOffset, x * 3 + 2) === tb) {
            a = 0
          }
        }
        rgba[dst] = r
        rgba[dst + 1] = g
        rgba[dst + 2] = b
        rgba[dst + 3] = a
      } else if (colorType === 3) {
        if (!palette) throw new Error(`Indexed PNG missing PLTE: ${filePath}`)
        const idx = readSample(rowOffset, x)
        const pOff = idx * 3
        rgba[dst] = palette[pOff] ?? 0
        rgba[dst + 1] = palette[pOff + 1] ?? 0
        rgba[dst + 2] = palette[pOff + 2] ?? 0
        rgba[dst + 3] = trns && idx < trns.length ? trns[idx] : 255
      } else if (colorType === 0) {
        const rawG = readSample(rowOffset, x)
        const g = scaleGray(rawG)
        let a = 255
        if (trns && trns.length >= 2 && rawG === (trns.readUInt16BE(0) & maxSubByte)) {
          a = 0
        }
        rgba[dst] = g
        rgba[dst + 1] = g
        rgba[dst + 2] = g
        rgba[dst + 3] = a
      } else if (colorType === 4) {
        const g = scaleGray(readSample(rowOffset, x * 2))
        const a = scaleGray(readSample(rowOffset, x * 2 + 1))
        rgba[dst] = g
        rgba[dst + 1] = g
        rgba[dst + 2] = g
        rgba[dst + 3] = a
      }
    }
  }

  return { width, height, rgba }
}

function encodeScanlines(rgba, width, height) {
  const rowBytes = width * 4
  const raw = Buffer.allocUnsafe(height * (rowBytes + 1))
  for (let y = 0; y < height; y++) {
    const outOff = y * (rowBytes + 1)
    raw[outOff] = 0 // filter: None
    raw.set(rgba.subarray(y * rowBytes, (y + 1) * rowBytes), outOff + 1)
  }
  return zlib.deflateSync(raw, { level: 9 })
}

function parseAnimationFrames(mcmetaPath, totalFrames) {
  if (!fs.existsSync(mcmetaPath)) {
    return Array.from({ length: totalFrames }, (_, index) => ({ index, time: 1 }))
  }
  const meta = JSON.parse(fs.readFileSync(mcmetaPath, 'utf8'))
  const anim = meta.animation ?? {}
  const defaultTime = Number.isInteger(anim.frametime) && anim.frametime > 0 ? anim.frametime : 1
  if (!Array.isArray(anim.frames) || anim.frames.length === 0) {
    return Array.from({ length: totalFrames }, (_, index) => ({ index, time: defaultTime }))
  }
  return anim.frames.map((entry) => {
    if (typeof entry === 'number') {
      return { index: entry, time: defaultTime }
    }
    return {
      index: entry.index,
      time: Number.isInteger(entry.time) && entry.time > 0 ? entry.time : defaultTime
    }
  })
}

function encodeApng(frameSize, framesData) {
  const ihdr = Buffer.allocUnsafe(13)
  ihdr.writeUInt32BE(frameSize, 0)
  ihdr.writeUInt32BE(frameSize, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type: RGBA
  ihdr[10] = 0 // compression
  ihdr[11] = 0 // filter
  ihdr[12] = 0 // interlace

  const actl = Buffer.allocUnsafe(8)
  actl.writeUInt32BE(framesData.length, 0)
  actl.writeUInt32BE(0, 4) // infinite loop

  const chunks = [PNG_SIG, makeChunk('IHDR', ihdr), makeChunk('acTL', actl)]
  let seq = 0

  for (let i = 0; i < framesData.length; i++) {
    const { rgba, time } = framesData[i]
    const fctl = Buffer.allocUnsafe(26)
    fctl.writeUInt32BE(seq++, 0)
    fctl.writeUInt32BE(frameSize, 4)
    fctl.writeUInt32BE(frameSize, 8)
    fctl.writeUInt32BE(0, 12) // x_offset
    fctl.writeUInt32BE(0, 16) // y_offset
    fctl.writeUInt16BE(time, 20) // delay_num (ticks)
    fctl.writeUInt16BE(20, 22) // delay_den (20 ticks/sec)
    fctl[24] = 1 // dispose_op: APNG_DISPOSE_OP_BACKGROUND
    fctl[25] = 0 // blend_op: APNG_BLEND_OP_SOURCE
    chunks.push(makeChunk('fcTL', fctl))

    const compressed = encodeScanlines(rgba, frameSize, frameSize)
    if (i === 0) {
      chunks.push(makeChunk('IDAT', compressed))
    } else {
      const seqBuf = Buffer.allocUnsafe(4)
      seqBuf.writeUInt32BE(seq++, 0)
      chunks.push(makeChunk('fdAT', Buffer.concat([seqBuf, compressed])))
    }
  }

  chunks.push(makeChunk('IEND', Buffer.alloc(0)))
  return Buffer.concat(chunks)
}

function buildTarget(target) {
  const srcPath = path.join(CATREALM_TEX_DIR, target.rel)
  const mcmetaPath = `${srcPath}.mcmeta`
  const outPath = path.join(PUBLIC_TEX_DIR, target.rel)

  const sheet = readPng(srcPath)
  const frameSize = sheet.width
  if (frameSize <= 0 || sheet.height % frameSize !== 0) {
    throw new Error(`Unexpected spritesheet dimensions ${sheet.width}x${sheet.height}: ${srcPath}`)
  }

  const totalFrames = sheet.height / frameSize
  const frameBytes = frameSize * frameSize * 4
  const sequence = parseAnimationFrames(mcmetaPath, totalFrames)

  const framesData = sequence.map(({ index, time }) => {
    if (index < 0 || index >= totalFrames) {
      throw new Error(`Frame index ${index} out of bounds (0..${totalFrames - 1}): ${mcmetaPath}`)
    }
    const start = index * frameBytes
    return {
      rgba: sheet.rgba.subarray(start, start + frameBytes),
      time
    }
  })

  const apng = encodeApng(frameSize, framesData)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, apng)

  const totalTicks = framesData.reduce((sum, f) => sum + f.time, 0)
  console.log(
    `[render:apng] ${target.id} -> ${path.relative(ROOT_DIR, outPath).replace(/\\/g, '/')} (${frameSize}x${frameSize}, ${framesData.length} frames, ${(totalTicks / 20).toFixed(2)}s, ${apng.length}B)`
  )
}

function main() {
  if (!fs.existsSync(CATREALM_TEX_DIR)) {
    console.error(`Error: Missing local resource pack directory: ${CATREALM_TEX_DIR}`)
    process.exit(1)
  }

  const selectedIds = process.argv.slice(2).filter((arg) => !arg.startsWith('-'))
  const selected =
    selectedIds.length > 0
      ? selectedIds.map((id) => {
          const found = TARGETS.find((t) => t.id === id)
          if (!found) {
            throw new Error(`Unknown target "${id}". Available: ${TARGETS.map((t) => t.id).join(', ')}`)
          }
          return found
        })
      : TARGETS

  for (const target of selected) {
    buildTarget(target)
  }
}

main()
