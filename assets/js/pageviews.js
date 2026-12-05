/**
 * Compteur de vues UPL (CounterAPI — sans backend Laravel).
 * - Incrémente 1 fois par page / session navigateur (anti-rafraîchissement)
 * - Affiche le total dans [data-site-views] ou dans le pied de page
 */
(function (global) {
    'use strict';

    var NAMESPACE = 'upl-univ-ac';
    var NAME = 'site-views';
    var API = 'https://api.counterapi.dev/v1/' + NAMESPACE + '/' + NAME;
    var SESSION_PREFIX = 'upl_pageview_at:';
    var COOLDOWN_MS = 30 * 60 * 1000;

    function formatCount(n) {
        var num = Number(n) || 0;
        try {
            return num.toLocaleString('fr-FR');
        } catch (_) {
            return String(num);
        }
    }

    function parseCount(payload) {
        if (!payload || typeof payload !== 'object') return null;
        if (typeof payload.count === 'number') return payload.count;
        if (payload.data && typeof payload.data.count === 'number') return payload.data.count;
        return null;
    }

    async function apiGet(path) {
        var res = await fetch(API + path, {
            method: 'GET',
            headers: { Accept: 'application/json' },
            cache: 'no-store',
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
    }

    function shouldCount() {
        // Ne compter que les visites du site en ligne, pas les aperçus locaux
        try {
            var key = SESSION_PREFIX + (global.location && global.location.pathname ? global.location.pathname : '/');
            var prev = Number(global.sessionStorage.getItem(key) || 0);
            var now = Date.now();
            if (prev && now - prev < COOLDOWN_MS) return false;
            global.sessionStorage.setItem(key, String(now));
            return true;
        } catch (_) {
            return true;
        }
    }

    function paint(count) {
        if (count == null) return;
        var label = formatCount(count);
        var nodes = document.querySelectorAll('[data-site-views]');
        nodes.forEach(function (el) {
            el.textContent = label;
            el.setAttribute('data-site-views-ready', '1');
        });
    }

    function onLiveSite() {
        return /(^|\.)upl-univ\.ac$/.test(global.location.hostname || '');
    }

    async function trackAndRender() {
        // Le service CounterAPI v1 a été fermé (réponse HTTP 410) : on ne l'appelle
        // que depuis le vrai site, une seule fois, et sans erreur s'il ne répond pas.
        if (!onLiveSite()) return;
        var count = null;
        try {
            count = parseCount(await apiGet(shouldCount() ? '/up' : ''));
        } catch (_) {
            return;
        }
        paint(count);
    }

    async function getCountOnly() {
        var payload = await apiGet('');
        return parseCount(payload);
    }

    global.UPLPageviews = {
        refresh: trackAndRender,
        getCount: getCountOnly,
        format: formatCount,
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', trackAndRender);
    } else {
        trackAndRender();
    }
})(typeof window !== 'undefined' ? window : this);
