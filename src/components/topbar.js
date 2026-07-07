import { I18N } from '../i18n.js'

export function mountTopbar(el, { lang, route }, { navigate, changeLang }) {
  const t = I18N[lang]
  const baseRoute = route.split('/')[0]
  const isDark = baseRoute === 'photo'
  const isDiary = route === 'diary'

  const sectionTitle = route !== 'home'
    ? (t.sections.find(s => s.id === baseRoute)?.title ?? null)
    : null

  el.innerHTML = `
    <header class="topbar${isDark ? ' dark' : ''}${isDiary ? ' diary-mode' : ''}">
      <a class="brand" href="#/" id="brand-link">
        <span>María Mateo</span>
        ${sectionTitle ? `
          <span class="brand-section">
            <span class="brand-sep">/</span>
            <em>${sectionTitle}</em>
          </span>
        ` : ''}
      </a>
      <nav class="lang-switch" aria-label="Language">
        <button class="${lang === 'es' ? 'active' : ''}" data-lang="es" aria-pressed="${lang === 'es'}">ES</button>
        <span class="sep">/</span>
        <button class="${lang === 'en' ? 'active' : ''}" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
      </nav>
    </header>
  `

  el.querySelector('#brand-link').addEventListener('click', (e) => {
    e.preventDefault()
    navigate('home')
  })

  el.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => changeLang(btn.dataset.lang))
  })

  return () => {}
}
