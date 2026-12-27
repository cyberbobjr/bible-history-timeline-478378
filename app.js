(() => {
  let DATA = null;
  let TR_FR = { meta: {}, titles: {}, descriptions: {}, comments: {} };
  let LANG = 'fr';
  let filteredItems = [];
  let visibleCount = 120;
  const PAGE_STEP = 120;
  let currentModalIdx = -1;
  let modalShowOriginal = false;
  let currentView = 'vertical';
  let refsTab = 'links';

  const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_FR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

  const I18N = {
    en: {
      archivePill: 'LOCAL ARCHIVE #478378',
      navTimeline: 'Timeline',
      navAbout: 'About & Legend',
      navComments: 'Comments',
      navRefs: 'References & PDFs',
      exportJson: 'Export JSON',
      exportCsv: 'Export CSV',
      originalUrl: 'Original URL ↗',
      viewHorizontal: 'Timeline',
      viewVertical: 'Vertical',
      eventsWord: 'events',
      showing: (n) => `Showing ${n.toLocaleString('en-US')}`,
      searchPlaceholder: 'Search events, notes, verses, references, links...',
      refsSearchPlaceholder: 'Filter links or filenames...',
      onlyNotes: (n) => `Only with notes (${n})`,
      onlyMedia: (n) => `Only with images/PDFs (${n})`,
      onlyLinks: 'Only with web links',
      showGroups: 'Show Group headers in timeline',
      resetFilters: 'Reset all filters',
      showAllMatching: 'Show all matching',
      loadMore: (step, rem) => `Load ${step} more (${rem.toLocaleString('en-US')} remaining)`,
      noResults: 'No items match your current search/filters.',
      zoomIn: '+ Zoom In',
      zoomOut: '− Zoom Out',
      fitAll: 'Fit All',
      htHint: 'Drag horizontally to pan • Wheel to zoom • Click any item for full notes & media',
      metaCategory: 'Category:',
      metaCategoryVal: 'Other',
      metaAuthor: 'Author:',
      metaViews: 'Views at capture:',
      metaCounts: (st) => `${st.events} events • ${st.periods.toLocaleString('en-US')} periods • ${st.groups} groups • ${st.withNotes} notes • ${st.uniqueLinks} links • ${st.uniqueFiles} attached files`,
      contributorsHeading: 'Contributors',
      createdBy: 'Created by',
      commentsHeading: 'Comments',
      footerLeft: 'Complete offline local archive of <a href="https://time.graphics/line/478378?view=vertical" target="_blank" rel="noopener">time.graphics/line/478378?view=vertical</a>',
      footerRight: 'All 1,842 items, 869 notes, 6 comments, 48 links, and 367 local media/PDF files preserved verbatim.',
      prevBtn: '← Previous',
      locateBtn: 'Locate in Vertical View',
      nextBtn: 'Next →',
      refsModalTitle: 'All References, External Links & Attached Files',
      refsWebLinks: 'Web Links',
      refsFiles: 'Attached PDFs & Files',
      noLinks: 'No matching links.',
      noFiles: 'No matching files.',
      noNotes: 'No notes on this item.',
      extractedLinks: 'Extracted Links:',
      showFullNote: 'Show full note',
      collapseNote: 'Collapse note',
      showOriginalEn: 'Show EN original',
      showFrench: 'Show FR translation',
      itemsUnit: 'items',
      kinds: { event: 'EVENT', period: 'PERIOD', group: 'GROUP' },
      typeOptions: (st) => [
        ['all', `All types (${st.totalItems.toLocaleString('en-US')})`],
        ['period', `Periods only (${st.periods.toLocaleString('en-US')})`],
        ['event', `Events only (${st.events})`],
        ['group', `Groups only (${st.groups})`]
      ],
      catOptions: [
        ['all', 'All categories'],
        ['biblical', 'Green: Biblical'],
        ['battles', 'Blue: Battles'],
        ['secular', 'Teal: Secular'],
        ['documents', 'Yellow: Documents / Stele'],
        ['anchor_astro', 'Orange (white): Astro Anchors'],
        ['anchor_hist', 'Orange (dark): Historical Anchors'],
        ['people', 'Tan: People / Reigns'],
        ['prophecy', 'Red: Prophecies / High Importance'],
        ['other', 'Other / Royal Lines']
      ],
      allGroupsOpt: (n) => `All groups (${n})`,
      legendPills: [
        ['battles', '#1898e0', '', 'Blue: Battles'],
        ['biblical', '#37a70b', '', 'Green: Biblical'],
        ['secular', '#39eccf', '', 'Teal: Secular'],
        ['documents', '#ffff50', '', 'Yellow: Documents / Stele'],
        ['anchor_astro', '#f56c00', '', 'Orange (white): Astro Anchors'],
        ['anchor_hist', '#f56c00', 'border:2px solid #111', 'Orange (dark): Historical Anchors'],
        ['people', '#d59f6b', '', 'Tan: People / Reigns'],
        ['prophecy', '#eb0808', '', 'Red: Prophecies / High Importance']
      ]
    },
    fr: {
      archivePill: 'ARCHIVE LOCALE #478378',
      navTimeline: 'Frise',
      navAbout: 'À propos & Légende',
      navComments: 'Commentaires',
      navRefs: 'Références & PDF',
      exportJson: 'Exporter JSON',
      exportCsv: 'Exporter CSV',
      originalUrl: "Site d'origine ↗",
      viewHorizontal: 'Frise',
      viewVertical: 'Verticale',
      eventsWord: 'événements',
      showing: (n) => `${n.toLocaleString('fr-FR')} affiché${n > 1 ? 's' : ''}`,
      searchPlaceholder: 'Rechercher événements, notes, versets, références, liens...',
      refsSearchPlaceholder: 'Filtrer les liens ou noms de fichiers...',
      onlyNotes: (n) => `Uniquement avec notes (${n})`,
      onlyMedia: (n) => `Uniquement avec images/PDF (${n})`,
      onlyLinks: 'Uniquement avec liens web',
      showGroups: 'Afficher les en-têtes de groupes',
      resetFilters: 'Réinitialiser les filtres',
      showAllMatching: 'Tout afficher',
      loadMore: (step, rem) => `Charger ${step} de plus (${rem.toLocaleString('fr-FR')} restants)`,
      noResults: 'Aucun élément ne correspond à votre recherche ou à vos filtres.',
      zoomIn: '+ Zoomer',
      zoomOut: '− Dézoomer',
      fitAll: 'Tout afficher',
      htHint: 'Glisser horizontalement pour déplacer • Molette pour zoomer • Cliquer pour les notes et médias',
      metaCategory: 'Catégorie :',
      metaCategoryVal: 'Autre',
      metaAuthor: 'Auteur :',
      metaViews: 'Vues à la capture :',
      metaCounts: (st) => `${st.events} événements • ${st.periods.toLocaleString('fr-FR')} périodes • ${st.groups} groupes • ${st.withNotes} notes • ${st.uniqueLinks} liens • ${st.uniqueFiles} fichiers joints`,
      contributorsHeading: 'Contributeurs',
      createdBy: 'Créé par',
      commentsHeading: 'Commentaires',
      footerLeft: 'Archive locale hors-ligne complète de <a href="https://time.graphics/line/478378?view=vertical" target="_blank" rel="noopener">time.graphics/line/478378?view=vertical</a>',
      footerRight: 'Les 1 842 éléments, 869 notes, 6 commentaires, 48 liens et 367 médias/PDF locaux sont conservés intégralement (EN & FR).',
      prevBtn: '← Précédent',
      locateBtn: 'Localiser dans la vue verticale',
      nextBtn: 'Suivant →',
      refsModalTitle: 'Toutes les références, liens externes & fichiers joints',
      refsWebLinks: 'Liens web',
      refsFiles: 'PDF & fichiers joints',
      noLinks: 'Aucun lien correspondant.',
      noFiles: 'Aucun fichier correspondant.',
      noNotes: 'Aucune note sur cet élément.',
      extractedLinks: 'Liens extraits :',
      showFullNote: 'Afficher la note complète',
      collapseNote: 'Réduire la note',
      showOriginalEn: "Voir l'original (EN)",
      showFrench: 'Voir en français (FR)',
      itemsUnit: 'éléments',
      kinds: { event: 'ÉVÉNEMENT', period: 'PÉRIODE', group: 'GROUPE' },
      typeOptions: (st) => [
        ['all', `Tous les types (${st.totalItems.toLocaleString('fr-FR')})`],
        ['period', `Périodes uniquement (${st.periods.toLocaleString('fr-FR')})`],
        ['event', `Événements uniquement (${st.events})`],
        ['group', `Groupes uniquement (${st.groups})`]
      ],
      catOptions: [
        ['all', 'Toutes les catégories'],
        ['biblical', 'Vert : Biblique'],
        ['battles', 'Bleu : Batailles'],
        ['secular', 'Sarcelle : Profane / Séculier'],
        ['documents', 'Jaune : Documents / Stèles'],
        ['anchor_astro', 'Orange (blanc) : Ancres astronomiques'],
        ['anchor_hist', 'Orange (sombre) : Ancres historiques'],
        ['people', 'Beige : Personnages / Règnes'],
        ['prophecy', 'Rouge : Prophéties / Haute importance'],
        ['other', 'Autres / Lignées royales']
      ],
      allGroupsOpt: (n) => `Tous les groupes (${n})`,
      legendPills: [
        ['battles', '#1898e0', '', 'Bleu : Batailles'],
        ['biblical', '#37a70b', '', 'Vert : Biblique'],
        ['secular', '#39eccf', '', 'Sarcelle : Séculier'],
        ['documents', '#ffff50', '', 'Jaune : Documents / Stèles'],
        ['anchor_astro', '#f56c00', '', 'Orange (blanc) : Ancres astronomiques'],
        ['anchor_hist', '#f56c00', 'border:2px solid #111', 'Orange (sombre) : Ancres historiques'],
        ['people', '#d59f6b', '', 'Beige : Personnages / Règnes'],
        ['prophecy', '#eb0808', '', 'Rouge : Prophéties / Haute importance']
      ]
    }
  };

  let htState = {
    viewStart: -5500,
    viewEnd: 2100,
    dragging: false,
    dragStartX: 0,
    dragStartView: 0,
    hoveredItem: null,
    hitBoxes: []
  };

  const $ = (id) => document.getElementById(id);


  function readableAccent(hex, fallback) {
    const isLight = document.documentElement.classList.contains('light');
    if (!hex || typeof hex !== 'string') return fallback;
    const c = hex.trim().toLowerCase();
    if (c === '#07111b' || c === '#000000' || c === '#ffffff' || c === '#fff') return fallback;
    const m = c.match(/^#([0-9a-f]{6})$/);
    if (!m) return hex;
    let r = parseInt(m[1].slice(0, 2), 16);
    let g = parseInt(m[1].slice(2, 4), 16);
    let b = parseInt(m[1].slice(4, 6), 16);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (!isLight && lum < 128) {
      // Blend toward white so dark reds/purples/browns are crisp on dark slate background
      const t = Math.min(0.62, (145 - lum) / 170);
      r = Math.round(r + (255 - r) * t);
      g = Math.round(g + (255 - g) * t);
      b = Math.round(b + (255 - b) * t);
    } else if (isLight && lum > 150) {
      // Darken pale yellows/greens/teals so they stay crisp on light background
      const f = Math.max(0.42, 130 / lum);
      r = Math.round(r * f);
      g = Math.round(g * f);
      b = Math.round(b * f);
    }
    return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function linkify(text) {
    const escaped = escHtml(text);
    return escaped.replace(/(https?:\/\/[^\s<>"']+)/gi, (m) => {
      const clean = m.replace(/[.,;:)\]]+$/, '');
      const trail = m.slice(clean.length);
      return `<a href="${clean}" target="_blank" rel="noopener noreferrer">${clean}</a>${trail}`;
    });
  }

  function formatBytes(b) {
    if (!b) return '';
    if (b < 1024) return b + (LANG === 'fr' ? ' o' : ' B');
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + (LANG === 'fr' ? ' Ko' : ' KB');
    return (b / (1024 * 1024)).toFixed(2) + (LANG === 'fr' ? ' Mo' : ' MB');
  }

  function fmtYear(y) {
    if (y < 0) return LANG === 'fr' ? `${Math.abs(y)} av. J.-C.` : `${Math.abs(y)} BC`;
    return String(y);
  }

  function fmtDayMonth(d) {
    if (!d) return '';
    const arr = LANG === 'fr' ? MONTHS_FR : MONTHS_EN;
    const m = arr[Math.max(0, Math.min(11, (d.month || 1) - 1))];
    return `${d.day || 1} ${m}`;
  }

  function fmtFullDate(d) {
    if (!d) return '';
    return `${fmtDayMonth(d)} ${fmtYear(d.year)}`;
  }

  function fmtDuration(s, e) {
    if (!s || !e) return '';
    let years = e.year - s.year;
    if (s.year < 0 && e.year > 0) years -= 1;
    const totalMonths = years * 12 + (e.month - s.month);
    if (Math.abs(years) >= 2) {
      return LANG === 'fr' ? `${years} ans` : `${years} years`;
    }
    if (Math.abs(totalMonths) >= 2) {
      const absY = Math.floor(Math.abs(totalMonths) / 12);
      const remM = Math.abs(totalMonths) % 12;
      if (absY >= 1 && remM > 0) return LANG === 'fr' ? `${absY} an ${remM} mois` : `${absY} yr ${remM} mo`;
      if (absY >= 1) return LANG === 'fr' ? `${absY} an` : `${absY} year`;
      return LANG === 'fr' ? `${Math.abs(totalMonths)} mois` : `${Math.abs(totalMonths)} months`;
    }
    const approxDays = Math.round((e.sortVal - s.sortVal) * 365.25);
    if (approxDays > 0) return LANG === 'fr' ? `${approxDays} jours` : `${approxDays} days`;
    return '';
  }

  function fmtCommentDate(dateStr) {
    if (LANG !== 'fr' || !dateStr) return dateStr;
    const map = { Jan: 'janv.', Feb: 'févr.', Mar: 'mars', Apr: 'avr.', May: 'mai', Jun: 'juin', Jul: 'juil.', Aug: 'août', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'déc.' };
    return dateStr.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => map[m] || m);
  }

  function trTitle(orig) {
    if (LANG === 'fr' && orig && TR_FR.titles && TR_FR.titles[orig]) return TR_FR.titles[orig];
    return orig || '';
  }

  function trDesc(orig, forceEn = false) {
    const trimmed = (orig || '').trim();
    if (!forceEn && LANG === 'fr' && trimmed && TR_FR.descriptions && TR_FR.descriptions[trimmed]) {
      return TR_FR.descriptions[trimmed];
    }
    return trimmed;
  }

  function trGroupPath(pathArr) {
    return (pathArr || []).map(p => trTitle(p));
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (qLang === 'fr' || qLang === 'en') return qLang;
    try {
      const saved = localStorage.getItem('timeline_lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }

  function applyLanguageUI() {
    const t = I18N[LANG];
    document.documentElement.lang = LANG;
    $('langBtnFr').classList.toggle('active', LANG === 'fr');
    $('langBtnEn').classList.toggle('active', LANG === 'en');

    const mainTitle = (LANG === 'fr' && TR_FR.meta && TR_FR.meta.title) ? TR_FR.meta.title : DATA.meta.title;
    document.title = mainTitle + ' - Timeline';
    $('timelineTitle').textContent = mainTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = t[key];
      if (typeof val === 'string') el.textContent = val;
    });

    const st = DATA.meta.stats;
    $('searchInput').placeholder = t.searchPlaceholder;
    $('refsSearchInput').placeholder = t.refsSearchPlaceholder;
    $('metaViews').textContent = (DATA.meta.viewsCount || 0).toLocaleString(LANG === 'fr' ? 'fr-FR' : 'en-US');
    $('metaCounts').textContent = t.metaCounts(st);
    $('footerLeft').innerHTML = t.footerLeft;
    $('footerRight').textContent = t.footerRight;
    document.querySelector('[data-i18n="onlyNotes"]').textContent = t.onlyNotes(st.withNotes);
    document.querySelector('[data-i18n="onlyMedia"]').textContent = t.onlyMedia(st.withMedia);

    // Rebuild selects while preserving current values
    const curType = $('typeFilter').value || 'all';
    $('typeFilter').innerHTML = t.typeOptions(st).map(([v, label]) => `<option value="${v}">${escHtml(label)}</option>`).join('');
    $('typeFilter').value = curType;

    const curCat = $('categoryFilter').value || 'all';
    $('categoryFilter').innerHTML = t.catOptions.map(([v, label]) => `<option value="${v}">${escHtml(label)}</option>`).join('');
    $('categoryFilter').value = curCat;

    const curGroup = $('groupFilter').value || 'all';
    const gOpts = [`<option value="all">${escHtml(t.allGroupsOpt(DATA.groups.length))}</option>`];
    DATA.groups.forEach((g) => {
      const label = `${trGroupPath(g.path).join(' › ')} (${g.childCount})`;
      gOpts.push(`<option value="${g.id}">${escHtml(label)}</option>`);
    });
    $('groupFilter').innerHTML = gOpts.join('');
    $('groupFilter').value = curGroup;

    // Legend pills
    $('legendStrip').innerHTML = t.legendPills.map(([cat, bg, border, label]) =>
      `<span class="legend-pill" data-cat="${cat}"><i style="background:${bg};${border}"></i>${escHtml(label)}</span>`
    ).join('');
    document.querySelectorAll('.legend-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        $('categoryFilter').value = pill.dataset.cat;
        applyFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Main description
    if (LANG === 'fr' && TR_FR.meta && TR_FR.meta.descriptionText) {
      $('timelineDescription').innerHTML = linkify(TR_FR.meta.descriptionText).replace(/\n/g, '<br>');
    } else if (DATA.meta.descriptionHtml) {
      $('timelineDescription').innerHTML = DATA.meta.descriptionHtml;
    } else {
      $('timelineDescription').innerHTML = linkify(DATA.meta.descriptionText).replace(/\n/g, '<br>');
    }

    renderEraRail();
    renderComments();
    applyFilters();
    if (!$('refsModal').classList.contains('hidden')) renderRefsModal();
    if (!$('detailModal').classList.contains('hidden') && currentModalIdx >= 0) openDetailModal(currentModalIdx);
  }

  function setLanguage(lang) {
    if (lang !== 'fr' && lang !== 'en') return;
    LANG = lang;
    try { localStorage.setItem('timeline_lang', lang); } catch (e) {}
    applyLanguageUI();
  }

  async function init() {
    LANG = detectInitialLang();
    const [respData, respTr] = await Promise.all([
      fetch('./data/timeline_normalized.json'),
      fetch('./data/translations_fr.json').catch(() => null)
    ]);
    DATA = await respData.json();
    if (respTr && respTr.ok) {
      try { TR_FR = await respTr.json(); } catch (e) {}
    }

    const st = DATA.meta.stats;
    $('navCommentsCount').textContent = st.comments;
    $('commentsCountBadge').textContent = st.comments;
    $('navRefsCount').textContent = st.uniqueLinks + st.uniqueFiles;
    $('refsLinksCount').textContent = st.uniqueLinks;
    $('refsFilesCount').textContent = st.uniqueFiles;

    bindEvents();
    applyLanguageUI();
  }

  function applyFilters() {
    const t = I18N[LANG];
    const q = $('searchInput').value.trim().toLowerCase();
    const typeF = $('typeFilter').value || 'all';
    const catF = $('categoryFilter').value || 'all';
    const groupF = $('groupFilter').value || 'all';
    const onlyNotes = $('onlyNotesChk').checked;
    const onlyMedia = $('onlyMediaChk').checked;
    const onlyLinks = $('onlyLinksChk').checked;
    const includeGroups = $('includeGroupsChk').checked;

    $('clearSearchBtn').classList.toggle('hidden', !q);

    let matchingGroupIds = null;
    if (groupF !== 'all') {
      const gid = Number(groupF);
      matchingGroupIds = new Set([gid]);
      let changed = true;
      while (changed) {
        changed = false;
        for (const g of DATA.groups) {
          if (g.parentId && matchingGroupIds.has(g.parentId) && !matchingGroupIds.has(g.id)) {
            matchingGroupIds.add(g.id);
            changed = true;
          }
        }
      }
    }

    filteredItems = DATA.items.filter((it) => {
      if (typeF !== 'all' && it.kind !== typeF) return false;
      if (typeF === 'all' && !includeGroups && it.kind === 'group') return false;
      if (catF !== 'all' && it.category !== catF) return false;
      if (matchingGroupIds) {
        const inGroup = (it.kind === 'group' && matchingGroupIds.has(it.id)) || (it.groupId && matchingGroupIds.has(it.groupId));
        if (!inGroup) return false;
      }
      if (onlyNotes && !(it.description && it.description.trim())) return false;
      if (onlyMedia && (!it.media || it.media.length === 0)) return false;
      if (onlyLinks && (!it.links || it.links.length === 0)) return false;
      if (q) {
        // Search across BOTH English & French text so either language finds everything!
        const frT = (TR_FR.titles && TR_FR.titles[it.title]) || '';
        const frD = (TR_FR.descriptions && TR_FR.descriptions[(it.description || '').trim()]) || '';
        const hay = (
          (it.title || '') + ' ' + frT + ' ' +
          (it.description || '') + ' ' + frD + ' ' +
          (it.startDisplay || '') + ' ' + (it.endDisplay || '') + ' ' +
          (it.groupPath || []).join(' ') + ' ' + trGroupPath(it.groupPath).join(' ') + ' ' +
          (it.media || []).map(m => m.name).join(' ')
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    visibleCount = PAGE_STEP;
    const totalAll = DATA.meta.stats.totalItems;
    $('eventsCounter').textContent = `${totalAll.toLocaleString(LANG === 'fr' ? 'fr-FR' : 'en-US')} ${t.eventsWord}`;
    const isFiltered = filteredItems.length !== totalAll;
    const fb = $('filteredBadge');
    fb.textContent = t.showing(filteredItems.length);
    fb.classList.toggle('hidden', !isFiltered);

    renderVerticalList();
    if (currentView === 'horizontal') drawHorizontal();
  }

  function renderMediaHtml(mediaList) {
    if (!mediaList || !mediaList.length) return '';
    const parts = mediaList.map((m) => {
      const src = './' + m.localPath;
      if (m.kind === 'image') {
        return `<img class="vt-thumb" loading="lazy" src="${escHtml(src)}" alt="${escHtml(m.name)}" data-lightbox="${escHtml(src)}" data-caption="${escHtml(m.name)}" />`;
      }
      const ext = m.kind === 'pdf' ? 'PDF' : 'FILE';
      const sz = formatBytes(m.size);
      return `<a class="vt-file-chip" href="${escHtml(src)}" target="_blank" rel="noopener"><span class="vt-file-badge">${ext}</span><span>${escHtml(m.name)}</span>${sz ? `<span style="opacity:.65">(${sz})</span>` : ''}</a>`;
    });
    return `<div class="vt-media-grid">${parts.join('')}</div>`;
  }

  function buildRowHtml(it, idx) {
    const t = I18N[LANG];
    const fallbackCol = it.kind === 'period' ? '#d59f6b' : '#58bcff';
    const color = readableAccent(it.color, fallbackCol);
    const isPeriodLike = it.kind === 'period' || (it.kind === 'group' && it.end);
    const kindLabel = t.kinds[it.kind] || it.kind.toUpperCase();
    const title = trTitle(it.title) || '(Untitled)';
    const desc = trDesc(it.description, false);
    const hasFrTranslation = LANG === 'fr' && it.description && it.description.trim() && TR_FR.descriptions && TR_FR.descriptions[it.description.trim()];
    const isLong = desc.length > 520;
    const gPath = trGroupPath(it.groupPath);
    const groupPill = gPath.length
      ? `<button type="button" class="vt-group-pill" data-group-id="${it.groupId || ''}">${escHtml(gPath.join(' › '))}</button>`
      : '';
    const startYearStr = it.start ? fmtYear(it.start.year) : '—';
    const startDmStr = it.start ? fmtDayMonth(it.start) : '';
    const endFullStr = it.end ? fmtFullDate(it.end) : '';
    const durStr = fmtDuration(it.start, it.end);

    return `
      <article class="vt-row vt-row-${it.kind}" id="item-${it.uid}" data-idx="${idx}" style="--item-color: ${escHtml(color)}">
        <div class="vt-date-col">
          <div class="vt-date-top">
            <div class="vt-year">${escHtml(startYearStr)}</div>
            <div class="vt-daymonth">${escHtml(startDmStr)}</div>
          </div>
          ${isPeriodLike && endFullStr ? `<div class="vt-end-date">${escHtml(endFullStr)}</div>` : ''}
        </div>
        <div class="vt-axis-col">
          <div class="vt-dot"></div>
          ${isPeriodLike ? `
            <div class="vt-duration-bar">
              ${durStr ? `<span class="vt-duration-text">${escHtml(durStr)}</span>` : ''}
            </div>
            <div class="vt-end-dot"></div>
          ` : ''}
        </div>
        <div class="vt-card-body">
          <div class="vt-meta-line">
            <span class="vt-kind-label">${escHtml(kindLabel)}${it.kind === 'group' ? ` (${it.childCount} ${t.itemsUnit})` : ''}</span>
            ${groupPill}
          </div>
          <h3 class="vt-item-title" data-open-idx="${idx}">${escHtml(title)}</h3>
          ${desc ? `
            <div class="vt-item-desc ${isLong ? 'vt-desc-collapsed' : ''}" id="desc-${it.uid}" data-showing-orig="0">${linkify(desc)}</div>
            <div>
              ${isLong ? `<button type="button" class="vt-expand-btn" data-expand="desc-${it.uid}">${escHtml(t.showFullNote)}</button>` : ''}
              ${hasFrTranslation ? `<button type="button" class="vt-orig-btn" data-toggle-orig="${idx}" data-target="desc-${it.uid}">${escHtml(t.showOriginalEn)}</button>` : ''}
            </div>
          ` : ''}
          ${renderMediaHtml(it.media)}
        </div>
      </article>
    `;
  }

  function renderVerticalList() {
    const t = I18N[LANG];
    const list = $('vtList');
    if (filteredItems.length === 0) {
      list.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--vt-muted)">${escHtml(t.noResults)}</div>`;
      $('vtLoadMoreWrap').classList.add('hidden');
      return;
    }
    const slice = filteredItems.slice(0, visibleCount);
    list.innerHTML = slice.map((it, idx) => buildRowHtml(it, idx)).join('');
    const hasMore = visibleCount < filteredItems.length;
    $('vtLoadMoreWrap').classList.toggle('hidden', !hasMore);
    if (hasMore) {
      const rem = filteredItems.length - visibleCount;
      $('vtLoadMoreBtn').textContent = t.loadMore(Math.min(PAGE_STEP, rem), rem);
    }
  }

  function renderEraRail() {
    const rail = $('eraRail');
    rail.innerHTML = DATA.eraJumps.map((j, i) =>
      `<button type="button" class="vt-era-btn ${i === 0 ? 'active' : ''}" data-uid="${j.uid}" data-year="${j.year}">${escHtml(fmtYear(j.year))}</button>`
    ).join('');
  }

  function jumpToItemUid(uid) {
    if (currentView !== 'vertical') switchView('vertical');
    let idx = filteredItems.findIndex(i => i.uid === uid);
    if (idx === -1) {
      resetAllFilters();
      idx = filteredItems.findIndex(i => i.uid === uid);
    }
    if (idx === -1) return;
    if (idx >= visibleCount) {
      visibleCount = Math.min(filteredItems.length, idx + 40);
      renderVerticalList();
    }
    requestAnimationFrame(() => {
      const el = document.getElementById('item-' + uid);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.style.outline = '2px solid var(--vt-accent)';
        el.style.borderRadius = '12px';
        setTimeout(() => { el.style.outline = ''; }, 2200);
      }
    });
  }

  function renderComments() {
    const container = $('commentsList');
    function renderOne(c) {
      const av = c.userAvatar
        ? `<img class="comment-avatar" src="./${escHtml(c.userAvatar)}" alt="${escHtml(c.userName)}" />`
        : `<div class="comment-avatar">${escHtml((c.userName || '?').slice(0, 2).toUpperCase())}</div>`;
      const text = (LANG === 'fr' && TR_FR.comments && TR_FR.comments[String(c.id)]) ? TR_FR.comments[String(c.id)] : c.text;
      const repliesHtml = c.replies && c.replies.length
        ? `<div class="comment-replies">${c.replies.map(renderOne).join('')}</div>`
        : '';
      return `
        <div class="comment-card">
          <div class="comment-header">
            ${av}
            <span class="comment-author">${escHtml(c.userName)}</span>
            <span class="comment-date">${escHtml(fmtCommentDate(c.dateStr))}</span>
          </div>
          <div class="comment-text">${linkify(text)}</div>
          ${repliesHtml}
        </div>
      `;
    }
    container.innerHTML = DATA.comments.map(renderOne).join('');
  }

  function openDetailModal(idx, keepOrigFlag = false) {
    if (idx < 0 || idx >= filteredItems.length) return;
    const t = I18N[LANG];
    currentModalIdx = idx;
    if (!keepOrigFlag) modalShowOriginal = false;
    const it = filteredItems[idx];
    const kindLabel = t.kinds[it.kind] || it.kind.toUpperCase();
    const badges = [
      `<span class="vt-kind-label" style="--item-color:${escHtml(readableAccent(it.color, '#58bcff'))}">${escHtml(kindLabel)}</span>`,
      ...trGroupPath(it.groupPath).map(g => `<span class="vt-group-pill">${escHtml(g)}</span>`)
    ];
    $('modalBadges').innerHTML = badges.join('');

    const hasFr = LANG === 'fr' && ((TR_FR.titles && TR_FR.titles[it.title]) || (it.description && TR_FR.descriptions && TR_FR.descriptions[it.description.trim()]));
    const origBtn = $('modalOrigToggleBtn');
    origBtn.classList.toggle('hidden', !hasFr);
    origBtn.textContent = modalShowOriginal ? t.showFrench : t.showOriginalEn;

    $('modalTitle').textContent = modalShowOriginal ? (it.title || '(Untitled)') : (trTitle(it.title) || '(Untitled)');
    let dateStr = it.start ? fmtFullDate(it.start) : '';
    if (it.end) dateStr += ` — ${fmtFullDate(it.end)}`;
    const dur = fmtDuration(it.start, it.end);
    if (dur) dateStr += ` (${dur})`;
    $('modalDates').textContent = dateStr;

    const desc = trDesc(it.description, modalShowOriginal);
    $('modalBody').innerHTML = desc ? linkify(desc) : `<em style="opacity:.6">${escHtml(t.noNotes)}</em>`;
    $('modalMedia').innerHTML = renderMediaHtml(it.media);
    if (it.links && it.links.length) {
      $('modalLinks').innerHTML = `<strong>${escHtml(t.extractedLinks)}</strong><ul>` +
        it.links.map(u => `<li><a href="${escHtml(u)}" target="_blank" rel="noopener">${escHtml(u)}</a></li>`).join('') + '</ul>';
    } else {
      $('modalLinks').innerHTML = '';
    }
    $('modalPrevBtn').disabled = idx <= 0;
    $('modalNextBtn').disabled = idx >= filteredItems.length - 1;
    $('detailModal').classList.remove('hidden');
  }

  function renderRefsModal() {
    const t = I18N[LANG];
    const q = $('refsSearchInput').value.trim().toLowerCase();
    const list = $('refsList');
    if (refsTab === 'links') {
      const rows = DATA.references.links.filter(r =>
        !q || r.url.toLowerCase().includes(q) || r.refs.some(x => (x.title + ' ' + trTitle(x.title)).toLowerCase().includes(q))
      );
      list.innerHTML = rows.map(r => `
        <div class="ref-item">
          <div class="ref-item-url"><a href="${escHtml(r.url)}" target="_blank" rel="noopener">${escHtml(r.url)}</a></div>
          <div class="ref-item-used">
            ${r.refs.map(x => `<button type="button" class="ref-jump-chip" data-jump-uid="${x.uid}">${escHtml(x.date ? x.date + ' — ' : '')}${escHtml(trTitle(x.title).slice(0, 60))}</button>`).join('')}
          </div>
        </div>
      `).join('') || `<div style="padding:24px;color:var(--vt-muted)">${escHtml(t.noLinks)}</div>`;
    } else {
      const rows = DATA.references.files.filter(f =>
        !q || f.name.toLowerCase().includes(q) || f.refs.some(x => (x.title + ' ' + trTitle(x.title)).toLowerCase().includes(q))
      );
      list.innerHTML = rows.map(f => `
        <div class="ref-item">
          <div class="ref-item-url">
            <span class="vt-file-badge" style="margin-right:6px">${f.kind === 'pdf' ? 'PDF' : 'FILE'}</span>
            <a href="./${escHtml(f.localPath)}" target="_blank" rel="noopener">${escHtml(f.name)}</a>
            <span style="opacity:.65;font-size:12px;margin-left:8px">${formatBytes(f.size)}</span>
          </div>
          <div class="ref-item-used">
            ${f.refs.map(x => `<button type="button" class="ref-jump-chip" data-jump-uid="${x.uid}">${escHtml(x.date ? x.date + ' — ' : '')}${escHtml(trTitle(x.title).slice(0, 60))}</button>`).join('')}
          </div>
        </div>
      `).join('') || `<div style="padding:24px;color:var(--vt-muted)">${escHtml(t.noFiles)}</div>`;
    }
  }

  function switchView(view) {
    currentView = view;
    $('btnViewVertical').classList.toggle('active', view === 'vertical');
    $('btnViewHorizontal').classList.toggle('active', view === 'horizontal');
    $('verticalViewContainer').classList.toggle('hidden', view !== 'vertical');
    $('horizontalViewContainer').classList.toggle('hidden', view !== 'horizontal');
    if (view === 'horizontal') requestAnimationFrame(() => drawHorizontal());
  }

  function drawHorizontal() {
    const vp = $('htViewport');
    const canvas = $('htCanvas');
    if (!vp || !canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const W = vp.clientWidth;
    const H = vp.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const isLight = document.documentElement.classList.contains('light');
    ctx.fillStyle = isLight ? '#eef2f7' : '#22303f';
    ctx.fillRect(0, 0, W, H);

    const span = htState.viewEnd - htState.viewStart;
    const xOf = (yr) => ((yr - htState.viewStart) / span) * W;

    const fmtY = (y) => {
      const r = Math.round(y);
      if (r < 0) return LANG === 'fr' ? `${Math.abs(r)} av. J.-C.` : `${Math.abs(r)} BC`;
      return LANG === 'fr' ? `${r} apr. J.-C.` : `${r} AD`;
    };
    const t = I18N[LANG];
    $('htRangeLabel').textContent = `${fmtY(htState.viewStart)} — ${fmtY(htState.viewEnd)} (${filteredItems.length.toLocaleString(LANG === 'fr' ? 'fr-FR' : 'en-US')} ${t.itemsUnit})`;

    const rawStep = span / 10;
    const mag = Math.pow(10, Math.floor(Math.log10(Math.max(1, rawStep))));
    const step = rawStep / mag > 5 ? mag * 10 : rawStep / mag > 2 ? mag * 5 : rawStep / mag > 1 ? mag * 2 : mag;
    const firstTick = Math.ceil(htState.viewStart / step) * step;

    ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
    ctx.fillStyle = isLight ? '#4b5a6b' : '#acb2ba';
    ctx.font = '600 11px sans-serif';
    ctx.lineWidth = 1;
    const axisY = 34;

    for (let y = firstTick; y <= htState.viewEnd; y += step) {
      const x = xOf(y);
      ctx.beginPath();
      ctx.moveTo(x, axisY);
      ctx.lineTo(x, H);
      ctx.stroke();
      ctx.fillText(fmtY(y), x + 4, 22);
    }

    ctx.strokeStyle = isLight ? '#98a6b5' : '#58bcff';
    ctx.beginPath();
    ctx.moveTo(0, axisY);
    ctx.lineTo(W, axisY);
    ctx.stroke();

    const visible = [];
    for (let i = 0; i < filteredItems.length; i++) {
      const it = filteredItems[i];
      if (it.kind === 'group' || !it.start) continue;
      const s = it.startSort;
      const e = Math.max(it.endSort || s, s);
      if (e < htState.viewStart - span * 0.05 || s > htState.viewEnd + span * 0.05) continue;
      visible.push({ it, idx: i, s, e });
    }

    const rowH = 22;
    const maxLanes = Math.max(8, Math.floor((H - axisY - 14) / rowH));
    const laneEnds = new Array(maxLanes).fill(-Infinity);
    htState.hitBoxes = [];

    for (const v of visible) {
      const x1 = xOf(v.s);
      const x2 = Math.max(x1 + 8, xOf(v.e));
      const labelW = Math.min(180, Math.max(x2 - x1, 60));
      let lane = -1;
      for (let l = 0; l < maxLanes; l++) {
        if (laneEnds[l] < x1 - 4) { lane = l; break; }
      }
      if (lane === -1) continue;
      laneEnds[lane] = x1 + labelW;

      const y = axisY + 8 + lane * rowH;
      const col = v.it.color && v.it.color !== '#07111b' ? v.it.color : '#58bcff';
      const w = Math.max(8, x2 - x1);

      ctx.fillStyle = col;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.roundRect(x1, y, w, 16, 4);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = isLight ? '#1a2430' : '#eeeff1';
      ctx.font = '500 11px sans-serif';
      const title = trTitle(v.it.title).replace(/\s+/g, ' ').slice(0, 28);
      ctx.fillText(title, x1 + (w > 45 ? 5 : w + 4), y + 12);

      htState.hitBoxes.push({ x: x1, y, w: Math.max(w, labelW), h: 18, idx: v.idx, it: v.it });
    }
  }

  function resetAllFilters() {
    $('searchInput').value = '';
    $('typeFilter').value = 'all';
    $('categoryFilter').value = 'all';
    $('groupFilter').value = 'all';
    $('onlyNotesChk').checked = false;
    $('onlyMediaChk').checked = false;
    $('onlyLinksChk').checked = false;
    $('includeGroupsChk').checked = true;
    applyFilters();
  }

  function exportCsv() {
    const cols = ['uid', 'kind', 'startDisplay', 'endDisplay', 'durationLabel', 'groupPath', 'title_en', 'title_fr', 'description_en', 'description_fr', 'links', 'media'];
    const esc = (v) => '"' + String(v || '').replace(/"/g, '""') + '"';
    const lines = [cols.join(',')];
    for (const it of DATA.items) {
      lines.push([
        it.uid, it.kind, it.startDisplay, it.endDisplay, it.durationLabel,
        (it.groupPath || []).join(' > '),
        it.title, (TR_FR.titles && TR_FR.titles[it.title]) || '',
        it.description, (TR_FR.descriptions && TR_FR.descriptions[(it.description || '').trim()]) || '',
        (it.links || []).join(' ; '),
        (it.media || []).map(m => m.localPath).join(' ; ')
      ].map(esc).join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `bible-history-timeline-478378-${LANG}.csv`;
    a.click();
  }

  function bindEvents() {
    $('langBtnFr').addEventListener('click', () => setLanguage('fr'));
    $('langBtnEn').addEventListener('click', () => setLanguage('en'));

    let searchTimer = null;
    $('searchInput').addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(applyFilters, 140);
    });
    $('clearSearchBtn').addEventListener('click', () => {
      $('searchInput').value = '';
      applyFilters();
    });
    ['typeFilter', 'categoryFilter', 'groupFilter', 'onlyNotesChk', 'onlyMediaChk', 'onlyLinksChk', 'includeGroupsChk'].forEach(id => {
      $(id).addEventListener('change', applyFilters);
    });
    $('toggleExtraFiltersBtn').addEventListener('click', () => {
      $('extraFiltersBar').classList.toggle('hidden');
      $('toggleExtraFiltersBtn').classList.toggle('active');
    });
    $('resetAllFiltersBtn').addEventListener('click', resetAllFilters);

    $('btnViewVertical').addEventListener('click', () => switchView('vertical'));
    $('btnViewHorizontal').addEventListener('click', () => switchView('horizontal'));

    $('vtLoadMoreBtn').addEventListener('click', () => {
      visibleCount = Math.min(filteredItems.length, visibleCount + PAGE_STEP);
      renderVerticalList();
    });
    $('vtLoadAllBtn').addEventListener('click', () => {
      visibleCount = filteredItems.length;
      renderVerticalList();
    });

    $('vtList').addEventListener('click', (e) => {
      const t = I18N[LANG];
      const expandBtn = e.target.closest('[data-expand]');
      if (expandBtn) {
        const el = document.getElementById(expandBtn.dataset.expand);
        if (el) {
          const collapsed = el.classList.toggle('vt-desc-collapsed');
          expandBtn.textContent = collapsed ? t.showFullNote : t.collapseNote;
        }
        return;
      }
      const origBtn = e.target.closest('[data-toggle-orig]');
      if (origBtn) {
        const idx = Number(origBtn.dataset.toggleOrig);
        const target = document.getElementById(origBtn.dataset.target);
        const it = filteredItems[idx];
        if (target && it) {
          const showingOrig = target.dataset.showingOrig === '1';
          target.dataset.showingOrig = showingOrig ? '0' : '1';
          target.innerHTML = linkify(trDesc(it.description, !showingOrig));
          origBtn.textContent = showingOrig ? t.showOriginalEn : t.showFrench;
        }
        return;
      }
      const grpBtn = e.target.closest('[data-group-id]');
      if (grpBtn && grpBtn.dataset.groupId) {
        $('groupFilter').value = grpBtn.dataset.groupId;
        applyFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const thumb = e.target.closest('[data-lightbox]');
      if (thumb) {
        $('lightboxImg').src = thumb.dataset.lightbox;
        $('lightboxCaption').textContent = thumb.dataset.caption || '';
        $('lightbox').classList.remove('hidden');
        return;
      }
      const titleEl = e.target.closest('[data-open-idx]');
      if (titleEl) openDetailModal(Number(titleEl.dataset.openIdx));
    });

    $('eraRail').addEventListener('click', (e) => {
      const btn = e.target.closest('.vt-era-btn');
      if (!btn) return;
      document.querySelectorAll('.vt-era-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      jumpToItemUid(btn.dataset.uid);
    });

    $('closeModalBtn').addEventListener('click', () => $('detailModal').classList.add('hidden'));
    $('modalOrigToggleBtn').addEventListener('click', () => {
      modalShowOriginal = !modalShowOriginal;
      openDetailModal(currentModalIdx, true);
    });
    $('detailModal').addEventListener('click', (e) => {
      if (e.target === $('detailModal')) $('detailModal').classList.add('hidden');
      const thumb = e.target.closest('[data-lightbox]');
      if (thumb) {
        $('lightboxImg').src = thumb.dataset.lightbox;
        $('lightboxCaption').textContent = thumb.dataset.caption || '';
        $('lightbox').classList.remove('hidden');
      }
    });
    $('modalPrevBtn').addEventListener('click', () => openDetailModal(currentModalIdx - 1));
    $('modalNextBtn').addEventListener('click', () => openDetailModal(currentModalIdx + 1));
    $('modalJumpBtn').addEventListener('click', () => {
      const it = filteredItems[currentModalIdx];
      $('detailModal').classList.add('hidden');
      if (it) jumpToItemUid(it.uid);
    });

    $('openRefsBtn').addEventListener('click', () => {
      renderRefsModal();
      $('refsModal').classList.remove('hidden');
    });
    $('closeRefsBtn').addEventListener('click', () => $('refsModal').classList.add('hidden'));
    $('refsModal').addEventListener('click', (e) => {
      if (e.target === $('refsModal')) $('refsModal').classList.add('hidden');
      const j = e.target.closest('[data-jump-uid]');
      if (j) {
        $('refsModal').classList.add('hidden');
        jumpToItemUid(j.dataset.jumpUid);
      }
    });
    $('refsTabLinks').addEventListener('click', () => {
      refsTab = 'links';
      $('refsTabLinks').classList.add('active');
      $('refsTabFiles').classList.remove('active');
      renderRefsModal();
    });
    $('refsTabFiles').addEventListener('click', () => {
      refsTab = 'files';
      $('refsTabFiles').classList.add('active');
      $('refsTabLinks').classList.remove('active');
      renderRefsModal();
    });
    $('refsSearchInput').addEventListener('input', renderRefsModal);

    $('closeLightboxBtn').addEventListener('click', () => $('lightbox').classList.add('hidden'));
    $('lightbox').addEventListener('click', (e) => {
      if (e.target === $('lightbox')) $('lightbox').classList.add('hidden');
    });

    $('themeToggleBtn').addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      document.documentElement.classList.toggle('dark');
      if (currentView === 'horizontal') drawHorizontal();
      else renderVerticalList();
    });

    $('exportJsonBtn').addEventListener('click', () => {
      window.open('./data/timeline_normalized.json', '_blank');
    });
    $('exportCsvBtn').addEventListener('click', exportCsv);

    const vp = $('htViewport');
    $('htZoomIn').addEventListener('click', () => {
      const c = (htState.viewStart + htState.viewEnd) / 2;
      const half = (htState.viewEnd - htState.viewStart) * 0.35;
      htState.viewStart = c - Math.max(5, half);
      htState.viewEnd = c + Math.max(5, half);
      drawHorizontal();
    });
    $('htZoomOut').addEventListener('click', () => {
      const c = (htState.viewStart + htState.viewEnd) / 2;
      const half = (htState.viewEnd - htState.viewStart) * 0.75;
      htState.viewStart = Math.max(-6000, c - half);
      htState.viewEnd = Math.min(3500, c + half);
      drawHorizontal();
    });
    $('htFitAll').addEventListener('click', () => {
      htState.viewStart = -5500;
      htState.viewEnd = 3100;
      drawHorizontal();
    });
    vp.addEventListener('mousedown', (e) => {
      htState.dragging = true;
      htState.dragStartX = e.clientX;
      htState.dragStartView = htState.viewStart;
    });
    window.addEventListener('mouseup', () => { htState.dragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (htState.dragging && currentView === 'horizontal') {
        const span = htState.viewEnd - htState.viewStart;
        const dx = e.clientX - htState.dragStartX;
        const dYear = -(dx / vp.clientWidth) * span;
        htState.viewStart = htState.dragStartView + dYear;
        htState.viewEnd = htState.viewStart + span;
        drawHorizontal();
        return;
      }
      if (currentView !== 'horizontal') return;
      const rect = vp.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = htState.hitBoxes.find(b => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h);
      const tip = $('htTooltip');
      if (hit) {
        htState.hoveredItem = hit;
        const ds = hit.it.start ? fmtFullDate(hit.it.start) : '';
        const de = hit.it.end ? ' — ' + fmtFullDate(hit.it.end) : '';
        tip.innerHTML = `<strong>${escHtml(trTitle(hit.it.title))}</strong><br><span style="color:var(--vt-accent)">${escHtml(ds + de)}</span>`;
        tip.style.left = Math.min(vp.clientWidth - 280, mx + 14) + 'px';
        tip.style.top = Math.max(10, my - 10) + 'px';
        tip.classList.remove('hidden');
      } else {
        htState.hoveredItem = null;
        tip.classList.add('hidden');
      }
    });
    vp.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = vp.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      const span = htState.viewEnd - htState.viewStart;
      const pivot = htState.viewStart + span * ratio;
      const factor = e.deltaY > 0 ? 1.25 : 0.8;
      const newSpan = Math.max(10, Math.min(10000, span * factor));
      htState.viewStart = pivot - newSpan * ratio;
      htState.viewEnd = htState.viewStart + newSpan;
      drawHorizontal();
    }, { passive: false });
    vp.addEventListener('click', () => {
      if (htState.hoveredItem) openDetailModal(htState.hoveredItem.idx);
    });

    window.addEventListener('resize', () => {
      if (currentView === 'horizontal') drawHorizontal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('detailModal').classList.add('hidden');
        $('refsModal').classList.add('hidden');
        $('lightbox').classList.add('hidden');
      }
    });
  }

  init().catch((err) => {
    console.error(err);
    $('vtList').innerHTML = '<div style="padding:40px;color:#ff7b7b">Failed to load timeline data: ' + escHtml(err.message) + '</div>';
  });
})();
