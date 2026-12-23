// The player is only mounted on pages with a Sound button. External widgets
// load on demand, after a listener supplies a link.
(() => {
  const button = document.querySelector('#sound')
  const panel = document.createElement('dialog')
  panel.id = 'player'
  panel.setAttribute('aria-labelledby', 'music-heading')
  panel.innerHTML = `
    <div class="player-title">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="5.6" cy="17.8" rx="3.4" ry="3"/><ellipse cx="17.6" cy="14.8" rx="3.4" ry="3"/></svg>
      <h2 id="music-heading">Music player</h2>
      <button id="player-close" aria-label="Close music player" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
      </button>
    </div>

    <form id="song-form">
      <label for="song-link">Song link</label>
      <div class="song-entry">
        <input id="song-link" type="text" inputmode="url" autocomplete="off" spellcheck="false"
          placeholder="Paste a song link" aria-describedby="track-help" maxlength="4096" required>
        <button type="submit">Load</button>
      </div>
      <p id="track-help">Spotify, SoundCloud or a direct audio link</p>
    </form>
    <p id="music-error" role="alert"></p>

    <div class="player-source">
      <div id="local-source">
        <div class="track-row">
          <div class="cover" aria-hidden="true"></div>
          <div class="track-info">
            <strong id="track-title">Storm ambience</strong>
            <span id="track-kind">Background sound</span>
          </div>
          <button id="track-toggle" aria-label="Play">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-icon" d="M7 4 20 12 7 20Z"/><path class="pause-icon" d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
          </button>
        </div>
        <div class="track-position" hidden>
          <span id="track-time">0:00</span>
          <input type="range" min="0" max="1" value="0" id="track-seek" aria-label="Playback position">
          <span id="track-length">0:00</span>
        </div>
      </div>
      <div id="widget" hidden></div>

      <div class="volume-row">
        <button id="track-mute" aria-label="Mute">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/>
            <path class="volume-sound" d="M16 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>
            <path class="volume-muted" d="m16 9 6 6m0-6-6 6"/></svg>
        </button>
        <input id="track-volume" aria-label="Volume" type="range" min="0" max="100" value="40">
        <output for="track-volume" id="volume-value"></output>
      </div>
      <p id="device-volume" hidden>Use your device volume controls for Spotify.</p>
    </div>

    <div class="player-options">
      <button id="pick-audio">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18"/></svg>
        Choose a file
      </button>
      <input id="audio-file" type="file" accept="audio/*" hidden>
      <button id="use-ambient" hidden>Storm ambience</button>
    </div>`
  document.body.append(panel)
  const find = selector => panel.querySelector(selector)
  const field = find('#song-link')
  const error = find('#music-error')
  const widget = find('#widget')
  const toggle = find('#track-toggle')
  const volume = find('#track-volume')
  const seek = find('#track-seek')
  const mute = find('#track-mute')
  const fileInput = find('#audio-file')
  const back = find('#use-ambient')
  let current = {kind: 'ambient'}
  let playing = false
  let lastVolume = 40
  try {
    const saved = localStorage.getItem('storm-volume')
    if (saved !== null && /^\d{1,3}$/.test(saved)) volume.value = saved
  } catch {}

  button.addEventListener('click', () => {
    panel.showModal()
    button.setAttribute('aria-expanded', 'true')
  })
  find('#player-close').onclick = () => panel.close()
  panel.addEventListener('close', () => button.setAttribute('aria-expanded', 'false'))
  panel.addEventListener('click', event => {
    if (event.target !== panel) return
    const box = panel.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) panel.close()
  })

  function setPlaying(active) {
    playing = active
    const audible = playing && (current.kind === 'spotify' || volume.valueAsNumber > 0)
    button.classList.toggle('is-playing', audible)
    button.querySelector('b').textContent = audible ? 'on' : 'off'
    button.setAttribute('aria-label', audible ? 'Music player, sound on' : 'Music player, sound off')
    toggle.classList.toggle('active', active)
    toggle.setAttribute('aria-label', active ? 'Pause' : 'Play')
  }

  function applyVolume() {
    const value = volume.valueAsNumber
    if (value) lastVolume = value
    volume.style.setProperty('--level', value + '%')
    volume.setAttribute('aria-valuetext', value + '%')
    find('#volume-value').textContent = value + '%'
    mute.classList.toggle('muted', !value)
    mute.setAttribute('aria-label', value ? 'Mute' : 'Unmute')
    if (current.media) current.media.volume = value / 100
    if (current.gain) current.gain.gain.setTargetAtTime(value * .0018, current.context.currentTime, .02)
    if (current.kind === 'soundcloud' && current.ready) current.controller.setVolume(value)
    setPlaying(playing)
    try { localStorage.setItem('storm-volume', String(value)) } catch {}
  }
  volume.oninput = applyVolume
  mute.onclick = () => {
    volume.value = volume.valueAsNumber ? 0 : lastVolume
    applyVolume()
  }
  applyVolume()

  function select(source) {
    const old = current
    current = source
    clearTimeout(old.timeout)
    old.context?.close()
    if (old.media) {
      old.media.pause()
      old.media.removeAttribute('src')
      old.media.load()
    }
    if (old.fileURL) URL.revokeObjectURL(old.fileURL)
    if (old.onMessage) window.removeEventListener('message', old.onMessage)
    if (old.kind === 'soundcloud' && old.controller) {
      for (const event of old.events) old.controller.unbind(event)
    }
    widget.replaceChildren()
    const embedded = source.kind === 'spotify' || source.kind === 'soundcloud'
    widget.hidden = !embedded
    find('#local-source').hidden = embedded
    find('.track-position').hidden = true
    find('#track-title').textContent = source.title || 'Storm ambience'
    find('#track-kind').textContent = source.kind === 'ambient' ? 'Background sound' :
      source.fileURL ? 'Local file' : 'Audio link'
    find('.volume-row').hidden = source.kind === 'spotify'
    find('#device-volume').hidden = source.kind !== 'spotify'
    back.hidden = source.kind === 'ambient'
    setPlaying(false)
    error.textContent = ''
  }
  back.onclick = () => {
    select({kind: 'ambient'})
    field.value = ''
    toggle.focus()
  }

  // Retain Storm's original filtered wind sound, with a controllable gain.
  function createWind(source) {
    const ctx = new AudioContext()
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 8, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const noise = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    gain.gain.value = volume.valueAsNumber * .0018
    noise.buffer = buffer
    noise.loop = true
    filter.frequency.value = 310
    noise.connect(filter).connect(gain).connect(ctx.destination)
    const wind = ctx.createOscillator()
    const level = ctx.createGain()
    wind.frequency.value = .11
    level.gain.value = 110
    wind.connect(level).connect(filter.frequency)
    wind.start()
    noise.start()
    source.context = ctx
    source.gain = gain
  }

  toggle.onclick = async () => {
    const source = current
    try {
      if (source.kind === 'ambient') {
        if (!source.context) createWind(source)
        if (playing) await source.context.suspend()
        else await source.context.resume()
        if (current === source) setPlaying(source.context.state === 'running')
      } else if (source.media) {
        if (source.media.paused) await source.media.play()
        else source.media.pause()
      }
    } catch {
      if (source === current) error.textContent = 'Could not play this sound. Try a different track.'
    }
  }

  function timestamp(seconds) {
    return Math.floor(seconds/60) + ':' + String(Math.floor(seconds%60)).padStart(2, '0')
  }

  function loadAudio(source) {
    const media = source.media = new Audio()
    select(source)
    media.volume = volume.valueAsNumber / 100
    media.onplaying = () => { if (current === source) setPlaying(true) }
    media.onended = media.onpause = () => { if (current === source) setPlaying(false) }
    media.onerror = () => {
      if (current !== source) return
      setPlaying(false)
      error.textContent = 'Audio unavailable. Choose a playable file or check the link.'
    }
    media.ondurationchange = () => {
      if (current !== source || !Number.isFinite(media.duration) || !media.duration) return
      find('.track-position').hidden = false
      find('#track-length').textContent = timestamp(media.duration)
      seek.max = media.duration
    }
    media.ontimeupdate = () => {
      if (current !== source) return
      find('#track-time').textContent = timestamp(media.currentTime)
      seek.value = media.currentTime
      seek.style.setProperty('--level', (media.currentTime / Number(seek.max)) * 100 + '%')
      seek.setAttribute('aria-valuetext', timestamp(media.currentTime))
    }
    find('#track-time').textContent = '0:00'
    seek.value = 0
    seek.style.setProperty('--level', '0%')
    media.preload = 'metadata'
    media.src = source.fileURL || source.url
    toggle.focus()
  }
  seek.oninput = () => {
    if (current.media) current.media.currentTime = seek.valueAsNumber
  }
  find('#pick-audio').onclick = () => fileInput.click()
  fileInput.onchange = () => {
    const file = fileInput.files[0]
    if (!file) return
    fileInput.value = ''
    field.value = ''
    loadAudio({kind:'audio', title:file.name, fileURL:URL.createObjectURL(file)})
  }

  function parseLink(text) {
    // Drop tracking parameters and never use the supplied URL as an iframe src.
    const normalized = text.trim()
      .replace(/^spotify:(track|album|playlist|episode):([a-z0-9]{22})$/i, 'https://open.spotify.com/$1/$2')
      .replace(/^((?:open\.spotify|(?:www\.|m\.)?soundcloud)\.com\/)/i, 'https://$1')
    let url
    try { url = new URL(normalized) } catch { return }
    if (url.protocol !== 'https:' || url.username || url.password) return
    if (url.hostname === 'open.spotify.com') {
      const match = url.pathname.match(/^\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|playlist|album|episode)\/([a-zA-Z0-9]{22})\/?$/)
      if (match) return {kind:'spotify', path:match[1] + '/' + match[2], url:'https://open.spotify.com/' + match[1] + '/' + match[2]}
      return
    }
    if (['soundcloud.com','www.soundcloud.com','m.soundcloud.com'].includes(url.hostname)) {
      if (!/^\/[^/]+\/[^/]+/.test(url.pathname)) return
      return {kind:'soundcloud', url:'https://soundcloud.com' + url.pathname}
    }
    if (/\.(mp3|wav|m4a|aac|ogg|opus|flac|webm|oga)$/i.test(url.pathname)) {
      const filename = url.pathname.split('/').pop()
      let title = filename
      try { title = decodeURIComponent(filename) } catch {}
      return {kind:'audio', url:url.href, title}
    }
  }

  let soundCloudLibrary
  function loadSoundCloudLibrary() {
    if (window.SC?.Widget) return Promise.resolve(window.SC.Widget)
    if (soundCloudLibrary) return soundCloudLibrary
    soundCloudLibrary = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      const fail = () => {
        clearTimeout(timer)
        script.remove()
        soundCloudLibrary = null
        reject(new Error('SoundCloud unavailable'))
      }
      const timer = setTimeout(fail, 12000)
      script.onerror = fail
      script.onload = () => {
        if (!window.SC?.Widget) return fail()
        clearTimeout(timer)
        resolve(window.SC.Widget)
      }
      script.src = 'https://w.soundcloud.com/player/api.js'
      document.head.append(script)
    })
    return soundCloudLibrary
  }

  async function loadWidget(source) {
    select(source)
    const spotify = source.kind === 'spotify'
    const name = spotify ? 'Spotify' : 'SoundCloud'
    const status = document.createElement('p')
    status.setAttribute('role', 'status')
    status.textContent = 'Loading ' + name + '…'
    widget.append(status)
    const onPlay = active => {
      if (current === source && playing !== active) setPlaying(active)
    }
    const ready = () => {
      if (current !== source) return
      clearTimeout(source.timeout)
      status.remove()
      source.ready = true
      if (!spotify) source.controller.setVolume(volume.valueAsNumber)
    }
    const unavailable = () => {
      if (current !== source) return
      clearTimeout(source.timeout)
      status.textContent = 'Could not load this track. '
      const link = document.createElement('a')
      link.href = source.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Open in ' + name + ' ↗'
      status.append(link)
      if (!status.isConnected) widget.append(status)
      onPlay(false)
    }

    try {
      const frame = document.createElement('iframe')
      frame.title = name + ' player'
      if (spotify) {
        frame.height = '152'
        frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'
        frame.src = 'https://open.spotify.com/embed/' + source.path
        // Spotify handles transport in the frame. Only reflect its events
        // in the footer, and only accept events from this exact player.
        source.onMessage = event => {
          if (event.origin !== 'https://open.spotify.com' || event.source !== frame.contentWindow) return
          const {type, payload} = event.data || {}
          if (type === 'ready') ready()
          if (type === 'playback_update' && typeof payload?.isPaused === 'boolean') {
            onPlay(!payload.isPaused)
          }
        }
        window.addEventListener('message', source.onMessage)
        source.timeout = setTimeout(unavailable, 16000)
        widget.append(frame)
      } else {
        const api = await loadSoundCloudLibrary()
        if (current !== source) return
        source.timeout = setTimeout(unavailable, 16000)
        frame.allow = 'autoplay'
        frame.height = '166'
        const params = new URLSearchParams({
          url:source.url, auto_play:'false', color:'#318aff', sharing:'false',
          buying:'false', download:'false', show_comments:'false', show_playcount:'false'
        })
        frame.src = 'https://w.soundcloud.com/player/?' + params
        widget.append(frame)
        const controller = source.controller = api(frame)
        const events = api.Events
        source.events = [events.READY, events.PLAY, events.PAUSE, events.FINISH, events.ERROR]
        controller.bind(events.READY, ready)
        controller.bind(events.PLAY, () => onPlay(true))
        controller.bind(events.PAUSE, () => onPlay(false))
        controller.bind(events.FINISH, () => onPlay(false))
        controller.bind(events.ERROR, unavailable)
      }
    } catch { unavailable() }
  }

  field.oninput = () => { error.textContent = '' }
  find('#song-form').onsubmit = event => {
    event.preventDefault()
    const source = parseLink(field.value)
    if (!source) {
      error.textContent = 'Use an open.spotify.com or soundcloud.com song link, or an HTTPS audio URL such as .mp3.'
      field.focus()
      return
    }
    field.blur()
    if (source.kind === 'audio') loadAudio(source)
    else loadWidget(source)
  }
})()
