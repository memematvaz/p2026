import { I18N } from '../i18n.js'

export function mountAbout(el, { lang }, { navigate }) {
  const t = I18N[lang].about

  el.innerHTML = `
    <section class="about-page">
      <div class="about-grid">
        <div class="about-portrait" role="img" aria-label="Retrato" style="background-image:url('imagencv.jpeg')"></div>
        <div class="about-text">
          <h1 class="about-lede">${t.lede}<span class="about-lede-sub">${t.lede_sub}</span></h1>
          <div class="about-body">
            ${t.paragraphs.map(p => `<p>${p}</p>`).join('')}
          </div>
          <div class="about-section">
            <h3>${t.contact_label}</h3>
            <div class="body">
              <ul class="contact-list">
                ${t.socials.map(s => `
                  <li class="contact-row">
                    <span class="label">${s.label}</span>
                    <a href="${s.href}">${s.value}</a>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
          <!-- <div class="about-section">
            <h3>\${t.cv_label}</h3>
            <div class="body">
              <ul class="cv-list">
                \${t.cv.map(row => \`
                  <li class="cv-row">
                    <span class="years">\${row.years}</span>
                    <span class="role">\${row.role}</span>
                    <span class="org">\${row.org}</span>
                  </li>
                \`).join('')}
              </ul>
            </div>
          </div> -->
        </div>
      </div>
    </section>
  `

  return () => {}
}
