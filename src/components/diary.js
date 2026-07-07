import { I18N } from '../i18n.js'

function makeTitleScribble(seed) {
  const rand = (n) => {
    const x = Math.sin(seed * 9301 + n * 49297) * 23.7
    return x - Math.floor(x)
  }
  const cx = 50, cy = 15
  const rx = 46 + rand(1) * 3
  const ry = 12 + rand(2) * 2
  const startA = rand(3) * Math.PI * 2
  const direction = rand(4) > 0.5 ? 1 : -1
  const loops = 0.82 + rand(5) * 0.3
  const steps = 60
  const pts = []

  for (let i = 0; i <= steps; i++) {
    const tNorm = i / steps
    const angle = startA + direction * tNorm * loops * Math.PI * 2
    const wob = (rand(i + 6) - 0.5) * 1.6
    const r1 = rx + wob + Math.sin(angle * 2.5 + rand(7)) * 0.9
    const r2 = ry + wob * 0.6 + Math.cos(angle * 2.0 + rand(8)) * 0.5
    pts.push([cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r2])
  }

  let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)}`
  }
  return d
}

const LAYOUTS = ['layout-left', 'layout-right', 'layout-top', 'layout-left']

function renderEntry(e, i, lang) {
  const layout = LAYOUTS[i % LAYOUTS.length]
  const d = makeTitleScribble(i + 1)
  const photoLabel = (lang === 'es' ? 'Foto · ' : 'Photo · ') + e.title

  const photo = `<div class="diary-photo" data-label="${photoLabel}"></div>`
  const text = `
    <div class="diary-text">
      <a href="#/diary/${e.id}" class="diary-link" onclick="return false">
        <span class="diary-title-wrap">
          <svg class="scribble" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
            <path d="${d}" pathLength="1" />
          </svg>
          <span style="position:relative">${e.title}</span>
        </span>
      </a>
      <div class="diary-meta">
        <span>${e.date}</span>
        <span class="dot" aria-hidden="true"></span>
        <span>${lang === 'es' ? 'entrada' : 'entry'} ${String(i + 1).padStart(2, '0')}</span>
      </div>
      <p class="diary-note">${e.note}</p>
    </div>
  `

  if (layout === 'layout-top') {
    return `<li class="diary-entry ${layout}">${photo}${text}</li>`
  }
  return `<li class="diary-entry ${layout}">${text}${photo}</li>`
}

export function mountDiary(el, { lang }, { navigate }) {
  const t = I18N[lang].diary

  el.innerHTML = `
    <section class="diary-page">
      <svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <filter id="pen-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="1.2" />
        </filter>
      </svg>

      <p class="diary-intro">${t.intro}</p>
      <ul class="diary-list">
        ${t.entries.map((e, i) => renderEntry(e, i, lang)).join('')}
      </ul>
    </section>
  `

  el.querySelector('#crumb-back').addEventListener('click', (e) => {
    e.preventDefault()
    navigate('home')
  })

  // Scribble animation: draw on hover, instantly reset on leave
  el.querySelectorAll('.diary-entry').forEach(entry => {
    const path = entry.querySelector('.scribble path')

    const startDraw = () => {
      path.style.transition = 'none'
      path.style.strokeDashoffset = '1'
      // Force reflow to commit the reset before animating
      path.getBoundingClientRect()
      path.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(.6,.1,.3,1)'
      path.style.strokeDashoffset = '0'
    }

    const resetDraw = () => {
      path.style.transition = 'none'
      path.style.strokeDashoffset = '1'
    }

    entry.addEventListener('mouseenter', startDraw)
    entry.addEventListener('mouseleave', resetDraw)
    entry.addEventListener('focusin', startDraw)
    entry.addEventListener('focusout', resetDraw)
  })

  return () => {}
}
