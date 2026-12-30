/* ============================================================
   随堂测试 / 错题库 —— 全站悬浮入口
   由化学页面直接引用，与统计脚本独立加载
   ============================================================ */
(function () {
  'use strict';
  if (window.__chemQuizWidgetLoaded) return;
  window.__chemQuizWidgetLoaded = true;

  var script = document.currentScript;
  var root = window.__chemRoot || '';
  if (!root && script && script.src) {
    root = script.src.replace(/\/assets\/quiz-widget\.js(?:\?.*)?$/, '');
  }
  if (!root) {
    var tags = document.getElementsByTagName('script');
    for (var i = 0; i < tags.length; i++) {
      if (tags[i].src && /\/assets\/quiz-widget\.js(?:\?|$)/.test(tags[i].src)) {
        root = tags[i].src.replace(/\/assets\/quiz-widget\.js(?:\?.*)?$/, '');
        break;
      }
    }
  }
  if (!root) return;

  var linkId = 'chem-quiz-style';
  if (!document.getElementById(linkId)) {
    var link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = root + '/assets/quiz.css';
    document.head.appendChild(link);
  }

  function pageSource() {
    var pathname = location.pathname;
    try { pathname = decodeURIComponent(pathname); } catch (e) { /* 保留原值 */ }
    var rootPath = root;
    try { rootPath = new URL(root, location.href).pathname; } catch (e) { /* file 协议下保持原值 */ }
    rootPath = rootPath.replace(/\/+$/, '');
    var src = '';
    if (pathname.indexOf(rootPath + '/') === 0) {
      src = pathname.slice(rootPath.length + 1);
    } else {
      src = pathname.split('/').pop() || 'index.html';
    }
    if (!src || /\/$/.test(src)) src += 'index.html';
    return src;
  }

  // Accumulate foreground reading time across visits to the same lesson.
  var page = pageSource();
  if (/^(elements|compounds|concepts|topics)\//.test(page) && !/\/index\.html$/.test(page)) {
    trackReading(page);
  }

  function trackReading(path) {
    var key = 'chem-reading-ms-v1:' + path;
    var target = 5 * 60 * 1000;
    var elapsed = 0;
    var start = null;
    var timer;
    var finished = false;
    var away = false;

    function tick() {
      if (finished) return;
      clearTimeout(timer);
      var now = performance.now();
      var delta = start === null ? 0 : now - start;
      start = null;
      try {
        var saved = Number(localStorage.getItem(key));
        if (saved > elapsed && saved < target) elapsed = saved;
        elapsed += delta;
        if (elapsed >= target) {
          var listKey = 'chem-recent-pages-v2';
          var recent = JSON.parse(localStorage.getItem(listKey) || '[]');
          if (!Array.isArray(recent)) recent = [];
          recent = recent.filter(function (item) { return item !== path; });
          localStorage.setItem(listKey, JSON.stringify([path].concat(recent).slice(0, 60)));
          localStorage.removeItem(key);
          finished = true;
          return;
        }
        if (delta > 0) localStorage.setItem(key, String(elapsed));
      } catch (e) { return; }
      if (!away && !document.hidden && document.hasFocus()) {
        start = now;
        timer = setTimeout(tick, Math.min(10000, target - elapsed));
      }
    }

    document.addEventListener('visibilitychange', tick);
    window.addEventListener('focus', tick);
    window.addEventListener('blur', tick);
    window.addEventListener('pagehide', function () { away = true; tick(); });
    window.addEventListener('pageshow', function () { away = false; tick(); });
    tick();
  }

  function wrongCount() {
    try {
      var raw = localStorage.getItem('chem-quiz-wrong-v1');
      if (!raw) return 0;
      var data = JSON.parse(raw);
      if (Array.isArray(data)) return data.length;
      if (data && data.items) return Object.keys(data.items).length;
    } catch (e) { /* 隐私模式下忽略 */ }
    return 0;
  }

  function init() {
    var src = pageSource();
    if (/^(quiz|bank)(\/|$)/.test(src)) return;

    var test = document.createElement('a');
    test.className = 'chem-quiz-fab';
    test.href = root + '/quiz/index.html?src=' + encodeURIComponent(src) +
      '&title=' + encodeURIComponent(document.title);
    test.setAttribute('aria-label', '进入随堂测试');
    test.title = '基于本页内容随机抽取 10 道选择题';
    test.textContent = '随堂测试';
    if (/^(elements|compounds|concepts|topics)\//.test(src) && !/\/index\.html$/.test(src)) {
      document.body.appendChild(test);
    }

    var wrong = null;

    function refreshWrong() {
      var count = wrongCount();
      if (count <= 0) {
        if (wrong) {
          wrong.parentNode.removeChild(wrong);
          wrong = null;
        }
        return;
      }
      if (!wrong) {
        wrong = document.createElement('a');
        wrong.className = 'chem-wrong-fab';
        wrong.href = root + '/quiz/wrong.html';
        document.body.appendChild(wrong);
      }
      wrong.innerHTML = '错题库 <b>' + count + '</b>';
      wrong.setAttribute('aria-label', '错题库，共 ' + count + ' 题');
    }

    refreshWrong();
    window.addEventListener('chem-quiz-wrong-change', refreshWrong);
    window.addEventListener('storage', function (e) {
      if (e.key === 'chem-quiz-wrong-v1') refreshWrong();
    });
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
