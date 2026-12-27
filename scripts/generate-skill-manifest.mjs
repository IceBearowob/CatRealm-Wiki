import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const esbuild = require('esbuild')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DATA_PATH = path.join(ROOT_DIR, 'docs', '.vitepress', 'theme', 'data', 'magicSystemData.ts')
const OUT_PATH = path.join(ROOT_DIR, 'tools', 'skill-recorder', 'src', 'main', 'resources', 'skills-manifest.json')

function loadMagicWeapons() {
  const result = esbuild.buildSync({
    entryPoints: [DATA_PATH],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node'
  })
  const mod = { exports: {} }
  const fn = new Function('exports', 'require', 'module', result.outputFiles[0].text)
  fn(mod.exports, require, mod)
  return mod.exports.MAGIC_WEAPONS
}

const CLOSE_SKILLS = new Set([
  'serpent_lash',
  'thunderflash',
  'thunderclap',
  'landslide',
  'rift',
  'frostguard_ring',
  'dragon_breath',
  'cold_breath',
  'meteor_flail',
  'leyline_tremor',
  'three_embers',
  'headwind'
])

const WIDE_SKILLS = new Set([
  'meteor',
  'wildfire_wave',
  'skyburn_sun',
  'blizzard',
  'frostfall',
  'absolute_zero',
  'storm_eye',
  'whirlwind',
  'all_winds',
  'storm_cloud',
  'heavens_wrath',
  'fissure',
  'giant_fist',
  'quicksand',
  'mountainfall',
  'starfall',
  'singularity',
  'antimatter_orb',
  'finality',
  'downdraft',
  'fire_tornado',
  'rolling_boulder',
  'eruption',
  'snowgale',
  'judgment_lance',
  'thundergale',
  'lodestone_shot',
  'ball_lightning',
  'gravity_well',
  'all_things',
  'hawkeye_shot'
])

const SUMMON_SKILLS = new Set([
  'firebird',
  'snow_owl',
  'falcon',
  'thunder_marten',
  'stone_golem',
  'eclipse_star'
])

// Per-skill custom recording timing & multi-cast choreography
const OVERRIDES = {
  // Multi-cast combos to showcase full mechanic
  scorch_brand: { recordSec: 3.4, clearWaitSec: 1.5, extraCasts: [{ delayTicks: 20, yawDelta: 0 }] },
  frostflame_twins: { recordSec: 3.4, clearWaitSec: 1.5, extraCasts: [{ delayTicks: 18, yawDelta: 0 }] },
  obsidian_prism: { recordSec: 4.5, clearWaitSec: 2.5, extraCasts: [{ delayTicks: 18, yawDelta: 18 }] },
  overload: { recordSec: 3.8, clearWaitSec: 1.5, extraCasts: [{ delayTicks: 14, yawDelta: 0 }, { delayTicks: 28, yawDelta: 0 }] },

  // Long telegraph / sustained ults
  skyburn_sun: { recordSec: 5.0, clearWaitSec: 4.0 },
  blizzard: { recordSec: 5.0, clearWaitSec: 2.5 },
  frostfall: { recordSec: 4.2, clearWaitSec: 1.8 },
  absolute_zero: { recordSec: 4.5, clearWaitSec: 2.0 },
  storm_eye: { recordSec: 4.8, clearWaitSec: 2.0 },
  whirlwind: { recordSec: 4.2, clearWaitSec: 2.0 },
  all_winds: { recordSec: 5.0, clearWaitSec: 6.0 },
  lightning_needle: { recordSec: 4.2, clearWaitSec: 3.0 },
  storm_cloud: { recordSec: 4.8, clearWaitSec: 6.0 },
  heavens_wrath: { recordSec: 5.0, clearWaitSec: 6.0 },
  quicksand: { recordSec: 4.2, clearWaitSec: 3.0 },
  mountainfall: { recordSec: 5.2, clearWaitSec: 2.5 },
  umbral_sigil: { recordSec: 5.8, clearWaitSec: 1.5 },
  singularity: { recordSec: 5.2, clearWaitSec: 2.0 },
  finality: { recordSec: 4.8, clearWaitSec: 1.8 },
  frostguard_ring: { recordSec: 4.5, clearWaitSec: 3.0 },
  fire_tornado: { recordSec: 4.5, clearWaitSec: 2.5 },
  lava_pool: { recordSec: 4.2, clearWaitSec: 3.0 },
  eruption: { recordSec: 4.8, clearWaitSec: 2.0 },
  dragon_breath: { recordSec: 4.0, clearWaitSec: 1.5 },
  cold_breath: { recordSec: 4.0, clearWaitSec: 1.5 },
  snowgale: { recordSec: 4.0, clearWaitSec: 1.5 },
  windsong: { recordSec: 4.0, clearWaitSec: 1.5 },
  static_net: { recordSec: 4.2, clearWaitSec: 3.0 },
  thundergale: { recordSec: 5.0, clearWaitSec: 7.5 },
  meteor_flail: { recordSec: 4.4, clearWaitSec: 1.5 },
  ball_lightning: { recordSec: 4.5, clearWaitSec: 2.5 },
  leyline_tremor: { recordSec: 4.2, clearWaitSec: 1.5 },
  gravity_well: { recordSec: 4.8, clearWaitSec: 2.0 },
  gaze: { recordSec: 4.0, clearWaitSec: 1.5 },
  three_embers: { recordSec: 4.5, clearWaitSec: 3.0 },
  all_things: { recordSec: 5.5, clearWaitSec: 3.0 },
  meteor: { recordSec: 4.0, clearWaitSec: 1.8 },
  starfall: { recordSec: 4.2, clearWaitSec: 1.8 },
  antimatter_orb: { recordSec: 4.2, clearWaitSec: 2.5 },
  rolling_boulder: { recordSec: 4.0, clearWaitSec: 2.0 }
}

const weapons = loadMagicWeapons()
const skills = []

for (const weapon of weapons) {
  for (const sk of weapon.skills) {
    let camera = 'normal'
    if (SUMMON_SKILLS.has(sk.key)) camera = 'summon'
    else if (WIDE_SKILLS.has(sk.key)) camera = 'wide'
    else if (CLOSE_SKILLS.has(sk.key)) camera = 'close'

    let recordSec = sk.stage === 1 ? 2.6 : sk.stage === 2 ? 3.5 : 4.5
    let clearWaitSec = sk.stage === 1 ? 1.2 : sk.stage === 2 ? 1.8 : 2.5
    if (camera === 'summon') {
      recordSec = 5.2
      clearWaitSec = 2.0
    }

    const ov = OVERRIDES[sk.key] || {}
    skills.push({
      key: sk.key,
      name: sk.name,
      weaponKey: weapon.key,
      weaponName: weapon.name,
      stage: sk.stage,
      camera: ov.camera || camera,
      recordSec: ov.recordSec ?? recordSec,
      clearWaitSec: ov.clearWaitSec ?? clearWaitSec,
      extraCasts: ov.extraCasts || []
    })
  }
}

const manifest = {
  version: 1,
  totalSkills: skills.length,
  pilotKeys: ['ember_bolt', 'skyburn_sun', 'stone_golem'],
  cameras: {
    close: { right: 11.5, up: 10.5, forward: 9.5, lookRight: 0.0, lookUp: 1.0, lookForward: 2.8, fov: 30 },
    normal: { right: 15.5, up: 13.0, forward: 12.0, lookRight: 0.0, lookUp: 1.0, lookForward: 4.2, fov: 30 },
    wide: { right: 23.0, up: 19.0, forward: 16.5, lookRight: 0.0, lookUp: 1.4, lookForward: 4.5, fov: 32 },
    summon: { right: 17.5, up: 14.5, forward: 13.0, lookRight: 0.0, lookUp: 1.3, lookForward: 4.6, fov: 30 }
  },
  skills
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true })
fs.writeFileSync(OUT_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8')

const counts = skills.reduce((acc, s) => ((acc[s.camera] = (acc[s.camera] || 0) + 1), acc), {})
const totalEstSec = skills.reduce((sum, s) => sum + s.recordSec + s.clearWaitSec + 0.5, 0)
console.log(`Generated ${OUT_PATH}`)
console.log(`Total skills: ${skills.length}`, counts, `Est full run: ${(totalEstSec / 60).toFixed(1)} min`)
