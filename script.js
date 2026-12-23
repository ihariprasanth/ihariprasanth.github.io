/* Interactive filtering, live search, project detail modal, and theme toggle. */
(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const grid = document.getElementById('projectsGrid');
  const filterWrap = document.getElementById('filterPills');
  const searchInput = document.getElementById('projectSearch');
  const resultCount = document.getElementById('resultCount');
  const themeBtn = document.getElementById('themeToggle');

  const modalBackdrop = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  // Theme initialization
  const savedTheme = localStorage.getItem('hp_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  const syncThemeLabel = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? '☀ Light' : '☾ Dark';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  syncThemeLabel();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('hp_theme', next);
    syncThemeLabel();
  });

  // Build ordered domain pills with dynamic counts
  const categoryOrder = [
    'All',
    'Live',
    'Frontend',
    'Backend',
    'Full Stack',
    'AI/ML',
    'Data & SQL',
    'C/C++ Systems',
    'Cloud GCP',
    'Cloud AWS',
    'DevOps',
    'Networking',
    'Cybersecurity',
    'QA / SDET',
    'Research',
  ];

  const countFor = (cat) => {
    if (cat === 'All') return projects.length;
    return projects.filter((p) => p.domain === cat || (p.tags || []).includes(cat)).length;
  };

  let activeFilter = 'All';
  let query = '';

  const esc = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const renderPills = () => {
    filterWrap.innerHTML = categoryOrder
      .map((cat) => {
        const cnt = countFor(cat);
        if (cnt === 0) return '';
        const cls = cat === activeFilter ? 'pill active' : 'pill';
        return `<button type="button" class="${cls}" data-filter="${esc(cat)}">${esc(cat)}<span class="cnt">${cnt}</span></button>`;
      })
      .join('');
    filterWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter');
        renderPills();
        renderProjects();
      });
    });
  };

  const openModal = (proj) => {
    const liveHtml = proj.live
      ? `<a class="action-link live" href="${esc(proj.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
      : '';
    modalBody.innerHTML = `
      <span class="domain-tag">${esc(proj.domain)}</span>
      <h3>${esc(proj.title)}</h3>
      <p style="color:var(--ink-soft);margin:0 0 12px">${esc(proj.summary)}</p>
      <div class="proj-metric">${esc(proj.metric)}</div>
      <ul>${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <div class="chip-row">${proj.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">
        ${liveHtml}
        <a class="action-link" href="${esc(proj.source)}" target="_blank" rel="noopener noreferrer">View Source ↗</a>
      </div>
    `;
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  };

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal();
  });

  const renderProjects = () => {
    const q = query.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const catOk = activeFilter === 'All' || p.domain === activeFilter || (p.tags || []).includes(activeFilter);
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.domain} ${p.summary} ${p.metric} ${p.stack.join(' ')} ${(p.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    resultCount.textContent = `Showing ${filtered.length} of ${projects.length} projects`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">No projects matched “${esc(query)}”. Try clearing the search or picking another domain.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const liveBadge = p.live ? `<span class="live-tag"><i class="pulse-dot"></i>Live</span>` : '';
        const liveBtn = p.live
          ? `<a class="action-link live" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
          : '';
        return `
          <article class="proj-card">
            <div class="proj-meta">
              <span class="domain-tag">${esc(p.domain)}</span>
              <span class="badge-row">${liveBadge}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p class="proj-desc">${esc(p.summary)}</p>
            <div class="proj-metric">${esc(p.metric)}</div>
            <div class="chip-row">${p.stack.slice(0, 5).map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
            <div class="card-actions">
              ${liveBtn}
              <a class="action-link" href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
              <button type="button" class="action-btn" data-id="${esc(p.id)}">Details →</button>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('button[data-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const found = projects.find((x) => x.id === id);
        if (found) openModal(found);
      });
    });
  };

  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    renderProjects();
  });

  renderPills();
  renderProjects();
})();
