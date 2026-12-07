/* ==========================================================================
   MultiMAM — Interactive SPA State Controller (stylegta.png + TIM-BOT Robot)
   ========================================================================== */

(function () {
  const root = document.getElementById('app-root');
  const toastContainer = document.getElementById('toast-container');

  function createInitialTablesState() {
    return {
      masterOrders: { search: '', page: 1, rowsPerPage: 10 },
      subAccounts: { search: '', page: 1, rowsPerPage: 10 },
      subOrders: { search: '', page: 1, rowsPerPage: 10 }
    };
  }

  const savedTheme = localStorage.getItem('mam_theme') === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const state = {
    view: 'login',
    lang: 'English',
    theme: savedTheme,
    user: null,
    activeTab: 'operations',
    infoOpen: false,
    sidebarCollapsed: false,
    selectedTicket: null,
    selectedSubAccount: null,
    refreshing: false,
    selectedQuickRole: 'master',
    heroSlide: 0,
    timOpen: false,
    timTyping: false,
    timAlertIndex: 0,
    timMessages: [
      {
        from: 'bot',
        tag: 'TIM-BOT ONLINE',
        text: window.MAM_DATA.gtaHub.managerTim.greeting
      }
    ],
    tables: createInitialTablesState()
  };

  function showToast(msg) {
    if (!toastContainer) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function findUserByLogin(loginStr) {
    const clean = String(loginStr || '').trim();
    const direct = window.MAM_DATA.testUsers.find((u) => u.login === clean);
    if (direct) return JSON.parse(JSON.stringify(direct));

    const subMatch = window.MAM_DATA.subAccounts.find((s) => s.login === clean);
    if (subMatch) {
      return {
        role: 'sub',
        label: 'Sub Account Profile',
        login: subMatch.login,
        password: subMatch.password,
        accountType: 'Sub Account',
        platform: 'MT5',
        name: subMatch.name,
        terminalTitle: 'SUB ACCOUNT TERMINAL MT5',
        avatar: 'assets/gta-sub-avatar.jpg',
        balance: subMatch.balance,
        credit: subMatch.credit,
        equity: subMatch.equity,
        margin: subMatch.margin,
        freeMargin: subMatch.freeMargin,
        pnl: subMatch.pnl,
        leverage: subMatch.leverage,
        currency: subMatch.currency,
        clientGroup: subMatch.clientGroup,
        allocationType: subMatch.allocationType
      };
    }
    return null;
  }

  function openProfileWindow(role) {
    const cleanRole = role === 'sub' ? 'sub' : 'master';
    const url = `profile.html?role=${encodeURIComponent(cleanRole)}`;
    const win = window.open(url, 'MultiMAMProfileWindow', 'width=1280,height=880,resizable=yes,scrollbars=yes');
    if (!win) window.open(url, '_blank');
  }

  function pushTimReply(userLabel, botTag, botText) {
    state.timOpen = true;
    if (userLabel) {
      state.timMessages.push({ from: 'user', text: userLabel });
    }
    state.timTyping = true;
    render();
    scrollChatToBottom();

    setTimeout(() => {
      state.timTyping = false;
      state.timMessages.push({ from: 'bot', tag: botTag, text: botText });
      render();
      scrollChatToBottom();
    }, 340);
  }

  function scrollChatToBottom() {
    requestAnimationFrame(() => {
      const thread = root.querySelector('[data-role="tim-thread"]');
      if (thread) thread.scrollTop = thread.scrollHeight;
    });
  }

  function loginAs(userObj, showNotification = true) {
    state.user = userObj;
    state.view = 'dashboard';
    state.activeTab = 'operations';
    state.infoOpen = false;
    state.sidebarCollapsed = false;
    state.selectedTicket = null;
    state.selectedSubAccount = null;
    state.tables = createInitialTablesState();
    render();
    if (showNotification) {
      showToast(`Authenticated: ${userObj.name} (${userObj.accountType} • ${userObj.platform})`);
    }
  }

  function exportSubAccountsCsv() {
    const headers = ['Login', 'Name', 'Balance', 'Credit', 'Equity', 'PnL', 'Agent', 'Leverage', 'Margin', 'Free Margin'];
    const rows = window.MAM_DATA.subAccounts.map((a) =>
      [a.login, a.name, a.balance, a.credit, a.equity, a.pnl, a.agent, a.leverage, a.margin, a.freeMargin].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'MultiMAM_SubAccounts.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Exported MultiMAM_SubAccounts.csv');
  }

  function simulateMarketTick() {
    if (!state.user || state.refreshing) return;
    state.refreshing = true;
    render();

    setTimeout(() => {
      const delta = Number(((Math.random() - 0.48) * 0.06).toFixed(2));
      state.user.equity = Number((state.user.equity + delta).toFixed(2));
      state.user.freeMargin = Number((state.user.equity - state.user.margin).toFixed(2));
      state.user.pnl = Number((state.user.equity - state.user.balance).toFixed(2));
      state.refreshing = false;
      render();
      showToast('Live MT5 terminal quotes synchronized');
    }, 550);
  }

  function handleTimTopic(topic) {
    const activeUser = state.user || findUserByLogin(state.selectedQuickRole === 'sub' ? '437310' : '437309');
    if (topic === 'risk') {
      const ratio = ((activeUser.margin / activeUser.equity) * 100).toFixed(3);
      pushTimReply(
        'Run Risk & Margin Check',
        'RISK TELEMETRY',
        `${activeUser.name} (#${activeUser.login}): Balance $${activeUser.balance} | Equity $${activeUser.equity} | Margin Load ${ratio}% — Status: Optimal Drawdown Control.`
      );
      return;
    }
    if (topic === 'tickets') {
      pushTimReply(
        'How do Sub Tickets allocate?',
        'ALLOCATION GUIDE',
        'Each 0.01 Master EURUSD order splits proportionally via Cash Equity into 0.0033 micro-lots across SubMAM-1 (#437310), SubMAM-2 (#437311), and SubMAM-3 (#437312). Click any order row to inspect!'
      );
      return;
    }
    state.timAlertIndex += 1;
    const alertObj =
      window.MAM_DATA.gtaHub.managerTim.notifications[
        state.timAlertIndex % window.MAM_DATA.gtaHub.managerTim.notifications.length
      ];
    pushTimReply('Trigger Live Alert', alertObj.type, alertObj.text);
    showToast(`${alertObj.type}: ${alertObj.text}`);
  }

  function answerTimQuestion(questionText) {
    const clean = String(questionText || '').trim();
    const q = clean.toLowerCase();
    if (!clean) return;

    if (q.includes('risk') || q.includes('margin') || q.includes('equity')) {
      handleTimTopic('risk');
      return;
    }
    if (q.includes('ticket') || q.includes('sub') || q.includes('alloc')) {
      handleTimTopic('tickets');
      return;
    }
    if (q.includes('lpoa') || q.includes('discretionary') || q.includes('discover') || q.includes('consent')) {
      pushTimReply(
        clean,
        'LPOA & MANDATE',
        window.MAM_DATA.gtaHub.managerTim.prompts[0].reply
      );
      return;
    }
    if (q.includes('badge') || q.includes('trophy') || q.includes('rank') || q.includes('season')) {
      pushTimReply(
        clean,
        'OVERSIGHT MILESTONES',
        'You have 9/10 verified oversight badges unlocked. Click "Profile & Badges ↗" to review your LPOA Mandate Dossier.'
      );
      return;
    }
    pushTimReply(
      clean,
      'TIM-BOT AI',
      window.MAM_DATA.overviewSummary
    );
  }

  function render() {
    if (!root) return;
    const focused = document.activeElement;
    const focusedTable = focused && focused.dataset ? focused.dataset.table : null;
    const focusedAction = focused && focused.dataset ? focused.dataset.action : null;
    const cursorPos = focused && typeof focused.selectionStart === 'number' ? focused.selectionStart : null;

    const mainMarkup =
      state.view === 'login'
        ? window.MAM_COMPONENTS.renderLoginView({
            lang: state.lang,
            theme: state.theme,
            selectedQuickRole: state.selectedQuickRole,
            heroSlide: state.heroSlide
          })
        : window.MAM_COMPONENTS.renderDashboardShell(state);

    const floatWidget = window.MAM_COMPONENTS.renderFloatingTimWidget({
      timOpen: state.timOpen,
      timMessages: state.timMessages,
      timTyping: state.timTyping,
      user: state.user
    });

    root.innerHTML = mainMarkup + floatWidget;

    if (focusedAction === 'table-search' && focusedTable) {
      const nextInput = root.querySelector(`input[data-action="table-search"][data-table="${focusedTable}"]`);
      if (nextInput) {
        nextInput.focus();
        if (cursorPos !== null) nextInput.setSelectionRange(cursorPos, cursorPos);
      }
    }
  }

  // Event Delegation
  root.addEventListener('submit', (e) => {
    const timForm = e.target.closest('form[data-action="tim-custom-form"]');
    if (timForm) {
      e.preventDefault();
      answerTimQuestion(timForm.timQuestion.value);
      return;
    }

    const form = e.target.closest('form[data-action="login-form"]');
    if (!form) return;
    e.preventDefault();

    const loginVal = form.login.value.trim();
    const passVal = form.password.value;
    const accountTypeVal = form.accountType.value;
    const platformVal = form.platform.value || 'MT5';
    const errBox = form.querySelector('[data-role="login-error"]');

    if (!loginVal) {
      const fallbackRole =
        accountTypeVal === 'Sub Account'
          ? 'sub'
          : accountTypeVal === 'Master'
            ? 'master'
            : state.selectedQuickRole;
      const defaultLogin = fallbackRole === 'sub' ? '437310' : '437309';
      const userObj = findUserByLogin(defaultLogin);
      if (userObj) {
        userObj.platform = platformVal;
        userObj.terminalTitle =
          userObj.role === 'master'
            ? `MAM MASTER TERMINAL ${platformVal}`
            : `SUB ACCOUNT TERMINAL ${platformVal}`;
        loginAs(userObj);
      }
      return;
    }

    const matched = findUserByLogin(loginVal);
    if (!matched) {
      errBox.textContent = 'Invalid Login ID. Use 437309 (Master) or 437310 (Sub Account).';
      return;
    }
    if (passVal && passVal !== matched.password) {
      errBox.textContent = `Incorrect password for ${matched.login}. Try "${matched.password}".`;
      return;
    }
    if (accountTypeVal && accountTypeVal !== matched.accountType) {
      errBox.textContent = `Account ${matched.login} requires Account Type "${matched.accountType}".`;
      return;
    }

    matched.platform = platformVal;
    matched.terminalTitle =
      matched.role === 'master'
        ? `MAM MASTER TERMINAL ${platformVal}`
        : `SUB ACCOUNT TERMINAL ${platformVal}`;
    loginAs(matched);
  });

  root.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'toggle-password') {
      const form = target.closest('form');
      const pwdInput = form.querySelector('input[name="password"]');
      pwdInput.type = pwdInput.type === 'text' ? 'password' : 'text';
      return;
    }

    if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      localStorage.setItem('mam_theme', state.theme);
      render();
      showToast(`Switched to ${state.theme === 'light' ? 'Light' : 'Dark'} Mode`);
      return;
    }

    if (action === 'fill-profile') {
      const userObj = findUserByLogin(target.dataset.login);
      if (userObj) {
        state.selectedQuickRole = userObj.role;
        render();
        const form = root.querySelector('form[data-action="login-form"]');
        if (form) {
          form.login.value = userObj.login;
          form.password.value = userObj.password;
          form.accountType.value = userObj.accountType;
          form.platform.value = userObj.platform;
        }
        showToast(`Loaded ${userObj.label} (${userObj.login}) — click LOGIN`);
      }
      return;
    }

    if (action === 'toggle-tim-float') {
      state.timOpen = !state.timOpen;
      render();
      if (state.timOpen) scrollChatToBottom();
      return;
    }

    if (action === 'next-hero-slide') {
      state.heroSlide = (state.heroSlide + 1) % window.MAM_DATA.homepageInfo.heroSlides.length;
      render();
      return;
    }

    if (action === 'set-hero-slide') {
      state.heroSlide = Number(target.dataset.slide) || 0;
      render();
      return;
    }

    if (action === 'scroll-top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (action === 'scroll-to') {
      const sec = document.getElementById(target.dataset.target);
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (action === 'focus-login') {
      const loginInput = root.querySelector('input[name="login"]');
      if (loginInput) {
        loginInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        loginInput.focus();
      }
      return;
    }

    if (action === 'quick-enter') {
      const defaultLogin = state.selectedQuickRole === 'sub' ? '437310' : '437309';
      const userObj = findUserByLogin(defaultLogin);
      if (userObj) loginAs(userObj);
      return;
    }

    if (action === 'tim-quick') {
      handleTimTopic(target.dataset.topic);
      return;
    }

    if (action === 'open-profile-window') {
      openProfileWindow(target.dataset.role || state.selectedQuickRole);
      return;
    }

    if (action === 'toggle-sidebar') {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      render();
      return;
    }

    if (action === 'nav-operations') {
      state.activeTab = 'operations';
      state.infoOpen = false;
      render();
      return;
    }

    if (action === 'nav-sub-accounts') {
      state.activeTab = 'subAccounts';
      state.infoOpen = false;
      render();
      return;
    }

    if (action === 'nav-info') {
      state.infoOpen = !state.infoOpen;
      render();
      return;
    }

    if (action === 'close-info') {
      state.infoOpen = false;
      render();
      return;
    }

    if (action === 'sign-out') {
      state.user = null;
      state.view = 'login';
      render();
      showToast('Signed out of MultiMAM Terminal');
      return;
    }

    if (action === 'quick-switch') {
      const userObj = findUserByLogin(target.dataset.login);
      if (userObj) loginAs(userObj);
      return;
    }

    if (action === 'select-master-order') {
      e.stopPropagation();
      const ticket = target.dataset.ticket;
      state.selectedTicket = state.selectedTicket === ticket ? null : ticket;
      state.tables.subOrders.page = 1;
      render();
      if (state.selectedTicket) showToast(`Loaded sub-account allocations for Ticket #${ticket}`);
      return;
    }

    if (action === 'select-sub-account') {
      e.stopPropagation();
      const loginId = target.dataset.login;
      state.selectedSubAccount = state.selectedSubAccount === loginId ? null : loginId;
      state.tables.subOrders.page = 1;
      render();
      if (state.selectedSubAccount) showToast(`Loaded orders for Sub Account #${loginId}`);
      return;
    }

    if (action === 'export-sub-accounts') {
      exportSubAccountsCsv();
      return;
    }

    if (action === 'refresh-quotes') {
      simulateMarketTick();
      return;
    }

    if (action === 'page') {
      const tbl = target.dataset.table;
      const nextPage = Number(target.dataset.page);
      if (state.tables[tbl] && !Number.isNaN(nextPage)) {
        state.tables[tbl].page = nextPage;
        render();
      }
    }
  });

  root.addEventListener('change', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'lang-change') {
      state.lang = target.value;
      render();
      return;
    }

    if (action === 'rows-per-page') {
      const tbl = target.dataset.table;
      if (state.tables[tbl]) {
        state.tables[tbl].rowsPerPage = Number(target.value) || 10;
        state.tables[tbl].page = 1;
        render();
      }
    }
  });

  root.addEventListener('input', (e) => {
    const target = e.target.closest('[data-action="table-search"]');
    if (!target) return;
    const tbl = target.dataset.table;
    if (state.tables[tbl]) {
      state.tables[tbl].search = target.value;
      state.tables[tbl].page = 1;
      render();
    }
  });

  function bootFromQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const role = params.get('role');
    if (role === 'master' || role === 'sub') {
      const userObj = findUserByLogin(role === 'master' ? '437309' : '437310');
      if (userObj) {
        loginAs(userObj, false);
        if (params.get('tab') === 'subAccounts' && role === 'master') state.activeTab = 'subAccounts';
        if (params.get('ticket')) state.selectedTicket = params.get('ticket');
        if (params.get('sub')) state.selectedSubAccount = params.get('sub');
        if (params.get('info') === '1') state.infoOpen = true;
        render();
        return;
      }
    }
    render();
  }

  bootFromQueryParams();
})();
