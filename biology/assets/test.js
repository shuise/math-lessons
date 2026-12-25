/* 测试页：25 题 / 15 分钟 / 整卷提交 */
(function () {
  var app = window.BioApp;
  var QUESTIONS = app.questions;
  var COUNT = 25;
  var TIME_LIMIT = 15 * 60;
  var LETTERS = 'ABCD';

  var elQuestions = document.getElementById('questions');
  var elAnswered = document.getElementById('answered');
  var elBar = document.getElementById('bar');
  var elTimer = document.getElementById('timer');
  var elOrigin = document.getElementById('origin');
  var elResult = document.getElementById('result');
  var submitBar = document.getElementById('submitBar');
  var btnSubmit = document.getElementById('btnSubmit');

  var exam = [];
  var picked = [];
  var submitted = false;
  var remaining = TIME_LIMIT;
  var timerId = null;
  var startAt = Date.now();

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- 抽题：优先已掌握卡片对应的知识点 ---------- */
  function pickQuestions() {
    var scope = app.scope();
    var pool = QUESTIONS.filter(function (q) { return !scope || q.module === scope; });
    var known = app.masteredMap();
    var last = [];
    try { last = JSON.parse(sessionStorage.getItem('bio-test-last-v2') || '[]'); } catch (e) {}
    if (!Array.isArray(last)) last = [];
    function hit(q) { return q.cards.some(function (id) { return known[id]; }); }
    var chosen = [], used = new Set(), statements = new Set();
    var ordered = shuffle(pool).sort(function (a, b) {
      return Number(hit(b)) - Number(hit(a));
    });
    // 先选未做过且不重复使用同一判断的题，小模块题量不足时再放宽。
    [0, 1, 2].forEach(function (pass) {
      ordered.some(function (q) {
        if (chosen.length === COUNT) return true;
        if (chosen.indexOf(q) >= 0 || (pass < 2 && last.indexOf(q.id) >= 0)) return false;
        if (q.variant && used.has(q.variant)) return false;
        if (q.kind === '辨析' && !pass && q.options.some(function (o) { return statements.has(o); })) return false;
        chosen.push(q);
        if (q.variant) used.add(q.variant);
        if (q.kind === '辨析') q.options.forEach(function (o) { statements.add(o); });
        return false;
      });
    });
    chosen = shuffle(chosen);
    var matched = chosen.filter(hit).length;
    elOrigin.textContent = (scope || '全部模块') + ' · ' +
      (matched ? matched + ' 题涉及已掌握卡片' : '随机抽题');
    try {
      sessionStorage.setItem('bio-test-last-v2', JSON.stringify(chosen.map(function (q) { return q.id; })));
    } catch (e) {}
    return chosen;
  }

  /* ---------- 渲染 ---------- */
  function renderExam() {
    elQuestions.innerHTML = exam.map(function (q, qi) {
      var opts = q.options.map(function (text, oi) {
        return '<button type="button" class="opt" data-q="' + qi + '" data-o="' + oi + '">' +
          '<span class="letter">' + LETTERS[oi] + '</span>' + app.esc(text) + '</button>';
      }).join('');
      return '<article class="question" data-qi="' + qi + '">' +
        '<div class="qno"><span>第 ' + (qi + 1) + ' 题</span>' +
        (q.type === 'multi' ? '<span class="badge multi">多选</span>' : '<span class="badge">单选</span>') +
        '<span>' + app.esc(q.kpt) + '</span></div>' +
        '<p class="stem">' + app.esc(q.stem) + '</p>' +
        '<div class="opts">' + opts + '</div>' +
        '<div class="verdict" hidden></div><div class="analysis" hidden></div>' +
        '</article>';
    }).join('');
  }

  function syncProgress() {
    var n = picked.filter(function (x) { return x.length; }).length;
    elAnswered.textContent = n;
    elBar.style.width = (n / COUNT * 100) + '%';
  }

  elQuestions.addEventListener('click', function (e) {
    var btn = e.target.closest('.opt');
    if (!btn || submitted) return;
    if (Date.now() - startAt >= TIME_LIMIT * 1000) { tick(); return; }
    var qi = +btn.getAttribute('data-q');
    var oi = +btn.getAttribute('data-o');
    var q = exam[qi];
    var cur = picked[qi].slice();

    if (q.type === 'multi') {
      var at = cur.indexOf(oi);
      if (at >= 0) cur.splice(at, 1); else cur.push(oi);
    } else {
      cur = cur.indexOf(oi) >= 0 ? [] : [oi];
    }
    picked[qi] = cur;

    var card = btn.closest('.question');
    card.querySelectorAll('.opt').forEach(function (o) {
      o.classList.toggle('on', cur.indexOf(+o.getAttribute('data-o')) >= 0);
    });
    syncProgress();
  });

  /* ---------- 计时 ---------- */
  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function tick() {
    remaining = Math.max(0, TIME_LIMIT - Math.floor((Date.now() - startAt) / 1000));
    elTimer.textContent = fmt(Math.max(remaining, 0));
    elTimer.classList.toggle('urgent', remaining <= 120);
    if (remaining <= 0) {
      clearInterval(timerId);
      submit(true);
    }
  }

  /* ---------- 判卷 ---------- */
  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    var x = a.slice().sort();
    var y = b.slice().sort();
    return x.every(function (v, i) { return v === y[i]; });
  }

  function submit(auto) {
    if (submitted) return;
    var unanswered = picked.filter(function (x) { return !x.length; }).length;
    if (!auto && unanswered && !window.confirm('还有 ' + unanswered + ' 题未作答，确定提交吗？')) return;

    submitted = true;
    clearInterval(timerId);
    submitBar.hidden = true;

    var correct = 0;
    exam.forEach(function (q, qi) {
      var ok = sameSet(picked[qi], q.answer);
      if (ok) correct += 1;

      var card = elQuestions.querySelector('.question[data-qi="' + qi + '"]');
      card.querySelectorAll('.opt').forEach(function (o) {
        var oi = +o.getAttribute('data-o');
        o.disabled = true;
        o.classList.remove('on');
        if (q.answer.indexOf(oi) >= 0) o.classList.add('right');
        if (picked[qi].indexOf(oi) >= 0 && q.answer.indexOf(oi) < 0) o.classList.add('wrong');
      });

      var verdict = card.querySelector('.verdict');
      verdict.hidden = false;
      verdict.className = 'verdict ' + (ok ? 'ok' : 'no');
      verdict.textContent = ok
        ? '回答正确'
        : (picked[qi].length ? '回答错误' : '未作答') +
          ' · 正确答案 ' + q.answer.map(function (i) { return LETTERS[i]; }).join('、');

      var analysis = card.querySelector('.analysis');
      analysis.hidden = false;
      analysis.innerHTML = '<b>答案与解析</b>' + q.explain.split('\n').map(function (line) {
        return '<p>' + app.esc(line) + '</p>';
      }).join('');
    });

    var score = correct * 4;
    var desc = score >= 90 ? '掌握得很好' : score >= 75 ? '整体不错，个别知识点还需巩固' :
      score >= 60 ? '刚过及格线，建议回到卡片再复习' : '基础还不牢，先回卡片把知识点过一遍';
    var used = Math.min(TIME_LIMIT - remaining, TIME_LIMIT);

    elResult.innerHTML = '<div class="result">' +
      '<div class="score">' + score + '<small> / 100</small></div>' +
      '<div class="desc">' + desc + '</div>' +
      '<div class="stat">答对 ' + correct + ' / ' + COUNT + ' 题 · 用时 ' + fmt(used) +
      (auto ? ' · 时间到自动提交' : '') + '</div>' +
      '<div class="result-actions"><button type="button" id="btnAgain">重新测试</button>' +
      '<a class="top-link" href="mastered.html">返回已掌握</a></div></div>';

    document.getElementById('btnAgain').addEventListener('click', function () {
      window.location.reload();
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  btnSubmit.addEventListener('click', function () { submit(false); });

  /* ---------- 启动 ---------- */
  exam = pickQuestions();
  picked = exam.map(function () { return []; });
  renderExam();
  syncProgress();
  elTimer.textContent = fmt(remaining);
  timerId = setInterval(tick, 1000);
})();
