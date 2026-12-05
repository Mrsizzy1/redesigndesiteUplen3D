(function() {
    var TEST_API_SKIP_ALL_FILTERS = false;
    var DECANAT_API_TEMPLATE = 'https://decanat.upl-univ.ac/api/filieres/{filiere_code}/cours';
    var COURSE_CACHE_PREFIX = 'upl_course_cache_v1:';
    var COURSE_CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

    function registerCourseServiceWorker() {
        try {
            if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
                return;
            }
            if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
                return;
            }
            var swUrl = (window.location.origin || '') + '/service-worker.js';
            navigator.serviceWorker.register(swUrl).catch(function() {
                // Pas bloquant pour l'application
            });
        } catch (_e) {}
    }
    var FILIERE_CODE_ALIASES = {
        'theologie': 'TH',
        'genie-logiciel': 'GL',
        'intelligence-artificielle': 'IA',
        'systemes-reseaux': 'SI',
        'informatique-gestion': 'IG',
        'gestion-entreprises': 'MSI',
        'finance': 'FB',
        'ressources-humaines': 'RH',
        'marketing': 'MK',
        'langues-affaires': 'LIAC',
        'licence-droit': 'DR',
        'droit-economique': 'DEA',
        'droit-public': 'DIPA',
        'droit-prive': 'DN',
        'master-droit': 'DN',
        'sic': 'CO',
        'relations-publiques': 'CO',
        'journalisme-medias-numeriques': 'JRN',
        'communication-digitale': 'MCD',
        'electromecanique': 'EM',
        'sciences-techniques-minieres': 'GM',
        'genie-materiaux-procedes': 'GMP',
        'architecture': 'ARCH',
    };

    function escapeRegExp(s) {
        return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function promotionMatchesFiliereCode(promotion, filiereCode) {
        if (!promotion || !filiereCode) {
            return false;
        }
        var p = String(promotion).toUpperCase();
        var c = String(filiereCode).toUpperCase().trim();
        if (!c) {
            return false;
        }
        var re = new RegExp('(^|[^A-Z0-9])' + escapeRegExp(c) + '([^A-Z0-9]|$)');
        return re.test(p);
    }

    function filterDirectPromotionsByFiliere(json, filiereCode) {
        if (!Array.isArray(json) || !json.length) {
            return json;
        }
        var first = json[0];
        if (!first || typeof first !== 'object' || !Array.isArray(first.courses)) {
            return json;
        }
        var filtered = json.filter(function(item) {
            return promotionMatchesFiliereCode(item && item.promotion, filiereCode);
        });
        return filtered.length ? filtered : json;
    }

    function getLocalStorageSafe() {
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                return window.localStorage;
            }
        } catch (_e) {}
        return null;
    }

    function buildCourseCacheKey(filiereCode, cycle, url) {
        return COURSE_CACHE_PREFIX + [normalizeCode(filiereCode || ''), normalizeCode(cycle || ''), String(url || '')].join('|');
    }

    function readCourseCache(cacheKey) {
        var storage = getLocalStorageSafe();
        if (!storage) {
            return null;
        }
        try {
            var raw = storage.getItem(cacheKey);
            if (!raw) {
                return null;
            }
            var payload = JSON.parse(raw);
            if (!payload || typeof payload !== 'object') {
                storage.removeItem(cacheKey);
                return null;
            }
            var ts = Number(payload.ts || 0);
            if (!ts || Date.now() - ts > COURSE_CACHE_TTL_MS) {
                storage.removeItem(cacheKey);
                return null;
            }
            return payload.data !== undefined ? payload.data : null;
        } catch (_e) {
            return null;
        }
    }

    function writeCourseCache(cacheKey, data) {
        var storage = getLocalStorageSafe();
        if (!storage) {
            return;
        }
        try {
            storage.setItem(
                cacheKey,
                JSON.stringify({
                    ts: Date.now(),
                    data: data,
                })
            );
        } catch (_e) {}
    }

    function normalizeCode(s) {
        if (s == null || s === '') {
            return '';
        }
        return String(s).trim().toLowerCase();
    }

    function normalizeLabel(s) {
        if (s == null || s === '') {
            return '';
        }
        return String(s)
            .trim()
            .toLowerCase()
            .replace(/-/g, ' ')
            .replace(/\s+/g, ' ');
    }

    function getBlockCode(block) {
        if (!block || typeof block !== 'object') {
            return '';
        }
        if (block.code != null) {
            return block.code;
        }
        if (block.promotion != null) {
            return block.promotion;
        }
        if (block.id != null) {
            return block.id;
        }
        if (block.formationCode != null) {
            return block.formationCode;
        }
        return '';
    }

    function getPromotionName(block) {
        if (!block || typeof block !== 'object') {
            return '';
        }
        var keys = [
            'nomPromotion',
            'nom_formation',
            'nomFormation',
            'intitule',
            'intitulé',
            'libelle',
            'libellé',
            'titre',
            'nom',
            'name',
            'label',
            'promotionNom',
            'promotion_nom',
        ];
        var i;
        for (i = 0; i < keys.length; i++) {
            var k = keys[i];
            if (block[k] != null && String(block[k]).trim() !== '') {
                return block[k];
            }
        }
        if (
            block.promotion != null &&
            String(block.promotion).trim() !== '' &&
            (block.code === undefined || block.code === null || String(block.code).trim() === '')
        ) {
            return block.promotion;
        }
        return '';
    }

    function getGradesArray(block) {
        if (!block || typeof block !== 'object') {
            return [];
        }
        var g =
            block.grades !== undefined ?
            block.grades :
            block.parcours !== undefined ?
            block.parcours :
            block.data !== undefined ?
            block.data :
            block.plan !== undefined ?
            block.plan :
            null;
        return Array.isArray(g) ? g : [];
    }

    function unwrapOnce(json) {
        if (json != null && typeof json === 'object' && !Array.isArray(json) && json.record !== undefined) {
            return json.record;
        }
        return json;
    }

    function isCourseLikeObject(item) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
            return false;
        }
        var keys = ['code', 'nom', 'intitule', 'intitulé', 'titre', 'libelle', 'libellé', 'credits', 'cr'];
        var i;
        for (i = 0; i < keys.length; i++) {
            if (item[keys[i]] !== undefined) {
                return true;
            }
        }
        return false;
    }

    function normalizeDirectCourses(list) {
        if (!Array.isArray(list)) {
            return [];
        }
        return list.map(function(item) {
            return {
                code: item && item.code !== undefined ? item.code : item && item.codeCours !== undefined ? item.codeCours : '',
                nom: item && item.nom !== undefined ? item.nom : item && item.intitule !== undefined ? item.intitule : item && item.intitulé !== undefined ? item.intitulé : item && item.libelle !== undefined ? item.libelle : item && item.libellé !== undefined ? item.libellé : item && item.titre !== undefined ? item.titre : '',
                credits: item && item.credits !== undefined ? item.credits : item && item.cr !== undefined ? item.cr : item && item.credit !== undefined ? item.credit : '',
            };
        });
    }

    function isLegacyGradesArray(arr) {
        return (
            Array.isArray(arr) &&
            arr.length > 0 &&
            arr[0] &&
            arr[0].grade !== undefined &&
            arr[0].cours !== undefined
        );
    }

    function blockMatches(inner, codeNorm, promotionNorm) {
        var codeOk = false;
        var nameOk = false;
        if (codeNorm) {
            codeOk = normalizeCode(getBlockCode(inner)) === codeNorm;
        }
        if (promotionNorm) {
            nameOk = normalizeLabel(getPromotionName(inner)) === promotionNorm;
        }
        if (codeNorm && promotionNorm) {
            return codeOk || nameOk;
        }
        if (codeNorm) {
            return codeOk;
        }
        if (promotionNorm) {
            return nameOk;
        }
        return false;
    }

    function matchFormationList(list, codeNorm, promotionNorm) {
        if (!Array.isArray(list)) {
            return { ok: false, block: null };
        }
        var i;
        for (i = 0; i < list.length; i++) {
            var block = list[i];
            if (blockMatches(block, codeNorm, promotionNorm)) {
                return { ok: true, block: block };
            }
        }
        return { ok: false, block: null };
    }

    function firstNonEmptyArray() {
        var a;
        for (a = 0; a < arguments.length; a++) {
            var v = arguments[a];
            if (Array.isArray(v) && v.length) {
                return v;
            }
        }
        return null;
    }

    function buildProgrammeSections(block) {
        if (block == null) {
            return [];
        }
        if (Array.isArray(block)) {
            return block.length ? [{ title: null, levels: block }] : [];
        }
        if (typeof block !== 'object') {
            return [];
        }
        var sections = [];
        function pushSec(title, levels) {
            if (Array.isArray(levels) && levels.length) {
                sections.push({ title: title, levels: levels });
            }
        }
        var gl = firstNonEmptyArray(
            block.gradesLicence,
            block.grades_licence,
            block.licenceGrades,
            block.gradesL
        );
        var gm = firstNonEmptyArray(
            block.gradesMaster,
            block.grades_master,
            block.masterGrades,
            block.gradesM
        );
        if (gl) {
            pushSec('Licence', gl);
        }
        if (gm) {
            pushSec('Master', gm);
        }
        if (sections.length) {
            return sections;
        }
        if (block.licence && Array.isArray(block.licence.grades) && block.licence.grades.length) {
            pushSec(
                block.licence.titre || block.licence.label || 'Licence',
                block.licence.grades
            );
        }
        if (block.master && Array.isArray(block.master.grades) && block.master.grades.length) {
            pushSec(
                block.master.titre || block.master.label || 'Master',
                block.master.grades
            );
        }
        if (sections.length) {
            return sections;
        }
        if (Array.isArray(block.masters) && block.masters.length) {
            var mi;
            for (mi = 0; mi < block.masters.length; mi++) {
                var mobj = block.masters[mi];
                var mgrad = mobj && mobj.grades;
                if (Array.isArray(mgrad) && mgrad.length) {
                    var mtitle =
                        (mobj.titre ||
                            mobj.libelle ||
                            mobj.nom ||
                            mobj.intitule ||
                            mobj.label ||
                            'Master') + '';
                    pushSec(mtitle, mgrad);
                }
            }
            if (sections.length) {
                return sections;
            }
        }
        if (Array.isArray(block.diplomes) && block.diplomes.length) {
            var d;
            for (d = 0; d < block.diplomes.length; d++) {
                var dip = block.diplomes[d];
                var dg = dip && dip.grades;
                if (Array.isArray(dg) && dg.length) {
                    var dn = dip.nom || dip.titre || dip.libelle || dip.label || null;
                    pushSec(dn, dg);
                }
            }
            if (sections.length) {
                return sections;
            }
        }
        var flat = getGradesArray(block);
        if (flat.length) {
            return [{ title: null, levels: flat }];
        }
        return [];
    }

    function filterSectionsByCycle(sections, cycleNorm) {
        if (!cycleNorm) {
            return sections;
        }
        var c = String(cycleNorm).toLowerCase().trim();
        if (c === '' || c === 'all' || c === 'tous') {
            return sections;
        }
        return sections.filter(function(s) {
            var t = (s.title || '').toLowerCase();
            if (c === 'licence' || c === 'license') {
                return !s.title || t === 'licence' || t.indexOf('licence') !== -1 || t.indexOf('license') !== -1;
            }
            if (c === 'master') {
                return t.indexOf('master') !== -1 || t.indexOf('magistère') !== -1 || t.indexOf('magistere') !== -1;
            }
            return true;
        });
    }

    function formationHasDisplayableContent(block) {
        return buildProgrammeSections(block).length > 0;
    }

    function extractGradesForPlan(json, codeNorm, promotionNorm) {
        if (!codeNorm && !promotionNorm) {
            return { ok: false, block: null, reason: 'missing-identifier' };
        }

        if (json == null) {
            return { ok: false, block: null, reason: 'empty' };
        }

        var inner = unwrapOnce(json);

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            inner.code !== undefined &&
            inner.record !== undefined &&
            Array.isArray(inner.record) &&
            isLegacyGradesArray(inner.record)
        ) {
            if (blockMatches(inner, codeNorm, promotionNorm)) {
                return { ok: true, block: inner, reason: 'ok' };
            }
            return { ok: false, block: null, reason: 'no-match' };
        }

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            inner.code !== undefined &&
            (inner.grades !== undefined || formationHasDisplayableContent(inner))
        ) {
            if (blockMatches(inner, codeNorm, promotionNorm)) {
                return { ok: true, block: inner, reason: 'ok' };
            }
            return { ok: false, block: null, reason: 'no-match' };
        }

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            getPromotionName(inner) !== '' &&
            (inner.grades !== undefined || formationHasDisplayableContent(inner))
        ) {
            if (blockMatches(inner, codeNorm, promotionNorm)) {
                return { ok: true, block: inner, reason: 'ok' };
            }
            return { ok: false, block: null, reason: 'no-match' };
        }

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            Array.isArray(inner.formations)
        ) {
            var r1 = matchFormationList(inner.formations, codeNorm, promotionNorm);
            if (r1.ok) {
                return { ok: true, block: r1.block, reason: 'ok' };
            }
            return { ok: false, block: null, reason: 'no-match' };
        }

        if (Array.isArray(inner)) {
            if (inner.length === 0) {
                return { ok: false, block: null, reason: 'empty' };
            }
            var first = inner[0];
            if (first && Array.isArray(first.courses)) {
                return {
                    ok: true,
                    block: {
                        grades: inner.map(function(p) {
                            return {
                                grade: p && p.promotion !== undefined ? p.promotion : p.grade || '',
                                cours: normalizeDirectCourses(p.courses || []),
                            };
                        }),
                    },
                    reason: 'ok',
                };
            }
            if (isCourseLikeObject(first)) {
                return {
                    ok: true,
                    block: {
                        grades: [
                            {
                                grade: 'Programme',
                                cours: normalizeDirectCourses(inner),
                            },
                        ],
                    },
                    reason: 'ok',
                };
            }
            if (
                first &&
                getBlockCode(first) !== '' &&
                (first.grades !== undefined ||
                    first.grade !== undefined ||
                    formationHasDisplayableContent(first))
            ) {
                var r2 = matchFormationList(inner, codeNorm, promotionNorm);
                if (r2.ok) {
                    return { ok: true, block: r2.block, reason: 'ok' };
                }
                return { ok: false, block: null, reason: 'no-match' };
            }
            if (
                first &&
                getPromotionName(first) !== '' &&
                (first.grades !== undefined ||
                    first.grade !== undefined ||
                    formationHasDisplayableContent(first))
            ) {
                var r3 = matchFormationList(inner, codeNorm, promotionNorm);
                if (r3.ok) {
                    return { ok: true, block: r3.block, reason: 'ok' };
                }
                return { ok: false, block: null, reason: 'no-match' };
            }
            if (first && first.grade !== undefined && first.cours !== undefined) {
                return { ok: false, block: null, reason: 'legacy-json' };
            }
        }

        var deep = inner;
        if (deep && typeof deep === 'object' && !Array.isArray(deep) && deep.record !== undefined) {
            deep = unwrapOnce(deep);
            if (
                deep &&
                typeof deep === 'object' &&
                !Array.isArray(deep) &&
                (deep.grades !== undefined || formationHasDisplayableContent(deep))
            ) {
                if (blockMatches(deep, codeNorm, promotionNorm)) {
                    return { ok: true, block: deep, reason: 'ok' };
                }
            }
        }

        return { ok: false, block: null, reason: 'no-match' };
    }

    function extractGradesNoFilter(json) {
        if (json == null) {
            return { ok: false, block: null, reason: 'empty' };
        }
        var inner = unwrapOnce(json);

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            inner.record !== undefined &&
            Array.isArray(inner.record) &&
            isLegacyGradesArray(inner.record)
        ) {
            return { ok: true, block: inner, reason: 'ok' };
        }

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            (!Array.isArray(inner.formations) || inner.formations.length === 0) &&
            formationHasDisplayableContent(inner)
        ) {
            return { ok: true, block: inner, reason: 'ok' };
        }

        if (
            inner &&
            typeof inner === 'object' &&
            !Array.isArray(inner) &&
            Array.isArray(inner.formations) &&
            inner.formations.length > 0
        ) {
            var f0 = inner.formations[0];
            if (f0 && formationHasDisplayableContent(f0)) {
                return { ok: true, block: f0, reason: 'ok' };
            }
        }

        if (Array.isArray(inner) && inner.length > 0) {
            var first = inner[0];
            if (first && Array.isArray(first.courses)) {
                return {
                    ok: true,
                    block: {
                        grades: inner.map(function(p) {
                            return {
                                grade: p && p.promotion !== undefined ? p.promotion : p.grade || '',
                                cours: normalizeDirectCourses(p.courses || []),
                            };
                        }),
                    },
                    reason: 'ok',
                };
            }
            if (first && first.grade !== undefined && first.cours !== undefined) {
                return { ok: true, block: { grades: inner }, reason: 'ok' };
            }
            if (isCourseLikeObject(first)) {
                return {
                    ok: true,
                    block: {
                        grades: [
                            {
                                grade: 'Programme',
                                cours: normalizeDirectCourses(inner),
                            },
                        ],
                    },
                    reason: 'ok',
                };
            }
            if (first && (first.grades !== undefined || getGradesArray(first).length)) {
                if (formationHasDisplayableContent(first)) {
                    return { ok: true, block: first, reason: 'ok' };
                }
            }
        }

        var deep = inner;
        if (deep && typeof deep === 'object' && !Array.isArray(deep) && deep.record !== undefined) {
            deep = unwrapOnce(deep);
            if (
                deep &&
                typeof deep === 'object' &&
                !Array.isArray(deep) &&
                (deep.grades !== undefined || formationHasDisplayableContent(deep))
            ) {
                return { ok: true, block: deep, reason: 'ok' };
            }
        }

        return { ok: false, block: null, reason: 'no-match' };
    }

    function gradeToHeading(grade) {
        if (!grade) {
            return 'Promotion';
        }
        var s = String(grade).trim();
        var mBac = s.match(/^BAC\s*(\d+)$/i);
        if (mBac) {
            return 'Bac ' + mBac[1];
        }
        var mM = s.match(/^M\s*(\d+)$/i);
        if (mM) {
            return 'Master ' + mM[1];
        }
        var mMaster = s.match(/^Master\s*(\d+)$/i);
        if (mMaster) {
            return 'Master ' + mMaster[1];
        }
        return s;
    }

    function gradeSortKey(grade) {
        if (!grade) {
            return 9999;
        }
        var s = String(grade).trim().toLowerCase();
        if (s.indexOf('prepa') !== -1 || s.indexOf('prépa') !== -1 || s.indexOf('preparatoire') !== -1) {
            return 0;
        }
        var bac = s.match(/(?:^|\b)(?:bac|b)\s*[- ]?(\d+)(?:\b|$)/i);
        if (bac) {
            return parseInt(bac[1], 10);
        }
        var m = s.match(/(?:^|\b)(?:m|master)\s*[- ]?(\d+)(?:\b|$)/i);
        if (m) {
            return 100 + parseInt(m[1], 10);
        }
        return 5000;
    }

    function escapeHtml(s) {
        var div = document.createElement('div');
        div.textContent = s;
        return div.innerHTML;
    }

    function renderTable(cours) {
        var list = cours || [];
        var rows = list.map(function(c, i) {
            var tr = i % 2 ? ' class="bg-gray-50"' : '';
            var code = c.code != null ? String(c.code) : '';
            var nom = c.nom != null ? String(c.nom) : '';
            var cr = c.credits != null ? String(c.credits) : '';
            return (
                '<tr' +
                tr +
                '><td class="p-3">' +
                escapeHtml(code) +
                '</td><td class="p-3">' +
                escapeHtml(nom) +
                '</td><td class="p-3 text-center">' +
                escapeHtml(cr) +
                '</td></tr>'
            );
        });
        return (
            '<div class="overflow-x-auto bg-white rounded-xl border"><table class="min-w-full text-sm">' +
            '<thead class="bg-gray-100"><tr><th class="p-3 text-left">Code-promotion</th><th class="p-3 text-left">Intitulé</th><th class="p-3">Cr</th></tr></thead>' +
            '<tbody>' +
            rows.join('') +
            '</tbody></table></div>'
        );
    }

    function renderYearBlock(item, useH3) {
        var h = gradeToHeading(item.grade);
        var tag = useH3 ? 'h3' : 'h2';
        var cls = useH3 ? 'text-xl md:text-2xl font-bold text-upl mb-3' : 'text-2xl font-bold text-upl mb-3';
        return (
            '<section class="mb-8 last:mb-0"><' +
            tag +
            ' class="' +
            cls +
            '">' +
            escapeHtml(h) +
            '</' +
            tag +
            '>' +
            renderTable(item.cours) +
            '</section>'
        );
    }

    function renderProgrammes(sections) {
        return sections
            .map(function(prog) {
                var orderedLevels = (prog.levels || []).slice().sort(function(a, b) {
                    return gradeSortKey(a && a.grade) - gradeSortKey(b && b.grade);
                });
                var inner = orderedLevels
                    .map(function(item) {
                        return renderYearBlock(item, !!prog.title);
                    })
                    .join('');
                if (prog.title) {
                    return (
                        '<div class="mb-12 last:mb-0">' +
                        '<h2 class="text-2xl md:text-3xl font-semibold text-gray-900 border-b border-gray-200 pb-3 mb-6">' +
                        escapeHtml(prog.title) +
                        '</h2>' +
                        '<div class="space-y-2">' +
                        inner +
                        '</div></div>'
                    );
                }
                return '<div class="space-y-2">' + inner + '</div>';
            })
            .join('');
    }

    function messageForReason(reason, planCode, planPromotion) {
        var code = escapeHtml(planCode || '');
        var promo = escapeHtml(planPromotion || '');
        var label = [code && 'code « ' + code + ' »', promo && 'promotion « ' + promo + ' »'].filter(Boolean).join(' ou ');
        switch (reason) {
            case 'missing-identifier':
                return (
                    '<p class="text-center text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">' +
                    'Ajoutez <code class="bg-amber-100 px-1 rounded">data-plan-code</code> (identique au champ <code class="bg-amber-100 px-1 rounded">code</code> dans le JSON) ' +
                    'et/ou <code class="bg-amber-100 px-1 rounded">data-plan-promotion</code> (identique au <code class="bg-amber-100 px-1 rounded">nom</code>, ' +
                    '<code class="bg-amber-100 px-1 rounded">nomPromotion</code>, <code class="bg-amber-100 px-1 rounded">libelle</code>, etc.).</p>'
                );
            case 'no-match':
                return (
                    '<p class="text-center text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">' +
                    '<strong class="block mb-2">' +
                    (label ? label + ' introuvable dans les données' : 'Identifiant introuvable dans les données') +
                    '</strong>' +
                    'Exemple JsonBin : ' +
                    '<code class="bg-amber-100 px-1 rounded text-xs break-all block mt-2 text-left whitespace-pre-wrap">' +
                    '{ "code": "INF-002", "gradesLicence": [ { "grade": "BAC1", "cours": [] } ], "gradesMaster": [ { "grade": "M1", "cours": [] }, { "grade": "M2", "cours": [] } ] }' +
                    '</code></p>'
                );
            case 'legacy-json':
                return (
                    '<p class="text-center text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">' +
                    '<strong class="block mb-2">JSON sans code de formation</strong>' +
                    'Enveloppez les données avec <code class="bg-amber-100 px-1 rounded">code</code> et <code class="bg-amber-100 px-1 rounded">grades</code> (voir message « code introuvable » pour un exemple).</p>'
                );
            case 'empty':
                return '<p class="text-center text-gray-600">Aucun cours pour cette formation.</p>';
            default:
                return '<p class="text-center text-gray-600">Aucun cours à afficher.</p>';
        }
    }

    function init() {
        registerCourseServiceWorker();
        var root = document.getElementById('course-plan-root');
        if (!root) {
            return;
        }
        var planCode = root.getAttribute('data-plan-code');
        var rawCodes = (planCode || '')
            .split(',')
            .map(function(c) {
                return String(c).trim();
            })
            .filter(Boolean);
        var codeNorm = rawCodes.length ? normalizeCode(rawCodes[0]) : '';

        var planPromotion = null;
        var promotionNorm = '';

        var attrUrl = (root.getAttribute('data-course-plan-url') || '').trim();
        var envUrl =
            typeof window !== 'undefined' && window.__COURSE_PLAN_API_URL__
                ? String(window.__COURSE_PLAN_API_URL__).trim()
                : '';
        var resolvedTemplate = attrUrl || envUrl || DECANAT_API_TEMPLATE;
        var attempts = rawCodes.map(function(srcCode) {
            var slugCode = srcCode.toLowerCase();
            var filiereCode = FILIERE_CODE_ALIASES[slugCode] || srcCode;
            var url = '';
            if (resolvedTemplate.indexOf('{filiere_code}') !== -1) {
                if (filiereCode && String(filiereCode).trim() !== '') {
                    url = resolvedTemplate.replace('{filiere_code}', encodeURIComponent(String(filiereCode).trim().toLowerCase()));
                }
            } else if (filiereCode && String(filiereCode).trim() !== '') {
                url = DECANAT_API_TEMPLATE.replace('{filiere_code}', encodeURIComponent(String(filiereCode).trim().toLowerCase()));
            } else {
                url = resolvedTemplate;
            }
            return {
                planCode: srcCode,
                filiereCode: filiereCode,
                url: url,
            };
        });

        if (TEST_API_SKIP_ALL_FILTERS) {
            codeNorm = '';
        }
        if (!attempts.length || !attempts[0].url) {
            root.innerHTML =
                '<p class="text-center text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">' +
                'Aucun code filière trouvé. Renseignez <code class="bg-amber-100 px-1 rounded">data-plan-code</code> sur le conteneur du plan.</p>';
            return;
        }

        function tryAttempt(index, lastError) {
            if (index >= attempts.length) {
                var reason = lastError && lastError.message ? String(lastError.message) : '';
                if (reason === 'empty') {
                    root.innerHTML = messageForReason('empty', planCode, planPromotion);
                    return;
                }
                if (reason === 'no-match' || reason === 'missing-identifier' || reason === 'legacy-json') {
                    root.innerHTML = messageForReason(reason, planCode, planPromotion);
                    return;
                }
                var detail = reason || 'réseau';
                if (typeof console !== 'undefined' && console.warn) {
                    console.warn('[course-plan] plan des cours indisponible :', detail);
                }
                root.innerHTML =
                    '<div class="text-center bg-blue-50 border border-blue-100 rounded-lg p-6">' +
                    '<p class="font-semibold text-gray-900 mb-1">Le plan détaillé des cours sera bientôt en ligne.</p>' +
                    '<p class="text-sm text-gray-600 mb-4">Pour recevoir le programme de cette filière dès maintenant, écrivez à la faculté.</p>' +
                    '<a class="inline-block bg-upl text-white text-sm font-semibold px-5 py-2.5 rounded-lg" href="mailto:info@upl-univ.ac?subject=' +
                    encodeURIComponent('Plan des cours : ' + document.title.split(' - ')[0]) +
                    '">Demander le programme</a></div>';
                return;
            }

            var current = attempts[index];
            var currentCodeNorm = TEST_API_SKIP_ALL_FILTERS ? '' : normalizeCode(current.filiereCode);
            var cycleAttr = (root.getAttribute('data-plan-cycle') || '').trim();
            var cacheKey = buildCourseCacheKey(current.filiereCode, cycleAttr, current.url);

            function renderFromJson(json) {
                var preparedJson = filterDirectPromotionsByFiliere(json, current.filiereCode);
                var result =
                    TEST_API_SKIP_ALL_FILTERS || (!currentCodeNorm && !promotionNorm) ?
                    extractGradesNoFilter(preparedJson) :
                    extractGradesForPlan(preparedJson, currentCodeNorm, promotionNorm);
                if (!result.ok) {
                    throw new Error(result.reason || 'no-match');
                }
                var sections = buildProgrammeSections(result.block);
                if (cycleAttr) {
                    sections = filterSectionsByCycle(sections, cycleAttr);
                }
                if (!sections.length) {
                    throw new Error('empty');
                }
                root.innerHTML = renderProgrammes(sections);
            }

            var cachedJson = readCourseCache(cacheKey);
            if (cachedJson != null) {
                try {
                    renderFromJson(cachedJson);
                    return;
                } catch (_cacheErr) {}
            }

            fetch(current.url, { credentials: 'omit' })
                .then(function(res) {
                    if (!res.ok) {
                        throw new Error('HTTP ' + res.status);
                    }
                    return res.json();
                })
                .then(function(json) {
                    writeCourseCache(cacheKey, json);
                    renderFromJson(json);
                })
                .catch(function(err) {
                    tryAttempt(index + 1, err);
                });
        }

        tryAttempt(0, null);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
