/* 已掌握卡片：列表 + 分页 + 没学会 */
(function () {
  var app = window.BioApp;
  var PAGE_SIZE = 8;
  var page = 1;
  var list = document.getElementById('list');
  var pager = document.getElementById('pager');
  var empty = document.getElementById('empty');
  var summary = document.getElementById('summary');

  app.initModal();

  function fmtTime(ts) {
    var d = new Date(ts);
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function render() {
    var items = app.masteredCards();
    var total = items.length;
    summary.textContent = total
      ? '按掌握时间排序 · 共 ' + total + ' 张 · 掌握得越多，测试抽题越贴近你学过的内容'
      : '按掌握时间排序';
    empty.hidden = total > 0;

    if (!total) {
      list.innerHTML = '';
      pager.innerHTML = '';
      return;
    }

    var pages = Math.ceil(total / PAGE_SIZE);
    if (page > pages) page = pages;
    if (page < 1) page = 1;
    var slice = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    list.innerHTML = slice.map(function (x) {
      var c = x.card;
      return '<article class="item" data-id="' + c.id + '">' +
        '<div class="title">' + app.esc(c.title) + '</div>' +
        '<div class="meta">' + app.esc(c.kpt) + ' · ' + fmtTime(x.ts) + '</div>' +
        '<div class="row">' +
        '<button type="button" data-act="forget">没学会</button>' +
        '<button type="button" data-act="detail">详细解释</button>' +
        '</div></article>';
    }).join('');

    pager.innerHTML = '<button type="button" data-page="prev"' + (page <= 1 ? ' disabled' : '') + '>上一页</button>' +
      '<span>' + page + ' / ' + pages + '</span>' +
      '<button type="button" data-page="next"' + (page >= pages ? ' disabled' : '') + '>下一页</button>';
  }

  list.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-act]');
    if (!btn) return;
    var item = btn.closest('.item');
    var card = app.byId(item.getAttribute('data-id'));
    if (!card) return;
    if (btn.getAttribute('data-act') === 'detail') {
      app.showDetail(card);
      return;
    }
    app.unmaster(card.id);
    app.toast('已移回随机卡片：' + card.title);
    render();
  });

  pager.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-page]');
    if (!btn || btn.disabled) return;
    page += btn.getAttribute('data-page') === 'prev' ? -1 : 1;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  render();
})();
