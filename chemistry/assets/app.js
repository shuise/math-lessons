/* 元素周期表首页交互：按设备自动切换视图、整表缩放、分类筛选、镧系/锕系弹层 */
(function () {
  var body = document.body;
  var fit = document.getElementById('tableFit');
  var table = document.getElementById('ptable');
  var tiles = Array.prototype.slice.call(document.querySelectorAll('[data-el]'));
  var legendChips = Array.prototype.slice.call(document.querySelectorAll('.legend-chip'));
  var activeCat = null;

  /* ---------- 视图：手机使用可横向滑动的手机视图，其余设备使用 iPad 视图 ---------- */
  var ua = navigator.userAgent || '';
  var isPhone = /iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|Opera Mini|IEMobile/i.test(ua);
  body.setAttribute('data-view', isPhone ? 'phone' : 'ipad');

  function fitTable() {
    if (!fit || !table) return;
    if (body.getAttribute('data-view') === 'phone') {
      table.style.transform = '';
      fit.style.height = '';
      return;
    }
    if (fit.scrollLeft) fit.scrollLeft = 0;
    var cs = getComputedStyle(fit);
    var padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    var padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    var avail = fit.clientWidth - padX;
    var scale = Math.min(1, avail / 1080);
    table.style.transform = 'scale(' + scale + ')';
    var h = Math.max(table.offsetHeight, table.scrollHeight);
    fit.style.height = (h * scale + padY) + 'px';
  }

  window.addEventListener('resize', fitTable);
  window.addEventListener('orientationchange', function () { setTimeout(fitTable, 240); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitTable);
  }
  setTimeout(fitTable, 60);
  setTimeout(fitTable, 400);

  /* ---------- 分类筛选 ---------- */
  function applyFilter() {
    tiles.forEach(function (el) {
      var ok = !activeCat || el.getAttribute('data-cat') === activeCat;
      el.classList.toggle('dim', !ok);
      el.classList.toggle('match', ok && !!activeCat);
    });
  }

  /* 选中分类后，把该分类对应的元素完整滚入视野（含高亮边框） */
  function revealCategory() {
    if (!fit || !activeCat) return;
    if (body.getAttribute('data-view') !== 'phone') return;
    var matches = tiles.filter(function (el) { return el.getAttribute('data-cat') === activeCat; });
    if (!matches.length) return;
    var wrap = fit.getBoundingClientRect();
    var pad = 20;
    var lefts = [], rights = [];
    matches.forEach(function (el) {
      var r = el.getBoundingClientRect();
      lefts.push(r.left - wrap.left + fit.scrollLeft);
      rights.push(r.right - wrap.left + fit.scrollLeft);
    });
    var minL = Math.min.apply(null, lefts);
    var maxR = Math.max.apply(null, rights);
    var target;
    if (maxR - minL <= fit.clientWidth - pad * 2) {
      target = (minL + maxR) / 2 - fit.clientWidth / 2;
    } else {
      target = minL - pad;
    }
    var max = fit.scrollWidth - fit.clientWidth;
    target = Math.max(0, Math.min(target, max));
    if (fit.scrollTo) fit.scrollTo({ left: target, behavior: 'smooth' });
    else fit.scrollLeft = target;
  }

  /* ---------- 镧系 / 锕系弹层 ---------- */
  var modal = document.getElementById('seriesModal');
  var seriesTitle = document.getElementById('seriesTitle');
  var seriesSub = document.getElementById('seriesSub');
  var seriesGrids = modal ? Array.prototype.slice.call(modal.querySelectorAll('[data-series-panel]')) : [];
  var seriesMeta = {
    lanthanide: { title: '镧系元素', sub: '57–71 · 共 15 种元素' },
    actinide: { title: '锕系元素', sub: '89–103 · 共 15 种元素' }
  };
  var lastOpener = null;

  function openSeries(key, opener) {
    if (!modal || !seriesMeta[key]) return;
    lastOpener = opener || null;
    seriesGrids.forEach(function (grid) {
      grid.hidden = grid.getAttribute('data-series-panel') !== key;
    });
    seriesTitle.textContent = seriesMeta[key].title;
    seriesSub.textContent = seriesMeta[key].sub;
    modal.hidden = false;
    body.classList.add('modal-open');
    requestAnimationFrame(function () { modal.classList.add('show'); });
    var closeBtn = modal.querySelector('.series-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeSeries() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('show');
    body.classList.remove('modal-open');
    setTimeout(function () {
      modal.hidden = true;
      if (lastOpener) lastOpener.focus();
    }, 220);
  }

  if (modal) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-series]'), function (btn) {
      btn.addEventListener('click', function () { openSeries(btn.getAttribute('data-series'), btn); });
    });
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute && e.target.hasAttribute('data-series-close')) closeSeries();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSeries();
    });
  }

  legendChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var cat = chip.getAttribute('data-cat');
      if (cat === 'lanthanide' || cat === 'actinide') {
        openSeries(cat, chip);
        return;
      }
      activeCat = (activeCat === cat) ? null : cat;
      legendChips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-cat') === activeCat); });
      applyFilter();
      if (activeCat) {
        revealCategory();
      } else if (fit && fit.scrollTo) {
        fit.scrollTo({ left: 0, behavior: 'smooth' });
      }
    });
  });
  /* ---------- 首页：常见化合物搜索 + 分类筛选 ---------- */
  var cmpTags = Array.prototype.slice.call(document.querySelectorAll('.cmp-tag'));
  var cmpItems = Array.prototype.slice.call(document.querySelectorAll('.cmp-item'));
  var cmpSearch = document.getElementById('cmpSearch');
  var cmpEmpty = document.getElementById('cmpEmpty');
  var cmpGrid = document.querySelector('.cmp-grid');
  var cmpCat = 'all';
  cmpItems.forEach(function (item, i) { item.__idx = i; });

  // 归一化：忽略大小写与空白，并把下标/上标数字还原为普通数字
  var CMP_SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  function cmpNorm(s) {
    s = (s || '').toLowerCase().replace(/\s+/g, '');
    return s.replace(/[\u2080-\u2089]/g, function (c) {
      return String(c.charCodeAt(0) - 0x2080);
    }).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) {
      return CMP_SUP[c] || c;
    });
  }

  function cmpKey(item) {
    if (item.__cmpKey) return item.__cmpKey;
    var href = item.getAttribute('href') || '';
    var slug = href.split('/').pop().replace('.html', '');
    var extra = (window.CMP_SEARCH && window.CMP_SEARCH[slug]) || '';
    return (item.__cmpKey = cmpNorm((item.getAttribute('data-search') || '') + ' ' + extra));
  }

  /* 相关度：名称/化学式完全匹配优先，其次名称包含，最后才是正文提及 */
  function cmpScore(item, q) {
    if (!q) return 0;
    var name = cmpNorm(item.querySelector('.ci-name').textContent);
    var formula = cmpNorm(item.querySelector('.ci-formula').textContent);
    var aka = cmpNorm(item.getAttribute('data-aka') || '');
    var meta = cmpNorm(item.querySelector('.ci-meta').textContent);
    if (name === q) return 100;
    if (formula === q) return 95;
    if (name.indexOf(q) === 0) return 88;
    if (name.indexOf(q) !== -1) return 84;
    if (aka && aka !== '—' && aka.indexOf(q) !== -1) return 80;
    if (formula.indexOf(q) !== -1) return 70;
    if (/[^\d.]/.test(q) && meta.indexOf(q) !== -1) return 60;
    return cmpKey(item).indexOf(q) !== -1 ? 40 : 0;
  }

  function applyCmpFilter() {
    var q = cmpNorm(cmpSearch && cmpSearch.value);
    var shown = 0;
    cmpItems.forEach(function (item) {
      var okCat = cmpCat === 'all' || item.getAttribute('data-ccat') === cmpCat;
      item.__score = cmpScore(item, q);
      var ok = okCat && (!q || item.__score > 0);
      item.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });
    if (cmpGrid) {
      cmpItems.slice().sort(function (a, b) {
        if (!q) return a.__idx - b.__idx;
        return (b.__score - a.__score) || (a.__idx - b.__idx);
      }).forEach(function (it) { cmpGrid.appendChild(it); });
    }
    if (cmpEmpty) cmpEmpty.hidden = shown > 0;
  }

  if (cmpTags.length && cmpItems.length) {
    cmpTags.forEach(function (tag) {
      tag.addEventListener('click', function () {
        cmpCat = tag.getAttribute('data-ccat');
        cmpTags.forEach(function (t) { t.classList.toggle('active', t === tag); });
        applyCmpFilter();
      });
    });
    if (cmpSearch) {
      cmpSearch.addEventListener('input', applyCmpFilter);
      cmpSearch.addEventListener('search', applyCmpFilter);
    }
  }

  /* ---------- 元素详情页：点击方块显示并朗读读音 ---------- */
  var heroTile = document.querySelector('.hero-tile[aria-label]');
  if (heroTile) {
    heroTile.addEventListener('click', function () {
      var zh = heroTile.querySelector('.ht-zh');
      var on = heroTile.classList.toggle('py-on');
      var py = heroTile.querySelector('.ht-py');
      if (py) py.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (window.speechSynthesis && zh) {
        try {
          window.speechSynthesis.cancel();
          var utter = new SpeechSynthesisUtterance(zh.textContent);
          utter.lang = 'zh-CN';
          utter.rate = 0.75;
          window.speechSynthesis.speak(utter);
        } catch (err) { /* 不支持语音时仅显示读音 */ }
      }
    });
  }

  /* ---------- 元素详情页：整行跳转化合物页 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('tr[data-href]'), function (tr) {
    function go() { window.location.href = tr.getAttribute('data-href'); }
    tr.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) return;
      go();
    });
    tr.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });
  /* ---------- 首页：手风琴板块，按锚点自动展开 ---------- */
  function openHashSection() {
    var id = (location.hash || '').replace('#', '');
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS' && !el.open) {
      el.open = true;
      setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
    }
  }
  openHashSection();
  window.addEventListener('hashchange', openHashSection);

})();
