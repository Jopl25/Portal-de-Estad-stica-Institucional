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
    // Encode spaces if any while preserving slashes and query strings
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

  // Íconos SVG limpios estilo Lucide / UAA en Números
  const ICONS = {
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    xlsx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>',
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
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>'
  };

  function docPillHTML(doc, { isLatest = false, customLabel = null } = {}) {
    const isXlsx = doc.format === 'XLSX';
    const cls = [
      'doc-pill',
      isXlsx ? 'doc-pill--xlsx' : '',
      isLatest ? 'doc-pill--latest' : ''
    ].filter(Boolean).join(' ');
    const icon = isXlsx ? ICONS.xlsx : ICONS.pdf;
    const text = customLabel || doc.label.replace(/\s+/g, ' ').trim();
    return `<a href="${escapeHTML(safeHref(doc.href))}" target="_blank" rel="noopener noreferrer" class="${cls}" title="Abrir ${escapeHTML(text)} (${doc.format})">
      ${icon}
      <span>${escapeHTML(text)}</span>
    </a>`;
  }

  // =========================================================================
  // 1. ÍNDICE DE BÚSQUEDA GLOBAL (100% DE LOS RECURSOS)
  // =========================================================================
  const SEARCH_INDEX = [];

  function registerSearchItem(item) {
    SEARCH_INDEX.push({
      ...item,
      searchBlob: normalizeText(`${item.category} ${item.title} ${item.scope || ''} ${item.period || ''} ${item.format || ''} ${item.keywords || ''}`)
    });
  }

  // Indexar Informes Trimestrales
  DATA.informesTrimestrales.forEach(amb => {
    amb.docs.forEach(d => {
      registerSearchItem({
        category: 'Informes Trimestrales',
        title: `Informe Trimestral — ${amb.ambito}`,
        scope: amb.ambito,
        period: d.label.replace(/\s+/g, ' ').trim(),
        href: d.href,
        format: d.format,
        keywords: amb.isInstitucional ? 'institucional trimestral' : 'centro academico trimestral'
      });
    });
  });

  // Indexar Reportes Educativos
  DATA.reportesEducativos.forEach(rep => {
    if (rep.hasSubgroups) {
      rep.subgroups.forEach(sg => {
        sg.docs.forEach(d => {
          registerSearchItem({
            category: 'Reportes Educativos',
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

  // Indexar Estudios Especiales
  DATA.estudiosEspeciales.forEach(est => {
    est.entries.forEach(entry => {
      entry.files.forEach(f => {
        const periodLabel = entry.files.length > 1 ? `${entry.period} (${f.label})` : entry.period;
        registerSearchItem({
          category: 'Estudios Especiales',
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

  // Indexar Publicaciones (Folletos)
  DATA.publicaciones.forEach(pub => {
    registerSearchItem({
      category: 'Publicaciones',
      title: pub.label,
      scope: 'Institucional',
      period: `Edición ${pub.year}`,
      href: pub.href,
      format: pub.format,
      keywords: 'folleto bolsillo anuario resumen'
    });
  });

  // Indexar Organigrama y Plataformas
  registerSearchItem({
    category: 'Marco Institucional',
    title: DATA.organigrama.titulo,
    scope: 'DEI • DGPD',
    period: `Código ${DATA.organigrama.codigo}`,
    href: DATA.organigrama.pdfHref,
    format: 'PDF',
    keywords: 'organigrama estructura organizacional departamento estadistica'
  });

  DATA.plataformas.forEach(plat => {
    registerSearchItem({
      category: 'Plataformas Digitales',
      title: plat.title,
      scope: plat.tag,
      period: plat.subtitle,
      href: plat.href,
      format: 'WEB',
      keywords: 'sistema plataforma tablero interactivo alerta temprana siiat uaa en numeros'
    });
  });

  // =========================================================================
  // 2. RENDERIZADO BLOQUE 01: INFORMES TRIMESTRALES
  // =========================================================================
  let currentTrimYear = 'todos';

  function groupDocsByYear(docs) {
    const map = new Map();
    docs.forEach(d => {
      const y = d.year || 'Otros';
      if (!map.has(y)) map.set(y, []);
      map.get(y).push(d);
    });
    return Array.from(map.entries());
  }

  function renderInformesTrimestrales() {
    const inst = DATA.informesTrimestrales[0];
    const centers = DATA.informesTrimestrales.slice(1);
    const instCard = document.getElementById('trimInstitucionalCard');
    const treeEl = document.getElementById('trimCentersTree');

    if (inst && instCard) {
      const filteredInstDocs = currentTrimYear === 'todos'
        ? inst.docs
        : inst.docs.filter(d => d.year === currentTrimYear);

      const yearGroups = groupDocsByYear(filteredInstDocs);
      const latestDoc = inst.docs[0];

      const yearsHTML = yearGroups.length > 0
        ? yearGroups.map(([yr, list], gIdx) => `
          <div class="year-row-group" style="margin-left: 0;">
            <div class="year-row-label">${escapeHTML(yr)}</div>
            <div class="doc-pills-grid">
              ${list.map((doc, dIdx) => docPillHTML(doc, {
                isLatest: currentTrimYear === 'todos' && gIdx === 0 && dIdx === 0,
                customLabel: doc.quarter
              })).join('')}
            </div>
          </div>
        `).join('')
        : `<p class="metric-subtext">No hay informes institucionales registrados para el año ${escapeHTML(currentTrimYear)}.</p>`;

      instCard.innerHTML = `
        <div class="flex-row-between" style="flex-wrap: wrap; align-items: center; margin-bottom: 18px;">
          <div class="flex-row-start" style="margin-bottom: 0;">
            <div class="icon-box lg icon-navy">${ICONS['chart-bar']}</div>
            <div>
              <div class="card-section-tag">Nivel General Universitario &bull; ${inst.docs.length} Informes</div>
              <h3 class="card-title xl">Informe Trimestral Institucional</h3>
            </div>
          </div>
          ${latestDoc ? `<a href="${escapeHTML(safeHref(latestDoc.href))}" target="_blank" rel="noopener noreferrer" class="cta-btn-navy">
            Último informe: ${escapeHTML(latestDoc.label.replace(/\s+/g, ' '))} &#8599;
          </a>` : ''}
        </div>
        <div style="display: flex; flex-direction: column; gap: 6px;">
          ${yearsHTML}
        </div>
      `;
    }

    if (treeEl) {
      treeEl.innerHTML = centers.map((center) => {
        const filteredDocs = currentTrimYear === 'todos'
          ? center.docs
          : center.docs.filter(d => d.year === currentTrimYear);

        if (currentTrimYear !== 'todos' && filteredDocs.length === 0) {
          return '';
        }

        const yearGroups = groupDocsByYear(filteredDocs);
        const latest = filteredDocs[0] || center.docs[0];
        const autoExpand = currentTrimYear !== 'todos';

        return `
          <div class="center-tree-group ${autoExpand ? 'is-expanded' : ''}" data-center-id="${escapeHTML(center.id)}">
            <div class="center-tree-header" role="button" tabindex="0" aria-expanded="${autoExpand ? 'true' : 'false'}">
              <div class="center-tree-left">
                <span class="center-toggle" aria-hidden="true"></span>
                <span class="center-building-icon" aria-hidden="true"></span>
                <span class="center-tree-name">${escapeHTML(center.ambito)}</span>
              </div>
              <div class="center-tree-right">
                ${latest ? `<a href="${escapeHTML(safeHref(latest.href))}" target="_blank" rel="noopener noreferrer" class="center-latest-quick" data-stop-toggle="true" title="Abrir informe más reciente de ${escapeHTML(center.ambito)}">
                  ${escapeHTML(latest.label.replace(/\s+/g, ' '))} &#8599;
                </a>` : ''}
                <span class="center-count-badge">${filteredDocs.length} PDF</span>
              </div>
            </div>
            <div class="center-tree-body">
              ${yearGroups.map(([yr, list], gIdx) => `
                <div class="year-row-group">
                  <div class="year-row-label">${escapeHTML(yr)}</div>
                  <div class="doc-pills-grid">
                    ${list.map((doc, dIdx) => docPillHTML(doc, {
                      isLatest: currentTrimYear === 'todos' && gIdx === 0 && dIdx === 0,
                      customLabel: doc.quarter
                    })).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('') || `<p class="metric-subtext" style="padding: 12px 4px;">Los informes trimestrales por Centro Académico están disponibles a partir del año 2022 (en 2021 se cuenta con la serie Institucional arriba).</p>`;

      bindTreeHeaders(treeEl);
    }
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

  // Controles de Bloque 01
  const trimYearFilter = document.getElementById('trimYearFilter');
  if (trimYearFilter) {
    trimYearFilter.querySelectorAll('.segment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        trimYearFilter.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTrimYear = btn.getAttribute('data-year') || 'todos';
        renderInformesTrimestrales();
      });
    });
  }

  const trimExpandAllBtn = document.getElementById('trimExpandAllBtn');
  const trimCollapseAllBtn = document.getElementById('trimCollapseAllBtn');
  if (trimExpandAllBtn) {
    trimExpandAllBtn.addEventListener('click', () => {
      document.querySelectorAll('#trimCentersTree .center-tree-group').forEach(g => {
        g.classList.add('is-expanded');
        const h = g.querySelector('.center-tree-header');
        if (h) h.setAttribute('aria-expanded', 'true');
      });
    });
  }
  if (trimCollapseAllBtn) {
    trimCollapseAllBtn.addEventListener('click', () => {
      document.querySelectorAll('#trimCentersTree .center-tree-group').forEach(g => {
        g.classList.remove('is-expanded');
        const h = g.querySelector('.center-tree-header');
        if (h) h.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Modal Tabla Comparativa de Informes Trimestrales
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
                ${list.map(doc => docPillHTML(doc, { customLabel: doc.quarter })).join('')}
              </div>
            </td>
          </tr>
        `);
      });
    });

    tbody.innerHTML = rows.join('') || `<tr><td colspan="3" style="text-align:center; padding: 24px;">No se encontraron coincidencias para "${escapeHTML(filterText)}".</td></tr>`;
    if (countEl) countEl.textContent = `${totalDocsShown} informes mostrados`;
  }

  // =========================================================================
  // 3. RENDERIZADO BLOQUE 02: REPORTES EDUCATIVOS (12 SERIES = 292 PDFs)
  // =========================================================================
  let currentRepGroup = 'todos';

  function renderReportesEducativos() {
    const grid = document.getElementById('repEducativosGrid');
    if (!grid) return;

    const items = currentRepGroup === 'todos'
      ? DATA.reportesEducativos
      : DATA.reportesEducativos.filter(r => r.group === currentRepGroup);

    grid.innerHTML = items.map(rep => {
      const iconSvg = ICONS[rep.icon] || ICONS.file;
      const toneClass = `icon-${rep.tone || 'navy'}`;

      if (!rep.hasSubgroups) {
        const previewCount = 4;
        const topDocs = rep.docs.slice(0, previewCount);
        const olderDocs = rep.docs.slice(previewCount);
        const drawerId = `drawer-${rep.slug}`;

        return `
          <article class="card card-6 report-series-card reveal active" id="series-${escapeHTML(rep.slug)}" data-query-key="${escapeHTML(rep.queryKey || '')}">
            <div>
              <div class="report-card-head">
                <div class="flex-row-start" style="align-items: flex-start;">
                  <div class="icon-box lg ${toneClass}">${iconSvg}</div>
                  <div>
                    <div class="card-section-tag">${escapeHTML(rep.groupLabel)} &bull; ${rep.docs.length} ediciones</div>
                    <h3 class="card-title lg">${escapeHTML(rep.title)}</h3>
                  </div>
                </div>
              </div>
              <p class="metric-subtext" style="margin: 10px 0 16px;">${escapeHTML(rep.desc)}</p>

              <div class="doc-pills-grid">
                ${topDocs.map((d, idx) => docPillHTML(d, { isLatest: idx === 0 })).join('')}
              </div>

              ${olderDocs.length > 0 ? `
                <div id="${escapeHTML(drawerId)}" class="report-history-drawer">
                  <div class="card-section-tag" style="margin-bottom: 8px;">Ediciones anteriores</div>
                  <div class="doc-pills-grid">
                    ${olderDocs.map(d => docPillHTML(d)).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            ${olderDocs.length > 0 ? `
              <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 8px; border-top: 1px solid rgba(22,48,114,0.08);">
                <span class="metric-subtext" style="font-size: 12px;">Serie completa disponible (${rep.docs.length} PDF)</span>
                <button type="button" class="drawer-toggle-btn" data-drawer-target="${escapeHTML(drawerId)}" data-open-text="Ver ${olderDocs.length} ediciones anteriores" data-close-text="Ocultar ediciones anteriores">
                  Ver ${olderDocs.length} ediciones anteriores
                </button>
              </div>
            ` : `
              <div style="padding-top: 8px;">
                <div class="hero-metric-bar-yellow" style="max-width: 90px;"></div>
              </div>
            `}
          </article>
        `;
      }

      // Serie con desglose por Centro Académico / Nivel (Cohortes Vigentes, Cohortes Egresadas, Abandono Temprano)
      const totalSubDocs = rep.subgroups.reduce((acc, s) => acc + s.docs.length, 0);
      const treeId = `tree-${rep.slug}`;

      return `
        <article class="card card-12 report-series-card reveal active" id="series-${escapeHTML(rep.slug)}">
          <div class="flex-row-between" style="flex-wrap: wrap; align-items: center; gap: 14px;">
            <div class="flex-row-start" style="margin-bottom: 0;">
              <div class="icon-box lg ${toneClass}">${iconSvg}</div>
              <div>
                <div class="card-section-tag">${escapeHTML(rep.groupLabel)} &bull; ${rep.subgroups.length} Ámbitos &bull; ${totalSubDocs} Reportes</div>
                <h3 class="card-title xl">${escapeHTML(rep.title)}</h3>
              </div>
            </div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="drawer-toggle-btn" data-expand-tree="${escapeHTML(treeId)}">Expandir todos</button>
              <button type="button" class="drawer-toggle-btn" data-collapse-tree="${escapeHTML(treeId)}">Contraer todos</button>
            </div>
          </div>

          <p class="metric-subtext" style="margin: 2px 0 6px;">${escapeHTML(rep.desc)}</p>

          <div id="${escapeHTML(treeId)}" class="centers-tree-list">
            ${rep.subgroups.map((sg, sIdx) => {
              const isOpen = sIdx === 0;
              const latest = sg.docs[0];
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
                  <div class="center-tree-body" style="padding-top: 8px;">
                    <div class="year-row-group">
                      <div class="doc-pills-grid">
                        ${sg.docs.map((doc, dIdx) => docPillHTML(doc, { isLatest: dIdx === 0 })).join('')}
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

    // Bind drawers & trees inside Reportes Educativos
    grid.querySelectorAll('[data-drawer-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-drawer-target');
        const drawer = document.getElementById(id);
        if (!drawer) return;
        const open = drawer.classList.toggle('is-open');
        btn.textContent = open ? btn.getAttribute('data-close-text') : btn.getAttribute('data-open-text');
      });
    });

    grid.querySelectorAll('.centers-tree-list').forEach(bindTreeHeaders);

    grid.querySelectorAll('[data-expand-tree]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tree = document.getElementById(btn.getAttribute('data-expand-tree'));
        if (!tree) return;
        tree.querySelectorAll('.center-tree-group').forEach(g => {
          g.classList.add('is-expanded');
          const h = g.querySelector('.center-tree-header');
          if (h) h.setAttribute('aria-expanded', 'true');
        });
      });
    });

    grid.querySelectorAll('[data-collapse-tree]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tree = document.getElementById(btn.getAttribute('data-collapse-tree'));
        if (!tree) return;
        tree.querySelectorAll('.center-tree-group').forEach(g => {
          g.classList.remove('is-expanded');
          const h = g.querySelector('.center-tree-header');
          if (h) h.setAttribute('aria-expanded', 'false');
        });
      });
    });
  }

  const repGroupFilter = document.getElementById('repGroupFilter');
  if (repGroupFilter) {
    repGroupFilter.querySelectorAll('.segment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        repGroupFilter.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRepGroup = btn.getAttribute('data-group') || 'todos';
        renderReportesEducativos();
      });
    });
  }

  // =========================================================================
  // 4. RENDERIZADO BLOQUE 03: ESTUDIOS ESPECIALES (31 DOCUMENTOS)
  // =========================================================================
  function renderEstudiosEspeciales() {
    const container = document.getElementById('est_esp');
    if (!container) return;

    container.innerHTML = DATA.estudiosEspeciales.map(est => {
      const iconSvg = ICONS[est.icon] || ICONS.file;
      const toneClass = `icon-${est.tone || 'navy'}`;
      const hasMultiFormat = est.entries.some(e => e.files.length > 1);
      const totalFiles = est.entries.reduce((acc, e) => acc + e.files.length, 0);

      let bodyHTML = '';
      if (hasMultiFormat) {
        // Caso Planta Física (2026 Excel/PDF, 2025 Excel/PDF, 2024 PDF, 2023 PDF)
        bodyHTML = `
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${est.entries.map((entry, eIdx) => `
              <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 10px 14px; border-radius: 14px; background: rgba(255,255,255,0.68); border: 1px solid rgba(22,48,114,0.08);">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-family: var(--font-display); font-size: 15px; font-weight: 800; color: var(--uaa-navy);">Edición ${escapeHTML(entry.period)}</span>
                  ${eIdx === 0 ? '<span class="doc-format-badge" style="background: rgba(249,177,34,0.22); color: var(--uaa-navy);">Más reciente</span>' : ''}
                </div>
                <div class="doc-pills-grid">
                  ${entry.files.map(f => docPillHTML(f, {
                    customLabel: f.label === 'PDF' || f.label === 'Excel' ? `${f.label} ${entry.period}` : f.label
                  })).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        const allFiles = est.entries.map(e => e.files[0]);
        const previewCount = 6;
        const recent = allFiles.slice(0, previewCount);
        const older = allFiles.slice(previewCount);
        const drawerId = `drawer-est-${est.slug}`;

        bodyHTML = `
          <div class="doc-pills-grid">
            ${recent.map((f, idx) => docPillHTML(f, { isLatest: idx === 0 })).join('')}
          </div>
          ${older.length > 0 ? `
            <div id="${escapeHTML(drawerId)}" class="report-history-drawer">
              <div class="card-section-tag" style="margin-bottom: 8px;">Archivo histórico</div>
              <div class="doc-pills-grid">
                ${older.map(f => docPillHTML(f)).join('')}
              </div>
            </div>
            <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid rgba(22,48,114,0.08); display: flex; justify-content: space-between; align-items: center;">
              <span class="metric-subtext" style="font-size: 12px;">${totalFiles} ediciones disponibles</span>
              <button type="button" class="drawer-toggle-btn" data-est-drawer="${escapeHTML(drawerId)}" data-open-text="Ver ${older.length} ediciones anteriores" data-close-text="Ocultar archivo histórico">
                Ver ${older.length} ediciones anteriores
              </button>
            </div>
          ` : ''}
        `;
      }

      return `
        <article class="card card-6 report-series-card reveal" id="estudio-${escapeHTML(est.slug)}">
          <div>
            <div class="flex-row-start" style="align-items: flex-start;">
              <div class="icon-box lg ${toneClass}">${iconSvg}</div>
              <div>
                <div class="card-section-tag">Estudio Especial &bull; ${totalFiles} archivos</div>
                <h3 class="card-title lg">${escapeHTML(est.displayTitle)}</h3>
              </div>
            </div>
            <p class="metric-subtext" style="margin: 10px 0 16px;">${escapeHTML(est.desc)}</p>
            ${bodyHTML}
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-est-drawer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const drawer = document.getElementById(btn.getAttribute('data-est-drawer'));
        if (!drawer) return;
        const open = drawer.classList.toggle('is-open');
        btn.textContent = open ? btn.getAttribute('data-close-text') : btn.getAttribute('data-open-text');
      });
    });
  }

  // =========================================================================
  // 5. RENDERIZADO BLOQUE 04: PUBLICACIONES (19 FOLLETOS DE INFORMACIÓN)
  // =========================================================================
  function renderPublicaciones() {
    const card = document.getElementById('folletosCard');
    if (!card) return;

    const featured = DATA.publicaciones.slice(0, 4);
    const archive = DATA.publicaciones.slice(4);

    card.innerHTML = `
      <div class="flex-row-between" style="flex-wrap: wrap; align-items: center; margin-bottom: 20px;">
        <div class="flex-row-start" style="margin-bottom: 0;">
          <div class="icon-box lg icon-magenta">${ICONS.book}</div>
          <div>
            <div class="card-section-tag">Ediciones Destacadas Más Recientes</div>
            <h3 class="card-title xl">Folletos de Información Institucional</h3>
          </div>
        </div>
        <span class="center-count-badge">${DATA.publicaciones.length} Ediciones en PDF</span>
      </div>

      <div class="folletos-featured-grid">
        ${featured.map((pub, idx) => `
          <a href="${escapeHTML(safeHref(pub.href))}" target="_blank" rel="noopener noreferrer" class="folleto-feature-card">
            <div class="flex-row-between" style="align-items: center;">
              <span class="doc-format-badge doc-format-badge--pdf">PDF</span>
              ${idx === 0 ? '<span class="doc-format-badge" style="background: rgba(249,177,34,0.24); color: var(--uaa-navy);">Edición Vigente</span>' : ''}
            </div>
            <div>
              <div class="folleto-year">${escapeHTML(pub.year)}</div>
              <div style="font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-top: 4px;">${escapeHTML(pub.label)}</div>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; font-family: var(--font-display); font-size: 12px; font-weight: 700; color: var(--uaa-teal);">
              <span>Consultar folleto</span>
              <span>&#8599;</span>
            </div>
          </a>
        `).join('')}
      </div>

      <div style="padding-top: 18px; border-top: 1px solid rgba(22,48,114,0.1);">
        <div class="card-section-tag" style="margin-bottom: 10px;">Colección Histórica Completa (2005 – 2019)</div>
        <div class="doc-pills-grid">
          ${archive.map(pub => docPillHTML(pub)).join('')}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 6. BUSCADOR INSTANTÁNEO GLOBAL
  // =========================================================================
  const searchInput = document.getElementById('globalSearchInput');
  const searchClear = document.getElementById('globalSearchClear');
  const searchWrap = document.getElementById('searchResultsWrap');
  const searchPanel = document.getElementById('searchResultsPanel');
  const searchCount = document.getElementById('searchResultsCount');

  function runGlobalSearch(rawQuery) {
    const q = normalizeText(rawQuery);
    if (searchClear) searchClear.classList.toggle('is-visible', rawQuery.trim().length > 0);

    if (!q) {
      if (searchWrap) searchWrap.classList.remove('is-open');
      if (searchPanel) searchPanel.innerHTML = '';
      return;
    }

    const tokens = q.split(' ').filter(Boolean);
    const matches = SEARCH_INDEX.filter(item => tokens.every(t => item.searchBlob.includes(t)));

    if (searchWrap) searchWrap.classList.add('is-open');
    if (searchCount) {
      searchCount.textContent = `${matches.length} ${matches.length === 1 ? 'documento encontrado' : 'documentos encontrados'}`;
    }

    if (searchPanel) {
      if (matches.length === 0) {
        searchPanel.innerHTML = `<div class="metric-subtext" style="grid-column: 1 / -1; padding: 12px 4px;">No se encontraron documentos para "<strong>${escapeHTML(rawQuery)}</strong>". Intenta con otro término como <em>Matrícula</em>, <em>Salud</em>, <em>Excel</em> o <em>2026</em>.</div>`;
        return;
      }

      searchPanel.innerHTML = matches.slice(0, 60).map(item => {
        const badgeClass = item.format === 'XLSX'
          ? 'doc-format-badge doc-format-badge--xlsx'
          : 'doc-format-badge doc-format-badge--pdf';
        return `
          <a href="${escapeHTML(safeHref(item.href))}" target="_blank" rel="noopener noreferrer" class="search-result-item">
            <div class="search-result-info">
              <div class="search-result-cat">${escapeHTML(item.category)}</div>
              <div class="search-result-title">${escapeHTML(item.title)}</div>
              <div class="search-result-period">${escapeHTML(item.period)}</div>
            </div>
            <span class="${badgeClass}">${escapeHTML(item.format)}</span>
          </a>
        `;
      }).join('');
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => runGlobalSearch(searchInput.value));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        runGlobalSearch('');
        searchInput.blur();
      }
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      runGlobalSearch('');
      searchInput.focus();
    });
  }

  document.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      if (!searchInput) return;
      const q = chip.getAttribute('data-query') || '';
      searchInput.value = q;
      runGlobalSearch(q);
      searchInput.focus();
    });
  });

  // Atajo "/" o Ctrl+K para enfocar el buscador
  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';
    if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    }
  });

  // =========================================================================
  // 7. COMPATIBILIDAD 100% CON PARÁMETROS URL HISTÓRICOS
  // (?ofe_edu=1, ?mat_est=1, ?inf_trim_inst=1, ?est_esp=1, ?info_trim=1, ?rep_ed=1, ?pub_esp=1)
  // =========================================================================
  function handleLegacyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.toString().length === 0) return;

    const banner = document.getElementById('queryFilterBanner');
    const bannerLabel = document.getElementById('queryFilterLabel');
    const resetBtn = document.getElementById('queryFilterResetBtn');

    let targetEl = null;
    let labelText = '';

    if (params.get('ofe_edu') === '1') {
      targetEl = document.getElementById('series-oferta-educativa');
      labelText = 'Acceso directo: Reportes Educativos • Oferta Educativa';
    } else if (params.get('mat_est') === '1') {
      targetEl = document.getElementById('series-matricula-estudiantil');
      labelText = 'Acceso directo: Reportes Educativos • Matrícula Estudiantil';
    } else if (params.get('inf_trim_inst') === '1') {
      targetEl = document.getElementById('trimInstitucionalCard');
      labelText = 'Acceso directo: Informe Trimestral Institucional';
    } else if (params.get('est_esp') === '1') {
      targetEl = document.getElementById('estudio-nivel-socioeconomico') || document.getElementById('bloque-03');
      labelText = 'Acceso directo: Estudios Especiales • Nivel Socioeconómico';
    } else if (params.get('info_trim') === '1') {
      targetEl = document.getElementById('bloque-01');
      labelText = 'Acceso directo: Informes Trimestrales';
    } else if (params.get('rep_ed') === '1') {
      targetEl = document.getElementById('bloque-02');
      labelText = 'Acceso directo: Reportes Educativos';
    } else if (params.get('pub_esp') === '1') {
      targetEl = document.getElementById('bloque-04');
      labelText = 'Acceso directo: Publicaciones — Folletos de Información';
    }

    if (targetEl) {
      if (banner && bannerLabel) {
        bannerLabel.textContent = labelText;
        banner.classList.add('is-visible');
      }
      targetEl.classList.add('is-highlighted');
      // Si tiene drawer de ediciones históricas, abrirlo automáticamente
      const drawerBtn = targetEl.querySelector('[data-drawer-target], [data-est-drawer]');
      if (drawerBtn) drawerBtn.click();

      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 180);

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          banner.classList.remove('is-visible');
          targetEl.classList.remove('is-highlighted');
          const cleanUrl = window.location.pathname + window.location.hash;
          window.history.replaceState({}, '', cleanUrl);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }
  }

  // =========================================================================
  // 8. MODALES, COPIADO DE ENLACES, REVEAL Y CONTADORES
  // =========================================================================
  function syncModalScrollLock() {
    const anyOpen = document.querySelector('.glass-modal-overlay.open') !== null;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function setupModal(modalId, openBtnId, closeBtnId, onOpen) {
    const modal = document.getElementById(modalId);
    const openBtn = document.getElementById(openBtnId);
    const closeBtn = document.getElementById(closeBtnId);
    if (!modal) return;

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        if (typeof onOpen === 'function') onOpen();
        modal.classList.add('open');
        syncModalScrollLock();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        modal.classList.remove('open');
        syncModalScrollLock();
      });
    }
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        syncModalScrollLock();
      }
    });
  }

  setupModal('modalTrimestrales', 'openModalTrimestrales', 'closeModalTrimestrales', () => {
    const input = document.getElementById('modalTrimSearch');
    renderModalTrimestrales(input ? input.value : '');
  });

  const modalTrimSearch = document.getElementById('modalTrimSearch');
  if (modalTrimSearch) {
    modalTrimSearch.addEventListener('input', () => renderModalTrimestrales(modalTrimSearch.value));
  }

  setupModal('modalOrganigrama', 'openModalOrganigrama', 'closeModalOrganigrama', () => {
    const iframe = document.getElementById('organigramaIframe');
    if (iframe && !iframe.getAttribute('src')) {
      iframe.setAttribute('src', iframe.getAttribute('data-src'));
    }
  });

  // Toast de copiado
  let toastTimer = null;
  function showCopyToast(message) {
    const toast = document.getElementById('copyToast');
    const text = document.getElementById('copyToastText');
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.block-anchor-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const anchor = btn.getAttribute('data-anchor');
      const url = `${window.location.origin}${window.location.pathname}#${anchor}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          btn.classList.add('copied');
          showCopyToast('Enlace de sección copiado al portapapeles');
          setTimeout(() => btn.classList.remove('copied'), 1600);
        });
      }
    });
  });

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(DATA.contacto.correo).then(() => {
          showCopyToast(`Correo copiado: ${DATA.contacto.correo}`);
        });
      }
    });
  }

  // =========================================================================
  // 9. BURBUJA FLOTANTE ARRASTRABLE (IDÉNTICA A UAA EN NÚMEROS)
  // =========================================================================
  const floatingNav = document.getElementById('floatingNav');
  const navBubble = document.getElementById('navBubble');
  const navMenu = document.getElementById('navMenu');

  if (floatingNav && navBubble && navMenu) {
    // Mostrar tooltip breve de bienvenida
    setTimeout(() => floatingNav.classList.add('show-tooltip'), 900);
    setTimeout(() => floatingNav.classList.remove('show-tooltip'), 4500);

    let isDragging = false;
    let hasMoved = false;
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;

    navBubble.addEventListener('pointerdown', (e) => {
      isDragging = true;
      hasMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = floatingNav.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      navBubble.setPointerCapture(e.pointerId);
    });

    navBubble.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 6) {
        hasMoved = true;
        const maxX = window.innerWidth - floatingNav.offsetWidth - 10;
        const maxY = window.innerHeight - floatingNav.offsetHeight - 10;
        const nextLeft = Math.max(10, Math.min(maxX, e.clientX - offsetX));
        const nextTop = Math.max(10, Math.min(maxY, e.clientY - offsetY));
        floatingNav.style.left = `${nextLeft}px`;
        floatingNav.style.top = `${nextTop}px`;
        floatingNav.style.right = 'auto';
        floatingNav.style.bottom = 'auto';
      }
    });

    navBubble.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      navBubble.releasePointerCapture(e.pointerId);
      if (!hasMoved) {
        const isOpen = navMenu.classList.toggle('open');
        floatingNav.classList.toggle('menu-open', isOpen);
      }
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        floatingNav.classList.remove('menu-open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!floatingNav.contains(e.target)) {
        navMenu.classList.remove('open');
        floatingNav.classList.remove('menu-open');
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.glass-modal-overlay.open').forEach(m => m.classList.remove('open'));
      syncModalScrollLock();
      if (navMenu) navMenu.classList.remove('open');
      if (floatingNav) floatingNav.classList.remove('menu-open');
    }
  });

  // =========================================================================
  // 10. INICIALIZACIÓN, REVEAL SCROLL, CONTADORES Y SCROLLSPY
  // =========================================================================
  renderInformesTrimestrales();
  renderReportesEducativos();
  renderEstudiosEspeciales();
  renderPublicaciones();

  // Actualizar total exacto de documentos oficiales (excluyendo las 2 plataformas web)
  const totalDocs = SEARCH_INDEX.filter(i => i.format !== 'WEB' && i.href !== DATA.organigrama.pdfHref).length;
  const heroCounter = document.getElementById('heroTotalDocs');
  if (heroCounter) heroCounter.setAttribute('data-target', String(totalDocs));

  // Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('active');
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Contadores animados estilo UAA en Números
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      const duration = 1200;
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(easeOut * target).toLocaleString('es-MX');
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString('es-MX');
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.counter').forEach(c => countObserver.observe(c));

  // Scrollspy barra superior
  const spySections = ['inicio', 'bloque-01', 'bloque-02', 'bloque-03', 'bloque-04', 'bloque-06', 'bloque-07']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const topLinks = document.querySelectorAll('.top-nav-link');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      topLinks.forEach(link => {
        const matches = link.getAttribute('href') === `#${id}`;
        if (matches) {
          topLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    });
  }, { rootMargin: '-20% 0px -65% 0px' });

  spySections.forEach(sec => spyObserver.observe(sec));

  handleLegacyQueryParams();
})();
