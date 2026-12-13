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
    var notes = window.BIO_NOTES || [];
    for (var i = 0; i < notes.length; i++) {
      if (card.text.indexOf(notes[i].m) >= 0) return notes[i].t;
    }
    return '';
  };

  app.detailBody = function (card, skipText) {
    var siblings = CARDS.filter(function (c) {
      return c.kpt === card.kpt && c.id !== card.id;
    }).slice(0, 4);
    var practice = QUESTIONS.filter(function (q) { return q.kpt === card.kpt; }).length;
    var diagram = app.diagramSVG(card);
    var tip = app.noteFor(card);
    return (skipText ? '' : '<h4>知识点</h4><p>' + app.esc(card.text) + '</p>') +
      (tip ? '<h4>理解提示</h4><p class="tip">' + app.esc(tip) + '</p>' : '') +
      (diagram ? '<h4>结构示意</h4>' + diagram : '') +
      (siblings.length ? '<h4>相关知识点</h4><ul class="explain-list">' +
        siblings.map(function (c) {
          return '<li>' + app.esc(c.text) + '</li>';
        }).join('') + '</ul>' : '') +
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
    document.body.style.overflow = 'hidden';
  };

  /* ---------------- 示意图（内联 SVG） ---------------- */
  app.diagramType = function (card) {
    var t = card.text;
    if (/生命系统|结构层次/.test(t)) return 'hierarchy';
    if (/分泌蛋白/.test(t)) return 'secretion';
    if (/光合作用/.test(t) && /光反应|暗反应/.test(t)) return 'photosynthesis';
    if (/有氧呼吸/.test(t)) return 'respiration';
    if (/细胞周期|有丝分裂/.test(t)) return 'cycle';
    if (/线粒体|叶绿体|内质网|高尔基体|溶酶体|核糖体|中心体|液泡|细胞骨架/.test(t)) return 'organelle';
    return '';
  };

  var CHAINS = {
    hierarchy: ['细胞', '组织', '器官', '系统', '个体', '种群', '群落', '生态系统', '生物圈'],
    secretion: ['核糖体', '内质网', '高尔基体', '细胞膜'],
    photosynthesis: ['光能', '类囊体薄膜', 'ATP 与 NADPH', '叶绿体基质', '有机物'],
    respiration: ['葡萄糖', '细胞质基质', '丙酮酸', '线粒体', 'CO₂、H₂O 与能量'],
    cycle: ['分裂间期', '前期', '中期', '后期', '末期']
  };

  var ORGANELLE_GROUPS = [
    { name: '双层膜', items: ['线粒体', '叶绿体'] },
    { name: '单层膜', items: ['内质网', '高尔基体', '溶酶体', '液泡'] },
    { name: '无膜', items: ['核糖体', '中心体'] }
  ];

  var SVG_OPEN = '<svg viewBox="0 0 360 ';

  function chainSVG(items, dotted) {
    var W = 360, rowH = 50, pad = 10;
    var H = items.length * rowH + pad * 2;
    var parts = [];
    var i;
    for (i = 0; i < items.length - 1; i++) {
      parts.push('<line x1="' + (W / 2) + '" y1="' + (pad + i * rowH + 34) +
        '" x2="' + (W / 2) + '" y2="' + (pad + (i + 1) * rowH) + '"' +
        ' stroke="' + (dotted ? '#8fbfae' : '#a9cec0') + '" stroke-width="1.8"' +
        ' stroke-linecap="round"' + (dotted ? ' stroke-dasharray="4 4"' : '') + '/>');
    }
    for (i = 0; i < items.length; i++) {
      parts.push('<g transform="translate(0,' + (pad + i * rowH) + ')">' +
        '<rect x="40" y="0" width="' + (W - 80) + '" height="34" rx="9"' +
        ' fill="' + (i === 0 ? '#e8f4ef' : '#ffffff') + '" stroke="#cfe2d9"/>' +
        '<text x="' + (W / 2) + '" y="22" text-anchor="middle" font-size="13" fill="#2b4a41">' +
        app.esc(items[i]) + '</text></g>');
    }
    return SVG_OPEN + H + '" xmlns="http://www.w3.org/2000/svg">' + parts.join('') + '</svg>';
  }

  function groupsSVG() {
    var W = 360, colW = 116, gap = 6, pad = 6;
    var maxLen = 0;
    ORGANELLE_GROUPS.forEach(function (g) { maxLen = Math.max(maxLen, g.items.length); });
    var H = pad * 2 + 34 + maxLen * 26 + 8;
    var parts = [];
    ORGANELLE_GROUPS.forEach(function (group, ci) {
      var x = pad + ci * (colW + gap);
      parts.push('<g transform="translate(' + x + ',' + pad + ')">' +
        '<rect width="' + colW + '" height="' + (H - pad * 2) + '" rx="10"' +
        ' fill="#f4faf7" stroke="#d5e7de"/>' +
        '<text x="' + (colW / 2) + '" y="20" text-anchor="middle" font-size="12" fill="#146b58">' +
        app.esc(group.name) + '</text>');
      group.items.forEach(function (item, ii) {
        parts.push('<text x="' + (colW / 2) + '" y="' + (42 + ii * 26) +
          '" text-anchor="middle" font-size="12" fill="#40564f">' + app.esc(item) + '</text>');
      });
      parts.push('</g>');
    });
    return SVG_OPEN + H + '" xmlns="http://www.w3.org/2000/svg">' + parts.join('') + '</svg>';
  }

  app.diagramSVG = function (card) {
    var type = app.diagramType(card);
    if (!type) return '';
    if (type === 'organelle') return groupsSVG();
    return chainSVG(CHAINS[type] || CHAINS.hierarchy, type === 'cycle');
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
      return (c.title + c.text + c.kpt + c.chapter).toLowerCase().indexOf(kw) >= 0;
    });
    hits.sort(function (a, b) {
      var ta = a.title.toLowerCase().indexOf(kw) >= 0 ? 0 : 1;
      var tb = b.title.toLowerCase().indexOf(kw) >= 0 ? 0 : 1;
      return ta - tb || a.title.length - b.title.length;
    });
    return hits.slice(0, 8);
  };

  app.KEYWORDS = ['细胞学说', '细胞膜', '细胞器', '细胞核', '酶', 'ATP', '光合作用', '细胞呼吸', '有丝分裂', '细胞凋亡'];
})();
