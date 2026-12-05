/* =========================================================
   UPL — couche 3D
   1. Vraies images de l'UPL (vidéos sans son) et scènes WebGL :
      poussière dorée en profondeur, vague de points
   2. Cartes qui s'inclinent au survol
   3. Apparitions en profondeur au défilement
   4. Profondeur des héros (souris)
   5. Transition entre les pages
   6. Fiches détaillées (projets, événements)
   ========================================================= */
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const SMALL = matchMedia('(max-width: 767px)').matches;
const SAVE_DATA = !!(navigator.connection && navigator.connection.saveData);

const COLORS = {
    navy: 0x14275e,
    primary: 0x1e3a8a,
    gold: 0xd9a21b,
    goldLight: 0xfbbf24,
    sky: 0x93c5fd,
    pearl: 0xf4f1ea,
};

/* ---------- souris globale (-1 … 1) ---------- */
const mouse = { x: 0, y: 0 };
addEventListener('pointermove', e => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = (e.clientY / innerHeight) * 2 - 1;
}, { passive: true });

/* =========================================================
   1. Scènes WebGL
   ========================================================= */
function dotTexture(THREE) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(.35, 'rgba(255,255,255,.75)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

function particles(THREE, count, spread, tex) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [new THREE.Color(COLORS.goldLight), new THREE.Color(0xffffff), new THREE.Color(COLORS.sky)];
    for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - .5) * spread.x;
        pos[i * 3 + 1] = (Math.random() - .5) * spread.y;
        pos[i * 3 + 2] = (Math.random() - .5) * spread.z - 3;
        const c = palette[i % 3];
        col.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
        size: .06, map: tex, vertexColors: true, transparent: true, opacity: .7,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    return new THREE.Points(geo, mat);
}

function waveGrid(THREE, tex) {
    const geo = new THREE.PlaneGeometry(40, 14, SMALL ? 80 : 140, SMALL ? 28 : 50);
    geo.rotateX(-Math.PI / 2.2);
    const base = geo.attributes.position.array.slice();
    const mat = new THREE.PointsMaterial({
        size: .05, map: tex, color: COLORS.goldLight, transparent: true, opacity: .45,
        depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(geo, mat);
    pts.userData.base = base;
    pts.position.y = -2.6;
    return pts;
}

/* place occupée par le texte du héros : demi-largeur et centre vertical, en fractions du héros */
function textHalfWidth(host) {
    const box = host.getBoundingClientRect();
    if (!box.width) return .3;
    const range = document.createRange();
    let half = 0, top = Infinity, bottom = -Infinity;
    host.querySelectorAll('h1, h2, p, .hero-title, .hero-subtitle, a.btn-primary-hero').forEach(el => {
        range.selectNodeContents(el);
        const r = range.getBoundingClientRect();
        if (!r.width) return;
        const center = box.left + box.width / 2;
        half = Math.max(half, Math.abs(r.left - center), Math.abs(r.right - center));
        top = Math.min(top, r.top);
        bottom = Math.max(bottom, r.bottom);
    });
    // cy : décalage vertical du centre du texte par rapport au centre du héros (fraction, vers le haut > 0)
    const mid = box.top + box.height / 2;
    const cy = top < bottom ? (mid - (top + bottom) / 2) / box.height : 0;
    // espaces libres au-dessus (sous le menu) et au-dessous du texte, en fractions vers le haut
    const nav = document.getElementById('main-nav');
    const navBottom = nav ? Math.max(box.top, nav.getBoundingClientRect().bottom) : box.top;
    const above = top < bottom ? ((mid - navBottom) / box.height + (mid - top) / box.height) / 2 : .36;
    const below = top < bottom ? ((mid - bottom) / box.height - .5) / 2 : -.36;
    return { half: half / box.width || .3, cy, above, below };
}

/* variant : 'home' (héros d'accueil), 'page' (héros des pages), 'soft' (newsletter) :
   une poussière dorée en profondeur et, sur les pages, une vague de points */
function buildScene(THREE, host, variant) {
    const canvas = document.createElement('canvas');
    canvas.className = 'u3d-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const content = host.querySelector(':scope > .relative, :scope > .hero-content, :scope > div:not(.absolute)');
    host.insertBefore(canvas, content || null);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
        canvas.remove();
        return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, SMALL ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
    camera.position.set(0, 0, 11);
    const tex = dotTexture(THREE);
    const dust = particles(THREE, variant === 'soft' ? 220 : (SMALL ? 200 : 420), { x: 28, y: 13, z: 10 }, tex);
    scene.add(dust);
    let grid = null;
    if (variant !== 'home') {
        grid = waveGrid(THREE, tex);
        if (variant === 'soft') { grid.position.y = -1.6; grid.material.opacity = .3; }
        scene.add(grid);
    }

    function layout() {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    }
    new ResizeObserver(layout).observe(host);
    layout();

    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }, { threshold: 0 }).observe(host);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });

    const clock = new THREE.Clock();
    let raf = 0, camX = 0, camY = 0;
    function frame() {
        const t = clock.getElapsedTime();
        const rect = host.getBoundingClientRect();
        const scrolled = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        camX += (mouse.x * .5 - camX) * .04;
        camY += (-mouse.y * .35 - camY) * .04;
        camera.position.x = camX;
        camera.position.y = camY;
        camera.lookAt(0, 0, 0);
        dust.rotation.y = t * .012;
        dust.position.y = scrolled * 1.5;
        if (grid) {
            const p = grid.geometry.attributes.position;
            const b = grid.userData.base;
            for (let i = 0; i < p.count; i++) {
                const x = b[i * 3], z = b[i * 3 + 2];
                p.array[i * 3 + 1] = b[i * 3 + 1] + Math.sin(x * .45 + t * .8) * .24 + Math.cos(z * .6 + t * .6) * .18;
            }
            p.needsUpdate = true;
        }
        renderer.render(scene, camera);
    }
    function loop() {
        cancelAnimationFrame(raf);
        if (REDUCED) { frame(); return; }
        const tick = () => {
            if (!visible || document.hidden) return;
            frame();
            raf = requestAnimationFrame(tick);
        };
        tick();
    }
    loop();
    requestAnimationFrame(() => canvas.classList.add('is-ready'));
}

/* =========================================================
   1 bis. Vraies images de l'UPL dans les héros (vidéos sans son)
   - en fond des pages : le campus vu du ciel (le studio pour
     l'Information et Communication), sous un voile bleu
   - sur les côtés : la remise des diplômes, dans des cadres
     inclinés en 3D
   ========================================================= */
const VIDEO_BASE = new URL('../video/', import.meta.url).href;
const REELS = ['diplomes-1', 'diplomes-2'];

const playWhenVisible = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !REDUCED && !SAVE_DATA) {
        v.preload = 'auto';
        const p = v.play();
        if (p) p.catch(() => {});
    } else {
        v.pause();
    }
}), { threshold: .05 });

function makeVideo(name, className) {
    const v = document.createElement('video');
    v.className = className;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.playsInline = true;
    v.loop = true;
    v.preload = 'none';
    v.disablePictureInPicture = true;
    v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1;
    v.poster = `${VIDEO_BASE}${name}.jpg`;
    v.src = `${VIDEO_BASE}${name}.mp4`;
    return v;
}

function addReels(host, names) {
    const figs = names.map((name, i) => {
        const fig = document.createElement('figure');
        fig.className = `u3d-reel ${names.length === 1 || i === 1 ? 'is-right' : 'is-left'}`;
        fig.setAttribute('aria-hidden', 'true');
        const v = makeVideo(name, 'u3d-reel__video');
        v.addEventListener('loadeddata', () => fig.classList.add('is-ready'), { once: true });
        fig.appendChild(v);
        host.appendChild(fig);
        playWhenVisible.observe(v);
        return fig;
    });
    // les cadres se placent dans l'espace libre à côté du texte, ou se retirent s'il n'y en a pas
    function place() {
        const box = host.getBoundingClientRect();
        if (!box.width) return;
        const { half, cy } = textHalfWidth(host);
        const nav = document.getElementById('main-nav');
        const navH = nav ? Math.max(0, nav.getBoundingClientRect().bottom - box.top) : 0;
        const maxH = (box.height - navH - 48) * .9;
        const room = box.width * (.5 - half);
        const reelW = Math.min(230, box.width * .16, maxH * 9 / 16);
        const fits = box.width >= 900 && reelW >= 120 && room >= reelW + 56;
        figs.forEach(fig => {
            fig.hidden = !fits;
            fig.style.setProperty('--reel-w', `${reelW.toFixed(0)}px`);
            fig.style.setProperty('--reel-x', `${Math.max(24, (room - reelW) / 2).toFixed(0)}px`);
            fig.style.setProperty('--reel-y', `${Math.max(navH + reelW * 8 / 9 + 24, box.height * (.5 - cy)).toFixed(0)}px`);
        });
    }
    new ResizeObserver(place).observe(host);
    if (document.fonts) document.fonts.ready.then(place);
    place();
}

function initHeroMedia() {
    const studio = /(sic|communication|journalisme)/i.test(location.pathname);
    document.querySelectorAll('.u3d-hero').forEach(host => {
        const bg = makeVideo(studio ? 'studio-sic' : 'campus-drone', 'u3d-hero-video');
        const shade = document.createElement('div');
        shade.className = 'absolute u3d-hero-shade';
        shade.setAttribute('aria-hidden', 'true');
        // au-dessus des fonds d'origine (calques .absolute en tête du héros), sous le texte
        let after = null;
        for (const c of host.children) { if (c.classList.contains('absolute')) after = c; else break; }
        if (after) after.after(bg, shade); else host.prepend(bg, shade);
        bg.addEventListener('loadeddata', () => bg.classList.add('is-ready'), { once: true });
        playWhenVisible.observe(bg);
        addReels(host, REELS);
    });
    const home = document.querySelector('#hero');
    if (home) addReels(home, [REELS[1]]);
}

async function initScenes() {
    if (SAVE_DATA) return;
    const hosts = [];
    const home = document.querySelector('#hero');
    if (home) hosts.push([home, 'home']);
    document.querySelectorAll('.u3d-hero').forEach(el => hosts.push([el, 'page']));
    const soft = [...document.querySelectorAll('.newsletter-section')];
    if (!hosts.length && !soft.length) return;
    let THREE;
    const load = () => THREE || (THREE = import(THREE_URL));
    try {
        if (hosts.length) {
            const lib = await load();
            hosts.forEach(([el, v]) => buildScene(lib, el, v));
        }
        // la scène de la newsletter n'est créée qu'à l'approche de la section
        const io = new IntersectionObserver(entries => entries.forEach(async e => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            buildScene(await load(), e.target, 'soft');
        }), { rootMargin: '300px' });
        soft.forEach(el => io.observe(el));
    } catch (e) {
        console.warn('[UPL 3D] Three.js indisponible, scènes désactivées.', e);
    }
}

/* =========================================================
   2. Cartes qui s'inclinent au survol
   ========================================================= */
const TILT_SELECTORS = [
    'a.group', '.event-card', '.card-upl', '.program-card', '.card-welcome', '.panel-upl',
    '.passerelle-link', '#programmes .bg-yellow-400', '#programmes .grid > .bg-upl',
    'main .rounded-2xl', 'main .rounded-xl', 'main details', 'main .shadow-sm', 'main .shadow-md',
    'main .shadow-lg', 'main .border.bg-white', 'main .bg-gray-50.p-6', 'main .bg-gray-50.p-8',
].join(',');
const NO_TILT = new Set(['IMG', 'INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'IFRAME', 'VIDEO', 'FORM', 'TABLE', 'NAV', 'SECTION', 'MAIN']);

function pickCards(root, already = []) {
    const found = [];
    const list = root === document ? [...document.querySelectorAll(TILT_SELECTORS)] : [root, ...root.querySelectorAll(TILT_SELECTORS)];
    list.forEach(el => {
        if (!el.matches(TILT_SELECTORS) || NO_TILT.has(el.tagName)) return;
        if (el.closest('#main-nav, #mobile-menu, #hero, .u3d-hero, .u3d-modal')) return;
        if (el.parentElement && el.parentElement.closest('.u3d-tilt')) return;
        if ([...already, ...found].some(p => p.contains(el))) return;
        // les grands conteneurs ne s'inclinent pas : leurs cartes intérieures le feront
        if (el.offsetHeight > 560 || el.offsetWidth > 1100) return;
        found.push(el);
    });
    return found;
}

function initTilt() {
    const chosen = pickCards(document);
    const active = new Set();
    let running = false;

    function tick() {
        active.forEach(st => {
            const k = st.hover ? .16 : .12;
            st.rx += (st.tx - st.rx) * k;
            st.ry += (st.ty - st.ry) * k;
            st.z += (st.tz - st.z) * k;
            const settled = !st.hover && Math.abs(st.rx) + Math.abs(st.ry) + Math.abs(st.z) < .02;
            if (settled) {
                st.el.style.transform = '';
                st.el.style.willChange = '';
                active.delete(st);
                return;
            }
            st.el.style.transform = `perspective(1000px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) translateZ(${st.z.toFixed(1)}px)`;
        });
        running = active.size > 0;
        if (running) requestAnimationFrame(tick);
    }
    const wake = st => { active.add(st); if (!running) { running = true; requestAnimationFrame(tick); } };

    const attach = el => {
        el.classList.add('u3d-tilt');
        if (REDUCED || !FINE) return;
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        const glare = document.createElement('span');
        glare.className = 'u3d-glare';
        glare.setAttribute('aria-hidden', 'true');
        el.appendChild(glare);
        const st = { el, rx: 0, ry: 0, z: 0, tx: 0, ty: 0, tz: 0, hover: false, r: null };
        const aim = e => {
            const r = st.r || (st.r = el.getBoundingClientRect());
            const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
            const max = Math.max(2, Math.min(7, 2400 / Math.max(r.width, r.height, 1)));
            st.tx = (.5 - py) * max;
            st.ty = (px - .5) * max;
            el.style.setProperty('--gx', `${px * 100}%`);
            el.style.setProperty('--gy', `${py * 100}%`);
        };
        el.addEventListener('pointerenter', e => {
            st.r = el.getBoundingClientRect();
            st.hover = true; st.tz = 14;
            el.style.willChange = 'transform';
            el.classList.add('is-hover');
            aim(e); wake(st);
        });
        el.addEventListener('pointermove', aim);
        el.addEventListener('pointerleave', () => {
            st.hover = false; st.r = null; st.tx = st.ty = st.tz = 0;
            el.classList.remove('is-hover');
            wake(st);
        });
    };
    chosen.forEach(attach);
    return { chosen, attach };
}

/* =========================================================
   3. Apparitions en profondeur
   ========================================================= */
function initReveal(tilted) {
    if (REDUCED || !('IntersectionObserver' in window)) return () => {};
    const targets = new Set(tilted.filter(el => el.closest('main, #footer, .passerelles-section')));
    document.querySelectorAll([
        'main h2', 'main .section-line', 'main section img', 'main .btn-upl', 'main .btn-outline-upl',
        '.passerelles-header', '#footer .grid > div', '.newsletter-section form', 'main p.text-lg', 'main p.text-xl',
        'main ul', 'main ol', 'main dl', 'main table', 'main blockquote',
    ].join(',')).forEach(el => {
        if (el.closest('#hero, .u3d-hero, #main-nav, #mobile-menu')) return;
        if (tilted.some(t => t !== el && t.contains(el))) return;
        if ([...targets].some(t => t.contains(el) || el.contains(t))) return;
        if (el.offsetHeight > 700) return;
        targets.add(el);
    });
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-in');
            io.unobserve(e.target);
        });
    }, { threshold: 0, rootMargin: '0px 0px 80px 0px' });
    const counters = new Map();
    const add = el => {
        const parent = el.parentElement;
        parent.classList.add('u3d-persp');
        const n = counters.get(parent) || 0;
        counters.set(parent, n + 1);
        el.style.setProperty('--d', `${Math.min(n, 5) * 80}ms`);
        el.classList.add('u3d-reveal');
        targets.add(el);
        io.observe(el);
    };
    [...targets].forEach(add);
    // filet de sécurité : rien ne doit rester invisible
    let pending = false;
    const sweep = () => {
        pending = false;
        targets.forEach(el => {
            if (el.classList.contains('is-in')) return;
            const r = el.getBoundingClientRect();
            if (r.top < innerHeight + 200 && r.bottom > -200) el.classList.add('is-in');
        });
    };
    addEventListener('scroll', () => { if (!pending) { pending = true; setTimeout(sweep, 400); } }, { passive: true });
    setTimeout(sweep, 1800);
    return add;
}

/* cartes ajoutées après coup (projets, événements, publications chargés depuis l'API) */
function watchDynamicCards(tilt, reveal) {
    const main = document.querySelector('main');
    if (!main) return;
    new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(node => {
        if (node.nodeType !== 1) return;
        pickCards(node).forEach(el => { tilt.attach(el); reveal(el); });
    }))).observe(main, { childList: true, subtree: true });
}

/* =========================================================
   4. Profondeur des héros
   ========================================================= */
function initParallax() {
    if (REDUCED || !FINE) return;
    const heroWrap = document.querySelector('#hero .hero-image-wrap');
    const contents = [document.querySelector('#hero .hero-content'), ...document.querySelectorAll('.u3d-hero > .relative')].filter(Boolean);
    if (!heroWrap && !contents.length) return;
    let x = 0, y = 0;
    function tick() {
        x += (mouse.x - x) * .06;
        y += (mouse.y - y) * .06;
        if (heroWrap && heroWrap.getBoundingClientRect().bottom > 0) {
            heroWrap.style.setProperty('--px', `${x * -12}px`);
            heroWrap.style.setProperty('--py', `${y * -8}px`);
        }
        document.documentElement.style.setProperty('--mx', x.toFixed(3));
        document.documentElement.style.setProperty('--my', y.toFixed(3));
        contents.forEach(el => {
            el.style.setProperty('--tx', `${y * -2}deg`);
            el.style.setProperty('--ty', `${x * 3}deg`);
        });
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

/* =========================================================
   5. Transition entre les pages
   ========================================================= */
function initPageTransitions() {
    if (REDUCED) return;
    const curtain = document.createElement('div');
    curtain.className = 'u3d-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML = '<img src="https://upl-univ.ac/assets/img/ui/logo.png" alt="">';
    document.body.appendChild(curtain);
    const KEY = 'u3d-page-transition';

    // arrivée : le voile se lève et la page apparaît
    let arriving = false;
    try { arriving = sessionStorage.getItem(KEY) === '1'; sessionStorage.removeItem(KEY); } catch (e) {}
    if (arriving) {
        curtain.classList.add('is-on');
        curtain.animate([
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'scale(1.04)' },
        ], { duration: 500, delay: 60, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' })
            .finished.then(() => curtain.classList.remove('is-on'));
    }
    const first = document.querySelector('body > main') || document.querySelector('body > section');
    if (first) {
        first.animate([
            { opacity: 0, transform: 'translateY(24px)' },
            { opacity: 1, transform: 'none' },
        ], { duration: 700, delay: arriving ? 120 : 0, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' });
    }

    // départ : un voile bleu couvre la page, puis on change de page
    document.addEventListener('click', e => {
        const a = e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (a.target && a.target !== '_self') return;
        if (a.hasAttribute('download') || a.getAttribute('href').startsWith('#')) return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
        if (url.pathname === location.pathname && url.hash) return;
        e.preventDefault();
        try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
        curtain.classList.add('is-on');
        curtain.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out', fill: 'forwards' });
        let gone = false;
        const go = () => { if (!gone) { gone = true; location.href = url.href; } };
        curtain.getAnimations()[0].finished.then(go);
        setTimeout(go, 400);
    });
    // retour arrière (cache du navigateur) : on enlève le voile
    addEventListener('pageshow', e => {
        if (!e.persisted) return;
        curtain.getAnimations().forEach(a => a.cancel());
        curtain.classList.remove('is-on');
    });
}

/* =========================================================
   6. Fiches détaillées
   Les liens « Détails » et « En savoir plus » ouvraient « # » :
   ils ouvrent maintenant une fiche avec tout le contenu de la carte.
   ========================================================= */
function initDetails() {
    const LISTS = ['#projects-container', '#events-container'];
    const modal = document.createElement('div');
    modal.className = 'u3d-modal';
    modal.hidden = true;
    modal.innerHTML = `
        <div class="u3d-modal__backdrop" data-close></div>
        <article class="u3d-modal__card" role="dialog" aria-modal="true" aria-labelledby="u3d-modal-title">
            <button type="button" class="u3d-modal__close" data-close aria-label="Fermer">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <div class="u3d-modal__media"><img alt=""><span class="u3d-modal__tag"></span></div>
            <div class="u3d-modal__body">
                <h2 id="u3d-modal-title"></h2>
                <ul class="u3d-modal__meta"></ul>
                <p class="u3d-modal__text"></p>
                <div class="u3d-modal__actions"></div>
            </div>
        </article>`;
    document.body.appendChild(modal);
    const $ = s => modal.querySelector(s);
    let opener = null;

    function close() {
        if (modal.hidden) return;
        modal.classList.remove('is-open');
        document.documentElement.classList.remove('u3d-lock');
        setTimeout(() => { modal.hidden = true; }, REDUCED ? 0 : 320);
        if (opener) opener.focus();
    }
    modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
    addEventListener('keydown', e => {
        if (modal.hidden) return;
        if (e.key === 'Escape') close();
        if (e.key === 'Tab') {
            const f = [...modal.querySelectorAll('button, a[href]')];
            const i = f.indexOf(document.activeElement);
            if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        }
    });

    const text = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
    const button = (label, href, primary) => {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = label;
        a.className = primary ? 'u3d-modal__btn is-primary' : 'u3d-modal__btn';
        return a;
    };

    document.addEventListener('click', e => {
        const link = e.target.closest('a[href="#"]');
        if (!link) return;
        const list = LISTS.map(s => document.querySelector(s)).find(l => l && l.contains(link));
        if (!list) return;
        const card = [...list.children].find(c => c.contains(link));
        if (!card) return;
        e.preventDefault();
        opener = link;

        const isEvent = list.id === 'events-container';
        const img = card.querySelector('img');
        const title = text(card.querySelector('h3'));
        $('.u3d-modal__media img').src = img ? img.src : '';
        $('.u3d-modal__media img').alt = title;
        $('.u3d-modal__tag').textContent = text(card.querySelector(isEvent ? '.rounded-full.uppercase' : '.uppercase'));
        $('#u3d-modal-title').textContent = title;
        $('.u3d-modal__text').textContent = text(card.querySelector('p'));

        const meta = $('.u3d-modal__meta');
        meta.replaceChildren();
        const addMeta = (label, value) => {
            if (!value) return;
            const li = document.createElement('li');
            const b = document.createElement('strong');
            b.textContent = label;
            li.append(b, ' ', value);
            meta.appendChild(li);
        };
        if (isEvent) {
            const badge = card.querySelector('.absolute.bg-white');
            addMeta('Date', badge ? [...badge.children].map(text).join(' ') : '');
            const where = text(card.querySelector('.text-gray-500.text-sm')).split(' - ');
            addMeta('Horaire', where[0]);
            addMeta('Lieu', where.slice(1).join(' - '));
            if (card.classList.contains('is-past')) addMeta('Statut', 'Événement terminé');
        } else {
            const who = text(card.querySelector('.text-xs.text-gray-500')).split(':');
            addMeta(who[0] ? who[0] + ' :' : '', who.slice(1).join(':').trim());
        }

        const actions = $('.u3d-modal__actions');
        actions.replaceChildren();
        const subject = encodeURIComponent((isEvent ? 'Événement : ' : 'Projet : ') + title);
        actions.append(
            button(isEvent ? 'Demander des informations' : 'Écrire à l\'UPL', `mailto:info@upl-univ.ac?subject=${subject}`, true),
            button('Page contact', 'contact.html', false),
        );

        modal.hidden = false;
        document.documentElement.classList.add('u3d-lock');
        requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-open')));
        $('.u3d-modal__close').focus();
    }, true);
}

/* ---------- bouton « Visite virtuelle » sur toutes les pages ---------- */
function initTourLink() {
    if (document.querySelector('.u3d-tour-fab')) return;
    const a = document.createElement('a');
    a.className = 'u3d-tour-fab';
    a.href = new URL('../../pages/visite.html', import.meta.url).href;
    a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></svg><span>Visite virtuelle</span>';
    a.setAttribute('aria-label', "Visite virtuelle de l'UPL");
    document.body.appendChild(a);
    // et dans le menu du téléphone, à côté d'« Admissions » et « Portail »
    document.querySelectorAll('.pt-4.space-y-3').forEach(box => {
        if (!box.querySelector('a[href*="admission"]') || box.querySelector('.u3d-tour-menu')) return;
        const m = document.createElement('a');
        m.className = 'u3d-tour-menu block text-center text-base font-semibold px-4 py-2';
        m.href = a.href;
        m.textContent = 'Visite virtuelle 3D';
        box.prepend(m);
    });
    // sur téléphone, il s'efface quand on descend dans la page et revient quand on remonte
    let lastY = scrollY, ticking = false;
    addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = scrollY;
            if (Math.abs(y - lastY) > 8) {
                a.classList.toggle('is-tucked', y > lastY && y > 200);
                lastY = y;
            }
            ticking = false;
        });
    }, { passive: true });
}

/* =========================================================
   8. Interactions : barre de lecture, retour en haut, curseur,
      boutons aimantés, chiffres qui défilent, photos en grand,
      filtres de la galerie, en-tête qui s'efface
   ========================================================= */
const BUTTONS = [
    '.hero-cta a', '.u3d-tour-cta', '.u3d-gallery-tour', '.btn-upl', '.btn-outline-upl', '.u3d-chip',
    'main a[class*="rounded-full"]', 'main a[class*="px-6"][class*="py-3"]', 'main a[class*="px-8"]',
    'main button[class*="px-"]', '#main-nav a[href*="admission"]', '#main-nav a[href*="portail"]',
    '.newsletter-section button', 'footer a[class*="px-"]',
].join(',');

/* barre de lecture en haut et bouton de retour, avec un anneau qui se remplit */
function initScrollUi() {
    const bar = document.createElement('div');
    bar.className = 'u3d-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    const top = document.createElement('button');
    top.type = 'button';
    top.className = 'u3d-top';
    top.setAttribute('aria-label', 'Revenir en haut de la page');
    top.innerHTML = `<svg class="u3d-top__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle class="u3d-top__fill" cx="24" cy="24" r="21"/></svg>
        <svg class="u3d-top__arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }));
    document.body.appendChild(top);
    const fill = top.querySelector('.u3d-top__fill');
    const C = 2 * Math.PI * 21;
    fill.style.strokeDasharray = C;

    const nav = document.getElementById('main-nav');
    const menu = document.getElementById('mobile-menu');
    let lastY = scrollY, ticking = false;
    const update = () => {
        ticking = false;
        const y = scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        const p = Math.min(1, Math.max(0, y / max));
        bar.style.transform = `scaleX(${p})`;
        fill.style.strokeDashoffset = C * (1 - p);
        top.classList.toggle('is-shown', y > 600);
        // l'en-tête s'efface quand on descend, revient dès qu'on remonte
        if (nav) {
            const menuOpen = menu && !menu.classList.contains('hidden');
            // un saut (lien vers une ancre, rechargement) ne cache pas l'en-tête
            const jump = Math.abs(y - lastY) > 220;
            const hide = !jump && y > 260 && y > lastY + 4 && !menuOpen && !nav.contains(document.activeElement);
            if (hide) nav.classList.add('u3d-nav-hide');
            else if (y < lastY - 4 || y <= 260 || menuOpen) nav.classList.remove('u3d-nav-hide');
        }
        lastY = y;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    if (nav) nav.addEventListener('focusin', () => nav.classList.remove('u3d-nav-hide'));
    update();
}

/* curseur doré qui suit la souris, grossit sur les liens et propose « Voir » sur les photos */
function initCursor() {
    if (REDUCED || !FINE) return;
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'u3d-cursor-dot';
    ring.className = 'u3d-cursor-ring';
    ring.innerHTML = '<span>Voir</span>';
    [dot, ring].forEach(el => { el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); });
    document.documentElement.classList.add('u3d-has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, seen = false;
    addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        x = e.clientX; y = e.clientY;
        if (!seen) { seen = true; rx = x; ry = y; document.documentElement.classList.add('u3d-cursor-on'); }
        const t = e.target.closest ? e.target : null;
        const view = t && t.closest('[data-lightbox], .u3d-zoomable');
        const link = !view && t && t.closest('a, button, [role="button"], summary, label, select, input[type="submit"], .u3d-tilt');
        const text = !view && !link && t && t.closest('input, textarea, [contenteditable="true"]');
        ring.classList.toggle('is-view', !!view);
        ring.classList.toggle('is-link', !!link);
        ring.classList.toggle('is-text', !!text);
        dot.classList.toggle('is-text', !!text);
    }, { passive: true });
    document.addEventListener('pointerleave', () => document.documentElement.classList.remove('u3d-cursor-on'));
    document.addEventListener('pointerenter', () => { if (seen) document.documentElement.classList.add('u3d-cursor-on'); });
    addEventListener('pointerdown', () => ring.classList.add('is-down'));
    addEventListener('pointerup', () => ring.classList.remove('is-down'));
    (function tick() {
        rx += (x - rx) * .18;
        ry += (y - ry) * .18;
        dot.style.transform = `translate(${x}px, ${y}px)`;
        ring.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
        requestAnimationFrame(tick);
    })();
}

/* boutons aimantés (souris) et onde au clic (partout) */
function initButtons() {
    const list = [...document.querySelectorAll(BUTTONS)].filter(el => !el.closest('#mobile-menu'));
    list.forEach(el => {
        el.classList.add('u3d-btn');
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        el.addEventListener('pointerdown', e => {
            if (REDUCED) return;
            const r = el.getBoundingClientRect();
            const s = Math.max(r.width, r.height) * 2.2;
            const w = document.createElement('span');
            w.className = 'u3d-ripple';
            w.setAttribute('aria-hidden', 'true');
            w.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
            el.appendChild(w);
            setTimeout(() => w.remove(), 650);
        });
        if (REDUCED || !FINE) return;
        let r = null;
        el.addEventListener('pointerenter', () => { r = el.getBoundingClientRect(); });
        el.addEventListener('pointermove', e => {
            if (!r) r = el.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            el.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 5).toFixed(1)}px`;
        });
        el.addEventListener('pointerleave', () => { r = null; el.style.translate = ''; });
    });
}

/* les chiffres clés défilent jusqu'à leur valeur quand ils apparaissent */
function initCounters() {
    if (!('IntersectionObserver' in window)) return;
    const RE = /^(\d{1,6})\s?([+%])$/;
    const found = [];
    document.querySelectorAll('main *, .stats *').forEach(el => {
        if (el.children.length || el.closest('#hero, nav, form, time, .u3d-modal, script, style')) return;
        const m = el.textContent.trim().match(RE);
        if (m) found.push({ el, n: parseInt(m[1], 10), suf: m[2] });
    });
    if (!found.length) return;
    const run = c => {
        if (c.started) return;
        c.started = true;
        io.unobserve(c.el);
        if (REDUCED) { c.el.textContent = `${c.n}${c.suf}`; return; }
        const t0 = performance.now(), dur = 1600;
        const step = now => {
            const p = Math.min(1, (now - t0) / dur);
            c.el.textContent = `${Math.round(c.n * (1 - Math.pow(1 - p, 3)))}${c.suf}`;
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) run(found.find(f => f.el === e.target));
    }), { threshold: .3 });
    found.forEach(c => {
        // largeur réservée : le texte ne bouge pas pendant que le chiffre défile
        c.el.style.fontVariantNumeric = 'tabular-nums';
        if (!REDUCED) c.el.textContent = `0${c.suf}`;
        io.observe(c.el);
    });
    // filet de sécurité : tout chiffre visible à l'écran finit par afficher sa vraie valeur
    let wait = false;
    const sweep = () => {
        wait = false;
        found.forEach(c => {
            if (c.started) return;
            const r = c.el.getBoundingClientRect();
            if (r.bottom > 0 && r.top < innerHeight) run(c);
        });
    };
    addEventListener('scroll', () => { if (!wait) { wait = true; setTimeout(sweep, 350); } }, { passive: true });
    setTimeout(sweep, 2500);
}

/* photos en grand : la galerie, et les photos des pages (hors liens) */
function initLightbox() {
    const auto = [...document.querySelectorAll('main img')].filter(img => {
        if (img.closest('a, button, #hero, .u3d-hero, .u3d-photo, .u3d-modal, nav, footer, [data-no-zoom]')) return false;
        const src = img.currentSrc || img.src || '';
        if (/logo|icon|\.svg/i.test(src)) return false;
        const w = img.getAttribute('width') || img.naturalWidth || img.clientWidth;
        return img.clientWidth >= 220 || +w >= 400;
    });
    auto.forEach(img => {
        img.classList.add('u3d-zoomable');
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', `Agrandir la photo${img.alt ? ` : ${img.alt}` : ''}`);
    });
    if (!auto.length && !document.querySelector('[data-lightbox]')) return;

    const el = document.createElement('div');
    el.className = 'u3d-lb';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Photo en grand');
    const svg = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    el.innerHTML = `<div class="u3d-lb__stage"><figure class="u3d-lb__fig"><div class="u3d-lb__media"></div><figcaption></figcaption></figure></div>
        <p class="u3d-lb__count"></p>
        <button type="button" class="u3d-lb__btn u3d-lb__close" aria-label="Fermer">${svg('M6 6l12 12M18 6L6 18')}</button>
        <button type="button" class="u3d-lb__btn u3d-lb__prev" aria-label="Photo précédente">${svg('M15 5l-7 7 7 7')}</button>
        <button type="button" class="u3d-lb__btn u3d-lb__next" aria-label="Photo suivante">${svg('M9 5l7 7-7 7')}</button>`;
    document.body.appendChild(el);
    const q = s => el.querySelector(s);
    const media = q('.u3d-lb__media'), cap = q('figcaption'), count = q('.u3d-lb__count');
    const close = q('.u3d-lb__close'), prev = q('.u3d-lb__prev'), next = q('.u3d-lb__next');
    let list = [], i = 0, opener = null, startX = null, swiped = false;

    const itemsFor = trigger => {
        const g = trigger.dataset.lightbox;
        const nodes = g
            ? [...document.querySelectorAll(`[data-lightbox="${g}"]`)].filter(a => a.offsetParent !== null)
            : auto.filter(img => img.offsetParent !== null);
        return nodes.map(n => n.tagName === 'A'
            ? { src: n.getAttribute('href'), caption: n.dataset.caption || (n.querySelector('img') || {}).alt || '', node: n }
            : { src: n.currentSrc || n.src, caption: n.alt || '', node: n });
    };
    const show = k => {
        i = (k + list.length) % list.length;
        const it = list[i];
        const img = new Image();
        img.src = it.src;
        img.alt = it.caption;
        media.replaceChildren(img);
        media.classList.remove('is-in');
        void media.offsetWidth;
        media.classList.add('is-in');
        cap.textContent = it.caption;
        count.textContent = `${i + 1} / ${list.length}`;
        prev.hidden = next.hidden = list.length < 2;
        // la photo suivante se charge à l'avance
        if (list.length > 1) new Image().src = list[(i + 1) % list.length].src;
    };
    const open = trigger => {
        list = itemsFor(trigger);
        const k = list.findIndex(it => it.node === trigger);
        opener = trigger;
        show(Math.max(0, k));
        el.hidden = false;
        document.documentElement.classList.add('u3d-lb-open');
        requestAnimationFrame(() => el.classList.add('is-open'));
        close.focus({ preventScroll: true });
    };
    const shut = () => {
        if (el.hidden) return;
        el.classList.remove('is-open');
        document.documentElement.classList.remove('u3d-lb-open');
        setTimeout(() => { el.hidden = true; media.replaceChildren(); }, 260);
        if (opener) opener.focus({ preventScroll: true });
    };
    document.addEventListener('click', e => {
        const t = e.target.closest && e.target.closest('[data-lightbox], .u3d-zoomable');
        if (!t || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
        e.preventDefault();
        open(t);
    });
    document.addEventListener('keydown', e => {
        if (!el.hidden) {
            if (e.key === 'Escape') shut();
            else if (e.key === 'ArrowRight') show(i + 1);
            else if (e.key === 'ArrowLeft') show(i - 1);
            else if (e.key === 'Tab') {
                const f = [close, prev, next].filter(b => !b.hidden);
                const k = f.indexOf(document.activeElement);
                f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
            } else return;
            e.preventDefault();
            return;
        }
        const t = document.activeElement;
        if ((e.key === 'Enter' || e.key === ' ') && t && t.classList && t.classList.contains('u3d-zoomable')) { e.preventDefault(); open(t); }
    });
    close.addEventListener('click', shut);
    prev.addEventListener('click', () => show(i - 1));
    next.addEventListener('click', () => show(i + 1));
    el.addEventListener('click', e => {
        if (swiped) { swiped = false; return; }
        if (e.target === el || e.target.classList.contains('u3d-lb__stage')) shut();
    });
    el.addEventListener('pointerdown', e => { startX = e.clientX; });
    el.addEventListener('pointerup', e => {
        if (startX !== null && Math.abs(e.clientX - startX) > 60 && !e.target.closest('button')) {
            swiped = true;
            show(i + (e.clientX < startX ? 1 : -1));
        }
        startX = null;
    });
}

/* filtres de la galerie : les photos s'effacent et reviennent en douceur */
function initFilters() {
    document.querySelectorAll('[data-filter-for]').forEach(group => {
        const grid = document.getElementById(group.dataset.filterFor);
        if (!grid) return;
        const chips = [...group.querySelectorAll('[data-filter]')];
        const items = [...grid.children];
        const status = group.parentElement.querySelector('[data-filter-status]');
        chips.forEach(chip => chip.addEventListener('click', () => {
            const f = chip.dataset.filter;
            chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
            let shown = 0;
            items.forEach(it => {
                const on = f === '*' || it.dataset.cat === f;
                if (on) shown++;
                if (REDUCED) { it.hidden = !on; return; }
                if (on && it.hidden) {
                    it.hidden = false;
                    it.classList.add('is-out');
                    requestAnimationFrame(() => requestAnimationFrame(() => it.classList.remove('is-out')));
                } else if (!on && !it.hidden) {
                    it.classList.add('is-out');
                    setTimeout(() => { if (it.classList.contains('is-out')) it.hidden = true; }, 260);
                }
            });
            if (status) status.textContent = `${shown} photo${shown > 1 ? 's' : ''} : ${chip.firstChild.textContent.trim()}`;
        }));
    });
}

/* photos de la galerie : légère inclinaison vers la souris */
function initPhotoHover() {
    if (REDUCED || !FINE) return;
    document.querySelectorAll('.u3d-photo__link').forEach(a => {
        a.addEventListener('pointermove', e => {
            const r = a.getBoundingClientRect();
            a.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - .5) * -6}deg`);
            a.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 6}deg`);
        });
        a.addEventListener('pointerleave', () => { a.style.removeProperty('--rx'); a.style.removeProperty('--ry'); });
    });
}

/* ---------- démarrage ---------- */
function start() {
    initTourLink();
    // héros des pages : la classe .page-hero, ou une première section sur fond bleu
    document.querySelectorAll('.page-hero, main > section[data-nav-color="transparent"]:not(#hero)')
        .forEach(el => el.classList.add('u3d-hero'));
    const tilt = initTilt();
    const reveal = initReveal(tilt.chosen);
    watchDynamicCards(tilt, reveal);
    initParallax();
    initPageTransitions();
    initDetails();
    initHeroMedia();
    initScenes();
    initScrollUi();
    initButtons();
    initCounters();
    initFilters();
    initPhotoHover();
    initLightbox();
    initCursor();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
