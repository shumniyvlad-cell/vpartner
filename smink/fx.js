(function () {
  if (window.__fxGrig) return; window.__fxGrig = 1;
  var force = /(?:^|[?&])motion=1(?:&|$)/.test(location.search);
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce && !force) return;
  var H = document.documentElement;
  if (!document.querySelector('link[data-fx]')) { var L = document.createElement('link'); L.rel = 'stylesheet'; L.setAttribute('data-fx', '1'); L.href = 'https://shumniyvlad-cell.github.io/vpartner/smink/fx.css?v=5'; document.head.appendChild(L); }
  H.classList.add('fx'); if (force) H.classList.add('fx-force');

  function run() {
    var fine = matchMedia('(pointer: fine)').matches;
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var W = function (ids) { return ids.map(function (i) { return '.w-' + i; }).join(','); };
    var G = function (ids) { return ids.map(function (i) { return '.g-' + i; }).join(','); };
    var range = function (a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; };
    var vh = innerHeight;
    addEventListener('resize', function () { vh = innerHeight; });

    /* ---------- разбивка текста ---------- */
    function textRoot(el) { return el.querySelector('.w-s-text') || el; }
    function split(el, mode) {
      if (!el || el.__fxs) return; el.__fxs = 1;
      var root = textRoot(el), tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [], n, idx = 0;
      while ((n = tw.nextNode())) if (n.textContent.trim()) nodes.push(n);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.textContent.split(/( +)/).forEach(function (part) {
          if (!part) return;
          if (/^ +$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          if (mode === 'read') {
            var r = document.createElement('span'); r.className = 'fx-r'; r.textContent = part; frag.appendChild(r); return;
          }
          var w = document.createElement('span'); w.className = 'fx-w';
          var bits = mode === 'chars' ? Array.from(part) : [part];
          bits.forEach(function (b) {
            var c = document.createElement('span'); c.className = 'fx-c'; c.textContent = b;
            c.style.setProperty('--i', idx++); w.appendChild(c);
          });
          frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      });
      el.classList.add(mode === 'read' ? 'fx-read' : 'fx-split');
    }

    /* ---------- появление по прокрутке ---------- */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target; io.unobserve(t);
        if (t.__fxOnIn) t.__fxOnIn(); else t.classList.add('fx-in');
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });

    // H1 по буквам
    $$(W([825, 974])).forEach(function (el) {
      split(el, 'chars'); el.style.setProperty('--st', '38ms'); el.style.setProperty('--d0', '150ms');
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('fx-in'); }); });
    });
    // H2 по словам
    $$(W([840, 982, 853, 994, 856, 998, 902, 1043, 924, 1065, 943, 1084, 947, 1088])).forEach(function (el) {
      split(el, 'words'); el.style.setProperty('--st', '70ms'); io.observe(el);
    });
    // пункты практики и услуги каскадом
    $$(G(range(497, 516).concat(range(588, 595), range(597, 604), range(606, 609)))).forEach(function (el) {
      var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--i', sib % 10); el.classList.add('fx-stag'); io.observe(el);
    });

    // счётчики
    function counter(el, to, suffix) {
      var t = textRoot(el); if (!t) return;
      var leaf = t; while (leaf.firstElementChild) leaf = leaf.firstElementChild;
      el.__fxOnIn = function () {
        var t0 = performance.now(), d = 1800;
        (function step(now) {
          var p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 4);
          leaf.textContent = Math.round(to * e) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      };
      leaf.textContent = '0' + suffix; io.observe(el);
    }
    $$(W([852, 993, 925, 1069])).forEach(function (el) { counter(el, 15, '+'); });
    $$(W([931, 1075])).forEach(function (el) {
      var t = textRoot(el), leaf = t; while (leaf.firstElementChild) leaf = leaf.firstElementChild;
      el.__fxOnIn = function () {
        var t0 = performance.now(), d = 1600;
        (function step(now) { var p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 4);
          leaf.textContent = String(Math.round(2000 + 25 * e)); if (p < 1) requestAnimationFrame(step); })(t0);
      };
      io.observe(el);
    });

    // цитата читается по прокрутке
    var reads = $$(W([933, 1066]));
    reads.forEach(function (el) { split(el, 'read'); el.__fxWords = $$('.fx-r', el); });

    /* ---------- свет ---------- */
    $$(G([487, 580, 540, 633, 553, 646, 651, 653, 525, 618])).forEach(function (s) {
      s.classList.add('fx-lit'); var g = document.createElement('div'); g.className = 'fx-glow'; s.insertBefore(g, s.firstChild);
    });
    var hero = document.querySelector(G([460, 561])), spot = null, sx = 0, sy = 0, tx = 0, ty = 0;
    if (hero) {
      hero.classList.add('fx-lit'); hero.style.overflow = 'hidden';
      spot = document.createElement('div'); spot.className = 'fx-spot'; hero.insertBefore(spot, hero.firstChild);
      var hr = hero.getBoundingClientRect(); sx = tx = hr.width * 0.7; sy = ty = hr.height * 0.4;
      if (fine) hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
      });
    }

    /* ---------- параллакс ---------- */
    var pars = [];
    $$(W([830, 979])).forEach(function (el) { el.classList.add('fx-par'); pars.push({ el: el, k: -0.07, s0: 1.16, s1: 1.07, born: performance.now() }); });
    $$(W([922, 1063])).forEach(function (el) { el.classList.add('fx-par'); pars.push({ el: el, k: -0.06, s0: 1.09, s1: 1.09, born: 0 }); });
    var bigNum = $$(W([852, 993]));
    // шторка для фото
    $$(W([830, 979])).forEach(function (el) { el.classList.add('fx-reveal'); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('fx-in'); }); }); });
    $$(W([922, 1063])).forEach(function (el) { el.classList.add('fx-reveal'); io.observe(el); });
    // фоновые кадры тёмных полос
    var bands = $$(G([487, 580, 540, 633]));

    /* ---------- наклон карточек ---------- */
    function unAnimate(el) {
      el.addEventListener('animationend', function () {
        el.className = el.className.replace(/\banimate__[\w-]+/g, '').replace(/\s+/g, ' ');
      }, { once: true });
    }
    if (fine) {
      $$(G([478, 479, 571, 572])).forEach(function (c) {
        unAnimate(c); c.classList.add('fx-tilt');
        var gl = document.createElement('div'); gl.className = 'fx-glare'; c.appendChild(gl);
        c.addEventListener('pointermove', function (e) {
          var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.classList.add('fx-hot');
          c.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * 9).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 11).toFixed(2) + 'deg) translateZ(0)';
          c.style.setProperty('--gx', (x * 100) + '%'); c.style.setProperty('--gy', (y * 100) + '%');
        });
        c.addEventListener('pointerleave', function () { c.classList.remove('fx-hot'); c.style.transform = ''; });
      });
      // магнитные кнопки
      $$(W([828, 977, 829, 978, 949, 1090, 950, 1091, 951, 1092, 823, 968])).forEach(function (b) {
        b.classList.add('fx-mag');
        b.addEventListener('pointermove', function (e) {
          var r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          b.classList.add('fx-hot'); b.style.transform = 'translate3d(' + (dx * 0.22).toFixed(1) + 'px,' + (dy * 0.32).toFixed(1) + 'px,0)';
        });
        b.addEventListener('pointerleave', function () { b.classList.remove('fx-hot'); b.style.transform = ''; });
      });
    }

    /* ---------- шапка, прогресс ---------- */
    var bar = document.createElement('div'); bar.className = 'fx-progress'; document.body.appendChild(bar);
    var hdr = document.querySelector(G([457, 558])), lastY = scrollY;

    /* ---------- общий цикл ---------- */
    function frame(now) {
      var y = scrollY, max = document.documentElement.scrollHeight - vh;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
      if (hdr) {
        if (y > 160 && y > lastY + 4) hdr.classList.add('fx-hdr-hide');
        else if (y < lastY - 4 || y < 160) hdr.classList.remove('fx-hdr-hide');
        hdr.classList.toggle('fx-hdr-shadow', y > 10);
      }
      lastY = y;
      pars.forEach(function (p) {
        var r = p.el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
        var off = (r.top + r.height / 2 - vh / 2) * p.k; off = Math.max(-40, Math.min(40, off));
        var s = p.s1; if (p.born) { var q = Math.min(1, (now - p.born) / 2600); s = p.s0 + (p.s1 - p.s0) * (1 - Math.pow(1 - q, 3)); }
        p.el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0) scale(' + s.toFixed(4) + ')';
      });
      bands.forEach(function (el) {
        var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        el.style.setProperty('--by', ((r.top + r.height / 2 - vh / 2) * -0.18).toFixed(1) + 'px');
      });
      bigNum.forEach(function (el) {
        var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2) / vh - 0.5; el.style.translate = (p * (innerWidth < 768 ? -20 : -60)).toFixed(1) + 'px 0';
      });
      reads.forEach(function (el) {
        var r = el.getBoundingClientRect(), ws = el.__fxWords; if (!ws) return;
        var p = (vh * 0.82 - r.top) / (r.height + vh * 0.3); p = Math.max(0, Math.min(1, p));
        var k = Math.round(p * ws.length);
        for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < k);
      });
      if (spot) {
        if (!fine) { tx = hero.clientWidth * (0.55 + 0.25 * Math.sin(now / 3200)); ty = hero.clientHeight * (0.4 + 0.2 * Math.cos(now / 4100)); }
        sx += (tx - sx) * 0.06; sy += (ty - sy) * 0.06;
        spot.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px,0)';
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
