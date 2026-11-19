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

    // 1. Bold Great Pyramids of Giza & Cairo Tower Silhouette (Zone 0, camX = 0..1850 -> pxFar 0..518)
    html.push(
      '<svg class="w-node" style="left:-780px;top:155px;width:1460px;height:575px" viewBox="0 0 1460 575">' +
        '<defs>' +
          '<linearGradient id="dunes" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f59e0b" stop-opacity=".26"/><stop offset=".75" stop-color="#d97706" stop-opacity=".22"/><stop offset="1" stop-color="#d97706" stop-opacity="0"/></linearGradient>' +
        '</defs>' +
        // Left Giza Menkaure + Khufu Great Pyramids (visible left of Prologue & behind Highway entrance)
        '<polygon points="120,475 235,335 315,475" fill="#d97706" opacity=".62"/>' +
        '<polygon points="235,335 315,475 365,475" fill="#92400e" opacity=".68"/>' +
        '<polygon points="295,480 480,205 605,480" fill="#f59e0b" opacity=".76"/>' +
        '<polygon points="480,205 605,480 715,480" fill="#b45309" opacity=".82"/>' +
        // Central Khafre Pyramid peeking behind Prologue/Phone on Desktop & Mobile
        '<polygon points="735,485 885,290 980,485" fill="#fbbf24" opacity=".64"/>' +
        '<polygon points="885,290 980,485 1055,485" fill="#92400e" opacity=".72"/>' +
        // Cairo Tower & Nile Skyline on right
        '<g fill="#1e3a8a" opacity=".36">' +
          '<rect x="1125" y="340" width="16" height="145"/><ellipse cx="1133" cy="336" rx="18" ry="8"/>' +
          '<rect x="1130" y="294" width="6" height="42"/>' +
          '<path d="M1015 485 V405 H1065 V365 H1110 V485 M1175 485 V390 Q1212 355 1250 390 V485 H1345 V425 H1420 V485 Z"/>' +
        '</g>' +
        '<path d="M0 465 Q360 412 730 458 T1460 475 V575 H0 Z" fill="url(#dunes)"/>' +
      '</svg>'
    );

    // 2. Daylight Layered Mountains (Zone 1 Highway, camX = 1850..5850 -> pxFar 518..1638; kept < 1580 so clear before NYC)
    html.push(
      '<svg class="w-node" style="left:410px;top:195px;width:1160px;height:535px" viewBox="0 0 1160 535">' +
        '<defs><linearGradient id="mtnFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0284c7" stop-opacity=".18"/><stop offset=".2" stop-color="#0284c7" stop-opacity=".30"/><stop offset=".85" stop-color="#0369a1" stop-opacity=".24"/><stop offset="1" stop-color="#0369a1" stop-opacity="0"/></linearGradient></defs>' +
        '<path d="M0 500 L150 285 L310 420 L500 225 L700 410 L890 255 L1050 410 L1160 510 V535 H0 Z" fill="url(#mtnFade)"/>' +
        '<path d="M20 515 Q280 340 540 430 T1120 420 V535 H20 Z" fill="#0369a1" opacity=".18"/>' +
      '</svg>'
    );

    // 3. New York Twilight Empire State & Chrysler Silhouettes (Zone 2A, camX = 5850..7200 -> pxFar 1638..2016; < 2180 so never leaks into Launch #1)
    html.push(
      '<svg class="w-node" style="left:1450px;top:145px;width:720px;height:585px" viewBox="0 0 720 585">' +
        '<path d="M0 585 V430 H55 V320 H105 V430 H155 V255 H205 V430 H245 V165 L268 72 L291 165 V430 H345 V320 H400 V430 H448 V195 L470 105 L492 195 V430 H555 V330 H615 V430 H665 V355 H720 V585 Z" fill="#1e1b4b" opacity=".88"/>' +
      '</svg>'
    );

    // 4. UAE Burj Khalifa, Museum of the Future & Riyadh Kingdom Centre (Zone 3B, camX = 12800 -> pxFar 3584)
    html.push(
      '<svg class="w-node" style="left:' + (pxFar(12800) - 960) + 'px;top:115px;width:1920px;height:525px" viewBox="0 0 1920 525">' +
        '<g fill="#075985" opacity=".50">' +
          '<rect x="160" y="340" width="58" height="185"/><rect x="236" y="280" width="52" height="245"/>' +
          '<path d="M360 525 V295 H374 V205 H384 V120 H391 V24 L398 120 H408 V205 H418 V295 H432 V525 Z"/>' +
          '<ellipse cx="590" cy="440" rx="64" ry="80"/><ellipse cx="590" cy="440" rx="31" ry="42" fill="#38bdf8" opacity=".44"/>' +
          '<rect x="760" y="325" width="54" height="200"/><rect x="832" y="265" width="58" height="260"/>' +
          '<polygon points="1070,525 1110,190 1150,525"/>' +
          '<circle cx="1110" cy="186" r="14" fill="#f59e0b"/>' +
          '<path d="M1240 525 V178 H1284 V308 Q1320 358 1356 308 V178 H1400 V525 Z"/>' +
          '<rect x="1278" y="208" width="84" height="14" rx="4" fill="#38bdf8"/>' +
          '<rect x="1480" y="310" width="76" height="215"/><rect x="1580" y="265" width="68" height="260"/>' +
        '</g>' +
      '</svg>'
    );

    // 5. AI Cosmos Neural Constellation Mesh (Zone 5B, camX = 21200)
    html.push(
      '<svg class="w-node" style="left:' + (pxFar(21200) - 1050) + 'px;top:-115px;width:2100px;height:620px" viewBox="0 0 2100 620">' +
        '<g stroke="#38bdf8" stroke-opacity=".28" stroke-width="1.6" fill="none">' +
          '<path d="M120 140 L370 80 L640 190 L940 90 L1260 170 L1580 75 L1920 155"/>' +
          '<path d="M240 320 L510 250 L800 340 L1110 220 L1440 315 L1760 235"/>' +
          '<path d="M370 80 L510 250 M640 190 L510 250 M940 90 L1110 220 M1260 170 L1440 315"/>' +
        '</g>' +
        '<g fill="#38bdf8" opacity=".68">' +
          '<circle cx="120" cy="140" r="4.5"/><circle cx="370" cy="80" r="5.5"/><circle cx="640" cy="190" r="4"/>' +
          '<circle cx="940" cy="90" r="6"/><circle cx="1260" cy="170" r="4.5"/><circle cx="1580" cy="75" r="5.5"/>' +
          '<circle cx="510" cy="250" r="4.5"/><circle cx="1110" cy="220" r="6"/><circle cx="1440" cy="315" r="4.5"/>' +
        '</g>' +
      '</svg>'
    );

    return html.join('');
  }

  /* ================= MID PARALLAX LAYER (0.60x X, 1.0x Y) ================= */
  function buildMidLayer() {
    var html = [];

    // 1. Cairo Palms, Green Hills, Inspire Lake & Swinging PlanIt Crane (camX = 0..5400 -> pxMid 0..3240; ends cleanly before NYC)
    html.push(
      '<svg class="w-node" style="left:-800px;top:330px;width:4050px;height:410px" viewBox="0 0 4050 410">' +
        '<defs><linearGradient id="hillFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#10b981" stop-opacity=".46"/><stop offset=".85" stop-color="#10b981" stop-opacity=".42"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient></defs>' +
        '<path d="M0 390 Q320 270 660 350 T1400 280 T2240 340 T3080 265 T3980 390 L4050 410 H0 Z" fill="url(#hillFade)"/>' +
        '<g transform="translate(360,210)">' +
          '<path d="M16 175 Q12 90 28 20" stroke="#78350f" stroke-width="10" fill="none" stroke-linecap="round"/>' +
          '<path d="M28 20 Q-12 5 -30 35 M28 20 Q58 0 82 28 M28 20 Q5 48 -18 60 M28 20 Q60 44 76 62" stroke="#15803d" stroke-width="8" fill="none" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(1320,230)">' +
          '<path d="M12 155 Q16 80 4 20" stroke="#78350f" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<path d="M4 20 Q-32 8 -46 34 M4 20 Q34 4 54 28 M4 20 Q28 44 44 58" stroke="#16a34a" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '</g>' +
        // Inspire Sunset Lake (camX = 3300 -> pxMid 1980 + 800 = 2780)
        '<ellipse cx="2780" cy="368" rx="260" ry="26" fill="#0284c7" opacity=".72"/>' +
        '<ellipse cx="2780" cy="364" rx="160" ry="11" fill="#fde047" opacity=".38"/>' +
        // PlanIt Swinging Construction Crane (camX = 4800 -> pxMid 2880 + 800 = 3680)
        '<g transform="translate(3580,15)" stroke="#f59e0b" stroke-width="5.5" fill="none">' +
          '<rect x="44" y="58" width="26" height="310" stroke="#d97706"/>' +
          '<path d="M-85 58 H270 L44 10 Z" stroke-linejoin="round" fill="rgba(245,158,11,.18)"/>' +
          '<rect x="-78" y="42" width="44" height="22" fill="#475569" stroke="none"/>' +
          '<g transform="translate(198,58)"><g class="crane-swing">' +
            '<line x1="0" y1="0" x2="0" y2="115" stroke="#cbd5e1" stroke-width="3"/>' +
            '<rect x="-18" y="115" width="36" height="26" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>' +
          '</g></g>' +
        '</g>' +
      '</svg>'
    );

    // 2. NYC Dusk Midground Skyscrapers + Brooklyn Bridge Cables (starts cleanly >= 3520 so never leaks into daytime PlanIt)
    html.push(
      '<svg class="w-node" style="left:3520px;top:195px;width:1080px;height:525px" viewBox="0 0 1080 525">' +
        '<g stroke="#f43f5e" stroke-opacity=".35" stroke-width="2" fill="none">' +
          '<path d="M680 525 V230 M910 525 V230 M560 390 Q680 230 800 390 Q910 230 1030 390"/>' +
          '<line x1="680" y1="230" x2="580" y2="410"/><line x1="680" y1="230" x2="780" y2="410"/>' +
          '<line x1="910" y1="230" x2="810" y2="410"/><line x1="910" y1="230" x2="1010" y2="410"/>' +
        '</g>' +
        '<g fill="#1e1b4b" opacity=".95">' +
          '<rect x="30" y="210" width="85" height="315"/><rect x="140" y="110" width="105" height="415"/>' +
          '<rect x="275" y="185" width="90" height="340"/><rect x="395" y="75" width="118" height="450"/>' +
          '<rect x="540" y="155" width="95" height="370"/><rect x="665" y="205" width="95" height="320"/>' +
        '</g>' +
        '<g fill="#fbbf24" opacity=".68">' +
          '<rect x="52" y="240" width="12" height="14"/><rect x="78" y="240" width="12" height="14"/>' +
          '<rect x="165" y="145" width="14" height="16"/><rect x="193" y="145" width="14" height="16"/><rect x="193" y="182" width="14" height="16"/>' +
          '<rect x="422" y="112" width="16" height="18"/><rect x="454" y="112" width="16" height="18"/><rect x="422" y="152" width="16" height="18"/>' +
          '<rect x="566" y="185" width="14" height="14"/><rect x="690" y="235" width="14" height="16"/>' +
        '</g>' +
      '</svg>'
    );

    // 3. Underground Vault Server Racks, LEDs & Database Cylinders (anchorX = 8800, Y = 1210)
    html.push(
      '<svg class="w-node" style="left:' + (pxMid(8800) - 1350) + 'px;top:1185px;width:2700px;height:685px" viewBox="0 0 2700 685">' +
        '<g stroke="#1e293b" stroke-width="20" fill="none">' +
          '<path d="M160 685 V220 Q340 70 520 220 V685"/>' +
          '<path d="M840 685 V220 Q1020 70 1200 220 V685"/>' +
          '<path d="M1520 685 V220 Q1700 70 1880 220 V685"/>' +
          '<path d="M2140 685 V220 Q2320 70 2500 220 V685"/>' +
        '</g>' +
        // Glowing server racks with blinking status LEDs
        '<g fill="#091020" stroke="#0284c7" stroke-opacity=".45" stroke-width="2.5">' +
          '<rect x="590" y="340" width="130" height="270" rx="12"/><rect x="1280" y="310" width="130" height="300" rx="12"/><rect x="1950" y="340" width="130" height="270" rx="12"/>' +
        '</g>' +
        '<g>' +
          '<circle cx="620" cy="380" r="4" fill="#22c55e" class="andon-green"/><circle cx="640" cy="380" r="4" fill="#38bdf8"/>' +
          '<circle cx="1310" cy="350" r="4" fill="#22c55e" class="andon-green"/><circle cx="1330" cy="350" r="4" fill="#f59e0b" class="andon-amber"/>' +
          '<circle cx="1980" cy="380" r="4" fill="#22c55e" class="andon-green"/><circle cx="2000" cy="380" r="4" fill="#38bdf8"/>' +
        '</g>' +
      '</svg>'
    );

    // 4. Gulf Sky Volumetric Cloud Shelf (Zone 3B, anchorX = 12800, faded edges so smooth exit above Launch #1)
    html.push(
      '<svg class="w-node" style="left:' + (pxMid(12800) - 1800) + 'px;top:350px;width:3600px;height:250px" viewBox="0 0 3600 250">' +
        '<defs><linearGradient id="cloudShelfFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".12" stop-color="#ffffff" stop-opacity=".82"/><stop offset=".88" stop-color="#ffffff" stop-opacity=".82"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>' +
        '<path d="M0 245 Q220 120 460 190 Q700 95 960 185 Q1240 110 1500 195 Q1760 95 2040 185 Q2320 110 2580 195 Q2860 100 3140 185 Q3380 120 3600 245 V250 H0 Z" fill="url(#cloudShelfFade)"/>' +
      '</svg>'
    );

    // 5. Factory Interior Skylights, Sawtooth Beams & Spinning Gears (Zone 4B, anchorX = 17500)
    html.push(
      '<svg class="w-node" style="left:' + (pxMid(17500) - 1700) + 'px;top:910px;width:3400px;height:760px" viewBox="0 0 3400 760">' +
        // Subtle skylight sunbeams slicing inside the factory hall
        '<polygon points="480,0 700,0 1020,760 720,760" fill="#38bdf8" opacity=".045"/>' +
        '<polygon points="1540,0 1760,0 2080,760 1780,760" fill="#f59e0b" opacity=".045"/>' +
        '<polygon points="2460,0 2680,0 3000,760 2700,760" fill="#38bdf8" opacity=".045"/>' +
        // Steel roof truss girder
        '<path d="M0 70 H3400 M0 124 H3400" stroke="#1e293b" stroke-width="6"/>' +
        '<g transform="translate(860,480)"><g class="gear-spin"><circle r="72" fill="none" stroke="#334155" stroke-opacity=".55" stroke-width="18" stroke-dasharray="16 14"/><circle r="40" fill="#0f172a" stroke="#475569" stroke-width="6"/></g></g>' +
        '<g transform="translate(996,542)"><g class="gear-spin-rev"><circle r="48" fill="none" stroke="#334155" stroke-opacity=".55" stroke-width="14" stroke-dasharray="12 10"/><circle r="24" fill="#0f172a" stroke="#475569" stroke-width="5"/></g></g>' +
        '<g transform="translate(2260,490)"><g class="gear-spin"><circle r="76" fill="none" stroke="#334155" stroke-opacity=".55" stroke-width="18" stroke-dasharray="16 14"/><circle r="42" fill="#0f172a" stroke="#475569" stroke-width="6"/></g></g>' +
      '</svg>'
    );

    return html.join('');
  }

  /* ================= OPAQUE ROOM SHELLS (1.0x X, 1.0x Y, ABOVE FAR / BELOW MID) ================= */
  function buildBackdropsLayer() {
    return [
      // 1. Subterranean Solid Bedrock Enclosure (Zones 2B & 2C: X 5200..11500, Y 720..2450)
      '<div class="w-node" style="left:5200px;top:720px;width:6300px;height:1730px;background:linear-gradient(180deg,#0f172a 0%,#0b101d 22%,#060913 100%)">' +
        '<div style="position:absolute;inset:0 0 auto 0;height:210px;background:repeating-linear-gradient(180deg,rgba(51,65,85,.14) 0 42px,rgba(15,23,42,.24) 42px 84px)"></div>' +
        '<div style="position:absolute;left:2115px;top:0;width:3000px;height:5px;background:#38bdf8;opacity:.45"></div>' +
      '</div>',
      // 2. Full-Bleed Enclosed BDS Factory Building Hall (Zone 4B: X 14500..20600, Y 840..2200)
      '<div class="w-node" style="left:14500px;top:840px;width:6100px;height:1360px;background:linear-gradient(180deg,#0b1120 0%,#0f172a 55%,#060913 100%);border-top:8px solid #f59e0b"></div>'
    ].join('');
  }

  /* ================= MAIN WORLD LAYER (1.0x X, 1.0x Y) ================= */
  function buildWorldLayer() {
    var html = [];

    /* -------------------- VERTICAL SHAFT TUNNELS & FLOORS -------------------- */

    // 1. Drop #1 Reinforced Glass Elevator Shaft (X=7200) & Launch #1 Sky Chimney (X=10400)
    html.push(
      '<div class="w-node" style="left:7085px;top:700px;width:230px;height:1185px;background:linear-gradient(90deg,#081122,#172540,#081122);border-left:5px solid #38bdf8;border-right:5px solid #38bdf8;box-shadow:inset 0 0 46px rgba(56,189,248,.18);z-index:0">' +
        '<div style="position:absolute;left:-14px;top:12px;width:258px;height:14px;background:#334155;border:2px solid #38bdf8;border-radius:6px"></div>' +
        '<div style="position:absolute;left:112px;top:0;bottom:0;width:6px;background:repeating-linear-gradient(180deg,#38bdf8 0 18px,transparent 18px 34px);opacity:.48"></div>' +
      '</div>',
      '<div class="w-node" style="left:10285px;top:540px;width:230px;height:1350px;background:linear-gradient(180deg,rgba(56,189,248,.22) 0%,rgba(15,23,42,.9) 25%,#081122 100%);border-left:4px dashed #38bdf8;border-right:4px dashed #38bdf8;z-index:0">' +
        '<div style="position:absolute;left:-12px;top:174px;width:254px;height:12px;background:#334155;border:2px solid #f59e0b;border-radius:6px"></div>' +
      '</div>'
    );

    // 2. Drop #2 Skylight Shaft (X=15450) & Launch #2 Cosmic Chute (X=19600)
    html.push(
      '<div class="w-node" style="left:15335px;top:540px;width:230px;height:1160px;background:linear-gradient(180deg,rgba(245,158,11,.10),rgba(15,23,42,.9));border-left:4px dashed rgba(245,158,11,.6);border-right:4px dashed rgba(245,158,11,.6);z-index:0"></div>',
      '<div class="w-node" style="left:19485px;top:420px;width:230px;height:1280px;background:linear-gradient(180deg,rgba(99,102,241,.24),rgba(15,23,42,.9));border-left:3px dashed rgba(129,140,248,.6);border-right:3px dashed rgba(129,140,248,.6);z-index:0"></div>'
    );

    // 3. Top Surface Floor (Cairo Dawn -> Highway -> NYC Sidewalk) X: -950..7085 at Y = 720 (blends smoothly into dark bedrock below!)
    html.push(
      '<div class="w-node" style="left:-950px;top:720px;width:8035px;height:460px;background:linear-gradient(180deg,#1e293b 0%,#0f172a 90px,#0f172a 190px,#0b101d 100%);border-top:5px solid #38bdf8;z-index:1">' +
        '<div style="position:absolute;left:0;top:-5px;width:2750px;height:14px;background:#10b981"></div>' +
        '<div style="position:absolute;left:2650px;top:38px;width:4150px;height:6px;background:repeating-linear-gradient(90deg,#f59e0b 0 44px,transparent 44px 86px);opacity:.85"></div>' +
        '<div style="position:absolute;left:6800px;top:0;width:1235px;height:28px;background:#334155;border-bottom:3px solid #475569"></div>' +
      '</div>'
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

    // 6. Factory Floor & Animated Sliding Crates Conveyor Belt (Zone 4B, X: 15200..19720 at Y = 1670)
    html.push(
      '<div class="w-node" style="left:15200px;top:1670px;width:4520px;height:440px;background:linear-gradient(180deg,#1e293b,#090d16);border-top:6px solid #f59e0b;z-index:2">' +
        '<svg style="position:absolute;left:220px;top:-30px;width:3800px;height:40px;overflow:hidden" viewBox="0 0 3800 40">' +
          '<rect x="0" y="14" width="3800" height="22" rx="11" fill="#0f172a" stroke="#64748b" stroke-width="3"/>' +
          '<line x1="12" y1="25" x2="3788" y2="25" class="conveyor-track" stroke="#38bdf8" stroke-width="4"/>' +
          '<g class="crates-glide" fill="#f59e0b" stroke="#0f172a" stroke-width="2">' +
            '<rect x="200" y="2" width="36" height="16" rx="3"/><rect x="680" y="2" width="36" height="16" rx="3"/>' +
            '<rect x="1160" y="2" width="36" height="16" rx="3"/><rect x="1640" y="2" width="36" height="16" rx="3"/>' +
            '<rect x="2120" y="2" width="36" height="16" rx="3"/><rect x="2600" y="2" width="36" height="16" rx="3"/>' +
            '<rect x="3080" y="2" width="36" height="16" rx="3"/><rect x="3560" y="2" width="36" height="16" rx="3"/>' +
            '<rect x="4040" y="2" width="36" height="16" rx="3"/>' +
          '</g>' +
        '</svg>' +
      '</div>'
    );

    // 7. Crystalline AI Starwalk & Finale Launchpad Floor (Zone 5B + 6, X: 19450..24700 at Y = 420)
    html.push(
      '<div class="w-node" style="left:19450px;top:420px;width:5250px;height:460px;background:linear-gradient(180deg,rgba(30,41,59,.9),#050816 45%);border-top:4px solid #38bdf8;box-shadow:0 -12px 38px rgba(56,189,248,.22);z-index:2">' +
        // Glowing Finale Landing Pad ring centered at X = 23240 (desktop hero spot) -> relative 3790 and X = 23700 -> relative 4250
        '<div style="position:absolute;left:3720px;top:-6px;width:580px;height:10px;border-radius:999px;background:linear-gradient(90deg,transparent,#38bdf8,#f59e0b,#38bdf8,transparent);box-shadow:0 0 22px rgba(56,189,248,.8)"></div>' +
      '</div>'
    );

    /* ==================== ZONE 0: CAIRO DAWN (X: 0 .. 1850, Y: 0) ==================== */
    // Prologue Card centered at X = 0 (cleanly fits mobile 390px AND sits left-center on desktop beside Phone!)
    html.push(
      '<div class="w-center" style="left:0px;top:90px;z-index:5" data-wx="0" data-wy="0">' +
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
      '<div class="w-center" style="left:480px;top:88px;z-index:5" data-wx="480" data-wy="0">' +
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

    // Andon Tower + ESP32 Hardware Stand between cards and SmartX wall (17140)
    html.push(
      '<svg class="w-grounded" style="left:17140px;top:1670px;width:54px;height:155px;z-index:4" viewBox="0 0 54 155">' +
        '<rect x="23" y="45" width="8" height="110" fill="#475569"/>' +
        '<rect x="13" y="6" width="28" height="46" rx="7" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/>' +
        '<circle cx="27" cy="17" r="5.5" fill="#22c55e" class="andon-green"/>' +
        '<circle cx="27" cy="29" r="5.5" fill="#f59e0b" class="andon-amber"/>' +
        '<circle cx="27" cy="41" r="5.5" fill="#ef4444" class="andon-red"/>' +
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
            '<ellipse cx="70" cy="44" rx="56" ry="26" fill="rgba(239,68,68,.24)"/>' +
            '<g transform="translate(26,26)"><g class="rotor-blur"><ellipse rx="20" ry="5" fill="rgba(248,113,113,.85)"/></g></g>' +
            '<g transform="translate(114,26)"><g class="rotor-blur"><ellipse rx="20" ry="5" fill="rgba(248,113,113,.85)"/></g></g>' +
            '<path d="M56 38 L26 26 M84 38 L114 26 M57 54 L51 72 M83 54 L89 72" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>' +
            '<rect x="50" y="34" width="40" height="22" rx="9" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<circle cx="70" cy="44" r="3.5" fill="#ef4444"/>' +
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
    // Highway foreground safety bollards sweeping fast across Zone 1
    html.push(
      '<svg class="w-node" style="left:' + (pxFore(3600) - 1700) + 'px;top:675px;width:3600px;height:80px" viewBox="0 0 3600 80">' +
        '<g fill="#0f172a" stroke="#38bdf8" stroke-width="2" opacity=".75">' +
          '<rect x="180" y="25" width="12" height="55" rx="4"/><rect x="640" y="25" width="12" height="55" rx="4"/>' +
          '<rect x="1120" y="25" width="12" height="55" rx="4"/><rect x="1640" y="25" width="12" height="55" rx="4"/>' +
          '<rect x="2180" y="25" width="12" height="55" rx="4"/><rect x="2720" y="25" width="12" height="55" rx="4"/>' +
          '<rect x="3260" y="25" width="12" height="55" rx="4"/>' +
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
          // 1. EXPRESSIVE WALKING / FACTORY / LAMP / FINALE ENGINEER
          '<g class="hero-mode mode-person">' +
            '<ellipse cx="75" cy="133" rx="24" ry="5.5" fill="rgba(0,0,0,.38)"/>' +
            '<polygon class="hero-mode lamp-cone" points="86,32 168,2 168,72" fill="rgba(56,189,248,.18)"/>' +
            // Articulated legs + sneakers
            '<g class="leg-l"><rect x="61" y="92" width="11" height="34" rx="5" fill="#1e293b"/><rect x="58" y="123" width="18" height="8" rx="4" fill="#38bdf8"/></g>' +
            '<g class="leg-r"><rect x="78" y="92" width="11" height="34" rx="5" fill="#0f172a"/><rect x="76" y="123" width="18" height="8" rx="4" fill="#0284c7"/></g>' +
            // Jacket + inner tee
            '<rect x="55" y="54" width="40" height="42" rx="13" fill="#0284c7" stroke="#f8fafc" stroke-width="2"/>' +
            '<path d="M68 54 L75 72 L82 54 Z" fill="#f8fafc"/>' +
            '<rect x="60" y="72" width="30" height="6" rx="3" fill="#0f172a" opacity=".28"/>' +
            // Swinging right arm + glowing code tablet (hidden when waving in Finale)
            '<g class="arm-swing idle-arm"><rect x="92" y="60" width="9" height="24" rx="4.5" fill="#0284c7" stroke="#f8fafc" stroke-width="1.5"/><rect x="95" y="68" width="13" height="19" rx="3.5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/></g>' +
            // Friendly waving arm in Finale
            '<g class="hero-mode wave-arm"><path class="wave-anim" d="M 90 60 Q 112 40 120 22" stroke="#f1c27d" stroke-width="8.5" stroke-linecap="round" fill="none"/></g>' +
            // Expressive Head: full crown hair, sideburn, twin eyes, warm smile & trimmed beard
            '<circle cx="75" cy="34" r="17" fill="#f1c27d" stroke="#0f172a" stroke-width="2"/>' +
            '<path d="M57 32 C56 12 94 12 93 30 C87 23 79 21 71 23 C64 25 60 28 57 32 Z" fill="#0f172a"/>' +
            '<path d="M59 30 L59 38 C59 46 66 51 76 51 C85 51 90 46 91 39 C85 45 68 46 62 39 Z" fill="#0f172a" opacity=".82"/>' +
            '<path d="M73 41 Q79 44 85 40" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" fill="none"/>' +
            '<g class="eye-blink"><circle cx="73" cy="33" r="3" fill="#ffffff"/><circle cx="73.8" cy="33" r="1.7" fill="#0f172a"/><circle cx="84" cy="33" r="3" fill="#ffffff"/><circle cx="84.8" cy="33" r="1.7" fill="#0f172a"/></g>' +
            // Factory Safety Hard Hat + orange safety collar trim
            '<g class="hero-mode factory-helmet">' +
              '<rect x="57" y="57" width="36" height="5" rx="2" fill="#f59e0b"/>' +
              '<path d="M55 28 C55 12 95 12 95 28 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="2"/>' +
              '<rect x="51" y="26" width="48" height="5" rx="2.5" fill="#fbbf24" stroke="#0f172a" stroke-width="1.2"/>' +
            '</g>' +
          '</g>' +

          // 2. SLEEK CONVERTIBLE ROADSTER WITH SPOKES & EXHAUST PUFF (Zone 1)
          '<g class="hero-mode mode-car">' +
            '<ellipse cx="75" cy="131" rx="60" ry="7" fill="rgba(0,0,0,.38)"/>' +
            '<circle cx="10" cy="108" r="7" fill="#cbd5e1" class="exhaust-puff"/>' +
            '<path d="M16 102 Q24 76 54 76 H98 L134 94 V114 H16 Z" fill="#0284c7" stroke="#f8fafc" stroke-width="2.5"/>' +
            '<path d="M48 76 L64 58 H90 L104 76 Z" fill="rgba(186,230,253,.9)" stroke="#0f172a" stroke-width="2"/>' +
            '<circle cx="71" cy="67" r="10.5" fill="#f1c27d" stroke="#0f172a" stroke-width="1.6"/>' +
            '<path d="M60 66 C60 51 82 51 82 64 C77 60 65 60 60 66 Z" fill="#0f172a"/>' +
            '<circle cx="75.5" cy="66" r="1.6" fill="#0f172a"/>' +
            '<rect x="125" y="95" width="11" height="7" rx="3" fill="#fde047"/>' +
            '<g transform="translate(108,116)"><g class="wheel-front"><circle r="15" fill="#0f172a" stroke="#e2e8f0" stroke-width="3.2"/><circle r="5.5" fill="#38bdf8"/><line x1="-11" y1="0" x2="11" y2="0" stroke="#94a3b8" stroke-width="2"/><line x1="0" y1="-11" x2="0" y2="11" stroke="#94a3b8" stroke-width="2"/></g></g>' +
            '<g transform="translate(40,116)"><g class="wheel-rear"><circle r="15" fill="#0f172a" stroke="#e2e8f0" stroke-width="3.2"/><circle r="5.5" fill="#38bdf8"/><line x1="-11" y1="0" x2="11" y2="0" stroke="#94a3b8" stroke-width="2"/><line x1="0" y1="-11" x2="0" y2="11" stroke="#94a3b8" stroke-width="2"/></g></g>' +
          '</g>' +

          // 3. REINFORCED GLASS ELEVATOR CABIN (Zone 2B Drop)
          '<g class="hero-mode mode-elevator">' +
            '<rect x="35" y="16" width="80" height="114" rx="16" fill="rgba(15,23,42,.92)" stroke="#38bdf8" stroke-width="3.2"/>' +
            '<rect x="44" y="25" width="62" height="88" rx="10" fill="rgba(56,189,248,.14)"/>' +
            '<rect x="57" y="73" width="36" height="38" rx="10" fill="#0284c7" stroke="#f8fafc" stroke-width="2"/>' +
            '<path d="M69 73 L75 87 L81 73 Z" fill="#f8fafc"/>' +
            '<circle cx="75" cy="56" r="14" fill="#f1c27d" stroke="#0f172a" stroke-width="2"/>' +
            '<path d="M60 55 C60 36 90 36 90 53 C83 47 67 47 60 55 Z" fill="#0f172a"/>' +
            '<g class="eye-blink"><circle cx="70" cy="56" r="2.2" fill="#0f172a"/><circle cx="80" cy="56" r="2.2" fill="#0f172a"/></g>' +
            '<path d="M70 62 Q75 65 80 62" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
            '<rect x="54" y="9" width="42" height="10" rx="5" fill="#f59e0b"/>' +
          '</g>' +

          // 4. DUAL-THRUSTER JETPACK FLIGHT (Zone 3A, 3B, 4A)
          '<g class="hero-mode mode-jetpack">' +
            '<rect x="40" y="54" width="18" height="38" rx="7" fill="#334155" stroke="#cbd5e1" stroke-width="1.8"/>' +
            '<g transform="translate(49,92)"><polygon class="jet-flame" points="-7,0 0,32 7,0" fill="#f59e0b"/><polygon class="jet-flame" points="-4,0 0,20 4,0" fill="#fde047"/></g>' +
            '<rect x="56" y="52" width="36" height="42" rx="13" fill="#0284c7" stroke="#f8fafc" stroke-width="2"/>' +
            '<rect x="61" y="92" width="10" height="25" rx="4" fill="#1e293b"/>' +
            '<rect x="77" y="92" width="10" height="21" rx="4" fill="#0f172a"/>' +
            '<circle cx="76" cy="34" r="15" fill="#f1c27d" stroke="#0f172a" stroke-width="2"/>' +
            '<path d="M60 32 C59 13 92 13 92 30 C85 23 66 23 60 32 Z" fill="#0f172a"/>' +
            '<rect x="68" y="27" width="23" height="9" rx="4.5" fill="#38bdf8" stroke="#0f172a" stroke-width="1.6"/>' +
          '</g>' +

          // 5. AI COSMOS ORBITING AGENT SATELLITES (Zone 5)
          '<g class="hero-mode mode-space">' +
            '<g class="space-orbit">' +
              '<circle cx="75" cy="10" r="5.5" fill="#38bdf8"/>' +
              '<circle cx="24" cy="86" r="5.5" fill="#f59e0b"/>' +
              '<circle cx="126" cy="86" r="5.5" fill="#34d399"/>' +
            '</g>' +
            '<rect x="55" y="52" width="40" height="44" rx="15" fill="#e2e8f0" stroke="#38bdf8" stroke-width="2.5"/>' +
            '<rect x="61" y="94" width="11" height="24" rx="4" fill="#94a3b8"/>' +
            '<rect x="78" y="94" width="11" height="24" rx="4" fill="#64748b"/>' +
            '<circle cx="75" cy="33" r="20" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2.5"/>' +
            '<circle cx="75" cy="34" r="12.5" fill="#f1c27d"/>' +
            '<rect x="65" y="28" width="21" height="9" rx="4.5" fill="#0f172a" opacity=".92"/>' +
            '<circle cx="72" cy="32.5" r="1.7" fill="#38bdf8"/><circle cx="80" cy="32.5" r="1.7" fill="#38bdf8"/>' +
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
