(() => {
  'use strict';

  const STORAGE_KEY = 'aj_workspace_v1';

  const DEFAULT_STATE = {
    profile: {
      name: 'Anurag Jha',
      degree: 'Bachelor of Business Administration',
      degreeShort: 'BBA',
      status: 'Available for Internships',
      institution: 'University / College Name',
      location: 'India',
      email: 'anurag.jha@email.com',
      focus: 'Strategy · Finance · Marketing',
      linkedin: '',
      resume: '',
      tagline: 'A BBA student focused on business strategy, structured market research, and turning financial data into clear decisions.',
      aboutLead: 'Building a disciplined foundation in management, finance, marketing, and organizational behavior through real-world case analysis.',
      aboutBody: 'I approach business problems with clarity and structure—combining market research, competitive benchmarking, and financial statement reading into crisp recommendations that teams can act on.',
    },
    projects: [
      {
        id: 'proj-market-entry',
        title: 'Consumer Brand Market Entry Study',
        domain: 'Strategy',
        status: 'Completed',
        period: 'Q4 2026',
        summary: 'SWOT analysis, target segmentation, and pricing strategy for entering emerging tier-2 cities.',
        objective: 'Identify high-potential regional segments, evaluate local competition, and outline a low-risk market entry sequence.',
        approach: 'Conducted SWOT and Porter’s Five Forces analysis alongside a price-sensitivity review and basic channel mapping.',
        outcome: 'Recommended a phased distribution pilot anchored on local retail partners and value-pack SKUs to validate demand before scaling.',
        tags: ['SWOT Analysis', 'Segmentation', 'Pricing', 'Slide Deck'],
      },
      {
        id: 'proj-financial-ratios',
        title: 'Quarterly Financial Ratio Analysis',
        domain: 'Finance',
        status: 'Completed',
        period: 'Q3 2026',
        summary: 'Liquidity, profitability, and solvency comparison of listed FMCG companies.',
        objective: 'Translate raw balance sheet and income statement figures into clear performance comparisons for non-technical readers.',
        approach: 'Organized multi-period statements in Excel and calculated current ratio, net margin, ROE, and inventory turnover.',
        outcome: 'Highlighted how working-capital discipline and steady gross margins separate resilient operators during input-cost swings.',
        tags: ['Financial Statements', 'Ratio Analysis', 'Excel', 'Reporting'],
      },
      {
        id: 'proj-d2c-launch',
        title: 'D2C Launch Campaign Proposal',
        domain: 'Marketing',
        status: 'Completed',
        period: 'Q3 2026',
        summary: 'Positioning, customer funnel, and lean media budget plan for a consumer product.',
        objective: 'Design a practical 90-day awareness and conversion roadmap tailored to first-time digital buyers.',
        approach: 'Built customer personas, mapped a three-stage funnel, and allocated spend across short-form video, creators, and search.',
        outcome: 'Defined clear weekly KPIs—CTR, CAC, and repeat inquiry rate—to guide rapid creative and budget adjustments.',
        tags: ['Go-to-Market', 'Customer Funnel', 'Positioning', 'Canva'],
      },
      {
        id: 'proj-retail-ops',
        title: 'Retail Operations & Inventory Review',
        domain: 'Operations',
        status: 'In Progress',
        period: 'Q4 2026',
        summary: 'Process audit focused on reducing stockouts and improving order turnaround time.',
        objective: 'Pinpoint bottlenecks causing frequent shortages of fast-moving items and slow clearance of aging stock.',
        approach: 'Categorized SKUs using simple ABC grouping, reviewed reorder points, and mapped supplier lead times.',
        outcome: 'Proposed weekly reorder checkpoints and safety-stock buffers for top-selling lines to improve shelf availability.',
        tags: ['ABC Analysis', 'Inventory', 'Process Audit', 'Operations'],
      },
    ],
    applications: [
      { id: 'app-1', company: 'Northstar Advisory (Sample)', role: 'Strategy Research Intern', track: 'Strategy', stage: 'Interview', date: '2026-12-12' },
      { id: 'app-2', company: 'Horizon FMCG Group (Sample)', role: 'Brand Marketing Intern', track: 'Marketing', stage: 'Applied', date: '2026-12-08' },
      { id: 'app-3', company: 'Crestline FinServe (Sample)', role: 'Financial Analyst Intern', track: 'Finance', stage: 'Applied', date: '2026-12-05' },
      { id: 'app-4', company: 'Metro Retail Co. (Sample)', role: 'Operations Trainee', track: 'Operations', stage: 'Saved', date: '2026-12-18' },
    ],
    tasks: [
      { id: 'tsk-1', title: 'Finalize executive summary slide for Retail Ops audit', priority: 'High', done: false },
      { id: 'tsk-2', title: 'Prepare FMCG case walkthrough for mock interview', priority: 'High', done: false },
      { id: 'tsk-3', title: 'Update LinkedIn headline and featured projects', priority: 'Medium', done: false },
      { id: 'tsk-4', title: 'Complete Financial Ratio Excel template cleanup', priority: 'Medium', done: true },
      { id: 'tsk-5', title: 'Review Chapter 6 — Marketing Channels notes', priority: 'Low', done: true },
      { id: 'tsk-6', title: 'Export updated one-page resume as PDF', priority: 'Low', done: true },
    ],
  };

  const ACTIVITY_DATA = {
    '8w': [
      { label: 'W1', value: 22 },
      { label: 'W2', value: 26 },
      { label: 'W3', value: 24 },
      { label: 'W4', value: 31 },
      { label: 'W5', value: 27 },
      { label: 'W6', value: 34 },
      { label: 'W7', value: 29 },
      { label: 'W8', value: 35 },
    ],
    '6m': [
      { label: 'Jul', value: 84 },
      { label: 'Aug', value: 96 },
      { label: 'Sep', value: 112 },
      { label: 'Oct', value: 105 },
      { label: 'Nov', value: 124 },
      { label: 'Dec', value: 118 },
    ],
  };

  const DOMAIN_COLORS = {
    Strategy: 'var(--chart-1)',
    Finance: 'var(--chart-2)',
    Marketing: 'var(--chart-3)',
    Operations: 'var(--chart-4)',
  };

  // Runtime state
  let state = loadState();
  let currentMode = 'portfolio';
  let currentView = 'overview';
  let portfolioFilter = 'All';
  let projectLayout = 'table';
  let taskFilter = 'All';
  let chartRange = '8w';
  let activeDrawerProjectId = null;
  let cmdSelectedIdx = 0;

  // Helpers
  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
        projects: Array.isArray(parsed.projects) ? parsed.projects : clone(DEFAULT_STATE.projects),
        applications: Array.isArray(parsed.applications) ? parsed.applications : clone(DEFAULT_STATE.applications),
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : clone(DEFAULT_STATE.tasks),
      };
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or unavailable
    }
  }

  function statusBadgeClass(status) {
    const s = String(status).toLowerCase();
    if (s === 'completed' || s === 'offer') return 'badge-completed';
    if (s === 'in progress' || s === 'interview') return 'badge-progress';
    if (s === 'applied') return 'badge-applied';
    return 'badge-draft';
  }

  function toast(message) {
    const region = document.getElementById('toastRegion');
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function formatGreeting(name) {
    const hour = new Date().getHours();
    const first = (name || 'Anurag').trim().split(/\s+/)[0];
    if (hour < 12) return `Good morning, ${first}`;
    if (hour < 17) return `Good afternoon, ${first}`;
    return `Good evening, ${first}`;
  }

  // Theme
  function toggleTheme() {
    const root = document.documentElement;
    const dark = root.getAttribute('data-theme') === 'dark';
    if (dark) {
      root.removeAttribute('data-theme');
      try { localStorage.setItem('aj-theme', 'light'); } catch {}
    } else {
      root.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('aj-theme', 'dark'); } catch {}
    }
  }

  // Mode Switching
  function setMode(mode) {
    currentMode = mode === 'dashboard' ? 'dashboard' : 'portfolio';
    document.body.setAttribute('data-mode', currentMode);
    document.getElementById('portfolioShell').hidden = currentMode !== 'portfolio';
    document.getElementById('dashboardShell').hidden = currentMode !== 'dashboard';
    closeMobileMenu();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (currentMode === 'dashboard') {
      renderDashboard();
    } else {
      renderPortfolio();
    }
  }

  function setDashView(view) {
    const valid = ['overview', 'projects', 'applications', 'tasks', 'settings'];
    if (!valid.includes(view)) return;
    currentView = view;

    document.querySelectorAll('.dash-view').forEach((el) => {
      el.classList.toggle('is-active', el.id === `view-${view}`);
    });
    document.querySelectorAll('.sidebar-link[data-view]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });

    const labels = {
      overview: 'Overview',
      projects: 'Projects',
      applications: 'Applications',
      tasks: 'Tasks',
      settings: 'Profile & Settings',
    };
    const crumb = document.getElementById('dashBreadcrumb');
    if (crumb) crumb.textContent = labels[view];

    closeSidebar();
    if (view === 'settings') hydrateProfileForm();
    renderDashboard();
  }

  // Mobile Menu / Sidebar
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  function closeMobileMenu() {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  }

  const dashSidebar = document.getElementById('dashSidebar');
  const sidebarScrim = document.getElementById('sidebarScrim');
  function openSidebar() {
    if (!dashSidebar || !sidebarScrim) return;
    dashSidebar.classList.add('is-open');
    sidebarScrim.hidden = false;
  }
  function closeSidebar() {
    if (!dashSidebar || !sidebarScrim) return;
    dashSidebar.classList.remove('is-open');
    sidebarScrim.hidden = true;
  }

  // Profile Data Binding
  function renderProfileBindings() {
    const p = state.profile;
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.dataset.bind;
      if (key in p && p[key]) {
        el.textContent = p[key];
      }
    });

    const initials = (p.name || 'AJ')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'AJ';
    document.querySelectorAll('.brand-monogram').forEach((el) => {
      el.textContent = initials;
    });

    const emailLink = document.getElementById('portfolioEmailLink');
    const emailSec = document.getElementById('emailSecondaryAnchor');
    if (emailLink) emailLink.href = `mailto:${p.email}`;
    if (emailSec) emailSec.href = `mailto:${p.email}`;

    const linkedin = document.getElementById('linkedinAnchor');
    const resume = document.getElementById('resumeAnchor');
    if (linkedin) linkedin.href = p.linkedin || '#contact';
    if (resume) resume.href = p.resume || '#contact';

    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const greeting = document.getElementById('dashGreeting');
    if (greeting) greeting.textContent = formatGreeting(p.name);

    const dateEl = document.getElementById('dashDate');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
    }
  }

  // =========================================================================
  // PORTFOLIO RENDERER
  // =========================================================================
  function renderPortfolio() {
    renderProfileBindings();

    const completedCount = state.projects.filter((p) => p.status === 'Completed').length;
    const heroCount = document.getElementById('heroProjectCount');
    if (heroCount) heroCount.textContent = `${state.projects.length} Published`;

    const cStat = document.getElementById('portfolioCompletedStat');
    const aStat = document.getElementById('portfolioAppsStat');
    const tStat = document.getElementById('portfolioTasksStat');
    if (cStat) cStat.textContent = String(completedCount).padStart(2, '0');
    if (aStat) aStat.textContent = String(state.applications.length).padStart(2, '0');
    if (tStat) tStat.textContent = String(state.tasks.length).padStart(2, '0');

    const listEl = document.getElementById('portfolioProjectList');
    if (!listEl) return;

    const filtered = state.projects.filter((p) => portfolioFilter === 'All' || p.domain === portfolioFilter);

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">No case studies in ${esc(portfolioFilter)} yet.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (p, idx) => `
      <button type="button" class="project-row" data-open-project="${esc(p.id)}" role="listitem">
        <span class="project-num tabular">${String(idx + 1).padStart(2, '0')}</span>
        <div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-desc">${esc(p.summary)}</p>
        </div>
        <div class="project-right">
          <span class="badge badge-neutral">${esc(p.domain)}</span>
          <svg class="project-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M7 7h10v10"></path>
          </svg>
        </div>
      </button>`
      )
      .join('');
  }

  // =========================================================================
  // DASHBOARD RENDERERS
  // =========================================================================
  function renderDashboard() {
    renderProfileBindings();
    renderKPIs();
    renderActivityChart();
    renderDomainDonut();
    renderOverviewTables();
    renderProjectsView();
    renderApplicationsView();
    renderTasksView();
  }

  function renderKPIs() {
    const totalP = state.projects.length;
    const compP = state.projects.filter((p) => p.status === 'Completed').length;
    const progP = state.projects.filter((p) => p.status === 'In Progress').length;

    const totalA = state.applications.length;
    const interviews = state.applications.filter((a) => a.stage === 'Interview').length;
    const applied = state.applications.filter((a) => a.stage === 'Applied').length;

    const totalT = state.tasks.length;
    const doneT = state.tasks.filter((t) => t.done).length;
    const pendingT = totalT - doneT;
    const rate = totalT ? Math.round((doneT / totalT) * 100) : 0;

    setText('kpiTotalProjects', totalP);
    const kpSub = document.getElementById('kpiProjectsSub');
    if (kpSub) kpSub.innerHTML = `<span class="delta-pos">${compP} completed</span> · ${progP} in progress`;

    setText('kpiTotalApps', totalA);
    setText('kpiAppsSub', `${interviews} interview · ${applied} applied`);

    setText('kpiTaskRate', `${rate}%`);
    setText('kpiTasksSub', `${doneT} of ${totalT} completed`);

    setText('navCountProjects', totalP);
    setText('navCountApps', totalA);
    setText('navCountTasks', pendingT);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  }

  // Interactive SVG Bar Chart
  function renderActivityChart() {
    const container = document.getElementById('activityChart');
    if (!container) return;

    const data = ACTIVITY_DATA[chartRange] || ACTIVITY_DATA['8w'];
    const width = 560;
    const height = 220;
    const pad = { top: 18, right: 12, bottom: 28, left: 32 };
    const innerW = width - pad.left - pad.right;
    const innerH = height - pad.top - pad.bottom;
    const maxVal = Math.max(...data.map((d) => d.value)) * 1.18;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((ratio) => {
        const y = pad.top + innerH - innerH * ratio;
        const val = Math.round(maxVal * ratio);
        return `
          <line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="var(--chart-grid)" stroke-width="1" />
          <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">${val}</text>
        `;
      })
      .join('');

    const slot = innerW / data.length;
    const barW = Math.min(38, slot * 0.56);

    const bars = data
      .map((d, i) => {
        const h = Math.max(4, (d.value / maxVal) * innerH);
        const x = pad.left + i * slot + (slot - barW) / 2;
        const y = pad.top + innerH - h;
        return `
          <g>
            <rect class="chart-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" data-tip="${esc(d.label)}: ${d.value}h" />
            <text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">${esc(d.label)}</text>
          </g>
        `;
      })
      .join('');

    container.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="Study hours bar chart">
        ${gridLines}
        ${bars}
      </svg>
      <div class="chart-tooltip" id="chartTooltip"></div>
    `;

    const tooltip = container.querySelector('#chartTooltip');
    container.querySelectorAll('.chart-bar').forEach((bar) => {
      bar.addEventListener('mouseenter', (e) => {
        const rect = container.getBoundingClientRect();
        const bRect = e.target.getBoundingClientRect();
        tooltip.textContent = e.target.getAttribute('data-tip');
        tooltip.style.left = `${bRect.left - rect.left + bRect.width / 2}px`;
        tooltip.style.top = `${bRect.top - rect.top}px`;
        tooltip.classList.add('is-visible');
      });
      bar.addEventListener('mouseleave', () => tooltip.classList.remove('is-visible'));
    });
  }

  // Live SVG Donut Chart from Project Domains
  function renderDomainDonut() {
    const wrap = document.getElementById('domainDonut');
    const legend = document.getElementById('domainLegend');
    if (!wrap || !legend) return;

    const counts = { Strategy: 0, Finance: 0, Marketing: 0, Operations: 0 };
    state.projects.forEach((p) => {
      if (p.domain in counts) counts[p.domain] += 1;
    });

    const total = state.projects.length || 1;
    const radius = 56;
    const circ = 2 * Math.PI * radius;
    let offset = 0;

    const segments = Object.entries(counts)
      .filter(([, count]) => count > 0)
      .map(([domain, count]) => {
        const len = (count / total) * circ;
        const seg = `<circle cx="79" cy="79" r="${radius}" fill="none" stroke="${DOMAIN_COLORS[domain]}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" />`;
        offset += len;
        return seg;
      })
      .join('');

    wrap.innerHTML = `
      <svg viewBox="0 0 158 158" width="158" height="158" style="transform: rotate(-90deg);" aria-label="Project domains distribution">
        <circle cx="79" cy="79" r="${radius}" fill="none" stroke="var(--surface-subtle)" stroke-width="18" />
        ${segments}
      </svg>
      <div class="donut-center">
        <strong class="tabular">${state.projects.length}</strong>
        <span>Projects</span>
      </div>
    `;

    legend.innerHTML = Object.entries(counts)
      .map(([domain, count]) => {
        const pct = state.projects.length ? Math.round((count / state.projects.length) * 100) : 0;
        return `
          <li class="legend-row">
            <span class="legend-label">
              <span class="legend-swatch" style="background:${DOMAIN_COLORS[domain]};"></span>
              ${esc(domain)}
            </span>
            <span class="tabular">${count} <span style="color:var(--ink-muted);">(${pct}%)</span></span>
          </li>
        `;
      })
      .join('');
  }

  function renderOverviewTables() {
    const body = document.getElementById('overviewProjectsBody');
    if (body) {
      const items = state.projects.slice(0, 4);
      body.innerHTML = items.length
        ? items
            .map(
              (p) => `
          <tr class="is-clickable" data-open-project="${esc(p.id)}">
            <td>
              <div class="cell-title">${esc(p.title)}</div>
              <div class="cell-sub">${esc(p.summary)}</div>
            </td>
            <td><span class="badge badge-neutral">${esc(p.domain)}</span></td>
            <td><span class="badge ${statusBadgeClass(p.status)}">${esc(p.status)}</span></td>
            <td class="align-right tabular" style="color:var(--ink-muted);white-space:nowrap;">${esc(p.period)}</td>
          </tr>`
            )
            .join('')
        : `<tr><td colspan="4" class="empty-state">No projects added yet.</td></tr>`;
    }

    const tList = document.getElementById('overviewTaskList');
    if (tList) {
      const items = state.tasks.slice(0, 5);
      tList.innerHTML = items.length
        ? items.map((t) => taskItemHtml(t, true)).join('')
        : `<li class="empty-state">No pending tasks.</li>`;
    }
  }

  function taskItemHtml(t, compact = false) {
    return `
      <li class="task-item ${t.done ? 'is-done' : ''}">
        <button type="button" class="task-check" data-toggle-task="${esc(t.id)}" aria-label="Toggle task">
          ${t.done ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
        </button>
        <span class="task-title">${esc(t.title)}</span>
        ${compact ? '' : `<span class="prio prio-${t.priority.toLowerCase()}">${esc(t.priority)}</span>`}
        <button type="button" class="task-del" data-delete-task="${esc(t.id)}" aria-label="Delete task">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </li>`;
  }

  function renderProjectsView() {
    const q = (document.getElementById('projectSearch')?.value || '').trim().toLowerCase();
    const dom = document.getElementById('projectDomainFilter')?.value || 'All';
    const stat = document.getElementById('projectStatusFilter')?.value || 'All';

    const items = state.projects.filter((p) => {
      if (dom !== 'All' && p.domain !== dom) return false;
      if (stat !== 'All' && p.status !== stat) return false;
      if (q && !`${p.title} ${p.summary} ${p.domain} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const tableWrap = document.getElementById('projectsTableWrap');
    const gridWrap = document.getElementById('projectsGridWrap');
    const empty = document.getElementById('projectsEmpty');
    const tbody = document.getElementById('projectsTableBody');

    if (!items.length) {
      tableWrap.hidden = true;
      gridWrap.hidden = true;
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    tableWrap.hidden = projectLayout !== 'table';
    gridWrap.hidden = projectLayout !== 'grid';

    tbody.innerHTML = items
      .map(
        (p) => `
      <tr class="is-clickable" data-open-project="${esc(p.id)}">
        <td>
          <div class="cell-title">${esc(p.title)}</div>
          <div class="cell-sub">${esc(p.summary)}</div>
        </td>
        <td><span class="badge badge-neutral">${esc(p.domain)}</span></td>
        <td><span class="badge ${statusBadgeClass(p.status)}">${esc(p.status)}</span></td>
        <td class="tabular" style="color:var(--ink-muted);white-space:nowrap;">${esc(p.period)}</td>
        <td class="align-right">
          <div class="row-actions">
            <button type="button" class="text-action-btn" data-edit-project="${esc(p.id)}">Edit</button>
            <button type="button" class="text-action-btn" style="color:var(--danger);" data-delete-project="${esc(p.id)}">Delete</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    gridWrap.innerHTML = items
      .map(
        (p) => `
      <article class="proj-card" data-open-project="${esc(p.id)}">
        <div class="proj-card-top">
          <span class="badge badge-neutral">${esc(p.domain)}</span>
          <span class="badge ${statusBadgeClass(p.status)}">${esc(p.status)}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="proj-card-foot">
          <span>${esc(p.period)}</span>
          <span>Open case →</span>
        </div>
      </article>`
      )
      .join('');
  }

  function renderApplicationsView() {
    const strip = document.getElementById('pipelineStrip');
    const stages = ['Saved', 'Applied', 'Interview', 'Offer'];
    if (strip) {
      strip.innerHTML = stages
        .map((st) => {
          const cnt = state.applications.filter((a) => a.stage === st).length;
          return `
            <div class="pipe-card">
              <span class="pipe-label">${st}</span>
              <span class="pipe-num tabular">${cnt}</span>
            </div>`;
        })
        .join('');
    }

    const q = (document.getElementById('appSearch')?.value || '').trim().toLowerCase();
    const stFilter = document.getElementById('appStatusFilter')?.value || 'All';
    const items = state.applications.filter((a) => {
      if (stFilter !== 'All' && a.stage !== stFilter) return false;
      if (q && !`${a.company} ${a.role} ${a.track}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const body = document.getElementById('appsTableBody');
    const empty = document.getElementById('appsEmpty');
    if (!body || !empty) return;

    if (!items.length) {
      body.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    body.innerHTML = items
      .map(
        (a) => `
      <tr>
        <td class="cell-title">${esc(a.company)}</td>
        <td>${esc(a.role)}</td>
        <td><span class="badge badge-neutral">${esc(a.track)}</span></td>
        <td>
          <select class="stage-select" data-app-stage="${esc(a.id)}" aria-label="Change stage for ${esc(a.company)}">
            ${stages.map((s) => `<option value="${s}" ${a.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </td>
        <td class="tabular" style="color:var(--ink-muted);white-space:nowrap;">${esc(a.date || '—')}</td>
        <td class="align-right">
          <button type="button" class="text-action-btn" style="color:var(--danger);" data-delete-app="${esc(a.id)}">Remove</button>
        </td>
      </tr>`
      )
      .join('');
  }

  function renderTasksView() {
    const list = document.getElementById('fullTaskList');
    const empty = document.getElementById('tasksEmpty');
    if (!list || !empty) return;

    const items = state.tasks.filter((t) => {
      if (taskFilter === 'Active') return !t.done;
      if (taskFilter === 'Completed') return t.done;
      return true;
    });

    if (!items.length) {
      list.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    list.innerHTML = items.map((t) => taskItemHtml(t, false)).join('');
  }

  // =========================================================================
  // CASE STUDY DRAWER
  // =========================================================================
  const drawer = document.getElementById('projectDrawer');

  function openProjectDrawer(projectId) {
    const p = state.projects.find((item) => item.id === projectId);
    if (!p || !drawer) return;

    activeDrawerProjectId = p.id;
    setText('drawerDomain', p.domain);
    const statusEl = document.getElementById('drawerStatus');
    statusEl.textContent = p.status;
    statusEl.className = `badge ${statusBadgeClass(p.status)}`;

    setText('drawerPeriod', p.period || 'Case Study');
    setText('drawerTitle', p.title);
    setText('drawerSummary', p.summary);
    setText('drawerObjective', p.objective || '—');
    setText('drawerApproach', p.approach || '—');
    setText('drawerOutcome', p.outcome || '—');

    const tagsEl = document.getElementById('drawerTags');
    tagsEl.innerHTML = (p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('');

    drawer.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => drawer.classList.add('is-open'));
  }

  function closeProjectDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      drawer.hidden = true;
      activeDrawerProjectId = null;
    }, 230);
  }

  // =========================================================================
  // MODALS
  // =========================================================================
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => m.classList.add('is-open'));
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { m.hidden = true; }, 210);
  }

  function openProjectEditor(projectId = null) {
    const form = document.getElementById('projectEditorForm');
    form.reset();

    if (projectId) {
      const p = state.projects.find((item) => item.id === projectId);
      if (!p) return;
      setText('projModalTitle', 'Edit Project');
      document.getElementById('editProjId').value = p.id;
      document.getElementById('editProjTitle').value = p.title;
      document.getElementById('editProjDomain').value = p.domain;
      document.getElementById('editProjStatus').value = p.status;
      document.getElementById('editProjPeriod').value = p.period || '';
      document.getElementById('editProjSummary').value = p.summary;
      document.getElementById('editProjObjective').value = p.objective || '';
      document.getElementById('editProjApproach').value = p.approach || '';
      document.getElementById('editProjOutcome').value = p.outcome || '';
      document.getElementById('editProjTags').value = (p.tags || []).join(', ');
    } else {
      setText('projModalTitle', 'New Project');
      document.getElementById('editProjId').value = '';
      document.getElementById('editProjPeriod').value = 'Q4 2026';
    }

    openModal('projectFormModal');
    setTimeout(() => document.getElementById('editProjTitle').focus(), 60);
  }

  function hydrateProfileForm() {
    const p = state.profile;
    const map = {
      profName: p.name,
      profDegree: p.degree,
      profDegreeShort: p.degreeShort,
      profStatus: p.status,
      profInstitution: p.institution,
      profLocation: p.location,
      profEmail: p.email,
      profFocus: p.focus,
      profLinkedin: p.linkedin,
      profResume: p.resume,
      profTagline: p.tagline,
      profAboutLead: p.aboutLead,
      profAboutBody: p.aboutBody,
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val || '';
    });
  }

  // =========================================================================
  // COMMAND PALETTE (Ctrl+K / Cmd+K)
  // =========================================================================
  function getCommands() {
    return [
      { label: 'Go to Dashboard Overview', cat: 'Dashboard', run: () => { setMode('dashboard'); setDashView('overview'); } },
      { label: 'Manage Projects', cat: 'Dashboard', run: () => { setMode('dashboard'); setDashView('projects'); } },
      { label: 'Track Internship Applications', cat: 'Dashboard', run: () => { setMode('dashboard'); setDashView('applications'); } },
      { label: 'Open Task Manager', cat: 'Dashboard', run: () => { setMode('dashboard'); setDashView('tasks'); } },
      { label: 'Edit Profile & Portfolio Copy', cat: 'Settings', run: () => { setMode('dashboard'); setDashView('settings'); } },
      { label: 'Create New Project', cat: 'Action', run: () => { setMode('dashboard'); setDashView('projects'); openProjectEditor(); } },
      { label: 'Add Internship Application', cat: 'Action', run: () => { setMode('dashboard'); setDashView('applications'); openModal('appFormModal'); } },
      { label: 'View Public Portfolio', cat: 'Portfolio', run: () => setMode('portfolio') },
      { label: 'Jump to Selected Work', cat: 'Portfolio', run: () => { setMode('portfolio'); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); } },
      { label: 'Jump to Contact', cat: 'Portfolio', run: () => { setMode('portfolio'); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); } },
      { label: 'Copy Email Address', cat: 'Action', run: copyEmail },
      { label: 'Toggle Light / Dark Theme', cat: 'Theme', run: toggleTheme },
    ];
  }

  function renderCmdList() {
    const input = document.getElementById('cmdInput');
    const list = document.getElementById('cmdList');
    if (!input || !list) return;

    const q = input.value.trim().toLowerCase();
    const filtered = getCommands().filter((c) => !q || `${c.label} ${c.cat}`.toLowerCase().includes(q));
    if (cmdSelectedIdx >= filtered.length) cmdSelectedIdx = 0;

    list.innerHTML = filtered.length
      ? filtered
          .map(
            (c, i) => `
          <button type="button" class="cmd-item ${i === cmdSelectedIdx ? 'is-selected' : ''}" data-cmd-idx="${i}" role="option">
            <span>${esc(c.label)}</span>
            <span class="cmd-item-cat">${esc(c.cat)}</span>
          </button>`
          )
          .join('')
      : `<div class="empty-state" style="padding:20px;">No matching commands</div>`;

    list._filtered = filtered;
  }

  function openCmdPalette() {
    const input = document.getElementById('cmdInput');
    input.value = '';
    cmdSelectedIdx = 0;
    renderCmdList();
    openModal('cmdModal');
    setTimeout(() => input.focus(), 50);
  }

  async function copyEmail() {
    const email = state.profile.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement('input');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      toast('Email copied to clipboard');
      const pill = document.getElementById('copyEmailBtn');
      if (pill) {
        pill.textContent = 'Copied';
        setTimeout(() => { pill.textContent = 'Copy'; }, 1800);
      }
    } catch {
      toast('Please copy the email manually');
    }
  }

  // =========================================================================
  // EVENT WIRING
  // =========================================================================
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Theme toggle
    if (target.closest('[data-action="toggle-theme"]')) {
      toggleTheme();
      return;
    }

    // Mode switching
    if (target.closest('#openDashboardBtn, [data-action="go-dashboard"]')) {
      setMode('dashboard');
      return;
    }
    if (target.closest('[data-action="manage-projects"]')) {
      setMode('dashboard');
      setDashView('projects');
      return;
    }
    if (target.closest('#sidebarPortfolioBtn, #overviewPortfolioBtn, [data-action="go-portfolio"]')) {
      setMode('portfolio');
      return;
    }

    // Sidebar view navigation
    const navBtn = target.closest('.sidebar-link[data-view]');
    if (navBtn) {
      setDashView(navBtn.dataset.view);
      return;
    }

    const gotoBtn = target.closest('[data-goto-view]');
    if (gotoBtn) {
      setDashView(gotoBtn.dataset.gotoView);
      return;
    }

    // Portfolio domain filter
    const pFilter = target.closest('#portfolioDomainFilters .pill');
    if (pFilter) {
      portfolioFilter = pFilter.dataset.filter;
      document.querySelectorAll('#portfolioDomainFilters .pill').forEach((b) => b.classList.toggle('is-active', b === pFilter));
      renderPortfolio();
      return;
    }

    // Task filter pills
    const tFilter = target.closest('#taskFilterPills .pill');
    if (tFilter) {
      taskFilter = tFilter.dataset.tfilter;
      document.querySelectorAll('#taskFilterPills .pill').forEach((b) => b.classList.toggle('is-active', b === tFilter));
      renderTasksView();
      return;
    }

    // Chart range toggle
    const rangeBtn = target.closest('.seg-btn[data-range]');
    if (rangeBtn) {
      chartRange = rangeBtn.dataset.range;
      document.querySelectorAll('.seg-btn[data-range]').forEach((b) => b.classList.toggle('is-active', b === rangeBtn));
      renderActivityChart();
      return;
    }

    // Project layout toggle
    const layoutBtn = target.closest('.seg-btn[data-layout]');
    if (layoutBtn) {
      projectLayout = layoutBtn.dataset.layout;
      document.querySelectorAll('.seg-btn[data-layout]').forEach((b) => b.classList.toggle('is-active', b === layoutBtn));
      renderProjectsView();
      return;
    }

    // Edit/Delete project row buttons (stop drawer open)
    const editProjBtn = target.closest('[data-edit-project]');
    if (editProjBtn) {
      e.stopPropagation();
      openProjectEditor(editProjBtn.dataset.editProject);
      return;
    }

    const delProjBtn = target.closest('[data-delete-project]');
    if (delProjBtn) {
      e.stopPropagation();
      const id = delProjBtn.dataset.deleteProject;
      state.projects = state.projects.filter((p) => p.id !== id);
      saveState();
      renderDashboard();
      renderPortfolio();
      toast('Project deleted');
      return;
    }

    // Open project drawer
    const openProj = target.closest('[data-open-project]');
    if (openProj) {
      openProjectDrawer(openProj.dataset.openProject);
      return;
    }

    // Toggle / Delete task
    const toggleTaskBtn = target.closest('[data-toggle-task]');
    if (toggleTaskBtn) {
      const id = toggleTaskBtn.dataset.toggleTask;
      const t = state.tasks.find((item) => item.id === id);
      if (t) {
        t.done = !t.done;
        saveState();
        renderKPIs();
        renderOverviewTables();
        renderTasksView();
      }
      return;
    }

    const delTaskBtn = target.closest('[data-delete-task]');
    if (delTaskBtn) {
      const id = delTaskBtn.dataset.deleteTask;
      state.tasks = state.tasks.filter((t) => t.id !== id);
      saveState();
      renderKPIs();
      renderOverviewTables();
      renderTasksView();
      toast('Task removed');
      return;
    }

    // Delete application
    const delAppBtn = target.closest('[data-delete-app]');
    if (delAppBtn) {
      state.applications = state.applications.filter((a) => a.id !== delAppBtn.dataset.deleteApp);
      saveState();
      renderKPIs();
      renderApplicationsView();
      toast('Application removed');
      return;
    }

    // Close modals
    const closeM = target.closest('[data-close-modal]');
    if (closeM) {
      closeModal(closeM.dataset.closeModal);
      return;
    }

    // Command item click
    const cmdBtn = target.closest('.cmd-item[data-cmd-idx]');
    if (cmdBtn) {
      const list = document.getElementById('cmdList');
      const cmd = list?._filtered?.[Number(cmdBtn.dataset.cmdIdx)];
      if (cmd) {
        closeModal('cmdModal');
        cmd.run();
      }
      return;
    }
  });

  // Change events (inline application stage update, project filters)
  document.addEventListener('change', (e) => {
    const stageSel = e.target.closest('[data-app-stage]');
    if (stageSel) {
      const app = state.applications.find((a) => a.id === stageSel.dataset.appStage);
      if (app) {
        app.stage = stageSel.value;
        saveState();
        renderKPIs();
        renderApplicationsView();
        toast(`Updated ${app.company} → ${app.stage}`);
      }
      return;
    }

    if (['projectDomainFilter', 'projectStatusFilter'].includes(e.target.id)) {
      renderProjectsView();
    }
    if (e.target.id === 'appStatusFilter') {
      renderApplicationsView();
    }
  });

  // Input search filtering
  document.getElementById('projectSearch')?.addEventListener('input', renderProjectsView);
  document.getElementById('appSearch')?.addEventListener('input', renderApplicationsView);

  // Command palette triggers & keyboard nav
  document.getElementById('cmdTriggerPortfolio')?.addEventListener('click', openCmdPalette);
  document.getElementById('cmdTriggerDash')?.addEventListener('click', openCmdPalette);

  const cmdInput = document.getElementById('cmdInput');
  cmdInput?.addEventListener('input', () => {
    cmdSelectedIdx = 0;
    renderCmdList();
  });

  cmdInput?.addEventListener('keydown', (e) => {
    const list = document.getElementById('cmdList');
    const items = list?._filtered || [];
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
      renderCmdList();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
      renderCmdList();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = items[cmdSelectedIdx];
      if (cmd) {
        closeModal('cmdModal');
        cmd.run();
      }
    }
  });

  // Backdrop clicks
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeProjectDrawer();
  });
  document.getElementById('drawerClose')?.addEventListener('click', closeProjectDrawer);

  document.getElementById('drawerEditBtn')?.addEventListener('click', () => {
    const id = activeDrawerProjectId;
    closeProjectDrawer();
    if (id) setTimeout(() => openProjectEditor(id), 180);
  });

  document.getElementById('drawerDeleteBtn')?.addEventListener('click', () => {
    if (!activeDrawerProjectId) return;
    state.projects = state.projects.filter((p) => p.id !== activeDrawerProjectId);
    saveState();
    closeProjectDrawer();
    renderDashboard();
    renderPortfolio();
    toast('Project deleted');
  });

  ['projectFormModal', 'appFormModal', 'cmdModal'].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener('click', (e) => {
      if (e.target === el) closeModal(id);
    });
  });

  // Buttons
  document.getElementById('topbarNewProjectBtn')?.addEventListener('click', () => openProjectEditor());
  document.getElementById('overviewNewProjShortcut')?.addEventListener('click', () => openProjectEditor());
  document.getElementById('projectsAddBtn')?.addEventListener('click', () => openProjectEditor());
  document.getElementById('appsAddBtn')?.addEventListener('click', () => {
    document.getElementById('appEditorForm').reset();
    document.getElementById('newAppDate').value = new Date().toISOString().slice(0, 10);
    openModal('appFormModal');
  });

  document.getElementById('copyEmailBtn')?.addEventListener('click', copyEmail);

  document.getElementById('mobileSidebarBtn')?.addEventListener('click', openSidebar);
  document.getElementById('sidebarClose')?.addEventListener('click', closeSidebar);
  sidebarScrim?.addEventListener('click', closeSidebar);

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('is-open', !expanded);
  });
  siteNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileMenu));

  // Forms
  document.getElementById('projectEditorForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('editProjId').value;
    const payload = {
      id: id || uid('proj'),
      title: document.getElementById('editProjTitle').value.trim(),
      domain: document.getElementById('editProjDomain').value,
      status: document.getElementById('editProjStatus').value,
      period: document.getElementById('editProjPeriod').value.trim() || 'Q4 2026',
      summary: document.getElementById('editProjSummary').value.trim(),
      objective: document.getElementById('editProjObjective').value.trim(),
      approach: document.getElementById('editProjApproach').value.trim(),
      outcome: document.getElementById('editProjOutcome').value.trim(),
      tags: document
        .getElementById('editProjTags')
        .value.split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    if (id) {
      const idx = state.projects.findIndex((p) => p.id === id);
      if (idx !== -1) state.projects[idx] = payload;
      toast('Project updated');
    } else {
      state.projects.unshift(payload);
      toast('Project added & synced to portfolio');
    }

    saveState();
    closeModal('projectFormModal');
    renderDashboard();
    renderPortfolio();
  });

  document.getElementById('appEditorForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      id: uid('app'),
      company: document.getElementById('newAppCompany').value.trim(),
      role: document.getElementById('newAppRole').value.trim(),
      track: document.getElementById('newAppTrack').value,
      stage: document.getElementById('newAppStage').value,
      date: document.getElementById('newAppDate').value,
    };
    state.applications.unshift(payload);
    saveState();
    closeModal('appFormModal');
    renderKPIs();
    renderApplicationsView();
    toast('Application added');
  });

  document.getElementById('overviewTaskForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('overviewTaskInput');
    const title = input.value.trim();
    if (!title) return;
    state.tasks.unshift({ id: uid('tsk'), title, priority: 'Medium', done: false });
    input.value = '';
    saveState();
    renderKPIs();
    renderOverviewTables();
    renderTasksView();
    toast('Task added');
  });

  document.getElementById('fullTaskForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('fullTaskInput');
    const prio = document.getElementById('fullTaskPriority').value;
    const title = input.value.trim();
    if (!title) return;
    state.tasks.unshift({ id: uid('tsk'), title, priority: prio, done: false });
    input.value = '';
    saveState();
    renderKPIs();
    renderOverviewTables();
    renderTasksView();
    toast('Task created');
  });

  document.getElementById('clearCompletedTasksBtn')?.addEventListener('click', () => {
    const before = state.tasks.length;
    state.tasks = state.tasks.filter((t) => !t.done);
    if (state.tasks.length === before) return;
    saveState();
    renderKPIs();
    renderOverviewTables();
    renderTasksView();
    toast('Cleared completed tasks');
  });

  document.getElementById('profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    for (const [key, val] of fd.entries()) {
      state.profile[key] = String(val).trim();
    }
    saveState();
    renderProfileBindings();
    renderPortfolio();
    toast('Profile saved & live on portfolio');
  });

  document.getElementById('exportDataBtn')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'anurag-jha-portfolio-workspace.json';
    a.click();
    URL.revokeObjectURL(url);
    toast('Exported workspace JSON');
  });

  document.getElementById('resetDataBtn')?.addEventListener('click', () => {
    state = clone(DEFAULT_STATE);
    saveState();
    hydrateProfileForm();
    renderDashboard();
    renderPortfolio();
    toast('Demo data restored');
  });

  // Contact form preview
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg = document.getElementById('contactMessage').value.trim();
    const fb = document.getElementById('contactFeedback');

    if (!name || !email || !msg) {
      fb.style.color = 'var(--danger)';
      fb.textContent = 'Please complete all fields.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fb.style.color = 'var(--danger)';
      fb.textContent = 'Please enter a valid email address.';
      return;
    }
    fb.style.color = 'var(--emerald)';
    fb.textContent = `Thanks, ${name} — inquiry recorded (demo preview; connect Formspree/EmailJS to deliver emails).`;
    e.target.reset();
    toast('Message preview submitted');
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmdPalette();
      return;
    }
    if (e.key === 'Escape') {
      closeModal('cmdModal');
      closeModal('projectFormModal');
      closeModal('appFormModal');
      closeProjectDrawer();
      closeMobileMenu();
      closeSidebar();
    }
  });

  // Header scroll border
  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener(
    'scroll',
    () => {
      if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 10);
    },
    { passive: true }
  );

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Initial render
  renderPortfolio();
  hydrateProfileForm();
})();
