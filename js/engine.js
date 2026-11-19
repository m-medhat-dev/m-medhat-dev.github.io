(function () {
  'use strict';

  var Scenes = window.V3Scenes;
  if (!Scenes) return;
  Scenes.mount();

  var PATH = Scenes.PATH_POINTS;
  var SEGMENTS = Scenes.SEGMENTS;
  var TOTAL_LEN = Scenes.TOTAL_LEN;
  var WAYPOINTS = Scenes.WAYPOINTS;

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

  var eraYearEl = document.getElementById('eraYear');
  var eraTitleEl = document.getElementById('eraTitle');
  var mmMobEraEl = document.getElementById('mmMobEra');
  var mmPctEl = document.getElementById('mmPct');
  var mmPathActive = document.getElementById('mmPathActive');
  var mmPlayer = document.getElementById('mmPlayer');
  var mmNodes = Array.prototype.slice.call(document.querySelectorAll('.mm-node'));

  var wheelFront = heroEl ? heroEl.querySelector('.wheel-front') : null;
  var wheelRear = heroEl ? heroEl.querySelector('.wheel-rear') : null;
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
      var u = (d - seg.startDist) / CORNER_R;
      var blend = 0.5 * smoothstep(u);
      var pxBack = seg.a.x - (prev.b.x - prev.a.x) / (prev.len || 1) * CORNER_R * (1 - u);
      var pyBack = seg.a.y - (prev.b.y - prev.a.y) / (prev.len || 1) * CORNER_R * (1 - u);
      x = lerp(pxBack, x, 0.5 + blend);
      y = lerp(pyBack, y, 0.5 + blend);
    }

    var isVertical = Math.abs(seg.b.y - seg.a.y) > 100;
    var shaftShift = 0;
    if (isVertical) {
      var plateau = clamp(Math.min(localD / 0.10, (1 - localD) / 0.10), 0, 1);
      shaftShift = 128 * smoothstep(plateau);
    }

    var finaleReached = p >= 0.965;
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
    { p: 0.00, top: [30, 88, 165],  mid: [147, 197, 253], bot: [253, 224, 138], stars: 0.0, clouds: 0.85, sun: 0.85, aurora: 0.0 },
    { p: 0.12, top: [14, 116, 200], mid: [103, 205, 249], bot: [224, 242, 254], stars: 0.0, clouds: 0.95, sun: 1.00, aurora: 0.0 },
    { p: 0.23, top: [24, 20, 68],   mid: [98, 34, 128],   bot: [251, 113, 133], stars: 0.35, clouds: 0.22, sun: 0.30, aurora: 0.0 },
    { p: 0.32, top: [5, 8, 20],     mid: [11, 18, 36],    bot: [17, 24, 39],    stars: 0.0, clouds: 0.00, sun: 0.00, aurora: 0.0 },
    { p: 0.45, top: [3, 105, 161],  mid: [56, 189, 248],  bot: [224, 242, 254], stars: 0.0, clouds: 0.90, sun: 0.95, aurora: 0.0 },
    { p: 0.66, top: [7, 11, 20],    mid: [15, 23, 42],    bot: [30, 41, 59],    stars: 0.15, clouds: 0.00, sun: 0.00, aurora: 0.0 },
    { p: 0.85, top: [3, 5, 16],     mid: [12, 18, 44],    bot: [30, 27, 75],    stars: 1.0, clouds: 0.00, sun: 0.00, aurora: 0.8 },
    { p: 1.00, top: [6, 14, 34],    mid: [16, 39, 74],    bot: [42, 67, 101],   stars: 0.7, clouds: 0.18, sun: 0.40, aurora: 0.5 }
  ];

  var STARS = [];
  for (var si = 0; si < 95; si++) {
    STARS.push({ rx: ((si * 137.5) % 100) / 100, ry: ((si * 73.1) % 72) / 100, r: 0.8 + (si % 3) * 0.65, tw: si * 0.9 });
  }
  var CLOUDS = [];
  for (var ci = 0; ci < 9; ci++) {
    CLOUDS.push({ x: ci * 0.14, y: 0.14 + (ci % 3) * 0.09, w: 110 + (ci % 4) * 35 });
  }

  function interpSky(p) {
    var a = SKY_STOPS[0], b = SKY_STOPS[SKY_STOPS.length - 1];
    for (var i = 0; i < SKY_STOPS.length - 1; i++) {
      if (p >= SKY_STOPS[i].p && p <= SKY_STOPS[i + 1].p) { a = SKY_STOPS[i]; b = SKY_STOPS[i + 1]; break; }
    }
    var t = b.p > a.p ? (p - a.p) / (b.p - a.p) : 0;
    function mix(c1, c2) {
      return 'rgb(' + Math.round(lerp(c1[0], c2[0], t)) + ',' + Math.round(lerp(c1[1], c2[1], t)) + ',' + Math.round(lerp(c1[2], c2[2], t)) + ')';
    }
    return {
      top: mix(a.top, b.top),
      mid: mix(a.mid, b.mid),
      bot: mix(a.bot, b.bot),
      stars: lerp(a.stars, b.stars, t),
      clouds: lerp(a.clouds, b.clouds, t),
      sun: lerp(a.sun, b.sun, t),
      aurora: lerp(a.aurora, b.aurora, t)
    };
  }

  function drawSky(w, h, p, time) {
    if (!skyCtx) return;
    var s = interpSky(p);
    var grad = skyCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, s.top);
    grad.addColorStop(0.55, s.mid);
    grad.addColorStop(1, s.bot);
    skyCtx.fillStyle = grad;
    skyCtx.fillRect(0, 0, w, h);

    if (s.aurora > 0.02) {
      var ag = skyCtx.createRadialGradient(w * 0.55, h * 0.3, 20, w * 0.55, h * 0.3, w * 0.45);
      ag.addColorStop(0, 'rgba(56, 189, 248, ' + (0.18 * s.aurora) + ')');
      ag.addColorStop(0.5, 'rgba(99, 102, 241, ' + (0.10 * s.aurora) + ')');
      ag.addColorStop(1, 'rgba(56, 189, 248, 0)');
      skyCtx.fillStyle = ag;
      skyCtx.fillRect(0, 0, w, h);
    }

    if (s.sun > 0.02) {
      var sunX = w * 0.78 - p * w * 0.14;
      var sunY = h * 0.22;
      var sunG = skyCtx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 165);
      sunG.addColorStop(0, 'rgba(254, 249, 195, ' + (0.85 * s.sun) + ')');
      sunG.addColorStop(0.35, 'rgba(253, 224, 71, ' + (0.28 * s.sun) + ')');
      sunG.addColorStop(1, 'rgba(253, 224, 71, 0)');
      skyCtx.fillStyle = sunG;
      skyCtx.beginPath();
      skyCtx.arc(sunX, sunY, 165, 0, Math.PI * 2);
      skyCtx.fill();
    }

    if (s.stars > 0.02) {
      var starCount = isMobile ? 48 : STARS.length;
      for (var i = 0; i < starCount; i++) {
        var st = STARS[i];
        var a = s.stars * (0.45 + 0.55 * Math.sin(time * 0.002 + st.tw));
        skyCtx.fillStyle = 'rgba(226, 232, 240, ' + a.toFixed(2) + ')';
        skyCtx.beginPath();
        skyCtx.arc(st.rx * w, st.ry * h, st.r, 0, Math.PI * 2);
        skyCtx.fill();
      }
    }

    if (s.clouds > 0.02) {
      skyCtx.fillStyle = 'rgba(255, 255, 255, ' + (0.42 * s.clouds).toFixed(2) + ')';
      var cloudCount = isMobile ? 5 : CLOUDS.length;
      for (var c = 0; c < cloudCount; c++) {
        var cl = CLOUDS[c];
        var cx = (((cl.x - p * 0.35 + time * 0.000015 * (1 + c % 2)) % 1.25) + 1.25) % 1.25 - 0.12;
        var px = cx * w;
        var py = cl.y * h;
        var puffs = [
          [px, py, cl.w * 0.42, 18],
          [px - cl.w * 0.24, py + 5, cl.w * 0.26, 14],
          [px + cl.w * 0.26, py + 6, cl.w * 0.28, 13]
        ];
        for (var k = 0; k < puffs.length; k++) {
          skyCtx.beginPath();
          skyCtx.ellipse(puffs[k][0], puffs[k][1], puffs[k][2], puffs[k][3], 0, 0, Math.PI * 2);
          skyCtx.fill();
        }
      }
    }
  }

  /* ================= VIDEO PROXIMITY LOADER & SMARTX TABS ================= */
  var allVideos = Array.prototype.slice.call(document.querySelectorAll('video[data-src]'));
  var SX_DATA = [
    { src: 'assets/videos/smartx-landing.mp4', poster: 'assets/images/smartx-landing-poster.jpg', cap: 'Animated conveyor belt landing showcase for BDS\'s SmartX IIoT system.' },
    { src: 'assets/videos/smartx-mes.mp4', poster: 'assets/images/smartx-mes-poster.jpg', cap: 'Live smart factory floor MES, machine failures, OEE analytics, and shift schedules.' },
    { src: 'assets/videos/smartx-landlord.mp4', poster: 'assets/images/smartx-landlord-poster.jpg', cap: 'Multi-tenant landlord control plane with per-tenant queues and gateway simulator.' }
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
  var prevX = 0;
  var wheelDeg = 0;
  var countersDone = false;
  var lastMode = '';
  var lastEra = '';

  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    isMobile = viewW <= 767;
    if (skyCanvas) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      skyCanvas.width = Math.round(viewW * dpr);
      skyCanvas.height = Math.round(viewH * dpr);
      if (skyCtx) skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    worldScale = isMobile
      ? Math.min(viewH / 900, viewW / 468)
      : Math.min(viewH / 900, viewW / 1200);
    halfLogW = viewW / (2 * worldScale);
    var yOrigin = (viewH - 900 * worldScale) / 2;
    if (worldStage) {
      worldStage.style.transform = 'translate3d(0,' + yOrigin.toFixed(2) + 'px,0) scale(' + worldScale.toFixed(5) + ')';
    }
  }
  window.addEventListener('resize', resize);
  resize();

  function readScroll() {
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = clamp(window.scrollY / maxScroll, 0, 1);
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

  function renderFrame(time) {
    var pt = evaluatePath(currentProgress);
    var heroX = pt.x;
    var camX = pt.x + (isMobile ? pt.shaftShift : 0);
    var camY = pt.y;

    drawSky(viewW, viewH, currentProgress, time);

    if (worldBackdrops) worldBackdrops.style.transform = 'translate3d(' + (halfLogW - camX).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (worldLayer)     worldLayer.style.transform     = 'translate3d(' + (halfLogW - camX).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (parallaxMid)   parallaxMid.style.transform   = 'translate3d(' + (halfLogW - camX * 0.60).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (parallaxFore)  parallaxFore.style.transform  = 'translate3d(' + (halfLogW - camX * 1.14).toFixed(2) + 'px,' + (-camY).toFixed(2) + 'px,0)';
    if (parallaxFar)   parallaxFar.style.transform   = 'translate3d(' + (halfLogW - camX * 0.28).toFixed(2) + 'px,' + (-camY * 0.55).toFixed(2) + 'px,0)';

    // Smart character position at Prologue (desktop center gap) & Finale (desktop left launchpad, mobile centered)
    if (!isMobile && pt.x < 750) {
      var introT = clamp(pt.x / 750, 0, 1);
      heroX = lerp(272, pt.x, smoothstep(introT));
    } else if (!isMobile && pt.x > 22600) {
      var finT = clamp((pt.x - 22600) / 1100, 0, 1);
      heroX = lerp(pt.x, 23240, smoothstep(finT));
    }

    var floatY = (pt.mode === 'jetpack' || pt.mode === 'space') ? (-14 + Math.sin(time * 0.0036) * 7) : 0;
    var heroY = camY + 720 + floatY;
    var dx = camX - prevX;
    prevX = camX;

    if (heroEl) {
      if (pt.mode !== lastMode) {
        heroEl.className = 'hero-rig state-' + pt.mode;
        lastMode = pt.mode;
      }
      var isMoving = Math.abs(targetProgress - currentProgress) > 0.00025;
      heroEl.classList.toggle('is-moving', isMoving);
      if (dx < -0.5) heroEl.classList.add('face-left');
      else if (dx > 0.5) heroEl.classList.remove('face-left');
      var lean = pt.mode === 'jetpack' || pt.mode === 'space' ? clamp(dx * 0.28, -10, 10) : 0;
      heroEl.style.transform = 'translate3d(' + heroX.toFixed(1) + 'px,' + heroY.toFixed(1) + 'px,0) rotate(' + lean.toFixed(1) + 'deg)';
    }

    // Dynamic Escort Quadcopter Drone in BDS SmartX Factory (Zone 4B)
    if (factoryDrone && camX > 15200 && camX < 19700 && camY > 650) {
      var dX = clamp(heroX + (isMobile ? 95 : 185), 15920, 19380);
      var dY = 1480 + Math.sin(time * 0.0024) * 12;
      factoryDrone.style.transform = 'translate3d(' + dX.toFixed(1) + 'px,' + dY.toFixed(1) + 'px,0)';
    }

    if (pt.mode === 'car' && wheelFront && wheelRear) {
      wheelDeg = (wheelDeg + dx * 0.9) % 360;
      wheelFront.setAttribute('transform', 'rotate(' + wheelDeg.toFixed(1) + ')');
      wheelRear.setAttribute('transform', 'rotate(' + wheelDeg.toFixed(1) + ')');
    }

    if (!countersDone && camX > 10900 && camY < 200) animateImpactCounters();
    if (aiSteps.length && camX > 20200 && camY < -100) {
      var litCount = clamp(Math.floor((camX - 20800) / 210) + 1, 0, aiSteps.length);
      aiSteps.forEach(function (st, idx) { st.classList.toggle('lit', idx < litCount); });
    }

    updateProximityReveals(camX, camY);
    updateVideos(camX, camY, halfLogW);
    updateHudAndMinimap(currentProgress, pt);
  }

  function tick(time) {
    requestAnimationFrame(tick);
    var diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.00005) currentProgress = targetProgress;
    else currentProgress += diff * 0.14;
    renderFrame(time);
  }
  renderFrame(performance.now());
  requestAnimationFrame(tick);

  /* ================= JUMP & KEYBOARD NAVIGATION ================= */
  function jumpToProgress(p, immediate) {
    p = clamp(p, 0, 1);
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var top = p * maxScroll;
    if (immediate) {
      window.scrollTo(0, top);
      targetProgress = p;
      currentProgress = p;
      renderFrame(performance.now());
    } else {
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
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
  function clearLB() {
    if (!lbBody) return;
    Array.prototype.slice.call(lbBody.querySelectorAll('video')).forEach(function (v) {
      v.pause(); v.removeAttribute('src'); v.load();
    });
    lbBody.innerHTML = '';
  }
  function openLightbox(kind, src) {
    if (!lb || !lbBody) return;
    clearLB();
    var el;
    if (kind === 'video') {
      el = document.createElement('video');
      el.controls = true; el.loop = true; el.playsInline = true; el.autoplay = true;
      el.src = src;
    } else {
      el = document.createElement('img');
      el.src = src; el.alt = 'Full screen preview';
    }
    lbBody.appendChild(el);
    if (lb.showModal) lb.showModal();
    else lb.setAttribute('open', '');
    track('lightbox-open', { src: src });
  }
  function closeLightbox() {
    clearLB();
    if (!lb) return;
    if (lb.close && lb.open) lb.close();
    else lb.removeAttribute('open');
  }
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbBody) closeLightbox(); });
    lb.addEventListener('close', clearLB);
    lb.addEventListener('cancel', clearLB);
  }

  document.addEventListener('click', function (e) {
    var box = e.target.closest('[data-lightbox]');
    if (box && !e.target.closest('a')) {
      openLightbox(box.dataset.lightbox, box.dataset.src);
      return;
    }
    if (sxStage && e.target.closest('#sxStage')) {
      openLightbox('video', SX_DATA[sxIdx].src);
    }
  });
  document.addEventListener('keydown', function (e) {
    var box = e.target.closest && e.target.closest('[data-lightbox], #sxStage');
    if (box && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      if (box.id === 'sxStage') openLightbox('video', SX_DATA[sxIdx].src);
      else openLightbox(box.dataset.lightbox, box.dataset.src);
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
    closeLightbox: closeLightbox
  };
})();
