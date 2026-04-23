const STORAGE_KEY = "veloraPayState";

const NAV_ITEMS = [
  { key: "dashboard", label: "Overview", href: "dashboard.html", icon: "◈" },
  { key: "wallet", label: "Wallet", href: "wallet.html", icon: "◎" },
  { key: "send", label: "Send Money", href: "send.html", icon: "➜" },
  { key: "request", label: "Request", href: "request.html", icon: "⌁" },
  { key: "transactions", label: "Transactions", href: "transactions.html", icon: "▣" },
  { key: "analytics", label: "Analytics", href: "analytics.html", icon: "◔" },
  { key: "savings", label: "Smart Savings", href: "savings.html", icon: "◍" },
  { key: "notifications", label: "Alerts", href: "notifications.html", icon: "✦" },
  { key: "security", label: "Security", href: "security.html", icon: "⛨" },
  { key: "converter", label: "Converter", href: "converter.html", icon: "⇄" },
  { key: "profile", label: "Profile", href: "profile.html", icon: "☺" },
  { key: "settings", label: "Settings", href: "settings.html", icon: "⚙" }
];

const LANDING_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Platform", href: "#platform" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Sign In", href: "auth.html" }
];

const DEFAULT_STATE = {
  auth: { loggedIn: false, mode: "login" },
  user: {
    name: "Ada Velora",
    email: "ada@velorapay.app",
    initials: "AV",
    tier: "Elite",
    kyc: "Verified",
    phone: "+234 805 128 5501"
  },
  settings: {
    rememberDevice: true,
    twoFactor: true,
    notifications: true,
    darkMode: true,
    primaryWallet: "NGN"
  },
  wallets: [
    { code: "NGN", name: "Naira Wallet", amount: 1284500, frozen: false, dailyLimit: 800000, monthlyLimit: 6000000, primary: true },
    { code: "USD", name: "Dollar Wallet", amount: 3200, frozen: false, dailyLimit: 2500, monthlyLimit: 12000, primary: false },
    { code: "EUR", name: "Euro Wallet", amount: 1890, frozen: false, dailyLimit: 2200, monthlyLimit: 10000, primary: false },
    { code: "BTC", name: "Crypto Vault", amount: 0.19, frozen: true, dailyLimit: 0.08, monthlyLimit: 0.3, primary: false }
  ],
  rates: { NGN: 1, USD: 1540, EUR: 1665, BTC: 108000000 },
  transactions: [
    { id: "TX-1001", type: "incoming", title: "Payroll", category: "Income", note: "April salary", currency: "NGN", amount: 450000, date: "2026-04-20", status: "paid", channel: "Bank transfer" },
    { id: "TX-1002", type: "outgoing", title: "Apple Services", category: "Subscriptions", note: "Cloud bundle", currency: "NGN", amount: 23500, date: "2026-04-21", status: "paid", channel: "Card" },
    { id: "TX-1003", type: "outgoing", title: "Rent Smart Vault", category: "Savings", note: "Auto-save rule", currency: "NGN", amount: 85000, date: "2026-04-22", status: "paid", channel: "Vault" },
    { id: "TX-1004", type: "incoming", title: "USD Wallet Top-up", category: "Funding", note: "Card deposit", currency: "USD", amount: 500, date: "2026-04-22", status: "paid", channel: "Card deposit" },
    { id: "TX-1005", type: "outgoing", title: "Kemi Ojo", category: "Transfer", note: "Project split", currency: "NGN", amount: 18000, date: "2026-04-23", status: "paid", channel: "Wallet transfer" }
  ],
  requests: [
    { id: "RQ-2301", from: "Velora Studio", amount: 95000, currency: "NGN", expires: "24h", status: "pending", link: "velorapay.app/r/2301" },
    { id: "RQ-2302", from: "US Client", amount: 150, currency: "USD", expires: "Expired", status: "expired", link: "velorapay.app/r/2302" },
    { id: "RQ-2303", from: "Friends Pool", amount: 47000, currency: "NGN", expires: "12h", status: "paid", link: "velorapay.app/r/2303" }
  ],
  savingsGoals: [
    { id: "SV-1", title: "Emergency Fund", target: 900000, saved: 540000, autoRule: "10% of all income", currency: "NGN" },
    { id: "SV-2", title: "New Laptop", target: 1400000, saved: 720000, autoRule: "Round-up to nearest 1000", currency: "NGN" },
    { id: "SV-3", title: "Summer Travel", target: 2500, saved: 680, autoRule: "Save every Friday", currency: "USD" }
  ],
  notifications: [
    { id: "NT-1", title: "Payment received", body: "Payroll landed in your NGN wallet.", tag: "Income", time: "2h ago" },
    { id: "NT-2", title: "Security login alert", body: "MacBook Pro signed in from Lagos.", tag: "Security", time: "5h ago" },
    { id: "NT-3", title: "Savings milestone", body: "Emergency Fund reached 60% progress.", tag: "Savings", time: "1d ago" },
    { id: "NT-4", title: "Insight update", body: "Subscriptions are 18% higher this month.", tag: "Insight", time: "1d ago" }
  ],
  devices: [
    { name: "MacBook Pro", location: "Lagos, Nigeria", status: "active", lastSeen: "Now" },
    { name: "iPhone 15", location: "Lagos, Nigeria", status: "active", lastSeen: "12m ago" },
    { name: "Windows Edge", location: "London, UK", status: "blocked", lastSeen: "2d ago" }
  ]
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const fresh = clone(DEFAULT_STATE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
  try {
    const parsed = JSON.parse(raw);
    return { ...clone(DEFAULT_STATE), ...parsed };
  } catch (error) {
    const fresh = clone(DEFAULT_STATE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatMoney(currency, value) {
  const locales = { NGN: "en-NG", USD: "en-US", EUR: "de-DE" };
  if (currency === "BTC") return `${value.toFixed(4)} BTC`;
  return new Intl.NumberFormat(locales[currency] || "en-US", {
    style: "currency",
    currency
  }).format(value);
}

function toNGN(currency, amount, state) {
  return amount * (state.rates[currency] || 1);
}

function computeTotals(state) {
  const totalNGN = state.wallets.reduce((sum, wallet) => sum + toNGN(wallet.code, wallet.amount, state), 0);
  const income = state.transactions.filter((item) => item.type === "incoming").reduce((sum, item) => sum + toNGN(item.currency, item.amount, state), 0);
  const outgoing = state.transactions.filter((item) => item.type === "outgoing").reduce((sum, item) => sum + toNGN(item.currency, item.amount, state), 0);
  return { totalNGN, income, outgoing };
}

function getWallet(state, code) {
  return state.wallets.find((wallet) => wallet.code === code);
}

function toast(title, body) {
  const existing = document.querySelector(".floating-toast");
  if (existing) existing.remove();
  const element = document.createElement("div");
  element.className = "floating-toast";
  element.innerHTML = `<div class="toast-title">${title}</div><div class="toast-body">${body}</div>`;
  document.body.appendChild(element);
  setTimeout(() => element.remove(), 3200);
}

function setupDrawer() {
  const button = document.querySelector("[data-drawer-toggle]");
  const drawer = document.getElementById("mobileDrawer");
  if (!button || !drawer) return;
  button.addEventListener("click", () => {
    button.classList.toggle("is-open");
    drawer.classList.toggle("open");
  });
}

function setAvatar(state) {
  const avatar = document.getElementById("userAvatar");
  if (avatar) avatar.textContent = state.user.initials;
}

function createTopbar(pageKey) {
  return `
    <div class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark"><span>VP</span></span>
          <span>VELORA PAY</span>
        </a>
        <div class="nav-links">
          ${LANDING_LINKS.map((item) => `<a class="nav-link ${item.href.includes(pageKey) ? "active" : ""}" href="${item.href}">${item.label}</a>`).join("")}
        </div>
        <button class="menu-button" type="button" data-drawer-toggle aria-label="Open menu">
          <span class="hamburger"></span>
        </button>
      </div>
    </div>
    <div class="drawer" id="mobileDrawer">
      ${LANDING_LINKS.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
      <a href="dashboard.html">Open App</a>
    </div>
  `;
}

function createAppShell(pageKey, title, subtitle, actions = "") {
  return `
    <div class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark"><span>VP</span></span>
          <span>VELORA PAY</span>
        </a>
        <div class="nav-links">
          <a class="nav-link ${pageKey === "dashboard" ? "active" : ""}" href="dashboard.html">Platform</a>
          <a class="nav-link" href="wallet.html">Wallets</a>
          <a class="nav-link" href="analytics.html">Insights</a>
          <a class="nav-link" href="auth.html">Account</a>
        </div>
        <button class="menu-button" type="button" data-drawer-toggle aria-label="Open menu">
          <span class="hamburger"></span>
        </button>
      </div>
    </div>
    <div class="drawer" id="mobileDrawer">
      ${NAV_ITEMS.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
    </div>
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="brand-mark"><span>VP</span></span>
          <span>Control Center</span>
        </div>
        <div class="sidebar-group">
          ${NAV_ITEMS.map((item) => `
            <a class="sidebar-link ${item.key === pageKey ? "active" : ""}" href="${item.href}">
              <span>${item.icon} ${item.label}</span>
              <span class="meta">›</span>
            </a>
          `).join("")}
        </div>
      </aside>
      <main class="content">
        <section class="page-header glass">
          <div>
            <p class="muted">${subtitle}</p>
            <h1>${title}</h1>
          </div>
          <div class="meta-row">
            ${actions}
            <div class="avatar" id="userAvatar">VP</div>
          </div>
        </section>
        <div id="pageContent"></div>
      </main>
    </div>
    <nav class="bottom-nav">
      ${NAV_ITEMS.slice(0, 5).map((item) => `
        <a class="bottom-link ${item.key === pageKey ? "active" : ""}" href="${item.href}">
          <span>${item.icon}</span>
          <span>${item.label.split(" ")[0]}</span>
        </a>
      `).join("")}
    </nav>
    <aside class="assistant-hub">
      <div class="assistant-trigger" tabindex="0" role="button" aria-label="Open Velora AI Assistant">
        <span class="muted">Velora AI Assistant</span>
        <strong>
          <span>Insight Engine</span>
          <span class="meta">Hover</span>
        </strong>
      </div>
      <div class="assistant-panel">
        <p class="muted">Velora AI Assistant</p>
        <h3>Insight Engine</h3>
        <div class="insight-bubble">You spent 12% more this week on subscriptions. A smart vault can offset that automatically.</div>
        <div class="insight-bubble">Unusual activity detected on your blocked London browser. Security Center is ready for review.</div>
        <div class="insight-bubble">Projected monthly savings opportunity: ${formatMoney("NGN", 15000)}.</div>
      </div>
    </aside>
  `;
}

function renderLanding() {
  document.body.innerHTML = `
    ${createTopbar("index")}
    <div class="landing-page">
      <div class="page-wrap">
        <section class="hero">
          <div class="hero-copy glass">
            <span class="eyebrow">Private banking speed. Command center calm.</span>
            <h1>Money moves faster when it moves smarter.</h1>
            <p>Velora Pay gives you full control of your digital finances in one seamless dashboard, with instant transfers, vault automation, AI insights, and global wallets built for modern life.</p>
            <div class="hero-actions">
              <a class="button pulse" href="auth.html">Get Started</a>
              <a class="button-ghost" href="dashboard.html">View Demo</a>
            </div>
            <div class="hero-metrics">
              <div class="metric-box"><span class="muted">Transfer speed</span><strong>0.8s</strong></div>
              <div class="metric-box"><span class="muted">Wallet coverage</span><strong>38 currencies</strong></div>
              <div class="metric-box"><span class="muted">Smart savings</span><strong>Always on</strong></div>
            </div>
          </div>
          <div class="hero-preview preview-shell">
            <div class="preview-ui">
              <div class="preview-sidebar">
                <div class="sidebar-dot"></div>
                <div class="sidebar-dot"></div>
                <div class="sidebar-dot"></div>
                <div class="sidebar-dot"></div>
              </div>
              <div class="preview-main">
                <div class="mini-balance">
                  <p class="muted">Total balance</p>
                  <div class="money">${formatMoney("NGN", 1859400)}</div>
                  <div class="pill-row">
                    <span class="chip active">Send</span>
                    <span class="chip">Receive</span>
                    <span class="chip">Convert</span>
                  </div>
                </div>
                <div class="mini-grid">
                  <div class="mini-card"></div>
                  <div class="mini-card"></div>
                  <div class="mini-card"></div>
                  <div class="mini-card"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section class="section" id="features">
          <div class="section-header">
            <div><p class="muted">Core platform</p><h2>Luxury fintech tools, built for motion</h2></div>
          </div>
          <div class="cards-grid">
            ${[
              ["Instant Transfers", "Send and receive money in seconds with crisp status feedback and wallet-aware routing.", "⚡"],
              ["Smart Savings Vault", "Automate goals with round-ups, percentage rules, and progress-focused vaults.", "🧠"],
              ["AI Spending Insights", "See trend changes, alerts, and monthly opportunities from a glowing insight engine.", "📊"],
              ["Global Currency Support", "Swap between NGN, USD, EUR, and crypto-inspired balances in one place.", "🌍"]
            ].map(([title, body, icon]) => `
              <article class="feature-card glass">
                <div class="feature-icon">${icon}</div>
                <h3>${title}</h3>
                <p class="muted">${body}</p>
              </article>
            `).join("")}
          </div>
        </section>
        <section class="section" id="platform">
          <div class="section-header">
            <div><p class="muted">Platform map</p><h2>Everything included in the Velora experience</h2></div>
          </div>
          <div class="cards-grid">
            ${["Dashboard", "Wallet Details", "Send Money", "Request Money", "Transactions", "Analytics", "Smart Savings", "Notifications", "Security Center", "Currency Converter", "Profile", "Settings"].map((item) => `
              <div class="card">
                <p class="muted">${item}</p>
                <h3>${item}</h3>
                <p class="muted">Premium mobile-ready layouts with connected state and polished micro-interactions.</p>
              </div>
            `).join("")}
          </div>
        </section>
        <section class="section" id="testimonials">
          <div class="section-header">
            <div><p class="muted">Loved by fast-moving teams</p><h2>Startup-style testimonials</h2></div>
          </div>
          <div class="testimonials">
            ${[
              ["Nora, founder", "Velora Pay feels like the product our finance stack has been waiting for."],
              ["Tobi, growth lead", "The insight engine alone makes this feel like a funded fintech, not a demo."],
              ["Zuri, product designer", "It has the clarity of private banking with the speed of a modern command center."]
            ].map(([name, quote]) => `
              <article class="testimonial-card glass">
                <h3>${name}</h3>
                <p class="muted">${quote}</p>
              </article>
            `).join("")}
          </div>
        </section>
      </div>
      <footer class="footer">
        <div class="page-wrap footer-inner">
          <span>Velora Pay demo platform</span>
          <div class="nav-links">
            <a href="auth.html">App Store</a>
            <a href="dashboard.html">Live Demo</a>
            <a href="profile.html">Profile</a>
          </div>
        </div>
      </footer>
    </div>
  `;
  setupDrawer();
}

function renderAuth(state) {
  document.body.innerHTML = `
    <div class="auth-shell">
      <div class="auth-layout">
        <section class="auth-side">
          <span class="eyebrow">Secure onboarding flow</span>
          <h1>Step into your private finance command center.</h1>
          <p class="muted">Open wallets, move money instantly, and track every signal from one futuristic dashboard built for confidence.</p>
          <div class="list" style="margin-top: 24px;">
            <div class="list-item"><span>Instant wallet setup</span><span class="tag good">Ready</span></div>
            <div class="list-item"><span>Device trust and 2FA</span><span class="tag good">Enabled</span></div>
            <div class="list-item"><span>AI insight engine</span><span class="tag warn">Demo mode</span></div>
          </div>
        </section>
        <section class="auth-card">
          <div class="brand" style="margin-bottom:18px;">
            <span class="brand-mark"><span>VP</span></span>
            <span>VELORA PAY</span>
          </div>
          <div class="auth-toggle">
            <button class="${state.auth.mode === "login" ? "button" : "button-ghost"}" id="loginToggle" type="button">Login</button>
            <button class="${state.auth.mode === "register" ? "button" : "button-ghost"}" id="registerToggle" type="button">Register</button>
          </div>
          <h1>${state.auth.mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p class="muted">${state.auth.mode === "login" ? "Sign in to continue managing your wallets." : "Build your digital wallet and unlock instant finance tools."}</p>
          <form id="authForm" class="form-grid" style="margin-top: 22px;">
            ${state.auth.mode === "register" ? `<div class="field full"><label>Full name</label><input type="text" name="name" placeholder="Ada Velora" required /></div>` : ""}
            <div class="field full"><label>Email address</label><input type="email" name="email" value="${state.user.email}" required /></div>
            <div class="field full"><label>Password</label><input type="password" name="password" placeholder="••••••••" required /></div>
            <div class="field full" style="display:flex; justify-content:space-between; align-items:center;">
              <label style="display:flex; gap:10px; align-items:center;"><input type="checkbox" name="remember" ${state.settings.rememberDevice ? "checked" : ""}/> Remember device</label>
              <button class="button-ghost" id="forgotButton" type="button">Forgot password?</button>
            </div>
            <div class="field full"><button class="button pulse" type="submit">${state.auth.mode === "login" ? "Enter Velora Pay" : "Create account"}</button></div>
          </form>
          <div class="social-row" style="margin-top:16px;">
            <button class="button-ghost" type="button">Continue with Google</button>
            <button class="button-ghost" type="button">Continue with Apple</button>
          </div>
          <p class="inline-note" style="margin-top:18px;">This auth flow uses local storage simulation for portfolio-friendly demos.</p>
        </section>
      </div>
    </div>
  `;

  document.getElementById("loginToggle").addEventListener("click", () => {
    state.auth.mode = "login";
    saveState(state);
    renderAuth(state);
  });
  document.getElementById("registerToggle").addEventListener("click", () => {
    state.auth.mode = "register";
    saveState(state);
    renderAuth(state);
  });
  document.getElementById("forgotButton").addEventListener("click", () => {
    toast("Password reset", "Demo reset link sent to your email address.");
  });
  document.getElementById("authForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.auth.loggedIn = true;
    state.settings.rememberDevice = Boolean(form.get("remember"));
    if (form.get("name")) {
      state.user.name = String(form.get("name"));
      state.user.initials = state.user.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    }
    state.user.email = String(form.get("email"));
    saveState(state);
    toast("Access granted", "Opening your Velora Pay dashboard.");
    setTimeout(() => { window.location.href = "dashboard.html"; }, 700);
  });
}

function renderStats(state) {
  const totals = computeTotals(state);
  return `
    <div class="stats-grid">
      <article class="card balance-card">
        <p class="muted">Total balance</p>
        <div class="money">${formatMoney("NGN", totals.totalNGN)}</div>
        <div class="pill-row">${state.wallets.map((wallet) => `<span class="chip ${wallet.primary ? "active" : ""}">${wallet.code}</span>`).join("")}</div>
      </article>
      <article class="card"><p class="muted">Monthly inflow</p><div class="money">${formatMoney("NGN", totals.income)}</div><span class="tag good">+8.4%</span></article>
      <article class="card"><p class="muted">Monthly outflow</p><div class="money">${formatMoney("NGN", totals.outgoing)}</div><span class="tag bad">Subscriptions +18%</span></article>
      <article class="card"><p class="muted">Live alerts</p><div class="money">${state.notifications.length}</div><span class="tag warn">1 risk signal</span></article>
    </div>
  `;
}

function transactionItem(item) {
  return `
    <div class="list-item">
      <div class="list-item-left">
        <div class="feed-icon">${item.type === "incoming" ? "↘" : "↗"}</div>
        <div>
          <strong>${item.title}</strong>
          <div class="meta">${item.category} • ${item.date}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <strong class="${item.type === "incoming" ? "tag good" : "tag bad"}">${item.type === "incoming" ? "+" : "-"} ${formatMoney(item.currency, item.amount)}</strong>
        <div class="meta">${item.channel}</div>
      </div>
    </div>
  `;
}

function renderDashboard(state) {
  document.body.innerHTML = createAppShell("dashboard", "Finance command center", "Dashboard overview", `<a class="button" href="send.html">Send Money</a>`);
  document.getElementById("pageContent").innerHTML = `
    ${renderStats(state)}
    <section class="grid-2">
      <article class="chart-card">
        <div class="section-header"><div><p class="muted">Quick actions</p><h2>Move funds instantly</h2></div></div>
        <div class="quick-actions">
          <a class="action-button" href="send.html">Send</a>
          <a class="action-button" href="request.html">Receive</a>
          <a class="action-button" href="converter.html">Convert</a>
          <a class="action-button" href="savings.html">Save</a>
        </div>
        <div id="dashboardLoader" style="margin-top:22px;">
          <div class="skeleton" style="height: 54px; margin-bottom: 12px;"></div>
          <div class="skeleton" style="height: 54px; margin-bottom: 12px;"></div>
          <div class="skeleton" style="height: 54px;"></div>
        </div>
        <div id="dashboardFeed" class="list hidden" style="margin-top:22px;">${state.transactions.slice(0, 4).map(transactionItem).join("")}</div>
      </article>
      <article class="chart-card">
        <div class="section-header">
          <div><p class="muted">Spending trends</p><h2>Weekly vs monthly</h2></div>
          <div class="pill-row"><span class="chip active">Weekly</span><span class="chip">Monthly</span></div>
        </div>
        <div class="chart">
          ${[48, 62, 41, 74, 58, 84, 66].map((height, index) => `<div class="bar" style="height:${height}%"><span>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</span></div>`).join("")}
        </div>
      </article>
    </section>
    <section class="grid-2">
      <article class="card">
        <p class="muted">Wallet selector</p>
        <h2>Active balances</h2>
        <div class="list" style="margin-top:18px;">
          ${state.wallets.map((wallet) => `
            <div class="list-item">
              <div><strong>${wallet.name}</strong><div class="meta">${wallet.primary ? "Primary wallet" : "Secondary wallet"} ${wallet.frozen ? "• Frozen" : ""}</div></div>
              <strong>${formatMoney(wallet.code, wallet.amount)}</strong>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="card">
        <p class="muted">Insight engine</p>
        <h2>AI highlights</h2>
        <div class="insight-bubble">You spent 18% more on subscriptions this month.</div>
        <div class="insight-bubble">Recommended saving goal: ${formatMoney("NGN", 500000)} per month.</div>
        <div class="insight-bubble">Your NGN wallet has room for one more transfer before reaching the daily cap threshold.</div>
      </article>
    </section>
  `;
  setAvatar(state);
  setupDrawer();
  setTimeout(() => {
    document.getElementById("dashboardLoader")?.classList.add("hidden");
    document.getElementById("dashboardFeed")?.classList.remove("hidden");
  }, 900);
}

function renderWallet(state) {
  document.body.innerHTML = createAppShell("wallet", "Wallet command center", "Wallet details", `<a class="button-secondary" href="converter.html">Convert</a>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="wallet-grid grid-2">
      <article class="card">
        <p class="muted">Wallet breakdown</p>
        <h2>Multi-currency balances</h2>
        <div class="list" style="margin-top:18px;">
          ${state.wallets.map((wallet) => `
            <div class="list-item">
              <div><strong>${wallet.name}</strong><div class="meta">${wallet.code} • Daily cap ${formatMoney(wallet.code, wallet.dailyLimit)}</div></div>
              <div style="text-align:right;"><strong>${formatMoney(wallet.code, wallet.amount)}</strong><div class="meta">${wallet.primary ? "Primary" : "Secondary"} ${wallet.frozen ? "• Frozen" : ""}</div></div>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="card">
        <p class="muted">Wallet controls</p>
        <h2>Primary and freeze settings</h2>
        <form id="walletControls" class="form-grid" style="margin-top:18px;">
          <div class="field"><label>Primary wallet</label><select name="primaryWallet">${state.wallets.map((wallet) => `<option value="${wallet.code}" ${wallet.primary ? "selected" : ""}>${wallet.code} - ${wallet.name}</option>`).join("")}</select></div>
          <div class="field">
            <label>Freeze / unfreeze BTC wallet</label>
            <label style="display:flex; align-items:center; gap:12px; padding-top:6px;">
              <input class="toggle" type="checkbox" name="btcFrozen" ${getWallet(state, "BTC").frozen ? "checked" : ""}/>
              <span>${getWallet(state, "BTC").frozen ? "Frozen" : "Live"}</span>
            </label>
          </div>
          <div class="field full"><button class="button" type="submit">Update wallet controls</button></div>
        </form>
        <div class="chips"><span class="chip active">Bank transfer</span><span class="chip">Card deposit</span><span class="chip">Crypto top-up</span></div>
      </article>
    </section>
    <section class="grid-2">
      <article class="card">
        <p class="muted">Funding options</p>
        <h2>How to top up</h2>
        <div class="list">
          <div class="list-item"><span>Local bank transfer</span><span class="tag good">Instant</span></div>
          <div class="list-item"><span>Card deposit</span><span class="tag warn">2.1% fee</span></div>
          <div class="list-item"><span>Crypto bridge top-up</span><span class="tag">Concept</span></div>
        </div>
      </article>
      <article class="card">
        <p class="muted">Wallet limits</p>
        <h2>Caps and status</h2>
        <div class="list">
          ${state.wallets.map((wallet) => `
            <div class="list-item">
              <div><strong>${wallet.code}</strong><div class="meta">Monthly cap ${formatMoney(wallet.code, wallet.monthlyLimit)}</div></div>
              <span class="status ${wallet.frozen ? "blocked" : "active"}">${wallet.frozen ? "Frozen" : "Active"}</span>
            </div>
          `).join("")}
        </div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  document.getElementById("walletControls").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const primaryWallet = String(form.get("primaryWallet"));
    state.wallets = state.wallets.map((wallet) => ({ ...wallet, primary: wallet.code === primaryWallet }));
    state.settings.primaryWallet = primaryWallet;
    const btc = getWallet(state, "BTC");
    if (btc) btc.frozen = Boolean(form.get("btcFrozen"));
    saveState(state);
    toast("Wallet updated", "Your primary and freeze settings are now synced.");
    renderWallet(state);
  });
}

function addTransaction(state, transaction) {
  state.transactions.unshift(transaction);
  const wallet = getWallet(state, transaction.currency);
  if (wallet) wallet.amount += transaction.type === "incoming" ? transaction.amount : -transaction.amount;
  state.notifications.unshift({
    id: `NT-${Date.now()}`,
    title: transaction.type === "incoming" ? "Payment received" : "Transfer completed",
    body: transaction.type === "incoming" ? `${transaction.title} settled into your ${transaction.currency} wallet.` : `${transaction.title} was sent successfully.`,
    tag: transaction.type === "incoming" ? "Income" : "Transfer",
    time: "Just now"
  });
  const smartGoal = state.savingsGoals[0];
  if (smartGoal && transaction.type === "incoming" && transaction.currency === smartGoal.currency) {
    const saveAmount = transaction.amount * 0.1;
    smartGoal.saved = Math.min(smartGoal.target, smartGoal.saved + saveAmount);
  }
}

function renderSend(state) {
  document.body.innerHTML = createAppShell("send", "Instant transfer rail", "Transfer money", `<a class="button-ghost" href="request.html">Request Instead</a>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="transfer-grid grid-2">
      <article class="card">
        <p class="muted">Transfer funds</p>
        <h2>Send now</h2>
        <form id="sendForm" class="form-grid" style="margin-top:18px;">
          <div class="field"><label>Recipient</label><input type="text" name="recipient" placeholder="email or wallet ID" required /></div>
          <div class="field"><label>Amount</label><input type="number" name="amount" placeholder="25000" min="1" required /></div>
          <div class="field"><label>Currency</label><select name="currency">${state.wallets.map((wallet) => `<option value="${wallet.code}">${wallet.code}</option>`).join("")}</select></div>
          <div class="field"><label>Channel note</label><input type="text" name="title" placeholder="Kemi Ojo" required /></div>
          <div class="field full"><label>Transaction note</label><textarea name="note" placeholder="Project split or invoice note"></textarea></div>
          <div class="field full"><button class="button pulse" type="submit">Send Now</button></div>
        </form>
      </article>
      <article class="card">
        <p class="muted">Success state</p>
        <h2>Transfer animation preview</h2>
        <div style="display:grid; gap:16px; margin-top:18px;">
          <div class="feature-icon pulse">✓</div>
          <div class="insight-bubble">Subtle confetti micro-animation appears after a successful transfer.</div>
          <div id="sendSuccess" class="hidden"><div class="insight-bubble">Transfer sent. Wallet balances and feed updated everywhere instantly.</div></div>
          <div class="list">${state.transactions.slice(0, 3).map(transactionItem).join("")}</div>
        </div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  document.getElementById("sendForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const currency = String(form.get("currency"));
    const amount = Number(form.get("amount"));
    const wallet = getWallet(state, currency);
    if (!wallet || wallet.amount < amount) {
      toast("Transfer blocked", "Insufficient balance in the selected wallet.");
      return;
    }
    addTransaction(state, {
      id: `TX-${Date.now()}`,
      type: "outgoing",
      title: String(form.get("title")),
      category: "Transfer",
      note: String(form.get("note")),
      currency,
      amount,
      date: new Date().toISOString().slice(0, 10),
      status: "paid",
      channel: `To ${String(form.get("recipient"))}`
    });
    saveState(state);
    document.getElementById("sendSuccess").classList.remove("hidden");
    toast("Transfer successful", `${formatMoney(currency, amount)} sent instantly.`);
    setTimeout(() => renderSend(state), 700);
  });
}

function generateQR() {
  const qr = document.getElementById("qrGrid");
  if (!qr) return;
  qr.innerHTML = "";
  for (let index = 0; index < 100; index += 1) {
    const cell = document.createElement("span");
    if ((index * 7 + 3) % 5 < 2 || [0, 1, 2, 10, 20, 22, 88, 97].includes(index)) cell.classList.add("dark");
    qr.appendChild(cell);
  }
}

function renderRequest(state) {
  document.body.innerHTML = createAppShell("request", "Inbound payment flows", "Request money", `<a class="button-ghost" href="send.html">Switch to Send</a>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="request-grid grid-2">
      <article class="card">
        <p class="muted">Create request</p>
        <h2>Generate payment link</h2>
        <form id="requestForm" class="form-grid" style="margin-top:18px;">
          <div class="field"><label>Request from</label><input type="text" name="from" placeholder="Client or friend name" required /></div>
          <div class="field"><label>Amount</label><input type="number" name="amount" placeholder="50000" required /></div>
          <div class="field"><label>Currency</label><select name="currency"><option>NGN</option><option>USD</option><option>EUR</option></select></div>
          <div class="field"><label>Expiry</label><select name="expires"><option>24h</option><option>12h</option><option>48h</option></select></div>
          <div class="field full"><button class="button" type="submit">Generate request</button></div>
        </form>
      </article>
      <article class="card">
        <p class="muted">QR request</p>
        <h2>Shareable code</h2>
        <div class="qr-grid" id="qrGrid"></div>
        <div class="insight-bubble">Every request gets a mock link, status tracker, and QR pattern for a realistic mobile payment flow.</div>
      </article>
    </section>
    <section class="table-card">
      <div class="section-header"><div><p class="muted">Status tracking</p><h2>Request history</h2></div></div>
      <div class="table">
        <div class="table-head"><span>From</span><span>Amount</span><span>Expires</span><span>Status</span><span>Link</span></div>
        ${state.requests.map((request) => `
          <div class="table-row">
            <span>${request.from}</span>
            <span>${formatMoney(request.currency, request.amount)}</span>
            <span>${request.expires}</span>
            <span class="status ${request.status}">${request.status}</span>
            <span>${request.id}</span>
          </div>
        `).join("")}
      </div>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  generateQR();
  document.getElementById("requestForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const request = {
      id: `RQ-${Date.now()}`,
      from: String(form.get("from")),
      amount: Number(form.get("amount")),
      currency: String(form.get("currency")),
      expires: String(form.get("expires")),
      status: "pending",
      link: `velorapay.app/r/${Date.now()}`
    };
    state.requests.unshift(request);
    state.notifications.unshift({
      id: `NT-${Date.now()}`,
      title: "Request link created",
      body: `${request.from} can now pay ${formatMoney(request.currency, request.amount)} via shared link.`,
      tag: "Request",
      time: "Just now"
    });
    saveState(state);
    toast("Request created", `Link ${request.id} is ready to share.`);
    renderRequest(state);
  });
}

function renderTransactions(state) {
  document.body.innerHTML = createAppShell("transactions", "Expanded transaction ledger", "Transactions", `<button class="button-ghost" id="exportCsv" type="button">Export CSV</button>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="history-grid grid-2">
      <article class="card">
        <p class="muted">Filters</p>
        <h2>Search and refine</h2>
        <div class="form-grid" style="margin-top:18px;">
          <div class="field"><label>Search</label><input id="searchTransaction" type="text" placeholder="Search title or category" /></div>
          <div class="field"><label>Direction</label><select id="filterType"><option value="all">All</option><option value="incoming">Incoming</option><option value="outgoing">Outgoing</option></select></div>
          <div class="field"><label>Category</label><select id="filterCategory"><option value="all">All</option><option>Income</option><option>Transfer</option><option>Subscriptions</option><option>Savings</option><option>Funding</option></select></div>
          <div class="field"><label>Date range</label><input id="filterDate" type="date" /></div>
        </div>
      </article>
      <article class="card">
        <p class="muted">Export options</p>
        <h2>Download-ready data</h2>
        <div class="chips" style="margin-top:18px;"><span class="chip active">CSV download</span><span class="chip">PDF concept</span><span class="chip">Search-enabled</span></div>
        <div class="insight-bubble">Every transaction update instantly reflects across dashboard, analytics, and savings progress.</div>
      </article>
    </section>
    <section class="table-card">
      <div class="section-header"><div><p class="muted">Full history</p><h2>All transaction activity</h2></div></div>
      <div class="table">
        <div class="table-head"><span>Title</span><span>Amount</span><span>Date</span><span>Status</span><span>Category</span></div>
        <div id="transactionRows"></div>
      </div>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  const renderRows = () => {
    const search = document.getElementById("searchTransaction").value.toLowerCase();
    const type = document.getElementById("filterType").value;
    const category = document.getElementById("filterCategory").value;
    const date = document.getElementById("filterDate").value;
    const filtered = state.transactions.filter((item) => {
      const matchesSearch = !search || `${item.title} ${item.category}`.toLowerCase().includes(search);
      const matchesType = type === "all" || item.type === type;
      const matchesCategory = category === "all" || item.category === category;
      const matchesDate = !date || item.date >= date;
      return matchesSearch && matchesType && matchesCategory && matchesDate;
    });
    document.getElementById("transactionRows").innerHTML = filtered.map((item) => `
      <div class="table-row">
        <span>${item.title}</span>
        <span>${item.type === "incoming" ? "+" : "-"} ${formatMoney(item.currency, item.amount)}</span>
        <span>${item.date}</span>
        <span class="status ${item.status}">${item.status}</span>
        <span>${item.category}</span>
      </div>
    `).join("");
  };
  ["searchTransaction", "filterType", "filterCategory", "filterDate"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderRows);
    document.getElementById(id).addEventListener("change", renderRows);
  });
  document.getElementById("exportCsv").addEventListener("click", () => {
    const lines = ["id,title,type,currency,amount,date,status,category"];
    state.transactions.forEach((item) => lines.push([item.id, item.title, item.type, item.currency, item.amount, item.date, item.status, item.category].join(",")));
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "velora-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast("CSV exported", "Transaction history download started.");
  });
  renderRows();
}

function renderLineChart() {
  const container = document.getElementById("lineChart");
  if (!container) return;
  container.innerHTML = `
    <svg viewBox="0 0 420 220" aria-label="Monthly cash flow">
      <defs>
        <linearGradient id="flowLine" x1="0%" x2="100%">
          <stop offset="0%" stop-color="#00f5ff" />
          <stop offset="100%" stop-color="#7c4dff" />
        </linearGradient>
      </defs>
      <path d="M20 160 C70 110, 90 130, 130 92 S220 40, 270 86 S350 110, 400 52" fill="none" stroke="url(#flowLine)" stroke-width="6" stroke-linecap="round"/>
      <path d="M20 160 C70 110, 90 130, 130 92 S220 40, 270 86 S350 110, 400 52 L400 220 L20 220 Z" fill="rgba(0,245,255,0.08)"/>
      ${[20, 130, 210, 300, 400].map((x, index) => `<circle cx="${x}" cy="${[160, 92, 48, 86, 52][index]}" r="6" fill="#0b1330" stroke="#00f5ff" stroke-width="3"/>`).join("")}
    </svg>
  `;
}

function renderDonutChart() {
  const container = document.getElementById("donutChart");
  if (!container) return;
  container.innerHTML = `
    <svg viewBox="0 0 220 220" aria-label="Spending categories">
      <circle cx="110" cy="110" r="70" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="26"/>
      <circle cx="110" cy="110" r="70" fill="none" stroke="#00f5ff" stroke-width="26" stroke-dasharray="154 440" stroke-linecap="round" transform="rotate(-90 110 110)"/>
      <circle cx="110" cy="110" r="70" fill="none" stroke="#7c4dff" stroke-width="26" stroke-dasharray="98 440" stroke-dashoffset="-164" stroke-linecap="round" transform="rotate(-90 110 110)"/>
      <circle cx="110" cy="110" r="70" fill="none" stroke="#2df5bf" stroke-width="26" stroke-dasharray="70 440" stroke-dashoffset="-270" stroke-linecap="round" transform="rotate(-90 110 110)"/>
      <circle cx="110" cy="110" r="70" fill="none" stroke="#ffd166" stroke-width="26" stroke-dasharray="52 440" stroke-dashoffset="-346" stroke-linecap="round" transform="rotate(-90 110 110)"/>
      <text x="110" y="104" text-anchor="middle" fill="#f6f8ff" font-size="18" font-family="Poppins">April</text>
      <text x="110" y="128" text-anchor="middle" fill="#97a3c9" font-size="14" font-family="Poppins">Spending Mix</text>
    </svg>
  `;
}

function renderAnalytics(state) {
  document.body.innerHTML = createAppShell("analytics", "Financial intelligence layer", "Analytics", `<a class="button-secondary" href="savings.html">Open Vaults</a>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="analytics-grid grid-2">
      <article class="chart-card">
        <p class="muted">Monthly cash flow</p>
        <h2>Line graph</h2>
        <div class="line-chart" id="lineChart"></div>
      </article>
      <article class="chart-card">
        <p class="muted">Spending categories</p>
        <h2>Pie breakdown</h2>
        <div class="donut-chart" id="donutChart"></div>
        <div class="legend">
          <span><i style="background:#00f5ff;"></i> Essentials</span>
          <span><i style="background:#7c4dff;"></i> Lifestyle</span>
          <span><i style="background:#2df5bf;"></i> Savings</span>
          <span><i style="background:#ffd166;"></i> Subscriptions</span>
        </div>
      </article>
    </section>
    <section class="grid-2">
      <article class="insight-card">
        <p class="muted">Insight panel</p>
        <h2>Velora recommendations</h2>
        <div class="insight-bubble">You spent 18% more on subscriptions this month.</div>
        <div class="insight-bubble">Recommended saving goal: ${formatMoney("NGN", 500000)} per month.</div>
        <div class="insight-bubble">Cash flow remains healthy with a 2.4x inflow to outflow ratio.</div>
      </article>
      <article class="insight-card">
        <p class="muted">Risk alerts</p>
        <h2>Behavior watch</h2>
        <div class="list">
          <div class="list-item"><span>Unusual browser sign-in</span><span class="tag bad">Flagged</span></div>
          <div class="list-item"><span>USD wallet nearing weekly transfer cadence</span><span class="tag warn">Monitor</span></div>
          <div class="list-item"><span>Emergency Fund vault is on pace</span><span class="tag good">Healthy</span></div>
        </div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  renderLineChart();
  renderDonutChart();
}

function renderSavings(state) {
  document.body.innerHTML = createAppShell("savings", "Automated smart vaults", "Smart savings", `<button class="button" type="button" id="addGoalButton">New Goal</button>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="savings-grid grid-2">
      ${state.savingsGoals.map((goal) => `
        <article class="card">
          <p class="muted">${goal.autoRule}</p>
          <h2>${goal.title}</h2>
          <div class="money" style="margin:12px 0;">${formatMoney(goal.currency, goal.saved)} / ${formatMoney(goal.currency, goal.target)}</div>
          <div class="progress"><span style="width:${Math.min(100, (goal.saved / goal.target) * 100)}%"></span></div>
          <p class="inline-note" style="margin-top:12px;">Progress updates live whenever new qualifying transactions are added.</p>
        </article>
      `).join("")}
    </section>
    <section class="grid-2">
      <article class="card">
        <p class="muted">Auto-save rules</p>
        <h2>Vault automation</h2>
        <div class="list">
          <div class="list-item"><span>Save 10% of every income</span><span class="tag good">Enabled</span></div>
          <div class="list-item"><span>Round-up savings</span><span class="tag good">Enabled</span></div>
          <div class="list-item"><span>Friday sweep</span><span class="tag warn">Preview</span></div>
        </div>
      </article>
      <article class="card">
        <p class="muted">Emotional attachment layer</p>
        <h2>Why users keep coming back</h2>
        <div class="insight-bubble">Vaults turn money management into progress you can feel, not just balances you check.</div>
        <div class="insight-bubble">Emergency Fund is currently your smartest protective move based on spend volatility.</div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  document.getElementById("addGoalButton").addEventListener("click", () => {
    state.savingsGoals.push({
      id: `SV-${Date.now()}`,
      title: "Rent Buffer",
      target: 300000,
      saved: 45000,
      autoRule: "Save every salary day",
      currency: "NGN"
    });
    saveState(state);
    toast("Goal created", "Rent Buffer vault added to your smart savings.");
    renderSavings(state);
  });
}

function renderNotifications(state) {
  document.body.innerHTML = createAppShell("notifications", "Live system alerts", "Notifications center");
  document.getElementById("pageContent").innerHTML = `
    <section class="notification-grid">
      ${state.notifications.map((item) => `
        <article class="notification-card">
          <div class="section-header">
            <div><p class="muted">${item.tag}</p><h2>${item.title}</h2></div>
            <span class="meta">${item.time}</span>
          </div>
          <p class="muted">${item.body}</p>
          <button class="button-ghost dismiss-button" data-id="${item.id}" type="button">Dismiss</button>
        </article>
      `).join("")}
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  document.querySelectorAll(".dismiss-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.notifications = state.notifications.filter((item) => item.id !== button.dataset.id);
      saveState(state);
      renderNotifications(state);
    });
  });
}

function renderSecurity(state) {
  document.body.innerHTML = createAppShell("security", "Bank-grade trust layer", "Security center", `<a class="button-ghost" href="settings.html">Security Settings</a>`);
  document.getElementById("pageContent").innerHTML = `
    <section class="security-grid grid-2">
      <article class="card">
        <p class="muted">2FA and PIN</p>
        <h2>Protection controls</h2>
        <div class="list">
          <div class="list-item"><span>Two-factor authentication</span><input class="toggle" id="twoFactorToggle" type="checkbox" ${state.settings.twoFactor ? "checked" : ""}/></div>
          <div class="list-item"><span>PIN reset flow</span><span class="tag">Ready</span></div>
          <div class="list-item"><span>Fraud detection explanation</span><span class="tag warn">AI layer</span></div>
        </div>
      </article>
      <article class="card">
        <p class="muted">Login history</p>
        <h2>Device management</h2>
        <div class="list">
          ${state.devices.map((device) => `
            <div class="list-item">
              <div><strong>${device.name}</strong><div class="meta">${device.location} • ${device.lastSeen}</div></div>
              <span class="status ${device.status}">${device.status}</span>
            </div>
          `).join("")}
        </div>
      </article>
    </section>
    <section class="card">
      <p class="muted">Trust message</p>
      <h2>How Velora protects the account</h2>
      <div class="insight-bubble">Behavior-based alerts flag unusual logins and route them into this center for action before wallet activity resumes.</div>
      <div class="insight-bubble">Security messaging matters in fintech. This page makes the demo feel realistic and bank-grade even with mock logic.</div>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  document.getElementById("twoFactorToggle").addEventListener("change", (event) => {
    state.settings.twoFactor = event.currentTarget.checked;
    saveState(state);
    toast("Security updated", `Two-factor authentication ${state.settings.twoFactor ? "enabled" : "disabled"}.`);
  });
}

function renderConverter(state) {
  document.body.innerHTML = createAppShell("converter", "Global rate bridge", "Currency converter");
  document.getElementById("pageContent").innerHTML = `
    <section class="grid-2">
      <article class="card">
        <p class="muted">Convert funds</p>
        <h2>Mock live rates</h2>
        <form id="converterForm" class="form-grid" style="margin-top:18px;">
          <div class="field"><label>Amount</label><input type="number" name="amount" value="100" min="0" step="0.01" required /></div>
          <div class="field"><label>From</label><select name="from">${Object.keys(state.rates).map((code) => `<option>${code}</option>`).join("")}</select></div>
          <div class="field"><label>To</label><select name="to">${Object.keys(state.rates).map((code) => `<option ${code === "USD" ? "selected" : ""}>${code}</option>`).join("")}</select></div>
          <div class="field" style="align-self:end;"><button class="button-ghost" type="button" id="swapCurrencies">Quick Swap</button></div>
          <div class="field full"><button class="button" type="submit">Convert Currency</button></div>
        </form>
      </article>
      <article class="card">
        <p class="muted">Result</p>
        <h2>Multi-currency comparison</h2>
        <div class="money" id="converterResult">${formatMoney("USD", 0.06)}</div>
        <div class="list" style="margin-top:18px;">${Object.entries(state.rates).map(([code, rate]) => `<div class="list-item"><span>${code}</span><span>${rate.toLocaleString()} NGN base</span></div>`).join("")}</div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  const form = document.getElementById("converterForm");
  const updateConversion = () => {
    const formData = new FormData(form);
    const amount = Number(formData.get("amount"));
    const from = String(formData.get("from"));
    const to = String(formData.get("to"));
    const ngnValue = amount * state.rates[from];
    const converted = ngnValue / state.rates[to];
    document.getElementById("converterResult").textContent = formatMoney(to, converted);
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateConversion();
    toast("Conversion ready", "Mock real-time rate applied.");
  });
  document.getElementById("swapCurrencies").addEventListener("click", () => {
    const fromSelect = form.querySelector("[name='from']");
    const toSelect = form.querySelector("[name='to']");
    const previous = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = previous;
    updateConversion();
  });
}

function renderProfile(state) {
  document.body.innerHTML = createAppShell("profile", "Identity and account tier", "Profile");
  document.getElementById("pageContent").innerHTML = `
    <section class="profile-grid grid-2">
      <article class="card">
        <p class="muted">User identity</p>
        <h2>${state.user.name}</h2>
        <div class="list" style="margin-top:18px;">
          <div class="list-item"><span>Email</span><strong>${state.user.email}</strong></div>
          <div class="list-item"><span>Phone</span><strong>${state.user.phone}</strong></div>
          <div class="list-item"><span>KYC status</span><span class="status active">${state.user.kyc}</span></div>
          <div class="list-item"><span>Account tier</span><span class="status active">${state.user.tier}</span></div>
        </div>
      </article>
      <article class="card">
        <p class="muted">Bank linking status</p>
        <h2>Connected profile</h2>
        <div class="insight-bubble">Avatar, KYC state, linked account visibility, and tier labels give the product a full fintech identity layer.</div>
        <div class="chips"><span class="chip active">Bank linked</span><span class="chip">Virtual card</span><span class="chip">Elite support</span></div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
}

function renderSettings(state) {
  document.body.innerHTML = createAppShell("settings", "Control preferences and linked services", "Settings");
  document.getElementById("pageContent").innerHTML = `
    <section class="settings-grid grid-2">
      <article class="card">
        <p class="muted">Preferences</p>
        <h2>Platform settings</h2>
        <div class="list">
          <div class="list-item"><span>Notifications</span><input class="toggle" id="notificationToggle" type="checkbox" ${state.settings.notifications ? "checked" : ""}/></div>
          <div class="list-item"><span>Remember device</span><input class="toggle" id="rememberToggle" type="checkbox" ${state.settings.rememberDevice ? "checked" : ""}/></div>
          <div class="list-item"><span>Dark theme</span><input class="toggle" id="themeToggle" type="checkbox" ${state.settings.darkMode ? "checked" : ""}/></div>
        </div>
      </article>
      <article class="card">
        <p class="muted">Linked accounts</p>
        <h2>Connections</h2>
        <div class="list">
          <div class="list-item"><span>Providus Bank</span><span class="tag good">Connected</span></div>
          <div class="list-item"><span>Virtual USD account</span><span class="tag good">Active</span></div>
          <div class="list-item"><span>Push alerts</span><span class="tag warn">Managed here</span></div>
        </div>
      </article>
    </section>
  `;
  setupDrawer();
  setAvatar(state);
  [["notificationToggle", "notifications"], ["rememberToggle", "rememberDevice"], ["themeToggle", "darkMode"]].forEach(([id, key]) => {
    document.getElementById(id).addEventListener("change", (event) => {
      state.settings[key] = event.currentTarget.checked;
      saveState(state);
      toast("Settings saved", `${key} updated successfully.`);
    });
  });
}

function route() {
  const page = document.body.dataset.page;
  const state = loadState();
  switch (page) {
    case "landing": renderLanding(); break;
    case "auth": renderAuth(state); break;
    case "dashboard": renderDashboard(state); break;
    case "wallet": renderWallet(state); break;
    case "send": renderSend(state); break;
    case "request": renderRequest(state); break;
    case "transactions": renderTransactions(state); break;
    case "analytics": renderAnalytics(state); break;
    case "savings": renderSavings(state); break;
    case "notifications": renderNotifications(state); break;
    case "security": renderSecurity(state); break;
    case "converter": renderConverter(state); break;
    case "profile": renderProfile(state); break;
    case "settings": renderSettings(state); break;
    default: renderLanding(); break;
  }
}

document.addEventListener("DOMContentLoaded", route);
