/* 首页：随机卡片 + 搜索 + 关键词 */
(function () {
  var app = window.BioApp;
  var cards = app.cards;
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
    if (!pool.length) pool = cards.filter(function (c) { return c.id !== exclude; });
    if (!pool.length) pool = cards;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function render(card, animate) {
    if (!card) return;
    current = card;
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
    if (next) render(next);
  });

  document.getElementById('btnNext').addEventListener('click', nextCard);

  /* 关键词 */
  var chips = document.getElementById('chips');
  chips.innerHTML = app.KEYWORDS.map(function (kw) {
    return '<button type="button" class="chip" data-kw="' + app.esc(kw) + '">' + app.esc(kw) + '</button>';
  }).join('');

  chips.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    var kw = btn.getAttribute('data-kw');
    var hit = app.search(kw)[0];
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
    renderHits(app.search(kw));
  });

  hits.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-id]');
    if (!li) return;
    var card = app.byId(li.getAttribute('data-id'));
    if (card) render(card);
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var list = app.search(input.value);
      if (list.length) render(list[0]);
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search')) hits.hidden = true;
  });

  render(randomCard(null), false);
})();
