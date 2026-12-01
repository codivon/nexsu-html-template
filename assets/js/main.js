/* ============================================================
   NEXSU — نکسو | Core JS v1.0
   Interactions: theme, mega menu, drag rails, overlays, widgets
   ============================================================ */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  var money = function (n) { return fa(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '،')); };

  /* ---------------- Boot preloader ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var boot = $('.nx-boot');
    if (boot) setTimeout(function () { boot.classList.add('done'); }, 700);
  });

  /* ---------------- Theme (dark default) ---------------- */
  try {
    var savedTheme = localStorage.getItem('nx-theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    var savedAccent = localStorage.getItem('nx-accent');
    if (savedAccent) document.documentElement.setAttribute('data-accent', savedAccent);
  } catch (e) {}

  var ACCENTS = {
    volt:    { p: '#c8ff2e', dim: 'rgba(200,255,46,.14)' },
    magenta: { p: '#ff2d78', dim: 'rgba(255,45,120,.14)' },
    cyan:    { p: '#38e1ff', dim: 'rgba(56,225,255,.13)' },
    amber:   { p: '#ffb020', dim: 'rgba(255,176,32,.15)' },
    red:     { p: '#ff4757', dim: 'rgba(255,71,87,.14)' }
  };
  function applyAccent(name) {
    var a = ACCENTS[name]; if (!a) return;
    var st = document.documentElement.style;
    st.setProperty('--volt', a.p);
    st.setProperty('--volt-dim', a.dim);
    st.setProperty('--shadow-volt', '0 12px 42px -10px ' + a.dim);
    $$('[data-accent-dot]').forEach(function (d) { d.classList.toggle('is-on', d.getAttribute('data-accent-dot') === name); });
  }
  applyAccent(document.documentElement.getAttribute('data-accent') || 'volt');

  $$('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', cur);
      try { localStorage.setItem('nx-theme', cur); } catch (e) {}
      toast(cur === 'dark' ? 'حالت شبانه فعال شد' : 'حالت روزانه فعال شد', 'info');
    });
  });

  $$('[data-accent-dot]').forEach(function (dot) {
    dot.addEventListener('click', function () {
      var name = dot.getAttribute('data-accent-dot');
      document.documentElement.setAttribute('data-accent', name);
      try { localStorage.setItem('nx-accent', name); } catch (e) {}
      applyAccent(name);
      toast('رنگ تم تغییر کرد', 'ok');
    });
  });

  /* ---------------- Accent popup ---------------- */
  $$('[data-accent-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var pop = btn.parentElement.querySelector('.nx-accent-pop');
      if (pop) pop.classList.toggle('is-open');
    });
  });
  document.addEventListener('click', function (e) {
    $$('.nx-accent-pop.is-open').forEach(function (pop) {
      if (!pop.contains(e.target)) pop.classList.remove('is-open');
    });
  });

  /* ---------------- Toasts ---------------- */
  var toastWrap = null;
  function ensureToasts() {
    if (!toastWrap) { toastWrap = document.createElement('div'); toastWrap.className = 'nx-toasts'; document.body.appendChild(toastWrap); }
    return toastWrap;
  }
  window.nxToast = function (msg, type, sub) {
    var wrap = ensureToasts();
    var el = document.createElement('div');
    el.className = 'nx-toast nx-toast--' + (type || 'info');
    var icon = type === 'ok' ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>'
      : type === 'warn' ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 12v4"/></svg>';
    el.innerHTML = '<i>' + icon + '</i><div>' + msg + (sub ? '<small>' + sub + '</small>' : '') + '</div>';
    wrap.appendChild(el);
    setTimeout(function () { el.classList.add('is-out'); setTimeout(function () { el.remove(); }, 320); }, 3200);
  };
  function toast(m, t, s) { window.nxToast(m, t, s); }

  /* ---------------- Sticky header ---------------- */
  var header = $('.nx-header');
  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    var top = $('.nx-fab--top');
    if (top) top.classList.toggle('is-shown', window.scrollY > 600);
  }, { passive: true });

  /* ---------------- Mega menu (hover intent fix) ---------------- */
  $$('.nx-nav > li[data-mega]').forEach(function (li) {
    var t;
    li.addEventListener('mouseenter', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        $$('.nx-nav > li.is-open').forEach(function (o) { if (o !== li) o.classList.remove('is-open'); });
        li.classList.add('is-open');
      }, 90);
    });
    li.addEventListener('mouseleave', function () {
      clearTimeout(t);
      t = setTimeout(function () { li.classList.remove('is-open'); }, 260);
    });
    li.querySelector('a').addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches) {
        e.preventDefault();
        li.classList.toggle('is-open');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-mega]')) $$('.nx-nav > li.is-open').forEach(function (li) { li.classList.remove('is-open'); });
  });

  /* ---------------- Drag rails (mouse + touch, click suppression) ---------------- */
  $$('.nx-rail').forEach(function (rail) {
    var isDown = false, startX = 0, startScroll = 0, moved = 0, dragging = false;

    function down(x) { isDown = true; dragging = false; moved = 0; startX = x; startScroll = rail.scrollLeft; rail.classList.add('is-drag'); }
    function move(x) {
      if (!isDown) return;
      var dx = x - startX; moved = Math.abs(dx);
      if (moved > 6) dragging = true;
      if (dragging) rail.scrollLeft = startScroll - dx;
    }
    function up() {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove('is-drag');
      if (dragging) {
        rail.dataset.dragged = '1';
        setTimeout(function () { delete rail.dataset.dragged; }, 80);
      }
    }
    rail.addEventListener('mousedown', function (e) { if (e.button === 0) down(e.clientX); });
    window.addEventListener('mousemove', function (e) { move(e.clientX); });
    window.addEventListener('mouseup', up);
    rail.addEventListener('touchstart', function (e) { down(e.touches[0].clientX); }, { passive: true });
    rail.addEventListener('touchmove', function (e) { move(e.touches[0].clientX); }, { passive: true });
    rail.addEventListener('touchend', up);
    rail.addEventListener('click', function (e) { if (rail.dataset.dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* rail arrow buttons */
  $$('[data-rail-prev],[data-rail-next]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var rail = document.getElementById(btn.getAttribute('data-rail-prev') || btn.getAttribute('data-rail-next'));
      if (!rail) return;
      var step = rail.clientWidth * 0.75;
      rail.scrollBy({ left: btn.hasAttribute('data-rail-prev') ? step : -step, behavior: 'smooth' });
    });
  });

  /* ---------------- Scroll reveal ---------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: .12, rootMargin: '0px 0px -30px' });
  $$('[data-reveal]').forEach(function (el) { io.observe(el); });

  /* ---------------- Counters ---------------- */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      var el = en.target, target = parseInt(el.getAttribute('data-count'), 10) || 0, cur = 0, dur = 1600, t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        cur = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = fa(cur.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: .4 });
  $$('[data-count]').forEach(function (el) { cio.observe(el); });

  /* ---------------- Countdown ---------------- */
  $$('[data-countdown]').forEach(function (box) {
    var end = new Date(box.getAttribute('data-countdown')).getTime();
    if (isNaN(end)) { end = Date.now() + 1000 * 60 * 60 * 26; }
    var cells = {
      d: box.querySelector('[data-cd-d]'), h: box.querySelector('[data-cd-h]'),
      m: box.querySelector('[data-cd-m]'), s: box.querySelector('[data-cd-s]')
    };
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    function tick() {
      var diff = Math.max(end - Date.now(), 0);
      var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
      if (cells.d) cells.d.textContent = fa(pad(d));
      if (cells.h) cells.h.textContent = fa(pad(h));
      if (cells.m) cells.m.textContent = fa(pad(m));
      if (cells.s) cells.s.textContent = fa(pad(s));
    }
    tick(); setInterval(tick, 1000);
  });

  /* ---------------- 3D tilt ---------------- */
  if (window.matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach(function (card) {
      var strength = parseInt(card.getAttribute('data-tilt'), 10) || 10;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5;
        var y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = 'perspective(900px) rotateX(' + (-y * strength) + 'deg) rotateY(' + (x * strength) + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }

  /* ---------------- Mouse parallax layers ---------------- */
  if (window.matchMedia('(hover:hover)').matches) {
    var px = $$('[data-parallax]');
    if (px.length) {
      document.addEventListener('mousemove', function (e) {
        var cx = e.clientX / window.innerWidth - .5, cy = e.clientY / window.innerHeight - .5;
        px.forEach(function (el) {
          var depth = parseFloat(el.getAttribute('data-parallax')) || 20;
          el.style.marginLeft = (-cx * depth) + 'px';
          el.style.marginTop = (-cy * depth) + 'px';
        });
      });
    }
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (window.matchMedia('(hover:hover)').matches) {
    $$('[data-magnetic]').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .18 + 'px,' + (e.clientY - r.top - r.height / 2) * .24 + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------------- Generic modal / drawer / sheet ---------------- */
  function openOverlay(sel) {
    var ov = typeof sel === 'string' ? $(sel) : sel; if (!ov) return;
    ov.classList.add('is-open'); document.body.style.overflow = 'hidden';
  }
  function closeOverlay(ov) {
    ov.classList.remove('is-open');
    if (!$('.nx-modal.is-open,.nx-drawer.is-open,.nx-search-overlay.is-open')) document.body.style.overflow = '';
  }
  $$('[data-modal-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.preventDefault(); openOverlay('#' + btn.getAttribute('data-modal-open')); });
  });
  $$('[data-drawer-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.preventDefault(); openOverlay('#' + btn.getAttribute('data-drawer-open')); });
  });
  $$('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var ov = $('#nxSearch'); if (!ov) return;
      ov.classList.add('is-open'); document.body.style.overflow = 'hidden';
      var inp = ov.querySelector('input'); if (inp) setTimeout(function () { inp.focus(); }, 250);
    });
  });
  $$('[data-overlay-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var ov = btn.closest('.nx-modal,.nx-drawer,.nx-search-overlay,.nx-lightbox');
      if (ov) closeOverlay(ov);
    });
  });
  $$('.nx-modal,.nx-drawer,.nx-search-overlay').forEach(function (ov) {
    ov.addEventListener('click', function (e) { if (e.target === ov) closeOverlay(ov); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.nx-modal.is-open,.nx-drawer.is-open,.nx-search-overlay.is-open,.nx-lightbox.is-open').forEach(closeOverlay);
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      var inp = $('#nxSearch input');
      if (inp) { e.preventDefault(); var ov = $('#nxSearch'); ov.classList.add('is-open'); document.body.style.overflow = 'hidden'; inp.focus(); }
    }
  });

  /* ---------------- Cart (localStorage demo) ---------------- */
  var CART_KEY = 'nx-cart';
  function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } }
  function setCart(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} renderCart(); }
  function renderCart() {
    var cart = getCart();
    $$('[data-cart-count]').forEach(function (b) {
      b.textContent = fa(cart.length);
      b.style.display = cart.length ? 'grid' : 'none';
    });
    var body = $('#nxCartBody'); if (!body) return;
    if (!cart.length) {
      body.innerHTML = '<div style="text-align:center;padding:40px 10px;color:var(--muted)"><svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" stroke-width="1.4" style="opacity:.4"><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h3l2.6 12.5a2 2 0 0 0 2 1.5h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg><p style="margin-top:12px;font-size:13px">سبد خرید شما خالی است</p><a href="category.html" class="nx-btn nx-btn--primary nx-btn--sm" style="margin-top:14px">شروع خرید</a></div>';
    } else {
      body.innerHTML = cart.map(function (it, i) {
        return '<div class="nx-cart-item"><img src="' + it.img + '" alt=""><div style="flex:1"><b>' + it.title + '</b>' +
          '<div class="nx-qty"><button data-cart-minus="' + i + '">−</button><span>' + fa(it.qty) + '</span><button data-cart-plus="' + i + '">+</button></div></div>' +
          '<div style="text-align:end"><b class="nx-num" style="color:var(--volt)">' + money(it.price * it.qty) + '</b><small style="color:var(--muted)">تومان</small></div></div>';
      }).join('');
    }
    var sum = $('#nxCartSum');
    if (sum) sum.textContent = money(getCart().reduce(function (a, b) { return a + b.price * b.qty; }, 0));
  }
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add-cart]');
    if (add) {
      e.preventDefault();
      if (add.closest('.nx-rail') && add.closest('.nx-rail').dataset.dragged) return;
      var card = add.closest('.nx-pcard,.nx-product-wrap') || document;
      var title = add.getAttribute('data-title') || (card.querySelector('.nx-pcard-title,.nx-product-title') || {}).textContent || 'محصول';
      var price = parseInt(add.getAttribute('data-price'), 0) || 0;
      var img = add.getAttribute('data-img') || (card.querySelector('img') || {}).getAttribute('src') || '';
      var cart = getCart();
      var found = cart.find(function (c) { return c.title === title; });
      if (found) found.qty++; else cart.push({ title: title, price: price, img: img, qty: 1 });
      setCart(cart);
      toast('به سبد خرید اضافه شد', 'ok', title.slice(0, 34));
      return;
    }
    var plus = e.target.closest('[data-cart-plus]'), minus = e.target.closest('[data-cart-minus]');
    if (plus || minus) {
      var cart2 = getCart(); var idx = parseInt((plus || minus).getAttribute(plus ? 'data-cart-plus' : 'data-cart-minus'), 10);
      if (cart2[idx]) { cart2[idx].qty += plus ? 1 : -1; if (cart2[idx].qty <= 0) cart2.splice(idx, 1); setCart(cart2); }
    }
  });
  renderCart();

  /* ---------------- Wishlist / compare ---------------- */
  document.addEventListener('click', function (e) {
    var w = e.target.closest('[data-wish]');
    if (w) {
      e.preventDefault();
      w.classList.toggle('is-on');
      toast(w.classList.contains('is-on') ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد', w.classList.contains('is-on') ? 'ok' : 'info');
    }
    var cmp = e.target.closest('[data-compare]');
    if (cmp) {
      e.preventDefault();
      var tray = $('#nxCompareTray');
      if (tray && !tray.classList.contains('is-open')) tray.classList.add('is-open');
      toast('به لیست مقایسه اضافه شد', 'info');
    }
    var clr = e.target.closest('[data-compare-clear]');
    if (clr && tray) { tray.classList.remove('is-open'); }
  });

  /* ---------------- Quantity steppers (static pages) ---------------- */
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-qty-plus],[data-qty-minus]');
    if (!q) return;
    var box = q.closest('.nx-qty');
    var span = box.querySelector('span');
    var val = parseInt(span.textContent.replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }), 10) || 1;
    val += q.hasAttribute('data-qty-plus') ? 1 : -1;
    if (val < 1) val = 1;
    span.textContent = fa(val);
  });

  /* ---------------- Accordion ---------------- */
  $$('[data-acc] .nx-acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var acc = btn.closest('.nx-acc');
      var body = acc.querySelector('.nx-acc-body');
      var open = acc.classList.contains('is-open');
      if (open) { body.style.maxHeight = '0'; acc.classList.remove('is-open'); }
      else { body.style.maxHeight = body.scrollHeight + 'px'; acc.classList.add('is-open'); }
    });
  });

  /* ---------------- Tabs (+ anchor scroll variant) ---------------- */
  $$('[data-tabs]').forEach(function (wrap) {
    $$('.nx-tabs button, [data-tab]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = wrap.getAttribute('data-tabs');
        $$('[data-tabs="' + group + '"] button,[data-tabs="' + group + '"] [data-tab]').forEach(function (b) { b.classList.remove('is-on'); });
        btn.classList.add('is-on');
        var target = btn.getAttribute('data-tab');
        if (target && document.getElementById(target)) {
          var sec = document.getElementById(target);
          window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - 84, behavior: 'smooth' });
        }
        var panes = $$('[data-pane="' + group + '"] > *');
        if (target && panes.length) {
          panes.forEach(function (p) { p.style.display = 'none'; });
          var pane = document.getElementById(target); if (pane) pane.style.display = '';
        }
      });
    });
  });

  /* ---------------- Gallery (thumbs slider + lightbox) ---------------- */
  $$('[data-gallery]').forEach(function (g) {
    var main = g.querySelector('.nx-gallery-main img');
    var thumbs = $$('.nx-gallery-thumb', g);
    thumbs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        thumbs.forEach(function (x) { x.classList.remove('is-on'); });
        t.classList.add('is-on');
        var src = t.getAttribute('data-src') || (t.querySelector('img') || {}).getAttribute('src');
        if (main && src) { main.style.opacity = 0; setTimeout(function () { main.src = src; main.style.opacity = 1; }, 180); }
      });
    });
    var more = g.querySelector('[data-gallery-more]');
    var lb = $('#nxLightbox');
    if (lb) {
      var lbImg = lb.querySelector('.nx-lightbox-img');
      var lbCount = lb.querySelector('.nx-lightbox-count');
      var idx = 0, list = thumbs.map(function (t) { return t.getAttribute('data-src') || (t.querySelector('img') || {}).getAttribute('src'); });
      function show(i) {
        idx = (i + list.length) % list.length;
        lbImg.src = list[idx];
        lbCount.textContent = fa(idx + 1) + ' / ' + fa(list.length);
      }
      function open(i) { show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
      if (main) main.addEventListener('click', function () { open(idxOfMain()); });
      if (more) more.addEventListener('click', function () { open(idxOfMain()); });
      function idxOfMain() {
        var on = thumbs.findIndex(function (t) { return t.classList.contains('is-on'); });
        return on < 0 ? 0 : on;
      }
      var prev = lb.querySelector('[data-lb-prev]'), next = lb.querySelector('[data-lb-next]');
      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });
      $$('[data-overlay-close]', lb).forEach(function (b) { b.addEventListener('click', function () { closeOverlay(lb); }); });
      lb.addEventListener('click', function (e) { if (e.target === lb) closeOverlay(lb); });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'ArrowRight') show(idx - 1);
        if (e.key === 'ArrowLeft') show(idx + 1);
      });
    }
  });

  /* ---------------- Comment modal: two forms ---------------- */
  $$('[data-comment-form-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('[data-comment-form-toggle]').forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
      var f1 = $('#commentFormReview'), f2 = $('#commentFormQuestion');
      if (f1) f1.style.display = btn.getAttribute('data-comment-form-toggle') === 'review' ? '' : 'none';
      if (f2) f2.style.display = btn.getAttribute('data-comment-form-toggle') === 'question' ? '' : 'none';
    });
  });

  /* ---------------- Helpful votes ---------------- */
  $$('.nx-vote').forEach(function (v) {
    v.addEventListener('click', function (e) {
      e.preventDefault();
      v.classList.toggle('is-on');
      var n = v.querySelector('span');
      if (n) {
        var val = parseInt(n.textContent.replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }), 10) || 0;
        n.textContent = fa(val + (v.classList.contains('is-on') ? 1 : -1));
      }
    });
  });

  /* ---------------- FPS lab ---------------- */
  (function () {
    var lab = $('.nx-fps-lab'); if (!lab) return;
    var slider = lab.querySelector('.nx-fps-slider');
    var fill = lab.querySelector('.nx-fps-fill');
    var thumb = lab.querySelector('.nx-fps-thumb');
    var out = lab.querySelector('.nx-fps-value b');
    var sub = lab.querySelector('.nx-fps-value small');
    var games = $$('[data-fps-game]', lab);
    var quality = lab.querySelectorAll('[data-fps-quality]');
    var settings = { low: .55, mid: .75, high: 1, ultra: 1.25 };
    var qualityNames = { low: 'تنظیمات پایین', mid: 'تنظیمات متوسط', high: 'تنظیمات بالا', ultra: 'تنظیمات اولترا' };
    var curQ = 'high';
    var data = { gpu1: [240, 165, 144, 112, 86], gpu2: [300, 210, 178, 140, 108], gpu3: [380, 290, 240, 190, 150] };
    var curGpu = 'gpu2';
    function render(v) {
      v = Math.max(0, Math.min(100, v));
      fill.style.width = v + '%';
      thumb.style.setProperty('--fps', v + '%');
      var fps = Math.round(data[curGpu][4] + (data[curGpu][0] - data[curGpu][4]) * (v / 100) / settings[curQ]);
      out.textContent = fa(fps);
      games.forEach(function (g) { g.querySelector('b').textContent = fa(Math.round(fps * parseFloat(g.getAttribute('data-fps-game')))); });
      if (sub) sub.textContent = qualityNames[curQ] + ' | رزولوشن ۱۰۸۰p';
    }
    function fromEvent(e) {
      var r = slider.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      render((x / r.width) * 100);
    }
    var down = false;
    slider.addEventListener('mousedown', function (e) { down = true; fromEvent(e); });
    window.addEventListener('mousemove', function (e) { if (down) fromEvent(e); });
    window.addEventListener('mouseup', function () { down = false; });
    slider.addEventListener('touchstart', fromEvent, { passive: true });
    slider.addEventListener('touchmove', fromEvent, { passive: true });
    quality.forEach(function (q) {
      q.addEventListener('click', function () {
        quality.forEach(function (x) { x.classList.remove('is-on'); });
        q.classList.add('is-on');
        curQ = q.getAttribute('data-fps-quality');
        render(parseFloat(thumb.style.getPropertyValue('--fps')) || 50);
      });
    });
    $$('[data-fps-gpu]', lab).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-fps-gpu]', lab).forEach(function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on');
        curGpu = b.getAttribute('data-fps-gpu');
        render(parseFloat(thumb.style.getPropertyValue('--fps')) || 50);
      });
    });
    render(60);
  })();

  /* ---------------- PC builder mini ---------------- */
  (function () {
    var builder = $('.nx-builder'); if (!builder) return;
    var totalEl = builder.querySelector('[data-builder-total]');
    var rows = {};
    var state = {};
    builder.querySelectorAll('[data-bstep]').forEach(function (s) {
      rows[s.getAttribute('data-bstep')] = s.querySelector('[data-bstep-val]');
    });
    builder.querySelectorAll('.nx-b-opt').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var group = opt.closest('[data-bgroup]');
        if (!group) return;
        group.querySelectorAll('.nx-b-opt').forEach(function (o) { o.classList.remove('is-on'); });
        opt.classList.add('is-on');
        state[group.getAttribute('data-bgroup')] = {
          name: opt.getAttribute('data-name'),
          price: parseInt(opt.getAttribute('data-price'), 0) || 0
        };
        var g = group.getAttribute('data-bgroup');
        if (rows[g]) rows[g].textContent = opt.getAttribute('data-name');
        var total = Object.keys(state).reduce(function (a, k) { return a + state[k].price; }, 0);
        if (totalEl) totalEl.textContent = money(total);
      });
    });
  })();

  /* ---------------- Ray-tracing compare ---------------- */
  (function () {
    var cmp = $('.nx-rt-compare'); if (!cmp) return;
    function set(x) {
      var r = cmp.getBoundingClientRect();
      var v = ((x - r.left) / r.width) * 100;
      v = Math.max(6, Math.min(94, v));
      cmp.style.setProperty('--rt', v + '%');
    }
    var down = false;
    cmp.addEventListener('mousedown', function (e) { down = true; set(e.clientX); });
    window.addEventListener('mousemove', function (e) { if (down) set(e.clientX); });
    window.addEventListener('mouseup', function () { down = false; });
    cmp.addEventListener('touchstart', function (e) { set(e.touches[0].clientX); }, { passive: true });
    cmp.addEventListener('touchmove', function (e) { set(e.touches[0].clientX); }, { passive: true });
  })();

  /* ---------------- Quiz widget ---------------- */
  (function () {
    var quiz = $('[data-quiz]'); if (!quiz) return;
    var result = quiz.querySelector('[data-quiz-result]');
    quiz.querySelectorAll('.nx-quiz-opt').forEach(function (opt) {
      opt.addEventListener('click', function () {
        quiz.querySelectorAll('.nx-quiz-opt').forEach(function (o) { o.classList.remove('is-on'); });
        opt.classList.add('is-on');
        var map = {
          a: ['کیسه‌ی میدان! | پیشنهاد ما: هدست حرفه‌ای + ماوس FPS سبک', 'مجموعه‌ی Competitive'],
          b: ['معمار دنیاها! | پیشنهاد ما: GPU پرچمدار + مانیتور اولترا واید', 'مجموعه‌ی Creator'],
          c: ['استراتژیست! | پیشنهاد ما: کیس خوش‌تهویه + صندلی ارگونومیک', 'مجموعه‌ی Marathon'],
          d: ['شکارچی امتیاز! | پیشنهاد ما: کیبورد مکانیکال ۸K + موس نوری', 'مجموعه‌ي Arcade']
        };
        var r = map[opt.getAttribute('data-quiz-opt')];
        if (result && r) { result.innerHTML = '<b class="volt">' + r[0].split('|')[0] + '</b><p class="text-2" style="font-size:12.5px;margin-top:6px">' + r[1] + ' را ببینید</p>'; result.style.display = 'block'; }
      });
    });
  })();

  /* ---------------- Live purchase toasts ---------------- */
  (function () {
    var src = $('[data-live-toast-src]'); if (!src) return;
    var items = $$('[data-live-item]', src);
    if (!items.length) return;
    var idx = 0;
    function spawn() {
      var it = items[idx % items.length]; idx++;
      var el = document.createElement('div');
      el.className = 'nx-live-toast';
      el.innerHTML = it.innerHTML;
      document.body.appendChild(el);
      setTimeout(function () { el.style.transition = 'opacity .4s,transform .4s'; el.style.opacity = 0; el.style.transform = 'translateY(8px)'; }, 4200);
      setTimeout(function () { el.remove(); }, 4700);
    }
    setTimeout(spawn, 3500);
    setInterval(spawn, 9000);
  })();

  /* ---------------- Newsletter / forms fake submit ---------------- */
  $$('[data-fake-submit]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      toast('با موفقیت ثبت شد', 'ok', 'به زودی با شما در تماس هستیم');
      var btn = form.querySelector('button'); if (btn) btn.blur();
    });
  });

  /* ---------------- Back to top ---------------- */
  var topBtn = $('.nx-fab--top');
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------------- Search: recent + fake results ---------------- */
  (function () {
    var ov = $('#nxSearch'); if (!ov) return;
    var inp = ov.querySelector('input');
    var recentWrap = ov.querySelector('[data-search-recent]');
    var KEY = 'nx-recent-search';
    function getRecent() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
    function addRecent(q) {
      if (!q) return;
      var list = getRecent().filter(function (x) { return x !== q; });
      list.unshift(q); list = list.slice(0, 6);
      try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
      renderRecent();
    }
    function renderRecent() {
      if (!recentWrap) return;
      var list = getRecent();
      recentWrap.innerHTML = list.length
        ? list.map(function (q) { return '<button class="nx-chip" data-recent-q="' + q + '"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' + q + '</button>'; }).join('')
        : '<span class="text-muted" style="font-size:12px">هنوز جست‌وجویی ثبت نشده است</span>';
    }
    renderRecent();
    ov.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-recent-q]');
      if (chip && inp) { inp.value = chip.getAttribute('data-recent-q'); inp.focus(); }
    });
    if (inp) inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { addRecent(inp.value.trim()); toast('جست‌وجو انجام شد', 'info', '«' + inp.value + '» در دسته‌بندی‌ها'); }
    });
    ov.querySelectorAll('[data-search-tag]').forEach(function (chip) {
      chip.addEventListener('click', function () { if (inp) { inp.value = chip.textContent.trim(); inp.focus(); } });
    });
  })();

  /* ---------------- Glossary ticker (duplicate content for loop) ---------------- */
  $$('.nx-marquee-track').forEach(function (t) {
    if (!t.getAttribute('data-duped')) { t.innerHTML += t.innerHTML; t.setAttribute('data-duped', '1'); }
  });

  /* ---------------- Hotspots ---------------- */
  document.addEventListener('click', function (e) {
    var hs = e.target.closest('.nx-hotspot');
    if (hs) {
      var wasOpen = hs.classList.contains('is-open');
      $$('.nx-hotspot.is-open').forEach(function (h) { h.classList.remove('is-open'); });
      if (!wasOpen) hs.classList.add('is-open');
    } else if (!e.target.closest('.nx-hotspot-tip')) {
      $$('.nx-hotspot.is-open').forEach(function (h) { h.classList.remove('is-open'); });
    }
  });

})();
