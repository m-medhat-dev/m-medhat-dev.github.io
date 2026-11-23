(function () {
  'use strict';

  /* ================= SINGLE SOURCE OF TRUTH: PATH, WAYPOINTS & CAREER DATA ================= */
  var PATH_POINTS = [
    { x: 0,     y: 0,    mode: 'walk',         era: '2007 to 2013',    title: 'Cairo Dawn · The Spark' },
    { x: 1850,  y: 0,    mode: 'scooter',      era: '2013 to 2017',    title: 'Ch. 1 · Making the Screen Move' },
    { x: 5050,  y: 0,    mode: 'walk',         era: '2017 to 2018',    title: 'Ch. 2 · New York Dusk & Venue' },
    { x: 7200,  y: 0,    mode: 'elevator',     era: '2017 to 2018',    title: 'Ch. 2 · Descending to Backend Depths' },
    { x: 7200,  y: 1150, mode: 'walk',         era: '2018 to 2021',    title: 'Ch. 2 · Z Novation & Desktop ERPs' },
    { x: 10400, y: 1150, mode: 'jetpack-up',   era: '2021 to 2026',    title: 'Ch. 3 · Launching to Regional Scale' },
    { x: 10400, y: -150, mode: 'jetpack',      era: '2021 to 2026',    title: 'Ch. 3 · UAE & KSA 1M+ Users Scale' },
    { x: 15450, y: -150, mode: 'jetpack-down', era: '2023 to 2026',    title: 'Ch. 4 · Into the BDS Factory Floor' },
    { x: 15450, y: 950,  mode: 'walk-factory', era: 'Jun to Oct 2026', title: 'Ch. 4 · BDS ERP & SmartX IIoT' },
    { x: 19600, y: 950,  mode: 'space',        era: '2026 & Beyond',   title: 'Ch. 5 · Rising into Applied AI' },
    { x: 19600, y: -600, mode: 'space',        era: '2026 & Beyond',   title: 'Ch. 5 · LangGraph & Agentic AI' },
    { x: 23700, y: -600, mode: 'finale',       era: 'Available Now',   title: 'Executive Landing · Let\'s Talk' }
  ];

  var WORLD_MAX_X = 23700;
  var WORLD_MIN_Y = -600;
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
    { id: 'ch2',     label: '2017',       short: '17',   title: 'Chapter 2: New York & Backend Forge (2017 to 2021)', x: 6180, y: 0 },
    { id: 'ch3',     label: '2021',       short: '21',   title: 'Chapter 3: UAE & KSA 1M+ Scale (2021 to 2026)', x: 11580, y: -150 },
    { id: 'ch4',     label: 'BDS · IIoT', short: 'BDS',  title: 'Chapter 4: BDS ERP & SmartX Factory (2023 to 2026)', x: 16120, y: 950 },
    { id: 'ch5',     label: '2026 AI',    short: 'AI',   title: 'Chapter 5: Applied AI & LangGraph (2026)',       x: 20880, y: -600 },
    { id: 'contact', label: 'Contact',    short: 'Hire', title: 'Executive Landing Pad & CV',                     x: 23700, y: -600 }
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
    var themeCls = opts.theme === 'day' ? 'bb-day' : (opts.theme === 'space' ? 'bb-dark bb-space' : 'bb-dark');
    var mediaInner = opts.kind === 'video'
      ? '<img class="bb-poster" src="' + opts.poster + '" alt="' + opts.title + '"><video muted loop playsinline preload="none" data-src="' + opts.src + '"></video>'
      : '<img src="' + opts.src + '" alt="' + opts.title + '">';
    return '' +
      '<figure class="billboard ' + themeCls + ' w-grounded" style="left:' + opts.x + 'px;top:' + opts.groundY + 'px;" ' +
      'data-lightbox="' + opts.kind + '" data-src="' + opts.src + '" data-wx="' + opts.x + '" data-wy="' + opts.groundY + '" tabindex="0" role="button" aria-label="Preview ' + opts.title + '">' +
        '<div class="bb-screen pop-target">' +
          '<div class="bb-media">' + mediaInner + '</div>' +
          '<figcaption class="bb-cap">' +
            '<div class="bb-cap-top"><b>' + opts.title + '</b><span class="bb-era-tag">' + opts.tag + '</span></div>' +
            '<span>' + opts.caption + '</span>' +
          '</figcaption>' +
        '</div>' +
        '<div class="bb-pillars"><div class="bb-pillar"></div><div class="bb-pillar"></div></div>' +
      '</figure>';
  }

  /* ----------------- DIEGETIC WORLD MOUNT HELPERS (HANGERS, CRANES, HELI, PLANES, BOOSTERS) ----------------- */
  function vaultHangerHtml(spanW) {
    var w = spanW || 280;
    return '' +
      '<svg class="rig-svg-top" style="top:-80px;width:' + w + 'px;height:84px" viewBox="0 0 320 84" aria-hidden="true">' +
        // Left & right steel pipe clamp collars gripping overhead Vault fiber conduit (world Y=1269..1291)
        '<rect x="34" y="0" width="24" height="26" rx="4" fill="#1e293b" stroke="#475569" stroke-width="2"/>' +
        '<rect x="38" y="6" width="16" height="14" rx="2" fill="#0f172a"/>' +
        '<circle cx="46" cy="13" r="3" fill="#38bdf8"/>' +
        '<rect x="262" y="0" width="24" height="26" rx="4" fill="#1e293b" stroke="#475569" stroke-width="2"/>' +
        '<rect x="266" y="6" width="16" height="14" rx="2" fill="#0f172a"/>' +
        '<circle cx="274" cy="13" r="3" fill="#38bdf8"/>' +
        // Twin brushed-steel ceiling hanger rods + turnbuckles
        '<rect x="43" y="25" width="6" height="53" fill="#475569"/><rect x="43" y="25" width="2" height="53" fill="#94a3b8" opacity=".6"/>' +
        '<rect x="271" y="25" width="6" height="53" fill="#475569"/><rect x="271" y="25" width="2" height="53" fill="#94a3b8" opacity=".6"/>' +
        '<rect x="40" y="44" width="12" height="12" rx="2.5" fill="#334155" stroke="#64748b" stroke-width="1.2"/>' +
        '<rect x="268" y="44" width="12" height="12" rx="2.5" fill="#334155" stroke="#64748b" stroke-width="1.2"/>' +
        // Bolted steel mounting brackets gripping top corners of card
        '<rect x="35" y="72" width="22" height="12" rx="3" fill="#334155" stroke="#38bdf8" stroke-opacity=".55" stroke-width="1.4"/>' +
        '<rect x="263" y="72" width="22" height="12" rx="3" fill="#334155" stroke="#38bdf8" stroke-opacity=".55" stroke-width="1.4"/>' +
      '</svg>';
  }

  function factoryCraneHtml(spanW) {
    var w = spanW || 320;
    return '' +
      '<svg class="rig-svg-top" style="top:-104px;width:' + w + 'px;height:108px" viewBox="0 0 340 108" aria-hidden="true">' +
        // Rolling steel trolley flange wheels riding squarely on the orange I-beam (world Y=1048..1060)
        '<circle cx="72" cy="13" r="6.5" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>' +
        '<circle cx="106" cy="13" r="6.5" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>' +
        '<circle cx="234" cy="13" r="6.5" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>' +
        '<circle cx="268" cy="13" r="6.5" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>' +
        // Heavy industrial orange overhead gantry crane trolley housing
        '<rect x="54" y="8" width="232" height="24" rx="5" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
        '<rect x="74" y="13" width="192" height="12" rx="2.5" fill="#1e293b"/>' +
        '<rect x="86" y="17" width="38" height="4" rx="2" fill="#f59e0b" opacity=".8"/>' +
        '<rect x="216" y="17" width="38" height="4" rx="2" fill="#f59e0b" opacity=".8"/>' +
        '<circle cx="170" cy="19" r="3.5" fill="#38bdf8"/>' +
        // Twin winch drums & heavy braided steel hoist cables
        '<rect x="76" y="31" width="26" height="9" rx="3" fill="#334155"/>' +
        '<rect x="238" y="31" width="26" height="9" rx="3" fill="#334155"/>' +
        '<line x1="89" y1="39" x2="89" y2="96" stroke="#cbd5e1" stroke-width="3"/>' +
        '<line x1="251" y1="39" x2="251" y2="96" stroke="#cbd5e1" stroke-width="3"/>' +
        // Industrial hoist pulley blocks & bolted shackles clamping top of factory card
        '<rect x="77" y="84" width="24" height="14" rx="3.5" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>' +
        '<circle cx="89" cy="91" r="3" fill="#f59e0b"/>' +
        '<rect x="82" y="97" width="14" height="10" rx="2.5" fill="#475569"/>' +
        '<rect x="239" y="84" width="24" height="14" rx="3.5" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>' +
        '<circle cx="251" cy="91" r="3" fill="#f59e0b"/>' +
        '<rect x="244" y="97" width="14" height="10" rx="2.5" fill="#475569"/>' +
      '</svg>';
  }

  function spaceBoosterHtml(spanW) {
    var w = spanW || 320;
    return '' +
      '<svg class="rig-svg-bot" style="bottom:-64px;width:' + w + 'px;height:68px" viewBox="0 0 320 68" aria-hidden="true">' +
        // Left & right titanium orbital booster pods bolted cleanly under card frame
        '<g transform="translate(74,0)">' +
          '<rect x="-15" y="0" width="30" height="7" rx="2" fill="#334155"/>' +
          '<rect x="-12" y="6" width="24" height="4" rx="1.5" fill="#38bdf8" opacity=".7"/>' +
          '<polygon points="-10,10 10,10 14,22 -14,22" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>' +
          // Flickering rocket plasma exhaust flame
          '<g class="rocket-flame-flicker">' +
            '<path d="M-8 22 Q0 48 8 22 Z" fill="#f59e0b" opacity=".9"/>' +
            '<path d="M-4.5 22 Q0 38 4.5 22 Z" fill="#fef08a"/>' +
          '</g>' +
          // Billowing soft orbital rocket smoke puffs
          '<g class="rocket-smoke-1"><circle cx="-4" cy="34" r="6" fill="#cbd5e1"/><circle cx="5" cy="38" r="5" fill="#e2e8f0"/></g>' +
          '<g class="rocket-smoke-2"><circle cx="3" cy="34" r="5.5" fill="#94a3b8"/><circle cx="-5" cy="39" r="5" fill="#cbd5e1"/></g>' +
        '</g>' +
        '<g transform="translate(246,0)">' +
          '<rect x="-15" y="0" width="30" height="7" rx="2" fill="#334155"/>' +
          '<rect x="-12" y="6" width="24" height="4" rx="1.5" fill="#38bdf8" opacity=".7"/>' +
          '<polygon points="-10,10 10,10 14,22 -14,22" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>' +
          '<g class="rocket-flame-flicker">' +
            '<path d="M-8 22 Q0 48 8 22 Z" fill="#f59e0b" opacity=".9"/>' +
            '<path d="M-4.5 22 Q0 38 4.5 22 Z" fill="#fef08a"/>' +
          '</g>' +
          '<g class="rocket-smoke-1"><circle cx="4" cy="34" r="6" fill="#cbd5e1"/><circle cx="-5" cy="38" r="5" fill="#e2e8f0"/></g>' +
          '<g class="rocket-smoke-2"><circle cx="-3" cy="34" r="5.5" fill="#94a3b8"/><circle cx="5" cy="39" r="5" fill="#cbd5e1"/></g>' +
        '</g>' +
      '</svg>';
  }

  function heliLiftHtml() {
    return '' +
      '<svg class="rig-svg-top" style="top:-102px;width:290px;height:106px" viewBox="0 0 290 106" aria-hidden="true">' +
        // Twin taut steel hoist cables from helicopter cargo winch down to monitor top corners
        '<line x1="145" y1="62" x2="46" y2="102" stroke="#cbd5e1" stroke-width="2.2"/>' +
        '<line x1="145" y1="62" x2="244" y2="102" stroke="#cbd5e1" stroke-width="2.2"/>' +
        '<rect x="38" y="96" width="16" height="9" rx="2.5" fill="#f59e0b" stroke="#1e293b" stroke-width="1.4"/>' +
        '<rect x="236" y="96" width="16" height="9" rx="2.5" fill="#f59e0b" stroke="#1e293b" stroke-width="1.4"/>' +
        // Editorial NYC Twilight Cargo Helicopter
        '<g transform="translate(0,2)">' +
          // Main rotor mast & fast-spinning rotor blur disc
          '<rect x="142" y="10" width="6" height="14" rx="2" fill="#64748b"/>' +
          '<g transform="translate(145,10)"><g class="heli-rotor">' +
            '<ellipse rx="78" ry="4" fill="#cbd5e1" opacity=".46"/>' +
            '<rect x="-74" y="-1.8" width="148" height="3.6" rx="1.8" fill="#e2e8f0" opacity=".82"/>' +
          '</g></g>' +
          '<circle cx="145" cy="10" r="4" fill="#38bdf8"/>' +
          // Tail boom & tail stabilizer fin + spinning tail rotor
          '<polygon points="168,34 242,27 242,35 168,46" fill="#1e293b"/>' +
          '<polygon points="234,28 248,14 254,14 246,35" fill="#334155"/>' +
          '<g transform="translate(247,22)"><g class="heli-tail-rotor"><ellipse rx="2.4" ry="11" fill="#e2e8f0" opacity=".78"/></g></g>' +
          '<circle cx="247" cy="22" r="2.2" fill="#f59e0b"/>' +
          // Aerodynamic helicopter fuselage + warm illuminated twilight cockpit
          '<path d="M104 42 C104 24 128 20 156 22 C174 23 184 30 184 40 C184 50 170 54 146 54 L118 54 C108 54 104 49 104 42 Z" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>' +
          '<path d="M108 40 C108 28 122 24 136 25 L136 42 L110 42 Z" fill="#fde68a" opacity=".88"/>' +
          '<path d="M110 38 C111 30 121 26 132 27 L128 38 Z" fill="#fef9c3" opacity=".5"/>' +
          '<rect x="142" y="29" width="18" height="11" rx="2.5" fill="#38bdf8" opacity=".45"/>' +
          '<rect x="116" y="45" width="60" height="3" rx="1.5" fill="#38bdf8"/>' +
          // Landing skids & central belly cargo winch + blinking red anti-collision beacon
          '<path d="M126 54 L122 62 M162 54 L166 62 M112 62 H176" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<rect x="139" y="54" width="12" height="9" rx="2.5" fill="#f59e0b"/>' +
          '<circle class="heli-strobe" cx="176" cy="49" r="3" fill="#ef4444"/>' +
        '</g>' +
      '</svg>';
  }

  function nycTowerCraneHtml() {
    // Grounded solidly on NYC granite sidewalk Y=720 (mast at world X=5988, jib extending left over Venue card X=5680, top=204)
    var mastDiags = [];
    for (var my = 60; my < 600; my += 36) {
      mastDiags.push('M574 ' + my + ' L602 ' + (my + 36) + ' M602 ' + my + ' L574 ' + (my + 36));
    }
    var jibDiags = [];
    for (var jx = 56; jx < 680; jx += 36) {
      jibDiags.push('M' + jx + ' 48 L' + (jx + 18) + ' 26 L' + (jx + 36) + ' 48');
    }
    return '' +
      '<svg class="w-node diegetic-rig nyc-tower-crane" style="left:5400px;top:94px;width:760px;height:626px;z-index:3;pointer-events:none" viewBox="0 0 760 626" aria-hidden="true">' +
        // Concrete sidewalk ballast pad at Y=720
        '<rect x="556" y="608" width="64" height="18" rx="3" fill="#334155"/><rect x="564" y="598" width="48" height="12" rx="2" fill="#475569"/>' +
        // Vertical twilight steel lattice mast
        '<line x1="574" y1="48" x2="574" y2="608" stroke="#475569" stroke-width="4.5"/>' +
        '<line x1="602" y1="48" x2="602" y2="608" stroke="#334155" stroke-width="4.5"/>' +
        '<path d="' + mastDiags.join(' ') + '" stroke="#475569" stroke-opacity=".75" stroke-width="1.8" fill="none"/>' +
        // Apex tower spire, tension stay cables & red aviation beacon
        '<polygon points="574,48 588,2 602,48" fill="none" stroke="#64748b" stroke-width="2.6"/>' +
        '<line x1="588" y1="4" x2="110" y2="26" stroke="#94a3b8" stroke-opacity=".55" stroke-width="1.6"/>' +
        '<line x1="588" y1="4" x2="700" y2="26" stroke="#94a3b8" stroke-opacity=".55" stroke-width="1.6"/>' +
        '<circle class="heli-strobe" cx="588" cy="2" r="3.5" fill="#ef4444"/>' +
        // Horizontal steel lattice jib boom + rear counterweight
        '<line x1="46" y1="26" x2="710" y2="26" stroke="#f59e0b" stroke-width="3.5"/>' +
        '<line x1="46" y1="48" x2="710" y2="48" stroke="#d97706" stroke-width="4"/>' +
        '<path d="' + jibDiags.join(' ') + '" stroke="#f59e0b" stroke-opacity=".72" stroke-width="1.7" fill="none"/>' +
        '<rect x="668" y="30" width="46" height="24" rx="3" fill="#334155" stroke="#64748b" stroke-width="1.5"/>' +
        // Warm illuminated operator cab
        '<rect x="550" y="48" width="26" height="26" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/>' +
        '<rect x="553" y="52" width="16" height="12" rx="2" fill="#fde68a" opacity=".88"/>' +
        // Crane trolley parked above Venue (world X=6180 -> local X=280) + hoist cables & spreader bar holding top of Venue card (world Y=204 -> local Y=110)
        '<rect x="248" y="44" width="64" height="13" rx="3" fill="#f59e0b" stroke="#1e293b" stroke-width="1.5"/>' +
        '<line x1="280" y1="57" x2="280" y2="82" stroke="#cbd5e1" stroke-width="2.6"/>' +
        '<rect x="270" y="74" width="20" height="11" rx="3" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<line x1="280" y1="85" x2="140" y2="112" stroke="#cbd5e1" stroke-width="2"/>' +
        '<line x1="280" y1="85" x2="420" y2="112" stroke="#cbd5e1" stroke-width="2"/>' +
        '<rect x="132" y="106" width="16" height="8" rx="2" fill="#f59e0b"/>' +
        '<rect x="412" y="106" width="16" height="8" rx="2" fill="#f59e0b"/>' +
      '</svg>';
  }

  function gulfBannerTrainHtml(opts) {
    // Connects ALL 6 Gulf Sky cards in one continuous sky-banner train pulled by ONE navy & sky-blue propeller airplane!
    var gaps = opts.gaps || [];
    var left = gaps[0][0] - 12;
    var planeTailX = opts.frontRight + 118;
    var width = (planeTailX + 175) - left;
    var y = opts.y;
    var fR = opts.frontRight - left;
    var pX = planeTailX - left;
    var navy = '#0f172a';
    var sky = '#38bdf8';
    var cables = gaps.map(function (g) {
      var g1 = g[0] - left;
      var g2 = g[1] - left;
      return '' +
        '<line x1="' + g1 + '" y1="38" x2="' + g2 + '" y2="38" stroke="#334155" stroke-opacity=".72" stroke-width="2" stroke-dasharray="6 3"/>' +
        '<line x1="' + g1 + '" y1="82" x2="' + g2 + '" y2="82" stroke="#334155" stroke-opacity=".72" stroke-width="2" stroke-dasharray="6 3"/>' +
        '<rect x="' + (g1 - 3) + '" y="33" width="6" height="10" rx="2" fill="#1e293b"/>' +
        '<rect x="' + (g1 - 3) + '" y="77" width="6" height="10" rx="2" fill="#1e293b"/>' +
        '<rect x="' + (g2 - 3) + '" y="33" width="6" height="10" rx="2" fill="#1e293b"/>' +
        '<rect x="' + (g2 - 3) + '" y="77" width="6" height="10" rx="2" fill="#1e293b"/>';
    }).join('');
    return '' +
      '<svg class="w-node diegetic-rig gulf-tow-train" style="left:' + left + 'px;top:' + (y - 60) + 'px;width:' + width + 'px;height:120px;z-index:4;pointer-events:none" viewBox="0 0 ' + width + ' 120" aria-hidden="true">' +
        cables +
        // Leading vertical spreader bar & V-bridle tow cables to the airplane's tail hook
        '<rect x="' + (fR + 2) + '" y="24" width="5" height="72" rx="2.5" fill="#1e293b"/>' +
        '<line x1="' + (fR + 6) + '" y1="28" x2="' + (fR + 58) + '" y2="60" stroke="#1e293b" stroke-opacity=".8" stroke-width="2"/>' +
        '<line x1="' + (fR + 6) + '" y1="92" x2="' + (fR + 58) + '" y2="60" stroke="#1e293b" stroke-opacity=".8" stroke-width="2"/>' +
        '<line x1="' + (fR + 58) + '" y1="60" x2="' + (pX + 14) + '" y2="60" stroke="#1e293b" stroke-opacity=".8" stroke-width="2.2"/>' +
        // Soft animated white airplane exhaust smoke contrail streaming back behind the plane
        '<g transform="translate(' + (pX + 4) + ',60)">' +
          '<g class="smoke-puff-1"><circle cx="0" cy="-2" r="9.5" fill="#ffffff"/><circle cx="-13" cy="2" r="7.5" fill="#e0f2fe"/></g>' +
          '<g class="smoke-puff-2"><circle cx="-4" cy="2" r="9" fill="#ffffff"/><circle cx="-16" cy="-2" r="7" fill="#f0f9ff"/></g>' +
          '<g class="smoke-puff-3"><circle cx="-2" cy="0" r="8.5" fill="#ffffff"/><circle cx="-12" cy="3" r="6.5" fill="#e0f2fe"/></g>' +
        '</g>' +
        // One Iconic Editorial Navy & Sky-Blue Banner-Towing Propeller Airplane (facing right, pulling the whole Gulf sky train)
        '<g transform="translate(' + pX + ',22) scale(1.1)"><g class="plane-bob">' +
          '<polygon points="10,34 22,10 34,10 30,34" fill="' + navy + '"/>' +
          '<polygon points="20,14 33,14 32,19 18,19" fill="' + sky + '"/>' +
          '<polygon points="10,34 30,34 24,42 12,42" fill="#e2e8f0"/>' +
          '<path d="M12 34 L98 28 C114 28 124 33 124 38 C124 44 112 48 92 48 L16 42 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>' +
          '<path d="M22 38 L113 35 L112 38.5 L22 40.5 Z" fill="' + navy + '"/>' +
          '<path d="M26 40.5 L110 38.5 L108 41.5 L26 42.5 Z" fill="' + sky + '"/>' +
          '<path d="M56 29 Q72 14 88 28 Z" fill="' + navy + '" stroke="' + sky + '" stroke-width="1.4"/>' +
          '<path d="M62 27 Q72 19 82 27 Z" fill="#bae6fd" opacity=".45"/>' +
          '<circle cx="71" cy="25" r="3.5" fill="#f8fafc"/>' +
          '<polygon points="56,36 88,36 78,49 48,47" fill="' + navy + '" stroke="' + sky + '" stroke-width="1.3"/>' +
          '<line x1="88" y1="48" x2="94" y2="57" stroke="#334155" stroke-width="2.5"/><circle cx="95" cy="59" r="4.5" fill="#0f172a" stroke="#94a3b8" stroke-width="1.4"/>' +
          '<path d="M122 33 L130 38 L122 43 Z" fill="' + sky + '" stroke="' + navy + '" stroke-width="1"/>' +
          '<g transform="translate(131,38)"><g class="prop-spin"><ellipse rx="3" ry="18" fill="#1e293b" opacity=".55"/><ellipse rx="1.6" ry="15" fill="#f8fafc" opacity=".82"/></g></g>' +
        '</g></g>' +
      '</svg>';
  }

  function monitorHtml(opts) {
    var toneCls = opts.theme === 'sky' ? 'cv-monitor-sky' : 'cv-monitor-dark';
    var mediaInner = opts.kind === 'video'
      ? '<img class="bb-poster" src="' + opts.poster + '" alt="' + opts.title + '"><video muted loop playsinline preload="none" data-src="' + opts.src + '"></video>'
      : '<img src="' + opts.src + '" alt="' + opts.title + '">';
    var mountCls = (opts.rigTop || opts.rigBot) ? ' rig-mounted' : '';
    return '' +
      '<div class="w-center' + mountCls + '" style="left:' + opts.x + 'px;top:' + opts.top + 'px;z-index:5" data-wx="' + opts.x + '" data-wy="' + opts.camY + '">' +
        (opts.rigTop || '') +
        '<figure class="cv-monitor ' + toneCls + ' pop-target" data-lightbox="' + opts.kind + '" data-src="' + opts.src + '" tabindex="0" role="button" aria-label="Preview ' + opts.title + '">' +
          '<div class="bb-media">' + mediaInner + '</div>' +
          '<figcaption class="bb-cap">' +
            '<div class="bb-cap-top"><b>' + opts.title + '</b><span class="bb-era-tag">' + opts.tag + '</span></div>' +
            '<span>' + opts.caption + '</span>' +
          '</figcaption>' +
        '</figure>' +
        (opts.rigBot || '') +
      '</div>';
  }

  function skillRowHtml(name, level, tone) {
    var segs = '';
    var cls = tone ? ' ' + tone : '';
    for (var k = 1; k <= 10; k++) {
      var on = k <= level ? ' on' + cls : '';
      segs += '<i class="sk-seg' + on + '" style="transition-delay:' + (k * 35) + 'ms"></i>';
    }
    return '<div class="sk-row"><span class="sk-name">' + name + '</span><span class="sk-bars" aria-label="' + level + ' of 10">' + segs + '</span><span class="sk-lvl">' + level + '/10</span></div>';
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
          '<linearGradient id="desertGround" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c28751"/><stop offset=".80" stop-color="#a87349"/><stop offset="1" stop-color="#a87349" stop-opacity="0"/></linearGradient>' +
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

    // 2. Soft Warm Coastal & Distant Horizon Hills (Zone 1 Highway: full height down to road Y=720 behind opaque Nile & construction pad, fading out cleanly before NYC!)
    html.push(
      '<svg class="w-node" style="left:560px;top:195px;width:1060px;height:525px" viewBox="0 0 1060 525">' +
        '<defs>' +
          '<linearGradient id="mtnMaskG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".16" stop-color="#fff"/><stop offset=".76" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="mtnEdgeMask"><rect x="0" y="0" width="1060" height="525" fill="url(#mtnMaskG)"/></mask>' +
          '<linearGradient id="farHillBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6094bd" stop-opacity=".40"/><stop offset=".68" stop-color="#3c6e98" stop-opacity=".28"/><stop offset="1" stop-color="#3c6e98" stop-opacity=".18"/></linearGradient>' +
          '<linearGradient id="farHillMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4376a3" stop-opacity=".44"/><stop offset=".68" stop-color="#28527a" stop-opacity=".34"/><stop offset="1" stop-color="#1e3a5f" stop-opacity=".24"/></linearGradient>' +
        '</defs>' +
        '<g mask="url(#mtnEdgeMask)">' +
          // Gentle rolling distant coastal ridges extending smoothly down to road behind opaque Nile & embankment
          '<path d="M0 525 L0 364 Q145 282 300 330 T610 286 T890 326 Q985 344 1060 374 V525 Z" fill="url(#farHillBack)"/>' +
          '<path d="M0 525 L0 378 Q195 312 400 354 T775 318 Q940 342 1060 388 V525 Z" fill="url(#farHillMid)"/>' +
        '</g>' +
      '</svg>'
    );

    // 3. New York Twilight Art Deco Manhattan Landmarks (crossfaded out cleanly underground via #farNyc so ZERO bleed into Dubai at any monitor width!)
    html.push(
      '<svg id="farNyc" class="w-node" style="left:1620px;top:145px;width:580px;height:585px" viewBox="0 0 580 585">' +
        '<defs>' +
          '<linearGradient id="nycFarFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".16" stop-color="#fff"/><stop offset=".80" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="nycFarMask"><rect x="0" y="0" width="580" height="585" fill="url(#nycFarFade)"/></mask>' +
        '</defs>' +
        '<g mask="url(#nycFarMask)">' +
          // Soft distant Midtown/Lower Manhattan silhouettes
          '<path d="M35 585 V430 H80 V350 H122 V430 H210 V335 H258 V430 H340 V315 H384 V430 H455 V365 H540 V585 Z" fill="#1e1b4b" opacity=".76"/>' +
          // One World Trade Center chamfered glass tower (x = 165)
          '<polygon points="141,585 149,210 165,195 181,210 189,585" fill="#1e1b4b"/>' +
          '<polygon points="141,585 149,210 165,585" fill="#312e81" opacity=".78"/>' +
          '<rect x="163.5" y="128" width="3" height="68" fill="#a5b4fc" opacity=".72"/>' +
          '<circle cx="165" cy="126" r="2.2" fill="#f43f5e"/>' +
          // Empire State Building (x = 300)
          '<g fill="#1e1b4b">' +
            '<rect x="268" y="310" width="64" height="275"/><rect x="278" y="218" width="44" height="92"/>' +
            '<rect x="288" y="176" width="24" height="42"/><rect x="294" y="150" width="12" height="26"/>' +
            '<rect x="298.5" y="96" width="3" height="54" fill="#c7d2fe" opacity=".82"/>' +
          '</g>' +
          '<rect x="278" y="218" width="12" height="92" fill="#3730a3" opacity=".55"/>' +
          '<rect x="291" y="178" width="18" height="4" rx="1" fill="#fde68a" opacity=".55"/>' +
          '<rect x="295" y="154" width="10" height="4" rx="1" fill="#f43f5e" opacity=".7"/>' +
          // Chrysler Building iconic terraced sunburst crown (x = 425)
          '<g fill="#1e1b4b">' +
            '<rect x="399" y="280" width="52" height="305"/><rect x="407" y="220" width="36" height="60"/>' +
            '<path d="M407 220 Q425 182 443 220 Z"/><path d="M413 196 Q425 164 437 196 Z"/>' +
            '<polygon points="420,172 425,118 430,172" fill="#c7d2fe" opacity=".78"/>' +
          '</g>' +
          '<path d="M411 218 Q425 192 439 218" stroke="#fde68a" stroke-opacity=".45" stroke-width="1.4" fill="none"/>' +
        '</g>' +
      '</svg>'
    );

    // 4. UAE Burj Khalifa, Museum of the Future & Riyadh Kingdom Centre + Al Faisaliah (direct gradient mist fade with zero nested SVG masks so GPU tile compositing never flickers)
    html.push(
      '<svg id="farGulf" class="w-node" style="left:2760px;top:95px;width:1960px;height:520px" viewBox="0 0 1960 520">' +
        '<defs>' +
          '<linearGradient id="gulfTowerDim" gradientUnits="userSpaceOnUse" x1="0" y1="230" x2="0" y2="495">' +
            '<stop offset="0" stop-color="#0c4a6e" stop-opacity=".46"/><stop offset=".58" stop-color="#0c4a6e" stop-opacity=".38"/><stop offset="1" stop-color="#0c4a6e" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="gulfTowerMid" gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="0" y2="495">' +
            '<stop offset="0" stop-color="#0c4a6e" stop-opacity=".86"/><stop offset=".64" stop-color="#0c4a6e" stop-opacity=".76"/><stop offset="1" stop-color="#0c4a6e" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="gulfTowerDeep" gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="495">' +
            '<stop offset="0" stop-color="#075985" stop-opacity=".92"/><stop offset=".66" stop-color="#075985" stop-opacity=".82"/><stop offset="1" stop-color="#075985" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="gulfTowerSheen" gradientUnits="userSpaceOnUse" x1="0" y1="260" x2="0" y2="495">' +
            '<stop offset="0" stop-color="#38bdf8" stop-opacity=".30"/><stop offset=".55" stop-color="#38bdf8" stop-opacity=".22"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="gulfTorusGrad" gradientUnits="userSpaceOnUse" x1="0" y1="352" x2="0" y2="508">' +
            '<stop offset="0" stop-color="#0c4a6e" stop-opacity=".78"/><stop offset=".55" stop-color="#0c4a6e" stop-opacity=".52"/><stop offset="1" stop-color="#0c4a6e" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="gulfRiyadhMid" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="495">' +
            '<stop offset="0" stop-color="#0c4a6e" stop-opacity=".62"/><stop offset=".62" stop-color="#0c4a6e" stop-opacity=".52"/><stop offset="1" stop-color="#0c4a6e" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="gulfRiyadhDeep" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="495">' +
            '<stop offset="0" stop-color="#075985" stop-opacity=".68"/><stop offset=".62" stop-color="#075985" stop-opacity=".56"/><stop offset="1" stop-color="#075985" stop-opacity="0"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<g>' +
          // Distant Dubai Marina & Sheikh Zayed Road clusters (x = 180..920)
          '<g fill="url(#gulfTowerDim)">' +
            '<rect x="180" y="345" width="48" height="150" opacity=".78"/><polygon points="244,495 244,290 288,320 288,495"/>' +
            '<polygon points="308,495 308,266 348,238 348,495"/><rect x="542" y="334" width="52" height="161"/>' +
            '<rect x="780" y="320" width="54" height="175"/><polygon points="850,495 850,264 898,290 898,495"/>' +
          '</g>' +
          // BURJ KHALIFA sculpted 7-tier spiraled setbacks + sunlit glass spine (x = 448)
          '<g>' +
            '<rect x="410" y="420" width="76" height="75" fill="url(#gulfTowerDeep)"/>' +
            '<rect x="418" y="335" width="60" height="85" fill="url(#gulfTowerMid)"/>' +
            '<rect x="425" y="260" width="46" height="75" fill="url(#gulfTowerDeep)"/>' +
            '<rect x="431" y="195" width="34" height="65" fill="#0c4a6e"/>' +
            '<rect x="436" y="142" width="24" height="53" fill="#075985"/>' +
            '<rect x="441" y="96" width="14" height="46" fill="#0c4a6e"/>' +
            '<rect x="444.5" y="58" width="7" height="38" fill="#0ea5e9" opacity=".68"/>' +
            '<rect x="447" y="12" width="2" height="48" fill="#e0f2fe" opacity=".82"/>' +
            '<rect x="410" y="420" width="10" height="75" fill="url(#gulfTowerSheen)"/>' +
            '<rect x="418" y="335" width="8" height="85" fill="url(#gulfTowerSheen)"/>' +
            '<rect x="425" y="260" width="6" height="75" fill="#38bdf8" opacity=".32"/>' +
          '</g>' +
          // MUSEUM OF THE FUTURE asymmetric metallic torus with oval void cutout (x = 665, dissolves cleanly into cloud mist without square pedestal edge)
          '<g>' +
            '<path fill-rule="evenodd" d="M665 352 C718 352 744 391 738 442 C732 491 694 508 662 508 C620 508 594 472 600 420 C605 376 632 352 665 352 Z M666 392 C642 392 630 408 628 432 C626 458 642 472 664 472 C688 472 704 456 704 432 C704 406 688 392 666 392 Z" fill="url(#gulfTorusGrad)"/>' +
            '<path d="M612 412 Q655 370 715 400 M616 458 Q665 494 720 458" stroke="#7dd3fc" stroke-opacity=".36" stroke-width="2" fill="none"/>' +
          '</g>' +
          // RIYADH AL FAISALIAH TOWER + GOLDEN ORB (x = 1140) & KINGDOM CENTRE SKYBRIDGE (x = 1380)
          '<g fill="url(#gulfRiyadhMid)">' +
            '<polygon points="1088,495 1134,198 1148,198 1194,495"/>' +
            '<polygon points="1110,495 1138,198 1144,198 1172,495" fill="url(#gulfRiyadhDeep)"/>' +
            '<circle cx="1141" cy="240" r="17" fill="#fbbf24" opacity=".92"/><circle cx="1137" cy="235" r="6" fill="#fef08a" opacity=".8"/>' +
            '<rect x="1139.5" y="134" width="3" height="64" fill="#bae6fd" opacity=".82"/>' +
            '<path fill-rule="evenodd" d="M1316 495 L1324 162 H1352 L1356 288 Q1382 361 1408 288 L1412 162 H1440 L1448 495 Z M1358 180 L1406 180 L1402 288 Q1382 328 1362 288 Z" fill="url(#gulfRiyadhDeep)"/>' +
            '<rect x="1340" y="172" width="84" height="10" rx="3" fill="#38bdf8" opacity=".85"/>' +
            // KAFD faceted crystalline towers right (x = 1520..1780)
            '<polygon points="1520,495 1520,310 1564,266 1592,315 1592,495"/>' +
            '<polygon points="1615,495 1615,244 1660,222 1684,272 1684,495" fill="url(#gulfRiyadhDeep)"/>' +
            '<rect x="1710" y="298" width="62" height="197" opacity=".76"/>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );

    // 5. AI Cosmos Sweeping Geometric Nebula, Ringed Exoplanet & Neural Constellation (#farCosmos stays opacity 0 until inside enclosed Factory so ZERO bleed in Drop #2 at any monitor width!)
    html.push(
      '<svg id="farCosmos" class="w-node" style="left:4460px;top:-300px;width:3400px;height:660px" viewBox="0 0 3400 660">' +
        '<defs>' +
          '<linearGradient id="nebulaA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#312e81" stop-opacity=".28"/><stop offset=".5" stop-color="#0284c7" stop-opacity=".18"/><stop offset="1" stop-color="#0f172a" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="nebulaB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#38bdf8" stop-opacity="0"/><stop offset=".18" stop-color="#38bdf8" stop-opacity=".07"/><stop offset=".76" stop-color="#38bdf8" stop-opacity=".06"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="cosmosEdgeLR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".12" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="cosmosMaskL"><rect x="0" y="0" width="3400" height="660" fill="url(#cosmosEdgeLR)"/></mask>' +
        '</defs>' +
        '<g mask="url(#cosmosMaskL)">' +
        // Editorial nebula cloud ribbons (smoothly tapered at both edges with zero vertical cutoff)
        '<path d="M80 340 Q620 150 1160 280 T2280 220 T3340 300 V540 Q2560 420 1740 470 T620 430 Z" fill="url(#nebulaA)"/>' +
        '<path d="M280 190 Q960 65 1560 215 T3320 185 V310 Q2320 245 1440 295 T280 275 Z" fill="url(#nebulaB)"/>' +
        // Stylized two-tone ringed exoplanet (placed at farX = 4460 + 1320 = 5780, right above Ch. 5 AI LangGraph!)
        '<g transform="translate(1320,195)" opacity=".62">' +
          '<ellipse cx="0" cy="4" rx="82" ry="16" transform="rotate(-14)" fill="none" stroke="#38bdf8" stroke-opacity=".38" stroke-width="5"/>' +
          '<circle cx="0" cy="0" r="34" fill="#1e3a8a"/>' +
          '<path d="M-24 -24 A34 34 0 0 1 24 24 A28 28 0 0 0 -24 -24 Z" fill="#38bdf8" opacity=".32"/>' +
          '<path d="M-78 16 A82 16 -14 0 0 78 -8" fill="none" stroke="#bae6fd" stroke-opacity=".55" stroke-width="3.5"/>' +
        '</g>' +
        // Glowing distant cosmic beacon orbs
        '<g>' +
          '<circle cx="560" cy="110" r="11" fill="#38bdf8" opacity=".16"/><circle cx="560" cy="110" r="4.5" fill="#7dd3fc"/>' +
          '<circle cx="1260" cy="100" r="12" fill="#f59e0b" opacity=".18"/><circle cx="1260" cy="100" r="5" fill="#fde68a"/>' +
          '<circle cx="1640" cy="185" r="10" fill="#38bdf8" opacity=".16"/><circle cx="1640" cy="185" r="4" fill="#7dd3fc"/>' +
          '<circle cx="2040" cy="95" r="12" fill="#38bdf8" opacity=".18"/><circle cx="2040" cy="95" r="5" fill="#bae6fd"/>' +
          '<circle cx="1460" cy="245" r="11" fill="#34d399" opacity=".18"/><circle cx="1460" cy="245" r="4.5" fill="#6ee7b7"/>' +
          '<circle cx="2480" cy="175" r="10" fill="#38bdf8" opacity=".16"/><circle cx="2480" cy="175" r="4" fill="#7dd3fc"/>' +
        '</g>' +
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
          // Soft horizontal water shadow & gentle Nile ripples directly beneath the hull
          '<ellipse cx="2" cy="7" rx="31" ry="3.2" fill="#0c3a59" opacity=".42"/>' +
          '<rect x="-24" y="11" width="46" height="2.4" rx="1.2" fill="#bae6fd" opacity=".24"/>' +
          '<rect x="-15" y="16" width="32" height="2" rx="1" fill="#fffbeb" opacity=".18"/>' +
          '<rect x="-8" y="21" width="18" height="1.8" rx=".9" fill="#bae6fd" opacity=".14"/>' +
          // Sturdy wooden mast & classic curved Nile lateen yardarm
          '<line x1="-2" y1="-2" x2="-4" y2="-46" stroke="#5c3d2e" stroke-width="2.2" stroke-linecap="round"/>' +
          '<line x1="-18" y1="-10" x2="18" y2="-62" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/>' +
          // Full billowed Egyptian triangular lateen sail seated neatly over the hull
          '<path d="M-16 -11 C-2 -34 8 -50 17 -61 C18 -38 14 -18 8 -7 C0 -8 -8 -9 -16 -11 Z" fill="#fffbeb"/>' +
          '<path d="M17 -61 C13 -40 8 -20 2 -8 C5 -8 7 -7 8 -7 C14 -18 18 -38 17 -61 Z" fill="#e8dec5" opacity=".78"/>' +
          // Sleek curved Nile wooden felucca hull with gunwale stripe & small deck bench
          '<rect x="-12" y="-9" width="16" height="4" rx="1.2" fill="#92400e"/>' +
          '<path d="M-30 -7 Q-22 6 -2 6 L18 6 Q30 5 36 -8 Q14 -5 -30 -7 Z" fill="#5c2808"/>' +
          '<path d="M-29 -7 Q12 -5 35 -8 L33 -4 Q12 -2 -27 -4 Z" fill="#d97706"/>' +
          '<path d="M-24 2 Q0 5 24 2 L20 6 L-18 6 Z" fill="#3a1604" opacity=".65"/>' +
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

        // Multi-Arch Cairo Nile Bridge (x = 2360..3220) with sloped stone approach ramps & solid end abutments
        '<g id="cairoBridge">' +
          // Left sloped approach ramp & abutment connecting cleanly into East Bank land
          '<path d="M2356 368 L2356 356 L2426 330 L2426 368 Z" fill="#1e293b"/>' +
          '<path d="M2356 356 L2426 330 L2426 335 L2356 361 Z" fill="#64748b"/>' +
          '<rect x="2414" y="328" width="16" height="40" fill="#334155"/>' +
          // Right sloped approach ramp & abutment connecting cleanly into Nile embankment
          '<path d="M3154 330 L3228 356 L3228 368 L3154 368 Z" fill="#1e293b"/>' +
          '<path d="M3154 330 L3228 356 L3228 361 L3154 335 Z" fill="#64748b"/>' +
          '<rect x="3150" y="328" width="16" height="40" fill="#334155"/>' +
          // Main multi-arch concrete deck & piers
          '<rect x="2420" y="330" width="740" height="12" rx="2" fill="#334155"/>' +
          '<rect x="2420" y="326" width="740" height="4" fill="#64748b"/>' +
          '<path d="M2420 342 H3160 V368 H3130 V356 A62 18 0 0 0 3006 356 V368 H2976 V356 A62 18 0 0 0 2852 356 V368 H2822 V356 A62 18 0 0 0 2698 356 V368 H2668 V356 A62 18 0 0 0 2544 356 V368 H2514 V356 A46 18 0 0 0 2420 356 Z" fill="#1e293b"/>' +
          // Bridge streetlamps with posts
          '<g stroke="#475569" stroke-width="1.6">' +
            '<line x1="2480" y1="326" x2="2480" y2="318"/><line x1="2600" y1="326" x2="2600" y2="318"/>' +
            '<line x1="2720" y1="326" x2="2720" y2="318"/><line x1="2840" y1="326" x2="2840" y2="318"/>' +
            '<line x1="2960" y1="326" x2="2960" y2="318"/><line x1="3080" y1="326" x2="3080" y2="318"/>' +
          '</g>' +
          '<g fill="#fef08a" opacity=".90">' +
            '<circle cx="2480" cy="317" r="2.3"/><circle cx="2600" cy="317" r="2.3"/><circle cx="2720" cy="317" r="2.3"/>' +
            '<circle cx="2840" cy="317" r="2.3"/><circle cx="2960" cy="317" r="2.3"/><circle cx="3080" cy="317" r="2.3"/>' +
          '</g>' +
        '</g>' +

        // Solid Curved Nile Riverbanks transitioning cleanly into the waterfront seawall (no patchy opacity fade!)
        '<path d="M0 354 Q340 342 680 356 T1360 348 T2060 358 T2760 349 T3480 358 Q3700 352 3880 368 L3880 380 H0 Z" fill="#224a42"/>' +
        '<path d="M0 364 Q360 354 740 365 T1520 360 T2320 366 T3140 360 Q3520 358 3860 374 H0 Z" fill="#2d5f50"/>' +

        // THE FAMOUS EGYPTIAN NILE RIVER (100% opaque crisp river water curving cleanly behind the coastal headland!)
        '<path d="M0 366 H3760 Q3825 415 3745 490 H0 Z" fill="url(#nileGrad)"/>' +
        // Subtle horizontal Cairo Tower water shimmer bars (replaces vertical grey streak) + Dawn Solar Reflections
        '<g fill="#e2e8f0" opacity=".22">' +
          '<rect x="1796" y="378" width="24" height="2.4" rx="1.2"/><rect x="1799" y="390" width="18" height="2.2" rx="1.1"/>' +
          '<rect x="1801" y="404" width="14" height="2" rx="1"/><rect x="1803" y="418" width="10" height="1.8" rx=".9"/>' +
        '</g>' +
        '<rect x="1320" y="372" width="460" height="8" rx="4" fill="#f5c67a" opacity=".24"/>' +
        '<rect x="1380" y="388" width="340" height="5" rx="2.5" fill="#fde68a" opacity=".26"/>' +
        '<rect x="1440" y="405" width="220" height="4" rx="2" fill="#f5c67a" opacity=".22"/>' +
        '<g class="nile-shimmer" fill="#7dd3fc">' +
          '<rect x="260" y="394" width="160" height="3" rx="1.5"/><rect x="540" y="428" width="190" height="3" rx="1.5"/>' +
          '<rect x="880" y="392" width="150" height="3" rx="1.5"/><rect x="1140" y="424" width="190" height="3" rx="1.5"/>' +
          '<rect x="1880" y="396" width="160" height="3" rx="1.5"/><rect x="2180" y="440" width="210" height="3" rx="1.5"/>' +
          '<rect x="2620" y="404" width="170" height="3" rx="1.5"/><rect x="3160" y="426" width="180" height="3" rx="1.5"/>' +
          '<rect x="3460" y="398" width="130" height="3" rx="1.5"/>' +
        '</g>' +

        // Solid Waterfront Headland curving smoothly from Nile bank down to road Y=720 and sloping cleanly into NYC!
        '<path d="M3590 490 Q3685 394 3810 364 Q3915 352 4060 422 Q4200 456 4460 490 Z" fill="#224a42"/>' +
        '<path d="M3625 490 Q3720 412 3845 390 Q3945 384 4090 442 Q4230 468 4430 490 Z" fill="#2c6252"/>' +

        // Sculpted Editorial Date Palm Groves grounded firmly on solid riverbanks & waterfront headland
        editorialPalm(560, 366, 0.96, false) +
        editorialPalm(620, 366, 0.80, true) +
        editorialPalm(920, 366, 1.04, false) +
        editorialPalm(1285, 366, 0.96, false) +
        editorialPalm(1340, 366, 0.78, true) +
        editorialPalm(2350, 366, 0.92, false) +
        editorialPalm(3240, 366, 0.98, true) +
        editorialPalm(3300, 366, 0.80, false) +
        editorialPalm(3755, 412, 0.92, false) +
        editorialPalm(3815, 404, 0.78, true) +

        // Iconic Egyptian Felucca Sailboats gliding in clear Nile vistas
        feluccaSvg(1140, 414, 1.05, false) +
        feluccaSvg(1585, 422, 0.94, true) +
        feluccaSvg(2545, 418, 0.90, false) +
      '</svg>'
    );

    // 2. NYC Dusk Midground Skyscrapers + Anchored Brooklyn Bridge + East Brooklyn Waterfront (left: 3120..5080, aligned with expanded NYC corridor 5050..7200!)
    html.push(
      '<svg class="w-node" style="left:3120px;top:195px;width:1960px;height:525px" viewBox="0 0 1960 525">' +
        '<defs>' +
          '<linearGradient id="nycMidFadeL" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="240" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
          '<linearGradient id="nycMidFadeR" gradientUnits="userSpaceOnUse" x1="1680" y1="0" x2="1960" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
          '<mask id="nycMidMask"><rect x="0" y="0" width="240" height="525" fill="url(#nycMidFadeL)"/><rect x="240" y="0" width="1440" height="525" fill="#fff"/><rect x="1680" y="0" width="280" height="525" fill="url(#nycMidFadeR)"/></mask>' +
          '<linearGradient id="bridgeStoneLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient>' +
          '<linearGradient id="bridgeStoneShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#475569"/></linearGradient>' +
        '</defs>' +
        '<g mask="url(#nycMidMask)">' +
          // Distant dusk skyline layer spanning Manhattan through East Brooklyn
          '<g fill="#312e81" opacity=".56">' +
            '<rect x="70" y="210" width="68" height="315"/><rect x="155" y="135" width="76" height="390"/>' +
            '<rect x="255" y="175" width="72" height="350"/><rect x="355" y="95" width="82" height="430"/>' +
            '<rect x="465" y="160" width="74" height="365"/><rect x="570" y="120" width="84" height="405"/>' +
            '<rect x="685" y="195" width="72" height="330"/><rect x="1180" y="205" width="78" height="320"/>' +
            '<rect x="1280" y="155" width="84" height="370"/><rect x="1390" y="220" width="74" height="305"/>' +
            '<rect x="1490" y="185" width="80" height="340"/><rect x="1600" y="245" width="76" height="280"/>' +
            '<rect x="1710" y="280" width="84" height="245"/>' +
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
          // Neo-Gothic Brooklyn Bridge (twin limestone towers + solid West & East stone anchorages so cables & deck never float!)
          '<g transform="translate(650,95)">' +
            // Catenary main suspension cables anchored cleanly into West (-36) and East (548) stone anchorages
            '<path d="M-36 300 Q45 256 112 96 Q256 266 400 96 Q468 256 548 300" fill="none" stroke="#fb7185" stroke-width="4" opacity=".78"/>' +
            '<path d="M-36 306 Q45 262 112 102 Q256 272 400 102 Q468 262 548 306" fill="none" stroke="#f43f5e" stroke-width="2.2" opacity=".48"/>' +
            // Vertical suspenders & Roebling radial stay cables
            '<g stroke="#fda4af" stroke-width="1.35" opacity=".48">' +
              '<line x1="150" y1="158" x2="150" y2="305"/><line x1="185" y1="182" x2="185" y2="305"/><line x1="220" y1="196" x2="220" y2="305"/>' +
              '<line x1="256" y1="200" x2="256" y2="305"/><line x1="292" y1="196" x2="292" y2="305"/><line x1="327" y1="182" x2="327" y2="305"/>' +
              '<line x1="362" y1="158" x2="362" y2="305"/>' +
              '<line x1="112" y1="98" x2="10" y2="305"/><line x1="112" y1="98" x2="50" y2="305"/><line x1="112" y1="98" x2="175" y2="305"/><line x1="112" y1="98" x2="235" y2="305"/>' +
              '<line x1="400" y1="98" x2="275" y2="305"/><line x1="400" y1="98" x2="335" y2="305"/><line x1="400" y1="98" x2="462" y2="305"/><line x1="400" y1="98" x2="502" y2="305"/>' +
            '</g>' +
            // Roadway truss deck extending continuously between West & East stone anchorages
            '<rect x="-40" y="302" width="592" height="14" rx="2" fill="#1e293b"/>' +
            '<rect x="-40" y="302" width="592" height="3.5" fill="#fb7185" opacity=".7"/>' +
            '<g fill="#fde047" opacity=".88">' +
              '<circle cx="40" cy="297" r="2.8"/><circle cx="165" cy="297" r="2.8"/><circle cx="215" cy="297" r="2.8"/>' +
              '<circle cx="256" cy="297" r="2.8"/><circle cx="297" cy="297" r="2.8"/><circle cx="347" cy="297" r="2.8"/><circle cx="465" cy="297" r="2.8"/>' +
            '</g>' +
            // Solid Stone West Anchorage Pier tucked cleanly behind Building D
            '<rect x="-66" y="286" width="48" height="144" fill="#475569"/><rect x="-32" y="286" width="14" height="144" fill="#334155"/>' +
            '<rect x="-70" y="280" width="56" height="10" rx="2" fill="#94a3b8"/>' +
            // Solid Stone East Anchorage Pier & Viaduct Ramp (x = 524..648) connecting cleanly into Brooklyn waterfront!
            '<rect x="524" y="286" width="56" height="144" fill="url(#bridgeStoneLit)"/><rect x="564" y="286" width="16" height="144" fill="url(#bridgeStoneShade)"/>' +
            '<rect x="520" y="280" width="64" height="10" rx="2" fill="#cbd5e1"/>' +
            '<path d="M538 430 V356 A14 14 0 0 1 566 356 V430 Z" fill="#0f172a" opacity=".55"/>' +
            '<path d="M580 302 L670 356 V430 H580 Z" fill="#1e293b"/>' +
            '<path d="M580 302 L670 356 L670 361 L580 307 Z" fill="#fb7185" opacity=".55"/>' +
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
          // Building D (DUMBO Loft Building drawn cleanly OVER West Bridge Anchorage)
          '<g transform="translate(534,175)">' +
            '<rect x="0" y="20" width="76" height="330" fill="#1e1b4b"/><rect x="76" y="20" width="26" height="330" fill="#0f172a"/>' +
            '<line x1="50" y1="20" x2="54" y2="-4" stroke="#475569" stroke-width="2"/><rect x="48" y="-18" width="18" height="15" rx="2" fill="#9a3412"/><polygon points="46,-18 57,-27 68,-18" fill="#475569"/>' +
            '<g fill="#fbbf24" opacity=".72"><rect x="12" y="40" width="12" height="14" rx="1"/><rect x="34" y="40" width="12" height="14" rx="1"/><rect x="54" y="40" width="12" height="14" rx="1"/><rect x="12" y="72" width="12" height="14" rx="1"/><rect x="54" y="72" width="12" height="14" rx="1"/></g>' +
            '<g fill="#38bdf8" opacity=".42"><rect x="34" y="72" width="12" height="14" rx="1"/><rect x="12" y="104" width="12" height="14" rx="1"/><rect x="34" y="104" width="12" height="14" rx="1"/></g>' +
          '</g>' +
          // East Brooklyn / DUMBO Waterfront Twilight Skyline past the Bridge & Elevator (x = 1280..1860, eliminating empty right sky!)
          // Building E (Brooklyn Brick Loft & Water Tower)
          '<g transform="translate(1285,205)">' +
            '<rect x="0" y="20" width="84" height="300" fill="#1e293b"/><rect x="84" y="20" width="26" height="300" fill="#0f172a"/>' +
            '<line x1="26" y1="20" x2="30" y2="-4" stroke="#475569" stroke-width="2"/><line x1="46" y1="20" x2="42" y2="-4" stroke="#475569" stroke-width="2"/>' +
            '<rect x="27" y="-18" width="18" height="15" rx="2" fill="#9a3412"/><polygon points="25,-18 36,-27 47,-18" fill="#475569"/>' +
            '<g fill="#fbbf24" opacity=".74"><rect x="12" y="42" width="12" height="14" rx="1"/><rect x="36" y="42" width="12" height="14" rx="1"/><rect x="60" y="42" width="12" height="14" rx="1"/><rect x="12" y="76" width="12" height="14" rx="1"/><rect x="60" y="76" width="12" height="14" rx="1"/><rect x="36" y="110" width="12" height="14" rx="1"/></g>' +
            '<g fill="#38bdf8" opacity=".42"><rect x="36" y="76" width="12" height="14" rx="1"/><rect x="12" y="110" width="12" height="14" rx="1"/><rect x="60" y="110" width="12" height="14" rx="1"/></g>' +
          '</g>' +
          // Building F (Mid-rise Navy Studio Tower)
          '<g transform="translate(1425,148)">' +
            '<rect x="0" y="28" width="82" height="349" fill="#172554"/><rect x="82" y="28" width="28" height="349" fill="#0b1332"/>' +
            '<rect x="16" y="6" width="50" height="22" fill="#1e3a8a"/><rect x="0" y="28" width="82" height="3.5" fill="#38bdf8" opacity=".72"/>' +
            '<g fill="#38bdf8" opacity=".46"><rect x="12" y="48" width="58" height="5" rx="1"/><rect x="12" y="70" width="58" height="5" rx="1"/><rect x="12" y="114" width="44" height="5" rx="1"/></g>' +
            '<g fill="#fbbf24" opacity=".74"><rect x="12" y="92" width="58" height="5" rx="1"/><rect x="12" y="136" width="58" height="5" rx="1"/></g>' +
          '</g>' +
          // Building G (Lower Waterfront Warehouse & Brownstone Block)
          '<g transform="translate(1560,248)">' +
            '<rect x="0" y="16" width="90" height="261" fill="#1e1b4b"/><rect x="90" y="16" width="26" height="261" fill="#0f172a"/>' +
            '<rect x="14" y="0" width="62" height="16" fill="#312e81"/>' +
            '<g fill="#fde68a" opacity=".68"><rect x="14" y="34" width="12" height="13" rx="1"/><rect x="38" y="34" width="12" height="13" rx="1"/><rect x="62" y="34" width="12" height="13" rx="1"/><rect x="38" y="64" width="12" height="13" rx="1"/></g>' +
            '<g fill="#38bdf8" opacity=".38"><rect x="14" y="64" width="12" height="13" rx="1"/><rect x="62" y="64" width="12" height="13" rx="1"/></g>' +
          '</g>' +
          '<g transform="translate(1700,295)">' +
            '<rect x="0" y="0" width="76" height="230" fill="#1e293b"/><rect x="76" y="0" width="22" height="230" fill="#0f172a"/>' +
            '<g fill="#fbbf24" opacity=".55"><rect x="14" y="24" width="12" height="12" rx="1"/><rect x="44" y="24" width="12" height="12" rx="1"/><rect x="29" y="54" width="12" height="12" rx="1"/></g>' +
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

    // 4. Gulf Sky 3-Tier Volumetric Editorial Cloud Deck (#midGulfClouds spans full ultrawide Launch #1..Riyadh down flush to Y=720 with zero nested SVG masks and zero sky gap underneath)
    html.push(
      '<svg id="midGulfClouds" class="w-node" style="left:4400px;top:330px;width:6200px;height:390px" viewBox="0 0 6200 390">' +
        '<defs>' +
          '<linearGradient id="gulfCloudDeckFill" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="390">' +
            '<stop offset="0" stop-color="#ffffff"/><stop offset=".52" stop-color="#f8fcff"/><stop offset="1" stop-color="#e0f2fe"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<g>' +
          // Back atmospheric cumulus layer
          '<path d="M0 390 H6200 V192 C6060 120 5840 128 5680 174 C5500 94 5260 100 5100 168 C4920 96 4680 104 4520 166 C4340 88 4090 96 3930 162 C3760 96 3520 104 3360 166 C3180 86 2930 92 2770 164 C2600 98 2360 106 2200 168 C2020 90 1770 98 1610 164 C1440 96 1200 104 1040 168 C860 92 610 100 450 164 C280 104 120 126 0 184 Z" fill="#bae6fd" opacity=".54"/>' +
          // Mid soft cumulus bank
          '<path d="M0 390 H6200 V218 C6040 144 5810 152 5640 198 C5470 124 5230 132 5070 194 C4890 126 4650 136 4490 192 C4310 120 4060 128 3900 190 C3730 128 3490 138 3330 194 C3150 118 2910 128 2750 192 C2580 130 2340 140 2180 196 C2000 124 1760 132 1600 192 C1430 128 1190 138 1030 196 C850 124 610 134 450 194 C280 138 120 158 0 208 Z" fill="#e0f2fe" opacity=".86"/>' +
          // Foreground solid billowed white cloud sea extending cleanly down to ground horizon Y=720
          '<path d="M0 390 H6200 V236 C6030 172 5800 180 5630 220 C5460 156 5220 166 5060 218 C4880 160 4640 168 4480 216 C4300 152 4060 162 3900 216 C3730 160 3490 170 3330 218 C3150 152 2910 162 2750 216 C2580 162 2340 172 2180 220 C2000 156 1760 166 1600 216 C1430 160 1190 170 1030 220 C850 158 610 168 450 218 C280 170 120 186 0 228 Z" fill="url(#gulfCloudDeckFill)"/>' +
        '</g>' +
      '</svg>'
    );

    // 5. BDS SmartX Factory Interior Backdrop Machinery: Clerestory Light Shafts, Structural H-Beams, Animated 6-Axis Robotic Arms, Futuristic Airlock Door & Gears (left: 8300px, width: 4700px)
    html.push(
      '<svg class="w-node" style="left:8300px;top:910px;width:4700px;height:760px" viewBox="0 0 4700 760">' +
        '<defs>' +
          '<linearGradient id="factoryClerestoryL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity="0"/><stop offset=".18" stop-color="#38bdf8" stop-opacity=".09"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="factoryClerestoryR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59e0b" stop-opacity="0"/><stop offset=".18" stop-color="#f59e0b" stop-opacity=".08"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="airlockGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".28"/><stop offset="1" stop-color="#0284c7" stop-opacity=".06"/></linearGradient>' +
        '</defs>' +
        // Soft atmospheric clerestory light shafts inside main center bays (clear of Drop #2 and Launch #2 vertical corridors)
        '<polygon points="1460,0 1760,0 2140,760 1780,760" fill="url(#factoryClerestoryL)"/>' +
        '<polygon points="2480,0 2780,0 3160,760 2800,760" fill="url(#factoryClerestoryR)"/>' +
        // Structural vertical H-beams
        '<g fill="#111827">' +
          '<rect x="480" y="62" width="34" height="698"/><rect x="1340" y="62" width="34" height="698"/>' +
          '<rect x="2420" y="62" width="34" height="698"/><rect x="3640" y="62" width="34" height="698"/>' +
        '</g>' +
        // Industrial Spinning Telemetry Gears (slow matched-tooth industrial torque, spaced cleanly clear of Drop #2 shaft and airlock door)
        '<g transform="translate(1520,480)"><g class="gear-spin"><circle r="70" fill="none" stroke="#334155" stroke-opacity=".6" stroke-width="18" stroke-dasharray="16 14"/><circle r="38" fill="#0f172a" stroke="#475569" stroke-width="6"/><circle r="10" fill="#f59e0b"/></g></g>' +
        '<g transform="translate(1652,542)"><g class="gear-spin-rev"><circle r="48" fill="none" stroke="#334155" stroke-opacity=".6" stroke-width="14" stroke-dasharray="12 10"/><circle r="24" fill="#0f172a" stroke="#475569" stroke-width="5"/></g></g>' +
        '<g transform="translate(2260,455)"><g class="gear-spin"><circle r="76" fill="none" stroke="#334155" stroke-opacity=".6" stroke-width="18" stroke-dasharray="16 14"/><circle r="42" fill="#0f172a" stroke="#475569" stroke-width="6"/><circle r="11" fill="#38bdf8"/></g></g>' +
        // Animated Articulated 6-Axis Industrial Robotic Arm #1 (Bay 1 West, spaced cleanly left of Drop #2 shaft)
        '<g transform="translate(660,515)">' +
          '<rect x="0" y="210" width="96" height="35" rx="4" fill="#334155"/><rect x="14" y="182" width="68" height="28" rx="4" fill="#1e293b"/>' +
          '<g transform="translate(48,182)"><g class="robot-arm1-lower">' +
            '<rect x="-14" y="-114" width="28" height="122" rx="12" fill="#f59e0b"/><rect x="-6" y="-98" width="12" height="86" rx="4" fill="#d97706"/>' +
            '<circle cx="0" cy="0" r="18" fill="#334155"/><circle cx="0" cy="0" r="8" fill="#94a3b8"/>' +
            '<g transform="translate(0,-114)"><g class="robot-arm1-upper">' +
              '<rect x="-12" y="-110" width="24" height="118" rx="10" fill="#fb923c"/>' +
              '<circle cx="0" cy="0" r="15" fill="#1e293b"/><circle cx="0" cy="0" r="6" fill="#38bdf8"/>' +
              '<rect x="-9" y="-128" width="18" height="22" rx="4" fill="#475569"/>' +
              '<path d="M-7 -128 L-10 -140 L-4 -140 M7 -128 L10 -140 L4 -140" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
              '<circle cx="0" cy="-131" r="3.5" fill="#22d3ee"/>' +
            '</g></g>' +
          '</g></g>' +
        '</g>' +
        // Futuristic Industrial Airlock Blast Door (Bay 2, grounded cleanly at y = 522..760 with wide open clearance on both sides)
        '<g transform="translate(2640,522)">' +
          // Chamfered steel outer portal bulkhead
          '<polygon points="24,0 166,0 190,26 190,238 0,238 0,26" fill="#1e293b"/>' +
          '<polygon points="28,7 162,7 183,30 183,238 7,238 7,30" fill="#0f172a"/>' +
          // Illuminated overhead airlock header transom
          '<rect x="44" y="15" width="102" height="8" rx="4" fill="#0284c7" opacity=".42"/>' +
          '<rect x="64" y="17" width="62" height="4" rx="2" fill="#38bdf8"/>' +
          // Left armored sliding blast-door leaf
          '<polygon points="18,36 93,36 93,108 82,124 93,140 93,230 18,230" fill="#17253d"/>' +
          '<polygon points="26,46 84,46 84,104 75,118 26,118" fill="#1e293b" opacity=".82"/>' +
          '<rect x="44" y="58" width="16" height="52" rx="3" fill="url(#airlockGlow)"/>' +
          '<rect x="48" y="62" width="8" height="44" rx="2" fill="#38bdf8" opacity=".24"/>' +
          '<rect x="28" y="148" width="54" height="68" rx="3" fill="#0f172a" opacity=".52"/>' +
          // Right armored sliding blast-door leaf
          '<polygon points="97,36 172,36 172,230 97,230 97,140 86,124 97,108" fill="#17253d"/>' +
          '<polygon points="106,46 164,46 164,118 115,118 106,104" fill="#1e293b" opacity=".82"/>' +
          '<rect x="130" y="58" width="16" height="52" rx="3" fill="url(#airlockGlow)"/>' +
          '<rect x="134" y="62" width="8" height="44" rx="2" fill="#38bdf8" opacity=".24"/>' +
          '<rect x="108" y="148" width="54" height="68" rx="3" fill="#0f172a" opacity=".52"/>' +
          // Interlocking chevron center pneumatic seal
          '<path d="M95 36 V108 L84 124 L95 140 V230" stroke="#020617" stroke-width="3.5" fill="none"/>' +
          '<path d="M95 52 V102 M95 146 V218" stroke="#38bdf8" stroke-opacity=".55" stroke-width="1.6"/>' +
          '<circle cx="95" cy="124" r="6" fill="#0f172a"/><circle cx="95" cy="124" r="2.8" fill="#38bdf8"/>' +
          // Side biometric access keypad mounted on right jamb
          '<rect x="176" y="114" width="10" height="24" rx="2.5" fill="#0f172a"/>' +
          '<rect x="178.5" y="118" width="5" height="9" rx="1" fill="#38bdf8" opacity=".7"/>' +
          '<circle cx="181" cy="132" r="1.8" fill="#22c55e"/>' +
          // Steel floor threshold plate with subtle amber clearance ticks
          '<rect x="-4" y="230" width="198" height="8" rx="2" fill="#334155"/>' +
          '<rect x="20" y="233" width="22" height="2.5" rx="1" fill="#f59e0b" opacity=".75"/>' +
          '<rect x="84" y="233" width="22" height="2.5" rx="1" fill="#f59e0b" opacity=".75"/>' +
          '<rect x="148" y="233" width="22" height="2.5" rx="1" fill="#f59e0b" opacity=".75"/>' +
        '</g>' +
        // Animated Articulated 6-Axis Industrial Robotic Arm #2 (Bay 2 East, spaced 350px right of airlock door)
        '<g transform="translate(3160,490)">' +
          '<rect x="20" y="235" width="96" height="35" rx="4" fill="#334155"/><rect x="34" y="207" width="68" height="28" rx="4" fill="#1e293b"/>' +
          '<g transform="translate(68,207)"><g class="robot-arm2-lower">' +
            '<rect x="-14" y="-117" width="28" height="122" rx="12" fill="#f59e0b"/><rect x="-6" y="-101" width="12" height="86" rx="4" fill="#d97706"/>' +
            '<circle cx="0" cy="0" r="18" fill="#334155"/><circle cx="0" cy="0" r="8" fill="#94a3b8"/>' +
            '<g transform="translate(0,-117)"><g class="robot-arm2-upper">' +
              '<rect x="-12" y="-110" width="24" height="118" rx="10" fill="#fb923c"/>' +
              '<circle cx="0" cy="0" r="15" fill="#1e293b"/><circle cx="0" cy="0" r="6" fill="#38bdf8"/>' +
              '<rect x="-9" y="-128" width="18" height="22" rx="4" fill="#475569"/>' +
              '<path d="M-7 -128 L-10 -140 L-4 -140 M7 -128 L10 -140 L4 -140" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
              '<circle cx="0" cy="-131" r="3.5" fill="#22d3ee"/>' +
            '</g></g>' +
          '</g></g>' +
        '</g>' +
      '</svg>'
    );

    return html.join('');
  }

  /* ================= OPAQUE ROOM SHELLS (1.0x X, 1.0x Y, ABOVE FAR / BELOW MID) ================= */
  function buildBackdropsLayer() {
    return [
      // 1. Subterranean Solid Bedrock Enclosure with Layered Angular Basalt Strata (Zones 2B & 2C: X 5200..11500, Y 720..2450)
      '<div id="vaultBedrock" class="w-node" style="left:5200px;top:720px;width:6300px;height:1730px;background:linear-gradient(180deg,#0f172a 0%,#0b101d 22%,#060913 100%)">' +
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
        '</svg>' +
      '</div>',
      // 2. Full-Bleed Enclosed BDS Factory Building Hall with Acoustic Wall Baffles & Open Roof Hatches at Drop #2 (835..1065) and Launch #2 (4985..5215)
      '<div class="w-node" style="left:14500px;top:840px;width:6300px;height:1360px;background:linear-gradient(180deg,#0b1120 0%,#0f172a 55%,#060913 100%)">' +
        '<div style="position:absolute;left:0;right:0;top:8px;bottom:0;background:repeating-linear-gradient(90deg,rgba(30,41,59,.22) 0 18px,transparent 18px 180px)"></div>' +
        // Segmented amber factory roof deck (physically open straight to the sky across Drop #2 15335..15565 and Launch #2 19485..19715)
        '<div style="position:absolute;left:0;top:0;width:835px;height:8px;background:linear-gradient(180deg,#fbbf24 0%,#f59e0b 60%,#b45309 100%)"></div>' +
        '<div style="position:absolute;left:1065px;top:0;width:3920px;height:8px;background:linear-gradient(180deg,#fbbf24 0%,#f59e0b 60%,#b45309 100%)"></div>' +
        '<div style="position:absolute;left:5215px;top:0;width:1085px;height:8px;background:linear-gradient(180deg,#fbbf24 0%,#f59e0b 60%,#b45309 100%)"></div>' +
      '</div>'
    ].join('');
  }

  /* ================= MAIN WORLD LAYER (1.0x X, 1.0x Y) ================= */
  function buildWorldLayer() {
    var html = [];

    /* -------------------- VERTICAL SHAFT TUNNELS & FLOORS -------------------- */

    // 1. Drop #1 Reinforced Glass Elevator Shaft (X=7200, flush open threshold at Y=720) & Launch #1 Sky Chimney (X=10400)
    html.push(
      '<div class="w-node" style="left:7085px;top:720px;width:230px;height:1165px;background:linear-gradient(90deg,#081122,#172540 50%,#081122);border-left:5px solid #38bdf8;border-right:5px solid #38bdf8;box-shadow:inset 0 0 46px rgba(56,189,248,.18);z-index:2">' +
        // Sleek flush boarding threshold stanchions left & right (open walkway center, zero raised barrier lid!)
        '<div style="position:absolute;left:-14px;top:0;width:24px;height:10px;background:#1e293b;border:2px solid #38bdf8;border-radius:4px"></div>' +
        '<div style="position:absolute;right:-14px;top:0;width:24px;height:10px;background:#1e293b;border:2px solid #38bdf8;border-radius:4px"></div>' +
        '<div style="position:absolute;left:22px;top:8px;bottom:0;width:4px;background:#334155"></div>' +
        '<div style="position:absolute;right:22px;top:8px;bottom:0;width:4px;background:#334155"></div>' +
        '<div style="position:absolute;left:108px;top:8px;bottom:0;width:4px;background:repeating-linear-gradient(180deg,#38bdf8 0 16px,transparent 16px 32px);opacity:.44"></div>' +
        '<div style="position:absolute;inset:170px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:360px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:550px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:740px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
        '<div style="position:absolute;inset:930px 8px auto 8px;height:3px;background:rgba(56,189,248,.22)"></div>' +
      '</div>',
      // Persistent World Glass Elevator Cabin (waits at top Y=720 until hero arrives, rides to bottom Y=1870, stays parked at bottom until hero returns!)
      '<svg class="world-elev world-elev-back" id="glassElevBack" style="transform:translate3d(7200px,720px,0)" viewBox="0 0 168 168" aria-hidden="true">' +
        '<rect x="58" y="2" width="52" height="10" rx="4" fill="#f59e0b"/>' +
        '<rect x="76" y="-6" width="16" height="10" rx="2" fill="#94a3b8"/>' +
        '<rect x="34" y="10" width="100" height="156" rx="14" fill="#0f172a"/>' +
        '<rect x="38" y="14" width="92" height="148" rx="11" fill="#1e293b"/>' +
        '<rect x="44" y="20" width="80" height="136" rx="8" fill="#0c1b36"/>' +
        '<rect x="46" y="108" width="76" height="4" rx="2" fill="#64748b"/>' +
        '<rect x="38" y="152" width="92" height="11" rx="4" fill="#334155"/>' +
        '<rect x="46" y="155" width="76" height="3" rx="1.5" fill="#38bdf8" opacity=".75"/>' +
      '</svg>',
      '<svg class="world-elev world-elev-front" id="glassElevFront" style="transform:translate3d(7200px,720px,0);opacity:.45" viewBox="0 0 168 168" aria-hidden="true">' +
        '<rect x="44" y="20" width="80" height="136" rx="8" fill="#38bdf8" fill-opacity=".11"/>' +
        '<polygon points="50,22 72,22 44,88 44,54" fill="#bae6fd" opacity=".18"/>' +
        '<rect x="44" y="20" width="80" height="136" rx="8" fill="none" stroke="#38bdf8" stroke-opacity=".62" stroke-width="2.2"/>' +
      '</svg>',
      // Launch #1 Underground Sky Chimney (starts flush AT ground roof Y=720 so ZERO glass box sticks up into the clouds!)
      '<div class="w-node" style="left:10285px;top:720px;width:230px;height:1165px;background:linear-gradient(180deg,#111d36 0%,#081122 100%);border-left:4px dashed #38bdf8;border-right:4px dashed #38bdf8;z-index:2">' +
        '<div style="position:absolute;left:-14px;top:0;width:28px;height:12px;background:#1e293b;border:2px solid #f59e0b;border-radius:4px"></div>' +
        '<div style="position:absolute;right:-14px;top:0;width:28px;height:12px;background:#1e293b;border:2px solid #f59e0b;border-radius:4px"></div>' +
        '<div style="position:absolute;left:24px;top:14px;bottom:0;width:4px;background:repeating-linear-gradient(180deg,rgba(245,158,11,.35) 0 24px,transparent 24px 48px)"></div>' +
        '<div style="position:absolute;right:24px;top:14px;bottom:0;width:4px;background:repeating-linear-gradient(180deg,rgba(245,158,11,.35) 0 24px,transparent 24px 48px)"></div>' +
      '</div>'
    );

    // 2. BDS Factory 1.0x Overhead Steel Warren Roof Truss, Orange Gantry Rail & 2 Animated Cranes (locked 1:1 with roof & cleanly open through Drop #2 and Launch #2!)
    var trussSegs = ['M0 114'];
    for (var tx = 120; tx <= 6360; tx += 240) {
      trussSegs.push('L' + tx + ' 62 L' + (tx + 120) + ' 114');
    }
    html.push(
      '<svg class="w-node" style="left:14500px;top:910px;width:6300px;height:320px;z-index:1;pointer-events:none" viewBox="0 0 6300 320" aria-hidden="true">' +
        '<defs>' +
          '<mask id="factoryRoofOpenings">' +
            '<rect x="0" y="0" width="6300" height="320" fill="#fff"/>' +
            '<rect x="835" y="0" width="230" height="320" fill="#000"/>' +
            '<rect x="4985" y="0" width="230" height="320" fill="#000"/>' +
          '</mask>' +
        '</defs>' +
        '<g mask="url(#factoryRoofOpenings)">' +
          '<rect x="0" y="54" width="6300" height="8" fill="#1e293b"/>' +
          '<rect x="0" y="114" width="6300" height="8" fill="#1e293b"/>' +
          '<path d="' + trussSegs.join(' ') + '" stroke="#334155" stroke-width="4" fill="none"/>' +
          '<rect x="0" y="138" width="6300" height="12" rx="2" fill="#b45309"/>' +
          '<rect x="0" y="138" width="6300" height="4" fill="#f59e0b"/>' +
        '</g>' +
        // Structural vertical steel bulkhead end-caps & crane rail bumper stops framing Drop #2 (835..1065) and Launch #2 (4985..5215) strictly outside the openings
        '<rect x="827" y="52" width="8" height="102" rx="2" fill="#334155"/>' +
        '<rect x="823" y="135" width="12" height="18" rx="2" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<rect x="1065" y="52" width="8" height="102" rx="2" fill="#334155"/>' +
        '<rect x="1065" y="135" width="12" height="18" rx="2" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<rect x="4977" y="52" width="8" height="102" rx="2" fill="#334155"/>' +
        '<rect x="4973" y="135" width="12" height="18" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>' +
        '<rect x="5215" y="52" width="8" height="102" rx="2" fill="#334155"/>' +
        '<rect x="5215" y="135" width="12" height="18" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>' +
      '</svg>',
      // Drop #2 Factory Roof Open Skylight Shaft (15335..15565, open straight from sky to floor)
      '<div class="w-node" style="left:15335px;top:840px;width:230px;height:830px;background:linear-gradient(180deg,rgba(245,158,11,.08),rgba(15,23,42,.26));border-left:4px dashed rgba(245,158,11,.6);border-right:4px dashed rgba(245,158,11,.6);z-index:2">' +
        '<div style="position:absolute;left:-30px;top:-1px;width:26px;height:10px;background:#1e293b;border:2px solid #f59e0b;border-radius:4px"></div>' +
        '<div style="position:absolute;right:-30px;top:-1px;width:26px;height:10px;background:#1e293b;border:2px solid #f59e0b;border-radius:4px"></div>' +
      '</div>',
      // Launch #2 Open Factory Roof Rocket Launch Bay (19485..19715, open straight from launch stage through roof into starry space)
      '<div class="w-node" style="left:19485px;top:840px;width:230px;height:830px;background:linear-gradient(180deg,rgba(56,189,248,.07),rgba(15,23,42,.44));border-left:3px dashed rgba(56,189,248,.48);border-right:3px dashed rgba(56,189,248,.48);z-index:2">' +
        '<div style="position:absolute;left:-31px;top:-1px;width:28px;height:10px;background:#1e293b;border:2px solid #38bdf8;border-radius:4px"></div>' +
        '<div style="position:absolute;right:-31px;top:-1px;width:28px;height:10px;background:#1e293b;border:2px solid #38bdf8;border-radius:4px"></div>' +
        // Steel blast deflector launch stage at bottom of launch bay (top surface at exact world Y = 1658)
        '<div style="position:absolute;left:24px;right:24px;bottom:0;height:12px;background:linear-gradient(180deg,#475569,#1e293b);border-top:2px solid #38bdf8;border-radius:4px 4px 0 0"></div>' +
      '</div>'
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
        // Smooth sandstone-to-asphalt curb apron bridging Cairo Corniche into Highway (world x = 1815..1875)
        '<div style="position:absolute;left:3415px;top:0;width:54px;height:14px;background:linear-gradient(90deg,#d8c4a4 0%,#94a3b8 58%,#1d2432 100%);z-index:2"></div>' +
        // Zone 1 Clean Highway Asphalt (1840..5050)
        '<div style="position:absolute;left:3440px;top:0;width:3210px;height:78px;background:linear-gradient(180deg,#1d2432,#111827);border-top:3px solid #94a3b8">' +
          '<div style="position:absolute;left:0;right:0;top:12px;height:2px;background:rgba(148,163,184,.25)"></div>' +
          '<div style="position:absolute;left:40px;right:60px;top:38px;height:6px;background:repeating-linear-gradient(90deg,#f59e0b 0 46px,transparent 46px 90px);opacity:.88"></div>' +
        '</div>' +
        // Smooth highway-to-NYC granite curb transition apron matching 36px sidewalk strip (world x = 5020..5075)
        '<div style="position:absolute;left:6620px;top:0;width:48px;height:36px;background:linear-gradient(90deg,#1d2432 0%,#334155 60%,#475569 100%);border-top:4px solid #94a3b8;z-index:2"></div>' +
        // Zone 2A NYC Sidewalk with Granite Pavers & Urban Curb matching full road depth (5050..7085)
        '<div style="position:absolute;left:6650px;top:0;width:2035px;height:78px;background:linear-gradient(180deg,#475569 0,#253247 34px,#111827 36px,#0f172a 100%);border-top:5px solid #94a3b8">' +
          '<div style="position:absolute;inset:0 0 auto 0;height:4px;background:#38bdf8;opacity:.62"></div>' +
          '<div style="position:absolute;left:0;right:0;top:5px;height:30px;background:repeating-linear-gradient(90deg,transparent 0 88px,rgba(15,23,42,.55) 88px 90px)"></div>' +
          '<div style="position:absolute;left:0;right:0;top:35px;height:3px;background:#090e1a"></div>' +
        '</div>' +
      '</div>',
      // Matching East NYC Granite Promenade continuing cleanly past the Glass Elevator Shaft (7315..8800)
      '<div class="w-node" style="left:7315px;top:720px;width:1485px;height:78px;background:linear-gradient(180deg,#475569 0,#253247 34px,#111827 36px,#0f172a 100%);border-top:5px solid #94a3b8;z-index:1">' +
        '<div style="position:absolute;inset:0 0 auto 0;height:4px;background:#38bdf8;opacity:.62"></div>' +
        '<div style="position:absolute;left:0;right:0;top:5px;height:30px;background:repeating-linear-gradient(90deg,transparent 0 88px,rgba(15,23,42,.55) 88px 90px)"></div>' +
        '<div style="position:absolute;left:0;right:0;top:35px;height:3px;background:#090e1a"></div>' +
      '</div>',
      // Cast-Iron NYC Streetlamps spaced cleanly clear of hero, crane & elevator threshold (X = 5240, 6260, 6960, 7460)
      [5240, 6260, 6960, 7460].map(function (lx) {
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
          '<g transform="translate(859,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(1725,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(2340,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
          '<g transform="translate(3060,0)"><rect x="-2.5" y="14" width="5" height="60" fill="#1e293b"/><path d="M-13 18 Q0 10 13 18" stroke="#1e293b" stroke-width="2.5" fill="none"/><circle cx="-13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="13" cy="14" r="10" fill="#fde68a" opacity=".24"/><circle cx="-13" cy="14" r="4.5" fill="#fef3c7"/><circle cx="13" cy="14" r="4.5" fill="#fef3c7"/></g>' +
        '</g>' +
      '</svg>',
      // Persistent World Parked Electric Scooter (waits at x=1850 before Highway, hidden while riding, stays parked at x=5850 after dismounting into NYC)
      '<div class="world-scooter" id="parkedScooter" style="transform:translate3d(1850px,720px,0)" aria-hidden="true"></div>'
    );

    // 4. Underground Server Vault Catwalk Floor (Zone 2C, full widescreen X: 5800..11500 at Y = 1870 so flanking DB silos sit solidly on steel deck!)
    html.push(
      '<div class="w-node" style="left:5800px;top:1870px;width:5700px;height:440px;background:linear-gradient(180deg,#0f172a,#050814);border-top:5px solid #0284c7;z-index:2">' +
        '<div style="position:absolute;left:0;right:0;top:18px;height:8px;background:repeating-linear-gradient(90deg,rgba(56,189,248,.22) 0 28px,transparent 28px 56px)"></div>' +
      '</div>'
    );

    // 5. Zone 3B Gulf Flight Corridor (supported visually by the 3-tier #midGulfClouds volumetric deck without any rigid straight bar)

    // 6. Factory Floor & Animated Sliding Barcode Crates Conveyor Belt (Zone 4B, X: 14500..20800 at Y = 1670)
    html.push(
      '<div class="w-node" style="left:14500px;top:1670px;width:6300px;height:440px;background:linear-gradient(180deg,#1e293b,#090d16);border-top:6px solid #f59e0b;z-index:2">' +
        '<svg style="position:absolute;left:1100px;top:-56px;width:3800px;height:52px;overflow:hidden" viewBox="0 0 3800 52">' +
          '<defs><clipPath id="convClip"><rect x="14" y="0" width="3772" height="52"/></clipPath></defs>' +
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
          // Sliding industrial barcode crates (moving RIGHT in exact 1:1 speed sync with conveyor dashes!)
          '<g clip-path="url(#convClip)"><g class="crates-glide">' +
            [-700, -260, 180, 620, 1060, 1500, 1940, 2380, 2820, 3260, 3700].map(function (cx, idx) {
              var body = idx % 2 === 0 ? '#f59e0b' : '#0284c7';
              var shade = idx % 2 === 0 ? '#b45309' : '#0369a1';
              return '<g transform="translate(' + cx + ',0)">' +
                '<rect x="0" y="1" width="42" height="19" rx="3" fill="' + body + '"/>' +
                '<rect x="30" y="1" width="12" height="19" rx="2" fill="' + shade + '"/>' +
                '<rect x="6" y="5" width="18" height="10" rx="1.5" fill="#f8fafc"/>' +
                '<rect x="8" y="7" width="2" height="6" fill="#0f172a"/><rect x="12" y="7" width="1" height="6" fill="#0f172a"/><rect x="15" y="7" width="3" height="6" fill="#0f172a"/><rect x="20" y="7" width="2" height="6" fill="#0f172a"/>' +
              '</g>';
            }).join('') +
          '</g></g>' +
        '</svg>' +
      '</div>'
    );

    // 7. SpaceX-Style Launch Rocket (Launch #2 X=19600: carries hero cleanly into open starry space, releases hero right in spacesuit, then arcs away upper-left!) & Finale Full Small Round Planet (X=23240)
    html.push(
      '<div class="space-rocket" id="spaceRocket" style="transform:translate3d(19600px,1658px,0)" aria-hidden="true">' +
        '<svg viewBox="0 0 152 286" style="width:100%;height:100%;overflow:visible">' +
          '<defs>' +
            '<linearGradient id="rkBodyL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f8fafc"/><stop offset=".58" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient>' +
            '<linearGradient id="rkFlameOut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fef08a"/><stop offset=".45" stop-color="#f59e0b"/><stop offset="1" stop-color="#ea580c" stop-opacity="0"/></linearGradient>' +
            '<linearGradient id="rkFlameIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#7dd3fc"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>' +
            '<radialGradient id="rkExhaustGlow" cx="50%" cy="20%" r="60%"><stop offset="0" stop-color="#fbbf24" stop-opacity=".46"/><stop offset=".55" stop-color="#f97316" stop-opacity=".14"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient>' +
          '</defs>' +
          // Dynamic Raptor/Merlin Engine Exhaust Plume (controlled by engine.js opacity during liftoff & escape arc)
          '<g id="rocketFlame" opacity="0">' +
            '<ellipse cx="76" cy="252" rx="44" ry="54" fill="url(#rkExhaustGlow)"/>' +
            '<g class="rocket-flame-flicker">' +
              '<path d="M56 218 Q48 262 76 312 Q104 262 96 218 Z" fill="url(#rkFlameOut)"/>' +
              '<path d="M64 218 Q60 250 76 286 Q92 250 88 218 Z" fill="url(#rkFlameIn)"/>' +
            '</g>' +
          '</g>' +
          // Retractable SpaceX carbon landing legs (deployed on launch pad, fold inward & disappear upon liftoff!)
          '<g id="rocketLegs" style="transform-origin:76px 180px">' +
            '<path d="M52 174 L26 234 L38 238 L58 202 Z" fill="#1e293b"/>' +
            '<path d="M100 174 L126 234 L114 238 L94 202 Z" fill="#0f172a"/>' +
            '<path d="M52 184 L32 232" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>' +
            '<path d="M100 184 L120 232" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>' +
          '</g>' +
          // Titanium hypersonic grid fins near upper booster collar
          '<rect x="42" y="114" width="12" height="7" rx="1.5" fill="#334155"/>' +
          '<rect x="98" y="114" width="12" height="7" rx="1.5" fill="#1e293b"/>' +
          // Engine cluster nozzles (3 Raptor bells)
          '<path d="M57 210 L53 224 H67 L64 210 Z" fill="#334155"/>' +
          '<path d="M70 210 L67 226 H85 L82 210 Z" fill="#1e293b"/>' +
          '<path d="M88 210 L85 224 H99 L95 210 Z" fill="#334155"/>' +
          // Main Sleek SpaceX Aerodynamic Rocket Hull (nosecone + Crew Capsule + Booster)
          '<path d="M76 14 C94 34 102 68 102 104 V212 H50 V104 C50 68 58 34 76 14 Z" fill="url(#rkBodyL)"/>' +
          // Crisp vertical highlight along sunlit left flank
          '<path d="M74 20 C62 40 56 70 56 104 V208 H64 V104 C64 70 68 42 74 20 Z" fill="#ffffff" opacity=".48"/>' +
          // Dark carbon nose tip cap & interstage stage-separation band
          '<path d="M76 14 C82 21 86 29 89 38 H63 C66 29 70 21 76 14 Z" fill="#0f172a"/>' +
          '<rect x="50" y="110" width="52" height="16" fill="#0f172a"/>' +
          '<rect x="50" y="113" width="52" height="3" fill="#38bdf8" opacity=".75"/>' +
          // Subtle aerospace fuselage stripe & vertical markings
          '<rect x="73" y="138" width="6" height="44" rx="3" fill="#0f172a" opacity=".72"/>' +
          '<rect x="64" y="196" width="24" height="5" rx="2" fill="#0284c7" opacity=".75"/>' +
          // Crew Dragon Circular Porthole Viewport (dark glass when waiting, lights up with helmeted hero inside during liftoff!)
          '<circle cx="76" cy="74" r="18" fill="#1e293b"/>' +
          '<circle cx="76" cy="74" r="14.5" fill="#071426"/>' +
          '<g id="rocketCrew" opacity="0">' +
            '<circle cx="76" cy="74" r="14.5" fill="#0c2d4d"/>' +
            // Mini illustrated hero inside white space helmet peering cleanly out the porthole
            '<path d="M64 86 Q76 79 88 86 L86 89 H66 Z" fill="#e2e8f0"/>' +
            '<circle cx="76" cy="73" r="8.8" fill="#f8fafc"/>' +
            '<circle cx="76" cy="73.5" r="6.2" fill="#e5c29b"/>' +
            '<path d="M70 71 Q76 66 82 71 Q81 67 76 66.5 Q71 67 70 71 Z" fill="#1e293b"/>' +
            '<circle cx="74" cy="73.5" r="1.1" fill="#0f172a"/><circle cx="78.5" cy="73.5" r="1.1" fill="#0f172a"/>' +
            '<path d="M74 76.5 Q76 78.2 78.2 76.5" stroke="#9a6b48" stroke-width="1.2" stroke-linecap="round" fill="none"/>' +
            '<path d="M67.5 68 A11 11 0 0 1 83 66" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" opacity=".68" fill="none"/>' +
          '</g>' +
          '<path d="M66 66 A13 13 0 0 1 82 62" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round" opacity=".55" fill="none"/>' +
        '</svg>' +
      '</div>',
      // Brief Soft Organic RCS Cold-Gas Separation Mist when Rocket Releases Hero into Zero-G Space
      '<svg class="rocket-sep-puff" id="rocketSepPuff" viewBox="0 0 120 120" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="rcsMist" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e0f2fe" stop-opacity=".55"/><stop offset=".6" stop-color="#7dd3fc" stop-opacity=".20"/><stop offset="1" stop-color="#7dd3fc" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<circle cx="48" cy="54" r="24" fill="url(#rcsMist)"/>' +
        '<circle cx="72" cy="64" r="20" fill="url(#rcsMist)"/>' +
        '<circle cx="60" cy="40" r="16" fill="url(#rcsMist)"/>' +
      '</svg>',
      // Bigger Grey Cratered Lunar Moon at Finale (X=23205, Y=-72: 232px full round Moon at Y=-600 orbital band!)
      '<div class="finale-planet" id="finalePlanet" style="transform:translate3d(23205px,-72px,0)" aria-hidden="true">' +
        '<svg viewBox="0 0 320 320" style="width:100%;height:100%;overflow:visible">' +
          '<defs>' +
            '<radialGradient id="moonAtmo" cx="50%" cy="50%" r="50%"><stop offset=".68" stop-color="#e2e8f0" stop-opacity=".14"/><stop offset=".86" stop-color="#94a3b8" stop-opacity=".05"/><stop offset="1" stop-color="#94a3b8" stop-opacity="0"/></radialGradient>' +
            '<radialGradient id="moonSphere" cx="32%" cy="28%" r="76%"><stop offset="0" stop-color="#f1f5f9"/><stop offset=".32" stop-color="#cbd5e1"/><stop offset=".68" stop-color="#94a3b8"/><stop offset=".90" stop-color="#64748b"/><stop offset="1" stop-color="#475569"/></radialGradient>' +
            '<clipPath id="moonClip"><circle cx="160" cy="160" r="116"/></clipPath>' +
          '</defs>' +
          // Soft Pale Silver Moonlight Glow
          '<circle cx="160" cy="160" r="146" fill="url(#moonAtmo)"/>' +
          // Full Round Lunar Sphere (r = 116, top crest at y = 44, bottom edge at y = 276)
          '<circle cx="160" cy="160" r="116" fill="url(#moonSphere)"/>' +
          '<g clip-path="url(#moonClip)">' +
            // Subtle darker grey lunar maria (basalt plains)
            '<path d="M52 130 Q92 98 134 116 T208 102 Q242 114 268 148 L256 178 Q210 162 162 174 T72 168 Z" fill="#64748b" opacity=".22"/>' +
            '<path d="M84 212 Q132 190 184 208 T268 196 L264 266 H72 Z" fill="#475569" opacity=".26"/>' +
            // 12 Rich Varied Recessed Lunar Craters ("holes") with inner depth shadows & sunlit far rims
            // Large dramatic crater upper-left
            '<circle cx="112" cy="126" r="22" fill="#64748b" opacity=".55"/>' +
            '<path d="M92 122 A21 21 0 0 1 131 116 A19 19 0 0 0 94 134 Z" fill="#475569" opacity=".62"/>' +
            '<path d="M98 143 A20 20 0 0 0 132 128" fill="none" stroke="#f8fafc" stroke-opacity=".46" stroke-width="2" stroke-linecap="round"/>' +
            // Large deep crater right-center
            '<ellipse cx="206" cy="176" rx="25" ry="22" transform="rotate(14 206 176)" fill="#475569" opacity=".58"/>' +
            '<path d="M184 170 A24 21 14 0 1 226 168 A21 18 14 0 0 186 184 Z" fill="#334155" opacity=".65"/>' +
            '<path d="M192 194 A23 20 14 0 0 228 182" fill="none" stroke="#e2e8f0" stroke-opacity=".30" stroke-width="2" stroke-linecap="round"/>' +
            // Medium crater upper-right
            '<circle cx="196" cy="102" r="15" fill="#64748b" opacity=".52"/>' +
            '<path d="M183 98 A14 14 0 0 1 209 96 A12 12 0 0 0 185 108 Z" fill="#475569" opacity=".58"/>' +
            '<path d="M188 114 A14 14 0 0 0 209 105" fill="none" stroke="#f1f5f9" stroke-opacity=".40" stroke-width="1.6" stroke-linecap="round"/>' +
            // Medium crater lower-left
            '<circle cx="114" cy="204" r="18" fill="#475569" opacity=".54"/>' +
            '<path d="M98 199 A17 17 0 0 1 129 196 A15 15 0 0 0 100 212 Z" fill="#334155" opacity=".62"/>' +
            '<path d="M104 218 A17 17 0 0 0 130 208" fill="none" stroke="#cbd5e1" stroke-opacity=".32" stroke-width="1.8" stroke-linecap="round"/>' +
            // Medium crater center
            '<circle cx="156" cy="166" r="13" fill="#64748b" opacity=".52"/>' +
            '<path d="M145 162 A12 12 0 0 1 167 161 A10 10 0 0 0 147 171 Z" fill="#475569" opacity=".56"/>' +
            '<path d="M149 176 A12 12 0 0 0 167 168" fill="none" stroke="#f1f5f9" stroke-opacity=".38" stroke-width="1.5" stroke-linecap="round"/>' +
            // Medium crater bottom-center
            '<ellipse cx="164" cy="236" rx="16" ry="12" transform="rotate(-8 164 236)" fill="#334155" opacity=".58"/>' +
            '<path d="M152 244 A15 11 -8 0 0 178 238" fill="none" stroke="#cbd5e1" stroke-opacity=".26" stroke-width="1.5" stroke-linecap="round"/>' +
            // Small crisp lunar holes & pockmarks scattered naturally across surface
            '<circle cx="148" cy="84" r="8.5" fill="#64748b" opacity=".52"/><path d="M142 90 A8 8 0 0 0 155 86" fill="none" stroke="#f8fafc" stroke-opacity=".46" stroke-width="1.3"/>' +
            '<circle cx="82" cy="168" r="9.5" fill="#475569" opacity=".52"/><path d="M76 175 A9 9 0 0 0 90 170" fill="none" stroke="#e2e8f0" stroke-opacity=".38" stroke-width="1.3"/>' +
            '<circle cx="176" cy="134" r="7" fill="#64748b" opacity=".50"/>' +
            '<circle cx="242" cy="136" r="10.5" fill="#475569" opacity=".55"/>' +
            '<circle cx="134" cy="152" r="5.5" fill="#475569" opacity=".48"/>' +
            '<circle cx="228" cy="218" r="8" fill="#334155" opacity=".56"/>' +
            '<circle cx="88" cy="94" r="6.5" fill="#64748b" opacity=".46"/>' +
            '<circle cx="182" cy="204" r="6" fill="#475569" opacity=".50"/>' +
            // Terminator lunar night-side crescent shadow for rich spherical volume
            '<path d="M 232 62 A 116 116 0 0 1 82 254 A 126 126 0 0 0 232 62 Z" fill="#0f172a" opacity=".44"/>' +
            // Crisp sunlit silver rim highlight along upper-left curve
            '<path d="M 60 206 A 113 113 0 0 1 214 60" fill="none" stroke="#f8fafc" stroke-opacity=".50" stroke-width="3.2" stroke-linecap="round"/>' +
          '</g>' +
        '</svg>' +
      '</div>'
    );

    /* ==================== ZONE 0: CAIRO DAWN (X: 0 .. 1850, Y: 0) ==================== */
    // Static control hint painted cleanly on the starting Cairo Prologue asphalt (scrolls away naturally as you move forward!)
    html.push(
      '<div class="asphalt-hint">Scroll, drag scrollbar, or press &larr; &rarr; / 1 to 7</div>'
    );

    // Open-sky Robby-style CV Hero Header (sits cleanly in the blue sky between Pyramids left and Cairo Tower right; ZERO box covering landmarks!)
    html.push(
      '<div class="w-center" style="left:0px;top:152px;z-index:5" data-wx="0" data-wy="0">' +
        '<div class="cv-hero-sky pop-target">' +
          '<h1>Mohamed Medhat</h1>' +
          '<p class="cv-hero-role">Senior Software Engineer · Node.js · NestJS · TypeScript · Laravel · Applied AI</p>' +
          '<div class="cv-hero-stats">' +
            '<div class="cv-hero-stat"><b>1M+</b><span>Users Served</span></div>' +
            '<div class="cv-hero-stat"><b>12+ Yrs</b><span>Backend &amp; Full-Stack</span></div>' +
            '<div class="cv-hero-stat"><b>Giza, Egypt</b><span>EMEA &amp; US Remote</span></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    /* ==================== ZONE 1: CHAPTER 1 HIGHWAY (X: 1850 .. 5050, Y: 0) ==================== */
    // Tighter 5-banner highway spacing giving +800px extra room to NYC Crane & Helicopter!
    html.push(
      '<div class="w-grounded rig-mounted diegetic-rig" style="left:2120px;top:720px;z-index:4" data-wx="2120" data-wy="0">' +
        '<div class="cv-card cv-card-sky pop-target">' +
          '<p class="c-eyebrow">2013 to 2017 · Frontend &amp; Full-Stack Foundations</p>' +
          '<h2>Interactive Web &amp; Motion</h2>' +
          '<ul class="cv-list">' +
            '<li>Built scroll-driven 2D web sites, parallax scenes &amp; custom UI motion</li>' +
            '<li>Shipped Phommunity, Egypt\'s first full-stack photographers community</li>' +
            '<li>Moved from 6 years teaching programming into full-time web engineering</li>' +
          '</ul>' +
          '<div class="chip-row"><span class="chip">HTML5</span><span class="chip">CSS3</span><span class="chip">JavaScript</span><span class="chip">jQuery</span><span class="chip">PHP</span></div>' +
        '</div>' +
        '<div class="hw-card-pillars"><div class="bb-pillar"></div><div class="bb-pillar"></div></div>' +
      '</div>'
    );

    html.push(billboardHtml({ x: 2740, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/rentex.mp4', poster: 'assets/images/rentex-poster.jpg', title: 'Rentex Car Rental', tag: '2014', caption: 'Scroll-driven 2D highway & skyline parallax.' }));
    html.push(billboardHtml({ x: 3300, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/inspire.mp4', poster: 'assets/images/inspire-poster.jpg', title: 'Inspire Events', tag: '2015', caption: 'Multi-layer nature, lake & sunset scroll scene.' }));
    html.push(billboardHtml({ x: 3860, groundY: 720, theme: 'day', kind: 'video', src: 'assets/videos/ict-misr.mp4', poster: 'assets/images/ict-misr-poster.jpg', title: 'ICT Misr', tag: '2016', caption: 'Full-viewport architectural scroll transitions.' }));
    html.push(billboardHtml({ x: 4420, groundY: 720, theme: 'day', kind: 'image', src: 'assets/images/phommunity.webp', title: 'Phommunity', tag: 'First Full-Stack', caption: 'School, marketplace & studio booking platform.' }));

    /* ==================== ZONE 2A: NEW YORK DUSK (X: 5050 .. 7200, Y: 0) ==================== */
    // Spacious 2150px NYC promenade: Tower Crane hoisting Venue (5680) + wide twilight gap + Helicopter hoisting Venue Manager NYC over Brooklyn Bridge (6660)!
    html.push(nycTowerCraneHtml());
    html.push(
      '<div class="w-center rig-mounted" style="left:5680px;top:204px;z-index:5" data-wx="5680" data-wy="0">' +
        '<div class="cv-card cv-card-dark pop-target">' +
          '<p class="c-eyebrow">2017 to 2018 · New York (Remote)</p>' +
          '<h2>Venue (VnuMngr)</h2>' +
          '<p class="cv-sub">Full-Stack Software Engineer</p>' +
          '<ul class="cv-list">' +
            '<li>US hospitality platform for table bookings, bottle service &amp; mobile POS</li>' +
            '<li>Owned Laravel REST APIs, relational MySQL schemas &amp; admin portals</li>' +
            '<li>Mentored in backend architecture by a senior Algerian engineering team</li>' +
          '</ul>' +
          '<div class="chip-row"><span class="chip">PHP</span><span class="chip">Laravel</span><span class="chip">MySQL</span><span class="chip">POS APIs</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(monitorHtml({ x: 6660, top: 204, camY: 0, theme: 'dark', kind: 'image', src: 'assets/images/venue-manager.webp', title: 'Venue Manager NYC', tag: 'US Hospitality', caption: 'Marketing site, admin portal & mobile POS.', rigTop: heliLiftHtml() }));

    /* ==================== ZONE 2B: VERTICAL DROP #1 MARKERS (X = 7200, Y: 0 .. 1150) ==================== */
    html.push(
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="7200" style="left:7050px;top:850px;z-index:6"><b>Backend Core</b><span>Relational data modeling, transactions, queues, and clean REST APIs.</span></div>',
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="7200" style="left:7350px;top:1050px;z-index:6"><b>Node.js + Electron.js</b><span>Cross-platform Windows accounting and warehouse ERPs.</span></div>',
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="7200" style="left:7050px;top:1420px;z-index:6"><b>CLI Codegen · -70% CRUD</b><span>Custom scaffolding generators for rapid enterprise module delivery.</span></div>'
    );

    /* ==================== ZONE 2C: UNDERGROUND SERVER VAULT (X: 7200 .. 10400, Y: 1150) ==================== */
    // All 4 Vault boxes suspended cleanly via steel pipe clamps from the overhead cyan fiber conduit (world Y=1269..1291)!
    html.push(
      '<div class="w-center rig-mounted" style="left:7980px;top:1348px;z-index:5" data-wx="7980" data-wy="1150">' +
        vaultHangerHtml(360) +
        '<div class="cv-card cv-card-dark cv-skill-rack pop-target" id="skillRack">' +
          '<p class="c-eyebrow">Core Engineering Stack · Verified Production Proficiency</p>' +
          '<h3>Technical Skills Matrix</h3>' +
          '<div class="sk-grid">' +
            skillRowHtml('Node.js / NestJS', 10, '') +
            skillRowHtml('TypeScript / JS', 10, '') +
            skillRowHtml('PHP / Laravel', 9, '') +
            skillRowHtml('PostgreSQL / MySQL', 9, '') +
            skillRowHtml('Redis / Queues / WS', 9, '') +
            skillRowHtml('React / Next.js / Vue', 9, '') +
            skillRowHtml('LangGraph / RAG / AI', 8, 'em') +
            skillRowHtml('Docker / Linux / CI', 8, 'am') +
          '</div>' +
        '</div>' +
      '</div>'
    );

    html.push(monitorHtml({ x: 8740, top: 1348, camY: 1150, theme: 'dark', kind: 'video', src: 'assets/videos/salyjolie-erp.mp4', poster: 'assets/images/salyjolie-erp-poster.jpg', title: 'SalyJolie Desktop ERP', tag: 'Electron.js', caption: 'Windows desktop commerce, warehouse & analytics.', rigTop: vaultHangerHtml(280) }));
    html.push(monitorHtml({ x: 9260, top: 1348, camY: 1150, theme: 'dark', kind: 'video', src: 'assets/videos/lazet-hala.mp4', poster: 'assets/images/lazet-hala-poster.jpg', title: 'Lazet Hala CRM', tag: 'Z Novation', caption: 'Arabic & English RTL healthcare CRM dashboards.', rigTop: vaultHangerHtml(280) }));
    html.push(monitorHtml({ x: 9780, top: 1348, camY: 1150, theme: 'dark', kind: 'video', src: 'assets/videos/tenant-erp.mp4', poster: 'assets/images/tenant-erp-poster.jpg', title: 'Tenant Accounting ERP', tag: 'Ledgers', caption: 'Real-estate property ledgers & automated reports.', rigTop: vaultHangerHtml(280) }));

    /* ==================== ZONE 3A: VERTICAL LAUNCH #1 MARKERS (X = 10400) ==================== */
    html.push(
      '<div class="shaft-marker shaft-left w-node" data-shaft-x="10400" style="left:10250px;top:1160px;z-index:6"><b>2021 · Mobile World UAE</b><span>Led 5 engineers · cut release cycles from 1 month to 1 week.</span></div>',
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="10400" style="left:10550px;top:850px;z-index:6"><b>2022 to 2026 · Squadio KSA</b><span>Embedded Senior Engineer across Aklat, Telgani &amp; Zimam.</span></div>'
    );

    /* ==================== ZONE 3B: UAE & KSA 1M+ SKY SCALE (X: 10400 .. 15450, Y: -150) ==================== */
    // One unified 6-banner sky train pulled across the Gulf by ONE navy & sky-blue propeller airplane!
    html.push(gulfBannerTrainHtml({
      gaps: [
        [11500, 11620],
        [12360, 12480],
        [12990, 13110],
        [13466, 13586],
        [14096, 14216]
      ],
      frontRight: 14572,
      y: 164
    }));
    html.push(
      '<div class="w-center rig-mounted" style="left:11245px;top:50px;z-index:5" data-wx="11245" data-wy="-150">' +
        '<div class="cv-card cv-card-sky pop-target">' +
          '<p class="c-eyebrow">Apr 2021 to Jan 2024 · UAE &amp; KSA</p>' +
          '<h3>Mobile World &amp; Squadio</h3>' +
          '<p class="cv-sub">Full-Stack Engineer &amp; Tech Lead (5 Devs)</p>' +
          '<ul class="cv-list">' +
            '<li>Shipped low-code Bot Builder &amp; 15+ WhatsApp engines (&lt;200ms)</li>' +
            '<li>Introduced Agile Scrum, cutting release cycles from 1 month to 1 week</li>' +
            '<li>Led Squadio KSA builds: Aklat (+35% conversion), Eat-Hub &amp; Soiree</li>' +
          '</ul>' +
          '<div class="chip-row"><span class="chip">Node.js</span><span class="chip">Vue</span><span class="chip">Odoo ERP</span><span class="chip">Moyasar</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center rig-mounted" style="left:11990px;top:86px;z-index:5" data-wx="11990" data-wy="-150">' +
        '<div class="cv-card cv-card-sky cv-kpi-strip pop-target" id="impactMonument">' +
          '<p class="c-eyebrow">Verified Production Scale · 2021 to 2026</p>' +
          '<div class="cv-kpi-row">' +
            '<div class="cv-kpi-cell"><div class="impact-num" data-count="1000000" data-suffix="+">0</div><span>Active Users</span></div>' +
            '<div class="cv-kpi-cell"><div class="impact-num" data-count="60" data-prefix="-" data-suffix="%">0</div><span>API Latency Cut</span></div>' +
            '<div class="cv-kpi-cell"><div class="impact-num" data-count="200" data-prefix="&lt;" data-suffix="ms">0</div><span>Bot Webhooks</span></div>' +
            '<div class="cv-kpi-cell"><div class="impact-num">1 Mo &rarr; 1 Wk</div><span>Sprint Velocity</span></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center rig-mounted" style="left:12735px;top:56px;z-index:5" data-wx="12735" data-wy="-150">' +
        '<div class="cv-card cv-card-sky pop-target">' +
          '<p class="c-eyebrow">Feb 2024 to Jul 2025 · Telgani (via Squadio)</p>' +
          '<h3>Senior Backend Engineer</h3>' +
          '<ul class="cv-list">' +
            '<li>1M+ user KSA mobility marketplace across Saudi airports &amp; cities</li>' +
            '<li>Re-architected booking &amp; double-entry wallet APIs (-60% latency)</li>' +
            '<li>Moyasar, Apple Pay, MADA &amp; Odoo ERP with 90%+ automated coverage</li>' +
          '</ul>' +
          '<div class="chip-row"><span class="chip">Laravel</span><span class="chip">TypeScript</span><span class="chip">MySQL + Redis</span><span class="chip">DataDog</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(monitorHtml({ x: 13288, top: 36, camY: -150, theme: 'sky', kind: 'image', src: 'assets/images/telgani-hero.webp', title: 'Telgani KSA (1M+ Users)', tag: '2024 to 2025', caption: 'High-concurrency booking, payments & wallet ledger.' }));

    html.push(
      '<div class="w-center rig-mounted" style="left:13841px;top:56px;z-index:5" data-wx="13841" data-wy="-150">' +
        '<div class="cv-card cv-card-sky pop-target">' +
          '<p class="c-eyebrow">Jul 2025 to Jul 2026 · Zimam / Imtithal (via Squadio)</p>' +
          '<h3>Senior Backend Engineer · 1M+ Users</h3>' +
          '<ul class="cv-list">' +
            '<li><b>RMS &harr; OMS Sync:</b> two-way employee/RBAC sync &amp; CLI recovery</li>' +
            '<li><b>Legal PDF Pipeline:</b> DOCX templates, signatures, Hijri &amp; cache</li>' +
            '<li><b>Unified Storage:</b> single Local / GCS / S3 layer with signed URLs</li>' +
          '</ul>' +
          '<div class="chip-row"><span class="chip">Laravel</span><span class="chip">Vue 3</span><span class="chip">GCS / S3</span><span class="chip">unoserver</span></div>' +
        '</div>' +
      '</div>'
    );

    html.push(monitorHtml({ x: 14394, top: 36, camY: -150, theme: 'sky', kind: 'video', src: 'assets/videos/zimam.mp4', poster: 'assets/images/zimam-poster.jpg', title: 'Zimam / Imtithal Portal', tag: '2025 to 2026', caption: 'National workforce compliance & legal doc platform.' }));

    /* ==================== ZONE 4A: VERTICAL DROP #2 MARKERS (X = 15450) ==================== */
    html.push(
      '<div class="shaft-marker shaft-right w-node" data-shaft-x="15450" style="left:15600px;top:1095px;z-index:6"><b>ITI Embedded Systems</b><span>Completed Embedded C++ track to engineer custom ESP32 industrial gateways.</span></div>'
    );

    /* ==================== ZONE 4B: BDS ERP & SMARTX FACTORY (X: 15450 .. 19600, Y: 950) ==================== */
    // All 3 Factory boxes suspended cleanly at top: 1138px from orange Overhead Gantry Crane Trolleys riding the I-beam (Y=1048..1060)!
    html.push(
      '<div class="w-center rig-mounted" style="left:16320px;top:1138px;z-index:5" data-wx="16320" data-wy="950">' +
        factoryCraneHtml(360) +
        '<div class="cv-card cv-card-dark pop-target">' +
          '<p class="c-eyebrow">2023 to 2026 · BDS (Business Development Services)</p>' +
          '<h3>Multi-Tenant ERP &amp; SmartX IIoT</h3>' +
          '<ul class="cv-list">' +
            '<li>DB-per-tenant PostgreSQL 16 across Egypt &amp; KSA + pg_dump backups</li>' +
            '<li>pg-boss &amp; Decimal.js workers over 450k+ ledger rows (0.1 to 0.4s)</li>' +
            '<li>633 automated Vitest unit &amp; DB-backed integration tests in CI</li>' +
          '</ul>' +
          '<div class="chip-row"><span class="chip">Next.js 16</span><span class="chip">Prisma 7</span><span class="chip">NestJS</span><span class="chip emerald">633 Tests</span></div>' +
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
        '<circle cx="29" cy="103" r="2" fill="#38bdf8"/><circle id="andonBoxLed" cx="36" cy="103" r="2" fill="#22c55e"/>' +
        '<rect x="25" y="114" width="16" height="3" rx="1.5" fill="#475569"/>' +
        '<rect x="49" y="76" width="3" height="14" rx="1.5" fill="#94a3b8"/>' +
        // 3-Tier Industrial Andon Stack Light (Top->Bottom: Red, Yellow, Green; switches Green->Red cleanly without outer glow when hero passes x=17140!)
        '<rect x="28" y="7" width="20" height="5" rx="2.5" fill="#334155"/>' +
        '<rect x="28" y="11" width="20" height="53" rx="3" fill="#0f172a"/>' +
        // Tier 1 (Top): Red OFF base + crisp lit Red ON overlay (ZERO outer halo glow)
        '<rect x="30" y="13" width="16" height="13" rx="2" fill="#450a0a"/>' +
        '<rect x="32" y="14.5" width="3" height="10" rx="1.5" fill="#991b1b" opacity=".4"/>' +
        '<g id="andonRedOn" opacity="0">' +
          '<rect x="30" y="13" width="16" height="13" rx="2" fill="#ef4444"/>' +
          '<rect x="32.5" y="14.5" width="11" height="10" rx="1.5" fill="#f87171"/>' +
          '<rect x="32" y="14.5" width="3.5" height="10" rx="1.5" fill="#fee2e2" opacity=".82"/>' +
        '</g>' +
        '<rect x="27" y="27" width="22" height="3" rx="1" fill="#64748b"/>' +
        // Tier 2 (Middle): Yellow OFF (dark unlit amber polycarbonate)
        '<rect x="30" y="31" width="16" height="12" rx="2" fill="#451a03"/>' +
        '<rect x="32" y="32.5" width="3" height="9" rx="1.5" fill="#b45309" opacity=".38"/>' +
        '<rect x="27" y="44" width="22" height="3" rx="1" fill="#64748b"/>' +
        // Tier 3 (Bottom): Green OFF base + crisp lit Green ON overlay (ZERO outer halo glow)
        '<rect x="30" y="48" width="16" height="13" rx="2" fill="#052e16"/>' +
        '<rect x="32" y="49.5" width="3" height="10" rx="1.5" fill="#166534" opacity=".4"/>' +
        '<g id="andonGreenOn" opacity="1">' +
          '<rect x="30" y="48" width="16" height="13" rx="2" fill="#22c55e"/>' +
          '<rect x="32.5" y="49.5" width="11" height="10" rx="1.5" fill="#4ade80"/>' +
          '<rect x="32" y="49.5" width="3.5" height="10" rx="1.5" fill="#dcfce7" opacity=".82"/>' +
        '</g>' +
        '<rect x="27" y="61" width="22" height="4" rx="1.5" fill="#334155"/>' +
      '</svg>'
    );

    html.push(
      '<div class="w-center rig-mounted" style="left:17560px;top:1138px;z-index:5" data-wx="17560" data-wy="950">' +
        factoryCraneHtml(340) +
        '<div class="cv-card cv-card-dark smartx-wall pop-target">' +
          '<div class="sx-tabs" role="tablist" aria-label="SmartX live video selector">' +
            '<button type="button" class="sx-tab on" data-sx-idx="0">01 Landing</button>' +
            '<button type="button" class="sx-tab" data-sx-idx="1">02 Smart MES</button>' +
            '<button type="button" class="sx-tab" data-sx-idx="2">03 Tenant App</button>' +
          '</div>' +
          '<div class="sx-stage" id="sxStage" role="button" tabindex="0" aria-label="Open current SmartX video full screen">' +
            '<img class="sx-poster" id="sxPoster" src="assets/images/smartx-landing-poster.jpg" alt="SmartX IIoT Factory Preview">' +
            '<video id="sxVideo" muted loop playsinline preload="none" data-src="assets/videos/smartx-landing.mp4"></video>' +
          '</div>' +
          '<p class="sx-caption" id="sxCaption">SmartX IIoT platform · MES, OEE &amp; multi-tenant dashboards.</p>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="w-center rig-mounted" style="left:18440px;top:1138px;z-index:5" data-wx="18440" data-wy="950">' +
        factoryCraneHtml(320) +
        '<div class="cv-card cv-card-dark pipe-box pop-target">' +
          '<p class="c-eyebrow">SmartX Hardware-to-Cloud Pipeline</p>' +
          '<h3>ESP32 &rarr; MQTT &rarr; NestJS &rarr; Live UI</h3>' +
          '<svg class="pipe-svg" viewBox="0 0 500 100">' +
            '<path d="M 38 50 H 462" class="pipe-track"/>' +
            '<path d="M 38 50 H 462" class="pipe-glow"/>' +
            '<g class="pipe-node" transform="translate(8,26)"><rect width="84" height="48" rx="10"/><text x="42" y="29" text-anchor="middle">ESP32 C++</text></g>' +
            '<g class="pipe-node" transform="translate(138,26)"><rect width="84" height="48" rx="10"/><text x="42" y="29" text-anchor="middle">MQTT Bus</text></g>' +
            '<g class="pipe-node" transform="translate(268,26)"><rect width="92" height="48" rx="10"/><text x="46" y="29" text-anchor="middle">NestJS Core</text></g>' +
            '<g class="pipe-node" transform="translate(396,26)"><rect width="94" height="48" rx="10"/><text x="47" y="29" text-anchor="middle">WS Live UI</text></g>' +
          '</svg>' +
          '<div class="chip-row"><span class="chip amber">ESP32 C++</span><span class="chip">AI Vision</span><span class="chip">OEE / MES</span><span class="chip">MQTT</span></div>' +
        '</div>' +
      '</div>'
    );

    // Dynamic Escort Quadcopter Drone inside Zone 4B (positioned cleanly in engine.js)
    html.push(
      '<div class="factory-drone" id="factoryDrone" style="transform:translate3d(16350px,1490px,0)" aria-hidden="true">' +
        '<div class="drone-bob">' +
          '<svg viewBox="0 0 140 84">' +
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

    /* ==================== ZONE 5B: APPLIED AI & AGENTS (X: 19600 .. 22900, Y: -600) ==================== */
    // All 3 deep-space AI cards powered by twin smoking orbital rocket thrusters bolted underneath!
    html.push(
      '<div class="w-center rig-mounted" style="left:20220px;top:-434px;z-index:5" data-wx="20220" data-wy="-600">' +
        '<div class="cv-card cv-card-dark cv-ai-card pop-target">' +
          '<p class="c-eyebrow">2026 · Applied AI &amp; Open Source</p>' +
          '<h3>Production AI Agents &amp; RAG</h3>' +
          '<ul class="cv-list">' +
            '<li>Bilingual Arabic &amp; English LangGraph.js + Claude API + pgvector RAG</li>' +
            '<li>Deterministic Zod routing, code-level citation guards &amp; CI evals</li>' +
            '<li>Multi-agent parallel git workflow with hands-on architecture review</li>' +
          '</ul>' +
          '<div class="repo-links">' +
            '<a class="repo-link" href="https://github.com/m-medhat-dev/real-estate-agent" target="_blank" rel="noopener">real-estate-agent &#8599;</a>' +
            '<a class="repo-link" href="https://github.com/m-medhat-dev/Order-and-Payment-Management-API" target="_blank" rel="noopener">Order-Payment-API &#8599;</a>' +
            '<a class="repo-link" href="https://github.com/m-medhat-dev/mini-wallet" target="_blank" rel="noopener">mini-wallet &#8599;</a>' +
          '</div>' +
        '</div>' +
        spaceBoosterHtml(360) +
      '</div>'
    );

    html.push(monitorHtml({ x: 20940, top: -438, camY: -600, theme: 'dark', kind: 'video', src: 'assets/videos/real-estate-agent.mp4', poster: 'assets/images/real-estate-agent-poster.jpg', title: 'Bilingual Real-Estate AI Agent', tag: 'Open Source', caption: 'Arabic + English + Arabizi · NestJS + LangGraph.', rigBot: spaceBoosterHtml(270) }));

    html.push(
      '<div class="w-center rig-mounted" style="left:21660px;top:-470px;z-index:5" data-wx="21660" data-wy="-600">' +
        '<div class="cv-card cv-card-dark cv-ai-eval pop-target" id="langGraphCard">' +
          '<p class="c-eyebrow">LangGraph State Machine &amp; CI Evals</p>' +
          '<h3>Deterministic Turn Architecture</h3>' +
          '<div class="ai-step-list">' +
            '<div class="ai-step"><b>understand</b><span>Structured Zod LLM extraction for intent &amp; filters</span></div>' +
            '<div class="ai-step"><b>route</b><span>search · details · book · small talk · refuse</span></div>' +
            '<div class="ai-step"><b>retrieve</b><span>Exact SQL filters + pgvector semantic top-5 rank</span></div>' +
            '<div class="ai-step"><b>answer</b><span>Streamed bilingual reply grounded in retrieved rows</span></div>' +
            '<div class="ai-step"><b>guards</b><span>Code-level citation check drops unretrieved listings</span></div>' +
          '</div>' +
          '<div class="cv-eval-badges">' +
            '<span class="cv-eval-badge">100% Eval Pass (22 cases)</span>' +
            '<span class="cv-eval-badge">643 Vitest Tests</span>' +
            '<span class="cv-eval-badge">3.5s Avg</span>' +
          '</div>' +
          '<div class="repo-links"><a class="repo-link" href="https://github.com/m-medhat-dev/real-estate-agent#evals" target="_blank" rel="noopener">Inspect CI Evals on GitHub &#8599;</a></div>' +
        '</div>' +
        spaceBoosterHtml(350) +
      '</div>'
    );

    /* ==================== ZONE 6: FINALE LANDING PAD (X: 23700, Y: -600) ==================== */
    html.push(
      '<div class="w-center finale-wrap" style="left:23700px;top:-348px;z-index:5" data-wx="23700" data-wy="-600">' +
        '<div class="card card-dark finale-card pop-target">' +
          '<div class="finale-top">' +
            '<div class="finale-avatar-wrap">' +
              '<img class="finale-avatar" src="assets/images/mohamed-medhat.webp" alt="Mohamed Medhat">' +
              '<i class="finale-dot" aria-hidden="true"></i>' +
            '</div>' +
            '<div>' +
              '<p class="c-eyebrow" style="margin-bottom:4px">Available Now</p>' +
              '<h2 style="font-size:23px;margin-bottom:2px">Mohamed Medhat Kamal</h2>' +
              '<span style="font-size:12.5px;color:#94a3b8">Senior Software Engineer · Giza, Egypt (GMT+2)</span>' +
            '</div>' +
          '</div>' +
          '<p>Open to Senior Backend, Full-Stack, Applied AI, and Forward-Deployed Engineering roles (Full-Time or B2B Remote across EMEA &amp; US timezones).</p>' +
          '<div class="finale-cta-grid">' +
            '<a class="f-btn primary" href="mailto:m.medhat.developer@gmail.com">Email Me</a>' +
            '<a class="f-btn primary" href="https://calendly.com/m-medhat-developer/let-s-talk" target="_blank" rel="noopener">Book a 20-Min Call</a>' +
          '</div>' +
          '<div class="finale-links-row">' +
            '<a class="f-btn" href="https://www.linkedin.com/in/mohamed-medhat-4b646b165/" target="_blank" rel="noopener">LinkedIn</a>' +
            '<a class="f-btn" href="https://github.com/m-medhat-dev" target="_blank" rel="noopener">GitHub</a>' +
            '<a class="f-btn" href="assets/cv/cv-node.pdf" download="Mohamed Medhat CV.pdf">CV PDF</a>' +
            '<a class="f-btn" href="classic.html">Classic</a>' +
            '<button type="button" class="f-btn" id="replayJourneyBtn">Replay</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    return html.join('');
  }

  function buildForeLayer() {
    var html = [];
    // Low-profile foreground road edge reflector bollards along the very bottom highway shoulder (below yellow dashes & ending cleanly before NYC curb!)
    html.push(
      '<svg class="w-node" style="left:1650px;top:768px;width:4600px;height:34px" viewBox="0 0 4600 34">' +
        '<g opacity=".90">' +
          [560, 1180, 1800, 2420, 3040, 3660, 4280].map(function (bx) {
            return '<g transform="translate(' + bx + ',0)">' +
              '<rect x="-10" y="25" width="20" height="8" rx="2.5" fill="#070a12"/>' +
              '<polygon points="-6,25 -4,4 4,4 6,25" fill="#0f172a"/>' +
              '<polygon points="0,25 0,4 4,4 6,25" fill="#1e293b"/>' +
              '<ellipse cx="0" cy="4" rx="4" ry="1.6" fill="#475569"/>' +
              '<polygon points="-4.6,12 -4.3,8 4.3,8 4.6,12" fill="#f59e0b"/>' +
              '<polygon points="-5.1,19 -4.8,15 4.8,15 5.1,19" fill="#38bdf8"/>' +
            '</g>';
          }).join('') +
        '</g>' +
      '</svg>'
    );
    return html.join('');
  }

  /* ================= 12x3 DUAL-DIRECTION ILLUSTRATED SPRITE SHEET RIG ================= */
  function buildHeroRig() {
    return '' +
      // Dual preloaded right/left 12x3 sprite layers (instant zero-flicker direction swap)
      '<div class="hero-sprite sprite-right"></div>' +
      '<div class="hero-sprite sprite-left"></div>';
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
