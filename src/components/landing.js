import { I18N } from '../i18n.js'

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
    </section>
  `

  const list = el.querySelector('#landing-list')
  const items = el.querySelectorAll('.landing-item')

  const setHovered = (idx) => {
    list.classList.toggle('is-hovering', idx !== null)
    items.forEach((item, i) => item.classList.toggle('is-hovered', i === idx))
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

  return () => {}
}
