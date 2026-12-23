// Full-document navigation with clean login and authenticated dashboard URLs.
// The cookie keeps old bookmarks at '/' compatible with the server.
(() => {
  'use strict'
  const page = document.documentElement.dataset.page
  const paths = { index: '/', methods: '/methods.html', login: '/login', dashboard: '/dashboard.html' }
  if (!Object.hasOwn(paths, page)) return
  const known = {
    '/': 'index', '/index.html': 'index', '/methods.html': 'methods',
    '/login': 'login', '/login.html': 'login', '/dashboard.html': 'dashboard'
  }
  const remember = value => {
    document.cookie = 'storm_page=' + value + '; Path=/; SameSite=Lax'
  }
  remember(page)
  const currentState = Object.assign({}, history.state || {}, { stormPage: page })
  // Dashboard canonicalization waits for the authenticated session in auth.js.
  const canonical = page === 'dashboard' ? location.pathname : paths[page]
  history.replaceState(currentState, '', canonical + location.hash)

  async function navigate(destination, options = {}) {
    if (!Object.hasOwn(paths, destination)) destination = 'index'
    let target = paths[destination]
    if (destination === 'dashboard') {
      try {
        const response = await fetch('/api/session', { cache: 'no-store', credentials: 'same-origin' })
        if (!response.ok) throw new Error('Session unavailable')
        const session = await response.json()
        if (session.authenticated && typeof session.username === 'string' && session.username) {
          target = '/' + encodeURIComponent(session.username) + '/'
        } else {
          destination = 'login'
          target = paths.login
        }
      } catch (_) {
        // The server protects this compatible entry point too.
        target = paths.dashboard
      }
    }
    remember(destination)
    if (options.hash) {
      const hash = String(options.hash)
      target += hash.startsWith('#') ? hash : '#' + hash
    }
    if (options.replace) location.replace(target)
    else location.assign(target)
  }

  window.Storm = {
    page,
    go(destination, options) { return navigate(destination, options) },
    replace(destination, options) { return navigate(destination, Object.assign({}, options, { replace: true })) }
  }
  addEventListener('pageshow', () => remember(page))
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest ? event.target.closest('a[href]') : null
    if (!link || link.hasAttribute('download')) return
    const target = link.getAttribute('target')
    if (target && target !== '_self') return
    let url
    try { url = new URL(link.href, location.href) } catch (_) { return }
    if (url.origin !== location.origin) return
    const destination = known[url.pathname]
    if (!destination) return
    const raw = link.getAttribute('href') || ''
    if (destination === page) {
      if (url.hash) {
        if (raw.startsWith('#')) return // storm.js handles animated anchor links.
        const section = document.getElementById(url.hash.slice(1))
        if (section) {
          event.preventDefault()
          section.scrollIntoView({ block: 'start', behavior: 'instant' })
        }
        return
      }
      event.preventDefault()
      window.scrollTo(0, 0)
      return
    }
    event.preventDefault()
    void navigate(destination, url.hash ? { hash: url.hash } : {})
  })
})()
