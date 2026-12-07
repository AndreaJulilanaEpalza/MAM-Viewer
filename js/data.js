/* ==========================================================================
   MultiMAM — GTA IV / VI Mock Dataset, Test Profiles & Localization
   ========================================================================== */

window.MAM_DATA = {
  testUsers: [
    {
      role: 'master',
      label: 'Master Profile',
      login: '437309',
      password: 'Master@2026',
      accountType: 'Master',
      platform: 'MT5',
      name: 'Mam Master Test',
      terminalTitle: 'MAM MASTER TERMINAL MT5',
      avatar: 'assets/gta-master-avatar.jpg',
      balance: 297263.46,
      credit: 0,
      equity: 297257.48,
      margin: 5.45,
      freeMargin: 297252.03,
      pnl: -5.98,
      leverage: 1000,
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      totalUsers: 3,
      allocationType: 'Cash Equity',
      totalBalance: 297263.46,
      missions: [
        { title: 'Recon: Copy Status', sub: '3 linked sub accounts', status: 'COMPLETE', pct: 100, reward: 'REWARD $350' },
        { title: 'Escort: Open Orders', sub: '7 positions monitored', status: 'IN PROGRESS', pct: 74, reward: 'REWARD $600' },
        { title: 'Heist: Equity Target', sub: '297,257.48 equity secured', status: 'IN PROGRESS', pct: 86, reward: 'REWARD $1,100' }
      ]
    },
    {
      role: 'sub',
      label: 'Sub Account Profile',
      login: '437310',
      password: 'Sub@2026',
      accountType: 'Sub Account',
      platform: 'MT5',
      name: 'SubMAM-1',
      terminalTitle: 'SUB ACCOUNT TERMINAL MT5',
      avatar: 'assets/gta-sub-avatar.jpg',
      balance: 99485.75,
      credit: 0,
      equity: 99484.20,
      margin: 25.55,
      freeMargin: 99458.65,
      pnl: -1.55,
      leverage: 100,
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity',
      missions: [
        { title: 'Recon: Copy Status', sub: 'Linked to master 437309', status: 'COMPLETE', pct: 100, reward: 'REWARD $350' },
        { title: 'Escort: Open Orders', sub: '7 positions monitored', status: 'IN PROGRESS', pct: 67, reward: 'REWARD $600' },
        { title: 'Heist: Equity Target', sub: '99,484.20 equity secured', status: 'IN PROGRESS', pct: 64, reward: 'REWARD $1,100' }
      ]
    }
  ],

  masterOrders: [
    {
      login: '437309',
      ticket: '33588567',
      openTime: '2025.03.19 22:16:21',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08996,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.83
    },
    {
      login: '437309',
      ticket: '33588568',
      openTime: '2025.03.19 22:16:24',
      type: 'Sell',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08989,
      sl: 0,
      tp: 0,
      price: 1.08915,
      commission: 0,
      swap: 0,
      profit: 0.74
    },
    {
      login: '437309',
      ticket: '33588569',
      openTime: '2025.03.19 22:16:27',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08984,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.71
    },
    {
      login: '437309',
      ticket: '33588570',
      openTime: '2025.03.19 22:16:28',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08985,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.72
    },
    {
      login: '437309',
      ticket: '33588571',
      openTime: '2025.03.19 22:16:29',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08981,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.68
    },
    {
      login: '437309',
      ticket: '33588572',
      openTime: '2025.03.19 22:16:32',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08974,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.61
    },
    {
      login: '437309',
      ticket: '33588573',
      openTime: '2025.03.19 22:16:34',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08975,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.62
    }
  ],

  subAccounts: [
    {
      login: '437310',
      name: 'SubMAM-1',
      balance: 99485.75,
      credit: 0,
      equity: 99484.20,
      pnl: -1.55,
      agent: 0,
      leverage: 100,
      margin: 25.55,
      freeMargin: 99458.65,
      password: 'Sub@2026',
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity'
    },
    {
      login: '437311',
      name: 'SubMAM-2',
      balance: 99386.27,
      credit: 0,
      equity: 99384.71,
      pnl: -1.56,
      agent: 0,
      leverage: 100,
      margin: 25.48,
      freeMargin: 99359.23,
      password: 'Sub@2026',
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity'
    },
    {
      login: '437312',
      name: 'SubMAM-3',
      balance: 98391.44,
      credit: 0,
      equity: 98389.89,
      pnl: -1.55,
      agent: 0,
      leverage: 100,
      margin: 25.27,
      freeMargin: 98364.62,
      password: 'Sub@2026',
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity'
    }
  ],

  // All sub-account orders across 437310, 437311, 437312 linked to masterOrders
  getSubOrdersByTicket: function (ticketId) {
    const masterOrder = this.masterOrders.find((o) => o.ticket === ticketId);
    if (!masterOrder) return [];
    const perAccountProfit = (p, idx) => {
      if (p > 0) return Number((p / 3).toFixed(2));
      const base = Number((p / 3).toFixed(2));
      return idx === 2 ? Number((base + 0.01).toFixed(2)) : base;
    };
    return this.subAccounts.map((acc, idx) => ({
      login: acc.login,
      ticket: masterOrder.ticket,
      linkedTicket: masterOrder.ticket,
      openTime: masterOrder.openTime,
      type: masterOrder.type,
      volume: 0.0033,
      symbol: masterOrder.symbol,
      openPrice: masterOrder.openPrice,
      sl: masterOrder.sl,
      tp: masterOrder.tp,
      price: masterOrder.type === 'Sell' ? 1.08917 : 1.08889,
      commission: 0,
      swap: 0,
      profit: perAccountProfit(masterOrder.profit, idx)
    }));
  },

  getSubOrdersByAccount: function (accountLogin) {
    const factor = accountLogin === '437310' ? 1 : accountLogin === '437311' ? 0.98 : 0.94;
    return this.masterOrders.map((o) => {
      const rawProfit =
        o.ticket === '33588568'
          ? accountLogin === '437310'
            ? 0.33
            : 0.31
          : Number(((o.profit * 0.43) * factor).toFixed(2));
      return {
        login: accountLogin,
        ticket: o.ticket,
        linkedTicket: o.ticket,
        openTime: o.openTime,
        type: o.type,
        volume: 0.0033,
        symbol: o.symbol,
        openPrice: o.openPrice,
        sl: o.sl,
        tp: o.tp,
        price: o.type === 'Sell' ? (accountLogin === '437310' ? 1.0889 : 1.08895) : 1.08894,
        commission: 0,
        swap: 0,
        profit: rawProfit
      };
    });
  },

  i18n: {
    English: {
      mamViewer: 'MAM VIEWER',
      enterCreds: 'Enter your Metatrader credentials',
      login: 'Login',
      password: 'Password',
      accountType: 'Account Type',
      selectAccountType: 'Select an account type',
      platform: 'Platform',
      selectPlatform: 'Select a platform',
      loginBtn: 'Login',
      operations: 'Operations',
      masterInfo: "Master's Information",
      accountInfo: "Account's Information",
      subAccounts: 'Sub Accounts',
      signOut: 'Sign Out',
      mastersOrders: "Master's Orders",
      subOrders: "Sub Account's Orders",
      allocationDetails: 'Allocation Details',
      searchPlaceholder: 'Search...',
      noRecords: 'There are no records to display',
      exportBtn: 'Export',
      subTickets: 'Sub Tickets',
      rowsPerPage: 'Rows per Page'
    },
    Español: {
      mamViewer: 'VISOR MAM',
      enterCreds: 'Ingresa tus credenciales de Metatrader',
      login: 'Usuario / Login',
      password: 'Contraseña',
      accountType: 'Tipo de Cuenta',
      selectAccountType: 'Selecciona tipo de cuenta',
      platform: 'Plataforma',
      selectPlatform: 'Selecciona una plataforma',
      loginBtn: 'Iniciar Sesión',
      operations: 'Operaciones',
      masterInfo: 'Información Master',
      accountInfo: 'Información de Cuenta',
      subAccounts: 'Sub Cuentas',
      signOut: 'Cerrar Sesión',
      mastersOrders: 'Órdenes Master',
      subOrders: 'Órdenes Sub Cuenta',
      allocationDetails: 'Detalles de Asignación',
      searchPlaceholder: 'Buscar...',
      noRecords: 'No hay registros para mostrar',
      exportBtn: 'Exportar',
      subTickets: 'Sub Tickets',
      rowsPerPage: 'Filas por página'
    }
  },

  overviewSummary:
    'MultiMAM is a private, consent-based allocation & oversight portal: Money Managers bring their own pre-consented clients, both parties sign a Limited Power of Attorney (LPOA), and all accounts follow structured, non-discretionary allocation rules—with no public discovery marketplace.',

  homepageInfo: {
    heroSlides: [
      {
        line1: 'Enter your',
        line2: 'Metatrader',
        line3: 'credentials',
        desc: 'A personalized, consent-based MultiMAM portal where Money Managers oversee their own onboarded clients under dual-signed LPOA mandates—with transparent, non-discretionary allocation.'
      },
      {
        line1: 'Signed LPOA',
        line2: 'Dual-Consent',
        line3: 'governance',
        desc: 'Both the Money Manager and every Sub-Account holder must execute a Limited Power of Attorney (LPOA). Clients explicitly consent to management by their chosen manager—with no public discovery page.'
      },
      {
        line1: 'Structured,',
        line2: 'Non-Discretionary',
        line3: 'oversight',
        desc: 'This is not discretionary trading. Predefined Cash Equity rules mirror Master executions across authorized Sub Accounts while MultiMAM Viewer delivers real-time, read-only visibility.'
      }
    ],
    howItWorksSteps: [
      {
        step: '01',
        title: 'Private Client Consent & Signed LPOA',
        desc: 'The Money Manager brings their own clients who have already consented to management. Both the Money Manager and each Sub-Account holder must sign a Limited Power of Attorney (LPOA) before linking.'
      },
      {
        step: '02',
        title: 'Non-Discretionary Allocation Mandate',
        desc: 'This is not discretionary trading. Executions follow the agreed mandate and allocate across authorized Sub Accounts automatically by predefined rules such as Cash Equity.'
      },
      {
        step: '03',
        title: 'Transparent Read-Only Oversight',
        desc: 'No public discovery page exists. Both Master (#437309) and consented Sub-Account holders (#437310) monitor live tickets, equity, margin, and P&L directly inside MultiMAM Viewer.'
      }
    ],
    features: [
      {
        tag: 'MANDATORY LPOA',
        title: 'Dual-Signed Power of Attorney',
        desc: 'Both the Money Manager and every Sub-Account client sign an LPOA authorizing structured account allocation under explicit client consent.'
      },
      {
        tag: 'PRIVATE ONBOARDING',
        title: 'Manager-Brought Clients Only',
        desc: 'Built for personalized manager-client relationships—there is no public discovery page, open marketplace, or unsolicited strategy browsing.'
      },
      {
        tag: 'NON-DISCRETIONARY',
        title: 'Rule-Based Cash Equity Split',
        desc: 'Not discretionary trading: Master positions allocate proportionally across consented sub accounts using deterministic Cash Equity parameters.'
      },
      {
        tag: 'TICKET TRACEABILITY',
        title: 'Linked Sub-Ticket Drilldown',
        desc: 'Inspect any Master ticket or Sub Account to verify exact micro-lot splits, open prices, swaps, commissions, and live floating profit.'
      },
      {
        tag: 'READ-ONLY VIEWER',
        title: 'Zero-Execution Oversight Portal',
        desc: 'MultiMAM Viewer provides complete transparency across Master and Sub Accounts without placing or modifying trades directly in the viewer.'
      },
      {
        tag: 'AUDIT & EXPORT',
        title: 'LPOA Compliance & CSV Reports',
        desc: 'Search orders in real time, verify client group allocation details, and export Sub-Account summaries to CSV for transparent reporting.'
      }
    ]
  },

  gtaHub: {
    badgeLevels: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Legendary'],
    badges: [
      {
        id: 'top-money-manager',
        icon: 'trophy',
        level: 'Legendary',
        stars: 5,
        title: 'Top Money Manager',
        desc: 'Top-performing Money Managers verified on real AUM returns.',
        metric: 'Rank #1 • +18.4% ROI',
        unlocked: true
      },
      {
        id: 'top-signal-provider',
        icon: 'star',
        level: 'Platinum',
        stars: 5,
        title: 'Top Signal Provider',
        desc: 'Top-performing Signal Providers in Communitraders.',
        metric: '94.2% Signal Sync',
        unlocked: true
      },
      {
        id: 'best-risk-manager',
        icon: 'medal',
        level: 'Legendary',
        stars: 5,
        title: 'Best Risk Manager',
        desc: 'Best Profit-to-Drawdown Ratio without excessive risk.',
        metric: '4.8x Profit/DD Ratio',
        unlocked: true
      },
      {
        id: 'tp-hunter',
        icon: 'trophy',
        level: 'Gold',
        stars: 4,
        title: 'TP Hunter',
        desc: '100 Take Profits achieved across verified live cycles.',
        metric: '104 / 100 TPs Hit',
        unlocked: true
      },
      {
        id: 'capital-king',
        icon: 'trophy',
        level: 'Platinum',
        stars: 5,
        title: 'Capital King',
        desc: 'Largest capital under management (AUM).',
        metric: '$297,263 AUM',
        unlocked: true
      },
      {
        id: 'crowd-favorite',
        icon: 'star',
        level: 'Gold',
        stars: 4,
        title: 'Crowd Favorite',
        desc: 'Most followed strategy across investor portfolios.',
        metric: '312 Followers',
        unlocked: true
      },
      {
        id: 'consistency-master',
        icon: 'medal',
        level: 'Platinum',
        stars: 4,
        title: 'Consistency Master',
        desc: 'Consistent monthly performance across market regimes.',
        metric: '11/12 Green Months',
        unlocked: true
      },
      {
        id: 'rising-star',
        icon: 'star',
        level: 'Silver',
        stars: 3,
        title: 'Rising Star',
        desc: 'Best emerging Money Manager or Signal Provider.',
        metric: '+42% Investor Growth',
        unlocked: true
      },
      {
        id: 'drawdown-defender',
        icon: 'medal',
        level: 'Gold',
        stars: 5,
        title: 'Drawdown Defender',
        desc: 'Maintaining controlled drawdown over time (< 5% max DD).',
        metric: '2.1% Max Drawdown',
        unlocked: true
      },
      {
        id: 'veteran-manager',
        icon: 'trophy',
        level: 'Bronze',
        stars: 3,
        title: 'Veteran Manager',
        desc: 'Long-term verified trading history on Tradeview MT4/MT5.',
        metric: '18 Months Verified',
        unlocked: false
      }
    ],

    leaderboardTabs: [
      { id: 'top-mm', label: 'Top Money Managers' },
      { id: 'best-risk', label: 'Best Risk Managers' },
      { id: 'capital', label: 'Capital Leaders' },
      { id: 'consistent', label: 'Most Consistent Managers' },
      { id: 'rising', label: 'Rising Managers' }
    ],

    timeframes: ['Weekly', 'Monthly', 'Quarterly', 'Annual', 'All-Time'],

    leaderboardRows: [
      {
        rank: 1,
        medal: 'gold',
        name: 'Mam Master Test',
        strategy: 'LPOA Cash Equity Mandate',
        login: '437309',
        stars: 5,
        roi: { Weekly: '+3.2%', Monthly: '+18.4%', Quarterly: '+41.6%', Annual: '+96.2%', 'All-Time': '+184.5%' },
        aum: '$297,263',
        maxDD: '2.1%',
        followers: 3,
        growth: '+28%',
        consistency: '94%',
        badgeTier: 'Legendary',
        topBadges: ['Top Money Manager', 'Best Risk Manager', 'Capital King'],
        categoryFocus: ['top-mm', 'best-risk', 'capital', 'consistent']
      },
      {
        rank: 2,
        medal: 'silver',
        name: 'Algonquin Capital',
        strategy: 'LPOA Multi-Account Desk',
        login: '438104',
        stars: 5,
        roi: { Weekly: '+2.9%', Monthly: '+15.9%', Quarterly: '+37.4%', Annual: '+82.1%', 'All-Time': '+148.0%' },
        aum: '$248,900',
        maxDD: '2.8%',
        followers: 6,
        growth: '+36%',
        consistency: '91%',
        badgeTier: 'Platinum',
        topBadges: ['Best Risk Manager', 'TP Hunter'],
        categoryFocus: ['top-mm', 'capital']
      },
      {
        rank: 3,
        medal: 'bronze',
        name: 'Broker Desk Prime',
        strategy: 'LPOA Controlled Mandate',
        login: '436912',
        stars: 4,
        roi: { Weekly: '+2.4%', Monthly: '+12.7%', Quarterly: '+29.8%', Annual: '+68.4%', 'All-Time': '+121.3%' },
        aum: '$194,500',
        maxDD: '1.9%',
        followers: 4,
        growth: '+22%',
        consistency: '96%',
        badgeTier: 'Platinum',
        topBadges: ['Drawdown Defender', 'Consistency Master', 'Veteran Manager'],
        categoryFocus: ['best-risk', 'consistent', 'capital']
      },
      {
        rank: 4,
        medal: 'none',
        name: 'SubMAM-1 (LPOA Linked)',
        strategy: 'Consented Sub Account',
        login: '437310',
        stars: 4,
        roi: { Weekly: '+1.8%', Monthly: '+11.2%', Quarterly: '+24.1%', Annual: '+58.0%', 'All-Time': '+84.2%' },
        aum: '$99,485',
        maxDD: '2.0%',
        followers: 1,
        growth: '+19%',
        consistency: '92%',
        badgeTier: 'Gold',
        topBadges: ['Drawdown Defender', 'Rising Star'],
        categoryFocus: ['top-mm', 'rising']
      }
    ],

    challenges: [
      {
        id: '30-day',
        title: '30-Day Challenge',
        category: 'CONSISTENCY',
        eligibility: 'Verified Master or Sub Account • Min. 10 closed trades',
        dates: 'Nov 01, 2026 – Nov 30, 2026',
        objectives: 'Achieve positive weekly net returns for 4 consecutive weeks with < 5% max drawdown.',
        progress: 88,
        milestoneLabel: '26 / 30 Days Qualified',
        reward: 'Consistency Master (Gold) + Featured Strategy Spot',
        rankingStatus: 'Rank #3 • Active Qualification'
      },
      {
        id: 'demo-to-live',
        title: 'Demo to Live Challenge',
        category: 'DEMO COMPETITION',
        eligibility: 'Open to new & demo traders • Tradeview MT4/MT5 Demo',
        dates: 'Nov 10, 2026 – Dec 20, 2026',
        objectives: 'Demonstrate edge (+8% target, <= 4% DD, 15+ trading days). Live account & Signal Provider status subject to qualification & approval.',
        progress: 72,
        milestoneLabel: '11 / 15 Active Days Logged',
        reward: 'Eligible for Live Account Sponsorship & Signal Provider Onboarding*',
        rankingStatus: 'Rank #7 / 412 Entrants • In Review Track'
      },
      {
        id: 'risk-master',
        title: 'Risk Master Challenge',
        category: 'RISK CONTROL',
        eligibility: 'Active MultiMAM Managers • Real equity verification',
        dates: 'Nov 01, 2026 – Dec 15, 2026',
        objectives: 'Highest Profit-to-Drawdown ratio while strictly staying below 3.0% intraday drawdown.',
        progress: 94,
        milestoneLabel: '4.8x Ratio • 2.1% Current Max DD',
        reward: 'Best Risk Manager (Legendary) + Risk Master Emblem',
        rankingStatus: 'Rank #1 • Leader'
      },
      {
        id: 'build-fund',
        title: 'Build Your Fund',
        category: 'AUM GROWTH',
        eligibility: 'Verified Money Managers • Min. $50,000 starting AUM',
        dates: 'Oct 01, 2026 – Dec 31, 2026',
        objectives: 'Grow capital under management sustainably (+25% net AUM inflow & retention >= 90%).',
        progress: 81,
        milestoneLabel: '$297,263 / $350,000 Target AUM',
        reward: 'Capital King (Platinum) + Institutional Spotlight',
        rankingStatus: 'Rank #2 • On Track'
      },
      {
        id: 'strategy-builder',
        title: 'Strategy Builder',
        category: 'VERIFICATION',
        eligibility: 'MT5 Managers & Communitraders Signal Providers',
        dates: 'Ongoing Season IV',
        objectives: 'Publish verified strategy telemetry, risk disclosure, and Cash Equity allocation rules.',
        progress: 100,
        milestoneLabel: '3 / 3 Verification Gates Passed',
        reward: 'Verified Strategist Badge + Public Profile Unlock',
        rankingStatus: 'Completed • Verified'
      },
      {
        id: 'manager-month',
        title: 'Manager of the Month',
        category: 'PRESTIGE',
        eligibility: 'Top 20 Global Leaderboard Managers',
        dates: 'Nov 01, 2026 – Nov 30, 2026',
        objectives: 'Top composite score across ROI, Drawdown Defense, and Client Retention.',
        progress: 92,
        milestoneLabel: '94.6 / 100 Composite Score',
        reward: 'Manager of the Month Trophy + Homepage Feature',
        rankingStatus: 'Rank #1 Contender'
      },
      {
        id: 'manager-league',
        title: 'Manager League (Q4)',
        category: 'COMPETITION',
        eligibility: 'All Qualified Master Profiles • Monthly/Quarterly/Annual tiers',
        dates: 'Oct 01, 2026 – Dec 31, 2026',
        objectives: 'Climb from Bronze Division to Legendary Division via verified risk-adjusted points.',
        progress: 85,
        milestoneLabel: '2,480 / 2,900 League Points (Platinum Div.)',
        reward: 'Legendary League Cup + Communitraders Priority',
        rankingStatus: 'Rank #2 • Platinum Division'
      }
    ],

    retentionStats: [
      { label: 'Consented Sub Accounts', value: '3 / 3', delta: 'Signed LPOA' },
      { label: 'Client Retention Rate', value: '96.4%', delta: '+4.2% MoM' },
      { label: 'LPOA Authorization', value: 'Dual Signed', delta: 'Master + Client' },
      { label: 'Trading Mandate', value: 'Non-Discretionary', delta: 'Cash Equity' }
    ],

    referral: {
      link: 'https://multimam.tradeview.com/lpoa-onboarding?manager=437309',
      strategyLink: 'https://www.tradeviewforex.com/lpoa-client-consent?manager=437309',
      demoCompLink: 'https://www.tradeviewforex.com/demo-evaluation?manager=437309'
    },

    managerTim: {
      avatar: 'assets/tim-robot.jpg',
      name: 'TIM-BOT',
      role: 'AI LPOA & Oversight Copilot',
      greeting:
        'Hey Chief! I am TIM-BOT. MultiMAM is a private, LPOA-authorized, non-discretionary oversight portal for your consented clients—ask me about LPOA rules, Risk Check, or Sub Tickets!',
      notifications: [
        {
          type: 'LPOA VERIFIED',
          text: 'Dual-signed LPOA verified across Master #437309 and all 3 consented Sub Accounts.'
        },
        {
          type: 'BADGE UNLOCKED',
          text: 'Congratulations! You have unlocked the Best Risk Manager badge (4.8x Profit-to-Drawdown Ratio).'
        },
        {
          type: 'NEW SEASON',
          text: 'Season IV benchmarks are live! Check your non-discretionary consistency metrics in Profile.'
        },
        {
          type: 'RISK INSIGHT',
          text: 'Oversight Insight: Margin utilization is 0.002% on Master #437309 with 3/3 Sub Accounts cleanly synced.'
        }
      ],
      prompts: [
        {
          id: 'overview',
          label: 'LPOA & Non-Discretionary Rules',
          reply:
            'Money Managers bring their own pre-consented clients. Both the Money Manager and every Sub-Account holder must sign an LPOA (Limited Power of Attorney). There is no discovery page, and this is not discretionary trading.'
        },
        {
          id: 'badge',
          label: 'Check Badges & Progress',
          reply:
            'You have unlocked 9 of 10 verified oversight badges and sit at 94% in the Risk Master benchmark!'
        },
        {
          id: 'rankings',
          label: 'Performance Metrics',
          reply:
            'Master #437309 shows +18.4% Monthly ROI with 2.1% Max DD across 3 LPOA-consented Sub Accounts.'
        },
        {
          id: 'growth',
          label: 'Private Client LPOA Link',
          reply:
            'Share your private LPOA client onboarding link only with clients who have already consented to your management mandate.'
        }
      ]
    }
  }
};
