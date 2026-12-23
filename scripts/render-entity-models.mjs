import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const CATREALM_ASSETS = path.join(ROOT_DIR, 'catrealm resourcepack', 'assets')
const VANILLA_ASSETS = path.join(ROOT_DIR, 'vanilla resourcepack', 'assets')
const PUBLIC_DIR = path.join(ROOT_DIR, 'docs', 'public')

const DEFAULT_SIZE = 512
const DEFAULT_SSAA = 2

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
  ihdr[8] = 8
  ihdr[9] = 6
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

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

const rawTextureCache = new Map()
const textureFrameCache = new Map()

function loadTexture(ref, frameIndex = 0) {
  const cacheKey = `${ref}#${frameIndex}`
  if (textureFrameCache.has(cacheKey)) return textureFrameCache.get(cacheKey)

  const filePath = resolveAsset('textures', ref, '.png')
  let entry = rawTextureCache.get(filePath)
  if (!entry) {
    const png = readPng(filePath)
    let anim = null
    const mcmetaPath = `${filePath}.mcmeta`
    if (fs.existsSync(mcmetaPath)) {
      const meta = JSON.parse(fs.readFileSync(mcmetaPath, 'utf8'))
      anim = meta.animation ?? {}
    }
    entry = { png, anim }
    rawTextureCache.set(filePath, entry)
  }

  const { png, anim } = entry
  if (!anim) {
    textureFrameCache.set(cacheKey, png)
    return png
  }

  const frameW = Math.min(png.width, anim.width ?? png.width)
  const frameH = Math.min(png.height, anim.height ?? png.width)
  if (frameW === png.width && frameH === png.height) {
    textureFrameCache.set(cacheKey, png)
    return png
  }

  const frameCount = Math.max(1, Math.floor(png.height / frameH))
  const clampedIdx = ((frameIndex % frameCount) + frameCount) % frameCount
  const yStart = clampedIdx * frameH

  const out = new Uint8Array(frameW * frameH * 4)
  for (let y = 0; y < frameH; y++) {
    const srcStart = ((yStart + y) * png.width) * 4
    const dstStart = y * frameW * 4
    out.set(png.data.subarray(srcStart, srcStart + frameW * 4), dstStart)
  }

  const sliced = { width: frameW, height: frameH, data: out }
  textureFrameCache.set(cacheKey, sliced)
  return sliced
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
  const elements = json.elements ?? parent?.elements ?? []

  return { textures, elements }
}

// ============================================================================
// 3D Math, Bone Hierarchy & Element Rotation (supports legacy + 1.21.11+ xyz)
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
  if (!rot) return v
  const ox = rot.origin?.[0] ?? 8
  const oy = rot.origin?.[1] ?? 8
  const oz = rot.origin?.[2] ?? 8
  let p = [v[0] - ox, v[1] - oy, v[2] - oz]

  if (rot.axis !== undefined && rot.angle) {
    if (rot.axis === 'x') p = rotateX(p, rot.angle)
    else if (rot.axis === 'y') p = rotateY(p, rot.angle)
    else if (rot.axis === 'z') p = rotateZ(p, rot.angle)
    if (rot.rescale) {
      const scale = 1 / Math.cos(Math.abs(rot.angle) * DEG2RAD)
      if (rot.axis === 'x') p = [p[0], p[1] * scale, p[2] * scale]
      else if (rot.axis === 'y') p = [p[0] * scale, p[1], p[2] * scale]
      else if (rot.axis === 'z') p = [p[0] * scale, p[1] * scale, p[2]]
    }
  } else if (rot.x || rot.y || rot.z) {
    p = rotateX(p, rot.x ?? 0)
    p = rotateY(p, rot.y ?? 0)
    p = rotateZ(p, rot.z ?? 0)
  }

  return [p[0] + ox, p[1] + oy, p[2] + oz]
}

function defaultFaceUv(faceName, from, to) {
  const [x0, y0, z0] = from
  const [x1, y1, z1] = to
  switch (faceName) {
    case 'up': return [x0, z0, x1, z1]
    case 'down': return [x0, 16 - z1, x1, 16 - z0]
    case 'north': return [16 - x1, 16 - y1, 16 - x0, 16 - y0]
    case 'south': return [x0, 16 - y1, x1, 16 - y0]
    case 'east': return [16 - z1, 16 - y1, 16 - z0, 16 - y0]
    case 'west': return [z0, 16 - y1, z1, 16 - y0]
    default: return [0, 0, 16, 16]
  }
}

function rotateUvCorners(corners, rotation = 0) {
  const steps = (((rotation / 90) | 0) % 4 + 4) % 4
  if (steps === 0) return corners
  const out = [...corners]
  for (let s = 0; s < steps; s++) {
    out.push(out.shift())
  }
  return out
}

function normalizeScale(scale) {
  if (scale === undefined) return [1, 1, 1]
  if (typeof scale === 'number') return [scale, scale, scale]
  return scale
}

function transformPointUpHierarchy(point, boneId, boneMap) {
  let p = point
  let curId = boneId
  const visited = new Set()
  while (curId) {
    if (visited.has(curId)) {
      throw new Error(`Circular bone parent detected at "${curId}"`)
    }
    visited.add(curId)
    const bone = boneMap.get(curId)
    if (!bone) {
      throw new Error(`Unknown parent bone "${curId}"`)
    }
    const [sx, sy, sz] = normalizeScale(bone.scale)
    p = [p[0] * sx, p[1] * sy, p[2] * sz]
    const [rx, ry, rz] = bone.rotation ?? [0, 0, 0]
    p = rotateX(p, rx)
    p = rotateY(p, ry)
    p = rotateZ(p, rz)
    const [ox, oy, oz] = bone.offset ?? [0, 0, 0]
    p = [p[0] + ox, p[1] + oy, p[2] + oz]
    curId = bone.parent
  }
  return p
}

function buildBoneQuads(model, bone, boneMap) {
  const quads = []
  const isEmissive = bone.emissive !== undefined ? bone.emissive : bone.id.endsWith('_glow')
  const frameIndex = bone.frameIndex ?? 0

  for (const element of model.elements) {
    const [x0, y0, z0] = element.from
    const [x1, y1, z1] = element.to

    const faceCoords = {
      up: [[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]],
      down: [[x0, y0, z1], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1]],
      north: [[x1, y1, z0], [x1, y0, z0], [x0, y0, z0], [x0, y1, z0]],
      south: [[x0, y1, z1], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1]],
      east: [[x1, y1, z1], [x1, y0, z1], [x1, y0, z0], [x1, y1, z0]],
      west: [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]]
    }

    for (const [faceName, face] of Object.entries(element.faces ?? {})) {
      const coords = faceCoords[faceName]
      if (!coords) continue

      const texRef = resolveTextureRef(face.texture, model.textures)
      if (!texRef) continue
      const texture = loadTexture(texRef, frameIndex)

      const [u0, v0, u1, v1] = face.uv ?? defaultFaceUv(faceName, element.from, element.to)
      const uvCorners = rotateUvCorners(
        [[u0, v0], [u0, v1], [u1, v1], [u1, v0]],
        face.rotation ?? 0
      ).map(([u, v]) => [(u / 16) * texture.width, (v / 16) * texture.height])

      const worldVerts = coords.map((pt) => {
        const rotated = applyElementRotation(pt, element.rotation)
        const centered = [rotated[0] - 8, rotated[1] - 8, rotated[2] - 8]
        return transformPointUpHierarchy(centered, bone.id, boneMap)
      })

      quads.push({
        verts: worldVerts,
        uvs: uvCorners,
        texture,
        emissive: isEmissive,
        boneId: bone.id
      })
    }
  }

  return quads
}

function buildRigQuads(rigDef) {
  const boneMap = new Map()
  for (const bone of rigDef.bones) {
    boneMap.set(bone.id, bone)
  }

  const quads = []
  for (const bone of rigDef.bones) {
    if (bone.visible === false || !bone.model) continue
    const model = loadBlockModel(bone.model)
    quads.push(...buildBoneQuads(model, bone, boneMap))
  }
  return quads
}

// ============================================================================
// Software Rasterizer with Auto-Framing, Region Translucency & 2x SSAA
// ============================================================================

const LIGHT_0 = normalize([-0.45, 0.72, 0.52])
const LIGHT_1 = normalize([0.45, 0.35, 0.82])

function computeLighting(normal, emissive) {
  if (emissive) return 1.0
  const d0 = Math.max(0, dot(normal, LIGHT_0))
  const d1 = Math.max(0, dot(normal, LIGHT_1))
  return Math.min(1, 0.48 + 0.52 * (0.7 * d0 + 0.45 * d1))
}

function edgeFunction(ax, ay, bx, by, px, py) {
  return (bx - ax) * (py - ay) - (by - ay) * (px - ax)
}

function regionHasTranslucency(tex, uvs) {
  let minU = Infinity
  let maxU = -Infinity
  let minV = Infinity
  let maxV = -Infinity
  for (const [u, v] of uvs) {
    if (u < minU) minU = u
    if (u > maxU) maxU = u
    if (v < minV) minV = v
    if (v > maxV) maxV = v
  }
  const x0 = Math.max(0, Math.floor(minU))
  const x1 = Math.min(tex.width - 1, Math.ceil(maxU))
  const y0 = Math.max(0, Math.floor(minV))
  const y1 = Math.min(tex.height - 1, Math.ceil(maxV))
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const a = tex.data[(y * tex.width + x) * 4 + 3]
      if (a > 0 && a < 255) return true
    }
  }
  return false
}

function downsamplePremultiplied(src, srcSize, outSize, factor) {
  const dst = new Uint8ClampedArray(outSize * outSize * 4)
  for (let y = 0; y < outSize; y++) {
    for (let x = 0; x < outSize; x++) {
      let sumR = 0
      let sumG = 0
      let sumB = 0
      let sumA = 0
      for (let dy = 0; dy < factor; dy++) {
        const sy = y * factor + dy
        for (let dx = 0; dx < factor; dx++) {
          const sx = x * factor + dx
          const sOff = (sy * srcSize + sx) * 4
          const a = src[sOff + 3] / 255
          sumR += src[sOff] * a
          sumG += src[sOff + 1] * a
          sumB += src[sOff + 2] * a
          sumA += a
        }
      }
      const dOff = (y * outSize + x) * 4
      if (sumA > 1e-6) {
        dst[dOff] = Math.round(sumR / sumA)
        dst[dOff + 1] = Math.round(sumG / sumA)
        dst[dOff + 2] = Math.round(sumB / sumA)
        dst[dOff + 3] = Math.round((sumA / (factor * factor)) * 255)
      }
    }
  }
  return dst
}

function rasterizeEntity(quads, size, options = {}) {
  const yaw = options.yaw ?? 22
  const pitch = options.pitch ?? 10
  const padding = options.padding ?? 0.08
  const ssaa = options.ssaa ?? DEFAULT_SSAA

  const renderSize = size * ssaa
  const colorBuf = new Uint8ClampedArray(renderSize * renderSize * 4)
  const zBuf = new Float32Array(renderSize * renderSize)
  zBuf.fill(-Infinity)

  const opaqueList = []
  const translucentList = []

  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity

  for (const quad of quads) {
    const viewVerts = quad.verts.map((v) => rotateX(rotateY(v, yaw), pitch))
    for (const v of viewVerts) {
      if (v[0] < minX) minX = v[0]
      if (v[0] > maxX) maxX = v[0]
      if (v[1] < minY) minY = v[1]
      if (v[1] > maxY) maxY = v[1]
    }

    const normal = normalize(cross(sub(viewVerts[1], viewVerts[0]), sub(viewVerts[2], viewVerts[0])))
    if (normal[2] <= 1e-6) continue

    const avgZ = (viewVerts[0][2] + viewVerts[1][2] + viewVerts[2][2] + viewVerts[3][2]) / 4
    const entry = { quad, viewVerts, normal, avgZ }
    if (regionHasTranslucency(quad.texture, quad.uvs)) {
      translucentList.push(entry)
    } else {
      opaqueList.push(entry)
    }
  }

  const spanX = Math.max(1e-4, maxX - minX)
  const spanY = Math.max(1e-4, maxY - minY)
  const centerX = (minX + maxX) / 2
  const centerY = (minY + maxY) / 2
  const usable = renderSize * (1 - padding * 2)
  const pxScale = usable / Math.max(spanX, spanY)
  const half = renderSize / 2

  translucentList.sort((a, b) => a.avgZ - b.avgZ)
  const ordered = [...opaqueList, ...translucentList]

  for (const { quad, viewVerts, normal } of ordered) {
    const shade = computeLighting(normal, quad.emissive)
    const screenVerts = viewVerts.map((v, i) => [
      half + (v[0] - centerX) * pxScale,
      half - (v[1] - centerY) * pxScale,
      v[2],
      quad.uvs[i][0],
      quad.uvs[i][1]
    ])

    const triangles = [
      [screenVerts[0], screenVerts[1], screenVerts[2]],
      [screenVerts[0], screenVerts[2], screenVerts[3]]
    ]

    const { width: texW, height: texH, data: texData } = quad.texture

    for (const [a, b, c] of triangles) {
      const area = edgeFunction(a[0], a[1], b[0], b[1], c[0], c[1])
      if (Math.abs(area) < 1e-8) continue

      const sign = area > 0 ? 1 : -1
      const bMinX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])))
      const bMaxX = Math.min(renderSize - 1, Math.ceil(Math.max(a[0], b[0], c[0])))
      const bMinY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])))
      const bMaxY = Math.min(renderSize - 1, Math.ceil(Math.max(a[1], b[1], c[1])))

      for (let py = bMinY; py <= bMaxY; py++) {
        const cy = py + 0.5
        for (let px = bMinX; px <= bMaxX; px++) {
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
          const pixelIdx = py * renderSize + px
          if (z < zBuf[pixelIdx] - 1e-5) continue

          const u = b0 * a[3] + b1 * b[3] + b2 * c[3]
          const v = b0 * a[4] + b1 * b[4] + b2 * c[4]
          const tx = Math.min(texW - 1, Math.max(0, Math.floor(u)))
          const ty = Math.min(texH - 1, Math.max(0, Math.floor(v)))

          const tOff = (ty * texW + tx) * 4
          const srcA = texData[tOff + 3]
          if (srcA === 0) continue

          const srcR = Math.round(texData[tOff] * shade)
          const srcG = Math.round(texData[tOff + 1] * shade)
          const srcB = Math.round(texData[tOff + 2] * shade)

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

  return ssaa > 1 ? downsamplePremultiplied(colorBuf, renderSize, size, ssaa) : colorBuf
}

// ============================================================================
// Entity Rig Definitions
// ============================================================================

const MAGE_BASE = 'minecraft:item/custom/entity_skeleton/boss_trial_mage'

const ENTITY_RIGS = [
  {
    id: 'boss_trial_mage',
    out: 'images/creatures/boss_trial_mage.png',
    yaw: 18,
    pitch: 8,
    padding: 0.08,
    bones: [
      // Body / robe root
      { id: 'robe', model: `${MAGE_BASE}/robe`, offset: [0, 0, 0], rotation: [0, 0, 0] },
      { id: 'cape', model: `${MAGE_BASE}/cape`, parent: 'robe', offset: [0, 13.0, -2.5], rotation: [12, 0, 0] },
      { id: 'collar', model: `${MAGE_BASE}/collar`, parent: 'robe', offset: [0, 12.8, -3.2], rotation: [-14, 0, 0] },
      { id: 'tabard', model: `${MAGE_BASE}/tabard`, parent: 'robe', offset: [0, 8.6, 3.1], rotation: [-6, 0, 0] },
      { id: 'tasset_l', model: `${MAGE_BASE}/tasset_l`, parent: 'robe', offset: [2.9, 8.5, 1.9], rotation: [-8, 36, -12] },
      { id: 'tasset_r', model: `${MAGE_BASE}/tasset_r`, parent: 'robe', offset: [-2.9, 8.5, 1.9], rotation: [-8, -36, 12] },
      { id: 'charm', model: `${MAGE_BASE}/charm`, parent: 'robe', offset: [3.9, 8.3, 1.5], rotation: [0, 22, -8] },

      // Head group
      { id: 'head', parent: 'robe', offset: [0, 15.0, 0], rotation: [3, 6, 0] },
      { id: 'hood', model: `${MAGE_BASE}/hood`, parent: 'head', offset: [0, 0, 0] },
      { id: 'skull', model: `${MAGE_BASE}/skull`, parent: 'head', offset: [0, 5.0, 0.6] },
      { id: 'jaw', model: `${MAGE_BASE}/jaw`, parent: 'head', offset: [0, 2.1, -1.4], rotation: [6, 0, 0] },
      { id: 'eyes_glow', model: `${MAGE_BASE}/eyes_glow`, parent: 'skull', offset: [0, -0.45, 4.0], emissive: true },
      { id: 'eyefire_glow', model: `${MAGE_BASE}/eyefire_glow`, parent: 'skull', offset: [0, -0.35, 4.1], emissive: true },
      { id: 'crown', model: `${MAGE_BASE}/crown`, parent: 'head', offset: [0, 8.6, 0.0] },
      { id: 'gem_fire_glow', model: `${MAGE_BASE}/gem_fire_glow`, parent: 'crown', offset: [-3.5, 2.4, 5.65], scale: 0.62, emissive: true },
      { id: 'gem_wind_glow', model: `${MAGE_BASE}/gem_wind_glow`, parent: 'crown', offset: [0, 3.65, 5.65], scale: 0.68, emissive: true },
      { id: 'gem_frost_glow', model: `${MAGE_BASE}/gem_frost_glow`, parent: 'crown', offset: [3.5, 2.4, 5.65], scale: 0.62, emissive: true },

      // Left arm (raised outward casting pose, tucked cleanly under shoulder mantle)
      { id: 'arm_l', model: `${MAGE_BASE}/arm_l`, parent: 'robe', offset: [4.6, 13.6, 0.0], rotation: [-20, 0, 18] },
      { id: 'hand_l', model: `${MAGE_BASE}/hand_l`, parent: 'arm_l', offset: [0.3, -13.2, 0.0] },

      // Right arm (extended outward holding staff cleanly beside body)
      { id: 'arm_r', model: `${MAGE_BASE}/arm_r`, parent: 'robe', offset: [-4.8, 13.6, 0.0], rotation: [-30, 0, -18] },
      { id: 'hand_r', model: `${MAGE_BASE}/hand_r`, parent: 'arm_r', offset: [-0.3, -13.2, 0.0] },
      { id: 'staff', model: `${MAGE_BASE}/staff`, parent: 'hand_r', offset: [-0.8, -1.5, 0.8], rotation: [24, 0, 14] },
      { id: 'orb_glow', model: `${MAGE_BASE}/orb_glow`, parent: 'staff', offset: [0, 21.1, 0], scale: 0.68, emissive: true },

      // Floating elemental familiars in triangle halo
      { id: 'fam_fire_glow', model: `${MAGE_BASE}/fam_fire_glow`, parent: 'robe', offset: [-12.5, 23.5, -1.5], scale: 0.85, emissive: true },
      { id: 'fam_wind_glow', model: `${MAGE_BASE}/fam_wind_glow`, parent: 'robe', offset: [0.0, 34.0, -3.5], scale: 0.85, emissive: true },
      { id: 'fam_frost_glow', model: `${MAGE_BASE}/fam_frost_glow`, parent: 'robe', offset: [12.5, 23.5, -1.5], scale: 0.85, emissive: true }
    ]
  }
]

// ============================================================================
// CLI
// ============================================================================

function parseArgs(argv) {
  let size = DEFAULT_SIZE
  let yaw = null
  let pitch = null
  let outOverride = null
  const selectedIds = []

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--size') size = Number(argv[++i])
    else if (arg.startsWith('--size=')) size = Number(arg.slice('--size='.length))
    else if (arg === '--yaw') yaw = Number(argv[++i])
    else if (arg.startsWith('--yaw=')) yaw = Number(arg.slice('--yaw='.length))
    else if (arg === '--pitch') pitch = Number(argv[++i])
    else if (arg.startsWith('--pitch=')) pitch = Number(arg.slice('--pitch='.length))
    else if (arg === '--out') outOverride = argv[++i]
    else if (arg.startsWith('--out=')) outOverride = arg.slice('--out='.length)
    else if (!arg.startsWith('-')) selectedIds.push(arg)
    else throw new Error(`Unknown option: ${arg}`)
  }

  if (!Number.isInteger(size) || size < 64 || size > 2048) {
    throw new Error(`Invalid --size value: ${size}`)
  }
  return { size, yaw, pitch, outOverride, selectedIds }
}

function main() {
  if (!fs.existsSync(CATREALM_ASSETS) || !fs.existsSync(VANILLA_ASSETS)) {
    console.error('Error: Required local resource packs not found:')
    if (!fs.existsSync(CATREALM_ASSETS)) console.error(`  Missing: ${CATREALM_ASSETS}`)
    if (!fs.existsSync(VANILLA_ASSETS)) console.error(`  Missing: ${VANILLA_ASSETS}`)
    process.exit(1)
  }

  const { size, yaw, pitch, outOverride, selectedIds } = parseArgs(process.argv.slice(2))
  const targets =
    selectedIds.length > 0
      ? selectedIds.map((id) => {
          const found = ENTITY_RIGS.find((r) => r.id === id)
          if (!found) {
            throw new Error(`Unknown entity rig "${id}". Available: ${ENTITY_RIGS.map((r) => r.id).join(', ')}`)
          }
          return found
        })
      : ENTITY_RIGS

  if (outOverride && targets.length !== 1) {
    throw new Error('--out can only be used when rendering a single entity target')
  }

  for (const rig of targets) {
    const quads = buildRigQuads(rig)
    const rgba = rasterizeEntity(quads, size, {
      yaw: yaw ?? rig.yaw ?? 22,
      pitch: pitch ?? rig.pitch ?? 10,
      padding: rig.padding ?? 0.08
    })
    const outPath = outOverride
      ? path.resolve(ROOT_DIR, outOverride)
      : path.join(PUBLIC_DIR, rig.out)
    writePng(outPath, size, size, rgba)
    const relOut = path.relative(ROOT_DIR, outPath).replace(/\\/g, '/')
    console.log(`[render:entity] ${rig.id} -> ${relOut} (${size}x${size}, ${quads.length} quads)`)
  }
}

main()
