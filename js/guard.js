// Best-effort browser UI restrictions; keeps casual visitors from opening
// the context menu, page source or developer-tools shortcuts.
(() => {
  'use strict'

  const stop = event => {
    event.preventDefault()
    event.stopPropagation()
    return false
  }

  document.addEventListener('contextmenu', stop, true)
  document.addEventListener('keydown', event => {
    const key = String(event.key || '').toLowerCase()
    const code = event.keyCode || event.which
    const ctrl = event.ctrlKey || event.metaKey

    if (key === 'f12' || code === 123) return stop(event)
    if (ctrl && event.shiftKey && ['i', 'j', 'c', 'k', 's'].includes(key)) return stop(event)
    if (ctrl && !event.shiftKey && ['u', 's'].includes(key)) return stop(event)
    if (event.metaKey && event.altKey && ['i', 'j', 'c', 'u'].includes(key)) return stop(event)
  }, true)
})()
