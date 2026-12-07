/* ==========================================================================
   MultiMAM — Shared UI Component Renderers (stylegta.png + stylegta2.png)
   ========================================================================== */

(function () {
  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const formatTimeSplit = (openTime) => {
    const parts = String(openTime).split(' ');
    if (parts.length === 2) {
      return `<span>${esc(parts[0])}</span><br><span style="color:var(--text-secondary);font-size:11px">${esc(parts[1])}</span>`;
    }
    return esc(openTime);
  };

  const profitCell = (val) => {
    const num = Number(val);
    const cls = num > 0 ? 'profit-pos' : num < 0 ? 'profit-neg' : '';
    return `<td class="num ${cls}">${esc(num)}</td>`;
  };

  function renderStars(count = 5) {
    const filled = '★'.repeat(Math.max(0, Math.min(5, count)));
    const empty = '☆'.repeat(Math.max(0, 5 - count));
    return `<span class="award-stars" aria-label="${count} out of 5 stars">${filled}${empty}</span>`;
  }

  function renderOriginalRibbonSvg(width = 38) {
    const uid = 'origMam' + Math.random().toString(36).slice(2, 7);
    return `
      <svg width="${width}" viewBox="0 0 180 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}Dark" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#8c0000"/>
            <stop offset="100%" stop-color="#c40000"/>
          </linearGradient>
          <linearGradient id="${uid}Hot" x1="90" y1="8" x2="90" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ff0000"/>
            <stop offset="100%" stop-color="#c90000"/>
          </linearGradient>
          <linearGradient id="${uid}Mid" x1="0" y1="88" x2="0" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#9e0000"/>
            <stop offset="100%" stop-color="#6b0000"/>
          </linearGradient>
        </defs>
        <line x1="48" y1="18" x2="72" y2="78" stroke="url(#${uid}Mid)" stroke-width="24" stroke-linecap="round"/>
        <line x1="108" y1="78" x2="132" y2="18" stroke="url(#${uid}Mid)" stroke-width="24" stroke-linecap="round"/>
        <line x1="22" y1="78" x2="48" y2="18" stroke="url(#${uid}Dark)" stroke-width="24" stroke-linecap="round"/>
        <line x1="132" y1="18" x2="158" y2="78" stroke="url(#${uid}Dark)" stroke-width="24" stroke-linecap="round"/>
        <line x1="72" y1="78" x2="90" y2="18" stroke="url(#${uid}Hot)" stroke-width="24" stroke-linecap="round"/>
        <line x1="90" y1="18" x2="108" y2="78" stroke="url(#${uid}Hot)" stroke-width="24" stroke-linecap="round"/>
      </svg>
    `;
  }

  function renderIcon(name) {
    const icons = {
      book: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
      eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
      menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
      refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
      infoBox: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
      cardUser: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="9" cy="10" r="2.2"/><path d="M5.5 16c.8-1.8 2.2-2.5 3.5-2.5s2.7.7 3.5 2.5"/><line x1="15" y1="9" x2="19" y2="9"/><line x1="15" y1="13" x2="19" y2="13"/></svg>`,
      collapseLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><polyline points="15 9 12 12 15 15"/></svg>`,
      download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
      grid: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      trophy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
      medal: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/></svg>`,
      star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      sun: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
      moon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
      wallet: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h6"/></svg>`,
      trend: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
      shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      chart: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 14v3"/><path d="M12 10v7"/><path d="M17 7v10"/></svg>`,
      external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
    };
    return icons[name] || '';
  }

  function renderThemeToggleButton(theme = 'dark') {
    const isLight = theme === 'light';
    return `
      <button type="button" class="theme-toggle-btn" data-action="toggle-theme" title="Switch Dark / Light Mode">
        ${renderIcon(isLight ? 'moon' : 'sun')}
        <span>${isLight ? 'Dark' : 'Light'}</span>
      </button>
    `;
  }

  // Used inside profile.html
  function renderHubModuleContent(
    activeHubTab,
    timReply,
    profileRole = 'master',
    { lbTab = 'top-mm', lbTimeframe = 'Monthly' } = {}
  ) {
    const hub = window.MAM_DATA.gtaHub;

    if (activeHubTab === 'badges') {
      const unlockedCount = hub.badges.filter((b) => b.unlocked).length;
      return `
        <div class="hub-panel-head">
          <div>
            <h3 class="hub-panel-title gradient-text">1. Badges &amp; Achievements</h3>
            <div style="font-size:12px;color:var(--text-secondary);">Levels: Bronze • Silver • Gold • Platinum • Legendary (Verified Account Milestones)</div>
          </div>
          <span class="panel-subtitle-chip">${unlockedCount}/${hub.badges.length} UNLOCKED</span>
        </div>
        <div class="hub-cards-grid">
          ${hub.badges
            .map((b) => {
              const lvlCls = b.level.toLowerCase();
              return `
                <div class="gta-award-card ${b.unlocked ? '' : 'award-locked'}">
                  <div class="award-top">
                    <span class="award-icon-badge">${renderIcon(b.icon)}</span>
                    <span class="tier-pill ${esc(lvlCls)}">${esc(b.level)}</span>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div class="award-title">${esc(b.title)}</div>
                    ${renderStars(b.stars)}
                  </div>
                  <div class="award-desc">${esc(b.desc)}</div>
                  <div class="award-footer-row">
                    <span class="award-metric">${esc(b.metric)}</span>
                    <button type="button" class="btn-pill-mini" data-action="share-badge" data-badge="${esc(b.title)}">
                      ${b.unlocked ? 'Share' : 'Locked'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (activeHubTab === 'rankings') {
      const sortedRows = [...hub.leaderboardRows].sort((a, b) => {
        const aMatch = a.categoryFocus.includes(lbTab) ? 0 : 1;
        const bMatch = b.categoryFocus.includes(lbTab) ? 0 : 1;
        return aMatch - bMatch || a.rank - b.rank;
      });

      return `
        <div class="hub-panel-head">
          <div>
            <h3 class="hub-panel-title gradient-text">2. Global Leaderboards</h3>
            <div style="font-size:12px;color:var(--text-secondary);">Public Rankings &amp; Verified Strategy Profiles</div>
          </div>
          <span class="panel-subtitle-chip">${esc(lbTimeframe.toUpperCase())}</span>
        </div>

        <div class="lb-controls-stack">
          <div class="lb-cat-tabs">
            ${hub.leaderboardTabs
              .map(
                (t) => `
                  <button type="button" class="lb-cat-btn ${lbTab === t.id ? 'active' : ''}" data-action="switch-lb-tab" data-lb-tab="${esc(t.id)}">
                    ${esc(t.label)}
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="lb-time-pills">
            ${hub.timeframes
              .map(
                (tf) => `
                  <button type="button" class="lb-time-btn ${lbTimeframe === tf ? 'active' : ''}" data-action="switch-lb-time" data-lb-time="${esc(tf)}">
                    ${esc(tf)}
                  </button>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="table-scroll">
          <table class="mam-table">
            <thead>
              <tr>
                <th>Rank</th><th>Manager / Strategy</th><th>Tier</th><th>Rating</th>
                <th>ROI (${esc(lbTimeframe)})</th><th>AUM</th><th>Max DD</th><th>Followers</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${sortedRows
                .map((r, idx) => {
                  const displayRank = idx + 1;
                  const medal = displayRank === 1 ? 'gold' : displayRank === 2 ? 'silver' : displayRank === 3 ? 'bronze' : 'none';
                  const roiVal = r.roi[lbTimeframe] || r.roi.Monthly;
                  return `
                    <tr>
                      <td><span class="rank-medal ${medal}">#${displayRank}</span></td>
                      <td style="text-align:left;">
                        <strong>${esc(r.name)}</strong><br>
                        <span style="font-size:11px;color:var(--text-secondary);">${esc(r.strategy)} • #${esc(r.login)}</span>
                      </td>
                      <td><span class="tier-pill ${esc(r.badgeTier.toLowerCase())}">${esc(r.badgeTier)}</span></td>
                      <td>${renderStars(r.stars)}</td>
                      <td class="num profit-pos">${esc(roiVal)}</td>
                      <td class="num">${esc(r.aum)}</td>
                      <td class="num">${esc(r.maxDD)}</td>
                      <td class="num">${esc(r.followers)}</td>
                      <td style="display:flex;gap:6px;justify-content:center;">
                        <button type="button" class="btn-pill-mini" data-action="open-profile-window" data-role="${r.login === '437310' ? 'sub' : 'master'}">Profile</button>
                        <button type="button" class="btn-pill-mini" data-action="join-strategy" data-strategy="${esc(r.strategy)}">Join</button>
                      </td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (activeHubTab === 'challenges') {
      return `
        <div class="hub-panel-head">
          <div>
            <h3 class="hub-panel-title gradient-text">3. Season Challenges &amp; Competitions</h3>
            <div style="font-size:12px;color:var(--text-secondary);">Recurring competitive seasons with verified risk limits &amp; qualification gates</div>
          </div>
          <span class="panel-subtitle-chip">7 ACTIVE CHALLENGES</span>
        </div>

        <div class="challenges-detail-grid">
          ${hub.challenges
            .map(
              (c) => `
                <article class="challenge-detail-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="challenge-cat-badge">${esc(c.category)}</span>
                    <span class="panel-subtitle-chip">${esc(c.rankingStatus)}</span>
                  </div>
                  <div class="challenge-name">${esc(c.title)}</div>

                  <div class="challenge-meta-list">
                    <div><strong>Dates:</strong> ${esc(c.dates)}</div>
                    <div><strong>Eligibility:</strong> ${esc(c.eligibility)}</div>
                    <div><strong>Objectives:</strong> ${esc(c.objectives)}</div>
                    <div><strong>Reward:</strong> <span style="color:var(--hud-gold);">${esc(c.reward)}</span></div>
                  </div>

                  <div class="challenge-bar-track" style="margin-top:4px;">
                    <div class="challenge-bar-fill" style="width:${c.progress}%"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--text-secondary);">
                    <span>${esc(c.milestoneLabel)}</span>
                    <span style="color:var(--accent-magenta);font-weight:700;">${c.progress}%</span>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
        <div class="compliance-footnote">
          *All achievements and rankings are based on actual, verifiable account data. Financial rewards and live account sponsorships are subject to Tradeview qualification, compliance review, and approval.
        </div>
      `;
    }

    if (activeHubTab === 'tim') {
      const tim = hub.managerTim;
      return `
        <div class="hub-panel-head">
          <div>
            <h3 class="hub-panel-title gradient-text">4. TIM-BOT – Interactive AI Assistant</h3>
            <div style="font-size:12px;color:var(--text-secondary);">Proactive AI robot copilot tracking badges, rankings, seasons &amp; risk oversight</div>
          </div>
          <button type="button" class="btn-pill-mini" data-action="trigger-tim-alert">Simulate Live Alert ★</button>
        </div>
        <div class="tim-assistant-grid">
          <div class="tim-portrait-card">
            <img class="tim-portrait-img" src="${esc(tim.avatar)}" alt="TIM-BOT AI Assistant" />
            <div class="tim-name">${esc(tim.name)}</div>
            <div class="tim-role">${esc(tim.role)}</div>
            <div style="margin-top:6px;">${renderStars(5)}</div>
          </div>
          <div>
            <div class="tim-dialogue-box" data-role="tim-dialogue">${esc(timReply || tim.greeting)}</div>
            <div class="tim-prompts-row">
              ${tim.prompts
                .map(
                  (p) => `
                    <button type="button" class="tim-prompt-btn" data-action="ask-tim" data-prompt-id="${esc(p.id)}">
                      ${esc(p.label)}
                    </button>
                  `
                )
                .join('')}
            </div>
            <form class="tim-input-row" data-action="tim-custom-form">
              <input type="text" class="form-control" name="timQuestion" placeholder="Ask TIM-BOT about badges, rankings, or risk..." />
              <button type="submit" class="btn-export" style="height:39px;padding:0 16px;">Ask TIM-BOT</button>
            </form>
          </div>
        </div>
      `;
    }

    const ref = hub.referral;
    return `
      <div class="hub-panel-head">
        <div>
          <h3 class="hub-panel-title gradient-text">5. Client Acquisition &amp; Retention</h3>
          <div style="font-size:12px;color:var(--text-secondary);">Shareable badges, public profiles, demo competitions &amp; Tradeview referral growth tools</div>
        </div>
        <button type="button" class="btn-pill-mini" data-action="join-strategy" data-strategy="Liberty FX Cash Equity">Open Account &amp; Join →</button>
      </div>

      <div class="hub-cards-grid">
        ${hub.retentionStats
          .map(
            (s) => `
              <div class="gta-award-card">
                <div class="award-top">
                  <span class="award-icon-badge">${renderIcon('medal')}</span>
                  <span class="panel-subtitle-chip">${esc(s.delta)}</span>
                </div>
                <div class="award-tier">${esc(s.label)}</div>
                <div class="award-title" style="font-family:var(--font-mono);font-size:22px;color:var(--hud-cash);">${esc(s.value)}</div>
              </div>
            `
          )
          .join('')}
      </div>

      <div class="acquisition-grid">
        <div class="referral-box">
          <div style="font-family:var(--font-display);font-size:15px;font-weight:700;color:var(--text-primary);">Private Client LPOA Onboarding Link</div>
          <div class="referral-input-row">
            <input type="text" class="form-control" readonly value="${esc(ref.link)}" />
            <button type="button" class="btn-export" style="height:39px;" data-action="copy-text" data-copy="${esc(ref.link)}">Copy Link</button>
          </div>
          <div style="font-size:11.5px;color:var(--text-secondary);">
            For pre-consented clients only. No public discovery marketplace; both Money Manager and Sub-Account holder must sign an LPOA.
          </div>
        </div>

        <div class="referral-box">
          <div style="font-family:var(--font-display);font-size:15px;font-weight:700;color:var(--text-primary);">Non-Discretionary LPOA Mandate</div>
          <div style="font-size:12px;color:var(--text-secondary);">
            This is not discretionary trading. Predefined Cash Equity rules govern all allocations across authorized Sub Accounts under signed client consent.
          </div>
          <div class="social-share-row">
            <button type="button" class="btn-pill-mini" data-action="open-profile-window" data-role="master">Manager Mandate Dossier ↗</button>
          </div>
        </div>
      </div>
    `;
  }

  // Fiery stylegta2.png Launcher + Multi-Turn AI Robot Chatbot
  function renderFloatingTimWidget({
    timOpen = false,
    timMessages = [],
    timTyping = false,
    user = null,
    isMockup = false
  } = {}) {
    if (isMockup) return '';
    const tim = window.MAM_DATA.gtaHub.managerTim;
    const msgs =
      timMessages && timMessages.length
        ? timMessages
        : [{ from: 'bot', tag: 'ONLINE', text: tim.greeting }];
    const profileRole = user ? user.role : 'master';

    return `
      <div class="tim-float-root" aria-live="polite">
        ${
          timOpen
            ? `<section class="tim-float-card" aria-label="TIM-BOT Interactive AI Copilot">
                 <header class="tim-chat-header">
                   <div class="tim-chat-header-left">
                     <img class="tim-header-avatar" src="${esc(tim.avatar)}" alt="TIM-BOT Robot" />
                     <div>
                       <div class="tim-header-title">TIM-BOT // AI COPILOT</div>
                       <div class="tim-header-sub"><span class="status-dot" style="margin-right:2px;"></span>ACTIVE • RISK &amp; BADGE SYNC</div>
                     </div>
                   </div>
                   <button type="button" class="tim-float-close" data-action="toggle-tim-float" aria-label="Minimize TIM-BOT">&times;</button>
                 </header>

                 <div class="tim-chat-thread" data-role="tim-thread">
                   ${msgs
                     .map(
                       (m) => `
                         <div class="tim-msg ${m.from === 'user' ? 'user' : 'bot'}">
                           ${m.tag ? `<span class="tim-msg-tag">★ ${esc(m.tag)}</span>` : ''}
                           <div class="tim-msg-bubble">${esc(m.text)}</div>
                         </div>
                       `
                     )
                     .join('')}
                   ${
                     timTyping
                       ? `<div class="tim-msg bot">
                            <div class="tim-msg-bubble">
                              <span class="tim-typing-dots"><span></span><span></span><span></span></span>
                            </div>
                          </div>`
                       : ''
                   }
                 </div>

                 <div class="tim-float-actions">
                   <button type="button" class="tim-float-chip" data-action="tim-quick" data-topic="risk">Risk Check</button>
                   <button type="button" class="tim-float-chip" data-action="tim-quick" data-topic="alert">Live Alert ★</button>
                   <button type="button" class="tim-float-chip" data-action="tim-quick" data-topic="tickets">Sub Tickets</button>
                   <button type="button" class="tim-float-chip" data-action="open-profile-window" data-role="${esc(profileRole)}">Profile &amp; Badges ↗</button>
                 </div>

                 <form class="tim-float-form" data-action="tim-custom-form">
                   <input type="text" class="tim-float-input" name="timQuestion" placeholder="Ask TIM-BOT anything..." />
                   <button type="submit" class="tim-float-send">Send</button>
                 </form>
               </section>`
            : ''
        }
        <button type="button" class="tim-launcher-bar" data-action="toggle-tim-float" title="Ask TIM-BOT Robot">
          <img src="${esc(tim.avatar)}" alt="TIM-BOT" />
          <div class="tim-launcher-text">
            <span class="tim-launcher-title">ASK TIM-BOT</span>
            <span class="tim-launcher-sub">MAM AI COPILOT • ONLINE</span>
          </div>
          <span class="tim-orb-badge">${msgs.length}</span>
        </button>
      </div>
    `;
  }

  function renderStarburstSvg(size = 38) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
        <line x1="32" y1="4" x2="32" y2="60"/>
        <line x1="4" y1="32" x2="60" y2="32"/>
        <line x1="12" y1="12" x2="52" y2="52"/>
        <line x1="52" y1="12" x2="12" y2="52"/>
        <line x1="21" y1="6" x2="43" y2="58"/>
        <line x1="43" y1="6" x2="21" y2="58"/>
        <line x1="6" y1="21" x2="58" y2="43"/>
        <line x1="6" y1="43" x2="58" y2="21"/>
      </svg>
    `;
  }

  // stylegta-login.png Inspired Login / Homepage + Private LPOA & Non-Discretionary Guide
  function renderLoginView({
    lang = 'English',
    theme = 'dark',
    isMockup = false,
    selectedQuickRole = 'master',
    heroSlide = 0
  } = {}) {
    const t = window.MAM_DATA.i18n[lang] || window.MAM_DATA.i18n.English;
    const masterUser = window.MAM_DATA.testUsers[0];
    const subUser = window.MAM_DATA.testUsers[1];
    const info = window.MAM_DATA.homepageInfo;
    const slide = info.heroSlides[heroSlide % info.heroSlides.length];

    return `
      <div class="login-page" ${isMockup ? 'style="min-height:100%;height:100%;"' : ''}>
        <div class="login-hero-band" ${isMockup ? 'style="min-height:100%;height:100%;"' : ''}>
          <header class="login-topbar">
          <a href="#" class="login-brand-lockup" data-action="scroll-top">
            <img src="assets/logo.png" alt="MultiMAM" />
          </a>

          <nav class="login-nav-links" aria-label="Homepage Navigation">
            <button type="button" class="login-nav-link active" data-action="scroll-top">Home</button>
            <button type="button" class="login-nav-link" data-action="scroll-to" data-target="how-mam-works">How It Works</button>
            <button type="button" class="login-nav-link" data-action="scroll-to" data-target="mam-features">LPOA &amp; Mandate</button>
            ${
              isMockup
                ? ''
                : `<button type="button" class="login-nav-link" data-action="open-profile-window" data-role="${esc(selectedQuickRole)}">Profile</button>
                   <a href="mockups.html" class="login-nav-link">Mockups</a>`
            }
          </nav>

          <div class="login-topbar-actions">
            ${isMockup ? '' : renderThemeToggleButton(theme)}
            <select class="lang-select" data-action="lang-change" aria-label="Language">
              <option value="English" ${lang === 'English' ? 'selected' : ''}>English</option>
              <option value="Español" ${lang === 'Español' ? 'selected' : ''}>Español</option>
            </select>
            <button type="button" class="btn-outline-login" data-action="focus-login">${esc(t.loginBtn)}</button>
          </div>
        </header>

        <section class="hero-section" ${isMockup ? 'style="padding:18px 36px 24px;"' : ''}>
          <div class="hero-copy-col">
            <div class="hero-headline-wrap">
              <div class="hero-headline-line">${esc(slide.line1)}</div>
              <div class="hero-rule"></div>
              <div class="hero-headline-line accent">${esc(slide.line2)}</div>
              <div class="hero-rule"></div>
              <div class="hero-headline-line">${esc(slide.line3)}</div>
            </div>

            <p class="hero-description">${esc(slide.desc)}</p>

            <div class="hero-cta-row">
              <button type="button" class="btn-hero-secondary" data-action="scroll-to" data-target="how-mam-works">Read More!</button>
              <button type="button" class="btn-hero-primary" data-action="quick-enter">Launch Demo!</button>
            </div>

            <div class="hero-carousel-controls">
              <button type="button" class="carousel-arrow-btn" data-action="next-hero-slide" aria-label="Next highlight">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
              <div class="carousel-dots">
                ${info.heroSlides
                  .map(
                    (_, idx) =>
                      `<button type="button" class="carousel-dot ${idx === heroSlide % info.heroSlides.length ? 'active' : ''}" data-action="set-hero-slide" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="hero-card-stage">
            <section class="login-glass-card" aria-label="Metatrader Credentials Login">
              <h1 class="login-card-title">${esc(t.enterCreds)}</h1>
              <form data-action="login-form" autocomplete="off" novalidate>
                <div class="form-group">
                  <label class="form-label">${esc(t.login)}</label>
                  <div class="input-wrap">
                    <input class="form-control" name="login" type="text" placeholder="437309 or 437310" />
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">${esc(t.password)}</label>
                  <div class="input-wrap">
                    <input class="form-control" name="password" type="password" placeholder="••••••••••••" />
                    <button type="button" class="eye-toggle" data-action="toggle-password" aria-label="Show or hide password">
                      ${renderIcon('eye')}
                    </button>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">${esc(t.accountType)}</label>
                  <select class="form-control" name="accountType">
                    <option value="">${esc(t.selectAccountType)}</option>
                    <option value="Master">Master</option>
                    <option value="Sub Account">Sub Account</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label">${esc(t.platform)}</label>
                  <select class="form-control" name="platform">
                    <option value="">${esc(t.selectPlatform)}</option>
                    <option value="MT5">MT5</option>
                    <option value="MT4">MT4</option>
                  </select>
                </div>

                <div class="login-error" data-role="login-error"></div>

                <button type="submit" class="btn-login-pill">${esc(t.loginBtn)}</button>
                <div class="login-lpoa-note">
                  Dual-signed LPOA required • Pre-consented clients only • Not discretionary trading
                </div>
              </form>

              <div class="login-quick-strip">
                <button type="button" class="profile-pill-btn ${selectedQuickRole === 'master' ? 'selected' : ''}" data-action="fill-profile" data-login="${esc(masterUser.login)}">
                  <img class="profile-pill-avatar" src="${esc(masterUser.avatar)}" alt="Master" />
                  <div>
                    <span class="profile-pill-role">Master</span>
                    <span class="profile-pill-id">${esc(masterUser.login)}</span>
                  </div>
                </button>
                <button type="button" class="profile-pill-btn ${selectedQuickRole === 'sub' ? 'selected' : ''}" data-action="fill-profile" data-login="${esc(subUser.login)}">
                  <img class="profile-pill-avatar" src="${esc(subUser.avatar)}" alt="Sub Account" />
                  <div>
                    <span class="profile-pill-role">Sub Account</span>
                    <span class="profile-pill-id">${esc(subUser.login)}</span>
                  </div>
                </button>
              </div>
            </section>
          </div>
        </section>
        </div>

        ${
          isMockup
            ? ''
            : `<section id="how-mam-works" class="mam-info-section" aria-label="How the MultiMAM System Works">
                 <div class="section-header-row">
                   <div>
                     <div class="section-eyebrow">★ PRIVATE CONSENT-BASED ARRANGEMENT</div>
                     <h2 class="section-title">How <span class="gradient-text">MultiMAM</span> Works</h2>
                   </div>
                   <p class="section-lead">${esc(window.MAM_DATA.overviewSummary)}</p>
                 </div>

                 <div class="workflow-grid">
                   ${info.howItWorksSteps
                     .map(
                       (s) => `
                         <article class="workflow-card">
                           <div class="workflow-step-badge">${esc(s.step)}</div>
                           <h3 class="workflow-title">${esc(s.title)}</h3>
                           <p class="workflow-desc">${esc(s.desc)}</p>
                         </article>
                       `
                     )
                     .join('')}
                 </div>

                 <div id="mam-features" class="section-header-row" style="margin-top:12px;">
                   <div>
                     <div class="section-eyebrow">★ LPOA MANDATE • NON-DISCRETIONARY MODEL</div>
                     <h2 class="section-title">Governance, Features &amp; <span class="gradient-text">Benefits</span></h2>
                   </div>
                   <button type="button" class="btn-hero-primary" data-action="open-profile-window" data-role="${esc(selectedQuickRole)}">View Mandate Dossier ↗</button>
                 </div>

                 <div class="features-grid">
                   ${info.features
                     .map(
                       (f) => `
                         <article class="feature-card">
                           <span class="feature-tag">${esc(f.tag)}</span>
                           <h3 class="feature-title">${esc(f.title)}</h3>
                           <p class="feature-desc">${esc(f.desc)}</p>
                         </article>
                       `
                     )
                     .join('')}
                 </div>
               </section>`
        }
      </div>
    `;
  }

  function renderInfoDrawer(user, t) {
    const isMaster = user.role === 'master';
    const title = isMaster ? t.masterInfo : t.accountInfo;
    const nameLabel = isMaster ? "Master's Name" : "Account's Name";
    const pnlCls = Number(user.pnl) < 0 ? 'neg' : 'pos';

    return `
      <aside class="info-drawer" aria-label="${esc(title)}">
        <div class="info-card">
          <div class="info-card-header">
            <div class="info-card-title">
              ${renderIcon('cardUser')}
              <span>${esc(title)}</span>
            </div>
            <button type="button" class="drawer-collapse-btn" data-action="close-info" title="Collapse drawer">
              ${renderIcon('collapseLeft')}
            </button>
          </div>
          <div class="info-list">
            <div class="info-row"><span class="info-label">Login:</span><span class="info-val">${esc(user.login)}</span></div>
            <div class="info-row"><span class="info-label">${esc(nameLabel)}:</span><span class="info-val">${esc(user.name)}</span></div>
            <div class="info-row"><span class="info-label">Leverage:</span><span class="info-val">${esc(user.leverage)}</span></div>
            <div class="info-row"><span class="info-label">Currency:</span><span class="info-val">${esc(user.currency)}</span></div>
            <div class="info-row"><span class="info-label">Balance:</span><span class="info-val">${esc(user.balance)}</span></div>
            <div class="info-row"><span class="info-label">Credit:</span><span class="info-val">${esc(user.credit)}</span></div>
            <div class="info-row"><span class="info-label">Equity:</span><span class="info-val">${esc(user.equity)}</span></div>
            <div class="info-row"><span class="info-label">Margin:</span><span class="info-val">${esc(user.margin)}</span></div>
            <div class="info-row"><span class="info-label">Free Margin:</span><span class="info-val">${esc(user.freeMargin)}</span></div>
            <div class="info-row"><span class="info-label">PnL:</span><span class="info-val ${pnlCls}">${esc(user.pnl)}</span></div>
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-header">
            <div class="info-card-title">
              ${renderIcon('cardUser')}
              <span>${esc(t.allocationDetails)}</span>
            </div>
          </div>
          <div class="info-list">
            <div class="info-row"><span class="info-label">Client Group:</span><span class="info-val">${esc(user.clientGroup)}</span></div>
            ${
              isMaster
                ? `<div class="info-row"><span class="info-label">Total Users:</span><span class="info-val">${esc(user.totalUsers)}</span></div>`
                : ''
            }
            <div class="info-row"><span class="info-label">Allocation Type:</span><span class="info-val">${esc(user.allocationType)}</span></div>
            ${
              isMaster
                ? `<div class="info-row"><span class="info-label">Total Balance:</span><span class="info-val">${esc(user.totalBalance)}</span></div>`
                : ''
            }
            <div class="info-row"><span class="info-label">LPOA Status:</span><span class="info-val pos">Dual Signed</span></div>
            <div class="info-row"><span class="info-label">Mandate:</span><span class="info-val">Non-Discretionary</span></div>
          </div>
          <button type="button" class="btn-profile-window" style="width:100%;justify-content:center;margin-top:14px;" data-action="open-profile-window" data-role="${esc(user.role)}">
            <span>Profile &amp; Badges</span> ${renderIcon('external')}
          </button>
        </div>
      </aside>
    `;
  }

  function paginateRows(rows, searchQuery, page, rowsPerPage) {
    const q = (searchQuery || '').trim().toLowerCase();
    const filtered = q
      ? rows.filter((row) =>
          Object.values(row).some((v) => String(v).toLowerCase().includes(q))
        )
      : rows;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const startIdx = (safePage - 1) * rowsPerPage;
    const sliced = filtered.slice(startIdx, startIdx + rowsPerPage);
    return { sliced, total, startIdx, safePage, totalPages };
  }

  function renderPaginationFooter(tableKey, total, startIdx, count, safePage, totalPages, rowsPerPage, t) {
    if (total === 0) return '';
    const from = startIdx + 1;
    const to = startIdx + count;
    return `
      <div class="table-footer">
        <div class="rows-select-wrap">
          <span>${esc(t.rowsPerPage)}</span>
          <select class="rows-select" data-action="rows-per-page" data-table="${esc(tableKey)}">
            ${[5, 10, 25]
              .map((n) => `<option value="${n}" ${n === rowsPerPage ? 'selected' : ''}>${n}</option>`)
              .join('')}
          </select>
        </div>
        <span class="num">${from}-${to} of ${total}</span>
        <div class="pager-btns">
          <button type="button" class="pager-btn" data-action="page" data-table="${esc(tableKey)}" data-page="1" ${safePage <= 1 ? 'disabled' : ''}>|&lt;</button>
          <button type="button" class="pager-btn" data-action="page" data-table="${esc(tableKey)}" data-page="${safePage - 1}" ${safePage <= 1 ? 'disabled' : ''}>&lt;</button>
          <button type="button" class="pager-btn" data-action="page" data-table="${esc(tableKey)}" data-page="${safePage + 1}" ${safePage >= totalPages ? 'disabled' : ''}>&gt;</button>
          <button type="button" class="pager-btn" data-action="page" data-table="${esc(tableKey)}" data-page="${totalPages}" ${safePage >= totalPages ? 'disabled' : ''}>&gt;|</button>
        </div>
      </div>
    `;
  }

  function renderMasterOrdersPanel(state, t) {
    const tblState = state.tables.masterOrders;
    const { sliced, total, startIdx, safePage, totalPages } = paginateRows(
      window.MAM_DATA.masterOrders,
      tblState.search,
      tblState.page,
      tblState.rowsPerPage
    );

    return `
      <section class="table-panel">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <div class="panel-title-row">
              <h2 class="panel-title">${esc(t.mastersOrders)}</h2>
              ${
                state.selectedTicket
                  ? `<span class="panel-subtitle-chip">TARGET #${esc(state.selectedTicket)}</span>`
                  : `<span class="panel-subtitle-chip">${total} ORDERS</span>`
              }
            </div>
            <span class="panel-sub-caption">List of trades executed by the Master terminal</span>
          </div>
          <div class="panel-tools">
            <input type="text" class="panel-search" data-action="table-search" data-table="masterOrders"
              placeholder="${esc(t.searchPlaceholder)}" value="${esc(tblState.search)}" />
          </div>
        </div>
        <div class="table-scroll">
          ${
            sliced.length === 0
              ? `<div class="empty-state">${renderIcon('infoBox')}<span>${esc(t.noRecords)}</span></div>`
              : `<table class="mam-table">
                  <thead>
                    <tr>
                      <th>Login</th><th>Ticket</th><th>Open Time</th><th>Type</th><th>Volume</th>
                      <th>Symbol</th><th>Open Price</th><th>S/L</th><th>T/P</th><th>Price</th>
                      <th>Commission</th><th>Swap</th><th>Profit</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${sliced
                      .map((row) => {
                        const isSelected = state.selectedTicket === row.ticket;
                        const typeCls = row.type.toLowerCase() === 'buy' ? 'buy' : 'sell';
                        return `
                          <tr class="clickable ${isSelected ? 'selected-row' : ''}" data-action="select-master-order" data-ticket="${esc(row.ticket)}">
                            <td class="num">${esc(row.login)}</td>
                            <td class="num">${esc(row.ticket)}</td>
                            <td class="num">${formatTimeSplit(row.openTime)}</td>
                            <td><span class="order-type-pill ${typeCls}">${esc(row.type)}</span></td>
                            <td class="num">${esc(row.volume)}</td>
                            <td><strong>${esc(row.symbol)}</strong></td>
                            <td class="num">${esc(row.openPrice)}</td>
                            <td class="num">${esc(row.sl)}</td>
                            <td class="num">${esc(row.tp)}</td>
                            <td class="num">${esc(row.price)}</td>
                            <td class="num">${esc(row.commission)}</td>
                            <td class="num">${esc(row.swap)}</td>
                            ${profitCell(row.profit)}
                            <td><button type="button" class="btn-sub-tickets" data-action="select-master-order" data-ticket="${esc(row.ticket)}">${esc(t.subTickets)}</button></td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>`
          }
        </div>
        ${renderPaginationFooter('masterOrders', total, startIdx, sliced.length, safePage, totalPages, tblState.rowsPerPage, t)}
      </section>
    `;
  }

  function renderSubAccountsPanel(state, t) {
    const tblState = state.tables.subAccounts;
    const { sliced, total, startIdx, safePage, totalPages } = paginateRows(
      window.MAM_DATA.subAccounts,
      tblState.search,
      tblState.page,
      tblState.rowsPerPage
    );

    return `
      <section class="table-panel">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <div class="panel-title-row">
              <h2 class="panel-title">${esc(t.subAccounts)}</h2>
              ${
                state.selectedSubAccount
                  ? `<span class="panel-subtitle-chip">ACCOUNT #${esc(state.selectedSubAccount)}</span>`
                  : `<span class="panel-subtitle-chip">${total} CONNECTED</span>`
              }
            </div>
            <span class="panel-sub-caption">Connected investor sub accounts under Cash Equity allocation</span>
          </div>
          <div class="panel-tools">
            <input type="text" class="panel-search" data-action="table-search" data-table="subAccounts"
              placeholder="${esc(t.searchPlaceholder)}" value="${esc(tblState.search)}" />
            <button type="button" class="btn-export" data-action="export-sub-accounts">
              ${renderIcon('download')} <span>${esc(t.exportBtn)}</span>
            </button>
          </div>
        </div>
        <div class="table-scroll">
          ${
            sliced.length === 0
              ? `<div class="empty-state">${renderIcon('infoBox')}<span>${esc(t.noRecords)}</span></div>`
              : `<table class="mam-table">
                  <thead>
                    <tr>
                      <th>Login</th><th>Name</th><th>Balance</th><th>Credit</th><th>Equity</th>
                      <th>PnL</th><th>Agent</th><th>Leverage</th><th>Margin</th><th>Free Margin</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${sliced
                      .map((acc) => {
                        const isSelected = state.selectedSubAccount === acc.login;
                        return `
                          <tr class="clickable ${isSelected ? 'selected-row' : ''}" data-action="select-sub-account" data-login="${esc(acc.login)}">
                            <td class="num">${esc(acc.login)}</td>
                            <td><strong>${esc(acc.name)}</strong></td>
                            <td class="num">${esc(acc.balance)}</td>
                            <td class="num">${esc(acc.credit)}</td>
                            <td class="num">${esc(acc.equity)}</td>
                            ${profitCell(acc.pnl)}
                            <td class="num">${esc(acc.agent)}</td>
                            <td class="num">${esc(acc.leverage)}</td>
                            <td class="num">${esc(acc.margin)}</td>
                            <td class="num">${esc(acc.freeMargin)}</td>
                            <td><button type="button" class="btn-sub-tickets" data-action="select-sub-account" data-login="${esc(acc.login)}">${esc(t.subTickets)}</button></td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>`
          }
        </div>
        ${renderPaginationFooter('subAccounts', total, startIdx, sliced.length, safePage, totalPages, tblState.rowsPerPage, t)}
      </section>
    `;
  }

  function renderSubOrdersPanel(state, t, { singlePanel = false } = {}) {
    const user = state.user;
    let sourceRows = [];
    let chip = '';

    if (user.role === 'sub') {
      sourceRows = window.MAM_DATA.getSubOrdersByAccount(user.login);
      chip = `LIVE FEED • #${user.login}`;
    } else if (state.activeTab === 'operations' && state.selectedTicket) {
      sourceRows = window.MAM_DATA.getSubOrdersByTicket(state.selectedTicket);
      chip = `LINKED TICKET #${state.selectedTicket}`;
    } else if (state.activeTab === 'subAccounts' && state.selectedSubAccount) {
      sourceRows = window.MAM_DATA.getSubOrdersByAccount(state.selectedSubAccount);
      chip = `SUB ACCOUNT #${state.selectedSubAccount}`;
    }

    const tblState = state.tables.subOrders;
    const { sliced, total, startIdx, safePage, totalPages } = paginateRows(
      sourceRows,
      tblState.search,
      tblState.page,
      tblState.rowsPerPage
    );

    return `
      <section class="table-panel ${singlePanel ? 'single-panel' : ''}">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <div class="panel-title-row">
              <h2 class="panel-title">${esc(t.subOrders)}</h2>
              ${chip ? `<span class="panel-subtitle-chip">${esc(chip)}</span>` : ''}
            </div>
            <span class="panel-sub-caption">List of allocated trades mirrored to the sub account</span>
          </div>
          <div class="panel-tools">
            <input type="text" class="panel-search" data-action="table-search" data-table="subOrders"
              placeholder="Search by ticket, symbol, linked..." value="${esc(tblState.search)}" />
          </div>
        </div>
        <div class="table-scroll">
          ${
            sliced.length === 0
              ? `<div class="empty-state">
                   ${renderIcon('infoBox')}
                   <span>${esc(t.noRecords)}</span>
                 </div>`
              : `<table class="mam-table">
                  <thead>
                    <tr>
                      <th>Login</th><th>Ticket</th><th>Linked Ticket</th><th>Open Time</th><th>Type</th>
                      <th>Volume</th><th>Symbol</th><th>Open Price</th><th>S/L</th><th>T/P</th>
                      <th>Price</th><th>Commission</th><th>Swap</th><th>Profit</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${sliced
                      .map((row) => {
                        const typeCls = row.type.toLowerCase() === 'buy' ? 'buy' : 'sell';
                        return `
                          <tr>
                            <td class="num">${esc(row.login)}</td>
                            <td class="num">${esc(row.ticket)}</td>
                            <td class="num">${esc(row.linkedTicket)}</td>
                            <td class="num">${formatTimeSplit(row.openTime)}</td>
                            <td><span class="order-type-pill ${typeCls}">${esc(row.type)}</span></td>
                            <td class="num">${esc(row.volume)}</td>
                            <td><strong>${esc(row.symbol)}</strong></td>
                            <td class="num">${esc(row.openPrice)}</td>
                            <td class="num">${esc(row.sl)}</td>
                            <td class="num">${esc(row.tp)}</td>
                            <td class="num">${esc(row.price)}</td>
                            <td class="num">${esc(row.commission)}</td>
                            <td class="num">${esc(row.swap)}</td>
                            ${profitCell(row.profit)}
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>`
          }
        </div>
        ${renderPaginationFooter('subOrders', total, startIdx, sliced.length, safePage, totalPages, tblState.rowsPerPage, t)}
      </section>
    `;
  }

  function renderNeonCityBlocks(user, isMaster) {
    const missions = user.missions || window.MAM_DATA.testUsers[0].missions;
    const pnlNum = Number(user.pnl);
    const pnlCls = pnlNum < 0 ? 'neg' : 'pos';
    const openOrdersCount = isMaster ? window.MAM_DATA.masterOrders.length : 7;

    return `
      <!-- 1. Neon City Operations Banner (stylegta2.png) -->
      <section class="neon-city-banner">
        <svg class="neon-city-skyline" viewBox="0 0 1100 130" preserveAspectRatio="none" aria-hidden="true">
          <rect x="65" y="45" width="38" height="85" fill="#0d1330" stroke="#18d8d8" stroke-opacity="0.24"/>
          <rect x="130" y="25" width="52" height="105" fill="#10183a" stroke="#e50914" stroke-opacity="0.28"/>
          <rect x="235" y="52" width="44" height="78" fill="#0d1330" stroke="#18d8d8" stroke-opacity="0.2"/>
          <rect x="340" y="18" width="60" height="112" fill="#151034" stroke="#ff6a2b" stroke-opacity="0.25"/>
          <rect x="460" y="40" width="46" height="90" fill="#0d1330"/>
          <rect x="640" y="30" width="56" height="100" fill="#140c2c" stroke="#18d8d8" stroke-opacity="0.25"/>
          <rect x="760" y="15" width="64" height="115" fill="#1b0926" stroke="#e50914" stroke-opacity="0.32"/>
          <rect x="890" y="44" width="48" height="86" fill="#140920"/>
          <path d="M510 130 L548 84 L575 84 L615 130" fill="none" stroke="#e50914" stroke-width="1.5" stroke-opacity="0.45"/>
          <!-- Palm Silhouette -->
          <path d="M1015 130 Q1010 85 1020 55 M1020 55 Q998 42 985 52 M1020 55 Q1004 34 998 30 M1020 55 Q1040 36 1054 44 M1020 55 Q1042 52 1052 65" fill="none" stroke="#080614" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <div class="neon-city-content">
          <h1 class="neon-city-title">NEON CITY OPERATIONS</h1>
          <p class="neon-city-sub">MAM field briefing • Live account intel • ${isMaster ? 'Master &amp; sub-account network' : 'Sub-account allocation stream'}</p>
        </div>
      </section>

      <!-- 2. Active Missions Strip (stylegta2.png) -->
      <section class="active-missions-panel">
        <div class="missions-radar-box">
          <svg width="102" height="86" viewBox="0 0 110 90" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="102" height="82" rx="6" stroke="rgba(24,216,216,0.22)" stroke-width="1"/>
            <path d="M15 24 H42 V10 M62 12 V38 H94 M16 66 H48 V48 H88" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
            <polyline points="20,70 42,70 42,46 68,46 68,24 92,24" stroke="#e50914" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="20" cy="70" r="4.5" fill="#facc15" stroke="#fff" stroke-width="1.5"/>
            <circle cx="68" cy="46" r="3.5" fill="#18d8d8"/>
            <circle cx="92" cy="24" r="4" fill="#ff3b52"/>
          </svg>
        </div>
        <div class="missions-main">
          <div class="missions-head">
            <span class="missions-title">ACTIVE MISSIONS</span>
            <span class="contracts-pill">3 CONTRACTS</span>
          </div>
          <div class="missions-cards-grid">
            ${missions
              .map(
                (m) => `
                  <div class="mission-card">
                    <div class="mission-card-top">
                      <span class="mission-name">${esc(m.title)}</span>
                      <span class="mission-status-pill ${m.pct === 100 ? 'done' : 'progress'}">${esc(m.status)}</span>
                    </div>
                    <div class="mission-sub">${esc(m.sub)}</div>
                    <div class="mission-bar-track"><div class="mission-bar-fill" style="width:${m.pct}%"></div></div>
                    <div class="mission-foot">
                      <span class="mission-reward">${esc(m.reward)}</span>
                      <span class="mission-pct">${m.pct}%</span>
                    </div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 3. Account Telemetry 6-Card Strip (stylegta2.png) -->
      <section>
        <div class="kpi-section-head">
          <div>
            <h2 class="kpi-section-title">${isMaster ? "MASTER'S OVERVIEW" : "SUB ACCOUNT'S OVERVIEW"}</h2>
            <div class="kpi-section-sub">Account ${esc(user.login)} • Live terminal telemetry</div>
          </div>
          <div class="kpi-head-right">
            <span class="copy-active-text">${isMaster ? 'Master sync active' : 'Copying active'}</span>
            <button type="button" class="refresh-btn ${user._refreshing ? 'spinning' : ''}" data-action="refresh-quotes">
              ${renderIcon('refresh')} <span>REFRESH</span>
            </button>
          </div>
        </div>

        <div class="kpi-cards-grid" style="margin-top:10px;">
          <div class="kpi-card">
            <div><div class="kpi-label">Balance</div><div class="kpi-value">${esc(user.balance)}</div></div>
            <span class="kpi-icon">${renderIcon('wallet')}</span>
          </div>
          <div class="kpi-card">
            <div><div class="kpi-label">Credit</div><div class="kpi-value">${esc(user.credit)}</div></div>
            <span class="kpi-icon">${renderIcon('cardUser')}</span>
          </div>
          <div class="kpi-card">
            <div><div class="kpi-label">Equity</div><div class="kpi-value">${esc(user.equity)}</div></div>
            <span class="kpi-icon">${renderIcon('trend')}</span>
          </div>
          <div class="kpi-card">
            <div><div class="kpi-label">Margin</div><div class="kpi-value">${esc(user.margin)}</div></div>
            <span class="kpi-icon">${renderIcon('shield')}</span>
          </div>
          <div class="kpi-card">
            <div><div class="kpi-label">Free Margin</div><div class="kpi-value">${esc(user.freeMargin)}</div></div>
            <span class="kpi-icon">${renderIcon('wallet')}</span>
          </div>
          <div class="kpi-card">
            <div><div class="kpi-label">PnL</div><div class="kpi-value ${pnlCls}">${pnlNum > 0 ? '+' : ''}${esc(user.pnl)}</div></div>
            <span class="kpi-icon">${renderIcon('trend')}</span>
          </div>
        </div>
      </section>

      <!-- 4. Account Snapshot Bar -->
      <div class="snapshot-bar">
        <span class="snapshot-title">ACCOUNT SNAPSHOT</span>
        <span class="snapshot-item">Open orders <strong>${openOrdersCount}</strong></span>
        <span class="snapshot-item">${isMaster ? 'Connected sub accounts <strong>3</strong>' : 'Linked master <strong>437309</strong>'}</span>
        <span class="snapshot-item">Allocation <strong>${esc(user.allocationType)}</strong></span>
      </div>
    `;
  }

  function renderDashboardShell(state, { isMockup = false } = {}) {
    const user = state.user;
    user._refreshing = state.refreshing;
    const isMaster = user.role === 'master';
    const t = window.MAM_DATA.i18n[state.lang] || window.MAM_DATA.i18n.English;

    const opsActive = !state.infoOpen && state.activeTab === 'operations';
    const infoActive = state.infoOpen;
    const subAccActive = !state.infoOpen && state.activeTab === 'subAccounts';

    return `
      <div class="app-shell" ${isMockup ? 'style="height:100%;"' : ''}>
        <header class="topbar">
          <div class="topbar-left">
            <button type="button" class="hamburger-btn" data-action="toggle-sidebar" title="Toggle Menu">
              ${renderIcon('menu')}
            </button>
            <div class="topbar-brand">
              ${renderOriginalRibbonSvg(34)}
              <span class="topbar-brand-text">MultiMAM</span>
            </div>
          </div>

          <div class="topbar-right">
            ${
              isMockup
                ? ''
                : `${renderThemeToggleButton(state.theme)}
                   <button type="button" class="hud-pill-link" data-action="open-profile-window" data-role="${esc(user.role)}" title="Open Profile, Badges & Rankings Window">
                     ${renderIcon('trophy')} <span>Profile</span>
                   </button>
                   <a href="mockups.html" class="hud-pill-link" title="Open 8-View Mockups">
                     ${renderIcon('grid')} <span>Mockups</span>
                   </a>`
            }
            <div class="topbar-user-pill">
              <span class="topbar-user-badge">${isMaster ? 'M' : 'S'}</span>
              <div class="topbar-user-meta">
                <span class="topbar-user-hello">HELLO ${isMaster ? 'MASTER' : 'SUB ACCOUNT'}</span>
                <span class="topbar-user-title">${esc(user.name)}</span>
              </div>
            </div>
          </div>
        </header>

        <div class="app-body">
          <aside class="sidebar ${state.sidebarCollapsed ? 'collapsed' : ''}">
            <div class="sidebar-profile">
              <div class="sidebar-logo-pill">
                ${renderOriginalRibbonSvg(24)}
                <span>MultiMAM</span>
              </div>
              <div class="sidebar-role-heading">${isMaster ? 'Master Account' : 'Sub Account'}</div>
              <div class="sidebar-user-name">${esc(user.name)}</div>
              <div class="sidebar-user-id">${esc(user.login)}</div>
              <div class="sidebar-terminal-sub">${esc(user.terminalTitle)}</div>
            </div>

            <nav class="sidebar-nav" aria-label="Primary Navigation">
              <button type="button" class="nav-item ${opsActive ? 'active' : ''}" data-action="nav-operations">
                <span class="nav-item-left">
                  ${renderIcon('chart')}
                  <span>${esc(t.operations)}</span>
                </span>
              </button>

              <button type="button" class="nav-item ${infoActive ? 'active' : ''}" data-action="nav-info">
                <span class="nav-item-left">
                  ${renderIcon('infoBox')}
                  <span>${esc(isMaster ? t.masterInfo : t.accountInfo)}</span>
                </span>
              </button>

              ${
                isMaster
                  ? `<button type="button" class="nav-item ${subAccActive ? 'active' : ''}" data-action="nav-sub-accounts">
                       <span class="nav-item-left">
                         ${renderIcon('cardUser')}
                         <span>${esc(t.subAccounts)}</span>
                       </span>
                     </button>`
                  : ''
              }

              <button type="button" class="nav-item" data-action="sign-out">
                <span class="nav-item-left">
                  ${renderIcon('collapseLeft')}
                  <span>${esc(t.signOut)}</span>
                </span>
              </button>
            </nav>

            ${
              isMockup
                ? ''
                : `<div class="sidebar-footer">
                     <span class="sidebar-switch-label">Switch Profile</span>
                     <div class="sidebar-switch-row">
                       <button type="button" class="mini-switch-btn ${user.role === 'master' ? 'current' : ''}" data-action="quick-switch" data-login="437309">Master</button>
                       <button type="button" class="mini-switch-btn ${user.role === 'sub' ? 'current' : ''}" data-action="quick-switch" data-login="437310">Sub Acct</button>
                     </div>
                   </div>`
            }
          </aside>

          ${state.infoOpen ? renderInfoDrawer(user, t) : ''}

          <main class="workspace">
            ${renderNeonCityBlocks(user, isMaster)}
            ${
              isMaster
                ? state.activeTab === 'subAccounts'
                  ? renderSubAccountsPanel(state, t) + renderSubOrdersPanel(state, t)
                  : renderMasterOrdersPanel(state, t) + renderSubOrdersPanel(state, t)
                : renderSubOrdersPanel(state, t, { singlePanel: true })
            }
          </main>
        </div>
      </div>
    `;
  }

  window.MAM_COMPONENTS = {
    renderLoginView,
    renderDashboardShell,
    renderHubModuleContent,
    renderFloatingTimWidget,
    renderThemeToggleButton,
    renderStars,
    renderIcon,
    renderOriginalRibbonSvg
  };
})();
