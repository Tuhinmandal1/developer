(() => {
  // Private contact endpoints (kept out of visible page text)
  const WA_TARGET = ["91", "92595", "76387"].join("");
  const MAIL_TARGET = ["tuhinmandal961", "gmail.com"].join("@");

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // Always enable the studio's interactive motion & hanging pendulums regardless of OS window-minimize flags
  const reduce = false;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = x => x * x * (3 - 2 * x);
  const setQ = (el, q) => { const v = q.toFixed(3); if (el._q !== v) { el._q = v; el.style.setProperty("--q", v); } };
  document.documentElement.classList.add("fx");

  const openWhatsApp = msg => {
    const text = msg || "Hi Tuhin, I visited your website and would like to discuss a project.";
    const url = `https://wa.me/${WA_TARGET}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /* ---------- theme switcher ---------- */
  const root = document.documentElement;
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("tm_theme"); } catch {}
  if (savedTheme === "dark" || savedTheme === "light") root.setAttribute("data-theme", savedTheme);
  const toggleTheme = () => {
    const sysDark = matchMedia("(prefers-color-scheme: dark)").matches;
    const curTheme = root.getAttribute("data-theme") || (sysDark ? "dark" : "light");
    const next = curTheme === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("tm_theme", next); } catch {}
  };

  /* ---------- click ripple ---------- */
  document.addEventListener("pointerdown", e => {
    if (reduce) return;
    const t = e.target.closest(".ripple-target");
    if (!t) return;
    const r = t.getBoundingClientRect();
    const w = document.createElement("span");
    const size = Math.max(r.width, r.height) * 0.9;
    w.className = "ripple-wave";
    w.style.width = w.style.height = size + "px";
    w.style.left = (e.clientX - r.left) + "px";
    w.style.top = (e.clientY - r.top) + "px";
    t.appendChild(w);
    w.addEventListener("animationend", () => w.remove(), { once: true });
  });

  /* ---------- services catalog (8 core offerings) ---------- */
  const SERVICES = [
    {
      id: "landing",
      cat: "web",
      catLabel: "Websites",
      name: "Landing page",
      selectVal: "Landing page (₹2,999)",
      price: "₹2,999",
      unit: "starting price",
      desc: "A high-converting, fast-loading single page designed to turn visitors into WhatsApp or email inquiries.",
      items: ["Custom responsive layout", "Scroll & click micro-animations", "WhatsApp & direct lead form"],
      waMsg: "Hi Tuhin, I'm interested in a Landing page (starting at ₹2,999). Can we discuss the scope?"
    },
    {
      id: "business",
      cat: "web",
      catLabel: "Websites",
      name: "Business website",
      selectVal: "Business website (₹4,999)",
      price: "₹4,999",
      unit: "starting price",
      desc: "A complete multi-section company website built for credibility, local search visibility, and effortless mobile browsing.",
      items: ["Multi-page or structured layout", "Mobile-first UI & SEO basics", "Direct inquiry & WhatsApp setup"],
      waMsg: "Hi Tuhin, I'm looking to build a Business website (starting at ₹4,999). Let's connect."
    },
    {
      id: "maintenance",
      cat: "web",
      catLabel: "Websites",
      name: "Website maintenance",
      selectVal: "Website maintenance (₹999/month)",
      price: "₹999",
      unit: "/ month · starting",
      desc: "Reliable monthly care so your existing site stays fast, backed up, bug-free, and freshly updated.",
      items: ["Content & image updates", "Speed, uptime & link checks", "Regular backups & quick fixes"],
      waMsg: "Hi Tuhin, I'd like to inquire about monthly Website maintenance (₹999/month)."
    },
    {
      id: "chatbot",
      cat: "ai",
      catLabel: "Apps & AI",
      name: "AI chatbot prototype",
      selectVal: "AI chatbot prototype (₹3,999)",
      price: "₹3,999",
      unit: "starting price",
      desc: "An interactive AI assistant trained on your FAQs, services, or documents to answer customers and qualify leads 24/7.",
      items: ["Custom knowledge base setup", "Clean embeddable chat widget", "Prompt tuning & live demo"],
      waMsg: "Hi Tuhin, I'm interested in an AI chatbot prototype (starting at ₹3,999) for my business."
    },
    {
      id: "smallapp",
      cat: "ai",
      catLabel: "Apps & AI",
      name: "Small app development",
      selectVal: "Small app development (₹4,999)",
      price: "₹4,999",
      unit: "starting price",
      desc: "Focused utility apps, booking tools, dashboards, or MVPs built cleanly around your exact daily workflow.",
      items: ["Clean UI before development", "Core features & user flows", "Tested, launch-ready build"],
      waMsg: "Hi Tuhin, I have an idea for Small app development (starting at ₹4,999) and want to discuss details."
    },
    {
      id: "ppt",
      cat: "design",
      catLabel: "Design & Docs",
      name: "PPT design",
      selectVal: "PPT design (₹799)",
      price: "₹799",
      unit: "starting price",
      desc: "Sharp, boardroom-ready pitch decks, company profiles, and presentation slides with clear visual storytelling.",
      items: ["Custom slide layouts & typography", "Data charts & clean visual hierarchy", "Editable PowerPoint / PDF files"],
      waMsg: "Hi Tuhin, I need a professional PPT design (starting at ₹799). Can we talk?"
    },
    {
      id: "social",
      cat: "design",
      catLabel: "Design & Docs",
      name: "10 social media designs",
      selectVal: "10 social media designs (₹999)",
      price: "₹999",
      unit: "for 10 creatives",
      desc: "A cohesive pack of 10 branded Instagram, LinkedIn, or ad creatives that give your feed an unmistakable look.",
      items: ["10 cohesive custom graphics", "Brand colours & font consistency", "Exported ready-to-post formats"],
      waMsg: "Hi Tuhin, I'd like to get the 10 social media designs pack (starting at ₹999)."
    },
    {
      id: "docs",
      cat: "design",
      catLabel: "Design & Docs",
      name: "Technical documentation",
      selectVal: "Technical documentation (₹999)",
      price: "₹999",
      unit: "starting price",
      desc: "Clear, developer- and user-friendly documentation, API references, SOPs, or onboarding guides.",
      items: ["Structured Markdown / PDF / web docs", "Architecture & workflow diagrams", "Clear step-by-step examples"],
      waMsg: "Hi Tuhin, I'm looking for Technical documentation help (starting at ₹999)."
    }
  ];

  /* ---------- hero & reel scene data ---------- */
  const ring = c => `<circle cx="W" cy="5" r="4.5" fill="none" stroke="${c}" stroke-width="2"/>`;
  const S = [
    {
      name: "Websites", cls: "web",
      bg: "#1b328a", ink: "#f6f2e9", pill: "rgba(9,16,52,.44)", on: "#f6f2e9", onfg: "#132263", cord: "rgba(246,242,233,.72)",
      hl: "Customers can't find you online?", cta: "Get a website",
      sub: "Fast, intentional websites built to load instantly on mobile and turn visitors into direct inquiries.",
      desc: "From crisp single-page landing pages to full business websites and stress-free monthly maintenance.",
      chips: [
        { label: "Landing page", price: "₹2,999", sel: "Landing page (₹2,999)" },
        { label: "Business website", price: "₹4,999", sel: "Business website (₹4,999)" },
        { label: "Maintenance", price: "₹999/mo", sel: "Website maintenance (₹999/month)" }
      ],
      items: ["Custom responsive design", "Mobile-first speed & structure", "WhatsApp & direct email inquiry", "Ongoing monthly care available"],
      ask: "Ask about a website", selectVal: "Business website (₹4,999)",
      bob: `<svg width="92" height="84" viewBox="0 0 92 84" aria-hidden="true">${ring("#f6f2e9").replace("W", 46)}
        <rect x="4" y="12" width="84" height="68" rx="8" fill="#f6f2e9"/>
        <path d="M4 20a8 8 0 0 1 8-8h68a8 8 0 0 1 8 8v9H4z" fill="#c7d0f4"/>
        <circle cx="15" cy="20.5" r="2.6" fill="#1b328a"/><circle cx="24" cy="20.5" r="2.6" fill="#1b328a"/><circle cx="33" cy="20.5" r="2.6" fill="#1b328a"/>
        <rect x="14" y="38" width="42" height="7" rx="3.5" fill="#1b328a"/>
        <rect x="14" y="51" width="64" height="4.5" rx="2.2" fill="#1b328a" opacity=".42"/>
        <rect x="14" y="61" width="48" height="4.5" rx="2.2" fill="#1b328a" opacity=".42"/></svg>`
    },
    {
      name: "Small apps", cls: "app",
      bg: "#c84b28", ink: "#1a0e0a", pill: "rgba(255,248,242,.34)", on: "#1a0e0a", onfg: "#fbf5ee", cord: "rgba(26,14,10,.72)",
      hl: "App idea stuck in your notes?", cta: "Plan my app",
      sub: "Focused utility apps, booking flows, and functional prototypes built cleanly from a plain brief.",
      desc: "Turn a spreadsheet bottleneck or rough product idea into a working app your team or customers can use immediately.",
      chips: [
        { label: "Small app development", price: "₹4,999", sel: "Small app development (₹4,999)" }
      ],
      items: ["Clickable screens before coding", "Clean accounts, forms & data flows", "Web & mobile-ready builds", "Transparent negotiable scope"],
      ask: "Ask about an app", selectVal: "Small app development (₹4,999)",
      bob: `<svg width="58" height="108" viewBox="0 0 58 108" aria-hidden="true"><circle cx="29" cy="5" r="4.5" fill="none" stroke="#1a0e0a" stroke-width="2"/>
        <rect x="2" y="12" width="54" height="94" rx="11" fill="#1a0e0a"/>
        <rect x="7" y="19" width="44" height="80" rx="6" fill="#fbe2d6"/>
        <rect x="22" y="14.5" width="14" height="3" rx="1.5" fill="#52372c"/>
        <rect x="13" y="28" width="14" height="14" rx="4" fill="#c84b28"/><rect x="31" y="28" width="14" height="14" rx="4" fill="#1a0e0a"/>
        <rect x="13" y="48" width="14" height="14" rx="4" fill="#1a0e0a"/><rect x="31" y="48" width="14" height="14" rx="4" fill="#c84b28"/>
        <rect x="13" y="84" width="32" height="8" rx="4" fill="#1a0e0a"/></svg>`
    },
    {
      name: "AI prototypes", cls: "ai",
      bg: "#16423c", ink: "#e8f5f1", pill: "rgba(7,24,21,.44)", on: "#e2b86b", onfg: "#0e2622", cord: "rgba(232,245,241,.68)",
      hl: "Answering the same questions daily?", cta: "Build a prototype",
      sub: "Practical AI chatbot prototypes trained on your business details that greet visitors and capture leads.",
      desc: "Skip the AI hype—get a working chatbot prototype grounded in your real FAQs, pricing, and workflows.",
      chips: [
        { label: "AI chatbot prototype", price: "₹3,999", sel: "AI chatbot prototype (₹3,999)" }
      ],
      items: ["Trained on your FAQs & PDFs", "Clean embeddable chat interface", "Lead capture & handoff to WhatsApp", "Fast prototype turnaround"],
      ask: "Ask about AI chatbots", selectVal: "AI chatbot prototype (₹3,999)",
      bob: `<svg width="90" height="100" viewBox="0 0 90 100" aria-hidden="true"><circle cx="45" cy="5" r="4.5" fill="none" stroke="#e8f5f1" stroke-width="2"/>
        <circle cx="45" cy="55" r="34" fill="none" stroke="#e2b86b" stroke-width="13" stroke-dasharray="9 8.8"/>
        <circle cx="45" cy="55" r="30" fill="#e8f5f1"/><circle cx="45" cy="55" r="12" fill="#16423c"/><circle cx="45" cy="55" r="4" fill="#e2b86b"/></svg>`
    },
    {
      name: "Design & docs", cls: "des",
      bg: "#e8c568", ink: "#141d4b", pill: "rgba(20,29,75,.12)", on: "#141d4b", onfg: "#f8ecc8", cord: "rgba(20,29,75,.65)",
      hl: "Strong business, forgettable slides?", cta: "Upgrade your look",
      sub: "Pitch-ready PPT decks, cohesive 10-post social packs, and crystal-clear technical documentation.",
      desc: "Make every slide deck, social feed, and technical manual look intentional, trustworthy, and easy to follow.",
      chips: [
        { label: "PPT design", price: "₹799", sel: "PPT design (₹799)" },
        { label: "10 social designs", price: "₹999", sel: "10 social media designs (₹999)" },
        { label: "Tech docs", price: "₹999", sel: "Technical documentation (₹999)" }
      ],
      items: ["Investor & client PPT decks", "10 branded social media posts", "Clean API, user & SOP docs", "Editable files & print/web exports"],
      ask: "Ask about design & docs", selectVal: "PPT design (₹799)",
      bob: `<svg width="70" height="112" viewBox="0 0 70 112" aria-hidden="true"><circle cx="35" cy="5" r="4.5" fill="none" stroke="#141d4b" stroke-width="2"/>
        <rect x="3" y="12" width="64" height="98" rx="6" fill="#fcf5e3"/>
        <rect x="9" y="18" width="52" height="26" fill="#141d4b"/><rect x="9" y="46" width="52" height="26" fill="#c84b28"/><rect x="9" y="74" width="52" height="14" fill="#16423c"/>
        <rect x="9" y="95" width="30" height="5" rx="2.5" fill="#141d4b" opacity=".6"/></svg>`
    }
  ];
  const vars = s => `--bg:${s.bg};--ink:${s.ink};--pill:${s.pill};--on:${s.on};--onfg:${s.onfg};--cord:${s.cord}`;

  /* ---------- mobile drawer & global theme buttons ---------- */
  const drawer = $("#mobile-drawer");
  const setDrawer = open => {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  document.addEventListener("click", e => {
    if (e.target.closest("[data-menu-open]")) { setDrawer(true); return; }
    if (e.target.closest("#md-close") || e.target.closest(".md-links a")) { setDrawer(false); return; }
    if (e.target.closest("#theme-toggle-hero, #theme-toggle-sticky, #theme-toggle-sub")) toggleTheme();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setDrawer(false); });

  /* ---------- hero ---------- */
  const hero = $("#hero");
  const TAU = Math.tan(12 * Math.PI / 180);
  let H = 0;
  let measure = () => {}, step = () => {}, sync = () => {};
  let cur = 0, phase = "idle", hover = false, lastChange = performance.now(), goTo = () => {};

  if (hero) {
    const pills = i => S.map((s, j) => `<button type="button" data-go="${j}" aria-pressed="${i === j}"><i style="background:${s.bg}"></i>${s.name}</button>`).join("");
    const themeBtnHtml = `<button type="button" class="theme-btn" id="theme-toggle-hero" aria-label="Toggle color theme" title="Switch light / dark theme"><svg class="ic-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg><svg class="ic-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></button>`;
    const menuBtnHtml = `<button type="button" class="menu-btn" data-menu-open aria-label="Open navigation menu" title="Menu"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`;

    hero.innerHTML = S.map((s, i) => `
      <div class="scene${i === 0 ? " is-cur" : ""}" data-i="${i}" style="${vars(s)}">
        <div class="rope"><div class="cord"><div class="bob">${s.bob}</div></div></div>
        <header class="top">
          <a class="brand ripple-target" href="https://tuhinmandal.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Tuhin Mandal — Web, App & AI Solutions. Click to open full portfolio website.">
            <span class="brand-sheen" aria-hidden="true"></span>
            <span class="brand-avatar" aria-hidden="true">TM</span>
            <span class="brand-copy">
              <span class="brand-row">
                <b>Tuhin Mandal</b>
                <span class="brand-pill"><i class="brand-dot"></i><em>Portfolio</em><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></span>
              </span>
              <span class="brand-sub">
                <span class="bs-def">Web, App &amp; AI Solutions</span>
                <span class="bs-hov">Open full portfolio &amp; live work &rarr;</span>
              </span>
            </span>
          </a>
          <nav class="links" aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills &amp; Tools</a>
            <a href="#pricing">Pricing</a>
            <a href="#how-i-work">How I Work</a>
            ${themeBtnHtml}
            ${menuBtnHtml}
            <a class="start ripple-target" href="#contact">Start a project</a>
          </nav>
        </header>
        <nav class="pills" aria-label="Services"><div class="pillrow">${pills(i)}</div></nav>
        <p class="hl ${s.cls}">${s.hl}</p>
        <div class="foot">
          <p class="sub">${s.sub}</p>
          <div class="hero-acts">
            <a class="cta-ghost ripple-target" href="#pricing">View pricing</a>
            <a class="cta ripple-target" href="#contact" data-service="${s.selectVal}">${s.cta}</a>
          </div>
        </div>
      </div>`).join("") + `<div class="veil"></div>`;

    const veil = $(".veil", hero);
    const scenes = $$(".scene", hero);
    const cords = scenes.map(s => $(".cord", s));
    const hls = scenes.map(s => $(".hl", s));
    sync = () => scenes.forEach((s, i) => { s.inert = !(s.classList.contains("is-cur") && i === cur); s.setAttribute("aria-hidden", s.inert); });

    const W0SQ = 4.2, DAMP = .26, DRIVE = .085;
    let W, Px, Py, L, alpha, M;
    let th = -0.05, om = 0.16, T = 0;
    let tgt = null, front = null, pending = null;
    let tPull = 0, th0 = 0, pEff = 0, pf = 0;
    let heroMx = 0, heroMy = 0;

    measure = () => {
      W = hero.offsetWidth; H = hero.offsetHeight; Px = W / 2; Py = -1.3 * H;
      L = (1.3 + (W < 640 ? .50 : W < 1024 ? .62 : .70)) * H;
      alpha = Math.asin(Math.min(.6, Math.max(.06, .6 * W / L)));
      M = H / 2 * TAU + 30;
      cords.forEach(c => { c.style.left = Px + "px"; c.style.top = Py + "px"; c.style.height = L + "px"; });
      draw();
    };
    const draw = () => cords.forEach(c => c.style.transform = `rotate(${-th + heroMx * 0.015}rad)`);
    const clip = p => {
      const e = -M + (W + 2 * M) * p, d = H / 2 * TAU;
      front.style.clipPath = `polygon(0 0,${e + d}px 0,${e - d}px ${H}px,0 ${H}px)`;
    };
    goTo = j => {
      if (j === cur && phase === "idle") return;
      if (phase !== "idle") { pending = j; return; }
      lastChange = performance.now();
      if (reduce) { scenes[cur].classList.remove("is-cur"); cur = j; scenes[cur].classList.add("is-cur"); sync(); return; }
      tgt = j; front = scenes[j];
      front.style.clipPath = "polygon(0 0,0 0,0 0)";
      front.classList.add("is-front");
      phase = "pull"; tPull = performance.now(); th0 = th; pEff = 0; pf = 0;
    };
    const finish = () => {
      scenes[cur].classList.remove("is-cur");
      front.classList.remove("is-front"); front.classList.add("is-cur"); front.style.clipPath = "";
      cur = tgt; tgt = front = null; phase = "idle"; lastChange = performance.now(); sync();
      if (pending !== null && pending !== cur) { const j = pending; pending = null; goTo(j); } else pending = null;
    };
    step = (dt, now) => {
      if (phase === "pull") {
        const k = Math.min(1, (now - tPull) / 600), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        th = th0 + (-alpha - th0) * e; om = 0;
        if (k >= 1) phase = "swing";
      } else {
        const n = Math.ceil(dt / .008), h = dt / n;
        for (let i = 0; i < n; i++) { om += (-W0SQ * Math.sin(th) - DAMP * om + DRIVE * Math.cos(Math.sqrt(W0SQ) * T)) * h; th += om * h; T += h; }
        if (phase === "swing") {
          const p = clamp((th + alpha) / (1.72 * alpha));
          pEff = Math.max(pEff, p);
          if (om < 0) { pf += dt / .3; pEff = Math.max(pEff, pEff + (1 - pEff) * Math.min(1, pf)); }
          clip(Math.min(1, pEff));
          if (pEff >= 1) finish();
        }
      }
      draw();
      hero._veil = veil;
    };
    hero.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) goTo(+b.dataset.go); });
    hero.addEventListener("pointermove", e => {
      if (reduce) return;
      heroMx = (e.clientX / Math.max(1, W) - 0.5) * 2;
      heroMy = (e.clientY / Math.max(1, H) - 0.5) * 2;
      const hEl = hls[cur];
      if (hEl) hEl.style.transform = `translate3d(calc(-50% + ${(-heroMx * 10).toFixed(1)}px), ${(-heroMy * 7).toFixed(1)}px, 0)`;
    });
    hero.addEventListener("pointerenter", () => hover = true);
    hero.addEventListener("pointerleave", () => {
      hover = false; lastChange = performance.now(); heroMx = 0; heroMy = 0;
      hls.forEach(hEl => { hEl.style.transform = "translateX(-50%)"; });
    });
    hero.addEventListener("focusin", () => hover = true);
    hero.addEventListener("focusout", () => { hover = false; lastChange = performance.now(); });
  }

  /* ---------- services reel ---------- */
  const reel = $("#services");
  let measureReel = () => {}, reelFx = () => {}, reelTop = 0, reelH = 0;
  if (reel) {
    reel.innerHTML = `<div class="stick">${S.map((s, k) => `
      <div class="rscene" data-k="${k}" style="${vars(s)}">
        ${k ? `<div class="rope"><div class="cord"><div class="bob">${s.bob}</div></div></div>` : ""}
        <div class="rin">
          <div class="rtop">
            <span class="rlabel">0${k + 1} / 04 · What I build <span class="rprogress"><i style="width:${(k + 1) * 25}%"></i></span></span>
            <nav class="rtabs" aria-label="Services"><div class="pillrow">${S.map((t, j) => `<button type="button" data-reel="${j}" aria-pressed="${j === k}"><i style="background:${t.bg}"></i>${t.name}</button>`).join("")}</div></nav>
          </div>
          <div>
            <h3 class="rname ${s.cls}">${s.name}</h3>
            <div class="rgrid">
              <div>
                <p>${s.desc}</p>
                <div class="rchips">${s.chips.map(c => `<a class="rchip ripple-target" href="#contact" data-service="${c.sel}"><span>${c.label}</span><b>${c.price}</b></a>`).join("")}</div>
                <a class="cta ripple-target" href="#contact" data-service="${s.selectVal}">${s.ask}</a>
              </div>
              <ul>${s.items.map(i => `<li>${i}</li>`).join("")}</ul>
            </div>
          </div>
        </div>
      </div>`).join("")}</div>`;
    const stick = $(".stick", reel), rs = $$(".rscene", reel);
    const rcords = rs.map(s => $(".cord", s)), rins = rs.map(s => $(".rin", s));
    let OFF = 70;
    let RW, RH, RPx, RPy, RL, RM, ra = -1;
    measureReel = () => {
      RW = stick.clientWidth; RH = stick.clientHeight; RPx = RW / 2; RPy = -1.3 * RH;
      OFF = RW < 640 ? 38 : 70;
      RL = (RW < 640 ? 1.72 : 1.9) * RH;
      RM = OFF + RH * TAU + 140;
      rcords.forEach(c => { if (c) { c.style.left = RPx + "px"; c.style.top = RPy + "px"; c.style.height = RL + "px"; } });
    };
    reelFx = () => {
      const P = clamp((sy - reelTop) / Math.max(1, reelH - RH)), ph = P * 3.5;
      let active = 0;
      for (let k = 1; k < 4; k++) {
        const p = smooth(clamp((ph - (k - 1) - .45) / .55)), sc = rs[k];
        if (p <= 0) { if (sc._v !== 0) { sc._v = 0; sc.style.visibility = "hidden"; sc.style.clipPath = ""; } continue; }
        if (sc._v !== 1) { sc._v = 1; sc.style.visibility = ""; }
        rins[k].style.transform = `translateX(${(1 - p) * -70}px)`;
        if (p >= 1) { sc.style.clipPath = "none"; active = k; continue; }
        if (p >= .5) active = k;
        const bx = lerp(-RM, RW + 120, p), a = Math.asin(clamp((bx - RPx) / RL, -.95, .95)), by = RPy + RL * Math.cos(a);
        const ex = y => bx + OFF + (by - y) * TAU;
        rcords[k].style.transform = `rotate(${-a}rad)`;
        sc.style.clipPath = `polygon(0 0,${ex(0)}px 0,${ex(RH)}px ${RH}px,0 ${RH}px)`;
      }
      if (active !== ra) { ra = active; rs.forEach((s, i) => { s.inert = i !== active; }); }
    };
    reel.addEventListener("click", e => {
      const b = e.target.closest("[data-reel]"); if (!b) return;
      const k = +b.dataset.reel, phT = k === 0 ? .1 : k + .2;
      scrollTo({ top: reelTop + phT / 3.5 * (reelH - RH), behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---------- pricing grid & category filter ---------- */
  const pricingGrid = $("#pricing-grid");
  const waSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2a9.97 9.97 0 0 0-8.44 15.27L2 22l4.86-1.56A9.98 9.98 0 1 0 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.73-.64-3.04-1.31-5.02-4.38-5.17-4.58-.15-.2-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.31.61-.39.81-.39h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.08.13.08.73-.16 1.41z"/></svg>`;
  const filterBar = $(".filter-bar");
  const filterInk = $("#filter-ink");
  const moveFilterInk = btn => {
    if (!btn || !filterInk) return;
    filterInk.style.width = btn.offsetWidth + "px";
    filterInk.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  };

  if (pricingGrid) {
    pricingGrid.innerHTML = SERVICES.map((sv, idx) => `
      <article class="p-card rv" data-cat="${sv.cat}" data-id="${sv.id}">
        <div>
          <div class="p-top">
            <span class="p-idx">${String(idx + 1).padStart(2, "0")}</span>
            <span class="p-cat">${sv.catLabel}</span>
          </div>
          <h3 class="p-title">${sv.name}</h3>
          <div class="p-price-row">
            <span class="p-price">${sv.price}</span>
            <span class="p-unit">${sv.unit}</span>
          </div>
          <p class="p-desc">${sv.desc}</p>
          <ul class="p-list">${sv.items.map(it => `<li>${it}</li>`).join("")}</ul>
        </div>
        <div class="p-foot">
          <button type="button" class="p-book ripple-target" data-pick-service="${sv.selectVal}">Select &amp; Inquire &rarr;</button>
          <button type="button" class="p-wa ripple-target" data-wa-msg="${sv.waMsg.replace(/"/g, "&quot;")}" aria-label="Chat on WhatsApp about ${sv.name}" title="Ask on WhatsApp">${waSvg}</button>
        </div>
      </article>`).join("");

    const pCards = $$(".p-card", pricingGrid);
    pCards.forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    const filterBtns = $$(".filter-btn", filterBar);
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.cat;
        filterBtns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
        moveFilterInk(btn);
        let visIdx = 0;
        pCards.forEach(card => {
          const show = cat === "all" || card.dataset.cat === cat;
          card.classList.toggle("is-hidden", !show);
          card.classList.remove("is-entering");
          if (show) {
            void card.offsetWidth;
            card.style.animationDelay = (visIdx * 45) + "ms";
            card.classList.add("is-entering");
            setQ(card, 1);
            visIdx++;
          }
        });
        setTimeout(cache, 60);
      });
    });
  }

  /* ---------- interactive process steps ---------- */
  const stepDescs = [
    ["Stage 01", "No long forms or agency jargon—just a quick chat on WhatsApp or email to align on what will actually help your business."],
    ["Stage 02", "You get a transparent item-by-item breakdown, realistic timeline, and a fair negotiable quote before anything starts."],
    ["Stage 03", "I share live preview links at key checkpoints so you can request tweaks early and watch the work take shape."],
    ["Stage 04", "Final launch, source files, credentials, and a clear walkthrough—plus optional monthly care if you want it."]
  ];
  const stepLis = $$("#steps li");
  const sdBadge = $(".sd-badge"), sdText = $("#sd-text");
  const activateStep = idx => {
    stepLis.forEach((li, i) => li.classList.toggle("is-active", i === idx));
    if (sdBadge && sdText) {
      sdText.style.opacity = "0";
      setTimeout(() => {
        sdBadge.textContent = stepDescs[idx][0];
        sdText.textContent = stepDescs[idx][1];
        sdText.style.opacity = "1";
      }, 120);
    }
  };
  stepLis.forEach((li, i) => {
    li.addEventListener("click", () => activateStep(i));
    li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activateStep(i); } });
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach(item => {
    const qBtn = $(".faq-q", item);
    qBtn.addEventListener("click", () => {
      const opening = !item.classList.contains("is-open");
      $$(".faq-item.is-open").forEach(other => {
        if (other !== item) { other.classList.remove("is-open"); $(".faq-q", other).setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("is-open", opening);
      qBtn.setAttribute("aria-expanded", String(opening));
      setTimeout(cache, 390);
    });
  });

  /* ---------- animated metric counters ---------- */
  const metricEls = $$("[data-count]");
  let metricsTriggered = false;
  const runMetrics = () => {
    if (metricsTriggered) return;
    metricsTriggered = true;
    metricEls.forEach(el => {
      const target = +el.dataset.count, prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "";
      if (reduce) { el.textContent = prefix + target + suffix; return; }
      const start = performance.now(), dur = 1100;
      const tick = now => {
        const p = clamp((now - start) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(target * e) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  /* ---------- subpage interactive modules (Projects / Skills / How I Work) ---------- */
  // 1. Projects page: live scaled real website previews + Desktop/Mobile toggle + reload + expand modal
  const projGrid = $("#proj-grid");
  if (projGrid) {
    const stages = $$(".proj-stage", projGrid);
    const scaleStages = () => {
      stages.forEach(st => {
        const w = st.clientWidth, h = st.clientHeight;
        if (w > 0 && h > 0) {
          st.style.setProperty("--pscale", (w / 1280).toFixed(4));
          st.style.setProperty("--pmscale", ((h - 20) / 780).toFixed(4));
        }
      });
    };
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(scaleStages);
      stages.forEach(st => ro.observe(st));
    }
    addEventListener("resize", scaleStages);
    scaleStages();

    $$(".proj-card", projGrid).forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
      const stage = $(".proj-stage", card);
      const iframe = $(".proj-iframe", card);
      const modeBtn = $(".proj-mode-btn", card);
      const reloadBtn = $(".proj-reload-btn", card);

      if (iframe && stage) {
        iframe.addEventListener("load", () => stage.classList.add("is-ready"));
        setTimeout(() => stage.classList.add("is-ready"), 4500);
      }
      modeBtn?.addEventListener("click", () => {
        const mob = stage.classList.toggle("is-mobile");
        modeBtn.classList.toggle("is-on", mob);
        modeBtn.textContent = mob ? "Desktop" : "Mobile";
        scaleStages();
      });
      reloadBtn?.addEventListener("click", () => {
        if (!iframe) return;
        stage.classList.remove("is-ready");
        const u = iframe.src;
        iframe.src = "";
        setTimeout(() => { iframe.src = u; }, 40);
      });
    });

    const pModal = $("#proj-modal"), pmTitle = $("#pm-title"), pmUrl = $("#pm-url"), pmFrame = $("#pm-frame"), pmClose = $("#pm-close");
    const closeProjModal = () => {
      if (!pModal) return;
      pModal.classList.remove("is-open");
      pModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (pmFrame) pmFrame.src = "";
    };
    $$(".proj-expand-btn", projGrid).forEach(btn => {
      btn.addEventListener("click", () => {
        if (!pModal) return;
        pmTitle.textContent = btn.dataset.title || "Live Preview";
        pmUrl.href = btn.dataset.url;
        pmFrame.src = btn.dataset.url;
        pModal.classList.add("is-open");
        pModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });
    pmClose?.addEventListener("click", closeProjModal);
    pModal?.addEventListener("click", e => { if (e.target === pModal) closeProjModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && pModal?.classList.contains("is-open")) closeProjModal(); });

    $$(".view-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        $$(".view-btn").forEach(b => b.classList.toggle("is-active", b === btn));
        projGrid.classList.toggle("is-list", btn.dataset.view === "list");
        setTimeout(() => { scaleStages(); cache(); }, 90);
      });
    });
  }

  // 2. Skills & Tools page: category filter + interactive tool spotlight
  const skillsGrid = $("#skills-grid");
  if (skillsGrid) {
    const sCards = $$(".skill-card", skillsGrid);
    const sBtns = $$(".skills-filter-btn");
    const sInk = $("#skills-filter-ink");
    const moveSkillsInk = btn => {
      if (!btn || !sInk) return;
      sInk.style.width = btn.offsetWidth + "px";
      sInk.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
    };
    sBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.scat;
        sBtns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
        moveSkillsInk(btn);
        let vis = 0;
        sCards.forEach(card => {
          const show = cat === "all" || card.dataset.scat === cat;
          card.classList.toggle("is-hidden", !show);
          card.classList.remove("is-entering");
          if (show) {
            void card.offsetWidth;
            card.style.animationDelay = (vis * 50) + "ms";
            card.classList.add("is-entering");
            setQ(card, 1);
            vis++;
          }
        });
        setTimeout(cache, 60);
      });
    });
    addEventListener("resize", () => moveSkillsInk($(".skills-filter-btn.is-active")));
    setTimeout(() => moveSkillsInk($(".skills-filter-btn.is-active")), 40);

    const tsPill = $("#ts-pill"), tsText = $("#ts-text");
    $$(".tool-pill", skillsGrid).forEach(pill => {
      pill.addEventListener("click", () => {
        $$(".tool-pill.is-selected", skillsGrid).forEach(p => p.classList.remove("is-selected"));
        pill.classList.add("is-selected");
        if (tsPill && tsText) {
          tsText.style.opacity = "0";
          setTimeout(() => {
            tsPill.textContent = pill.textContent.trim();
            tsText.textContent = pill.dataset.tip;
            tsText.style.opacity = "1";
          }, 120);
        }
      });
    });
  }

  // 3. How I Work page: phase tabs + readiness checklist ring
  const hiwTabs = $$(".hiw-tab");
  const hiwPanel = $("#hiw-panel");
  if (hiwTabs.length && hiwPanel) {
    const phases = [
      {
        badge: "Phase 01 · Listen & Clarify",
        title: "Start with the real problem, not a feature list",
        body: "Before touching code or design tools, we talk through what your business actually needs—who the visitors or users are, what action you want them to take, and what is currently slowing you down.",
        checks: [
          "15-minute conversation over WhatsApp or email—no bloated questionnaires",
          "Honest advice if a simpler, less expensive solution fits better",
          "Clear alignment on tone, references, and primary goal"
        ]
      },
      {
        badge: "Phase 02 · Scope & Negotiable Quote",
        title: "Every deliverable and rupee agreed upfront",
        body: "You receive a plain-English scope outline listing pages or screens, expected timeline, and a fair starting price adjusted to your budget—with zero surprise add-ons midway.",
        checks: [
          "Written list of what is included before work starts",
          "Flexible & negotiable pricing tailored to startup or small-business budgets",
          "Clear milestone dates so you know when previews arrive"
        ]
      },
      {
        badge: "Phase 03 · Build with Live Previews",
        title: "See working progress early, adjust effortlessly",
        body: "Instead of disappearing for weeks, I share live Vercel preview links as sections and flows come together so you can test on your own phone and refine details early.",
        checks: [
          "Live preview links you can open on mobile and desktop",
          "Revisions handled smoothly while layouts are still fresh",
          "Speed, responsiveness, and accessibility checked at each step"
        ]
      },
      {
        badge: "Phase 04 · Clean Launch & Handover",
        title: "Full ownership with zero lock-in",
        body: "Once approved, everything goes live cleanly. You keep your source code, design files, accounts, and a short walkthrough—plus optional ₹999/mo maintenance if you'd rather have me look after updates.",
        checks: [
          "Complete source files, editable assets, and deployment handover",
          "Short walkthrough or written guide so your team feels confident",
          "Reachable directly on WhatsApp or email for fixes and future phases"
        ]
      }
    ];
    hiwTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        hiwTabs.forEach(t => t.classList.toggle("is-active", t === tab));
        const d = phases[idx];
        hiwPanel.classList.remove("is-anim");
        void hiwPanel.offsetWidth;
        hiwPanel.classList.add("is-anim");
        hiwPanel.innerHTML = `<span class="hiw-panel-badge">${d.badge}</span><h2>${d.title}</h2><p>${d.body}</p><ul class="hiw-checks">${d.checks.map(c => `<li>${c}</li>`).join("")}</ul>`;
      });
    });
  }

  const readinessBox = $("#readiness-box");
  if (readinessBox) {
    const boxes = $$("input[type='checkbox']", readinessBox);
    const ringFg = $("#r-ring-fg"), pctEl = $("#r-pct"), msgEl = $("#r-msg");
    const circ = 2 * Math.PI * 44;
    if (ringFg) ringFg.style.strokeDasharray = circ.toFixed(2);
    const updateReadiness = () => {
      const done = boxes.filter(b => b.checked).length;
      const pct = Math.round((done / boxes.length) * 100);
      if (ringFg) ringFg.style.strokeDashoffset = (circ * (1 - pct / 100)).toFixed(2);
      if (pctEl) pctEl.textContent = pct + "%";
      if (msgEl) {
        if (pct === 0) msgEl.textContent = "Tick any items you already have—even 1 is enough to start a conversation.";
        else if (pct < 75) msgEl.textContent = "Great start! We can shape the rest together during our initial chat.";
        else msgEl.textContent = "You're completely ready to kick off—send your brief or open WhatsApp!";
      }
    };
    boxes.forEach(b => b.addEventListener("change", updateReadiness));
    updateReadiness();
  }

  /* ---------- text splitting and scroll items ---------- */
  const words = (el, mask) => {
    const t = el.textContent.trim(); el.setAttribute("aria-label", t);
    el.innerHTML = t.split(/\s+/).map(w => mask ? `<span class="mask" aria-hidden="true"><span class="mi">${w}</span></span>` : `<span class="sw" aria-hidden="true">${w}</span>`).join(" ");
    return [...el.children];
  };
  const items = [];
  const stmt = $("#stmt"); if (stmt) items.push({ el: stmt, type: "stmt", w: words(stmt, false) });
  $$(".rise").forEach(el => items.push({ el, type: "rise", w: words(el, true) }));
  $$(".rv, .rv-s").forEach(el => items.push({ el, type: "rv" }));
  $$(".proj-fan").forEach((el, i) => items.push({ el, type: "fan", d: i * 0.08 }));
  $$(".skill-lane").forEach((el, i) => {
    $$(".tool-pill", el).forEach((p, idx) => p.style.setProperty("--pi", idx));
    items.push({ el, type: "lane", d: (i % 2) * 0.1 });
  });
  stepLis.forEach((el, i) => items.push({ el, type: "st", i }));
  const quoteEl = $("#quote-main");
  if (quoteEl) items.push({ el: quoteEl, type: "quote", w: words(quoteEl, true) });

  const metricsBox = $("#metrics");
  const hiwSection = $("#how-i-work");
  const hiwSpineFill = $("#hiw-spine-fill");
  const docTop = el => { let t = 0; for (; el; el = el.offsetParent) t += el.offsetTop; return t; };
  let metricsTop = 0, hiwTop = 0, hiwH = 0;

  function cache() {
    items.forEach(o => { o.top = docTop(o.el); o.h = o.el.offsetHeight; });
    if (stepLis.length) {
      const row = stepLis[0].offsetTop;
      items.forEach(o => { if (o.type === "st") o.d = stepLis[o.i].offsetTop === row ? o.i * .16 : 0; });
    }
    metricsTop = metricsBox ? docTop(metricsBox) : 0;
    if (hiwSection) { hiwTop = docTop(hiwSection); hiwH = hiwSection.offsetHeight; }
    if (reel) { reelTop = docTop(reel); reelH = reel.offsetHeight; }
    total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (filterBar) moveFilterInk($(".filter-btn.is-active", filterBar));
    const sActive = $(".skills-filter-btn.is-active");
    if (sActive && $("#skills-filter-ink")) {
      const sInk = $("#skills-filter-ink");
      sInk.style.width = sActive.offsetWidth + "px";
      sInk.style.transform = `translateX(${sActive.offsetLeft - 5}px)`;
    }
  }

  /* ---------- interactive background canvas (sheet topographic flow + grid) ---------- */
  const bgCanvas = $("#bg-canvas");
  const ctx = bgCanvas ? bgCanvas.getContext("2d") : null;
  let cw = 0, ch = 0, cDpr = 1, cMx = 0.5, cMy = 0.5, cTime = 0, lastRgb = 0;
  let inkRGB = "18,22,20", accentRGB = "184,83,46";

  function readCanvasColors() {
    const cs = getComputedStyle(root);
    inkRGB = cs.getPropertyValue("--canvas-ink").trim() || "18,22,20";
    accentRGB = cs.getPropertyValue("--canvas-accent").trim() || "184,83,46";
  }
  function resizeCanvas() {
    if (!bgCanvas) return;
    cDpr = Math.min(2, window.devicePixelRatio || 1);
    cw = bgCanvas.clientWidth || innerWidth;
    ch = bgCanvas.clientHeight || innerHeight;
    bgCanvas.width = Math.round(cw * cDpr);
    bgCanvas.height = Math.round(ch * cDpr);
    readCanvasColors();
  }
  window.addEventListener("pointermove", e => {
    cMx += ((e.clientX / Math.max(1, innerWidth)) - cMx) * 0.15;
    cMy += ((e.clientY / Math.max(1, innerHeight)) - cMy) * 0.15;
  }, { passive: true });

  function drawBgCanvas(dt, scrollVel, now) {
    if (!ctx || reduce || !cw || !ch) return;
    if (now - lastRgb > 450) { readCanvasColors(); lastRgb = now; }
    cTime += dt * (0.55 + clamp(Math.abs(scrollVel) * 0.04, 0, 2.2));
    ctx.setTransform(cDpr, 0, 0, cDpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    // Subtle architectural dot matrix displaced gently by pointer & wave
    const gap = cw < 640 ? 54 : 68;
    const cols = Math.ceil(cw / gap) + 1;
    const rows = Math.ceil(ch / gap) + 1;
    const scrollShift = (sy * 0.18) % gap;

    ctx.fillStyle = `rgba(${inkRGB},0.11)`;
    for (let r = 0; r < rows; r++) {
      const yBase = r * gap - scrollShift;
      for (let c = 0; c < cols; c++) {
        const xBase = c * gap;
        const dx = xBase - cMx * cw;
        const dy = yBase - cMy * ch;
        const dist = Math.hypot(dx, dy);
        const push = dist < 210 ? (1 - dist / 210) * 9 : 0;
        const ang = Math.atan2(dy, dx);
        const x = xBase + Math.cos(ang) * push + Math.sin(cTime * 0.9 + r * 0.4) * 1.5;
        const y = yBase + Math.sin(ang) * push + Math.cos(cTime * 0.8 + c * 0.4) * 1.5;
        ctx.fillRect(x, y, 1.6, 1.6);
      }
    }

    // Flowing organic contour ribbons
    const ribbons = 4;
    for (let i = 0; i < ribbons; i++) {
      ctx.beginPath();
      const baseY = ch * (0.18 + i * 0.22);
      const amp = 26 + i * 8;
      const freq = 0.0032 - i * 0.0004;
      const phaseShift = cTime * (0.45 + i * 0.12) + sy * 0.0022;
      for (let x = 0; x <= cw; x += 28) {
        const mousePull = Math.exp(-Math.pow((x - cMx * cw) / 260, 2)) * (cMy - 0.5) * 34;
        const y = baseY + Math.sin(x * freq + phaseShift) * amp + Math.cos(x * freq * 1.7 - phaseShift * 0.7) * (amp * 0.45) + mousePull;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i === 1 ? `rgba(${accentRGB},0.13)` : `rgba(${inkRGB},0.065)`;
      ctx.lineWidth = i === 1 ? 1.4 : 1;
      ctx.stroke();
    }
  }

  /* ---------- marquee velocity track ---------- */
  const marqueeTrack = $("#marquee-track");
  if (marqueeTrack) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  }
  let mqX = 0;

  /* ---------- scroll loop & sticky nav ---------- */
  const thread = $("#thread");
  const stickyNav = $("#sticky-nav");
  const navLinks = $$(".sticky-links a");
  const navTargets = navLinks.map(a => {
    const href = a.getAttribute("href") || "";
    return href.startsWith("#") ? $(href) : null;
  });
  let sy = scrollY, psy = sy, lastSy = -1, vh = innerHeight, total = 1, ang = 0, angv = 0;

  function fx(dt, now) {
    const y = scrollY;
    sy += (y - sy) * (1 - Math.exp(-dt * 10)); if (Math.abs(y - sy) < .25) sy = y;
    const v = sy - psy; psy = sy;

    if (marqueeTrack && !reduce) {
      const half = marqueeTrack.scrollWidth / 2;
      if (half > 0) {
        mqX -= dt * (46 + clamp(Math.abs(v) * 4.5, 0, 180));
        if (mqX <= -half) mqX += half;
        marqueeTrack.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`;
      }
    }

    if (sy !== lastSy) {
      lastSy = sy;
      if (hero) {
        const t = clamp(sy / Math.max(1, H));
        hero.style.transform = t ? `scale(${1 - .06 * t})` : "";
        hero.style.borderRadius = t ? `${t * 28}px` : "";
        if (hero._veil) hero._veil.style.opacity = (t * .55).toFixed(3);
      }

      if (stickyNav) stickyNav.classList.toggle("is-shown", hero ? sy > H * 0.82 : sy > 110);
      navTargets.forEach((sec, idx) => {
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        navLinks[idx].classList.toggle("is-cur", r.top <= vh * 0.42 && r.bottom >= vh * 0.25);
      });

      if (!metricsTriggered && metricsTop && metricsTop - sy < vh * 0.9) runMetrics();

      for (const o of items) {
        const rel = o.top - sy;
        if (o.type === "rv") setQ(o.el, clamp((vh * .95 - rel) / (vh * .24)));
        else if (o.type === "fan") {
          const q = smooth(clamp((vh * .96 - rel) / (vh * .38) - o.d));
          setQ(o.el, q);
        } else if (o.type === "lane") {
          const q = smooth(clamp((vh * .94 - rel) / (vh * .3) - o.d));
          setQ(o.el, q);
          if (q >= .32 && !o.el._lit) { o.el._lit = true; o.el.classList.add("is-lit"); }
        } else if (o.type === "st") setQ(o.el, clamp((vh * .92 - rel) / (vh * .28) - o.d));
        else if (o.type === "rise") {
          const r = clamp((vh * .92 - rel) / (vh * .28)), n = o.w.length, d = Math.min(.1, .45 / n);
          o.w.forEach((w, j) => setQ(w, clamp((r - j * d) / (1 - d * (n - 1)))));
        } else if (o.type === "stmt") {
          const p = clamp((vh * .88 - rel) / (vh * .5)), n = o.w.length;
          o.w.forEach((w, j) => setQ(w, clamp(p * (n + 6) - j)));
        } else if (o.type === "quote") {
          const span = Math.min(vh * .26, 210);
          let r = clamp((vh * .98 - rel) / span);
          if (sy >= total - 36) r = 1;
          const n = o.w.length, d = Math.min(.04, .38 / n);
          o.w.forEach((w, j) => setQ(w, clamp((r - j * d) / (1 - d * (n - 1)))));
        }
      }
      if (hiwSpineFill && hiwH > 0) {
        const sp = clamp((sy + vh * 0.72 - hiwTop) / Math.max(260, hiwH * 0.48));
        hiwSpineFill.style.setProperty("--sp", sp.toFixed(3));
      }
      if (reel) reelFx();
      if (thread) {
        const prog = clamp(sy / total);
        thread.style.setProperty("--p", prog.toFixed(4));
        thread.style.setProperty("--y", (prog * (vh - 48)).toFixed(1) + "px");
        thread.style.setProperty("--to", sy > (hero ? H * .6 : 120) ? 1 : 0);
      }
    }

    if (thread) {
      const target = Math.sin(sy / 150) * clamp(Math.abs(v) / 9) * .6;
      angv += (-60 * (ang - target) - 7 * angv) * dt; ang += angv * dt;
      thread.style.setProperty("--a", ang.toFixed(4) + "rad");
    }

    if (!hero || sy > H * 0.5) drawBgCanvas(dt, v, now);
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(.033, (now - last) / 1000); last = now;
    if (hero) {
      visible = scrollY < H * .98;
      if (visible && !document.hidden) {
        step(dt, now);
        if (phase === "idle" && !hover && now - lastChange > 7000) goTo((cur + 1) % S.length);
      }
    }
    fx(dt, now);
    requestAnimationFrame(frame);
  }

  const relayout = () => { vh = innerHeight; measure(); measureReel(); resizeCanvas(); cache(); lastSy = -1; };
  addEventListener("resize", relayout);
  addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  if ("ResizeObserver" in window && document.body) {
    new ResizeObserver(() => { cache(); lastSy = -1; }).observe(document.body);
  }
  setTimeout(relayout, 250);
  setTimeout(relayout, 1100);
  sync(); measure(); measureReel(); resizeCanvas(); cache();
  fx(.016, performance.now());
  requestAnimationFrame(frame);

  /* ---------- contact, service selection & WhatsApp routing ---------- */
  const sel = $("#f-service");
  const form = $("#form");
  const waPreview = $("#wa-preview");
  const qChips = $$(".qchip");

  const getCurrentWaMessage = () => {
    const name = $("#f-name")?.value.trim();
    const svc = sel?.value || "a project";
    const msg = $("#f-msg")?.value.trim();
    if (name && msg) return `Hi Tuhin, I'm ${name}. I'm interested in ${svc}.\n\n${msg}`;
    return `Hi Tuhin, I visited your website and I'm interested in ${svc}. Can we discuss scope and pricing?`;
  };

  const selectServiceAndScroll = (serviceVal, shouldScroll = true) => {
    if (sel && serviceVal) {
      const opt = [...sel.options].find(o => o.value === serviceVal);
      if (opt) sel.value = serviceVal;
    }
    qChips.forEach(c => c.classList.toggle("is-picked", sel && c.dataset.pick === sel.value));
    if (waPreview) waPreview.textContent = `“${getCurrentWaMessage()}”`;
    if (shouldScroll && form) {
      $("#contact").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      form.classList.remove("is-highlighted");
      void form.offsetWidth;
      form.classList.add("is-highlighted");
      setTimeout(() => form.classList.remove("is-highlighted"), 1800);
    }
  };

  const urlSvc = new URLSearchParams(location.search).get("service");
  if (urlSvc && sel) selectServiceAndScroll(urlSvc, false);

  document.addEventListener("click", e => {
    const svcLink = e.target.closest("[data-service]");
    if (svcLink) {
      selectServiceAndScroll(svcLink.dataset.service, false);
      return;
    }
    const pickBtn = e.target.closest("[data-pick-service]");
    if (pickBtn) {
      if (form) {
        e.preventDefault();
        selectServiceAndScroll(pickBtn.dataset.pickService, true);
      }
      return;
    }
    const waTrig = e.target.closest(".wa-trigger, [data-wa-msg]");
    if (waTrig) {
      openWhatsApp(waTrig.dataset.waMsg || getCurrentWaMessage());
    }
  });

  qChips.forEach(chip => {
    chip.addEventListener("click", () => selectServiceAndScroll(chip.dataset.pick, false));
  });
  sel?.addEventListener("change", () => {
    qChips.forEach(c => c.classList.toggle("is-picked", c.dataset.pick === sel.value));
    if (waPreview) waPreview.textContent = `“${getCurrentWaMessage()}”`;
  });

  $("#wa-direct-btn")?.addEventListener("click", () => openWhatsApp(getCurrentWaMessage()));
  $("#wa-fab")?.addEventListener("click", () => openWhatsApp(getCurrentWaMessage()));

  /* ---------- direct email form submission ---------- */
  if (form) {
    const out = $("#out"), err = $("#err"), submitBtn = $("#submit-btn"), btnLabel = $(".btn-label", submitBtn);
    const outTitle = $("#out-title"), outNote = $("#outnote"), mailFallback = $("#mail-fallback");
    let lastComposedText = "", lastSubject = "";

    const openMailClient = () => {
      const mailto = `mailto:${MAIL_TARGET}?subject=${encodeURIComponent(lastSubject)}&body=${encodeURIComponent(lastComposedText)}`;
      window.location.href = mailto;
    };

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("#f-name").value.trim();
      const contact = $("#f-contact").value.trim();
      const budget = $("#f-budget").value.trim();
      const msg = $("#f-msg").value.trim();
      const svc = sel.value;

      if (!name || !contact || !msg) {
        err.textContent = "Please add your name, how to reach you, and a few lines about your project.";
        err.hidden = false;
        return;
      }
      err.hidden = true;

      lastSubject = `New Project Inquiry: ${svc} — from ${name}`;
      lastComposedText = `Hi Tuhin,\n\nI'm ${name} and I'm interested in: ${svc}.${budget ? `\nBudget / Timeline: ${budget}` : ""}\n\n${msg}\n\nReply to me at: ${contact}`;

      submitBtn.disabled = true;
      btnLabel.textContent = "Sending...";

      let delivered = false;
      const isHttp = location.protocol === "http:" || location.protocol === "https:";

      if (isHttp) {
        try {
          const res = await fetch(`https://formsubmit.co/ajax/${MAIL_TARGET}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              _subject: lastSubject,
              _template: "table",
              _captcha: "false",
              name,
              contact,
              service: svc,
              budget: budget || "Flexible / Negotiable",
              message: msg
            })
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && (data.success === true || data.success === "true")) {
            delivered = true;
          }
        } catch {
          delivered = false;
        }
      }

      submitBtn.disabled = false;
      btnLabel.textContent = "Send to Tuhin";
      $("#copied").textContent = "";
      out.hidden = false;

      if (delivered) {
        outTitle.textContent = "Message sent straight to Tuhin!";
        outNote.textContent = "Thank you for reaching out. Expect a reply within 24 hours—or tap WhatsApp below if you want to chat right away.";
        mailFallback.hidden = true;
      } else {
        outTitle.textContent = "Ready to send directly";
        outNote.textContent = "Tap 'Open in Email App' to send straight from your mail client, or tap 'Send via WhatsApp' for instant delivery.";
        mailFallback.hidden = false;
        if (!isHttp) openMailClient();
      }

      setTimeout(cache, 60);
    });

    mailFallback?.addEventListener("click", openMailClient);
    $("#wa-send-form")?.addEventListener("click", () => openWhatsApp(lastComposedText || getCurrentWaMessage()));
    $("#copy")?.addEventListener("click", async () => {
      const note = $("#copied");
      try {
        await navigator.clipboard.writeText(lastComposedText || getCurrentWaMessage());
        note.textContent = "Message copied!";
      } catch {
        note.textContent = "Copy unavailable in this browser";
      }
    });
  }
})();
