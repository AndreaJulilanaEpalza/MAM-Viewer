/* ==========================================================================
   MultiMAM — 8-Screen Mockup Showcase Controller
   ========================================================================== */

(function () {
  const masterUser = JSON.parse(JSON.stringify(window.MAM_DATA.testUsers[0]));
  const subUser = JSON.parse(JSON.stringify(window.MAM_DATA.testUsers[1]));

  const baseTables = () => ({
    masterOrders: { search: '', page: 1, rowsPerPage: 10 },
    subAccounts: { search: '', page: 1, rowsPerPage: 10 },
    subOrders: { search: '', page: 1, rowsPerPage: 10 }
  });

  const MOCKUP_VIEWS = [
    {
      id: '01',
      category: 'auth',
      profileLabel: 'Auth Portal',
      originalRef: 'Login.png',
      title: '01. Login Portal — Master & Sub Account Auth',
      description: 'Split GTA crimson neon-noir login card with MT4/MT5 profile selection and quick-test credentials.',
      liveUrl: 'index.html',
      render: () => window.MAM_COMPONENTS.renderLoginView({ lang: 'English', isMockup: true })
    },
    {
      id: '02',
      category: 'master',
      profileLabel: 'Master Profile (437309)',
      originalRef: 'Mater-Dashboard.png',
      title: '02. Master — Operations Dashboard (Initial)',
      description: "Master's Orders live grid paired with empty Sub Account's Orders panel before ticket selection.",
      liveUrl: 'index.html?role=master',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: masterUser,
            activeTab: 'operations',
            infoOpen: false,
            sidebarCollapsed: false,
            selectedTicket: null,
            selectedSubAccount: null,
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    },
    {
      id: '03',
      category: 'master',
      profileLabel: 'Master Profile (437309)',
      originalRef: 'Master-Operation.png',
      title: '03. Master — Operations (Ticket Selected)',
      description: 'Ticket #33588568 selected with emerald neon highlight, revealing linked Sub Account allocations below.',
      liveUrl: 'index.html?role=master&ticket=33588568',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: masterUser,
            activeTab: 'operations',
            infoOpen: false,
            sidebarCollapsed: false,
            selectedTicket: '33588568',
            selectedSubAccount: null,
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    },
    {
      id: '04',
      category: 'master',
      profileLabel: 'Master Profile (437309)',
      originalRef: 'Master-Sub Accounts.png',
      title: '04. Master — Sub Accounts Directory',
      description: 'Overview of managed sub accounts (SubMAM-1, SubMAM-2, SubMAM-3) with CSV Export and Search.',
      liveUrl: 'index.html?role=master&tab=subAccounts',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: masterUser,
            activeTab: 'subAccounts',
            infoOpen: false,
            sidebarCollapsed: false,
            selectedTicket: null,
            selectedSubAccount: null,
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    },
    {
      id: '05',
      category: 'master',
      profileLabel: 'Master Profile (437309)',
      originalRef: 'Master-Sub Account click.png',
      title: '05. Master — Sub Account Row Selected',
      description: 'Clicking SubMAM-3 (437312) highlights the account and loads its 7 allocated orders below.',
      liveUrl: 'index.html?role=master&tab=subAccounts&sub=437312',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: masterUser,
            activeTab: 'subAccounts',
            infoOpen: false,
            sidebarCollapsed: false,
            selectedTicket: null,
            selectedSubAccount: '437312',
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    },
    {
      id: '06',
      category: 'master',
      profileLabel: 'Master Profile (437309)',
      originalRef: 'Master´s Information.png',
      title: "06. Master — Master's Information & Allocation Drawer",
      description: "Docked side drawer showing Master's Information (Leverage 1000, PnL) and Allocation Details.",
      liveUrl: 'index.html?role=master&ticket=33588568&info=1',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: masterUser,
            activeTab: 'operations',
            infoOpen: true,
            sidebarCollapsed: false,
            selectedTicket: '33588568',
            selectedSubAccount: null,
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    },
    {
      id: '07',
      category: 'sub',
      profileLabel: 'Sub Account (437310)',
      originalRef: 'Sub Account- Dashboard.png',
      title: '07. Sub Account — Operations Dashboard',
      description: 'Dedicated SubMAM-1 terminal view displaying full-height Sub Account Orders feed.',
      liveUrl: 'index.html?role=sub',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: subUser,
            activeTab: 'operations',
            infoOpen: false,
            sidebarCollapsed: false,
            selectedTicket: null,
            selectedSubAccount: null,
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    },
    {
      id: '08',
      category: 'sub',
      profileLabel: 'Sub Account (437310)',
      originalRef: 'Sub Account-Information.png',
      title: "08. Sub Account — Account's Information Drawer",
      description: "Sub Account's Information (Leverage 100, Equity, Margin) and Allocation Details side drawer.",
      liveUrl: 'index.html?role=sub&info=1',
      render: () =>
        window.MAM_COMPONENTS.renderDashboardShell(
          {
            lang: 'English',
            user: subUser,
            activeTab: 'operations',
            infoOpen: true,
            sidebarCollapsed: false,
            selectedTicket: null,
            selectedSubAccount: null,
            refreshing: false,
            tables: baseTables()
          },
          { isMockup: true }
        )
    }
  ];

  const grid = document.getElementById('mockups-grid');
  const filterTabs = document.getElementById('filter-tabs');
  const themeBtn = document.getElementById('mockups-theme-btn');
  let activeCategory = 'all';
  let currentTheme = localStorage.getItem('mam_theme') === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);

  function syncThemeButton() {
    if (themeBtn) {
      themeBtn.textContent = currentTheme === 'light' ? 'Dark Mode' : 'Light Mode';
    }
  }
  syncThemeButton();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('mam_theme', currentTheme);
      syncThemeButton();
    });
  }

  function rescaleViewports() {
    const wraps = grid.querySelectorAll('.mockup-viewport-wrap');
    wraps.forEach((wrap) => {
      const scaler = wrap.querySelector('.mockup-viewport-scaler');
      if (!scaler) return;
      const scale = wrap.clientWidth / 1440;
      scaler.style.transform = `scale(${scale})`;
    });
  }

  function renderGrid() {
    const items =
      activeCategory === 'all'
        ? MOCKUP_VIEWS
        : MOCKUP_VIEWS.filter((v) => v.category === activeCategory);

    grid.innerHTML = items
      .map(
        (item) => `
          <article class="mockup-card">
            <div class="mockup-card-head">
              <div class="mockup-card-titles">
                <span class="mockup-card-num">${item.id}</span>
                <div>
                  <h2 class="mockup-card-title">${item.title}</h2>
                  <div class="mockup-card-ref">Original: ${item.originalRef}</div>
                </div>
              </div>
              <a class="mockup-open-link" href="${item.liveUrl}">Open Live View →</a>
            </div>
            <div class="mockup-viewport-wrap">
              <div class="mockup-viewport-scaler">
                ${item.render()}
              </div>
            </div>
            <div class="mockup-card-foot">
              <span>${item.description}</span>
              <span class="profile-badge">${item.profileLabel}</span>
            </div>
          </article>
        `
      )
      .join('');

    requestAnimationFrame(rescaleViewports);
  }

  filterTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    filterTabs.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderGrid();
  });

  window.addEventListener('resize', rescaleViewports);
  renderGrid();
})();
