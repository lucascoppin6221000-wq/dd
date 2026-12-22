"use strict";
/* Décor Storm : aurore WebGL, neige, bougies, guirlande et panneau de couleur. */
(() => {
    'use strict';
    const $ = (s) => document.querySelector(s);
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    /* Hauteur réelle de l'en-tête pour le panneau dossier collant. */
    const header = $('.app-header');
    const syncHeader = () => root.style.setProperty('--header-h', (header ? header.offsetHeight : 152) + 'px');
    syncHeader();
    addEventListener('resize', syncHeader);
    if (header && 'ResizeObserver' in window)
        new ResizeObserver(syncHeader).observe(header);
    /* Panneau « couleur du site » (même principe que Storm). */
    const panel = $('#panel');
    const hue = $('#hue');
    const palette = $('.palette');
    const paint = $('#paint');
    if (paint && panel && hue && palette) {
        const openPanel = () => {
            if (panel.open)
                panel.close();
            else if (typeof panel.showModal === 'function')
                panel.showModal();
            else
                panel.setAttribute('open', '');
        };
        paint.addEventListener('click', openPanel);
        const close = $('#close');
        if (close)
            close.addEventListener('click', () => panel.close());
        panel.addEventListener('click', (event) => {
            if (event.target !== panel)
                return;
            const r = panel.getBoundingClientRect();
            if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
                panel.close();
        });
        const colorize = (value) => {
            hue.value = String(value);
            const angle = Number(hue.value);
            root.style.setProperty('--shift', angle === 215 ? 'none' : 'hue-rotate(' + (angle - 215) + 'deg)');
            root.style.setProperty('--accent', 'hsl(' + angle + ' 94% 60%)');
            root.style.setProperty('--deep', 'hsl(' + ((angle + 10) % 360) + ' 86% 47%)');
            palette.querySelectorAll('button').forEach(button => {
                button.setAttribute('aria-pressed', String(Number(button.value) === angle));
            });
            try {
                localStorage.setItem('storm-hue', String(angle));
            }
            catch (err) { /* stockage indisponible */ }
        };
        const tones = [
            ['Bleu', 215], ['Violet', 266], ['Rose', 326], ['Corail', 4], ['Ambre', 38], ['Menthe', 159]
        ];
        for (const [name, value] of tones) {
            const button = document.createElement('button');
            button.type = 'button';
            button.title = name;
            button.setAttribute('aria-label', name);
            button.value = String(value);
            button.style.setProperty('--tone', 'hsl(' + value + ' 93% 61%)');
            button.addEventListener('click', () => colorize(value));
            palette.append(button);
        }
        hue.addEventListener('input', () => colorize(hue.value));
        const reset = $('#resetColor');
        if (reset)
            reset.addEventListener('click', () => colorize(215));
        let saved = 215;
        try {
            const stored = localStorage.getItem('storm-hue');
            if (stored !== null) {
                const parsed = Number(stored);
                if (Number.isFinite(parsed))
                    saved = parsed;
            }
        }
        catch (err) { /* stockage indisponible */ }
        colorize(saved);
    }
    /* Guirlande lumineuse. */
    const garland = $('.lights');
    let lightCount = -1;
    function arrangeLights() {
        if (!garland)
            return;
        const count = Math.max(1, Math.round(innerWidth / (innerWidth <= 760 ? 27 : 40)));
        if (count === lightCount)
            return;
        lightCount = count;
        garland.replaceChildren(...Array.from({ length: count }, (_, i) => {
            const bulb = document.createElement('i');
            bulb.style.animationDelay = -(i % 5) * .8 + 's';
            return bulb;
        }));
    }
    arrangeLights();
    addEventListener('resize', arrangeLights);
    /* =======================================================================
       Aurore animée + neige — optimisé :
       - rien n'est calculé tant que le portail de connexion est verrouillé ;
       - Three.js est chargé à la demande, après déverrouillage ;
       - WebGL sans antialiasing, résolution et cadence réduites (15 i/s) ;
       - neige 2D à 24 i/s avec deux fois moins de flocons ;
       - mouvement réduit : une seule image, redessinée uniquement si utile ;
       - onglet masqué : boucle arrêtée.
       ======================================================================= */
    const dust = $('#dust');
    const ctx = dust ? dust.getContext('2d', { alpha: true }) : null;
    const space = $('#space');
    const sky = $('.sky');
    const softLoop = $('.soft-loop');
    let w = innerWidth, h = innerHeight, mx = 0, my = 0, px = 0, py = 0, dirty = true;
    let render3d = null;
    let resize3d = null;
    const SNOW_COUNT = 124;
    const stars = Array.from({ length: SNOW_COUNT }, () => [Math.random() - .5, Math.random() - .5, Math.random()]);
    addEventListener('pointermove', (event) => {
        if (event.pointerType === 'mouse') {
            mx = event.clientX / w - .5;
            my = event.clientY / h - .5;
        }
    }, { passive: true });
    const smooth = (a, b, v) => {
        const u = Math.max(0, Math.min(1, (v - a) / (b - a)));
        return u * u * (3 - 2 * u);
    };
    const wavePoses = [
        [.535, .255, .63, .411, .535, .315, .51, .80],
        [.36, .26, 2.39, .375, .57, .324, .36, .71],
        [.785, .29, 2.22, .362, .48, .294, .65, .76],
        [.51, .16, 3.24, .375, .57, .324, .52, .71],
        [.18, .345, 4.15, .38, .48, .310, .22, .78],
        [.39, .71, 5.20, .476, .58, .430, .22, .38],
        [.51, .48, 5.94, .449, .45, .344, .79, .78]
    ];
    const narrowPoses = [
        [.51, .40, .48, .52, .39, .255, .62, .81],
        [.58, .29, 1.5, .57, .37, .31, .16, .27],
        [.71, .25, 2.50, .54, .27, .22, .75, .19],
        [.46, .62, 3.29, .50, .40, .31, .47, .91],
        [.25, .21, 4.58, .44, .40, .29, .19, .32],
        [.28, .57, 5.32, .56, .40, .29, .23, .90],
        [.51, .49, 6.03, .54, .37, .31, .78, .85]
    ];
    const wavePose = new Float32Array(8);
    function poseAt(p, t) {
        const landscape = smooth(.74, 1.32, w / h);
        const end = wavePoses.length - 1;
        const k = Math.min(end - 1, Math.floor(p * 2)), f = p * 2 - k;
        const curve = (poses, j) => {
            const a = poses[Math.max(k - 1, 0)][j], b = poses[k][j], c = poses[k + 1][j], d = poses[Math.min(k + 2, end)][j];
            return b + .5 * f * ((c - a) + f * ((2 * a - 5 * b + 4 * c - d) + f * (3 * (b - c) + d - a)));
        };
        for (let j = 0; j < 8; j++) {
            const small = curve(narrowPoses, j);
            wavePose[j] = small + landscape * (curve(wavePoses, j) - small);
        }
        wavePose[0] += .019 * Math.sin(.28 * t + 1.6 * p) + .067 * px;
        wavePose[1] += .024 * Math.sin(.31 * t + p) + .065 * py;
        wavePose[2] += .085 * Math.sin(.22 * t) + .07 * px;
        wavePose[3] += .012 * Math.sin(.31 * t);
        wavePose[6] += .14 * Math.sin(.36 * t + p);
        wavePose[7] += .07 * Math.cos(.39 * t);
        return wavePose;
    }
    function lightField(three, renderer) {
        const scene = new three.Scene();
        const camera = new three.OrthographicCamera(-1, 1, 1, -1, 0, 2);
        const uniforms = {
            orbit: { value: new three.Vector4() },
            shape: { value: new three.Vector3() },
            focus: { value: new three.Vector2() },
            phase: { value: 0 },
            section: { value: 0 },
            aspect: { value: 1 }
        };
        const material = new three.ShaderMaterial({
            depthTest: false, depthWrite: false, uniforms,
            vertexShader: 'varying vec2 st; void main(){ st=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }',
            fragmentShader: `
        varying vec2 st;
        uniform vec4 orbit; uniform vec3 shape; uniform vec2 focus;
        uniform float aspect,phase,section;
        float bell(vec2 point){ return exp2(-dot(point,point)); }
        void main(){
          vec2 viewport=vec2(aspect,1.);
          vec2 q=(st-orbit.xy)*viewport;
          q=mat2(orbit.z,-orbit.w,orbit.w,orbit.z)*q;
          q+=.052*sin(q.yx*vec2(4.4,4.)+vec2(phase,-.83*phase));
          q+=.018*sin(q.yx*7.+phase*1.35);
          vec2 edge=abs(q)-shape.xy+shape.z;
          float field=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-shape.z;
          float d=abs(field);
          float highlight=bell((st-focus)*vec2(4.4,3.45));
          float bend=.5+.5*sin(q.x*3.1-q.y*2.7+phase*.93);
          float width=.82+.4*bend+.50*highlight;
          float f=d/width;
          float core=exp2(-f*300.);
          float bloom=exp2(-f*29.);
          float haze=exp2(-f*10.);
          vec3 blue=mix(vec3(.14,.46,1.),vec3(.24,.59,1.),bend);
          vec3 light=mix(blue,vec3(.93,.975,1.),highlight*.91);
          vec3 rgb=light*(.29*core+.57*bloom+.42*haze);
          rgb+=vec3(.37,.65,1.)*core*.30;
          rgb+=vec3(.29,.50,.92)*highlight*exp2(-f*4.5)*.49;
          rgb+=vec3(.018,.038,.077)*(1.-smoothstep(-.22,.15,field));
          float night=1.-smoothstep(.04,.31,st.y);
          rgb*=1.-.40*night;
          float left=1.-smoothstep(.02,.78,abs(section-1.));
          float right=1.-smoothstep(.02,.78,abs(section-2.));
          float center=max(1.-smoothstep(.06,.6,section),smoothstep(2.4,2.96,section));
          float landscape=smoothstep(.9,1.35,aspect);
          vec2 textPos=vec2(.5+landscape*.235*(right-left),.52);
          vec2 delta=(st-textPos)*vec2(1.5+landscape*2.35,3.25+center*1.08);
          float mask=1.-smoothstep(.3,1.62,length(delta));
          float hold=max(center,max(left,right));
          rgb*=1.-mask*(.50+.36*hold);
          rgb*=1.-.28*smoothstep(.84,1.,st.y);
          rgb=vec3(min(rgb.r,.92),min(rgb.g,.965),rgb.b);
          float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
          gl_FragColor=vec4(rgb+(noise-.5)/255.,1.);
        }`
        });
        const plane = new three.Mesh(new three.PlaneGeometry(2, 2), material);
        plane.frustumCulled = false;
        scene.add(plane);
        return (p, t) => {
            const [cx, cy, angle, rx, ry, radius, fx, fy] = poseAt(p, t);
            const aspect = Math.min(1.84, Math.max(.82, w / h));
            uniforms.orbit.value.set(cx, cy, Math.cos(angle), Math.sin(angle));
            uniforms.shape.value.set(rx * aspect, ry, Math.min(radius, rx * aspect, ry));
            uniforms.focus.value.set(fx, fy);
            uniforms.phase.value = .39 * t + 3.1 * p;
            uniforms.section.value = p;
            uniforms.aspect.value = aspect;
            renderer.render(scene, camera);
        };
    }
    function fallbackWave(p, t) {
        if (!softLoop)
            return;
        const [cx, cy, angle, rx, ry] = poseAt(p, t);
        softLoop.style.width = (rx * 200) + '%';
        softLoop.style.height = (ry * 200) + '%';
        softLoop.style.transform = 'translate3d(' + ((cx - rx) * w) + 'px,' + ((cy - ry) * h) + 'px,0) rotate(' + angle + 'rad)';
    }
    function resize() {
        w = innerWidth;
        h = innerHeight;
        if (dust) {
            dust.width = w;
            dust.height = h;
        }
        if (resize3d)
            resize3d();
        dirty = true;
        if (started && !isLocked() && !document.hidden)
            requestFrame();
    }
    addEventListener('resize', resize, { passive: true });
    w = innerWidth;
    h = innerHeight;
    if (dust) {
        dust.width = w;
        dust.height = h;
    }
    let threeState = 'idle';
    function loadThree(done) {
        const existing = window.THREE;
        if (existing) {
            done(existing);
            return;
        }
        const script = document.createElement('script');
        script.src = 'assets/three.min.js';
        script.async = true;
        script.onload = () => done(window.THREE || null);
        script.onerror = () => done(null);
        document.head.appendChild(script);
    }
    function prepareScene() {
        if (threeState !== 'idle')
            return;
        threeState = 'loading';
        loadThree(three => {
            threeState = 'done';
            try {
                if (!three || !space)
                    throw new Error('no three');
                const renderer = new three.WebGLRenderer({ canvas: space, alpha: true, antialias: false, powerPreference: 'low-power' });
                const wave = lightField(three, renderer);
                resize3d = () => {
                    /* Un halo aussi diffus n'a pas besoin de la résolution native :
                       ~560 000 pixels sur ordinateur, ~320 000 sur mobile. */
                    const budget = w < 760 ? 320000 : 560000;
                    const resolution = Math.min(devicePixelRatio || 1, 1.25, Math.sqrt(budget / Math.max(1, w * h)));
                    renderer.setSize(Math.round(w * resolution), Math.round(h * resolution), false);
                };
                resize3d();
                render3d = wave;
            }
            catch (err) {
                root.classList.add('no-gl');
                render3d = fallbackWave;
            }
            dirty = true;
            glDrawn = false;
            last3d = 0;
            if (started && !isLocked() && !document.hidden)
                requestFrame();
        });
    }
    const crystal = document.createElement('canvas');
    crystal.width = crystal.height = 64;
    const pen = crystal.getContext('2d');
    if (pen) {
        pen.translate(32, 32);
        pen.strokeStyle = '#e3f2ff';
        pen.lineCap = 'round';
        pen.lineWidth = 3.1;
        for (let i = 0; i < 6; i++) {
            pen.rotate(Math.PI / 3);
            pen.beginPath();
            pen.moveTo(0, 0);
            pen.lineTo(0, 29);
            for (const branch of [10, 19]) {
                pen.moveTo(-6, branch + 5);
                pen.lineTo(0, branch);
                pen.lineTo(6, branch + 5);
            }
            pen.stroke();
        }
    }
    function snowfall(t, p, total) {
        if (!ctx)
            return;
        ctx.clearRect(0, 0, w, h);
        const mobile = w < 700;
        ctx.fillStyle = '#ffefda';
        for (let i = 0; i < total; i++) {
            const [a, b, z] = stars[i];
            const near = .5 + z;
            const u = (1.5 + b + Math.cos(6 * a + t * .13 + p) * .06 + near * .11 * p) % 1;
            const v = (.5 + a + .28 * p + .012 * t) % 1;
            ctx.globalAlpha = (.28 + .18 * Math.sin(t * z * 1.4 + b * 44)) * near;
            ctx.fillRect(u * w, v * h, near, near);
        }
        ctx.fillStyle = '#ceeaff';
        for (let i = 0; i < total; i++) {
            const [a, b, z] = stars[i];
            if (mobile && a > 0)
                continue;
            const k = z * z;
            const speed = .016 + .05 * k;
            const drift = p * (.023 + .18 * k);
            const py2 = (b + .5 + t * speed + drift) % 1;
            const px2 = (a + .5) * (mobile ? 2 : 1);
            const wind = Math.sin(t * .52 + 7 * b + z * 13 + p * 2) * k * 38;
            const left = px2 * w + wind - px * k * 52;
            const top = py2 * h;
            const edge = Math.min(1, py2 * 16, (1 - py2) * 16);
            ctx.globalAlpha = (.28 + .47 * k) * edge;
            if (i % 4 === 0 && k > .16) {
                const size = (mobile ? 3 : 4) + k * (mobile ? 7 : 10);
                ctx.save();
                ctx.translate(left, top);
                ctx.rotate(a * 15 + t * (.1 + .4 * b) + p * 1.1);
                ctx.drawImage(crystal, -size / 2, -size / 2, size, size);
                ctx.restore();
            }
            else {
                const radius = .45 + k * 1.08;
                ctx.beginPath();
                ctx.arc(left, top, radius, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
    const FRAME_MS = 1000 / 24; /* neige + parallaxe */
    const GL_MS = 1000 / 15; /* aurore WebGL */
    let last = 0, last3d = 0, rafId = 0, started = false, glDrawn = false;
    const isLocked = () => document.body.classList.contains('pn-auth-locked');
    function requestFrame() {
        if (rafId || document.hidden || isLocked())
            return;
        rafId = requestAnimationFrame(frame);
    }
    function startAmbient() {
        if (isLocked())
            return;
        if (!started) {
            started = true;
            prepareScene();
        }
        last = 0;
        dirty = true;
        requestFrame();
    }
    function frame(ms) {
        rafId = 0;
        if (document.hidden || isLocked())
            return;
        if (!started) {
            started = true;
            prepareScene();
        }
        const staticMode = reduced.matches;
        if (staticMode) {
            if (!dirty)
                return;
        }
        else if (!dirty && ms - last < FRAME_MS) {
            requestFrame();
            return;
        }
        const dt = Math.min(.064, Math.max(.008, (ms - last) / 1000 || .016));
        last = ms;
        const time = staticMode ? 0 : ms * .001;
        if (staticMode) {
            px = 0;
            py = 0;
        }
        else {
            const follow = 1 - Math.exp(-dt * 4);
            px += (mx - px) * follow;
            py += (my - py) * follow;
        }
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
        const p = .14 + .68 * progress;
        if (sky)
            sky.style.transform = 'translate3d(' + (-px * 16).toFixed(2) + 'px,' + (-py * 10).toFixed(2) + 'px,0) scale(1.06)';
        if (render3d && (staticMode ? !glDrawn : (ms - last3d >= GL_MS || !glDrawn))) {
            render3d(p, time);
            last3d = ms;
            glDrawn = true;
        }
        snowfall(time, p, SNOW_COUNT);
        dirty = false;
        if (!staticMode)
            requestFrame();
    }
    /* Démarrage différé : tant que le portail de connexion est verrouillé,
       aucun calcul WebGL / canvas n'est effectué. */
    new MutationObserver(() => {
        if (!isLocked())
            startAmbient();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden)
            return;
        if (started && !isLocked()) {
            last = 0;
            dirty = true;
            requestFrame();
        }
    });
    if (typeof reduced.addEventListener === 'function') {
        reduced.addEventListener('change', () => {
            dirty = true;
            last = 0;
            if (started && !isLocked())
                requestFrame();
        });
    }
    addEventListener('scroll', () => {
        if (reduced.matches && started && !isLocked()) {
            dirty = true;
            requestFrame();
        }
    }, { passive: true });
    if (!isLocked())
        startAmbient();
})();
