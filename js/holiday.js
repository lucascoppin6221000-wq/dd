// The artwork stays in its original files. All coordinates below are relative
// to the visible S (300 square) or the home page title (1245 by 300).
(() => {
  let index = 0

  function decorate(host, banner = false, compact = false) {
    const id = 'festive-' + index++
    const ref = name => 'url(#' + id + '-' + name + ')'
    const gradients = `
      <defs>
        <linearGradient id="${id}-velvet" x1="0" x2=".8" y1="0" y2="1">
          <stop stop-color="#ffabb0"/><stop offset=".18" stop-color="#fc3446"/>
          <stop offset=".45" stop-color="#dc0923"/><stop offset=".75" stop-color="#ff2944"/>
          <stop offset="1" stop-color="#82021a"/>
        </linearGradient>
        <linearGradient id="${id}-fur" x2="0" y2="1">
          <stop stop-color="white"/><stop offset=".5" stop-color="#fffafa"/>
          <stop offset=".82" stop-color="#d8e6ff"/><stop offset="1" stop-color="#95b0dc"/>
        </linearGradient>
        <radialGradient id="${id}-puff" cx=".35" cy=".29" r=".72">
          <stop stop-color="white"/><stop offset=".58" stop-color="#f8fbff"/>
          <stop offset="1" stop-color="#b6ceef"/>
        </radialGradient>
      </defs>`
    const hat = `
      <g transform="${banner ? 'translate(32 -96) rotate(-13 126 124)' : 'translate(45 -68) rotate(9 126 124)'}">
        <g class="santa-hat">
          <path fill="${ref('velvet')}" stroke="#990628" stroke-width="2"
            d="M37 118 Q41 86 55 59 Q29 69 14 95 Q9 42 57 16 C98 -6 139 4 165 35 C188 61 184 83 207 114 Q124 85 37 118Z"/>
          <path fill="#87001c" opacity=".55" d="M18 82Q36 58 76 41Q57 62 45 93L55 59Q37 66 18 82Z"/>
          <path fill="#ff7280" opacity=".62" d="M40 43Q81 -8 136 21Q93 10 40 43Z"/>
          <path fill="#ff8b89" opacity=".48" d="M151 34Q173 51 185 95L176 92Q167 61 151 34Z"/>
          <path fill="#950622" opacity=".48" d="M51 108Q65 86 122 73Q80 89 78 102ZM155 98Q122 78 93 86Q141 82 155 98Z"/>
          <path fill="${ref('fur')}" stroke="#e1eeff" stroke-width="1.7"
            d="M35 105 Q38 98 50 98 Q55 91 64 94 Q72 87 85 90 Q96 84 106 88 Q118 82 130 87 Q139 82 154 88 Q167 85 176 91 Q190 90 196 97 Q213 96 217 109 Q225 116 220 126 Q222 139 211 143 Q203 149 194 143 Q182 145 174 139 Q164 141 153 136 Q141 139 130 135 Q119 139 108 136 Q96 141 85 139 Q77 144 64 143 Q56 151 45 147 Q34 151 28 142 Q18 138 22 126 Q17 112 35 105Z"/>
          <path fill="#fff" opacity=".8" d="M34 115Q93 77 191 103Q110 94 34 115Z"/>
          <g class="hat-pom">
            <path fill="${ref('puff')}" d="M1 73Q-1 63 10 65Q18 56 24 65Q36 62 37 72Q48 76 43 86Q51 95 39 100Q37 111 27 108Q18 118 10 110Q-1 113 -3 102Q-15 98 -9 88Q-14 77 1 73Z"/>
          </g>
        </g>
      </g>`

    // Each run is a hanging cable between two pins. Bulbs follow its slope.
    const runs = banner
      ? [[70, 91, 348, 35, 57, 5], [348, 35, 640, 33, 45, 5],
         [640, 33, 900, 36, 34, 5], [900, 36, 1214, 31, 48, 5]]
      : [[66, 104, 151, 152, 15, 3], [151, 152, 226, 167, 14, 3]]
    let garland = ''
    for (const [x, y, x2, y2, sag, count] of runs) {
      const curve = `M${x} ${y} Q${(x+x2)/2} ${(y+y2)/2+sag*2} ${x2} ${y2}`
      garland += `<path class="wire" d="${curve}"/><path class="thread" d="${curve}"/>`
      for (let n = 0; n < count; n++) {
        const t = (n + .5) / count
        const bx = x + (x2-x) * t
        const by = y + (y2-y) * t + 4 * sag * t * (1-t)
        const angle = 20 * (1 - 2*t)
        const size = banner ? 1 : compact ? .96 : .74
        garland += `<g transform="translate(${bx} ${by}) rotate(${angle}) scale(${size})">
          <g class="lamp">
            <rect x="-7" y="-3" width="14" height="14" rx="3" fill="#19243a"/>
            <path d="M-5 3H5M-5 7H5" stroke="#688196" stroke-width="2"/>
            <g class="glass">
              <ellipse cy="21" rx="10" ry="14" fill="currentColor"/>
              <ellipse cx="-2" cy="21" rx="5.5" ry="10" fill="#fff" opacity=".75"/>
              <ellipse cx="-3" cy="17" rx="3.3" ry="5" fill="#fff"/>
            </g>
          </g></g>`
      }
    }
    const stars = banner ? [[286, 187], [538, 31], [837, 245], [1197, 126]] : [[70, 193], [210, 253]]
    const glints = stars.map(([x,y]) =>
      `<g transform="translate(${x} ${y})"><path class="glint" fill="white" d="M0 -24 Q2 -2 17 0 Q2 2 0 24 Q-2 2 -17 0 Q-2 -2 0 -24"/></g>`
    ).join('')
    host.insertAdjacentHTML('beforeend', `<svg class="holiday-trim" viewBox="0 0 ${banner ? 1245 : 300} 300" aria-hidden="true" focusable="false">
      ${gradients}<g class="strand">${garland}</g>${hat}${compact ? '' : glints}
    </svg>`)
  }

  for (const img of document.querySelectorAll('.brand img, .account-brand img, .login-logo img, .plan-mark')) {
    const mark = document.createElement('span')
    const compact = !!img.closest('header')
    mark.className = 'winter-mark'
    if (img.classList.contains('plan-mark')) {
      mark.classList.add('plan-mark')
      img.classList.remove('plan-mark')
    }
    img.replaceWith(mark)
    mark.append(img)
    decorate(mark, false, compact)
  }
  const heading = document.querySelector('.hero h1')
  if (heading) decorate(heading, true)
})()
