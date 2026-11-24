(function () {
  'use strict';

  var Scenes = window.V3Scenes;
  if (!Scenes) return;
  Scenes.mount();

  var PATH = Scenes.PATH_POINTS;
  var SEGMENTS = Scenes.SEGMENTS;
  var TOTAL_LEN = Scenes.TOTAL_LEN;
  var WAYPOINTS = Scenes.WAYPOINTS;

  var stageEl = document.getElementById('stage');
  var skyCanvas = document.getElementById('skyCanvas');
  var skyCtx = skyCanvas ? skyCanvas.getContext('2d') : null;
  var worldStage = document.getElementById('worldStage');
  var worldBackdrops = document.getElementById('worldBackdrops');
  var parallaxFar = document.getElementById('parallaxFar');
  var parallaxMid = document.getElementById('parallaxMid');
  var worldLayer = document.getElementById('world');
  var parallaxFore = document.getElementById('parallaxFore');
  var heroEl = document.getElementById('hero');
  var factoryDrone = document.getElementById('factoryDrone');
  var parkedScooterEl = document.getElementById('parkedScooter');
  var glassElevBackEl = document.getElementById('glassElevBack');
  var glassElevFrontEl = document.getElementById('glassElevFront');
  var spaceRocketEl = document.getElementById('spaceRocket');
  var rocketLegsEl = document.getElementById('rocketLegs');
  var rocketCrewEl = document.getElementById('rocketCrew');
  var rocketFlameEl = document.getElementById('rocketFlame');
  var rocketSepPuffEl = document.getElementById('rocketSepPuff');
  var andonRedOnEl = document.getElementById('andonRedOn');
  var andonGreenOnEl = document.getElementById('andonGreenOn');
  var andonBoxLedEl = document.getElementById('andonBoxLed');
  var finalePlanetEl = document.getElementById('finalePlanet');
  var farNycEl = document.getElementById('farNyc');
  var farGulfEl = document.getElementById('farGulf');
  var farCosmosEl = document.getElementById('farCosmos');
  var midGulfCloudsEl = document.getElementById('midGulfClouds');
  var vaultBedrockEl = document.getElementById('vaultBedrock');
  var skillRackEl = document.getElementById('skillRack');
  var craneHoistLine = document.getElementById('craneHoistLine');
  var craneHookGroup = document.getElementById('craneHookGroup');
  var venueCraneLoad = document.getElementById('venueCraneLoad');
  var heliRigWrap = document.getElementById('heliRigWrap');
  var heliBannerCard = document.getElementById('heliBannerCard');
  var heliCableL = document.getElementById('heliCableL');
  var heliCableR = document.getElementById('heliCableR');
  var heliClamps = document.getElementById('heliClamps');
  var finaleRocketLoad = document.getElementById('finaleRocketLoad');
  var finaleFlames = Array.prototype.slice.call(document.querySelectorAll('.finale-flame'));

  var craneAnim = 0;
  var heliTarget = 0, heliAnim = 0, heliFrom = 0, heliStartT = 0, HELI_DUR = 1250;
  var finaleAnim = 0;

  var eraYearEl = document.getElementById('eraYear');
  var eraTitleEl = document.getElementById('eraTitle');
  var illusCoordsEl = document.getElementById('illusCoords');
  var mmMobEraEl = document.getElementById('mmMobEra');
  var mmPctEl = document.getElementById('mmPct');
  var mmPathActive = document.getElementById('mmPathActive');
  var mmPlayer = document.getElementById('mmPlayer');
  var mmNodes = Array.prototype.slice.call(document.querySelectorAll('.mm-node'));

  var impactCells = Array.prototype.slice.call(document.querySelectorAll('.impact-num[data-count]'));
  var aiSteps = Array.prototype.slice.call(document.querySelectorAll('#langGraphCard .ai-step'));
  var popEls = Array.prototype.slice.call(document.querySelectorAll('[data-wx]'));

  var mmTotalLen = 1000;
  if (mmPathActive && mmPathActive.getTotalLength) {
    mmTotalLen = mmPathActive.getTotalLength();
    mmPathActive.style.strokeDasharray = mmTotalLen + ' ' + mmTotalLen;
    mmPathActive.style.strokeDashoffset = mmTotalLen;
  }

  function track(name, data) {
    try { if (window.umami && window.umami.track) window.umami.track(name, data); } catch (e) {}
  }

  function clamp(v, min, max) { return v < min ? min : (v > max ? max : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(t) { return t * t * (3 - 2 * t); }

  /* ================= CAMERA PATH EVALUATOR ================= */
  function evaluatePath(p) {
    var d = clamp(p, 0, 1) * TOTAL_LEN;
    var segIdx = SEGMENTS.length - 1;
    for (var i = 0; i < SEGMENTS.length; i++) {
      if (d <= SEGMENTS[i].endDist || i === SEGMENTS.length - 1) {
        segIdx = i;
        break;
      }
    }
    var seg = SEGMENTS[segIdx];
    var localD = seg.len > 0 ? clamp((d - seg.startDist) / seg.len, 0, 1) : 0;
    var x = lerp(seg.a.x, seg.b.x, localD);
    var y = lerp(seg.a.y, seg.b.y, localD);

    var CORNER_R = 85;
    if (segIdx > 0 && d - seg.startDist < CORNER_R) {
      var prev = SEGMENTS[segIdx - 1];
      var isAir = function (m) { return m === 'jetpack' || m === 'jetpack-up' || m === 'jetpack-down' || m === 'space'; };
      // Only arc smooth flight curves when airborne on BOTH sides; keep ground landings & elevator shafts crisp so hero never floats in walk pose
      if (isAir(prev.a.mode) && isAir(seg.a.mode)) {
        var u = (d - seg.startDist) / CORNER_R;
        var blend = 0.5 * smoothstep(u);
        var pxBack = seg.a.x - (prev.b.x - prev.a.x) / (prev.len || 1) * CORNER_R * (1 - u);
        var pyBack = seg.a.y - (prev.b.y - prev.a.y) / (prev.len || 1) * CORNER_R * (1 - u);
        x = lerp(pxBack, x, 0.5 + blend);
        y = lerp(pyBack, y, 0.5 + blend);
      }
    }

    var isVertical = Math.abs(seg.b.y - seg.a.y) > 100;
    var shaftShift = 0;
    if (isVertical) {
      var plateau = clamp(Math.min(localD / 0.10, (1 - localD) / 0.10), 0, 1);
      shaftShift = 128 * smoothstep(plateau);
    }

    var finaleReached = p >= 0.992;
    return {
      x: x,
      y: y,
      shaftShift: shaftShift,
      mode: finaleReached ? PATH[PATH.length - 1].mode : seg.a.mode,
      era: finaleReached ? PATH[PATH.length - 1].era : seg.a.era,
      title: finaleReached ? PATH[PATH.length - 1].title : seg.a.title,
      segIdx: segIdx
    };
  }

  /* ================= SKY CANVAS GRADIENT, CLOUDS, STARS & AURORA ================= */
  var SKY_STOPS = [
    { p: 0.00, top: [22, 54, 99],   mid: [72, 134, 188], bot: [248, 198, 138], stars: 0.0, clouds: 0.88, sun: 0.90, aurora: 0.0 },
    { p: 0.12, top: [19, 98, 168],  mid: [91, 177, 228], bot: [232, 241, 248], stars: 0.0, clouds: 0.92, sun: 0.95, aurora: 0.0 },
    { p: 0.165, top: [26, 48, 98],  mid: [88, 72, 134],  bot: [232, 152, 146], stars: 0.12, clouds: 0.50, sun: 0.18, aurora: 0.0 },
    { p: 0.195, top: [19, 20, 56],  mid: [74, 37, 108],  bot: [236, 114, 126], stars: 0.45, clouds: 0.22, sun: 0.00, aurora: 0.0 },
    { p: 0.32, top: [5, 8, 20],     mid: [11, 18, 36],   bot: [17, 24, 39],    stars: 0.0, clouds: 0.00, sun: 0.00, aurora: 0.0 },
    { p: 0.45, top: [8, 92, 152],   mid: [56, 168, 232], bot: [224, 242, 254], stars: 0.0, clouds: 0.90, sun: 0.95, aurora: 0.0 },
    { p: 0.55, top: [14, 96, 162],  mid: [68, 158, 220], bot: [232, 234, 242], stars: 0.0, clouds: 0.78, sun: 0.76, aurora: 0.0 },
    { p: 0.615, top: [11, 22, 48],  mid: [22, 38, 72],   bot: [44, 62, 96],    stars: 0.14, clouds: 0.00, sun: 0.00, aurora: 0.0 },
    { p: 0.66, top: [7, 11, 20],    mid: [15, 23, 42],   bot: [30, 41, 59],    stars: 0.18, clouds: 0.00, sun: 0.00, aurora: 0.0 },
    { p: 0.85, top: [3, 5, 16],     mid: [12, 18, 44],   bot: [30, 27, 75],    stars: 0.0, clouds: 0.00, sun: 0.00, aurora: 0.8 },
    { p: 1.00, top: [6, 14, 34],    mid: [16, 39, 74],   bot: [42, 67, 101],   stars: 0.0, clouds: 0.00, sun: 0.00, aurora: 0.7 }
  ];

  var STARS = [];
  for (var si = 0; si < 95; si++) {
    STARS.push({ rx: ((si * 0.61803398875 + 0.13) % 1), ry: ((si * 0.38196601125 + 0.07) % 0.72), r: 0.8 + (si % 3) * 0.55, tw: si * 0.9 });
  }
  var CLOUDS = [
    { x: 0.04, y: 0.14, w: 146, h: 27 },
    { x: 0.34, y: 0.12, w: 158, h: 29 },
    { x: 0.62, y: 0.15, w: 134, h: 25 },
    { x: 0.88, y: 0.11, w: 152, h: 28 },
    { x: 1.12, y: 0.15, w: 138, h: 26 }
  ];

  function interpSky(p) {
    var a = SKY_STOPS[0], b = SKY_STOPS[SKY_STOPS.length - 1];
    for (var i = 0; i < SKY_STOPS.length - 1; i++) {
      if (p >= SKY_STOPS[i].p && p <= SKY_STOPS[i + 1].p) { a = SKY_STOPS[i]; b = SKY_STOPS[i + 1]; break; }
    }
    var t = b.p > a.p ? (p - a.p) / (b.p - a.p) : 0;
    function mix(c1, c2) {
      return 'rgb(' + Math.round(lerp(c1[0], c2[0], t)) + ',' + Math.round(lerp(c1[1], c2[1], t)) + ',' + Math.round(lerp(c1[2], c2[2], t)) + ')';
    }
    function mixGlow(c1, c2, alpha) {
      return 'rgba(' + Math.round(lerp(c1[0], c2[0], t)) + ',' + Math.round(lerp(c1[1], c2[1], t)) + ',' + Math.round(lerp(c1[2], c2[2], t)) + ',' + alpha + ')';
    }
    return {
      top: mix(a.top, b.top),
      mid: mix(a.mid, b.mid),
      glow: mixGlow(a.bot, b.bot, '0.78'),
      bot: mix(a.bot, b.bot),
      stars: lerp(a.stars, b.stars, t),
      clouds: lerp(a.clouds, b.clouds, t),
      sun: lerp(a.sun, b.sun, t),
      aurora: lerp(a.aurora, b.aurora, t)
    };
  }

  function drawEditorialCloud(ctx, x, y, w, h, alpha, warmTint) {
    var r = h * 0.44;
    var leftX = x - w * 0.34;
    var rightX = x + w * 0.34;
    var baseY = y + h * 0.45;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    ctx.arc(leftX, baseY - r, r, Math.PI * 0.5, Math.PI * 1.48);
    ctx.arc(x - w * 0.10, baseY - h * 0.72, h * 0.68, Math.PI * 1.08, Math.PI * 1.88);
    ctx.arc(x + w * 0.16, baseY - h * 0.56, h * 0.52, Math.PI * 1.18, Math.PI * 1.96);
    ctx.arc(rightX, baseY - r * 0.85, r * 0.85, Math.PI * 1.62, Math.PI * 0.5);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = warmTint > 0.25
      ? 'rgba(255, 248, 238, ' + (0.86 * alpha).toFixed(2) + ')'
      : 'rgba(248, 250, 252, ' + (0.78 * alpha).toFixed(2) + ')';
    ctx.fillRect(x - w, y - h * 1.5, w * 2, h * 2.5);

    ctx.fillStyle = warmTint > 0.25
      ? 'rgba(253, 186, 116, ' + (0.28 * alpha).toFixed(2) + ')'
      : 'rgba(148, 163, 184, ' + (0.20 * alpha).toFixed(2) + ')';
    ctx.fillRect(x - w, baseY - h * 0.22, w * 2, h * 0.40);
    ctx.restore();
  }

  var cloudWind = 0;
  var cloudWindBlend = 1;
  var cloudIdleMs = 1000;

  var lastSkyKey = null;
  var twinkleEl = document.getElementById('skyTwinkle');
  var skyCloudsEl = document.getElementById('skyClouds');
  function drawSky(w, h, p, time, camX, camY) {
    if (!skyCtx) return;
    var skyKey = w + '|' + h + '|' + p.toFixed(5) + '|' + (camX||0).toFixed(1) + '|' + (camY||0).toFixed(1);
    if (skyKey === lastSkyKey) return;
    lastSkyKey = skyKey;
    var s = interpSky(p);
    if (twinkleEl) {
      twinkleEl.style.opacity = Math.min(1, s.stars).toFixed(2);
      twinkleEl.classList.toggle('is-offscreen', s.stars <= 0.01);
    }
    if (skyCloudsEl) {
      skyCloudsEl.style.opacity = Math.min(1, s.clouds).toFixed(2);
      skyCloudsEl.classList.toggle('is-offscreen', s.clouds <= 0.01);
    }
    var skyLiftY = Math.max(0, camY || 0) * 0.55 * worldScale;
    var grad = skyCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, s.top);
    grad.addColorStop(0.45, s.mid);
    grad.addColorStop(0.78, s.glow);
    grad.addColorStop(1, s.bot);
    skyCtx.fillStyle = grad;
    skyCtx.fillRect(0, 0, w, h);

    if (s.sun > 0.08) {
      var mistG = skyCtx.createLinearGradient(0, h * 0.56, 0, h * 0.84);
      mistG.addColorStop(0, 'rgba(254, 243, 199, 0)');
      mistG.addColorStop(0.55, 'rgba(254, 226, 179, ' + (0.22 * s.sun).toFixed(2) + ')');
      mistG.addColorStop(1, 'rgba(254, 243, 199, 0)');
      skyCtx.fillStyle = mistG;
      skyCtx.fillRect(0, h * 0.56, w, h * 0.28);
    }

    if (s.aurora > 0.02) {
      var ag = skyCtx.createRadialGradient(w * 0.55, h * 0.3, 20, w * 0.55, h * 0.3, w * 0.45);
      ag.addColorStop(0, 'rgba(56, 189, 248, ' + (0.18 * s.aurora) + ')');
      ag.addColorStop(0.5, 'rgba(99, 102, 241, ' + (0.10 * s.aurora) + ')');
      ag.addColorStop(1, 'rgba(56, 189, 248, 0)');
      skyCtx.fillStyle = ag;
      skyCtx.fillRect(0, 0, w, h);
    }

    if (s.sun > 0.02) {
      var sunX = (isMobile ? w * 0.28 : w * 0.24) - p * w * 0.10;
      var sunY = h * 0.26 - skyLiftY;
      var sunGlow = skyCtx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 185);
      sunGlow.addColorStop(0, 'rgba(253, 186, 116, ' + (0.42 * s.sun).toFixed(3) + ')');
      sunGlow.addColorStop(0.48, 'rgba(251, 146, 60, ' + (0.14 * s.sun).toFixed(3) + ')');
      sunGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
      skyCtx.fillStyle = sunGlow;
      skyCtx.beginPath();
      skyCtx.arc(sunX, sunY, 185, 0, Math.PI * 2);
      skyCtx.fill();

      var halos = [
        [56, 0.28, '254, 240, 138'],
        [38, 0.50, '254, 249, 195']
      ];
      for (var rg = 0; rg < halos.length; rg++) {
        skyCtx.fillStyle = 'rgba(' + halos[rg][2] + ', ' + (halos[rg][1] * s.sun).toFixed(3) + ')';
        skyCtx.beginPath();
        skyCtx.arc(sunX, sunY, halos[rg][0], 0, Math.PI * 2);
        skyCtx.fill();
      }
      skyCtx.fillStyle = 'rgba(255, 251, 235, ' + (0.96 * s.sun).toFixed(3) + ')';
      skyCtx.beginPath();
      skyCtx.arc(sunX, sunY, 24, 0, Math.PI * 2);
      skyCtx.fill();
    }

    if (s.stars > 0.02) {
      var starCount = isMobile ? 48 : STARS.length;
      for (var i = 0; i < starCount; i++) {
        var st = STARS[i];
        var a = s.stars * (0.45 + 0.55 * Math.sin(st.tw));
        skyCtx.fillStyle = 'rgba(226, 232, 240, ' + a.toFixed(2) + ')';
        skyCtx.beginPath();
        skyCtx.arc(st.rx * w, st.ry * h, st.r, 0, Math.PI * 2);
        skyCtx.fill();
      }
    }
  }

  /* ================= VIDEO PROXIMITY LOADER & SMARTX TABS ================= */
  var allVideos = Array.prototype.slice.call(document.querySelectorAll('video[data-src]'));
  var SX_DATA = [
    { src: 'assets/videos/smartx-landing.mp4', poster: 'assets/images/thumbs/smartx-landing-poster.webp', cap: 'Animated conveyor belt landing showcase for BDS\'s SmartX IIoT system.' },
    { src: 'assets/videos/smartx-mes.mp4', poster: 'assets/images/thumbs/smartx-mes-poster.webp', cap: 'Live smart factory floor MES, machine failures, OEE analytics, and shift schedules.' },
    { src: 'assets/videos/smartx-landlord.mp4', poster: 'assets/images/thumbs/smartx-landlord-poster.webp', cap: 'Multi-tenant landlord control plane with per-tenant queues and gateway simulator.' }
  ];
  var sxIdx = 0;
  var sxVideo = document.getElementById('sxVideo');
  var sxPoster = document.getElementById('sxPoster');
  var sxStage = document.getElementById('sxStage');
  var sxCaption = document.getElementById('sxCaption');
  var sxTabs = Array.prototype.slice.call(document.querySelectorAll('.sx-tab'));

  function setSmartxTab(idx) {
    sxIdx = idx;
    var item = SX_DATA[idx];
    sxTabs.forEach(function (t, k) { t.classList.toggle('on', k === idx); });
    if (sxCaption) sxCaption.textContent = item.cap;
    if (sxPoster) sxPoster.src = item.poster;
    if (sxStage) sxStage.classList.remove('playing');
    if (sxVideo) {
      sxVideo.pause();
      sxVideo.dataset.src = item.src;
      if (!isMobile && sxVideo.getAttribute('src')) {
        sxVideo.src = item.src;
        var pr = sxVideo.play();
        if (pr && pr.then) pr.then(function () { if (sxStage) sxStage.classList.add('playing'); }).catch(function () {});
      }
    }
  }
  sxTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      setSmartxTab(Number(t.dataset.sxIdx || 0));
      track('smartx-tab', { tab: t.textContent });
    });
  });

  function updateVideos(camX, camY, halfLogW) {
    if (document.body.classList.contains('illustrations-only')) return;
    if (isMobile) {
      // On phones, keep crisp posters in the 2D world and open video fullscreen on tap
      for (var m = 0; m < allVideos.length; m++) {
        var mv = allVideos[m];
        if (!mv.paused) mv.pause();
        var mh = mv.closest('.bb-media, .sx-stage');
        if (mh) mh.classList.remove('playing');
      }
      return;
    }
    for (var i = 0; i < allVideos.length; i++) {
      var v = allVideos[i];
      var holder = v.closest('[data-wx]');
      var wx = holder ? Number(holder.dataset.wx) : camX;
      var wy = holder ? Number(holder.dataset.wy || camY) : camY;
      var nearX = Math.abs(wx - camX) < halfLogW + 460;
      var nearY = Math.abs(wy - camY - (wy === 720 || wy === 1870 || wy === 570 || wy === 420 ? 720 : 0)) < 750;
      var mediaBox = v.closest('.bb-media, .sx-stage');
      if (nearX && nearY) {
        if (!v.getAttribute('src')) v.src = v.dataset.src;
        if (v.paused) {
          (function (box, vid) {
            var p = vid.play();
            if (p && p.then) p.then(function () { if (box) box.classList.add('playing'); }).catch(function () {});
          })(mediaBox, v);
        } else if (mediaBox && !mediaBox.classList.contains('playing')) {
          mediaBox.classList.add('playing');
        }
      } else if (v.getAttribute('src')) {
        v.pause();
        if (mediaBox) mediaBox.classList.remove('playing');
        var farDistX = Math.abs(wx - camX) > halfLogW * 4.4;
        var farDistY = Math.abs(wy - camY - (wy === 720 || wy === 1870 || wy === 570 || wy === 420 ? 720 : 0)) > 1400;
        if (farDistX || farDistY) {
          v.removeAttribute('src');
          v.load();
        }
      }
    }
  }

  /* ================= UNIFIED VIEWPORT SCALING + CAMERA LOOP ================= */
  var viewW = window.innerWidth;
  var viewH = window.innerHeight;
  var isMobile = viewW <= 767;
  var worldScale = 1;
  var halfLogW = 720;

  var targetProgress = 0;
  var currentProgress = 0;
  var prevProgress = 0;
  var facingLeft = false;
  var prevX = 0;
  var prevHeroX = null;
  var walkPhase = 0;
  var scooterDist = 0;
  var lastAnimTime = 0;
  var lastSpriteKey = '';
  var lastMoveTime = 0;
  var forcedCell = null;
  var countersDone = false;
  var lastMode = '';
  var lastEra = '';
  var lastCamX = 0;
  var lastCamY = 0;

  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    isMobile = viewW <= 767;
    if (skyCanvas) {
      var dpr = 1;
      skyCanvas.width = Math.round(viewW * dpr);
      skyCanvas.height = Math.round(viewH * dpr);
      if (skyCtx) skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastSkyKey = null;
    }
    var stageH = 808;
    worldScale = isMobile
      ? Math.min(viewH / stageH, viewW / 468)
      : Math.min(viewH / stageH, viewW / 1200);
    halfLogW = viewW / (2 * worldScale);
    var yOrigin = (viewH - stageH * worldScale) / 2;
    if (worldStage) {
      worldStage.style.transform = 'translate3d(0,' + yOrigin.toFixed(2) + 'px,0) scale(' + worldScale.toFixed(5) + ')';
    }
  }
  window.addEventListener('resize', function () { resize(); wake(); });
  resize();

  function readScroll() {
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = clamp(window.scrollY / maxScroll, 0, 1);
    wake();
  }
  window.addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  function animateImpactCounters() {
    if (countersDone) return;
    countersDone = true;
    impactCells.forEach(function (el) {
      var target = Number(el.dataset.count || 0);
      var prefix = (el.dataset.prefix || '').replace('&lt;', '<');
      var suffix = el.dataset.suffix || '';
      var t0 = performance.now();
      function step(now) {
        var u = clamp((now - t0) / 620, 0, 1);
        var val = Math.round(target * (1 - Math.pow(1 - u, 3)));
        el.textContent = prefix + val.toLocaleString('en-US') + suffix;
        if (u < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function updateProximityReveals(camX, camY) {
    for (var i = 0; i < popEls.length; i++) {
      var el = popEls[i];
      if (el.classList.contains('in-view')) continue;
      var wx = Number(el.dataset.wx || 0);
      var wy = Number(el.dataset.wy || 0);
      if (Math.abs(wx - camX) < halfLogW + 320 && Math.abs(wy - camY) < 850) {
        el.classList.add('in-view');
      }
    }
  }

  function updateHudAndMinimap(p, pt) {
    var pct = Math.round(p * 100);
    if (mmPctEl) mmPctEl.textContent = pct + '%';
    if (pt.era !== lastEra) {
      lastEra = pt.era;
      if (eraYearEl) eraYearEl.textContent = pt.era;
      if (eraTitleEl) eraTitleEl.textContent = pt.title;
      if (mmMobEraEl) mmMobEraEl.textContent = pt.era + ' · ' + pt.title.replace(/^Ch\.\s*\d+\s*·\s*/, '');
    }
    if (mmPathActive) {
      mmPathActive.style.strokeDashoffset = (mmTotalLen * (1 - p)).toFixed(1);
    }
    if (mmPlayer) {
      var m = Scenes.toMinimap(pt.x, pt.y);
      mmPlayer.setAttribute('cx', m.x);
      mmPlayer.setAttribute('cy', m.y);
    }
    var activeWp = 0;
    for (var i = 0; i < WAYPOINTS.length; i++) {
      if (p >= WAYPOINTS[i].p - 0.03) activeWp = i;
    }
    mmNodes.forEach(function (btn, idx) { btn.classList.toggle('on', idx === activeWp); });
  }

  /* ================= OFF-SCREEN SCENE PAUSING ================= */
  var sceneItems = null, lastSceneCam = null, lastSceneCamY = null, lastSceneHalf = 0;
  function buildSceneItems() {
    sceneItems = [];
    var MOVING = '#hero, #factoryDrone, #spaceRocket, #heliRigWrap, #heliBannerCard, #finaleRocketLoad, #finalePlanet, #parkedScooter, #glassElevBack, #glassElevFront, #venueCraneLoad, #rocketCrew';
    [[worldBackdrops, 1, 1], [parallaxFar, 0.28, 0.55], [parallaxMid, 0.60, 1], [worldLayer, 1, 1], [parallaxFore, 1.14, 1]].forEach(function (L) {
      if (!L[0]) return;
      var layerId = L[0].id || 'layer';
      var registerElement = function (el, idx, offsetX, offsetY) {
        if (el.matches && (el.matches(MOVING) || el.querySelector(MOVING))) return;
        var style = el.style || {};
        var x0 = parseFloat(style.left);
        if (isNaN(x0)) x0 = el.offsetLeft;
        var w = parseFloat(style.width);
        if (isNaN(w)) w = el.offsetWidth;
        if (isNaN(x0) || isNaN(w) || w <= 0) return;

        var y0 = parseFloat(style.top);
        if (isNaN(y0)) y0 = el.offsetTop;
        var h = parseFloat(style.height);
        if (isNaN(h)) h = el.offsetHeight;
        var hasY = !isNaN(y0) && !isNaN(h) && h > 0;

        var finalX0 = x0 + (offsetX || 0);
        var finalY0 = hasY ? y0 + (offsetY || 0) : null;

        el.setAttribute('data-scene', layerId + '-' + idx);
        sceneItems.push({
          el: el,
          x0: finalX0,
          x1: finalX0 + w,
          y0: finalY0,
          y1: finalY0 !== null ? finalY0 + h : null,
          fx: L[1],
          fy: L[2],
          off: false
        });
      };

      Array.prototype.forEach.call(L[0].children, function (el, i) {
        if (el.hasAttribute && el.hasAttribute('data-scene-group')) {
          var pStyle = el.style || {};
          var px0 = parseFloat(pStyle.left);
          if (isNaN(px0)) px0 = el.offsetLeft || 0;
          var py0 = parseFloat(pStyle.top);
          if (isNaN(py0)) py0 = el.offsetTop || 0;

          Array.prototype.forEach.call(el.children, function (childEl, ci) {
            registerElement(childEl, i + '-' + ci, px0, py0);
          });
        } else {
          registerElement(el, i, 0, 0);
        }
      });
    });
  }
  function updateScenes(camX, camY) {
    if (!sceneItems) buildSceneItems();
    if (lastSceneCam !== null && lastSceneCamY !== null &&
        Math.abs(camX - lastSceneCam) < 40 &&
        Math.abs(camY - lastSceneCamY) < 40 &&
        halfLogW === lastSceneHalf) return;
    lastSceneCam = camX; lastSceneCamY = camY; lastSceneHalf = halfLogW;
    var mx = halfLogW * 2;
    var my = 1200;
    for (var i = 0; i < sceneItems.length; i++) {
      var s = sceneItems[i];
      var cx = camX * s.fx;
      var offX = s.x1 < cx - mx || s.x0 > cx + mx;
      var offY = false;
      if (!offX && s.y0 !== null && s.y1 !== null) {
        var cy = camY * s.fy;
        offY = s.y1 < cy - my || s.y0 > cy + my;
      }
      var off = offX || offY;
      if (off !== s.off) { s.off = off; s.el.classList.toggle('is-offscreen', off); }
    }

    // Zone-based animation pausing for JS-moved world elements
    if (heliRigWrap) heliRigWrap.classList.toggle('is-offscreen', camX < 3800 || camX > 8200 || camY > 800);
    if (heliBannerCard) heliBannerCard.classList.toggle('is-offscreen', camX < 3800 || camX > 8200 || camY > 800);
    if (factoryDrone) factoryDrone.classList.toggle('is-offscreen', camX < 13500 || camX > 21000 || camY < 400);
    if (spaceRocketEl) spaceRocketEl.classList.toggle('is-offscreen', camX < 17800 || camX > 21500 || camY > 1850 || camY < -1200);
    if (finaleRocketLoad) finaleRocketLoad.classList.toggle('is-offscreen', camX < 21800 || camY > 200);
    if (finalePlanetEl) finalePlanetEl.classList.toggle('is-offscreen', camX < 21000 || camY > 400);
  }  var heroBobCls = '';
  var ambientActive = false;
  function renderFrame(time) {
    ambientActive = false;
    var pt = evaluatePath(currentProgress);
    var heroX = pt.x;
    var camX = pt.x + (isMobile ? pt.shaftShift : 0);
    var camY = pt.y;
    lastCamX = camX;
    lastCamY = camY;

    // Hero starts centered on Cairo Corniche (x=0) and lands cleanly on the left Moon at the Finale
    var planetX = isMobile ? 23700 : 23205;
    var planetTopY = isMobile ? 90 : -72;
    var landApproach = 0;
    if (!isMobile && pt.x > 22440) {
      landApproach = smoothstep(clamp((pt.x - 22440) / 765, 0, 1));
      heroX = pt.x >= planetX ? planetX : pt.x;
    } else if (isMobile && pt.x > 23100) {
      landApproach = smoothstep(clamp((pt.x - 23100) / 580, 0, 1));
    }

    var frameDt = lastAnimTime ? clamp(time - lastAnimTime, 0, 50) : 16;
    drawSky(viewW, viewH, currentProgress, time, camX, camY);
    updateScenes(camX, camY);

    if (worldBackdrops) worldBackdrops.style.transform = 'translate3d(' + (halfLogW - camX).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (worldLayer)     worldLayer.style.transform     = 'translate3d(' + (halfLogW - camX).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (parallaxMid)   parallaxMid.style.transform   = 'translate3d(' + (halfLogW - camX * 0.60).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (parallaxFore)  parallaxFore.style.transform  = 'translate3d(' + (halfLogW - camX * 1.14).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (parallaxFar)   parallaxFar.style.transform   = 'translate3d(' + (halfLogW - camX * 0.28).toFixed(2) + 'px,' + (-camY * 0.55).toFixed(2) + 'px,0)';

    // Widescreen-safe backdrop crossfades executed inside enclosed underground & factory rooms so neighboring worlds never bleed across monitors
    if (farNycEl) {
      farNycEl.style.opacity = (1 - smoothstep(clamp((camX - 7800) / 800, 0, 1))).toFixed(3);
    }
    if (farGulfEl) {
      var gulfIn = smoothstep(clamp((camX - 8800) / 800, 0, 1));
      var gulfNightDim = 1 - 0.62 * smoothstep(clamp((camX - 14300) / 1000, 0, 1));
      var gulfOut = 1 - smoothstep(clamp((camX - 16600) / 1000, 0, 1));
      farGulfEl.style.opacity = (gulfIn * gulfNightDim * gulfOut).toFixed(3);
    }
    if (midGulfCloudsEl) {
      var gcIn = smoothstep(clamp((camX - 8800) / 800, 0, 1));
      var gcOut = 1 - smoothstep(clamp((camX - 14100) / 1050, 0, 1));
      midGulfCloudsEl.style.opacity = (gcIn * gcOut).toFixed(3);
    }
    if (vaultBedrockEl) {
      var vbOut = camX > 10000 ? (1 - smoothstep(clamp((-90 - camY) / 55, 0, 1))) : 1;
      vaultBedrockEl.style.opacity = vbOut.toFixed(3);
    }
    if (farCosmosEl) {
      farCosmosEl.style.opacity = smoothstep(clamp((camX - 16800) / 1000, 0, 1)).toFixed(3);
    }

    if (!isMobile && pt.x >= planetX - 5) {
      pt.mode = 'finale';
      pt.era = PATH[PATH.length - 1].era;
      pt.title = PATH[PATH.length - 1].title;
    }
    if (finalePlanetEl) {
      finalePlanetEl.style.transform = 'translate3d(' + planetX + 'px,' + planetTopY + 'px,0)';
    }

    var floatY = (pt.mode === 'jetpack')
      ? -14
      : (pt.mode === 'space'
        ? -12 * (1 - landApproach)
        : 0);
    if (heroEl) {
      var bobCls = pt.mode === 'jetpack' ? 'bob-j' : (pt.mode === 'jetpack-up' ? 'bob-ju' : (pt.mode === 'space' && landApproach < 0.5 ? 'bob-s' : ''));
      if (bobCls !== heroBobCls) { if (heroBobCls) heroEl.classList.remove(heroBobCls); if (bobCls) heroEl.classList.add(bobCls); heroBobCls = bobCls; }
    }
    var heroY = lerp(camY + 720, planetTopY, landApproach) + floatY;
    var dx = camX - prevX;
    prevX = camX;
    var hdx = prevHeroX === null ? 0 : (heroX - prevHeroX);
    prevHeroX = heroX;
    var dt = lastAnimTime ? clamp(time - lastAnimTime, 0, 50) : 16;
    lastAnimTime = time;

    // Persistent Parked Electric Scooter (waits facing right at x=1850 before Highway, hidden while riding segIdx===1, parks facing LEFT at x=5050 waiting for return!)
    if (parkedScooterEl) {
      if (pt.segIdx === 1) {
        parkedScooterEl.style.opacity = '0';
      } else {
        var atNycDock = pt.segIdx > 1;
        var scootDockX = atNycDock ? 5050 : 1850;
        parkedScooterEl.classList.toggle('face-left', atNycDock);
        parkedScooterEl.style.transform = 'translate3d(' + scootDockX + 'px,720px,0)';
        parkedScooterEl.style.opacity = '1';
      }
    }

    // Persistent Glass Elevator Cabin (waits at top Y=720 until hero boards, rides down to Y=1870, stays parked at bottom until hero returns!)
    if (glassElevBackEl && glassElevFrontEl) {
      var elevY = pt.segIdx < 3 ? 720 : (pt.segIdx === 3 ? heroY : 1870);
      var elevTf = 'translate3d(7200px,' + elevY.toFixed(1) + 'px,0)';
      glassElevBackEl.style.transform = elevTf;
      glassElevFrontEl.style.transform = elevTf;
      glassElevFrontEl.style.opacity = (pt.segIdx === 3) ? '1' : '0.45';
    }

    // SpaceX-style Rocket Launch & Scroll-Reversible Orbital Separation (Launch #2 at X = 19600 up to Y = -600!)
    var heroOpacity = 1;
    var heroScale = 1;
    if (spaceRocketEl) {
      var rkX = 19600;
      var rkY = 1658;
      var rkAngle = 0;
      var rkScale = 1;
      var rkOpacity = 1;
      var rkZ = 19;
      var crewOp = 0;
      var flameOp = 0;
      var legsOp = 1;
      var legsScaleX = 1;
      var puffOp = 0;
      var puffX = 19635;
      var puffY = -110;
      var puffScale = 0.5;

      if (pt.segIdx === 9 || (pt.segIdx >= 10 && pt.x <= 19625)) {
        // Phase B: Hero boards capsule on steel launch stage, engines ignite, landing legs retract & disappear as rocket climbs cleanly to Y = -600!
        var boardT = smoothstep(clamp((950 - pt.y) / 36, 0, 1));
        var liftOffsetT = smoothstep(clamp((950 - pt.y) / 160, 0, 1));
        var legsRetract = smoothstep(clamp((950 - pt.y) / 45, 0, 1));
        heroOpacity = 1 - boardT;
        heroScale = lerp(1, 0.72, boardT);
        crewOp = boardT;
        flameOp = smoothstep(clamp((950 - pt.y) / 22, 0, 1));
        legsOp = 1 - legsRetract;
        legsScaleX = lerp(1, 0.55, legsRetract);
        rkX = pt.x;
        rkY = (pt.y + 708) - 134 * liftOffsetT;
        rkZ = 21;
      } else if (pt.segIdx >= 10 && pt.x > 19625) {
        // Phase C: Orbital separation at Y = -600! Hero glides right out of capsule in spacesuit while rocket pitches nose-left and arcs away upper-left
        var sepT = clamp((pt.x - 19625) / 860, 0, 1);
        var ejectT = smoothstep(clamp(sepT / 0.16, 0, 1));
        var ejectGlide = smoothstep(clamp(sepT / 0.30, 0, 1));
        heroOpacity = ejectT;
        heroScale = lerp(0.72, 1.0, ejectT);
        heroY = lerp(-55, heroY, ejectGlide);
        crewOp = 1 - ejectT;
        legsOp = 0;
        legsScaleX = 0.55;

        var easeOutSep = 1 - Math.pow(1 - sepT, 2);
        rkAngle = -52 * easeOutSep;
        rkX = 19625 - sepT * sepT * 980;
        rkY = -26 - Math.pow(sepT, 1.25) * 480;
        rkScale = lerp(1.0, 0.38, sepT);
        rkOpacity = 1 - smoothstep(clamp((sepT - 0.62) / 0.38, 0, 1));
        flameOp = rkOpacity;
        rkZ = 19;

        var puffPhase = clamp((sepT - 0.02) / 0.32, 0, 1);
        if (puffPhase > 0 && puffPhase < 1) {
          puffOp = Math.sin(puffPhase * Math.PI) * 0.82;
          puffScale = lerp(0.45, 1.55, puffPhase);
          puffX = 19635 + puffPhase * 32;
          puffY = -110 - puffPhase * 18;
        }
      }

      spaceRocketEl.style.zIndex = String(rkZ);
      spaceRocketEl.style.opacity = rkOpacity.toFixed(3);
      spaceRocketEl.style.transform = 'translate3d(' + rkX.toFixed(1) + 'px,' + rkY.toFixed(1) + 'px,0) rotate(' + rkAngle.toFixed(1) + 'deg) scale(' + rkScale.toFixed(3) + ')';
      spaceRocketEl.classList.toggle('rk-rumble', flameOp > 0.15);
      if (rocketLegsEl) {
        rocketLegsEl.setAttribute('opacity', legsOp.toFixed(3));
        rocketLegsEl.style.transform = 'scaleX(' + legsScaleX.toFixed(3) + ')';
      }
      if (rocketCrewEl) rocketCrewEl.setAttribute('opacity', crewOp.toFixed(3));
      if (rocketFlameEl) rocketFlameEl.setAttribute('opacity', flameOp.toFixed(3));
      if (rocketSepPuffEl) {
        rocketSepPuffEl.style.opacity = puffOp.toFixed(3);
        rocketSepPuffEl.style.transform = 'translate3d(' + puffX.toFixed(1) + 'px,' + puffY.toFixed(1) + 'px,0) scale(' + puffScale.toFixed(3) + ')';
      }
    }

    if (heroEl) {
      if (pt.mode !== lastMode) {
        if (lastMode) heroEl.classList.remove('state-' + lastMode);
        heroEl.classList.add('hero-rig', 'state-' + pt.mode);
        lastMode = pt.mode;
      }
      var isWalkMode = (pt.mode === 'walk' || pt.mode === 'walk-factory');
      var isScooter = (pt.mode === 'scooter');
      if (isWalkMode && Math.abs(hdx) > 0.35) {
        var clampedWalkStep = Math.min(Math.abs(hdx), dt * 0.24);
        walkPhase = (walkPhase + clampedWalkStep / 24) % 12;
        lastMoveTime = time;
        forcedCell = null;
      }
      if (isScooter && Math.abs(hdx) > 0.35) {
        scooterDist += Math.min(Math.abs(hdx), dt * 0.35);
        lastMoveTime = time;
        forcedCell = null;
      }

      var row = 2;
      var col = 0;
      if (forcedCell) {
        row = forcedCell.r;
        col = forcedCell.c;
      } else if (pt.mode === 'finale') {
        row = 2;
        col = 10;
      } else if (isWalkMode) {
        var movingWalk = Math.abs(hdx) > 0.35 || (lastMoveTime > 0 && (time - lastMoveTime) < 260);
        if (lastMoveTime > 0 && (time - lastMoveTime) < 260) ambientActive = true;
        if (movingWalk) {
          row = (pt.mode === 'walk-factory') ? 1 : 0;
          col = Math.floor(walkPhase) % 12;
        } else {
          row = 2;
          col = (pt.mode === 'walk-factory') ? 2 : 0;
        }
      } else if (isScooter) {
        row = 2;
        var movingScoot = Math.abs(hdx) > 0.35 || (lastMoveTime > 0 && (time - lastMoveTime) < 260);
        if (lastMoveTime > 0 && (time - lastMoveTime) < 260) ambientActive = true;
        col = movingScoot ? (4 + (Math.floor(scooterDist / 30) % 2)) : 4;
      } else if (pt.mode === 'elevator') {
        row = 2;
        col = 3;
      } else if (pt.mode === 'jetpack-up') {
        row = 2;
        col = 8;
      } else if (pt.mode === 'jetpack') {
        row = 2;
        col = 7;
      } else if (pt.mode === 'jetpack-down') {
        row = 2;
        col = 8;
      } else if (pt.mode === 'space') {
        row = 2;
        col = 9;
      }

      var key = row + ':' + col;
      if (key !== lastSpriteKey) {
        heroEl.style.setProperty('--sx', (-col * 168) + 'px');
        heroEl.style.setProperty('--sy', (-row * 168) + 'px');
        lastSpriteKey = key;
      }

      var dp = currentProgress - prevProgress;
      prevProgress = currentProgress;
      var scrollDiff = targetProgress - currentProgress;
      if (dp < -0.000005 || scrollDiff < -0.00008) {
        facingLeft = true;
      } else if (pt.x <= 2 || dp > 0.000005 || scrollDiff > 0.00008) {
        facingLeft = false;
      }
      var showLeft = (forcedCell && forcedCell.left !== undefined)
        ? Boolean(forcedCell.left)
        : ((pt.mode === 'finale' || pt.x <= 2) ? false : facingLeft);
      heroEl.classList.toggle('face-left', showLeft);

      var lean = pt.mode === 'jetpack' ? clamp(dx * 0.14, -5, 5) : (pt.mode === 'space' ? clamp(dx * 0.14, -6, 6) : 0);
      heroEl.style.opacity = heroOpacity.toFixed(3);
      heroEl.style.transform = 'translate3d(' + heroX.toFixed(1) + 'px,' + heroY.toFixed(1) + 'px,0) rotate(' + lean.toFixed(1) + 'deg) scale(' + heroScale.toFixed(3) + ')';
    }

    // Interactive SmartX Andon Stack Light at x=17140: Green ON before hero passes, switches to Red ON / Green OFF once hero bypasses it!
    if (andonRedOnEl && andonGreenOnEl) {
      var andonAlert = pt.segIdx >= 8 && heroX >= 17140;
      andonRedOnEl.setAttribute('opacity', andonAlert ? '1' : '0');
      andonGreenOnEl.setAttribute('opacity', andonAlert ? '0' : '1');
      if (andonBoxLedEl) andonBoxLedEl.setAttribute('fill', andonAlert ? '#ef4444' : '#22c55e');
    }

    // Dynamic Escort Quadcopter Drone in BDS SmartX Factory (Zone 4B)
    if (factoryDrone && camX > 15200 && camX < 19700 && camY > 650) {
      var dX = clamp(heroX + (isMobile ? 95 : 185), 15920, 19380);
      var dY = 1480;
      factoryDrone.style.transform = 'translate3d(' + dX.toFixed(1) + 'px,' + dY.toFixed(1) + 'px,0)';
    }

    if (!countersDone && camX > 10900 && camY < 200) animateImpactCounters();
    if (aiSteps.length && camX > 20200 && camY < -100) {
      var litCount = clamp(Math.floor((camX - 20800) / 210) + 1, 0, aiSteps.length);
      aiSteps.forEach(function (st, idx) { st.classList.toggle('lit', idx < litCount); });
    }

    if (illusCoordsEl) {
      illusCoordsEl.textContent = 'x: ' + Math.round(pt.x) + ' · y: ' + Math.round(pt.y) + ' · ' + pt.mode;
    }
    if (venueCraneLoad || craneHoistLine) {
      var craneRaw = (camY < 450 && camX > 5050) ? clamp((camX - 5050) / 370, 0, 1) : 0;
      craneAnim = smoothstep(craneRaw);
      var craneDropY = (1 - craneAnim) * (isMobile ? 70 : 135);
      if (craneHoistLine) craneHoistLine.setAttribute('y2', (82 + craneDropY).toFixed(2));
      if (craneHookGroup) craneHookGroup.setAttribute('transform', 'translate(0,' + craneDropY.toFixed(2) + ')');
      if (venueCraneLoad) venueCraneLoad.style.transform = 'translate3d(0,' + craneDropY.toFixed(2) + 'px,0)';
    }

    if (heliRigWrap || heliBannerCard) {
      var nextHeli = heliTarget;
      if (camY < 450 && camX >= 6030 - Math.min(halfLogW * 0.72, 560) && camX <= 6030 + halfLogW + 320) {
        nextHeli = 1;
      } else if (camY > 650 || camX < 4800 || camX > 7400) {
        nextHeli = 0;
      }
      if (nextHeli !== heliTarget) {
        heliFrom = heliAnim;
        heliTarget = nextHeli;
        heliStartT = time;
      }
      if (heliTarget !== heliAnim) ambientActive = true;
      var hu = heliTarget === heliAnim ? 1 : clamp((time - heliStartT) / HELI_DUR, 0, 1);
      var he = 1 - Math.pow(1 - hu, 3);
      heliAnim = heliFrom + (heliTarget - heliFrom) * he;
      var heliMaxLift = isMobile ? 55 : 88;
      var hoverBob = 0;
      var heliRigY = -(1 - heliAnim) * heliMaxLift + hoverBob;
      var cablePullY = -(1 - heliAnim) * 18;
      if (heliRigWrap) heliRigWrap.style.transform = 'translate3d(0,' + heliRigY.toFixed(2) + 'px,0)';
      if (heliBannerCard) heliBannerCard.style.transform = 'translate3d(0,' + cablePullY.toFixed(2) + 'px,0)';
      if (heliCableL) heliCableL.setAttribute('y2', (102 + cablePullY).toFixed(2));
      if (heliCableR) heliCableR.setAttribute('y2', (102 + cablePullY).toFixed(2));
      if (heliClamps) heliClamps.setAttribute('transform', 'translate(0,' + cablePullY.toFixed(2) + ')');
    }

    if (finaleRocketLoad) {
      var fSpan = isMobile ? 420 : 680;
      var fStart = 23680 - fSpan;
      var finaleRaw = (camY < -200 && camX > fStart) ? clamp((camX - fStart) / fSpan, 0, 1) : 0;
      finaleAnim = smoothstep(finaleRaw);
      var finaleStartY = isMobile ? 240 : 320;
      var finaleHover = 0;
      var finaleY = (1 - finaleAnim) * finaleStartY + finaleHover;
      var finaleOp = clamp(finaleAnim * 2.8, 0, 1);
      var boostScale = 1 + Math.sin(finaleAnim * Math.PI) * 0.55;
      finaleRocketLoad.style.transform = 'translate3d(0,' + finaleY.toFixed(2) + 'px,0)';
      finaleRocketLoad.style.opacity = finaleOp.toFixed(3);
      for (var fi = 0; fi < finaleFlames.length; fi++) {
        finaleFlames[fi].setAttribute('transform', 'scale(1,' + boostScale.toFixed(3) + ')');
      }
    }

    if (skillRackEl) {
      var skTrigDist = isMobile ? 280 : 400;
      if (camY >= 1120 && Math.abs(7980 - camX) <= skTrigDist) {
        if (!skillRackEl.classList.contains('bars-lit')) skillRackEl.classList.add('bars-lit');
      } else if (camY < 900 || Math.abs(7980 - camX) > skTrigDist + 360) {
        if (skillRackEl.classList.contains('bars-lit')) skillRackEl.classList.remove('bars-lit');
      }
    }
    updateProximityReveals(camX, camY);
    updateVideos(camX, camY, halfLogW);
    updateHudAndMinimap(currentProgress, pt);
  }

  var loopId;
  function wake() {
    if (!loopId && typeof tick === 'function') loopId = requestAnimationFrame(tick);
  }
  function tick(time) {
    loopId = 0;
    var diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.00005) currentProgress = targetProgress;
    else currentProgress += diff * 0.14;
    renderFrame(time);
    if (currentProgress !== targetProgress || ambientActive) wake();
    else lastAnimTime = 0;
  }
  renderFrame(performance.now());
  wake();

  /* ================= JUMP & KEYBOARD NAVIGATION ================= */
  function jumpToProgress(p, immediate) {
    p = clamp(p, 0, 1);
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var top = Math.round(p * maxScroll);
    if (immediate) {
      window.scrollTo(0, top);
      readScroll();
      currentProgress = targetProgress;
      prevProgress = currentProgress;
      facingLeft = false;
      var jPt = evaluatePath(currentProgress);
      prevX = jPt.x + (isMobile ? jPt.shaftShift : 0);
      prevHeroX = null;
      forcedCell = null;
      if (heroEl) heroEl.classList.remove('face-left');
      renderFrame(performance.now());
    } else {
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  if (stageEl) {
    stageEl.addEventListener('scroll', function () {
      if (stageEl.scrollLeft !== 0) stageEl.scrollLeft = 0;
      if (stageEl.scrollTop !== 0) stageEl.scrollTop = 0;
    }, { passive: true });
  }

  if (worldLayer) {
    worldLayer.addEventListener('focusin', function (e) {
      if (stageEl) { stageEl.scrollLeft = 0; stageEl.scrollTop = 0; }
      if (window.scrollX !== 0) window.scrollTo(0, window.scrollY);
      var anchor = e.target && e.target.closest ? e.target.closest('[data-wx]') : null;
      if (!anchor || !Scenes.progressForPoint) return;
      var wx = Number(anchor.dataset.wx || 0);
      var rawWy = Number(anchor.dataset.wy || 0);
      var wy = rawWy === 720 ? 0 : rawWy;
      if (Math.abs(wx - lastCamX) > halfLogW * 0.72 || Math.abs(wy - lastCamY) > 250) {
        jumpToProgress(Scenes.progressForPoint(wx, wy));
      }
    });
  }

  function jumpToWaypointId(id) {
    var wp = WAYPOINTS.find(function (w) { return w.id === id; });
    if (wp) jumpToProgress(wp.p);
  }

  mmNodes.forEach(function (btn) {
    btn.addEventListener('click', function () {
      jumpToProgress(Number(btn.dataset.p || 0));
      track('minimap-jump', { label: btn.textContent.trim() });
    });
  });

  var hudHome = document.getElementById('hudHome');
  if (hudHome) hudHome.addEventListener('click', function (e) { e.preventDefault(); jumpToProgress(0); });
  var replayBtn = document.getElementById('replayJourneyBtn');
  if (replayBtn) replayBtn.addEventListener('click', function () { jumpToProgress(0); track('replay-journey'); });

  /* ================= PROLOGUE INTERACTIVE PHONE DRAWER & AUTO-MORPH ================= */
  var phoneEl = document.getElementById('phone');
  var burgerBtn = document.getElementById('burger');
  var phoneScrim = document.getElementById('phoneScrim');
  if (phoneEl && burgerBtn) {
    burgerBtn.addEventListener('click', function () {
      var open = phoneEl.classList.toggle('open');
      burgerBtn.setAttribute('aria-pressed', String(open));
      track('phone-drawer-toggle', { open: open });
    });
    // Auto-demonstrate the iconic 3-bar to arrow drawer morph smoothly on entry
    setTimeout(function () {
      if (!phoneEl.classList.contains('open')) {
        phoneEl.classList.add('open');
        burgerBtn.setAttribute('aria-pressed', 'true');
      }
    }, 520);
  }
  if (phoneScrim && phoneEl) {
    phoneScrim.addEventListener('click', function () {
      phoneEl.classList.remove('open');
      if (burgerBtn) burgerBtn.setAttribute('aria-pressed', 'false');
    });
  }
  Array.prototype.slice.call(document.querySelectorAll('#phoneDrawer [data-jump-id]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      jumpToWaypointId(btn.dataset.jumpId);
      track('phone-jump', { to: btn.dataset.jumpId });
    });
  });

  /* ================= EXECUTIVE VIEW & LIGHTBOX MODALS ================= */
  var execModal = document.getElementById('execModal');
  var execBtn = document.getElementById('execBtn');
  var execClose = document.getElementById('execClose');

  function openExecModal() {
    if (!execModal) return;
    if (execModal.showModal) execModal.showModal();
    else execModal.setAttribute('open', '');
    track('exec-modal-open');
  }
  function closeExecModal() {
    if (!execModal) return;
    if (execModal.close && execModal.open) execModal.close();
    else execModal.removeAttribute('open');
  }
  if (execBtn) execBtn.addEventListener('click', openExecModal);
  if (execClose) execClose.addEventListener('click', closeExecModal);
  if (execModal) execModal.addEventListener('click', function (e) { if (e.target === execModal) closeExecModal(); });

  var lb = document.getElementById('lightbox');
  var lbBody = document.getElementById('lbBody');
  var lbClose = document.getElementById('lbClose');
  var lbOriginEl = null;
  var lbClosing = false;
  var lbCloseTimer = null;
  var lbOpenTimer = null;

  function getOriginMedia(el) {
    if (!el || !el.querySelector) return el || null;
    return el.querySelector('.bb-media, .sx-stage, video, img') || el;
  }

  function computeFlipTransform(srcRect, destRect) {
    if (!srcRect || !destRect || srcRect.width < 10 || srcRect.height < 10 || destRect.width < 10 || destRect.height < 10) {
      return null;
    }
    var isTall = destRect.height > window.innerHeight;
    if (isTall) {
      var ts = Math.max(0.08, srcRect.width / destRect.width);
      var tdx = (srcRect.left + srcRect.width / 2) - (destRect.left + destRect.width / 2);
      var tdy = srcRect.top - destRect.top;
      return { origin: '50% 0%', tf: 'translate3d(' + tdx.toFixed(2) + 'px,' + tdy.toFixed(2) + 'px,0) scale(' + ts.toFixed(4) + ')' };
    }
    var scale = Math.max(0.08, Math.min(srcRect.width / destRect.width, srcRect.height / destRect.height));
    var dx = (srcRect.left + srcRect.width / 2) - (destRect.left + destRect.width / 2);
    var dy = (srcRect.top + srcRect.height / 2) - (destRect.top + destRect.height / 2);
    return { origin: '50% 50%', tf: 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')' };
  }

  function clearLB() {
    if (lbCloseTimer) { clearTimeout(lbCloseTimer); lbCloseTimer = null; }
    if (lbOpenTimer) { clearTimeout(lbOpenTimer); lbOpenTimer = null; }
    if (!lbBody) return;
    Array.prototype.slice.call(lbBody.querySelectorAll('video')).forEach(function (v) {
      v.pause(); v.removeAttribute('src'); v.load();
    });
    lbBody.innerHTML = '';
  }

  function openLightbox(kind, src, originEl) {
    if (!lb || !lbBody) return;
    clearLB();
    lbClosing = false;
    lbOriginEl = getOriginMedia(originEl);
    var srcRect = lbOriginEl ? lbOriginEl.getBoundingClientRect() : null;
    var el;
    if (kind === 'video') {
      el = document.createElement('video');
      el.controls = true; el.loop = true; el.playsInline = true; el.autoplay = true;
      var posterEl = originEl && originEl.querySelector ? originEl.querySelector('.bb-poster, .sx-poster, img') : null;
      if (posterEl && (posterEl.currentSrc || posterEl.src)) el.poster = posterEl.currentSrc || posterEl.src;
      if (srcRect && srcRect.width > 10 && srcRect.height > 10) {
        el.style.aspectRatio = Math.round(srcRect.width) + ' / ' + Math.round(srcRect.height);
      }
      el.src = src;
    } else {
      el = document.createElement('img');
      el.alt = 'Full screen preview';
      el.src = src;
    }
    var waitImg = (kind !== 'video' && !(el.complete && el.naturalWidth > 0));
    if (waitImg) el.style.opacity = '0';
    lb.classList.remove('lb-open');
    lbBody.appendChild(el);
    if (lb.showModal) lb.showModal();
    else lb.setAttribute('open', '');

    var started = false;
    function startOpenAnim() {
      if (started || lbClosing || !lb.open || !lbBody.contains(el)) return;
      started = true;
      var destRect = el.getBoundingClientRect();
      var flip = computeFlipTransform(srcRect, destRect);
      el.style.transition = 'none';
      if (flip) {
        el.style.transformOrigin = flip.origin;
        el.style.transform = flip.tf;
        el.style.opacity = '0.92';
      } else {
        el.style.transformOrigin = '50% 50%';
        el.style.transform = 'scale(0.92)';
        el.style.opacity = '0';
      }
      el.getBoundingClientRect();
      requestAnimationFrame(function () {
        if (lbClosing || !lb.open) return;
        lb.classList.add('lb-open');
        el.style.transition = 'transform .38s cubic-bezier(.22,1,.36,1), opacity .22s ease, border-radius .38s cubic-bezier(.22,1,.36,1)';
        el.style.transform = 'translate3d(0,0,0) scale(1)';
        el.style.opacity = '1';
        lbOpenTimer = setTimeout(function () {
          lbOpenTimer = null;
          if (!lbClosing && lb.open && lbBody.contains(el)) {
            el.style.transition = '';
            el.style.transform = '';
            el.style.transformOrigin = '';
            el.style.opacity = '';
          }
        }, 400);
      });
    }

    if (!waitImg) {
      startOpenAnim();
    } else {
      el.addEventListener('load', startOpenAnim, { once: true });
      setTimeout(startOpenAnim, 80);
    }
    track('lightbox-open', { src: src });
  }

  function finishCloseLB() {
    clearLB();
    if (lb) {
      lb.classList.remove('lb-open');
      if (lb.close && lb.open) lb.close();
      else lb.removeAttribute('open');
    }
    lbClosing = false;
    lbOriginEl = null;
  }

  function closeLightbox() {
    if (!lb || !(lb.open || lb.hasAttribute('open')) || lbClosing) return;
    lbClosing = true;
    if (lbOpenTimer) { clearTimeout(lbOpenTimer); lbOpenTimer = null; }
    lb.classList.remove('lb-open');
    var el = lbBody ? lbBody.firstElementChild : null;
    var srcRect = lbOriginEl && document.documentElement.contains(lbOriginEl) ? lbOriginEl.getBoundingClientRect() : null;
    if (el && lbBody) {
      lbBody.scrollTop = 0;
      var destRect = el.getBoundingClientRect();
      var flip = computeFlipTransform(srcRect, destRect);
      el.style.transition = 'transform .26s cubic-bezier(.4,0,.2,1), opacity .24s ease';
      if (flip) {
        el.style.transformOrigin = flip.origin;
        el.style.transform = flip.tf;
        el.style.opacity = '0.15';
      } else {
        el.style.transformOrigin = '50% 50%';
        el.style.transform = 'scale(0.9)';
        el.style.opacity = '0';
      }
      lbCloseTimer = setTimeout(finishCloseLB, 260);
    } else {
      finishCloseLB();
    }
  }
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbBody) closeLightbox(); });
    lb.addEventListener('close', function () {
      if (!lbClosing) {
        clearLB();
        lb.classList.remove('lb-open');
        lbOriginEl = null;
      }
    });
    lb.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeLightbox();
    });
  }

  document.addEventListener('click', function (e) {
    var box = e.target.closest('[data-lightbox]');
    if (box && !e.target.closest('a')) {
      openLightbox(box.dataset.lightbox, box.dataset.src, box);
      return;
    }
    if (sxStage && e.target.closest('#sxStage')) {
      openLightbox('video', SX_DATA[sxIdx].src, sxStage);
    }
  });
  document.addEventListener('keydown', function (e) {
    var box = e.target.closest && e.target.closest('[data-lightbox], #sxStage');
    if (box && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      if (box.id === 'sxStage') openLightbox('video', SX_DATA[sxIdx].src, sxStage);
      else openLightbox(box.dataset.lightbox, box.dataset.src, box);
      return;
    }
    if (lb && lb.open) return;
    if (execModal && execModal.open) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault(); window.scrollBy({ top: 480, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault(); window.scrollBy({ top: -480, behavior: 'smooth' });
    } else if (e.key === 'Home') {
      e.preventDefault(); jumpToProgress(0);
    } else if (e.key === 'End') {
      e.preventDefault(); jumpToProgress(1);
    } else if (/^[1-7]$/.test(e.key)) {
      var wp = WAYPOINTS[Number(e.key) - 1];
      if (wp) jumpToProgress(wp.p);
    }
  });

  window.V3Engine = {
    jumpToProgress: jumpToProgress,
    jumpToWaypointId: jumpToWaypointId,
    openExecutiveView: openExecModal,
    closeExecutiveView: closeExecModal,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    setSpriteCell: function (r, c, left) {
      if (r === null || r === undefined) {
        forcedCell = null;
        if (heroEl) heroEl.classList.remove('face-left');
      } else {
        forcedCell = {
          r: clamp(Math.round(r), 0, 2),
          c: clamp(Math.round(c), 0, 11),
          left: left
        };
      }
      renderFrame(performance.now());
    }
  };
})();
