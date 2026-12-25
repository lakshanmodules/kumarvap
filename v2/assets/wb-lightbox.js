/* Workboard image preview. Uses Lightbox 3 (MIT, self-hosted, no jQuery, no CDN).
   Any <img> inside #app opens in the lightbox with prev/next over the images in its group
   (the .thumbs or .gal container it sits in, else the nearest card/row). Full size is the
   wrapping link's href when there is one, else the image src (X media is switched to name=orig).
   Icons and tiny images (under 40px) are ignored. Add data-nolb to any image to skip it. */
(function () {
  var lb = null, pool = null, seq = 0;
  function api() { if (!lb && window.Lightbox3 && window.Lightbox3.Lightbox) lb = window.Lightbox3.Lightbox.init(); return lb; }
  function full(img) {
    var a = img.closest && img.closest('a[href]');
    var u = a ? a.getAttribute('href') : img.currentSrc || img.src;
    if (/^https:\/\/pbs\.twimg\.com\//.test(u)) u = u.replace(/name=[a-z0-9]+$/, 'name=orig');
    if (!u || /^(#|mailto:|tel:|javascript:|data:)/i.test(u)) return '';
    return u;
  }
  document.addEventListener('click', function (e) {
    var img = e.target && e.target.closest ? e.target.closest('#app img') : null;
    if (!img || img.hasAttribute('data-nolb') || img.closest('dialog[open]') || !api()) return;
    if (img.naturalWidth && img.naturalWidth < 40) return;
    var box = img.closest('.thumbs,.gal') || img.closest('.prow,.card,li,article') || img.parentNode;
    var list = [].slice.call(box.querySelectorAll('img')).filter(function (i) { return !i.hasAttribute('data-nolb') && full(i); });
    var idx = list.indexOf(img); if (idx < 0 || !list.length) return;
    e.preventDefault(); e.stopPropagation();
    if (!pool) { pool = document.createElement('div'); pool.setAttribute('aria-hidden', 'true'); pool.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; document.body.appendChild(pool); }
    var name = 'wb' + (++seq); pool.innerHTML = '';
    list.forEach(function (i, n) {
      var a = document.createElement('a'); a.href = full(i); a.setAttribute('data-lightbox', name);
      a.setAttribute('data-title', i.alt || ''); var t = document.createElement('img'); t.src = i.currentSrc || i.src; t.alt = i.alt || ''; t.setAttribute('data-nolb', ''); a.appendChild(t); pool.appendChild(a);
    });
    api().open(name, idx);
  }, true);
})();
