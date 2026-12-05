/**
 * Client API public (Laravel backend) — site UPL.
 */
(function (global) {
    'use strict';

    function unique(list) {
        var out = [];
        list.forEach(function (v) {
            if (v && out.indexOf(v) === -1) out.push(v);
        });
        return out;
    }

    var configuredBase = global.__UPL_API_BASE__
        ? String(global.__UPL_API_BASE__).replace(/\/+$/, '')
        : '';
    var host = (global.location && global.location.hostname) ? global.location.hostname : '127.0.0.1';
    var protocol = (global.location && global.location.protocol && global.location.protocol !== 'file:')
        ? global.location.protocol
        : 'http:';
    var guessedHostBase = protocol + '//' + host + ':8000/api';
    var isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);
    var API_BASE_CANDIDATES = unique([
        configuredBase,
        guessedHostBase,
        isLocalHost ? 'http://127.0.0.1:8000/api' : '',
        isLocalHost ? 'http://localhost:8000/api' : '',
    ]);
    var TIMEOUT_MS = 3000;

    // Données de secours (assets/data/*.json), résolues depuis l'adresse de ce script
    var scriptSrc = (global.document && global.document.currentScript && global.document.currentScript.src) || '';
    var DATA_BASE = scriptSrc ? scriptSrc.replace(/js\/api-client\.js(\?.*)?$/, 'data/') : '';
    var API_BASE = API_BASE_CANDIDATES[0] || 'http://127.0.0.1:8000/api';

    async function request(path, options) {
        var opts = options || {};
        var headers = Object.assign({ Accept: 'application/json' }, opts.headers || {});
        if (opts.body && !(opts.body instanceof FormData)) {
            headers['Content-Type'] = 'application/json';
        }
        var fetchOptions = Object.assign({}, opts, { headers: headers });
        var res = null;
        var payload = null;
        var lastNetworkError = null;

        for (var i = 0; i < API_BASE_CANDIDATES.length; i += 1) {
            var base = API_BASE_CANDIDATES[i];
            var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
            var timer = ctrl ? setTimeout(function (c) { c.abort(); }, TIMEOUT_MS, ctrl) : null;
            try {
                res = await fetch(base + path, Object.assign({}, fetchOptions, ctrl ? { signal: ctrl.signal } : {}));
                API_BASE = base;
                break;
            } catch (networkErr) {
                lastNetworkError = networkErr;
            } finally {
                if (timer) clearTimeout(timer);
            }
        }

        if (!res) {
            throw lastNetworkError || new Error('Failed to fetch');
        }
        try {
            payload = await res.json();
        } catch (_) {
            payload = null;
        }
        if (!res.ok) {
            var err = new Error((payload && (payload.message || payload.error)) || ('HTTP ' + res.status));
            err.status = res.status;
            err.payload = payload;
            throw err;
        }
        return payload;
    }

    global.UPLApi = {
        get baseUrl() {
            return API_BASE;
        },
        async list(resource) {
            try {
                var data = await request('/' + resource, { method: 'GET' });
                return data && data.data ? data.data : [];
            } catch (apiErr) {
                // API injoignable : on affiche le contenu publié sur le site de l'UPL
                if (!DATA_BASE) throw apiErr;
                var res = await fetch(DATA_BASE + encodeURIComponent(resource) + '.json', { headers: { Accept: 'application/json' } });
                if (!res.ok) throw apiErr;
                var local = await res.json();
                return Array.isArray(local) ? local : (local && local.data ? local.data : []);
            }
        },
        async createMessage(payload) {
            return request('/messages', {
                method: 'POST',
                body: JSON.stringify(payload || {}),
            });
        },
    };
})(typeof window !== 'undefined' ? window : this);
