import { I18N } from '../i18n.js'
import { createCursorFollower } from '../utils/cursor.js'

export function mountPhoto(el, { lang }, { navigate }) {
  const t = I18N[lang].photo

  el.innerHTML = `
    <section class="photo-page">
      <ul class="photo-list" id="photo-list">
        ${t.sections.map((s, i) => `
          <li class="photo-item" data-index="${i}" data-id="${s.id}" data-tone="${s.tone}">
            <a href="#/photo/${s.id}" class="photo-link" data-photo-link>${s.title}</a>
            <span class="photo-meta-right">[ ${s.count} ]</span>
          </li>
        `).join('')}
      </ul>
      <div id="photo-cursor" class="photo-cursor" aria-hidden="true">
        <div class="placeholder" id="photo-cursor-label"></div>
      </div>
    </section>
  `

  const list = el.querySelector('#photo-list')
  const items = el.querySelectorAll('.photo-item')
  const cursorEl = el.querySelector('#photo-cursor')
  const cursorLabel = el.querySelector('#photo-cursor-label')

  const follower = createCursorFollower(cursorEl)

  const setHovered = (idx) => {
    list.classList.toggle('is-hovering', idx !== null)
    items.forEach((item, i) => item.classList.toggle('is-hovered', i === idx))
    cursorEl.classList.toggle('is-visible', idx !== null)
    follower.setHovered(idx !== null)
    if (idx !== null) {
      cursorEl.style.background = t.sections[idx].tone
      cursorLabel.textContent = t.sections[idx].title
    }
  }

  items.forEach(item => {
    item.addEventListener('mouseenter', () => setHovered(parseInt(item.dataset.index)))
  })

  list.addEventListener('mouseleave', () => setHovered(null))

  el.querySelectorAll('[data-photo-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const id = link.closest('.photo-item')?.dataset.id
      if (id) navigate('photo/' + id)
    })
  })

  return () => follower.destroy()
}
