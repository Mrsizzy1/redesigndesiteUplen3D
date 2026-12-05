/**
 * Utilitaires de sécurité - Site UPL (partie publique)
 * Protection XSS : échappement du contenu dynamique (API, saisie utilisateur)
 */
(function (global) {
    'use strict';

    function escapeHtml(str) {
        if (str == null) return '';
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function escapeAttr(str) {
        if (str == null) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    global.UPLSecurity = {
        escapeHtml: escapeHtml,
        escapeAttr: escapeAttr
    };
})(typeof window !== 'undefined' ? window : this);
