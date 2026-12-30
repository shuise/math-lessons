/* 首页：随机卡片 + 搜索 + 关键词 */
(function () {
  var app = window.BioApp;
  var cards, scope = document.getElementById('scope');
  Array.from(new Set(app.cards.map(function (c) { return c.module; }))).forEach(function (m) {
    scope.add(new Option(m, m));
  });
  scope.value = app.scope();
  function search(kw) {
    return app.search(kw).filter(function (c) { return cards.indexOf(c) >= 0; });
  }
  var elCard = document.getElementById('card');
  var elTitle = document.getElementById('title');
  var elText = document.getElementById('text');
  var elDetail = document.getElementById('detail');
  var hits = document.getElementById('hits');
  var input = document.getElementById('q');
  var current = null;

  app.initModal();
  app.initFab();

  function randomCard(exclude) {
    var pool = cards.filter(function (c) { return !app.isMastered(c.id) && c.id !== exclude; });
    if (!pool.length) pool = cards.filter(function (c) { return !app.isMastered(c.id); });
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function render(card, animate) {
    current = card;
    document.getElementById('btnKnow').hidden = !card;
    document.getElementById('btnNext').hidden = !card;
    document.getElementById('topic').textContent = card ? card.kpt : '';
    input.value = '';
    hits.hidden = true;
    if (!card) {
      elTitle.textContent = '本范围的卡片已全部掌握';
      elText.textContent = '可切换模块、搜索复习，或到已掌握页面移出需要重学的卡片。';
      elDetail.innerHTML = '';
      return;
    }
    elTitle.textContent = card.title;
    elText.textContent = card.text;
    app.renderCardDetail(elDetail, card);
    if (animate !== false) {
      elCard.classList.remove('card-enter');
      void elCard.offsetWidth;
      elCard.classList.add('card-enter');
    }
    input.value = '';
    hits.hidden = true;
  }

  elDetail.addEventListener('click', function (event) {
    var link = event.target.closest('[data-related]');
    if (!link) return;
    render(app.byId(link.dataset.related));
    elTitle.tabIndex = -1;
    elTitle.focus({preventScroll: true});
    elCard.scrollIntoView({block: 'start'});
  });

  function nextCard() {
    render(randomCard(current ? current.id : null));
  }

  document.getElementById('btnKnow').addEventListener('click', function () {
    if (!current) return;
    if (app.isMastered(current.id)) {
      app.toast('这张已经在已掌握里了');
      nextCard();
      return;
    }
    app.master(current.id);
    app.toast('已记住，共掌握 ' + app.masteredCount() + ' 张');
    var next = randomCard(current.id);
    render(next);
  });

  document.getElementById('btnNext').addEventListener('click', nextCard);

  /* 关键词 */
  var chips = document.getElementById('chips');
  var menu = document.getElementById('figureMenu');
  var preview = document.getElementById('preview');
  function showFigure(key) {
    menu.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.plot === key));
    });
    preview.innerHTML = app.figurePane(key);
  }
  menu.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-plot]');
    if (button) showFigure(button.dataset.plot);
  });
  function refresh() {
    var m = scope.value;
    cards = app.cards.filter(function (c) { return !m || c.module === m; });
    var figures = app.figureList(cards);
    document.getElementById('figureCount').textContent = '图解索引 · ' + figures.length + ' 幅';
    menu.innerHTML = figures.map(function (f) {
      return '<button type="button" data-plot="' + f.key + '">' + app.esc(f.title) + '</button>';
    }).join('');
    showFigure(figures[0] && figures[0].key);
    var count = app.questions.filter(function (q) { return !m || q.module === m; }).length;
    document.getElementById('inventory').textContent = cards.length + ' 张知识卡片 · ' + count + ' 道练习';
    document.querySelector('.footer-link').href = 'test.html?module=' + encodeURIComponent(m);
    try { sessionStorage.setItem('bio-scope', m); } catch (e) {}
    var keywords = !m ? ['细胞膜','光合作用','减数分裂','自由组合','神经调节','免疫','种群','能量流动','细胞工程','生态工程'] :
      (m === app.cards[0].module ? app.KEYWORDS : Array.from({length: 10}, function (_, i) {
        return cards[Math.floor(i * cards.length / 10)].title;
      }));
    chips.innerHTML = keywords.map(function (kw) {
    return '<button type="button" class="chip" data-kw="' + app.esc(kw) + '">' + app.esc(kw) + '</button>';
  }).join('');

    render(randomCard(null), false);
  }
  scope.addEventListener('change', refresh);
  chips.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    var kw = btn.getAttribute('data-kw');
    var hit = search(kw)[0];
    if (hit) {
      render(hit);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* 搜索 */
  function renderHits(list) {
    if (!list.length) {
      hits.innerHTML = '<li class="none">没有找到相关知识点</li>';
      hits.hidden = false;
      return;
    }
    hits.innerHTML = list.map(function (c) {
      return '<li data-id="' + c.id + '">' + app.esc(c.title) +
        '<small>' + app.esc(c.kpt) + '</small></li>';
    }).join('');
    hits.hidden = false;
  }

  input.addEventListener('input', function () {
    var kw = input.value.trim();
    if (!kw) { hits.hidden = true; return; }
    renderHits(search(kw));
  });

  hits.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-id]');
    if (!li) return;
    var card = app.byId(li.getAttribute('data-id'));
    if (card) render(card);
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var list = search(input.value);
      if (list.length) render(list[0]);
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search')) hits.hidden = true;
  });

  refresh();
})();
