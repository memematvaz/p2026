import './styles/main.scss'
import { detectLang, persistLang } from './i18n.js'
import { mountTopbar } from './components/topbar.js'
import { mountLanding } from './components/landing.js'
import { mountWork } from './components/work.js'
import { mountPhoto } from './components/photo.js'
import { mountDiary } from './components/diary.js'
import { mountAbout } from './components/about.js'
import { mountPhotoLain } from './components/photo-lain.js'

const ROUTES = ['visual', 'photo', 'diary', 'about']

function parseRoute() {
  const h = location.hash.replace('#/', '')
  if (!h) return 'home'
  const base = h.split('/')[0]
  return ROUTES.includes(base) ? h : 'home'
}

const state = {
  lang: detectLang(),
  route: parseRoute(),
}

const rootEl = document.getElementById('root')
rootEl.innerHTML = `
  <div class="app">
    <div id="topbar-mount"></div>
    <div id="page-mount"></div>
    <div id="soft-toast" class="soft-toast" role="status" aria-live="polite"></div>
  </div>
`
const topbarMount = document.getElementById('topbar-mount')
const pageMount = document.getElementById('page-mount')

let cleanupTopbar = null
let cleanupPage = null

function navigate(route) {
  state.route = route
  history.replaceState(null, '', '#/' + (route === 'home' ? '' : route))
  window.scrollTo(0, 0)
  render()
}

function changeLang(lang) {
  state.lang = lang
  persistLang(lang)
  document.documentElement.lang = lang
  render()
}

function render() {
  if (cleanupTopbar) cleanupTopbar()
  if (cleanupPage) cleanupPage()

  topbarMount.innerHTML = ''
  pageMount.innerHTML = ''

  cleanupTopbar = mountTopbar(topbarMount, state, { navigate, changeLang })

  switch (state.route) {
    case 'home':    cleanupPage = mountLanding(pageMount, state, { navigate, changeLang }); break
    case 'visual':  cleanupPage = mountWork(pageMount, state, { navigate, changeLang }); break
    case 'photo':          cleanupPage = mountPhoto(pageMount, state, { navigate, changeLang }); break
    case 'photo/the-lain': cleanupPage = mountPhotoLain(pageMount, state, { navigate, changeLang }); break
    case 'diary':          cleanupPage = mountDiary(pageMount, state, { navigate, changeLang }); break
    case 'about':   cleanupPage = mountAbout(pageMount, state, { navigate, changeLang }); break
  }
}

window.addEventListener('hashchange', () => {
  const route = parseRoute()
  if (route !== state.route) {
    state.route = route
    render()
  }
})

document.documentElement.lang = state.lang
render()
