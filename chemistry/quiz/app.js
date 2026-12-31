/* ============================================================
   随堂测试 / 错题库
   - 测试页：仅从当前课件抽题；综合卷优先使用已读课件和错题库，无匹配时从全题库随机抽取
   - 错题库：本地持久化，重新作答，确认掌握后移除
   ============================================================ */
(function () {
  'use strict';

  var BANK_URL = '../bank/questions.json';
  var WRONG_KEY = 'chem-quiz-wrong-v1';
  var LAST_KEY = 'chem-quiz-last-v1';
  var LETTERS = 'ABCDEF';
  var AREA_LABEL = {
    compound: '化合物',
    element: '元素',
    concept: '化学概念',
    topic: '化学专题'
  };

  var mode = document.body.getAttribute('data-mode') || 'test';
  var params = new URLSearchParams(location.search);
  if (mode === 'test' && (params.get('mode') === 'exam' || (!params.has('src') && !params.has('mode')))) mode = 'exam';
  var src = safeSrc(params.get('src'));
  var title = params.get('title') || '';

  var BYID = {};
  var ITEMS = [];
  var state = { answered: 0, correct: 0, total: 0 };

  function $(id) { return document.getElementById(id); }

  function safeSrc(value) {
    return /^[A-Za-z0-9_\-./]+\.html$/.test(value || '') && value.indexOf('..') < 0
      ? value : 'index.html';
  }

  function normSource(value) {
    return String(value || '').split('#')[0];
  }

  function areaOf(value) {
    if (value.indexOf('elements/') === 0) return 'element';
    if (value.indexOf('compounds/') === 0) return 'compound';
    if (value.indexOf('concepts/') === 0) return 'concept';
    if (value.indexOf('topics/') === 0) return 'topic';
    return null;
  }

  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = list[i];
      list[i] = list[j];
      list[j] = temp;
    }
    return list;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function letters(indexes) {
    return indexes.map(function (i) { return LETTERS[i]; }).join('、');
  }

  function kptText(q) {
    return q.kpt && q.kpt.length ? q.kpt.join(' · ') : AREA_LABEL[q.area] + ' · ' + q.tag;
  }

  /* 解析分段：课件依据、易错提醒加粗显示 */
  function explainHTML(text) {
    return String(text || '')
      .replace(/【依据】/g, '<b class="qz-note">依据</b>：')
      .replace(/【易错】/g, '<b class="qz-note">易错</b>：');
  }

  function fmtTime(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    function p(n) { return n < 10 ? '0' + n : String(n); }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
      ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  /* ---------- 本地错题库 ---------- */
  function readWrong() {
    try {
      var raw = localStorage.getItem(WRONG_KEY);
      if (!raw) return { v: 1, items: {} };
      var data = JSON.parse(raw);
      if (Array.isArray(data)) {
        var items = {};
        data.forEach(function (id) {
          items[id] = { wrongCount: 1, first: Date.now(), last: Date.now() };
        });
        return { v: 1, items: items };
      }
      if (data && typeof data === 'object' && data.items && typeof data.items === 'object') {
        return data;
      }
    } catch (e) { /* 忽略损坏数据 */ }
    return { v: 1, items: {} };
  }

  function writeWrong(data) {
    try { localStorage.setItem(WRONG_KEY, JSON.stringify(data)); } catch (e) { /* 隐私模式 */ }
    window.dispatchEvent(new CustomEvent('chem-quiz-wrong-change', {
      detail: { count: Object.keys(data.items).length }
    }));
  }

  function wrongCount() {
    return Object.keys(readWrong().items).length;
  }

  function addWrong(id) {
    var data = readWrong();
    var item = data.items[id] || { wrongCount: 0, first: Date.now() };
    item.wrongCount = (item.wrongCount || 0) + 1;
    item.last = Date.now();
    data.items[id] = item;
    writeWrong(data);
  }

  function removeWrong(id) {
    var data = readWrong();
    delete data.items[id];
    writeWrong(data);
  }

  // These comparison questions span several lessons despite having one source link.
  function belongsToLesson(q) {
    return q.tag !== '元素性质递变' && q.tag !== '化学式与名称';
  }

  function stemKey(q) {
    return q.stem.replace(/<[^>]*>/g, '').trim();
  }

  function readLast() {
    try {
      var data = JSON.parse(sessionStorage.getItem(LAST_KEY) || '{}');
      return data && typeof data === 'object' ? data : {};
    } catch (e) { return {}; }
  }

  function saveLast(map) {
    try { sessionStorage.setItem(LAST_KEY, JSON.stringify(map)); } catch (e) { /* 忽略 */ }
  }

  function pickTest(data) {
    const lastMap = readLast();
    const last = new Set(Array.isArray(lastMap[src]) ? lastMap[src] : []);
    const pool = shuffle(data.questions.filter(q =>
      normSource(q.source) === src && belongsToLesson(q)));
    pool.sort((a, b) => Number(last.has(a.id)) - Number(last.has(b.id)));
    const seen = new Set();
    const items = [];
    for (const q of pool) {
      const key = stemKey(q);
      if (seen.has(key)) continue;
      seen.add(key);
      items.push(q);
      if (items.length === 10) break;
    }
    lastMap[src] = items.map(q => q.id);
    saveLast(lastMap);
    return items;
  }

  function cardHTML(q, no, wrongInfo) {
    var meta = wrongInfo
      ? '<span class="qz-wrongmeta">错 ' + (wrongInfo.wrongCount || 1) + ' 次 · ' +
        fmtTime(wrongInfo.last) + '</span>'
      : '';
    var learn = mode === 'wrong'
      ? '<button type="button" class="qz-btn learn" data-act="remove">我确定已学会</button>'
      : '';
    var submit = mode === 'wrong' && q.type === 'multi'
      ? '<button type="button" class="qz-btn primary" data-act="submit">提交</button>'
      : '';
    var opts = q.options.map(function (option, i) {
      return '<button type="button" class="qz-opt" data-i="' + i + '">' +
        '<b>' + LETTERS[i] + '</b><span>' + option + '</span></button>';
    }).join('');
    return '<article class="qz-card" data-id="' + q.id + '" data-type="' + q.type + '">' +
      '<div class="qz-head">' +
      '<span class="qz-no">' + (no < 10 ? '0' + no : no) + '</span>' +
      '<span class="qz-tag">' + kptText(q) + '</span>' +
      '<span class="qz-type ' + (q.type === 'multi' ? 'multi' : '') + '">' +
      (q.type === 'multi' ? '多选' : '单选') + '</span>' + meta + '</div>' +
      '<p class="qz-stem">' + q.stem + '</p>' +
      '<div class="qz-opts">' + opts + '</div>' +
      '<div class="qz-actions">' +
      '<span class="qz-verdict"></span>' + submit +
      (mode !== 'wrong' ? '' : '<button type="button" class="qz-btn" data-act="hint">思路提示</button>') + learn + '</div>' +
      '<div class="qz-hint" hidden><b>思路提示</b>' + q.hint + '</div>' +
      '<div class="qz-analysis" hidden></div>' +
      '</article>';
  }

  function missingCardHTML(id, info, no) {
    return '<article class="qz-card" data-id="' + id + '">' +
      '<div class="qz-head"><span class="qz-no">' + (no < 10 ? '0' + no : no) + '</span>' +
      '<span class="qz-tag">题目已失效</span>' +
      '<span class="qz-wrongmeta">错 ' + (info.wrongCount || 1) + ' 次 · ' +
      fmtTime(info.last) + '</span></div>' +
      '<p class="qz-stem">该题在当前题库中已不存在，可以直接移出错题库。</p>' +
      '<div class="qz-actions"><button type="button" class="qz-btn learn" data-act="remove">' +
      '我确定已学会</button></div></article>';
  }

  function setVerdict(el, text, cls) {
    if (!el) return;
    el.textContent = text;
    el.className = 'qz-verdict' + (cls ? ' ' + cls : '');
  }

  function selectedIndexes(card) {
    var picked = [];
    card.querySelectorAll('.qz-opt.is-on').forEach(function (opt) {
      picked.push(parseInt(opt.getAttribute('data-i'), 10));
    });
    return picked.sort(function (a, b) { return a - b; });
  }

  /* 试卷仅记录选择，错题库保留单题练习 */
  function chooseOption(opt) {
    var card = opt.closest('.qz-card');
    if (!card || opt.disabled || card.getAttribute('data-locked') === '1') return;
    if (card.getAttribute('data-type') === 'multi') {
      opt.classList.toggle('is-on');
      return;
    }
    var wasOn = opt.classList.contains('is-on');
    card.querySelectorAll('.qz-opt').forEach(function (item) { item.classList.remove('is-on'); });
    if (!wasOn) opt.classList.add('is-on');
    if (mode === 'wrong') judgeCard(card);
  }

  function judgeCard(card) {
    if (card.getAttribute('data-locked') === '1') return;
    var q = BYID[card.getAttribute('data-id')];
    if (!q) return;

    var selected = selectedIndexes(card);
    var verdict = card.querySelector('.qz-verdict');
    if (!selected.length && mode === 'wrong') {
      if (q.type === 'multi') setVerdict(verdict, '请先选择答案', '');
      return;
    }

    var answer = q.answer.slice().sort(function (a, b) { return a - b; });
    var missing = answer.filter(function (i) { return selected.indexOf(i) < 0; });
    var extra = selected.filter(function (i) { return answer.indexOf(i) < 0; });
    var correct = !missing.length && !extra.length;

    card.setAttribute('data-locked', '1');
    card.querySelectorAll('.qz-opt').forEach(function (opt) {
      var i = parseInt(opt.getAttribute('data-i'), 10);
      opt.classList.remove('is-on');
      if (answer.indexOf(i) >= 0) opt.classList.add('is-ok');
      if (selected.indexOf(i) >= 0 && answer.indexOf(i) < 0) opt.classList.add('is-bad');
      opt.disabled = true;
    });
    var submitBtn = card.querySelector('[data-act="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    var analysis = card.querySelector('.qz-analysis');
    if (correct) {
      setVerdict(verdict, mode === 'wrong' ? '回答正确，确认掌握后可移出错题库' : '回答正确', 'good');
      analysis.innerHTML = '<b>解析</b>' + explainHTML(q.explain);
    } else {
      var kind = extra.length && missing.length ? '错选且漏选'
        : (extra.length ? '多选了错误选项' : '漏选了正确选项');
      if (q.type === 'single') kind = '选择错误';
      setVerdict(verdict, selected.length ? '回答错误 · ' + kind : '未作答 · 0 分', 'bad');
      analysis.innerHTML = '<b>错误分析</b>' +
        '<span class="qz-pick">' + (selected.length ? '你选择了 ' + letters(selected) : '未作答') +
        '；正确答案是 ' + letters(answer) + '。</span>' +
        '<span class="qz-exp">' + explainHTML(q.explain) + '</span>';
      analysis.classList.add('is-badbox');
      if (selected.length) addWrong(q.id);
    }
    if (q.source) {
      analysis.innerHTML += '<a href="../' + q.source + '" target="_blank" rel="noopener">' +
        '查看课件原文 →</a>';
    }
    analysis.hidden = false;

    if (mode === 'wrong') updateWrongSummary();
    else if (correct) state.correct += 1;
  }

  function learnCard(card) {
    removeWrong(card.getAttribute('data-id'));
    card.classList.add('is-gone');
    setTimeout(function () {
      if (card.parentNode) card.parentNode.removeChild(card);
      updateWrongSummary();
    }, 180);
  }

  /* ---------- 测试页 ---------- */
  function initTest(data) {
    ITEMS = pickTest(data);
    if (!ITEMS.length) {
      showEmpty('请从具体课件进入随堂测试。');
      return;
    }
    $('qzSub').innerHTML = '来源：<b>' + esc(title || src) + '</b> · 仅考查本课内容，共 ' +
      ITEMS.length + ' 题。交卷前可修改答案，整卷提交后统一判分。';

    var back = $('qzBack');
    if (back) back.href = '../' + src;
    var back2 = $('qzBack2');
    if (back2) back2.href = '../' + src;

    renderPaper();
  }

  /* ---------- 错题库页 ---------- */
  function updateWrongSummary() {
    var count = wrongCount();
    var sub = $('qzSub');
    if (sub) {
      sub.textContent = count
        ? '共 ' + count + ' 道错题 · 重新作答，确认掌握后点击「我确定已学会」移出。'
        : '暂无错题，完成随堂测试后会自动收集。';
    }
    var empty = $('qzEmpty');
    if (empty) empty.hidden = count > 0;
  }

  function initWrong(data) {
    var store = readWrong();
    var entries = Object.keys(store.items).map(function (id) {
      return { id: id, info: store.items[id] || {}, q: BYID[id] };
    }).sort(function (a, b) {
      return (b.info.last || 0) - (a.info.last || 0);
    });

    var list = $('qzList');
    if (!entries.length) {
      list.innerHTML = '';
      updateWrongSummary();
      return;
    }
    list.innerHTML = entries.map(function (entry, i) {
      return entry.q ? cardHTML(entry.q, i + 1, entry.info)
        : missingCardHTML(entry.id, entry.info, i + 1);
    }).join('');
    updateWrongSummary();
  }

  /* ---------- 公共 ---------- */
  function showError(err) {
    var box = $('qzError');
    var text = $('qzErrorText');
    if (text) {
      text.textContent = '无法读取题库：' + (err && err.message ? err.message : '未知错误') +
        '。请通过本地服务器打开本站，并确认 chemistry/bank/questions.json 存在。';
    }
    if (box) box.hidden = false;
    var sub = $('qzSub');
    if (sub) sub.textContent = '题库加载失败。';
    var list = $('qzList');
    if (list) list.innerHTML = '';
  }

  function showEmpty(message) {
    document.querySelector('.quiz-progress').hidden = true;
    $('qzSub').textContent = message;
    if (mode === 'exam') document.querySelector('.quiz-eyebrow').textContent = '综合测试';
  }

  async function loadBank() {
    async function read(url) {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }
    const [data, extra] = await Promise.all([read(BANK_URL), read('../bank/lesson-extra.json')]);
    if (!data || !Array.isArray(data.questions)) throw new Error('题库格式异常');
    for (const [source, key, tag, stem, options, index, explain] of extra) {
      const id = 'lesson-' + source.replace(/\.html$/, '').replace('/', '-') + '-' + key;
      data.questions.push({ id, source, area: areaOf(source), tag, stem, options,
        type: 'single', answer: [index], explain, hint: '请回顾本课的基本信息和“' + tag + '”知识点。' });
    }
    data.questions.forEach(q => { BYID[q.id] = q; });
    return data;
  }

  var list = $('qzList');

  function readHistory(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  }

  function pickExam(questions) {
    const recent = readHistory('chem-recent-pages-v2', []);
    const pages = new Set(Array.isArray(recent) ? recent : []);
    const mistakes = readWrong().items;
    const wrong = [];
    const studied = [];
    const pool = shuffle(questions.slice());
    for (const q of pool) {
      if (mistakes[q.id]) wrong.push(q);
      else if (pages.has(normSource(q.source)) && belongsToLesson(q)) studied.push(q);
    }
    const priority = q => mistakes[q.id].wrongCount || 1;
    wrong.sort((a, b) => priority(b) - priority(a));
    const picked = [];
    const seen = new Set();
    function take(pool, limit) {
      for (const q of pool) {
        if (picked.length >= limit) break;
        const key = stemKey(q);
        if (seen.has(key)) continue;
        seen.add(key);
        picked.push(q);
      }
    }
    take(wrong, 8);
    take(studied, 20);
    take(wrong, 20);
    const randomPaper = picked.length === 0;
    if (randomPaper) take(pool, 20);
    const errors = picked.filter(q => mistakes[q.id]).length;
    document.querySelector('.quiz-eyebrow').textContent = '综合测试 · ' + picked.length + ' 题';
    const sourceLabel = randomPaper
      ? '本次从全题库随机抽取 ' + picked.length + ' 题。'
      : '错题复测 ' + errors + ' 题 · 已读满 5 分钟的课件 ' +
        (picked.length - errors) + ' 题。';
    $('qzSub').textContent = sourceLabel + (picked.length < 20
        ? '符合条件的题目不足 20 道，按实际题量折算为百分制。' : '每题 5 分。') +
      '多选须全部选对。交卷前可修改答案。';
    return shuffle(picked);
  }

  function updateExam() {
    state.answered = ITEMS.length -
      Array.from(list.children).filter(card => !card.querySelector('.is-on')).length;
    $('qzAnswered').textContent = state.answered;
    $('qzBar').style.width = state.answered / ITEMS.length * 100 + '%';
    $('examMissing').hidden = state.answered === ITEMS.length;
  }

  function initExam(data) {
    ITEMS = pickExam(data.questions);
    if (!ITEMS.length) {
      showEmpty('题库中暂无可用题目。');
      return;
    }
    renderPaper();
  }

  function renderPaper() {
    $('qzTotal').textContent = ITEMS.length;
    list.innerHTML = ITEMS.map((q, i) => cardHTML(q, i + 1)).join('');
    const submit = $('examSubmit');
    const cards = Array.from(list.children);
    const missing = $('examMissing');
    missing.onclick = function () {
      const first = cards.find(card => !card.querySelector('.is-on'));
      if (first) first.scrollIntoView({ block: 'center' });
    };
    submit.disabled = false;
    updateExam();
    submit.onclick = function () {
      const skipped = cards.length - state.answered;
      if (skipped && !window.confirm('还有 ' + skipped + ' 道题未答，将按 0 分计。确认交卷吗？')) {
        missing.click();
        return;
      }
      submit.disabled = true;
      missing.hidden = true;
      cards.forEach(judgeCard);
      const score = Math.round(state.correct / cards.length * 100) + ' / 100 分';
      const stats = '答对 ' + state.correct + ' 题 · 答错 ' + (state.answered - state.correct) +
        ' 题 · 未答 ' + skipped + ' 题';
      $('qzDone').querySelector('h2').textContent = score;
      $('qzDoneText').textContent = stats;
      $('resultScore').textContent = score;
      $('resultStats').textContent = stats;
      const result = $('examResult');
      if (typeof result.showModal === 'function') result.showModal();
      else window.alert('判卷结果：' + score + '\n' + stats);
      $('qzDone').hidden = false;
      $('qzAgain').onclick = () => location.reload();
      const filterLabel = skipped ? '错题与未答' : '只看错题';
      submit.textContent = filterLabel;
      submit.disabled = state.correct === cards.length;
      submit.onclick = function () {
        const onlyWrong = submit.textContent === filterLabel;
        cards.forEach(card => { card.hidden = onlyWrong && !card.querySelector('.is-badbox'); });
        submit.textContent = onlyWrong ? '查看全部' : filterLabel;
        window.scrollTo(0, 0);
      };
      window.scrollTo(0, 0);
    };
  }

  if (mode === 'exam') {
    document.title = '学习成果校验 · 化学基础知识';
    $("qzTotal").textContent = 20;
    document.querySelector('.quiz-title').textContent = '学习成果校验';
    document.querySelector('.quiz-eyebrow').textContent = '综合测试 · 20 题';
    $('qzSub').textContent = '正在根据本浏览器的学习记录组卷…';
    $('qzBack').textContent = '← 返回首页';
    $('qzBack2').textContent = '返回首页';
  }

  if (list) {
    list.addEventListener('click', function (e) {
      var opt = e.target.closest('.qz-opt');
      if (opt && !opt.disabled) {
        chooseOption(opt);
        if (mode !== 'wrong') updateExam();
        return;
      }
      var action = e.target.closest('[data-act]');
      if (!action) return;
      var card = action.closest('.qz-card');
      if (!card) return;
      var act = action.getAttribute('data-act');
      if (act === 'submit') judgeCard(card);
      else if (act === 'hint') {
        var box = card.querySelector('.qz-hint');
        if (box) box.hidden = !box.hidden;
      } else if (act === 'remove') {
        learnCard(card);
      }
    });
  }

  loadBank().then(function (data) {
    if (mode === 'test') initTest(data);
    else if (mode === 'exam') initExam(data);
    else initWrong(data);
  }).catch(showError);
})();
