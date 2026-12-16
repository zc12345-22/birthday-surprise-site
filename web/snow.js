/* 每个页面都飘一点雪：晶状六出雪花，慢慢落、轻轻转、一呼一吸；手指划过会带起一小阵风 */
(function () {
  if (window.__snowInit) return;
  /* 播放器里的关卡 iframe：外层已经在下雪（__snowInit===1）就不重复；单独打开或外包页没下雪时自己下 */
  if (window.parent !== window) { try { if (window.parent.__snowInit === 1) { window.__snowInit = 2; return; } } catch (e) {} }
  var mq = null;
  try { mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null; } catch (e) {}
  function isReduce() { return !!(mq && mq.matches); }
  var canvas = null, raf = 0, flakes = [], W = 0, H = 0, DPR = 1, last = 0, T = 0, ctx = null, sprites = [], gusts = [], ptr = null, lastG = 0, running = false;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[(Math.random() * a.length) | 0]; }
  function countFor() { return Math.max(14, Math.min(50, Math.round(W * H / 32000))); }

  /* ---------- 雪花贴图：统一的晶状雪花（中心圆环 + 六条主枝，两层 V 形侧枝各带小分叉，枝尖再开 V 叉），白色带一点柔光 ---------- */
  function sprite(draw) {
    var S = 96, c = document.createElement("canvas"); c.width = c.height = S;
    var g = c.getContext("2d");
    g.translate(S / 2, S / 2);
    g.strokeStyle = "rgba(255,253,248,1)"; g.fillStyle = "rgba(255,253,248,1)";
    g.lineCap = "round"; g.lineJoin = "round";
    g.shadowColor = "rgba(255,250,240,.85)"; g.shadowBlur = 2.4;
    draw(g);
    return c;
  }
  function armLoop(g, fn) { for (var k = 0; k < 6; k++) { g.save(); g.rotate(k * Math.PI / 3); fn(g, k); g.restore(); } }
  function buildSprites() {
    /* 枝长 R=35：主枝从圆环伸出；内层/外层 V 形侧枝各带一根朝枝尖的小分叉；枝尖 V 叉 + 主枝收尖 */
    var R = 35, s3 = Math.sin(Math.PI / 3), c3 = Math.cos(Math.PI / 3);
    var crystal = sprite(function (g) {
      armLoop(g, function () {
        g.lineWidth = 3.6;
        g.beginPath(); g.moveTo(0, -6); g.lineTo(0, -R); g.stroke();
        var lv = [[.35, .36, .14], [.61, .29, .11], [.85, .20, 0]];
        for (var i = 0; i < lv.length; i++) {
          var y = -R * lv[i][0], len = R * lv[i][1], sub = R * lv[i][2];
          for (var sg = -1; sg <= 1; sg += 2) {
            var ex = sg * s3 * len, ey = y - c3 * len;
            g.lineWidth = i === 2 ? 2.8 : 3.1;
            g.beginPath(); g.moveTo(0, y); g.lineTo(ex, ey); g.stroke();
            if (sub) {
              g.lineWidth = 2.0;
              g.beginPath(); g.moveTo(ex * .52, y + (ey - y) * .52); g.lineTo(ex * .52, y + (ey - y) * .52 - sub); g.stroke();
            }
          }
        }
      });
      g.lineWidth = 2.8;
      g.beginPath(); g.arc(0, 0, 6.8, 0, Math.PI * 2); g.stroke();
    });
    return [crystal];
  }

  /* ---------- 一朵雪花：远的小、慢、淡；近的大一点，但都很轻 ---------- */
  function make(anywhere) {
    var r = Math.random(), layer = r < .56 ? 0 : r < .88 ? 1 : 2;
    var size = layer === 0 ? rnd(9, 13) : layer === 1 ? rnd(14, 20) : rnd(21, 30);
    var base = layer === 0 ? rnd(14, 22) : layer === 1 ? rnd(22, 34) : rnd(34, 48);
    return {
      x: rnd(-24, W + 24),
      y: anywhere ? rnd(-10, H) : rnd(-H * .2, -14),
      sp: pick(sprites),
      size: size,
      vy: base,
      vx: rnd(-7, 5),
      amp: rnd(8, 24) * (layer === 0 ? .8 : 1),
      sw: rnd(.24, .62),
      ph: rnd(0, Math.PI * 2),
      rot: rnd(0, Math.PI * 2),
      vr: rnd(-.28, .28) * (layer === 2 ? 1 : .75),
      a: layer === 0 ? rnd(.3, .48) : layer === 1 ? rnd(.38, .56) : rnd(.36, .54),
      br: rnd(.45, 1.1),
      gx: 0, gy: 0
    };
  }
  function resize() {
    if (!canvas) return;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth || document.documentElement.clientWidth || 800;
    H = window.innerHeight || document.documentElement.clientHeight || 600;
    canvas.width = Math.max(1, Math.round(W * DPR));
    canvas.height = Math.max(1, Math.round(H * DPR));
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = countFor();
    while (flakes.length < n) flakes.push(make(true));
    if (flakes.length > n) flakes.length = n;
  }
  /* 手指 / 鼠标划过：在身后留下一小团风，把附近的雪花轻轻吹开 */
  function onMove(e) {
    var x = e.clientX, y = e.clientY;
    if (typeof x !== "number" || typeof y !== "number") return;
    if (ptr) {
      var dx = x - ptr.x, dy = y - ptr.y, now = performance.now();
      if (dx * dx + dy * dy > 6 && now - lastG > 36) {
        lastG = now;
        var k = 1 / Math.max(.012, Math.min(.09, (now - ptr.t) / 1000));
        gusts.push({ x: x, y: y, vx: Math.max(-700, Math.min(700, dx * k)), vy: Math.max(-700, Math.min(700, dy * k)), life: .6 });
        if (gusts.length > 7) gusts.shift();
      }
    }
    ptr = { x: x, y: y, t: performance.now() };
  }
  function tick(now) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (!last) last = now;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (document.hidden) return;
    T += dt;
    ctx.clearRect(0, 0, W, H);
    var mood = .86 + .14 * Math.sin(T * .42), GR = 130, GR2 = GR * GR;
    for (var g = gusts.length - 1; g >= 0; g--) { gusts[g].life -= dt / .6; if (gusts[g].life <= 0) gusts.splice(g, 1); }
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      /* 风：经过的雪花被往外带一点，速度慢慢散掉 */
      for (var j = 0; j < gusts.length; j++) {
        var gu = gusts[j], ddx = f.x - gu.x, ddy = f.y - gu.y, d2 = ddx * ddx + ddy * ddy;
        if (d2 < GR2) {
          var d = Math.sqrt(d2) || 1, inf = (1 - d / GR) * gu.life;
          f.gx += (gu.vx * .55 - ddy / d * 46) * inf * dt * 7;
          f.gy += (gu.vy * .35 + ddx / d * 46) * inf * dt * 7;
        }
      }
      var damp = Math.exp(-dt * 2.4); f.gx *= damp; f.gy *= damp;
      f.y += (f.vy + f.gy * .35) * dt;
      f.x += (f.vx + Math.sin(T * f.sw + f.ph) * f.amp * .55 + f.gx) * dt;
      f.rot += (f.vr + f.gx * .002) * dt;
      if (f.y > H + 26) { flakes[i] = make(false); continue; }
      if (f.x < -40) f.x = W + 30; else if (f.x > W + 40) f.x = -30;
      /* 呼吸：每一朵都有自己的节奏，忽明忽暗、微微胀缩 */
      var br = Math.sin(T * f.br + f.ph), tw = .78 + .22 * br;
      var dSize = f.size * (1 + .07 * Math.sin(T * f.br * .8 + f.ph * 1.7));
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.globalAlpha = Math.max(.05, Math.min(.72, f.a * tw * mood));
      ctx.drawImage(f.sp, -dSize / 2, -dSize / 2, dSize, dSize);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }
  function init() {
    window.__snowInit = 1;
    if (canvas || isReduce() || !document.body) return;
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;";
    document.body.appendChild(canvas);
    ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) { if (canvas.parentNode) canvas.parentNode.removeChild(canvas); canvas = null; return; }
    try { ctx.imageSmoothingQuality = "high"; } catch (e) {}
    sprites = buildSprites();
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("visibilitychange", function () { last = 0; ptr = null; });
    window.__snowInfo = function () { return { n: flakes.length, sprites: sprites.length }; };
    running = true; last = 0;
    raf = requestAnimationFrame(tick);
  }
  try {
    if (mq) {
      var onMq = function () {
        if (isReduce() && canvas) { running = false; cancelAnimationFrame(raf); if (canvas.parentNode) canvas.parentNode.removeChild(canvas); canvas = null; }
        else if (!canvas) init();
      };
      if (mq.addEventListener) mq.addEventListener("change", onMq);
      else if (mq.addListener) mq.addListener(onMq);
    }
  } catch (e) {}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
