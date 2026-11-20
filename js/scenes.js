(function () {
  'use strict';

  /* ================= SINGLE SOURCE OF TRUTH: PATH, WAYPOINTS & CAREER DATA ================= */
  var PATH_POINTS = [
    { x: 0,     y: 0,    mode: 'walk',         era: '2007 to 2013',    title: 'Cairo Dawn · The Spark' },
    { x: 1850,  y: 0,    mode: 'car',          era: '2013 to 2017',    title: 'Ch. 1 · Making the Screen Move' },
    { x: 5850,  y: 0,    mode: 'walk',         era: '2017 to 2018',    title: 'Ch. 2 · New York Dusk & Venue' },
    { x: 7200,  y: 0,    mode: 'elevator',     era: '2017 to 2018',    title: 'Ch. 2 · Descending to Backend Depths' },
    { x: 7200,  y: 1150, mode: 'walk-lamp',    era: '2018 to 2021',    title: 'Ch. 2 · Z Novation & Desktop ERPs' },
    { x: 10400, y: 1150, mode: 'jetpack-up',   era: '2021 to 2026',    title: 'Ch. 3 · Launching to Regional Scale' },
    { x: 10400, y: -150, mode: 'jetpack',      era: '2021 to 2026',    title: 'Ch. 3 · UAE & KSA 1M+ Users Scale' },
    { x: 15450, y: -150, mode: 'jetpack-down', era: '2023 to 2026',    title: 'Ch. 4 · Into the BDS Factory Floor' },
    { x: 15450, y: 950,  mode: 'walk-factory', era: 'Jun to Oct 2026', title: 'Ch. 4 · BDS ERP & SmartX IIoT' },
    { x: 19600, y: 950,  mode: 'space',        era: '2026 & Beyond',   title: 'Ch. 5 · Rising into Applied AI' },
    { x: 19600, y: -300, mode: 'space',        era: '2026 & Beyond',   title: 'Ch. 5 · LangGraph & Agentic AI' },
    { x: 23700, y: -300, mode: 'finale',       era: 'Available Now',   title: 'Executive Landing · Let\'s Talk' }
  ];

  var WORLD_MAX_X = 23700;
  var WORLD_MIN_Y = -300;
  var WORLD_MAX_Y = 1150;
  function toMinimap(x, y) {
    return {
      x: +(34 + (x / WORLD_MAX_X) * 932).toFixed(1),
      y: +(12 + ((y - WORLD_MIN_Y) / (WORLD_MAX_Y - WORLD_MIN_Y)) * 28).toFixed(1)
    };
  }

  var TOTAL_LEN = 0;
  var SEGMENTS = [];
  for (var i = 0; i < PATH_POINTS.length - 1; i++) {
    var a = PATH_POINTS[i], b = PATH_POINTS[i + 1];
    var len = Math.hypot(b.x - a.x, b.y - a.y);
    SEGMENTS.push({ a: a, b: b, len: len, startDist: TOTAL_LEN, endDist: TOTAL_LEN + len });
    TOTAL_LEN += len;
  }

  function progressForPoint(wx, wy) {
    for (var s = 0; s < SEGMENTS.length; s++) {
      var seg = SEGMENTS[s];
      var minX = Math.min(seg.a.x, seg.b.x) - 1, maxX = Math.max(seg.a.x, seg.b.x) + 1;
      var minY = Math.min(seg.a.y, seg.b.y) - 1, maxY = Math.max(seg.a.y, seg.b.y) + 1;
      if (wx >= minX && wx <= maxX && wy >= minY && wy <= maxY) {
        var d = Math.hypot(wx - seg.a.x, wy - seg.a.y);
        return (seg.startDist + d) / TOTAL_LEN;
      }
    }
    return 0;
  }

  var WAYPOINTS = [
    { id: 'story',   label: '2007',       short: '07',   title: 'Prologue: Cairo Dawn (2007 to 2013)',            x: 0,     y: 0 },
    { id: 'ch1',     label: '2013',       short: '13',   title: 'Chapter 1: Making the Screen Move (2013 to 2017)', x: 1850, y: 0 },
    { id: 'ch2',     label: '2017',       short: '17',   title: 'Chapter 2: New York & Backend Forge (2017 to 2021)', x: 6780, y: 0 },
    { id: 'ch3',     label: '2021',       short: '21',   title: 'Chapter 3: UAE & KSA 1M+ Scale (2021 to 2026)', x: 11580, y: -150 },
    { id: 'ch4',     label: 'BDS · IIoT', short: 'BDS',  title: 'Chapter 4: BDS ERP & SmartX Factory (2023 to 2026)', x: 16120, y: 950 },
    { id: 'ch5',     label: '2026 AI',    short: 'AI',   title: 'Chapter 5: Applied AI & LangGraph (2026)',       x: 20880, y: -300 },
    { id: 'contact', label: 'Contact',    short: 'Hire', title: 'Executive Landing Pad & CV',                     x: 23700, y: -300 }
  ].map(function (wp) {
    wp.p = progressForPoint(wp.x, wp.y);
    wp.mm = toMinimap(wp.x, wp.y);
    return wp;
  });

  var CAREER = {
    summary: 'Senior Software Engineer with 12+ years specializing in backend architecture, high-throughput APIs, and scalable distributed systems using Node.js, NestJS, TypeScript, and PHP/Laravel. Deep focus on core backend fundamentals: clean database modeling, query optimization, Redis caching strategies, asynchronous queues, and idempotent operations. Proven track record improving system performance on platforms serving 1M+ active users, cutting API response times by 60%, and maintaining 90%+ test coverage. Experienced in real-time telemetry (WebSockets, MQTT) and building practical production AI LLM agents using Anthropic SDK, LangGraph.js, RAG, and vector databases.',
    skills: [
      { label: 'Backend & Architecture', text: 'Node.js, NestJS, Next.js, Express.js, TypeScript, Prisma ORM, RESTful APIs (OpenAPI/Swagger), WebSockets, MQTT, PHP 8+ / Laravel, Multi-Tenant DB-per-Tenant Isolation' },
      { label: 'AI & LLM Engineering', text: 'LangGraph.js, LangChain.js, Claude API (Anthropic SDK), RAG (chunking, embeddings, PostgreSQL pgvector + HNSW), Zod structured outputs, tool calling guards, automated evals' },
      { label: 'Frontend', text: 'React 19, Next.js 16, TypeScript, Vue 3 (Composition API, Pinia), Vuetify, Tailwind CSS, shadcn/ui, GSAP' },
      { label: 'Databases & Testing', text: 'PostgreSQL (pgvector, pg-boss, pg_dump), MySQL, Redis, MongoDB | Vitest (600+ unit & DB-backed tests), Jest, Supertest, PHPUnit, CI regression gates (90%+)' }
    ],
    roles: [
      {
        title: 'Senior Software Engineer',
        co: 'Business Development Services · ERP & SmartX IIoT · Remote',
        dates: 'Jun 2026 to Oct 2026',
        text: 'Re-architected core enterprise ERP (Next.js 16, React 19, TypeScript, Prisma 7, PostgreSQL 16) with DB-per-tenant isolation across Egypt and Saudi Arabia (ZATCA QR), pg-boss calculation workers across 450k+ ledger rows (0.1 to 0.4s load), 633 Vitest tests, and the SmartX IIoT factory platform with NestJS alert escalation and MQTT/ESP32 telemetry.'
      },
      {
        title: 'Senior Full-Stack Engineer',
        co: 'Zimam (Imtithal Platform, 1M+ users · via Squadio) · Remote',
        dates: 'Dec 2025 to Jun 2026',
        text: 'Built two-way RMS/OMS employee and RBAC sync with idempotent CLI recovery, unified Local/GCS/S3 signed storage abstraction, automated DOCX-to-PDF legal pipeline (unoserver, Hijri dates, digital signature cropping), and Application Invitations with Vue 3 + GSAP onboarding.'
      },
      {
        title: 'Senior Backend Engineer',
        co: 'Telgani (Mobility Marketplace, KSA, 1M+ users · via Squadio) · Remote',
        dates: 'Feb 2024 to Nov 2025',
        text: 'Scaled high-concurrency REST APIs serving 1M+ active users across Saudi airports and cities, co-architected double-entry digital wallets and discount rules, cut average API latency by 60% via SQL tuning and Redis caching, and kept 90%+ automated test coverage.'
      },
      {
        title: 'Full-Stack Engineer / Team Lead',
        co: 'Squadio (Enterprise Client Engineering, KSA) · Remote',
        dates: 'Dec 2022 to Jan 2024',
        text: 'Promoted to Team Lead on Aklat (+35% conversion, Moyasar STC/Apple/MADA + Odoo ERP); architected Eat-Hub backend API + WebSocket live chat; designed Soiree Portal dual APIs with real-time analytics.'
      },
      {
        title: 'Full-Stack Engineer & Team Lead',
        co: 'Mobile World (Conversational AI & Chatbots, UAE) · Remote',
        dates: 'Apr 2021 to Nov 2022',
        text: 'Led 5 engineers, introduced Scrum (cutting release cycles from 1 month to 1 week), architected a low-code Bot Builder, and shipped 15+ WhatsApp Business engines with sub-200ms webhook latency.'
      },
      {
        title: 'Full-Stack Software Engineer',
        co: 'Z Novation & Early Career (Venue Manager NYC)',
        dates: 'Jun 2013 to Mar 2021',
        text: 'Delivered 10+ web and desktop platforms including Venue Manager (NYC hospitality POS & booking), Lazet Hala healthcare CRM, Tenant & SalyJolie Node.js + Electron.js ERPs, and CLI code generators (-70% CRUD boilerplate).'
      }
    ],
    gallery: [
      { title: 'Real-Estate AI Agent', kind: 'video', src: 'assets/videos/real-estate-agent.mp4', poster: 'assets/images/real-estate-agent-poster.jpg' },
      { title: 'SmartX IIoT Factory Landing', kind: 'video', src: 'assets/videos/smartx-landing.mp4', poster: 'assets/images/smartx-landing-poster.jpg' },
      { title: 'Zimam / Imtithal Platform', kind: 'video', src: 'assets/videos/zimam.mp4', poster: 'assets/images/zimam-poster.jpg' },
      { title: 'Venue Manager NYC', kind: 'image', src: 'assets/images/venue-manager.webp', poster: 'assets/images/venue-manager.webp' },
      { title: 'SalyJolie Desktop ERP', kind: 'video', src: 'assets/videos/salyjolie-erp.mp4', poster: 'assets/images/salyjolie-erp-poster.jpg' },
      { title: 'Rentex 2D Parallax', kind: 'video', src: 'assets/videos/rentex.mp4', poster: 'assets/images/rentex-poster.jpg' }
    ]
  };

  function pxFar(anchorX)  { return Math.round(anchorX * 0.28); }
  function pxMid(anchorX)  { return Math.round(anchorX * 0.60); }
  function pxFore(anchorX) { return Math.round(anchorX * 1.14); }

  function billboardHtml(opts) {
    var themeCls = opts.theme === 'day' ? 'bb-day' : 'bb-dark';
    var mediaInner = opts.kind === 'video'
      ? '<img class="bb-poster" src="' + opts.poster + '" alt="' + opts.title + '"><video muted loop playsinline preload="none" data-src="' + opts.src + '"></video>'
      : '<img src="' + opts.src + '" alt="' + opts.title + '">';
    var hintLabel = opts.kind === 'video' ? 'Tap / Click to watch' : 'Click to inspect';
    return '' +
      '<figure class="billboard ' + themeCls + ' w-grounded" style="left:' + opts.x + 'px;top:' + opts.groundY + 'px;" ' +
      'data-lightbox="' + opts.kind + '" data-src="' + opts.src + '" data-wx="' + opts.x + '" data-wy="' + opts.groundY + '" tabindex="0" role="button" aria-label="Inspect ' + opts.title + '">' +
        '<div class="bb-screen pop-target">' +
          '<div class="bb-media">' + mediaInner + '<span class="bb-expand">' + hintLabel + '</span></div>' +
          '<figcaption class="bb-cap">' +
            '<div class="bb-cap-top"><b>' + opts.title + '</b><span class="bb-era-tag">' + opts.tag + '</span></div>' +
            '<span>' + opts.caption + '</span>' +
          '</figcaption>' +
        '</div>' +
        '<div class="bb-pillars"><div class="bb-pillar"></div><div class="bb-pillar"></div></div>' +
      '</figure>';
  }

  /* ================= FAR PARALLAX LAYER (0.28x X, 0.55x Y) ================= */
  function buildFarLayer() {
    var html = [];

    // 1. Full-Bleed Giza West Bank Desert Plateau & Grouped Great Pyramids ONLY (Zone 0, camX = 0..1850; bleeds -1500px for 16:9 widescreen)
    html.push(
      '<svg class="w-node" style="left:-1500px;top:150px;width:2350px;height:570px" viewBox="0 0 2350 570">' +
        '<defs>' +
          '<linearGradient id="saharaHaze" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfb084" stop-opacity=".68"/><stop offset=".80" stop-color="#cf976b" stop-opacity=".55"/><stop offset="1" stop-color="#cf976b" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="plateauTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d89c60"/><stop offset=".84" stop-color="#c98b52"/><stop offset="1" stop-color="#c98b52" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="plateauSlope" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b97a46"/><stop offset=".84" stop-color="#9c6f4a"/><stop offset="1" stop-color="#9c6f4a" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="khufuLit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c67d"/><stop offset="1" stop-color="#dd9648"/></linearGradient>' +
          '<linearGradient id="khufuShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a5631"/><stop offset="1" stop-color="#783d20"/></linearGradient>' +
          '<linearGradient id="menkaureLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2be76"/><stop offset="1" stop-color="#d9954c"/></linearGradient>' +
          '<linearGradient id="desertGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c78d56"/><stop offset="1" stop-color="#9c6f4a"/></linearGradient>' +
        '</defs>' +
        // Full-width distant misty Saharan desert ridges & plateau escarpment
        '<path d="M0 398 Q380 364 820 392 T1680 380 Q2040 388 2350 412 V570 H0 Z" fill="url(#saharaHaze)"/>' +
        '<path d="M0 424 Q520 398 1040 416 T2160 426 L2350 436 V570 H0 Z" fill="url(#plateauTop)"/>' +
        '<path d="M0 442 Q640 424 1340 438 L2350 455 V570 H0 Z" fill="url(#plateauSlope)"/>' +
        // Queens small pyramid left
        '<polygon points="695,436 730,388 739,436" fill="#eec07d"/>' +
        '<polygon points="730,388 739,436 765,436" fill="#9a5a38"/>' +
        // Menkaure Pyramid
        '<polygon points="975,436 1028,446 922,446" fill="#7c4324" opacity=".32"/>' +
        '<polygon points="755,436 860,312 884,436" fill="url(#menkaureLit)"/>' +
        '<polygon points="860,312 884,436 975,436" fill="#965432"/>' +
        '<line x1="755" y1="436" x2="860" y2="312" stroke="#fdecc8" stroke-width="1.6" stroke-opacity=".75"/>' +
        '<g stroke="#fff4d6" stroke-opacity=".22" stroke-width="1">' +
          '<line x1="830" y1="348" x2="866" y2="348"/><line x1="806" y1="376" x2="872" y2="376"/><line x1="782" y1="404" x2="878" y2="404"/>' +
        '</g>' +
        // Great Pyramid of Khufu (grouped cleanly on open left Giza plateau)
        '<polygon points="1275,442 1368,456 1185,456" fill="#6b3419" opacity=".32"/>' +
        '<polygon points="875,442 1075,178 1138,442" fill="url(#khufuLit)"/>' +
        '<polygon points="1075,178 1138,442 1275,442" fill="url(#khufuShade)"/>' +
        '<line x1="875" y1="442" x2="1075" y2="178" stroke="#fff4d4" stroke-width="2" stroke-opacity=".82"/>' +
        '<g stroke="#fff4d6" stroke-opacity=".22" stroke-width="1.1">' +
          '<line x1="1042" y1="222" x2="1085" y2="222"/><line x1="1012" y1="262" x2="1094" y2="262"/>' +
          '<line x1="982" y1="302" x2="1104" y2="302"/><line x1="952" y1="342" x2="1113" y2="342"/>' +
          '<line x1="922" y1="382" x2="1123" y2="382"/><line x1="896" y1="414" x2="1131" y2="414"/>' +
        '</g>' +
        // Khafre Pyramid (grouped cleanly next to Khufu, NOT overlapping East Bank downtown)
        '<polygon points="1365,444 1435,458 1300,458" fill="#6b3419" opacity=".30"/>' +
        '<polygon points="1125,444 1245,246 1284,444" fill="#eab369"/>' +
        '<polygon points="1245,246 1284,444 1365,444" fill="#8f4e2d"/>' +
        '<polygon points="1216,294 1245,246 1254,294" fill="#f8e6c6"/>' +
        '<polygon points="1245,246 1254,294 1274,294" fill="#c89c72"/>' +
        '<line x1="1125" y1="444" x2="1245" y2="246" stroke="#fff4d6" stroke-width="1.6" stroke-opacity=".75"/>' +
        // Full-bleed warm desert slope & distant oasis ridge
        '<path d="M0 444 Q460 434 940 444 T1820 442 Q2120 446 2350 462 V570 H0 Z" fill="url(#desertGround)"/>' +
        '<g fill="#7c5b43" opacity=".22">' +
          '<ellipse cx="420" cy="442" rx="48" ry="8"/><ellipse cx="1480" cy="444" rx="42" ry="8"/><ellipse cx="1640" cy="446" rx="52" ry="9"/><ellipse cx="1920" cy="448" rx="44" ry="8"/>' +
        '</g>' +
      '</svg>'
    );

    // 2. Editorial 3-Tier Daylight Mountains (Zone 1 Highway, camX = 1850..5850 -> pxFar 518..1638; < 1580 so clear before NYC)
    html.push(
      '<svg class="w-node" style="left:380px;top:195px;width:1200px;height:535px" viewBox="0 0 1200 535">' +
        '<defs>' +
          '<linearGradient id="mtnMaskG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".16" stop-color="#fff"/><stop offset=".80" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="mtnEdgeMask"><rect x="0" y="0" width="1200" height="535" fill="url(#mtnMaskG)"/></mask>' +
          '<linearGradient id="mtnMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0f2fe" stop-opacity="0"/><stop offset="1" stop-color="#bae6fd" stop-opacity=".28"/></linearGradient>' +
        '</defs>' +
        '<g mask="url(#mtnEdgeMask)">' +
          // Distant soft alpine ridge
          '<path d="M0 500 L140 315 L290 410 L460 265 L640 390 L820 278 L1010 405 L1200 495 V535 H0 Z" fill="#38bdf8" opacity=".22"/>' +
          // Dual-facet editorial geometric peaks (sunlit left vs shaded right + crisp snow caps)
          '<polygon points="150,515 310,275 355,515" fill="#2563eb" opacity=".24"/>' +
          '<polygon points="310,275 355,515 495,515" fill="#1e3a8a" opacity=".28"/>' +
          '<polygon points="274,330 310,275 320,330" fill="#e0f2fe" opacity=".46"/>' +
          '<polygon points="410,515 620,210 676,515" fill="#0284c7" opacity=".30"/>' +
          '<polygon points="620,210 676,515 860,515" fill="#0c4a6e" opacity=".36"/>' +
          '<polygon points="569,284 620,210 634,284" fill="#f0f9ff" opacity=".52"/>' +
          '<polygon points="750,515 940,260 990,515" fill="#0ea5e9" opacity=".24"/>' +
          '<polygon points="940,260 990,515 1160,515" fill="#075985" opacity=".32"/>' +
          // Low foothills & valley atmospheric haze
          '<path d="M0 515 Q260 395 580 455 T1200 445 V535 H0 Z" fill="#0369a1" opacity=".26"/>' +
          '<rect x="0" y="385" width="1200" height="150" fill="url(#mtnMist)"/>' +
        '</g>' +
      '</svg>'
    );

    // 3. New York Twilight Art Deco Manhattan Landmarks (One WTC, Empire State, Chrysler; cleanly past PlanIt & clear of Launch #1)
    html.push(
      '<svg class="w-node" style="left:1700px;top:145px;width:620px;height:585px" viewBox="0 0 620 585">' +
        '<defs>' +
          '<linearGradient id="nycFarFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".24" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="nycFarMask"><rect x="0" y="0" width="620" height="585" fill="url(#nycFarFade)"/></mask>' +
        '</defs>' +
        '<g mask="url(#nycFarMask)">' +
          // Soft distant Midtown/Lower Manhattan silhouettes
          '<path d="M50 585 V430 H94 V350 H136 V430 H235 V335 H282 V430 H372 V315 H415 V430 H495 V360 H570 V585 Z" fill="#1e1b4b" opacity=".76"/>' +
          // One World Trade Center chamfered glass tower (x = 178)
          '<polygon points="154,585 162,210 178,195 194,210 202,585" fill="#1e1b4b"/>' +
          '<polygon points="154,585 162,210 178,585" fill="#312e81" opacity=".78"/>' +
          '<rect x="176.5" y="128" width="3" height="68" fill="#a5b4fc" opacity=".72"/>' +
          '<circle cx="178" cy="126" r="2.2" fill="#f43f5e"/>' +
          // Empire State Building (x = 316)
          '<g fill="#1e1b4b">' +
            '<rect x="284" y="310" width="64" height="275"/><rect x="294" y="218" width="44" height="92"/>' +
            '<rect x="304" y="176" width="24" height="42"/><rect x="310" y="150" width="12" height="26"/>' +
            '<rect x="314.5" y="96" width="3" height="54" fill="#c7d2fe" opacity=".82"/>' +
          '</g>' +
          '<rect x="294" y="218" width="12" height="92" fill="#3730a3" opacity=".55"/>' +
          '<rect x="307" y="178" width="18" height="4" rx="1" fill="#fde68a" opacity=".55"/>' +
          '<rect x="311" y="154" width="10" height="4" rx="1" fill="#f43f5e" opacity=".7"/>' +
          // Chrysler Building iconic terraced sunburst crown (x = 448)
          '<g fill="#1e1b4b">' +
            '<rect x="422" y="280" width="52" height="305"/><rect x="430" y="220" width="36" height="60"/>' +
            '<path d="M430 220 Q448 182 466 220 Z"/><path d="M436 196 Q448 164 460 196 Z"/>' +
            '<polygon points="443,172 448,118 453,172" fill="#c7d2fe" opacity=".78"/>' +
          '</g>' +
          '<path d="M434 218 Q448 192 462 218" stroke="#fde68a" stroke-opacity=".45" stroke-width="1.4" fill="none"/>' +
        '</g>' +
      '</svg>'
    );

    // 4. UAE Burj Khalifa, Museum of the Future & Riyadh Kingdom Centre + Al Faisaliah (starts >= 2740px so zero peek in 1920w NYC)
    html.push(
      '<svg class="w-node" style="left:2740px;top:95px;width:2150px;height:545px" viewBox="0 0 2150 545">' +
        '<defs>' +
          '<linearGradient id="gulfSkylineMaskG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".10" stop-color="#fff"/><stop offset=".90" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="gulfSkylineMask"><rect x="0" y="0" width="2150" height="545" fill="url(#gulfSkylineMaskG)"/></mask>' +
        '</defs>' +
        '<g mask="url(#gulfSkylineMask)">' +
          // Distant Dubai Marina & Sheikh Zayed Road clusters (x = 200..940)
          '<g fill="#0c4a6e" opacity=".46">' +
            '<rect x="200" y="355" width="48" height="190"/><polygon points="264,545 264,295 308,325 308,545"/>' +
            '<polygon points="328,545 328,270 368,242 368,545"/><rect x="562" y="340" width="52" height="205"/>' +
            '<rect x="810" y="325" width="54" height="220"/><polygon points="880,545 880,268 928,295 928,545"/>' +
          '</g>' +
          // BURJ KHALIFA sculpted 7-tier spiraled setbacks + sunlit glass spine (x = 468 -> 3208)
          '<g>' +
            '<rect x="430" y="425" width="76" height="120" fill="#075985"/>' +
            '<rect x="438" y="340" width="60" height="85" fill="#0c4a6e"/>' +
            '<rect x="445" y="265" width="46" height="75" fill="#075985"/>' +
            '<rect x="451" y="200" width="34" height="65" fill="#0c4a6e"/>' +
            '<rect x="456" y="146" width="24" height="54" fill="#075985"/>' +
            '<rect x="461" y="100" width="14" height="46" fill="#0c4a6e"/>' +
            '<rect x="464.5" y="62" width="7" height="38" fill="#0ea5e9" opacity=".68"/>' +
            '<rect x="467" y="16" width="2" height="48" fill="#e0f2fe" opacity=".82"/>' +
            '<rect x="430" y="425" width="10" height="120" fill="#38bdf8" opacity=".24"/>' +
            '<rect x="438" y="340" width="8" height="85" fill="#38bdf8" opacity=".28"/>' +
            '<rect x="445" y="265" width="6" height="75" fill="#38bdf8" opacity=".32"/>' +
          '</g>' +
          // MUSEUM OF THE FUTURE asymmetric metallic torus with oval void cutout (x = 685)
          '<g>' +
            '<rect x="605" y="510" width="160" height="35" rx="6" fill="#075985" opacity=".7"/>' +
            '<path fill-rule="evenodd" d="M685 366 C738 366 764 405 758 456 C752 505 714 522 682 522 C640 522 614 486 620 434 C625 390 652 366 685 366 Z M686 406 C662 406 650 422 648 446 C646 472 662 486 684 486 C708 486 724 470 724 446 C724 420 708 406 686 406 Z" fill="#0c4a6e" opacity=".78"/>' +
            '<path d="M632 426 Q675 384 735 414 M636 472 Q685 508 740 472" stroke="#7dd3fc" stroke-opacity=".46" stroke-width="2" fill="none"/>' +
          '</g>' +
          // RIYADH AL FAISALIAH TOWER + GOLDEN ORB (x = 1235) & KINGDOM CENTRE SKYBRIDGE (x = 1490)
          '<g fill="#0c4a6e" opacity=".62">' +
            '<polygon points="1182,545 1228,202 1242,202 1288,545"/>' +
            '<polygon points="1204,545 1232,202 1238,202 1266,545" fill="#075985"/>' +
            '<circle cx="1235" cy="244" r="17" fill="#fbbf24" opacity=".92"/><circle cx="1231" cy="239" r="6" fill="#fef08a" opacity=".8"/>' +
            '<rect x="1233.5" y="138" width="3" height="64" fill="#bae6fd" opacity=".82"/>' +
            // KINGDOM CENTRE parabolic tower with inverted-catenary sky cutout & skybridge
            '<path fill-rule="evenodd" d="M1426 545 L1434 166 H1462 L1466 292 Q1492 365 1518 292 L1522 166 H1550 L1558 545 Z M1468 184 L1516 184 L1512 292 Q1492 332 1472 292 Z" fill="#075985"/>' +
            '<rect x="1450" y="176" width="84" height="10" rx="3" fill="#38bdf8" opacity=".85"/>' +
            // KAFD faceted crystalline towers right (x = 1650..1950)
            '<polygon points="1650,545 1650,315 1694,270 1722,320 1722,545"/>' +
            '<polygon points="1748,545 1748,248 1794,225 1818,275 1818,545" fill="#075985"/>' +
            '<rect x="1845" y="300" width="66" height="245"/>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );

    // 5. AI Cosmos Sweeping Geometric Nebula, Ringed Exoplanet & Neural Constellation (1920w safe, Zone 5B & Finale)
    html.push(
      '<svg class="w-node" style="left:4450px;top:-135px;width:3200px;height:660px" viewBox="0 0 3200 660">' +
        '<defs>' +
          '<linearGradient id="nebulaA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#312e81" stop-opacity=".28"/><stop offset=".5" stop-color="#0284c7" stop-opacity=".18"/><stop offset="1" stop-color="#0f172a" stop-opacity="0"/></linearGradient>' +
        '</defs>' +
        // Editorial nebula cloud ribbons
        '<path d="M120 340 Q620 150 1160 280 T2240 220 T3080 310 V540 Q2420 420 1760 470 T620 430 Z" fill="url(#nebulaA)"/>' +
        '<path d="M360 190 Q980 65 1540 215 T2840 165 V300 Q2040 245 1420 295 T360 275 Z" fill="#38bdf8" opacity=".06"/>' +
        // Stylized two-tone ringed exoplanet peeking softly far left
        '<g transform="translate(880,195)" opacity=".62">' +
          '<ellipse cx="0" cy="4" rx="82" ry="16" transform="rotate(-14)" fill="none" stroke="#38bdf8" stroke-opacity=".38" stroke-width="5"/>' +
          '<circle cx="0" cy="0" r="34" fill="#1e3a8a"/>' +
          '<path d="M-24 -24 A34 34 0 0 1 24 24 A28 28 0 0 0 -24 -24 Z" fill="#38bdf8" opacity=".32"/>' +
          '<path d="M-78 16 A82 16 -14 0 0 78 -8" fill="none" stroke="#bae6fd" stroke-opacity=".55" stroke-width="3.5"/>' +
        '</g>' +
        // Multi-tier neural constellation mesh & glowing node rings
        '<g stroke="#38bdf8" stroke-opacity=".28" stroke-width="1.6" fill="none">' +
          '<path d="M420 180 L670 110 L960 210 L1270 100 L1610 185 L1960 95 L2340 175 L2720 115"/>' +
          '<path d="M540 340 L810 270 L1120 355 L1440 245 L1780 330 L2140 250 L2520 325"/>' +
          '<path d="M670 110 L810 270 M960 210 L810 270 M1270 100 L1440 245 M1610 185 L1780 330 M1960 95 L2140 250 M2340 175 L2520 325"/>' +
        '</g>' +
        '<g>' +
          '<circle cx="670" cy="110" r="11" fill="#38bdf8" opacity=".16"/><circle cx="670" cy="110" r="4.5" fill="#7dd3fc"/>' +
          '<circle cx="1270" cy="100" r="12" fill="#f59e0b" opacity=".18"/><circle cx="1270" cy="100" r="5" fill="#fde68a"/>' +
          '<circle cx="1610" cy="185" r="10" fill="#38bdf8" opacity=".16"/><circle cx="1610" cy="185" r="4" fill="#7dd3fc"/>' +
          '<circle cx="1960" cy="95" r="12" fill="#38bdf8" opacity=".18"/><circle cx="1960" cy="95" r="5" fill="#bae6fd"/>' +
          '<circle cx="1440" cy="245" r="11" fill="#34d399" opacity=".18"/><circle cx="1440" cy="245" r="4.5" fill="#6ee7b7"/>' +
          '<circle cx="2340" cy="175" r="10" fill="#38bdf8" opacity=".16"/><circle cx="2340" cy="175" r="4" fill="#7dd3fc"/>' +
        '</g>' +
      '</svg>'
    );

    return html.join('');
  }

  /* ================= EDITORIAL PALM & FELUCCA VECTOR HELPERS ================= */
  function editorialPalm(x, y, scale, flip) {
    var sx = flip ? -scale : scale;
    return '' +
      '<g transform="translate(' + x + ',' + y + ') scale(' + sx + ',' + scale + ')">' +
        '<path d="M-3 0 Q-1 -42 8 -82 L13 -81 Q5 -42 3 0 Z" fill="#5c3d2e"/>' +
        '<path d="M0 -8 Q2 -42 9 -79 L11 -79 Q4 -42 1 -8 Z" fill="#7c523c" opacity=".65"/>' +
        '<ellipse cx="10" cy="-77" rx="3.5" ry="2.2" fill="#b45309"/>' +
        '<g fill="#1f513f">' +
          '<path d="M10 -82 Q-12 -96 -28 -74 Q-10 -80 10 -82 Z"/>' +
          '<path d="M10 -82 Q-8 -104 6 -108 Q6 -94 10 -82 Z"/>' +
          '<path d="M10 -82 Q24 -102 40 -78 Q22 -84 10 -82 Z"/>' +
        '</g>' +
        '<g fill="#2f7256">' +
          '<path d="M10 -83 Q-18 -88 -34 -62 Q-14 -72 10 -83 Z"/>' +
          '<path d="M10 -83 Q10 -98 28 -96 Q18 -86 10 -83 Z"/>' +
          '<path d="M10 -83 Q30 -88 46 -62 Q24 -74 10 -83 Z"/>' +
          '<path d="M10 -82 Q-4 -72 -18 -54 Q0 -64 10 -82 Z"/>' +
        '</g>' +
      '</g>';
  }

  function feluccaSvg(x, y, s, flip) {
    var sx = flip ? -s : s;
    return '' +
      '<g transform="translate(' + x + ',' + y + ') scale(' + sx + ',' + s + ')">' +
        '<g class="felucca-drift">' +
          // Subtle upside-down sail reflection on the Nile water
          '<polygon points="-14,6 24,6 6,34" fill="#fffbeb" opacity=".18"/>' +
          // Lateen diagonal yardarm mast
          '<line x1="-22" y1="-22" x2="26" y2="-66" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line x1="-2" y1="-2" x2="-2" y2="-48" stroke="#5c3d2e" stroke-width="2"/>' +
          // Crisp luminous lateen sail + subtle fold shadow
          '<path d="M-21 -23 L25 -65 Q18 -30 -4 -6 Z" fill="#fffbeb"/>' +
          '<path d="M11 -49 L25 -65 Q14 -26 -4 -6 Q7 -26 11 -49 Z" fill="#e2e8f0" opacity=".75"/>' +
          // Mahogany boat hull + amber trim
          '<path d="M-30 -6 Q-20 6 0 6 L28 6 Q36 -2 39 -9 L-30 -6 Z" fill="#451a03"/>' +
          '<path d="M-28 -6 L37 -8 L35 -4 L-26 -3 Z" fill="#b45309"/>' +
          '<circle cx="33" cy="-10" r="2" fill="#fde047"/>' +
        '</g>' +
      '</g>';
  }

  /* ================= MID PARALLAX LAYER (0.60x X, 1.0x Y) ================= */
  function buildMidLayer() {
    var html = [];

    // 1. Full-Bleed Cairo East Bank Skyline, Detailed Cairo Tower, Citadel & THE EGYPTIAN NILE RIVER (left: -1500px so 16:9 widescreen has zero cutoff!)
    html.push(
      '<svg class="w-node" style="left:-1500px;top:230px;width:4780px;height:490px" viewBox="0 0 4780 490">' +
        '<defs>' +
          '<clipPath id="cairoTowerClip"><path d="M1801 188 Q1804 278 1796 368 H1820 Q1812 278 1815 188 Z"/></clipPath>' +
          '<linearGradient id="nileGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#154c79"/><stop offset=".52" stop-color="#1d6f9e"/><stop offset="1" stop-color="#2888b3"/></linearGradient>' +
          '<linearGradient id="nileFadeG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="nileRightMask"><rect x="0" y="366" width="4150" height="124" fill="url(#nileFadeG)"/></mask>' +
          '<linearGradient id="bankGrad" gradientUnits="userSpaceOnUse" x1="2800" y1="0" x2="3920" y2="0"><stop offset="0" stop-color="#224a42" stop-opacity="1"/><stop offset="1" stop-color="#316655" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="frontBankGrad" gradientUnits="userSpaceOnUse" x1="2800" y1="0" x2="3920" y2="0"><stop offset="0" stop-color="#316655" stop-opacity=".86"/><stop offset="1" stop-color="#316655" stop-opacity="0"/></linearGradient>' +
        '</defs>' +

        // East Bank Zamalek & Downtown Cairo skyline band (x = 1620..2150 -> world +120..+650, clear of Giza Pyramids!)
        '<g fill="#3d5575" opacity=".78">' +
          '<rect x="1620" y="294" width="44" height="74"/><rect x="1674" y="268" width="48" height="100"/>' +
          '<rect x="1732" y="286" width="40" height="82"/><rect x="1846" y="262" width="54" height="106"/>' +
          '<rect x="1910" y="290" width="48" height="78"/><rect x="1966" y="248" width="60" height="120"/>' +
          '<rect x="2036" y="274" width="48" height="94"/><rect x="2094" y="288" width="56" height="80"/>' +
        '</g>' +

        // Crisper midground Cairo towers with sunlit accent edges & warm dawn window slits
        '<g fill="#243652">' +
          '<rect x="1648" y="286" width="46" height="82"/><rect x="1648" y="286" width="4" height="82" fill="#647fa3"/>' +
          '<rect x="1712" y="270" width="52" height="98"/><rect x="1712" y="270" width="4" height="98" fill="#647fa3"/>' +
          '<rect x="1868" y="278" width="52" height="90"/><rect x="1868" y="278" width="4" height="90" fill="#647fa3"/>' +
          '<rect x="1946" y="258" width="62" height="110"/><rect x="1946" y="258" width="5" height="110" fill="#647fa3"/>' +
          '<rect x="2022" y="296" width="52" height="72"/>' +
        '</g>' +
        '<g fill="#fde68a" opacity=".40">' +
          '<rect x="1658" y="300" width="26" height="3"/><rect x="1658" y="314" width="26" height="3"/>' +
          '<rect x="1722" y="284" width="30" height="3"/><rect x="1722" y="298" width="30" height="3"/><rect x="1722" y="312" width="30" height="3"/>' +
          '<rect x="1878" y="292" width="30" height="3"/><rect x="1878" y="306" width="30" height="3"/>' +
          '<rect x="1960" y="274" width="36" height="3"/><rect x="1960" y="288" width="36" height="3"/><rect x="1960" y="302" width="36" height="3"/>' +
        '</g>' +

        // Authentic CAIRO TOWER centered at x = 1808 (mid +308, cleanly clear right of Mohamed's head at +248)
        '<g id="cairoTower">' +
          '<path d="M1801 188 Q1804 278 1796 368 H1820 Q1812 278 1815 188 Z" fill="#cbd5e1"/>' +
          '<g clip-path="url(#cairoTowerClip)" stroke="#334155" stroke-width="1.35" opacity=".72">' +
            '<path d="M1790 190 L1826 246 M1790 218 L1826 274 M1790 246 L1826 302 M1790 274 L1826 330 M1790 302 L1826 358 M1790 330 L1826 386"/>' +
            '<path d="M1826 190 L1790 246 M1826 218 L1790 274 M1826 246 L1790 302 M1826 274 L1790 330 M1826 302 L1790 358 M1826 330 L1790 386"/>' +
          '</g>' +
          '<path d="M1796 194 Q1808 186 1820 194 L1816 186 H1800 Z" fill="#475569"/>' +
          '<rect x="1791" y="172" width="34" height="14" rx="4" fill="#e2e8f0"/>' +
          '<rect x="1794" y="176" width="28" height="5" rx="2" fill="#38bdf8"/>' +
          '<rect x="1798" y="164" width="20" height="8" rx="3" fill="#94a3b8"/>' +
          '<rect x="1806.5" y="114" width="3" height="50" fill="#cbd5e1"/>' +
          '<circle cx="1808" cy="113" r="2.2" fill="#f59e0b"/>' +
        '</g>' +

        // Islamic Cairo Citadel Dome & Dual Pencil Minarets centered cleanly at x = 2190..2360 (clear RIGHT of Play Store IDE badge!)
        '<g fill="#2e4463">' +
          '<path d="M2190 368 V324 H2360 V368 Z"/>' +
          '<path d="M2243 324 Q2275 278 2307 324 Z" fill="#3d5575"/>' +
          '<rect x="2273.5" y="284" width="3" height="14"/>' +
          '<rect x="2223" y="236" width="8" height="90"/><polygon points="2222,236 2227,212 2232,236"/><rect x="2220" y="266" width="14" height="4" rx="1"/>' +
          '<rect x="2319" y="236" width="8" height="90"/><polygon points="2318,236 2323,212 2328,236"/><rect x="2316" y="266" width="14" height="4" rx="1"/>' +
        '</g>' +

        // Multi-Arch Cairo Nile Bridge (x = 2420..3160) spanning gently into Ch.1
        '<g id="cairoBridge">' +
          '<rect x="2420" y="330" width="740" height="12" rx="2" fill="#334155"/>' +
          '<rect x="2420" y="326" width="740" height="4" fill="#64748b"/>' +
          '<path d="M2420 342 H3160 V368 H3130 V356 A62 18 0 0 0 3006 356 V368 H2976 V356 A62 18 0 0 0 2852 356 V368 H2822 V356 A62 18 0 0 0 2698 356 V368 H2668 V356 A62 18 0 0 0 2544 356 V368 H2514 V356 A46 18 0 0 0 2420 356 Z" fill="#1e293b"/>' +
          '<g fill="#fef08a" opacity=".88">' +
            '<circle cx="2480" cy="318" r="2.2"/><circle cx="2600" cy="318" r="2.2"/><circle cx="2720" cy="318" r="2.2"/>' +
            '<circle cx="2840" cy="318" r="2.2"/><circle cx="2960" cy="318" r="2.2"/><circle cx="3080" cy="318" r="2.2"/>' +
          '</g>' +
        '</g>' +

        // Organic Curved Nile Riverbanks fading smoothly before ICT Misr / PlanIt
        '<path d="M0 354 Q340 342 680 356 T1360 348 T2060 358 T2760 349 T3460 358 L4120 368 H0 Z" fill="url(#bankGrad)"/>' +
        '<path d="M0 364 Q360 354 740 365 T1520 360 T2320 366 T3120 360 L4120 370 V374 H0 Z" fill="url(#frontBankGrad)"/>' +

        // THE FAMOUS EGYPTIAN NILE RIVER (full-bleed from far left x=0 and cleanly masked by x=4200)
        '<rect x="0" y="366" width="4200" height="124" fill="url(#nileGrad)" mask="url(#nileRightMask)"/>' +
        // Inverted Cairo Tower, Citadel & Dawn Solar Reflections + Shimmer Highlights
        '<rect x="1802" y="368" width="12" height="96" fill="#e2e8f0" opacity=".10"/>' +
        '<rect x="1320" y="372" width="460" height="8" rx="4" fill="#f5c67a" opacity=".24"/>' +
        '<rect x="1380" y="388" width="340" height="5" rx="2.5" fill="#fde68a" opacity=".26"/>' +
        '<rect x="1440" y="405" width="220" height="4" rx="2" fill="#f5c67a" opacity=".22"/>' +
        '<g class="nile-shimmer" fill="#7dd3fc">' +
          '<rect x="260" y="394" width="160" height="3" rx="1.5"/><rect x="540" y="428" width="190" height="3" rx="1.5"/>' +
          '<rect x="880" y="392" width="150" height="3" rx="1.5"/><rect x="1140" y="424" width="190" height="3" rx="1.5"/>' +
          '<rect x="1880" y="396" width="160" height="3" rx="1.5"/><rect x="2180" y="440" width="210" height="3" rx="1.5"/>' +
          '<rect x="2620" y="404" width="170" height="3" rx="1.5"/><rect x="3160" y="426" width="180" height="3" rx="1.5"/>' +
          '<rect x="3520" y="394" width="130" height="3" rx="1.5"/>' +
        '</g>' +

        // Sculpted Editorial Date Palm Groves along the Nile curves
        editorialPalm(560, 366, 0.96, false) +
        editorialPalm(620, 366, 0.80, true) +
        editorialPalm(920, 366, 1.04, false) +
        editorialPalm(1285, 366, 0.96, false) +
        editorialPalm(1340, 366, 0.78, true) +
        editorialPalm(2365, 366, 0.92, false) +
        editorialPalm(3220, 366, 0.98, true) +
        editorialPalm(3280, 366, 0.80, false) +
        editorialPalm(3700, 366, 0.88, false) +

        // Iconic Egyptian Felucca Sailboats gliding in clear Nile vistas (clear of Mohamed +248 & Roadster)
        feluccaSvg(1140, 414, 1.05, false) +
        feluccaSvg(1585, 422, 0.94, true) +
        feluccaSvg(2545, 418, 0.90, false) +

        // Editorial Steel PlanIt Construction Crane + Under-Construction Skeletal Frame (-1500 + 4280 = +2780 behind PlanIt)
        '<g transform="translate(4255,92)">' +
          // Skeletal under-construction commercial frame (two-tone editorial steel + safety strips)
          '<g transform="translate(-145,168)">' +
            '<rect x="0" y="0" width="166" height="170" fill="#0f172a" fill-opacity=".35"/>' +
            '<rect x="0" y="0" width="8" height="170" fill="#475569"/>' +
            '<rect x="54" y="0" width="7" height="170" fill="#334155"/>' +
            '<rect x="108" y="0" width="7" height="170" fill="#475569"/>' +
            '<rect x="158" y="0" width="8" height="170" fill="#334155"/>' +
            '<rect x="-4" y="0" width="174" height="8" rx="2" fill="#64748b"/>' +
            '<rect x="-4" y="54" width="174" height="8" rx="2" fill="#475569"/>' +
            '<rect x="-4" y="108" width="174" height="8" rx="2" fill="#475569"/>' +
            '<rect x="-4" y="162" width="174" height="10" rx="2" fill="#1e293b"/>' +
            // Floor glass panels on lower two bays
            '<rect x="10" y="66" width="40" height="38" rx="2" fill="#38bdf8" fill-opacity=".24"/>' +
            '<rect x="64" y="66" width="40" height="38" rx="2" fill="#38bdf8" fill-opacity=".18"/>' +
            '<rect x="10" y="120" width="40" height="38" rx="2" fill="#7dd3fc" fill-opacity=".32"/>' +
            '<rect x="64" y="120" width="40" height="38" rx="2" fill="#38bdf8" fill-opacity=".28"/>' +
            '<rect x="118" y="120" width="36" height="38" rx="2" fill="#f59e0b" fill-opacity=".26"/>' +
            // Cross bracing and safety guardrail band
            '<path d="M8 8 L54 54 M54 8 L8 54 M108 54 L158 108" stroke="#64748b" stroke-width="2.2" opacity=".75"/>' +
            '<rect x="0" y="45" width="166" height="5" fill="#f59e0b" opacity=".82"/>' +
          '</g>' +
          // Pedestal base & cross-braced lattice crane mast
          '<rect x="28" y="322" width="58" height="18" rx="3" fill="#1e293b"/>' +
          '<rect x="40" y="64" width="34" height="260" fill="#d97706" fill-opacity=".12"/>' +
          '<rect x="40" y="64" width="5" height="260" fill="#f59e0b"/>' +
          '<rect x="69" y="64" width="5" height="260" fill="#b45309"/>' +
          '<path d="M44 74 H70 M44 114 H70 M44 154 H70 M44 194 H70 M44 234 H70 M44 274 H70 M44 314 H70" stroke="#f59e0b" stroke-width="2.5"/>' +
          '<path d="M44 74 L70 114 L44 154 L70 194 L44 234 L70 274 L44 314" stroke="#f59e0b" stroke-width="2.2" fill="none"/>' +
          '<path d="M70 74 L44 114 L70 154 L44 194 L70 234 L44 274 L70 314" stroke="#b45309" stroke-width="2.2" fill="none"/>' +
          // Slewing ring & enclosed glass operator cabin
          '<rect x="35" y="56" width="44" height="10" rx="3" fill="#334155"/>' +
          '<path d="M74 36 H94 L98 62 H74 Z" fill="#1e293b"/>' +
          '<polygon points="78,40 91,40 93,56 78,56" fill="#7dd3fc"/>' +
          // Top apex cathead + horizontal truss jib + tension stays
          '<polygon points="44,58 57,10 70,58" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linejoin="round"/>' +
          '<line x1="57" y1="12" x2="-92" y2="54" stroke="#cbd5e1" stroke-width="2.5"/>' +
          '<line x1="57" y1="12" x2="262" y2="54" stroke="#cbd5e1" stroke-width="2.5"/>' +
          '<rect x="-102" y="52" width="376" height="16" fill="#f59e0b" fill-opacity=".2"/>' +
          '<line x1="-102" y1="52" x2="274" y2="52" stroke="#f59e0b" stroke-width="4"/>' +
          '<line x1="-102" y1="68" x2="274" y2="68" stroke="#d97706" stroke-width="4"/>' +
          '<path d="M-92 68 L-70 52 L-48 68 L-26 52 L-4 68 L18 52 M88 52 L112 68 L136 52 L160 68 L184 52 L208 68 L232 52 L256 68" stroke="#f59e0b" stroke-width="2.4" fill="none"/>' +
          // Counterweight concrete blocks
          '<rect x="-98" y="38" width="24" height="34" rx="2" fill="#334155"/>' +
          '<rect x="-71" y="42" width="20" height="30" rx="2" fill="#475569"/>' +
          '<circle cx="272" cy="49" r="3.5" fill="#ef4444" class="andon-red"/>' +
          // Moving trolley + swinging modular steel I-beam unit
          '<g transform="translate(206,66)"><g class="crane-swing">' +
            '<rect x="-14" y="0" width="28" height="8" rx="3" fill="#334155"/>' +
            '<line x1="-6" y1="8" x2="-6" y2="108" stroke="#cbd5e1" stroke-width="2.2"/>' +
            '<line x1="6" y1="8" x2="6" y2="108" stroke="#94a3b8" stroke-width="2.2"/>' +
            '<rect x="-11" y="106" width="22" height="10" rx="3" fill="#f59e0b"/>' +
            '<path d="M0 116 L-26 130 M0 116 L26 130" stroke="#94a3b8" stroke-width="2"/>' +
            '<rect x="-34" y="130" width="68" height="10" rx="2" fill="#0284c7"/>' +
            '<rect x="-26" y="140" width="52" height="12" fill="#0369a1"/>' +
            '<rect x="-34" y="152" width="68" height="10" rx="2" fill="#38bdf8"/>' +
          '</g></g>' +
        '</g>' +
      '</svg>'
    );

    // 2. NYC Dusk Midground Skyscrapers + Neo-Gothic Brooklyn Bridge (left: 3320px, ends cleanly at 4600 before Gulf)
    html.push(
      '<svg class="w-node" style="left:3320px;top:195px;width:1280px;height:525px" viewBox="0 0 1280 525">' +
        '<defs>' +
          '<linearGradient id="nycMidFadeG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="260" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
          '<mask id="nycMidMask"><rect x="0" y="0" width="260" height="525" fill="url(#nycMidFadeG)"/><rect x="260" y="0" width="1020" height="525" fill="#fff"/></mask>' +
          '<linearGradient id="bridgeStoneLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient>' +
          '<linearGradient id="bridgeStoneShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#475569"/></linearGradient>' +
        '</defs>' +
        '<g mask="url(#nycMidMask)">' +
          // Distant dusk skyline layer for atmospheric depth behind mid-rise blocks
          '<g fill="#312e81" opacity=".58">' +
            '<rect x="70" y="210" width="68" height="315"/><rect x="155" y="135" width="76" height="390"/>' +
            '<rect x="255" y="175" width="72" height="350"/><rect x="355" y="95" width="82" height="430"/>' +
            '<rect x="465" y="160" width="74" height="365"/><rect x="570" y="120" width="84" height="405"/>' +
            '<rect x="685" y="195" width="72" height="330"/>' +
          '</g>' +
          // Two-tone flat-vector NYC skyscrapers with setbacks, penthouses & rooftop water towers
          // Building A (left transition block)
          '<g transform="translate(150,215)">' +
            '<rect x="0" y="24" width="66" height="286" fill="#1e1b4b"/><rect x="66" y="24" width="24" height="286" fill="#0f172a"/>' +
            '<rect x="14" y="0" width="38" height="24" fill="#312e81"/><rect x="52" y="0" width="14" height="24" fill="#1e1b4b"/>' +
            '<g fill="#fbbf24" opacity=".78"><rect x="10" y="42" width="10" height="12" rx="1"/><rect x="28" y="42" width="10" height="12" rx="1"/><rect x="46" y="42" width="10" height="12" rx="1"/><rect x="10" y="72" width="10" height="12" rx="1"/><rect x="46" y="72" width="10" height="12" rx="1"/><rect x="28" y="102" width="10" height="12" rx="1"/></g>' +
            '<g fill="#38bdf8" opacity=".48"><rect x="28" y="72" width="10" height="12" rx="1"/><rect x="10" y="102" width="10" height="12" rx="1"/><rect x="46" y="102" width="10" height="12" rx="1"/></g>' +
          '</g>' +
          // Building B (Stepped masonry tower + rooftop water tower)
          '<g transform="translate(262,126)">' +
            '<rect x="0" y="46" width="84" height="353" fill="#1e293b"/><rect x="84" y="46" width="28" height="353" fill="#0f172a"/>' +
            '<rect x="12" y="16" width="60" height="30" fill="#334155"/><rect x="72" y="16" width="18" height="30" fill="#1e293b"/>' +
            // Classic NYC cedar water tower on steel legs
            '<line x1="22" y1="16" x2="26" y2="-10" stroke="#475569" stroke-width="2.2"/><line x1="44" y1="16" x2="40" y2="-10" stroke="#475569" stroke-width="2.2"/>' +
            '<rect x="23" y="-26" width="20" height="18" rx="2" fill="#9a3412"/><rect x="36" y="-26" width="7" height="18" fill="#7c2d12"/>' +
            '<polygon points="21,-26 33,-36 45,-26" fill="#475569"/>' +
            '<g fill="#fde68a" opacity=".76"><rect x="12" y="64" width="14" height="14" rx="1"/><rect x="35" y="64" width="14" height="14" rx="1"/><rect x="58" y="64" width="14" height="14" rx="1"/><rect x="12" y="96" width="14" height="14" rx="1"/><rect x="58" y="96" width="14" height="14" rx="1"/><rect x="35" y="128" width="14" height="14" rx="1"/></g>' +
            '<g fill="#7dd3fc" opacity=".45"><rect x="35" y="96" width="14" height="14" rx="1"/><rect x="12" y="128" width="14" height="14" rx="1"/><rect x="58" y="128" width="14" height="14" rx="1"/></g>' +
          '</g>' +
          // Building C (Sleek FinTech glass monolith with cyan Crown band)
          '<g transform="translate(394,88)">' +
            '<rect x="0" y="34" width="88" height="403" fill="#172554"/><rect x="88" y="34" width="32" height="403" fill="#0b1332"/>' +
            '<rect x="18" y="8" width="54" height="26" fill="#1e3a8a"/><rect x="72" y="8" width="20" height="26" fill="#172554"/>' +
            '<line x1="45" y1="8" x2="45" y2="-28" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="45" cy="-28" r="3" fill="#f43f5e" class="andon-red"/>' +
            '<rect x="0" y="34" width="88" height="4" fill="#38bdf8" opacity=".82"/>' +
            '<g fill="#38bdf8" opacity=".52"><rect x="12" y="54" width="64" height="6" rx="1"/><rect x="12" y="76" width="64" height="6" rx="1"/><rect x="12" y="98" width="42" height="6" rx="1"/><rect x="12" y="142" width="64" height="6" rx="1"/><rect x="12" y="186" width="48" height="6" rx="1"/></g>' +
            '<g fill="#fbbf24" opacity=".78"><rect x="12" y="120" width="64" height="6" rx="1"/><rect x="12" y="164" width="64" height="6" rx="1"/></g>' +
          '</g>' +
          // Building D (DUMBO Loft Building + rooftop water tank)
          '<g transform="translate(534,175)">' +
            '<rect x="0" y="20" width="76" height="330" fill="#1e1b4b"/><rect x="76" y="20" width="26" height="330" fill="#0f172a"/>' +
            '<line x1="50" y1="20" x2="54" y2="-4" stroke="#475569" stroke-width="2"/><rect x="48" y="-18" width="18" height="15" rx="2" fill="#9a3412"/><polygon points="46,-18 57,-27 68,-18" fill="#475569"/>' +
            '<g fill="#fbbf24" opacity=".72"><rect x="12" y="40" width="12" height="14" rx="1"/><rect x="34" y="40" width="12" height="14" rx="1"/><rect x="54" y="40" width="12" height="14" rx="1"/><rect x="12" y="72" width="12" height="14" rx="1"/><rect x="54" y="72" width="12" height="14" rx="1"/></g>' +
            '<g fill="#38bdf8" opacity=".42"><rect x="34" y="72" width="12" height="14" rx="1"/><rect x="12" y="104" width="12" height="14" rx="1"/><rect x="34" y="104" width="12" height="14" rx="1"/></g>' +
          '</g>' +
          // Neo-Gothic Brooklyn Bridge (twin limestone double-arch towers, catenary cables, diagonal stays, deck lights)
          '<g transform="translate(650,95)">' +
            // Catenary main suspension cables (back + coral dusk accent front)
            '<path d="M-12 246 Q55 215 112 96 Q256 266 400 96 Q456 215 535 248" fill="none" stroke="#fb7185" stroke-width="4" opacity=".78"/>' +
            '<path d="M-12 252 Q55 221 112 102 Q256 272 400 102 Q456 221 535 254" fill="none" stroke="#f43f5e" stroke-width="2.2" opacity=".48"/>' +
            // Vertical suspenders & Roebling radial stay cables
            '<g stroke="#fda4af" stroke-width="1.35" opacity=".48">' +
              '<line x1="150" y1="158" x2="150" y2="305"/><line x1="185" y1="182" x2="185" y2="305"/><line x1="220" y1="196" x2="220" y2="305"/>' +
              '<line x1="256" y1="200" x2="256" y2="305"/><line x1="292" y1="196" x2="292" y2="305"/><line x1="327" y1="182" x2="327" y2="305"/>' +
              '<line x1="362" y1="158" x2="362" y2="305"/>' +
              '<line x1="112" y1="98" x2="20" y2="305"/><line x1="112" y1="98" x2="55" y2="305"/><line x1="112" y1="98" x2="175" y2="305"/><line x1="112" y1="98" x2="235" y2="305"/>' +
              '<line x1="400" y1="98" x2="275" y2="305"/><line x1="400" y1="98" x2="335" y2="305"/><line x1="400" y1="98" x2="455" y2="305"/><line x1="400" y1="98" x2="495" y2="305"/>' +
            '</g>' +
            // Roadway truss deck + warm deck lamps
            '<rect x="-15" y="302" width="555" height="14" rx="2" fill="#1e293b"/>' +
            '<rect x="-15" y="302" width="555" height="3.5" fill="#fb7185" opacity=".7"/>' +
            '<g fill="#fde047" opacity=".88">' +
              '<circle cx="40" cy="297" r="2.8"/><circle cx="165" cy="297" r="2.8"/><circle cx="215" cy="297" r="2.8"/>' +
              '<circle cx="256" cy="297" r="2.8"/><circle cx="297" cy="297" r="2.8"/><circle cx="347" cy="297" r="2.8"/><circle cx="465" cy="297" r="2.8"/>' +
            '</g>' +
            // West Gothic Limestone Tower
            '<g transform="translate(82,82)">' +
              '<rect x="0" y="14" width="60" height="334" fill="url(#bridgeStoneLit)"/><rect x="46" y="14" width="14" height="334" fill="url(#bridgeStoneShade)"/>' +
              '<rect x="-4" y="6" width="68" height="12" rx="2" fill="#cbd5e1"/><rect x="46" y="6" width="18" height="12" rx="2" fill="#64748b"/>' +
              '<path d="M11 215 V86 Q19 56 27 86 V215 Z" fill="#1e1b4b"/>' +
              '<path d="M33 215 V86 Q41 56 49 86 V215 Z" fill="#1e1b4b"/>' +
              '<rect x="11" y="236" width="38" height="112" fill="#0f172a" opacity=".45"/>' +
            '</g>' +
            // East Gothic Limestone Tower
            '<g transform="translate(370,82)">' +
              '<rect x="0" y="14" width="60" height="334" fill="url(#bridgeStoneLit)"/><rect x="46" y="14" width="14" height="334" fill="url(#bridgeStoneShade)"/>' +
              '<rect x="-4" y="6" width="68" height="12" rx="2" fill="#cbd5e1"/><rect x="46" y="6" width="18" height="12" rx="2" fill="#64748b"/>' +
              '<path d="M11 215 V86 Q19 56 27 86 V215 Z" fill="#1e1b4b"/>' +
              '<path d="M33 215 V86 Q41 56 49 86 V215 Z" fill="#1e1b4b"/>' +
              '<rect x="11" y="236" width="38" height="112" fill="#0f172a" opacity=".45"/>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );

    // 3. Underground Server Vault: Steel Arches, Cable Tray, Pendant Cones, 4 DB Silos & 4 Server Racks (Y: 1185..1870)
    html.push(
      '<svg class="w-node" style="left:3320px;top:1185px;width:3860px;height:685px" viewBox="0 0 3860 685">' +
        '<defs>' +
          '<linearGradient id="vaultBeamGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".18"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="dbSiloGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f172a"/><stop offset=".35" stop-color="#1e293b"/><stop offset=".75" stop-color="#334155"/><stop offset="1" stop-color="#091020"/></linearGradient>' +
          '<linearGradient id="rackGlowGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#060b16"/></linearGradient>' +
        '</defs>' +
        // 5 Reinforced Steel Tunnel Arch Ribs
        '<g fill="none" stroke="#1e293b" stroke-width="24">' +
          '<path d="M170 685 V215 Q375 52 580 215 V685"/>' +
          '<path d="M970 685 V215 Q1175 52 1380 215 V685"/>' +
          '<path d="M1770 685 V215 Q1975 52 2180 215 V685"/>' +
          '<path d="M2570 685 V215 Q2775 52 2980 215 V685"/>' +
          '<path d="M3310 685 V215 Q3505 52 3700 215 V685"/>' +
        '</g>' +
        '<g fill="none" stroke="#38bdf8" stroke-opacity=".24" stroke-width="2">' +
          '<path d="M182 685 V219 Q375 66 568 219 V685"/>' +
          '<path d="M982 685 V219 Q1175 66 1368 219 V685"/>' +
          '<path d="M1782 685 V219 Q1975 66 2168 219 V685"/>' +
          '<path d="M2582 685 V219 Q2775 66 2968 219 V685"/>' +
          '<path d="M3322 685 V219 Q3505 66 3688 219 V685"/>' +
        '</g>' +
        // Continuous Overhead Cable Tray & Fiber Conduits
        '<rect x="0" y="84" width="3860" height="22" fill="#0b1222"/>' +
        '<line x1="0" y1="84" x2="3860" y2="84" stroke="#334155" stroke-width="3"/>' +
        '<line x1="0" y1="106" x2="3860" y2="106" stroke="#1e293b" stroke-width="3"/>' +
        '<line x1="0" y1="92" x2="3860" y2="92" stroke="#0284c7" stroke-width="2.5" opacity=".75"/>' +
        '<line x1="0" y1="98" x2="3860" y2="98" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="18 10" opacity=".6"/>' +
        // 4 Industrial Pendant Lamps + Volumetric Light Cones
        '<g>' +
          '<polygon points="755,152 805,152 945,685 615,685" fill="url(#vaultBeamGrad)"/>' +
          '<line x1="780" y1="106" x2="780" y2="142" stroke="#475569" stroke-width="3"/><polygon points="752,152 780,138 808,152" fill="#334155"/><rect x="762" y="152" width="36" height="5" rx="2.5" fill="#7dd3fc"/>' +
          '<polygon points="1555,152 1605,152 1745,685 1415,685" fill="url(#vaultBeamGrad)"/>' +
          '<line x1="1580" y1="106" x2="1580" y2="142" stroke="#475569" stroke-width="3"/><polygon points="1552,152 1580,138 1608,152" fill="#334155"/><rect x="1562" y="152" width="36" height="5" rx="2.5" fill="#7dd3fc"/>' +
          '<polygon points="2355,152 2405,152 2545,685 2215,685" fill="url(#vaultBeamGrad)"/>' +
          '<line x1="2380" y1="106" x2="2380" y2="142" stroke="#475569" stroke-width="3"/><polygon points="2352,152 2380,138 2408,152" fill="#334155"/><rect x="2362" y="152" width="36" height="5" rx="2.5" fill="#7dd3fc"/>' +
          '<polygon points="3125,152 3175,152 3315,685 2985,685" fill="url(#vaultBeamGrad)"/>' +
          '<line x1="3150" y1="106" x2="3150" y2="142" stroke="#475569" stroke-width="3"/><polygon points="3122,152 3150,138 3178,152" fill="#334155"/><rect x="3132" y="152" width="36" height="5" rx="2.5" fill="#7dd3fc"/>' +
        '</g>' +
        // 4 Cylindrical Database Warehouse Silos
        '<g>' +
          '<g transform="translate(650,360)">' +
            '<rect x="0" y="24" width="110" height="290" fill="url(#dbSiloGrad)"/><ellipse cx="55" cy="24" rx="55" ry="18" fill="#334155"/>' +
            '<path d="M0 105 A55 16 0 0 0 110 105 M0 185 A55 16 0 0 0 110 185 M0 265 A55 16 0 0 0 110 265" fill="none" stroke="#38bdf8" stroke-width="2.5" opacity=".7"/>' +
            '<rect x="20" y="312" width="70" height="14" rx="3" fill="#0f172a"/><circle cx="24" cy="64" r="3.5" fill="#22c55e" class="andon-green"/>' +
          '</g>' +
          '<g transform="translate(1450,340)">' +
            '<rect x="0" y="24" width="118" height="310" fill="url(#dbSiloGrad)"/><ellipse cx="59" cy="24" rx="59" ry="19" fill="#334155"/>' +
            '<path d="M0 110 A59 17 0 0 0 118 110 M0 194 A59 17 0 0 0 118 194 M0 278 A59 17 0 0 0 118 278" fill="none" stroke="#22d3ee" stroke-width="2.5" opacity=".75"/>' +
            '<rect x="22" y="332" width="74" height="14" rx="3" fill="#0f172a"/><circle cx="24" cy="68" r="3.5" fill="#22c55e" class="andon-green"/>' +
          '</g>' +
          '<g transform="translate(2255,355)">' +
            '<rect x="0" y="24" width="112" height="295" fill="url(#dbSiloGrad)"/><ellipse cx="56" cy="24" rx="56" ry="18" fill="#334155"/>' +
            '<path d="M0 108 A56 16 0 0 0 112 108 M0 188 A56 16 0 0 0 112 188 M0 268 A56 16 0 0 0 112 268" fill="none" stroke="#38bdf8" stroke-width="2.5" opacity=".7"/>' +
            '<rect x="20" y="317" width="72" height="14" rx="3" fill="#0f172a"/><circle cx="24" cy="64" r="3.5" fill="#f59e0b" class="andon-amber"/>' +
          '</g>' +
          '<g transform="translate(3025,365)">' +
            '<rect x="0" y="24" width="110" height="285" fill="url(#dbSiloGrad)"/><ellipse cx="55" cy="24" rx="55" ry="18" fill="#334155"/>' +
            '<path d="M0 102 A55 16 0 0 0 110 102 M0 182 A55 16 0 0 0 110 182 M0 262 A55 16 0 0 0 110 262" fill="none" stroke="#38bdf8" stroke-width="2.5" opacity=".7"/>' +
            '<rect x="20" y="307" width="70" height="14" rx="3" fill="#0f172a"/><circle cx="24" cy="62" r="3.5" fill="#22c55e" class="andon-green"/>' +
          '</g>' +
        '</g>' +
        // 4 Detailed 19-inch 1U/2U Server Racks with Telemetry LEDs
        '<g>' +
          '<g transform="translate(800,320)">' +
            '<rect x="0" y="0" width="142" height="365" rx="8" fill="url(#rackGlowGrad)" stroke="#1e293b" stroke-width="3"/>' +
            '<rect x="12" y="18" width="118" height="32" rx="4" fill="#0f172a"/><rect x="12" y="58" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="98" width="118" height="44" rx="4" fill="#0f172a"/><rect x="12" y="150" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="190" width="118" height="44" rx="4" fill="#0f172a"/><rect x="12" y="242" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="282" width="118" height="58" rx="4" fill="#091020"/>' +
            '<rect x="20" y="29" width="52" height="10" rx="2" fill="#1e293b"/><rect x="20" y="69" width="52" height="10" rx="2" fill="#1e293b"/>' +
            '<rect x="20" y="112" width="58" height="14" rx="2" fill="#1e293b"/><rect x="20" y="161" width="52" height="10" rx="2" fill="#1e293b"/>' +
            '<circle cx="96" cy="34" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="34" r="3.5" fill="#38bdf8"/>' +
            '<circle cx="96" cy="74" r="3.5" fill="#38bdf8"/><circle cx="110" cy="74" r="3.5" fill="#22c55e" class="andon-green"/>' +
            '<circle cx="96" cy="118" r="3.5" fill="#f59e0b" class="andon-amber"/><circle cx="110" cy="118" r="3.5" fill="#22c55e" class="andon-green"/>' +
            '<circle cx="96" cy="166" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="212" r="3.5" fill="#38bdf8"/>' +
          '</g>' +
          '<g transform="translate(1605,305)">' +
            '<rect x="0" y="0" width="142" height="380" rx="8" fill="url(#rackGlowGrad)" stroke="#1e293b" stroke-width="3"/>' +
            '<rect x="12" y="18" width="118" height="34" rx="4" fill="#0f172a"/><rect x="12" y="60" width="118" height="34" rx="4" fill="#172554"/>' +
            '<rect x="12" y="102" width="118" height="46" rx="4" fill="#0f172a"/><rect x="12" y="156" width="118" height="34" rx="4" fill="#172554"/>' +
            '<rect x="12" y="198" width="118" height="46" rx="4" fill="#0f172a"/><rect x="12" y="252" width="118" height="34" rx="4" fill="#172554"/>' +
            '<rect x="12" y="294" width="118" height="62" rx="4" fill="#091020"/>' +
            '<rect x="20" y="30" width="52" height="10" rx="2" fill="#1e293b"/><rect x="20" y="116" width="58" height="16" rx="2" fill="#1e293b"/>' +
            '<circle cx="96" cy="35" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="35" r="3.5" fill="#38bdf8"/>' +
            '<circle cx="96" cy="77" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="122" r="3.5" fill="#f59e0b" class="andon-amber"/>' +
            '<circle cx="96" cy="173" r="3.5" fill="#38bdf8"/><circle cx="110" cy="218" r="3.5" fill="#22c55e" class="andon-green"/>' +
          '</g>' +
          '<g transform="translate(2405,320)">' +
            '<rect x="0" y="0" width="142" height="365" rx="8" fill="url(#rackGlowGrad)" stroke="#1e293b" stroke-width="3"/>' +
            '<rect x="12" y="18" width="118" height="32" rx="4" fill="#0f172a"/><rect x="12" y="58" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="98" width="118" height="44" rx="4" fill="#0f172a"/><rect x="12" y="150" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="190" width="118" height="44" rx="4" fill="#0f172a"/><rect x="12" y="242" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="282" width="118" height="58" rx="4" fill="#091020"/>' +
            '<circle cx="96" cy="34" r="3.5" fill="#38bdf8"/><circle cx="110" cy="34" r="3.5" fill="#22c55e" class="andon-green"/>' +
            '<circle cx="96" cy="74" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="118" r="3.5" fill="#38bdf8"/>' +
            '<circle cx="96" cy="166" r="3.5" fill="#f59e0b" class="andon-amber"/><circle cx="110" cy="212" r="3.5" fill="#22c55e" class="andon-green"/>' +
          '</g>' +
          '<g transform="translate(3170,320)">' +
            '<rect x="0" y="0" width="142" height="365" rx="8" fill="url(#rackGlowGrad)" stroke="#1e293b" stroke-width="3"/>' +
            '<rect x="12" y="18" width="118" height="32" rx="4" fill="#0f172a"/><rect x="12" y="58" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="98" width="118" height="44" rx="4" fill="#0f172a"/><rect x="12" y="150" width="118" height="32" rx="4" fill="#172554"/>' +
            '<rect x="12" y="190" width="118" height="44" rx="4" fill="#0f172a"/><rect x="12" y="242" width="118" height="32" rx="4" fill="#172554"/>' +
            '<circle cx="96" cy="34" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="34" r="3.5" fill="#38bdf8"/>' +
            '<circle cx="96" cy="118" r="3.5" fill="#22c55e" class="andon-green"/><circle cx="110" cy="166" r="3.5" fill="#38bdf8"/>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );

    // 4. Gulf Sky 3-Tier Volumetric Editorial Cloud Deck (Zone 3B, 4200px wide with smooth edge fade)
    html.push(
      '<svg class="w-node" style="left:' + (pxMid(12800) - 2100) + 'px;top:325px;width:4200px;height:280px" viewBox="0 0 4200 280">' +
        '<defs>' +
          '<linearGradient id="gulfCloudFadeG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="4200" y2="0">' +
            '<stop offset="0" stop-color="#000"/><stop offset=".09" stop-color="#fff"/><stop offset=".91" stop-color="#fff"/><stop offset="1" stop-color="#000"/>' +
          '</linearGradient>' +
          '<mask id="gulfCloudMask"><rect x="0" y="0" width="4200" height="280" fill="url(#gulfCloudFadeG)"/></mask>' +
        '</defs>' +
        '<g mask="url(#gulfCloudMask)">' +
          // Back atmospheric haze layer
          '<path d="M40 242 H4160 V220 C4060 220 4000 130 3880 142 C3760 80 3580 100 3470 158 C3340 90 3150 96 3030 164 C2900 108 2710 112 2590 168 C2440 86 2230 90 2100 162 C1960 95 1760 102 1640 168 C1500 92 1290 98 1170 164 C1030 98 830 108 710 168 C580 118 390 124 270 176 C170 148 95 172 40 220 Z" fill="#bae6fd" opacity=".52"/>' +
          // Mid soft cumulus bank
          '<path d="M120 256 H4080 V236 C3980 236 3920 154 3790 168 C3670 112 3490 128 3380 182 C3250 120 3070 126 2950 188 C2820 132 2630 142 2510 192 C2360 116 2160 124 2030 188 C1890 126 1690 136 1570 194 C1430 122 1230 132 1110 190 C970 128 770 138 650 194 C520 144 340 154 220 198 C155 182 130 212 120 236 Z" fill="#e0f2fe" opacity=".82"/>' +
          // Foreground crisp flat-bottomed white cloud shelves
          '<path d="M240 264 H3960 C3880 264 3810 198 3700 202 C3590 146 3410 160 3300 210 C3180 154 3000 164 2890 214 C2760 162 2580 174 2470 218 C2330 150 2140 160 2020 214 C1880 158 1690 170 1570 218 C1440 156 1250 166 1130 216 C990 164 800 174 680 220 C560 176 390 184 240 264 Z" fill="#ffffff" opacity=".92"/>' +
        '</g>' +
      '</svg>'
    );

    // 5. BDS SmartX Factory Interior: Warren Roof Trusses, Gantry Crane, Robotic Assembly Arms, CNC & Gears (left: 8300px, width: 4400px)
    html.push(
      '<svg class="w-node" style="left:8300px;top:910px;width:4400px;height:760px" viewBox="0 0 4400 760">' +
        '<defs>' +
          '<linearGradient id="factoryClerestoryL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".11"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="factoryClerestoryR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f59e0b" stop-opacity=".09"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></linearGradient>' +
        '</defs>' +
        // Diagonal clerestory sunbeams inside industrial hall
        '<polygon points="620,0 920,0 1320,760 960,760" fill="url(#factoryClerestoryL)"/>' +
        '<polygon points="1860,0 2160,0 2560,760 2200,760" fill="url(#factoryClerestoryR)"/>' +
        '<polygon points="3120,0 3420,0 3820,760 3460,760" fill="url(#factoryClerestoryL)"/>' +
        // Warren steel roof truss + overhead gantry crane rail
        '<rect x="0" y="54" width="4400" height="8" fill="#1e293b"/>' +
        '<rect x="0" y="114" width="4400" height="8" fill="#1e293b"/>' +
        '<path d="M80 114 L200 62 L320 114 L440 62 L560 114 L680 62 L800 114 L920 62 L1040 114 L1160 62 L1280 114 L1400 62 L1520 114 L1640 62 L1760 114 L1880 62 L2000 114 L2120 62 L2240 114 L2360 62 L2480 114 L2600 62 L2720 114 L2840 62 L2960 114 L3080 62 L3200 114 L3320 62 L3440 114 L3560 62 L3680 114 L3800 62 L3920 114 L4040 62 L4160 114 L4280 62" stroke="#334155" stroke-width="4" fill="none"/>' +
        '<rect x="180" y="138" width="4040" height="12" rx="2" fill="#b45309"/>' +
        '<rect x="180" y="138" width="4040" height="4" fill="#f59e0b"/>' +
        // Overhead Gantry Trolley + Lifting Hoist
        '<g transform="translate(1540,126)">' +
          '<rect x="0" y="0" width="144" height="28" rx="4" fill="#f59e0b"/>' +
          '<rect x="18" y="4" width="108" height="12" rx="2" fill="#1e293b"/>' +
          '<circle cx="24" cy="28" r="6" fill="#94a3b8"/><circle cx="120" cy="28" r="6" fill="#94a3b8"/>' +
          '<line x1="72" y1="28" x2="72" y2="108" stroke="#cbd5e1" stroke-width="3"/>' +
          '<rect x="56" y="106" width="32" height="16" rx="4" fill="#334155"/><circle cx="72" cy="114" r="4" fill="#f59e0b"/>' +
        '</g>' +
        // Structural vertical H-beams
        '<g fill="#111827">' +
          '<rect x="480" y="62" width="34" height="698"/><rect x="1340" y="62" width="34" height="698"/>' +
          '<rect x="2420" y="62" width="34" height="698"/><rect x="3480" y="62" width="34" height="698"/>' +
        '</g>' +
        // Industrial Spinning Telemetry Gears (mounted on left & right machinery bays)
        '<g transform="translate(1060,480)"><g class="gear-spin"><circle r="70" fill="none" stroke="#334155" stroke-opacity=".6" stroke-width="18" stroke-dasharray="16 14"/><circle r="38" fill="#0f172a" stroke="#475569" stroke-width="6"/><circle r="10" fill="#f59e0b"/></g></g>' +
        '<g transform="translate(1192,542)"><g class="gear-spin-rev"><circle r="48" fill="none" stroke="#334155" stroke-opacity=".6" stroke-width="14" stroke-dasharray="12 10"/><circle r="24" fill="#0f172a" stroke="#475569" stroke-width="5"/></g></g>' +
        '<g transform="translate(2740,490)"><g class="gear-spin"><circle r="76" fill="none" stroke="#334155" stroke-opacity=".6" stroke-width="18" stroke-dasharray="16 14"/><circle r="42" fill="#0f172a" stroke="#475569" stroke-width="6"/><circle r="11" fill="#38bdf8"/></g></g>' +
        // Articulated 6-Axis Industrial Robotic Arm #1 (Bay 1)
        '<g transform="translate(810,515)">' +
          '<rect x="0" y="210" width="96" height="35" rx="4" fill="#334155"/><rect x="14" y="182" width="68" height="28" rx="4" fill="#1e293b"/>' +
          '<g transform="rotate(-24 48 182)">' +
            '<rect x="34" y="68" width="28" height="122" rx="12" fill="#f59e0b"/><rect x="42" y="84" width="12" height="86" rx="4" fill="#d97706"/>' +
            '<circle cx="48" cy="182" r="18" fill="#334155"/><circle cx="48" cy="182" r="8" fill="#94a3b8"/>' +
            '<g transform="translate(48,68) rotate(58)">' +
              '<rect x="-12" y="-110" width="24" height="118" rx="10" fill="#fb923c"/>' +
              '<circle cx="0" cy="0" r="15" fill="#1e293b"/><circle cx="0" cy="0" r="6" fill="#38bdf8"/>' +
              '<rect x="-9" y="-128" width="18" height="22" rx="4" fill="#475569"/>' +
              '<circle cx="0" cy="-132" r="4" fill="#22d3ee"/>' +
            '</g>' +
          '</g>' +
        '</g>' +
        // Articulated 6-Axis Robotic Arm #2 + CNC Assembly Enclosure (Bay 2)
        '<g transform="translate(2910,490)">' +
          '<rect x="-195" y="95" width="165" height="175" rx="6" fill="#0f172a" stroke="#334155" stroke-width="3"/>' +
          '<rect x="-175" y="118" width="125" height="72" rx="4" fill="#0284c7" fill-opacity=".2" stroke="#38bdf8" stroke-width="2"/>' +
          '<circle cx="-75" cy="108" r="4" fill="#22c55e" class="andon-green"/><circle cx="-60" cy="108" r="4" fill="#f59e0b"/>' +
          '<rect x="20" y="235" width="96" height="35" rx="4" fill="#334155"/><rect x="34" y="207" width="68" height="28" rx="4" fill="#1e293b"/>' +
          '<g transform="rotate(20 68 207)">' +
            '<rect x="54" y="90" width="28" height="122" rx="12" fill="#f59e0b"/>' +
            '<circle cx="68" cy="207" r="18" fill="#334155"/><circle cx="68" cy="207" r="8" fill="#94a3b8"/>' +
            '<g transform="translate(68,90) rotate(-64)">' +
              '<rect x="-12" y="-110" width="24" height="118" rx="10" fill="#fb923c"/>' +
              '<circle cx="0" cy="0" r="15" fill="#1e293b"/><circle cx="0" cy="0" r="6" fill="#38bdf8"/>' +
              '<rect x="-9" y="-128" width="18" height="22" rx="4" fill="#475569"/>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );

    return html.join('');
  }

  /* ================= OPAQUE ROOM SHELLS (1.0x X, 1.0x Y, ABOVE FAR / BELOW MID) ================= */
  function buildBackdropsLayer() {
    return [
      // 1. Subterranean Solid Bedrock Enclosure with Layered Angular Basalt Strata (Zones 2B & 2C: X 5200..11500, Y 720..2450)
      '<div class="w-node" style="left:5200px;top:720px;width:6300px;height:1730px;background:linear-gradient(180deg,#0f172a 0%,#0b101d 22%,#060913 100%)">' +
        '<svg style="position:absolute;left:0;top:0;width:6300px;height:1730px;display:block" viewBox="0 0 6300 1730">' +
          // Layered geometric basalt strata slabs across upper excavation ceiling
          '<polygon points="0,0 6300,0 6300,195 5720,165 5160,210 4520,170 3900,208 3280,164 2650,204 2020,168 1420,205 780,166 0,192" fill="#1e293b" opacity=".52"/>' +
          '<polygon points="0,0 6300,0 6300,118 5480,95 4780,132 4060,96 3320,130 2580,94 1880,128 1120,92 440,124 0,98" fill="#0b1222" opacity=".78"/>' +
          // Recessed vertical industrial utility conduits & steel tie-backs
          '<g fill="#111827" opacity=".7">' +
            '<rect x="640" y="185" width="22" height="1545"/><rect x="670" y="185" width="10" height="1545" fill="#1e293b"/>' +
            '<rect x="1640" y="190" width="24" height="1540"/><rect x="1674" y="190" width="10" height="1540" fill="#1e293b"/>' +
            '<rect x="2820" y="185" width="22" height="1545"/><rect x="2852" y="185" width="10" height="1545" fill="#1e293b"/>' +
            '<rect x="3980" y="185" width="24" height="1545"/><rect x="4014" y="185" width="10" height="1545" fill="#1e293b"/>' +
            '<rect x="5240" y="185" width="22" height="1545"/><rect x="5272" y="185" width="10" height="1545" fill="#1e293b"/>' +
          '</g>' +
          '<rect x="2115" y="0" width="3000" height="6" fill="#38bdf8" opacity=".48"/>' +
        '</svg>' +
      '</div>',
      // 2. Full-Bleed Enclosed BDS Factory Building Hall with Acoustic Wall Baffles (Zone 4B: X 14500..20600, Y 840..2200)
      '<div class="w-node" style="left:14500px;top:840px;width:6100px;height:1360px;background:linear-gradient(180deg,#0b1120 0%,#0f172a 55%,#060913 100%);border-top:8px solid #f59e0b">' +
        '<div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(30,41,59,.22) 0 18px,transparent 18px 180px)"></div>' +
        '<div style="position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#f59e0b,#fbbf24,#f59e0b);opacity:.38"></div>' +
      '</div>'
    ].join('');
  }

  /* ================= MAIN WORLD LAYER (1.0x X, 1.0x Y) ================= */
  function buildWorldLayer() {
    var html = [];

    /* -------------------- VERTICAL SHAFT TUNNELS & FLOORS -------------------- */

    // 1. Drop #1 Reinforced Glass Elevator Shaft (X=7200) & Launch #1 Sky Chimney (X=10400)
    html.push(
      '<div class="w-node" style="left:7085px;top:700px;width:230px;height:1185px;background:linear-gradient(90deg,#081122,#172540 50%,#081122);border-left:5px solid #38bdf8;border-right:5px solid #38bdf8;box-shadow:inset 0 0 46px rgba(56,189,248,.18);z-index:0">' +
        '<div style="position:absolute;left:-14px;top:10px;width:258px;height:16px;background:#1e293b;border:2px solid #38bdf8;border-radius:6px"></div>' +
        '<div style="position:absolute;left:22px;top:24px;bottom:0;width:4px;background:#334155"></div>' +
        '<div style="position:absolute;right:22px;top:24px;bottom:0;width:4px;background:#334155"></div>' +
        '<div style="position:absolute;left:108px;top:24px;bottom:0;width:4px;background:repeating-linear-gradient(180deg,#38bdf8 0 16px,transparent 16px 32px);opacity:.44"></div>' +
        '<div style="position:absolute;inset:190px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:380px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:570px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:760px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:950px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
      '</div>',
      '<div class="w-node" style="left:10285px;top:540px;width:230px;height:1350px;background:linear-gradient(180deg,rgba(56,189,248,.22) 0%,rgba(15,23,42,.9) 25%,#081122 100%);border-left:4px dashed #38bdf8;border-right:4px dashed #38bdf8;z-index:0">' +
        '<div style="position:absolute;left:-12px;top:174px;width:254px;height:14px;background:#1e293b;border:2px solid #f59e0b;border-radius:6px"></div>' +
        '<div style="position:absolute;left:24px;top:188px;bottom:0;width:4px;background:repeating-linear-gradient(180deg,rgba(245,158,11,.35) 0 24px,transparent 24px 48px)"></div>' +
        '<div style="position:absolute;right:24px;top:188px;bottom:0;width:4px;background:repeating-linear-gradient(180deg,rgba(245,158,11,.35) 0 24px,transparent 24px 48px)"></div>' +
      '</div>'
    );

    // 2. Drop #2 Skylight Shaft (X=15450) & Launch #2 Cosmic Chute (X=19600)
    html.push(
      '<div class="w-node" style="left:15335px;top:540px;width:230px;height:1160px;background:linear-gradient(180deg,rgba(245,158,11,.10),rgba(15,23,42,.9));border-left:4px dashed rgba(245,158,11,.6);border-right:4px dashed rgba(245,158,11,.6);z-index:0"></div>',
      '<div class="w-node" style="left:19485px;top:420px;width:230px;height:1280px;background:linear-gradient(180deg,rgba(99,102,241,.24),rgba(15,23,42,.9));border-left:3px dashed rgba(129,140,248,.6);border-right:3px dashed rgba(129,140,248,.6);z-index:0"></div>'
    );

    // 3. Top Surface Floor: Full-Bleed Cairo Nile Corniche Promenade (-1600..1840) -> Highway Asphalt -> NYC Sidewalk (to 7085 at Y = 720)
    html.push(
      '<div class="w-node" style="left:-1600px;top:720px;width:8685px;height:460px;background:linear-gradient(180deg,#182232 0%,#0f172a 110px,#0b101d 100%);z-index:1">' +
        // Zone 0 Cairo Corniche Promenade paving & sandstone curb (-1600..1840)
        '<div style="position:absolute;left:0;top:0;width:3440px;height:46px;background:linear-gradient(180deg,#273244,#182232);border-bottom:2px solid #0f172a">' +
          '<div style="position:absolute;inset:0 0 auto 0;height:5px;background:#e6d7be"></div>' +
          '<div style="position:absolute;left:0;right:0;top:5px;height:9px;background:#c9b392"></div>' +
          '<div style="position:absolute;left:0;right:0;top:14px;height:32px;background:repeating-linear-gradient(90deg,transparent 0 118px,rgba(15,23,42,.45) 118px 120px)"></div>' +
        '</div>' +
        // Zone 1 Clean Highway Asphalt (1840..5850)
        '<div style="position:absolute;left:3440px;top:0;width:4010px;height:78px;background:linear-gradient(180deg,#1d2432,#111827);border-top:3px solid #94a3b8">' +
          '<div style="position:absolute;left:0;right:0;top:12px;height:2px;background:rgba(148,163,184,.25)"></div>' +
          '<div style="position:absolute;left:40px;right:60px;top:38px;height:6px;background:repeating-linear-gradient(90deg,#f59e0b 0 46px,transparent 46px 90px);opacity:.88"></div>' +
        '</div>' +
        // Zone 2A NYC Sidewalk with Granite Pavers & Urban Curb (5850..7085)
        '<div style="position:absolute;left:7450px;top:0;width:1235px;height:36px;background:linear-gradient(180deg,#475569,#1e293b);border-top:5px solid #94a3b8;border-bottom:4px solid #0f172a">' +
          '<div style="position:absolute;inset:0 0 auto 0;height:4px;background:#38bdf8;opacity:.62"></div>' +
          '<div style="position:absolute;inset:5px 0 0 0;background:repeating-linear-gradient(90deg,transparent 0 88px,rgba(15,23,42,.55) 88px 90px)"></div>' +
        '</div>' +
      '</div>',
      // Cast-Iron NYC Streetlamps flanking the NYC Dusk sidewalk (X = 5950 & 7025, clear of hero & billboards)
      [5950, 7025].map(function (lx) {
        return '<svg class="w-grounded" style="left:' + lx + 'px;top:720px;width:72px;height:165px;z-index:2" viewBox="0 0 72 165">' +
          '<rect x="25" y="153" width="22" height="12" rx="2" fill="#0f172a"/>' +
          '<polygon points="31,153 41,153 39,122 33,122" fill="#1e293b"/>' +
          '<rect x="33.5" y="34" width="5" height="90" fill="#334155"/>' +
          '<rect x="32" y="84" width="8" height="6" rx="2" fill="#475569"/>' +
          '<path d="M36 36 C36 14 54 14 54 26" stroke="#1e293b" stroke-width="4" stroke-linecap="round" fill="none"/>' +
          '<circle cx="54" cy="30" r="24" fill="#fde68a" opacity=".16"/>' +
          '<circle cx="54" cy="30" r="13" fill="#fde68a" opacity=".32"/>' +
          '<polygon points="48,25 60,25 57,20 51,20" fill="#0f172a"/>' +
          '<circle cx="54" cy="30" r="5.5" fill="#fef08a"/>' +
        '</svg>';
      }).join(''),
      // Full-Bleed Cairo Nile Corniche Stone Balustrade & Vintage Globe Streetlamps (-1600..+1810 along Y = 720)
      '<svg class="w-node" style="left:-1600px;top:646px;width:3410px;height:74px;z-index:2" viewBox="0 0 3410 74">' +
        '<g stroke="#334155" stroke-width="2">' +
          '<line x1="0" y1="48" x2="3410" y2="48"/><line x1="0" y1="68" x2="3410" y2="68"/>' +
          '<path d="M60 48 V74 M120 48 V74 M180 48 V74 M240 48 V74 M360 48 V74 M420 48 V74 M480 48 V74 M600 48 V74 M660 48 V74 M720 48 V74 M840 48 V74 M900 48 V74 M960 48 V74 M1080 48 V74 M1140 48 V74 M1200 48 V74 M1320 48 V74 M1380 48 V74 M1440 48 V74 M1560 48 V74 M1620 48 V74 M1680 48 V74 M1800 48 V74 M1860 48 V74 M1920 48 V74 M2040 48 V74 M2100 48 V74 M2160 48 V74 M2280 48 V74 M2340 48 V74 M2400 48 V74 M2520 48 V74 M2580 48 V74 M2640 48 V74 M2760 48 V74 M2820 48 V74 M2880 48 V74 M3000 48 V74 M3060 48 V74 M3120 48 V74 M3240 48 V74 M3300 48 V74 M3360 48 V74" stroke-opacity=".55"/>' +
        '</g>' +
        '<g fill="#c9b392">' +
          '<rect x="20" y="38" width="18" height="36" rx="2"/><rect x="290" y="38" width="18" height="36" rx="2"/>' +
          '<rect x="551" y="38" width="18" height="36" rx="2"/><rect x="850" y="38" width="18" height="36" rx="2"/>' +
          '<rect x="1131" y="38" width="18" height="36" rx="2"/><rect x="1420" y="38" width="18" height="36" rx="2"/>' +
          '<rect x="1716" y="38" width="18" height="36" rx="2"/><rect x="2020" y="38" width="18" height="36" rx="2"/>' +
          '<rect x="2331" y="38" width="18" height="36" rx="2"/><rect x="2680" y="38" width="18" height="36" rx="2"/>' +
          '<rect x="3051" y="38" width="18" height="36" rx="2"/><rect x="3360" y="38" width="18" height="36" rx="2"/>' +
        '</g>' +
        '<g fill="#e6d7be">' +
          '<rect x="17" y="35" width="24" height="5" rx="1"/><rect x="287" y="35" width="24" height="5" rx="1"/>' +
          '<rect x="548" y="35" width="24" height="5" rx="1"/><rect x="847" y="35" width="24" height="5" rx="1"/>' +
          '<rect x="1128" y="35" width="24" height="5" rx="1"/><rect x="1417" y="35" width="24" height="5" rx="1"/>' +
          '<rect x="1713" y="35" width="24" height="5" rx="1"/><rect x="2017" y="35" width="24" height="5" rx="1"/>' +
          '<rect x="2328" y="35" width="24" height="5" rx="1"/><rect x="2677" y="35" width="24" height="5" rx="1"/>' +
          '<rect x="3048" y="35" width="24" height="5" rx="1"/><rect x="3357" y="35" width="24" height="5" rx="1"/>' +
        '</g>' +
        // 5 Classic Twin-Globe Corniche Streetlamps (left widescreen +125 left of hero, +740 right of Phone, +1460)
        '<g id="cornicheLamps">' +
          '<g transform="translate(560,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(1140,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(1725,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(2340,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(3060,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
        '</g>' +
      '</svg>'
    );

    // 4. Underground Server Vault Catwalk Floor (Zone 2C, X: 7080..10520 at Y = 1870)
    html.push(
      '<div class="w-node" style="left:7080px;top:1870px;width:3440px;height:440px;background:linear-gradient(180deg,#0f172a,#050814);border-top:5px solid #0284c7;z-index:2">' +
        '<div style="position:absolute;left:0;right:0;top:18px;height:8px;background:repeating-linear-gradient(90deg,rgba(56,189,248,.22) 0 28px,transparent 28px 56px)"></div>' +
      '</div>'
    );

    // 5. Sky Cloud Bridge (Zone 3B, X: 10260..15340 at Y = 570)
    html.push(
      '<div class="w-node" style="left:10260px;top:570px;width:5080px;height:18px;background:linear-gradient(90deg,rgba(56,189,248,.22),rgba(255,255,255,.85),rgba(56,189,248,.22));border-radius:999px;box-shadow:0 8px 30px rgba(56,189,248,.28);z-index:2"></div>'
    );

    // 6. Factory Floor & Animated Sliding Barcode Crates Conveyor Belt (Zone 4B, X: 15200..19720 at Y = 1670)
    html.push(
      '<div class="w-node" style="left:15200px;top:1670px;width:4520px;height:440px;background:linear-gradient(180deg,#1e293b,#090d16);border-top:6px solid #f59e0b;z-index:2">' +
        '<svg style="position:absolute;left:220px;top:-42px;width:3800px;height:52px;overflow:hidden" viewBox="0 0 3800 52">' +
          // Floor stanchion legs & base flanges anchored at y=42
          [160, 520, 880, 1240, 1600, 1960, 2320, 2680, 3040, 3400, 3700].map(function (lx) {
            return '<rect x="' + (lx - 4) + '" y="36" width="8" height="12" fill="#334155"/><rect x="' + (lx - 9) + '" y="46" width="18" height="4" rx="1" fill="#475569"/>';
          }).join('') +
          // Main steel conveyor bed + yellow safety trim + inner belt rollers
          '<rect x="0" y="18" width="3800" height="22" rx="11" fill="#0f172a" stroke="#475569" stroke-width="2.5"/>' +
          '<rect x="14" y="21" width="3772" height="4" rx="2" fill="#f59e0b" opacity=".55"/>' +
          '<line x1="16" y1="30" x2="3784" y2="30" class="conveyor-track" stroke="#38bdf8" stroke-width="3.5"/>' +
          [90, 270, 450, 630, 810, 990, 1170, 1350, 1530, 1710, 1890, 2070, 2250, 2430, 2610, 2790, 2970, 3150, 3330, 3510, 3690].map(function (rx) {
            return '<circle cx="' + rx + '" cy="30" r="3" fill="#64748b"/>';
          }).join('') +
          // Sliding industrial barcode crates
          '<g class="crates-glide">' +
            [180, 620, 1060, 1500, 1940, 2380, 2820, 3260, 3700, 4140].map(function (cx, idx) {
              var body = idx % 2 === 0 ? '#f59e0b' : '#0284c7';
              var shade = idx % 2 === 0 ? '#b45309' : '#0369a1';
              return '<g transform="translate(' + cx + ',0)">' +
                '<rect x="0" y="1" width="42" height="19" rx="3" fill="' + body + '"/>' +
                '<rect x="30" y="1" width="12" height="19" rx="2" fill="' + shade + '"/>' +
                '<rect x="6" y="5" width="18" height="10" rx="1.5" fill="#f8fafc"/>' +
                '<rect x="8" y="7" width="2" height="6" fill="#0f172a"/><rect x="12" y="7" width="1" height="6" fill="#0f172a"/><rect x="15" y="7" width="3" height="6" fill="#0f172a"/><rect x="20" y="7" width="2" height="6" fill="#0f172a"/>' +
              '</g>';
            }).join('') +
          '</g>' +
        '</svg>' +
      '</div>'
    );

    // 7. Crystalline AI Starwalk & Full-Bleed Finale Launchpad Floor (Zone 5B + 6, X: 19450..25600 at Y = 420)
    html.push(
      '<div class="w-node" style="left:19450px;top:420px;width:6150px;height:460px;background:linear-gradient(180deg,rgba(15,23,42,.95),#040712 45%);border-top:4px solid #38bdf8;box-shadow:0 -12px 38px rgba(56,189,248,.22);z-index:2">' +
        '<div style="position:absolute;inset:6px 0 auto 0;height:6px;background:repeating-linear-gradient(90deg,#38bdf8 0 6px,transparent 6px 48px);opacity:.48"></div>' +
        '<div style="position:absolute;inset:20px 0 auto 0;height:2px;background:linear-gradient(90deg,transparent,rgba(129,140,248,.45) 18%,rgba(56,189,248,.65) 50%,rgba(129,140,248,.45) 82%,transparent)"></div>' +
        '<div style="position:absolute;inset:24px 0 0 0;background:repeating-linear-gradient(90deg,rgba(56,189,248,.06) 0 1px,transparent 1px 160px)"></div>' +
        // Glowing Finale Landing Pad Beacon centered under X = 23240..23700
        '<div style="position:absolute;left:3680px;top:-8px;width:660px;height:14px;border-radius:999px;background:linear-gradient(90deg,transparent,#38bdf8,#f8fafc,#f59e0b,#38bdf8,transparent);box-shadow:0 0 26px rgba(56,189,248,.85)"></div>' +
        '<div style="position:absolute;left:3830px;top:14px;width:360px;height:4px;border-radius:999px;background:linear-gradient(90deg,transparent,#22d3ee,transparent);opacity:.72"></div>' +
      '</div>'
    );

    /* ==================== ZONE 0: CAIRO DAWN (X: 0 .. 1850, Y: 0) ==================== */
    // Prologue Card centered at X = 0 (cleanly fits mobile 390px AND sits left-center on desktop beside Phone with HUD breathing room!)
    html.push(
      '<div class="w-center" style="left:0px;top:108px;z-index:5" data-wx="0" data-wy="0">' +
        '<div class="card card-light story-card pop-target">' +
          '<p class="c-eyebrow">Prologue · 2007 to 2013 · The Spark</p>' +
          '<h2>The Three Lines That Changed Everything</h2>' +
          '<p>In university back in 2007, making even a simple JavaScript animation work across browsers took hundreds of fragile lines. The web felt slow and boring, so after graduating I spent six years teaching programming.</p>' +
          '<p>Then in 2013, I opened the Android Play Store on my phone and saw three hamburger dashes smoothly morph into a crisp arrow right under my thumb. No Flash. Pure fluid UI. I opened Adobe Brackets, left teaching, and dove all-in into modern web engineering.</p>' +
          '<div class="chip-row"><span class="chip">HTML5</span><span class="chip">CSS3</span><span class="chip">jQuery</span><span class="chip">Adobe Brackets</span></div>' +
        '</div>' +
      '</div>'
    );

    // Interactive Play Store Phone centered at X = 480 (cleanly visible right on Desktop AND centered on next mobile swipe!)
    html.push(
      '<div class="w-center" style="left:480px;top:102px;z-index:5" data-wx="480" data-wy="0">' +
        '<div class="hero-phone-wrap pop-target">' +
          '<div class="phone" id="phone">' +
            '<div class="phone-top">' +
              '<button class="burger" id="burger" type="button" aria-label="Toggle Play Store menu" aria-pressed="false">' +
                '<span class="b-icon"><i class="bar b1"></i><i class="bar b2"></i><i class="bar b3"></i></span>' +
              '</button>' +
              '<span class="phone-title">Play Store · 2013</span>' +
              '<span class="phone-tag">Interactive</span>' +
            '</div>' +
            '<div class="phone-body">' +
              '<div class="app-mock-grid" aria-hidden="true">' +
                '<div class="app-tile"><i></i><span></span><span></span></div>' +
                '<div class="app-tile alt"><i></i><span></span><span></span></div>' +
                '<div class="app-tile alt"><i></i><span></span><span></span></div>' +
                '<div class="app-tile"><i></i><span></span><span></span></div>' +
              '</div>' +
              '<div class="phone-scrim" id="phoneScrim"></div>' +
              '<nav class="drawer" id="phoneDrawer" aria-label="World chapter shortcuts">' +
                '<div class="d-head">' +
                  '<img class="d-avatar" src="assets/images/mohamed-medhat.webp" alt="Mohamed Medhat">' +
                  '<div><b>Mohamed Medhat</b><span>Interactive Resume</span></div>' +
                '</div>' +
                '<button type="button" class="d-item active" data-jump-id="story"><span>Cairo Dawn</span><small>2007</small></button>' +
                '<button type="button" class="d-item" data-jump-id="ch1"><span>Motion Highway</span><small>2013</small></button>' +
                '<button type="button" class="d-item" data-jump-id="ch2"><span>NYC &amp; Backend</span><small>2017</small></button>' +
                '<button type="button" class="d-item" data-jump-id="ch3"><span>1M+ Sky Scale</span><small>2021</small></button>' +
                '<button type="button" class="d-item" data-jump-id="ch4"><span>BDS SmartX Factory</span><small>2026</small></button>' +
                '<button type="button" class="d-item" data-jump-id="ch5"><span>AI Cosmos</span><small>Agents</small></button>' +
                '<button type="button" class="d-item" data-jump-id="contact"><span>Hire / CV</span><small>Now</small></button>' +
              '</nav>' +
            '</div>' +
          '</div>' +
          '<div class="ide-badge"><b>Adobe Brackets</b> (2013) <span class="ide-arrow">&rarr;</span> <b>VS Code + Claude Code</b> (2026)</div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-grounded" style="left:1180px;top:720px;z-index:4">' +
        '<div class="sign-board sign-day"><small>6 YEARS TEACHING &rarr; MODERN WEB</small><span>Enter the Motion Highway &rarr;</span></div>' +
        '<div style="width:14px;height:66px;background:#334155;margin:0 auto"></div>' +
      '</div>'
    );

    /* ==================== ZONE 1: CHAPTER 1 HIGHWAY (X: 1850 .. 5850, Y: 0) ==================== */
    html.push(
      '<div class="w-center" style="left:1850px;top:105px;z-index:5" data-wx="1850" data-wy="0">' +
        '<div class="card card-light story-card pop-target">' +
          '<p class="c-eyebrow">Chapter 1 · 2013 to 2017 · Frontend Motion</p>' +
          '<h2>Making the Screen Move</h2>' +
          '<p>To prove myself in frontend, I turned static web pages into illustrated moving worlds: 2D cars driving down parallax highways, layered sunset lakes, architectural transitions, construction cranes, and Egypt\'s first photographers community.</p>' +
          '<div class="chip-row"><span class="chip">Rentex</span><span class="chip">Inspire</span><span class="chip">ICT Misr</span><span class="chip">PlanIt</span><span class="chip">Phommunity</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(billboardHtml({ x: 2550, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/rentex.mp4', poster: 'assets/images/rentex-poster.jpg', title: 'Rentex Car Rental', tag: '2014', caption: 'Scroll-driven 2D highway car driving into a parallax city skyline.' }));
    html.push(billboardHtml({ x: 3300, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/inspire.mp4', poster: 'assets/images/inspire-poster.jpg', title: 'Inspire Event Management', tag: '2015', caption: 'Multi-layer nature illustration with trees, lake, and sunset depth.' }));
    html.push(billboardHtml({ x: 4050, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/ict-misr.mp4', poster: 'assets/images/ict-misr-poster.jpg', title: 'ICT Misr', tag: '2016', caption: 'Full-viewport architectural scroll transitions and animated grids.' }));
    html.push(billboardHtml({ x: 4800, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/planit.mp4', poster: 'assets/images/planit-poster.jpg', title: 'PlanIt Printing Solutions', tag: '2016', caption: 'Animated 2D construction cityscape with cranes and moving trucks.' }));
    html.push(billboardHtml({ x: 5550, groundY: 720, theme: 'day', kind: 'image', src: 'assets/images/phommunity.webp', title: 'Phommunity', tag: 'First Full-Stack', caption: 'First photographers community in Egypt: School, I-Sell, I-Rent, Studio booking.' }));

    /* ==================== ZONE 2A: NEW YORK DUSK (X: 5850 .. 7200, Y: 0) ==================== */
    html.push(
      '<div class="w-center" style="left:6180px;top:105px;z-index:5" data-wx="6180" data-wy="0">' +
        '<div class="card card-dark story-card pop-target">' +
          '<p class="c-eyebrow">Chapter 2 · 2017 to 2018 · Going Full-Stack in NYC</p>' +
          '<h2>Venue &amp; The Algerian Team</h2>' +
          '<p>I joined <b>Venue (VnuMngr)</b> remotely in New York and worked alongside an extraordinary Algerian engineering team. They mentored me in PHP, Laravel, relational data modeling, and real API architecture.</p>' +
          '<p>Together we built the US hospitality platform for table bookings, bottle service, and multi-device POS apps.</p>' +
          '<div class="chip-row"><span class="chip">PHP</span><span class="chip">Laravel</span><span class="chip">MySQL</span><span class="chip">Hospitality POS</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<figure class="billboard bb-dark w-grounded" style="left:6780px;top:720px;z-index:5" data-lightbox="image" data-src="assets/images/venue-manager.webp" data-wx="6780" data-wy="720" tabindex="0" role="button" aria-label="Inspect Venue Manager NYC">' +
        '<div class="bb-screen pop-target">' +
          '<div class="venue-media"><img src="assets/images/venue-manager.webp" alt="Venue Manager NYC platform"><span class="bb-expand">Hover to pan · Click to inspect</span></div>' +
          '<figcaption class="bb-cap">' +
            '<div class="bb-cap-top"><b>Venue Manager NYC</b><span class="bb-era-tag">Jun 2013 to Sep 2018</span></div>' +
            '<span>Complete NYC hospitality ecosystem: marketing site, admin portal, and mobile POS.</span>' +
          '</figcaption>' +
        '</div>' +
        '<div class="bb-pillars"><div class="bb-pillar"></div><div class="bb-pillar"></div></div>' +
      '</figure>'
    );

    html.push(
      '<div class="w-grounded" style="left:7200px;top:695px;z-index:5">' +
        '<div class="sign-board sign-amber"><small>DIVE UNDERGROUND</small><span>Backend Glass Elevator &darr;</span></div>' +
        '<div style="width:14px;height:40px;background:#475569;margin:0 auto"></div>' +
      '</div>'
    );

    /* ==================== ZONE 2B: VERTICAL DROP #1 MARKERS (X = 7200, Y: 0 .. 1150) ==================== */
    html.push(
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="7200" style="left:7050px;top:830px;z-index:6"><b>Depth -120m · Backend Core</b><span>Shifting from UI motion to clean relational schemas, foreign keys, transactions, and REST APIs.</span></div>',
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="7200" style="left:7350px;top:1120px;z-index:6"><b>Depth -280m · Node.js + Electron.js</b><span>Packaging cross-platform Windows accounting and warehouse ERPs running offline and online.</span></div>',
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="7200" style="left:7050px;top:1410px;z-index:6"><b>Depth -440m · CLI Automation</b><span>Built custom CRUD code generators that cut repetitive feature scaffolding time by 70%.</span></div>'
    );

    /* ==================== ZONE 2C: UNDERGROUND FORGE (X: 7200 .. 10400, Y: 1150) ==================== */
    html.push(
      '<div class="w-center" style="left:8140px;top:1255px;z-index:5" data-wx="8140" data-wy="1150">' +
        '<div class="card card-dark story-card pop-target">' +
          '<p class="c-eyebrow">Oct 2018 to Mar 2021 · Z Novation &amp; Desktop ERPs</p>' +
          '<h2>Under the Hood</h2>' +
          '<p>At <b>Z Novation</b> and parallel enterprise projects, I built healthcare CRMs, mobile REST APIs, and cross-platform <b>Node.js + Electron.js</b> accounting and warehouse software with multi-ledger financial reporting.</p>' +
          '<div class="chip-row"><span class="chip">Node.js</span><span class="chip">Express.js</span><span class="chip">Electron.js</span><span class="chip">Laravel</span><span class="chip amber">-70% CRUD Codegen</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(billboardHtml({ x: 8760, groundY: 1870, theme: 'dark', kind: 'video', src: 'assets/videos/salyjolie-erp.mp4', poster: 'assets/images/salyjolie-erp-poster.jpg', title: 'SalyJolie Desktop ERP', tag: 'Electron.js', caption: 'Cross-platform Windows desktop commerce, warehouse, and analytics suite.' }));
    html.push(billboardHtml({ x: 9360, groundY: 1870, theme: 'dark', kind: 'video', src: 'assets/videos/lazet-hala.mp4', poster: 'assets/images/lazet-hala-poster.jpg', title: 'Lazet Hala CRM', tag: 'Z Novation', caption: 'Healthcare CRM with full Arabic and English RTL multi-role dashboards.' }));
    html.push(billboardHtml({ x: 9960, groundY: 1870, theme: 'dark', kind: 'video', src: 'assets/videos/tenant-erp.mp4', poster: 'assets/images/tenant-erp-poster.jpg', title: 'Tenant Accounting ERP', tag: 'Ledgers', caption: 'Real-estate property ledgers and automated multi-account financial reports.' }));

    html.push(
      '<div class="w-grounded" style="left:10400px;top:1835px;z-index:5">' +
        '<div class="sign-board sign-day"><small>2021 REGIONAL SCALE</small><span>Fire Jetpack &amp; Launch &uarr;</span></div>' +
        '<div style="width:14px;height:40px;background:#334155;margin:0 auto"></div>' +
      '</div>'
    );

    /* ==================== ZONE 3A: VERTICAL LAUNCH #1 MARKERS (X = 10400) ==================== */
    html.push(
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="10400" style="left:10250px;top:1160px;z-index:6"><b>Apr 2021 · Mobile World UAE</b><span>Led 5 developers and introduced Agile Scrum, cutting delivery cycles from 1 month to 1 week.</span></div>',
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="10400" style="left:10550px;top:850px;z-index:6"><b>Dec 2022 · Squadio KSA</b><span>Team Lead on Aklat (+35% conversion, Moyasar + Odoo ERP), Eat-Hub, and Soiree Portal.</span></div>'
    );

    /* ==================== ZONE 3B: UAE & KSA 1M+ SKY SCALE (X: 10400 .. 15450, Y: -150) ==================== */
    html.push(
      '<div class="w-center" style="left:10940px;top:-45px;z-index:5" data-wx="10940" data-wy="-150">' +
        '<div class="card card-light story-card pop-target">' +
          '<p class="c-eyebrow">Chapter 3 · Apr 2021 to Jan 2024 · Leadership &amp; Velocity</p>' +
          '<h2>UAE &amp; Saudi Arabia Scale</h2>' +
          '<p>At <b>Mobile World (UAE)</b> I built a low-code Bot Builder and shipped 15+ WhatsApp Business chatbot engines under 200ms latency.</p>' +
          '<p>Then at <b>Squadio (KSA)</b> I led client engineering teams before embedding inside Telgani and Zimam.</p>' +
          '<div class="chip-row"><span class="chip">Mobile World</span><span class="chip">Squadio</span><span class="chip">Odoo ERP</span><span class="chip">Moyasar</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center" style="left:11580px;top:-45px;z-index:5" data-wx="11580" data-wy="-150">' +
        '<div class="card card-light impact-monument pop-target" id="impactMonument">' +
          '<p class="c-eyebrow">Verified Production Numbers · 2021 to 2026</p>' +
          '<h2>Regional Engineering Impact</h2>' +
          '<div class="impact-grid">' +
            '<div class="impact-cell"><div class="impact-num" data-count="1000000" data-suffix="+">0</div><span>Active Users (Telgani &amp; Imtithal)</span></div>' +
            '<div class="impact-cell"><div class="impact-num" data-count="60" data-prefix="-" data-suffix="%">0</div><span>API Latency Cut via SQL + Redis</span></div>' +
            '<div class="impact-cell"><div class="impact-num" data-count="200" data-prefix="&lt;" data-suffix="ms">0</div><span>Chatbot Webhook Speed</span></div>' +
            '<div class="impact-cell"><div class="impact-num">1 Mo &rarr; 1 Wk</div><span>Sprint Release Acceleration</span></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center" style="left:12220px;top:-45px;z-index:5" data-wx="12220" data-wy="-150">' +
        '<div class="card card-light story-card pop-target">' +
          '<p class="c-eyebrow">Feb 2024 to Nov 2025 · Telgani · via Squadio</p>' +
          '<h3>Multinational Engineering Standards</h3>' +
          '<p>Working with Polish team lead Kasper and Telgani\'s CTO elevated how I architect systems: high-concurrency booking APIs for 1M+ users, double-entry wallets, DataDog/Bugsnag observability, and 90%+ automated test coverage.</p>' +
          '<div class="chip-row"><span class="chip">Laravel</span><span class="chip">TypeScript</span><span class="chip">MySQL + Redis</span><span class="chip">DataDog</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(billboardHtml({ x: 12840, groundY: 570, theme: 'day', kind: 'image', src: 'assets/images/telgani-hero.webp', title: 'Telgani KSA (1M+ Users)', tag: 'Senior Backend', caption: 'Saudi mobility marketplace · -60% latency · double-entry wallet ledger.' }));
    html.push(billboardHtml({ x: 13460, groundY: 570, theme: 'day', kind: 'video', src: 'assets/videos/zimam.mp4', poster: 'assets/images/zimam-poster.jpg', title: 'Zimam / Imtithal (1M+ Users)', tag: 'Dec 2025 to Jun 2026', caption: 'National workforce compliance portal in TypeScript, Vue 3, GSAP, and Laravel.' }));

    html.push(
      '<div class="w-center" style="left:14040px;top:-40px;z-index:5" data-wx="14040" data-wy="-150">' +
        '<div class="card card-light case-pillar pop-target">' +
          '<div class="case-num">ZIMAM SYSTEM 01</div>' +
          '<h3>Two-Way RMS / OMS Sync</h3>' +
          '<p>Syncs employees, RBAC roles, and credentials across distributed services, plus an idempotent CLI sync command for zero-drift recovery after outages.</p>' +
          '<div class="flow-pills"><span>RMS</span><span>&harr; Employees</span><span>&harr; RBAC</span><span>OMS</span></div>' +
        '</div>' +
      '</div>',
      '<div class="w-center" style="left:14500px;top:-40px;z-index:5" data-wx="14500" data-wy="-150">' +
        '<div class="card card-light case-pillar pop-target">' +
          '<div class="case-num">ZIMAM SYSTEM 02</div>' +
          '<h3>DOCX to PDF Legal Pipeline</h3>' +
          '<p>Generates Contract, NDA, Custody, and Handover PDFs via unoserver with dynamic template variables, cropped signatures, Hijri dates, and hash caching.</p>' +
          '<div class="case-why"><b>Why:</b> Legal wording changed daily. Keeping Word templates meant zero code redeploys.</div>' +
        '</div>' +
      '</div>',
      '<div class="w-center" style="left:14960px;top:-40px;z-index:5" data-wx="14960" data-wy="-150">' +
        '<div class="card card-light case-pillar pop-target">' +
          '<div class="case-num">ZIMAM SYSTEM 03</div>' +
          '<h3>Unified Local / GCS / S3</h3>' +
          '<p>Single storage interface over local disk, Google Cloud Storage, and AWS S3 using signed URLs and backward-compatible legacy path resolution.</p>' +
          '<div class="flow-pills"><span>App Storage</span><span>GCS / S3</span><span>Signed URLs</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-grounded" style="left:15450px;top:545px;z-index:5">' +
        '<div class="sign-board sign-amber"><small>BDS FACTORY ROOFTOP</small><span>Descend to Shop Floor &darr;</span></div>' +
        '<div style="width:14px;height:40px;background:#475569;margin:0 auto"></div>' +
      '</div>'
    );

    /* ==================== ZONE 4A: VERTICAL DROP #2 MARKERS (X = 15450) ==================== */
    html.push(
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="15450" style="left:15300px;top:675px;z-index:6"><b>The Cafe Spark</b><span>"Can you build me a web app on my phone to monitor the Andon buttons on our factory machines?"</span></div>',
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="15450" style="left:15600px;top:970px;z-index:6"><b>Back to Classroom at ITI</b><span>Studied Embedded Systems (C++), learned OEE mathematics, and engineered custom ESP32 hardware gateways.</span></div>'
    );

    /* ==================== ZONE 4B: BDS ERP & SMARTX FACTORY (X: 15450 .. 19600, Y: 950) ==================== */
    html.push(
      '<div class="w-center" style="left:16120px;top:1045px;z-index:5" data-wx="16120" data-wy="950">' +
        '<div class="card card-dark story-card pop-target">' +
          '<p class="c-eyebrow">Jun 2026 to Oct 2026 · Business Development Services (BDS)</p>' +
          '<h2>Multi-Tenant ERP &amp; SmartX IIoT</h2>' +
          '<p>For BDS, I re-architected their core <b>Next.js 16, React 19, TypeScript &amp; Prisma 7 ERP</b> with strict <b>DB-per-tenant PostgreSQL 16 isolation</b>, automated <b>pg_dump</b> backups, and ZATCA QR across Egypt and KSA.</p>' +
          '<p>Engineered <b>pg-boss + Decimal.js</b> snapshot workers across 450k+ ledger rows (0.1 to 0.4s dashboards) and wrote <b>633 automated Vitest tests</b>.</p>' +
          '<div class="chip-row"><span class="chip">Next.js 16</span><span class="chip">Prisma 7</span><span class="chip">PostgreSQL 16</span><span class="chip emerald">633 Vitest Tests</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center" style="left:16760px;top:1045px;z-index:5" data-wx="16760" data-wy="950">' +
        '<div class="card card-dark story-card pop-target">' +
          '<p class="c-eyebrow">Forward-Deployed Execution · Physical to Cloud</p>' +
          '<h3>SmartX Manufacturing Platform</h3>' +
          '<p>Starting from a cafe napkin idea about factory Andon buttons, I delivered the full <b>SmartX Industrial IoT</b> ecosystem for BDS: custom <b>C++ ESP32</b> gateways, AI vision cameras, <b>MES / OEE / CMMS</b> boards, and ported the alert escalation engine to <b>NestJS + TypeScript</b>.</p>' +
          '<div class="chip-row"><span class="chip">NestJS</span><span class="chip">TypeScript</span><span class="chip amber">ESP32 C++</span><span class="chip">MQTT &amp; WebSockets</span></div>' +
        '</div>' +
      '</div>'
    );

    // Andon Tower + ESP32 IIoT Gateway Enclosure between cards and SmartX wall (17140)
    html.push(
      '<svg class="w-grounded" style="left:17140px;top:1670px;width:76px;height:168px;z-index:4" viewBox="0 0 76 168">' +
        '<rect x="24" y="158" width="28" height="10" rx="2" fill="#334155"/>' +
        '<rect x="34" y="64" width="8" height="96" fill="#475569"/>' +
        '<rect x="34" y="64" width="3" height="96" fill="#64748b"/>' +
        // ESP32 Telemetry Enclosure Box
        '<rect x="16" y="88" width="44" height="46" rx="5" fill="#1e293b"/>' +
        '<rect x="20" y="92" width="36" height="38" rx="3" fill="#0f172a"/>' +
        '<rect x="25" y="98" width="26" height="10" rx="2" fill="#0284c7" fill-opacity=".35"/>' +
        '<circle cx="29" cy="103" r="2" fill="#38bdf8"/><circle cx="36" cy="103" r="2" fill="#22c55e" class="andon-green"/>' +
        '<rect x="25" y="114" width="16" height="3" rx="1.5" fill="#475569"/>' +
        '<rect x="49" y="76" width="3" height="14" rx="1.5" fill="#94a3b8"/>' +
        // 3-Tier Industrial Andon Stack Light with chrome spacers & translucent halos
        '<rect x="27" y="8" width="22" height="58" rx="6" fill="#0f172a"/>' +
        '<circle cx="38" cy="20" r="13" fill="#22c55e" opacity=".18" class="andon-green"/>' +
        '<rect x="30" y="12" width="16" height="14" rx="3" fill="#22c55e" class="andon-green"/>' +
        '<rect x="27" y="27" width="22" height="3" fill="#475569"/>' +
        '<circle cx="38" cy="37" r="13" fill="#f59e0b" opacity=".18" class="andon-amber"/>' +
        '<rect x="30" y="31" width="16" height="12" rx="2" fill="#f59e0b" class="andon-amber"/>' +
        '<rect x="27" y="44" width="22" height="3" fill="#475569"/>' +
        '<circle cx="38" cy="54" r="13" fill="#ef4444" opacity=".2" class="andon-red"/>' +
        '<rect x="30" y="48" width="16" height="14" rx="3" fill="#ef4444" class="andon-red"/>' +
      '</svg>'
    );

    html.push(
      '<div class="w-center" style="left:17560px;top:1035px;z-index:5" data-wx="17560" data-wy="950">' +
        '<div class="card card-dark smartx-wall pop-target">' +
          '<div class="sx-tabs" role="tablist" aria-label="SmartX live video selector">' +
            '<button type="button" class="sx-tab on" data-sx-idx="0">01 Landing</button>' +
            '<button type="button" class="sx-tab" data-sx-idx="1">02 Smart MES</button>' +
            '<button type="button" class="sx-tab" data-sx-idx="2">03 Tenant App</button>' +
          '</div>' +
          '<div class="sx-stage" id="sxStage" role="button" tabindex="0" aria-label="Open current SmartX video full screen">' +
            '<img class="sx-poster" id="sxPoster" src="assets/images/smartx-landing-poster.jpg" alt="SmartX IIoT Factory Preview">' +
            '<video id="sxVideo" muted loop playsinline preload="none" data-src="assets/videos/smartx-landing.mp4"></video>' +
            '<span class="bb-expand">Tap / Click to inspect</span>' +
          '</div>' +
          '<p class="sx-caption" id="sxCaption">Animated conveyor belt landing showcase for BDS\'s SmartX IIoT system.</p>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center" style="left:18380px;top:1045px;z-index:5" data-wx="18380" data-wy="950">' +
        '<div class="card card-dark pipe-box pop-target">' +
          '<p class="c-eyebrow">Real-Time Factory Telemetry Flow</p>' +
          '<h3>Sensor &rarr; ESP32 &rarr; MQTT &rarr; NestJS</h3>' +
          '<svg class="pipe-svg" viewBox="0 0 500 120">' +
            '<path d="M 38 60 H 462" class="pipe-track"/>' +
            '<path d="M 38 60 H 462" class="pipe-glow"/>' +
            '<g class="pipe-node" transform="translate(8,36)"><rect width="84" height="48" rx="10"/><text x="42" y="29" text-anchor="middle">ESP32 C++</text></g>' +
            '<g class="pipe-node" transform="translate(138,36)"><rect width="84" height="48" rx="10"/><text x="42" y="29" text-anchor="middle">MQTT Bus</text></g>' +
            '<g class="pipe-node" transform="translate(268,36)"><rect width="92" height="48" rx="10"/><text x="46" y="29" text-anchor="middle">NestJS Core</text></g>' +
            '<g class="pipe-node" transform="translate(396,36)"><rect width="94" height="48" rx="10"/><text x="47" y="29" text-anchor="middle">WS Live UI</text></g>' +
          '</svg>' +
          '<p>Delivered and running in production for BDS, opening full availability for my next long-term Senior Software Engineering role.</p>' +
        '</div>' +
      '</div>'
    );

    // Dynamic Escort Quadcopter Drone inside Zone 4B (positioned cleanly in engine.js)
    html.push(
      '<div class="factory-drone" id="factoryDrone" style="transform:translate3d(16350px,1490px,0)" aria-hidden="true">' +
        '<div class="drone-bob">' +
          '<svg viewBox="0 0 140 84">' +
            '<defs>' +
              '<linearGradient id="droneScanBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4444" stop-opacity=".34"/><stop offset="1" stop-color="#ef4444" stop-opacity="0"/></linearGradient>' +
            '</defs>' +
            // Optical defect-inspection laser scan cone
            '<polygon points="70,58 34,84 106,84" fill="url(#droneScanBeam)"/>' +
            // Landing skids & shock struts
            '<path d="M52 46 L42 68 H34 M88 46 L98 68 H106 M40 68 H100" stroke="#475569" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
            // Swept carbon-slate rotor booms & alloy motor pods
            '<path d="M52 34 L24 22 M88 34 L116 22" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>' +
            '<rect x="19" y="18" width="10" height="10" rx="3" fill="#475569"/>' +
            '<rect x="111" y="18" width="10" height="10" rx="3" fill="#475569"/>' +
            // Spinning rotor blur discs (strictly inside nested static translate wrappers)
            '<g transform="translate(24,18)"><g class="rotor-blur"><ellipse rx="22" ry="4" fill="#94a3b8" opacity=".45"/><ellipse rx="14" ry="2.5" fill="#f87171" opacity=".82"/></g></g>' +
            '<g transform="translate(116,18)"><g class="rotor-blur"><ellipse rx="22" ry="4" fill="#94a3b8" opacity=".45"/><ellipse rx="14" ry="2.5" fill="#f87171" opacity=".82"/></g></g>' +
            // Aerodynamic dual-tone carbon fuselage + top LIDAR dome + status strip
            '<path d="M46 31 Q70 22 94 31 L98 42 Q70 48 42 42 Z" fill="#1e293b"/>' +
            '<path d="M48 30 Q70 23 92 30 L88 36 Q70 32 52 36 Z" fill="#334155"/>' +
            '<rect x="61" y="21" width="18" height="6" rx="3" fill="#0f172a"/>' +
            '<rect x="52" y="37" width="36" height="3" rx="1.5" fill="#38bdf8" opacity=".88"/>' +
            // Optical vision gimbal pod + red vision sensor lens
            '<rect x="62" y="45" width="16" height="13" rx="6" fill="#0f172a"/>' +
            '<circle cx="70" cy="52" r="4.5" fill="#ef4444"/><circle cx="71.5" cy="50.5" r="1.4" fill="#fecaca"/>' +
          '</svg>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-grounded" style="left:19600px;top:1635px;z-index:5">' +
        '<div class="sign-board sign-day"><small>2026 &amp; APPLIED AI</small><span>Launch to AI Cosmos &uarr;</span></div>' +
        '<div style="width:14px;height:40px;background:#334155;margin:0 auto"></div>' +
      '</div>'
    );

    /* ==================== ZONE 5A: VERTICAL LAUNCH #2 MARKERS (X = 19600) ==================== */
    html.push(
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="19600" style="left:19450px;top:670px;z-index:6"><b>LangGraph.js &amp; Claude API</b><span>Deterministic code guards paired with LLM intelligence for zero-hallucination citations.</span></div>',
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="19600" style="left:19750px;top:320px;z-index:6"><b>pgvector HNSW + SQL Filters</b><span>Combining exact PostgreSQL filtering with vector ranking and automated CI eval suites.</span></div>'
    );

    /* ==================== ZONE 5B: APPLIED AI & AGENTS (X: 19600 .. 22900, Y: -300) ==================== */
    html.push(
      '<div class="w-center" style="left:20180px;top:-210px;z-index:5" data-wx="20180" data-wy="-300">' +
        '<div class="card card-dark story-card pop-target">' +
          '<p class="c-eyebrow">Chapter 5 · 2026 · Core Architecture &amp; Applied AI</p>' +
          '<h2>12+ Years Multiplied by AI</h2>' +
          '<p>Today I combine deep production backend architecture in <b>Node.js, NestJS, TypeScript &amp; Laravel</b> with practical production AI agents built using <b>LangGraph.js, Anthropic SDK, and PostgreSQL pgvector RAG</b>.</p>' +
          '<p>I also orchestrate parallel AI coding agents across isolated git branches while personally auditing migrations and tests.</p>' +
          '<div class="repo-links">' +
            '<a class="repo-link" href="https://github.com/m-medhat-dev/real-estate-agent" target="_blank" rel="noopener">real-estate-agent &#8599;</a>' +
            '<a class="repo-link" href="https://github.com/m-medhat-dev/Order-and-Payment-Management-API" target="_blank" rel="noopener">Order-Payment-API &#8599;</a>' +
            '<a class="repo-link" href="https://github.com/m-medhat-dev/mini-wallet" target="_blank" rel="noopener">mini-wallet &#8599;</a>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    html.push(billboardHtml({ x: 20880, groundY: 420, theme: 'dark', kind: 'video', src: 'assets/videos/real-estate-agent.mp4', poster: 'assets/images/real-estate-agent-poster.jpg', title: 'Bilingual Real-Estate AI Agent', tag: 'Open Source', caption: 'Arabic (Egyptian dialect) + English + Arabizi · bookings by chat · NestJS + LangGraph.' }));

    html.push(
      '<div class="w-center" style="left:21580px;top:-215px;z-index:5" data-wx="21580" data-wy="-300">' +
        '<div class="card card-dark story-card pop-target" id="langGraphCard">' +
          '<p class="c-eyebrow">Deterministic Agent Pipeline</p>' +
          '<h3>How One Chat Turn Works</h3>' +
          '<div class="ai-step-list">' +
            '<div class="ai-step"><b>understand</b><span>Structured LLM call validated strictly with Zod</span></div>' +
            '<div class="ai-step"><b>route</b><span>search · details · book · small talk · refuse</span></div>' +
            '<div class="ai-step"><b>retrieve</b><span>SQL filters pick candidates, pgvector ranks top 5</span></div>' +
            '<div class="ai-step"><b>answer</b><span>Streamed reply grounded strictly in retrieved data</span></div>' +
            '<div class="ai-step"><b>code guards</b><span>Drops unretrieved citations &amp; resolves references</span></div>' +
          '</div>' +
        '</div>' +
      '</div>',
      '<div class="w-center" style="left:22240px;top:-215px;z-index:5" data-wx="22240" data-wy="-300">' +
        '<div class="card card-dark story-card pop-target">' +
          '<p class="c-eyebrow">Measured, Not Guessed · 22 Real Eval Cases</p>' +
          '<h3>CI Eval Regression Gate</h3>' +
          '<table class="eval-table">' +
            '<tbody>' +
              '<tr><th>Intent &amp; Filter Accuracy</th><td>100%</td></tr>' +
              '<tr><th>Retrieval Hit@5</th><td>100%</td></tr>' +
              '<tr><th>Reference &amp; Groundedness</th><td>100%</td></tr>' +
              '<tr><th>Refusal Correctness</th><td>100%</td></tr>' +
              '<tr><th>Avg Latency · API Tests</th><td>3.5s · 643 Vitest</td></tr>' +
            '</tbody>' +
          '</table>' +
          '<div class="repo-links"><a class="repo-link" href="https://github.com/m-medhat-dev/real-estate-agent#evals" target="_blank" rel="noopener">Inspect Evals on GitHub &#8599;</a></div>' +
        '</div>' +
      '</div>'
    );

    /* ==================== ZONE 6: FINALE LANDING PAD (X: 23700, Y: -300) ==================== */
    html.push(
      '<div class="w-center" style="left:23700px;top:-212px;z-index:5" data-wx="23700" data-wy="-300">' +
        '<div class="card card-dark finale-card pop-target">' +
          '<div class="finale-top">' +
            '<div class="finale-avatar-wrap">' +
              '<img class="finale-avatar" src="assets/images/mohamed-medhat.webp" alt="Mohamed Medhat">' +
              '<i class="finale-dot" aria-hidden="true"></i>' +
            '</div>' +
            '<div>' +
              '<p class="c-eyebrow" style="margin-bottom:4px">Journey Complete</p>' +
              '<h2 style="font-size:24px;margin-bottom:2px">Mohamed Medhat Kamal</h2>' +
              '<span style="font-size:13px;color:#94a3b8">Senior Software Engineer · Giza, Egypt (GMT+2)</span>' +
            '</div>' +
          '</div>' +
          '<p>Need a senior engineer who owns core backend architecture, delivers tested production AI systems, and ships reliably? Let\'s talk.</p>' +
          '<div class="finale-cta-grid">' +
            '<a class="f-btn primary" href="mailto:m.medhat.developer@gmail.com">Email Me</a>' +
            '<a class="f-btn primary" href="https://calendly.com/m-medhat-developer/let-s-talk" target="_blank" rel="noopener">Book a 20-Min Call</a>' +
          '</div>' +
          '<div class="finale-links-row">' +
            '<a class="f-btn" href="https://www.linkedin.com/in/mohamed-medhat-4b646b165/" target="_blank" rel="noopener">LinkedIn</a>' +
            '<a class="f-btn" href="https://github.com/m-medhat-dev" target="_blank" rel="noopener">GitHub</a>' +
            '<a class="f-btn" href="assets/cv/cv-node.pdf" download="Mohamed Medhat CV.pdf">CV PDF</a>' +
            '<button type="button" class="f-btn" id="replayJourneyBtn">Replay 2007</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    return html.join('');
  }

  function buildForeLayer() {
    var html = [];
    // Highway tapered safety reflector bollards sweeping across Zone 1 (1840..5850 -> pxFore 2098..6669)
    html.push(
      '<svg class="w-node" style="left:1650px;top:666px;width:5100px;height:90px" viewBox="0 0 5100 90">' +
        '<g opacity=".92">' +
          [520, 1040, 1560, 2080, 2600, 3120, 3640, 4160, 4680, 4980].map(function (bx) {
            return '<g transform="translate(' + bx + ',0)">' +
              '<rect x="-12" y="76" width="24" height="14" rx="3" fill="#090d16"/>' +
              '<polygon points="-8,76 -5,18 5,18 8,76" fill="#0f172a"/>' +
              '<polygon points="0,76 0,18 5,18 8,76" fill="#1e293b"/>' +
              '<ellipse cx="0" cy="18" rx="5" ry="2.5" fill="#475569"/>' +
              '<polygon points="-6,34 -5.5,27 5.5,27 6,34" fill="#f59e0b"/>' +
              '<polygon points="-6.6,47 -6.2,40 6.2,40 6.6,47" fill="#38bdf8"/>' +
            '</g>';
          }).join('') +
        '</g>' +
      '</svg>'
    );
    return html.join('');
  }

  /* ================= UPGRADED 6-STATE CHARACTER RIG ================= */
  function buildHeroRig() {
    return '' +
      '<svg viewBox="0 0 150 140">' +
        '<g class="char-flip">' +
          // 1. EDITORIAL ENGINEER RIG (Cairo Dawn, NYC, Underground Lamp, BDS Factory & Finale)
          '<g class="hero-mode mode-person">' +
            '<ellipse cx="75" cy="133" rx="22" ry="5" fill="rgba(15,23,42,.34)"/>' +
            '<polygon class="hero-mode lamp-cone" points="86,32 168,2 168,72" fill="rgba(56,189,248,.18)"/>' +
            // Articulated trousers & sneakers (clean flat shaded planes, zero cartoon outlines)
            '<g class="leg-l"><rect x="63" y="92" width="10" height="33" rx="4.5" fill="#1e293b"/><path d="M60 123 H76 Q78 123 78 126 V130 H59 V125 Q59 123 60 123 Z" fill="#0284c7"/><rect x="59" y="128" width="19" height="3" rx="1.5" fill="#f8fafc"/></g>' +
            '<g class="leg-r"><rect x="78" y="92" width="10" height="33" rx="4.5" fill="#0f172a"/><path d="M76 123 H92 Q94 123 94 126 V130 H75 V125 Q75 123 76 123 Z" fill="#0369a1"/><rect x="75" y="128" width="19" height="3" rx="1.5" fill="#e2e8f0"/></g>' +
            // Left sleeve subtly behind torso
            '<rect x="51" y="59" width="8" height="24" rx="4" fill="#0369a1"/>' +
            // Tailored engineer jacket + shaded side + clean white tee V-neck + chest pocket
            '<rect x="56" y="54" width="38" height="42" rx="11" fill="#0284c7"/>' +
            '<path d="M56 65 Q56 54 66 54 H70 V96 H66 Q56 96 56 85 Z" fill="#0369a1"/>' +
            '<path d="M68 54 L75 72 L82 54 Z" fill="#f8fafc"/>' +
            '<rect x="81" y="67" width="8" height="7" rx="1.5" fill="#0369a1" opacity=".65"/>' +
            // Neck with subtle cast chin shadow
            '<rect x="71" y="47" width="8" height="9" rx="3" fill="#d99f72"/>' +
            // Expressive Head: warm skin, sculpted hair + subtle top highlight, minimal pill eyes, eyebrows, smile & beard contour
            '<circle cx="75" cy="34" r="15.5" fill="#ebb88b"/>' +
            '<path d="M59.5 32 C59 14 91 13 91 30 C86 23 78 21 70 23 C64 25 61 28 59.5 32 Z" fill="#131b2e"/>' +
            '<path d="M65 20 Q76 15 86 21 Q77 20 65 20 Z" fill="#283757"/>' +
            '<path d="M59.5 31 L59.5 38 C60 46 66.5 50.5 75.5 50.5 C84.5 50.5 90.5 46 91 38 L91 31 L89.5 38 C84.5 44.5 67.5 44.5 62.5 38 Z" fill="#1e293b" opacity=".92"/>' +
            '<path d="M74 41 Q79 43.5 83.5 40.5" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
            '<rect x="71.5" y="28.5" width="4" height="1.4" rx=".7" fill="#131b2e"/><rect x="80.5" y="28.5" width="4" height="1.4" rx=".7" fill="#131b2e"/>' +
            '<g class="eye-blink"><ellipse cx="73.5" cy="33" rx="1.7" ry="2.2" fill="#131b2e"/><ellipse cx="82.5" cy="33" rx="1.7" ry="2.2" fill="#131b2e"/></g>' +
            // Articulated front arm + sleek glowing laptop/tablet (hidden when waving in Finale)
            '<g class="arm-swing idle-arm"><rect x="90" y="59" width="8.5" height="23" rx="4.2" fill="#0284c7"/><rect x="93" y="69" width="14" height="18" rx="3" fill="#0f172a"/><rect x="95.5" y="71.5" width="9" height="13" rx="1.5" fill="#1e293b"/><line x1="97" y1="75" x2="103" y2="75" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/><line x1="97" y1="79" x2="101.5" y2="79" stroke="#38bdf8" stroke-width="1.4" stroke-linecap="round"/></g>' +
            // Clean tapered waving arm in Finale
            '<g class="hero-mode wave-arm"><g class="wave-anim"><path d="M 89 60 Q 109 42 117 24" stroke="#0284c7" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="118" cy="22" r="4.5" fill="#ebb88b"/></g></g>' +
            // Factory Matte-Amber Safety Hard Hat + orange safety collar
            '<g class="hero-mode factory-helmet">' +
              '<rect x="57" y="56" width="36" height="4.5" rx="2" fill="#f59e0b"/>' +
              '<path d="M57 28 C57 12 93 12 93 28 Z" fill="#f59e0b"/>' +
              '<path d="M62 24 C66 15 80 15 84 21 Z" fill="#fcd34d" opacity=".65"/>' +
              '<rect x="52" y="26" width="46" height="4.5" rx="2.2" fill="#d97706"/>' +
            '</g>' +
          '</g>' +

          // 2. EDITORIAL AERODYNAMIC CONVERTIBLE ROADSTER (Zone 1 Highway)
          '<g class="hero-mode mode-car">' +
            '<ellipse cx="75" cy="131" rx="60" ry="6.5" fill="rgba(15,23,42,.36)"/>' +
            '<circle cx="10" cy="108" r="6" fill="#cbd5e1" class="exhaust-puff"/>' +
            // Subtle warm LED headlight beam cone
            '<polygon points="134,97 166,90 166,108" fill="rgba(253,230,138,.28)"/>' +
            // Redesigned driver torso & head inside open cabin
            '<rect x="64" y="71" width="16" height="14" rx="4" fill="#0369a1"/>' +
            '<circle cx="71" cy="66.5" r="9.5" fill="#ebb88b"/>' +
            '<path d="M61.5 65 C61.5 52 81 52 80.5 63.5 C76 59 66 59 61.5 65 Z" fill="#131b2e"/>' +
            '<ellipse cx="75.5" cy="66" rx="1.4" ry="1.8" fill="#131b2e"/>' +
            // Angled tinted glass windshield
            '<path d="M54 81 L74 60 L96 81 Z" fill="rgba(186,230,253,.88)"/>' +
            '<line x1="74" y1="60" x2="96" y2="81" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>' +
            // Sleek coupe body + upper sky highlight + shaded lower skirt + tail/head lights
            '<path d="M16 101 Q22 79 48 79 H104 L134 94 Q137 97 136 105 V114 H16 Z" fill="#0284c7"/>' +
            '<path d="M26 83 H102 L126 94 H22 Z" fill="#38bdf8" opacity=".42"/>' +
            '<path d="M16 106 H136 V114 H16 Z" fill="#0369a1"/>' +
            '<rect x="16" y="92" width="6" height="9" rx="2" fill="#fb7185"/>' +
            '<rect x="125" y="95" width="11" height="6" rx="2.5" fill="#fef08a"/>' +
            '<g transform="translate(108,116)"><g class="wheel-front"><circle r="14.5" fill="#0f172a"/><circle r="8.5" fill="#cbd5e1"/><circle r="4.5" fill="#38bdf8"/><line x1="-8" y1="0" x2="8" y2="0" stroke="#334155" stroke-width="2"/><line x1="0" y1="-8" x2="0" y2="8" stroke="#334155" stroke-width="2"/></g></g>' +
            '<g transform="translate(40,116)"><g class="wheel-rear"><circle r="14.5" fill="#0f172a"/><circle r="8.5" fill="#cbd5e1"/><circle r="4.5" fill="#38bdf8"/><line x1="-8" y1="0" x2="8" y2="0" stroke="#334155" stroke-width="2"/><line x1="0" y1="-8" x2="0" y2="8" stroke="#334155" stroke-width="2"/></g></g>' +
          '</g>' +

          // 3. REINFORCED GLASS ELEVATOR CABIN (Zone 2B Drop, editorial stroke-free flat-vector)
          '<g class="hero-mode mode-elevator">' +
            // Overhead suspension beam & brass cable clamp
            '<rect x="52" y="8" width="46" height="9" rx="4" fill="#f59e0b"/>' +
            '<rect x="68" y="0" width="14" height="10" rx="2" fill="#94a3b8"/>' +
            // Cabin enclosure & frosted sky-tint panoramic glass
            '<rect x="33" y="15" width="84" height="116" rx="14" fill="#0f172a"/>' +
            '<rect x="37" y="19" width="76" height="108" rx="11" fill="#1e293b"/>' +
            '<rect x="42" y="24" width="66" height="92" rx="8" fill="#0c1b36"/>' +
            '<rect x="42" y="24" width="66" height="92" rx="8" fill="#38bdf8" fill-opacity=".14"/>' +
            // Interior handrail & floor plate
            '<rect x="44" y="86" width="62" height="3.5" rx="1.7" fill="#64748b"/>' +
            '<rect x="37" y="114" width="76" height="13" rx="4" fill="#334155"/>' +
            '<rect x="44" y="117" width="62" height="3" rx="1.5" fill="#38bdf8" opacity=".7"/>' +
            // Character inside elevator cabin
            '<rect x="59" y="96" width="12" height="18" rx="3" fill="#0f172a"/>' +
            '<rect x="77" y="96" width="12" height="18" rx="3" fill="#1e293b"/>' +
            '<rect x="55" y="70" width="40" height="32" rx="10" fill="#0284c7"/>' +
            '<rect x="75" y="70" width="20" height="32" rx="6" fill="#0369a1"/>' +
            '<path d="M68 70 L75 84 L82 70 Z" fill="#f8fafc"/>' +
            '<circle cx="75" cy="53" r="13.5" fill="#f1c27d"/>' +
            '<path d="M61.5 56 C62 66 88 66 88.5 56 C88.5 61 81 64.5 75 64.5 C69 64.5 61.5 61 61.5 56 Z" fill="#0f172a"/>' +
            '<path d="M60 52 C60 35 90 35 90 50 C84 44 66 44 60 52 Z" fill="#0f172a"/>' +
            '<g class="eye-blink"><circle cx="70" cy="52" r="2.1" fill="#0f172a"/><circle cx="80" cy="52" r="2.1" fill="#0f172a"/></g>' +
            '<path d="M71 58 Q75 61 79 58" stroke="#f8fafc" stroke-width="1.4" stroke-linecap="round" fill="none"/>' +
            // Subtle diagonal glass specular reflection streak across front pane
            '<polygon points="48,26 64,26 42,74 42,50" fill="#bae6fd" opacity=".18"/>' +
            '<rect x="42" y="24" width="66" height="92" rx="8" fill="none" stroke="#38bdf8" stroke-opacity=".55" stroke-width="2"/>' +
          '</g>' +

          // 4. DUAL-THRUSTER JETPACK FLIGHT (Zone 3A, 3B, 4A, editorial stroke-free flat-vector)
          '<g class="hero-mode mode-jetpack">' +
            // Dual-nozzle carbon jetpack + harness + twin exhaust flames
            '<rect x="37" y="51" width="24" height="40" rx="8" fill="#1e293b"/>' +
            '<rect x="41" y="54" width="16" height="18" rx="4" fill="#334155"/>' +
            '<rect x="39" y="88" width="9" height="6" rx="2" fill="#64748b"/>' +
            '<rect x="50" y="88" width="9" height="6" rx="2" fill="#64748b"/>' +
            '<g transform="translate(43.5,94)"><polygon class="jet-flame" points="-5.5,0 0,32 5.5,0" fill="#f59e0b"/><polygon class="jet-flame" points="-3,0 0,19 3,0" fill="#fef08a"/></g>' +
            '<g transform="translate(54.5,94)"><polygon class="jet-flame" points="-5.5,0 0,28 5.5,0" fill="#f59e0b"/><polygon class="jet-flame" points="-3,0 0,17 3,0" fill="#fef08a"/></g>' +
            // Flight trousers & boots
            '<rect x="61" y="90" width="11" height="27" rx="4" fill="#1e293b"/>' +
            '<rect x="76" y="88" width="11" height="23" rx="4" fill="#0f172a"/>' +
            '<rect x="59" y="112" width="16" height="7" rx="3.5" fill="#334155"/>' +
            '<rect x="74" y="106" width="16" height="7" rx="3.5" fill="#475569"/>' +
            // Flight jacket + chest harness straps
            '<rect x="56" y="50" width="38" height="44" rx="13" fill="#0284c7"/>' +
            '<rect x="76" y="50" width="18" height="44" rx="9" fill="#0369a1"/>' +
            '<rect x="62" y="50" width="5" height="43" rx="2" fill="#334155"/>' +
            '<rect x="82" y="50" width="5" height="43" rx="2" fill="#1e293b"/>' +
            '<rect x="58" y="69" width="34" height="5" rx="2" fill="#f59e0b"/>' +
            // Sculpted head + beard + sleek aero cyan flight visor
            '<circle cx="76" cy="33" r="15" fill="#f1c27d"/>' +
            '<path d="M62 36 C62.5 46 89.5 46 90 36 C89.5 41 82 44.5 76 44.5 C70 44.5 62.5 41 62 36 Z" fill="#0f172a"/>' +
            '<path d="M60 31 C60 12 92 12 92 29 C85 22 66 22 60 31 Z" fill="#0f172a"/>' +
            '<rect x="68" y="25" width="24" height="9.5" rx="4.5" fill="#0c4a6e"/>' +
            '<rect x="70" y="26.5" width="20" height="6.5" rx="3.2" fill="#38bdf8"/>' +
            '<line x1="73" y1="28.5" x2="82" y2="28.5" stroke="#bae6fd" stroke-width="1.6" stroke-linecap="round"/>' +
          '</g>' +

          // 5. AI COSMOS ORBITING AGENT SATELLITES & EVA SUIT (Zone 5, editorial stroke-free flat-vector)
          '<g class="hero-mode mode-space">' +
            // Dotted orbital telemetry track + 3 AI Agent Satellites
            '<ellipse cx="75" cy="64" rx="58" ry="44" fill="none" stroke="#38bdf8" stroke-opacity=".24" stroke-width="1.5" stroke-dasharray="5 5"/>' +
            '<g class="space-orbit">' +
              '<circle cx="75" cy="10" r="10" fill="#38bdf8" opacity=".18"/><circle cx="75" cy="10" r="5.2" fill="#38bdf8"/><circle cx="75" cy="10" r="2" fill="#f8fafc"/>' +
              '<circle cx="23" cy="86" r="10" fill="#f59e0b" opacity=".18"/><circle cx="23" cy="86" r="5.2" fill="#f59e0b"/><circle cx="23" cy="86" r="2" fill="#fef3c7"/>' +
              '<circle cx="127" cy="86" r="10" fill="#34d399" opacity=".18"/><circle cx="127" cy="86" r="5.2" fill="#34d399"/><circle cx="127" cy="86" r="2" fill="#ecfdf5"/>' +
            '</g>' +
            // EVA Space Suit legs & boots
            '<rect x="61" y="92" width="11" height="26" rx="4.5" fill="#cbd5e1"/>' +
            '<rect x="78" y="92" width="11" height="26" rx="4.5" fill="#94a3b8"/>' +
            '<rect x="59" y="113" width="15" height="7" rx="3.5" fill="#38bdf8"/>' +
            '<rect x="76" y="113" width="15" height="7" rx="3.5" fill="#0284c7"/>' +
            // Two-tone EVA Space Suit torso + life-support chest HUD
            '<rect x="54" y="51" width="42" height="45" rx="15" fill="#f8fafc"/>' +
            '<rect x="75" y="51" width="21" height="45" rx="10" fill="#cbd5e1"/>' +
            '<rect x="63" y="61" width="24" height="16" rx="4" fill="#0f172a"/>' +
            '<rect x="66" y="64" width="12" height="4" rx="2" fill="#38bdf8"/>' +
            '<circle cx="82" cy="69" r="2.2" fill="#34d399"/>' +
            '<rect x="58" y="84" width="34" height="4" rx="2" fill="#38bdf8" opacity=".65"/>' +
            // Dome helmet + glowing visor + Mohamed inside
            '<circle cx="75" cy="34" r="21" fill="#0f172a"/>' +
            '<circle cx="75" cy="34" r="19" fill="#38bdf8" fill-opacity=".16"/>' +
            '<circle cx="75" cy="35" r="12.5" fill="#f1c27d"/>' +
            '<path d="M62.5 38 C63 46 87 46 87.5 38 C87 42 81 45 75 45 C69 45 63 42 62.5 38 Z" fill="#0f172a"/>' +
            '<path d="M62.5 33 C62.5 21 87.5 21 87.5 32 C82 27 68 27 62.5 33 Z" fill="#0f172a"/>' +
            '<rect x="65" y="29" width="20" height="8.5" rx="4" fill="#0f172a" opacity=".92"/>' +
            '<circle cx="71.5" cy="33.2" r="1.8" fill="#38bdf8"/><circle cx="79.5" cy="33.2" r="1.8" fill="#38bdf8"/>' +
            '<path d="M61 23 A18 18 0 0 1 82 17" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" opacity=".65"/>' +
            '<circle cx="75" cy="34" r="20" fill="none" stroke="#38bdf8" stroke-width="2"/>' +
          '</g>' +
        '</g>' +
      '</svg>';
  }

  function buildExecutiveModal() {
    var skillsHtml = CAREER.skills.map(function (s) {
      return '<div class="exec-skill"><b>' + s.label + '</b>' + s.text + '</div>';
    }).join('');
    var rolesHtml = CAREER.roles.map(function (r) {
      return '' +
        '<div class="exec-role">' +
          '<div class="exec-role-head"><b>' + r.title + ' · ' + r.co + '</b><span>' + r.dates + '</span></div>' +
          '<p>' + r.text + '</p>' +
        '</div>';
    }).join('');
    var mediaHtml = CAREER.gallery.map(function (g) {
      return '' +
        '<button type="button" class="exec-media-btn" data-lightbox="' + g.kind + '" data-src="' + g.src + '">' +
          '<img src="' + g.poster + '" alt="' + g.title + '">' +
          '<div>' + g.title + '</div>' +
        '</button>';
    }).join('');

    return '' +
      '<p class="exec-summary">' + CAREER.summary + '</p>' +
      '<div class="exec-stats">' +
        '<div class="exec-stat"><b>12+ Yrs</b><span>Production Backend &amp; Full-Stack</span></div>' +
        '<div class="exec-stat"><b>1M+ Users</b><span>Telgani &amp; Zimam Scale</span></div>' +
        '<div class="exec-stat"><b>-60% Latency</b><span>SQL Tuning + Redis Cache</span></div>' +
        '<div class="exec-stat"><b>100% Evals</b><span>22 AI Cases + 1,200+ Tests</span></div>' +
      '</div>' +
      '<div><div class="exec-sec-title">Technical Stack</div><div class="exec-skills">' + skillsHtml + '</div></div>' +
      '<div><div class="exec-sec-title">Zero-Gap Career Timeline</div><div class="exec-timeline">' + rolesHtml + '</div></div>' +
      '<div><div class="exec-sec-title">Live Project Previews (Click Any to Inspect)</div><div class="exec-media-grid">' + mediaHtml + '</div></div>' +
      '<div class="finale-cta-grid">' +
        '<a class="f-btn primary" href="mailto:m.medhat.developer@gmail.com">m.medhat.developer@gmail.com</a>' +
        '<a class="f-btn primary" href="https://calendly.com/m-medhat-developer/let-s-talk" target="_blank" rel="noopener">Schedule 20-Min Call</a>' +
      '</div>';
  }

  function renderMinimapGeometry() {
    var d = PATH_POINTS.map(function (pt, idx) {
      var m = toMinimap(pt.x, pt.y);
      return (idx === 0 ? 'M ' : 'L ') + m.x + ' ' + m.y;
    }).join(' ');
    var base = document.getElementById('mmPathBase');
    var act = document.getElementById('mmPathActive');
    if (base) base.setAttribute('d', d);
    if (act) act.setAttribute('d', d);

    var nodesWrap = document.getElementById('mmNodes');
    if (nodesWrap) {
      nodesWrap.innerHTML = WAYPOINTS.map(function (wp, idx) {
        var leftPct = (wp.mm.x / 10).toFixed(2) + '%';
        return '<button type="button" class="mm-node' + (idx === 0 ? ' on' : '') + '" data-p="' + wp.p.toFixed(4) + '" style="left:' + leftPct + ';top:' + wp.mm.y + 'px" title="' + wp.title + '">' +
          '<span class="lbl-full">' + wp.label + '</span>' +
          '<span class="lbl-short">' + wp.short + '</span>' +
        '</button>';
      }).join('');
    }
  }

  window.V3Scenes = {
    PATH_POINTS: PATH_POINTS,
    SEGMENTS: SEGMENTS,
    TOTAL_LEN: TOTAL_LEN,
    WAYPOINTS: WAYPOINTS,
    toMinimap: toMinimap,
    mount: function () {
      var backdrops = document.getElementById('worldBackdrops');
      var far = document.getElementById('parallaxFar');
      var mid = document.getElementById('parallaxMid');
      var world = document.getElementById('world');
      var fore = document.getElementById('parallaxFore');
      var hero = document.getElementById('hero');
      var execBody = document.getElementById('execBody');

      if (backdrops) backdrops.innerHTML = buildBackdropsLayer();
      if (far) far.innerHTML = buildFarLayer();
      if (mid) mid.innerHTML = buildMidLayer();
      if (world && hero) {
        hero.innerHTML = buildHeroRig();
        hero.insertAdjacentHTML('beforebegin', buildWorldLayer());
      }
      if (fore) fore.innerHTML = buildForeLayer();
      if (execBody) execBody.innerHTML = buildExecutiveModal();
      renderMinimapGeometry();
    }
  };
})();
