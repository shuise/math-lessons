/* 生物知识卡片 · 公共逻辑（离线可用） */
(function () {
  var STORE = 'bio-mastered-v1';
  var CARDS = window.BIO_CARDS || [];
  var QUESTIONS = window.BIO_QUESTIONS || [];
  var app = (window.BioApp = {});

  /* ---------------- 基础工具 ---------------- */
  app.cards = CARDS;
  app.questions = QUESTIONS;

  app.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  app.byId = function (id) {
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].id === id) return CARDS[i];
    }
    return null;
  };

  /* ---------------- 掌握记录 ---------------- */
  function read() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return {};
      var data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : {};
    } catch (e) { return {}; }
  }

  function write(data) {
    try { localStorage.setItem(STORE, JSON.stringify(data)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('bio-mastered-change'));
  }

  app.masteredMap = read;
  app.isMastered = function (id) { return !!read()[id]; };
  app.masteredCount = function () { return Object.keys(read()).length; };

  app.masteredCards = function () {
    var map = read();
    return Object.keys(map)
      .map(function (id) { return { card: app.byId(id), ts: map[id] }; })
      .filter(function (x) { return x.card; })
      .sort(function (a, b) { return b.ts - a.ts; });
  };

  app.master = function (id) {
    var map = read();
    map[id] = Date.now();
    write(map);
  };

  app.unmaster = function (id) {
    var map = read();
    delete map[id];
    write(map);
  };

  app.masteredKpt = function () {
    var set = {};
    app.masteredCards().forEach(function (x) { set[x.card.kpt] = true; });
    return set;
  };

  /* ---------------- 提示条 ---------------- */
  app.toast = function (text) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 1600);
  };

  /* ---------------- 详细解释弹层 ---------------- */
  var modal = null;

  app.initModal = function () {
    modal = document.getElementById('modal');
    if (!modal) return;
    modal.addEventListener('click', function (e) {
      var link = e.target.closest('[data-related]');
      if (link) {
        app.showDetail(app.byId(link.dataset.related));
        modal.querySelector('.close').focus({preventScroll: true});
      }
      if (e.target === modal || e.target.closest('.close')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  };

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  app.noteFor = function (card) {
    return (window.BIO_NOTES || {})[card.id] || '';
  };

  app.detailBody = function (card, skipText) {
    var siblings = CARDS.filter(function (c) {
      return c.module === card.module && c.kpt === card.kpt && c.id !== card.id;
    }).sort(function (a, b) {
      return Math.abs(a.no - card.no) - Math.abs(b.no - card.no);
    }).slice(0, 4);
    var practice = QUESTIONS.filter(function (q) { return q.cards.indexOf(card.id) >= 0; }).length;
    var diagram = app.diagramSVG(card);
    var tip = app.noteFor(card);
    return (skipText ? '' : '<h4>知识点</h4><p>' + app.esc(card.text) + '</p>') +
      (tip ? '<h4>理解提示</h4><p class="tip">' + app.esc(tip) + '</p>' : '') +
      (diagram ? '<h4>结构示意</h4>' + diagram : '') +
      (siblings.length ? '<h4>相关知识卡片</h4><div class="related-cards">' +
        siblings.map(function (c) {
          return '<button type="button" data-related="' + c.id + '">' +
            '<strong>' + app.esc(c.title) + '</strong>' + app.esc(c.text) + '</button>';
        }).join('') + '</div>' : '') +
      (practice ? '<p class="note">题库中与本知识点相关的练习共 ' + practice + ' 道</p>' : '');
  };
  app.renderCardDetail = function (container, card) {
    container.innerHTML = app.detailBody(card, true);
  };

  app.showDetail = function (card) {
    if (!modal || !card) return;
    var html = '' +
      '<div class="sheet-head"><h3>' + app.esc(card.title) + '</h3>' +
      '<button type="button" class="close" aria-label="关闭">×</button></div>' +
      '<div class="kpt">' + app.esc(card.kpt) + '</div>' + app.detailBody(card);

    modal.querySelector('.sheet').innerHTML = html;
    modal.hidden = false;
    modal.querySelector('.sheet').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  };

  /* ---------------- 悬浮「已掌握」入口 ---------------- */
  app.initFab = function () {
    var fab = document.getElementById('fabMastered');
    if (!fab) return;
    function sync() {
      var n = app.masteredCount();
      fab.hidden = n === 0;
      var badge = fab.querySelector('b');
      if (badge) badge.textContent = n;
    }
    sync();
    document.addEventListener('bio-mastered-change', sync);
    window.addEventListener('storage', function (e) {
      if (e.key === STORE) sync();
    });
  };

  /* ---------------- 搜索 ---------------- */
  app.search = function (keyword) {
    var kw = String(keyword || '').trim().toLowerCase();
    if (!kw) return [];
    var hits = CARDS.filter(function (c) {
      return (c.title + c.text + c.kpt + c.chapter + c.module + app.noteFor(c)).toLowerCase().indexOf(kw) >= 0;
    });
    hits.sort(function (a, b) {
      var ta = a.title.toLowerCase().indexOf(kw) >= 0 ? 0 : 1;
      var tb = b.title.toLowerCase().indexOf(kw) >= 0 ? 0 : 1;
      return ta - tb || a.title.length - b.title.length;
    });
    return hits;
  };

  app.scope = function () {
    var url = new URLSearchParams(location.search);
    var scope = url.get('module');
    if (scope === null) {
      try { scope = sessionStorage.getItem('bio-scope'); } catch (e) {}
    }
    return CARDS.some(function (c) { return c.module === scope; }) ? scope : '';
  };
  app.KEYWORDS = ['细胞学说', '细胞膜', '细胞器', '细胞核', '酶', 'ATP', '光合作用', '细胞呼吸', '有丝分裂', '细胞凋亡'];
})();
