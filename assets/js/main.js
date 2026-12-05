// Script principal pour la navigation et les interactions

document.addEventListener('DOMContentLoaded', function() {
    const nav = document.getElementById('main-nav');

    function updateNavColors(isWhite) {
        const searchBtn = document.getElementById('search-btn');
        const searchInput = document.getElementById('search-input');
        const langSelector = document.getElementById('lang-selector');
        const portailBtn = nav ? nav.querySelector('a[href="portail.html"], a[href="pages/portail.html"]') : null;

        if (isWhite) {
            if (searchBtn) {
                searchBtn.classList.remove('bg-white/10', 'border-white/20', 'text-white');
                searchBtn.classList.add('bg-gray-100', 'border-gray-300', 'text-gray-900');
                const svg = searchBtn.querySelector('svg');
                if (svg) {
                    svg.classList.remove('text-white');
                    svg.classList.add('text-gray-900');
                }
            }
            if (searchInput) {
                searchInput.classList.remove('bg-white/10', 'border-white/20', 'text-white', 'placeholder-white/70');
                searchInput.classList.add('bg-gray-100', 'border-gray-300', 'text-gray-900', 'placeholder-gray-500');
            }
            if (langSelector) {
                langSelector.classList.remove('bg-white/10', 'border-white/20', 'text-white');
                langSelector.classList.add('bg-gray-100', 'border-gray-300', 'text-gray-900');
            }
            if (portailBtn) {
                portailBtn.classList.remove('bg-white/10', 'border-white/20', 'text-white', 'text-yellow-400');
                portailBtn.classList.add('bg-gray-100', 'border-gray-300', 'text-gray-900');
            }
        } else {
            if (searchBtn) {
                searchBtn.classList.remove('bg-gray-100', 'border-gray-300', 'text-gray-900');
                searchBtn.classList.add('bg-white/10', 'border-white/20', 'text-white');
                const svg = searchBtn.querySelector('svg');
                if (svg) {
                    svg.classList.remove('text-gray-900');
                    svg.classList.add('text-white');
                }
            }
            if (searchInput) {
                searchInput.classList.remove('bg-gray-100', 'border-gray-300', 'text-gray-900', 'placeholder-gray-500');
                searchInput.classList.add('bg-white/10', 'border-white/20', 'text-white', 'placeholder-white/70');
            }
            if (langSelector) {
                langSelector.classList.remove('bg-gray-100', 'border-gray-300', 'text-gray-900');
                langSelector.classList.add('bg-white/10', 'border-white/20', 'text-white');
            }
            if (portailBtn) {
                portailBtn.classList.remove('bg-gray-100', 'border-gray-300', 'text-gray-900', 'bg-white/10', 'border-white/20', 'text-white');
                portailBtn.classList.add('bg-white', 'border-white');
                const onPortailPage = document.body.getAttribute('data-page') === 'portail';
                portailBtn.classList.add(onPortailPage ? 'text-yellow-400' : 'text-upl');
            }
        }
    }

    if (nav) {
        function updateNavStyle(colorType, target) {
            if (colorType === 'white') {
                nav.classList.remove('text-white');
                nav.classList.add('text-black');
                nav.classList.add('bg-white', 'shadow-md', 'py-4');
                nav.classList.remove('py-6', 'bg-gray-900', 'bg-upl');
                updateNavColors(true);
            } else if (colorType === 'dark') {
                nav.classList.remove('text-black');
                nav.classList.add('text-white');
                nav.classList.add('bg-upl', 'py-4');
                nav.classList.remove('py-6', 'bg-white', 'shadow-md');
                updateNavColors(false);
            } else {
                // Transparent (Hero)
                nav.classList.remove('text-black');
                nav.classList.add('text-white');
                nav.classList.remove('bg-white', 'bg-upl', 'shadow-md', 'py-4');
                nav.classList.add('py-6');
                updateNavColors(false);
            }
        }

        /** Ligne de référence : bas de la barre fixe (contenu « sous » le menu). */
        function syncNavFromScroll() {
            const navHeight = nav.offsetHeight || 80;
            const line = window.scrollY + navHeight;
            const candidates = Array.from(
                document.querySelectorAll('section[data-nav-color], main[data-nav-color], footer[data-nav-color]')
            );
            const heroSection = document.querySelector('section[data-nav-color="transparent"]');

            function elTop(el) {
                return el.getBoundingClientRect().top + window.scrollY;
            }
            function elHeight(el) {
                return el.getBoundingClientRect().height;
            }

            if (candidates.length === 0) {
                if (heroSection) {
                    updateNavStyle('transparent', heroSection);
                }
                return;
            }

            candidates.sort((a, b) => elTop(a) - elTop(b));

            let matched = null;
            for (const el of candidates) {
                const top = elTop(el);
                const bottom = top + elHeight(el);
                if (line >= top && line <= bottom) {
                    matched = el;
                    break;
                }
            }

            if (matched) {
                const colorType = matched.getAttribute('data-nav-color');
                updateNavStyle(colorType, matched);
                return;
            }

            if (candidates.length && line < elTop(candidates[0])) {
                if (heroSection) {
                    updateNavStyle('transparent', heroSection);
                }
                return;
            }

            const last = candidates[candidates.length - 1];
            const lastBottom = elTop(last) + elHeight(last);
            if (line > lastBottom) {
                const foot = document.querySelector('footer[data-nav-color]');
                if (foot) {
                    updateNavStyle(foot.getAttribute('data-nav-color'), foot);
                    return;
                }
            }

            for (let i = candidates.length - 1; i >= 0; i--) {
                const el = candidates[i];
                if (elTop(el) + elHeight(el) <= line) {
                    const colorType = el.getAttribute('data-nav-color');
                    updateNavStyle(colorType, el);
                    return;
                }
            }

            if (heroSection) {
                const hb = elTop(heroSection) + elHeight(heroSection);
                if (line < hb) {
                    updateNavStyle('transparent', heroSection);
                } else {
                    const fallback = document.querySelector('main[data-nav-color="white"], section[data-nav-color="white"]');
                    if (fallback) {
                        updateNavStyle('white', fallback);
                    }
                }
            }
        }

        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(syncNavFromScroll, 10);
        });
        window.addEventListener('resize', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(syncNavFromScroll, 50);
        });

        syncNavFromScroll();
    }

    // Menu mobile
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        const mobileMenuClose = document.getElementById('mobile-menu-close');

        function closeMobileMenu() {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('overflow-hidden');
        }

        function openMobileMenu() {
            mobileMenu.classList.remove('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
            document.body.classList.add('overflow-hidden');
        }

        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                openMobileMenu();
            } else {
                closeMobileMenu();
            }
        });

        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', closeMobileMenu);
        }

        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // Recherche
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchInput.classList.toggle('hidden');
            if (!searchInput.classList.contains('hidden')) {
                searchInput.focus();
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `recherche.html?q=${encodeURIComponent(query)}`;
                }
            }
            if (e.key === 'Escape') {
                searchInput.classList.add('hidden');
                searchInput.value = '';
            }
        });
    }

    // Gestion de la vidéo hero
    const heroVideo = document.getElementById('hero-video');
    const videoPlayBtn = document.getElementById('video-play-btn');
    
    if (heroVideo && videoPlayBtn) {
        videoPlayBtn.addEventListener('click', () => {
            // Charger et lire la vidéo
            heroVideo.load();
            heroVideo.play().then(() => {
                // Masquer le bouton play une fois la vidéo lancée
                videoPlayBtn.style.display = 'none';
            }).catch((error) => {
                console.error('Erreur lors de la lecture de la vidéo:', error);
            });
        });

        // Afficher le bouton play quand la vidéo est en pause
        heroVideo.addEventListener('pause', () => {
            if (!heroVideo.ended) {
                videoPlayBtn.style.display = 'flex';
            }
        });
    }
});

// Charge le compteur de vues sur toutes les pages publiques
(function loadPageviews() {
    if (document.body && document.body.getAttribute('data-no-pageviews') === '1') return;
    var scripts = document.getElementsByTagName('script');
    var base = 'assets/js/pageviews.js';
    for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute('src') || '';
        if (src.indexOf('main.js') !== -1) {
            base = src.replace(/main\.js(\?.*)?$/, 'pageviews.js$1');
            break;
        }
    }
    var s = document.createElement('script');
    s.src = base;
    s.defer = true;
    document.head.appendChild(s);
})();
