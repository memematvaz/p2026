// The Lain — vanilla JS implementation with real Gudak photos.
// Structure: Cover → Pile (draggable heap) → Mosaic (parallax scroll) → Final (text + portrait)

// ─── Cover title font cycling ────────────────────────────────────────────────

const FONTS = [
  { f: '"Bodoni Moda", serif',        w: 500, s: 'italic' },
  { f: '"Cormorant Garamond", serif', w: 500, s: 'italic' },
  { f: '"Italiana", serif',           w: 400, s: 'normal' },
  { f: '"Playfair Display", serif',   w: 800, s: 'normal' },
  { f: '"Inter", sans-serif',         w: 900, s: 'normal' },
  { f: '"Archivo Black", sans-serif', w: 400, s: 'normal' },
  { f: '"Space Mono", monospace',     w: 700, s: 'normal' },
]

// ─── Seeded random (used for layout + parallax depth) ────────────────────────

function srand(seed) {
  let s = seed
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 }
}

// ─── Photo data ───────────────────────────────────────────────────────────────
// All 483 Gudak photos — 4:3 ratio (4160×3120 original)

const COVER_FILE = '20180526_114737_16.jpg'

const PHOTO_FILES = [
  '20180419_164027_13.jpg','20180419_164039_12.jpg','20180419_164055_11.jpg',
  '20180419_164126_10.jpg','20180419_164127_9.jpg','20180419_164347_4.jpg',
  '20180419_164545_2.jpg','20180419_164728_1.jpg','20180419_164803_0.jpg',
  '20180419_211131_16.jpg','20180420_104311_13.jpg','20180420_104329_12.jpg',
  '20180420_104342_11.jpg','20180420_104421_9.jpg','20180420_104623_8.jpg',
  '20180420_104742_7.jpg','20180420_104822_6.jpg','20180420_104848_5.jpg',
  '20180420_105204_1.jpg','20180420_105221_0.jpg','20180420_140121_22.jpg',
  '20180420_140212_21.jpg','20180420_140231_20.jpg','20180420_140319_19.jpg',
  '20180420_140348_17.jpg','20180420_140402_16.jpg','20180420_140429_15.jpg',
  '20180420_140449_14.jpg','20180420_140459_13.jpg','20180420_140521_11.jpg',
  '20180420_140627_9.jpg','20180420_140727_7.jpg','20180420_140740_6.jpg',
  '20180420_140912_4.jpg','20180420_140951_2.jpg','20180420_140958_1.jpg',
  '20180420_163958_20.jpg','20180420_164111_19.jpg','20180420_164130_18.jpg',
  '20180420_164143_17.jpg','20180420_164252_14.jpg','20180420_164354_13.jpg',
  '20180420_164414_12.jpg','20180420_164417_11.jpg','20180420_164447_9.jpg',
  '20180420_164555_8.jpg','20180420_164641_7.jpg','20180421_113711_20.jpg',
  '20180421_114342_17.jpg','20180421_114443_14.jpg','20180421_114503_12.jpg',
  '20180421_114518_11.jpg','20180421_114536_9.jpg','20180421_114545_8.jpg',
  '20180421_114601_7.jpg','20180421_114633_6.jpg','20180421_114655_5.jpg',
  '20180421_161036_16.jpg','20180421_161115_15.jpg','20180421_161212_13.jpg',
  '20180421_161225_12.jpg','20180421_161236_11.jpg','20180421_161247_10.jpg',
  '20180421_161318_9.jpg','20180424_123246_17.jpg','20180424_140544_12.jpg',
  '20180425_104418_21.jpg','20180425_104553_17.jpg','20180425_104837_13.jpg',
  '20180425_104840_12.jpg','20180425_104844_11.jpg','20180425_104847_10.jpg',
  '20180425_164435_22.jpg','20180425_164504_20.jpg','20180425_164508_19.jpg',
  '20180425_164534_18.jpg','20180426_103247_18.jpg','20180426_103353_16.jpg',
  '20180426_103510_13.jpg','20180426_103732_12.jpg','20180426_104119_4.jpg',
  '20180426_140457_23.jpg','20180426_140555_22.jpg','20180426_140557_21.jpg',
  '20180426_140621_20.jpg','20180426_140910_17.jpg','20180426_140914_16.jpg',
  '20180426_141025_13.jpg','20180426_210938_12.jpg','20180426_210950_11.jpg',
  '20180426_211104_7.jpg','20180426_211117_6.jpg','20180427_115151_16.jpg',
  '20180427_163018_12.jpg','20180427_163253_9.jpg','20180427_163431_8.jpg',
  '20180427_163433_7.jpg','20180427_163436_6.jpg','20180427_163612_4.jpg',
  '20180502_104439_16.jpg','20180502_104441_15.jpg','20180502_104516_14.jpg',
  '20180502_104534_12.jpg','20180502_104536_11.jpg','20180502_104619_8.jpg',
  '20180502_104743_5.jpg','20180502_104751_3.jpg','20180502_104903_2.jpg',
  '20180502_104939_1.jpg','20180502_104940_0.jpg','20180502_140233_23.jpg',
  '20180502_140452_20.jpg','20180502_140554_17.jpg','20180502_140739_14.jpg',
  '20180502_140741_13.jpg','20180502_140746_12.jpg','20180502_140758_11.jpg',
  '20180502_140815_10.jpg','20180502_140929_9.jpg','20180502_141053_5.jpg',
  '20180502_164301_12.jpg','20180502_164302_11.jpg','20180502_164304_10.jpg',
  '20180502_205649_3.jpg','20180502_205654_2.jpg','20180503_104957_14.jpg',
  '20180503_105014_11.jpg','20180503_105105_6.jpg','20180503_105243_0.jpg',
  '20180503_141012_23.jpg','20180503_164030_20.jpg','20180503_164045_18.jpg',
  '20180503_164135_17.jpg','20180503_164145_16.jpg','20180503_164211_12.jpg',
  '20180503_164256_11.jpg','20180503_164413_7.jpg','20180503_164415_6.jpg',
  '20180503_203055_3.jpg','20180504_105143_21.jpg','20180504_105151_20.jpg',
  '20180504_105155_19.jpg','20180504_105202_18.jpg','20180504_105536_14.jpg',
  '20180504_105634_13.jpg','20180504_105716_9.jpg','20180504_105815_7.jpg',
  '20180504_140627_19.jpg','20180504_140633_18.jpg','20180504_140905_16.jpg',
  '20180504_141103_13.jpg','20180504_141117_10.jpg','20180504_141120_9.jpg',
  '20180504_163841_23.jpg','20180504_163937_15.jpg','20180505_114527_23.jpg',
  '20180505_114724_22.jpg','20180505_114735_21.jpg','20180508_165100_13.jpg',
  '20180508_165103_12.jpg','20180508_165110_11.jpg','20180508_165118_10.jpg',
  '20180508_165121_9.jpg','20180508_165124_8.jpg','20180508_165131_7.jpg',
  '20180508_165135_6.jpg','20180508_165155_5.jpg','20180511_103600_19.jpg',
  '20180511_103604_18.jpg','20180511_103609_17.jpg','20180516_104649_6.jpg',
  '20180516_104657_4.jpg','20180516_104717_2.jpg','20180516_104829_1.jpg',
  '20180516_140652_20.jpg','20180516_140844_19.jpg','20180516_141100_16.jpg',
  '20180516_164105_13.jpg','20180516_164128_11.jpg','20180516_164131_9.jpg',
  '20180516_164425_2.jpg','20180516_210403_21.jpg','20180517_104648_13.jpg',
  '20180517_113811_9.jpg','20180517_164319_21.jpg','20180517_164440_19.jpg',
  '20180517_164558_16.jpg','20180517_164742_9.jpg','20180517_164834_6.jpg',
  '20180518_105202_10.jpg','20180518_105321_9.jpg','20180518_105352_7.jpg',
  '20180523_105118_20.jpg','20180524_105029_15.jpg','20180524_105032_14.jpg',
  '20180524_105041_13.jpg','20180524_105043_12.jpg','20180524_105225_9.jpg',
  '20180524_105226_8.jpg','20180524_105232_6.jpg','20180524_105234_5.jpg',
  '20180524_105315_4.jpg','20180524_211200_1.jpg','20180524_211209_0.jpg',
  '20180524_234751_6.jpg','20180525_103917_21.jpg','20180525_103929_20.jpg',
  '20180525_104029_17.jpg','20180525_104037_16.jpg','20180525_104221_14.jpg',
  '20180525_104223_13.jpg','20180525_104453_11.jpg','20180525_104455_10.jpg',
  '20180525_104457_9.jpg','20180525_104502_8.jpg','20180525_104526_7.jpg',
  '20180525_104618_4.jpg','20180525_104627_1.jpg','20180525_104701_0.jpg',
  '20180526_114731_19.jpg','20180526_114751_15.jpg','20180526_114755_14.jpg',
  '20180526_114926_8.jpg','20180526_115044_1.jpg','20180526_115145_0.jpg',
  '20180529_104803_22.jpg','20180529_105035_19.jpg','20180529_105036_18.jpg',
  '20180529_105342_17.jpg','20180529_105352_15.jpg','20180529_140649_8.jpg',
  '20180529_140656_6.jpg','20180529_140658_5.jpg','20180529_140734_0.jpg',
  '20180529_164202_23.jpg','20180529_164351_16.jpg','20180529_164355_13.jpg',
  '20180529_164357_12.jpg','20180529_164401_11.jpg','20180529_164405_10.jpg',
  '20180529_164411_8.jpg','20180529_164511_7.jpg','20180529_164523_6.jpg',
  '20180529_164535_5.jpg','20180530_104257_19.jpg','20180530_104703_14.jpg',
  '20180530_104748_12.jpg','20180530_104823_10.jpg','20180530_104828_9.jpg',
  '20180530_104932_3.jpg','20180530_104959_1.jpg','20180530_140510_20.jpg',
  '20180530_140529_19.jpg','20180530_140723_11.jpg','20180530_140744_10.jpg',
  '20180530_140915_5.jpg','20180530_165004_22.jpg','20180530_165006_21.jpg',
  '20180530_165009_20.jpg','20180530_165010_19.jpg','20180530_165054_18.jpg',
  '20180530_165127_15.jpg','20180601_103923_21.jpg','20180601_103929_19.jpg',
  '20180606_140828_2.jpg','20180606_140848_0.jpg','20180607_164031_22.jpg',
  '20180607_164200_18.jpg','20180607_210021_6.jpg','20180607_210046_4.jpg',
  '20180607_210052_3.jpg','20180607_210310_1.jpg','20180607_210311_0.jpg',
  '20180608_104924_19.jpg','20180608_104936_16.jpg','20180608_105226_14.jpg',
  '20180608_105328_11.jpg','20180608_105335_10.jpg','20180608_105337_9.jpg',
  '20180608_164730_6.jpg','20180613_104727_3.jpg','20180613_140527_22.jpg',
  '20180613_140551_19.jpg','20180613_140602_17.jpg','20180613_165016_6.jpg',
  '20180613_165300_3.jpg','20180614_105355_20.jpg','20180615_104931_18.jpg',
  '20180615_105129_17.jpg','20180615_105135_16.jpg','20180615_105236_15.jpg',
  '20180615_105238_14.jpg','20180615_105239_13.jpg','20180615_105241_11.jpg',
  '20180615_105259_8.jpg','20180615_105304_7.jpg','20180615_105353_6.jpg',
  '20180615_105446_5.jpg','20180615_105455_4.jpg','20180615_105500_3.jpg',
  '20180615_105501_2.jpg','20180615_105503_1.jpg','20180615_105508_0.jpg',
  '20180615_140526_21.jpg','20180615_140645_18.jpg','20180615_140646_17.jpg',
  '20180615_140717_14.jpg','20180615_140803_11.jpg','20180615_140813_10.jpg',
  '20180615_140817_9.jpg','20180615_141028_7.jpg','20180615_141030_6.jpg',
  '20180615_141036_3.jpg','20180615_141036_4.jpg','20180615_141241_1.jpg',
  '20180615_164846_21.jpg','20180615_165116_11.jpg','20180615_165348_7.jpg',
  '20180621_104652_11.jpg','20180621_105025_6.jpg','20180621_120013_5.jpg',
  '20180621_120016_4.jpg','20180621_120018_3.jpg','20180621_120023_2.jpg',
  '20180621_120027_1.jpg','20180621_120031_0.jpg','20180922_162211_23.jpg',
  '20180922_162213_22.jpg','20180930_134335_21.jpg','20180930_134341_19.jpg',
  '20181002_104812_16.jpg','20181002_104815_15.jpg','20181002_104819_14.jpg',
  '20181002_104822_13.jpg','20181002_104825_12.jpg','20181002_104825_12b.jpg',
  '20181002_104829_11.jpg','20181002_104833_10.jpg','20181002_104839_8.jpg',
  '20181002_104842_6.jpg','20181002_104844_5.jpg','20181002_104911_1.jpg',
  '20181002_104917_0.jpg','20181003_103326_15.jpg','20181003_103348_12.jpg',
  '20181003_103425_9.jpg','20181003_103441_8.jpg','20181003_103449_7.jpg',
  '20181003_103452_6.jpg','20181003_103537_5.jpg','20181003_103539_4.jpg',
  '20181011_105007_5.jpg','20181011_105010_4.jpg','20181011_105024_1.jpg',
  '20181011_140524_13.jpg','20181011_140610_11.jpg','20181011_140613_9.jpg',
  '20181011_140618_7.jpg','20181011_140619_6.jpg','20181011_140643_3.jpg',
  '20181011_140707_2.jpg','20181011_140742_1.jpg','20181011_165351_23.jpg',
  '20181011_165418_20.jpg','20181011_165420_19.jpg','20181011_165509_16.jpg',
  '20181011_165510_15.jpg','20181011_165518_14.jpg','20181011_165808_4.jpg',
  '20181011_165834_2.jpg','20181011_165838_0.jpg','20181013_113753_23.jpg',
  '20181013_113757_22.jpg','20181013_113826_21.jpg','20181013_114530_12.jpg',
  '20181013_114532_11.jpg','20181013_114602_9.jpg','20181013_114612_8.jpg',
  '20181013_114629_7.jpg','20181013_114651_6.jpg','20181013_114658_5.jpg',
  '20181013_114738_2.jpg','20181016_165238_23.jpg','20181016_165314_19.jpg',
  '20181016_165414_13.jpg','20181016_165419_11.jpg','20181016_165553_8.jpg',
  '20181016_165558_7.jpg','20181016_165625_6.jpg','20181026_165432_3.jpg',
  '20181026_165436_2.jpg','20181026_165441_0.jpg','20181105_132324_23.jpg',
  '20181105_132332_20.jpg','20181105_132355_19.jpg','20181105_132356_18.jpg',
  '20181108_163329_16.jpg','20181109_163549_10.jpg','20181109_163556_9.jpg',
  '20181109_163557_8.jpg','20181109_163610_7.jpg','20181109_163613_6.jpg',
  '20181109_163615_5.jpg','20181109_163707_2.jpg','20181110_155812_22.jpg',
  '20181110_155816_21.jpg','20181110_155831_20.jpg','20181110_155844_18.jpg',
  '20181110_155846_17.jpg','20181110_155851_15.jpg','20181110_155906_13.jpg',
  '20181110_155907_12.jpg','20181110_155909_11.jpg','20181110_155912_10.jpg',
  '20181110_155945_9.jpg','20181110_155947_8.jpg','20181110_155948_7.jpg',
  '20181110_155950_6.jpg','20181113_103751_19.jpg','20181113_103754_17.jpg',
  '20181113_103920_16.jpg','20181113_103921_15.jpg','20181113_104147_11.jpg',
  '20181113_104148_10.jpg','20181113_104205_7.jpg','20181113_104351_3.jpg',
  '20181113_104355_1.jpg','20181115_164119_23.jpg','20181115_164139_21.jpg',
  '20181115_164227_19.jpg','20181115_164229_18.jpg','20181115_164531_15.jpg',
  '20181115_164542_14.jpg','20181115_164544_12.jpg','20181116_164320_10.jpg',
  '20181116_164321_9.jpg','20181119_103611_5.jpg','20181120_104610_20.jpg',
  '20181120_104613_19.jpg','20181120_104623_18.jpg','20181120_104627_16.jpg',
  '20181120_104907_10.jpg','20181120_104908_9.jpg','20181120_104958_5.jpg',
  '20181120_104959_4.jpg','20181120_140532_1.jpg','20181121_105558_17.jpg',
  '20181121_105611_15.jpg','20181121_105612_14.jpg','20181121_105726_10.jpg',
  '20181121_105802_9.jpg','20181121_105943_4.jpg','20181121_105945_3.jpg',
  '20181121_110004_2.jpg','20181121_110012_1.jpg','20181121_140939_22.jpg',
  '20181123_102841_18.jpg','20181123_102851_16.jpg','20181123_102857_14.jpg',
  '20181123_102900_12.jpg','20181123_102917_9.jpg','20181123_102919_8.jpg',
  '20181123_102922_5.jpg','20181123_140717_23.jpg','20181123_140755_15.jpg',
  '20181123_140807_13.jpg','20181123_140811_12.jpg','20181123_140818_11.jpg',
  '20181123_140827_9.jpg','20181123_140833_7.jpg','20181123_140837_6.jpg',
  '20181123_140915_1.jpg','20181123_140919_0.jpg','20181124_114730_21.jpg',
  '20181124_114732_20.jpg','20181124_114823_16.jpg','20181124_114836_14.jpg',
  '20181124_114842_12.jpg','20181124_114854_9.jpg','20181124_115143_4.jpg',
  '20181124_115204_1.jpg','20181130_164722_14.jpg',
  'Screenshot_2018-05-27-06-38-33-256_com.screwbar.gudakcamera.jpg',
]

const PHOTOS = PHOTO_FILES.map((f, i) => ({
  id: i + 1,
  src: `/the-lain/photos/${f}`,
  ratio: 4 / 3,
}))

// ─── Photo element ────────────────────────────────────────────────────────────

function photoEl(photo, style = '') {
  const el = document.createElement('div')
  el.className = 'lain-ph'
  if (style) el.style.cssText = style
  const img = document.createElement('img')
  img.src = photo.src
  img.alt = ''
  img.loading = 'lazy'
  img.decoding = 'async'
  img.draggable = false
  el.appendChild(img)
  return el
}

function photoHTML(photo) {
  return `<div class="lain-ph"><img src="${photo.src}" alt="" loading="lazy" decoding="async" draggable="false"></div>`
}

// ─── Cover ────────────────────────────────────────────────────────────────────

function setupCover(coverEl) {
  const slots = coverEl.querySelectorAll('.lain-slot')
  const fontIx = [...'The Lain'].map((_, i) => (i * 3) % FONTS.length)

  const applyFont = (ci, fi) => {
    const F = FONTS[fi]
    const ltr = slots[ci].querySelector('.lain-ltr')
    ltr.style.fontFamily = F.f
    ltr.style.fontWeight = F.w
    ltr.style.fontStyle = F.s
  }

  fontIx.forEach((fi, i) => applyFont(i, fi))

  let alive = true
  let timer = null

  const step = () => {
    if (!alive) return
    const ci = Math.floor(Math.random() * 'The Lain'.length)
    let next = Math.floor(Math.random() * FONTS.length)
    if (next === fontIx[ci]) next = (next + 1) % FONTS.length
    fontIx[ci] = next
    applyFont(ci, next)
    const roll = Math.random()
    const delay = roll < 0.85 ? 90 + Math.random() * 60
      : roll < 0.97 ? 500 + Math.random() * 600
      : 1400 + Math.random() * 900
    timer = setTimeout(step, delay)
  }

  timer = setTimeout(step, 100)
  return () => { alive = false; clearTimeout(timer) }
}

// ─── Pile ─────────────────────────────────────────────────────────────────────

const PILE_BASE = 150
// Show 120 photos in the pile — enough to feel like a real heap
const PILE_PHOTOS = PHOTOS.slice(0, 120)

function placePile(photos, vw, vh) {
  let s = 9
  const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 }
  const margin = 80
  const w = PILE_BASE
  const h = Math.round(PILE_BASE * 0.75)
  return photos.map((p) => {
    const cx = vw / 2 + (r() - 0.5) * (vw - margin * 2) * 0.95
    const cy = vh / 2 + (r() - 0.5) * (vh - margin * 2) * 0.92
    return { ...p, w, h, x: cx - w / 2, y: cy - h / 2, rot: r() * 80 - 40 }
  })
}

function setupPile(pileEl) {
  const stage = pileEl.querySelector('.lain-pile-stage')
  const vw = window.innerWidth
  const vh = window.innerHeight
  const placements = placePile(PILE_PHOTOS, vw, vh)
  let topZ = PILE_PHOTOS.length

  placements.forEach((p, idx) => {
    const el = document.createElement('div')
    el.className = 'lain-pile-photo'
    el.style.cssText = `position:absolute;left:0;top:0;width:${p.w}px;height:${p.h}px;transform:translate(${p.x}px,${p.y}px) rotate(${p.rot}deg);z-index:${idx};cursor:grab;will-change:transform;user-select:none;-webkit-user-select:none;touch-action:none`

    const ph = photoEl(p)
    ph.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'
    el.appendChild(ph)
    stage.appendChild(el)

    let drag = null
    let cx = p.x, cy = p.y

    el.addEventListener('pointerdown', (e) => {
      e.preventDefault()
      e.stopPropagation()
      el.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
      topZ++
      el.style.zIndex = topZ
      drag = { sx: e.clientX, sy: e.clientY, ox: cx, oy: cy }
    })

    el.addEventListener('pointermove', (e) => {
      if (!drag) return
      cx = drag.ox + (e.clientX - drag.sx)
      cy = drag.oy + (e.clientY - drag.sy)
      el.style.transform = `translate(${cx}px,${cy}px) rotate(${p.rot}deg)`
    })

    const end = () => { el.style.cursor = 'grab'; drag = null }
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
  })
}

// ─── Mosaic ───────────────────────────────────────────────────────────────────

function buildMosaicModules(photos) {
  let s = 31
  const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 }

  function buildGrid(pool) {
    const colH = Array(12).fill(0)
    return pool.map((p) => {
      const sv = r()
      const span = sv < 0.18 ? 3 : sv < 0.55 ? 4 : sv < 0.85 ? 5 : 6
      let bestStart = 0, bestY = Infinity
      for (let c = 0; c <= 12 - span; c++) {
        const y = Math.max(...colH.slice(c, c + span))
        if (y < bestY) { bestY = y; bestStart = c }
      }
      const rowSpan = Math.max(2, Math.round((span * 100 / p.ratio + 18) / 78))
      const cell = { p, colStart: bestStart + 1, colSpan: span, rowStart: bestY + 1, rowSpan }
      for (let c = bestStart; c < bestStart + span; c++) colH[c] = bestY + rowSpan
      return cell
    })
  }

  const sequence = [
    { kind: 'grid', n: 7 }, { kind: 'tript-h', n: 3 }, { kind: 'overlap', n: 4 },
    { kind: 'grid', n: 6 }, { kind: 'feature', n: 1 }, { kind: 'tript-v', n: 3 },
    { kind: 'twoup', n: 2 }, { kind: 'grid', n: 8 }, { kind: 'tript-h', n: 3 },
    { kind: 'overlap', n: 3 }, { kind: 'grid', n: 7 }, { kind: 'tript-v', n: 3 },
    { kind: 'feature', n: 1 }, { kind: 'grid', n: 8 }, { kind: 'tript-h', n: 3 },
    { kind: 'overlap', n: 4 }, { kind: 'twoup', n: 2 }, { kind: 'grid', n: 8 },
    { kind: 'tript-v', n: 3 }, { kind: 'grid', n: 10 }, { kind: 'feature', n: 1 },
  ]

  const out = []
  let i = 0

  // Loop the sequence until all photos are placed
  while (i < photos.length) {
    for (const step of sequence) {
      if (i >= photos.length) break
      const take = Math.min(step.n, photos.length - i)
      const pool = photos.slice(i, i + take)
      i += take

      if (step.kind === 'grid') {
        out.push({ kind: 'grid', cells: buildGrid(pool) })
      } else if (step.kind === 'overlap') {
        out.push({ kind: 'overlap', pool, layout: pool.map(() => ({
          left: 5 + r() * 50, top: 5 + r() * 35, w: 30 + r() * 18,
          depth: (r() - 0.5) * 1.6,
        })) })
      } else {
        out.push({ kind: step.kind, pool })
      }
    }
  }

  return out
}

function buildDepthMap(photos) {
  let s = 77
  const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 }
  const map = {}
  photos.forEach(p => { map[p.id] = (r() - 0.5) * 1.6 })
  return map
}

function renderModule(m, depthMap) {
  const cell = (p, depth, style = '', extraClass = '') =>
    `<div class="lain-cell${extraClass ? ' ' + extraClass : ''}" data-depth="${depth}" style="${style}">${photoHTML(p)}</div>`

  if (m.kind === 'grid') {
    return `<div class="lain-m-module"><div class="lain-m-grid">${
      m.cells.map(c => cell(c.p, depthMap[c.p.id],
        `grid-column:${c.colStart}/span ${c.colSpan};grid-row:${c.rowStart}/span ${c.rowSpan}`
      )).join('')
    }</div></div>`
  }
  if (m.kind === 'tript-h') {
    return `<div class="lain-m-module"><div class="lain-m-tript-h">${
      m.pool.map(p => cell(p, depthMap[p.id])).join('')
    }</div></div>`
  }
  if (m.kind === 'tript-v') {
    return `<div class="lain-m-module"><div class="lain-m-tript-v">${
      m.pool.map(p => cell(p, depthMap[p.id])).join('')
    }</div></div>`
  }
  if (m.kind === 'overlap') {
    return `<div class="lain-m-module"><div class="lain-m-overlap">${
      m.pool.map((p, k) => {
        const L = m.layout[k]
        return cell(p, L.depth, `position:absolute;left:${L.left}%;top:${L.top}%;width:${L.w}%;aspect-ratio:4/3;z-index:${k}`)
      }).join('')
    }</div></div>`
  }
  if (m.kind === 'feature') {
    const p = m.pool[0]
    return `<div class="lain-m-module"><div class="lain-m-feature">${
      cell(p, depthMap[p.id] * 0.6)
    }</div></div>`
  }
  if (m.kind === 'twoup') {
    return `<div class="lain-m-module"><div class="lain-m-twoup">${
      m.pool.map((p, k) => cell(p, depthMap[p.id], '', k === 1 ? 'is-second' : '')).join('')
    }</div></div>`
  }
  return ''
}

function setupParallax(mosaicEl) {
  const cells = []
  mosaicEl.querySelectorAll('[data-depth]').forEach(el => {
    cells.push({ el, depth: parseFloat(el.dataset.depth) })
  })

  let ticking = false
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY
        const vh = window.innerHeight
        cells.forEach(({ el, depth }) => {
          const top = el.getBoundingClientRect().top + scrollY
          const dy = (scrollY - top + vh / 2) * depth * 0.10
          el.style.transform = `translateY(${dy.toFixed(1)}px)`
        })
        ticking = false
      })
      ticking = true
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  return () => window.removeEventListener('scroll', onScroll)
}

// ─── Final text ───────────────────────────────────────────────────────────────

const TEXT = {
  es: [
    'Fotografías tomadas entre 2017 y 2019 en La Línea de la Concepción (Cádiz) utilizando mi móvil Xiaomi y la aplicación Gudak.',
    'Yo había tratado de ganarme la vida con la fotografía, cosa no conseguida. Esto hizo que me obsesionara con la técnica, yo que siempre había apostado por una fotografía más expresiva que perfecta llegué a pensar que si no conseguía mantenerme económicamente de ello era por mi torpeza a la hora de ejecutar. Este razonamiento hizo que dejara de disfrutar del acto fotográfico. Lo que había sido disfrute se convirtió en obligación por demostrar. Cuando decidí dejar de intentarme la vida de ello me impuse romper estos esquemas. Este proyecto nace como un juego, del deseo de volver a vivir la fotografía como juego, rompiendo con todo interés en la calidad.',
    'En un primer momento deseaba realizarlo con una cámara analógica, no por un gran interés en la tecnología sino porque deseaba no ver. Después de dos carretes velados y el casual descubrimiento de la aplicación para móviles Gudak —que pretende emular las cámaras Kodak desechables— me decanté por esta. Esta aplicación te limita el número de fotografías que puedes tomar a 24, como si de carretes se tratara, obligándote a esperar horas para poder volver a hacer una foto. También simula la imagen latente de la fotografía analógica, no pudiendo ver las fotografías realizadas hasta dos días más tarde. Y, además, no se puede ver en la pantalla la imagen que vas a tomar, solo a través de un pequeño hueco que pretende simular el visor. A la hora de revelar a veces mete distorsiones forzadas y la imagen es trucada.',
    'El uso del teléfono móvil y de esta aplicación me resultaba tremendamente kitsch. La Línea de la Concepción es un paisaje kitsch. Tras seis años viviendo lejos del Campo de Gibraltar, al volver me sorprendía su belleza corriente, pretenciosa en detalles y escasa en recursos. La ruina como beldad.',
  ],
  en: [
    'Photographs taken between 2017 and 2019 in La Línea de la Concepción (Cádiz, Spain) with my Xiaomi phone and the Gudak app.',
    'I had tried to make a living from photography and failed. That failure made me obsess over technique. I had always bet on expressive photography over perfect photography, and yet I came to think the reason I couldn\'t make a living from it was my own clumsiness in execution. That reasoning made me stop enjoying the act of taking pictures. What had been pleasure turned into an obligation to prove. When I decided to stop trying to live off it, I forced myself to break that pattern. This project was born as a game — out of the desire to live photography as a game again, breaking with any interest in quality.',
    'At first I wanted to do it on film, not out of any deep interest in the technology but because I wanted not to see. After two ruined rolls and the chance discovery of the mobile app Gudak — which pretends to emulate disposable Kodak cameras — I went with that. The app caps you at 24 shots, like a roll, forcing you to wait hours to take another picture. It also simulates the latent image of analogue photography: you can\'t see the photos you\'ve taken until two days later. And there\'s no live preview on the screen — only a small hole meant to simulate the viewfinder. When developing it sometimes forces distortions; the image is rigged.',
    'Using a phone and this app felt tremendously kitsch to me. La Línea de la Concepción is a kitsch landscape. After six years living far from the Campo de Gibraltar, returning, I was struck by its ordinary beauty — pretentious in detail, sparing in means. Ruin as beauty.',
  ],
}

// ─── Main mount ───────────────────────────────────────────────────────────────

export function mountPhotoLain(el, { lang }) {
  const modules = buildMosaicModules(PHOTOS)
  const depthMap = buildDepthMap(PHOTOS)

  el.innerHTML = `
    <div class="lain-page">
      <div class="lain-grain" aria-hidden="true"></div>

      <section class="lain-cover">
        <div class="lain-cover-bg">
          <img src="/the-lain/photos/${COVER_FILE}" alt="" fetchpriority="high">
        </div>
        <div class="lain-cover-grade" aria-hidden="true"></div>
        <div class="lain-cover-vignette" aria-hidden="true"></div>
        <h1 class="lain-title" aria-label="The Lain">
          ${[...'The Lain'].map((ch, i) => {
            const F = FONTS[(i * 3) % FONTS.length]
            return `<span class="lain-slot${ch === ' ' ? ' lain-space' : ''}">
              <span class="lain-ltr" style="font-family:${F.f};font-weight:${F.w};font-style:${F.s}">${ch === ' ' ? ' ' : ch}</span>
            </span>`
          }).join('')}
        </h1>
      </section>

      <section class="lain-pile" aria-label="Galería interactiva">
        <div class="lain-pile-stage"></div>
      </section>

      <section class="lain-mosaic">
        ${modules.map(m => renderModule(m, depthMap)).join('')}
      </section>

      <section class="lain-final">
        <div class="lain-final-col">
          <div class="lain-self" role="img" aria-label="Autorretrato"></div>
          <div class="lain-final-text">
            ${TEXT[lang].map(p => `<p>${p}</p>`).join('')}
          </div>
        </div>
      </section>
    </div>
  `

  const cleanupCover = setupCover(el.querySelector('.lain-cover'))
  setupPile(el.querySelector('.lain-pile'))
  const cleanupParallax = setupParallax(el.querySelector('.lain-mosaic'))

  return () => {
    cleanupCover()
    cleanupParallax()
  }
}
