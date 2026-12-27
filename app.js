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
      siteTitle: 'Absolute Chronology of the Bible',
      siteCredit: 'by AJ Koehler',
      navTimeline: 'Timeline',
      navAbout: 'About',
      navComments: 'Comments',
      navRefs: 'References & PDFs',
      exportJson: 'Export JSON',
      exportCsv: 'Export CSV',
      originalUrl: 'Original URL ↗',
      viewHorizontal: 'Timeline',
      viewVertical: 'Vertical',
      eventsWord: 'items',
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
      footerLeft: 'Timeline created by AJ Koehler, originally published on <a href="https://time.graphics/line/478378?view=vertical" target="_blank" rel="noopener">time.graphics</a>',
      footerRight: '1,842 items, 869 notes, 6 comments, 48 links and 367 images and files, copied on 27 December 2026.',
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
      showFullNote: 'Read the full note',
      collapseNote: 'Collapse note',
      sources: 'Sources',
      copyLink: 'Copy link',
      linkCopied: 'Link copied',
      copyPrompt: 'Copy this link:',
      eraMenuLabel: 'Jump to an era…',
      legendLabel: 'Colour legend, click a colour to filter',
      moreFilters: 'More filters',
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
      allGroupsOpt: (n) => `All groups (${n})`,
      legendPills: [
        ['biblical', 'Biblical'],
        ['battles', 'Battles'],
        ['secular', 'Secular'],
        ['documents', 'Documents, steles'],
        ['anchor_astro', 'Astronomical anchors'],
        ['anchor_hist', 'Historical anchors'],
        ['people', 'People, reigns'],
        ['prophecy', 'Prophecies, key items'],
        ['other', 'Other']
      ]
    },
    fr: {
      siteTitle: 'Chronologie absolue de la Bible',
      siteCredit: 'par AJ Koehler',
      navTimeline: 'Frise',
      navAbout: 'À propos',
      navComments: 'Commentaires',
      navRefs: 'Références & PDF',
      exportJson: 'Exporter JSON',
      exportCsv: 'Exporter CSV',
      originalUrl: "Site d'origine ↗",
      viewHorizontal: 'Frise',
      viewVertical: 'Verticale',
      eventsWord: 'éléments',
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
      footerLeft: 'Frise créée par AJ Koehler, publiée à l\'origine sur <a href="https://time.graphics/line/478378?view=vertical" target="_blank" rel="noopener">time.graphics</a>',
      footerRight: '1 842 éléments, 869 notes, 6 commentaires, 48 liens et 367 images et fichiers, copiés le 27 décembre 2026.',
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
      showFullNote: 'Lire la note complète',
      collapseNote: 'Réduire la note',
      sources: 'Sources',
      copyLink: 'Copier le lien',
      linkCopied: 'Lien copié',
      copyPrompt: 'Copiez ce lien :',
      eraMenuLabel: 'Aller à une époque…',
      legendLabel: 'Légende des couleurs, cliquer sur une couleur pour filtrer',
      moreFilters: 'Plus de filtres',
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
      allGroupsOpt: (n) => `Tous les groupes (${n})`,
      legendPills: [
        ['biblical', 'Biblique'],
        ['battles', 'Batailles'],
        ['secular', 'Profane'],
        ['documents', 'Documents, stèles'],
        ['anchor_astro', 'Repères astronomiques'],
        ['anchor_hist', 'Repères historiques'],
        ['people', 'Personnages, règnes'],
        ['prophecy', 'Prophéties, points clés'],
        ['other', 'Autres']
      ]
    }
  };

  const LEGEND_COLORS = {
    biblical: '#37a70b', battles: '#1898e0', secular: '#39eccf', documents: '#ffff50',
    anchor_astro: '#f56c00', anchor_hist: '#f56c00', people: '#d59f6b', prophecy: '#eb0808', other: '#8d96a0'
  };

  // The author's colours do not always follow his own legend: he also uses blue for the reigns of
  // Assyrian kings and teal for Olympiads. The filter goes by subject, so that "Battles" lists battles.
  function categoryOf(it) {
    const c = (it.color || '').toLowerCase();
    const g = it.groupPath ? String(it.groupPath) : '';
    const isPeriod = it.kind === 'period';
    if (it.kind === 'group') return 'other';
    if (/^(#37a70b|#ffff50|#f56c00|#eb0808)$/.test(c)) return it.category;
    if (/AGE OF THE GENTILES/.test(g)) return 'other';
    if (/Olympiads/.test(g)) return 'secular';
    if (/Jubilee|Ministry of Jesus|Final Week of Jesus|10 PLAGUES/.test(g)) return 'biblical';
    if (/^(#1898e0|#39baec)$/.test(c)) return g === 'Assyria' && isPeriod ? 'people' : 'battles';
    if (c === '#39eccf') return 'secular';
    if (c === '#ffcca3') return 'people';
    if (/Babylonian Revolt|COLLAPSE|Madness/i.test(it.title)) return 'secular';
    return isPeriod || c === '#8818e0' ? 'people' : 'secular';
  }

  // Named eras. `uid` is the first item of the era in chronological order.
  const ERAS = [
    { uid: 'period-1703951', fr: "D'Adam à Noé", en: 'Adam to Noah' },
    { uid: 'event-5084753', fr: 'Le Déluge et Babel', en: 'Flood and Babel' },
    { uid: 'period-1703933', fr: 'Les patriarches', en: 'Patriarchs' },
    { uid: 'event-5084751', fr: 'Israël en Égypte', en: 'Israel in Egypt' },
    { uid: 'event-5084752', fr: "L'Exode", en: 'Exodus' },
    { uid: 'period-1703925', fr: 'Canaan et les Juges', en: 'Canaan and Judges' },
    { uid: 'period-1703923', fr: 'Saül, David, Salomon', en: 'Saul, David, Solomon' },
    { uid: 'group-39636', fr: 'Les deux royaumes', en: 'Two kingdoms' },
    { uid: 'event-5084759', fr: 'Chute de Samarie', en: 'Fall of Samaria' },
    { uid: 'period-1703997', fr: "Babylone et l'exil", en: 'Babylon and exile' },
    { uid: 'event-5084812', fr: "Retour d'exil", en: 'Return from exile' },
    { uid: 'period-2730374', fr: 'Alexandre et les Grecs', en: 'Alexander, Greeks' },
    { uid: 'period-2706030', fr: 'Rome et Hérode', en: 'Rome and Herod' },
    { uid: 'period-3039498', fr: 'Vie de Jésus', en: 'Life of Jesus' },
    { uid: 'event-5084773', fr: 'Les apôtres', en: 'The apostles' },
    { uid: 'period-2748964', fr: "Après l'an 70", en: 'After 70 AD' },
    { uid: 'event-5084754', fr: 'Depuis 1948', en: 'Since 1948' },
    { uid: 'period-2819007', fr: 'Prophéties', en: 'Prophecies' }
  ];

  // Works quoted again and again in the notes: [pattern on normalised text, French label, English label]
  const WORKS = [
    [/^(herode le grand et jesus|herod the great and jesus)/, 'Gertoux, Hérode le Grand et Jésus', 'Gertoux, Herod the Great and Jesus'],
    [/^(moise et l exode|moses and the exodus)/, "Gertoux, Moïse et l'Exode", 'Gertoux, Moses and the Exodus'],
    [/^(le )?pharaon de l exode|^the pharaoh of the exodus/, "Gertoux, Le Pharaon de l'Exode", 'Gertoux, The Pharaoh of the Exodus'],
    [/^(chronologie egyptienne|egyptian chronology)/, 'Gertoux, Chronologie égyptienne', 'Gertoux, Egyptian Chronology'],
    [/^(datation de la chronologie biblique|dating the biblical chronology)/, 'Gertoux, Datation de la chronologie biblique', 'Gertoux, Dating the Biblical Chronology'],
    [/^(examen des anachronismes|examination of anachronisms)/, 'Gertoux, Examen des anachronismes', 'Gertoux, Examination of Anachronisms'],
    [/^(la reine esther|queen esther)/, 'Gertoux, La reine Esther, épouse de Xerxès', 'Gertoux, Queen Esther, Wife of Xerxes'],
    [/^(noe et le deluge|noah and the deluge)/, 'Gertoux, Noé et le Déluge', 'Gertoux, Noah and the Deluge'],
    [/^(datation de la chute de babylone|dating the fall of babylon)/, "Gertoux, Datation de la chute de Babylone et d'Ur", 'Gertoux, Dating the Fall of Babylon and Ur'],
    [/^(nimrod a t il|did nimrod)/, 'Gertoux, Nimrod a-t-il construit la tour de Babel ?', 'Gertoux, Did Nimrod Build the Tower of Babel?'],
    [/^(les )?rois david et salomon|^kings david and solomon/, 'Gertoux, Les rois David et Salomon', 'Gertoux, Kings David and Solomon'],
    [/^(jonas contre|jonah vs)/, 'Gertoux, Jonas contre le roi de Ninive', 'Gertoux, Jonah vs King of Nineveh'],
    [/^sarah (epouse|femme|wife)/, "Gertoux, Sarah, épouse d'Abraham", 'Gertoux, Sarah, Wife of Abraham'],
    [/^(datation des cinq livres|dating the five books)/, 'Gertoux, Datation des cinq livres de Moïse', 'Gertoux, Dating the Five Books of Moses'],
    [/^(le regne d akhenaton|the akhenaten)/, "Gertoux, Le règne d'Akhénaton", "Gertoux, Akhenaten's Reign"],
    [/^(reunion|rencontre) au sommet|^summit meeting/, 'Gertoux, Rencontre au sommet entre Esther et Thémistocle', 'Gertoux, Summit Meeting between Esther and Themistocles'],
    [/^(une datation claire|a clear dating)/, 'Gertoux, Une datation claire des âges sombres', 'Gertoux, A Clear Dating of Dark Ages'],
    [/^(les chronologies assyriennes|assyrian and biblical)/, 'Gertoux, Les chronologies assyriennes et bibliques', 'Gertoux, Assyrian and Biblical Chronologies'],
    [/^(une datation du deluge|a dating of the deluge)/, 'Gertoux, Une datation du Déluge', 'Gertoux, A Dating of the Deluge'],
    [/^(les royaumes de david|david and solomon s)/, 'Gertoux, Les royaumes de David et Salomon', "Gertoux, David and Solomon's Kingdoms"],
    [/^(datation de la campagne de sennacherib|dating the sennacherib)/, 'Gertoux, Datation de la campagne de Sennachérib', "Gertoux, Dating Sennacherib's Campaign"],
    [/^(datation de la campagne de shoshenq|dating the shoshenq)/, 'Gertoux, Datation de la campagne de Shoshenq', "Gertoux, Dating Shoshenq's Campaign"],
    [/^(datation de la fondation de carthage|dating (of )?the foundation of carthage)/, 'Gertoux, Datation de la fondation de Carthage', 'Gertoux, Dating the Foundation of Carthage'],
    [/^ugbaru/, 'Gertoux, Ugbaru est Darius le Mède', 'Gertoux, Ugbaru is Darius the Mede'],
    [/^(chronologie mesopotamienne|mesopotamian chronology)/, 'Gertoux, Chronologie mésopotamienne', 'Gertoux, Mesopotamian Chronology'],
    [/^(la guerre de troie|the trojan war)/, 'Gertoux, La guerre de Troie', 'Gertoux, The Trojan War'],
    [/^(chronologie absolue des mondes|absolute chronology of the ancient)/, 'Gertoux, Chronologie absolue des mondes anciens', 'Gertoux, Absolute Chronology of the Ancient Worlds'],
    [/^(datation des deux recensements|dating the two censuses)/, 'Gertoux, Datation des deux recensements de Quirinius', 'Gertoux, Dating the Two Censuses of Quirinius'],
    [/^(le livre d esther|the book of esther)/, "Gertoux, Le livre d'Esther", 'Gertoux, The Book of Esther'],
    [/^(le livre de job|the book of job)/, 'Gertoux, Le livre de Job', 'Gertoux, The Book of Job'],
    [/^(la reponse de job|job s answer)/, 'Gertoux, La réponse de Job', "Gertoux, Job's Answer"]
  ];

  let catFilter = 'all';
  const noteState = {}; // uid -> { open, orig }: kept when the list is drawn again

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

  // The original stores "1 Jan" when only the year is known, so that day is not shown.
  function isYearOnly(d) {
    return (d.month || 1) === 1 && (d.day || 1) === 1;
  }

  function fmtDayMonth(d, exact = false) {
    if (!d || (!exact && isYearOnly(d))) return '';
    const arr = LANG === 'fr' ? MONTHS_FR : MONTHS_EN;
    const m = arr[Math.max(0, Math.min(11, (d.month || 1) - 1))];
    return `${d.day || 1} ${m}`;
  }

  function fmtFullDate(d) {
    if (!d) return '';
    return `${fmtDayMonth(d)} ${fmtYear(d.year)}`.trim();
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

  function normText(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  const RE_AUTHOR_ONLY = /^(by |par |de )?gerard gertoux$/;

  // Reads one source starting at lines[i]. Returns null when the line is ordinary text.
  function readSource(lines, i) {
    const line = lines[i].trim();
    if (!line || line.length > 480) return null;
    const n = normText(line);
    const lab = (fr, en) => (LANG === 'fr' ? fr : en);
    const url = (line.match(/https?:\/\/\S+/) || [''])[0];
    const nextIdx = () => { let j = i + 1; while (j < lines.length && !lines[j].trim()) j++; return j; };

    const wiki = line.match(/^(?:Wikipedia contributors|Contributeurs de Wikip[ée]dia)\.\s*\([^)]*\)\.\s*(.+?)\.\s+(?:In|Dans)\s+Wikip/);
    if (wiki) return { label: lab('Wikipédia', 'Wikipedia') + ', ' + wiki[1], full: line, url, end: i + 1 };

    if (/^(creation and catastrophe chronology|chronologie de la creation et des catastrophes)$/.test(n)) {
      const j = nextIdx();
      const two = j < lines.length && /setterfield/i.test(lines[j]) && lines[j].length < 60;
      return { label: lab('Setterfield, Chronologie de la création et des catastrophes', 'Setterfield, Creation and Catastrophe Chronology'), full: two ? line + ', ' + lines[j].trim() : line, end: two ? j + 1 : i + 1 };
    }
    if (/^(yet another eclipse for herod|encore une autre eclipse pour herode)\b.*pratt$/.test(n)) {
      const j = nextIdx();
      const two = j < lines.length && /planetarian/i.test(lines[j]) && lines[j].length < 120;
      return { label: lab('Pratt, Encore une autre éclipse pour Hérode', 'Pratt, Yet Another Eclipse for Herod'), full: two ? line + ' ' + lines[j].trim() : line, end: two ? j + 1 : i + 1 };
    }
    if (/^wires? clim change/.test(n)) {
      let j = i + 1;
      const extra = [line];
      while (j < lines.length && j < i + 8 && /^(drought|3200|mediterranean a review|david kaniewski|secheresse|il y a 3200|mediterranee|$)/.test(normText(lines[j]))) {
        if (lines[j].trim()) extra.push(lines[j].trim());
        j++;
      }
      return { label: lab('Kaniewski et al., Sécheresse et effondrement sociétal', 'Kaniewski et al., Drought and Societal Collapse'), full: extra.join(' '), end: j };
    }
    if (n.length < 80 && /brownonne/.test(n) && /(stela|stele)/.test(n)) return { label: lab('Brownonne, La stèle de Mérenptah', 'Brownonne, The Merneptah Stela'), full: line, end: i + 1 };
    if (n.length < 80 && /gedge/.test(n) && /(atonement|expiations)/.test(n)) return { label: lab("Gedge, L'horloge des expiations", 'Gedge, The Atonement Clock'), full: line, end: i + 1 };
    if (n.length < 90 && /versebyverseministry org/.test(n) && /armstrong/.test(n)) return { label: 'Stephen Armstrong, Verse by Verse Ministry', full: line, url, end: i + 1 };

    // Gérard Gertoux: "Title by Gertoux", "Gertoux, Gérard (2015). Title", or title and author on two lines
    if (RE_AUTHOR_ONLY.test(n)) return { label: 'Gérard Gertoux', full: line, end: i + 1 };
    const named = n.replace(/^(gertoux gerard|gerard gertoux)( 2015)? /, '').replace(/ (by|par|de|bu) gerard gertoux$/, '');
    const hasAuthor = named !== n;
    const work = WORKS.find(([re]) => re.test(named));
    if (hasAuthor && named.length <= 190) {
      return { label: work ? lab(work[1], work[2]) : 'Gertoux, ' + line.replace(/^(Gertoux, G[ée]rard|G[ée]rard Gertoux)\s*(\(2015\))?\.?\s*/i, '').replace(/,?\s+(by|par|de|bu)\s+G[ée]rard\s+Gertoux[\s.:]*$/i, ''), full: line, end: i + 1 };
    }
    if (work && named.length <= 130) {
      const j = nextIdx();
      if (j < lines.length && RE_AUTHOR_ONLY.test(normText(lines[j]))) return { label: lab(work[1], work[2]), full: line + ', ' + lines[j].trim(), end: j + 1 };
      if (/(preuves|evidence|enquete|investigation)( \w+){0,4}$/.test(named)) return { label: lab(work[1], work[2]), full: line, end: i + 1 };
    }
    return null;
  }

  // Splits a note into text, sources and separators, in their original order.
  function parseNote(text) {
    const lines = text.replace(/_{3,}/g, '\n___\n').split('\n');
    const blocks = [];
    let buf = [];
    const flush = () => {
      const s = buf.join('\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+|\s+$/g, '');
      if (s) blocks.push({ type: 'text', text: s });
      buf = [];
    };
    for (let i = 0; i < lines.length;) {
      if (lines[i].trim() === '___') {
        flush();
        if (blocks.length && blocks[blocks.length - 1].type !== 'sep') blocks.push({ type: 'sep' });
        i++;
        continue;
      }
      const src = readSource(lines, i);
      if (src) {
        flush();
        blocks.push({ type: 'source', ...src });
        i = src.end;
      } else {
        buf.push(lines[i]);
        i++;
      }
    }
    flush();
    while (blocks.length && blocks[blocks.length - 1].type === 'sep') blocks.pop();
    const sources = [];
    blocks.forEach((b) => {
      if (b.type === 'source' && !sources.some(s => s.label === b.label)) sources.push(b);
    });
    // "Gérard Gertoux" alone adds nothing when one of his works is already listed
    const useful = sources.filter(s => s.label !== 'Gérard Gertoux' || !sources.some(o => o.label.startsWith('Gertoux,')));
    return { blocks, sources: useful, plain: blocks.filter(b => b.type === 'text').map(b => b.text).join('\n') };
  }

  function sourceHtml(s) {
    const tip = escHtml(s.full);
    return s.url
      ? `<a href="${escHtml(s.url)}" target="_blank" rel="noopener noreferrer" title="${tip}">${escHtml(s.label)}</a>`
      : `<span title="${tip}">${escHtml(s.label)}</span>`;
  }

  function sourcesRowHtml(note) {
    if (!note.sources.length) return '';
    return `<div class="vt-sources"><b>${escHtml(I18N[LANG].sources)}</b> ${note.sources.map(sourceHtml).join('<i>·</i>')}</div>`;
  }

  function fullNoteHtml(note) {
    // Several passages: say which source each one comes from. A single passage: the "Sources" line is enough.
    const inline = note.sources.length > 1 && note.blocks.filter(b => b.type === 'text').length > 1;
    const shown = inline ? note.blocks : note.blocks.filter(b => b.type !== 'source');
    const blocks = shown.filter((b, i) => b.type !== 'sep' || (i > 0 && i < shown.length - 1 && shown[i + 1].type !== 'sep'));
    return blocks.map((b) => {
      if (b.type === 'text') return `<div class="vt-note-text">${linkify(b.text)}</div>`;
      if (b.type === 'sep') return '<hr class="vt-note-sep" />';
      return `<div class="vt-note-src">${sourceHtml(b)}</div>`;
    }).join('');
  }

  const NOTE_LIMIT = 260;

  function excerptText(plain) {
    const flat = plain.replace(/\s+/g, ' ');
    const q = $('searchInput').value.trim().toLowerCase();
    const at = q ? flat.toLowerCase().indexOf(q) : -1;
    const from = at > 180 ? flat.lastIndexOf(' ', at - 70) + 1 : 0;
    return (from ? '… ' : '') + flat.slice(from, from + 460);
  }

  function noteInnerHtml(it) {
    const t = I18N[LANG];
    const st = noteState[it.uid] || {};
    const hasFr = LANG === 'fr' && TR_FR.descriptions && TR_FR.descriptions[(it.description || '').trim()];
    const note = parseNote(trDesc(it.description, !!st.orig));
    const isLong = note.plain.length > NOTE_LIMIT || note.plain.split('\n').length > 5;
    const body = !note.plain ? ''
      : isLong && !st.open ? `<div class="vt-item-desc vt-excerpt" data-expand="${it.uid}">${escHtml(excerptText(note.plain))}</div>`
      : `<div class="vt-item-desc">${fullNoteHtml(note)}</div>`;
    const btns = (isLong ? `<button type="button" class="vt-expand-btn" data-expand="${it.uid}" aria-expanded="${st.open ? 'true' : 'false'}">${escHtml(st.open ? t.collapseNote : t.showFullNote)}</button>` : '')
      + (hasFr ? `<button type="button" class="vt-orig-btn" data-toggle-orig="${it.uid}">${escHtml(st.orig ? t.showFrench : t.showOriginalEn)}</button>` : '');
    return body + sourcesRowHtml(note) + (btns ? `<div class="vt-note-btns">${btns}</div>` : '');
  }

  function redrawNote(uid) {
    const el = document.getElementById('note-' + uid);
    const it = DATA.items.find(i => i.uid === uid);
    if (el && it) el.innerHTML = noteInnerHtml(it);
  }

  // ---------- Address bar: chosen view, language, category and open item ----------
  let urlItem = '';

  function buildUrl(item) {
    const u = new URL(window.location.href);
    const set = (k, v) => { if (v) u.searchParams.set(k, v); else u.searchParams.delete(k); };
    set('lang', LANG);
    set('view', item ? 'vertical' : currentView);
    set('cat', item || catFilter === 'all' ? '' : catFilter);
    set('item', item);
    u.hash = '';
    return u.toString();
  }

  function syncUrl() {
    const u = new URL(buildUrl(''));
    if (urlItem) u.searchParams.set('item', urlItem);
    try { history.replaceState(null, '', u); } catch (e) {}
  }

  async function copyItemLink(uid, btn) {
    const t = I18N[LANG];
    const link = buildUrl(uid);
    try {
      await navigator.clipboard.writeText(link);
      const label = btn.querySelector('span') || btn;
      label.textContent = t.linkCopied;
      btn.classList.add('done');
      setTimeout(() => { label.textContent = t.copyLink; btn.classList.remove('done'); }, 1800);
    } catch (e) {
      window.prompt(t.copyPrompt, link);
    }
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
    document.title = `${t.siteTitle} – AJ Koehler`;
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

    const curGroup = $('groupFilter').value || 'all';
    const gOpts = [`<option value="all">${escHtml(t.allGroupsOpt(DATA.groups.length))}</option>`];
    DATA.groups.forEach((g) => {
      const label = `${trGroupPath(g.path).join(' › ')} (${g.childCount})`;
      gOpts.push(`<option value="${g.id}">${escHtml(label)}</option>`);
    });
    $('groupFilter').innerHTML = gOpts.join('');
    $('groupFilter').value = curGroup;

    // Colour legend, also used as the category filter
    $('legendStrip').setAttribute('aria-label', t.legendLabel);
    $('legendStrip').innerHTML = t.legendPills.map(([cat, label]) =>
      `<button type="button" class="legend-pill" data-cat="${cat}"><i class="lg-${cat}" style="background:${LEGEND_COLORS[cat]}"></i>${escHtml(label)}</button>`
    ).join('');
    $('toggleExtraFiltersBtn').title = t.moreFilters;
    $('toggleExtraFiltersBtn').setAttribute('aria-label', t.moreFilters);
    $('modalShareBtn').textContent = t.copyLink;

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
    updateActiveEra();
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

    const params = new URLSearchParams(window.location.search);
    DATA.items.forEach((it) => { it.category = categoryOf(it); });
    if (LEGEND_COLORS[params.get('cat')]) catFilter = params.get('cat');
    const wantedItem = params.get('item') || '';
    if (DATA.items.some(i => i.uid === wantedItem)) urlItem = wantedItem;

    bindEvents();
    applyLanguageUI();
    if (urlItem) {
      noteState[urlItem] = { open: true };
      redrawNote(urlItem);
      jumpToItemUid(urlItem);
    } else if (params.get('view') === 'horizontal') {
      switchView('horizontal');
    }
    updateActiveEra();
  }

  function applyFilters() {
    const t = I18N[LANG];
    const q = $('searchInput').value.trim().toLowerCase();
    const typeF = $('typeFilter').value || 'all';
    const catF = catFilter;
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

    document.querySelectorAll('.legend-pill').forEach((p) => {
      const on = p.dataset.cat === catFilter;
      p.classList.toggle('active', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $('legendStrip').classList.toggle('filtering', catFilter !== 'all');
    if (urlItem && !filteredItems.some(i => i.uid === urlItem)) urlItem = '';
    syncUrl();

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
      return `<a class="vt-file-chip" href="${escHtml(src)}" target="_blank" rel="noopener"><span class="vt-file-badge">${ext}</span><span>${escHtml(m.name)}</span>${sz ? `<span style="opacity:.65;white-space:nowrap">(${sz})</span>` : ''}</a>`;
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
    const gPath = trGroupPath(it.groupPath);
    const groupPill = gPath.length
      ? `<button type="button" class="vt-group-pill" data-group-id="${it.groupId || ''}">${escHtml(gPath.join(' › '))}</button>`
      : '';
    const startYearStr = it.start ? fmtYear(it.start.year) : '—';
    const startDmStr = it.start ? fmtDayMonth(it.start) : '';
    const exactDate = it.start ? `${fmtDayMonth(it.start, true)} ${fmtYear(it.start.year)}` : '';
    const endFullStr = it.end ? fmtFullDate(it.end) : '';
    const durStr = fmtDuration(it.start, it.end);

    return `
      <article class="vt-row vt-row-${it.kind}" id="item-${it.uid}" data-idx="${idx}" style="--item-color: ${escHtml(color)}">
        <div class="vt-date-col">
          <div class="vt-date-top" title="${escHtml(exactDate)}">
            <div class="vt-year">${escHtml(startYearStr)}</div>
            ${startDmStr ? `<div class="vt-daymonth">${escHtml(startDmStr)}</div>` : ''}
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
            <button type="button" class="vt-share-btn" data-share="${it.uid}" title="${escHtml(t.copyLink)}"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1.6-1.6a3 3 0 014.3 4.3L11.3 8.8M9 11.5l-1.6 1.6a3 3 0 01-4.3-4.3L4.7 7.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span>${escHtml(t.copyLink)}</span></button>
          </div>
          <h3 class="vt-item-title" data-open-idx="${idx}">${escHtml(title)}</h3>
          ${(it.description || '').trim() ? `<div id="note-${it.uid}">${noteInnerHtml(it)}</div>` : ''}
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
    const t = I18N[LANG];
    const pos = new Map(DATA.items.map((it, i) => [it.uid, i]));
    ERAS.forEach((e) => { e.idx = pos.get(e.uid); e.year = DATA.items[e.idx].start.year; });
    $('eraRail').innerHTML = ERAS.map((e, i) =>
      `<button type="button" class="vt-era-btn" data-era="${i}" title="${escHtml(fmtYear(e.year))}">${escHtml(e[LANG])}</button>`
    ).join('');
    $('eraSelect').setAttribute('aria-label', t.eraMenuLabel);
    $('eraSelect').innerHTML = `<option value="" disabled hidden>${escHtml(t.eraMenuLabel)}</option>` + ERAS.map((e, i) =>
      `<option value="${i}">${escHtml(e[LANG])} (${escHtml(fmtYear(e.year))})</option>`
    ).join('');
    $('eraSelect').value = '';
    itemPos = pos;
  }

  let itemPos = new Map();

  function jumpToEra(i) {
    const era = ERAS[i];
    // Stay inside the current filters: go to the first matching item of that era, or of a later one
    const target = filteredItems.find(it => itemPos.get(it.uid) >= era.idx) || filteredItems[filteredItems.length - 1];
    if (currentView === 'horizontal') {
      const next = ERAS[i + 1];
      htState.viewStart = era.year;
      htState.viewEnd = Math.max(era.year + 20, next ? next.year : 3100);
      drawHorizontal();
      setActiveEra(i);
    } else if (target) {
      jumpToItemUid(target.uid, 'start');
    }
  }

  function setActiveEra(i) {
    document.querySelectorAll('.vt-era-btn').forEach((b, n) => {
      b.classList.toggle('active', n === i);
      if (n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    $('eraSelect').value = i >= 0 ? String(i) : '';
  }

  function stickyHeight() {
    const tb = $('top');
    return Math.max(0, tb.getBoundingClientRect().bottom);
  }

  // Marks the era being read
  function updateActiveEra() {
    if (currentView !== 'vertical' || !DATA) return;
    const line = stickyHeight() + 60;
    const rows = $('vtList').children;
    let lo = 0, hi = rows.length - 1, found = null;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (rows[mid].getBoundingClientRect().top <= line) { found = rows[mid]; lo = mid + 1; } else hi = mid - 1;
    }
    const row = found || rows[0];
    if (!row || !row.id.startsWith('item-')) return;
    const p = itemPos.get(row.id.slice(5));
    let i = 0;
    ERAS.forEach((e, n) => { if (e.idx <= p) i = n; });
    setActiveEra(i);
  }

  function jumpToItemUid(uid, block = 'center') {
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
    const el = document.getElementById('item-' + uid);
    if (!el) return;
    const place = () => {
      const r = el.getBoundingClientRect();
      const top = stickyHeight();
      const room = window.innerHeight - top;
      const offset = block === 'start' || r.height > room ? 14 : (room - r.height) / 2;
      window.scrollTo({ top: window.scrollY + r.top - top - offset, behavior: 'instant' });
    };
    place();
    // Pictures loading above can push the item away: put it back, unless the reader has moved
    let moved = false;
    const stop = () => { moved = true; };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, stop, { once: true, passive: true }));
    [120, 400, 1000, 2000].forEach(ms => setTimeout(() => { if (!moved && el.isConnected) place(); }, ms));
    el.classList.add('vt-row-flash');
    setTimeout(() => el.classList.remove('vt-row-flash'), 2600);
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

    const note = parseNote(trDesc(it.description, modalShowOriginal));
    $('modalBody').innerHTML = note.blocks.length ? fullNoteHtml(note) + sourcesRowHtml(note) : `<em style="opacity:.6">${escHtml(t.noNotes)}</em>`;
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
    urlItem = it.uid;
    syncUrl();
  }

  function closeDetailModal() {
    if ($('detailModal').classList.contains('hidden')) return;
    $('detailModal').classList.add('hidden');
    urlItem = '';
    syncUrl();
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
    $('btnViewVertical').setAttribute('aria-selected', String(view === 'vertical'));
    $('btnViewHorizontal').setAttribute('aria-selected', String(view === 'horizontal'));
    if (view === 'horizontal') urlItem = '';
    syncUrl();
    if (view === 'horizontal') requestAnimationFrame(() => drawHorizontal());
    else updateActiveEra();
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

    const rawStep = span / Math.min(10, Math.max(3, W / 105));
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
    catFilter = 'all';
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
    ['typeFilter', 'groupFilter', 'onlyNotesChk', 'onlyMediaChk', 'onlyLinksChk', 'includeGroupsChk'].forEach(id => {
      $(id).addEventListener('change', applyFilters);
    });
    $('toggleExtraFiltersBtn').addEventListener('click', () => {
      $('extraFiltersBar').classList.toggle('hidden');
      $('top').classList.toggle('filters-open');
      $('toggleExtraFiltersBtn').classList.toggle('active');
    });
    $('resetAllFiltersBtn').addEventListener('click', resetAllFilters);
    $('legendStrip').addEventListener('click', (e) => {
      const pill = e.target.closest('.legend-pill');
      if (!pill) return;
      catFilter = catFilter === pill.dataset.cat ? 'all' : pill.dataset.cat;
      applyFilters();
      if (currentView === 'vertical') window.scrollTo({ top: 0, behavior: 'instant' });
      updateActiveEra();
    });
    $('eraSelect').addEventListener('change', () => {
      if ($('eraSelect').value !== '') jumpToEra(Number($('eraSelect').value));
    });

    let eraTick = false;
    window.addEventListener('scroll', () => {
      if (eraTick) return;
      eraTick = true;
      requestAnimationFrame(() => { eraTick = false; updateActiveEra(); });
    }, { passive: true });

    // The toolbar sticks just under the header, whatever the header's height
    const setHeaderH = () => document.documentElement.style.setProperty('--header-h', document.querySelector('.tg-header').offsetHeight + 'px');
    setHeaderH();
    window.addEventListener('resize', setHeaderH);
    // The toolbar can wrap on two or three lines: keep the era rail below it
    new ResizeObserver(() => document.documentElement.style.setProperty('--toolbar-h', $('top').offsetHeight + 'px')).observe($('top'));

    // The two views have very different heights: start the new one from its top
    const showView = (view) => {
      if (view === currentView) return;
      switchView(view);
      const top = $('top').offsetTop;
      window.scrollTo({ top: Math.min(window.scrollY, view === 'horizontal' ? $('horizontalViewContainer').getBoundingClientRect().top + window.scrollY - stickyHeight() : top), behavior: 'instant' });
    };
    $('btnViewVertical').addEventListener('click', () => showView('vertical'));
    $('btnViewHorizontal').addEventListener('click', () => showView('horizontal'));

    $('vtLoadMoreBtn').addEventListener('click', () => {
      visibleCount = Math.min(filteredItems.length, visibleCount + PAGE_STEP);
      renderVerticalList();
    });
    $('vtLoadAllBtn').addEventListener('click', () => {
      visibleCount = filteredItems.length;
      renderVerticalList();
    });

    $('vtList').addEventListener('click', (e) => {
      const expandBtn = e.target.closest('[data-expand]');
      if (expandBtn) {
        const uid = expandBtn.dataset.expand;
        const wasOpen = !!(noteState[uid] && noteState[uid].open);
        noteState[uid] = { ...noteState[uid], open: !wasOpen };
        redrawNote(uid);
        const row = document.getElementById('item-' + uid);
        if (wasOpen && row && row.getBoundingClientRect().top < stickyHeight()) {
          window.scrollTo({ top: window.scrollY + row.getBoundingClientRect().top - stickyHeight() - 14, behavior: 'instant' });
        }
        return;
      }
      const origBtn = e.target.closest('[data-toggle-orig]');
      if (origBtn) {
        const uid = origBtn.dataset.toggleOrig;
        noteState[uid] = { ...noteState[uid], orig: !(noteState[uid] && noteState[uid].orig) };
        redrawNote(uid);
        return;
      }
      const shareBtn = e.target.closest('[data-share]');
      if (shareBtn) {
        copyItemLink(shareBtn.dataset.share, shareBtn);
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
      if (btn) jumpToEra(Number(btn.dataset.era));
    });

    $('closeModalBtn').addEventListener('click', closeDetailModal);
    $('modalShareBtn').addEventListener('click', (e) => {
      const it = filteredItems[currentModalIdx];
      if (it) copyItemLink(it.uid, e.currentTarget);
    });
    $('modalOrigToggleBtn').addEventListener('click', () => {
      modalShowOriginal = !modalShowOriginal;
      openDetailModal(currentModalIdx, true);
    });
    $('detailModal').addEventListener('click', (e) => {
      if (e.target === $('detailModal')) closeDetailModal();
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
      closeDetailModal();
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
    const hitAt = (e) => {
      const rect = vp.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      return htState.hitBoxes.find(b => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h);
    };
    vp.addEventListener('pointerdown', (e) => {
      htState.dragging = true;
      htState.moved = false;
      htState.dragStartX = e.clientX;
      htState.dragStartView = htState.viewStart;
    });
    ['pointerup', 'pointercancel'].forEach(ev => window.addEventListener(ev, () => { htState.dragging = false; }));
    window.addEventListener('pointermove', (e) => {
      if (htState.dragging && currentView === 'horizontal') {
        const span = htState.viewEnd - htState.viewStart;
        const dx = e.clientX - htState.dragStartX;
        if (Math.abs(dx) > 4) htState.moved = true;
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
      const hit = hitAt(e);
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
    vp.addEventListener('click', (e) => {
      const hit = htState.moved ? null : hitAt(e);
      if (hit) openDetailModal(hit.idx);
    });

    window.addEventListener('resize', () => {
      if (currentView === 'horizontal') drawHorizontal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDetailModal();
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
