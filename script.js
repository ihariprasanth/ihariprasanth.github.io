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
  const resumeDropdownPanel = document.getElementById('resumeDropdownPanel');
  const resumeSearchInput = document.getElementById('resumeSearchInput');
  const resumeDropdownMenu = document.getElementById('resumeDropdownMenu');
  const downloadSelectedResumeBtn = document.getElementById('downloadSelectedResumeBtn');
  const resumeDownloadHint = document.getElementById('resumeDownloadHint');
  const resumeModeTabs = Array.from(document.querySelectorAll('.mode-tab[data-resume-mode]'));
  const allResumes = window.PORTFOLIO_RESUMES || [];

  const PAGE_SIZE = 6;
  let visibleCount = PAGE_SIZE;
  let activeFilter = 'All';
  let query = '';
  let resumeMode = 'all';
  let resumeSearch = '';
  let selectedResumeFile = 'Hariprasanth_T_General.pdf';
  let selectedResumeLabel = 'General (All Tech Stacks)';

  const escSimple = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const syncResumeDownloadLink = () => {
    downloadSelectedResumeBtn.setAttribute('href', `./resumes/${selectedResumeFile}`);
    downloadSelectedResumeBtn.setAttribute('download', selectedResumeFile);
    resumeDropdownText.textContent = selectedResumeLabel;
    resumeDownloadHint.textContent = 'Public web copy · contact via LinkedIn';
  };

  const renderResumeMenu = () => {
    if (!resumeDropdownMenu) return;
    const q = resumeSearch.trim().toLowerCase();
    const list = allResumes.filter((item) => {
      const modeOk = resumeMode === 'all' || item.category === resumeMode || item.category === 'general';
      if (!modeOk) return false;
      if (!q) return true;
      return `${item.label} ${item.companies} ${item.category}`.toLowerCase().includes(q);
    });
    if (list.length === 0) {
      resumeDropdownMenu.innerHTML = `<li class="empty-opt">No matching resumes found</li>`;
      return;
    }
    resumeDropdownMenu.innerHTML = list
      .map((item) => {
        const isAct = item.file === selectedResumeFile;
        const badgeText = item.category === 'intern' ? 'Intern' : item.category === 'job' ? 'Full-Time' : 'General';
        return `<li role="option" data-value="${escSimple(item.file)}" data-label="${escSimple(item.label)}" aria-selected="${isAct}" class="${isAct ? 'active' : ''}">
          <span class="opt-top"><span>${escSimple(item.label)}</span><span class="opt-badge ${escSimple(item.category)}">${badgeText}</span></span>
          <span class="opt-cos">${escSimple(item.companies)}</span>
        </li>`;
      })
      .join('');
    resumeDropdownMenu.querySelectorAll('li[data-value]').forEach((li) => {
      li.addEventListener('click', () => {
        selectedResumeFile = li.getAttribute('data-value');
        selectedResumeLabel = li.getAttribute('data-label');
        syncResumeDownloadLink();
        renderResumeMenu();
        closeDropdown();
      });
    });
  };

  const closeDropdown = () => {
    if (!resumeDropdownPanel) return;
    resumeDropdownPanel.hidden = true;
    resumeDropdownTrigger.setAttribute('aria-expanded', 'false');
  };
  const openResumeModal = () => {
    resumeMode = 'all';
    resumeSearch = '';
    if (resumeSearchInput) resumeSearchInput.value = '';
    resumeModeTabs.forEach((b) => {
      const active = b.getAttribute('data-resume-mode') === 'all';
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    selectedResumeFile = 'Hariprasanth_T_General.pdf';
    selectedResumeLabel = 'General (All Tech Stacks)';
    closeDropdown();
    syncResumeDownloadLink();
    renderResumeMenu();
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
      const willOpen = resumeDropdownPanel.hidden;
      resumeDropdownPanel.hidden = !willOpen;
      resumeDropdownTrigger.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && resumeSearchInput) {
        renderResumeMenu();
        resumeSearchInput.focus();
      }
    });
    if (resumeSearchInput) {
      resumeSearchInput.addEventListener('input', (e) => {
        resumeSearch = e.target.value;
        renderResumeMenu();
      });
    }
    resumeModeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        resumeMode = tab.getAttribute('data-resume-mode');
        resumeModeTabs.forEach((b) => {
          const active = b === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderResumeMenu();
        if (resumeDropdownPanel.hidden) {
          resumeDropdownPanel.hidden = false;
          resumeDropdownTrigger.setAttribute('aria-expanded', 'true');
        }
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

  const techIcons = window.TECH_ICONS || { domainSvg: () => '', techSvg: () => '' };
  const renderChip = (s) => {
    const svg = techIcons.techSvg(s);
    return `<span class="chip">${svg ? `<span class="chip-ico">${svg}</span>` : ''}${esc(s)}</span>`;
  };
  const renderDomainTag = (domain, stack) => {
    const svg = techIcons.domainSvg(domain, stack);
    return `<span class="domain-tag">${svg ? `<span class="domain-ico">${svg}</span>` : ''}${esc(domain)}</span>`;
  };

  const openModal = (proj) => {
    const liveHtml = proj.live
      ? `<a class="action-link live" href="${esc(proj.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
      : '';
    const titleSvg = techIcons.domainSvg(proj.domain, proj.stack);
    modalBody.innerHTML = `
      ${renderDomainTag(proj.domain, proj.stack)}
      <div class="proj-title-row modal-title-row">
        <span class="proj-tech-badge" aria-hidden="true">${titleSvg}</span>
        <h3>${esc(proj.title)}</h3>
      </div>
      <p style="color:var(--ink-soft);margin:0 0 12px">${esc(proj.summary)}</p>
      <div class="proj-metric">${esc(proj.metric)}</div>
      <ul>${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <div class="chip-row">${proj.stack.map(renderChip).join('')}</div>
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
      if (resumeDropdownPanel && !resumeDropdownPanel.hidden) {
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
        const titleSvg = techIcons.domainSvg(p.domain, p.stack);
        return `
          <article class="proj-card" style="animation-delay:${Math.min(idx * 40, 240)}ms">
            <div class="proj-meta">
              ${renderDomainTag(p.domain, p.stack)}
              ${liveBadge}
            </div>
            <div class="proj-title-row">
              <span class="proj-tech-badge" title="${esc(p.domain)} stack logo" aria-hidden="true">${titleSvg}</span>
              <h3>${esc(p.title)}</h3>
            </div>
            <p class="proj-desc">${esc(p.summary)}</p>
            <div class="proj-metric">${esc(p.metric)}</div>
            <div class="chip-row">${p.stack.slice(0, 5).map(renderChip).join('')}</div>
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

  // Typewriter hero name ("HARIPRASANTH T."): plays once on load/refresh, and erases+retypes on hover
  const heroNameEl = document.getElementById('heroName');
  const typedNameEl = document.getElementById('typedName');
  const typedDotEl = document.getElementById('typedDot');
  if (heroNameEl && typedNameEl && typedDotEl) {
    const FULL_NAME = 'HARIPRASANTH T';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let audioCtx = null;
    let noiseBuffer = null;
    let typingTimer = null;
    let isAnimating = false;

    const ensureAudio = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!audioCtx) {
          audioCtx = new AC();
          const len = Math.floor(audioCtx.sampleRate * 0.04);
          noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
          const data = noiseBuffer.getChannelData(0);
          for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
          }
        }
        return audioCtx;
      } catch {
        return null;
      }
    };

    const playKeyClick = (ch, isBackspace = false) => {
      const ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
        if (ctx.state !== 'running') return;
      }
      const now = ctx.currentTime;
      const isSpace = ch === ' ';
      const isDot = ch === '.';
      const pitchJitter = 0.92 + Math.random() * 0.16;

      // Crisp mechanical switch click (short bandpass noise burst)
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      const freq = isBackspace ? 2050 : isSpace ? 1500 : isDot ? 2100 : 2850;
      filter.frequency.setValueAtTime(freq * pitchJitter, now);
      filter.Q.setValueAtTime(1.8, now);
      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(isBackspace ? 0.14 : isDot ? 0.26 : isSpace ? 0.20 : 0.22, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      noise.connect(filter).connect(clickGain).connect(ctx.destination);
      noise.start(now);

      // Tactile keycap bottom-out thock
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      const baseFreq = isBackspace ? 128 : isSpace ? 115 : isDot ? 135 : 165;
      osc.frequency.setValueAtTime(baseFreq * pitchJitter, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.038);
      const thockGain = ctx.createGain();
      thockGain.gain.setValueAtTime(isBackspace ? 0.10 : isDot ? 0.22 : 0.14, now);
      thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
      osc.connect(thockGain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    };

    const typeForward = () => {
      if (typingTimer) clearTimeout(typingTimer);
      typedNameEl.textContent = '';
      typedDotEl.style.opacity = '0';
      let i = 0;
      const step = () => {
        if (i < FULL_NAME.length) {
          const ch = FULL_NAME[i];
          typedNameEl.textContent += ch;
          playKeyClick(ch, false);
          i++;
          const delay = ch === ' ' ? 135 : 68 + Math.random() * 52;
          typingTimer = setTimeout(step, delay);
        } else {
          typedDotEl.style.opacity = '1';
          playKeyClick('.', false);
          isAnimating = false;
        }
      };
      typingTimer = setTimeout(step, 140);
    };

    const eraseAndRetype = () => {
      if (reduceMotion || isAnimating) return;
      isAnimating = true;
      const ctx = ensureAudio();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (typingTimer) clearTimeout(typingTimer);

      const eraseStep = () => {
        if (typedDotEl.style.opacity !== '0') {
          typedDotEl.style.opacity = '0';
          playKeyClick('.', true);
          typingTimer = setTimeout(eraseStep, 38);
        } else if (typedNameEl.textContent.length > 0) {
          const current = typedNameEl.textContent;
          const lastCh = current[current.length - 1];
          typedNameEl.textContent = current.slice(0, -1);
          playKeyClick(lastCh, true);
          typingTimer = setTimeout(eraseStep, 34);
        } else {
          typeForward();
        }
      };
      eraseStep();
    };

    // Silently unlock AudioContext on first interaction (no unwanted replay)
    const silentUnlock = () => {
      const ctx = ensureAudio();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      document.removeEventListener('pointerdown', silentUnlock);
      document.removeEventListener('keydown', silentUnlock);
    };
    document.addEventListener('pointerdown', silentUnlock, { passive: true });
    document.addEventListener('keydown', silentUnlock, { passive: true });

    // Hover on the name: erase letter-by-letter and re-type with mechanical sound
    heroNameEl.addEventListener('pointerenter', eraseAndRetype);

    // Run once on initial page load / refresh
    if (reduceMotion) {
      typedNameEl.textContent = FULL_NAME;
      typedDotEl.style.opacity = '1';
    } else {
      isAnimating = true;
      ensureAudio();
      typeForward();
    }
  }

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

  // ===== LeetCode-Exact Monthly Submission Heatmap (Red Theme) =====
  const lcData = window.LEETCODE_DATA;
  const lcMonthsEl = document.getElementById('lcMonths');
  if (lcData && lcData.calendars && lcMonthsEl) {
    const lcTotalCount = document.getElementById('lcTotalCount');
    const lcPeriodText = document.getElementById('lcPeriodText');
    const lcActiveDays = document.getElementById('lcActiveDays');
    const lcMaxStreak = document.getElementById('lcMaxStreak');
    const lcYearTrigger = document.getElementById('lcYearTrigger');
    const lcYearLabel = document.getElementById('lcYearLabel');
    const lcYearMenu = document.getElementById('lcYearMenu');
    const lcDropdown = document.getElementById('lcDropdown');
    const lcSolvedBadges = document.getElementById('lcSolvedBadges');
    const lcUpdatedAt = document.getElementById('lcUpdatedAt');
    const lcTooltip = document.getElementById('lcTooltip');

    const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const pad2 = (n) => String(n).padStart(2, '0');
    const isoUtc = (d) => `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
    const parseIsoUtc = (s) => {
      const [y, m, d] = s.split('-').map(Number);
      return new Date(Date.UTC(y, m - 1, d));
    };
    const fmtDisplay = (d) => `${MONTH_SHORT[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
    const levelFor = (count) => {
      if (count <= 0) return 0;
      if (count === 1) return 1;
      if (count === 2) return 2;
      if (count <= 5) return 3;
      return 4;
    };

    const availableKeys = ['current', ...[...(lcData.activeYears || [])].sort((a, b) => b - a).map(String)]
      .filter((k) => Boolean(lcData.calendars[k]));
    let selectedKey = 'current';

    if (lcData.solved && lcSolvedBadges) {
      const { all = 0, easy = 0, medium = 0, hard = 0 } = lcData.solved;
      lcSolvedBadges.innerHTML =
        `<span><strong style="color:#f3f7ff">${all}</strong> Solved</span>` +
        `<span class="lc-diff-easy">Easy ${easy}</span>` +
        `<span class="lc-diff-med">Med ${medium}</span>` +
        `<span class="lc-diff-hard">Hard ${hard}</span>`;
    }
    if (lcData.updatedAt && lcUpdatedAt) {
      const u = new Date(lcData.updatedAt);
      if (!Number.isNaN(u.getTime())) {
        lcUpdatedAt.textContent = `Synced ${fmtDisplay(u)}`;
      }
    }

    const hideTooltip = () => {
      if (lcTooltip) lcTooltip.hidden = true;
    };

    const showTooltip = (cell) => {
      if (!lcTooltip) return;
      const count = Number(cell.dataset.count || 0);
      const dateText = cell.dataset.dateLabel || '';
      const word = count === 0 ? 'No submissions' : `${count} submission${count === 1 ? '' : 's'}`;
      lcTooltip.innerHTML = `<strong>${escSimple(word)}</strong> on ${escSimple(dateText)}`;
      lcTooltip.hidden = false;
      const rect = cell.getBoundingClientRect();
      const half = lcTooltip.offsetWidth / 2;
      const left = Math.max(half + 10, Math.min(window.innerWidth - half - 10, rect.left + rect.width / 2));
      lcTooltip.style.left = `${left}px`;
      lcTooltip.style.top = `${rect.top}px`;
    };

    const closeLcMenu = () => {
      if (!lcYearMenu || !lcYearTrigger) return;
      lcYearMenu.hidden = true;
      lcYearTrigger.setAttribute('aria-expanded', 'false');
    };

    const renderLcMenu = () => {
      if (!lcYearMenu) return;
      lcYearMenu.innerHTML = availableKeys
        .map((k) => {
          const label = k === 'current' ? 'Current' : k;
          const active = k === selectedKey;
          return `<li role="option" data-lc-year="${escSimple(k)}" aria-selected="${active}" class="${active ? 'active' : ''}">${escSimple(label)}</li>`;
        })
        .join('');
      lcYearMenu.querySelectorAll('li[data-lc-year]').forEach((li) => {
        li.addEventListener('click', () => {
          selectedKey = li.getAttribute('data-lc-year');
          renderHeatmap(selectedKey);
          renderLcMenu();
          closeLcMenu();
        });
      });
    };

    const renderHeatmap = (key) => {
      const cal = lcData.calendars[key];
      if (!cal) return;
      hideTooltip();

      lcTotalCount.textContent = Number(cal.totalSubmissions || 0).toLocaleString();
      lcPeriodText.textContent = key === 'current'
        ? 'submissions in the past one year'
        : `submissions in ${key}`;
      lcActiveDays.textContent = String(cal.totalActiveDays ?? 0);
      lcMaxStreak.textContent = String(cal.maxStreak ?? 0);
      lcYearLabel.textContent = key === 'current' ? 'Current' : key;

      const start = parseIsoUtc(cal.start);
      const end = parseIsoUtc(cal.end);
      const daysMap = cal.days || {};

      // Group real calendar dates by YYYY-MM into LeetCode-style separate monthly blocks
      const months = [];
      let cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
      const lastMonth = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 1));

      while (cursor <= lastMonth) {
        const y = cursor.getUTCFullYear();
        const m = cursor.getUTCMonth();
        const firstDay = new Date(Date.UTC(y, m, 1));
        const lastDay = new Date(Date.UTC(y, m + 1, 0));
        const winStart = firstDay < start ? start : firstDay;
        const winEnd = lastDay > end ? end : lastDay;

        if (winStart <= winEnd) {
          const cells = [];
          const leadSpacers = winStart.getUTCDay(); // 0=Sun..6=Sat
          for (let s = 0; s < leadSpacers; s++) {
            cells.push(`<span class="lc-cell spacer" aria-hidden="true"></span>`);
          }
          for (let d = new Date(winStart.getTime()); d <= winEnd; d.setUTCDate(d.getUTCDate() + 1)) {
            const iso = isoUtc(d);
            const cnt = Number(daysMap[iso] || 0);
            const lvl = levelFor(cnt);
            const dateLabel = fmtDisplay(d);
            cells.push(
              `<span class="lc-cell" data-level="${lvl}" data-count="${cnt}" data-date="${iso}" data-date-label="${escSimple(dateLabel)}" tabindex="0" aria-label="${cnt} submission${cnt === 1 ? '' : 's'} on ${escSimple(dateLabel)}"></span>`
            );
          }
          months.push(
            `<div class="lc-month"><div class="lc-grid">${cells.join('')}</div><span class="lc-month-label">${MONTH_SHORT[m]}</span></div>`
          );
        }
        cursor = new Date(Date.UTC(y, m + 1, 1));
      }

      lcMonthsEl.innerHTML = months.join('');
    };

    lcMonthsEl.addEventListener('pointerover', (e) => {
      const cell = e.target.closest('.lc-cell:not(.spacer)');
      if (cell) showTooltip(cell);
    });
    lcMonthsEl.addEventListener('pointerout', (e) => {
      const cell = e.target.closest('.lc-cell:not(.spacer)');
      if (cell) hideTooltip();
    });
    lcMonthsEl.addEventListener('focusin', (e) => {
      const cell = e.target.closest('.lc-cell:not(.spacer)');
      if (cell) showTooltip(cell);
    });
    lcMonthsEl.addEventListener('focusout', hideTooltip);
    window.addEventListener('scroll', hideTooltip, { passive: true });
    const scrollBox = lcMonthsEl.closest('.lc-calendar-scroll');
    if (scrollBox) scrollBox.addEventListener('scroll', hideTooltip, { passive: true });

    if (lcYearTrigger && lcYearMenu) {
      lcYearTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = lcYearMenu.hidden;
        lcYearMenu.hidden = !open;
        lcYearTrigger.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', (e) => {
        if (lcDropdown && !lcDropdown.contains(e.target)) closeLcMenu();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLcMenu();
      });
    }

    renderLcMenu();
    renderHeatmap(selectedKey);
  }

  // Mobile navigation drawer toggle (<= 860px)
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  if (mobileNavToggle && mobileNavDrawer) {
    const closeMobileNav = () => {
      mobileNavDrawer.hidden = true;
      mobileNavToggle.setAttribute('aria-expanded', 'false');
    };
    mobileNavToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = !willOpen;
      mobileNavToggle.setAttribute('aria-expanded', String(willOpen));
    });
    mobileNavDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeMobileNav);
    });
    document.addEventListener('click', (e) => {
      if (!mobileNavDrawer.hidden && !mobileNavDrawer.contains(e.target) && !mobileNavToggle.contains(e.target)) {
        closeMobileNav();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileNav();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMobileNav();
    }, { passive: true });
  }

  // ===== Premium #007EFF Interactive Click Ripple, Spark Burst, 3D Tilt & Spotlight =====
  const reduceMotionPref = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Soft cursor spotlight behind the midnight obsidian canvas
  if (!reduceMotionPref && finePointer) {
    const spot = document.createElement('div');
    spot.className = 'cursor-spotlight';
    spot.setAttribute('aria-hidden', 'true');
    document.body.prepend(spot);
    let spotRaf = 0;
    let sx = window.innerWidth * 0.5;
    let sy = 180;
    document.addEventListener(
      'pointermove',
      (e) => {
        sx = e.clientX;
        sy = e.clientY;
        if (!spotRaf) {
          spotRaf = requestAnimationFrame(() => {
            spot.style.setProperty('--spot-x', `${sx}px`);
            spot.style.setProperty('--spot-y', `${sy}px`);
            spotRaf = 0;
          });
        }
      },
      { passive: true }
    );
  }

  // 2. Ripple wave + 8-dot electric azure spark burst on clicks
  const spawnRipple = (target, clientX, clientY) => {
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height, 44);
    const rip = document.createElement('span');
    rip.className = 'click-ripple';
    rip.style.width = `${size}px`;
    rip.style.height = `${size}px`;
    rip.style.left = `${clientX - rect.left - size / 2}px`;
    rip.style.top = `${clientY - rect.top - size / 2}px`;
    if (getComputedStyle(target).position === 'static') {
      target.style.position = 'relative';
    }
    if (getComputedStyle(target).overflow === 'visible') {
      target.style.overflow = 'hidden';
    }
    target.appendChild(rip);
    setTimeout(() => rip.remove(), 580);
  };

  const spawnClickSparks = (clientX, clientY) => {
    const layer = document.createElement('div');
    layer.className = 'click-spark-layer';
    layer.style.left = `${clientX}px`;
    layer.style.top = `${clientY}px`;
    const palette = ['#007eff', '#4da3ff', '#80c2ff', '#38bdf8', '#ffffff'];
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.3;
      const dist = 24 + Math.random() * 20;
      const dot = document.createElement('span');
      dot.className = 'click-spark';
      dot.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
      dot.style.setProperty('--spark-color', palette[i % palette.length]);
      layer.appendChild(dot);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 560);
  };

  if (!reduceMotionPref) {
    document.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest(
        '.btn, .nav-resume-btn, .pill, .action-link, .action-btn, .mode-tab, .lc-year-btn, .mobile-nav-toggle, .modal-close, .mobile-nav-drawer a'
      );
      if (btn) {
        spawnRipple(btn, e.clientX, e.clientY);
        if (btn.classList.contains('pill') || btn.classList.contains('mode-tab')) {
          btn.classList.remove('pop-anim');
          void btn.offsetWidth;
          btn.classList.add('pop-anim');
        }
        spawnClickSparks(e.clientX, e.clientY);
      } else if (e.target.closest('.lc-cell:not(.spacer)')) {
        spawnClickSparks(e.clientX, e.clientY);
      }
    });
  }

  // 3. Subtle 3D tilt + inner azure edge spotlight on desktop cards
  if (!reduceMotionPref && finePointer) {
    const TILT_SEL = '.proj-card, .stat-card, .cert-card, .skill-group';
    let activeCard = null;
    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest(TILT_SEL);
        if (activeCard && activeCard !== card) {
          activeCard.style.transform = '';
          activeCard = null;
        }
        if (!card) return;
        activeCard = card;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--card-mx', `${px * 100}%`);
        card.style.setProperty('--card-my', `${py * 100}%`);
        const rotY = (px - 0.5) * 6;
        const rotX = (0.5 - py) * 5;
        card.style.transform = `perspective(760px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
      },
      { passive: true }
    );
    document.addEventListener('pointerleave', () => {
      if (activeCard) {
        activeCard.style.transform = '';
        activeCard = null;
      }
    });
  }

  // 4. Staggered card entrance whenever #projectsGrid re-renders on filter/search
  const projGridEl = document.getElementById('projectsGrid');
  if (!reduceMotionPref && projGridEl) {
    const animateCards = () => {
      projGridEl.querySelectorAll('.proj-card').forEach((card, i) => {
        card.classList.remove('card-enter');
        card.style.animationDelay = `${Math.min(i, 10) * 35}ms`;
        void card.offsetWidth;
        card.classList.add('card-enter');
      });
    };
    const mo = new MutationObserver(() => animateCards());
    mo.observe(projGridEl, { childList: true });
    animateCards();
  }
})();
