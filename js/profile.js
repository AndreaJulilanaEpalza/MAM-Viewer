/* ==========================================================================
   MultiMAM — Standalone Profile Information Window Controller (TIM-BOT Ready)
   ========================================================================== */

(function () {
  const root = document.getElementById('profile-root');
  const toastContainer = document.getElementById('toast-container');
  const params = new URLSearchParams(window.location.search);

  const savedTheme = localStorage.getItem('mam_theme') === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const state = {
    role: params.get('role') === 'sub' ? 'sub' : 'master',
    theme: savedTheme,
    lbTab: 'top-mm',
    lbTimeframe: 'Monthly',
    timReply: '',
    timOpen: false,
    timTyping: false,
    timAlertIndex: 0,
    timMessages: [
      {
        from: 'bot',
        tag: 'TIM-BOT ONLINE',
        text: window.MAM_DATA.gtaHub.managerTim.greeting
      }
    ]
  };

  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function showToast(msg) {
    if (!toastContainer) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function getActiveUser() {
    return window.MAM_DATA.testUsers.find((u) => u.role === state.role) || window.MAM_DATA.testUsers[0];
  }

  function pushTimReply(userLabel, botTag, botText) {
    state.timOpen = true;
    state.timReply = botText;
    if (userLabel) state.timMessages.push({ from: 'user', text: userLabel });
    state.timTyping = true;
    render();
    setTimeout(() => {
      state.timTyping = false;
      state.timMessages.push({ from: 'bot', tag: botTag, text: botText });
      render();
      const thread = root.querySelector('[data-role="tim-thread"]');
      if (thread) thread.scrollTop = thread.scrollHeight;
    }, 320);
  }

  function handleTimTopic(topic) {
    const user = getActiveUser();
    if (topic === 'risk') {
      const ratio = ((user.margin / user.equity) * 100).toFixed(3);
      pushTimReply(
        'Run Risk Check',
        'RISK TELEMETRY',
        `${user.name} (#${user.login}): Equity $${user.equity} | Margin Load ${ratio}% | Free Margin $${user.freeMargin}. Drawdown strictly controlled.`
      );
      return;
    }
    if (topic === 'tickets') {
      pushTimReply(
        'How do Sub Tickets work?',
        'ALLOCATION GUIDE',
        'Master orders split proportionally via Cash Equity across SubMAM-1 (#437310), SubMAM-2 (#437311), and SubMAM-3 (#437312) for full read-only transparency.'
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

  function answerTim(questionText) {
    const clean = String(questionText || '').trim();
    const q = clean.toLowerCase();
    if (!clean) return;
    if (q.includes('risk') || q.includes('margin')) return handleTimTopic('risk');
    if (q.includes('ticket') || q.includes('sub')) return handleTimTopic('tickets');
    if (q.includes('badge') || q.includes('rank') || q.includes('season')) {
      return pushTimReply(
        clean,
        'GAMIFICATION SYNC',
        '9 of 10 Badges unlocked! You lead Best Risk Managers (4.8x Profit/DD) and hold Rank #1 Monthly.'
      );
    }
    return pushTimReply(clean, 'TIM-BOT AI', window.MAM_DATA.overviewSummary);
  }

  function render() {
    const user = getActiveUser();
    const isMaster = user.role === 'master';
    const C = window.MAM_COMPONENTS;

    const mainHtml = `
      <header class="profile-win-topbar">
        <div class="profile-win-brand">
          <img src="assets/logo.png" alt="MultiMAM" style="height:36px;width:auto;filter:drop-shadow(0 2px 10px rgba(229, 9, 20,0.45));" />
          <div>
            <h1 class="profile-win-title">Profile <span class="gradient-text">Dossier</span> &amp; Gamification</h1>
            <div style="font-size:11.5px;color:var(--text-secondary);">Tradeview MultiMAM Verified Profile • Badges, Leaderboards, Challenges &amp; Growth</div>
          </div>
        </div>

        <div class="profile-win-actions">
          ${C.renderThemeToggleButton(state.theme)}
          <div class="filter-tabs">
            <button type="button" class="filter-tab ${isMaster ? 'active' : ''}" data-action="switch-profile" data-role="master">Master (437309)</button>
            <button type="button" class="filter-tab ${!isMaster ? 'active' : ''}" data-action="switch-profile" data-role="sub">Sub Account (437310)</button>
          </div>
          <a href="index.html?role=${esc(user.role)}" class="hud-pill-link">Open Live Terminal →</a>
        </div>
      </header>

      <main class="profile-win-container">
        <section class="dossier-hero">
          <div class="dossier-avatar-box">
            <img class="dossier-avatar" src="${esc(user.avatar)}" alt="${esc(user.name)}" />
            <div class="dossier-rank">${isMaster ? 'LEGENDARY MANAGER' : 'GOLD OPERATIVE'}</div>
            <div style="margin-top:6px;">${C.renderStars(isMaster ? 5 : 4)}</div>
            <div style="margin-top:6px;font-family:var(--font-mono);font-size:11.5px;color:var(--text-secondary);">
              #${esc(user.login)} • ${esc(user.platform)}
            </div>
          </div>

          <div class="dossier-main">
            <div>
              <div class="dossier-name-row">
                <h2 class="dossier-name">${esc(user.name)}</h2>
                <span class="panel-subtitle-chip">${esc(user.terminalTitle)}</span>
              </div>
              <div style="margin-top:6px;font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">
                Client Group: <strong style="color:var(--text-primary);">${esc(user.clientGroup)}</strong> &nbsp;|&nbsp;
                Allocation Type: <strong style="color:var(--text-primary);">${esc(user.allocationType)}</strong> &nbsp;|&nbsp;
                Leverage: <strong style="color:var(--text-primary);">1:${esc(user.leverage)}</strong>
              </div>
            </div>

            <div class="dossier-metrics-grid">
              <div class="dossier-stat">
                <div class="dossier-stat-label">Balance</div>
                <div class="dossier-stat-val cash">${esc(user.balance)} ${esc(user.currency)}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">Equity</div>
                <div class="dossier-stat-val">${esc(user.equity)} ${esc(user.currency)}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">Margin</div>
                <div class="dossier-stat-val">${esc(user.margin)}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">Free Margin</div>
                <div class="dossier-stat-val">${esc(user.freeMargin)}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">Floating PnL</div>
                <div class="dossier-stat-val ${Number(user.pnl) < 0 ? 'neg' : 'cash'}">${esc(user.pnl)}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${isMaster ? 'Linked Sub Accounts' : 'Parent Allocation'}</div>
                <div class="dossier-stat-val">${isMaster ? esc(user.totalUsers) + ' Accounts' : 'Master #437309'}</div>
              </div>
            </div>
          </div>

          <div class="dossier-trophy-showcase">
            <img class="dossier-trophy-img" src="assets/gta4-trading-trophies.jpg" alt="Trophies, Medals, and Stars" />
            <p class="dossier-overview-note">${esc(window.MAM_DATA.overviewSummary)}</p>
          </div>
        </section>

        <section class="profile-sections-grid">
          <div class="hub-panel-stage profile-section-full">
            ${C.renderHubModuleContent('badges', state.timReply, state.role)}
          </div>

          <div class="hub-panel-stage profile-section-full">
            ${C.renderHubModuleContent('rankings', state.timReply, state.role, {
              lbTab: state.lbTab,
              lbTimeframe: state.lbTimeframe
            })}
          </div>

          <div class="hub-panel-stage profile-section-full">
            ${C.renderHubModuleContent('challenges', state.timReply, state.role)}
          </div>

          <div class="hub-panel-stage profile-section-full">
            ${C.renderHubModuleContent('retention', state.timReply, state.role)}
          </div>

          <div class="hub-panel-stage profile-section-full">
            ${C.renderHubModuleContent('tim', state.timReply, state.role)}
          </div>
        </section>
      </main>
    `;

    root.innerHTML =
      mainHtml +
      C.renderFloatingTimWidget({
        timOpen: state.timOpen,
        timMessages: state.timMessages,
        timTyping: state.timTyping,
        user
      });
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'switch-profile') {
      state.role = btn.dataset.role === 'sub' ? 'sub' : 'master';
      render();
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

    if (action === 'switch-lb-tab') {
      state.lbTab = btn.dataset.lbTab || 'top-mm';
      render();
      return;
    }

    if (action === 'switch-lb-time') {
      state.lbTimeframe = btn.dataset.lbTime || 'Monthly';
      render();
      return;
    }

    if (action === 'ask-tim') {
      const found = window.MAM_DATA.gtaHub.managerTim.prompts.find((p) => p.id === btn.dataset.promptId);
      if (found) pushTimReply(found.label, 'TIM-BOT AI', found.reply);
      return;
    }

    if (action === 'trigger-tim-alert') {
      handleTimTopic('alert');
      return;
    }

    if (action === 'tim-quick') {
      handleTimTopic(btn.dataset.topic);
      return;
    }

    if (action === 'toggle-tim-float') {
      state.timOpen = !state.timOpen;
      render();
      return;
    }

    if (action === 'share-badge') {
      showToast(`Shareable card copied for "${btn.dataset.badge}" badge!`);
      return;
    }

    if (action === 'share-social') {
      showToast(`Prepared MultiMAM achievement post for ${btn.dataset.network}`);
      return;
    }

    if (action === 'join-strategy') {
      showToast(`Opening Tradeview investor onboarding for "${btn.dataset.strategy}"`);
      return;
    }

    if (action === 'copy-text') {
      const val = btn.dataset.copy;
      if (navigator.clipboard && val) navigator.clipboard.writeText(val).catch(() => {});
      showToast('Personalized manager referral link copied!');
      return;
    }

    if (action === 'open-profile-window') {
      if (btn.dataset.role === 'sub' || btn.dataset.role === 'master') {
        state.role = btn.dataset.role;
        render();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  root.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-action="tim-custom-form"]');
    if (!form) return;
    e.preventDefault();
    answerTim(form.timQuestion.value);
  });

  render();
})();
