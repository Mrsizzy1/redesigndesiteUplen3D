/* =========================================================
   UPL — visite virtuelle
   On se tient au centre de chaque lieu : l'image réelle nous
   entoure sur un grand écran courbe. On regarde autour en
   glissant (souris, doigt ou flèches), on avance d'un lieu à
   l'autre, et des points d'information expliquent ce qu'on voit.
   Images : site officiel upl-univ.ac et vidéos de l'UPL (sans son).
   ========================================================= */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const ASSETS = new URL('../', import.meta.url).href;
const IMG = `${ASSETS}img/visite/`;
const VID = `${ASSETS}video/`;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMALL = matchMedia('(max-width: 767px)').matches;
const EYE = 0;            // hauteur des yeux : les écrans sont centrés dessus
const R = 9;              // rayon des écrans courbes

/* ---------- les lieux ---------- */
const STATIONS = [
    {
        id: 'ciel', kicker: 'Arrivée', title: 'Le campus vu du ciel',
        media: { video: 'campus-drone', aspect: 1024 / 576, arc: 150 },
        text: "Nichée au cœur de la ville cuprifère de Lubumbashi, l'Université Protestante de Lubumbashi se classe comme la deuxième plus grande université de la Province du Grand Katanga.",
        facts: [['2500+', 'étudiants inscrits'], ['+30', 'enseignants chercheurs'], ['8', 'facultés']],
        link: ["Découvrir l'histoire de l'UPL", 'a-propos.html'],
    },
    {
        id: 'entree', kicker: 'Entrée principale', title: 'Le bâtiment de l\'université',
        media: { image: 'facade', aspect: 732 / 438, arc: 128 },
        text: "Voici l'entrée de l'UPL. L'université dispose de salles de cours modernes, de laboratoires équipés, d'une bibliothèque et d'espaces communs pour la vie étudiante.",
        facts: [['2179', 'avenue du 30 Juin'], ['Lubumbashi', 'Haut-Katanga, RDC']],
        pins: [
            { u: .5, v: .3, label: 'Université Protestante de Lubumbashi', text: "Le nom de l'université est inscrit en grand sur la façade du bâtiment." },
            { u: .5, v: .7, label: 'Le hall d\'entrée', text: "L'entrée vitrée du bâtiment principal, par laquelle arrivent chaque jour les étudiants." },
        ],
        link: ['Voir les infrastructures', 'a-propos.html'],
    },
    {
        id: 'cour', kicker: 'Sur le campus', title: 'La cour et les galeries',
        media: { image: 'campus-cour', aspect: 1024 / 495, arc: 140 },
        panels: [{ image: 'drone-monument', aspect: 1024 / 576, side: -1.7 }, { image: 'drone-jardin', aspect: 1024 / 576, side: 1.7 }],
        text: "Entre deux cours, les étudiants se retrouvent dans les galeries et les jardins du campus. Vu d'en haut, le monument et les allées au centre de la cour.",
        facts: [['2500+', 'étudiants'], ['Jardins', 'et galeries couvertes']],
        pins: [
            { u: .3, v: .45, label: 'Les galeries couvertes', text: "Des passages couverts relient les bâtiments : on y attend le début des cours à l'abri du soleil." },
            { u: .72, v: .55, label: 'Entre deux cours', text: 'Les étudiants circulent entre les salles, les bureaux des facultés et les espaces verts.' },
        ],
        link: ['La vie étudiante', 'vie-etudiante.html'],
    },
    {
        id: 'bibliotheque', kicker: 'Centre de ressources', title: 'La bibliothèque',
        media: { image: 'bibliotheque', aspect: 1600 / 1064, arc: 124 },
        panels: [{ image: 'biblio-etudiantes', aspect: 1024 / 495, side: 1.75 }],
        text: "Un lieu de travail et de lecture ouvert à tous les étudiants, avec des espaces de travail individuels et en groupe.",
        facts: [['5000+', 'ouvrages'], ['8h – 18h', 'du lundi au vendredi'], ['9h – 13h', 'le samedi']],
        pins: [
            { u: .14, v: .38, label: 'Plus de 5000 ouvrages', text: 'Sciences, technologies, sciences humaines, théologie et bien plus encore.' },
            { u: .52, v: .52, label: 'Prêt et lecture', text: "Accès gratuit pour tous les étudiants, prêt de 5 ouvrages au maximum, et lecture des travaux de fin d'études des anciens étudiants." },
            { u: .86, v: .3, label: 'Ressources numériques', text: 'Bases de données en ligne, revues électroniques et Wi-Fi gratuit pour soutenir vos recherches.' },
        ],
        link: ['Accéder à la bibliothèque', 'bibliotheque.html'],
    },
    {
        id: 'amphi', kicker: 'En cours', title: 'L\'amphithéâtre',
        media: { image: 'amphi-droit', aspect: 1024 / 495, arc: 140 },
        panels: [{ image: 'grand-amphi', aspect: 1024 / 495, side: -1.75 }, { image: 'plaidoirie', aspect: 1024 / 495, side: 1.75 }],
        text: "Un cours de la Faculté de Droit dans l'un des grands amphithéâtres de l'UPL : salles lumineuses, ventilées, avec des centaines de places.",
        facts: [['Licence', 'et Master'], ['Droit', 'privé, public, économique']],
        pins: [
            { u: .42, v: .42, label: 'L\'enseignant', text: "Les cours sont donnés par plus de 30 enseignants chercheurs de l'université." },
            { u: .5, v: .78, label: 'Les étudiants', text: 'Chaque promotion suit ses cours ensemble dans ces grandes salles.' },
        ],
        link: ['Découvrir la Faculté de Droit', 'facultes/droit.html'],
    },
    {
        id: 'examens', kicker: 'Vie académique', title: 'Une session d\'examens',
        media: { image: 'salle-examens', aspect: 1024 / 682, arc: 124 },
        text: "Pendant les sessions d'examens, des centaines d'étudiants composent en même temps dans les grandes salles du campus.",
        facts: [['Licence', 'et Master'], ['8', 'facultés']],
        pins: [
            { u: .5, v: .55, label: 'Les étudiants composent', text: "Chaque étudiant a sa place : l'organisation des examens fait partie de l'exigence académique de l'UPL." },
        ],
        link: ['Voir les programmes', 'programmes.html'],
    },
    {
        id: 'auditorium', kicker: 'Rencontres', title: 'L\'auditorium',
        media: { image: 'auditorium', aspect: 703 / 434, arc: 128 },
        panels: [{ image: 'recteur-discours', aspect: 1200 / 798, side: 1.75 }],
        text: "Le Recteur de l'UPL s'adresse à la communauté universitaire réunie dans l'auditorium.",
        facts: [['"Former aujourd\'hui,', 'bâtir l\'avenir de demain !"']],
        pins: [
            { u: .4, v: .45, label: 'Le Recteur de l\'UPL', text: "Le Recteur et le comité de gestion veillent à l'excellence académique et au développement de l'université." },
            { u: .82, v: .72, label: 'La communauté universitaire', text: 'Étudiants, enseignants et personnel se retrouvent pour les grands rendez-vous de l\'année.' },
        ],
        link: ['Le corps professoral', 'corps-professoral.html'],
    },
    {
        id: 'chapelle', kicker: 'Foi et vie communautaire', title: 'La chapelle de l\'UPL',
        media: { image: 'chapelle', aspect: 1600 / 800, arc: 132 },
        panels: [{ image: 'chapelle-accueil', aspect: 1, side: -1.75 }, { image: 'chapelle-etudiants', aspect: 1, side: 1.75 }],
        text: "Au cœur du campus, la chapelle accueille les cultes, les journées d'accueil des nouveaux étudiants et les grandes conférences. Le 2 novembre 2026, l'UPL y a reçu les nouveaux étudiants des programmes de Master.",
        facts: [['Vérité', 'et Liberté'], ['Octobre Rose', 'conférence sur le campus']],
        pins: [
            { u: .51, v: .08, label: 'Le sceau de l\'UPL', text: "La devise de l'université, « Vérité et Liberté », est inscrite sur le sceau au fronton de la chapelle." },
            { u: .52, v: .66, label: 'Octobre Rose', text: "Le 31 octobre 2026, la chapelle a accueilli une conférence de sensibilisation sur le cancer du sein : « Sensibiliser, prévenir, agir »." },
        ],
        link: ['La vie étudiante', 'vie-etudiante.html'],
    },
    {
        id: 'studio', kicker: 'Faculté des Sciences de l\'Information et Communication', title: 'Le studio',
        media: { video: 'studio-sic', aspect: 1024 / 576, arc: 150 },
        panels: [{ image: 'sic-camera', aspect: 1024 / 495, side: -1.75 }, { image: 'sic-montage', aspect: 1024 / 495, side: 1.75 }],
        text: "Les étudiants en communication apprennent sur du vrai matériel : studio, régie et salles équipées. Journalisme, médias et communication digitale.",
        facts: [['Journalisme', 'et médias numériques'], ['Communication', 'digitale']],
        link: ['Découvrir la faculté', 'facultes/sic.html'],
    },
    {
        id: 'facultes', kicker: 'Huit parcours · Licence et Master', title: 'Les facultés',
        ring: [
            { image: 'fac-informatique', name: 'Sciences Informatiques', sub: 'Génie logiciel, intelligence artificielle, systèmes et réseaux', href: 'facultes/sciences-informatiques.html' },
            { image: 'fac-polytechnique', name: 'Polytechnique', sub: 'Électromécanique et géomine', href: 'facultes/polytechnique.html' },
            { image: 'fac-architecture', name: 'École d\'Architecture', sub: 'Conception, urbanisme et construction durable', href: 'facultes/architecture.html' },
            { image: 'fac-communication', name: 'Information et Communication', sub: 'Journalisme, médias et communication digitale', href: 'facultes/sic.html' },
            { image: 'fac-droit', name: 'Droit', sub: 'Droit privé, public et économique', href: 'facultes/droit.html' },
            { image: 'fac-theologie', name: 'Théologie', sub: 'Études bibliques et formation pastorale', href: 'facultes/theologie.html' },
            { image: 'fac-economie', name: 'Sciences Économiques', sub: 'Marketing, ressources humaines, finances et banque', href: 'facultes/economie.html' },
            { image: 'fac-lettre', name: 'Lettres', sub: 'Langues et affaires', href: 'facultes/langues-affaires.html' },
        ],
        text: "Tournez-vous : les huit facultés de l'UPL vous entourent. Cliquez sur une faculté pour découvrir ses programmes.",
        facts: [['8', 'facultés'], ['95%', 'taux d\'insertion']],
        link: ['Tous les programmes', 'programmes.html'],
    },
    {
        id: 'galerie', kicker: 'En images', title: 'La vie à l\'UPL',
        ring: [
            { image: 'drone-jardin', aspect: 1024 / 576, name: 'La cour vue du ciel', sub: 'Les jardins et les allées au centre du campus.' },
            { image: 'grad-duo', aspect: 576 / 1024, name: 'Promotion 2024', sub: 'Deux diplômés de la Faculté des Sciences Économiques.' },
            { image: 'salle-cours', aspect: 1024 / 495, name: 'Une salle équipée', sub: 'Tableau et écran interactif : les salles de cours sont modernes.' },
            { image: 'grad-sourire', aspect: 576 / 1024, name: 'Le jour J', sub: 'La joie des diplômés le jour de la collation des grades.' },
            { image: 'drone-tentes', aspect: 1024 / 576, name: 'Jour de cérémonie', sub: 'Les familles se rassemblent sous les tentes dressées sur le campus.' },
            { image: 'diplome-eco', aspect: 1024 / 495, name: 'Diplômé en économie', sub: 'Toge et étole aux couleurs de la faculté.' },
            { image: 'grad-podium', aspect: 576 / 1024, name: 'La collation des grades', sub: 'Les diplômés devant le podium des autorités académiques.' },
            { image: 'drone-batiments', aspect: 1024 / 576, name: 'Les bâtiments', sub: 'Les blocs de salles de cours et les bureaux des facultés.' },
            { image: 'grad-amies', aspect: 576 / 1024, name: 'Entre amies', sub: 'Des diplômées fêtent la fin de leurs études.' },
            { image: 'diplomes-rang', aspect: 1024 / 495, name: 'La Faculté de Droit', sub: 'Les nouveaux diplômés en droit, en rang avec leur diplôme.' },
            { image: 'grad-fier', aspect: 576 / 1024, name: 'Fierté', sub: 'Un diplômé avec la rosette de l\'UPL.' },
            { image: 'drone-monument', aspect: 1024 / 576, name: 'Le monument', sub: 'Le monument au centre de la cour, entouré des drapeaux.' },
            { image: 'grad-cortege', aspect: 576 / 1024, name: 'Le cortège', sub: 'Les diplômés défilent dans la cour pavée.' },
            { image: 'atelier-pratique', aspect: 640 / 360, name: 'Travaux pratiques', sub: 'Des étudiants découvrent le matériel de sécurité électronique en atelier.' },
            { image: 'etudiantes-joie', aspect: 1, name: "Journée d'accueil", sub: "La joie des nouvelles étudiantes, à la chapelle de l'UPL." },
            { image: 'partenariat', aspect: 640 / 360, name: 'Partenariats', sub: "Les autorités de l'UPL reçoivent une délégation partenaire." },
        ],
        text: "Tournez-vous : seize scènes réelles de la vie à l'UPL vous entourent. Cliquez sur une image pour en savoir plus.",
        facts: [['2500+', 'étudiants'], ['8', 'facultés']],
        link: ['La vie étudiante', 'vie-etudiante.html'],
    },
    {
        id: 'diplomes', kicker: 'L\'aboutissement', title: 'La remise des diplômes',
        media: { image: 'ceremonie', aspect: 1400 / 930, arc: 120 },
        panels: [{ video: 'diplomes-1', side: -1 }, { video: 'diplomes-2', side: 1.7 }],
        text: "Toges, étoles aux couleurs des facultés et joie des familles : la cérémonie de remise des diplômes de l'UPL.",
        facts: [['95%', 'taux d\'insertion'], ['2500+', 'étudiants']],
        pins: [
            { u: .45, v: .4, label: 'Cérémonie académique', text: 'Les autorités académiques de l\'UPL, en toge, lors d\'une cérémonie.' },
        ],
        link: ['Préparer son admission', 'admissions.html'],
    },
    {
        id: 'venir', kicker: 'Venir à l\'UPL', title: 'Nous trouver à Lubumbashi',
        media: { video: 'campus-drone', aspect: 1024 / 576, arc: 150, dim: .55 },
        text: "2179, avenue du 30 Juin, coin Kimbangu, Lubumbashi, Haut-Katanga, RDC. Pour toute question : info@upl-univ.ac.",
        map: 'https://maps.google.com/maps?q=Universit%C3%A9%20Protestante%20de%20Lubumbashi%2C%20avenue%20du%2030%20Juin%2C%20Lubumbashi&z=16&output=embed',
        facts: [['Admissions', '2026'], ['info@upl-univ.ac', 'email']],
        link: ['Nous contacter', 'contact.html'],
    },
];

/* ---------- interface ---------- */
const $ = id => document.getElementById(id);
const ui = {
    canvas: $('tour-canvas'), pins: $('tour-pins'), fallback: $('tour-fallback'),
    index: $('tour-index'), total: $('tour-total'), kicker: $('tour-kicker'), title: $('tour-title'),
    text: $('tour-text'), facts: $('tour-facts'), map: $('tour-map'), link: $('tour-link'),
    steps: $('tour-steps'), prev: $('tour-prev'), next: $('tour-next'), play: $('tour-play'),
    hint: $('tour-hint'), intro: $('tour-intro'), enter: $('tour-enter'), loading: $('tour-loading'),
    tip: $('tour-tip'), tipTitle: $('tour-tip-title'), tipText: $('tour-tip-text'),
    panel: document.querySelector('.tour-panel'), toggle: document.querySelector('.tour-panel__toggle'),
};
ui.total.textContent = STATIONS.length;
STATIONS.forEach((s, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<span class="n">${i + 1}</span><span class="t"></span>`;
    b.querySelector('.t').textContent = s.title;
    b.addEventListener('click', () => go(i, true));
    li.appendChild(b);
    ui.steps.appendChild(li);
});

/* ---------- moteur 3D ---------- */
let renderer;
try {
    renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
    renderer = null;
}
const scene = new THREE.Scene();
const BG = new THREE.Color(0x070d24);
scene.background = BG;
scene.fog = new THREE.FogExp2(0x070d24, .028);
const camera = new THREE.PerspectiveCamera(SMALL ? 74 : 60, 1, .1, 200);
camera.position.set(0, EYE, 0);
const textureLoader = new THREE.TextureLoader();
if (renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio, SMALL ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
}

function loadTexture(name) {
    return new Promise(resolve => {
        textureLoader.load(`${IMG}${name}.jpg`, t => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
            resolve(t);
        }, undefined, () => resolve(null));
    });
}
const videos = new Map();
function videoTexture(name) {
    let v = videos.get(name);
    if (!v) {
        v = document.createElement('video');
        v.src = `${VID}${name}.mp4`;
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.preload = 'auto';
        v.crossOrigin = 'anonymous';
        videos.set(name, v);
    }
    const t = new THREE.VideoTexture(v);
    t.colorSpace = THREE.SRGBColorSpace;
    return { texture: t, video: v };
}

/* écran courbe : l'image entoure le visiteur, avec des bords qui se fondent dans la nuit */
const screenVertex = `
    varying vec2 vUv;
    varying vec3 vWorld;
    void main() {
        vUv = uv;
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
    }`;
const screenFragment = `
    uniform sampler2D map;
    uniform float opacity;
    uniform float dim;
    uniform float ready;
    varying vec2 vUv;
    void main() {
        vec2 uv = vec2(1.0 - vUv.x, vUv.y);
        vec4 c = texture2D(map, uv);
        float edge = smoothstep(0.0, 0.07, uv.x) * smoothstep(1.0, 0.93, uv.x)
                   * smoothstep(0.0, 0.08, uv.y) * smoothstep(1.0, 0.94, uv.y);
        vec3 col = mix(vec3(0.03, 0.05, 0.14), c.rgb * dim, ready);
        gl_FragColor = vec4(col, opacity * edge);
        #include <colorspace_fragment>
    }`;
function curvedScreen(texture, aspect, arcDeg, dim = 1) {
    const arc = THREE.MathUtils.degToRad(arcDeg);
    const height = (R * arc) / aspect;
    const geo = new THREE.CylinderGeometry(R, R, height, 128, 1, true, Math.PI - arc / 2, arc);
    const mat = new THREE.ShaderMaterial({
        uniforms: {
            map: { value: texture }, opacity: { value: 1 }, dim: { value: dim }, ready: { value: texture ? 1 : 0 },
        },
        vertexShader: screenVertex, fragmentShader: screenFragment,
        side: THREE.BackSide, transparent: true, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = EYE;
    mesh.userData = { arc, height };
    return mesh;
}

/* sol : anneaux et rayons dorés qui s'effacent au loin */
function floorMesh(y) {
    const mat = new THREE.ShaderMaterial({
        uniforms: { opacity: { value: 1 }, time: { value: 0 } },
        vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `
            uniform float opacity; uniform float time; varying vec2 vP;
            void main(){
                float d = length(vP);
                float ring = smoothstep(0.06, 0.0, abs(fract(d * 0.5 - time * 0.05) - 0.5) - 0.44);
                float a = atan(vP.y, vP.x);
                float ray = smoothstep(0.03, 0.0, abs(fract(a / 6.2831853 * 24.0) - 0.5) - 0.47);
                float fade = smoothstep(16.0, 3.0, d) * smoothstep(0.5, 3.0, d);
                vec3 col = vec3(0.98, 0.75, 0.15) * (ring * 0.22 + ray * 0.08) * fade;
                vec3 base = vec3(0.03, 0.06, 0.17) * (1.0 - d / 22.0);
                gl_FragColor = vec4(base + col, opacity * smoothstep(20.0, 6.0, d));
                #include <colorspace_fragment>
            }`,
        transparent: true, depthWrite: false,
    });
    const m = new THREE.Mesh(new THREE.CircleGeometry(20, 96), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    return m;
}

/* cadre flottant : photo ou vidéo dans un cadre doré */
function framedPanel(texture, w, h) {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + .14, h + .14),
        new THREE.MeshBasicMaterial({ color: 0xd9a21b, transparent: true }));
    frame.position.z = -.01;
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
    g.add(frame, pic);
    return g;
}

/* poussière dorée, qui file plus vite quand on avance */
const dust = (() => {
    const n = SMALL ? 500 : 1100;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
        const r = 2 + Math.random() * 16, a = Math.random() * Math.PI * 2;
        pos.set([Math.cos(a) * r, (Math.random() - .5) * 12, Math.sin(a) * r], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, 'rgba(255,230,160,1)');
    grd.addColorStop(1, 'rgba(255,230,160,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 32, 32);
    const mat = new THREE.PointsMaterial({
        size: .05, map: new THREE.CanvasTexture(c), transparent: true, opacity: .55,
        depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const p = new THREE.Points(geo, mat);
    scene.add(p);
    return p;
})();

/* ---------- construction d'un lieu ---------- */
const rooms = new Map();
async function buildRoom(i) {
    if (rooms.has(i)) return rooms.get(i);
    const s = STATIONS[i];
    const room = { group: new THREE.Group(), mats: [], videos: [], pins: [], clickables: [], yawLimit: Infinity, pitchLimit: .35 };
    const track = m => { room.mats.push(m); return m; };
    let bottom = EYE - 3;

    if (s.media) {
        let tex, video = null;
        if (s.media.video) { ({ texture: tex, video } = videoTexture(s.media.video)); room.videos.push(video); }
        else tex = await loadTexture(s.media.image);
        const screen = curvedScreen(tex, s.media.aspect, s.media.arc, s.media.dim || 1);
        track(screen.material);
        room.group.add(screen);
        const { arc, height } = screen.userData;
        bottom = EYE - height / 2;
        // on peut tourner la tête jusqu'aux bords de l'image
        room.yawLimit = arc / 2;
        room.pitchLimit = Math.min(.5, Math.atan((height / 2) / R) * .7);
        (s.pins || []).forEach(p => {
            const theta = Math.PI + arc / 2 - p.u * arc;
            const pos = new THREE.Vector3(Math.sin(theta) * R * .96, EYE + (.5 - p.v) * height, Math.cos(theta) * R * .96);
            room.pins.push({ ...p, pos });
        });
    }
    if (s.panels) {
        for (const p of s.panels) {
            let texture, w, h;
            if (p.video) {
                const v = videoTexture(p.video);
                texture = v.texture;
                room.videos.push(v.video);
                w = 1.6; h = 2.84;
            } else {
                texture = await loadTexture(p.image);
                // photo en paysage ou en portrait, à taille comparable
                if (p.aspect >= 1) { w = 2.7; h = w / p.aspect; } else { h = 2.84; w = h * p.aspect; }
            }
            const panel = framedPanel(texture, w, h);
            const a = p.side * .62;
            panel.position.set(Math.sin(a) * -5.2, EYE - .1, -Math.cos(a) * 5.2);
            panel.lookAt(0, EYE, 0);
            panel.userData.float = p.side;
            panel.children.forEach(c => track(c.material));
            room.group.add(panel);
        }
    }
    if (s.ring) {
        const n = s.ring.length;
        const mixed = s.ring.some(f => f.aspect);
        const radius = mixed ? Math.max(7.2, n * 3.25 / (Math.PI * 2)) : 6.6;
        const textures = await Promise.all(s.ring.map(f => loadTexture(f.image)));
        s.ring.forEach((f, k) => {
            const a = (k / n) * Math.PI * 2;
            const aspect = f.aspect || 1280 / 578;
            let w, h;
            if (!mixed) { w = 4.2; h = w / aspect; }
            else if (aspect >= 1) { w = 3; h = w / aspect; }
            else { h = 2.7; w = h * aspect; }
            const panel = framedPanel(textures[k], w, h);
            const lift = mixed ? 0 : (k % 2 ? .35 : -.35);
            panel.position.set(Math.sin(a) * -radius, EYE + lift, -Math.cos(a) * radius);
            panel.lookAt(0, panel.position.y, 0);
            panel.userData = { href: f.href, float: k % 2 ? 1 : -1 };
            const info = { label: f.name, text: f.sub };
            panel.children.forEach(c => { track(c.material); c.userData.href = f.href; c.userData.info = info; room.clickables.push(c); });
            room.group.add(panel);
            room.pins.push({ label: f.name, text: f.sub, href: f.href, pos: panel.position.clone().setY(panel.position.y - h / 2 - .3) });
        });
        room.yawLimit = Infinity;
        bottom = EYE - 3.2;
    }
    const floor = floorMesh(bottom - .05);
    track(floor.material);
    room.floor = floor;
    room.group.add(floor);
    room.group.visible = false;
    scene.add(room.group);
    rooms.set(i, room);
    return room;
}

function setRoomOpacity(room, o) {
    room.mats.forEach(m => {
        if (m.uniforms && m.uniforms.opacity) m.uniforms.opacity.value = o;
        else m.opacity = o;
    });
}

/* ---------- regard : glisser, flèches, inertie ---------- */
const look = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, dragging: false, moved: 0, lastX: 0, lastY: 0, idle: 0 };
let current = -1, active = null, transition = null;

function clampLook() {
    const lim = active ? active.yawLimit : Infinity;
    if (lim !== Infinity) {
        const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
        const room = Math.max(0, lim - hfov / 2 + .12);
        look.tYaw = THREE.MathUtils.clamp(look.tYaw, -room, room);
    }
    const p = active ? active.pitchLimit : .35;
    look.tPitch = THREE.MathUtils.clamp(look.tPitch, -p, p);
}
ui.canvas.addEventListener('pointerdown', e => {
    look.dragging = true; look.moved = 0; look.lastX = e.clientX; look.lastY = e.clientY;
    ui.canvas.setPointerCapture(e.pointerId);
});
ui.canvas.addEventListener('pointermove', e => {
    if (!look.dragging) return;
    const dx = e.clientX - look.lastX, dy = e.clientY - look.lastY;
    look.lastX = e.clientX; look.lastY = e.clientY;
    look.moved += Math.abs(dx) + Math.abs(dy);
    const k = (camera.fov / 60) * .0042;
    look.tYaw += dx * k;
    look.tPitch += dy * k;
    clampLook();
    look.idle = 0;
    if (look.moved > 30) hideHint();
});
ui.canvas.addEventListener('pointerup', e => {
    look.dragging = false;
    if (look.moved < 6) pick(e);
});
ui.canvas.addEventListener('pointercancel', () => { look.dragging = false; });
addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowLeft' && e.shiftKey) { look.tYaw += .25; clampLook(); }
    else if (e.key === 'ArrowRight' && e.shiftKey) { look.tYaw -= .25; clampLook(); }
    else if (e.key === 'ArrowRight' || e.key === 'PageDown') go(current + 1, true);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(current - 1, true);
    else if (e.key === 'Escape') closeTip();
});

/* clic sur une affiche de faculté */
const raycaster = new THREE.Raycaster();
function pick(e) {
    if (!active || !active.clickables.length) return;
    const r = ui.canvas.getBoundingClientRect();
    const p = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(p, camera);
    const hit = raycaster.intersectObjects(active.clickables, false)[0];
    if (!hit) return;
    if (hit.object.userData.href) location.href = hit.object.userData.href;
    else if (hit.object.userData.info) openTip(hit.object.userData.info, ui.canvas);
}

/* ---------- points d'information (boutons qui suivent la scène) ---------- */
let pinEls = [];
function renderPins(room) {
    ui.pins.replaceChildren();
    pinEls = room.pins.map(p => {
        const el = document.createElement(p.href ? 'a' : 'button');
        el.className = p.href ? 'tour-pin is-label' : 'tour-pin';
        if (p.href) el.href = p.href; else el.type = 'button';
        el.innerHTML = '<span class="dot" aria-hidden="true"></span><span class="label"></span>';
        el.querySelector('.label').textContent = p.label;
        if (!p.href) el.addEventListener('click', () => openTip(p, el));
        ui.pins.appendChild(el);
        return { el, pos: p.pos };
    });
}
const projected = new THREE.Vector3();
function placePins() {
    const w = ui.canvas.clientWidth, h = ui.canvas.clientHeight;
    pinEls.forEach(({ el, pos }) => {
        projected.copy(pos);
        if (active) projected.applyMatrix4(active.group.matrixWorld);
        projected.project(camera);
        const on = projected.z < 1 && Math.abs(projected.x) < 1.05 && Math.abs(projected.y) < 1.05;
        el.classList.toggle('is-off', !on || !!transition);
        if (on) el.style.transform = `translate(${((projected.x + 1) / 2 * w).toFixed(1)}px, ${((1 - projected.y) / 2 * h).toFixed(1)}px)`;
    });
}
function openTip(p, el) {
    ui.tipTitle.textContent = p.label;
    ui.tipText.textContent = p.text;
    ui.tip.hidden = false;
    ui.tip.classList.add('is-open');
    ui.tip.querySelector('.tour-tip__close').focus();
    ui.tip.dataset.opener = '';
    ui.tip._opener = el;
}
function closeTip() {
    if (ui.tip.hidden) return;
    ui.tip.hidden = true;
    ui.tip.classList.remove('is-open');
    if (ui.tip._opener) ui.tip._opener.focus();
}
ui.tip.querySelector('.tour-tip__close').addEventListener('click', closeTip);

/* ---------- panneau d'informations ---------- */
function fillPanel(s) {
    ui.panel.classList.remove('is-in');
    void ui.panel.offsetWidth;
    ui.kicker.textContent = s.kicker;
    ui.title.textContent = s.title;
    ui.text.textContent = s.text;
    ui.facts.replaceChildren(...(s.facts || []).map(([a, b]) => {
        const d = document.createElement('div');
        const dt = document.createElement('dt'); dt.textContent = a;
        const dd = document.createElement('dd'); dd.textContent = b;
        d.append(dt, dd);
        return d;
    }));
    if (s.map) {
        ui.map.hidden = false;
        if (!ui.map.firstChild) {
            const f = document.createElement('iframe');
            f.title = "Carte : l'Université Protestante de Lubumbashi";
            f.referrerPolicy = 'no-referrer-when-downgrade';
            f.src = s.map;
            ui.map.appendChild(f);
        }
    } else {
        ui.map.hidden = true;
    }
    ui.link.textContent = s.link[0];
    ui.link.href = s.link[1];
    ui.panel.classList.add('is-in');
    ui.index.textContent = current + 1;
    [...ui.steps.children].forEach((li, k) => {
        li.classList.toggle('is-current', k === current);
        li.querySelector('button').setAttribute('aria-current', k === current ? 'step' : 'false');
    });
    const cur = ui.steps.children[current];
    if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: REDUCED ? 'auto' : 'smooth' });
    ui.prev.disabled = current === 0;
    ui.next.disabled = current === STATIONS.length - 1;
    if (!renderer) {
        const m = s.media || {};
        ui.fallback.hidden = false;
        ui.fallback.src = m.image ? `${IMG}${m.image}.jpg` : m.video ? `${VID}${m.video}.jpg` : `${IMG}${s.ring[0].image}.jpg`;
    }
}

/* ---------- avancer d'un lieu à l'autre ---------- */
const DURATION = REDUCED ? 1 : 1500;
async function go(i, byUser) {
    if (i < 0 || i >= STATIONS.length || i === current) return;
    if (byUser) stopGuide();
    closeTip();
    const from = active, dir = i > current ? 1 : -1;
    current = i;
    fillPanel(STATIONS[i]);
    history.replaceState(null, '', `#${STATIONS[i].id}`);
    if (!renderer) return;
    const to = await buildRoom(i);
    if (current !== i) return;
    if (transition) { transition.from && (transition.from.group.visible = false); }
    to.group.visible = true;
    to.videos.forEach(v => { const p = v.play(); if (p) p.catch(() => {}); });
    active = to;
    look.tYaw = 0; look.tPitch = 0;
    renderPins(to);
    transition = { from, to, dir, start: performance.now() };
    // les vidéos des lieux qu'on quitte se mettent en pause
    if (from && from !== to) setTimeout(() => from.videos.forEach(v => { if (!to.videos.includes(v)) v.pause(); }), DURATION);
    // préparer le lieu suivant
    if (STATIONS[i + 1]) buildRoom(i + 1);
}
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

ui.prev.addEventListener('click', () => go(current - 1, true));
ui.next.addEventListener('click', () => go(current + 1, true));

/* visite guidée : chaque lieu, le regard balaie l'image, puis on avance */
let guide = null;
function startGuide() {
    ui.play.setAttribute('aria-pressed', 'true');
    ui.play.classList.add('is-on');
    const step = () => {
        guide = setTimeout(() => {
            if (current >= STATIONS.length - 1) { stopGuide(); return; }
            go(current + 1, false);
            step();
        }, 11000);
    };
    if (current >= STATIONS.length - 1) go(0, false);
    step();
}
function stopGuide() {
    clearTimeout(guide);
    guide = null;
    ui.play.setAttribute('aria-pressed', 'false');
    ui.play.classList.remove('is-on');
}
ui.play.addEventListener('click', () => (guide ? stopGuide() : startGuide()));

/* panneau repliable sur téléphone */
ui.toggle.addEventListener('click', () => {
    const open = ui.panel.classList.toggle('is-collapsed') === false;
    ui.toggle.setAttribute('aria-expanded', String(open));
});

function hideHint() { ui.hint.classList.add('is-hidden'); }

/* ---------- boucle d'affichage ---------- */
function resize() {
    const w = innerWidth, h = innerHeight;
    camera.aspect = w / h;
    camera.fov = w / h < .8 ? 78 : 60;
    camera.updateProjectionMatrix();
    if (renderer) renderer.setSize(w, h, false);
    clampLook();
}
addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
const euler = new THREE.Euler(0, 0, 0, 'YXZ');
function frame() {
    const dt = Math.min(.05, clock.getDelta());
    const t = clock.elapsedTime;
    look.idle += dt;
    // au repos, le regard balaie doucement le lieu
    if (!look.dragging && !REDUCED && look.idle > 2.5 && active && !transition) {
        const lim = active.yawLimit === Infinity ? .9 : Math.max(0, active.yawLimit - .9);
        look.tYaw += (Math.sin(t * .12) * lim - look.tYaw) * .004;
        if (active.yawLimit === Infinity) look.tYaw += dt * .05;
    }
    const k = REDUCED ? 1 : .08;
    look.yaw += (look.tYaw - look.yaw) * k;
    look.pitch += (look.tPitch - look.pitch) * k;
    euler.set(-look.pitch, -look.yaw, 0);
    camera.quaternion.setFromEuler(euler);

    let speed = 1;
    if (transition) {
        const p = Math.min(1, (performance.now() - transition.start) / DURATION);
        const e = ease(p);
        const { from, to, dir } = transition;
        // on avance : l'ancien lieu passe derrière nous, le nouveau arrive devant
        if (from && from !== to) {
            from.group.position.z = e * 10 * dir;
            setRoomOpacity(from, 1 - Math.min(1, e * 1.6));
        }
        to.group.position.z = (1 - e) * -12 * dir;
        setRoomOpacity(to, Math.min(1, e * 1.3));
        camera.fov += ((innerWidth / innerHeight < .8 ? 78 : 60) + Math.sin(p * Math.PI) * 10 - camera.fov) * .2;
        camera.updateProjectionMatrix();
        speed = 1 + Math.sin(p * Math.PI) * 14;
        if (p >= 1) {
            if (from && from !== to) { from.group.visible = false; from.group.position.z = 0; }
            to.group.position.z = 0;
            transition = null;
            resize();
        }
    }
    // la poussière file vers nous quand on avance
    const pos = dust.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        let z = pos.array[i * 3 + 2] + dt * .25 * speed * (transition ? transition.dir : 1);
        if (z > 18) z -= 36; else if (z < -18) z += 36;
        pos.array[i * 3 + 2] = z;
    }
    pos.needsUpdate = true;
    if (active) {
        active.group.children.forEach(c => {
            if (c.userData.float) c.position.y = EYE + (c.userData.baseY ?? (c.userData.baseY = c.position.y - EYE)) + Math.sin(t * .8 + c.userData.float) * .08;
        });
        if (active.floor) active.floor.material.uniforms.time.value = t;
    }
    renderer.render(scene, camera);
    placePins();
    requestAnimationFrame(frame);
}

/* ---------- démarrage ---------- */
async function boot() {
    // une adresse #bibliotheque ouvre directement ce lieu (lue avant que go() ne réécrive l'adresse)
    const start = STATIONS.findIndex(s => `#${s.id}` === location.hash);
    if (!renderer) {
        ui.loading.textContent = 'Votre navigateur ne permet pas la 3D : la visite s\'affiche en photos.';
        ui.enter.addEventListener('click', () => { ui.intro.classList.add('is-gone'); hideHint(); });
        go(Math.max(0, start), false);
        return;
    }
    await buildRoom(0);
    go(0, false);
    requestAnimationFrame(frame);
    ui.loading.textContent = 'Tout est prêt.';
    ui.enter.addEventListener('click', () => {
        ui.intro.classList.add('is-gone');
        setTimeout(() => { ui.intro.hidden = true; }, 900);
        videos.forEach(v => { if (active && active.videos.includes(v)) { const p = v.play(); if (p) p.catch(() => {}); } });
        setTimeout(hideHint, 6000);
        ui.next.focus({ preventScroll: true });
    });
    if (start > 0) { ui.intro.classList.add('is-gone'); ui.intro.hidden = true; go(start, false); }
    addEventListener('hashchange', () => {
        const k = STATIONS.findIndex(s => `#${s.id}` === location.hash);
        if (k >= 0) go(k, true);
    });
}
boot();
