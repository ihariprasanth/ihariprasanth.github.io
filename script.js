/* Interactive filtering, live search, View More pagination, scroll animations, KPI counters, project modal, and resume download modal. */
(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const grid = document.getElementById('projectsGrid');
  const filterWrap = document.getElementById('filterPills');
  const viewMoreWrap = document.getElementById('viewMoreWrap');
  const searchInput = document.getElementById('projectSearch');
  const resultCount = document.getElementById('resultCount');
  const progressBar = document.getElementById('scrollProgress');

  const modalBackdrop = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const openResumeModalBtn = document.getElementById('openResumeModalBtn');
  const resumeModalBackdrop = document.getElementById('resumeModal');
  const resumeModalClose = document.getElementById('resumeModalClose');
  const resumeDropdown = document.getElementById('resumeDropdown');
  const resumeDropdownTrigger = document.getElementById('resumeDropdownTrigger');
  const resumeDropdownText = document.getElementById('resumeDropdownText');
  const resumeDropdownMenu = document.getElementById('resumeDropdownMenu');
  const downloadSelectedResumeBtn = document.getElementById('downloadSelectedResumeBtn');
  const resumeDownloadHint = document.getElementById('resumeDownloadHint');

  const PAGE_SIZE = 6;
  let visibleCount = PAGE_SIZE;
  let activeFilter = 'All';
  let query = '';
  let selectedResumeFile = 'Hariprasanth_T_General.pdf';
  let selectedResumeLabel = 'General (All Tech Stacks)';

  // Custom Liquid Glass dropdown inside bottom Resume modal (zero native double-arrow issues)
  const syncResumeDownloadLink = () => {
    downloadSelectedResumeBtn.setAttribute('href', `./resumes/${selectedResumeFile}`);
    downloadSelectedResumeBtn.setAttribute('download', selectedResumeFile);
    resumeDropdownText.textContent = selectedResumeLabel;
    resumeDownloadHint.textContent = 'Public web copy · contact via LinkedIn';
    resumeDropdownMenu.querySelectorAll('li').forEach((li) => {
      const isAct = li.getAttribute('data-value') === selectedResumeFile;
      li.classList.toggle('active', isAct);
      li.setAttribute('aria-selected', String(isAct));
    });
  };
  const closeDropdown = () => {
    if (!resumeDropdownMenu) return;
    resumeDropdownMenu.hidden = true;
    resumeDropdownTrigger.setAttribute('aria-expanded', 'false');
  };
  const openResumeModal = () => {
    selectedResumeFile = 'Hariprasanth_T_General.pdf';
    selectedResumeLabel = 'General (All Tech Stacks)';
    closeDropdown();
    syncResumeDownloadLink();
    resumeModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeResumeModal = () => {
    closeDropdown();
    resumeModalBackdrop.hidden = true;
    document.body.style.overflow = '';
  };
  if (openResumeModalBtn && resumeModalBackdrop) {
    openResumeModalBtn.addEventListener('click', openResumeModal);
    resumeModalClose.addEventListener('click', closeResumeModal);
    resumeModalBackdrop.addEventListener('click', (e) => {
      if (e.target === resumeModalBackdrop) closeResumeModal();
      else if (resumeDropdown && !resumeDropdown.contains(e.target)) closeDropdown();
    });
    resumeDropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = resumeDropdownMenu.hidden;
      resumeDropdownMenu.hidden = !willOpen;
      resumeDropdownTrigger.setAttribute('aria-expanded', String(willOpen));
    });
    resumeDropdownMenu.querySelectorAll('li').forEach((li) => {
      li.addEventListener('click', () => {
        selectedResumeFile = li.getAttribute('data-value');
        selectedResumeLabel = li.textContent.trim();
        syncResumeDownloadLink();
        closeDropdown();
      });
    });
    downloadSelectedResumeBtn.addEventListener('click', () => {
      resumeDownloadHint.textContent = `Downloading ${selectedResumeLabel}…`;
    });
  }

  // Scroll progress bar
  window.addEventListener(
    'scroll',
    () => {
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - h.clientHeight);
      progressBar.style.width = `${Math.min(100, (h.scrollTop / max) * 100)}%`;
    },
    { passive: true }
  );

  // Scroll-reveal observer for sections, timeline cards, skill cards, certs
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
    revealObserver.observe(el);
  });

  // Animated KPI counter roll-up
  document.querySelectorAll('.stat-value[data-count]').forEach((el) => {
    const target = Number(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const dur = 900;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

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
        visibleCount = activeFilter === 'All' ? PAGE_SIZE : projects.length;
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
    if (e.key === 'Escape') {
      if (resumeDropdownMenu && !resumeDropdownMenu.hidden) {
        closeDropdown();
      } else if (!modalBackdrop.hidden) {
        closeModal();
      } else if (resumeModalBackdrop && !resumeModalBackdrop.hidden) {
        closeResumeModal();
      }
    }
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

    const isSearching = q.length > 0 || activeFilter !== 'All';
    const shown = isSearching ? filtered : filtered.slice(0, visibleCount);

    resultCount.textContent = `Showing ${shown.length} of ${filtered.length} projects`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">No projects matched “${esc(query)}”. Try clearing the search or picking another domain.</div>`;
      viewMoreWrap.innerHTML = '';
      return;
    }

    grid.innerHTML = shown
      .map((p, idx) => {
        const liveBadge = p.live ? `<span class="live-tag"><i class="live-dot"></i>Live</span>` : '';
        const liveBtn = p.live
          ? `<a class="action-link live" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
          : '';
        return `
          <article class="proj-card" style="animation-delay:${Math.min(idx * 40, 240)}ms">
            <div class="proj-meta">
              <span class="domain-tag">${esc(p.domain)}</span>
              ${liveBadge}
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
        const found = projects.find((x) => x.id === btn.getAttribute('data-id'));
        if (found) openModal(found);
      });
    });

    // View More / Show Less buttons (only on All view without active search)
    if (isSearching || filtered.length <= PAGE_SIZE) {
      viewMoreWrap.innerHTML = '';
    } else if (visibleCount < filtered.length) {
      const remaining = filtered.length - visibleCount;
      const step = Math.min(PAGE_SIZE, remaining);
      viewMoreWrap.innerHTML = `
        <button type="button" id="viewMoreBtn" class="btn btn-primary">View More (+${step} of ${remaining} remaining) ↓</button>
        <button type="button" id="showAllBtn" class="btn">Show All ${filtered.length}</button>
      `;
      document.getElementById('viewMoreBtn').addEventListener('click', () => {
        visibleCount = Math.min(filtered.length, visibleCount + PAGE_SIZE);
        renderProjects();
      });
      document.getElementById('showAllBtn').addEventListener('click', () => {
        visibleCount = filtered.length;
        renderProjects();
      });
    } else {
      viewMoreWrap.innerHTML = `<button type="button" id="showLessBtn" class="btn">Show Less ↑</button>`;
      document.getElementById('showLessBtn').addEventListener('click', () => {
        visibleCount = PAGE_SIZE;
        renderProjects();
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    renderProjects();
  });

  renderPills();
  renderProjects();

  // Cursor-reactive Liquid Glass specular highlight on all buttons
  document.addEventListener(
    'pointermove',
    (e) => {
      const btn = e.target.closest('.btn, .nav-resume-btn, .pill, .action-link, .action-btn, .modal-close');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      btn.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    },
    { passive: true }
  );
})();
