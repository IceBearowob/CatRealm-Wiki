import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const CATREALM_ASSETS = path.join(ROOT_DIR, 'catrealm resourcepack', 'assets')
const VANILLA_ASSETS = path.join(ROOT_DIR, 'vanilla resourcepack', 'assets')
const PUBLIC_DIR = path.join(ROOT_DIR, 'docs', 'public')

const DEFAULT_SIZE = 48

// ============================================================================
// PNG Codec (supports non-interlaced color types 0, 2, 3, 4, 6; bit depths 1,2,4,8,16)
// ============================================================================

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1)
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
  const sig = [137, 80, 78, 71, 13, 10, 26, 10]
  for (let i = 0; i < 8; i++) {
    if (buf[i] !== sig[i]) {
      throw new Error(`Invalid PNG signature: ${filePath}`)
    }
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
    if (bitDepth === 8) {
      return recon[rowOffset + sampleIndex]
    }
    if (bitDepth === 16) {
      return recon[rowOffset + sampleIndex * 2]
    }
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
          const tr = bitDepth === 16 ? trns.readUInt16BE(0) : trns.readUInt16BE(0) & 0xff
          const tg = bitDepth === 16 ? trns.readUInt16BE(2) : trns.readUInt16BE(2) & 0xff
          const tb = bitDepth === 16 ? trns.readUInt16BE(4) : trns.readUInt16BE(4) & 0xff
          if (r === tr && g === tg && b === tb) a = 0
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
        const g = readSample(rowOffset, x * 2)
        const a = readSample(rowOffset, x * 2 + 1)
        rgba[dst] = g
        rgba[dst + 1] = g
        rgba[dst + 2] = g
        rgba[dst + 3] = a
      }
    }
  }

  return { width, height, data: rgba }
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

function writePng(filePath, width, height, rgba) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // RGBA
  ihdr[10] = 0 // compression
  ihdr[11] = 0 // filter
  ihdr[12] = 0 // interlace

  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1)
    raw[rowStart] = 0
    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(raw, rowStart + 1)
  }

  const compressed = zlib.deflateSync(raw, { level: 9 })
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  const png = Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ])

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, png)
}

// ============================================================================
// Resource Pack Resolution & Minecraft Model Loading
// ============================================================================

function parseResourceRef(ref) {
  const colon = ref.indexOf(':')
  if (colon === -1) return { ns: 'minecraft', rel: ref }
  return { ns: ref.slice(0, colon), rel: ref.slice(colon + 1) }
}

function resolveAsset(kind, ref, ext) {
  const { ns, rel } = parseResourceRef(ref)
  const cleanRel = rel.replace(/^\/+/, '')
  const filename = cleanRel.endsWith(ext) ? cleanRel : `${cleanRel}${ext}`
  for (const base of [CATREALM_ASSETS, VANILLA_ASSETS]) {
    const candidate = path.join(base, ns, kind, filename)
    if (fs.existsSync(candidate)) {
      return candidate
    }
  }
  throw new Error(`Asset not found (${kind}): ${ref} -> ${ns}/${kind}/${filename}`)
}

const textureCache = new Map()
function loadTexture(ref) {
  if (textureCache.has(ref)) return textureCache.get(ref)
  const filePath = resolveAsset('textures', ref, '.png')
  const png = readPng(filePath)
  if (fs.existsSync(`${filePath}.mcmeta`) && png.height > png.width) {
    const frameH = png.width
    const sliced = {
      width: png.width,
      height: frameH,
      data: png.data.subarray(0, png.width * frameH * 4)
    }
    textureCache.set(ref, sliced)
    return sliced
  }
  textureCache.set(ref, png)
  return png
}

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function resolveTextureRef(val, textures) {
  let cur = val
  for (let i = 0; i < 16; i++) {
    if (!cur || !cur.startsWith('#')) return cur
    const key = cur.slice(1)
    if (!(key in textures)) return null
    cur = textures[key]
  }
  return cur
}

function loadBlockModel(modelRef) {
  const filePath = resolveAsset('models', modelRef, '.json')
  const json = loadJson(filePath)
  const parent = json.parent ? loadBlockModel(json.parent) : null

  const textures = { ...(parent?.textures ?? {}), ...(json.textures ?? {}) }
  const displayGui = {
    ...(parent?.displayGui ?? {}),
    ...(json.display?.gui ?? {})
  }
  const guiLight = json.gui_light ?? parent?.guiLight ?? 'side'
  const elements = json.elements ?? parent?.elements ?? []

  return { textures, displayGui, guiLight, elements }
}

function loadGrassTint(temperature = 0.5, downfall = 1.0) {
  const colormap = loadTexture('minecraft:colormap/grass')
  const t = Math.max(0, Math.min(1, temperature))
  const d = Math.max(0, Math.min(1, downfall)) * t
  const x = Math.min(colormap.width - 1, Math.max(0, Math.floor((1 - t) * (colormap.width - 1))))
  const y = Math.min(colormap.height - 1, Math.max(0, Math.floor((1 - d) * (colormap.height - 1))))
  const idx = (y * colormap.width + x) * 4
  return [colormap.data[idx], colormap.data[idx + 1], colormap.data[idx + 2]]
}

function loadItemTints(itemRef) {
  if (!itemRef) return []
  try {
    const itemPath = resolveAsset('items', itemRef, '.json')
    const json = loadJson(itemPath)
    const rawTints = json.model?.tints ?? []
    return rawTints.map((entry) => {
      if (entry.type === 'minecraft:grass') {
        return loadGrassTint(entry.temperature ?? 0.5, entry.downfall ?? 1.0)
      }
      if (entry.type === 'minecraft:constant' && typeof entry.value === 'number') {
        return [(entry.value >> 16) & 0xff, (entry.value >> 8) & 0xff, entry.value & 0xff]
      }
      return [255, 255, 255]
    })
  } catch {
    return []
  }
}

// ============================================================================
// 3D Math & Minecraft GUI Software Rasterizer
// ============================================================================

const DEG2RAD = Math.PI / 180

function rotateX(v, deg) {
  if (!deg) return v
  const r = deg * DEG2RAD
  const c = Math.cos(r)
  const s = Math.sin(r)
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]
}

function rotateY(v, deg) {
  if (!deg) return v
  const r = deg * DEG2RAD
  const c = Math.cos(r)
  const s = Math.sin(r)
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]
}

function rotateZ(v, deg) {
  if (!deg) return v
  const r = deg * DEG2RAD
  const c = Math.cos(r)
  const s = Math.sin(r)
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]
}

function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / len, v[1] / len, v[2] / len]
}

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ]
}

function sub(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

function applyElementRotation(v, rot) {
  if (!rot || !rot.angle) return v
  const ox = rot.origin?.[0] ?? 8
  const oy = rot.origin?.[1] ?? 8
  const oz = rot.origin?.[2] ?? 8
  let p = [v[0] - ox, v[1] - oy, v[2] - oz]
  if (rot.axis === 'x') p = rotateX(p, rot.angle)
  else if (rot.axis === 'y') p = rotateY(p, rot.angle)
  else if (rot.axis === 'z') p = rotateZ(p, rot.angle)
  if (rot.rescale) {
    const scale = 1 / Math.cos(Math.abs(rot.angle) * DEG2RAD)
    if (rot.axis === 'x') p = [p[0], p[1] * scale, p[2] * scale]
    else if (rot.axis === 'y') p = [p[0] * scale, p[1], p[2] * scale]
    else if (rot.axis === 'z') p = [p[0] * scale, p[1] * scale, p[2]]
  }
  return [p[0] + ox, p[1] + oy, p[2] + oz]
}

function applyGuiTransform(point, gui) {
  const [rx, ry, rz] = gui.rotation ?? [0, 0, 0]
  const [tx, ty, tz] = gui.translation ?? [0, 0, 0]
  const [sx, sy, sz] = gui.scale ?? [1, 1, 1]

  let p = [point[0] * sx, point[1] * sy, point[2] * sz]
  p = rotateZ(p, rz)
  p = rotateY(p, ry)
  p = rotateX(p, rx)
  return [p[0] + tx / 16, p[1] + ty / 16, p[2] + tz / 16]
}

function defaultFaceUv(faceName, from, to) {
  const [x0, y0, z0] = from
  const [x1, y1, z1] = to
  switch (faceName) {
    case 'up':
      return [x0, z0, x1, z1]
    case 'down':
      return [x0, 16 - z1, x1, 16 - z0]
    case 'north':
      return [16 - x1, 16 - y1, 16 - x0, 16 - y0]
    case 'south':
      return [x0, 16 - y1, x1, 16 - y0]
    case 'east':
      return [16 - z1, 16 - y1, 16 - z0, 16 - y0]
    case 'west':
      return [z0, 16 - y1, z1, 16 - y0]
    default:
      return [0, 0, 16, 16]
  }
}

function rotateUvCorners(corners, rotation = 0) {
  const steps = (((rotation / 90) | 0) % 4 + 4) % 4
  if (steps === 0) return corners
  // corners order: [topLeft, bottomLeft, bottomRight, topRight]
  const out = [...corners]
  for (let s = 0; s < steps; s++) {
    const first = out.shift()
    out.push(first)
  }
  return out
}

function buildBlockQuads(model, tints) {
  const quads = []

  for (const element of model.elements) {
    const [x0, y0, z0] = element.from
    const [x1, y1, z1] = element.to

    const faceCoords = {
      up: [
        [x0, y1, z0],
        [x0, y1, z1],
        [x1, y1, z1],
        [x1, y1, z0]
      ],
      down: [
        [x0, y0, z1],
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y0, z1]
      ],
      north: [
        [x1, y1, z0],
        [x1, y0, z0],
        [x0, y0, z0],
        [x0, y1, z0]
      ],
      south: [
        [x0, y1, z1],
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1]
      ],
      east: [
        [x1, y1, z1],
        [x1, y0, z1],
        [x1, y0, z0],
        [x1, y1, z0]
      ],
      west: [
        [x0, y1, z0],
        [x0, y0, z0],
        [x0, y0, z1],
        [x0, y1, z1]
      ]
    }

    for (const [faceName, face] of Object.entries(element.faces ?? {})) {
      const coords = faceCoords[faceName]
      if (!coords) continue

      const texRef = resolveTextureRef(face.texture, model.textures)
      if (!texRef) continue
      const texture = loadTexture(texRef)

      const [u0, v0, u1, v1] = face.uv ?? defaultFaceUv(faceName, element.from, element.to)
      const uvCorners = rotateUvCorners(
        [
          [u0, v0],
          [u0, v1],
          [u1, v1],
          [u1, v0]
        ],
        face.rotation ?? 0
      ).map(([u, v]) => [(u / 16) * texture.width, (v / 16) * texture.height])

      const worldVerts = coords.map((pt) => {
        const rotated = applyElementRotation(pt, element.rotation)
        return [(rotated[0] - 8) / 16, (rotated[1] - 8) / 16, (rotated[2] - 8) / 16]
      })

      const tint =
        face.tintindex !== undefined && face.tintindex >= 0
          ? tints[face.tintindex] ?? [255, 255, 255]
          : [255, 255, 255]

      quads.push({
        verts: worldVerts,
        uvs: uvCorners,
        texture,
        tint
      })
    }
  }

  return quads
}

function buildBoxQuads(bounds, faceUvs, texture) {
  const [x0, y0, z0, x1, y1, z1] = bounds
  const faceDefs = {
    up: [
      [x0, y1, z0],
      [x0, y1, z1],
      [x1, y1, z1],
      [x1, y1, z0]
    ],
    down: [
      [x0, y0, z1],
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1]
    ],
    north: [
      [x1, y1, z0],
      [x1, y0, z0],
      [x0, y0, z0],
      [x0, y1, z0]
    ],
    south: [
      [x0, y1, z1],
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1]
    ],
    east: [
      [x1, y1, z1],
      [x1, y0, z1],
      [x1, y0, z0],
      [x1, y1, z0]
    ],
    west: [
      [x0, y1, z0],
      [x0, y0, z0],
      [x0, y0, z1],
      [x0, y1, z1]
    ]
  }

  const quads = []
  for (const [faceName, uv] of Object.entries(faceUvs)) {
    const coords = faceDefs[faceName]
    if (!coords) continue
    const [u0, v0, u1, v1] = uv
    quads.push({
      verts: coords.map(([x, y, z]) => [x / 16, y / 16, z / 16]),
      uvs: [
        [u0, v0],
        [u0, v1],
        [u1, v1],
        [u1, v0]
      ],
      texture,
      tint: [255, 255, 255]
    })
  }
  return quads
}

function buildShieldScene() {
  const baseModel = loadBlockModel('minecraft:item/shield')
  const texture = loadTexture('minecraft:entity/shield/shield_base_nopattern')

  // Entity shield geometry converted via items/shield.json scale [1, -1, -1] to +Y up, +Z front
  const plateQuads = buildBoxQuads(
    [-6, -11, 1, 6, 11, 2],
    {
      south: [1, 1, 13, 23],
      north: [14, 1, 26, 23],
      east: [13, 1, 14, 23],
      west: [0, 1, 1, 23],
      up: [1, 0, 13, 1],
      down: [13, 0, 25, 1]
    },
    texture
  )

  const handleQuads = buildBoxQuads(
    [-1, -3, -5, 1, 3, 1],
    {
      south: [32, 6, 34, 12],
      north: [40, 6, 46, 12],
      east: [34, 6, 40, 12],
      west: [26, 6, 32, 12],
      up: [32, 0, 34, 6],
      down: [34, 0, 36, 6]
    },
    texture
  )

  return {
    quads: [...handleQuads, ...plateQuads],
    gui: {
      rotation: baseModel.displayGui.rotation ?? [15, -25, -5],
      translation: [0, 0, 0],
      scale: baseModel.displayGui.scale ?? [0.65, 0.65, 0.65]
    },
    guiLight: 'front'
  }
}

function buildChestScene() {
  const baseModel = loadBlockModel('minecraft:item/chest')
  const texture = loadTexture('minecraft:entity/chest/normal')

  // Minecraft chest entity texture (64x64) uses bottom UV (0,19) for 14x10x14,
  // lid UV (0,0) for 14x5x14, lock UV (0,0) for 2x4x1
  const bottomQuads = buildBoxQuads(
    [-7, -7, -7, 7, 3, 7],
    {
      up: [28, 19, 42, 33],
      down: [14, 19, 28, 33],
      south: [42, 33, 56, 43],
      north: [14, 33, 28, 43],
      east: [28, 33, 42, 43],
      west: [0, 33, 14, 43]
    },
    texture
  )

  const lidQuads = buildBoxQuads(
    [-7, 2, -7, 7, 7, 7],
    {
      up: [28, 0, 42, 14],
      down: [14, 0, 28, 14],
      south: [42, 14, 56, 19],
      north: [14, 14, 28, 19],
      east: [28, 14, 42, 19],
      west: [0, 14, 14, 19]
    },
    texture
  )

  const lockQuads = buildBoxQuads(
    [-1, 0, 7, 1, 4, 8],
    {
      up: [1, 0, 3, 1],
      down: [3, 0, 5, 1],
      south: [1, 1, 3, 5],
      north: [4, 1, 6, 5],
      east: [3, 1, 4, 5],
      west: [0, 1, 1, 5]
    },
    texture
  )

  return {
    quads: [...bottomQuads, ...lidQuads, ...lockQuads],
    gui: {
      rotation: baseModel.displayGui.rotation ?? [30, 45, 0],
      translation: [0, 0, 0],
      scale: baseModel.displayGui.scale ?? [0.625, 0.625, 0.625]
    },
    guiLight: 'side'
  }
}

function buildDecoratedPotScene() {
  const baseTex = loadTexture('minecraft:entity/decorated_pot/decorated_pot_base')
  const sideTex = loadTexture('minecraft:entity/decorated_pot/decorated_pot_side')

  // Body (14x16x14) using decorated_pot_side.png (16x16, central 14x16 region)
  const bodyQuads = buildBoxQuads(
    [-7, -8, -7, 7, 8, 7],
    {
      north: [1, 0, 15, 16],
      south: [1, 0, 15, 16],
      east: [1, 0, 15, 16],
      west: [1, 0, 15, 16]
    },
    sideTex
  )
  // Top & bottom caps of body from decorated_pot_base.png (32x32)
  const capQuads = buildBoxQuads(
    [-7, -8, -7, 7, 8, 7],
    {
      up: [14, 13, 28, 27],
      down: [0, 13, 14, 27]
    },
    baseTex
  )
  // Neck (6x3x6) from baseTex UV (0, 0)
  const neckQuads = buildBoxQuads(
    [-3, 8, -3, 3, 11, 3],
    {
      up: [6, 0, 12, 6],
      down: [12, 0, 18, 6],
      north: [6, 6, 12, 9],
      south: [18, 6, 24, 9],
      east: [12, 6, 18, 9],
      west: [0, 6, 6, 9]
    },
    baseTex
  )
  // Rim (8x3x8) from baseTex UV (0, 0)
  const rimQuads = buildBoxQuads(
    [-4, 11, -4, 4, 14, 4],
    {
      up: [8, 0, 16, 8],
      down: [16, 0, 24, 8],
      north: [8, 8, 16, 11],
      south: [24, 8, 32, 11],
      east: [16, 8, 24, 11],
      west: [0, 8, 8, 11]
    },
    baseTex
  )

  return {
    quads: [...bodyQuads, ...capQuads, ...neckQuads, ...rimQuads],
    gui: {
      rotation: [30, 45, 0],
      translation: [0, -1.5, 0],
      scale: [0.55, 0.55, 0.55]
    },
    guiLight: 'side'
  }
}

function buildRedBedScene() {
  const headModel = loadBlockModel('minecraft:block/red_bed_head')
  const footModel = loadBlockModel('minecraft:block/red_bed_foot')
  const headQuads = buildBlockQuads(headModel, [])
  const footQuads = buildBlockQuads(footModel, []).map((q) => ({
    ...q,
    verts: q.verts.map(([x, y, z]) => [x, y, z + 1])
  }))
  return {
    quads: [...headQuads, ...footQuads],
    gui: {
      rotation: headModel.displayGui.rotation ?? [30, 340, 0],
      translation: headModel.displayGui.translation ?? [2, 3, 0],
      scale: headModel.displayGui.scale ?? [0.5325, 0.5325, 0.5325]
    },
    guiLight: 'side'
  }
}

function buildBannerScene() {
  const baseModel = loadBlockModel('minecraft:item/template_banner')
  const baseTex = loadTexture('minecraft:entity/banner/banner_base')
  const flagTex = loadTexture('minecraft:entity/banner/base')

  // Entity banner geometry centered around origin, Y up, +Z front
  // Pole: 2x42x2 -> scaled 0.55 to fit icon nicely
  const poleQuads = buildBoxQuads(
    [-1, -18, -1, 1, 20, 1],
    {
      up: [46, 0, 48, 2],
      down: [48, 0, 50, 2],
      west: [44, 2, 46, 40],
      south: [46, 2, 48, 40],
      east: [48, 2, 50, 40],
      north: [50, 2, 52, 40]
    },
    baseTex
  )
  // Crossbar: 20x2x2
  const barQuads = buildBoxQuads(
    [-10, 18, -1, 10, 20, 1],
    {
      up: [2, 42, 22, 44],
      down: [22, 42, 42, 44],
      west: [0, 44, 2, 46],
      south: [2, 44, 22, 46],
      east: [22, 44, 24, 46],
      north: [24, 44, 44, 46]
    },
    baseTex
  )
  // Hanging white cloth: 20x40x1 in front of crossbar
  const clothQuads = buildBoxQuads(
    [-10, -20, 1, 10, 20, 2],
    {
      up: [1, 0, 21, 1],
      down: [21, 0, 41, 1],
      west: [0, 1, 1, 41],
      south: [1, 1, 21, 41],
      east: [21, 1, 22, 41],
      north: [22, 1, 42, 41]
    },
    flagTex
  )

  return {
    quads: [...poleQuads, ...barQuads, ...clothQuads],
    gui: {
      rotation: baseModel.displayGui.rotation ?? [30, 20, 0],
      translation: [0, 0, 0],
      scale: [0.5, 0.5, 0.5]
    },
    guiLight: 'front'
  }
}

const SIDE_LIGHT_0 = normalize([-0.5, 0.8, 0.33])
const SIDE_LIGHT_1 = normalize([-0.1, 0.5, 0.86])
const FRONT_LIGHT_0 = normalize([-0.25, 0.25, 0.95])
const FRONT_LIGHT_1 = normalize([0.15, 0.15, 0.98])

function computeLighting(normal, guiLight) {
  const l0 = guiLight === 'front' ? FRONT_LIGHT_0 : SIDE_LIGHT_0
  const l1 = guiLight === 'front' ? FRONT_LIGHT_1 : SIDE_LIGHT_1
  const d0 = Math.max(0, dot(normal, l0))
  const d1 = Math.max(0, dot(normal, l1))
  return Math.min(1, 0.4 + 0.6 * (d0 + d1))
}

function edgeFunction(ax, ay, bx, by, px, py) {
  return (bx - ax) * (py - ay) - (by - ay) * (px - ax)
}

function textureHasTranslucency(tex) {
  if (tex._hasTranslucency !== undefined) return tex._hasTranslucency
  let has = false
  for (let i = 3; i < tex.data.length; i += 4) {
    const a = tex.data[i]
    if (a > 0 && a < 255) {
      has = true
      break
    }
  }
  tex._hasTranslucency = has
  return has
}

function rasterizeScene(quads, gui, guiLight, size) {
  const colorBuf = new Uint8ClampedArray(size * size * 4)
  const zBuf = new Float32Array(size * size)
  zBuf.fill(-Infinity)

  const opaqueList = []
  const translucentList = []

  for (const quad of quads) {
    const viewVerts = quad.verts.map((v) => applyGuiTransform(v, gui))
    const normal = normalize(cross(sub(viewVerts[1], viewVerts[0]), sub(viewVerts[2], viewVerts[0])))

    if (normal[2] <= 1e-6) continue

    const avgZ = (viewVerts[0][2] + viewVerts[1][2] + viewVerts[2][2] + viewVerts[3][2]) / 4
    const entry = { quad, viewVerts, normal, avgZ }
    if (textureHasTranslucency(quad.texture)) {
      translucentList.push(entry)
    } else {
      opaqueList.push(entry)
    }
  }

  translucentList.sort((a, b) => a.avgZ - b.avgZ)
  const ordered = [...opaqueList, ...translucentList]

  for (const { quad, viewVerts, normal } of ordered) {
    const shade = computeLighting(normal, guiLight)
    const screenVerts = viewVerts.map((v, i) => [
      (v[0] + 0.5) * size,
      (0.5 - v[1]) * size,
      v[2],
      quad.uvs[i][0],
      quad.uvs[i][1]
    ])

    const triangles = [
      [screenVerts[0], screenVerts[1], screenVerts[2]],
      [screenVerts[0], screenVerts[2], screenVerts[3]]
    ]

    const { width: texW, height: texH, data: texData } = quad.texture
    const [tintR, tintG, tintB] = quad.tint

    for (const [a, b, c] of triangles) {
      // In screen coordinates (Y down), CCW world triangles appear clockwise (negative signed area)
      const area = edgeFunction(a[0], a[1], b[0], b[1], c[0], c[1])
      if (Math.abs(area) < 1e-8) continue

      const sign = area > 0 ? 1 : -1
      const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])))
      const maxX = Math.min(size - 1, Math.ceil(Math.max(a[0], b[0], c[0])))
      const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])))
      const maxY = Math.min(size - 1, Math.ceil(Math.max(a[1], b[1], c[1])))

      for (let py = minY; py <= maxY; py++) {
        const cy = py + 0.5
        for (let px = minX; px <= maxX; px++) {
          const cx = px + 0.5
          const w0 = edgeFunction(b[0], b[1], c[0], c[1], cx, cy) * sign
          const w1 = edgeFunction(c[0], c[1], a[0], a[1], cx, cy) * sign
          const w2 = edgeFunction(a[0], a[1], b[0], b[1], cx, cy) * sign

          const eps = -1e-6 * Math.abs(area)
          if (w0 < eps || w1 < eps || w2 < eps) continue

          const invArea = 1 / (area * sign)
          const b0 = w0 * invArea
          const b1 = w1 * invArea
          const b2 = w2 * invArea

          const z = b0 * a[2] + b1 * b[2] + b2 * c[2]
          const pixelIdx = py * size + px
          if (z < zBuf[pixelIdx] - 1e-5) continue

          const u = b0 * a[3] + b1 * b[3] + b2 * c[3]
          const v = b0 * a[4] + b1 * b[4] + b2 * c[4]
          const tx = Math.min(texW - 1, Math.max(0, Math.floor(u)))
          const ty = Math.min(texH - 1, Math.max(0, Math.floor(v)))

          const tOff = (ty * texW + tx) * 4
          const srcA = texData[tOff + 3]
          if (srcA === 0) continue

          const srcR = Math.round((texData[tOff] * tintR * shade) / 255)
          const srcG = Math.round((texData[tOff + 1] * tintG * shade) / 255)
          const srcB = Math.round((texData[tOff + 2] * tintB * shade) / 255)

          const dstOff = pixelIdx * 4
          if (srcA === 255 || colorBuf[dstOff + 3] === 0) {
            colorBuf[dstOff] = srcR
            colorBuf[dstOff + 1] = srcG
            colorBuf[dstOff + 2] = srcB
            colorBuf[dstOff + 3] = srcA
          } else {
            const sa = srcA / 255
            const da = colorBuf[dstOff + 3] / 255
            const outA = sa + da * (1 - sa)
            colorBuf[dstOff] = Math.round((srcR * sa + colorBuf[dstOff] * da * (1 - sa)) / outA)
            colorBuf[dstOff + 1] = Math.round((srcG * sa + colorBuf[dstOff + 1] * da * (1 - sa)) / outA)
            colorBuf[dstOff + 2] = Math.round((srcB * sa + colorBuf[dstOff + 2] * da * (1 - sa)) / outA)
            colorBuf[dstOff + 3] = Math.round(outA * 255)
          }

          if (srcA === 255) {
            zBuf[pixelIdx] = Math.max(zBuf[pixelIdx], z)
          }
        }
      }
    }
  }

  return new Uint8Array(colorBuf.buffer)
}

// ============================================================================
// Target Registry & CLI
// ============================================================================

const STYLE_HEADGEAR_GROUPS = [
  'angel_circle',
  'cat_ear',
  'deer_horn',
  'demon_corner',
  'rabbit_ear'
]

const DYE_COLORS = [
  'white',
  'light_gray',
  'gray',
  'black',
  'brown',
  'red',
  'orange',
  'yellow',
  'lime',
  'green',
  'cyan',
  'light_blue',
  'blue',
  'purple',
  'magenta',
  'pink'
]

const AUCTION_FURNITURE_IDS = [
  'aquarium', 'sailfish_trophy', 'anchor', 'buoy_lamp', 'fishing_rack', 'frostvow',
  'catnip_pot', 'paw_lamp', 'cat_tree', 'cat_feeder', 'cat_bed', 'pyreheart',
  'christmas_tree', 'brick_fireplace', 'gingerbread_house', 'christmas_sleigh', 'voidmaw',
  'beach_lounger', 'ship_wheel', 'ship_in_bottle', 'shell_lamp', 'lifebuoy_rack',
  'anniversary_box', 'training_dummy', 'gorge_skull', 'tnt_run_tiers', 'gacha_machine',
  'labyrinth_chest', 'one_block_island', 'boss_trophy', 'mahjong_table', 'mana_crystal_stand'
]

const MONTHLY_FURNITURE_IDS = [
  'snowy_cocoa', 'snowy_yarn', 'snowy_stove', 'snowy_kotatsu',
  'snowy_rocker', 'snowy_window'
]

const PUBLISHED_EXTRA_FURNITURE_IDS = [
  'paw_chest_tier.1', 'paw_chest_tier.2', 'paw_chest_tier.3',
  'paw_chest_tier.4', 'paw_chest_tier.5', 'paw_chest_tier.6',
  'paw_chest_tier.7', 'little_snowman'
]

const UNANNOUNCED_FURNITURE_IDS = [
  'garden_birdhouse', 'garden_bonsai', 'garden_can', 'garden_cart', 'garden_daisies', 'garden_fountain',
  'lunar_candy', 'lunar_drum', 'lunar_firecrackers', 'lunar_koi', 'lunar_lantern', 'lunar_money_tree',
  'seaside_buoy', 'seaside_castle', 'seaside_lighthouse', 'seaside_lounger', 'seaside_pail', 'seaside_sailboat',
  'valentine_cake', 'valentine_chocolates', 'valentine_dinner', 'valentine_loveseat', 'valentine_mailbox', 'valentine_roses',
  'witch_broom', 'witch_cauldron', 'witch_crystal', 'witch_lectern', 'witch_mirror', 'witch_potions'
]

const LABYRINTH_RELIC_LIBRARY_IDS = [
  'inkwell', 'wax_seal', 'hand_bell', 'thread_spool', 'bitten_book',
  'card_drawer', 'scroll_pile', 'book_press', 'cat_bookends', 'hollow_helm',
  'candelabra', 'chained_grimoire', 'curator_halo', 'grand_tome', 'mini_library'
]

const LABYRINTH_RELIC_ROOTS_IDS = [
  'sap_lantern', 'lichen_stone', 'spore_sac', 'mushroom_trio', 'stalactite_horn',
  'root_claw', 'beetle_specimen', 'rune_tablet', 'morel_lamp', 'guardian_mask',
  'cave_diorama', 'sap_heart', 'root_sapling'
]

const LABYRINTH_PROP_IDS = ['fountain', 'fountain_dry', 'pot', 'remains']

const TARGETS = [
  {
    id: 'grass_block',
    kind: 'block',
    model: 'minecraft:block/grass_block',
    item: 'minecraft:grass_block',
    out: 'textures/block/grass_block.png'
  },
  {
    id: 'bedrock',
    kind: 'block',
    model: 'minecraft:block/bedrock',
    out: 'textures/block/bedrock.png'
  },
  {
    id: 'enchant_breakthrough_table',
    kind: 'block',
    model: 'minecraft:block/custom/enchant_breakthrough_table',
    out: 'textures/block/custom/enchant_breakthrough_table.png'
  },
  {
    id: 'boss_trial_chest',
    kind: 'block',
    model: 'minecraft:block/custom/boss_trial_chest',
    out: 'textures/block/custom/boss_trial_chest.png'
  },
  {
    id: 'boss_trial_empty_chest',
    kind: 'block',
    model: 'minecraft:block/custom/boss_trial_empty_chest',
    out: 'textures/block/custom/boss_trial_empty_chest.png'
  },
  {
    id: 'infinite_labyrinth_chest_common',
    kind: 'block',
    model: 'minecraft:block/custom/infinite_labyrinth_chest_common',
    out: 'textures/block/custom/infinite_labyrinth_chest_common.png'
  },
  {
    id: 'infinite_labyrinth_chest_rare',
    kind: 'block',
    model: 'minecraft:block/custom/infinite_labyrinth_chest_rare',
    out: 'textures/block/custom/infinite_labyrinth_chest_rare.png'
  },
  {
    id: 'infinite_labyrinth_chest_legendary',
    kind: 'block',
    model: 'minecraft:block/custom/infinite_labyrinth_chest_legendary',
    out: 'textures/block/custom/infinite_labyrinth_chest_legendary.png'
  },
  {
    id: 'infinite_labyrinth_chest_mythic',
    kind: 'block',
    model: 'minecraft:block/custom/infinite_labyrinth_chest_mythic',
    out: 'textures/block/custom/infinite_labyrinth_chest_mythic.png'
  },
  {
    id: 'infinite_labyrinth_chest_opened',
    kind: 'block',
    model: 'minecraft:block/custom/infinite_labyrinth_chest_opened',
    out: 'textures/block/custom/infinite_labyrinth_chest_opened.png'
  },
  {
    id: 'magic_system_mana_block',
    kind: 'block',
    model: 'minecraft:block/custom/magic_system_mana_block',
    out: 'textures/block/custom/magic_system_mana_block.png'
  },
  {
    id: 'nekodragon_incubator',
    kind: 'block',
    model: 'minecraft:block/custom/nekodragon_incubator',
    out: 'textures/block/custom/nekodragon_incubator.png'
  },
  {
    id: 'arrow_block__up__off',
    kind: 'block',
    model: 'minecraft:block/custom/arrow_block__up__off',
    out: 'textures/block/custom/arrow_block__up__off.png'
  },
  {
    id: 'command_proxy__off',
    kind: 'block',
    model: 'minecraft:block/custom/command_proxy__off',
    out: 'textures/block/custom/command_proxy__off.png'
  },
  {
    id: 'power_disable_alarm__off',
    kind: 'block',
    model: 'minecraft:block/custom/power_disable_alarm__off',
    out: 'textures/block/custom/power_disable_alarm__off.png'
  },
  {
    id: 'power_enable_alarm__off',
    kind: 'block',
    model: 'minecraft:block/custom/power_enable_alarm__off',
    out: 'textures/block/custom/power_enable_alarm__off.png'
  },
  {
    id: 'bat_exile_core__off',
    kind: 'block',
    model: 'minecraft:block/custom/bat_exile_core__off',
    out: 'textures/block/custom/bat_exile_core__off.png'
  },
  {
    id: 'landmark__off',
    kind: 'block',
    model: 'minecraft:block/custom/landmark__off',
    out: 'textures/block/custom/landmark__off.png'
  },
  {
    id: 'enderman_exile_core__off',
    kind: 'block',
    model: 'minecraft:block/custom/enderman_exile_core__off',
    out: 'textures/block/custom/enderman_exile_core__off.png'
  },
  {
    id: 'gift_box',
    kind: 'block',
    model: 'minecraft:block/custom/gift_box',
    out: 'textures/block/custom/gift_box.png'
  },
  {
    id: 'damaged_gift_box',
    kind: 'block',
    model: 'minecraft:block/custom/damaged_gift_box',
    out: 'textures/block/custom/damaged_gift_box.png'
  },
  {
    id: 'surprise_box',
    kind: 'block',
    model: 'minecraft:block/custom/surprise_box',
    out: 'textures/block/custom/surprise_box.png'
  },
  {
    id: 'damaged_surprise_box',
    kind: 'block',
    model: 'minecraft:block/custom/damaged_surprise_box',
    out: 'textures/block/custom/damaged_surprise_box.png'
  },
  {
    id: 'nether_bricks',
    kind: 'block',
    model: 'minecraft:block/nether_bricks',
    out: 'textures/block/nether_bricks.png'
  },
  {
    id: 'end_stone',
    kind: 'block',
    model: 'minecraft:block/end_stone',
    out: 'textures/block/end_stone.png'
  },
  {
    id: 'hay_block',
    kind: 'block',
    model: 'minecraft:block/hay_block',
    out: 'textures/block/hay_block.png'
  },
  {
    id: 'stone',
    kind: 'block',
    model: 'minecraft:block/stone',
    out: 'textures/block/stone.png'
  },
  {
    id: 'sculk',
    kind: 'block',
    model: 'minecraft:block/sculk',
    out: 'textures/block/sculk.png'
  },
  {
    id: 'mossy_cobblestone',
    kind: 'block',
    model: 'minecraft:block/mossy_cobblestone',
    out: 'textures/block/mossy_cobblestone.png'
  },
  {
    id: 'stone_bricks',
    kind: 'block',
    model: 'minecraft:block/stone_bricks',
    out: 'textures/block/stone_bricks.png'
  },
  // Advancement block & entity icons
  {
    id: 'beacon',
    kind: 'block',
    model: 'minecraft:block/beacon',
    out: 'textures/block/beacon.png'
  },
  {
    id: 'bee_nest',
    kind: 'block',
    model: 'minecraft:block/bee_nest_empty',
    out: 'textures/block/bee_nest.png'
  },
  {
    id: 'chiseled_bookshelf',
    kind: 'block',
    model: 'minecraft:block/chiseled_bookshelf_inventory',
    out: 'textures/block/chiseled_bookshelf.png'
  },
  {
    id: 'chiseled_tuff',
    kind: 'block',
    model: 'minecraft:block/chiseled_tuff',
    out: 'textures/block/chiseled_tuff.png'
  },
  {
    id: 'copper_bulb',
    kind: 'block',
    model: 'minecraft:block/copper_bulb',
    out: 'textures/block/copper_bulb.png'
  },
  {
    id: 'crafter',
    kind: 'block',
    model: 'minecraft:block/crafter',
    out: 'textures/block/crafter.png'
  },
  {
    id: 'creaking_heart',
    kind: 'block',
    model: 'minecraft:block/creaking_heart',
    out: 'textures/block/creaking_heart.png'
  },
  {
    id: 'crying_obsidian',
    kind: 'block',
    model: 'minecraft:block/crying_obsidian',
    out: 'textures/block/crying_obsidian.png'
  },
  {
    id: 'dragon_egg',
    kind: 'block',
    model: 'minecraft:block/dragon_egg',
    out: 'textures/block/dragon_egg.png'
  },
  {
    id: 'dried_ghast',
    kind: 'block',
    model: 'minecraft:block/dried_ghast_hydration_0',
    out: 'textures/block/dried_ghast.png'
  },
  {
    id: 'honey_block',
    kind: 'block',
    model: 'minecraft:block/honey_block',
    out: 'textures/block/honey_block.png'
  },
  {
    id: 'jukebox',
    kind: 'block',
    model: 'minecraft:block/jukebox',
    out: 'textures/block/jukebox.png'
  },
  {
    id: 'lightning_rod',
    kind: 'block',
    model: 'minecraft:block/lightning_rod',
    out: 'textures/block/lightning_rod.png'
  },
  {
    id: 'lodestone',
    kind: 'block',
    model: 'minecraft:block/lodestone',
    out: 'textures/block/lodestone.png'
  },
  {
    id: 'note_block',
    kind: 'block',
    model: 'minecraft:block/note_block',
    out: 'textures/block/note_block.png'
  },
  {
    id: 'obsidian',
    kind: 'block',
    model: 'minecraft:block/obsidian',
    out: 'textures/block/obsidian.png'
  },
  {
    id: 'polished_blackstone_bricks',
    kind: 'block',
    model: 'minecraft:block/polished_blackstone_bricks',
    out: 'textures/block/polished_blackstone_bricks.png'
  },
  {
    id: 'purpur_block',
    kind: 'block',
    model: 'minecraft:block/purpur_block',
    out: 'textures/block/purpur_block.png'
  },
  {
    id: 'red_nether_bricks',
    kind: 'block',
    model: 'minecraft:block/red_nether_bricks',
    out: 'textures/block/red_nether_bricks.png'
  },
  {
    id: 'redstone_ore',
    kind: 'block',
    model: 'minecraft:block/redstone_ore',
    out: 'textures/block/redstone_ore.png'
  },
  {
    id: 'respawn_anchor',
    kind: 'block',
    model: 'minecraft:block/respawn_anchor_0',
    out: 'textures/block/respawn_anchor.png'
  },
  {
    id: 'sculk_catalyst',
    kind: 'block',
    model: 'minecraft:block/sculk_catalyst',
    out: 'textures/block/sculk_catalyst.png'
  },
  {
    id: 'sculk_sensor',
    kind: 'block',
    model: 'minecraft:block/sculk_sensor_inactive',
    out: 'textures/block/sculk_sensor.png'
  },
  {
    id: 'target',
    kind: 'block',
    model: 'minecraft:block/target',
    out: 'textures/block/target.png'
  },
  {
    id: 'tnt',
    kind: 'block',
    model: 'minecraft:block/tnt',
    out: 'textures/block/tnt.png'
  },
  {
    id: 'verdant_froglight',
    kind: 'block',
    model: 'minecraft:block/verdant_froglight',
    out: 'textures/block/verdant_froglight.png'
  },
  {
    id: 'chest',
    kind: 'chest',
    out: 'textures/block/chest.png'
  },
  {
    id: 'decorated_pot',
    kind: 'decorated_pot',
    out: 'textures/block/decorated_pot.png'
  },
  {
    id: 'red_bed',
    kind: 'red_bed',
    out: 'textures/block/red_bed.png'
  },
  {
    id: 'white_banner',
    kind: 'banner',
    out: 'textures/item/white_banner.png'
  },
  {
    id: 'shield',
    kind: 'shield',
    out: 'textures/item/shield.png'
  },
  {
    id: 'plush_frostbite',
    kind: 'block',
    model: 'minecraft:item/plush/frostbite',
    out: 'textures/item/plush/frostbite.png',
    size: 32
  },
  ...STYLE_HEADGEAR_GROUPS.flatMap((group) =>
    DYE_COLORS.map((color) => ({
      id: `style_${group}_${color}`,
      kind: 'block',
      model: `minecraft:item/style/${group}/${color}`,
      out: `textures/item/style/${group}/${color}.png`
    }))
  ),
  ...AUCTION_FURNITURE_IDS.map((id) => ({
    id: `furniture_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/furniture/${id}`,
    out: `textures/item/custom/furniture/${id}.png`
  })),
  ...MONTHLY_FURNITURE_IDS.map((id) => ({
    id: `furniture_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/furniture/${id}`,
    out: `textures/item/custom/furniture/${id}.png`
  })),
  ...PUBLISHED_EXTRA_FURNITURE_IDS.map((id) => ({
    id: `furniture_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/furniture/${id}`,
    out: `textures/item/custom/furniture/${id}.png`
  })),
  ...UNANNOUNCED_FURNITURE_IDS.map((id) => ({
    id: `furniture_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/furniture/${id}`,
    out: `textures/item/custom/furniture/${id}.png`
  })),
  ...LABYRINTH_RELIC_LIBRARY_IDS.map((id) => ({
    id: `relic_library_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/infinite_labyrinth/relic/library/${id}`,
    out: `textures/item/custom/infinite_labyrinth/relic/library/${id}.png`
  })),
  ...LABYRINTH_RELIC_ROOTS_IDS.map((id) => ({
    id: `relic_roots_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/infinite_labyrinth/relic/roots/${id}`,
    out: `textures/item/custom/infinite_labyrinth/relic/roots/${id}.png`
  })),
  ...LABYRINTH_PROP_IDS.map((id) => ({
    id: `labyrinth_prop_${id}`,
    kind: 'block',
    model: `minecraft:item/custom/infinite_labyrinth/prop/${id}`,
    out: `textures/item/custom/infinite_labyrinth/prop/${id}.png`,
    size: 96
  }))
]

function parseArgs(argv) {
  let size = null
  const selectedIds = []
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--size') {
      const next = Number(argv[++i])
      if (!Number.isInteger(next) || next < 16 || next > 512) {
        throw new Error(`Invalid --size value: ${argv[i]}`)
      }
      size = next
    } else if (arg.startsWith('--size=')) {
      const next = Number(arg.slice('--size='.length))
      if (!Number.isInteger(next) || next < 16 || next > 512) {
        throw new Error(`Invalid --size value: ${arg}`)
      }
      size = next
    } else if (!arg.startsWith('-')) {
      selectedIds.push(arg)
    } else {
      throw new Error(`Unknown option: ${arg}`)
    }
  }
  return { size, selectedIds }
}

function renderTarget(target, size) {
  let scene
  if (target.kind === 'block') {
    const model = loadBlockModel(target.model)
    const tints = loadItemTints(target.item)
    scene = {
      quads: buildBlockQuads(model, tints),
      gui: model.displayGui,
      guiLight: model.guiLight
    }
  } else if (target.kind === 'shield') {
    scene = buildShieldScene()
  } else if (target.kind === 'chest') {
    scene = buildChestScene()
  } else if (target.kind === 'decorated_pot') {
    scene = buildDecoratedPotScene()
  } else if (target.kind === 'red_bed') {
    scene = buildRedBedScene()
  } else if (target.kind === 'banner') {
    scene = buildBannerScene()
  } else {
    throw new Error(`Unsupported target kind: ${target.kind}`)
  }

  const rgba = rasterizeScene(scene.quads, scene.gui, scene.guiLight, size)
  const outPath = path.join(PUBLIC_DIR, target.out)
  writePng(outPath, size, size, rgba)
  return path.relative(ROOT_DIR, outPath).replace(/\\/g, '/')
}

function main() {
  if (!fs.existsSync(CATREALM_ASSETS) || !fs.existsSync(VANILLA_ASSETS)) {
    console.error('Error: Required local resource packs not found:')
    if (!fs.existsSync(CATREALM_ASSETS)) console.error(`  Missing: ${CATREALM_ASSETS}`)
    if (!fs.existsSync(VANILLA_ASSETS)) console.error(`  Missing: ${VANILLA_ASSETS}`)
    process.exit(1)
  }

  const { size, selectedIds } = parseArgs(process.argv.slice(2))
  const targets =
    selectedIds.length > 0
      ? selectedIds.map((id) => {
          const found = TARGETS.find((t) => t.id === id)
          if (!found) {
            throw new Error(`Unknown target "${id}". Available: ${TARGETS.map((t) => t.id).join(', ')}`)
          }
          return found
        })
      : TARGETS

  for (const target of targets) {
    const targetSize = size ?? target.size ?? DEFAULT_SIZE
    const relOut = renderTarget(target, targetSize)
    console.log(`[render:3d] ${target.id} -> ${relOut} (${targetSize}x${targetSize})`)
  }
}

main()
