// Public display text only. Load before storm.js builds its animated glyphs.
(() => {
  'use strict'
  function apply(config) {
    const layer = config && config.layers && config.layers.pricing
    const section = document.querySelector('#pricing .copy')
    if (!layer || !section || typeof layer !== 'object') return
    const text = (selector, value, limit) => {
      const node = section.querySelector(selector)
      if (node && typeof value === 'string') node.textContent = value.slice(0, limit)
    }
    text('small', layer.label, 120)
    text('h2', layer.title, 120)
    const rates = section.querySelector('.rates')
    if (rates && Array.isArray(layer.items) && layer.items.length <= 8 &&
        layer.items.every(item => item && typeof item.title === 'string' && typeof item.description === 'string')) {
      const rows = layer.items.map(item => {
        const row = document.createElement('div')
        const title = document.createElement('strong')
        const description = document.createElement('span')
        title.textContent = item.title.slice(0, 120)
        description.textContent = item.description.slice(0, 300)
        row.append(title, description)
        return row
      })
      rates.replaceChildren(...rows)
    }
    const note = section.querySelector('p')
    if (!note || !layer.note || typeof layer.note.text !== 'string') return
    const template = layer.note.text.slice(0, 1000)
    const marker = template.indexOf('{link}')
    const link = layer.note.link
    if (marker < 0 || !link || typeof link.text !== 'string') {
      note.textContent = template
      return
    }
    let target = document.createTextNode(link.text.slice(0, 200))
    if (typeof link.url === 'string') {
      try {
        const url = new URL(link.url, location.href)
        if (['https:', 'http:'].includes(url.protocol) && !url.username && !url.password) {
          target = document.createElement('a')
          target.textContent = link.text.slice(0, 200)
          target.href = url.href
        }
      } catch (_) {} // Keep a plain text label for an invalid link.
    }
    note.replaceChildren(document.createTextNode(template.slice(0, marker)), target,
      document.createTextNode(template.slice(marker + 6)))
  }
  async function load() {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 1500)
    try {
      const response = await fetch('/config.json', { cache: 'no-store', signal: controller.signal })
      if (!response.ok) throw new Error('Public content config is unavailable')
      apply(await response.json())
    } catch (_) {
      // Missing/invalid JSON keeps the text already present in the HTML.
    } finally {
      clearTimeout(timeout)
    }
  }
  window.StormContentReady = document.documentElement.dataset.page === 'index' ? load() : Promise.resolve()
})()
