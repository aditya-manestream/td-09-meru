/* Meru Tower, a Manestream demo site. Plain script; build.mjs only copies files.
   Signature moments: the header that changes colour with the section under it and hides on the way down,
   the three cards that slide in and stack, the black-panel map, and the floating gallery. */
(function () {
  'use strict';
  var d = document, w = window;
  var RM = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var G = w.gsap, ST = w.ScrollTrigger, Split = w.SplitText;
  if (G && ST) G.registerPlugin(ST); if (G && Split) G.registerPlugin(Split);
  var motion = !!(G && ST) && !RM, wide = w.matchMedia('(min-width: 901px)').matches;

  var lenis = null;
  if (w.Lenis && !RM) {
    lenis = new w.Lenis({ lerp: 0.1 });
    if (G && ST) { lenis.on('scroll', ST.update); G.ticker.add(function (t) { lenis.raf(t * 1000); }); G.ticker.lagSmoothing(0); }
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id === '#') { e.preventDefault(); return; }
      var t = $(id); if (!t) return; e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    });
  });
  var onScroll = [], tick = function () { onScroll.forEach(function (f) { f(); }); };
  if (lenis) lenis.on('scroll', tick); else w.addEventListener('scroll', tick, { passive: true });
  w.addEventListener('resize', tick);

  /* ---------- 1. header: theme from the section under it, hides going down ---------- */
  var hdr = $('.hdr'), lastY = 0;
  onScroll.push(function () {
    var y = w.scrollY, probe = 40, theme = 'light';
    $$('[data-theme]').forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) theme = s === $('.hero') ? 'hero' : 'dark'; });
    hdr.classList.toggle('is-hero', theme === 'hero'); hdr.classList.toggle('is-dark', theme === 'dark');
    if (!RM) hdr.classList.toggle('is-hidden', y > lastY + 2 && y > 200); if (y < lastY - 2) hdr.classList.remove('is-hidden');
    lastY = y;
  });

  /* ---------- 2. hero in ---------- */
  function lines(el) {
    if (!Split) return [el];
    var sp = new Split(el, { type: 'lines', linesClass: 'ln' }); sp.lines.forEach(function (l) { var wr = d.createElement('div'); wr.style.overflow = 'hidden'; l.parentNode.insertBefore(wr, l); wr.appendChild(l); });
    return sp.lines;
  }
  if (motion) {
    var tl = G.timeline({ delay: 0.15 });
    tl.from(lines($('.hero__title')), { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.1 })
      .from('.hero__rule', { scaleX: 0, duration: 1.2, ease: 'expo.inOut' }, 0.2)
      .from('.hero__loc, .xcard', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.5)
      .from('.hdr > *', { y: -20, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05 }, 0.3);
    $$('.feat__h, .tour__h').forEach(function (h) { G.from(lines(h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: h, start: 'top 85%' } }); });
  }

  /* ---------- 3. "reimagined" paragraph: words light up, chips grow ---------- */
  var para = $('.js-words');
  if (para) {
    Array.prototype.slice.call(para.childNodes).forEach(function (n) {
      if (n.nodeType === 3) { var frag = d.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(function (t) { if (!t) return; if (/^\s+$/.test(t)) frag.appendChild(d.createTextNode(t)); else { var s = d.createElement('span'); s.className = 'w'; s.textContent = t; frag.appendChild(s); } }); para.replaceChild(frag, n); }
      else if (n.classList && n.classList.contains('chip')) n.classList.add('w');
    });
    var ws = $$('.w', para);
    onScroll.push(function () {
      var r = para.getBoundingClientRect(), p = clamp((w.innerHeight * 0.85 - r.top) / (w.innerHeight * 0.6 + r.height * 0.4), 0, 1);
      ws.forEach(function (s, i) { var on = i / ws.length < p; s.classList.toggle('on', on); if (s.classList.contains('chip') && !RM) s.style.transform = 'scale(' + (on ? 1 : 0.2) + ')'; });
    });
  }

  /* ---------- 4. three cards slide in and stack ---------- */
  if (motion && wide) {
    G.set('.ccard--2', { xPercent: 105 }); G.set('.ccard--3', { yPercent: 105 });
    G.timeline({ scrollTrigger: { trigger: '.cards', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
      .from('.ccard--1', { yPercent: 30, opacity: 0.4, duration: 0.6, ease: 'none' })
      .to('.ccard--2', { xPercent: 0, duration: 1, ease: 'power2.out' }, 0.5)
      .from('.ccard--2 .ccard__ph', { scale: 1.3, duration: 1, ease: 'none' }, 0.5)
      .to('.ccard--3', { yPercent: 0, duration: 1, ease: 'power2.out' }, 1.4)
      .to('.ccard--1 .ccard__ph', { opacity: 0, duration: 0.6 }, 1.4)
      .to({}, { duration: 0.4 });
  }

  /* ---------- 5. photo cards with an arrow: wipe to the next photo ---------- */
  $$('.slide').forEach(function (sl) {
    var ims = $$('.slide__imgs i', sl), cur = 0, cnt = $('.slide__count b', sl);
    $('.slide__next', sl).addEventListener('click', function () {
      ims.forEach(function (i) { i.classList.remove('was'); }); ims[cur].classList.add('was'); ims[cur].classList.remove('is-on');
      cur = (cur + 1) % ims.length; var nx = ims[cur]; nx.style.transition = 'none'; nx.style.clipPath = 'inset(0 0 0 100%)'; void nx.offsetWidth; nx.style.transition = ''; nx.style.clipPath = ''; nx.classList.add('is-on');
      cnt.textContent = cur + 1;
    });
  });

  /* ---------- 6. map: street grid drawn in code, list and pins in sync ---------- */
  var grid = $('.js-grid');
  if (grid) {
    var NS = 'http://www.w3.org/2000/svg', path = '';
    for (var i = -40; i < 60; i++) { path += 'M' + (i * 46 - 400) + ' -400l' + (1600 * 0.48).toFixed(0) + ' 1600'; }        // avenues-ish
    for (var j = -40; j < 80; j++) { path += 'M-400 ' + (j * 22 - 300) + 'l2400 -' + (2400 * 0.55).toFixed(0); }            // streets
    var p = d.createElementNS(NS, 'path'); p.setAttribute('d', path); p.setAttribute('stroke-width', '6'); grid.appendChild(p);
  }
  var mB = $$('.map__list button'), pins = $$('.pin');
  var setPin = function (n) { mB.forEach(function (b) { b.classList.toggle('is-on', +b.dataset.pin === n); }); pins.forEach(function (q) { q.classList.toggle('is-on', +q.dataset.pin === n); }); };
  mB.forEach(function (b) { b.addEventListener('mouseenter', function () { setPin(+b.dataset.pin); }); b.addEventListener('click', function () { setPin(+b.dataset.pin); }); });
  pins.forEach(function (q) { q.addEventListener('click', function () { setPin(+q.dataset.pin); }); q.addEventListener('mouseenter', function () { setPin(+q.dataset.pin); }); });
  if (motion) G.from('.pin', { scale: 0, transformOrigin: 'center', duration: 0.6, ease: 'back.out(2)', stagger: 0.06, scrollTrigger: { trigger: '.map', start: 'top 60%' } });

  /* ---------- 7. feature photos and the floating gallery move at their own speed ---------- */
  if (motion) {
    $$('.feat__img i').forEach(function (im) { G.fromTo(im, { yPercent: -16 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }); });
    if (wide) $$('.gal__ph').forEach(function (g) { var s = +g.dataset.speed; G.fromTo(g, { y: s * 500 }, { y: -s * 500, ease: 'none', scrollTrigger: { trigger: '.gal', start: 'top bottom', end: 'bottom top', scrub: true } }); });
    G.from('.foot__mark', { yPercent: 50, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }

  /* ---------- 8. tour form: checks required fields, sends nothing ---------- */
  var form = $('.tour__form');
  if (form) {
    var ta = $('textarea', form); ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = 0;
      $$('input[required]', form).forEach(function (inp) { var ok = inp.value.trim() && (inp.type !== 'email' || /.+@.+\..+/.test(inp.value)); inp.parentNode.classList.toggle('bad', !ok); if (!ok) bad++; });
      $('.tour__note', form).textContent = bad ? 'Please fill in the fields marked *.' : 'This is a demo site, so nothing was sent.';
    });
  }

  tick();
})();
