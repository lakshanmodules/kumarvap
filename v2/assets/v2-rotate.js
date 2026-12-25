/* Hero rotation for Kumar Videos & Photos, v2.
   The change between photographs is ported from filip.fyi's photo shader
   (Scene-*.js, `uFrom`/`uTo`/`uP`/`uDir`): the frame is cut into 12 horizontal
   bands, each band runs a beat behind the one above it, and inside each band the
   outgoing photograph slides out while the incoming one slides in from the same
   side, the two crossing over as they go. No dependencies. */
(function () {
  var media = document.querySelector('.hero-media');
  if (!media) return;

  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (reduce && reduce.matches) return;

  var srcs = (media.getAttribute('data-hero-srcs') || '').split('|').filter(Boolean);
  var base = media.querySelector('img');
  if (!base) return;
  var list = [base.getAttribute('src')].concat(srcs);
  if (list.length < 2) return;

  var BANDS = 12;
  var STEP = 24;        /* ms between bands, top first, as in the shader's stagger */
  var RUN = 520;        /* ms each band takes to slide */
  var TOTAL = RUN + STEP * (BANDS - 1);

  var stack = document.createElement('div');
  stack.className = 'hero-stack';
  stack.setAttribute('aria-hidden', 'true');

  function layer(src) {
    var wrap = document.createElement('div');
    wrap.className = 'hero-layer';
    for (var i = 0; i < BANDS; i++) {
      var band = document.createElement('div');
      band.className = 'hero-band';
      band.style.setProperty('--i', i);
      band.style.transitionDelay = (i * STEP) + 'ms';
      var img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.decoding = 'async';
      img.setAttribute('aria-hidden', 'true');
      band.appendChild(img);
      wrap.appendChild(band);
    }
    return wrap;
  }

  /* whole-pixel band rows, so the slices line up with no hairline seams */
  function sizeLayer(el) {
    var H = Math.round(stack.clientHeight || media.clientHeight);
    if (!H) return;
    var bands = el.children;
    for (var b = 0; b < bands.length; b++) {
      var top = Math.round(b * H / BANDS);
      var bottom = (b === BANDS - 1) ? H : Math.round((b + 1) * H / BANDS);
      var band = bands[b];
      band.style.top = top + 'px';
      /* one pixel of overlap, so a scaled layer never shows a hairline between bands */
      band.style.height = (bottom - top + 1) + 'px';
      var img = band.firstChild;
      img.style.top = (-top) + 'px';
      img.style.height = H + 'px';
    }
  }
  function sizeAll() {
    [].forEach.call(stack.children, sizeLayer);
  }

  var cur = layer(list[0]);
  stack.appendChild(cur);
  media.appendChild(stack);
  media.classList.add('has-layers');
  sizeLayer(cur);

  var i = 0;
  var busy = false;
  var waited = 0;

  function paused() {
    if (document.hidden) return true;
    if (document.querySelector('.lightbox3-overlay')) return true;
    var player = document.getElementById('vplayer');
    if (player && !player.hidden) return true;
    if (media.getAttribute('data-paused') === '1') return true;
    return false;
  }

  function preload(src, done) {
    var im = new Image();
    var settled = false;
    function finish() { if (!settled) { settled = true; done(); } }
    im.onload = finish;
    im.onerror = finish;
    im.src = src;
    setTimeout(finish, 2500);
  }

  function advance() {
    if (busy || paused()) return;
    busy = true;
    var next = (i + 1) % list.length;
    preload(list[next], function () {
      var incoming = layer(list[next]);
      incoming.classList.add('in');
      stack.appendChild(incoming);
      sizeLayer(incoming);
      /* let the start state paint before the class comes off */
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          incoming.classList.remove('in');
          cur.classList.add('out');
        });
      });
      setTimeout(function () {
        if (cur.parentNode === stack) stack.removeChild(cur);
        cur = incoming;
        i = next;
        busy = false;
      }, TOTAL + 120);
    });
  }

  /* only rotate while the hero is on screen */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        media.setAttribute('data-paused', entry.isIntersecting ? '0' : '1');
      });
    }, { threshold: 0.15 }).observe(document.querySelector('.hero'));
  }

  var rz = 0;
  window.addEventListener('resize', function () {
    window.clearTimeout(rz);
    rz = window.setTimeout(sizeAll, 120);
  });

  waited = window.setInterval(advance, 6500);

  if (reduce && reduce.addEventListener) {
    reduce.addEventListener('change', function (e) {
      if (e.matches) { window.clearInterval(waited); media.classList.remove('has-layers'); }
    });
  }
})();
