(function () {
  'use strict';

  const DATA = window.PORTAL_DEI_DATA;
  if (!DATA) return;

  // =========================================================================
  // UTILIDADES DE SEGURIDAD Y FORMATO
  // =========================================================================
  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHref(url) {
    const raw = String(url ?? '').trim();
    if (!raw) return '#';
    if (/^(javascript|data|vbscript):/i.test(raw)) return '#';
    return raw.replace(/ /g, '%20');
  }

  function normalizeText(str) {
    return String(str ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const ICONS = {
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    xlsx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>',
    link: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>',
    'users-check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    'chart-bar': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    graduation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path><path d="M22 10v6"></path></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
    trending: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>',
    'check-circle': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
    coins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"></path><path d="M5 21V7l7-4 7 4v14"></path><path d="M9 21v-6h6v6"></path><path d="M9 10h.01M15 10h.01"></path></svg>',
    'bar-chart-2': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>',
    org: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="5" rx="1"></rect><rect x="2" y="17" width="6" height="5" rx="1"></rect><rect x="16" y="17" width="6" height="5" rx="1"></rect><path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"></path></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"></rect><line x1="2" y1="20" x2="22" y2="20"></line></svg>',
    presentation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line><polygon points="10 7 15 10 10 13 10 7"></polygon></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>'
  };

  function trackEvent(eventName, params = {}) {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
    if (typeof window.clarity === 'function') {
      try {
        window.clarity('event', eventName);
      } catch (_) { /* ignore */ }
    }
  }

  function docPillHTML(doc, { isLatest = false, customLabel = null, withQuickPreview = false, withDownload = false, previewScope = '' } = {}) {
    const isXlsx = doc.format === 'XLSX';
    const cls = [
      'doc-pill',
      isXlsx ? 'doc-pill--xlsx' : '',
      isLatest ? 'doc-pill--latest' : ''
    ].filter(Boolean).join(' ');
    const icon = isXlsx ? ICONS.xlsx : ICONS.pdf;
    const text = customLabel || doc.label.replace(/\s+/g, ' ').trim();
    if ((withQuickPreview && !isXlsx) || withDownload) {
      const safeUrl = escapeHTML(safeHref(doc.href));
      return `<div class="${cls} doc-pill--split">
        <span class="doc-pill-main" title="${escapeHTML(text)}">${icon}<span>${escapeHTML(text)}</span></span>
        <span class="doc-pill-actions">
          ${withQuickPreview && !isXlsx ? `<button type="button" class="doc-pill-icon-btn" data-preview-pdf="${safeUrl}" data-preview-title="${escapeHTML(text)}" data-preview-scope="${escapeHTML(previewScope)}" title="Vista rápida" aria-label="Vista rápida de ${escapeHTML(text)}">${ICONS.eye}</button>` : ''}
          ${!isXlsx ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="doc-pill-icon-btn" title="Abrir en pestaña nueva" aria-label="Abrir ${escapeHTML(text)} en pestaña nueva">&#8599;</a>` : ''}
          ${withDownload ? `<a href="${safeUrl}" download class="doc-pill-icon-btn" title="Descargar ${escapeHTML(text)}" aria-label="Descargar ${escapeHTML(text)}">${ICONS.download}</a>` : ''}
        </span>
      </div>`;
    }
    return `<a href="${escapeHTML(safeHref(doc.href))}" target="_blank" rel="noopener noreferrer" class="${cls}" title="Abrir ${escapeHTML(text)} (${doc.format})">
      ${icon}
      <span>${escapeHTML(text)}</span>
    </a>`;
  }

  // Periodos within each year follow the institution's reporting calendar.
  // Years remain newest first; periods inside a year are chronological.
  function periodOrder(label) {
    const text = normalizeText(label);
    if (/ene\.?\s*[-–]\s*mar/.test(text)) return 1;
    if (/abr\.?\s*[-–]\s*jun/.test(text)) return 2;
    if (/jul\.?\s*[-–]\s*sep/.test(text)) return 3;
    if (/oct\.?\s*[-–]\s*nov/.test(text)) return 4;
    if (/ene\.?\s*[-–]\s*jun/.test(text)) return 1;
    if (/ago\.?\s*[-–]\s*dic/.test(text)) return 2;
    return 99;
  }

  function orderPeriods(items, getLabel = item => item.label || '') {
    return items.map((item, index) => ({ item, index, year: Number((getLabel(item).match(/(?:19|20)\d{2}/) || [])[0]) || 0, period: periodOrder(getLabel(item)) }))
      .sort((a, b) => (b.year - a.year) || (a.period - b.period) || (a.index - b.index))
      .map(entry => entry.item);
  }

  function groupDocsByYear(docs) {
    const map = new Map();
    docs.forEach(d => {
      const y = d.year || 'Otros';
      if (!map.has(y)) map.set(y, []);
      map.get(y).push(d);
    });
    return Array.from(map.entries())
      .sort(([a], [b]) => (Number(b) || 0) - (Number(a) || 0))
      .map(([year, list]) => [year, orderPeriods(list, doc => doc.quarter || doc.label)]);
  }

  // =========================================================================
  // 1. ÍNDICE DE BÚSQUEDA GLOBAL (100% DEL ACERVO)
  // =========================================================================
  const SEARCH_INDEX = [];

  function registerSearchItem(item) {
    SEARCH_INDEX.push({
      ...item,
      searchBlob: normalizeText(`${item.category} ${item.title} ${item.scope || ''} ${item.period || ''} ${item.format || ''} ${item.keywords || ''}`)
    });
  }

  DATA.informesTrimestrales.forEach(amb => {
    amb.docs.forEach(d => {
      registerSearchItem({
        category: 'Informes Trimestrales',
        moduleKey: 'trimestrales',
        title: `Informe Trimestral — ${amb.ambito}`,
        scope: amb.ambito,
        period: d.label.replace(/\s+/g, ' ').trim(),
        href: d.href,
        format: d.format,
        keywords: amb.isInstitucional ? 'institucional trimestral' : 'centro academico trimestral'
      });
    });
  });

  DATA.reportesEducativos.forEach(rep => {
    if (rep.hasSubgroups) {
      rep.subgroups.forEach(sg => {
        sg.docs.forEach(d => {
          registerSearchItem({
            category: 'Reportes Educativos',
            moduleKey: 'reportes',
            title: `${rep.title} — ${sg.name}`,
            scope: sg.name,
            period: d.label.replace(/\s+/g, ' ').trim(),
            href: d.href,
            format: d.format,
            keywords: rep.groupLabel
          });
        });
      });
    } else {
      rep.docs.forEach(d => {
        registerSearchItem({
          category: 'Reportes Educativos',
          moduleKey: 'reportes',
          title: rep.title,
          scope: 'Institucional',
          period: d.label.replace(/\s+/g, ' ').trim(),
          href: d.href,
          format: d.format,
          keywords: rep.groupLabel
        });
      });
    }
  });

  const NSE_PRESENTATIONS = [
    {
      id: 'nse-amai',
      title: 'NSE Regla AMAI 2015-2025',
      tag: 'Impacto NSE en Eficiencia Terminal • Documento 1 de 3',
      subtitle: 'Estudio de Nivel Socioeconómico que analiza las cohortes 2015–2025.',
      localPath: 'dei/assets/doc/NSE y Eficiencia/NSE UAA REGLA AMAI - larga.pdf'
    },
    {
      id: 'nse-ml',
      title: 'Modelo ML: NSE y Eficiencia Terminal',
      tag: 'Impacto NSE en Eficiencia Terminal • Documento 2 de 3',
      subtitle: 'Modelo de Machine Learning para entender la relación entre NSE y su impacto en la eficiencia terminal.',
      localPath: 'dei/assets/doc/NSE y Eficiencia/ML - NSE Y EFICIENCIA TERMINAL v3.pdf'
    },
    {
      id: 'et-factores',
      title: 'Exploración de Factores Asociados a la Eficiencia Terminal',
      tag: 'Impacto NSE en Eficiencia Terminal • Documento 3 de 3',
      subtitle: 'Estudio inicial para determinar si los factores asociados a la eficiencia terminal son determinantes o no.',
      localPath: 'dei/assets/doc/NSE y Eficiencia/NSE HIGHLIGHTS - larga.pdf'
    }
  ];

  NSE_PRESENTATIONS.forEach(pres => {
    registerSearchItem({
      category: 'Estudios Especiales',
      moduleKey: 'estudios',
      slug: 'impacto-nse-et',
      title: `Impacto NSE en Eficiencia Terminal — ${pres.title}`,
      scope: 'Proyecto de Investigación',
      period: 'Estudio PDF',
      href: pres.localPath,
      format: 'PDF',
      keywords: `nivel socioeconomico amai ml machine learning eficiencia terminal factores determinantes pdf ${pres.title}`
    });
  });

  DATA.estudiosEspeciales.forEach(est => {
    est.entries.forEach(entry => {
      entry.files.forEach(f => {
        const periodLabel = entry.files.length > 1 ? `${entry.period} (${f.label})` : entry.period;
        registerSearchItem({
          category: 'Estudios Especiales',
          moduleKey: 'estudios',
          title: est.displayTitle,
          scope: 'Institucional',
          period: periodLabel,
          href: f.href,
          format: f.format,
          keywords: `${est.originalTitle} ${f.format === 'XLSX' ? 'excel hoja de calculo xlsx' : 'pdf'}`
        });
      });
    });
  });

  DATA.publicaciones.forEach(pub => {
    registerSearchItem({
      category: 'Publicaciones',
      moduleKey: 'publicaciones',
      title: pub.label,
      scope: 'Institucional',
      period: `Edición ${pub.year}`,
      href: pub.href,
      format: pub.format,
      keywords: 'folleto bolsillo anuario resumen'
    });
  });

  registerSearchItem({
    category: 'Organigrama',
    moduleKey: 'organigrama',
    title: DATA.organigrama.titulo,
    scope: 'DEI • DGPD',
    period: `Código ${DATA.organigrama.codigo}`,
    href: DATA.organigrama.pdfHref,
    format: 'PDF',
    keywords: 'organigrama estructura organizacional departamento estadistica'
  });

  DATA.plataformas.forEach(plat => {
    registerSearchItem({
      category: 'Sistemas Institucionales',
      moduleKey: 'siiat',
      title: plat.title,
      scope: plat.tag,
      period: plat.subtitle,
      href: plat.href,
      format: 'WEB',
      keywords: 'sistema plataforma tablero interactivo alerta temprana siiat uaa en numeros dashboard eficiencia terminal'
    });
  });

  const TOTAL_OFFICIAL_DOCS = SEARCH_INDEX.filter(i => i.format !== 'WEB' && i.href !== DATA.organigrama.pdfHref).length;

  function quickActionsHTML({ href, title, scope = '', format = 'PDF' }) {
    const safeUrl = escapeHTML(safeHref(href));
    const safeTitle = escapeHTML(title);
    const isPdf = format === 'PDF';
    const isDownloadable = format === 'PDF' || format === 'XLSX';
    return `<span class="doc-pill-actions">
      ${isPdf ? `<button type="button" class="doc-pill-icon-btn" data-preview-pdf="${safeUrl}" data-preview-title="${safeTitle}" data-preview-scope="${escapeHTML(scope)}" title="Ver documento" aria-label="Ver ${safeTitle}">${ICONS.eye}</button>` : ''}
      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="doc-pill-icon-btn" title="Abrir en otra ventana" aria-label="Abrir ${safeTitle} en otra ventana">&#8599;</a>
      ${isDownloadable ? `<a href="${safeUrl}" download class="doc-pill-icon-btn" title="Descargar" aria-label="Descargar ${safeTitle}">${ICONS.download}</a>` : ''}
    </span>`;
  }

  function renderSearchResultsHTML(rawQuery, limit = 48) {
    const q = normalizeText(rawQuery);
    if (!q) return { count: 0, html: '' };
    const tokens = q.split(' ').filter(Boolean);
    const matches = orderPeriods(SEARCH_INDEX.filter(item => tokens.every(t => item.searchBlob.includes(t))), item => `${item.title} ${item.period}`);
    if (matches.length === 0) {
      return {
        count: 0,
        html: `<div class="metric-subtext" style="grid-column: 1 / -1; padding: 12px 4px;">No se encontraron documentos para "<strong>${escapeHTML(rawQuery)}</strong>". Prueba con términos como <em>Matrícula</em>, <em>Salud</em>, <em>Excel</em> o <em>2026</em>.</div>`
      };
    }
    const html = matches.slice(0, limit).map(item => {
      const badgeClass = item.format === 'XLSX'
        ? 'doc-format-badge doc-format-badge--xlsx'
        : 'doc-format-badge doc-format-badge--pdf';
      return `
        <div class="search-result-item">
          <div style="min-width: 0; flex: 1;">
            <div class="search-result-cat">${escapeHTML(item.category)}</div>
            <div class="search-result-title">${escapeHTML(item.title)}</div>
            <div class="search-result-period">${escapeHTML(item.period)}</div>
          </div>
          <div class="search-result-aside">
            <span class="${badgeClass}">${escapeHTML(item.format)}</span>
            ${quickActionsHTML({ href: item.href, title: `${item.title} — ${item.period}`, scope: item.category, format: item.format })}
          </div>
        </div>
      `;
    }).join('');
    return { count: matches.length, html };
  }

  // =========================================================================
  // 2. ESTADO Y NAVEGACIÓN DEL ESCENARIO DERECHO (MASTER-DETAIL)
  // =========================================================================
  let activeView = 'inicio';
  let activeExternalSystem = '';
  let currentTrimYear = 'todos';
  let currentRepGroup = 'todos';
  const stageEl = document.getElementById('detailStage');

  const STATISTICAL_MODULES = new Set(['inicio', 'trimestrales', 'reportes', 'estudios', 'publicaciones', 'siiat']);

  let activeSystemItem = 'siiat';

  function updateNavHighlight(view) {
    // Actualizar botones de módulos en la barra izquierda
    document.querySelectorAll('.module-nav-btn').forEach(btn => {
      // Solo un bloque puede verse seleccionado a la vez
      const mod = btn.getAttribute('data-module');
      const sysId = btn.getAttribute('data-system-id');
      const isMatch = !btn.dataset.system && mod === view && (!sysId || sysId === activeSystemItem);
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    // Actualizar pestañas superiores (Inicio | Nosotros | Organigrama | Contacto)
    document.querySelectorAll('.top-inst-btn').forEach(btn => {
      const topKey = btn.getAttribute('data-top-view');
      const isMatch = (topKey === 'estadisticas' && STATISTICAL_MODULES.has(view)) || topKey === view;
      btn.classList.toggle('is-active', isMatch);
    });
  }

  function animateCountersIn(container) {
    container.querySelectorAll('.counter').forEach(el => {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      const duration = 950;
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(easeOut * target).toLocaleString('es-MX');
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString('es-MX');
      };
      requestAnimationFrame(tick);
    });
  }

  function bindTreeHeaders(container) {
    container.querySelectorAll('.center-tree-header').forEach(header => {
      header.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-toggle="true"]')) return;
        const group = header.closest('.center-tree-group');
        if (!group) return;
        const expanded = group.classList.toggle('is-expanded');
        header.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      });
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('[data-stop-toggle="true"]')) return;
          e.preventDefault();
          header.click();
        }
      });
    });
  }

  function bindStageCopyAnchor(container) {
    container.querySelectorAll('.block-anchor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const hash = btn.getAttribute('data-view-hash') || activeView;
        const url = `${window.location.origin}${window.location.pathname}#${hash}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            showCopyToast('Enlace del módulo copiado al portapapeles');
          });
        }
      });
    });
  }

  // =========================================================================
  // 3. VISTAS DEL PANEL DERECHO (ESTILO LIQUID DISPLAY DE UAA EN NÚMEROS)
  // =========================================================================

  // --- VISTA A: INICIO (HERO DINÁMICO + BUSCADOR + MÓDULOS + EDICIONES RECIENTES) ---
  function renderViewInicio() {
    const latestTrim = DATA.informesTrimestrales[0]?.docs[0];
    const latestOferta = DATA.reportesEducativos.find(r => r.slug === 'oferta-educativa')?.docs[0];
    const latestMat = DATA.reportesEducativos.find(r => r.slug === 'matricula-estudiantil')?.docs[0];
    const latestPlanta = DATA.estudiosEspeciales.find(e => e.slug === 'planta-fisica')?.entries[0];
    const latestFolleto = DATA.publicaciones[0];

    const quickRecent = [
      latestTrim && { cat: 'Informe Trimestral Institucional', label: latestTrim.label.replace(/\s+/g, ' '), href: latestTrim.href, format: 'PDF' },
      latestOferta && { cat: 'Oferta Educativa', label: latestOferta.label, href: latestOferta.href, format: 'PDF' },
      latestMat && { cat: 'Matrícula Estudiantil', label: latestMat.label.replace(/\s+/g, ' '), href: latestMat.href, format: 'PDF' },
      latestFolleto && { cat: 'Publicaciones', label: latestFolleto.label, href: latestFolleto.href, format: 'PDF' },
      latestPlanta && latestPlanta.files[0] && { cat: `Planta Física ${latestPlanta.period}`, label: `Base de datos Excel (${latestPlanta.period})`, href: latestPlanta.files[0].href, format: 'XLSX' }
    ].filter(Boolean);

    stageEl.innerHTML = `
      <div class="stage-view-animate home-dynamic">
        <section class="dynamic-hero" aria-labelledby="dynamicHomeTitle">
          <div class="dynamic-hero-copy">
            <div class="dynamic-eyebrow">
              <span class="dynamic-eyebrow-dot" aria-hidden="true"></span>
              Estadística Institucional · UAA
            </div>
            <h1 class="dynamic-title" id="dynamicHomeTitle">Datos que mueven<br><span>a la Universidad.</span></h1>
            <p class="dynamic-lead">
              Explora informes, reportes y estudios oficiales de la Universidad Autónoma de Aguascalientes en un solo lugar.
            </p>
            <div class="dynamic-search-hints">
              <span>Prueba con</span>
              <button type="button" data-home-query="Matrícula Estudiantil 2026">Matrícula 2026</button>
              <button type="button" data-home-query="Informe Trimestral Institucional 2026">Informes 2026</button>
              <button type="button" data-home-query="Planta Física Excel">Planta Física</button>
            </div>
          </div>
          <div class="dynamic-hero-visual">
            <div class="hero-visual-top">
              <span>Acervo institucional</span>
              <span>2005—2027</span>
            </div>
            <div class="hero-total">
              <div class="hero-metric-num counter" data-target="${TOTAL_OFFICIAL_DOCS}">0</div>
              <p>documentos oficiales disponibles</p>
            </div>
            <div class="hero-bars" aria-hidden="true">
              <span style="--bar:34%"></span>
              <span style="--bar:52%"></span>
              <span style="--bar:43%"></span>
              <span style="--bar:68%"></span>
              <span style="--bar:58%"></span>
              <span style="--bar:82%"></span>
              <span style="--bar:72%"></span>
              <span style="--bar:100%"></span>
            </div>
            <div class="hero-visual-foot">
              <span>Información para decidir</span>
            </div>
          </div>
        </section>

        <section class="home-lower-carousel" aria-roledescription="carousel" aria-labelledby="homeCarouselTitle">
          <div class="home-carousel-heading">
            <h2 id="homeCarouselTitle">Información relevante</h2>
          </div>
          <div class="home-carousel-viewport">
            <div class="home-carousel-track" id="homeCarouselTrack">

              <!-- Slide 1: Explora el acervo (primera tarjeta) -->
              <div class="home-carousel-slide" data-slide-index="0" aria-hidden="false">
                <section class="recent-panel home-carousel-card home-collections-slide" aria-labelledby="collectionsTitle">
                  <div class="recent-panel-header collections-header">
                    <div class="collections-header-copy">
                      <div class="dynamic-section-kicker collections-kicker">
                        <span>Explora el acervo</span>
                        <span class="collections-kicker-line" aria-hidden="true"></span>
                      </div>
                      <h2 id="collectionsTitle">¿Qué información necesitas?</h2>
                      <p class="collections-subtitle">Accede a informes, reportes, estudios y publicaciones institucionales.</p>
                    </div>
                    <div class="collections-header-right">
                      <svg class="collections-header-art" viewBox="0 0 110 72" fill="none" aria-hidden="true">
                        <rect x="10" y="12" width="38" height="48" rx="6" transform="rotate(-8 10 12)" fill="#ffffff" stroke="#c8d0e7" stroke-width="1.5"/>
                        <line x1="18" y1="23" x2="36" y2="20" stroke="#9aa6cb" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="19" y1="30" x2="33" y2="28" stroke="#c8d0e7" stroke-width="2" stroke-linecap="round"/>
                        <rect x="24" y="38" width="4" height="10" rx="1.5" fill="#9aa6cb"/>
                        <rect x="31" y="35" width="4" height="13" rx="1.5" fill="#7f8cb8"/>
                        <rect x="44" y="8" width="44" height="54" rx="7" fill="#ffffff" stroke="#b0b2d2" stroke-width="1.6"/>
                        <line x1="53" y1="19" x2="77" y2="19" stroke="#163072" stroke-width="2.8" stroke-linecap="round"/>
                        <line x1="53" y1="26" x2="71" y2="26" stroke="#c8d0e7" stroke-width="2.2" stroke-linecap="round"/>
                        <rect x="53" y="42" width="5" height="12" rx="1.5" fill="#b0b2d2"/>
                        <rect x="61" y="37" width="5" height="17" rx="1.5" fill="#8b90bd"/>
                        <rect x="69" y="33" width="5" height="21" rx="1.5" fill="#156082"/>
                        <circle cx="77" cy="46" r="13" fill="rgba(255,255,255,0.65)" stroke="#163072" stroke-width="2.6"/>
                        <line x1="86.5" y1="55.5" x2="96" y2="65" stroke="#163072" stroke-width="3.4" stroke-linecap="round"/>
                      </svg>
                      <span class="collections-count-pill">4 colecciones</span>
                    </div>
                  </div>
                  <div class="overview-modules-grid">
                    <button type="button" class="card-mini-btn" data-goto-module="trimestrales">
                      <div class="mini-top-row">
                        <span class="icon-box mini-icon-badge" aria-hidden="true">${ICONS.activity}</span>
                        <span class="mini-arrow" aria-hidden="true">&#8599;</span>
                      </div>
                      <div class="mini-label">Informes Trimestrales</div>
                      <div class="mini-sub">Institucional y 10 Centros Académicos</div>
                      <div class="mini-bottom"><span class="mini-num counter" data-target="212">0</span><span>documentos</span></div>
                    </button>
                    <button type="button" class="card-mini-btn" data-goto-module="reportes">
                      <div class="mini-top-row">
                        <span class="icon-box mini-icon-badge" aria-hidden="true">${ICONS['chart-bar']}</span>
                        <span class="mini-arrow" aria-hidden="true">&#8599;</span>
                      </div>
                      <div class="mini-label">Reportes Educativos</div>
                      <div class="mini-sub">12 series estadísticas para consultar</div>
                      <div class="mini-bottom"><span class="mini-num counter" data-target="292">0</span><span>documentos</span></div>
                    </button>
                    <button type="button" class="card-mini-btn" data-goto-module="estudios">
                      <div class="mini-top-row">
                        <span class="icon-box mini-icon-badge" aria-hidden="true">${ICONS.layers}</span>
                        <span class="mini-arrow" aria-hidden="true">&#8599;</span>
                      </div>
                      <div class="mini-label">Estudios Especiales</div>
                      <div class="mini-sub">Investigaciones en PDF y bases Excel</div>
                      <div class="mini-bottom"><span class="mini-num counter" data-target="31">0</span><span>documentos</span></div>
                    </button>
                    <button type="button" class="card-mini-btn" data-goto-module="publicaciones">
                      <div class="mini-top-row">
                        <span class="icon-box mini-icon-badge" aria-hidden="true">${ICONS.book}</span>
                        <span class="mini-arrow" aria-hidden="true">&#8599;</span>
                      </div>
                      <div class="mini-label">Folletos de Información</div>
                      <div class="mini-sub">Publicaciones institucionales 2005—2026</div>
                      <div class="mini-bottom"><span class="mini-num counter" data-target="19">0</span><span>documentos</span></div>
                    </button>
                  </div>
                </section>
              </div>

              <!-- Slide 2: Consulta rápida (clara / cristal institucional) -->
              <div class="home-carousel-slide" data-slide-index="1" aria-hidden="true">
                <section class="recent-panel home-carousel-card is-theme-light" aria-labelledby="recentTitle">
                  <div class="recent-panel-header">
                    <div>
                      <div class="dynamic-section-kicker collections-kicker">
                        <span>Consulta rápida</span>
                        <span class="collections-kicker-line" aria-hidden="true"></span>
                      </div>
                      <h2 id="recentTitle">Últimas ediciones</h2>
                    </div>
                    <span>Acceso directo</span>
                  </div>
                  <div class="quick-recent-list">
                    ${quickRecent.map((item, idx) => {
                      const isXlsx = item.format === 'XLSX';
                      const isFeatured = idx === 0;
                      return `
                      <div class="search-result-item quick-recent-item${isFeatured ? ' is-featured' : ''}${isXlsx ? ' is-xlsx' : ' is-pdf'}">
                        <div class="quick-tile-top">
                          <span class="quick-doc-icon ${isXlsx ? 'quick-doc-icon--xlsx' : 'quick-doc-icon--pdf'}" aria-hidden="true">
                            ${isXlsx ? ICONS.xlsx : ICONS.pdf}
                          </span>
                          <div class="search-result-cat">${escapeHTML(item.cat)}</div>
                        </div>
                        <div class="search-result-title">${escapeHTML(item.label)}</div>
                        ${isFeatured ? `
                        <svg class="quick-featured-bars" viewBox="0 0 80 54" fill="none" aria-hidden="true">
                          <rect x="6" y="34" width="12" height="20" rx="3" fill="currentColor" opacity="0.06"/>
                          <rect x="24" y="24" width="12" height="30" rx="3" fill="currentColor" opacity="0.08"/>
                          <rect x="42" y="14" width="12" height="40" rx="3" fill="currentColor" opacity="0.10"/>
                          <rect x="60" y="4" width="12" height="50" rx="3" fill="currentColor" opacity="0.12"/>
                        </svg>` : ''}
                        <div class="quick-tile-foot">
                          <span class="quick-tile-format">${isFeatured ? 'Destacado · ' : ''}${escapeHTML(item.format)}</span>
                          ${quickActionsHTML({ href: item.href, title: item.label, scope: item.cat, format: item.format })}
                        </div>
                      </div>
                    `;
                    }).join('')}
                  </div>
                </section>
              </div>

              <!-- Slide 3: Más allá de los documentos (Azul institucional) -->
              <div class="home-carousel-slide" data-slide-index="2" aria-hidden="true">
                <aside class="systems-panel home-carousel-card is-theme-blue" aria-labelledby="systemsHomeTitle">
                  <div class="systems-panel-main">
                    <div class="systems-panel-copy">
                      <div class="dynamic-section-kicker">Más allá de los documentos</div>
                      <h2 id="systemsHomeTitle">Explora los tableros interactivos</h2>
                      <p>Consulta indicadores y visualizaciones en los sistemas institucionales.</p>
                      <div class="systems-list">
                        ${DATA.plataformas.slice(0, 3).map(platform => `
                          <a href="${escapeHTML(safeHref(platform.href))}" target="_blank" rel="noopener noreferrer" class="systems-item-link">
                            <i aria-hidden="true"></i>
                            <span class="systems-item-copy">
                              <span class="systems-item-title">${escapeHTML(platform.title)} <span class="systems-item-arrow" aria-hidden="true">&#8599;</span></span>
                              <span class="systems-item-desc">${escapeHTML(platform.subtitle || platform.desc)}</span>
                            </span>
                          </a>
                        `).join('')}
                      </div>
                      <button type="button" class="systems-panel-button" data-goto-module="siiat">
                        Ver más sistemas institucionales <span aria-hidden="true">&#8599;</span>
                      </button>
                    </div>
                    <div class="systems-panel-art" aria-hidden="true">
                      <img src="dei/images/Sistemas%20Institucionales%20-%20tarjeta.png" alt="" loading="lazy">
                    </div>
                  </div>
                </aside>
              </div>

              <!-- Slide 4: UAA en Números evoluciona (Amarilla / Dorada) -->
              <div class="home-carousel-slide" data-slide-index="3" aria-hidden="true">
                <article class="home-carousel-card home-media-card is-theme-yellow" aria-labelledby="carouselEvolucionaTitle">
                  <div class="home-media-copy">
                    <div class="dynamic-section-kicker">Carrusel informativo</div>
                    <h2 id="carouselEvolucionaTitle">¡UAA en Números evoluciona!</h2>
                    <p>Explora nuevas secciones de escuelas incorporadas, trayectoria de egresados, docentes e investigadores, sistema bibliotecario y chatbot mejorado.</p>
                    <div class="home-media-actions">
                      <a href="https://www.uaa.mx/dgpd/index.php/uaaennumeros/" target="_blank" rel="noopener noreferrer" class="home-media-cta">
                        Visitar UAA en Números <span aria-hidden="true">&#8599;</span>
                      </a>
                      <button type="button" class="home-media-secondary"
                        data-carousel-media="image"
                        data-media-src="dei/assets/doc/Carrucel%20informativo/UAA%20en%20Nu%CC%81meros%20evoluciona.png"
                        data-media-title="¡UAA en Números evoluciona!"
                        data-media-tag="Carrusel informativo">
                        Ver imagen completa
                      </button>
                    </div>
                  </div>
                  <button type="button" class="home-media-frame"
                    data-carousel-media="image"
                    data-media-src="dei/assets/doc/Carrucel%20informativo/UAA%20en%20Nu%CC%81meros%20evoluciona.png"
                    data-media-title="¡UAA en Números evoluciona!"
                    data-media-tag="Carrusel informativo"
                    aria-label="Ampliar imagen: ¡UAA en Números evoluciona!">
                    <img src="dei/assets/doc/Carrucel%20informativo/UAA%20en%20Nu%CC%81meros%20evoluciona.png" alt="UAA en Números evoluciona: nuevas secciones y chatbot inteligente" loading="lazy">
                  </button>
                </article>
              </div>

              <!-- Slide 5: Escuelas Incorporadas (Lavanda / Azul profundo) -->
              <div class="home-carousel-slide" data-slide-index="4" aria-hidden="true">
                <article class="home-carousel-card home-media-card is-theme-lavender" aria-labelledby="carouselIncorporadasTitle">
                  <div class="home-media-copy">
                    <div class="dynamic-section-kicker">¿Sabías que...?</div>
                    <h2 id="carouselIncorporadasTitle">21 instituciones incorporadas</h2>
                    <p>La red educativa de la UAA integra 20 bachilleratos y 1 institución de nivel técnico, fortaleciendo la cobertura académica en la región.</p>
                    <div class="home-media-actions">
                      <a href="https://www.uaa.mx/dgpd/index.php/uaaennumeros/#bloque-15" target="_blank" rel="noopener noreferrer" class="home-media-cta">
                        Conocer más datos <span aria-hidden="true">&#8599;</span>
                      </a>
                      <button type="button" class="home-media-secondary"
                        data-carousel-media="image"
                        data-media-src="dei/assets/doc/Carrucel%20informativo/Incorporadas.png"
                        data-media-title="21 instituciones incorporadas"
                        data-media-tag="¿Sabías que...?">
                        Ver infografía
                      </button>
                    </div>
                  </div>
                  <button type="button" class="home-media-frame"
                    data-carousel-media="image"
                    data-media-src="dei/assets/doc/Carrucel%20informativo/Incorporadas.png"
                    data-media-title="21 instituciones incorporadas"
                    data-media-tag="¿Sabías que...?"
                    aria-label="Ampliar infografía: 21 instituciones incorporadas">
                    <img src="dei/assets/doc/Carrucel%20informativo/Incorporadas.png" alt="La UAA cuenta con 21 instituciones incorporadas: 20 bachilleratos y 1 técnico" loading="lazy">
                  </button>
                </article>
              </div>

              <!-- Slide 6: ¿Sabías que...? Matrícula (Magenta / Navy) -->
              <div class="home-carousel-slide" data-slide-index="5" aria-hidden="true">
                <article class="home-carousel-card home-media-card is-theme-magenta" aria-labelledby="carouselMatriculaTitle">
                  <div class="home-media-copy">
                    <div class="dynamic-section-kicker">¿Sabías que...?</div>
                    <h2 id="carouselMatriculaTitle">Matrícula institucional</h2>
                    <p>Consulta la evolución, distribución por nivel educativo y cifras oficiales de la población estudiantil de la Universidad Autónoma de Aguascalientes.</p>
                    <div class="home-media-actions">
                      <button type="button" class="home-media-cta" data-goto-module="reportes">
                        Ver reportes de matrícula <span aria-hidden="true">&#8599;</span>
                      </button>
                      <button type="button" class="home-media-secondary"
                        data-carousel-media="video"
                        data-media-src="dei/assets/doc/Carrucel%20informativo/SABI%CC%81AS%20QUE_matricula-%20horizontal.mp4"
                        data-media-title="Matrícula institucional"
                        data-media-tag="¿Sabías que...?">
                        Abrir video
                      </button>
                    </div>
                  </div>
                  <button type="button" class="home-media-frame"
                    data-carousel-media="video"
                    data-media-src="dei/assets/doc/Carrucel%20informativo/SABI%CC%81AS%20QUE_matricula-%20horizontal.mp4"
                    data-media-title="Matrícula institucional"
                    data-media-tag="¿Sabías que...?"
                    aria-label="Ampliar video: Matrícula institucional">
                    <video src="dei/assets/doc/Carrucel%20informativo/SABI%CC%81AS%20QUE_matricula-%20horizontal.mp4" autoplay loop muted playsinline aria-label="Video informativo sobre matrícula estudiantil de la UAA"></video>
                  </button>
                </article>
              </div>

              <!-- Slide 7: Foráneos y Extranjeros - Especialidades Médicas (Teal / Aqua) -->
              <div class="home-carousel-slide" data-slide-index="6" aria-hidden="true">
                <article class="home-carousel-card home-media-card is-theme-teal" aria-labelledby="carouselForaneosTitle">
                  <div class="home-media-copy">
                    <div class="dynamic-section-kicker">¿Sabías que...?</div>
                    <h2 id="carouselForaneosTitle">74.3% son foráneos y extranjeros</h2>
                    <p>En las Especialidades Médicas de la UAA, nuestra matrícula trasciende fronteras con estudiantes provenientes de otras entidades del país y del extranjero.</p>
                    <div class="home-media-actions">
                      <a href="https://www.uaa.mx/dgpd/index.php/uaaennumeros/" target="_blank" rel="noopener noreferrer" class="home-media-cta">
                        Explorar UAA en Números <span aria-hidden="true">&#8599;</span>
                      </a>
                      <button type="button" class="home-media-secondary"
                        data-carousel-media="image"
                        data-media-src="dei/images/Fora%CC%81neos%20y%20Extranjeros%20-%20Especialidades%20Me%CC%81dicas.png"
                        data-media-title="Foráneos y Extranjeros en Especialidades Médicas"
                        data-media-tag="¿Sabías que...?">
                        Ver infografía
                      </button>
                    </div>
                  </div>
                  <button type="button" class="home-media-frame"
                    data-carousel-media="image"
                    data-media-src="dei/images/Fora%CC%81neos%20y%20Extranjeros%20-%20Especialidades%20Me%CC%81dicas.png"
                    data-media-title="Foráneos y Extranjeros en Especialidades Médicas"
                    data-media-tag="¿Sabías que...?"
                    aria-label="Ampliar infografía: Foráneos y Extranjeros en Especialidades Médicas">
                    <img src="dei/images/Fora%CC%81neos%20y%20Extranjeros%20-%20Especialidades%20Me%CC%81dicas.png" alt="74.3% de la matrícula de Especialidades Médicas son foráneos y extranjeros" loading="lazy">
                  </button>
                </article>
              </div>

            </div>
          </div>

          <div class="home-carousel-controls">
            <button type="button" class="home-carousel-arrow" id="homeCarouselPrev" aria-label="Tarjeta anterior">
              <span aria-hidden="true">&#8249;</span>
            </button>
            <div class="home-carousel-dots" role="tablist" aria-label="Seleccionar tarjeta del carrusel">
              <button type="button" class="home-carousel-dot is-active" role="tab" aria-selected="true" data-carousel-dot="0" aria-label="Explora el acervo"></button>
              <button type="button" class="home-carousel-dot" role="tab" aria-selected="false" data-carousel-dot="1" aria-label="Consulta rápida"></button>
              <button type="button" class="home-carousel-dot" role="tab" aria-selected="false" data-carousel-dot="2" aria-label="Más allá de los documentos"></button>
              <button type="button" class="home-carousel-dot" role="tab" aria-selected="false" data-carousel-dot="3" aria-label="UAA en Números evoluciona"></button>
              <button type="button" class="home-carousel-dot" role="tab" aria-selected="false" data-carousel-dot="4" aria-label="Escuelas incorporadas"></button>
              <button type="button" class="home-carousel-dot" role="tab" aria-selected="false" data-carousel-dot="5" aria-label="Matrícula institucional"></button>
              <button type="button" class="home-carousel-dot" role="tab" aria-selected="false" data-carousel-dot="6" aria-label="Foráneos y extranjeros"></button>
            </div>
            <button type="button" class="home-carousel-arrow" id="homeCarouselNext" aria-label="Siguiente tarjeta">
              <span aria-hidden="true">&#8250;</span>
            </button>
            <button type="button" class="home-carousel-play-toggle" id="homeCarouselToggle" aria-pressed="false" aria-label="Pausar movimiento automático" title="Pausar movimiento automático">
              <svg class="carousel-icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1.2"></rect>
                <rect x="14" y="5" width="4" height="14" rx="1.2"></rect>
              </svg>
              <svg class="carousel-icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="7,5 19,12 7,19"></polygon>
              </svg>
              <span class="carousel-toggle-label">Pausar</span>
            </button>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);

    // Lógica del carrusel inferior automático cada 4 segundos
    const carouselRoot = stageEl.querySelector('.home-lower-carousel');
    const carouselTrack = document.getElementById('homeCarouselTrack');
    const carouselSlides = Array.from(stageEl.querySelectorAll('.home-carousel-slide'));
    const carouselDots = Array.from(stageEl.querySelectorAll('[data-carousel-dot]'));
    const prevBtn = document.getElementById('homeCarouselPrev');
    const nextBtn = document.getElementById('homeCarouselNext');
    const toggleBtn = document.getElementById('homeCarouselToggle');
    const toggleLabel = toggleBtn?.querySelector('.carousel-toggle-label');
    let currentSlideIndex = 0;
    let isCarouselPaused = false;
    const totalSlides = carouselSlides.length;

    function goToHomeSlide(index) {
      if (!carouselTrack || !totalSlides) return;
      currentSlideIndex = ((index % totalSlides) + totalSlides) % totalSlides;
      carouselTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
      carouselSlides.forEach((slide, idx) => {
        const isCurrent = idx === currentSlideIndex;
        slide.setAttribute('aria-hidden', isCurrent ? 'false' : 'true');
        slide.querySelectorAll('video').forEach(video => {
          if (isCurrent) {
            video.currentTime = 0;
            video.play().catch(() => {});
          } else {
            video.pause();
            video.currentTime = 0;
          }
        });
      });
      carouselDots.forEach((dot, idx) => {
        const isActive = idx === currentSlideIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    function startHomeCarouselAutoplay() {
      clearHomeCarouselTimer();
      if (isCarouselPaused) return;
      homeCarouselTimer = window.setInterval(() => {
        goToHomeSlide(currentSlideIndex + 1);
      }, 8000);
    }

    toggleBtn?.addEventListener('click', () => {
      isCarouselPaused = !isCarouselPaused;
      toggleBtn.classList.toggle('is-paused', isCarouselPaused);
      toggleBtn.setAttribute('aria-pressed', isCarouselPaused ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isCarouselPaused ? 'Reanudar movimiento automático' : 'Pausar movimiento automático');
      toggleBtn.setAttribute('title', isCarouselPaused ? 'Reanudar movimiento automático' : 'Pausar movimiento automático');
      if (toggleLabel) toggleLabel.textContent = isCarouselPaused ? 'Reanudar' : 'Pausar';
      if (isCarouselPaused) {
        clearHomeCarouselTimer();
      } else {
        startHomeCarouselAutoplay();
      }
    });

    stageEl.querySelectorAll('[data-carousel-media]').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-carousel-media') || 'image';
        const src = btn.getAttribute('data-media-src') || '';
        const title = btn.getAttribute('data-media-title') || 'Vista ampliada';
        const tag = btn.getAttribute('data-media-tag') || 'Carrusel informativo';
        if (!src) return;

        openModal('modalCarouselMedia', () => {
          const titleEl = document.getElementById('modalCarouselMediaTitle');
          const tagEl = document.getElementById('modalCarouselMediaTag');
          const stageMediaEl = document.getElementById('carouselMediaStage');
          if (titleEl) titleEl.textContent = title;
          if (tagEl) tagEl.textContent = tag;
          if (stageMediaEl) {
            if (type === 'video') {
              stageMediaEl.innerHTML = `<video src="${escapeHTML(src)}" controls autoplay loop playsinline aria-label="${escapeHTML(title)}"></video>`;
            } else {
              stageMediaEl.innerHTML = `<img src="${escapeHTML(src)}" alt="${escapeHTML(title)}">`;
            }
          }
        });
      });
    });

    prevBtn?.addEventListener('click', () => {
      goToHomeSlide(currentSlideIndex - 1);
      startHomeCarouselAutoplay();
    });

    nextBtn?.addEventListener('click', () => {
      goToHomeSlide(currentSlideIndex + 1);
      startHomeCarouselAutoplay();
    });

    carouselDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const targetIdx = Number(dot.getAttribute('data-carousel-dot'));
        if (!Number.isNaN(targetIdx)) {
          goToHomeSlide(targetIdx);
          startHomeCarouselAutoplay();
        }
      });
    });

    carouselRoot?.addEventListener('mouseenter', clearHomeCarouselTimer);
    carouselRoot?.addEventListener('mouseleave', startHomeCarouselAutoplay);
    carouselRoot?.addEventListener('focusin', clearHomeCarouselTimer);
    carouselRoot?.addEventListener('focusout', startHomeCarouselAutoplay);

    startHomeCarouselAutoplay();

    stageEl.querySelectorAll('[data-goto-module]').forEach(btn => {
      btn.addEventListener('click', () => selectView(btn.getAttribute('data-goto-module')));
    });

    stageEl.querySelectorAll('[data-home-query]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modalInput = document.getElementById('spotlightInput');
        if (modalInput) modalInput.value = btn.getAttribute('data-home-query') || '';
        document.getElementById('openSpotlightBtn')?.click();
      });
    });
  }

  // --- VISTA B: 01 INFORMES TRIMESTRALES (212 PDFs — TARJETAS LADO A LADO SIN SATURACIÓN) ---
  function quarterTileHTML(doc, isLatest = false, previewScope = 'Informe Trimestral') {
    return docPillHTML(doc, {
      isLatest,
      customLabel: doc.quarter,
      withQuickPreview: true,
      withDownload: true,
      previewScope
    });
  }

  function renderViewTrimestrales(highlightInstitucional = false) {
    const latestInst = DATA.informesTrimestrales[0]?.docs[0];
    const latestInstLabel = latestInst ? latestInst.label.replace(/\s+/g, ' ').trim() : '';

    stageEl.innerHTML = `
      <div class="stage-view-animate home-dynamic trim-dynamic">
        <section class="dynamic-hero trim-hero" aria-labelledby="trimHeroTitle">
          <div class="dynamic-hero-copy">
            <div class="dynamic-eyebrow">
              <span class="dynamic-eyebrow-dot" aria-hidden="true"></span>
              <span>01 &bull; Estadísticas Disponibles</span>
              <button type="button" class="block-anchor-btn trim-anchor-btn" data-view-hash="trimestrales" title="Copiar enlace a Informes Trimestrales">${ICONS.link}</button>
            </div>
            <h1 class="dynamic-title" id="trimHeroTitle">Informes Trimestrales<br><span>Institucionales y por Centro.</span></h1>
            <p class="dynamic-lead">
              Conoce sobre la Capacidad Académica, Oferta Educativa, Matrícula Estudiantil y Aprobación por Centro Académico o a nivel Institución, así como resultados de algunos indicadores institucionales.
            </p>
          </div>
          <div class="dynamic-hero-visual">
            <div class="hero-visual-top">
              <span>Acervo trimestral</span>
              <span>2021—2026</span>
            </div>
            <div class="hero-total">
              <div class="hero-metric-num counter" data-target="212">0</div>
              <p>informes oficiales disponibles</p>
            </div>
            ${latestInst ? `
              <div class="trim-latest-box">
                <div class="trim-latest-meta">
                  <span class="trim-latest-kicker">Último informe institucional</span>
                  <span class="trim-latest-label">${escapeHTML(latestInstLabel)}</span>
                </div>
                ${quickActionsHTML({
                  href: latestInst.href,
                  title: latestInstLabel,
                  scope: 'Informe Trimestral • Institución',
                  format: 'PDF'
                })}
              </div>
            ` : ''}
          </div>
        </section>

        <section aria-labelledby="trimSectionTitle">
          <div class="dynamic-section-heading trim-section-bar">
            <div>
              <div class="dynamic-section-kicker">Explora el acervo</div>
              <h2 id="trimSectionTitle">Consulta por ámbito y periodo</h2>
            </div>
            <div class="trim-controls-group">
              <div class="segmented-control" id="trimYearFilter" role="group" aria-label="Filtrar por año">
                ${['todos', '2026', '2025', '2024', '2023', '2022', '2021'].map(yr => `
                  <button type="button" class="segment-btn ${currentTrimYear === yr ? 'active' : ''}" data-year="${yr}">
                    ${yr === 'todos' ? 'Todos' : yr}
                  </button>
                `).join('')}
              </div>
              <button type="button" id="openModalTrimBtn" class="block-action-link">
                Tabla comparativa completa &#8599;
              </button>
            </div>
          </div>

          <!-- DOS TARJETAS LADO A LADO: INSTITUCIONAL (IZQ) Y POR CENTRO ACADÉMICO (DER) -->
          <div class="trim-split-cards">
            <article class="card trim-card-col ${highlightInstitucional ? 'is-highlighted' : ''}" id="trimInstitucionalCard">
            </article>

            <article class="card trim-card-col">
              <div class="flex-row-between" style="align-items: center;">
                <div class="flex-row-start">
                  <div class="icon-box icon-teal">${ICONS.building}</div>
                  <div>
                    <h2 class="card-title lg">Por Centro Académico</h2>
                  </div>
                </div>
                <span class="center-count-badge" id="trimCentersTotalBadge">189 PDF</span>
              </div>

              <input type="search" id="trimCenterSearchInput" class="trim-center-filter-input"
                placeholder="Filtrar centro académico (ej. Salud, Ingeniería, Artes)..."
                aria-label="Filtrar centros académicos" autocomplete="off">

              <div id="trimCentersTree" class="centers-tree-list trim-centers-compact"></div>
            </article>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    populateTrimestralesContent();

    stageEl.querySelectorAll('#trimYearFilter .segment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stageEl.querySelectorAll('#trimYearFilter .segment-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTrimYear = btn.getAttribute('data-year') || 'todos';
        const filterVal = document.getElementById('trimCenterSearchInput')?.value || '';
        populateTrimestralesContent(filterVal);
      });
    });

    const centerSearch = document.getElementById('trimCenterSearchInput');
    centerSearch?.addEventListener('input', () => {
      populateTrimestralesContent(centerSearch.value);
    });

    const modalBtn = document.getElementById('openModalTrimBtn');
    if (modalBtn) {
      modalBtn.addEventListener('click', () => openModal('modalTrimestrales', () => {
        const inp = document.getElementById('modalTrimSearch');
        renderModalTrimestrales(inp ? inp.value : '');
      }));
    }
  }

  function populateTrimestralesContent(centerFilter = '') {
    const inst = DATA.informesTrimestrales[0];
    const centers = DATA.informesTrimestrales.slice(1);
    const instCard = document.getElementById('trimInstitucionalCard');
    const treeEl = document.getElementById('trimCentersTree');
    const totalBadge = document.getElementById('trimCentersTotalBadge');

    // 1. TARJETA IZQUIERDA: INFORME INSTITUCIONAL (ACORDEÓN LIMPIO POR AÑO)
    if (inst && instCard) {
      const docs = currentTrimYear === 'todos' ? inst.docs : inst.docs.filter(d => d.year === currentTrimYear);
      const yearGroups = groupDocsByYear(docs);
      const latestDoc = inst.docs[0];

      const renderInstYearAccItem = ([yr, list], isCurrent = false) => `
        <div class="trim-year-acc-item">
          <button type="button" class="trim-year-acc-trigger" aria-expanded="false">
            <span class="trim-year-acc-title">
              Año ${escapeHTML(yr)}
              ${isCurrent ? '<span class="doc-format-badge" style="background: rgba(249,177,34,0.22); color: var(--uaa-navy);">Actual</span>' : ''}
            </span>
            <span class="trim-year-acc-meta">
              <span>${list.length} ${list.length === 1 ? 'trimestre' : 'trimestres'}</span>
              <span class="trim-year-acc-chevron" aria-hidden="true"></span>
            </span>
          </button>
          <div class="trim-year-acc-body">
            <div class="trim-quarters-grid">
              ${list.map(doc => quarterTileHTML(doc, doc.href === latestDoc?.href, 'Informe Trimestral • Institución')).join('')}
            </div>
          </div>
        </div>
      `;

      const bodyHTML = currentTrimYear !== 'todos'
        ? (yearGroups.length > 0
            ? `<div>
                <div class="card-section-tag" style="margin-bottom: 10px;">Trimestres publicados en ${escapeHTML(currentTrimYear)}</div>
                <div class="trim-quarters-grid">
                  ${yearGroups[0][1].map(doc => quarterTileHTML(doc, doc.href === latestDoc?.href, 'Informe Trimestral • Institución')).join('')}
                </div>
              </div>`
            : `<p class="metric-subtext">Sin registros institucionales para ${escapeHTML(currentTrimYear)}.</p>`)
        : `<div class="trim-year-accordion" id="instYearAccordion">
            ${yearGroups.map((entry, gIdx) => renderInstYearAccItem(entry, gIdx === 0)).join('')}
          </div>`;

      instCard.innerHTML = `
        <div class="flex-row-between" style="align-items: center;">
          <div class="flex-row-start">
            <div class="icon-box icon-navy">${ICONS['chart-bar']}</div>
            <div>
              <h2 class="card-title lg">Informe Institucional</h2>
            </div>
          </div>
          <span class="center-count-badge">${docs.length} PDF</span>
        </div>

        ${latestDoc ? `
          <div class="trim-featured-latest">
            <div>
              <div class="trim-latest-eyebrow">Última edición publicada</div>
              <div class="trim-latest-period">${escapeHTML(latestDoc.label.replace(/\s+/g, ' '))}</div>
            </div>
            <div class="doc-pill-actions">
              <button type="button" class="doc-pill-icon-btn"
                data-preview-pdf="${escapeHTML(safeHref(latestDoc.href))}"
                data-preview-title="${escapeHTML(latestDoc.label.replace(/\s+/g, ' '))}"
                data-preview-scope="Informe Trimestral • Institución"
                title="Vista rápida" aria-label="Vista rápida de ${escapeHTML(latestDoc.label.replace(/\s+/g, ' '))}">
                ${ICONS.eye}
              </button>
              <a href="${escapeHTML(safeHref(latestDoc.href))}" target="_blank" rel="noopener noreferrer"
                class="doc-pill-icon-btn" title="Abrir en pestaña nueva" aria-label="Abrir ${escapeHTML(latestDoc.label.replace(/\s+/g, ' '))} en pestaña nueva">
                &#8599;
              </a>
              <a href="${escapeHTML(safeHref(latestDoc.href))}" download
                class="doc-pill-icon-btn" title="Descargar" aria-label="Descargar ${escapeHTML(latestDoc.label.replace(/\s+/g, ' '))}">
                ${ICONS.download}
              </a>
            </div>
          </div>
        ` : ''}

        ${bodyHTML}
      `;

      // Acordeón de un solo año abierto a la vez para evitar saturación
      instCard.querySelectorAll('.trim-year-acc-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const item = trigger.closest('.trim-year-acc-item');
          if (!item) return;
          const wasOpen = item.classList.contains('is-open');
          instCard.querySelectorAll('.trim-year-acc-item').forEach(other => {
            other.classList.remove('is-open');
            other.querySelector('.trim-year-acc-trigger')?.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });
    }

    // 2. TARJETA DERECHA: 10 CENTROS ACADÉMICOS (ACORDEÓN DE UN CENTRO A LA VEZ + PESTAÑAS DE AÑO)
    if (treeEl) {
      const qCenter = normalizeText(centerFilter);
      const visibleCenters = centers.filter(c => !qCenter || normalizeText(c.ambito).includes(qCenter));
      let shownCount = 0;

      const htmlCenters = visibleCenters.map((center, cIdx) => {
        const docs = currentTrimYear === 'todos' ? center.docs : center.docs.filter(d => d.year === currentTrimYear);
        if (currentTrimYear !== 'todos' && docs.length === 0) return '';
        shownCount += docs.length;

        const yearGroups = groupDocsByYear(docs);
        const isFirstOpen = false;

        const centerScope = `Informe Trimestral • ${center.ambito}`;
        const latestCenterDoc = center.docs[0];
        const innerBody = currentTrimYear !== 'todos'
          ? `<div class="trim-quarters-grid" style="margin-top: 4px;">
              ${orderPeriods(docs, doc => doc.quarter || doc.label).map(doc => quarterTileHTML(doc, doc.href === latestCenterDoc?.href, centerScope)).join('')}
            </div>`
          : `<div class="trim-inline-year-tabs" role="tablist">
              ${yearGroups.map(([yr], yIdx) => `
                <button type="button" class="trim-inline-year-tab ${yIdx === 0 ? 'is-active' : ''}" data-target-yr="${escapeHTML(yr)}">
                  ${escapeHTML(yr)}
                </button>
              `).join('')}
            </div>
            ${yearGroups.map(([yr, list], yIdx) => `
              <div class="trim-year-pane ${yIdx === 0 ? 'is-active' : ''}" data-yr-pane="${escapeHTML(yr)}">
                <div class="trim-quarters-grid">
                  ${list.map(doc => quarterTileHTML(doc, doc.href === latestCenterDoc?.href, centerScope)).join('')}
                </div>
              </div>
            `).join('')}`;

        return `
          <div class="center-tree-group ${isFirstOpen ? 'is-expanded' : ''}">
            <div class="center-tree-header" role="button" tabindex="0" aria-expanded="${isFirstOpen ? 'true' : 'false'}">
              <div class="center-tree-left">
                <span class="center-toggle" aria-hidden="true"></span>
                <span class="center-tree-name">${escapeHTML(center.ambito)}</span>
              </div>
              <div class="center-tree-right">
                <span class="center-count-badge">${docs.length}</span>
              </div>
            </div>
            <div class="center-tree-body">
              ${innerBody}
            </div>
          </div>
        `;
      }).filter(Boolean).join('');

      if (totalBadge) totalBadge.textContent = `${shownCount} PDF`;

      if (!htmlCenters) {
        treeEl.innerHTML = currentTrimYear === '2021'
          ? `<p class="metric-subtext" style="padding: 8px 4px;">Los informes por Centro Académico se publican a partir de 2022. En 2021 puedes consultar el <strong>Informe Institucional</strong> en la tarjeta izquierda.</p>`
          : `<p class="metric-subtext" style="padding: 8px 4px;">Ningún centro académico coincide con "${escapeHTML(centerFilter)}".</p>`;
        return;
      }

      treeEl.innerHTML = htmlCenters;

      // Acordeón amigable: un centro desplegado a la vez para mantener la tarjeta equilibrada
      treeEl.querySelectorAll('.center-tree-header').forEach(header => {
        header.addEventListener('click', () => {
          const group = header.closest('.center-tree-group');
          if (!group) return;
          const wasOpen = group.classList.contains('is-expanded');
          treeEl.querySelectorAll('.center-tree-group').forEach(other => {
            other.classList.remove('is-expanded');
            other.querySelector('.center-tree-header')?.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            group.classList.add('is-expanded');
            header.setAttribute('aria-expanded', 'true');
          }
        });
        header.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            header.click();
          }
        });
      });

      // Cambio instantáneo entre pestañas de año dentro de un centro
      treeEl.querySelectorAll('.trim-inline-year-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
          e.stopPropagation();
          const yr = tab.getAttribute('data-target-yr');
          const body = tab.closest('.center-tree-body');
          if (!body) return;
          body.querySelectorAll('.trim-inline-year-tab').forEach(t => t.classList.toggle('is-active', t === tab));
          body.querySelectorAll('.trim-year-pane').forEach(p => p.classList.toggle('is-active', p.getAttribute('data-yr-pane') === yr));
        });
      });
    }
  }

  // --- VISTA C: 02 REPORTES EDUCATIVOS (12 SERIES = 292 PDFs) ---
  function renderViewReportes(highlightSlug = null) {
    const latestMat = DATA.reportesEducativos.find(r => r.slug === 'matricula-estudiantil')?.docs[0];
    const latestMatLabel = latestMat ? latestMat.label.replace(/\s+/g, ' ').trim() : '';

    stageEl.innerHTML = `
      <div class="stage-view-animate home-dynamic trim-dynamic rep-dynamic">
        <section class="dynamic-hero trim-hero rep-hero" aria-labelledby="repHeroTitle">
          <div class="dynamic-hero-copy">
            <div class="dynamic-eyebrow">
              <span class="dynamic-eyebrow-dot" aria-hidden="true"></span>
              <span>02 &bull; Estadísticas Disponibles</span>
              <button type="button" class="block-anchor-btn trim-anchor-btn" data-view-hash="reportes" title="Copiar enlace a Reportes Educativos">${ICONS.link}</button>
            </div>
            <h1 class="dynamic-title" id="repHeroTitle">Reportes Educativos<br><span>12 series estadísticas oficiales.</span></h1>
            <p class="dynamic-lead">
              Series históricas sobre oferta educativa, demanda real cubierta, matrícula, índices de reprobación,
              <strong>cohortes generacionales</strong>, costo alumno y personal universitario.
            </p>
          </div>
          <div class="dynamic-hero-visual">
            <div class="hero-visual-top">
              <span>Acervo histórico</span>
              <span>12 Series</span>
            </div>
            <div class="hero-total">
              <div class="hero-metric-num counter" data-target="292">0</div>
              <p>reportes oficiales disponibles</p>
            </div>
            ${latestMat ? `
              <div class="trim-latest-box">
                <div class="trim-latest-meta">
                  <span class="trim-latest-kicker">Última matrícula estudiantil</span>
                  <span class="trim-latest-label">${escapeHTML(latestMatLabel)}</span>
                </div>
                ${quickActionsHTML({
                  href: latestMat.href,
                  title: latestMatLabel,
                  scope: 'Reportes Educativos • Matrícula Estudiantil',
                  format: 'PDF'
                })}
              </div>
            ` : ''}
          </div>
        </section>

        <section class="rep-browser-section" aria-labelledby="repSectionTitle">
          <div class="report-browser">
            <div class="rep-sidebar-col">
              <div class="dynamic-section-heading rep-sidebar-heading">
                <div>
                  <div class="dynamic-section-kicker">Explora las series</div>
                  <h2 id="repSectionTitle">Navega por eje temático</h2>
                </div>
              </div>
              <nav class="report-filter-sidebar" id="repGroupFilter" aria-label="Filtrar reportes por eje temático">
                <button type="button" class="segment-btn ${currentRepGroup === 'todos' ? 'active' : ''}" aria-pressed="${currentRepGroup === 'todos'}" data-group="todos">Todas (12)</button>
                ${[
                  { key: 'admision', label: 'Admisión y Matrícula (3)' },
                  { key: 'aprobacion', label: 'Desempeño y Aprobación (3)' },
                  { key: 'cohortes', label: 'Cohortes y Trayectoria (4)' },
                  { key: 'gestion', label: 'Gestión y Personal (2)' }
                ].map(grp => {
                  const items = DATA.reportesEducativos.filter(r => r.group === grp.key);
                  const isGroupOpen = currentRepGroup === grp.key;
                  return `
                    <div class="report-filter-group ${isGroupOpen ? 'is-open' : ''}" data-filter-group="${grp.key}">
                      <button type="button" class="segment-btn ${isGroupOpen ? 'active' : ''}" aria-pressed="${isGroupOpen}" aria-expanded="${isGroupOpen}" data-group="${grp.key}">${grp.label}</button>
                      <div class="report-filter-sublist">
                        ${items.map(rep => `
                          <button type="button" class="report-sub-btn" data-slug="${escapeHTML(rep.slug)}">${escapeHTML(rep.title)}</button>
                        `).join('')}
                      </div>
                    </div>
                  `;
                }).join('')}
            </nav>
            </div>

            <section class="report-carousel" aria-label="Reportes educativos disponibles">
              <button type="button" class="report-carousel-arrow" id="repCarouselPrev" aria-label="Ver reporte anterior">&#8592;</button>
              <div class="report-carousel-viewport" id="repCarouselViewport">
                <div id="repSeriesContainer" class="report-carousel-track" aria-live="polite"></div>
              </div>
              <button type="button" class="report-carousel-arrow" id="repCarouselNext" aria-label="Ver reporte siguiente">&#8594;</button>
              <div class="report-carousel-footer">
                <span id="repCarouselPosition" class="metric-subtext" aria-live="polite"></span>
              </div>
            </section>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    reportCarouselCtrl = createCarouselController({
      viewportId: 'repCarouselViewport',
      trackId: 'repSeriesContainer',
      prevBtnId: 'repCarouselPrev',
      nextBtnId: 'repCarouselNext',
      positionId: 'repCarouselPosition',
      unitLabel: 'reportes',
      idPrefix: 'series-',
      menuBtnSelector: '#repGroupFilter .report-sub-btn',
      menuAttr: 'data-slug'
    });
    populateReportesSeries(highlightSlug);

    stageEl.querySelectorAll('#repGroupFilter .segment-btn').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    });
    stageEl.querySelectorAll('#repGroupFilter .segment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedGroup = btn.getAttribute('data-group') || 'todos';
        currentRepGroup = selectedGroup;
        stageEl.querySelectorAll('#repGroupFilter .segment-btn').forEach(b => {
          const isMatch = b === btn;
          b.classList.toggle('active', isMatch);
          b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
          if (b.hasAttribute('aria-expanded')) {
            b.setAttribute('aria-expanded', isMatch ? 'true' : 'false');
          }
        });
        stageEl.querySelectorAll('#repGroupFilter .report-filter-group').forEach(grpEl => {
          grpEl.classList.toggle('is-open', grpEl.getAttribute('data-filter-group') === selectedGroup);
        });
        populateReportesSeries(null);
      });
    });

    stageEl.querySelectorAll('#repGroupFilter .report-sub-btn').forEach(subBtn => {
      subBtn.addEventListener('click', () => {
        const targetSlug = subBtn.getAttribute('data-slug');
        if (targetSlug) reportCarouselCtrl?.jumpToSlug(targetSlug);
      });
    });
  }

  let activeCarouselCleanup = null;

  function createCarouselController({
    viewportId,
    trackId,
    prevBtnId,
    nextBtnId,
    positionId,
    unitLabel = 'reportes',
    idPrefix = 'series-',
    menuBtnSelector = '#repGroupFilter .report-sub-btn',
    menuAttr = 'data-slug',
    initialIndex = 0
  }) {
    if (activeCarouselCleanup) {
      activeCarouselCleanup();
      activeCarouselCleanup = null;
    }

    let currentSlide = Math.max(0, initialIndex);
    let currentTranslateX = 0;
    let pendingWrap = null;
    let dragState = null;
    let suppressSlideClick = false;
    let wheelAccumX = 0;
    let wheelLocked = false;
    let wheelLockTime = 0;
    let wheelLockDir = 0;
    let wheelLastEventTime = 0;
    let wheelLastDeltaAbs = 0;
    let wheelIdleTimer = null;

    const getTrack = () => document.getElementById(trackId);
    const getViewport = () => document.getElementById(viewportId);
    const getRealSlides = (track) => [...track.children].filter(el => !el.classList.contains('is-clone'));

    function cancelPendingWrap() {
      if (!pendingWrap) return;
      const { track, timer } = pendingWrap;
      clearTimeout(timer);
      pendingWrap = null;
      if (track) track.style.transition = '';
    }

    function flushPendingWrap() {
      if (!pendingWrap) return;
      const { snapIndex } = pendingWrap;
      cancelPendingWrap();
      currentSlide = snapIndex;
      position(null, true);
    }

    function position(targetTrackIndex = null, instant = false) {
      const viewport = getViewport();
      const track = getTrack();
      if (!viewport || !track) return;
      const realSlides = getRealSlides(track);
      const totalReal = realSlides.length;
      if (!totalReal) return;

      currentSlide = ((currentSlide % totalReal) + totalReal) % totalReal;
      const activeRealSlide = realSlides[currentSlide];
      const allSlides = [...track.children];
      const visualIndex = targetTrackIndex !== null ? targetTrackIndex : allSlides.indexOf(activeRealSlide);
      const visualSlide = allSlides[visualIndex] || activeRealSlide;

      if (instant) track.style.transition = 'none';
      const leftOffset = totalReal > 1
        ? -visualSlide.offsetLeft
        : Math.max(Math.min(0, viewport.clientWidth - track.scrollWidth), -visualSlide.offsetLeft);
      currentTranslateX = leftOffset;
      track.style.transform = `translateX(${leftOffset}px)`;
      if (instant) {
        track.offsetHeight;
        track.style.transition = '';
      }

      allSlides.forEach((item, index) => {
        const isCurrent = index === visualIndex;
        item.setAttribute('aria-hidden', isCurrent ? 'false' : 'true');
        item.classList.toggle('is-current', isCurrent);
      });

      const posEl = document.getElementById(positionId);
      if (posEl) posEl.textContent = `${currentSlide + 1} de ${totalReal} ${unitLabel}`;
      const prev = document.getElementById(prevBtnId);
      const next = document.getElementById(nextBtnId);
      if (prev) prev.disabled = totalReal <= 1;
      if (next) next.disabled = totalReal <= 1;

      const activeSlug = activeRealSlide.id.replace(new RegExp(`^${idPrefix}`), '');
      document.querySelectorAll(menuBtnSelector).forEach(btn => {
        const match = btn.getAttribute(menuAttr) === activeSlug;
        btn.classList.toggle('is-active', match);
        btn.classList.toggle('active', match && btn.classList.contains('segment-btn'));
      });
    }

    function move(delta) {
      const track = getTrack();
      if (!track) return;
      const realSlides = getRealSlides(track);
      const totalReal = realSlides.length;
      if (totalReal <= 1) return;

      if (pendingWrap) {
        const { snapIndex } = pendingWrap;
        cancelPendingWrap();
        currentSlide = snapIndex;
        position(null, true);
      }

      const nextLogical = currentSlide + delta;
      if (nextLogical >= 0 && nextLogical < totalReal) {
        currentSlide = nextLogical;
        position();
        return;
      }

      const allSlides = [...track.children];
      const currentVisualIndex = allSlides.indexOf(realSlides[currentSlide]);
      const targetVisualIndex = currentVisualIndex + delta;
      const snapIndex = ((nextLogical % totalReal) + totalReal) % totalReal;
      if (targetVisualIndex < 0 || targetVisualIndex >= allSlides.length) {
        currentSlide = snapIndex;
        position();
        return;
      }

      currentSlide = snapIndex;
      position(targetVisualIndex, false);

      const finishWrap = () => {
        if (!pendingWrap) return;
        cancelPendingWrap();
        position(null, true);
      };
      const onEnd = (e) => {
        if (e.target !== track || e.propertyName !== 'transform') return;
        track.removeEventListener('transitionend', onEnd);
        finishWrap();
      };
      track.addEventListener('transitionend', onEnd);
      const timer = setTimeout(() => {
        track.removeEventListener('transitionend', onEnd);
        finishWrap();
      }, 420);
      pendingWrap = { track, timer, snapIndex };
    }

    function jumpToSlug(slug) {
      const track = getTrack();
      if (!track) return;
      const idx = getRealSlides(track).findIndex(el => el.id === `${idPrefix}${slug}`);
      if (idx >= 0) {
        cancelPendingWrap();
        currentSlide = idx;
        position();
      }
    }

    function setupClones(initialIdx = 0) {
      cancelPendingWrap();
      currentSlide = Math.max(0, initialIdx);
      const track = getTrack();
      if (!track) return;
      const realSlides = getRealSlides(track);
      if (realSlides.length > 1) {
        const makeClone = (node) => {
          const clone = node.cloneNode(true);
          clone.classList.add('is-clone');
          clone.removeAttribute('id');
          clone.setAttribute('aria-hidden', 'true');
          return clone;
        };
        track.insertBefore(makeClone(realSlides[realSlides.length - 1]), track.firstChild);
        track.appendChild(makeClone(realSlides[0]));
        track.appendChild(makeClone(realSlides[1 % realSlides.length]));
      }
      requestAnimationFrame(() => position(null, true));
    }

    const viewport = getViewport();
    const hasMultipleSlides = () => {
      const track = getTrack();
      return track ? getRealSlides(track).length > 1 : false;
    };

    const onPointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (!hasMultipleSlides()) return;
      dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startTime: performance.now(),
        axis: null,
        deltaX: 0
      };
      suppressSlideClick = false;
    };

    const onPointerMove = (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;

      if (dragState.axis === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) >= Math.abs(dx)) {
          dragState = null;
          return;
        }
        dragState.axis = 'x';
        suppressSlideClick = true;
        flushPendingWrap();
        viewport?.classList.add('is-dragging');
        try { viewport?.setPointerCapture(event.pointerId); } catch (_) { /* ignore */ }
      }

      if (dragState.axis !== 'x') return;
      dragState.deltaX = dx;
      const track = getTrack();
      if (!track) return;
      track.style.transition = 'none';
      track.style.transform = `translateX(${currentTranslateX + dx}px)`;
    };

    const finishPointerDrag = (event, cancelled = false) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      const { axis, deltaX, startTime, pointerId } = dragState;
      dragState = null;
      viewport?.classList.remove('is-dragging');
      try {
        if (viewport?.hasPointerCapture(pointerId)) viewport.releasePointerCapture(pointerId);
      } catch (_) { /* ignore */ }

      if (axis !== 'x') return;
      const track = getTrack();
      if (track) track.style.transition = '';

      if (cancelled) {
        position();
        return;
      }

      const elapsed = Math.max(16, performance.now() - startTime);
      const velocity = Math.abs(deltaX) / elapsed;
      if (Math.abs(deltaX) > 45 || (Math.abs(deltaX) > 18 && velocity > 0.35)) {
        move(deltaX < 0 ? 1 : -1);
      } else {
        position();
      }
    };

    const onPointerUp = (event) => finishPointerDrag(event, false);
    const onPointerCancel = (event) => finishPointerDrag(event, true);

    const onWheel = (event) => {
      if (event.ctrlKey || !hasMultipleSlides()) return;
      const scale = event.deltaMode === 1 ? 24 : (event.deltaMode === 2 ? (viewport?.clientWidth || 400) : 1);
      let dx = event.deltaX * scale;
      const dy = event.deltaY * scale;
      if (event.shiftKey && Math.abs(dx) < Math.abs(dy)) {
        dx = dy;
      }
      if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 0.5) return;

      event.preventDefault();

      const now = performance.now();
      const gap = now - wheelLastEventTime;
      const absDx = Math.abs(dx);

      if (wheelLocked) {
        const reversed = dx * wheelLockDir < 0 && absDx > 4;
        const paused = gap > 140;
        const newPush = (now - wheelLockTime > 420) && absDx > wheelLastDeltaAbs + 2;
        if (!reversed && !paused && !newPush) {
          wheelLastEventTime = now;
          wheelLastDeltaAbs = absDx;
          return;
        }
        wheelLocked = false;
      }

      flushPendingWrap();
      wheelAccumX += dx;
      const maxPreview = 180;
      const clampedAccum = Math.max(-maxPreview, Math.min(maxPreview, wheelAccumX));
      const track = getTrack();
      if (track) {
        track.style.transition = 'none';
        track.style.transform = `translateX(${currentTranslateX - clampedAccum}px)`;
      }

      clearTimeout(wheelIdleTimer);
      if (Math.abs(wheelAccumX) >= 55) {
        const dir = wheelAccumX > 0 ? 1 : -1;
        wheelAccumX = 0;
        wheelLocked = true;
        wheelLockTime = now;
        wheelLockDir = dir;
        if (track) track.style.transition = '';
        move(dir);
      } else {
        wheelIdleTimer = setTimeout(() => {
          wheelAccumX = 0;
          const t = getTrack();
          if (t) t.style.transition = '';
          position();
        }, 130);
      }

      wheelLastEventTime = now;
      wheelLastDeltaAbs = absDx;
    };

    const onDragStart = (event) => {
      if (dragState?.axis === 'x') event.preventDefault();
    };

    const onViewportClick = (event) => {
      if (suppressSlideClick) {
        suppressSlideClick = false;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const clickedSlide = event.target.closest('.report-carousel-slide');
      if (!clickedSlide || clickedSlide.classList.contains('is-current')) return;
      const track = getTrack();
      if (!track) return;
      const allSlides = [...track.children];
      const clickedVisualIndex = allSlides.indexOf(clickedSlide);
      const currentVisualIndex = allSlides.findIndex(el => el.classList.contains('is-current'));
      if (clickedVisualIndex >= 0 && currentVisualIndex >= 0 && clickedVisualIndex !== currentVisualIndex) {
        move(clickedVisualIndex - currentVisualIndex);
      }
    };
    const onResize = () => position(null, true);

    viewport?.addEventListener('pointerdown', onPointerDown);
    viewport?.addEventListener('pointermove', onPointerMove);
    viewport?.addEventListener('pointerup', onPointerUp);
    viewport?.addEventListener('pointercancel', onPointerCancel);
    viewport?.addEventListener('wheel', onWheel, { passive: false });
    viewport?.addEventListener('dragstart', onDragStart);
    viewport?.addEventListener('click', onViewportClick, true);
    viewport?.closest('.report-carousel')?.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    });
    document.getElementById(prevBtnId)?.addEventListener('click', () => move(-1));
    document.getElementById(nextBtnId)?.addEventListener('click', () => move(1));
    window.addEventListener('resize', onResize);

    activeCarouselCleanup = () => {
      cancelPendingWrap();
      clearTimeout(wheelIdleTimer);
      viewport?.removeEventListener('pointerdown', onPointerDown);
      viewport?.removeEventListener('pointermove', onPointerMove);
      viewport?.removeEventListener('pointerup', onPointerUp);
      viewport?.removeEventListener('pointercancel', onPointerCancel);
      viewport?.removeEventListener('wheel', onWheel);
      viewport?.removeEventListener('dragstart', onDragStart);
      viewport?.removeEventListener('click', onViewportClick, true);
      window.removeEventListener('resize', onResize);
    };

    return { setupClones, jumpToSlug, position, move };
  }

  let reportCarouselCtrl = null;

  function renderPairedSemestersHTML(orderedDocs, latestDoc, previewScope = '') {
    const byYear = new Map();
    orderedDocs.forEach(doc => {
      const yr = (doc.label.match(/(?:19|20)\d{2}/) || ['Otros'])[0];
      if (!byYear.has(yr)) byYear.set(yr, []);
      byYear.get(yr).push(doc);
    });
    const years = Array.from(byYear.keys()).sort((a, b) => (Number(b) || 0) - (Number(a) || 0));
    return years.map(yr => {
      const list = byYear.get(yr);
      const eneJun = list.find(d => periodOrder(d.label) === 1);
      const agoDic = list.find(d => periodOrder(d.label) === 2);
      const others = list.filter(d => d !== eneJun && d !== agoDic);
      return `
        ${eneJun ? docPillHTML(eneJun, { isLatest: eneJun === latestDoc, withQuickPreview: true, withDownload: true, previewScope }) : '<span class="doc-pill-spacer" aria-hidden="true"></span>'}
        ${agoDic ? docPillHTML(agoDic, { isLatest: agoDic === latestDoc, withQuickPreview: true, withDownload: true, previewScope }) : '<span class="doc-pill-spacer" aria-hidden="true"></span>'}
        ${others.map(doc => docPillHTML(doc, { isLatest: doc === latestDoc, withQuickPreview: true, withDownload: true, previewScope })).join('')}
      `;
    }).join('');
  }

  function populateReportesSeries(highlightSlug) {
    const container = document.getElementById('repSeriesContainer');
    if (!container) return;

    const list = currentRepGroup === 'todos'
      ? DATA.reportesEducativos
      : DATA.reportesEducativos.filter(r => r.group === currentRepGroup);

    const initialIdx = Math.max(0, list.findIndex(rep => rep.slug === highlightSlug));
    container.innerHTML = list.map(rep => {
      const iconSvg = ICONS[rep.icon] || ICONS.file;
      const toneClass = `icon-${rep.tone || 'navy'}`;
      const isHighlighted = highlightSlug === rep.slug;
      const sampleDocs = rep.hasSubgroups
        ? rep.subgroups.flatMap(sg => sg.docs)
        : rep.docs;
      const isPairedSemesters = sampleDocs.some(d => {
        const ord = periodOrder(d.label);
        return ord === 1 || ord === 2;
      });
      const isWideSlide = isPairedSemesters;
      const slideClasses = [
        'card',
        'report-series-card',
        'report-carousel-slide',
        isWideSlide ? 'is-wide-slide' : '',
        isPairedSemesters ? 'is-paired-semesters' : '',
        isHighlighted ? 'is-highlighted' : ''
      ].filter(Boolean).join(' ');

      if (!rep.hasSubgroups) {
        const previewCount = 4;
        const orderedDocs = orderPeriods(rep.docs);
        const topDocs = isPairedSemesters ? orderedDocs : orderedDocs.slice(0, previewCount);
        const olderDocs = isPairedSemesters ? [] : orderedDocs.slice(previewCount);
        const drawerId = `drawer-${rep.slug}`;
        const repScope = `Reporte Educativo • ${rep.title}`;
        const pillsHTML = isPairedSemesters
          ? renderPairedSemestersHTML(orderedDocs, rep.docs[0], repScope)
          : topDocs.map(d => docPillHTML(d, { isLatest: d === rep.docs[0], withQuickPreview: true, withDownload: true, previewScope: repScope })).join('');

        return `
          <article class="${slideClasses}" id="series-${escapeHTML(rep.slug)}">
            <div>
              <div class="flex-row-start" style="align-items: center;">
                <div class="icon-box lg ${toneClass}">${iconSvg}</div>
                <div>
                  <h2 class="card-title lg">${escapeHTML(rep.title)} <span class="card-section-tag card-inline-meta">&bull; ${rep.docs.length} ediciones</span></h2>
                </div>
              </div>
              <p class="metric-subtext" style="margin: 10px 0 14px;">${escapeHTML(rep.desc)}</p>
              <div class="doc-pills-grid">
                ${pillsHTML}
              </div>
              ${olderDocs.length > 0 ? `
                <div id="${escapeHTML(drawerId)}" class="report-history-drawer ${isHighlighted ? 'is-open' : ''}">
                  <div class="card-section-tag" style="margin-bottom: 8px;">Ediciones anteriores</div>
                  <div class="doc-pills-grid">
                    ${olderDocs.map(d => docPillHTML(d, { withQuickPreview: true, withDownload: true, previewScope: repScope })).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
            ${olderDocs.length > 0 ? `
              <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px solid rgba(22,48,114,0.08);">
                <span class="metric-subtext" style="font-size: 12px;">${rep.docs.length} PDF en total</span>
                <button type="button" class="drawer-toggle-btn" data-drawer-target="${escapeHTML(drawerId)}"
                  data-open-text="Ver ${olderDocs.length} anteriores" data-close-text="Ocultar anteriores">
                  ${isHighlighted ? 'Ocultar anteriores' : `Ver ${olderDocs.length} anteriores`}
                </button>
              </div>
            ` : `
              <div style="padding-top: 6px;"><div class="hero-metric-bar-yellow" style="max-width: 90px;"></div></div>
            `}
          </article>
        `;
      }

      const totalSubDocs = rep.subgroups.reduce((acc, s) => acc + s.docs.length, 0);
      const treeId = `tree-${rep.slug}`;

      return `
        <article class="${slideClasses} has-subgroups" id="series-${escapeHTML(rep.slug)}">
          <div class="flex-row-between" style="flex-wrap: wrap; align-items: center;">
            <div class="flex-row-start" style="align-items: center;">
              <div class="icon-box lg ${toneClass}">${iconSvg}</div>
              <div>
                <h2 class="card-title xl">${escapeHTML(rep.title)} <span class="card-section-tag card-inline-meta">&bull; ${totalSubDocs} Reportes</span></h2>
              </div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button type="button" class="drawer-toggle-btn" data-expand-tree="${escapeHTML(treeId)}">Expandir todos</button>
              <button type="button" class="drawer-toggle-btn" data-collapse-tree="${escapeHTML(treeId)}">Contraer todos</button>
            </div>
          </div>
          <p class="metric-subtext">${escapeHTML(rep.desc)}</p>
          <div id="${escapeHTML(treeId)}" class="centers-tree-list">
            ${rep.subgroups.map((sg) => {
              const isOpen = false;
              const orderedDocs = orderPeriods(sg.docs);
              const latest = sg.docs[0];
              const sgScope = `${rep.title} • ${sg.name}`;
              const pillsHTML = isPairedSemesters
                ? renderPairedSemestersHTML(orderedDocs, latest, sgScope)
                : orderedDocs.map(doc => docPillHTML(doc, { isLatest: doc === latest, withQuickPreview: true, withDownload: true, previewScope: sgScope })).join('');
              return `
                <div class="center-tree-group ${isOpen ? 'is-expanded' : ''}">
                  <div class="center-tree-header" role="button" tabindex="0" aria-expanded="${isOpen ? 'true' : 'false'}">
                    <div class="center-tree-left">
                      <span class="center-toggle" aria-hidden="true"></span>
                      <span class="center-building-icon" aria-hidden="true"></span>
                      <span class="center-tree-name">${escapeHTML(sg.name)}</span>
                    </div>
                    <div class="center-tree-right">
                      ${latest ? `<a href="${escapeHTML(safeHref(latest.href))}" target="_blank" rel="noopener noreferrer" class="center-latest-quick" data-stop-toggle="true">
                        ${escapeHTML(latest.label.replace(/\s+/g, ' ').trim())} &#8599;
                      </a>` : ''}
                      <span class="center-count-badge">${sg.docs.length} PDF</span>
                    </div>
                  </div>
                  <div class="center-tree-body">
                    <div class="year-row-group">
                      <div class="doc-pills-grid">
                        ${pillsHTML}
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </article>
      `;
    }).join('');

    reportCarouselCtrl?.setupClones(initialIdx);

    container.querySelectorAll('[data-drawer-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const drawer = document.getElementById(btn.getAttribute('data-drawer-target'));
        if (!drawer) return;
        const open = drawer.classList.toggle('is-open');
        btn.textContent = open ? btn.getAttribute('data-close-text') : btn.getAttribute('data-open-text');
      });
    });

    container.querySelectorAll('.centers-tree-list').forEach(bindTreeHeaders);

    container.querySelectorAll('[data-expand-tree]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tree = document.getElementById(btn.getAttribute('data-expand-tree'));
        tree?.querySelectorAll('.center-tree-group').forEach(g => {
          g.classList.add('is-expanded');
          g.querySelector('.center-tree-header')?.setAttribute('aria-expanded', 'true');
        });
      });
    });

    container.querySelectorAll('[data-collapse-tree]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tree = document.getElementById(btn.getAttribute('data-collapse-tree'));
        tree?.querySelectorAll('.center-tree-group').forEach(g => {
          g.classList.remove('is-expanded');
          g.querySelector('.center-tree-header')?.setAttribute('aria-expanded', 'false');
        });
      });
    });

    if (highlightSlug) {
      const el = document.getElementById(`series-${highlightSlug}`);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
    }
  }

  // --- VISTA D: 03 ESTUDIOS ESPECIALES (31 ARCHIVOS) ---
  function renderViewEstudios(highlightSlug = null) {
    const latestEst = DATA.estudiosEspeciales[0];
    const latestEstEntry = latestEst?.entries[0];
    const latestEstFile = latestEstEntry?.files[0];
    const latestEstTitle = latestEst && latestEstEntry
      ? `${latestEst.displayTitle} (${latestEstEntry.period})`
      : '';

    stageEl.innerHTML = `
      <div class="stage-view-animate home-dynamic trim-dynamic rep-dynamic est-dynamic">
        <section class="dynamic-hero trim-hero" aria-labelledby="estHeroTitle">
          <div class="dynamic-hero-copy">
            <div class="dynamic-eyebrow">
              <span class="dynamic-eyebrow-dot" aria-hidden="true"></span>
              <span>03 &bull; Estadísticas Disponibles</span>
              <button type="button" class="block-anchor-btn trim-anchor-btn" data-view-hash="estudios" title="Copiar enlace a Estudios Especiales">${ICONS.link}</button>
            </div>
            <h1 class="dynamic-title" id="estHeroTitle">Estudios Especiales<br><span>Investigaciones y bases de datos.</span></h1>
            <p class="dynamic-lead">
              Investigaciones institucionales sobre el perfil socioeconómico y demográfico estudiantil, inventario de
              <strong>planta física</strong> (en PDF y Excel) y análisis de demanda por carrera.
            </p>
          </div>
          <div class="dynamic-hero-visual">
            <div class="hero-visual-top">
              <span>Acervo especial</span>
              <span>2011—2026</span>
            </div>
            <div class="hero-total">
              <div class="hero-metric-num counter" data-target="31">0</div>
              <p>documentos y 3 presentaciones</p>
            </div>
            ${latestEstFile ? `
              <div class="trim-latest-box">
                <div class="trim-latest-meta">
                  <span class="trim-latest-kicker">Última edición disponible</span>
                  <span class="trim-latest-label">${escapeHTML(latestEstTitle)}</span>
                </div>
                ${quickActionsHTML({
                  href: latestEstFile.href,
                  title: latestEstTitle,
                  scope: latestEst.displayTitle,
                  format: latestEstFile.format || 'PDF'
                })}
              </div>
            ` : ''}
          </div>
        </section>

        <section class="rep-browser-section" aria-labelledby="estSectionTitle">
          <div class="report-browser">
            <div class="rep-sidebar-col">
              <div class="dynamic-section-heading rep-sidebar-heading">
                <div>
                  <div class="dynamic-section-kicker">Explora los estudios</div>
                  <h2 id="estSectionTitle">Selecciona un estudio</h2>
                </div>
              </div>
              <nav class="report-filter-sidebar" id="estMenuFilter" aria-label="Seleccionar estudio especial">
                ${DATA.estudiosEspeciales.map((est, idx) => {
                  const isSelected = highlightSlug ? est.slug === highlightSlug : idx === 0;
                  return `<button type="button" class="segment-btn ${isSelected ? 'active' : ''}" data-est-slug="${escapeHTML(est.slug)}">${escapeHTML(est.displayTitle)}</button>`;
                }).join('')}
                <button type="button" class="segment-btn ${highlightSlug === 'impacto-nse-et' ? 'active' : ''}" data-est-slug="impacto-nse-et">Impacto NSE en Eficiencia Terminal</button>
              </nav>
            </div>

            <section class="report-carousel" aria-label="Estudios especiales disponibles">
            <button type="button" class="report-carousel-arrow" id="estCarouselPrev" aria-label="Ver estudio anterior">&#8592;</button>
            <div class="report-carousel-viewport" id="estCarouselViewport">
              <div id="estSeriesContainer" class="report-carousel-track" aria-live="polite">
                ${DATA.estudiosEspeciales.map(est => {
                  const iconSvg = ICONS[est.icon] || ICONS.file;
                  const toneClass = `icon-${est.tone || 'navy'}`;
                  const orderedEntries = orderPeriods(est.entries, entry => entry.period);
                  const hasMultiFormat = orderedEntries.some(e => e.files.length > 1);
                  const totalFiles = orderedEntries.reduce((acc, e) => acc + e.files.length, 0);
                  const isHigh = highlightSlug === est.slug;

                  let bodyHTML = '';
                  let footerHTML = '<div style="padding-top: 6px;"><div class="hero-metric-bar-yellow" style="max-width: 90px;"></div></div>';

                  if (hasMultiFormat) {
                    bodyHTML = `
                      <div style="display: flex; flex-direction: column; gap: 8px;">
                        ${orderedEntries.map((entry) => `
                          <div style="display: flex; flex-direction: column; gap: 8px; padding: 10px 14px; border-radius: 14px; background: rgba(255,255,255,0.72); border: 1px solid rgba(22,48,114,0.08);">
                            <div style="display: flex; align-items: center; gap: 8px;">
                              <span style="font-family: var(--font-display); font-size: 14px; font-weight: 800; color: var(--uaa-navy);">Edición ${escapeHTML(entry.period)}</span>
                              ${entry === est.entries[0] ? '<span class="doc-format-badge" style="background: rgba(249,177,34,0.22); color: var(--uaa-navy);">Vigente</span>' : ''}
                            </div>
                            <div class="doc-pills-grid">
                              ${entry.files.map(f => docPillHTML(f, {
                                customLabel: f.label === 'PDF' || f.label === 'Excel' ? `${f.label} ${entry.period}` : f.label,
                                withQuickPreview: true,
                                withDownload: true,
                                previewScope: est.displayTitle
                              })).join('')}
                            </div>
                          </div>
                        `).join('')}
                      </div>
                    `;
                  } else {
                    const allFiles = orderedEntries.map(e => e.files[0]);
                    const previewCount = 4;
                    const recent = allFiles.slice(0, previewCount);
                    const older = allFiles.slice(previewCount);
                    const drawerId = `drawer-est-${est.slug}`;

                    bodyHTML = `
                      <div class="doc-pills-grid">
                        ${recent.map(f => docPillHTML(f, {
                          isLatest: f === est.entries[0]?.files[0],
                          withQuickPreview: true,
                          withDownload: true,
                          previewScope: est.displayTitle
                        })).join('')}
                      </div>
                      ${older.length > 0 ? `
                        <div id="${escapeHTML(drawerId)}" class="report-history-drawer ${isHigh ? 'is-open' : ''}">
                          <div class="card-section-tag" style="margin-bottom: 8px;">Ediciones anteriores</div>
                          <div class="doc-pills-grid">
                            ${older.map(f => docPillHTML(f, {
                              withQuickPreview: true,
                              withDownload: true,
                              previewScope: est.displayTitle
                            })).join('')}
                          </div>
                        </div>
                      ` : ''}
                    `;
                    if (older.length > 0) {
                      footerHTML = `
                        <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px solid rgba(22,48,114,0.08);">
                          <span class="metric-subtext" style="font-size: 12px;">${totalFiles} ediciones</span>
                          <button type="button" class="drawer-toggle-btn" data-est-drawer="${escapeHTML(drawerId)}"
                            data-open-text="Ver ${older.length} anteriores" data-close-text="Ocultar anteriores">
                            ${isHigh ? 'Ocultar anteriores' : `Ver ${older.length} anteriores`}
                          </button>
                        </div>
                      `;
                    }
                  }

                  return `
                    <article class="card report-series-card report-carousel-slide ${isHigh ? 'is-highlighted' : ''}" id="estudio-${escapeHTML(est.slug)}">
                      <div>
                        <div class="flex-row-start" style="align-items: center;">
                          <div class="icon-box lg ${toneClass}">${iconSvg}</div>
                          <div>
                            <h2 class="card-title lg">${escapeHTML(est.displayTitle)} <span class="card-section-tag card-inline-meta">&bull; ${totalFiles} archivos</span></h2>
                          </div>
                        </div>
                        <p class="metric-subtext" style="margin: 10px 0 14px;">${escapeHTML(est.desc)}</p>
                        ${bodyHTML}
                      </div>
                      ${footerHTML}
                    </article>
                  `;
                }).join('')}
                <article class="card report-series-card report-carousel-slide is-wide-slide ${highlightSlug === 'impacto-nse-et' ? 'is-highlighted' : ''}" id="estudio-impacto-nse-et">
                  <div>
                    <div class="flex-row-start" style="align-items: center;">
                      <div class="icon-box lg icon-navy">${ICONS.presentation}</div>
                      <div>
                        <h2 class="card-title lg">Impacto NSE en Eficiencia Terminal <span class="card-section-tag card-inline-meta">&bull; 3 presentaciones</span></h2>
                      </div>
                    </div>
                    <p class="metric-subtext" style="margin: 10px 0 14px;">
                      Proyectos de análisis cuantitativo y modelado sobre la relación entre el nivel socioeconómico y la eficiencia terminal.
                    </p>
                    <div class="est-presentations-list">
                      ${NSE_PRESENTATIONS.map(pres => {
                        const pdfUrl = escapeHTML(safeHref(pres.localPath));
                        return `
                        <div class="est-featured-presentation">
                          <span class="est-pres-left">
                            <span class="est-pres-icon" aria-hidden="true">${ICONS.pdf}</span>
                            <span>
                              <span class="est-pres-title" style="display: block;">${escapeHTML(pres.title)}</span>
                              <span class="est-pres-sub" style="display: block;">${escapeHTML(pres.subtitle)}</span>
                            </span>
                          </span>
                          <span class="doc-pill-actions">
                            <button type="button" class="doc-pill-icon-btn"
                              data-open-presentation="${escapeHTML(pres.id)}"
                              title="Vista rápida de ${escapeHTML(pres.title)}"
                              aria-label="Vista rápida de ${escapeHTML(pres.title)}">
                              ${ICONS.eye}
                            </button>
                            <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer"
                              class="doc-pill-icon-btn"
                              title="Abrir ${escapeHTML(pres.title)} en otra ventana"
                              aria-label="Abrir ${escapeHTML(pres.title)} en otra ventana">
                              &#8599;
                            </a>
                            <a href="${pdfUrl}" download
                              class="doc-pill-icon-btn"
                              title="Descargar ${escapeHTML(pres.title)}"
                              aria-label="Descargar ${escapeHTML(pres.title)}">
                              ${ICONS.download}
                            </a>
                          </span>
                        </div>
                      `;
                      }).join('')}
                    </div>
                  </div>
                  <div style="padding-top: 6px;"><div class="hero-metric-bar-yellow" style="max-width: 90px;"></div></div>
                </article>
              </div>
            </div>
            <button type="button" class="report-carousel-arrow" id="estCarouselNext" aria-label="Ver estudio siguiente">&#8594;</button>
            <div class="report-carousel-footer">
              <span id="estCarouselPosition" class="metric-subtext" aria-live="polite"></span>
            </div>
          </section>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    const estInitialIdx = highlightSlug === 'impacto-nse-et'
      ? DATA.estudiosEspeciales.length
      : Math.max(0, DATA.estudiosEspeciales.findIndex(e => e.slug === highlightSlug));
    const estCarouselCtrl = createCarouselController({
      viewportId: 'estCarouselViewport',
      trackId: 'estSeriesContainer',
      prevBtnId: 'estCarouselPrev',
      nextBtnId: 'estCarouselNext',
      positionId: 'estCarouselPosition',
      unitLabel: 'estudios',
      idPrefix: 'estudio-',
      menuBtnSelector: '#estMenuFilter .segment-btn',
      menuAttr: 'data-est-slug'
    });
    estCarouselCtrl.setupClones(estInitialIdx);

    stageEl.querySelectorAll('#estMenuFilter .segment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const slug = btn.getAttribute('data-est-slug');
        if (slug) estCarouselCtrl.jumpToSlug(slug);
      });
    });

    stageEl.addEventListener('click', (event) => {
      const presBtn = event.target.closest('[data-open-presentation]');
      if (presBtn) {
        const presId = presBtn.getAttribute('data-open-presentation');
        const pres = NSE_PRESENTATIONS.find(p => p.id === presId) || NSE_PRESENTATIONS[0];
        openModal('modalPresentacion', () => {
          const iframe = document.getElementById('presentacionIframe');
          const extLink = document.getElementById('presentacionExternalLink');
          const titleEl = document.getElementById('modalPresTitle');
          const tagEl = document.getElementById('modalPresTag');
          const pdfUrl = safeHref(pres.localPath);
          if (titleEl) titleEl.textContent = pres.title;
          if (tagEl) tagEl.textContent = pres.tag;
          if (extLink) extLink.href = pdfUrl;
          if (iframe) iframe.setAttribute('src', pdfUrl);
        });
        return;
      }
      const btn = event.target.closest('[data-est-drawer]');
      if (!btn) return;
      const slide = btn.closest('.report-carousel-slide');
      const drawer = slide?.querySelector('.report-history-drawer');
      if (!drawer) return;
      const open = drawer.classList.toggle('is-open');
      btn.textContent = open ? btn.getAttribute('data-close-text') : btn.getAttribute('data-open-text');
    });
  }

  // --- VISTA E: 04 PUBLICACIONES (19 FOLLETOS DE INFORMACIÓN) ---
  function renderViewPublicaciones() {
    const featured = DATA.publicaciones.slice(0, 4);
    const archive = DATA.publicaciones.slice(4);
    const latestPub = DATA.publicaciones[0];

    stageEl.innerHTML = `
      <div class="stage-view-animate home-dynamic trim-dynamic pub-dynamic">
        <section class="dynamic-hero trim-hero" aria-labelledby="pubHeroTitle">
          <div class="dynamic-hero-copy">
            <div class="dynamic-eyebrow">
              <span class="dynamic-eyebrow-dot" aria-hidden="true"></span>
              <span>04 &bull; Folletos de Información</span>
              <button type="button" class="block-anchor-btn trim-anchor-btn" data-view-hash="publicaciones" title="Copiar enlace a Publicaciones">${ICONS.link}</button>
            </div>
            <h1 class="dynamic-title" id="pubHeroTitle">Publicaciones<br><span>Folletos de Información Institucional.</span></h1>
            <p class="dynamic-lead">
              Compendios anuales de bolsillo (<strong>Folletos de Información</strong>) con la síntesis estadística más
              relevante del quehacer institucional desde 2005 hasta 2026.
            </p>
          </div>
          <div class="dynamic-hero-visual">
            <div class="hero-visual-top">
              <span>Acervo editorial</span>
              <span>2005—2026</span>
            </div>
            <div class="hero-total">
              <div class="hero-metric-num counter" data-target="19">0</div>
              <p>ediciones anuales disponibles</p>
            </div>
            ${latestPub ? `
              <div class="trim-latest-box">
                <div class="trim-latest-meta">
                  <span class="trim-latest-kicker">Edición vigente</span>
                  <span class="trim-latest-label">${escapeHTML(latestPub.label)}</span>
                </div>
                ${quickActionsHTML({
                  href: latestPub.href,
                  title: latestPub.label,
                  scope: 'Publicaciones • Folleto de Información',
                  format: 'PDF'
                })}
              </div>
            ` : ''}
          </div>
        </section>

        <section aria-labelledby="pubSectionTitle">
          <div class="dynamic-section-heading trim-section-bar">
            <div>
              <div class="dynamic-section-kicker">Ediciones más recientes</div>
              <h2 id="pubSectionTitle">Folletos de Información Institucional</h2>
            </div>
          </div>

          <div class="stage-grid">
            <article class="card span-12">

            <div class="folletos-featured-grid">
              ${featured.map((pub, idx) => `
                <div class="folleto-feature-card">
                  <div>
                    <div class="flex-row-between" style="align-items: center; gap: 8px;">
                      <div class="folleto-year">${escapeHTML(pub.year)}</div>
                      ${idx === 0 ? '<span class="doc-format-badge" style="background: rgba(249,177,34,0.24); color: var(--uaa-navy);">Vigente</span>' : ''}
                    </div>
                    <div style="font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-top: 4px;">${escapeHTML(pub.label)}</div>
                  </div>
                  <div class="folleto-actions-row">
                    <button type="button" class="doc-pill-icon-btn"
                      data-preview-folleto="${escapeHTML(safeHref(pub.href))}"
                      data-folleto-title="${escapeHTML(pub.label)}"
                      data-folleto-year="${escapeHTML(pub.year)}"
                      title="Vista rápida de ${escapeHTML(pub.label)}"
                      aria-label="Vista rápida de ${escapeHTML(pub.label)}">
                      ${ICONS.eye}
                    </button>
                    <a href="${escapeHTML(safeHref(pub.href))}" target="_blank" rel="noopener noreferrer"
                      class="doc-pill-icon-btn"
                      title="Abrir ${escapeHTML(pub.label)} en pestaña nueva"
                      aria-label="Abrir ${escapeHTML(pub.label)} en pestaña nueva">
                      &#8599;
                    </a>
                    <a href="${escapeHTML(safeHref(pub.href))}" download
                      class="doc-pill-icon-btn"
                      title="Descargar ${escapeHTML(pub.label)}"
                      aria-label="Descargar ${escapeHTML(pub.label)}">
                      ${ICONS.download}
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>

            <div style="padding-top: 18px; border-top: 1px solid rgba(22,48,114,0.1);">
              <div class="card-section-tag" style="margin-bottom: 10px;">Colección Histórica (2005 – 2019)</div>
              <div class="doc-pills-grid">
                ${archive.map(pub => docPillHTML(pub, {
                  withQuickPreview: true,
                  withDownload: true,
                  previewScope: 'Folletos de Información'
                })).join('')}
              </div>
            </div>
            </article>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    stageEl.querySelectorAll('[data-preview-folleto]').forEach(btn => {
      btn.addEventListener('click', () => {
        const href = btn.getAttribute('data-preview-folleto') || btn.getAttribute('data-preview-pdf');
        const title = btn.getAttribute('data-folleto-title') || btn.getAttribute('data-preview-title') || 'Folleto de Información';
        const year = btn.getAttribute('data-folleto-year') || '';
        const scope = btn.getAttribute('data-preview-scope') || '';
        openModal('modalFolleto', () => {
          const iframe = document.getElementById('folletoIframe');
          const extLink = document.getElementById('folletoExternalLink');
          const titleEl = document.getElementById('modalFolletoTitle');
          const tagEl = document.getElementById('modalFolletoTag');
          if (titleEl) titleEl.textContent = title;
          if (tagEl) tagEl.textContent = year
            ? `Folleto de Información Institucional • Edición ${year}`
            : (scope || 'Folleto de Información Institucional');
          if (extLink && href) extLink.href = href;
          if (iframe && href) iframe.setAttribute('src', href);
        });
      });
    });
  }

  // --- VISTA F: SISTEMA DE INFORMACIÓN INSTITUCIONAL DE ALERTA TEMPRANA (SIIAT) Y PLATAFORMAS ---
  function renderViewSiiat() {
    stageEl.innerHTML = `
      <div class="stage-view-animate">
        <header class="stage-block-header">
          <div class="block-tag">
            <span class="tag-num">05</span>
            <span>Sistemas Institucionales</span>
            <button type="button" class="block-anchor-btn" data-view-hash="siiat" title="Copiar enlace a Sistemas">${ICONS.link}</button>
          </div>
          <h1 class="block-title">Sistemas y Tableros Institucionales</h1>
          <div class="block-lead-wrap">
            <p class="block-lead">
              Ecosistema digital de plataformas, sitios de consulta estadística y tableros interactivos
              de la Universidad Autónoma de Aguascalientes.
            </p>
          </div>
        </header>

        <div class="stage-grid systems-stage-grid">
          <article class="card span-4 report-series-card system-card ${activeSystemItem === 'siiat' ? 'is-focused-system' : ''}" data-system-card="siiat" style="background: linear-gradient(135deg, rgba(255,255,255,0.86) 0%, rgba(21,96,130,0.07) 100%);">
            <div>
              <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 18px;">
                <img src="dei/images/DGPD-Estadistica-Institucional/v2_color_logoSIIAT.png" alt="SIIAT" style="height: 120px; max-width: 100%; width: auto; object-fit: contain;">
              </div>
              <p class="metric-subtext" style="font-size: 14px; margin-bottom: 18px;">
                Herramienta institucional desarrollada en la Dirección General de Planeación y Desarrollo (DGDP) para la detección oportuna de indicadores de riesgo académico, acompañamiento
                tutorial y seguimiento preventivo de la permanencia estudiantil.
              </p>
            </div>
            <div>
              <div class="hero-metric-bar-yellow" style="max-width: 110px; margin-bottom: 16px;"></div>
              <a href="https://esiima.uaa.mx/siiat/" target="_blank" rel="noopener noreferrer" class="cta-btn-navy">
                Ingresar al sitio &#8599;
              </a>
            </div>
          </article>

          <article class="card span-4 report-series-card system-card ${activeSystemItem === 'uaa-en-numeros' ? 'is-focused-system' : ''}" data-system-card="uaa-en-numeros" style="background: linear-gradient(135deg, rgba(255,255,255,0.86) 0%, rgba(249,177,34,0.09) 100%);">
            <div>
              <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 18px;">
                <img src="dei/images/logo-med.png" alt="UAA en Números" style="height: 120px; max-width: 100%; width: auto; object-fit: contain;">
              </div>
              <p class="metric-subtext" style="font-size: 14px; margin-bottom: 18px;">
                Visualización interactiva de los principales estadísticos de la Universidad Autónoma de Aguascalientes como matrícula, oferta,
                calidad educativa, investigación, infraestructura, personal, escuelas incorporadas, egresados entre otros.
              </p>
            </div>
            <div>
              <div class="hero-metric-bar-yellow" style="max-width: 110px; margin-bottom: 16px;"></div>
              <a href="https://www.uaa.mx/dgpd/index.php/uaaennumeros/" target="_blank" rel="noopener noreferrer" class="cta-btn-navy">
                Explorar sitio &#8599;
              </a>
            </div>
          </article>

          <article class="card span-4 report-series-card system-card ${activeSystemItem === 'dashboard-eficiencia-terminal' ? 'is-focused-system' : ''}" data-system-card="dashboard-eficiencia-terminal" style="background: linear-gradient(135deg, rgba(255,255,255,0.86) 0%, rgba(22,48,114,0.07) 100%);">
            <div>
              <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 18px;">
                <img src="dei/images/DGPD-Estadistica-Institucional/Dashboard%20Eficiencia%20Terminal.png" alt="Dashboard Eficiencia Terminal" style="height: 120px; max-width: 100%; width: auto; object-fit: contain;">
              </div>
              <p class="metric-subtext" style="font-size: 14px; margin-bottom: 18px;">
                Tablero interactivo para el seguimiento de indicadores de eficiencia terminal, rezago y trayectoria académica en la Universidad Autónoma de Aguascalientes.
              </p>
            </div>
            <div>
              <div class="hero-metric-bar-yellow" style="max-width: 110px; margin-bottom: 16px;"></div>
              <a href="https://prueba-celular-et.vercel.app/" target="_blank" rel="noopener noreferrer" class="cta-btn-navy">
                Explorar Dashboard &#8599;
              </a>
            </div>
          </article>
        </div>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);

    stageEl.querySelectorAll('.systems-stage-grid .system-card[data-system-card]').forEach(card => {
      card.addEventListener('click', event => {
        if (event.target.closest('a')) return;
        const sysId = card.getAttribute('data-system-card');
        if (!sysId || sysId === activeSystemItem) return;
        activeSystemItem = sysId;
        stageEl.querySelectorAll('.systems-stage-grid .system-card').forEach(c => {
          c.classList.toggle('is-focused-system', c === card);
        });
        updateNavHighlight('siiat');
      });
    });
  }

  // --- VISTA G: NOSOTROS ---
  function renderViewNosotros() {
    stageEl.innerHTML = `
      <div class="stage-view-animate">
        <header class="stage-block-header">
          <div class="block-tag">
            <span class="tag-num">DEI</span>
            <span>Marco Normativo Institucional</span>
            <button type="button" class="block-anchor-btn" data-view-hash="nosotros" title="Copiar enlace a Nosotros">${ICONS.link}</button>
          </div>
          <h1 class="block-title">Nosotros</h1>
          <div class="block-lead-wrap">
            <p class="block-lead">
              Fundamento orgánico y atribuciones del <strong>Departamento de Estadística Institucional</strong>.
            </p>
          </div>
        </header>

        <div class="stage-grid">
          <article class="card span-12" style="background: linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(22,48,114,0.05) 100%); padding: clamp(24px, 3.5vw, 40px);">
            <div class="flex-row-between" style="flex-wrap: wrap; align-items: center; margin-bottom: 22px;">
              <div class="flex-row-start">
                <div class="icon-box lg icon-navy">${ICONS.book}</div>
                <div>
                  <div class="card-section-tag">${escapeHTML(DATA.nosotros.marcoLegal)}</div>
                  <h2 class="card-title xl">${escapeHTML(DATA.nosotros.articulo)}</h2>
                </div>
              </div>
              <img src="dei/images/DEI.png" alt="Departamento de Estadística Institucional" style="height: 40px; width: auto; object-fit: contain;">
            </div>

            <div style="padding: 22px 26px; border-radius: 22px; background: rgba(255,255,255,0.88); border: 1px solid rgba(22,48,114,0.1); border-left: 5px solid var(--uaa-navy);">
              ${DATA.nosotros.intro ? `<p style="font-size: clamp(14.5px, 1.35vw, 16.5px); font-weight: 700; color: var(--uaa-navy); margin-bottom: 10px;">${escapeHTML(DATA.nosotros.intro)}</p>` : ''}
              <p style="font-size: clamp(15.5px, 1.5vw, 18px); line-height: 1.72; color: var(--text-primary); text-align: justify;">
                ${escapeHTML(DATA.nosotros.fraccion)}
              </p>
            </div>

            <div style="margin-top: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
              <div class="hero-metric-bar-yellow" style="max-width: 140px;"></div>
              <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;">
                ${DATA.nosotros.referenciaHref ? `<a href="${escapeHTML(safeHref(DATA.nosotros.referenciaHref))}" target="_blank" rel="noopener noreferrer" class="cta-btn-navy" style="padding: 8px 16px; font-size: 12.5px;">${escapeHTML(DATA.nosotros.referenciaLabel || 'Consultar documento normativo')} &#8599;</a>` : ''}
                <button type="button" class="drawer-toggle-btn" id="gotoOrgFromNosotros">Ver estructura organizacional (Organigrama) &#8594;</button>
              </div>
            </div>
            </article>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    document.getElementById('gotoOrgFromNosotros')?.addEventListener('click', () => selectView('organigrama'));
  }

  // --- VISTA H: ORGANIGRAMA ---
  function renderViewOrganigrama() {
    stageEl.innerHTML = `
      <div class="stage-view-animate">
        <header class="stage-block-header">
          <div class="block-tag">
            <span class="tag-num">DEI</span>
            <span>Estructura Organizacional</span>
            <button type="button" class="block-anchor-btn" data-view-hash="organigrama" title="Copiar enlace a Organigrama">${ICONS.link}</button>
          </div>
          <h1 class="block-title">Organigrama</h1>
          <div class="block-lead-wrap">
            <p class="block-lead">
              <strong>${escapeHTML(DATA.organigrama.titulo)}</strong>.
            </p>
            <div class="block-date">Código: ${escapeHTML(DATA.organigrama.codigo)} &bull; Act. ${escapeHTML(DATA.organigrama.actualizacion)}</div>
          </div>
        </header>

        <div class="stage-grid">
          <article class="card span-12">
            <div class="flex-row-between" style="flex-wrap: wrap; align-items: center; margin-bottom: 18px;">
              <div class="flex-row-start">
                <div class="icon-box lg icon-teal">${ICONS.org}</div>
                <div>
                  <div class="card-section-tag">Emisión: ${escapeHTML(DATA.organigrama.emision)}</div>
                  <h2 class="card-title lg">${escapeHTML(DATA.organigrama.titulo)}</h2>
                </div>
              </div>
              <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button type="button" id="stageOpenOrgModalBtn" class="drawer-toggle-btn">Vista previa del PDF oficial</button>
                <a href="${escapeHTML(safeHref(DATA.organigrama.pdfHref))}" target="_blank" rel="noopener noreferrer" class="cta-btn-navy">
                  Abrir PDF original &#8599;
                </a>
              </div>
            </div>

            <div class="org-chart-stage" role="img" aria-label="Organigrama del Departamento de Estadística Institucional">
              <div class="org-node org-node--top">
                <div class="org-node-icon" aria-hidden="true">${ICONS.building}</div>
                <div class="org-node-body">
                  <span class="org-node-tag">Dirección General</span>
                  <div class="org-node-role">Director General de Planeación y Desarrollo</div>
                </div>
              </div>

              <div class="org-stem-v"></div>

              <div class="org-node org-node--chief">
                <div class="org-node-icon" aria-hidden="true">${ICONS.org}</div>
                <div class="org-node-body">
                  <span class="org-node-tag">Jefatura de Departamento</span>
                  <div class="org-node-role">Jefe del Departamento de Estadística Institucional</div>
                </div>
              </div>

              <div class="org-staff-branch">
                <div></div>
                <div class="org-staff-center-line"></div>
                <div class="org-staff-right">
                  <div class="org-stem-h"></div>
                  <div class="org-node org-node--staff">
                    <div class="org-node-icon" aria-hidden="true">${ICONS.folder}</div>
                    <div class="org-node-body">
                      <span class="org-node-tag">Apoyo Administrativo</span>
                      <div class="org-node-role">Auxiliar Administrativo</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="org-node org-node--ops">
                <div class="org-node-icon" aria-hidden="true">${ICONS['chart-bar']}</div>
                <div class="org-node-body">
                  <span class="org-node-tag">Área Operativa</span>
                  <div class="org-node-role">Encargado de Procesos Estadísticos</div>
                </div>
              </div>

              <div class="org-stem-v"></div>

              <div class="org-node org-node--support">
                <div class="org-node-icon" aria-hidden="true">${ICONS.laptop}</div>
                <div class="org-node-body">
                  <span class="org-node-tag">Soporte Operativo</span>
                  <div class="org-node-role">Asistente del Departamento</div>
                </div>
              </div>
            </div>

            <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(22,48,114,0.1); font-size: 12.5px; color: var(--text-secondary); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px;">
              <span><strong>Elaborado por:</strong> ${escapeHTML(DATA.organigrama.elaboradoPor)}</span>
              <span><strong>Revisado por:</strong> ${escapeHTML(DATA.organigrama.revisadoPor)}</span>
              <span><strong>Aprobado por:</strong> ${escapeHTML(DATA.organigrama.aprobadoPor)}</span>
            </div>
            </article>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    document.getElementById('stageOpenOrgModalBtn')?.addEventListener('click', () => {
      openModal('modalOrganigrama', () => {
        const iframe = document.getElementById('organigramaIframe');
        if (iframe && !iframe.getAttribute('src')) {
          iframe.setAttribute('src', iframe.getAttribute('data-src'));
        }
      });
    });
  }

  // --- VISTA I: CONTACTO (IDÉNTICA AL BLOQUE DE CONTACTO DE UAA EN NÚMEROS) ---
  function renderViewContacto() {
    stageEl.innerHTML = `
      <div class="stage-view-animate">
        <header class="stage-block-header">
          <div class="block-tag">
            <span class="tag-num">DEI</span>
            <span>Contacto Directo</span>
            <button type="button" class="block-anchor-btn" data-view-hash="contacto" title="Copiar enlace a Contacto">${ICONS.link}</button>
          </div>
          <h1 class="block-title">¿Tienes alguna duda?</h1>
          <div class="block-lead-wrap">
            <p class="block-lead">
              Si requieres mayor detalle o información adicional sobre la estadística institucional, no dudes en ponerte
              en contacto con nosotros.
            </p>
          </div>
        </header>

        <div class="stage-grid">
          <article class="card span-12" style="padding: clamp(30px, 4.5vw, 48px) clamp(20px, 3.5vw, 38px); display: flex; flex-direction: column; gap: 34px; align-items: center; text-align: center;">
            <div>
              <div class="icon-box lg icon-navy" style="margin: 0 auto 16px; width: 62px; height: 62px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 30px; height: 30px;">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <h2 class="card-title xl" style="margin-bottom: 10px;">Escríbenos a nuestro correo</h2>
              <a href="mailto:${escapeHTML(DATA.contacto.correo)}" class="email-link">${escapeHTML(DATA.contacto.correo)}</a>
              <div style="margin-top: 12px;">
                <button type="button" id="stageCopyEmailBtn" class="drawer-toggle-btn">Copiar dirección de correo</button>
              </div>
            </div>

            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 28px; width: 100%; border-top: 1px solid rgba(22,48,114,0.1); padding-top: 30px;">
              <div style="flex: 1; min-width: 210px;">
                <div style="font-family: var(--font-display); font-size: 12.5px; font-weight: 700; color: var(--uaa-navy); text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.06em;">Dirección</div>
                <div class="metric-subtext">Av. Universidad # 940, Ciudad Universitaria, C.P. 20100<br>Aguascalientes, Ags., México.</div>
              </div>
              <div style="flex: 1; min-width: 210px;">
                <div style="font-family: var(--font-display); font-size: 12.5px; font-weight: 700; color: var(--uaa-navy); text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.06em;">Teléfono</div>
                <div class="metric-subtext">${escapeHTML(DATA.contacto.telefono)}<br>${escapeHTML(DATA.contacto.extension)}</div>
              </div>
              <div style="flex: 1; min-width: 210px;">
                <div style="font-family: var(--font-display); font-size: 12.5px; font-weight: 700; color: var(--uaa-navy); text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.06em;">Ubicación Física</div>
                <div class="metric-subtext">${escapeHTML(DATA.contacto.ubicacion)}<br>Ciudad Universitaria</div>
              </div>
            </div>
            </article>
          </div>
        </section>
      </div>
    `;

    animateCountersIn(stageEl);
    bindStageCopyAnchor(stageEl);
    document.getElementById('stageCopyEmailBtn')?.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(DATA.contacto.correo).then(() => {
          showCopyToast(`Correo copiado: ${DATA.contacto.correo}`);
        });
      }
    });
  }

  // =========================================================================
  // 4. CONTROLADOR CENTRAL DE CAMBIO DE MÓDULO
  // =========================================================================
  let homeCarouselTimer = 0;

  function clearHomeCarouselTimer() {
    if (homeCarouselTimer) {
      window.clearInterval(homeCarouselTimer);
      homeCarouselTimer = 0;
    }
  }

  function selectView(viewKey, options = {}) {
    clearHomeCarouselTimer();
    const validViews = new Set(['inicio', 'trimestrales', 'reportes', 'estudios', 'publicaciones', 'siiat', 'nosotros', 'organigrama', 'contacto']);
    const next = validViews.has(viewKey) ? viewKey : 'inicio';
    activeView = next;

    updateNavHighlight(next);

    if (!options.skipHash) {
      window.history.replaceState(null, '', next === 'inicio' ? window.location.pathname + window.location.search : `${window.location.pathname}${window.location.search}#${next}`);
    }

    trackEvent('view_change', {
      view_name: next,
      page_path: next === 'inicio' ? '/' : `/#${next}`
    });
    if (typeof window.clarity === 'function') {
      try { window.clarity('set', 'vista', next); } catch (_) { /* ignore */ }
    }

    switch (next) {
      case 'trimestrales':
        renderViewTrimestrales(Boolean(options.highlightInstitucional));
        break;
      case 'reportes':
        if (options.resetGroup) currentRepGroup = 'todos';
        renderViewReportes(options.highlightSlug || null);
        break;
      case 'estudios':
        renderViewEstudios(options.highlightSlug || null);
        break;
      case 'publicaciones':
        renderViewPublicaciones();
        break;
      case 'siiat':
        renderViewSiiat();
        break;
      case 'nosotros':
        renderViewNosotros();
        break;
      case 'organigrama':
        renderViewOrganigrama();
        break;
      case 'contacto':
        renderViewContacto();
        break;
      case 'inicio':
      default:
        renderViewInicio();
        break;
    }

    // En móvil/tablet, desplazar suavemente al escenario derecho al elegir un módulo
    if (options.fromUserClick && window.innerWidth <= 1060) {
      document.getElementById('detailStageWrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Eventos de los módulos agrupados a la izquierda
  const modulesSidebar = document.querySelector('.modules-sidebar');
  const sidebarPinToggle = document.getElementById('sidebarPinToggle');
  const workspaceSplit = document.querySelector('.workspace-split');
  const SIDEBAR_PIN_KEY = 'dei.sidebarPinned.v2';
  const SIDEBAR_OPEN_DELAY = 140;   // intención de hover: evita aperturas al pasar de largo
  const SIDEBAR_CLOSE_DELAY = 220;  // margen para salir y volver sin que el menú parpadee
  let sidebarPinnedOpen = true;
  // Tras desfijar con el puntero encima, se ignora el hover hasta que el puntero salga del menú.
  let sidebarHoverSuppressed = false;
  let sidebarHoverTimer = 0;
  try {
    const savedPin = localStorage.getItem(SIDEBAR_PIN_KEY);
    if (savedPin !== null) sidebarPinnedOpen = savedPin === '1';
  } catch (e) { /* almacenamiento no disponible */ }

  function saveSidebarPin() {
    try { localStorage.setItem(SIDEBAR_PIN_KEY, sidebarPinnedOpen ? '1' : '0'); } catch (e) { /* sin persistencia */ }
  }

  function syncSidebarRail() {
    if (!modulesSidebar) return;
    const pointerHover = !sidebarHoverSuppressed && window.matchMedia('(hover: hover)').matches && modulesSidebar.matches(':hover');
    // Solo el foco por teclado mantiene abierto el menú; un clic con el ratón no debe dejarlo expandido.
    const focusWithin = !sidebarHoverSuppressed && !!modulesSidebar.querySelector(':focus-visible');
    const expanded = sidebarPinnedOpen || pointerHover || focusWithin;
    modulesSidebar.classList.toggle('is-expanded', expanded);
    modulesSidebar.classList.toggle('is-pinned', sidebarPinnedOpen);
    workspaceSplit?.classList.toggle('is-sidebar-pinned', sidebarPinnedOpen);
    if (sidebarPinToggle) {
      const label = sidebarPinnedOpen ? 'Desfijar menú' : 'Fijar menú abierto';
      sidebarPinToggle.setAttribute('aria-pressed', sidebarPinnedOpen ? 'true' : 'false');
      sidebarPinToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      sidebarPinToggle.setAttribute('aria-label', label);
      sidebarPinToggle.title = label;
    }
  }

  function scheduleSidebarSync(delay) {
    clearTimeout(sidebarHoverTimer);
    sidebarHoverTimer = setTimeout(syncSidebarRail, delay);
  }

  syncSidebarRail();

  modulesSidebar?.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    scheduleSidebarSync(SIDEBAR_OPEN_DELAY);
  });
  modulesSidebar?.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    sidebarHoverSuppressed = false;
    if (!sidebarPinnedOpen && modulesSidebar.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    scheduleSidebarSync(SIDEBAR_CLOSE_DELAY);
  });
  modulesSidebar?.addEventListener('focusin', () => scheduleSidebarSync(0));
  modulesSidebar?.addEventListener('focusout', () => scheduleSidebarSync(0));
  sidebarPinToggle?.addEventListener('click', event => {
    event.stopPropagation();
    clearTimeout(sidebarHoverTimer);
    sidebarPinnedOpen = !sidebarPinnedOpen;
    // Al desfijar, el menú se contrae aunque el cursor siga encima.
    sidebarHoverSuppressed = !sidebarPinnedOpen;
    saveSidebarPin();
    if (event.detail > 0) sidebarPinToggle.blur();
    syncSidebarRail();
  });
  document.addEventListener('pointerdown', event => {
    if (sidebarPinnedOpen || modulesSidebar?.contains(event.target)) return;
    if (modulesSidebar?.contains(document.activeElement)) document.activeElement.blur();
    scheduleSidebarSync(0);
  });

  document.querySelectorAll('.module-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Enlaces externos: se abren en otra pestaña sin cambiar el bloque seleccionado.
      if (btn.dataset.system) return;
      activeExternalSystem = '';
      if (btn.dataset.systemId) activeSystemItem = btn.dataset.systemId;
      selectView(btn.getAttribute('data-module'), { fromUserClick: true });
    });
  });

  // Eventos de la barra superior (Inicio | Nosotros | Organigrama | Contacto)
  document.querySelectorAll('.top-inst-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-top-view');
      if (target === 'estadisticas') {
        selectView('inicio', { fromUserClick: true });
      } else {
        selectView(target, { fromUserClick: true });
      }
    });
  });

  document.querySelectorAll('[data-select-view]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      selectView(el.getAttribute('data-select-view'));
    });
  });

  // =========================================================================
  // 5. MODALES (SPOTLIGHT SEARCH, TABLA TRIMESTRAL, ORGANIGRAMA PDF) Y TOAST
  // =========================================================================
  function syncModalScrollLock() {
    const anyOpen = document.querySelector('.glass-modal-overlay.open') !== null;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function openModal(id, onOpen) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (typeof onOpen === 'function') onOpen();
    modal.classList.add('open');
    syncModalScrollLock();
  }

  function bindModalDismiss(id, closeBtnId, onClose) {
    const modal = document.getElementById(id);
    const closeBtn = document.getElementById(closeBtnId);
    if (!modal) return;
    const closeModal = () => {
      modal.classList.remove('open');
      syncModalScrollLock();
      if (typeof onClose === 'function') onClose();
    };
    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  bindModalDismiss('modalSpotlight', 'closeModalSpotlight');
  bindModalDismiss('modalTrimestrales', 'closeModalTrimestrales');
  bindModalDismiss('modalOrganigrama', 'closeModalOrganigrama');
  bindModalDismiss('modalPresentacion', 'closeModalPresentacion');
  bindModalDismiss('modalFolleto', 'closeModalFolleto');
  bindModalDismiss('modalCarouselMedia', 'closeModalCarouselMedia', () => {
    const stageMediaEl = document.getElementById('carouselMediaStage');
    if (stageMediaEl) stageMediaEl.innerHTML = '';
  });

  // Spotlight modal
  const spotlightInput = document.getElementById('spotlightInput');
  const spotlightMeta = document.getElementById('spotlightMeta');
  const spotlightResults = document.getElementById('spotlightResults');

  let searchTrackTimer = null;

  function updateSpotlightResults(val) {
    if (!spotlightResults || !spotlightMeta) return;
    if (!val.trim()) {
      clearTimeout(searchTrackTimer);
      spotlightMeta.textContent = `Escribe para buscar entre los ${TOTAL_OFFICIAL_DOCS} documentos oficiales y sistemas del portal.`;
      spotlightResults.innerHTML = '';
      return;
    }
    const { count, html } = renderSearchResultsHTML(val, 60);
    spotlightMeta.textContent = `${count} ${count === 1 ? 'documento encontrado' : 'documentos encontrados'}`;
    spotlightResults.innerHTML = html;

    const term = val.trim();
    if (term.length >= 2) {
      clearTimeout(searchTrackTimer);
      searchTrackTimer = setTimeout(() => {
        trackEvent('search', { search_term: term, results_count: count });
      }, 700);
    }
  }

  document.getElementById('openSpotlightBtn')?.addEventListener('click', () => {
    openModal('modalSpotlight', () => {
      updateSpotlightResults(spotlightInput ? spotlightInput.value : '');
      setTimeout(() => spotlightInput?.focus(), 60);
    });
  });

  spotlightInput?.addEventListener('input', () => updateSpotlightResults(spotlightInput.value));

  document.querySelectorAll('[data-spot-query]').forEach(chip => {
    chip.addEventListener('click', () => {
      if (!spotlightInput) return;
      const q = chip.getAttribute('data-spot-query') || '';
      spotlightInput.value = q;
      updateSpotlightResults(q);
      spotlightInput.focus();
    });
  });

  // Tabla comparativa trimestral en modal
  function renderModalTrimestrales(filterText = '') {
    const tbody = document.querySelector('#tablaTrimestrales tbody');
    const countEl = document.getElementById('modalTrimCount');
    if (!tbody) return;

    const q = normalizeText(filterText);
    const rows = [];
    let totalDocsShown = 0;

    DATA.informesTrimestrales.forEach(amb => {
      const byYear = groupDocsByYear(amb.docs);
      byYear.forEach(([yr, list]) => {
        const rowText = normalizeText(`${amb.ambito} ${yr} ${list.map(d => d.quarter).join(' ')}`);
        if (q && !q.split(' ').every(tok => rowText.includes(tok))) return;
        totalDocsShown += list.length;
        rows.push(`
          <tr>
            <td>${escapeHTML(amb.ambito)}</td>
            <td style="font-weight: 700; color: var(--uaa-teal); font-variant-numeric: tabular-nums;">${escapeHTML(yr)}</td>
            <td>
              <div class="doc-pills-grid">
                ${list.map(doc => docPillHTML(doc, {
                  customLabel: doc.quarter,
                  withQuickPreview: true,
                  withDownload: true,
                  previewScope: `Informe Trimestral • ${amb.ambito}`
                })).join('')}
              </div>
            </td>
          </tr>
        `);
      });
    });

    tbody.innerHTML = rows.join('') || `<tr><td colspan="3" style="text-align:center; padding: 24px;">No se encontraron coincidencias para "${escapeHTML(filterText)}".</td></tr>`;
    if (countEl) countEl.textContent = `${totalDocsShown} informes mostrados`;
  }

  const modalTrimSearch = document.getElementById('modalTrimSearch');
  modalTrimSearch?.addEventListener('input', () => renderModalTrimestrales(modalTrimSearch.value));

  document.addEventListener('click', (event) => {
    const pdfBtn = event.target.closest('[data-preview-pdf]');
    if (!pdfBtn) return;
    const href = pdfBtn.getAttribute('data-preview-pdf');
    const title = pdfBtn.getAttribute('data-preview-title') || 'Vista previa';
    const scope = pdfBtn.getAttribute('data-preview-scope') || '';
    openModal('modalFolleto', () => {
      const iframe = document.getElementById('folletoIframe');
      const extLink = document.getElementById('folletoExternalLink');
      const titleEl = document.getElementById('modalFolletoTitle');
      const tagEl = document.getElementById('modalFolletoTag');
      if (titleEl) titleEl.textContent = title;
      if (tagEl) tagEl.textContent = scope || 'Documento oficial';
      if (extLink && href) extLink.href = href;
      if (iframe && href) iframe.setAttribute('src', href);
    });
    if (pdfBtn) {
      const href = pdfBtn.getAttribute('data-preview-pdf');
      const title = pdfBtn.getAttribute('data-preview-title') || 'Vista previa';
      const scope = pdfBtn.getAttribute('data-preview-scope') || '';
      trackEvent('doc_action', {
        action_type: 'preview',
        doc_title: title,
        doc_href: href || '',
        doc_section: scope || activeView
      });
      openModal('modalFolleto', () => {
        const iframe = document.getElementById('folletoIframe');
        const extLink = document.getElementById('folletoExternalLink');
        const titleEl = document.getElementById('modalFolletoTitle');
        const tagEl = document.getElementById('modalFolletoTag');
        if (titleEl) titleEl.textContent = title;
        if (tagEl) tagEl.textContent = scope || 'Documento oficial';
        if (extLink && href) extLink.href = href;
        if (iframe && href) iframe.setAttribute('src', href);
      });
      return;
    }

    const folletoBtn = event.target.closest('[data-preview-folleto]');
    if (folletoBtn) {
      trackEvent('doc_action', {
        action_type: 'preview',
        doc_title: folletoBtn.getAttribute('data-folleto-title') || 'Folleto de Información',
        doc_href: folletoBtn.getAttribute('data-preview-folleto') || '',
        doc_section: activeView
      });
      return;
    }

    const docLink = event.target.closest('.doc-pill a[href], a.doc-pill[href], .search-result-item[href], .center-latest-quick[href], .est-featured-presentation a[href]');
    if (docLink) {
      const isDownload = docLink.hasAttribute('download');
      const pill = docLink.closest('.doc-pill');
      const title = pill?.querySelector('.doc-pill-main')?.textContent?.trim()
        || docLink.getAttribute('aria-label')
        || docLink.getAttribute('title')
        || docLink.textContent?.trim()
        || '';
      trackEvent('doc_action', {
        action_type: isDownload ? 'download' : 'open',
        doc_title: title,
        doc_href: docLink.getAttribute('href') || '',
        doc_section: activeView
      });
    }
  });

  // Atajos de teclado: "/" o Ctrl+K para buscador, Escape para cerrar modales
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.glass-modal-overlay.open').forEach(m => m.classList.remove('open'));
      syncModalScrollLock();
      return;
    }
    const tag = document.activeElement ? document.activeElement.tagName : '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';
    if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      document.getElementById('openSpotlightBtn')?.click();
    }
  });

  let toastTimer = null;
  function showCopyToast(msg) {
    const toast = document.getElementById('copyToast');
    const text = document.getElementById('copyToastText');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  // =========================================================================
  // 6. RETROCOMPATIBILIDAD CON PARÁMETROS URL Y HASHES
  // =========================================================================
  function initInitialRoute() {
    const params = new URLSearchParams(window.location.search);
    const banner = document.getElementById('queryFilterBanner');
    const bannerLabel = document.getElementById('queryFilterLabel');
    const resetBtn = document.getElementById('queryFilterResetBtn');

    function showBanner(txt) {
      if (banner && bannerLabel) {
        bannerLabel.textContent = txt;
        banner.classList.add('is-visible');
      }
    }

    resetBtn?.addEventListener('click', () => {
      banner?.classList.remove('is-visible');
      window.history.replaceState(null, '', window.location.pathname);
      selectView('inicio');
    });

    if (params.get('ofe_edu') === '1') {
      showBanner('Acceso directo: Reportes Educativos • Oferta Educativa');
      selectView('reportes', { highlightSlug: 'oferta-educativa', resetGroup: true, skipHash: true });
      return;
    }
    if (params.get('mat_est') === '1') {
      showBanner('Acceso directo: Reportes Educativos • Matrícula Estudiantil');
      selectView('reportes', { highlightSlug: 'matricula-estudiantil', resetGroup: true, skipHash: true });
      return;
    }
    if (params.get('inf_trim_inst') === '1') {
      showBanner('Acceso directo: Informe Trimestral Institucional');
      selectView('trimestrales', { highlightInstitucional: true, skipHash: true });
      return;
    }
    if (params.get('est_esp') === '1') {
      showBanner('Acceso directo: Estudios Especiales • Nivel Socioeconómico');
      selectView('estudios', { highlightSlug: 'nivel-socioeconomico', skipHash: true });
      return;
    }
    if (params.get('info_trim') === '1') {
      selectView('trimestrales', { skipHash: true });
      return;
    }
    if (params.get('rep_ed') === '1') {
      selectView('reportes', { skipHash: true });
      return;
    }
    if (params.get('pub_esp') === '1') {
      selectView('publicaciones', { skipHash: true });
      return;
    }

    const hash = window.location.hash.replace(/^#/, '').trim().toLowerCase();
    const hashMap = {
      inicio: 'inicio',
      trimestrales: 'trimestrales',
      'bloque-01': 'trimestrales',
      reportes: 'reportes',
      'bloque-02': 'reportes',
      estudios: 'estudios',
      'bloque-03': 'estudios',
      publicaciones: 'publicaciones',
      'bloque-04': 'publicaciones',
      siiat: 'siiat',
      'bloque-05': 'siiat',
      nosotros: 'nosotros',
      organigrama: 'organigrama',
      contacto: 'contacto',
      contact: 'contacto'
    };
    selectView(hashMap[hash] || 'inicio', { skipHash: true });
  }

  initInitialRoute();
})();
