import { I18N } from '../i18n.js'
import { PROJECTS } from '../data.js'

const COLS = 4

function computeCounts() {
  const c = { all: 0, premios: 0 }
  PROJECTS.forEach(p => {
    if (p.empty) return
    c.all++
    if (p.awards?.length) c.premios++
    const cats = Array.isArray(p.cat) ? p.cat : [p.cat]
    cats.forEach(cat => { c[cat] = (c[cat] || 0) + 1 })
  })
  return c
}

function matchesFilter(p, filter) {
  if (p.empty) return false
  if (filter === 'all') return true
  if (filter === 'premios') return Boolean(p.awards?.length)
  const cats = Array.isArray(p.cat) ? p.cat : [p.cat]
  return cats.includes(filter)
}

function computeVisible(filter) {
  if (filter === 'all') return PROJECTS

  const matched = PROJECTS.filter(p => matchesFilter(p, filter))
  const out = []
  let rowFill = 0

  for (const p of matched) {
    const span = p.wide ? 2 : 1

    if (rowFill + span === COLS) {
      out.push({ id: 'pad-' + out.length, empty: true })
      rowFill++
      while (rowFill < COLS) { out.push({ id: 'pad-' + out.length, empty: true }); rowFill++ }
      rowFill = 0
    }

    if (rowFill + span > COLS) {
      while (rowFill < COLS) { out.push({ id: 'pad-' + out.length, empty: true }); rowFill++ }
      rowFill = 0
    }

    out.push(p)
    rowFill += span
    if (rowFill === COLS) rowFill = 0
  }

  if (rowFill > 0) {
    while (rowFill < COLS) { out.push({ id: 'pad-' + out.length, empty: true }); rowFill++ }
  }

  return out
}

function renderMedia(media) {
  if (!media) return ''
  const { desktop, mobile } = media
  const parts = []
  const hasBoth = desktop && mobile

  if (desktop) {
    const cls = hasBoth ? 'media-el media-desktop' : 'media-el'
    parts.push(desktop.type === 'video'
      ? `<video class="${cls}" src="${desktop.src}" autoplay loop muted playsinline></video>`
      : `<img class="${cls}" src="${desktop.src}" alt="" loading="lazy">`)
  }
  if (mobile) {
    parts.push(mobile.type === 'video'
      ? `<video class="media-el media-mobile" src="${mobile.src}" autoplay loop muted playsinline></video>`
      : `<img class="media-el media-mobile" src="${mobile.src}" alt="" loading="lazy">`)
  }
  return parts.join('')
}

function renderAwards(awards) {
  if (!awards?.length) return ''
  return `<ul class="project-awards">${awards.map(a => `<li>[ ${a} ]</li>`).join('')}</ul>`
}

function renderTech(tech) {
  if (!tech?.length) return ''
  return `<div class="project-tech">${tech.join(' · ')}</div>`
}

function renderCell(p, lang, placeholder) {
  if (p.empty) return `
    <div class="cell empty" aria-hidden="true">
      <div class="thumb"><div class="ph"></div></div>
      <div class="meta"><span class="name">·</span></div>
    </div>
  `
  return `
    <a class="cell${p.wide ? ' wide' : ''}" href="${p.url}" target="_blank" rel="noopener noreferrer">
      <div class="thumb">
        ${renderMedia(p.media)}
        ${!p.media ? `<div class="ph">${placeholder}<br>${p.id.toUpperCase()}</div>` : ''}
        <span class="cell-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="meta">
        <span class="name">
          <em>${lang === 'es' ? p.title : p.titleEn}</em>
          <span class="year">${p.year}</span>
        </span>
        <span class="desc">${lang === 'es' ? p.desc : p.descEn}</span>
        ${renderTech(p.tech)}
        ${renderAwards(p.awards)}
      </div>
    </a>
  `
}

function renderFilters(filters, counts, active) {
  return filters.map(f => `
    <button
      class="filter-btn${active === f.id ? ' active' : ''}"
      data-filter="${f.id}"
      role="tab"
      aria-selected="${active === f.id}"
    >
      <span>${f.label}</span>
      <span class="count">[${counts[f.id] || 0}]</span>
    </button>
  `).join('')
}

export function mountWork(el, { lang }, { navigate }) {
  const t = I18N[lang].work
  const counts = computeCounts()
  let activeFilter = 'all'

  el.innerHTML = `
    <section class="work-page" style="--cols: ${COLS}">
      <nav class="filters" id="filters-nav" role="tablist" aria-label="${lang === 'es' ? 'Categorías' : 'Categories'}">
        ${renderFilters(t.filters, counts, activeFilter)}
      </nav>
      <div class="grid" id="work-grid">
        ${computeVisible(activeFilter).map(p => renderCell(p, lang, t.cell_placeholder)).join('')}
      </div>
    </section>
  `

  const filtersNav = el.querySelector('#filters-nav')
  const grid = el.querySelector('#work-grid')

  filtersNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn')
    if (!btn) return
    activeFilter = btn.dataset.filter
    filtersNav.innerHTML = renderFilters(t.filters, counts, activeFilter)
    grid.innerHTML = computeVisible(activeFilter).map(p => renderCell(p, lang, t.cell_placeholder)).join('')
  })

  return () => {}
}
