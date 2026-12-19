/* 불씨 포트폴리오 — 자기소개 · 프로젝트 목차 · 프로젝트 상세
   - 문구와 프로젝트 정보는 content/site-content.js, content/projects.js 에서 읽음
   - 비어 있는 값(역할·기간·성과·주소·이미지)은 지어내지 않고 숨기거나 '보완 예정'으로 표시
   - 상세 주소는 project.html?id=프로젝트id (GitHub Pages 하위 경로에서도 새로고침 가능한 정적 주소) */
(function () {
  'use strict';

  var SITE = window.BULSSI_SITE || {};
  var PROJECTS = ((window.BULSSI_PROJECTS || {}).projects || []).filter(function (p) { return p && p.id && p.name; });
  var ALL = '전체';
  var FILTERS = list(SITE.filters).length ? list(SITE.filters) : [ALL, '서비스 기획', 'UI/UX', '마케팅'];
  if (FILTERS.indexOf(ALL) < 0) FILTERS.unshift(ALL);
  var reduceMQ = window.bulssiReduceMQ || matchMedia('(prefers-reduced-motion: reduce)');   // js/motion.js (방문자가 켠 움직임 반영)
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || location.href;

  /* ---------- 도우미 ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') node.className = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    append(node, children);
    return node;
  }
  function append(node, children) {
    [].concat(children == null ? [] : children).forEach(function (c) {
      if (c == null || c === false || c === '') return;
      if (Array.isArray(c)) return append(node, c);
      node.append(c.nodeType ? c : document.createTextNode(String(c)));
    });
    return node;
  }
  function text(v) { return typeof v === 'string' ? v.trim() : (typeof v === 'number' ? String(v) : ''); }
  function list(v) { return Array.isArray(v) ? v.filter(function (x) { return x != null && x !== ''; }) : (text(v) ? [v] : []); }
  function paras(v) { return list(v).map(text).filter(Boolean); }
  // 본문 블록: 문장(문자열) 또는 이름표 줄({ label, text })
  function blocks(v) {
    return list(v).map(function (b) {
      if (b && typeof b === 'object') return text(b.text) ? { label: text(b.label), text: text(b.text) } : null;
      return text(b) || null;
    }).filter(Boolean);
  }
  // 이어지는 이름표 줄은 하나의 목록으로 묶고, 문장은 문단으로
  function renderBlocks(items) {
    var out = [], rows = null;
    items.forEach(function (b) {
      if (typeof b === 'string') { rows = null; out.push(el('p', null, b)); return; }
      if (!rows) { rows = el('dl', { class: 'story-rows' }); out.push(rows); }
      rows.append(el('div', null, [el('dt', null, b.label), el('dd', null, b.text)]));
    });
    return out;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function categories(p) { var c = list(p.categories).map(text).filter(Boolean); return FILTERS.filter(function (f) { return c.indexOf(f) >= 0; }).concat(c.filter(function (x) { return FILTERS.indexOf(x) < 0; })); }
  function roleText(p) { return list(p.role).map(text).filter(Boolean).join(' · '); }
  function detailHref(id) { return 'project.html?id=' + encodeURIComponent(id); }
  function safeUrl(u) {
    if (!text(u)) return null;
    try { var x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : null; }
    catch (e) { return null; }
  }
  function toImage(v) {
    if (typeof v === 'string' && v.trim()) return { src: v.trim() };
    if (v && typeof v === 'object' && text(v.src)) return v;
    return null;
  }
  function imageNode(im, opts) {
    var node = el('img', { src: im.src, alt: text(im.alt) || opts.alt || '', decoding: 'async' });
    if (opts.lazy) node.loading = 'lazy';
    if (im.width && im.height) { node.width = im.width; node.height = im.height; }
    var fit = im.fit || opts.fit;
    if (fit) node.classList.add('fit-' + fit);
    if (text(im.position)) node.style.objectPosition = im.position;
    return node;
  }
  function icon(kind) {
    var d = { 'down-right': 'M6 6l12 12M18 9v9H9', left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6', 'up-right': 'M7 17L17 7M8 7h9v9' }[kind];
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'icon');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
    return svg;
  }
  function stored(key, value) {
    try {
      if (arguments.length > 1) sessionStorage.setItem(key, value);
      else return sessionStorage.getItem(key);
    } catch (e) { return null; }
  }

  /* ---------- 자기소개: 왼쪽 이미지 순환, 오른쪽 문구 고정 ---------- */
  var rotation = null;

  function renderAbout(root, about) {
    about = about || SITE.about || {};
    var copy = root.querySelector('[data-about-copy]');
    var media = root.querySelector('[data-about-media]');
    var cta = text(about.ctaHref) || '#projects';
    copy.replaceChildren();
    append(copy, [
      el('div', { class: 'about-copy-body' }, [
        text(SITE.role) && el('p', { class: 'about-role' }, SITE.role),
        text(SITE.tagline) && el('p', { class: 'about-tagline' }, SITE.tagline),
        paras(about.paragraphs).map(function (t) { return el('p', { class: 'about-text' }, t); })
      ]),
      el('div', { class: 'about-ctas' }, [
        el('a', { class: 'pill-link', href: cta.charAt(0) === '#' ? cta : (safeUrl(cta) || '#projects') },
          [el('span', null, text(about.ctaLabel) || '프로젝트 살펴보기'), icon('down-right')]),
        SITE.profile && el('a', { class: 'pill-link is-quiet', href: '#history' }, [el('span', null, '이력 보기'), icon('down-right')])
      ])
    ]);
    renderAboutImages(media, list(about.images).map(toImage).filter(Boolean), +about.interval);
    fitAboutCopy(root);
    if (!root._fitWatch) {
      root._fitWatch = true;
      var queued = false;
      window.addEventListener('resize', function () {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; fitAboutCopy(root); });
      });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitAboutCopy(root); });
    }
  }

  // 글(직무 ~ 마지막 문단)을 사진 높이에 맞춤: 사진 높이 안에 들어가는 가장 큰 글자 크기를 고르고,
  // 남는 높이는 문단 사이에 고르게 나눠 글의 위·아래 끝을 사진의 위·아래 끝과 맞춤 (사진 위·글 아래로 쌓이는 좁은 화면에서는 그대로)
  function fitAboutCopy(root) {
    var frame = root.querySelector('.about-frame'), body = root.querySelector('.about-copy-body');
    var grid = root.querySelector('.about') || root;
    if (!frame || !body) return;
    body.style.height = '';
    body.style.removeProperty('--about-fs');
    if (getComputedStyle(grid).gridTemplateColumns.split(' ').length < 2) return;
    var h = frame.getBoundingClientRect().height;
    if (!h) return;
    body.classList.add('is-measuring');
    for (var fs = 22; fs > 14; fs -= .5) {
      body.style.setProperty('--about-fs', fs + 'px');
      if (body.scrollHeight <= h) break;
    }
    body.classList.remove('is-measuring');
    body.style.height = h + 'px';
  }

  function renderAboutImages(media, images, interval) {
    interval = Math.max(1000, interval || 4500);
    if (rotation) rotation.stop();
    rotation = null;
    media.replaceChildren();
    var frame = el('div', { class: 'about-frame' });
    media.append(frame);

    // 이미지 0개: 대기 영역 하나만
    if (!images.length) {
      frame.classList.add('is-empty');
      frame.append(el('div', { class: 'frame-ph' }, [el('strong', null, '이미지 준비 중'), el('span', null, '관찰 · 작업 기록')]));
      return;
    }

    var nodes = images.map(function (im, i) {
      var n = imageNode(im, { alt: '김시언의 관찰·작업 기록 ' + (i + 1), fit: 'cover', lazy: i > 0 });
      if (i === 0) n.classList.add('is-active'); else n.setAttribute('aria-hidden', 'true');
      n.addEventListener('error', function () { n.remove(); nodes = nodes.filter(function (x) { return x !== n; }); if (controls) sync(); });
      frame.append(n);
      return n;
    });
    if (images.length < 2) return;   // 1개: 순환하지 않음

    // 여러 개: 짧은 크로스페이드로 순환(간격은 about.interval). 화면 밖·탭 숨김·모션 축소에서는 멈춤, 버튼으로 멈추고 다시 재생
    var current = 0, timer = 0, visible = false;
    var playing = !reduceMQ.matches;
    var count = el('span', { class: 'about-count' });
    var btn = el('button', { type: 'button', class: 'about-toggle' });
    var controls = el('div', { class: 'about-controls' }, [btn, count]);
    media.append(controls);

    function show(i) {
      if (!nodes.length) return;
      current = (i + nodes.length) % nodes.length;
      nodes.forEach(function (n, k) {
        n.classList.toggle('is-active', k === current);
        if (k === current) n.removeAttribute('aria-hidden'); else n.setAttribute('aria-hidden', 'true');
      });
      count.textContent = pad(current + 1) + ' / ' + pad(nodes.length);
    }
    function sync() {
      clearInterval(timer); timer = 0;
      if (nodes.length < 2) { controls.hidden = true; return; }
      show(current);
      btn.textContent = playing ? '멈춤' : '재생';
      btn.setAttribute('aria-label', playing ? '이미지 순환 멈추기' : '이미지 순환 재생');
      btn.setAttribute('aria-pressed', playing ? 'false' : 'true');
      if (playing && visible && !document.hidden) timer = setInterval(function () { show(current + 1); }, interval);
    }
    btn.addEventListener('click', function () { playing = !playing; sync(); });
    var io = new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; sync(); });
    io.observe(frame);
    document.addEventListener('visibilitychange', sync);
    var onMotion = function () { if (reduceMQ.matches) playing = false; sync(); };
    reduceMQ.addEventListener('change', onMotion);
    rotation = { stop: function () { clearInterval(timer); io.disconnect(); document.removeEventListener('visibilitychange', sync); reduceMQ.removeEventListener('change', onMotion); } };
    sync();
  }

  // 남색 자기소개가 머리말 아래를 지나는 동안에는 머리말을 밝은 글자로 (크림 바탕으로 돌아오면 원래대로)
  function watchDarkBand(band) {
    if (!band || !band.classList.contains('about-band')) return;
    var root = document.documentElement, queued = false;
    var header = document.querySelector('.site-header');
    var check = function () {
      queued = false;
      var r = band.getBoundingClientRect(), line = 46;   // 머리말 가운데 높이 (표지가 끝나는 기준과 같음)
      root.classList.toggle('on-dark', r.top <= line && r.bottom >= line);
      // 남색 끝이 머리말 높이 안을 지나는 동안: 머리말 바탕을 그 경계에서 나눠(위 남색·아래 크림) 띠가 보이지 않게
      var hh = header ? header.offsetHeight : 0;
      var split = r.bottom > 0 && r.bottom < hh;
      root.classList.toggle('hdr-split', split);
      if (split) root.style.setProperty('--hdr-split', r.bottom.toFixed(1) + 'px');
    };
    var queue = function () { if (!queued) { queued = true; requestAnimationFrame(check); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    check();
  }

  /* ---------- 자기소개 → 목차: 온기가 점을 밝혀 크림 바탕으로 ----------
     남색 위 옅은 점들이 아래에서부터 따뜻해지고(주황) 커지며(크림) 서로 맞닿아 바탕이 됨.
     스크롤·창 크기가 바뀔 때만 다시 그림 (상시 애니메이션 없음) */
  function mountDawn(box) {
    var canvas = box && box.querySelector('canvas');
    if (!canvas || !canvas.getContext || reduceMQ.matches) return;
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, gap = 22, cols = 0, rows = 0, jitter = [], queued = false;
    // 띠가 닿는 바탕색. 기본은 크림(246,242,235), 테마 시안은 :root 의 --dawn-end: "r, g, b" 로 바꿈
    var END = (getComputedStyle(document.documentElement).getPropertyValue('--dawn-end') || '').split(',').map(Number);
    if (END.length !== 3 || END.some(isNaN)) END = [246, 242, 235];

    function hash(i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
    function vnoise(x, y) {   // 부드러운 값 잡음: 온기의 앞선이 반듯하지 않게
      var i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
      fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      var a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
      return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    }
    function sm(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

    function resize() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = box.clientWidth; H = box.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = W < 720 ? 18 : 22;
      cols = Math.ceil(W / gap) + 2; rows = Math.ceil(H / gap) + 1;
      jitter = [];
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) jitter.push(vnoise(i * 0.18, j * 0.22) - 0.5);
      draw();
    }

    function draw() {
      queued = false;
      var r = box.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -40 || r.top > vh + 40) return;
      // 띠 위쪽이 화면 아래에 닿을 때 0 → 띠 위쪽이 화면 위에 닿을 때 1
      var t = Math.min(1, Math.max(0, (vh - r.top) / (H + vh * 0.3)));
      ctx.fillStyle = '#010514';
      ctx.fillRect(0, 0, W, H);
      var x0 = (W - (cols - 1) * gap) / 2;
      for (var j = 0; j < rows; j++) {
        var y = H - j * gap, yb = y / H;   // 맨 아래 줄은 띠 아랫단에 딱 맞춤
        for (var i = 0; i < cols; i++) {
          var e = t * 1.65 - (1 - yb) + jitter[j * cols + i] * 0.36;
          // 먼저 따뜻해지고(주황, 조금 커짐) → 이어서 커지며 크림으로 맞닿음
          var warm = sm(-0.5, -0.12, e), grow = sm(0.0, 0.46, e), cream = sm(0.12, 0.42, e);
          var base = 0.1 * sm(0, 0.3, yb) * (1 - warm);
          var rad = 1.1 + 2.2 * warm + (gap * 0.76 - 3.3) * grow;
          var cr = 243 + (240 - 243) * warm, cg = 237 + (150 - 237) * warm, cb = 228 + (88 - 228) * warm;   // 옅은 점 → 주황
          cr += (END[0] - cr) * cream; cg += (END[1] - cg) * cream; cb += (END[2] - cb) * cream;             // → 크림 (테마가 --dawn-end 로 바꿀 수 있음)
          var alpha = base + (0.9 - base) * warm;
          alpha += (1 - alpha) * grow;
          var edge = sm(0, 0.16, yb);           // 띠 윗단: 주황 단계는 흐리게 시작해 반듯한 줄이 생기지 않게
          alpha *= edge + (1 - edge) * grow;
          if (alpha < 0.01) continue;
          ctx.fillStyle = 'rgba(' + (cr | 0) + ',' + (cg | 0) + ',' + (cb | 0) + ',' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(x0 + i * gap, y, rad, 0, 6.2832);
          ctx.fill();
        }
      }
    }
    var queue = function () { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', function () { requestAnimationFrame(resize); });
    resize();
    box.style.background = 'none';   // 이제 캔버스가 남색까지 칠함. 띠 배경을 남기면 아래 경계에 1px 줄이 비침
  }

  /* ---------- 연락처: 제공된 정보가 있을 때만 채움 ---------- */
  function renderContact(root) {
    var c = SITE.contact || {};
    var email = text(c.email);
    var links = list(c.links).map(function (l) { return { label: text(l.label) || text(l.url), url: safeUrl(l.url) }; }).filter(function (l) { return l.url; });
    if (!email && !links.length) return;   // 없으면 기존 입력 자리 유지
    root.replaceChildren(el('ul', { class: 'contact-list' }, [
      email && el('li', null, el('a', { href: 'mailto:' + email }, email)),
      links.map(function (l) { return el('li', null, el('a', { href: l.url, target: '_blank', rel: 'noopener' }, [l.label, icon('up-right')])); })
    ]));
  }

  /* ---------- 엔딩: 연락처 앞 '봐주셔서 감사합니다' + 다짐 한 문장 + 근거 숫자 ---------- */
  function renderEnding(root) {
    var e = SITE.ending || {};
    if (!text(e.line) && !text(e.lineEm)) return;   // 문장이 없으면 구간을 숨긴 채로 둠
    var proof = list(e.proof).filter(function (p) { return p && text(p.value); });
    root.append(
      text(e.kicker) && el('p', { class: 'ending-kicker' }, e.kicker),
      el('p', { class: 'ending-line' }, [text(e.line), text(e.line) && el('br'), text(e.lineEm) && el('em', null, e.lineEm), text(e.lineEnd) && (text(e.lineEm) ? ' ' : '') + text(e.lineEnd)]),
      proof.length > 0 && el('ul', { class: 'ending-proof' }, proof.map(function (p) {
        return el('li', null, [el('strong', null, p.value), el('span', null, [text(p.label), text(p.note) && el('small', null, p.note)])]);
      })),
      text(e.text) && el('p', { class: 'ending-text' }, e.text),
      list(e.blocks).length > 0 && el('div', { class: 'ending-blocks' }, list(e.blocks).filter(function (b) { return b && text(b.text); }).map(function (b) {
        return el('div', { class: 'ending-block' }, [text(b.label) && el('p', { class: 'ending-block-k' }, b.label), el('p', null, b.text)]);
      })),
      text(e.closing) && el('p', { class: 'ending-closing' }, e.closing)
    );
    root.hidden = false;
  }

  /* ---------- 소표지: 목차 카드와 상세 위쪽이 함께 쓰는 움직이는 표지 ----------
     symbol: 프로젝트 상징 → (올리거나 키보드로 고르면) 빛이 켜지고 이름이 드러남 (OpenTabs 원리)
     metric: 확인된 지표 카드 → 블록이 흩어져 그 지표를 이루는 구성으로 다시 모임 (Domu 원리)
     같은 내용이 카드 아래 글과 상세 본문에 있으므로 소표지는 장식(aria-hidden) */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  // 상징 그림 (48×48). lit = 빛이 켜질 때 채워지는 면, ln = 선, occ = 뒤의 선을 가리는 면
  var SYMBOLS = {
    route: [
      ['lit', 'path', { d: 'M37 22c-4-4.6-5-6.8-5-8.8a5 5 0 0 1 10 0c0 2-1 4.2-5 8.8z' }],
      ['ln', 'path', { d: 'M9 38c8 0 6-12 15-12s9-6 10.5-9', 'stroke-dasharray': '2.4 3' }],
      ['ln', 'circle', { cx: 9, cy: 38, r: 2.6 }],
      ['ln', 'path', { d: 'M37 22c-4-4.6-5-6.8-5-8.8a5 5 0 0 1 10 0c0 2-1 4.2-5 8.8z' }],
      ['ln', 'circle', { cx: 37, cy: 13.2, r: 1.6 }]
    ],
    gavel: [
      ['lit', 'rect', { x: 10, y: 13, width: 18, height: 9, rx: 2, transform: 'rotate(-45 19 17.5)' }],
      ['ln', 'rect', { x: 10, y: 13, width: 18, height: 9, rx: 2, transform: 'rotate(-45 19 17.5)' }],
      ['ln', 'path', { d: 'M22.2 20.7L35 33.5' }],
      ['ln', 'rect', { x: 24, y: 38, width: 18, height: 4.5, rx: 1.5 }]
    ],
    cards: [
      ['ln occ', 'rect', { x: 18, y: 6, width: 22, height: 28, rx: 3 }],
      ['ln occ', 'rect', { x: 14, y: 9.5, width: 22, height: 28, rx: 3 }],
      ['ln occ', 'rect', { x: 10, y: 13, width: 22, height: 28, rx: 3 }],
      ['lit', 'rect', { x: 10, y: 13, width: 22, height: 28, rx: 3 }],
      ['ln', 'path', { d: 'M15 31h12M15 35.5h7' }]
    ],
    backpack: [
      ['ln', 'path', { d: 'M19 14v-2.5a5 5 0 0 1 10 0V14' }],
      ['ln occ', 'rect', { x: 11, y: 14, width: 26, height: 28, rx: 7 }],
      ['lit', 'rect', { x: 17, y: 29, width: 14, height: 9, rx: 2.5 }],
      ['ln', 'rect', { x: 17, y: 29, width: 14, height: 9, rx: 2.5 }],
      ['ln', 'path', { d: 'M11 24h26' }]
    ],
    box: [
      ['lit', 'rect', { x: 9, y: 19, width: 22, height: 20 }],
      ['ln', 'path', { d: 'M9 19l8-8h22l-8 8zM31 19l8-8v20l-8 8' }],
      ['ln', 'rect', { x: 9, y: 19, width: 22, height: 20 }],
      ['ln', 'path', { d: 'M14.5 29l4 4 7.5-8' }]
    ],
    book: [
      ['lit', 'path', { d: 'M24 14c-5-4-12-4.5-17-3v26c5-1.5 12-1 17 3zM24 14c5-4 12-4.5 17-3v26c-5-1.5-12-1-17 3z' }],
      ['ln', 'path', { d: 'M24 14c-5-4-12-4.5-17-3v26c5-1.5 12-1 17 3zM24 14c5-4 12-4.5 17-3v26c-5-1.5-12-1-17 3z' }]
    ],
    sprout: [
      ['lit', 'path', { d: 'M24 27c-7.5 0-12-5-12-12 7 0 12 5 12 12zM24 23c0-7 4.5-12.5 13-12.5 0 7.5-5 12.5-13 12.5z' }],
      ['ln', 'path', { d: 'M10 40h28M24 40V22' }],
      ['ln', 'path', { d: 'M24 27c-7.5 0-12-5-12-12 7 0 12 5 12 12zM24 23c0-7 4.5-12.5 13-12.5 0 7.5-5 12.5-13 12.5z' }]
    ]
  };

  function symbolSvg(name) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 48 48');
    svg.setAttribute('class', 'cv-svg');
    SYMBOLS[name].forEach(function (s) {
      var n = document.createElementNS(SVG_NS, s[1]);
      n.setAttribute('class', s[0]);
      Object.keys(s[2]).forEach(function (k) { n.setAttribute(k, s[2][k]); });
      svg.append(n);
    });
    return svg;
  }

  function symbolCover(p, c, hero) {
    return el('div', { class: 'cv cv--symbol' + (hero ? ' cv--hero' : ''), 'aria-hidden': 'true' }, [
      el('span', { class: 'cv-dots' }), el('span', { class: 'cv-warm' }), el('span', { class: 'cv-glow' }),
      el('span', { class: 'cv-symbol' }, symbolSvg(c.symbol)),
      el('span', { class: 'cv-name' }, p.name),
      el('span', { class: 'cv-view' }, 'VIEW')
    ]);
  }

  // 블록 위치 (표지 폭 기준 cqw). 처음엔 지표 카드 아래 띠, 켜지면 무리별 격자
  var STRIP = { x: 21, bottom: 50.5, step: 2.4, cols: 24 };   // 띠는 지표 카드 아랫단에 맞춰 줄 수만큼 위로 쌓임
  var GRID = { y: 24, size: 3, step: 3.8, gap: 7 };
  function metricCover(p, c, hero) {
    var groups = list(c.groups).map(function (g) {
      return { label: text(g.label), count: Math.max(0, Math.min(72, Math.round(+g.count || 0))), tone: g.tone === 'muted' ? 'muted' : 'accent' };
    }).filter(function (g) { return g.count > 0; });
    var cols = groups.length > 2 ? 6 : 8;
    var gw = cols * GRID.step - (GRID.step - GRID.size);
    var x0 = (100 - (groups.length * gw + (groups.length - 1) * GRID.gap)) / 2;
    var total = groups.reduce(function (n, g) { return n + g.count; }, 0);
    var stripY = STRIP.bottom - Math.ceil(total / STRIP.cols) * STRIP.step;
    var parts = [], k = 0;
    groups.forEach(function (g, gi) {
      var gx = x0 + gi * (gw + GRID.gap);
      parts.push(el('span', { class: 'cv-glabel t-' + g.tone, style: 'left:' + gx.toFixed(2) + 'cqw;width:' + gw.toFixed(2) + 'cqw' }, g.label));
      for (var i = 0; i < g.count; i++, k++) {
        parts.push(el('span', { class: 'blk t-' + g.tone, style: [
          '--x1:' + (STRIP.x + (k % STRIP.cols) * STRIP.step).toFixed(2), '--y1:' + (stripY + Math.floor(k / STRIP.cols) * STRIP.step).toFixed(2),
          '--x2:' + (gx + (i % cols) * GRID.step).toFixed(2), '--y2:' + (GRID.y + Math.floor(i / cols) * GRID.step).toFixed(2),
          '--d:' + Math.min(k * 14, 600) + 'ms'].join(';') }));
      }
    });
    var markImg = toImage(c.markImage);
    return el('div', { class: 'cv cv--metric' + (hero ? ' cv--hero' : ''), 'aria-hidden': 'true' }, [
      el('span', { class: 'cv-mark' }, [markImg && el('img', { src: markImg.src, alt: '' }), p.name]),
      el('span', { class: 'cv-card' }, [
        text(c.label) && el('span', { class: 'cv-label' }, c.label),
        el('strong', { class: 'cv-value' }, text(c.value)),
        text(c.note) && el('span', { class: 'cv-note' }, c.note)
      ]),
      parts,
      text(c.unit) && el('span', { class: 'cv-unit' }, c.unit),
      el('span', { class: 'cv-view' }, 'VIEW')
    ]);
  }

  /* 보드게임형: 실제 프로모션 판 위를 팀 말 넷이 칸을 뛰며 돎 (켜져 있는 동안 계속, 끄면 출발 칸으로)
     track = 판 이미지 기준 칸 가운데 좌표(%) 목록, 출발 칸부터 한 바퀴 순서 */
  var PAWN_LANES = [[-2.1, .9], [-.7, -.5], [.7, .9], [2.1, -.5]];   // 같은 칸에서 겹치지 않게 (판 폭·높이 %)
  function pawnSvg() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 20 34');
    svg.setAttribute('class', 'pawn-svg');
    [['path', { class: 'pw-pole', d: 'M10 13V1.5' }],
     ['path', { class: 'pw-flag', d: 'M10.6 1.5l7.4 2.9-7.4 2.9z' }],
     ['ellipse', { class: 'pw-base', cx: 10, cy: 30.5, rx: 7.2, ry: 2.6 }],
     ['path', { class: 'pw-body', d: 'M4.2 30c.8-5.6 3-9.4 4-12h3.6c1 2.6 3.2 6.4 4 12z' }],
     ['circle', { class: 'pw-body', cx: 10, cy: 14.6, r: 4.6 }],
     ['ellipse', { class: 'pw-shine', cx: 8.3, cy: 13, rx: 1.4, ry: 1.9 }]
    ].forEach(function (s) {
      var n = document.createElementNS(SVG_NS, s[0]);
      Object.keys(s[1]).forEach(function (k) { n.setAttribute(k, s[1][k]); });
      svg.append(n);
    });
    return svg;
  }
  function boardCover(p, c, hero) {
    var im = toImage(c.image);
    var track = list(c.track).filter(function (t) { return Array.isArray(t) && t.length === 2; });
    var pawns = list(c.pieces).slice(0, 4).map(function (color, i) {
      var lane = PAWN_LANES[i];
      return el('span', { class: 'pawn', style: '--c:' + color + ';left:' + (track[0][0] + lane[0]) + '%;top:' + (track[0][1] + lane[1]) + '%' },
        el('span', { class: 'pawn-hop' }, pawnSvg()));
    });
    var cv = el('div', { class: 'cv cv--board' + (hero ? ' cv--hero' : ''), 'aria-hidden': 'true' }, [
      el('span', { class: 'cv-board', style: im.width && im.height ? 'aspect-ratio:' + im.width + '/' + im.height : null }, [
        el('img', { src: im.src, alt: '', decoding: 'async', loading: hero ? null : 'lazy' }),
        el('span', { class: 'cv-board-card' }, [
          text(c.label) && el('span', { class: 'cv-label' }, c.label),
          text(c.title) && el('strong', { class: 'cv-board-title' }, c.title),
          text(c.note) && el('span', { class: 'cv-board-note' }, c.note)
        ]),
        pawns
      ]),
      el('span', { class: 'cv-view' }, 'VIEW')
    ]);
    var anims = [];
    // 한 바퀴 = 칸 수 × 한 칸. 말마다 속도가 조금씩 달라 서로 앞서거니 뒤서거니 함
    var LAP = [6.0, 6.6, 5.5, 6.3];
    cv._toggle = function (on) {
      if (reduceMQ.matches || !track.length || typeof Element.prototype.animate !== 'function') return;
      if (on && anims.length) return;
      anims.forEach(function (a) { a.cancel(); });
      anims = [];
      if (!on) {
        pawns.forEach(function (pw) { pw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); });
        return;
      }
      pawns.forEach(function (pw, i) {
        var lane = PAWN_LANES[i], n = track.length, lap = LAP[i % LAP.length] * 1000, delay = i * 140;
        var frames = track.concat([track[0]]).map(function (t, j) {
          return { offset: j / n, left: (t[0] + lane[0]) + '%', top: (t[1] + lane[1]) + '%', easing: 'cubic-bezier(.22,1,.36,1)' };
        });
        anims.push(pw.animate(frames, { duration: lap, delay: delay, iterations: Infinity }));
        anims.push(pw.firstChild.animate([
          { transform: 'translateY(0)', easing: 'cubic-bezier(.25,.6,.45,1)' },
          { transform: 'translateY(-42%)', offset: .45, easing: 'cubic-bezier(.55,0,.75,.4)' },
          { transform: 'translateY(0)' }
        ], { duration: lap / n, delay: delay, iterations: Infinity }));
      });
    };
    return cv;
  }

  /* 책형: 게시한 카드뉴스 전부를 엮은 잡지. 넘김은 StPageFlip(js/page-flip.browser.js, MIT)으로 —
     모서리부터 종이가 휘며 넘어가고 그림자가 생김. pages[0] = 앞표지, 마지막 = 뒤표지(단단한 장).
     목차 카드: 올리거나 고르면 표지가 열리고 stops(쪽 번호) 차례로 펼침면을 넘겨 보여 줌, 떼면 표지로 돌아감.
     상세: 한 번 넘겨 보인 뒤 직접 끌거나 눌러 끝까지 넘겨 볼 수 있음. 이미지는 지금 펼침면 앞뒤만 불러옴 */
  // 넘김 시간(ms): 목차·상세에서 올리면 표지 열기 + 세 번 넘김이 약 1.5초 안에 끝남. 직접 넘길 때는 조금 여유 있게
  var BOOK_OPEN = 420, BOOK_FLIP = 320, BOOK_GAP = 50, BOOK_CLOSE = 380, BOOK_HAND = 560;
  // 책 넘김 라이브러리는 책이 있는 페이지에서만, 이 파일 옆(js/)에서 불러옴
  var pageFlipLoad = null;
  function loadPageFlip() {
    if (window.St && St.PageFlip) return Promise.resolve();
    if (!pageFlipLoad) pageFlipLoad = new Promise(function (ok, fail) {
      var sc = document.createElement('script');
      sc.src = new URL('page-flip.browser.js' + new URL(SCRIPT_SRC).search, SCRIPT_SRC).href;   // 같은 배포 버전(?v=)으로
      sc.onload = ok; sc.onerror = fail;
      document.head.append(sc);
    });
    return pageFlipLoad;
  }
  function bookCover(p, c, hero) {
    var pages = list(c.pages).map(toImage).filter(Boolean);
    var last = pages.length - 1;
    var stops = list(c.stops).map(Number).filter(function (n) { return n > 0 && n < last; });
    if (!stops.length) stops = [1];
    var pageEls = pages.map(function (im, i) {
      var img = el('img', { alt: '', decoding: 'async', draggable: 'false' });
      img.dataset.src = im.src;
      return el('div', { class: 'bk-page' + (i === 0 || i === last ? ' is-cover' : ''), 'data-density': i === 0 || i === last ? 'hard' : 'soft' }, img);
    });
    function load(from, to) {
      for (var i = Math.max(0, from); i <= Math.min(last, to); i++) {
        var img = pageEls[i].firstChild;
        if (!img.src) img.src = img.dataset.src;
      }
    }
    var bookEl = el('div', { class: 'bk' }, pageEls);   // 라이브러리가 없을 때도 앞표지는 보임
    load(0, 0);
    var shift = el('span', { class: 'cv-book-in is-front' }, bookEl);
    // 쪽 비율(가로/세로, 기본 4:5). 높이는 그대로 두고 펼친 두 쪽 너비를 맞춰 가운데에 둠
    var ratio = Number(c.ratio) > 0 ? Number(c.ratio) : .8;
    var bookW = 96 * ratio;
    var bookBox = ratio === .8 ? null : 'width:' + bookW.toFixed(2) + 'cqw;left:' + ((100 - bookW) / 2).toFixed(2) + 'cqw';
    var markImg = toImage(c.markImage);
    var cv = el('div', { class: 'cv cv--book' + (hero ? ' cv--hero' : ''), 'aria-hidden': 'true' }, [
      el('span', { class: 'cv-book-glow' }),
      el('span', { class: 'cv-book', style: bookBox }, shift),
      el('span', { class: 'cv-mark' }, [markImg && el('img', { src: markImg.src, alt: '' }), p.name]),
      text(c.caption) && el('span', { class: 'cv-book-cap' }, hero ? [c.caption, el('span', { class: 'cv-book-hint' }, ' · 책장을 끌거나 눌러 넘겨 보세요')] : c.caption),
      el('span', { class: 'cv-view' }, 'VIEW')
    ]);

    var pf = null, want = false, step = 0, timer = null;
    // 닫힌 앞표지·뒤표지는 한 쪽뿐이라 책을 가운데로 옮김
    function place(n) {
      shift.classList.toggle('is-front', n === 0);
      shift.classList.toggle('is-back', n >= last);
    }
    // StPageFlip 은 넘기는 거리(px)에 비례해 시간을 줄이므로, 원하는 시간이 되게 flippingTime 을 맞춤
    function flipTime(ms) {
      var r = pf.getBoundsRect();
      pf.getSettings().flippingTime = ms / Math.min(1, Math.max(1, 2 * r.pageWidth) / 1000);
    }
    function go(n, ms) {
      load(n - 2, n + 3);
      place(n);
      flipTime(ms);
      pf.flip(n);
      timer = setTimeout(next, ms + BOOK_GAP);
    }
    function next() {
      timer = null;
      if (!pf) return;
      var cur = pf.getCurrentPageIndex();
      if (!want) { if (cur !== 0) go(0, BOOK_CLOSE); else flipTime(BOOK_HAND); return; }
      while (step < stops.length && stops[step] === cur) step++;
      if (step < stops.length) go(stops[step], step++ === 0 && cur === 0 ? BOOK_OPEN : BOOK_FLIP);
      else flipTime(BOOK_HAND);   // 자동 넘김이 끝나면 직접 넘길 때의 속도로
    }
    function init() {
      if (pf) return true;
      if (!window.St || !St.PageFlip) { loadPageFlip().then(function () { if (init()) apply(); }, function () {}); return false; }
      if (!cv.isConnected || !bookEl.clientWidth) return false;
      load(0, 2);
      pf = new St.PageFlip(bookEl, {
        width: 400, height: Math.round(400 / ratio), size: 'stretch', minWidth: 60, maxWidth: 1400, minHeight: 75, maxHeight: 1750,
        showCover: true, usePortrait: false, autoSize: true, drawShadow: true, maxShadowOpacity: .5,
        flippingTime: BOOK_HAND, mobileScrollSupport: false, useMouseEvents: hero, showPageCorners: hero
      });
      pf.loadFromHTML(pageEls);
      pf.on('flip', function (e) { load(e.data - 3, e.data + 4); if (!timer) place(e.data); });
      pf.on('changeState', function (e) { if (e.data === 'user_fold' || e.data === 'fold_corner') { var cur = pf.getCurrentPageIndex(); load(cur - 3, cur + 4); place(-1); } });
      if (hero && reduceMQ.matches) { load(stops[stops.length - 1] - 2, stops[stops.length - 1] + 3); pf.turnToPage(stops[stops.length - 1]); place(pf.getCurrentPageIndex()); }
      return true;
    }
    var wish = false;   // 켜짐 요청. 라이브러리를 불러오는 중이면 다 불러온 뒤 apply()
    function apply() {
      if (reduceMQ.matches || wish === want) return;   // 모션 축소: 자동으로 넘기지 않음 (상세는 펼친 면에서 직접 넘김)
      want = wish;
      if (want) step = 0;
      if (!timer) next();
    }
    cv._toggle = function (on) {
      wish = on;
      if (reduceMQ.matches && !hero) return;
      if (init()) apply();
    };
    // 화면 가까이 오면 미리 만들어 둠 (크기를 잴 수 있어야 함)
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && init()) io.disconnect();
      }, { rootMargin: '300px 0px' });
      io.observe(cv);
    }
    return cv;
  }

  /* 비행형: 같은 블로그의 하루 조회 — 오목눈이 한 마리(에세이)가 낮게 날아가는데,
     공연 정보 글로 바꾸자 저 높이에서 새 오목눈이가 빠르게 날아 들어옴. 높이는 비유(실제 비율 아님), 숫자는 확인된 값 */
  function svgAdd(parent, items) {
    items.forEach(function (s) {
      var node = document.createElementNS(SVG_NS, s[0]);
      Object.keys(s[1] || {}).forEach(function (k) { node.setAttribute(k, s[1][k]); });
      if (s[2]) svgAdd(node, s[2]);
      parent.append(node);
    });
    return parent;
  }
  function cloud(x, y, sc) {
    return ['g', { class: 'fl-cloud', transform: 'translate(' + x + ' ' + y + ') scale(' + sc + ')' }, [
      ['ellipse', { cx: 0, cy: 0, rx: 7, ry: 3.6 }], ['ellipse', { cx: 6.5, cy: -2.6, rx: 5.6, ry: 4.4 }],
      ['ellipse', { cx: 12.5, cy: -.4, rx: 6, ry: 3.6 }], ['ellipse', { cx: 6.5, cy: 1.4, rx: 10, ry: 2.4 }]
    ]];
  }
  // 오목눈이: 흰 둥근 몸, 굵은 검은 눈썹줄, 분홍빛 옆구리, 긴 꼬리 (오른쪽을 봄, 원점이 몸 가운데)
  var TIT = [
    ['path', { class: 'tt-tail', d: 'M-3.2-.2L-15 1.9c-.4.5-.2.9.3 1L-2.6 2.2z' }],
    ['ellipse', { class: 'tt-body', cx: 0, cy: .4, rx: 4.8, ry: 3.7 }],
    ['path', { class: 'tt-flank', d: 'M-3.6 1.3c1.6 2.4 5 2.9 7.2 1.2-1.6.2-4.6.1-7.2-1.2z' }],
    ['path', { class: 'tt-back', d: 'M-4.2-.6c1.4-2.6 4.6-3.3 6.6-2.1-2.4-.2-4.6.7-6.6 2.1z' }],
    ['circle', { class: 'tt-body', cx: 3.4, cy: -1.5, r: 2.7 }],
    ['path', { class: 'tt-brow', d: 'M1.4-3.1c1.5-.9 3.5-.8 4.6.3l-.3.6c-1.2-.7-2.8-.8-4.1-.1z' }],
    ['circle', { class: 'tt-eye', cx: 4.6, cy: -1.5, r: .55 }],
    ['path', { class: 'tt-beak', d: 'M5.9-1.4l1.3.4-1.3.4z' }],
    ['path', { class: 'tt-wing', d: 'M-2.2-.4c.6-4.2 4.4-6.2 6-5.4-.6 1.6-2.2 4-3.6 5.6z' }]
  ];
  var LOW = [40, 72], HIGH = [112, 26];   // 낮게 나는 새(에세이) · 높이 나타나는 새(공연 정보 글)
  function birdAt(pos, scale, extra) {
    return ['g', { class: 'fl-bob' }, [['g', { transform: 'translate(' + pos[0] + ' ' + pos[1] + ')' }, (extra || []).concat([['g', { class: 'fl-bird', transform: 'scale(' + scale + ')' }, TIT]])]]];
  }
  function flightSvg() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 160 100');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('class', 'fl-svg');
    return svgAdd(svg, [
      ['g', { class: 'fl-clouds is-hi' }, [cloud(18, 4, 1.1), cloud(76, 12, .8), cloud(134, 2, 1.2)]],
      ['g', { class: 'fl-clouds is-mid' }, [cloud(96, 44, .9), cloud(142, 54, .7), cloud(58, 50, .6)]],
      ['path', { class: 'fl-hills', d: 'M0 84c14-6 26-7 40-3s26 2 40-4 30-5 44 0 26 4 36 1V100H0z' }],
      ['path', { class: 'fl-trees', d: 'M0 93c1.3 -4.5 7.6 -4.5 9 0c1.5 -3.5 8.5 -3.5 10 0c1.1 -3.5 6.0 -3.5 7 0c1.3 -3.5 7.6 -3.5 9 0c1.2 -3.5 6.8 -3.5 8 0c1.1 -6.5 6.0 -6.5 7 0c1.5 -3.5 8.5 -3.5 10 0c1.2 -3.5 6.8 -3.5 8 0c1.5 -3.5 8.5 -3.5 10 0c1.1 -4.5 6.0 -4.5 7 0c1.1 -6.5 6.0 -6.5 7 0c1.1 -4.5 6.0 -4.5 7 0c1.1 -4.5 6.0 -4.5 7 0c1.3 -6.5 7.6 -6.5 9 0c1.2 -3.5 6.8 -3.5 8 0c1.3 -4.5 7.6 -4.5 9 0c1.1 -4.5 6.0 -4.5 7 0c1.3 -3.5 7.6 -3.5 9 0c1.1 -3.5 6.0 -3.5 7 0c1.2 -6.5 6.8 -6.5 8 0V100H0z' }],
      ['path', { class: 'fl-line is-low', d: 'M6 ' + (LOW[1] + 4) + 'H154' }],
      ['path', { class: 'fl-line is-high', d: 'M72 ' + (HIGH[1] + 5) + 'H154' }],   // 왼쪽 위 숫자와 겹치지 않게 오른쪽만
      ['g', { class: 'fl-a' }, [birdAt(LOW, 1.3)]],
      ['g', { class: 'fl-b' }, [birdAt(HIGH, 1.7, [
        ['circle', { class: 'fl-glow', r: 15 }],
        ['g', { class: 'fl-streaks' }, [
          ['path', { d: 'M-9-2H-44' }], ['path', { d: 'M-8 1.5H-58' }], ['path', { d: 'M-10 5H-38' }]
        ]]
      ])]]
    ]);
  }
  function flightCover(p, c, hero) {
    var from = c.from || {}, to = c.to || {};
    var unit = text(c.unit);
    function stage(s, cls) {
      return el('span', { class: 'fl-stage ' + cls }, [text(s.label), text(s.note) && el('span', { class: 'fl-stage-note' }, s.note)]);
    }
    return el('div', { class: 'cv cv--flight' + (hero ? ' cv--hero' : ''), 'aria-hidden': 'true' }, [
      el('span', { class: 'fl-sky-hi' }),
      flightSvg(),
      el('span', { class: 'fl-copy' }, [
        text(c.label) && el('span', { class: 'cv-label' }, c.label),
        el('strong', { class: 'fl-count', style: '--from:' + (+from.value || 0) + ';--to:' + (+to.value || 0) }, el('span', { class: 'fl-unit' }, unit)),
        el('span', { class: 'fl-stages' }, [stage(from, 'is-from'), stage(to, 'is-to')])
      ]),
      el('span', { class: 'fl-tag is-low' }, [text(from.label), ' · ', (+from.value || 0) + unit]),
      el('span', { class: 'fl-tag is-high' }, [text(to.label), ' · ', (+to.value || 0) + unit]),
      el('span', { class: 'cv-view' }, 'VIEW')
    ]);
  }

  /* 영상 안전장치 (2026-12-12): 브라우저가 WebM(VP9)을 풀다 가끔 '디코드 오류'로 멈춤(같은 영상을 두 곳에서 동시에 풀 때 재현됨).
     오류가 나면 WebM 소스를 빼고 MP4로 다시 불러와, 재생 중이었거나 재생하려던 영상이면 이어서 재생 */
  function videoFallback(video) {
    var wanted = false, swapped = false;
    video.addEventListener('play', function () { wanted = true; });
    video.addEventListener('error', function () {
      if (swapped) return;
      var webm = video.querySelector('source[type="video/webm"]');
      if (!webm) return;
      swapped = true;
      var at = video.currentTime || 0;
      webm.remove();
      video.load();
      if (at) video.addEventListener('loadedmetadata', function () { try { video.currentTime = at; } catch (e) {} }, { once: true });
      if (wanted || video.autoplay) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
    return video;
  }

  /* 영상형: 실제 사이트를 쓰는 화면을 브라우저 창 안에서 재생 (목차에선 올리거나 고를 때만, 상세에선 반복)
     모션 축소 설정이면 자동 재생하지 않고 첫 화면(poster)만 */
  function videoCover(p, c, hero) {
    var video = el('video', { class: 'cv-video', muted: true, playsinline: true, loop: true, preload: hero ? 'auto' : 'metadata', poster: text(c.poster) || null, disablepictureinpicture: true });
    video.muted = true;
    if (text(c.webm)) video.append(el('source', { src: c.webm, type: 'video/webm' }));
    video.append(el('source', { src: c.src, type: 'video/mp4' }));
    videoFallback(video);
    // frame: "phone" = 휴대폰 크기 앱(세로 영상)을 휴대폰 틀 안에, 그 밖에는 브라우저 창 안에
    var phone = c.frame === 'phone';
    var cv = el('div', { class: 'cv cv--video' + (phone ? ' cv--phone' : '') + (hero ? ' cv--hero' : ''), 'aria-hidden': 'true' }, phone ? [
      el('span', { class: 'cv-phone' }, el('span', { class: 'cv-phone-screen' }, video)),
      text(c.url) && el('span', { class: 'cv-phone-url' }, c.url),
      el('span', { class: 'cv-view' }, 'VIEW')
    ] : [
      el('span', { class: 'cv-browser' }, [
        el('span', { class: 'cv-browser-dots' }, [el('i'), el('i'), el('i')]),
        text(c.url) && el('span', { class: 'cv-browser-url' }, c.url)
      ]),
      el('span', { class: 'cv-screen' }, video),
      el('span', { class: 'cv-view' }, 'VIEW')
    ]);
    // 목차: 카드가 화면 가까이 오면 미리 받아 둬서 올리자마자 재생
    if (!hero && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { video.preload = 'auto'; io.disconnect(); } }, { rootMargin: '300px 0px' });
      io.observe(cv);
    }
    cv._toggle = function (on) {
      if (reduceMQ.matches) return;
      if (on) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
      else { video.pause(); try { video.currentTime = 0; } catch (e) {} }
    };
    return cv;
  }

  function coverArt(p, hero) {
    var c = p.cover || {};
    if (c.type === 'metric' && text(c.value) && list(c.groups).length) return metricCover(p, c, hero);
    if (c.type === 'symbol' && SYMBOLS[c.symbol]) return symbolCover(p, c, hero);
    if (c.type === 'board' && toImage(c.image) && list(c.track).length && list(c.pieces).length) return boardCover(p, c, hero);
    if (c.type === 'book' && list(c.pages).length > 1) return bookCover(p, c, hero);
    if (c.type === 'flight' && c.from && c.to) return flightCover(p, c, hero);
    if (c.type === 'video' && text(c.src)) return videoCover(p, c, hero);
    return null;
  }
  // 소표지 켜기: CSS 쪽은 .is-on, 스크립트로 움직이는 소표지(board·video)는 _toggle 도 부름
  function coverOn(cv) {
    cv.classList.add('is-on');
    if (cv._toggle) cv._toggle(true);
  }

  /* ---------- 프로젝트 목차: 대표 2열 + 분야별 3열 묶음 ---------- */
  function cardPlaceholder(p) {
    return el('div', { class: 'media-ph', 'aria-hidden': 'true' }, [
      el('span', { class: 'media-ph-name' }, p.name),
      el('span', { class: 'media-ph-note' }, '대표 이미지 준비 중')
    ]);
  }

  // 썸네일: 소표지 → 대표 이미지 → 이름만 있는 대기 화면 순
  function projectCard(p, headingTag) {
    var media = el('div', { class: 'card-media' });
    var art = coverArt(p, false);
    var cover = toImage(p.image);
    if (art) {
      media.classList.add('has-cover');
      media.append(art);
    } else if (cover) {
      if (text(cover.bg)) media.style.background = cover.bg;
      var img = imageNode(cover, { alt: p.name + ' 대표 화면', lazy: true });
      img.addEventListener('error', function () { media.style.background = ''; img.replaceWith(cardPlaceholder(p)); });
      media.append(img);
    } else {
      media.append(cardPlaceholder(p));
    }
    var cats = categories(p);
    var role = roleText(p);
    var problem = text(p.displayProblem) || text(p.desc);
    var card = el('li', { class: 'card' });
    if (art && art._toggle) {
      var hovered = false, focused = false;
      var sync = function () { if (!art.classList.contains('is-on')) art._toggle(hovered || focused); };
      card.addEventListener('mouseenter', function () { hovered = true; sync(); });
      card.addEventListener('mouseleave', function () { hovered = false; sync(); });
      card.addEventListener('focusin', function () { focused = true; sync(); });
      card.addEventListener('focusout', function () { focused = false; sync(); });
    }
    return append(card, [
      media,
      el('div', { class: 'card-body' }, [
        // 분야마다 따로 감싸 둠(data-cat): 기본 화면은 '서비스 기획 · 마케팅' 글자 그대로, 테마는 분야별 색 배지로
        cats.length > 0 && el('p', { class: 'card-cats' }, cats.map(function (c, k) {
          return [k > 0 && el('span', { class: 'card-cat-sep' }, ' · '), el('span', { class: 'card-cat', 'data-cat': c }, c)];
        })),
        el(headingTag, { class: 'card-title' }, el('a', { class: 'card-link', href: detailHref(p.id) }, p.name)),
        problem && el('p', { class: 'card-problem' }, problem),
        role && el('p', { class: 'card-role' }, [el('span', { class: 'k' }, '역할'), role])
      ])
    ]);
  }

  // 묶음은 site-content.js 의 projectGroups 순서대로. 어느 묶음에도 없는 프로젝트는 마지막 묶음으로
  function projectGroups() {
    var byId = {}, used = {};
    PROJECTS.forEach(function (p) { byId[p.id] = p; });
    var groups = list(SITE.projectGroups).map(function (g) {
      return {
        title: text(g.title), desc: text(g.desc), featured: g.layout === 'featured',
        items: list(g.ids).map(function (id) { return byId[id]; }).filter(function (p) { return p && !used[p.id] && (used[p.id] = true); })
      };
    }).filter(function (g) { return g.items.length; });
    var rest = PROJECTS.filter(function (p) { return !used[p.id]; });
    if (rest.length) groups.push({ title: groups.length ? '그 밖의 작업' : '', desc: '', featured: !groups.length, items: rest });
    return groups;
  }

  function renderProjects(section) {
    var root = section.querySelector('[data-toc]');
    var groups = projectGroups();
    if (!groups.length) {
      root.replaceChildren(el('div', { class: 'placeholder' }, el('div', null, [el('strong', null, '준비 중'), '프로젝트 자료를 정리하고 있습니다.'])));
      return;
    }
    root.replaceChildren();
    groups.forEach(function (g, gi) {
      var hid = 'toc-group-' + (gi + 1);
      append(root, el('section', { class: 'toc-group', 'aria-labelledby': g.title ? hid : null }, [
        g.title && el('div', { class: 'toc-group-head', 'data-cat': g.title.split(' · ')[0] }, [
          el('h3', { id: hid }, g.title),
          el('span', { class: 'toc-group-n' }, g.items.length + '개')
        ]),
        g.desc && el('p', { class: 'toc-group-desc' }, g.desc),
        el('ul', { class: 'project-grid ' + (g.featured ? 'is-featured' : 'is-compact') },
          g.items.map(function (p) { return projectCard(p, g.title ? 'h4' : 'h3'); }))
      ]));
    });

    // 목차 아래 짧은 기록 (예: 실패 기록). 상세 페이지 없이 한 줄로
    var notes = list(SITE.projectNotes).filter(function (n) { return n && text(n.text); });
    if (notes.length) root.append(el('div', { class: 'toc-notes' }, notes.map(function (n) {
      return el('p', { class: 'toc-note' }, [text(n.label) && el('span', { class: 'toc-note-k' }, n.label), el('span', null, n.text)]);
    })));

    // 마우스가 없는 기기: 카드가 화면에 충분히 들어오면 소표지를 한 번 펼침
    if (matchMedia('(hover: none)').matches && !reduceMQ.matches && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { coverOn(e.target); io.unobserve(e.target); } });
      }, { threshold: 0.6 });
      root.querySelectorAll('.cv').forEach(function (c) { io.observe(c); });
    }
  }

  /* ---------- 프로젝트 상세: 소표지 → 구성 지도 → 문제 / 판단 근거 / 설계·실행 / 결과·한계 ---------- */
  var SECTIONS = [
    { id: 'problem', name: '문제', body: function (p) { return blocks(p.problem); },
      pending: function () { return '풀고자 한 문제를 정리해 추가합니다.'; } },
    { id: 'judgment', name: '판단 근거', body: function (p) { return blocks(p.judgmentEvidence); },
      pending: function () { return '판단의 근거가 된 관찰·자료를 확인한 뒤 정리합니다.'; } },
    { id: 'build', name: '설계·실행', body: function (p) { return blocks(p.approach); }, images: true,
      pending: function () { return '설계와 실행 과정을 정리해 추가합니다.'; } },
    { id: 'result', name: '결과·한계', body: function (p) { return blocks(p.outcome).concat(blocks(p.limitations)); },
      learned: function (p) { return blocks(p.learned); },
      // 확인된 결과가 없으면 evidence(보완할 자료 메모)를 '보완 예정'으로만 보여 줌
      pending: function (p) { return text(p.evidence) || '확인된 결과와 한계를 정리해 추가합니다.'; } }
  ];

  function isIndexUrl(url) {
    try {
      var u = new URL(url), here = new URL('./', location.href);
      return u.origin === here.origin && (u.pathname === here.pathname || u.pathname === here.pathname + 'index.html');
    } catch (e) { return false; }
  }
  // 목차에서 들어왔으면 뒤로 가기로 돌아가 스크롤 위치까지 그대로 복원
  function backToList(a) {
    a.addEventListener('click', function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (history.length > 1 && isIndexUrl(document.referrer)) { e.preventDefault(); history.back(); }
    });
    return a;
  }

  // 누르면 크게 보는 그림 표시 (실제 열기는 mountLightbox 가 맡음)
  function zoomable(img) {
    img.classList.add('is-zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', (img.alt ? img.alt + ' · ' : '') + '크게 보기');
    return img;
  }

  /* 기능별 화면(선택, p.features): 설계·실행 구간에서 기능·콘텐츠 종류마다 화면 한 장 + 이름 + 한 줄 설명.
     묶음 { title, note, cols, ratio, items: [{ label, text, image, fit }] } — 글은 데이터에 적힌 그대로 */
  function featureGroups(p) {
    return list(p.features).map(function (g) {
      var items = list(g && g.items).filter(function (it) { return it && toImage(it.image); });
      if (!items.length) return null;
      var grid = el('div', { class: 'feats-grid', style: '--feat-cols:' + (+g.cols || 2) + ';--feat-ratio:' + (text(g.ratio) || '16 / 10') });
      items.forEach(function (it) {
        var im = toImage(it.image);
        var img = imageNode(im, { alt: text(it.label), lazy: true });
        var card = el('figure', { class: 'feat' }, [
          el('div', { class: 'feat-shot' + (it.fit === 'contain' ? ' is-contain' : '') }, zoomable(img)),
          el('figcaption', null, [text(it.label) && el('strong', null, it.label), text(it.text) && el('span', null, it.text)])
        ]);
        img.addEventListener('error', function () { card.remove(); });
        grid.append(card);
      });
      return el('div', { class: 'feats' }, [
        text(g.title) && el('p', { class: 'feats-k' }, g.title),
        grid,
        text(g.note) && el('p', { class: 'feats-note' }, g.note)
      ]);
    }).filter(Boolean);
  }

  /* 그림 크게 보기: 상세 페이지의 그림(.is-zoomable)을 누르면 화면 가득 띄움. ←/→ 로 앞뒤 그림, Esc·바탕 누르면 닫힘 */
  function mountLightbox(scope) {
    var imgs = [], cur = 0, opener = null;
    var big = el('img', { alt: '' });
    var cap = el('figcaption');
    var count = el('p', { class: 'lb-count', 'aria-live': 'polite' });
    var btn = function (cls, label, kind) { var b = el('button', { type: 'button', class: cls, 'aria-label': label }, kind ? icon(kind) : '닫기'); return b; };
    var close = btn('lb-close', '닫기'), prev = btn('lb-nav lb-prev', '이전 그림', 'left'), next = btn('lb-nav lb-next', '다음 그림', 'right');
    var box = el('div', { class: 'lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': '그림 크게 보기', hidden: true }, [
      el('figure', { class: 'lb-fig' }, [big, cap]), prev, next, close, count
    ]);
    document.body.append(box);
    function captionOf(img) {
      var f = img.closest('figure'), c = f && f.querySelector('figcaption');
      if (!c) return img.alt;
      var parts = [].slice.call(c.children).map(function (n) { return n.textContent.trim(); }).filter(Boolean);
      return parts.length > 1 ? parts.join(' — ') : c.textContent.trim();
    }
    function show(i) {
      cur = (i + imgs.length) % imgs.length;
      var img = imgs[cur];
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      cap.textContent = captionOf(img);
      count.textContent = (cur + 1) + ' / ' + imgs.length;
      prev.hidden = next.hidden = imgs.length < 2;
    }
    function open(img) {
      imgs = [].slice.call(scope.querySelectorAll('img.is-zoomable'));
      opener = img;
      box.hidden = false;
      document.documentElement.classList.add('lb-open');
      show(Math.max(0, imgs.indexOf(img)));
      close.focus();
    }
    function shut() {
      box.hidden = true;
      document.documentElement.classList.remove('lb-open');
      big.removeAttribute('src');
      if (opener) opener.focus({ preventScroll: true });
    }
    scope.addEventListener('click', function (e) {
      var img = e.target.closest && e.target.closest('img.is-zoomable');
      if (img) open(img);
    });
    scope.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('is-zoomable')) { e.preventDefault(); open(e.target); }
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('lb-fig')) shut(); });
    close.addEventListener('click', shut);
    prev.addEventListener('click', function () { show(cur - 1); });
    next.addEventListener('click', function () { show(cur + 1); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') shut();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') {   // 초점은 창 안에서만 돎
        var fs = [prev, next, close].filter(function (b) { return !b.hidden; });
        var k = fs.indexOf(document.activeElement);
        e.preventDefault();
        fs[(k + (e.shiftKey ? -1 : 1) + fs.length) % fs.length].focus();
      }
    });
  }

  function figure(im, alt) {
    // wide: true 또는 가로가 세로의 2.4배 이상(표·대시보드 띠)인 그림은 이미지 묶음에서도 한 줄을 다 씀
    var wide = im.wide === true || (im.width && im.height && im.width / im.height >= 2.4);
    var f = el('figure', { class: 'story-figure' + (text(im.video) ? ' is-video' : '') + (text(im.video) && im.height > im.width ? ' is-portrait' : '') + (wide ? ' is-wide' : '') });
    var media;
    if (text(im.video)) {
      // 시연 영상: 소리 없음, 직접 재생(controls). 설명은 aria-label 로
      media = el('video', { controls: true, playsinline: true, muted: true, preload: 'none', poster: im.src, 'aria-label': text(im.alt) || alt });
      media.muted = true;
      if (im.width && im.height) { media.width = im.width; media.height = im.height; }
      if (text(im.webm)) media.append(el('source', { src: im.webm, type: 'video/webm' }));
      media.append(el('source', { src: im.video, type: 'video/mp4' }));
      videoFallback(media);
    } else {
      media = imageNode(im, { alt: alt, lazy: true });
      media.addEventListener('error', function () { f.remove(); });
      zoomable(media);
    }
    append(f, [media, text(im.caption) && el('figcaption', null, im.caption)]);
    return f;
  }

  /* 서비스 교육(선택 섹션 p.training): 직접 만든 트레이닝북을 한 쪽씩 넘겨 보고,
     네 장의 구성·선 서비스 문장·현장 사례·인정받은 기록을 함께 보여 줌. 글은 모두 데이터에 적힌 그대로.
     넘김: 지금 쪽이 왼쪽 모서리를 축으로 들려 넘어가고(그림자), 아래 다음 쪽이 드러남. 버튼·방향키·밀기 */
  function trainingBook(t) {
    var pages = list(t.pages).map(toImage).filter(Boolean);
    var last = pages.length - 1, cur = 0, anim = null;
    var pageEls = pages.map(function (im, i) {
      var img = el('img', { alt: text(im.alt) || (t.title + ' ' + (i + 1) + '쪽'), decoding: 'async', draggable: 'false' });
      if (im.width && im.height) { img.width = im.width; img.height = im.height; }
      img.dataset.src = im.src;
      return el('div', { class: 'tb-page' + (i === 0 ? ' is-now' : ''), 'aria-hidden': i === 0 ? null : 'true' }, [img, el('span', { class: 'tb-shade' })]);
    });
    function load(from, to) {
      for (var i = Math.max(0, from); i <= Math.min(last, to); i++) { var img = pageEls[i].firstChild; if (!img.src) img.src = img.dataset.src; }
    }
    var bookEl = el('div', { class: 'tb-book' }, pageEls);
    var counter = el('span', { class: 'tb-count', 'aria-live': 'polite' });
    var prev = el('button', { class: 'tb-btn', type: 'button', 'aria-label': '이전 쪽' }, icon('left'));
    var next = el('button', { class: 'tb-btn', type: 'button', 'aria-label': '다음 쪽' }, icon('right'));
    function show(n) {
      pageEls.forEach(function (pg, i) {
        pg.classList.toggle('is-now', i === n);
        pg.classList.remove('is-under');
        if (i === n) pg.removeAttribute('aria-hidden'); else pg.setAttribute('aria-hidden', 'true');
      });
      cur = n;
      counter.textContent = (n + 1) + ' / ' + pages.length;
      prev.disabled = n <= 0; next.disabled = n >= last;
      load(n - 1, n + 2);
    }
    var TURN = [
      { transform: 'perspective(2200px) rotateY(0deg)' },
      { transform: 'perspective(2200px) rotateY(-96deg)' }
    ];
    function go(d) {
      var n = cur + d;
      if (n < 0 || n > last) return;
      if (anim) anim.finish();
      load(n, n);
      if (reduceMQ.matches || typeof bookEl.animate !== 'function') return show(n);
      // 앞으로: 지금 쪽이 넘어가며 다음 쪽이 드러남 / 뒤로: 이전 쪽이 되돌아와 덮음
      var mover = d > 0 ? pageEls[cur] : pageEls[n];
      var under = d > 0 ? pageEls[n] : pageEls[cur];
      under.classList.add('is-under');
      mover.classList.add('is-turning');
      var opts = { duration: 620, easing: 'cubic-bezier(.45, .05, .3, 1)' };
      anim = mover.animate(d > 0 ? TURN : TURN.slice().reverse(), opts);
      mover.lastChild.animate(d > 0 ? [{ opacity: 0 }, { opacity: .55 }] : [{ opacity: .55 }, { opacity: 0 }], opts);
      under.lastChild.animate(d > 0 ? [{ opacity: .35 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: .35 }], opts);
      anim.onfinish = function () { anim = null; mover.classList.remove('is-turning'); show(n); };
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    // 밀어서 넘기기 (손가락·마우스)
    var sx = null;
    bookEl.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    bookEl.addEventListener('pointerup', function (e) {
      if (sx == null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      else if (e.pointerType === 'mouse') go(e.offsetX > bookEl.clientWidth / 2 ? 1 : -1);   // 누르면 누른 쪽으로
    });
    var fig = el('figure', { class: 'tb', tabindex: '0', 'aria-label': t.title + ' 넘겨 보기 (왼쪽·오른쪽 방향키)' }, [
      el('div', { class: 'tb-stage' }, bookEl),
      el('figcaption', { class: 'tb-bar' }, [
        el('span', { class: 'tb-title' }, [el('strong', null, t.title), text(t.meta) && el('span', null, t.meta)]),
        el('span', { class: 'tb-nav' }, [prev, counter, next])
      ])
    ]);
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    });
    load(0, 0);
    show(0);
    return fig;
  }

  function trainingSection(t) {
    var c = t.case || {}, r = t.recognition || {};
    var rImg = toImage(r.image);
    return el('div', { class: 'training' }, [
      text(t.intro) && el('p', { class: 'training-intro' }, t.intro),
      list(t.pages).length > 0 && trainingBook(t),
      text(t.pagesNote) && el('p', { class: 'training-note' }, t.pagesNote),
      list(t.chapters).length > 0 && el('ol', { class: 'tr-chapters' }, list(t.chapters).map(function (ch) {
        return el('li', null, [el('span', { class: 'tr-no' }, ch.no), el('strong', null, ch.name), el('p', null, ch.text)]);
      })),
      list(t.phrases).length > 0 && el('div', { class: 'tr-phrases' }, [
        text(t.phrasesLabel) && el('p', { class: 'tr-k' }, t.phrasesLabel),
        el('ul', null, list(t.phrases).map(function (q) { return el('li', null, '“' + q + '”'); }))
      ]),
      list(c.steps).length > 0 && el('div', { class: 'tr-case' }, [
        text(c.label) && el('p', { class: 'tr-k' }, c.label),
        el('ol', null, list(c.steps).map(function (st) { return el('li', null, st); })),
        text(c.quote) && el('blockquote', null, '“' + c.quote + '”'),
        text(c.note) && el('p', { class: 'tr-note' }, c.note)
      ]),
      (rImg || r.quote || list(r.awards).length) && el('div', { class: 'tr-proof' }, [
        rImg && figure(rImg, '선정 증서'),
        el('div', { class: 'tr-proof-side' }, [
          r.quote && text(r.quote.text) && el('blockquote', { class: 'tr-voice' }, [el('p', null, '“' + r.quote.text + '”'), text(r.quote.source) && el('cite', null, r.quote.source)]),
          list(r.awards).map(function (a) { return el('div', { class: 'tr-award' }, [el('span', null, a.k), el('strong', null, a.v)]); })
        ])
      ])
    ]);
  }

  /* ---------- 상세 그래프 (2026-12-12, DESIGN.md 3-4절) ----------
     p.charts[{ section, type, title, note, ... }] → 그 구간 본문 맨 위에 그림. 데이터만 고치면 그림도 바뀜.
     색: 강조 하나만 주황(c-hi), 나머지 회색(c-lo). 값 · 이름 글자는 글자색. 마우스를 올리면 값, '표로 보기'로 숫자 표.
     형식: bars · funnel · columns · slope · waterfall · dumbbell · waffle · ring · bullet · goal · range · steps · dots · line · stack
     폭에 맞춰 다시 그려서(ResizeObserver) 휴대폰에서도 글자 크기가 그대로 */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs, kids) {
    var n = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]); });
    [].concat(kids == null ? [] : kids).forEach(function (c) { if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return n;
  }
  function num(v) { return typeof v === 'number' ? v.toLocaleString('ko-KR') : text(v); }
  function shown(it, c) { return text(it.display) || (num(it.value) + (text(c.unit) || '')); }
  var measureCtx = null;
  function textW(s, px, bold) {
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = (bold ? '600 ' : '400 ') + px + 'px Pretendard, sans-serif';
    return measureCtx.measureText(String(s)).width;
  }
  // 막대: 값 쪽 끝만 4px 둥글게, 기준선 쪽은 각지게
  function hbar(x, y, w, h) {
    if (w <= 0) return '';
    var r = Math.min(4, w / 2, h / 2);
    return 'M' + x + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ',' + (y + h) + ' ' + (x + w - r) + ',' + (y + h) + 'H' + x + 'Z';
  }
  function vbar(x, y, w, h) {
    if (h <= 0) return '';
    var r = Math.min(4, w / 2, h / 2);
    return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z';
  }
  function T(x, y, s, cls, anchor) { return sv('text', { x: x, y: y, class: cls || 'ct-lab', 'text-anchor': anchor || null }, s); }
  function labelCol(labels, W) { var m = 0; labels.forEach(function (l) { m = Math.max(m, textW(l, 13)); }); return Math.min(Math.ceil(m) + 12, Math.round(W * 0.42)); }

  var DRAW = {
    // 가로 막대: 항목끼리 크기 비교
    bars: function (g, W, c) {
      var it = list(c.items), lw = labelCol(it.map(function (i) { return i.label; }), W);
      var vw = Math.max.apply(null, it.map(function (i) { return textW(shown(i, c), 13, true); })) + 10;
      var max = c.max || Math.max.apply(null, it.map(function (i) { return i.value; })), bw = Math.max(40, W - lw - vw), row = 32, bh = 18;
      it.forEach(function (i, k) {
        var y = k * row + 4, w = Math.max(2, i.value / max * bw);
        g.append(T(lw - 10, y + 13, i.label, 'ct-lab', 'end'),
          sv('path', { d: hbar(lw, y, w, bh), class: i.hi ? 'c-hi' : 'c-lo', 'data-tip': i.label + ' · ' + shown(i, c) }),
          T(lw + w + 6, y + 13, shown(i, c), 'ct-val'));
      });
      return it.length * row;
    },
    // 깔때기: 단계마다 줄어드는 값. 왼쪽 기준선에서 시작하는 막대로 (가운데 정렬은 값 글자와 떨어져 보임)
    funnel: function (g, W, c) { return DRAW.bars(g, W, c); },
    // 세로 막대: 날짜 · 주별 값
    columns: function (g, W, c) {
      var it = list(c.items), H = 184, top = 22, base = H - 24, n = it.length, slot = W / n, bw = Math.min(24, slot * 0.62);
      var max = Math.max.apply(null, it.map(function (i) { return i.value; }));
      var many = n > 6;
      var fitLab = it.every(function (i) { return textW(i.label, 12) + 8 < slot; });
      g.append(sv('line', { x1: 0, x2: W, y1: base + 0.5, y2: base + 0.5, class: 'c-axis' }));
      it.forEach(function (i, k) {
        var h = Math.max(2, i.value / max * (base - top)), x = k * slot + (slot - bw) / 2;
        g.append(sv('path', { d: vbar(x, base - h, bw, h), class: i.hi ? 'c-hi' : 'c-lo', 'data-tip': i.label + ' · ' + shown(i, c) }));
        if (!many || i.hi || i.value === max) g.append(T(x + bw / 2, base - h - 6, shown(i, c), 'ct-val', 'middle'));
        if (fitLab || k % 2 === 0 || i.hi) g.append(T(x + bw / 2, base + 17, i.label, 'ct-sub', 'middle'));
      });
      return H;
    },
    // 기울기: 전과 후 두 값
    slope: function (g, W, c) {
      var a = c.from, b = c.to, H = 150, top = 26, bot = H - 30, x1 = Math.min(90, W * 0.24), x2 = W - Math.min(90, W * 0.24);
      var lo = Math.min(a.value, b.value), hi = Math.max(a.value, b.value), pad = (hi - lo) * 0.15 || 1;
      var y = function (v) { return bot - (v - (lo - pad)) / ((hi + pad) - (lo - pad)) * (bot - top); };
      g.append(sv('line', { x1: x1, y1: y(a.value), x2: x2, y2: y(b.value), class: 'c-hi-line', 'stroke-width': 2.5 }),
        sv('circle', { cx: x1, cy: y(a.value), r: 6, class: 'c-lo c-ring', 'data-tip': a.label + ' · ' + shown(a, c) }),
        sv('circle', { cx: x2, cy: y(b.value), r: 7, class: 'c-hi c-ring', 'data-tip': b.label + ' · ' + shown(b, c) }),
        T(x1, y(a.value) - 14, shown(a, c), 'ct-val', 'middle'), T(x2, y(b.value) - 14, shown(b, c), 'ct-val', 'middle'),
        T(x1, H - 6, a.label, 'ct-sub', 'middle'), T(x2, H - 6, b.label, 'ct-sub', 'middle'));
      if (text(c.delta)) g.append(T(W / 2, (y(a.value) + y(b.value)) / 2 + 22, c.delta, 'ct-val', 'middle'));
      return H;
    },
    // 워터폴: 증감이 쌓여 합계가 되는 값
    waterfall: function (g, W, c) {
      var it = list(c.items), H = 210, top = 24, base = H - 26, n = it.length + 1, slot = W / n, bw = Math.min(24, slot * 0.55);
      var cum = 0, steps = it.map(function (i) { var s = { from: cum, to: cum + i.value, i: i }; cum += i.value; return s; });
      var hiV = Math.max.apply(null, steps.map(function (s) { return Math.max(s.from, s.to); }).concat([cum])), loV = Math.min(0, Math.min.apply(null, steps.map(function (s) { return Math.min(s.from, s.to); })));
      var y = function (v) { return base - (v - loV) / (hiV - loV) * (base - top); };
      g.append(sv('line', { x1: 0, x2: W, y1: y(0) + 0.5, y2: y(0) + 0.5, class: 'c-axis' }));
      steps.forEach(function (s, k) {
        var x = k * slot + (slot - bw) / 2, ya = y(Math.max(s.from, s.to)), h = Math.max(2, Math.abs(y(s.from) - y(s.to)));
        g.append(sv('rect', { x: x, y: ya, width: bw, height: h, rx: 3, class: s.i.value >= 0 ? 'c-hi' : 'c-lo', 'data-tip': s.i.label + ' · ' + shown(s.i, c) }),
          T(x + bw / 2, (s.i.value >= 0 ? ya - 6 : ya + h + 14), shown(s.i, c), 'ct-val', 'middle'),
          T(x + bw / 2, base + 18, s.i.label, 'ct-sub', 'middle'));
        if (k < steps.length) g.append(sv('line', { x1: x + bw, x2: x + slot, y1: y(s.to) + 0.5, y2: y(s.to) + 0.5, class: 'c-grid' }));
      });
      var xt = (n - 1) * slot + (slot - bw) / 2, yt = y(cum);
      g.append(sv('path', { d: vbar(xt, yt, bw, y(0) - yt), class: 'c-hi2', 'data-tip': (text(c.totalLabel) || '합계') + ' · ' + (text(c.totalDisplay) || num(cum)) }),
        T(xt + bw / 2, yt - 6, text(c.totalDisplay) || num(cum), 'ct-val', 'middle'), T(xt + bw / 2, base + 18, text(c.totalLabel) || '합계', 'ct-sub', 'middle'));
      return H;
    },
    // 덤벨: 두 집단 비교 (같은 눈금)
    dumbbell: function (g, W, c) {
      var a = c.a, b = c.b, min = c.min || 0, max = c.max || 100, H = 96, cy = 44, pad = 26;
      var x = function (v) { return pad + (v - min) / (max - min) * (W - pad * 2); };
      g.append(sv('line', { x1: pad, x2: W - pad, y1: cy, y2: cy, class: 'c-grid' }),
        sv('line', { x1: x(a.value), x2: x(b.value), y1: cy, y2: cy, class: 'c-lo-line', 'stroke-width': 4 }),
        sv('circle', { cx: x(a.value), cy: cy, r: 7, class: (a.hi ? 'c-hi' : 'c-lo') + ' c-ring', 'data-tip': a.label + ' · ' + shown(a, c) }),
        sv('circle', { cx: x(b.value), cy: cy, r: 7, class: (b.hi ? 'c-hi' : 'c-lo') + ' c-ring', 'data-tip': b.label + ' · ' + shown(b, c) }),
        T(x(a.value), cy - 15, shown(a, c), 'ct-val', 'middle'), T(x(b.value), cy - 15, shown(b, c), 'ct-val', 'middle'),
        T(x(a.value), cy + 26, a.label, 'ct-sub', 'middle'), T(x(b.value), cy + 26, b.label, 'ct-sub', 'middle'),
        T(pad, H - 2, num(min) + (text(c.unit) || ''), 'ct-sub', 'start'), T(W - pad, H - 2, num(max) + (text(c.unit) || ''), 'ct-sub', 'end'));
      return H;
    },
    // 와플: 전체 중 일부 (100이 넘으면 한 칸 = 1%)
    waffle: function (g, W, c) {
      var total = c.total, part = c.part, cells = total > 100 ? 100 : total, on = total > 100 ? Math.round(part / total * 100) : part;
      var cols = c.cols || (cells === 100 ? 10 : Math.min(cells, 10)), sz = 14, gap = 3, rows = Math.ceil(cells / cols);
      for (var i = 0; i < cells; i++) g.append(sv('rect', { x: (i % cols) * (sz + gap), y: Math.floor(i / cols) * (sz + gap), width: sz, height: sz, rx: 3, class: i < on ? 'c-hi' : 'c-track' }));
      var gx = cols * (sz + gap) + 18, H = Math.max(rows * (sz + gap), 74);
      var pct = (part / total * 100).toFixed(1).replace(/\.0$/, '') + '%';
      g.append(T(gx, 30, text(c.big) || pct, 'ct-big'), T(gx, 52, num(part) + ' / ' + num(total) + (text(c.unit) || ''), 'ct-sub'));
      if (total > 100) g.append(T(gx, 70, '한 칸 = 1%', 'ct-sub'));
      g.setAttribute('data-tip', (text(c.partLabel) || '') + ' ' + num(part) + ' / ' + num(total));
      return H;
    },
    // 링: 비율 하나
    ring: function (g, W, c) {
      var p = c.total ? c.part / c.total : c.value / 100, R = 44, sw = 12, cx = R + sw / 2 + 2, cy = R + sw / 2 + 2, C = 2 * Math.PI * R;
      var pct = (p * 100).toFixed(1).replace(/\.0$/, '') + '%';
      g.append(sv('circle', { cx: cx, cy: cy, r: R, class: 'c-track-line', 'stroke-width': sw, fill: 'none' }),
        sv('circle', { cx: cx, cy: cy, r: R, class: 'c-hi-line', 'stroke-width': sw, fill: 'none', 'stroke-dasharray': (C * p).toFixed(1) + ' ' + C.toFixed(1), transform: 'rotate(-90 ' + cx + ' ' + cy + ')', 'stroke-linecap': 'butt', 'data-tip': pct }),
        T(cx, cy + 6, text(c.big) || pct, 'ct-ring', 'middle'));
      list(c.lines).forEach(function (l, k) { g.append(T(cx * 2 + 14, cy - 8 + k * 20, l, k ? 'ct-sub' : 'ct-val')); });
      return cy * 2;
    },
    // 불릿: 정해진 척도 위의 점수
    bullet: function (g, W, c) {
      var it = list(c.items), lw = labelCol(it.map(function (i) { return i.label; }), W), vw = 52, max = c.max, bw = Math.max(60, W - lw - vw), row = 30, bh = 12;
      it.forEach(function (i, k) {
        var y = k * row + 6;
        g.append(T(lw - 10, y + 10, i.label, 'ct-lab', 'end'),
          sv('rect', { x: lw, y: y, width: bw, height: bh, rx: 6, class: 'c-track' }),
          sv('path', { d: hbar(lw, y, Math.max(2, i.value / max * bw), bh), class: i.hi ? 'c-hi' : 'c-lo', 'data-tip': i.label + ' · ' + shown(i, c) }),
          T(lw + bw + 8, y + 10, shown(i, c), 'ct-val'));
      });
      var yb = it.length * row + 4;
      g.append(T(lw, yb + 10, text(c.minLabel) || '0', 'ct-sub', 'start'), T(lw + bw, yb + 10, text(c.maxLabel) || num(max), 'ct-sub', 'end'));
      return yb + 14;
    },
    // 목표선 막대: 목표 대비 값
    goal: function (g, W, c) {
      var max = Math.max(c.value, c.goal) * 1.12, H = 74, y = 26, bh = 20, x = function (v) { return v / max * (W - 8); };
      g.append(sv('rect', { x: 0, y: y, width: W - 8, height: bh, rx: 4, class: 'c-track' }),
        sv('path', { d: hbar(0, y, x(c.value), bh), class: 'c-hi', 'data-tip': (text(c.label) || '') + ' ' + (text(c.display) || num(c.value)) }),
        sv('line', { x1: x(c.goal), x2: x(c.goal), y1: y - 8, y2: y + bh + 8, class: 'c-ref' }),
        T(x(c.goal), y - 12, text(c.goalLabel) || ('목표 ' + num(c.goal)), 'ct-sub', 'middle'),
        T(Math.min(x(c.value), W - 8), y + bh + 22, text(c.display) || num(c.value), 'ct-val', 'end'));
      return H;
    },
    // 범위 막대: 최소~최대
    range: function (g, W, c) {
      var it = list(c.items), lw = labelCol(it.map(function (i) { return i.label; }), W), max = c.max, vw = 72, bw = Math.max(60, W - lw - vw), row = 32, bh = 14;
      var x = function (v) { return lw + v / max * bw; };
      it.forEach(function (i, k) {
        var y = k * row + 6, xa = x(i.min), xb = Math.max(x(i.max), xa + bh);
        g.append(T(lw - 10, y + 11, i.label, 'ct-lab', 'end'),
          sv('line', { x1: lw, x2: lw + bw, y1: y + bh / 2, y2: y + bh / 2, class: 'c-grid' }),
          sv('rect', { x: xa, y: y, width: xb - xa, height: bh, rx: bh / 2, class: i.hi ? 'c-hi' : 'c-lo', 'data-tip': i.label + ' · ' + text(i.display) }),
          T(xb + 8, y + 11, text(i.display), 'ct-val'));
      });
      var yb = it.length * row + 4;
      g.append(T(lw, yb + 10, '0', 'ct-sub', 'start'), T(lw + bw, yb + 10, num(max) + (text(c.unit) || ''), 'ct-sub', 'end'));
      return yb + 14;
    },
    // 단계 띠: 과정 안에서 맡은 몫
    steps: function (g, W, c) {
      var it = list(c.items), n = it.length, gap = 2, cw = (W - gap * (n - 1)) / n, y = 22, h = 30;
      g.append(sv('rect', { x: 0, y: 2, width: 10, height: 10, rx: 2, class: 'c-hi' }), T(16, 11, text(c.onLabel) || '자동', 'ct-sub'),
        sv('rect', { x: 64, y: 2, width: 10, height: 10, rx: 2, class: 'c-lo' }), T(80, 11, text(c.offLabel) || '직접', 'ct-sub'));
      it.forEach(function (i, k) {
        var x = k * (cw + gap);
        g.append(sv('rect', { x: x, y: y, width: cw, height: h, rx: 4, class: i.on ? 'c-hi' : 'c-lo', 'data-tip': i.label + ' · ' + (i.on ? (text(c.onLabel) || '자동') : (text(c.offLabel) || '직접')) }));
        var lab = i.label, fs = 12;
        if (textW(lab, fs) > cw - 2) lab = String(k + 1);
        g.append(T(x + cw / 2, y + h + 16, lab, 'ct-sub', 'middle'));
      });
      return y + h + 22;
    },
    // 점 격자: 전체 중 몇 개 (이름은 마우스를 올리면)
    dots: function (g, W, c) {
      var total = c.total, on = c.on == null ? total : c.on, cols = c.cols || total, r = 12, gap = 6;
      var step = Math.min(r * 2 + gap, (W - 4) / cols), rr = Math.max(4, Math.min(r, step / 2 - 2)), rows = Math.ceil(total / cols), names = list(c.names);
      for (var i = 0; i < total; i++) {
        var col = i % cols, row = Math.floor(i / cols);
        g.append(sv('circle', { cx: col * step + rr + 2, cy: row * (rr * 2 + gap) + rr + 2, r: rr, class: i < on ? (c.shade ? 'c-shade-' + row : 'c-hi') : 'c-track', 'data-tip': text(names[i]) || null }));
      }
      var h = rows * (rr * 2 + gap) + 4;
      if (text(c.caption)) { g.append(T(0, h + 14, c.caption, 'ct-sub')); h += 20; }
      return h;
    },
    // 선: 이어진 회차 값
    line: function (g, W, c) {
      var it = list(c.items), H = 150, top = 26, base = H - 28, pad = 30, n = it.length;
      var max = Math.max.apply(null, it.map(function (i) { return i.value; })), min = 0;
      var x = function (k) { return pad + k * (W - pad * 2) / (n - 1); }, y = function (v) { return base - (v - min) / (max - min) * (base - top); };
      g.append(sv('line', { x1: 0, x2: W, y1: base + 0.5, y2: base + 0.5, class: 'c-axis' }),
        sv('polyline', { points: it.map(function (i, k) { return x(k) + ',' + y(i.value); }).join(' '), class: 'c-hi-line', fill: 'none', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      it.forEach(function (i, k) {
        g.append(sv('circle', { cx: x(k), cy: y(i.value), r: 5, class: 'c-hi c-ring', 'data-tip': i.label + ' · ' + shown(i, c) }),
          T(x(k), y(i.value) - 12, shown(i, c), 'ct-val', 'middle'), T(x(k), H - 8, i.label, 'ct-sub', 'middle'));
      });
      return H;
    },
    // 100% 띠: 한 전체를 나눈 비율
    stack: function (g, W, c) {
      var it = list(c.items), sum = it.reduce(function (a, i) { return a + i.value; }, 0), x = 0, gap = 2, h = 28, cls = ['c-hi', 'c-lo', 'c-hi2'];
      it.forEach(function (i, k) {
        var w = i.value / sum * (W - gap * (it.length - 1));
        g.append(sv('rect', { x: x, y: 0, width: w, height: h, rx: 4, class: cls[k % cls.length], 'data-tip': i.label + ' · ' + shown(i, c) }));
        var lab = shown(i, c);
        if (textW(lab, 13, true) + 16 < w) g.append(T(x + 8, 19, lab, 'ct-in'));
        g.append(sv('rect', { x: x, y: h + 12, width: 10, height: 10, rx: 2, class: cls[k % cls.length] }), T(x + 16, h + 21, i.label + ' ' + lab, 'ct-sub'));
        x += w + gap;
      });
      return h + 28;
    }
  };
  var WIDE = { bars: 1, funnel: 1, columns: 1, waterfall: 1, bullet: 1, range: 1, steps: 1, dots: 1, line: 1, stack: 1 };

  // 표로 보기: 같은 숫자를 글로
  function chartRows(c) {
    if (Array.isArray(c.table)) return c.table;
    var it = list(c.items);
    switch (c.type) {
      case 'slope': return [[c.from.label, shown(c.from, c)], [c.to.label, shown(c.to, c)]];
      case 'dumbbell': return [[c.a.label, shown(c.a, c)], [c.b.label, shown(c.b, c)]];
      case 'waffle': case 'ring': return [[text(c.partLabel) || '부분', num(c.part != null ? c.part : c.value)], [text(c.totalLabel) || '전체', c.total != null ? num(c.total) : '100%']];
      case 'goal': return [[text(c.label) || '값', text(c.display) || num(c.value)], ['목표', num(c.goal)]];
      case 'range': return it.map(function (i) { return [i.label, text(i.display)]; });
      case 'steps': return it.map(function (i) { return [i.label, i.on ? (text(c.onLabel) || '자동') : (text(c.offLabel) || '직접')]; });
      case 'dots': return list(c.names).length ? list(c.names).map(function (n, k) { return [n, k < (c.on == null ? c.total : c.on) ? '○' : '—']; }) : [['전체', num(c.total)], ['표시', num(c.on == null ? c.total : c.on)]];
      case 'waterfall': return it.map(function (i) { return [i.label, shown(i, c)]; }).concat([[text(c.totalLabel) || '합계', text(c.totalDisplay) || '']]);
      default: return it.map(function (i) { return [i.label, shown(i, c)]; });
    }
  }

  var chartTip = null;
  function chartTipOn(fig) {
    if (!chartTip) { chartTip = el('div', { class: 'chart-tip', role: 'presentation' }); document.body.append(chartTip); }
    fig.addEventListener('pointermove', function (e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (!t || !fig.contains(t)) { chartTip.classList.remove('is-on'); return; }
      chartTip.textContent = t.getAttribute('data-tip');
      chartTip.style.left = (e.clientX + 14) + 'px'; chartTip.style.top = (e.clientY + 14) + 'px';
      chartTip.classList.add('is-on');
    });
    fig.addEventListener('pointerleave', function () { chartTip.classList.remove('is-on'); });
  }

  function chartFigure(c) {
    var draw = DRAW[c.type];
    if (!draw) return null;
    var svgEl = sv('svg', { class: 'chart-svg', role: 'img', 'aria-label': text(c.title) + ': ' + chartRows(c).map(function (r) { return r.join(' '); }).join(', ') });
    var fig = el('figure', { class: 'chart chart--' + c.type + ((c.wide != null ? c.wide : WIDE[c.type]) ? ' is-wide' : '') }, [
      el('figcaption', { class: 'chart-title' }, c.title),
      svgEl,
      text(c.note) && el('p', { class: 'chart-note' }, c.note),
      el('details', { class: 'chart-table' }, [el('summary', null, '표로 보기'),
        el('table', null, el('tbody', null, chartRows(c).map(function (r) { return el('tr', null, [el('th', { scope: 'row' }, r[0]), el('td', null, r[1])]); })))])
    ]);
    var lastW = 0;
    function render() {
      var W = Math.floor(svgEl.getBoundingClientRect().width);
      if (!W || W === lastW) return;
      lastW = W;
      svgEl.replaceChildren();
      var g = sv('g', { transform: 'translate(0,4)' });
      svgEl.append(g);
      var H = draw(g, W, c) + 10;
      svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svgEl.setAttribute('height', H);
    }
    if ('ResizeObserver' in window) new ResizeObserver(render).observe(svgEl);
    requestAnimationFrame(render);
    chartTipOn(fig);
    return fig;
  }

  function renderDetail(root) {
    var id = new URLSearchParams(location.search).get('id');
    var index = -1;
    PROJECTS.some(function (p, i) { if (p.id === id) { index = i; return true; } return false; });
    if (index < 0) return renderNotFound(root);

    var p = PROJECTS[index];
    var cats = categories(p);
    var role = roleText(p);
    var period = text(p.period);
    var link = safeUrl(p.link);
    var lede = text(p.displayProblem) || text(p.desc);
    var isDraft = /^draft/.test(text(p.contentStatus));
    var cover = toImage(p.image);
    var detailImages = list(p.detailImages).map(toImage).filter(Boolean);
    // 대표 이미지는 상세 이미지에 같은 파일이 없을 때만 설계·실행 맨 앞에 둠
    // (로고처럼 작업 화면이 아닌 대표 이미지는 showInDetail: false)
    if (cover && cover.showInDetail !== false && !detailImages.some(function (im) { return im.src === cover.src; })) detailImages.unshift(cover);

    document.title = p.name + ' · 김시언 포트폴리오';
    var md = document.querySelector('meta[name="description"]');
    if (md && lede) md.setAttribute('content', p.name + ' — ' + lede);

    var sections = SECTIONS.map(function (s) {
      var body = s.body(p);
      var imgs = s.images ? detailImages : [];
      var learned = s.learned ? s.learned(p) : [];
      var charts = list(p.charts).filter(function (c) { return c && c.section === s.id; });
      return { s: s, body: body, imgs: imgs, learned: learned, charts: charts, filled: body.length + imgs.length + learned.length + charts.length > 0 };
    });
    // 선택 섹션: 서비스 교육 자료가 있으면 '설계·실행' 다음에
    if (p.training && typeof p.training === 'object') {
      var at = sections.findIndex(function (x) { return x.s.id === 'build'; }) + 1;
      sections.splice(at, 0, { s: { id: 'training', name: '서비스 교육' }, body: [], imgs: [], learned: [], filled: true, node: trainingSection(p.training) });
    }

    // 소표지: 어두운 면의 점들이 불씨의 온기로 밝아진 뒤 프로젝트명이 드러남 (긴 도입 없이 바로 읽을 수 있음)
    // 목차 카드와 같은 소표지(상징·지표)를 오른쪽에 크게 두고, 등장이 끝나면 한 번 펼침
    var heroArt = coverArt(p, true);
    // 영상은 첫 화면(poster)에서 멈춰 보이지 않게 바로 재생, 나머지는 등장이 끝난 뒤 한 번 펼침
    var heroDelay = reduceMQ.matches || (p.cover && p.cover.type === 'video') ? 0 : 1100;
    if (heroArt) setTimeout(function () { coverOn(heroArt); }, heroDelay);
    var subcover = el('section', { class: 'subcover' + (heroArt ? ' has-cover' : ''), 'aria-labelledby': 'project-title' }, [
      el('div', { class: 'subcover-art', 'aria-hidden': 'true' }, [
        el('span', { class: 'sc-dots' }), el('span', { class: 'sc-dots sc-dots--warm' }), el('span', { class: 'sc-ember' })
      ]),
      heroArt && el('div', { class: 'subcover-cover' }, heroArt),
      el('div', { class: 'subcover-copy' }, [
        el('p', { class: 'subcover-eyebrow' }, ['PROJECT ' + pad(index + 1), cats.length ? ' · ' + cats.join(' · ') : '']),
        el('h1', { id: 'project-title', class: 'subcover-title' }, p.name),
        lede && el('p', { class: 'subcover-lede' }, lede)
      ])
    ]);

    var facts = el('dl', { class: 'facts' }, [
      cats.length > 0 && el('div', null, [el('dt', null, '분야'), el('dd', { class: 'card-cats' }, cats.map(function (c, k) {
        return [k > 0 && el('span', { class: 'card-cat-sep' }, ' · '), el('span', { class: 'card-cat', 'data-cat': c }, c)];
      }))]),
      period && el('div', null, [el('dt', null, '기간'), el('dd', null, period)]),
      role && el('div', null, [el('dt', null, '역할'), el('dd', null, role)]),
      link && el('div', null, [el('dt', null, '링크'), el('dd', null, el('a', { href: link, target: '_blank', rel: 'noopener' }, [text(p.linkLabel) || '프로젝트 보기', icon('up-right')]))])
    ]);

    // 구성 지도: 네 단계가 블록으로 이어지고, 정리된 단계와 보완할 단계를 구분 (수치는 쓰지 않음)
    var map = el('nav', { class: 'story-map', 'aria-label': '이 프로젝트의 구성' }, el('ol', null, sections.map(function (x, i) {
      return el('li', { style: '--i:' + i }, el('a', { class: 'step' + (x.filled ? '' : ' is-pending'), href: '#' + x.s.id }, [
        el('span', { class: 'step-mark', 'aria-hidden': 'true' }),
        el('span', { class: 'step-no' }, pad(i + 1)),
        el('span', { class: 'step-name' }, x.s.name),
        !x.filled && el('span', { class: 'step-state' }, '보완 예정')
      ]));
    })));

    // 왼쪽 칸(2026-12-09, DESIGN.md 3절): 문제 = 기획 의도 · 판단 근거 = 근거 수치 · 설계·실행 = 사용한 기술 · 결과·한계 = 결과 수치
    // 데이터가 없으면 그 구간의 이름표 줄(label)을 '살펴본 것' · '한 일' 목록으로 대신함 (새 내용을 만들지 않음)
    function numList(items, note) {
      var xs = list(items).filter(function (m) { return m && text(m.value); });
      if (!xs.length) return null;
      return [el('ul', { class: 'aside-nums' }, xs.map(function (m) {
        return el('li', null, [el('strong', null, m.value), text(m.label) && el('span', null, m.label), text(m.note) && el('span', { class: 'aside-note' }, m.note)]);
      })), text(note) && el('p', { class: 'aside-src' }, note)];
    }
    function labelList(items) {
      var ls = list(items).filter(function (b) { return b && typeof b === 'object' && text(b.label); }).map(function (b) { return b.label; });
      return ls.length ? el('ul', { class: 'aside-list' }, ls.map(function (l) { return el('li', null, l); })) : null;
    }
    function aside(id) {
      var k = null, body = null;
      if (id === 'problem' && text(p.intent)) { k = '기획 의도'; body = el('p', { class: 'aside-intent' }, p.intent); }
      else if (id === 'judgment') {
        body = numList(p.basis, p.basisNote); k = '근거 수치';
        if (!body) { body = labelList(p.judgmentEvidence); k = '살펴본 것'; }
      } else if (id === 'build') {
        var tools = paras(p.tools);
        if (tools.length) { k = '사용한 기술 · 도구'; body = el('p', { class: 'aside-chips' }, tools.map(function (x) { return el('span', { class: 'me-chip' }, x); })); }
        else { body = labelList(p.approach); k = '한 일'; }
      } else if (id === 'result') {
        body = numList(p.metrics, p.metricsNote); k = '결과 수치';
        // 잰 수치가 없으면 그렇다고 분명히 적음 (예: 카드뉴스 자동화)
        if (!body && text(p.resultNote)) body = el('p', { class: 'aside-intent' }, p.resultNote);
      }
      return body ? el('div', { class: 'story-aside' }, [el('p', { class: 'aside-k' }, k), body]) : null;
    }

    var story = el('div', { class: 'story' }, sections.map(function (x, i) {
      var body = el('div', { class: 'story-body' + (x.node ? ' is-wide' : '') });
      var figs = list(x.charts).map(chartFigure).filter(Boolean);
      // 좁은 그래프는 두 장씩 한 줄. 짝이 없으면 한 줄 전체로 (빈칸이 남지 않게)
      var alone = null;
      figs.forEach(function (f) {
        if (f.classList.contains('is-wide')) { if (alone) alone.classList.add('is-wide'); alone = null; }
        else alone = alone ? null : f;
      });
      if (alone) alone.classList.add('is-wide');
      if (figs.length) body.append(el('div', { class: 'charts' }, figs));
      append(body, renderBlocks(x.body));
      if (x.node) body.append(x.node);
      if (x.s.id === 'build') append(body, featureGroups(p));
      if (x.imgs.length) {
        var figs = x.imgs.map(function (im, k) { return figure(im, p.name + ' 작업 화면 ' + (k + 1)); });
        body.append(figs.length > 1 ? el('div', { class: 'story-gallery' }, figs) : figs[0]);
      }
      if (x.learned.length) body.append(el('div', { class: 'learned' }, [el('p', { class: 'learned-k' }, '배운 점'), renderBlocks(x.learned)]));
      if (!x.filled) body.append(el('p', { class: 'pending' }, [el('span', { class: 'pending-tag' }, '보완 예정'), el('span', null, x.s.pending(p))]));
      return el('section', { class: 'story-section', id: x.s.id, 'aria-labelledby': x.s.id + '-title' }, [
        el('div', { class: 'story-head' }, [el('span', { class: 'story-no' }, pad(i + 1)), el('h2', { id: x.s.id + '-title' }, x.s.name), aside(x.s.id)]),
        body
      ]);
    }));

    var prev = PROJECTS[index - 1], next = PROJECTS[index + 1];
    var pager = el('nav', { class: 'pager', 'aria-label': '다른 프로젝트' }, [
      prev ? el('a', { class: 'pager-link is-prev', href: detailHref(prev.id) }, [el('span', { class: 'pager-k' }, [icon('left'), '이전 프로젝트']), el('span', { class: 'pager-name' }, prev.name)]) : el('span'),
      backToList(el('a', { class: 'pill-link pager-list', href: './#projects' }, '프로젝트 목록')),
      next ? el('a', { class: 'pager-link is-next', href: detailHref(next.id) }, [el('span', { class: 'pager-k' }, ['다음 프로젝트', icon('right')]), el('span', { class: 'pager-name' }, next.name)]) : el('span')
    ]);

    root.replaceChildren();
    append(root, [
      backToList(el('a', { class: 'back-link', href: './#projects' }, [icon('left'), '프로젝트 목록'])),
      subcover,
      el('div', { class: 'project-body', id: 'project-body', tabindex: '-1' }, [
        facts,
        isDraft && el('p', { class: 'draft-note' }, '이 페이지의 설명은 정리 중인 초안입니다. 담당 역할과 결과는 자료를 확인한 뒤 추가합니다.'),
        map,
        story,
        pager
      ])
    ]);
    if (!root._lightbox) { root._lightbox = true; mountLightbox(root); }

    // 새로고침·직접 진입 시 #problem 같은 구간 주소로 이동
    if (location.hash.length > 1) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
    }
  }

  function renderNotFound(root) {
    document.title = '프로젝트를 찾을 수 없음 · 김시언 포트폴리오';
    root.replaceChildren(el('section', { class: 'not-found', id: 'project-body', tabindex: '-1' }, [
      el('p', { class: 'section-label' }, 'PROJECT'),
      el('h1', null, '프로젝트를 찾을 수 없습니다'),
      el('p', null, '주소가 바뀌었거나 아직 준비 중인 프로젝트입니다.'),
      el('a', { class: 'pill-link', href: './#projects' }, [el('span', null, '프로젝트 목록으로'), icon('right')])
    ]));
  }

  /* ---------- 자기소개 페이지 (about.html) ----------
     남색 판(이름 · 키워드 · 한 문장 · 사진 순환) → 소개 → 이력(학력 · 경력·교육 · 수상 · 활동) → 사용 툴 → 연락처
     이력은 site-content.js 의 profile 에 적힌 것만, 관련 프로젝트는 상세 페이지로 이어짐 */
  // historyOnly: 첫 화면(단일 페이지)의 '이력' 구간 — 소개·연락처는 첫 화면에 따로 있으므로 이력 · 사용 툴만 그림
  function renderMe(root, historyOnly) {
    var prof = SITE.profile || {};
    var about = SITE.about || {};
    var c = SITE.contact || {};
    var email = text(c.email);
    var links = list(c.links).map(function (l) { return { label: text(l.label) || text(l.url), url: safeUrl(l.url) }; }).filter(function (l) { return l.url; });
    var byId = {};
    PROJECTS.forEach(function (p) { byId[p.id] = p; });

    var media = el('div', { class: 'me-hero-media', 'data-about-media': '' });
    var hero = el('section', { class: 'subcover me-hero', 'aria-labelledby': 'me-title' }, [
      el('div', { class: 'subcover-art', 'aria-hidden': 'true' }, [
        el('span', { class: 'sc-dots' }), el('span', { class: 'sc-dots sc-dots--warm' }), el('span', { class: 'sc-ember' })
      ]),
      el('div', { class: 'subcover-copy me-hero-copy' }, [
        el('p', { class: 'subcover-eyebrow' }, 'ABOUT ME · 자기소개'),
        el('h1', { id: 'me-title', class: 'subcover-title' }, text(SITE.name) || '김시언'),
        text(SITE.role) && el('p', { class: 'me-role' }, SITE.role),
        text(prof.tagline) && el('p', { class: 'subcover-lede' }, prof.tagline),
        text(SITE.keyword) && el('div', { class: 'me-keyword' }, [
          el('span', { class: 'me-keyword-k' }, 'KEYWORD'),
          el('strong', { class: 'me-keyword-v' }, SITE.keyword),
          text(SITE.definition) && el('p', { class: 'me-keyword-d' }, SITE.definition)
        ])
      ]),
      media
    ]);

    var no = 0;
    function section(id, title, body) {
      no += 1;
      return el('section', { class: 'story-section', id: id, 'aria-labelledby': id + '-title' }, [
        el('div', { class: 'story-head' }, [el('span', { class: 'story-no' }, pad(no)), el('h2', { id: id + '-title' }, title)]),
        el('div', { class: 'story-body' }, body)
      ]);
    }
    function projectLinks(ids) {
      var ps = list(ids).map(function (id) { return byId[id]; }).filter(Boolean);
      return ps.length > 0 && el('p', { class: 'me-projects' }, ps.map(function (p) {
        return el('a', { class: 'me-project', href: detailHref(p.id) }, [p.name, icon('right')]);
      }));
    }

    var parts = [];
    var intro = paras(about.paragraphs);
    if (intro.length && !historyOnly) parts.push(section('intro', '소개', intro.map(function (t) { return el('p', null, t); })));

    // 한 이력 안의 근무 기간별 묶음: periods[{ date, length, blocks[{ label, points[문자열 | { text, sub[] }] }] }]
    function pointItem(pt) {
      if (typeof pt === 'string') return el('li', null, pt);
      var sub = paras(pt && pt.sub);
      return el('li', null, [text(pt && pt.text), sub.length > 0 && el('ul', { class: 'me-sub' }, sub.map(function (t) { return el('li', null, t); }))]);
    }
    function periodBlocks(periods) {
      var ps = list(periods).filter(function (p) { return p && (text(p.date) || list(p.blocks).length); });
      if (!ps.length) return null;
      return el('div', { class: 'me-periods' }, ps.map(function (p) {
        return el('section', { class: 'me-period' }, [
          text(p.date) && el('p', { class: 'me-period-date' }, [p.date, text(p.length) && el('span', { class: 'me-length' }, p.length)]),
          list(p.blocks).filter(function (b) { return b && list(b.points).length; }).map(function (b) {
            return el('div', { class: 'me-block' }, [
              text(b.label) && el('p', { class: 'me-block-k' }, b.label),
              el('ul', { class: 'me-points' }, list(b.points).map(pointItem))
            ]);
          })
        ]);
      }));
    }

    list(prof.history).forEach(function (g, gi) {
      var items = list(g.items).filter(function (it) { return it && text(it.title); });
      if (!text(g.title) || !items.length) return;
      parts.push(section('history-' + (gi + 1), g.title, el('ol', { class: 'me-timeline' }, items.map(function (it) {
        var points = paras(it.points);
        return el('li', { class: 'me-item' }, [
          el('p', { class: 'me-date' }, [text(it.date), text(it.length) && el('span', { class: 'me-length' }, it.length)]),
          el('div', { class: 'me-what' }, [
            el('h3', { class: 'me-title' }, it.title),
            points.length > 0 && el('ul', { class: 'me-points' }, points.map(function (t) { return el('li', null, t); })),
            periodBlocks(it.periods),
            text(it.highlight) && el('p', { class: 'me-highlight' }, it.highlight),
            projectLinks(it.projects)
          ])
        ]);
      }))));
    });

    var tools = list(prof.tools).filter(function (t) { return t && text(t.group) && paras(t.items).length; });
    if (tools.length) parts.push(section('tools', '사용 툴', el('dl', { class: 'me-tools' }, tools.map(function (t) {
      return el('div', null, [el('dt', null, t.group), el('dd', null, paras(t.items).map(function (x) { return el('span', { class: 'me-chip' }, x); }))]);
    }))));

    if (historyOnly) {
      root.replaceChildren(el('div', { class: 'story me-story' }, parts));
      return;
    }

    if (email || links.length) parts.push(section('contact', '연락처', el('ul', { class: 'contact-list' }, [
      email && el('li', null, el('a', { href: 'mailto:' + email }, email)),
      links.map(function (l) { return el('li', null, el('a', { href: l.url, target: '_blank', rel: 'noopener' }, [l.label, icon('up-right')])); })
    ])));

    root.replaceChildren();
    append(root, [
      el('a', { class: 'back-link', href: './' }, [icon('left'), '처음으로']),
      hero,
      el('div', { class: 'project-body me-body', id: 'me-body', tabindex: '-1' }, [
        el('div', { class: 'story' }, parts),
        el('nav', { class: 'me-next', 'aria-label': '다음으로' }, el('a', { class: 'pill-link', href: './#projects' }, [el('span', null, '프로젝트 살펴보기'), icon('right')]))
      ])
    ]);
    renderAboutImages(media, list(about.images).map(toImage).filter(Boolean), +about.interval);
  }

  /* ---------- 첫 화면 '02 · PROFILE' (2026-12-05) ----------
     숫자 3개 → 2022~2027 연표(진행 중인 일은 막대 끝에 불씨) → 수상 · 사용 툴
     데이터: site-content.js 의 profile.stats · profile.timeline · profile.awards · profile.tools */
  function renderProfile(root) {
    var prof = SITE.profile || {};
    var tl = prof.timeline || {};
    var byId = {};
    PROJECTS.forEach(function (p) { byId[p.id] = p; });

    function ym(s) { var m = /^(\d{4})\.(\d{1,2})/.exec(text(s)); return m ? (+m[1]) * 12 + (+m[2] - 1) : null; }
    var start = ym(tl.from), end = ym(tl.to), now = ym(tl.now);
    var total = start != null && end != null ? end - start + 1 : 0;
    function pct(v) { return Math.max(0, Math.min(100, (v - start) / total * 100)); }
    function firstLink(ids) { var p = list(ids).map(function (id) { return byId[id]; }).filter(Boolean)[0]; return p ? detailHref(p.id) : null; }

    // 숫자 3개
    var stats = list(prof.stats).filter(function (s) { return s && text(s.value); });
    var statsNode = stats.length > 0 && el('ul', { class: 'pf-stats' }, stats.map(function (s) {
      return el('li', null, [
        el('strong', { class: 'pf-stat-v' }, s.value),
        el('span', { class: 'pf-stat-k' }, s.label),
        text(s.note) && el('span', { class: 'pf-stat-n' }, s.note)
      ]);
    }));

    // 연표
    var tlNode = null;
    if (total > 0) {
      var years = [];
      for (var y = Math.ceil(start / 12); y * 12 <= end; y++) years.push(y);
      var awards = list(prof.awards).filter(function (a) { return a && ym(a.at) != null; });
      var lastGroup = null, ri = 0;
      var rows = list(tl.rows).filter(function (r) { return r && text(r.label) && list(r.spans).length; }).map(function (r) {
        var href = firstLink(r.projects);
        var newGroup = r.group !== lastGroup; lastGroup = r.group;
        var i = ri++;
        var bars = list(r.spans).map(function (s) {
          var a = ym(s.from), b = s.ongoing ? now : ym(s.to);
          if (a == null || b == null) return null;
          var cls = 'pf-bar' + (s.ongoing ? ' is-ongoing' : '') + (s.planned ? ' is-planned' : '') + (s.yearOnly ? ' is-year' : '');
          var when = text(s.from) + ' ~ ' + (s.ongoing ? '운영 중' : text(s.to)) + (s.yearOnly ? ' (연도만 확인)' : '') + (text(s.note) ? ' · ' + s.note : '');
          return el('span', { class: cls, style: 'left:' + pct(a) + '%;width:' + (pct(b + 1) - pct(a)) + '%;--i:' + i, title: when }, [
            el('span', { class: 'sr-only' }, when),
            s.ongoing && el('span', { class: 'pf-ember', 'aria-hidden': 'true' })
          ]);
        }).filter(Boolean);
        var label = [el('span', { class: 'pf-row-name' }, r.label), href && icon('right')];
        return el('li', { class: 'pf-row' + (newGroup ? ' is-group-start' : '') }, [
          el('p', { class: 'pf-group' }, newGroup ? text(r.group) : ''),
          href ? el('a', { class: 'pf-label', href: href }, label) : el('span', { class: 'pf-label' }, label),
          el('div', { class: 'pf-track' }, bars)
        ]);
      });
      var axis = el('div', { class: 'pf-axis', 'aria-hidden': 'true' }, [
        years.map(function (y) { return el('span', { class: 'pf-year', style: 'left:' + pct(y * 12) + '%' }, String(y)); }),
        now != null && el('span', { class: 'pf-now-k', style: 'left:' + pct(now + 1) + '%' }, '지금')
      ]);
      var grid = el('div', { class: 'pf-grid', 'aria-hidden': 'true' }, [
        years.map(function (y) { return el('span', { class: 'pf-gridline', style: 'left:' + pct(y * 12) + '%' }); }),
        now != null && el('span', { class: 'pf-now', style: 'left:' + pct(now + 1) + '%' })
      ]);
      var marks = awards.length > 0 && el('li', { class: 'pf-row pf-row-awards is-group-start' }, [
        el('p', { class: 'pf-group' }, '수상'),
        el('span', { class: 'pf-label pf-label-muted' }, '번호는 아래 목록'),
        el('div', { class: 'pf-track' }, awards.map(function (a, k) {
          return el('span', { class: 'pf-mark', style: 'left:' + (pct(ym(a.at)) + pct(ym(a.at) + 1)) / 2 + '%;--k:' + k, title: text(a.date) + ' ' + text(a.title) }, String(k + 1));
        }))
      ]);
      tlNode = el('div', { class: 'pf-timeline' }, [
        el('div', { class: 'pf-head' }, [el('span', { class: 'pf-head-k' }, '연표'), axis]),
        el('div', { class: 'pf-body' }, [grid, el('ol', { class: 'pf-rows' }, [rows, marks])])
      ]);
    }

    // 수상 · 사용 툴
    var awardList = list(prof.awards).filter(function (a) { return a && text(a.title); });
    var tools = list(prof.tools).filter(function (t) { return t && text(t.group) && paras(t.items).length; });
    var foot = el('div', { class: 'pf-foot' }, [
      awardList.length > 0 && el('section', { class: 'pf-card' }, [
        el('h3', null, '수상'),
        el('ol', { class: 'pf-awards' }, awardList.map(function (a, k) {
          var href = firstLink(a.projects);
          var title = [a.title, text(a.note) && el('span', { class: 'pf-award-note' }, ' ' + a.note)];
          return el('li', null, [
            el('span', { class: 'pf-award-no' }, String(k + 1)),
            el('span', { class: 'pf-award-date' }, a.date),
            href ? el('a', { class: 'pf-award-t', href: href }, title) : el('span', { class: 'pf-award-t' }, title)
          ]);
        }))
      ]),
      tools.length > 0 && el('section', { class: 'pf-card' }, [
        el('h3', null, '사용 툴'),
        el('dl', { class: 'pf-tools' }, tools.map(function (t) {
          return el('div', null, [el('dt', null, t.group), el('dd', null, paras(t.items).map(function (x) { return el('span', { class: 'me-chip' }, x); }))]);
        }))
      ])
    ]);

    root.replaceChildren();
    append(root, [statsNode, tlNode, foot]);

    // 화면에 들어오면 막대가 왼쪽부터 자라남 (움직임 줄이기에서는 바로 보임)
    if (tlNode && !reduceMQ.matches && 'IntersectionObserver' in window) {
      tlNode.classList.add('is-wait');
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        tlNode.classList.add('is-in'); io.disconnect();
      }, { threshold: 0.25 });
      io.observe(tlNode);
    }
  }

  /* ---------- 움직임·3D 안내 ----------
     컴퓨터에 '움직임 줄이기'(윈도우: 애니메이션 효과 끄기)가 켜져 있으면 사이트가 정지 화면으로 보이므로,
     화면 아래에 이유와 '움직이는 화면 보기' 버튼을 둠. 3D(WebGL)를 못 쓰는 브라우저는 표지에서 이유를 알림 */
  function mountMotionNote() {
    var mq = window.bulssiReduceMQ;
    var noWebGL = !!document.getElementById('ember-canvas') && !(function () {
      try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
    })();
    var system = !!(mq && mq.system);
    if (!system && !noWebGL) return;
    var on = system && !mq.matches;
    var note = el('div', { class: 'motion-note' + (on ? ' is-on' : ''), role: 'status' }, [
      system && el('p', null, on ? '움직이는 화면으로 보는 중' : '이 컴퓨터는 ‘움직임 줄이기’가 켜져 있어 정지 화면으로 보여요'),
      system && el('button', { type: 'button' }, on ? '정지 화면으로' : '움직이는 화면 보기'),
      noWebGL && el('p', { class: 'motion-note-gl' }, '이 브라우저에서는 3D 그래픽(WebGL)을 쓸 수 없어 표지의 불씨가 보이지 않아요. 브라우저 설정에서 ‘하드웨어 가속’을 켜 주세요.')
    ]);
    var btn = note.querySelector('button');
    if (btn) btn.addEventListener('click', function () { mq.set(!on); });
    document.body.append(note);
  }

  /* ---------- 시작 ---------- */
  mountMotionNote();
  var meRoot = document.querySelector('[data-me-root]');
  if (meRoot) renderMe(meRoot);
  var historyRoot = document.querySelector('[data-history]');
  if (historyRoot) renderProfile(historyRoot);
  var aboutRoot = document.querySelector('[data-about]');
  var projectsRoot = document.querySelector('[data-projects-section]');
  var contactRoot = document.querySelector('[data-contact]');
  var detailRoot = document.querySelector('[data-project-root]');
  if (aboutRoot) { renderAbout(aboutRoot); watchDarkBand(document.getElementById('intro-me')); }
  mountDawn(document.querySelector('[data-dawn]'));
  if (projectsRoot) renderProjects(projectsRoot);
  var endingRoot = document.querySelector('[data-ending]');
  if (endingRoot) renderEnding(endingRoot);
  if (contactRoot) renderContact(contactRoot);
  if (detailRoot) renderDetail(detailRoot);

  // 이미지 상태 확인용 (콘솔에서 Bulssi.renderAboutImages([...]) 로 0·1·여러 장 상태를 볼 수 있음)
  window.Bulssi = {
    renderAboutImages: function (images, interval) { if (aboutRoot) renderAboutImages(aboutRoot.querySelector('[data-about-media]'), list(images).map(toImage).filter(Boolean), interval); }
  };
})();
