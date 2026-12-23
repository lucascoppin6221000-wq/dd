(() => {
  const go = (page, replace = false) => {
    if (window.Storm) return replace ? Storm.replace(page) : Storm.go(page)
    location.assign(page === 'index' ? '/' : page === 'login' ? '/login' : '/' + page + '.html')
  }
  const form = document.querySelector('#login-form')
  const message = document.querySelector('#auth-message')
  const member = document.querySelector('#member-name')
  const today = new Date()
  const date = document.querySelector('#today')
  if (date) {
    date.dateTime = today.toLocaleDateString('sv-SE')
    date.textContent = today.toLocaleDateString('en-US', { dateStyle: 'full' })
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = today.getFullYear())

  // Keep the decorative lines aligned with the card at any width.
  const strands = document.querySelector('#strands')
  if (strands) {
    for (let i = 0; i < 40; i++) {
      const curve = document.createElementNS(strands.namespaceURI, 'path')
      const t = i / 39
      curve.setAttribute('d', `M-8 ${195 + 137*t} C260 ${102 + 411*t} 330 ${470 - 263*t} 670 ${44 + 225*t}`)
      curve.setAttribute('opacity', 0.18 + 0.6 * (1 - t))
      strands.append(curve)
    }
  }

  async function api(path, body) {
    const response = await fetch(path, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store'
    })
    let data
    try {
      data = await response.json()
    } catch (_) {
      throw new Error('Server did not return JSON (unexpected response).')
    }
    if (!response.ok) throw new Error(data.error || 'Unable to connect. Please try again.')
    return data
  }

  async function refreshSession() {
    try {
      const session = await api('/api/session')
      document.querySelectorAll('[data-member]').forEach(el => el.hidden = !session.authenticated)
      document.querySelectorAll('[data-guest]').forEach(el => el.hidden = session.authenticated)
      if (member) {
        if (!session.authenticated) return go('login', true)
        const dashboardPath = '/' + encodeURIComponent(session.username) + '/'
        if (location.pathname !== dashboardPath) {
          history.replaceState(Object.assign({}, history.state || {}, { stormPage: 'dashboard' }), '', dashboardPath)
        }
        member.textContent = session.username
        member.classList.toggle('long-name', session.username.length > 16)
        document.querySelector('.account-name').textContent = session.username
        document.querySelector('.avatar').textContent = Array.from(session.username)[0]?.toUpperCase() || 'S'
        const plan = document.querySelector('#member-plan')
        plan.textContent = session.plan || 'Plan unavailable'
        plan.classList.toggle('long-plan', plan.textContent.length > 12)
      }
      if (form && session.authenticated) go('dashboard', true)
    } catch {
      if (member) document.querySelector('#member-plan').textContent = 'Plan unavailable'
      if (message) message.textContent = 'Unable to check your session. Refresh to try again.'
    }
  }
  refreshSession()
  window.addEventListener('pageshow', event => { if (event.persisted) refreshSession() })

  form?.addEventListener('submit', async event => {
    event.preventDefault()
    const submit = form.querySelector('[type=submit]')
    const label = submit.querySelector('span')
    submit.disabled = true
    label.textContent = 'Signing in…'
    message.textContent = ''
    try {
      await api('/api/login', { username: form.username.value, password: form.password.value })
      form.password.value = ''
      go('dashboard')
    } catch (error) {
      message.textContent = error.message
    } finally {
      submit.disabled = false
      label.textContent = 'Sign in'
    }
  })
  document.querySelector('#show-password')?.addEventListener('click', event => {
    const input = document.querySelector('#password')
    const show = input.type === 'password'
    input.type = show ? 'text' : 'password'
    event.currentTarget.setAttribute('aria-pressed', String(show))
    event.currentTarget.setAttribute('aria-label', show ? 'Hide password' : 'Show password')
  })
  document.querySelector('#logout')?.addEventListener('click', async () => {
    try {
      await api('/api/logout', {})
      go('login', true)
    } catch (error) {
      message.textContent = error.message
    }
  })
  document.querySelectorAll('[data-launch]').forEach(button => button.addEventListener('click', () => {
    if (message) message.textContent = 'Launch is not available yet.'
    else go('dashboard')
  }))
})()
