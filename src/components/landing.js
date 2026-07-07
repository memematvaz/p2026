import { I18N } from '../i18n.js'
import { createCursorFollower } from '../utils/cursor.js'

const PALETTE = [
  { bg: '#C8B8A0', label: 'visual / data' },
  { bg: '#A89B82', label: 'photo / portrait' },
  { bg: '#7A6E5B', label: 'diary / notes' },
  { bg: '#D4C9B5', label: 'about' },
]

export function mountLanding(el, { lang }, { navigate }) {
  const t = I18N[lang]

  el.innerHTML = `
    <section class="landing">
      <ul class="landing-list" id="landing-list" aria-label="Secciones">
        ${t.sections.map((s, i) => `
          <li class="landing-item" data-index="${i}" data-route="${s.id}">
            <a href="#/${s.id}" class="landing-link" aria-label="${s.title}">
              <span class="landing-num">[${s.num}]</span>
              <span class="landing-title">${s.title}</span>
            </a>
          </li>
        `).join('')}
      </ul>

      <footer class="landing-foot">
        <div class="col">${t.landing_foot.left}</div>
        <div class="col" style="text-align:center">${t.landing_foot.mid}</div>
        <div class="col" style="text-align:right">${t.landing_foot.right}</div>
      </footer>

      <div id="landing-cursor" class="cursor-image" aria-hidden="true">
        <div class="placeholder" id="cursor-label"></div>
      </div>
    </section>
  `

  const list = el.querySelector('#landing-list')
  const items = el.querySelectorAll('.landing-item')
  const cursorEl = el.querySelector('#landing-cursor')
  const cursorLabel = el.querySelector('#cursor-label')

  const follower = createCursorFollower(cursorEl)

  const setHovered = (idx) => {
    list.classList.toggle('is-hovering', idx !== null)
    items.forEach((item, i) => item.classList.toggle('is-hovered', i === idx))
    cursorEl.classList.toggle('is-visible', idx !== null)
    follower.setHovered(idx !== null)
    if (idx !== null) {
      cursorEl.style.background = PALETTE[idx].bg
      cursorLabel.textContent = PALETTE[idx].label
    }
  }

  items.forEach(item => {
    item.addEventListener('mouseenter', () => setHovered(parseInt(item.dataset.index)))
  })

  list.addEventListener('mouseleave', () => setHovered(null))

  el.querySelectorAll('.landing-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      navigate(link.closest('.landing-item').dataset.route)
    })
  })

  return () => follower.destroy()
}
