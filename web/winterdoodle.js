/* 冬日手绘层：每个关卡一套专属的「彩色手绘贴纸」涂鸦（不透明柔和马卡龙色 + 同色系深描边 + 奶油高光）
   加手写体中英文小字。只做背景装饰：pointer-events:none，不挡任何按钮和提示，尊重 prefers-reduced-motion */
(function () {
  if (window.__wdInit) return;
  window.__wdInit = 1;
  var CS = document.currentScript;
  var scene = (CS && CS.getAttribute("data-scene")) || "";
  var reduce = false;
  try { reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) {}

  function sv(vb, body) { return '<svg viewBox="' + vb + '" fill="none" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>'; }
  function R(v) { return Math.round(v * 10) / 10; }
  /* 四角星芒：每关用自己的配色调用，避免各关千篇一律 */
  function sp(x, y, r, f, s, w) {
    var a = r * .16, b = r * .5;
    return '<path d="M' + x + ' ' + R(y - r) + 'C' + R(x + a) + ' ' + R(y - b) + ' ' + R(x + b) + ' ' + R(y - a) + ' ' + R(x + r) + ' ' + y +
      'C' + R(x + b) + ' ' + R(y + a) + ' ' + R(x + a) + ' ' + R(y + b) + ' ' + x + ' ' + R(y + r) +
      'C' + R(x - a) + ' ' + R(y + b) + ' ' + R(x - b) + ' ' + R(y + a) + ' ' + R(x - r) + ' ' + y +
      'C' + R(x - b) + ' ' + R(y - a) + ' ' + R(x - a) + ' ' + R(y - b) + ' ' + x + ' ' + R(y - r) + 'Z" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '"/>';
  }
  function rt(x, y, w, h, r, f, s, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + sw + '"/>'; }
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + sw + '"' : '') + '/>'; }

  /* ---------- 图案库：不透明的柔和彩色小贴纸，每关只用自己的那一组 ---------- */
  var S = {
    /* ===== 0 拆礼物：冬日礼物与许愿 ===== */
    pineSprig: function () {
      return sv("0 0 160 90",
        '<path d="M10 78C46 64 92 48 150 36" stroke="#5d987c" stroke-width="4.4"/>' +
        '<path d="M26 70L18 52M42 64L32 46M58 59L50 40M74 55L68 36M90 50L86 31M106 46L104 27M122 42L122 23M138 39L140 20M28 72L40 80M44 66L58 72M62 61L76 66M80 56L94 60M98 51L112 54M116 46L130 48M134 42L148 43M150 36L158 32" stroke="#7fb894" stroke-width="3.4"/>' +
        ci(62, 70, 7, "#f2937f", "#8c4038", 2.6) + ci(59, 67, 2, "#fbd3c7") +
        ci(104, 58, 6.4, "#f2937f", "#8c4038", 2.6) + ci(102, 56, 1.8, "#fbd3c7") +
        sp(114, 18, 8, "#fbe3a4", "#c98f3f", 2));
    },
    starPuff: function () {
      return sv("0 0 40 40",
        sp(20, 20, 16.5, "#fbe3a4", "#c98f3f", 2.6) + ci(20, 20, 2.4, "#fff6dc"));
    },
    iceFlake: function () {
      return sv("0 0 40 40",
        '<g transform="translate(20 20)">' +
        '<ellipse cx="0" cy="-9" rx="4.4" ry="8.6" fill="#dceef9" stroke="#7fa6cc" stroke-width="2.2"/>' +
        '<ellipse cx="0" cy="-9" rx="4.4" ry="8.6" transform="rotate(60)" fill="#dceef9" stroke="#7fa6cc" stroke-width="2.2"/>' +
        '<ellipse cx="0" cy="-9" rx="4.4" ry="8.6" transform="rotate(120)" fill="#dceef9" stroke="#7fa6cc" stroke-width="2.2"/>' +
        '<ellipse cx="0" cy="-9" rx="4.4" ry="8.6" transform="rotate(180)" fill="#dceef9" stroke="#7fa6cc" stroke-width="2.2"/>' +
        '<ellipse cx="0" cy="-9" rx="4.4" ry="8.6" transform="rotate(240)" fill="#dceef9" stroke="#7fa6cc" stroke-width="2.2"/>' +
        '<ellipse cx="0" cy="-9" rx="4.4" ry="8.6" transform="rotate(300)" fill="#dceef9" stroke="#7fa6cc" stroke-width="2.2"/>' +
        ci(0, 0, 4.6, "#fbe3a4", "#c98f3f", 2) + '</g>');
    },
    giftTag: function () {
      return sv("0 0 84 104",
        '<path d="M28 28C24 14 32 5 42 5 52 5 60 14 56 28" stroke="#b0627a" stroke-width="3"/>' +
        '<path d="M20 26H64L78 40V98H6V40Z" fill="#fbf1dc" stroke="#7a543f" stroke-width="3.2"/>' +
        ci(42, 33, 3.8, "#e2b285", "#7a543f", 2.2) +
        '<path d="M10.5 50H73.5V62H10.5Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.2"/>' +
        '<path d="M42 92C34 85 27 79 27 72.5 27 68 31 65 35 65 38 65 41 67 42 69.5 43 67 46 65 49 65 53 65 57 68 57 72.5 57 79 50 85 42 92Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.4"/>' +
        '<path d="M58 78C64 71 73 71 77 75 71 82 63 84 58 78Z" fill="#a9cf9f" stroke="#4f8060" stroke-width="2.2"/>');
    },
    twineSpool: function () {
      return sv("0 0 100 96",
        rt(30, 24, 40, 52, 2, "#f6bfcc", "#b0627a", 3) +
        '<path d="M30 36H70M30 46H70M30 56H70M30 66H70" stroke="#b0627a" stroke-width="2.2" opacity=".75"/>' +
        rt(20, 8, 60, 18, 5, "#e2b285", "#7a543f", 3) +
        rt(20, 74, 60, 16, 5, "#e2b285", "#7a543f", 3) +
        '<ellipse cx="50" cy="17" rx="8" ry="3.6" fill="#8f6244"/>' +
        '<path d="M70 50C84 50 91 60 87 70 83 78 75 77 75 71" stroke="#dd8ea2" stroke-width="3.4"/>');
    },
    peppermint: function () {
      return sv("0 0 56 56",
        ci(28, 28, 23.5, "#fbf1dc", "#8f4a5c", 3) +
        '<path d="M28 28C28 24 33 22 36 25 39 29 36 34 31 35 24 37 18 31 19 24 20 15 29 10 37 12 45 14 51 22 49 31" stroke="#ee8c7c" stroke-width="4.8"/>' +
        '<path d="M16 22C18 16 23 12 29 11" stroke="#fff8ec" stroke-width="2.6"/>');
    },
    cocoaMug: function () {
      return sv("0 0 100 96",
        '<path d="M70 44C86 42 91 54 85 62 81 68 74 68 70 64" stroke="#9c4f45" stroke-width="5"/>' +
        '<path d="M18 38H72V74C72 84 64 90 54 90H36C26 90 18 84 18 74Z" fill="#f4a897"/>' +
        '<rect x="18" y="52" width="54" height="13" fill="#fbf1dc"/>' +
        '<path d="M18 38H72V74C72 84 64 90 54 90H36C26 90 18 84 18 74Z" stroke="#9c4f45" stroke-width="3.2"/>' +
        '<ellipse cx="45" cy="40" rx="27" ry="6.5" fill="#b98a63" stroke="#6b4a3a" stroke-width="3"/>' +
        rt(33, 33, 11, 9, 2.5, "#fff8ec", "#a5743c", 2.2) +
        rt(49, 32, 11, 9, 2.5, "#fff8ec", "#a5743c", 2.2) +
        '<path d="M38 24C34 18 42 14 38 8M54 22C50 16 58 12 54 6" stroke="#c9b6e8" stroke-width="3.2"/>');
    },
    ribbonCurl: function () {
      return sv("0 0 120 72",
        '<path d="M8 52C22 26 40 24 48 40 56 56 74 56 84 38 92 24 104 18 112 22" stroke="#b07a35" stroke-width="13"/>' +
        '<path d="M8 52C22 26 40 24 48 40 56 56 74 56 84 38 92 24 104 18 112 22" stroke="#f8d98f" stroke-width="7.6"/>' +
        ci(28, 30, 3.2, "#f4a897", "#9c4f45", 1.6) + ci(68, 46, 2.8, "#c9b6e8", "#64538a", 1.6) +
        sp(104, 50, 6.5, "#fbe3a4", "#c98f3f", 1.8));
    },
    bunting: function () {
      var f = function (x, y, c, s) { return '<path d="M' + (x - 12) + ' ' + y + 'Q' + x + ' ' + (y + 4) + ' ' + (x + 12) + ' ' + y + 'L' + x + ' ' + (y + 33) + 'Z" fill="' + c + '" stroke="' + s + '" stroke-width="2.4"/>'; };
      return sv("0 0 180 74",
        '<path d="M6 10C50 28 130 28 174 10" stroke="#7a543f" stroke-width="3"/>' +
        f(26, 16, "#f4a897", "#9c4f45") + f(58, 22, "#f8d98f", "#b07a35") + f(90, 24, "#a9d8c0", "#3f6e5c") + f(122, 22, "#f6bfcc", "#b0627a") + f(154, 16, "#b4d4ee", "#4f7299") +
        ci(26, 28, 2.2, "#fff8ec") + ci(90, 36, 2.2, "#fff8ec") + ci(154, 28, 2.2, "#fff8ec"));
    },
    partyHat: function () {
      return sv("0 0 80 96",
        '<path d="M40 16L70 82H10Z" fill="#f8d98f"/>' +
        '<path d="M29.5 38H50.5L56.8 52H23.2Z" fill="#f4a897"/>' +
        '<path d="M18.8 62H61.2L66.5 74H13.5Z" fill="#f4a897"/>' +
        '<path d="M40 16L70 82H10Z" stroke="#a5743c" stroke-width="3.2"/>' +
        ci(40, 44, 2.2, "#fff8ec") + ci(34, 57, 2, "#fff8ec") + ci(46, 57, 2, "#fff8ec") + ci(40, 70, 2.2, "#fff8ec") +
        rt(6, 80, 68, 9, 4.5, "#f6bfcc", "#b0627a", 2.8) +
        ci(40, 13, 7.5, "#f6bfcc", "#b0627a", 2.8));
    },
    balloon: function () {
      return sv("0 0 60 96",
        '<path d="M30 8C44 8 52 20 52 32 52 44 40 56 30 60 20 56 8 44 8 32 8 20 16 8 30 8Z" fill="#f4a897" stroke="#9c4f45" stroke-width="3.2"/>' +
        '<path d="M18 22C20 16 25 13 31 13" stroke="#fcd3c7" stroke-width="3.4"/>' +
        '<path d="M25 60H35L30 68Z" fill="#ee8c7c" stroke="#9c4f45" stroke-width="2.4"/>' +
        '<path d="M30 68C36 76 24 82 30 94" stroke="#7a543f" stroke-width="2.6"/>');
    },
    wishJar: function () {
      return sv("0 0 76 96",
        '<path d="M14 34H62V78C62 86 56 90 48 90H28C20 90 14 86 14 78Z" fill="#e3f0fa" stroke="#4f7299" stroke-width="3"/>' +
        sp(28, 53, 7.5, "#f8d98f", "#b07a35", 1.8) + sp(48, 66, 5.5, "#f8d98f", "#b07a35", 1.6) + sp(44, 45, 4.5, "#f8d98f", "#b07a35", 1.4) +
        '<path d="M21 42C21 38 23 38 23 42V62" stroke="#fff8ec" stroke-width="2.4"/>' +
        rt(20, 20, 36, 14, 3, "#e2b285", "#7a543f", 3) +
        '<path d="M38 27C32 16 18 18 22 28 25 34 33 32 38 27Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="2.4"/>' +
        '<path d="M38 27C44 16 58 18 54 28 51 34 43 32 38 27Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="2.4"/>' +
        ci(38, 27, 4, "#f8d98f", "#b07a35", 2));
    },
    sparkler: function () {
      var rays = 'M55 36V14M62 39L78 23M65 46H87M48 39L32 23M45 46H23M62 53L76 66M48 53L34 66';
      return sv("0 0 110 96",
        '<path d="M55 62V92" stroke="#7a543f" stroke-width="5"/>' +
        '<path d="' + rays + '" stroke="#b07a35" stroke-width="8.4"/>' +
        '<path d="' + rays + '" stroke="#f8d98f" stroke-width="4.2"/>' +
        ci(55, 46, 8, "#fbe3a4", "#b07a35", 2.8) + ci(55, 46, 3, "#f4a897"));
    },
    balloonPair: function () {
      return sv("0 0 100 112",
        '<path d="M36 66C42 76 30 88 36 104" stroke="#7a543f" stroke-width="2.6"/>' +
        '<path d="M62 56C56 70 70 80 62 100" stroke="#7a543f" stroke-width="2.6"/>' +
        '<path d="M62 8C74 8 82 18 82 30 82 42 72 52 62 56 52 52 42 42 42 30 42 18 50 8 62 8Z" fill="#cdb9ea" stroke="#64538a" stroke-width="3"/>' +
        '<path d="M52 20C54 15 58 12 62 12" stroke="#e7dcf7" stroke-width="3"/>' +
        '<path d="M58 56H66L62 63Z" fill="#9a83c4" stroke="#64538a" stroke-width="2.2"/>' +
        '<path d="M36 18C48 18 56 28 56 40 56 52 46 62 36 66 26 62 16 52 16 40 16 28 24 18 36 18Z" fill="#a9d8c0" stroke="#3f6e5c" stroke-width="3"/>' +
        '<path d="M25 31C27 25 31 22 36 22" stroke="#d2eddf" stroke-width="3"/>' +
        '<path d="M31 66H41L36 73Z" fill="#7fb894" stroke="#3f6e5c" stroke-width="2.2"/>');
    },
    /* ===== 1 拍立得·插蛋糕 ===== */
    camMini: function () {
      return sv("0 0 150 118",
        '<rect x="14" y="34" width="122" height="74" rx="14" fill="#b4d4ee"/>' +
        '<rect x="115" y="46" width="4.4" height="52" fill="#f4a897"/><rect x="121" y="46" width="4.4" height="52" fill="#f8d98f"/><rect x="127" y="46" width="4.4" height="52" fill="#a9d8c0"/>' +
        '<rect x="14" y="34" width="122" height="74" rx="14" stroke="#3f5878" stroke-width="3.6"/>' +
        rt(98, 22, 24, 14, 5, "#f4a897", "#3f5878", 3.2) +
        rt(26, 42, 18, 12, 3, "#fbf1dc", "#3f5878", 2.8) +
        rt(86, 44, 18, 12, 3, "#f8d98f", "#b07a35", 2.6) +
        ci(62, 74, 21, "#fbf1dc", "#3f5878", 3.4) +
        ci(62, 74, 13, "#5f789c", "#3f5878", 2.6) +
        ci(58, 69, 4, "#d9eaf8") + ci(67, 78, 2, "#d9eaf8") +
        '<path d="M30 101H94" stroke="#3f5878" stroke-width="4"/>');
    },
    flashStar: function () {
      return sv("0 0 44 44",
        sp(22, 22, 16, "#fbe3a4", "#c98f3f", 2.6) +
        ci(7, 8, 2.6, "#f4a897", "#9c4f45", 1.6) + ci(38, 38, 2.2, "#b4d4ee", "#4f7299", 1.6));
    },
    filmRoll: function () {
      return sv("0 0 110 96",
        '<path d="M24 24H84V82C84 87 80 90 76 90H32C28 90 24 87 24 82Z" fill="#8fa5c4"/>' +
        '<path d="M84 38H106V70H84Z" fill="#fbf1dc" stroke="#7a543f" stroke-width="2.8"/>' +
        '<rect x="88" y="42" width="5" height="4" rx="1" fill="#8fa5c4"/><rect x="96" y="42" width="5" height="4" rx="1" fill="#8fa5c4"/><rect x="88" y="62" width="5" height="4" rx="1" fill="#8fa5c4"/><rect x="96" y="62" width="5" height="4" rx="1" fill="#8fa5c4"/>' +
        '<rect x="88" y="49" width="14" height="10" rx="2" fill="#f8d98f" stroke="#b07a35" stroke-width="1.8"/>' +
        '<rect x="24" y="44" width="60" height="20" fill="#fbf1dc"/>' +
        '<path d="M24 44H84M24 64H84" stroke="#3c5170" stroke-width="2.6"/>' +
        '<path d="M24 24H84V82C84 87 80 90 76 90H32C28 90 24 87 24 82Z" stroke="#3c5170" stroke-width="3.2"/>' +
        ci(54, 54, 6.6, "#f4a897", "#9c4f45", 2.2) +
        rt(24, 10, 60, 16, 5, "#c3d2e6", "#3c5170", 3.2) +
        rt(44, 4, 20, 8, 3, "#5f789c", "#3c5170", 2.4));
    },
    heartSticker: function () {
      return sv("0 0 44 44",
        '<path d="M22 39C11 31 4 25 4 16 4 10 9 6 14 6 18 6 21 8 22 11 23 8 26 6 30 6 35 6 40 10 40 16 40 25 33 31 22 39Z" fill="#f4a897" stroke="#9c4f45" stroke-width="3"/>' +
        '<path d="M11 15C11 11 14 9.5 16 10" stroke="#fcd3c7" stroke-width="3"/>');
    },
    washiTape: function () {
      return sv("0 0 76 40",
        '<path d="M4 8L72 6 74 34 6 36Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="2.4"/>' +
        '<path d="M18 8L12 36M32 7L26 35M46 7L40 35M60 6L54 34" stroke="#fcdde3" stroke-width="3.2"/>' +
        ci(38, 21, 2.8, "#f8d98f", "#b07a35", 1.4));
    },
    albumBook: function () {
      return sv("0 0 116 104",
        '<rect x="10" y="14" width="96" height="80" rx="8" fill="#cdb9ea"/>' +
        '<rect x="10" y="14" width="20" height="80" rx="8" fill="#9a83c4"/>' +
        '<path d="M30 14V94" stroke="#64538a" stroke-width="3"/>' +
        '<rect x="10" y="14" width="96" height="80" rx="8" stroke="#64538a" stroke-width="3.4"/>' +
        '<g transform="rotate(-4 66 54)"><rect x="44" y="32" width="44" height="42" rx="3" fill="#fbf1dc" stroke="#7a543f" stroke-width="2.6"/><rect x="50" y="38" width="32" height="24" fill="#b4d4ee" stroke="#4f7299" stroke-width="2"/><path d="M51 62L61 50L67 56L72 49L81 62Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="1.8"/><circle cx="75" cy="44" r="2.8" fill="#f8d98f"/></g>' +
        '<path d="M82 90V106L87 101 92 106V90Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.4"/>');
    },
    starTrail: function () {
      return sv("0 0 120 64",
        '<path d="M6 54C26 48 34 26 56 24 78 22 84 44 106 30" stroke="#84aed6" stroke-width="3.4" stroke-dasharray="0.1 8"/>' +
        '<g transform="translate(26 14) scale(.62)">' + sp(0, 0, 13, "#fbe3a4", "#c98f3f", 2.6) + '</g>' +
        '<g transform="translate(64 16)">' + sp(0, 0, 13, "#fbe3a4", "#c98f3f", 2.8) + '</g>' +
        '<g transform="translate(100 20) scale(.78)">' + sp(0, 0, 13, "#fbe3a4", "#c98f3f", 2.6) + '</g>' +
        ci(44, 42, 2.4, "#f6bfcc", "#b0627a", 1.4) + ci(84, 36, 2.6, "#a9d8c0", "#3f6e5c", 1.4));
    },
    shutterBtn: function () {
      return sv("0 0 56 56",
        '<path d="M28 2V7M28 49V54M2 28H7M49 28H54M9 9L12.5 12.5M43.5 43.5L47 47M47 9L43.5 12.5M12.5 43.5L9 47" stroke="#9c4f45" stroke-width="3"/>' +
        ci(28, 28, 20, "#f4a897", "#9c4f45", 3.4) +
        ci(28, 28, 13, "#fbd3c7", "#9c4f45", 2.4) +
        ci(28, 28, 5, "#f4a897", "#9c4f45", 2) +
        '<path d="M16 20C18 15 22 12 27 11" stroke="#fff8ec" stroke-width="2.6"/>');
    },
    filmCan: function () {
      return sv("0 0 64 64",
        ci(32, 32, 25, "#93caca", "#3c6a72", 3.2) +
        ci(32, 32, 17, "#fbf1dc", "#3c6a72", 2.4) +
        sp(32, 32, 10, "#f8d98f", "#b07a35", 2.2) +
        ci(32, 12, 1.8, "#c8e6e4") + ci(32, 52, 1.8, "#c8e6e4"));
    },
    photoPrint: function () {
      return sv("0 0 118 108",
        '<rect x="12" y="8" width="94" height="92" rx="4" fill="#fffaf0" stroke="#7a543f" stroke-width="3.2"/>' +
        '<rect x="22" y="18" width="74" height="54" fill="#b4d4ee"/>' +
        '<path d="M22 62C34 50 46 56 58 60 70 64 84 52 96 58V72H22Z" fill="#d9eaf8"/>' +
        '<rect x="22" y="18" width="74" height="54" stroke="#4f7299" stroke-width="2.6"/>' +
        '<path d="M40 66L52 42L64 66Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2.2"/>' +
        '<rect x="50" y="66" width="4" height="0" fill="#7a543f"/>' +
        ci(82, 32, 6, "#f8d98f", "#b07a35", 2.2) +
        '<path d="M59 92C54.5 88.5 52 85.5 52 82.5 52 80.2 53.8 78.6 56 78.6 57.4 78.6 58.5 79.4 59 80.6 59.5 79.4 60.6 78.6 62 78.6 64.2 78.6 66 80.2 66 82.5 66 85.5 63.5 88.5 59 92Z" fill="#f4a897" stroke="#9c4f45" stroke-width="1.8"/>' +
        '<g transform="rotate(26 98 12)"><rect x="82" y="6" width="30" height="11" rx="2" fill="#f6bfcc" stroke="#b0627a" stroke-width="2.2"/></g>');
    },

    /* ===== 3 拉胶卷 ===== */
    reel: function () {
      return sv("0 0 140 128",
        '<path d="M88 74C108 78 122 90 126 104L138 98C132 82 118 70 98 66Z" fill="#fbf1dc" stroke="#7a543f" stroke-width="2.8"/>' +
        ci(56, 56, 46, "#8fa5c4", "#3c5170", 3.6) +
        ci(56, 56, 36, "none", "#3c5170", 2.4) +
        ci(56, 30, 13, "#fbf1dc", "#3c5170", 2.6) + ci(81, 48, 13, "#fbf1dc", "#3c5170", 2.6) +
        ci(71.5, 77.5, 13, "#fbf1dc", "#3c5170", 2.6) + ci(40.5, 77.5, 13, "#fbf1dc", "#3c5170", 2.6) +
        ci(31, 48, 13, "#fbf1dc", "#3c5170", 2.6) +
        ci(56, 56, 9, "#f8d98f", "#3c5170", 2.8) +
        '<path d="M22 38C26 28 34 20 44 16" stroke="#c3d2e6" stroke-width="3"/>');
    },
    clapBoard: function () {
      return sv("0 0 104 96",
        '<rect x="12" y="36" width="80" height="52" rx="5" fill="#8fa5c4" stroke="#3c5170" stroke-width="3.2"/>' +
        '<rect x="12" y="34" width="80" height="13" rx="3" fill="#fbf1dc" stroke="#3c5170" stroke-width="3"/>' +
        '<path d="M30 36L22 46M50 36L42 46M70 36L62 46M90 36L82 46" stroke="#3c5170" stroke-width="3"/>' +
        '<g transform="rotate(-9 14 25)"><rect x="12" y="18" width="84" height="14" rx="3" fill="#fbf1dc" stroke="#3c5170" stroke-width="3"/><path d="M32 20L24 31M52 20L44 31M72 20L64 31M90 20L82 31" stroke="#3c5170" stroke-width="3"/></g>' +
        sp(52, 66, 13, "#f8d98f", "#b07a35", 2.4) +
        ci(30, 74, 2.4, "#fbf1dc") + ci(74, 74, 2.4, "#fbf1dc"));
    },
    ticket: function () {
      var tk = 'M20 22H140V34C133 34 133 44 140 44V52C133 52 133 62 140 62V70H20V62C27 62 27 52 20 52V44C27 44 27 34 20 34Z';
      return sv("0 0 160 80",
        '<g transform="rotate(-7 80 44)"><path d="' + tk + '" fill="#f8d98f" stroke="#a5743c" stroke-width="3"/></g>' +
        '<g transform="rotate(4 80 44)"><path d="' + tk + '" fill="#f6bfcc" stroke="#b0627a" stroke-width="3"/>' +
        sp(54, 46, 11, "#f8d98f", "#b07a35", 2.2) +
        '<path d="M104 24V68" stroke="#b0627a" stroke-width="2.6" stroke-dasharray="2 6"/>' +
        '<path d="M114 38H130M114 46H125M114 54H130" stroke="#b0627a" stroke-width="2.6"/></g>');
    },
    popcorn: function () {
      return sv("0 0 96 116",
        '<path d="M18 50H78L70 108H26Z" fill="#fffaf0"/>' +
        '<path d="M34 50L38 108H46L42 50Z" fill="#f4a897"/><path d="M56 50L58 108H64L62 50Z" fill="#f4a897"/>' +
        '<path d="M18 50H78L70 108H26Z" stroke="#9c4f45" stroke-width="3.2"/>' +
        '<path d="M18 54C8 46 10 32 22 30 22 18 38 14 46 22 54 12 72 16 72 28 86 28 90 44 80 52Z" fill="#fbe9c0" stroke="#b07a35" stroke-width="3"/>' +
        '<path d="M32 36C34 30 40 28 44 30M56 34C58 28 64 28 68 32" stroke="#d9a04e" stroke-width="2.4"/>');
    },
    soda: function () {
      return sv("0 0 64 104",
        '<path d="M44 4L38 32" stroke="#9c4f45" stroke-width="6.4"/><path d="M44 4L38 32" stroke="#f4a897" stroke-width="3.2"/>' +
        '<path d="M14 30H50L44 96H20Z" fill="#93caca"/>' +
        '<path d="M15.6 54H48.4L47.2 64H16.8Z" fill="#fbf1dc"/>' +
        '<path d="M14 30H50L44 96H20Z" stroke="#3c6a72" stroke-width="3.2"/>' +
        ci(28, 44, 2.4, "#fffaf0", "#3c6a72", 1.4) + ci(37, 40, 1.8, "#fffaf0", "#3c6a72", 1.4) +
        rt(10, 22, 44, 11, 4, "#fffaf0", "#3c6a72", 3));
    },
    leader: function () {
      return sv("0 0 60 60",
        ci(30, 30, 25, "#fbf1dc", "#7a543f", 3) +
        '<path d="M30 30V5A25 25 0 0 1 51.7 42.5Z" fill="#f8d98f" stroke="#7a543f" stroke-width="2.4"/>' +
        '<path d="M30 5V55M5 30H55" stroke="#7a543f" stroke-width="2.4"/>' +
        ci(30, 30, 15, "none", "#7a543f", 2.4) +
        ci(30, 30, 4.5, "#f4a897", "#9c4f45", 2));
    },
    strip: function () {
      var h = function (y) {
        var s = "", i, x;
        for (i = 0; i < 7; i++) { x = 10 + i * 16; s += '<rect x="' + x + '" y="' + y + '" width="8" height="4" rx="1" fill="#8fa5c4"/>'; }
        return s;
      };
      return sv("0 0 128 56",
        '<g transform="rotate(-8 64 28)">' +
        '<rect x="6" y="12" width="116" height="32" rx="4" fill="#fbf1dc" stroke="#7a543f" stroke-width="3"/>' +
        h(15) + h(37) +
        rt(30, 19, 26, 18, 2, "#b4d4ee", "#4f7299", 2.2) +
        rt(72, 19, 26, 18, 2, "#f6bfcc", "#b0627a", 2.2) +
        sp(43, 28, 6, "#f8d98f", "#b07a35", 1.6) +
        ci(85, 28, 4, "#f4a897", "#9c4f45", 1.6) +
        '</g>');
    },
    star5: function () {
      return sv("0 0 52 52",
        '<path d="M26 5L32.6 18.6 47.6 20.7 36.8 31.2 39.4 46.2 26 39.1 12.6 46.2 15.2 31.2 4.4 20.7 19.4 18.6Z" fill="#f8d98f" stroke="#b07a35" stroke-width="3"/>' +
        '<path d="M20 14C22 11 25 10 28 10.5" stroke="#fdeec4" stroke-width="2.6"/>');
    },
    twinkle: function () {
      return sv("0 0 40 40",
        sp(19, 21, 12, "#fbe3a4", "#c98f3f", 2.4) +
        sp(34, 8, 5.5, "#f4a897", "#9c4f45", 1.6) +
        ci(8, 34, 2.6, "#b4d4ee", "#4f7299", 1.6));
    },
    /* ===== 5 回忆录像带 ===== */
    vhsTape: function () {
      return sv("0 0 160 104",
        '<rect x="8" y="14" width="144" height="74" rx="8" fill="#8fa5c4" stroke="#3c5170" stroke-width="3.4"/>' +
        '<rect x="24" y="26" width="112" height="30" rx="4" fill="#fbf1dc" stroke="#3c5170" stroke-width="2.6"/>' +
        '<path d="M34 36H90M34 44H76" stroke="#8fa5c4" stroke-width="3"/>' +
        ci(122, 41, 4.5, "#f4a897", "#9c4f45", 1.8) +
        ci(58, 72, 13, "#5f789c", "#3c5170", 2.6) + ci(58, 72, 5, "#fbf1dc", "#3c5170", 2) +
        ci(102, 72, 13, "#5f789c", "#3c5170", 2.6) + ci(102, 72, 5, "#fbf1dc", "#3c5170", 2));
    },
    tvRetro: function () {
      return sv("0 0 100 86",
        '<path d="M36 22L22 6M52 22L64 6" stroke="#7a543f" stroke-width="3"/>' +
        rt(8, 20, 84, 56, 10, "#f8d98f", "#b07a35", 3.2) +
        '<path d="M22 76V82M78 76V82" stroke="#7a543f" stroke-width="3.6"/>' +
        rt(18, 29, 44, 34, 5, "#b4d4ee", "#3f5878", 2.8) +
        '<path d="M40 53C35.5 49.5 32.5 46.5 32.5 43.3 32.5 41 34.5 39.5 36.6 39.5 38 39.5 39.5 40.4 40 41.7 40.5 40.4 42 39.5 43.4 39.5 45.5 39.5 47.5 41 47.5 43.3 47.5 46.5 44.5 49.5 40 53Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2"/>' +
        '<path d="M23 35H28" stroke="#e3f0fa" stroke-width="2.4"/>' +
        ci(75, 36, 5, "#fbf1dc", "#b07a35", 2.6) + ci(75, 52, 5, "#fbf1dc", "#b07a35", 2.6) +
        '<path d="M68 64H82M68 69H78" stroke="#b07a35" stroke-width="2.4"/>');
    },
    testCard: function () {
      return sv("0 0 64 64",
        '<rect x="8" y="10" width="48" height="44" rx="5" fill="#fbf1dc"/>' +
        '<rect x="13" y="15" width="9.5" height="20" fill="#f4a897"/><rect x="22.5" y="15" width="9.5" height="20" fill="#f8d98f"/><rect x="32" y="15" width="9.5" height="20" fill="#a9d8c0"/><rect x="41.5" y="15" width="9.5" height="20" fill="#b4d4ee"/>' +
        '<rect x="8" y="10" width="48" height="44" rx="5" stroke="#7a543f" stroke-width="3"/>' +
        ci(20, 44, 3, "#f4a897", "#9c4f45", 1.8) + ci(32, 44, 3, "#f8d98f", "#b07a35", 1.8) + ci(44, 44, 3, "#a9d8c0", "#3f6e5c", 1.8));
    },
    tapeReel: function () {
      var sp2 = '<rect x="-3" y="-20" width="6" height="10" rx="3" fill="#e2b285" stroke="#7a543f" stroke-width="2.2"/>';
      return sv("0 0 54 54",
        ci(27, 27, 24, "#fbf1dc", "#7a543f", 3) +
        '<g transform="translate(27 27)">' + sp2 + sp2.replace('<rect ', '<rect transform="rotate(120)" ') + sp2.replace('<rect ', '<rect transform="rotate(240)" ') + ci(0, 0, 7, "#f4a897", "#9c4f45", 2.4) + '</g>');
    },
    cassette: function () {
      return sv("0 0 96 64",
        rt(6, 10, 84, 44, 7, "#f6bfcc", "#b0627a", 3.2) +
        rt(18, 16, 60, 15, 3, "#fbf1dc", "#b0627a", 2.2) +
        '<path d="M24 22H52M24 26.5H42" stroke="#d98ba0" stroke-width="2.2"/>' +
        rt(19, 34, 58, 14, 7, "#fbf1dc", "#b0627a", 2.4) +
        ci(34, 41, 4.5, "#f6bfcc", "#b0627a", 2) + ci(62, 41, 4.5, "#f6bfcc", "#b0627a", 2));
    },
    lightStar: function () {
      return sv("0 0 40 40",
        sp(20, 19, 15, "#fdeec4", "#d9a04e", 2.6) +
        ci(20, 19, 2.6, "#f4a897", "#9c4f45", 1.4) +
        ci(31, 32, 2, "#f8d98f", "#c98f3f", 1.2) + ci(8, 31, 1.8, "#b4d4ee", "#4f7299", 1.2));
    },

    /* ===== 6 刮霜窗 ===== */
    icicles: function () {
      return sv("0 0 160 64",
        '<path d="M22 22H40L30 54Z" fill="#d6ebf8" stroke="#5d86b3" stroke-width="2.4"/>' +
        '<path d="M50 22H64L56 40Z" fill="#d6ebf8" stroke="#5d86b3" stroke-width="2.4"/>' +
        '<path d="M72 22H94L82 58Z" fill="#d6ebf8" stroke="#5d86b3" stroke-width="2.4"/>' +
        '<path d="M104 22H118L110 44Z" fill="#d6ebf8" stroke="#5d86b3" stroke-width="2.4"/>' +
        '<path d="M126 22H144L135 36Z" fill="#d6ebf8" stroke="#5d86b3" stroke-width="2.4"/>' +
        '<path d="M8 10C34 2 60 16 86 10 112 4 138 14 152 10V22H8Z" fill="#e9f5fc" stroke="#5d86b3" stroke-width="2.8"/>' +
        '<path d="M30 6C40 5 48 8 56 10" stroke="#cfe8f8" stroke-width="2.4"/>' +
        '<path d="M76 30L79 46" stroke="#fffaf0" stroke-width="2.2"/>');
    },
    frostFlake: function () {
      var arms = 'M0-19V19M-16.5-9.5L16.5 9.5M-16.5 9.5L16.5-9.5';
      var br = 'M0-12L-5-16M0-12L5-16M0 12L-5 16M0 12L5 16';
      var g = function (c, w) { return '<g stroke="' + c + '" stroke-width="' + w + '"><path d="' + arms + '"/><g transform="rotate(60)"><path d="' + br + '"/></g><g transform="rotate(120)"><path d="' + br + '"/></g></g>'; };
      return sv("0 0 48 48",
        '<g transform="translate(24 24)">' + g("#5d86b3", 5.6) + g("#dceef9", 2.4) + ci(0, 0, 4.8, "#f8d98f", "#b07a35", 2.2) + '</g>');
    },
    starFrost: function () {
      return sv("0 0 40 40",
        sp(20, 20, 15, "#d9ecf8", "#6f99c4", 2.6) +
        ci(7, 31, 2.4, "#d9ecf8", "#6f99c4", 1.6) + ci(33, 7, 2.2, "#d9ecf8", "#6f99c4", 1.6));
    },
    iceCrystal: function () {
      return sv("0 0 44 56",
        '<path d="M22 4L39 14V38L22 54 5 38V14Z" fill="#cfe8f8" stroke="#5d86b3" stroke-width="3"/>' +
        '<path d="M22 5L14 20H30ZM14 20L22 53M30 20L22 53" stroke="#5d86b3" stroke-width="2.2" opacity=".85"/>' +
        '<path d="M10 22L11 33" stroke="#fffaf0" stroke-width="2.4"/>');
    },
    candleJar: function () {
      return sv("0 0 56 84",
        '<path d="M28 22C23 28 23 34 28 38 33 34 33 28 28 22Z" fill="#f8d98f" stroke="#c98f3f" stroke-width="2"/>' +
        '<path d="M28 30C26 32 26 35 28 36 30 35 30 32 28 30Z" fill="#f4a897"/>' +
        ci(17, 18, 1.8, "#f8d98f") + ci(40, 14, 1.6, "#f8d98f") +
        '<path d="M14 30H42V70C42 76 38 80 32 80H24C18 80 14 76 14 70Z" fill="#fbe6b4" stroke="#a5743c" stroke-width="2.8"/>' +
        '<path d="M18 46H38V70C38 74 35 76 32 76H24C21 76 18 74 18 70Z" fill="#fffaf0" stroke="#a5743c" stroke-width="2"/>' +
        '<path d="M12 30H44" stroke="#a5743c" stroke-width="3.4"/>' +
        '<path d="M28 38V44" stroke="#7a543f" stroke-width="2.2"/>');
    },
    tinyPine: function () {
      return sv("0 0 72 84",
        '<rect x="32" y="68" width="8" height="12" rx="2" fill="#d9a474" stroke="#7a543f" stroke-width="2.6"/>' +
        '<path d="M36 42L66 70H6Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="3"/>' +
        '<path d="M36 24L58 50H14Z" fill="#b8d9a8" stroke="#3f6e5c" stroke-width="3"/>' +
        '<path d="M36 8L50 30H22Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="3"/>' +
        '<path d="M11 64C13 59 19 56 24 52M61 64C59 59 53 56 48 52M18 45C21 40 25 36 29 32M54 45C51 40 47 36 43 32M25 26C27 22 30 18 33 14M47 26C45 22 42 18 39 14" stroke="#fffaf0" stroke-width="3.4"/>' +
        sp(36, 6, 6.5, "#f8d98f", "#b07a35", 1.8));
    },

    /* ===== 7 老虎机抽券 ===== */
    luckyStar: function () {
      return sv("0 0 110 64",
        '<path d="M46 20C62 26 78 34 100 42" stroke="#b07a35" stroke-width="11"/>' +
        '<path d="M46 20C62 26 78 34 100 42" stroke="#f8d98f" stroke-width="6"/>' +
        '<path d="M32 10L37.6 22.4 51 24 41.2 33.4 43.8 46.8 32 40.2 20.2 46.8 22.8 33.4 13 24 26.4 22.4Z" fill="#f8d98f" stroke="#b07a35" stroke-width="3"/>' +
        '<path d="M24 22C26 18 30 16 34 16" stroke="#fdeec4" stroke-width="2.6"/>' +
        ci(22, 10, 2.6, "#f6bfcc", "#b0627a", 1.4) + ci(76, 14, 2.4, "#f8d98f", "#b07a35", 1.4));
    },
    rainbow: function () {
      var arc = function (r) { return 'M' + (85 - r) + ' 86A' + r + ' ' + r + ' 0 0 1 ' + (85 + r) + ' 86'; };
      var b = [[68, "#f4a897", "#9c4f45"], [56, "#f8d98f", "#b07a35"], [44, "#a9d8c0", "#3f6e5c"], [32, "#b4d4ee", "#4f7299"], [20, "#f6bfcc", "#b0627a"]];
      var s = "", i;
      for (i = 0; i < b.length; i++) s += '<path d="' + arc(b[i][0]) + '" stroke="' + b[i][2] + '" stroke-width="15"/>';
      for (i = 0; i < b.length; i++) s += '<path d="' + arc(b[i][0]) + '" stroke="' + b[i][1] + '" stroke-width="10.6"/>';
      return sv("0 0 170 96",
        s +
        '<path d="M2 88C2 81 9 78 14 82 18 75 29 77 29 84 35 84 36 93 29 94H8C3 94 2 91 2 88Z" fill="#fffaf0" stroke="#7a543f" stroke-width="2.8"/>' +
        '<path d="M168 88C168 81 161 78 156 82 152 75 141 77 141 84 135 84 134 93 141 94H162C167 94 168 91 168 88Z" fill="#fffaf0" stroke="#7a543f" stroke-width="2.8"/>');
    },
    clover: function () {
      var leaf = 'M48 42C38 40 28 32 30 20 31 11 41 8 48 16 55 8 65 11 66 20 68 32 58 40 48 42Z';
      return sv("0 0 96 92",
        '<path d="M48 47C50 62 56 74 66 84" stroke="#4f8060" stroke-width="5"/>' +
        '<g fill="#a9d8c0" stroke="#3f6e5c" stroke-width="3">' +
        '<path d="' + leaf + '"/>' +
        '<path d="' + leaf + '" transform="rotate(90 48 42)"/>' +
        '<path d="' + leaf + '" transform="rotate(180 48 42)"/>' +
        '<path d="' + leaf + '" transform="rotate(270 48 42)"/>' +
        '</g>' + ci(48, 42, 5.5, "#f8d98f", "#b07a35", 2.2));
    },
    dice: function () {
      var pip = function (x, y) { return ci(x, y, 4, "#f4a897", "#9c4f45", 2); };
      return sv("0 0 88 88",
        '<g transform="rotate(-12 31 33)">' + rt(8, 10, 46, 46, 9, "#f8d98f", "#b07a35", 3) + pip(22, 24) + pip(40, 42) + pip(31, 33) + '</g>' +
        '<g transform="rotate(10 59 57)">' + rt(36, 34, 46, 46, 9, "#fffaf0", "#7a543f", 3) + pip(49, 47) + pip(69, 67) + pip(59, 57) + pip(69, 47) + pip(49, 67) + '</g>');
    },
    horseshoe: function () {
      var u = "M16 16C6 32 8 56 22 70 33 80 47 80 58 70 72 56 74 32 64 16";
      return sv("0 0 80 88",
        '<path d="' + u + '" stroke="#b07a35" stroke-width="17"/>' +
        '<path d="' + u + '" stroke="#f8d98f" stroke-width="11.4"/>' +
        ci(16, 32, 2.6, "#b07a35") + ci(16, 48, 2.6, "#b07a35") + ci(24, 62, 2.6, "#b07a35") + ci(37, 72, 2.6, "#b07a35") +
        ci(64, 32, 2.6, "#b07a35") + ci(64, 48, 2.6, "#b07a35") + ci(56, 62, 2.6, "#b07a35") + ci(43, 72, 2.6, "#b07a35") +
        sp(40, 40, 9, "#f4a897", "#9c4f45", 2));
    },
    luckyBag: function () {
      return sv("0 0 96 100",
        '<path d="M34 26C36 12 42 6 48 6 54 6 60 12 62 26Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="3"/>' +
        '<path d="M28 42C14 48 12 72 22 84 34 96 62 96 74 84 84 72 82 48 68 42Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="3.2"/>' +
        rt(26, 32, 44, 12, 5, "#f4a897", "#9c4f45", 2.8) +
        '<path d="M38 32C30 22 18 24 22 34 25 40 33 38 38 32Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.4"/>' +
        '<path d="M58 32C66 22 78 24 74 34 71 40 63 38 58 32Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.4"/>' +
        ci(48, 32, 4.5, "#f8d98f", "#b07a35", 2.4) +
        sp(48, 64, 13, "#f8d98f", "#b07a35", 2.4) +
        ci(30, 58, 2.2, "#fff8ec") + ci(66, 60, 2.2, "#fff8ec") + ci(48, 84, 2.2, "#fff8ec"));
    },
    coin: function () {
      return sv("0 0 40 40",
        ci(20, 20, 16, "#f8d98f", "#b07a35", 3) +
        ci(20, 20, 11, "none", "#d9a04e", 2) +
        sp(20, 20, 6.5, "#fdeec4", "#b07a35", 1.6));
    },
    cherry: function () {
      return sv("0 0 72 72",
        '<path d="M20 40C24 26 34 16 46 10M46 38C46 26 46 18 46 10" stroke="#4f8060" stroke-width="4"/>' +
        '<path d="M46 10C54 4 64 6 68 12 60 18 52 18 46 10Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2.4"/>' +
        ci(18, 52, 14, "#f2937f", "#8c4038", 3) + ci(48, 50, 13, "#f2937f", "#8c4038", 3) +
        '<path d="M10 48C11 43 15 40 20 40" stroke="#fcd3c7" stroke-width="2.8"/>' +
        '<path d="M41 46C42 42 45 40 49 39" stroke="#fcd3c7" stroke-width="2.6"/>');
    },
    fortuneCookie: function () {
      return sv("0 0 94 72",
        '<g transform="rotate(-16 47 20)"><rect x="28" y="12" width="38" height="14" rx="3" fill="#fffaf0" stroke="#7a543f" stroke-width="2.6"/><path d="M36 19H58" stroke="#d9a04e" stroke-width="2.2" stroke-dasharray="2 4"/></g>' +
        '<path d="M8 38C14 22 34 14 48 28 50 36 46 48 34 56 22 56 12 50 8 38Z" fill="#f8d98f" stroke="#b07a35" stroke-width="3"/>' +
        '<path d="M86 38C80 22 60 14 46 28 44 36 48 48 60 56 72 56 82 50 86 38Z" fill="#f8d98f" stroke="#b07a35" stroke-width="3"/>' +
        '<path d="M18 34C24 28 32 26 38 30M76 34C70 28 62 26 56 30" stroke="#d9a04e" stroke-width="2.4"/>' +
        ci(22, 58, 2.4, "#f4a897") + ci(74, 60, 2, "#f4a897"));
    },
    /* ===== 8 拼贴蛋糕 ===== */
    cupcake: function () {
      return sv("0 0 130 120",
        '<path d="M28 66H102L94 112H36Z" fill="#f6bfcc"/>' +
        '<path d="M44 66L47 112M57 66L58 112M71 66L71 112M85 66L82 112" stroke="#b0627a" stroke-width="2" opacity=".6"/>' +
        '<path d="M28 66H102L94 112H36Z" stroke="#b0627a" stroke-width="3.2"/>' +
        '<path d="M22 68C18 52 32 44 46 48 52 40 78 40 84 48 98 44 112 52 108 68Z" fill="#fff8ec" stroke="#a5743c" stroke-width="3"/>' +
        '<path d="M36 46C30 34 42 26 56 30 62 18 80 18 86 30 98 28 102 40 92 46Z" fill="#fff8ec" stroke="#a5743c" stroke-width="3"/>' +
        '<path d="M54 28C48 16 60 6 72 12 84 4 96 14 88 26 84 32 66 32 54 28Z" fill="#fff8ec" stroke="#a5743c" stroke-width="3"/>' +
        '<path d="M42 58L50 54M86 58L94 54" stroke="#f4a897" stroke-width="3.4"/>' +
        '<path d="M64 52L72 56M34 63L40 61" stroke="#a9d8c0" stroke-width="3.4"/>' +
        '<path d="M64 64L72 62" stroke="#f8d98f" stroke-width="3.4"/>' +
        ci(72, 10, 8, "#f2937f", "#8c4038", 2.8) +
        '<path d="M72 3C75 0 78 1 80 4" stroke="#4f8060" stroke-width="2.6"/>');
    },
    sugarStar: function () {
      return sv("0 0 44 44",
        sp(22, 22, 17, "#f6bfcc", "#b0627a", 2.8) +
        ci(22, 18, 2, "#fff8ec") + ci(15, 25, 1.8, "#fff8ec") + ci(27, 26, 1.8, "#fff8ec") + ci(22, 30, 1.6, "#fff8ec"));
    },
    strawberry: function () {
      return sv("0 0 56 62",
        '<path d="M28 16C42 14 50 24 46 38 42 50 34 58 28 58 22 58 14 50 10 38 6 24 14 14 28 16Z" fill="#f2937f" stroke="#8c4038" stroke-width="3"/>' +
        ci(22, 30, 1.7, "#fdeec4") + ci(34, 28, 1.7, "#fdeec4") + ci(28, 39, 1.7, "#fdeec4") + ci(18, 40, 1.7, "#fdeec4") + ci(38, 40, 1.7, "#fdeec4") + ci(28, 49, 1.7, "#fdeec4") +
        '<path d="M28 15C22 7 14 7 10 11 16 17 22 19 28 15Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2.2"/>' +
        '<path d="M28 15C34 7 42 7 46 11 40 17 34 19 28 15Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2.2"/>' +
        '<path d="M28 15C26 9 28 5 30 3" stroke="#3f6e5c" stroke-width="3"/>');
    },
    milkCarton: function () {
      return sv("0 0 58 76",
        '<path d="M22 18H36V26C42 30 44 36 44 44V66C44 70 42 72 38 72H20C16 72 14 70 14 66V44C14 36 16 30 22 26Z" fill="#e9f3fc"/>' +
        '<rect x="15" y="42" width="28" height="14" fill="#b4d4ee"/>' +
        '<path d="M22 18H36V26C42 30 44 36 44 44V66C44 70 42 72 38 72H20C16 72 14 70 14 66V44C14 36 16 30 22 26Z" stroke="#4f7299" stroke-width="3"/>' +
        '<path d="M29 53C26 50.6 24.4 48.8 24.4 46.8 24.4 45.3 25.6 44.4 26.9 44.4 27.8 44.4 28.6 45 29 45.8 29.4 45 30.2 44.4 31.1 44.4 32.4 44.4 33.6 45.3 33.6 46.8 33.6 48.8 32 50.6 29 53Z" fill="#fffaf0"/>' +
        '<path d="M20 38C20 35 21 34 22 33" stroke="#fffaf0" stroke-width="2.4"/>' +
        rt(21, 8, 16, 10, 3, "#b4d4ee", "#4f7299", 2.8));
    },
    honeyJar: function () {
      return sv("0 0 72 74",
        '<path d="M14 30C8 40 8 60 18 68 28 74 44 74 54 68 64 60 64 40 58 30Z" fill="#f8d98f" stroke="#a5743c" stroke-width="3.2"/>' +
        '<path d="M12 30C12 18 22 10 36 10 50 10 60 18 60 30Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="3"/>' +
        '<path d="M12 30C24 36 48 36 60 30" stroke="#b0627a" stroke-width="3.4"/>' +
        '<path d="M36 58C30.5 54 27.5 50.5 27.5 46.8 27.5 44.2 29.6 42.5 32 42.5 33.6 42.5 35.2 43.4 36 44.9 36.8 43.4 38.4 42.5 40 42.5 42.4 42.5 44.5 44.2 44.5 46.8 44.5 50.5 41.5 54 36 58Z" fill="#fffaf0" stroke="#a5743c" stroke-width="2.2"/>' +
        '<path d="M18 42C16 48 16 56 19 62" stroke="#fdeec4" stroke-width="2.6"/>');
    },
    candleStick: function () {
      return sv("0 0 48 78",
        '<path d="M24 6C18 13 18 20 24 24 30 20 30 13 24 6Z" fill="#f8d98f" stroke="#c98f3f" stroke-width="2.4"/>' +
        '<path d="M24 15C22 17 22 20 24 21 26 20 26 17 24 15Z" fill="#f4a897"/>' +
        '<path d="M24 30V24" stroke="#7a543f" stroke-width="2.6"/>' +
        '<rect x="17" y="30" width="14" height="34" rx="3" fill="#fffaf0"/>' +
        '<rect x="17" y="40" width="14" height="6" fill="#a9d8c0"/><rect x="17" y="52" width="14" height="6" fill="#a9d8c0"/>' +
        '<rect x="17" y="30" width="14" height="34" rx="3" stroke="#7a543f" stroke-width="3"/>' +
        '<path d="M12 64H36L33 72H15Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>');
    },
    whisk: function () {
      var w = "M62 38C84 8 122 8 134 38 122 68 84 68 62 38ZM62 38C86 18 118 18 132 38 118 58 86 58 62 38ZM62 38H132";
      return sv("0 0 150 76",
        rt(20, 28, 42, 20, 8, "#93caca", "#3c6a72", 3.2) +
        '<circle cx="14" cy="38" r="6" stroke="#3c6a72" stroke-width="3"/>' +
        '<path d="M54 28V48" stroke="#3c6a72" stroke-width="2.6"/>' +
        '<path d="' + w + '" stroke="#5d86b3" stroke-width="6.4"/>' +
        '<path d="' + w + '" stroke="#d9eaf8" stroke-width="2.8"/>');
    },
    rollingPin: function () {
      return sv("0 0 140 56",
        rt(4, 22, 24, 12, 4, "#d9a474", "#7a543f", 3) +
        rt(112, 22, 24, 12, 4, "#d9a474", "#7a543f", 3) +
        rt(26, 14, 88, 28, 10, "#f8d98f", "#a5743c", 3.2) +
        ci(46, 23, 2.4, "#fffaf0") + ci(62, 35, 2, "#fffaf0") + ci(82, 21, 2.2, "#fffaf0") + ci(98, 34, 2.2, "#fffaf0") +
        '<path d="M100 20C102 23 103 27 102 31" stroke="#fdeec4" stroke-width="2.4"/>');
    },
    sprinkles: function () {
      var cp = function (x1, y1, x2, y2, c, s) { var d = "M" + x1 + " " + y1 + "L" + x2 + " " + y2; return '<path d="' + d + '" stroke="' + s + '" stroke-width="9"/><path d="' + d + '" stroke="' + c + '" stroke-width="5"/>'; };
      return sv("0 0 120 44",
        cp(12, 20, 22, 12, "#f4a897", "#9c4f45") + cp(40, 32, 52, 30, "#a9d8c0", "#3f6e5c") + cp(64, 12, 76, 18, "#b4d4ee", "#4f7299") + cp(88, 32, 100, 26, "#f6bfcc", "#b0627a") + cp(102, 12, 112, 18, "#f8d98f", "#b07a35") + cp(20, 36, 28, 34, "#c9b6e8", "#64538a") +
        '<path d="M62 39C58.5 36 56.5 33.8 56.5 31.5 56.5 29.8 57.8 28.6 59.4 28.6 60.5 28.6 61.4 29.2 62 30.1 62.6 29.2 63.5 28.6 64.6 28.6 66.2 28.6 67.5 29.8 67.5 31.5 67.5 33.8 65.5 36 62 39Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2"/>');
    },

    /* ===== 9 礼物到了 ===== */
    goldTwinkle: function () {
      return sv("0 0 40 40",
        sp(20, 19, 15, "#fde3a0", "#c98f3f", 2.6) +
        ci(7, 33, 2.4, "#fdeec4", "#c98f3f", 1.4) + ci(33, 32, 2, "#f8d98f", "#b07a35", 1.4));
    },
    giftBox: function () {
      return sv("0 0 120 112",
        '<rect x="18" y="50" width="84" height="50" rx="6" fill="#f4a897" stroke="#9c4f45" stroke-width="3.2"/>' +
        '<rect x="50" y="50" width="20" height="50" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>' +
        '<rect x="12" y="34" width="96" height="20" rx="5" fill="#f8c9bc" stroke="#9c4f45" stroke-width="3.2"/>' +
        '<rect x="50" y="35" width="20" height="19" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>' +
        '<path d="M60 35C44 12 26 16 32 30 36 40 50 40 60 35Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>' +
        '<path d="M60 35C76 12 94 16 88 30 84 40 70 40 60 35Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>' +
        ci(60, 35, 7, "#fde3a0", "#b07a35", 2.8) +
        ci(28, 64, 2.6, "#fbd3c7") + ci(30, 88, 2.6, "#fbd3c7") + ci(92, 66, 2.6, "#fbd3c7") + ci(90, 88, 2.6, "#fbd3c7"));
    },
    bell: function () {
      return sv("0 0 64 68",
        ci(32, 40, 22, "#f8d98f", "#b07a35", 3.2) +
        '<path d="M11 40H53" stroke="#b07a35" stroke-width="2.6"/>' +
        ci(32, 50, 5, "#fffaf0", "#b07a35", 2.4) + ci(32, 50, 1.8, "#7a543f") +
        '<path d="M20 34C21 28 25 24 31 23" stroke="#fdeec4" stroke-width="3"/>' +
        '<path d="M32 18C24 8 12 12 16 20 19 26 27 25 32 18Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.4"/>' +
        '<path d="M32 18C40 8 52 12 48 20 45 26 37 25 32 18Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.4"/>' +
        ci(32, 18, 4.5, "#f4a897", "#9c4f45", 2.4));
    },
    ornament: function () {
      return sv("0 0 56 66",
        '<path d="M28 8C28 2 34 2 34 8" stroke="#b07a35" stroke-width="2.8"/>' +
        rt(22, 8, 12, 10, 2, "#f8d98f", "#b07a35", 2.6) +
        ci(28, 38, 22, "#f4a897", "#9c4f45", 3.2) +
        '<path d="M10 40C17 35 22 45 28 40 34 35 39 45 46 40" stroke="#fffaf0" stroke-width="4"/>' +
        '<path d="M15 32C16 26 20 22 26 21" stroke="#fbd3c7" stroke-width="3"/>' +
        ci(20, 51, 1.8, "#fbd3c7") + ci(36, 51, 1.8, "#fbd3c7"));
    },
    gingerbread: function () {
      return sv("0 0 76 86",
        '<circle cx="38" cy="22" r="13.5" fill="#e2b285" stroke="#7a543f" stroke-width="3"/>' +
        '<path d="M26 36H50C56 36 58 42 58 48V56L70 62C73 64 72 70 68 69L56 64V76C56 80 52 82 48 82H44V68H32V82H28C24 82 20 80 20 76V64L8 69C4 70 3 64 6 62L18 56V48C18 42 20 36 26 36Z" fill="#e2b285" stroke="#7a543f" stroke-width="3.2"/>' +
        '<path d="M32 25C34 29 42 29 44 25" stroke="#fffaf0" stroke-width="2.6"/>' +
        ci(33, 19, 2.2, "#6b4a3a") + ci(43, 19, 2.2, "#6b4a3a") +
        ci(38, 46, 2.8, "#f4a897", "#9c4f45", 1.6) + ci(38, 56, 2.8, "#f4a897", "#9c4f45", 1.6) +
        '<path d="M9 63L16 60M60 60L67 63M27 74V69M49 74V69" stroke="#fffaf0" stroke-width="2.6"/>');
    },
    bowRibbon: function () {
      return sv("0 0 84 64",
        '<path d="M40 30C34 42 26 50 16 58L28 57 34 62C38 52 42 42 44 34Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.6"/>' +
        '<path d="M44 30C50 42 58 50 68 58L56 57 50 62C46 52 42 42 40 34Z" fill="#f4a897" stroke="#9c4f45" stroke-width="2.6"/>' +
        '<path d="M42 26C30 8 8 10 10 26 12 40 30 40 42 26Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>' +
        '<path d="M42 26C54 8 76 10 74 26 72 40 54 40 42 26Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.8"/>' +
        '<path d="M18 24C22 20 30 20 36 26M66 24C62 20 54 20 48 26" stroke="#b07a35" stroke-width="2"/>' +
        ci(42, 26, 7, "#fde3a0", "#b07a35", 2.8));
    },
    snowGlobe: function () {
      return sv("0 0 56 66",
        ci(28, 28, 21, "#cfe4f5", "#4f7299", 3.2) +
        '<path d="M28 15L37 34H19Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2.2"/>' +
        '<path d="M11 38C16 34 22 37 28 37 34 37 40 34 45 38 44 44 36 47 28 47 20 47 12 44 11 38Z" fill="#fffaf0"/>' +
        ci(18, 22, 1.8, "#fffaf0") + ci(38, 20, 1.8, "#fffaf0") + ci(32, 30, 1.6, "#fffaf0") +
        '<path d="M14 24C15 17 20 13 26 12" stroke="#fffaf0" stroke-width="3"/>' +
        '<path d="M14 49H42L45 60H11Z" fill="#d9a474" stroke="#7a543f" stroke-width="3"/>' +
        ci(28, 55, 2.4, "#fdeec4", "#a5743c", 1.6));
    },
    pineCone: function () {
      return sv("0 0 52 68",
        '<path d="M26 6C38 10 46 26 42 44 40 56 34 62 26 62 18 62 12 56 10 44 6 26 14 10 26 6Z" fill="#d9a474" stroke="#7a543f" stroke-width="3"/>' +
        '<path d="M18 18C22 22 30 22 34 18M14 28C20 34 32 34 38 28M12 40C20 46 32 46 40 40M16 52C22 56 30 56 36 52" stroke="#7a543f" stroke-width="2.6" opacity=".8"/>' +
        '<path d="M26 8C20 2 14 2 10 4 14 10 20 12 26 8Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2"/>' +
        '<path d="M26 8C32 2 38 2 42 4 38 10 32 12 26 8Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2"/>');
    },
    stocking: function () {
      return sv("0 0 64 80",
        '<path d="M20 24H44V46C44 52 48 56 54 60 60 64 58 74 48 74H34C24 74 20 66 20 56Z" fill="#f4a897" stroke="#9c4f45" stroke-width="3.2"/>' +
        sp(32, 42, 7, "#fdeec4", "#b07a35", 1.8) +
        '<path d="M40 68C44 64 50 64 54 68" stroke="#fbd3c7" stroke-width="2.6"/>' +
        rt(17, 10, 30, 14, 3, "#fbf1dc", "#7a543f", 3) +
        '<path d="M24 14V20M30 14V20M36 14V20M42 14V20" stroke="#e2b285" stroke-width="2"/>');
    },

    /* ===== 10 手写信 ===== */
    quill: function () {
      return sv("0 0 150 110",
        '<path d="M22 102C44 78 78 46 124 13" stroke="#b0627a" stroke-width="3.4"/>' +
        '<path d="M42 78C52 50 88 22 124 12 131 30 120 52 98 68 78 82 60 90 42 78Z" fill="#fffaf0" stroke="#7a543f" stroke-width="3"/>' +
        '<path d="M92 56C104 40 116 26 124 12 131 30 120 52 100 66 96 60 94 58 92 56Z" fill="#e2d7f4" stroke="#64538a" stroke-width="2.4"/>' +
        '<path d="M56 62L74 54M68 52L86 44M80 42L96 34" stroke="#b0627a" stroke-width="2.2" opacity=".7"/>' +
        '<path d="M44 76C48 82 46 88 40 90L16 106 30 84C32 78 38 74 44 76Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.6"/>' +
        ci(37, 88, 2, "#7a543f"));
    },
    waxSeal: function () {
      return sv("0 0 64 64",
        '<path d="M32 5C42 3 52 9 54 19 61 27 59 40 53 46 49 56 37 61 28 57 18 57 8 49 7 39 3 28 9 16 19 12 24 8 28 5 32 5Z" fill="#ee8c7c" stroke="#8c4038" stroke-width="3.2"/>' +
        ci(31, 32, 15, "#f4a897", "#8c4038", 2.4) +
        '<path d="M31 41C25 36 21 33 21 28.5 21 25.8 23.2 24 25.6 24 27.3 24 29 25 31 27 33 25 34.7 24 36.4 24 38.8 24 41 25.8 41 28.5 41 33 37 36 31 41Z" fill="#fffaf0" stroke="#8c4038" stroke-width="2"/>' +
        '<path d="M14 20C16 14 21 10 27 9" stroke="#fbd3c7" stroke-width="2.8"/>');
    },
    inkBottle: function () {
      return sv("0 0 74 60",
        '<path d="M20 22H54V50C54 54 51 56 47 56H27C23 56 20 54 20 50Z" fill="#8fa5c4" stroke="#3c5170" stroke-width="3.2"/>' +
        rt(28, 10, 18, 12, 1, "#c3d2e6", "#3c5170", 3) +
        rt(26, 2, 22, 9, 2, "#5f789c", "#3c5170", 3) +
        rt(26, 32, 22, 14, 2, "#fbf1dc", "#3c5170", 2.2) +
        sp(37, 39, 6, "#f8d98f", "#b07a35", 1.8) +
        '<path d="M62 26C58 32 58 38 62 42 66 38 66 32 62 26Z" fill="#5f789c" stroke="#3c5170" stroke-width="2.2"/>');
    },
    stampSmall: function () {
      return sv("0 0 62 74",
        rt(8, 8, 46, 58, 3, "#fffaf0", "#7a543f", 2.8) +
        rt(14, 14, 34, 42, 2, "#b4d4ee", "#4f7299", 2.2) +
        '<path d="M31 30L39 48H23Z" fill="#a9cf9f" stroke="#3f6e5c" stroke-width="2"/>' +
        rt(29, 48, 4, 4, 1, "#d9a474", "#7a543f", 1.6) +
        ci(41, 22, 3.4, "#f8d98f", "#b07a35", 1.6) +
        '<path d="M16 60H46" stroke="#d9a04e" stroke-width="2.4" stroke-dasharray="2 4"/>');
    },
    envelopeSmall: function () {
      return sv("0 0 140 96",
        '<path d="M10 32L70 6 130 32Z" fill="#f6bfcc" stroke="#7a543f" stroke-width="3.2"/>' +
        '<rect x="34" y="12" width="72" height="34" rx="3" fill="#fffaf0" stroke="#a5743c" stroke-width="2.6"/>' +
        '<path d="M70 31C66.8 28.3 65 26.4 65 24.3 65 22.7 66.2 21.6 67.7 21.6 68.7 21.6 69.5 22.2 70 23 70.5 22.2 71.3 21.6 72.3 21.6 73.8 21.6 75 22.7 75 24.3 75 26.4 73.2 28.3 70 31Z" fill="#f4a897" stroke="#9c4f45" stroke-width="1.8"/>' +
        '<path d="M10 32H130V86H10Z" fill="#fbf1dc" stroke="#7a543f" stroke-width="3.2"/>' +
        '<path d="M10 86L54 58M130 86L86 58" stroke="#a5743c" stroke-width="2.4"/>');
    },
    paperPlane: function () {
      return sv("0 0 76 56",
        '<path d="M2 49C8 51 12 48 16 44" stroke="#84aed6" stroke-width="3" stroke-dasharray="0.1 7"/>' +
        '<path d="M72 9L14 31 38 36 46 51 54 37Z" fill="#fffaf0" stroke="#7a543f" stroke-width="3"/>' +
        '<path d="M38 36L46 51 54 37Z" fill="#e7dcf7" stroke="#7a543f" stroke-width="2.4"/>' +
        '<path d="M72 9L38 36" stroke="#a5743c" stroke-width="2.4"/>');
    },
    postmark: function () {
      return sv("0 0 58 58",
        '<circle cx="22" cy="29" r="17" stroke="#b0627a" stroke-width="3"/>' +
        '<circle cx="22" cy="29" r="11.5" stroke="#b0627a" stroke-width="2.2"/>' +
        sp(22, 29, 6.5, "#f6bfcc", "#b0627a", 1.8) +
        '<path d="M42 20C46 16 50 24 54 20M42 29C46 25 50 33 54 29M42 38C46 34 50 42 54 38" stroke="#b0627a" stroke-width="2.8"/>');
    },
    fountainPen: function () {
      return sv("0 0 116 64",
        rt(14, 24, 64, 16, 8, "#93caca", "#3c6a72", 3.2) +
        rt(66, 24, 12, 16, 0, "#f8d98f", "#b07a35", 2.4) +
        '<path d="M92 26L110 32 92 38 86 32Z" fill="#f8d98f" stroke="#b07a35" stroke-width="2.6"/>' +
        rt(78, 26, 14, 12, 0, "#c8e6e4", "#3c6a72", 2.8) +
        '<path d="M94 32H103" stroke="#b07a35" stroke-width="2"/>' +
        ci(112, 42, 2.6, "#5f789c", "#3c5170", 1.4) +
        '<path d="M24 28H40" stroke="#c8e6e4" stroke-width="2.4"/>');
    },
    inkStar: function () {
      return sv("0 0 40 40",
        sp(20, 19, 15, "#fdeec4", "#c98f3f", 2.6) +
        ci(33, 32, 2.6, "#8fa5c4", "#3c5170", 1.4) + ci(8, 31, 2, "#cdb9ea", "#64538a", 1.4));
    },
    paperClip: function () {
      var c = "M22 50V16C22 8 34 8 34 16V46C34 56 18 56 18 46V18C18 12 28 12 28 18V42";
      return sv("0 0 44 60",
        '<path d="' + c + '" stroke="#9c4f45" stroke-width="7.4"/>' +
        '<path d="' + c + '" stroke="#f4a897" stroke-width="3.4"/>');
    },
    ribbonBookmark: function () {
      return sv("0 0 44 72",
        '<path d="M12 6H32V66L22 58 12 66Z" fill="#f6bfcc" stroke="#b0627a" stroke-width="3"/>' +
        '<path d="M12 14H32" stroke="#fcdde3" stroke-width="2.6" stroke-dasharray="2 5"/>' +
        sp(22, 32, 7.5, "#fdeec4", "#b07a35", 1.8));
    },
    inkSwirl: function () {
      var w = "M6 44C18 18 40 10 52 24 60 34 50 46 40 40 32 34 40 22 56 22 74 22 84 34 104 26";
      return sv("0 0 110 58",
        '<path d="' + w + '" stroke="#64538a" stroke-width="7.4"/>' +
        '<path d="' + w + '" stroke="#cdb9ea" stroke-width="3.4"/>' +
        ci(100, 42, 3, "#f6bfcc", "#b0627a", 1.6) + ci(88, 48, 2.2, "#f8d98f", "#b07a35", 1.4));
    }
  };
  /* ---------- 字体：需要时补上龙藏体和 Caveat Brush（有的关卡原本没引） ---------- */
  function ensureFonts(cn, en) {
    try {
      if (!document.querySelector('link[href*="lc.css"]')) {
        var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "fonts/lc.css"; (document.head || document.documentElement).appendChild(l);
      }
      var hasCav = false, sts = document.querySelectorAll("style");
      for (var i = 0; i < sts.length; i++) { if (/Caveat Brush/.test(sts[i].textContent || "")) { hasCav = true; break; } }
      if (!hasCav) {
        var s = document.createElement("style");
        s.textContent = "@font-face{font-family:'Caveat Brush';src:url(fonts/hand/caveat-brush.woff2) format('woff2');font-display:swap}";
        (document.head || document.documentElement).appendChild(s);
      }
      if (document.fonts && document.fonts.load) {
        try { document.fonts.load('24px "Long Cang"', cn || "雪落下来").catch(function () {}); } catch (e) {}
        try { document.fonts.load('20px "Caveat Brush"', en || "snow").catch(function () {}); } catch (e) {}
      }
    } catch (e) {}
  }

  /* ---------- 样式 ---------- */
  function injectCSS() {
    if (document.getElementById("wd-css")) return;
    var c = document.createElement("style"); c.id = "wd-css";
    c.textContent =
      ".wd-layer{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden;--u:calc(100vw / 1280);color:var(--wd-c,#fff);z-index:var(--wd-z,40);transition:opacity .45s ease}" +
      ".wd-layer.wd-fixed{position:fixed}" +
      ".wd-layer.wd-hide{opacity:0}" +
      ".wd-it{position:absolute;pointer-events:none;opacity:0;transition:opacity .9s ease}" +
      ".wd-it.wd-in{opacity:var(--o,.86)}" +
      ".wd-it.wd-cover.wd-off,.wd-hi.wd-cover.wd-off{opacity:0}" +
      ".wd-it svg{display:block;width:100%;height:auto;overflow:visible}" +
      ".wd-it.wd-sh svg{filter:drop-shadow(0 1px 1.1px var(--wd-sh, rgba(104,74,44,.5)))}" +
      ".wd-layer.wd-snow .wd-hi.wd-hi-s b{color:#1c3a5e;text-shadow:0 1px 0 rgba(255,255,255,.7)}" +
      ".wd-layer.wd-snow .wd-hi.wd-hi-s i{color:#41688f;opacity:.95}" +
      ".wd-layer.wd-dealt .wd-it.wd-pull,.wd-layer.wd-dealt .wd-hi.wd-pull{opacity:0}" +
      ".wd-in2{display:block;transform-origin:50% 50%}" +
      ".wd-tw .wd-in2{animation:wdTw 3.6s ease-in-out infinite alternate}" +
      "@keyframes wdTw{from{opacity:.6;transform:scale(.9) rotate(-4deg)}to{opacity:1;transform:scale(1.08) rotate(4deg)}}" +
      ".wd-hi{position:absolute;pointer-events:none;white-space:nowrap;line-height:1.06;opacity:0;transition:opacity 1.1s ease}" +
      ".wd-hi.wd-in{opacity:var(--o,.95)}" +
      ".wd-hi b{display:block;font-family:'Long Cang','Kaiti SC','STKaiti','KaiTi',cursive;font-weight:400;font-size:calc(var(--sz,32) * var(--u));letter-spacing:.02em;color:var(--hc,inherit);text-shadow:var(--ts,none)}" +
      ".wd-hi i{display:block;font-family:'Caveat Brush','Long Cang',cursive;font-style:normal;font-size:calc(var(--sz,32) * var(--u) * .64);letter-spacing:.04em;margin-top:calc(1 * var(--u));color:var(--ec,var(--hc,inherit));opacity:.92;text-shadow:var(--ts,none)}" +
      "@media (prefers-reduced-motion: reduce){.wd-tw .wd-in2{animation:none}.wd-it,.wd-hi{transition:none}}";
    (document.head || document.documentElement).appendChild(c);
  }

  var pending = [];
  var timers = [];
  function clearTimers() { for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]); timers = []; pending = []; }

  function newLayer(cfg) {
    var layer = document.createElement("div");
    layer.className = "wd-layer" + (cfg.host ? "" : " wd-fixed");
    layer.setAttribute("aria-hidden", "true");
    layer.style.zIndex = cfg.z != null ? cfg.z : 40;
    layer.style.setProperty("--wd-c", cfg.line || "#fff");
    if (cfg.shc) layer.style.setProperty("--wd-sh", cfg.shc);
    if (cfg.unit) layer.style.setProperty("--u", cfg.unit);
    if (cfg.flt) layer.style.filter = cfg.flt;
    return layer;
  }

  function makeLayer(cfg) {
    var layer = newLayer(cfg);
    var host = cfg.host ? document.querySelector(cfg.host) : document.body;
    if (!host) return null;
    var target = layerTarget(cfg, host);
    if (!target) return null;
    if (cfg.front) target.insertBefore(layer, target.firstChild); else target.appendChild(layer);
    return layer;
  }

  /* 涂鸦挂在场景自己的“世界”节点里（mount），跟着镜头缩放平移、被前景道具遮挡；
     没有 mount 的关卡仍旧挂在 #stage 上 */
  function layerTarget(cfg, host) {
    if (cfg.mount) { var m = host.querySelector(cfg.mount); if (m) return m; }
    return host;
  }

  function px(it, layer, idx, cfg, out) {
    var el;
    if (it.hi) {
      el = document.createElement("div"); el.className = "wd-hi" + (it.s ? " wd-hi-s" : "");
      var b = document.createElement("b"), i = document.createElement("i");
      b.textContent = it.hi[0]; i.textContent = it.hi[1] || "";
      el.appendChild(b); el.appendChild(i);
      el.style.setProperty("--sz", it.sz || 32);
      if (it.c) el.style.setProperty("--hc", it.c);
      if (it.ec) el.style.setProperty("--ec", it.ec);
      if (it.ts || cfg.ts) el.style.setProperty("--ts", it.ts || cfg.ts);
      el.style.setProperty("--o", it.o != null ? it.o : 0.95);
    } else {
      var f = S[it.k]; if (!f) return;
      el = document.createElement("div");
      el.className = "wd-it" + (it.sh || cfg.sh ? " wd-sh" : "") + (it.tw ? " wd-tw" : "");
      el.style.width = "calc(" + it.w + " * var(--u))";
      if (it.c) el.style.color = it.c;
      el.style.setProperty("--o", it.o != null ? it.o : 0.86);
      var tr = ""; if (it.r) tr += "rotate(" + it.r + "deg)"; if (it.fx) tr += " scaleX(-1)";
      if (tr) el.style.transform = tr;
      el.innerHTML = '<div class="wd-in2">' + f(it) + "</div>";
      if (it.d) el.querySelector(".wd-in2").style.animationDelay = it.d + "s";
    }
    el.style.left = "calc(" + it.x + " * var(--u))";
    el.style.top = "calc(" + it.y + " * var(--u))";
    if (it.cover) el.className += " wd-cover";
    if (it.pull) el.className += " wd-pull";
    layer.appendChild(el);
    (out || pending).push([el, 160 + idx * 50]);
  }

  function reveal() {
    if (!pending.length) return;
    var list = pending.slice(); pending.length = 0;
    if (reduce) { list.forEach(function (p) { p[0].classList.add("wd-in"); }); return; }
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        list.forEach(function (p) { timers.push(setTimeout(function () { p[0].classList.add("wd-in"); }, p[1])); });
      });
    });
  }

  var built = null, obs = null;
  /* 封皮涂鸦（cfg.lids）：把带 cover 标记的几笔复制进每块“盖子”里（如 s_open 的包装纸），
     跟着盖子一起被撕开、被裁切、被移走 */
  function fillLid(cfg, par) {
    var ch = par.children;
    for (var i = 0; i < ch.length; i++) if (ch[i].classList && ch[i].classList.contains("wd-layer")) return;
    var layer = newLayer({ host: cfg.host || "_", z: 5, line: cfg.line, ts: cfg.ts, shc: cfg.shc, unit: cfg.unit, flt: cfg.flt });
    par.appendChild(layer);
    var out = [];
    for (var j = 0, k = 0; j < cfg.items.length; j++) if (cfg.items[j].cover) px(cfg.items[j], layer, k++, cfg, out);
    if (reduce) { out.forEach(function (p) { p[0].classList.add("wd-in"); }); return; }
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        out.forEach(function (p) { p[0].style.transitionDelay = Math.min(1.4, p[1] / 1000) + "s"; p[0].classList.add("wd-in"); });
      });
    });
  }
  function build(cfg) {
    clearTimers();
    if (obs) { try { obs.disconnect(); } catch (e) {} obs = null; }
    if (built && built.parentNode) built.parentNode.removeChild(built);
    built = makeLayer(cfg);
    if (!built) return;
    /* 有些关卡会整块重建 #stage（reset / 切场）或稍后才生成 .world，把图层重新挂回该在的位置 */
    if (cfg.host) {
      var host = document.querySelector(cfg.host);
      if (host) {
        var syncCover = null, syncDealt = null, syncHide = null, syncLids = null;
        /* 注意：classList 的 add/remove/toggle 即使结果没变也可能写一次 class 属性并触发下面的 observer，
           所以每处都先比对再改，避免“改 → 回调 → 再改”的死循环 */
        function setCls(el, name, on) {
          if (el.classList.contains(name) !== on) el.classList.toggle(name, on);
        }
        if (cfg.lids) {
          syncLids = function () {
            var st = document.querySelector(cfg.host); if (!st) return;
            var ps = st.querySelectorAll(cfg.lids);
            for (var i = 0; i < ps.length; i++) fillLid(cfg, ps[i]);
          };
          syncLids();
        }
        if (cfg.coverSync) {
          syncCover = function () {
            var g = host.querySelector(".gate");
            var cov = !!(g && g.querySelectorAll(".half2").length >= 3);
            var shut = !!host.querySelector(".closed.on");
            setCls(built, "wd-snow", !cov && !shut);
            var ch = built.children;
            for (var i = 0; i < ch.length; i++) {
              if (ch[i].classList.contains("wd-cover")) setCls(ch[i], "wd-off", !cov);
            }
          };
          syncCover();
        }
        if (cfg.dealtOn) {
          syncDealt = function () { setCls(built, "wd-dealt", !!host.querySelector(cfg.dealtOn)); };
          syncDealt();
        }
        if (cfg.hideWhen) {
          syncHide = function () { setCls(built, "wd-hide", !!cfg.hideWhen(host)); };
          syncHide();
          timers.push(setInterval(syncHide, 160));
        }
        try {
          obs = new MutationObserver(function () {
            if (built) {
              var h = document.querySelector(cfg.host);
              if (h) {
                var t = layerTarget(cfg, h);
                if (t && built.parentNode !== t) { if (cfg.front) t.insertBefore(built, t.firstChild); else t.appendChild(built); }
              }
            }
            if (syncLids) syncLids();
            if (syncCover) syncCover();
            if (syncDealt) syncDealt();
            if (syncHide) syncHide();
          });
          obs.observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
        } catch (e) {}
      }
    }
    var items = cfg.items || [];
    for (var i = 0; i < items.length; i++) {
      if (cfg.lids && items[i].cover) continue;
      px(items[i], built, i, cfg);
    }
    var firstCn = "", firstEn = "";
    for (var j = 0; j < items.length; j++) {
      if (items[j].hi && !(cfg.lids && items[j].cover)) { firstCn = items[j].hi[0]; firstEn = items[j].hi[1] || ""; break; }
    }
    ensureFonts(firstCn, firstEn);
    reveal();
  }

  /* ---------- 各关卡摆位（1280×720 设计坐标） ---------- */
  var SC = {
    /* 0 拆礼物封面：牛皮纸底；cover 标记的涂鸦复制进包装纸盖子里，跟着撕开的两半一起飞走；
       其余几笔留在 #stage 层上，撕开后才是雪白底 */
    open: {
      host: "#stage", z: 75, line: "#fffaf0", ts: "0 1px 6px rgba(60,35,15,.45)", coverSync: 1, lids: ".gate .half2 > .lay2",
      items: [
        { k: "pineSprig", x: 34, y: 44, w: 150, o: 0.9, cover: 1 },
        { k: "starPuff", x: 206, y: 56, w: 26, o: 0.95, tw: 1, d: -0.6, cover: 1 },
        { k: "starPuff", x: 258, y: 104, w: 18, o: 0.9, tw: 1, d: -1.4, cover: 1 },
        { k: "iceFlake", x: 34, y: 206, w: 44, o: 0.86, cover: 1 },
        { k: "giftTag", x: 40, y: 362, w: 74, r: -6, o: 0.9, cover: 1 },
        { k: "twineSpool", x: 198, y: 368, w: 80, r: 4, o: 0.88, cover: 1 },
        { k: "peppermint", x: 222, y: 476, w: 50, r: 8, o: 0.9, cover: 1 },
        { k: "iceFlake", x: 304, y: 430, w: 36, o: 0.82, cover: 1 },
        { k: "cocoaMug", x: 44, y: 500, w: 94, o: 0.88, cover: 1 },
        { k: "ribbonCurl", x: 176, y: 570, w: 104, r: 6, o: 0.88, cover: 1 },
        { k: "starPuff", x: 306, y: 556, w: 20, o: 0.9, tw: 1, cover: 1 },
        { k: "bunting", x: 936, y: 52, w: 176, o: 0.88 },
        { k: "starPuff", x: 1120, y: 40, w: 22, o: 0.95, tw: 1, d: -0.6 },
        { k: "partyHat", x: 1204, y: 50, w: 62, r: 3, o: 0.88 },
        { k: "balloon", x: 1148, y: 132, w: 40, r: 4, o: 0.86 },
        { k: "starPuff", x: 1222, y: 140, w: 18, o: 0.9, tw: 1, d: -1.8 },
        { k: "starPuff", x: 1046, y: 144, w: 16, o: 0.86, tw: 1, d: -2.6 },
        { k: "wishJar", x: 926, y: 452, w: 60, o: 0.88 },
        { k: "sparkler", x: 1012, y: 448, w: 84, o: 0.88 },
        { k: "starPuff", x: 1110, y: 452, w: 18, o: 0.9, tw: 1, d: -1.5 },
        { k: "balloonPair", x: 1150, y: 450, w: 88, o: 0.86 },
        { k: "starPuff", x: 1232, y: 424, w: 16, o: 0.88, tw: 1, d: -2.8 }
      ]
    },
    /* 1 拍立得：雪白底，相机小物绕边落笔（压在相纸/礼物层下面） */
    pola: {
      host: "#stage", z: 1, ts: "0 1px 0 rgba(255,255,255,.7)",
      items: [
        { k: "camMini", x: 90, y: 226, w: 152, r: -2, o: 0.88 },
        { k: "flashStar", x: 286, y: 222, w: 42, o: 0.9, tw: 1, d: -1.2 },
        { k: "flashStar", x: 650, y: 252, w: 28, o: 0.88, tw: 1, d: -2.4 },
        { k: "filmRoll", x: 520, y: 26, w: 86, r: 8, o: 0.86 },
        { k: "heartSticker", x: 770, y: 140, w: 34, r: 10, o: 0.9 },
        { k: "washiTape", x: 54, y: 446, w: 62, r: -14, o: 0.88 },
        { k: "photoPrint", x: 88, y: 520, w: 108, r: -5, o: 0.88 },
        { k: "albumBook", x: 254, y: 552, w: 102, r: -4, o: 0.86 },
        { k: "starTrail", x: 548, y: 360, w: 110, r: 6, o: 0.86 },
        { k: "shutterBtn", x: 624, y: 582, w: 44, o: 0.88 },
        { k: "filmCan", x: 468, y: 606, w: 52, r: 8, o: 0.86 },
        { hi: ["", "press the shutter for the birthday star."], x: 118, y: 132, sz: 30, r: -1.5, o: 0.9, c: "#2c527a" }
      ]
    },
    /* 3 胶片：淡蓝天空，放映机小物绕边 */
    film: {
      host: "#stage", z: 4,
      items: [
        { k: "reel", x: 860, y: 36, w: 138, o: 0.86 },
        { k: "star5", x: 816, y: 58, w: 28, o: 0.9, tw: 1, d: -1.4 },
        { k: "star5", x: 1070, y: 38, w: 40, o: 0.9, tw: 1, d: -1.1 },
        { k: "star5", x: 1140, y: 116, w: 28, o: 0.88, tw: 1, d: -2.3 },
        { k: "star5", x: 1200, y: 56, w: 22, o: 0.86, tw: 1, d: -3.1 },
        { k: "twinkle", x: 1214, y: 166, w: 30, o: 0.88, tw: 1, d: -1.4 },
        { k: "twinkle", x: 786, y: 146, w: 26, o: 0.86, tw: 1, d: -2.2 },
        { k: "ticket", x: 952, y: 172, w: 148, r: -4, o: 0.86 },
        { k: "clapBoard", x: 1150, y: 312, w: 92, r: 6, o: 0.88 },
        { k: "popcorn", x: 1190, y: 540, w: 84, r: 3, o: 0.86 },
        { k: "soda", x: 900, y: 556, w: 50, r: 6, o: 0.86 },
        { k: "leader", x: 1010, y: 588, w: 50, r: 6, o: 0.86 },
        { k: "strip", x: 1062, y: 512, w: 110, r: 4, o: 0.86 },
        { k: "star5", x: 852, y: 634, w: 28, o: 0.9, tw: 1, d: -1.8 },
        { k: "star5", x: 1236, y: 466, w: 26, o: 0.88, tw: 1, d: -2.8 }
      ]
    },
    /* 5 录像带老电视：夜里蓝墙；挂进 .world，跟着镜头推近，被电视/柜子/录像带挡住 */
    tv: {
      host: "#stage", mount: ".world", z: 1, ts: "0 1px 4px rgba(20,34,64,.45)",
      items: [
        { k: "vhsTape", x: 1002, y: 22, w: 148, r: 4, o: 0.88 },
        { k: "tapeReel", x: 906, y: 20, w: 46, r: 10, o: 0.86 },
        { k: "lightStar", x: 954, y: 76, w: 24, o: 0.9, tw: 1 },
        { k: "lightStar", x: 1176, y: 42, w: 30, o: 0.92, tw: 1, d: -1.3 },
        { k: "lightStar", x: 1234, y: 110, w: 18, o: 0.86, tw: 1, d: -2.6 },
        { k: "cassette", x: 960, y: 470, w: 92, r: -6, o: 0.88 },
        { k: "tvRetro", x: 48, y: 548, w: 92, r: -3, o: 0.88 },
        { k: "testCard", x: 160, y: 584, w: 56, r: 8, o: 0.86 },
        { k: "lightStar", x: 258, y: 520, w: 24, o: 0.88, tw: 1, d: -2 },
        { k: "lightStar", x: 128, y: 508, w: 20, o: 0.88, tw: 1, d: -1.4 },
        { hi: ["", "old tapes, the days we kept."], x: 74, y: 82, sz: 26, r: -1.5, o: 0.88, c: "#22314f" }
      ]
    },
    /* 6 刮霜窗：深蓝墙 + 大窗，冰凌雪花挂边（挂在 stage 里，别飘到 stage 外面去） */
    frost: {
      host: "#stage", z: 45, ts: "0 1px 6px rgba(12,28,58,.65)",
      items: [
        { k: "icicles", x: 1004, y: 2, w: 158, o: 0.88 },
        { k: "starFrost", x: 976, y: 50, w: 22, o: 0.9, tw: 1, d: -1.2 },
        { k: "starFrost", x: 1178, y: 34, w: 24, o: 0.9, tw: 1, d: -1.6 },
        { k: "frostFlake", x: 16, y: 100, w: 42, o: 0.86 },
        { k: "frostFlake", x: 14, y: 236, w: 34, o: 0.84 },
        { k: "starFrost", x: 22, y: 160, w: 20, o: 0.88, tw: 1 },
        { k: "frostFlake", x: 1226, y: 138, w: 44, o: 0.86 },
        { k: "starFrost", x: 1240, y: 208, w: 22, o: 0.88, tw: 1, d: -2.2 },
        { k: "iceCrystal", x: 1232, y: 256, w: 36, r: 8, o: 0.86 },
        { k: "candleJar", x: 1228, y: 328, w: 44, o: 0.9 },
        { k: "tinyPine", x: 6, y: 596, w: 68, o: 0.88 },
        { k: "starFrost", x: 18, y: 682, w: 18, o: 0.86, tw: 1, d: -1.8 },
        { hi: ["", "scratch the frost, see the snow."], x: 96, y: 84, sz: 26, r: -1.5, o: 0.95, c: "#3b5b86", ts: "0 1px 4px rgba(240,248,255,.8)" }
      ]
    },
    /* 7 老虎机抽奖券：雪白底；层放进 stage 压在券下面，券发出来后 pull 标记的那几笔淡出 */
    coupon: {
      host: "#stage", z: 5, dealtOn: ".coupon", ts: "0 1px 0 rgba(255,255,255,.7)",
      items: [
        { hi: ["今天的运气，都给你。", "a little luck, just for you."], x: 620, y: 104, sz: 38, r: -2, o: 0.96, c: "#1f466f", pull: 1 },
        { k: "luckyStar", x: 1030, y: 92, w: 30, o: 0.92, tw: 1, pull: 1 },
        { k: "rainbow", x: 640, y: 236, w: 164, r: -3, o: 0.86, pull: 1 },
        { k: "clover", x: 840, y: 286, w: 88, r: 8, o: 0.88, pull: 1 },
        { k: "luckyBag", x: 640, y: 436, w: 88, r: -6, o: 0.88, pull: 1 },
        { k: "dice", x: 752, y: 424, w: 86, r: -8, o: 0.86, pull: 1 },
        { k: "horseshoe", x: 858, y: 496, w: 78, r: 10, o: 0.88, pull: 1 },
        { k: "cherry", x: 952, y: 400, w: 70, r: 6, o: 0.88, pull: 1 },
        { k: "coin", x: 958, y: 520, w: 38, r: -8, o: 0.9, pull: 1 },
        { k: "rainbow", x: 1082, y: 56, w: 132, r: -2, o: 0.84 },
        { k: "luckyStar", x: 1056, y: 44, w: 20, o: 0.88, tw: 1, d: -1.2 },
        { k: "coin", x: 1216, y: 128, w: 34, r: 10, o: 0.88 },
        { k: "fortuneCookie", x: 1152, y: 190, w: 84, r: 6, o: 0.86 },
        { k: "luckyStar", x: 1104, y: 300, w: 22, o: 0.88, tw: 1, d: -2.5 },
        { k: "clover", x: 1186, y: 340, w: 56, r: 10, o: 0.86 },
        { k: "coin", x: 1078, y: 404, w: 32, r: -8, o: 0.86 },
        { k: "luckyStar", x: 1238, y: 446, w: 20, o: 0.86, tw: 1, d: -1.8 },
        { k: "cherry", x: 1206, y: 470, w: 52, r: 8, o: 0.86 },
        { k: "dice", x: 1150, y: 582, w: 54, r: -6, o: 0.84 },
        { k: "horseshoe", x: 606, y: 630, w: 64, r: -8, o: 0.86 },
        { k: "coin", x: 1224, y: 650, w: 30, r: 10, o: 0.86 },
        { k: "luckyStar", x: 1246, y: 616, w: 18, o: 0.86, tw: 1, d: -2.2 }
      ]
    },
    /* 8 插蛋糕：雪白底，右边纸条拖动区留给它空着，烘焙小物绕边 */
    cake: {
      host: "#stage", z: 2, dealtOn: ".dim", ts: "0 1px 0 rgba(255,255,255,.7)",
      items: [
        { hi: ["", "drag the top note onto the cake."], x: 770, y: 128, sz: 28, r: -1.5, o: 0.9, c: "#2c527a", pull: 1 },
        { k: "cupcake", x: 628, y: 172, w: 122, r: -2, o: 0.88, pull: 1 },
        { k: "sugarStar", x: 610, y: 286, w: 30, o: 0.9, tw: 1, d: -1.6, pull: 1 },
        { k: "sugarStar", x: 786, y: 182, w: 28, o: 0.88, tw: 1, pull: 1 },
        { k: "strawberry", x: 1222, y: 300, w: 48, r: 12, o: 0.88 },
        { k: "milkCarton", x: 612, y: 398, w: 42, r: -4, o: 0.86 },
        { k: "candleStick", x: 916, y: 596, w: 40, r: 6, o: 0.88 },
        { k: "honeyJar", x: 1010, y: 590, w: 60, r: 4, o: 0.88 },
        { k: "whisk", x: 752, y: 624, w: 138, r: -4, o: 0.86 },
        { k: "rollingPin", x: 1112, y: 576, w: 132, r: -6, o: 0.86 },
        { k: "sprinkles", x: 1084, y: 660, w: 104, r: -6, o: 0.86 },
        { k: "sugarStar", x: 622, y: 648, w: 26, o: 0.88, tw: 1, d: -2.4 },
        { k: "sugarStar", x: 1238, y: 548, w: 24, o: 0.88, tw: 1, d: -1.2 }
      ]
    },
    /* 9 拆礼物：暖色圣诞房间，避开礼物盒和卡片。
       挂进 .world 里，坐标按 1792×1024 世界像素重算（≈ 原设计坐标 ×14/11，再把默认镜头 homeCam 的位移加回去），
       这样静止时位置和以前一样，拖动/推近镜头时涂鸦跟着房间一起动，并且压在暗角(.grade)下面；
       暗角会把边角压暗，所以整层提一点亮度/饱和度找回原来的可见度 */
    gift: {
      host: "#stage", mount: ".world", z: 1, unit: "1px", line: "#fff8ec", ts: "0 1px 6px rgba(50,26,8,.6)",
      flt: "brightness(1.36) saturate(1.22)",
      items: [
        { hi: ["", "something warm is waiting inside."], x: 173.3, y: 90.4, sz: 34.4, r: -1.5, o: 1, c: "#ffe7c2" },
        { k: "goldTwinkle", x: 539.8, y: 44.5, w: 33.1, o: 1, tw: 1 },
        { k: "goldTwinkle", x: 506.7, y: 108.2, w: 22.9, o: 0.98, tw: 1, d: -1.5 },
        { k: "goldTwinkle", x: 1504.6, y: 115.8, w: 28, o: 1, tw: 1, d: -2.2 },
        { k: "giftBox", x: 1608.9, y: 151.5, w: 117.1, r: 3, o: 0.98 },
        { k: "bell", x: 1580.9, y: 268.5, w: 66.2, r: 6, o: 0.98 },
        { k: "ornament", x: 1652.2, y: 355.1, w: 58.5, r: 6, o: 0.98 },
        { k: "pineCone", x: 246.4, y: 800.4, w: 58.5, r: 8, o: 1 },
        { k: "stocking", x: 379.5, y: 823.5, w: 73.8, r: -8, o: 1 },
        { k: "gingerbread", x: 519.5, y: 795.5, w: 81.5, r: -4, o: 1 },
        { k: "bowRibbon", x: 616.2, y: 836.2, w: 86.5, r: -6, o: 0.98 },
        { k: "snowGlobe", x: 715.5, y: 828.5, w: 61.1, r: 6, o: 0.98 },
        { k: "goldTwinkle", x: 682.4, y: 762.4, w: 25.5, o: 0.98, tw: 1, d: -2.6 }
      ]
    },
    /* 10 手写信：深棕书桌，火漆印和信封周围留空，文具小物落笔。
       挂进 .world 最底层：写字推近镜头时跟着放大移出画面，被信纸/信封盖住，不会再钉在屏幕上。
       摆位分两圈：① 信纸正后方（402..878 × 14..662）——静止时露在信封上方/下方，推近后整块被信纸盖住；
                 ② 左右两列外沿（x+w≤205 或 x≥1075）——推近后落在镜头外，只剩桌面的台灯和笔 */
    letter: {
      host: "#stage", mount: ".world", front: 1, z: 0, line: "#fff", ts: "0 1px 6px rgba(10,6,2,.6)",
      items: [
        { k: "quill", x: 552, y: 40, w: 142, r: -6, o: 0.88 },
        { k: "inkStar", x: 502, y: 44, w: 24, o: 0.9, tw: 1 },
        { k: "inkStar", x: 752, y: 36, w: 28, o: 0.9, tw: 1, d: -1.2 },
        { k: "inkStar", x: 836, y: 108, w: 20, o: 0.88, tw: 1, d: -2.4 },
        { k: "waxSeal", x: 1150, y: 64, w: 58, r: 8, o: 0.9 },
        { k: "postmark", x: 1096, y: 186, w: 52, r: 10, o: 0.86 },
        { k: "stampSmall", x: 1152, y: 268, w: 54, r: 6, o: 0.86 },
        { k: "envelopeSmall", x: 1084, y: 350, w: 124, r: -8, o: 0.86 },
        { k: "fountainPen", x: 1100, y: 470, w: 108, r: -12, o: 0.88 },
        { k: "inkStar", x: 1180, y: 566, w: 22, o: 0.88, tw: 1, d: -2 },
        { k: "ribbonBookmark", x: 1190, y: 592, w: 42, r: 10, o: 0.86 },
        { k: "inkBottle", x: 34, y: 244, w: 66, r: -4, o: 0.86 },
        { k: "paperPlane", x: 56, y: 366, w: 76, r: -8, o: 0.86 },
        { k: "inkSwirl", x: 52, y: 470, w: 104, r: -8, o: 0.84 },
        { k: "paperClip", x: 806, y: 604, w: 40, r: 12, o: 0.86 },
        { hi: ["写给 12 月 19 日的你", "a letter for you."], x: 420, y: 598, sz: 36, r: -2, o: 0.96 }
      ]
    }
  };
  SC.wish = SC.frost;

  injectCSS();

  function mountScene(name) {
    var cfg = SC[name];
    if (cfg) build(cfg);
  }

  if (scene === "luck") {
    var stEl = document.getElementById("stage");
    var curMode = "";
    var sync = function () {
      if (!stEl) return;
      var m = /frost/.test(stEl.className || "") ? "frost" : "coupon";
      if (m === curMode) return;
      curMode = m;
      mountScene(m);
    };
    sync();
    if (stEl) {
      try { new MutationObserver(sync).observe(stEl, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
    }
  } else if (scene) {
    mountScene(scene);
  }

  window.__wdInfo = function () {
    return { scene: scene, n: built ? built.children.length : 0, mode: typeof curMode === "string" ? curMode : "" };
  };
})();
