// 线性代数极简黑白学习手册主引擎（增强版）：
// 三级大框折叠目录、计划书圆圈划除、总/章进度条、极简关键词快搜 (Ctrl+K / /)、
// 上次阅读一键续读、标星难题收藏、错题本持久化与就地重刷、护眼夜间模式、桌面快捷键、
// 可折叠具体计算方法与点阵草稿纸演算、公式级一键挖空练习与移动端单手底栏/PWA
(function () {
  const BOOK = window.LA_BOOK;
  const FMT = window.LA_FMT;

  const STORAGE_DONE = 'linalg_book_done_v1';
  const STORAGE_SIDEBAR = 'linalg_book_sidebar_hidden_v1';
  const STORAGE_THEME = 'linalg_book_theme_v1';
  const STORAGE_BOOKMARKS = 'linalg_book_bookmarks_v1';
  const STORAGE_WRONG = 'linalg_book_wrong_v1';
  const STORAGE_QUIZ = 'linalg_book_quiz_v1';
  const STORAGE_LAST = 'linalg_book_last_v1';

  const state = {
    route: 'home',
    topicId: null,
    doneSet: new Set(),
    bookmarkSet: new Set(),
    wrongMap: Object.create(null),   // key: `${topicId}::${qi}` -> { topicId, qi, ts }
    quizAnsMap: Object.create(null), // key: `${topicId}::${qi}` -> chosenIdx
    lastRead: null,                  // { topicId, ts }
    theme: 'light',
    openChapters: new Set(['ch1']),
    openSections: new Set(['s1-1']),
    sidebarHidden: false,
    globalCloze: false,
    // 统一学习清单面板：null 表示关闭，或 'reviewed' | 'bookmarks' | 'wrong' | 'sprint'
    drawerTab: null,
    homeHubTab: null,
    revOpenCh: new Set(),
    revOpenSec: new Set(),
    installPromptEvent: null,
    // 快搜状态
    searchOpen: false,
    searchQuery: '',
    searchResults: [],
    searchSelectedIdx: 0,
    // 矩阵分步演算器状态
    labOpen: false,
    labMode: 'rref',
    // 公式放大镜状态
    formulaOpen: false,
    formulaZoom: 1.3,
    // 随机综合刷题状态
    sprintScope: 'all',
    sprintCount: 5,
    sprintItems: []
  };

  let searchIndex = [];

  function isDrawerViewport() {
    return window.innerWidth <= 1023;
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]');
      if (Array.isArray(raw)) raw.forEach(id => { if (BOOK.topicMap[id]) state.doneSet.add(id); });
    } catch (e) {}
    try {
      const bm = JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || '[]');
      if (Array.isArray(bm)) bm.forEach(id => { if (BOOK.topicMap[id]) state.bookmarkSet.add(id); });
    } catch (e) {}
    try {
      const wm = JSON.parse(localStorage.getItem(STORAGE_WRONG) || '{}');
      if (wm && typeof wm === 'object') {
        for (const k of Object.keys(wm)) {
          const rec = wm[k];
          if (rec && BOOK.topicMap[rec.topicId] && BOOK.topicMap[rec.topicId].quizzes[rec.qi]) {
            state.wrongMap[k] = rec;
          }
        }
      }
    } catch (e) {}
    try {
      const qa = JSON.parse(localStorage.getItem(STORAGE_QUIZ) || '{}');
      if (qa && typeof qa === 'object') Object.assign(state.quizAnsMap, qa);
    } catch (e) {}
    try {
      const lr = JSON.parse(localStorage.getItem(STORAGE_LAST) || 'null');
      if (lr && lr.topicId && BOOK.topicMap[lr.topicId]) state.lastRead = lr;
    } catch (e) {}
    try {
      state.theme = localStorage.getItem(STORAGE_THEME) === 'dark' ? 'dark' : 'light';
    } catch (e) {}
    try {
      const saved = localStorage.getItem(STORAGE_SIDEBAR);
      if (isDrawerViewport()) {
        state.sidebarHidden = true;
      } else {
        state.sidebarHidden = saved === '1';
      }
    } catch (e) {
      state.sidebarHidden = isDrawerViewport();
    }
  }

  function saveDone() {
    try { localStorage.setItem(STORAGE_DONE, JSON.stringify(Array.from(state.doneSet))); } catch (e) {}
  }
  function saveBookmarks() {
    try { localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(Array.from(state.bookmarkSet))); } catch (e) {}
  }
  function saveWrong() {
    try { localStorage.setItem(STORAGE_WRONG, JSON.stringify(state.wrongMap)); } catch (e) {}
  }
  function saveQuizAns() {
    try { localStorage.setItem(STORAGE_QUIZ, JSON.stringify(state.quizAnsMap)); } catch (e) {}
  }
  function saveLastRead(topicId) {
    state.lastRead = { topicId, ts: Date.now() };
    try { localStorage.setItem(STORAGE_LAST, JSON.stringify(state.lastRead)); } catch (e) {}
  }

  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = isDark ? '☀' : '☾';
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', isDark ? '#1c1e22' : '#ffffff');
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(STORAGE_THEME, state.theme); } catch (e) {}
    applyTheme();
    showToast(state.theme === 'dark' ? '已切换至护眼墨黑夜间模式' : '已切换至清爽纸面浅色模式');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function formatRelativeTime(ts) {
    if (!ts) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return '刚刚';
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return `${mins} 分钟前`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} 小时前`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} 天前`;
    return '较早之前';
  }

  function applySidebarVisibility() {
    const ws = document.getElementById('workspace');
    const txt = document.getElementById('sidebar-toggle-text');
    if (!ws) return;
    ws.classList.toggle('sidebar-hidden', state.sidebarHidden);
    if (txt) txt.textContent = state.sidebarHidden ? '展开目录' : '隐藏目录';
  }

  function getChapterTopicIds(ch) {
    const ids = [];
    for (const sec of ch.sections) {
      if (sec.isLeaf) ids.push(sec.topic.id);
      else for (const t of sec.topics) ids.push(t.id);
    }
    return ids;
  }

  function countChapterProgress(ch) {
    const ids = getChapterTopicIds(ch);
    let done = 0;
    for (const id of ids) if (state.doneSet.has(id)) done++;
    return { done, total: ids.length };
  }

  function getWrongKeys() {
    return Object.keys(state.wrongMap).sort((a, b) => (state.wrongMap[b].ts || 0) - (state.wrongMap[a].ts || 0));
  }

  function toggleDone(topicId) {
    if (state.doneSet.has(topicId)) state.doneSet.delete(topicId);
    else state.doneSet.add(topicId);
    saveDone();
    refreshAllProgressUI();
  }

  function toggleBookmark(topicId) {
    if (!BOOK.topicMap[topicId]) return;
    const adding = !state.bookmarkSet.has(topicId);
    if (adding) state.bookmarkSet.add(topicId);
    else state.bookmarkSet.delete(topicId);
    saveBookmarks();
    refreshAllProgressUI();
    showToast(adding ? '★ 已收藏到薄弱难题清单' : '已取消收藏');
  }

  function removeWrongItem(key, silent) {
    if (state.wrongMap[key]) {
      delete state.wrongMap[key];
      saveWrong();
      refreshAllProgressUI();
      if (!silent) showToast('✓ 已从错题本移出');
    }
  }

  function markChapterBatch(chId, markDone) {
    const ch = BOOK.chapters.find(c => c.id === chId);
    if (!ch) return;
    const ids = getChapterTopicIds(ch);
    for (const id of ids) {
      if (markDone) state.doneSet.add(id);
      else state.doneSet.delete(id);
    }
    saveDone();
    refreshAllProgressUI();
    const plainTitle = ch.title.replace(/\$/g, '');
    showToast(markDone
      ? `已一键标注「${plainTitle}」全部 ${ids.length} 个知识点复习完成`
      : `已取消「${plainTitle}」的全部复习标注`);
  }

  function refreshAllProgressUI() {
    renderSidebar();
    renderStudyDrawer();

    if (state.route === 'home') {
      const wrap = document.getElementById('content-wrap');
      if (wrap) renderHome(wrap, false);
    } else if (state.route === 'topic' && state.topicId) {
      const pageDoneBtn = document.getElementById('btn-page-done');
      if (pageDoneBtn) {
        const nowDone = state.doneSet.has(state.topicId);
        pageDoneBtn.textContent = nowDone ? '✓ 已完成复习' : '○ 标记复习完成';
        pageDoneBtn.classList.toggle('active-ink', nowDone);
      }
      const starBtn = document.getElementById('btn-page-star');
      if (starBtn) {
        const starred = state.bookmarkSet.has(state.topicId);
        starBtn.textContent = starred ? '★ 已收藏' : '☆ 收藏';
        starBtn.classList.toggle('active-ink', starred);
      }
      syncMobileBottomBar();
    }
  }

  // ==================== 统一学习面板（已复习 / 收藏难题 / 错题本） ====================
  function buildReviewedTreeHtml(prefix) {
    const groups = [];
    for (const ch of BOOK.chapters) {
      const secItems = [];
      let chDoneCount = 0;
      for (const sec of ch.sections) {
        if (sec.isLeaf) {
          if (state.doneSet.has(sec.topic.id)) {
            chDoneCount++;
            secItems.push({ sec, topics: [sec.topic], isLeaf: true });
          }
        } else {
          const doneTopics = sec.topics.filter(t => state.doneSet.has(t.id));
          if (doneTopics.length) {
            chDoneCount += doneTopics.length;
            secItems.push({ sec, topics: doneTopics, isLeaf: false });
          }
        }
      }
      if (chDoneCount > 0) groups.push({ ch, chDoneCount, secItems });
    }

    if (!groups.length) {
      return `<div class="reviewed-empty">还没有已复习的知识点～<br/>点击目录方框右侧的小圆圈 ○ 即可打勾划掉并收纳到这里！</div>`;
    }

    let html = '';
    for (const g of groups) {
      const chKey = `${prefix}:${g.ch.id}`;
      const chOpen = state.revOpenCh.has(chKey);
      html += `<div class="rev-ch-group">
        <button class="rev-ch-btn" type="button" data-rev-ch="${chKey}">
          <span>${chOpen ? '▾' : '▸'} ${FMT.renderTitle(g.ch.title)}</span>
          <span class="tree-count-pill">已复习 ${g.chDoneCount}</span>
        </button>`;
      if (chOpen) {
        for (const item of g.secItems) {
          if (item.isLeaf) {
            const t = item.topics[0];
            html += `<div class="rev-sec-group">
              <div class="rev-topic-item" data-hub-nav="${t.id}">
                <span>✓ ${FMT.renderTitle((t.num ? t.num + ' ' : '') + t.title)}</span>
                <button class="ch-batch-btn" type="button" data-rev-uncheck="${t.id}" title="取消复习标注">取消</button>
              </div>
            </div>`;
          } else {
            const secKey = `${prefix}:${item.sec.id}`;
            const secOpen = state.revOpenSec.has(secKey);
            html += `<div class="rev-sec-group">
              <button class="rev-sec-btn" type="button" data-rev-sec="${secKey}">
                <span>${secOpen ? '▾' : '▸'} ${FMT.escapeHtml(item.sec.num)} ${FMT.renderTitle(item.sec.title)}</span>
                <span class="tree-count-pill">${item.topics.length}</span>
              </button>`;
            if (secOpen) {
              html += `<div class="rev-topic-list">
                ${item.topics.map(t => `<div class="rev-topic-item" data-hub-nav="${t.id}">
                  <span>✓ ${FMT.escapeHtml(t.num)} ${FMT.renderTitle(t.title)}</span>
                  <button class="ch-batch-btn" type="button" data-rev-uncheck="${t.id}" title="取消复习标注">取消</button>
                </div>`).join('')}
              </div>`;
            }
            html += `</div>`;
          }
        }
      }
      html += `</div>`;
    }
    return html;
  }

  function buildBookmarksHtml() {
    const items = BOOK.topicOrder.filter(id => state.bookmarkSet.has(id)).map(id => BOOK.topicMap[id]);
    if (!items.length) {
      return `<div class="reviewed-empty">还没有收藏的薄弱难题～<br/>在任意知识点页右上角点「☆ 收藏」（或按快捷键 S），即可集中收纳到这里重点突破！</div>`;
    }
    return items.map(t => `<div class="rev-topic-item" data-hub-nav="${t.id}">
      <span>★ ${FMT.renderTitle((t.num ? t.num + ' ' : '') + t.title)} <span class="search-item-ch">· ${FMT.renderTitle(t.chapterTitle)}</span></span>
      <button class="ch-batch-btn" type="button" data-bm-remove="${t.id}" title="取消收藏">移出</button>
    </div>`).join('');
  }

  function buildWrongBookHtml() {
    const keys = getWrongKeys();
    if (!keys.length) {
      return `<div class="reviewed-empty">错题本目前空空如也！<br/>在各节自测题中答错的题目会自动收入这里，方便考前集中重刷。</div>`;
    }
    const letters = ['A', 'B', 'C', 'D'];
    return keys.map(key => {
      const rec = state.wrongMap[key];
      const t = BOOK.topicMap[rec.topicId];
      const q = t && t.quizzes[rec.qi];
      if (!t || !q) return '';
      return `<div class="wrong-card" data-wrong-key="${FMT.escapeHtml(key)}">
        <div class="wrong-card-head">
          <span class="wrong-card-src" data-hub-nav="${t.id}">${FMT.renderTitle((t.num ? t.num + ' ' : '') + t.title)} · 第 ${rec.qi + 1} 题 →</span>
          <div class="wrong-card-actions">
            <button class="ch-batch-btn" type="button" data-wrong-remove="${FMT.escapeHtml(key)}" title="已掌握，从错题本移出">✓ 已掌握</button>
          </div>
        </div>
        <div class="quiz-q" style="margin-bottom:4px;font-size:14px;">${FMT.renderText(q.q)}</div>
        ${q.formula ? `<div class="quiz-formula-box">${FMT.renderText(q.formula)}</div>` : ''}
        <div class="quiz-options">
          ${q.opts.map((opt, oi) => `<button class="quiz-opt" type="button" data-wq-key="${FMT.escapeHtml(key)}" data-wq-opt="${oi}">
            <span class="quiz-opt-letter">${letters[oi] || oi + 1}</span>
            <span class="quiz-opt-body">${FMT.renderText(opt)}</span>
          </button>`).join('')}
        </div>
        <div class="quiz-explain" data-wq-exp="${FMT.escapeHtml(key)}">
          <strong>解析：</strong>${FMT.renderText(q.exp)}
        </div>
      </div>`;
    }).join('');
  }

  // ==================== 随机综合刷题引擎 ====================
  function getTotalQuizCount(scope) {
    let n = 0;
    for (const ch of BOOK.chapters) {
      if (scope && scope !== 'all' && ch.id !== scope) continue;
      for (const id of getChapterTopicIds(ch)) {
        const t = BOOK.topicMap[id];
        if (t && t.quizzes) n += t.quizzes.length;
      }
    }
    return n;
  }

  function generateSprintQuiz() {
    const pool = [];
    for (const ch of BOOK.chapters) {
      if (state.sprintScope !== 'all' && ch.id !== state.sprintScope) continue;
      for (const id of getChapterTopicIds(ch)) {
        const t = BOOK.topicMap[id];
        if (t && t.quizzes) {
          t.quizzes.forEach((_, qi) => pool.push({ topicId: id, qi, chosen: null }));
        }
      }
    }
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    state.sprintItems = pool.slice(0, Math.min(state.sprintCount, pool.length));
  }

  function calcSprintScore() {
    let answered = 0, correct = 0;
    for (const it of state.sprintItems) {
      if (it.chosen !== null) {
        answered++;
        const q = BOOK.topicMap[it.topicId]?.quizzes[it.qi];
        if (q && it.chosen === q.ans) correct++;
      }
    }
    return { answered, correct, total: state.sprintItems.length };
  }

  function buildSprintQuizHtml() {
    if (!state.sprintItems.length) generateSprintQuiz();
    const totalAll = getTotalQuizCount('all');
    const score = calcSprintScore();
    const letters = ['A', 'B', 'C', 'D'];

    const scopeOpts = [
      `<option value="all" ${state.sprintScope === 'all' ? 'selected' : ''}>全书随机（共 ${totalAll} 题）</option>`,
      ...BOOK.chapters.map(ch => {
        const cnt = getTotalQuizCount(ch.id);
        const plainTitle = ch.title.replace(/\$/g, '');
        return `<option value="${ch.id}" ${state.sprintScope === ch.id ? 'selected' : ''}>${FMT.escapeHtml(plainTitle)}（${cnt} 题）</option>`;
      })
    ].join('');

    const cardsHtml = state.sprintItems.length
      ? state.sprintItems.map((it, si) => {
          const t = BOOK.topicMap[it.topicId];
          const q = t && t.quizzes[it.qi];
          if (!t || !q) return '';
          const hasChosen = it.chosen !== null;
          return `<div class="wrong-card" data-sprint-card="${si}">
            <div class="wrong-card-head">
              <span class="wrong-card-src" data-hub-nav="${t.id}">第 ${si + 1} 题 · ${FMT.renderTitle((t.num ? t.num + ' ' : '') + t.title)} →</span>
              <span class="tree-count-pill">${FMT.renderTitle(t.chapterTitle)}</span>
            </div>
            <div class="quiz-q" style="margin-bottom:4px;font-size:14px;">${FMT.renderText(q.q)}</div>
            ${q.formula ? `<div class="quiz-formula-box">${FMT.renderText(q.formula)}</div>` : ''}
            <div class="quiz-options">
              ${q.opts.map((opt, oi) => {
                let cls = '';
                if (hasChosen) {
                  if (oi === q.ans) cls = 'is-correct';
                  else if (oi === it.chosen && it.chosen !== q.ans) cls = 'is-wrong';
                }
                return `<button class="quiz-opt ${cls}" type="button" data-sq-idx="${si}" data-sq-opt="${oi}">
                  <span class="quiz-opt-letter">${letters[oi] || oi + 1}</span>
                  <span class="quiz-opt-body">${FMT.renderText(opt)}</span>
                </button>`;
              }).join('')}
            </div>
            <div class="quiz-explain ${hasChosen ? 'visible' : ''}" data-sq-exp="${si}">
              <strong>解析：</strong>${FMT.renderText(q.exp)}
            </div>
          </div>`;
        }).join('')
      : `<div class="reviewed-empty">当前范围暂无自测题。</div>`;

    return `<div class="sprint-controls">
      <div class="sprint-controls-left">
        <select class="sprint-select" id="sprint-scope-select" aria-label="选择随机抽题范围">${scopeOpts}</select>
        <button class="sprint-count-btn ${state.sprintCount === 5 ? 'is-active' : ''}" type="button" data-sprint-count="5">5 题</button>
        <button class="sprint-count-btn ${state.sprintCount === 10 ? 'is-active' : ''}" type="button" data-sprint-count="10">10 题</button>
        <button class="cartoon-btn small" type="button" id="btn-sprint-reshuffle">↻ 重新抽题</button>
      </div>
      <div class="sprint-controls-right">
        <span class="quiz-score-pill" id="sprint-score-pill">已答 ${score.answered}/${score.total} · 对 ${score.correct}</span>
      </div>
    </div>
    ${cardsHtml}`;
  }

  function buildStudyHubHtml(tab, prefix, onCloseId) {
    const wrongCount = getWrongKeys().length;
    const allowSprint = prefix === 'hm';
    let bodyHtml = '';
    if (tab === 'bookmarks') bodyHtml = buildBookmarksHtml();
    else if (tab === 'wrong') bodyHtml = buildWrongBookHtml();
    else if (tab === 'sprint' && allowSprint) bodyHtml = buildSprintQuizHtml();
    else bodyHtml = buildReviewedTreeHtml(prefix);

    return `<div class="hub-tabs-row">
      <div class="hub-tab-group">
        <button class="hub-tab-btn ${tab === 'reviewed' ? 'is-active' : ''}" type="button" data-hub-switch="reviewed">✓ 已复习 (${state.doneSet.size})</button>
        <button class="hub-tab-btn ${tab === 'bookmarks' ? 'is-active' : ''}" type="button" data-hub-switch="bookmarks">★ 收藏 (${state.bookmarkSet.size})</button>
        <button class="hub-tab-btn ${tab === 'wrong' ? 'is-active' : ''}" type="button" data-hub-switch="wrong" data-hub-wrong-label>✕ 错题本 (${wrongCount})</button>
        ${allowSprint ? `<button class="hub-tab-btn ${tab === 'sprint' ? 'is-active' : ''}" type="button" data-hub-switch="sprint">🎲 随机刷题</button>` : ''}
      </div>
      <div class="wrong-card-actions">
        ${tab === 'wrong' && wrongCount > 0 ? `<button class="ch-batch-btn" type="button" data-wrong-clear-all>清空错题</button>` : ''}
        <button class="ch-batch-btn" type="button" id="${onCloseId}">收起</button>
      </div>
    </div>
    ${bodyHtml}`;
  }

  function bindStudyHubEvents(container, rerenderFn, switchTabFn) {
    container.querySelectorAll('[data-hub-switch]').forEach(btn => {
      btn.addEventListener('click', () => switchTabFn(btn.dataset.hubSwitch));
    });
    container.querySelectorAll('[data-rev-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.revCh;
        if (state.revOpenCh.has(k)) state.revOpenCh.delete(k);
        else state.revOpenCh.add(k);
        rerenderFn();
      });
    });
    container.querySelectorAll('[data-rev-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.revSec;
        if (state.revOpenSec.has(k)) state.revOpenSec.delete(k);
        else state.revOpenSec.add(k);
        rerenderFn();
      });
    });
    container.querySelectorAll('[data-rev-uncheck]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleDone(btn.dataset.revUncheck);
      });
    });
    container.querySelectorAll('[data-bm-remove]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleBookmark(btn.dataset.bmRemove);
      });
    });
    container.querySelectorAll('[data-wrong-remove]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        removeWrongItem(btn.dataset.wrongRemove, false);
      });
    });
    container.querySelector('[data-wrong-clear-all]')?.addEventListener('click', () => {
      state.wrongMap = Object.create(null);
      saveWrong();
      refreshAllProgressUI();
      showToast('已清空全部错题记录');
    });
    container.querySelectorAll('[data-wq-opt]').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const key = optBtn.dataset.wqKey;
        const oi = Number(optBtn.dataset.wqOpt);
        const rec = state.wrongMap[key];
        if (!rec) return;
        const t = BOOK.topicMap[rec.topicId];
        const q = t && t.quizzes[rec.qi];
        if (!q) return;
        const card = container.querySelector(`.wrong-card[data-wrong-key="${CSS.escape(key)}"]`);
        if (!card) return;
        card.querySelectorAll('.quiz-opt').forEach(b => {
          b.classList.remove('is-correct', 'is-wrong');
          const bIdx = Number(b.dataset.wqOpt);
          if (bIdx === q.ans) b.classList.add('is-correct');
          else if (bIdx === oi && oi !== q.ans) b.classList.add('is-wrong');
        });
        card.querySelector(`[data-wq-exp="${CSS.escape(key)}"]`)?.classList.add('visible');
        if (oi === q.ans) {
          showToast('答对啦！点击右上角「✓ 已掌握」即可移出错题本');
        }
      });
    });
    container.querySelectorAll('[data-hub-nav]').forEach(item => {
      item.addEventListener('click', () => {
        window.location.hash = `#/topic/${item.dataset.hubNav}`;
        if (isDrawerViewport()) {
          state.sidebarHidden = true;
          applySidebarVisibility();
        }
      });
    });

    // 随机综合刷题控件绑定
    const scopeSel = container.querySelector('#sprint-scope-select');
    if (scopeSel) {
      scopeSel.addEventListener('change', () => {
        state.sprintScope = scopeSel.value;
        generateSprintQuiz();
        rerenderFn();
      });
    }
    container.querySelectorAll('[data-sprint-count]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.sprintCount = Number(btn.dataset.sprintCount) || 5;
        generateSprintQuiz();
        rerenderFn();
      });
    });
    container.querySelector('#btn-sprint-reshuffle')?.addEventListener('click', () => {
      generateSprintQuiz();
      rerenderFn();
      showToast(`已随机抽取 ${state.sprintItems.length} 道新题`);
    });
    container.querySelectorAll('[data-sq-opt]').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const si = Number(optBtn.dataset.sqIdx);
        const oi = Number(optBtn.dataset.sqOpt);
        const it = state.sprintItems[si];
        if (!it) return;
        const t = BOOK.topicMap[it.topicId];
        const q = t && t.quizzes[it.qi];
        if (!q) return;
        it.chosen = oi;

        const card = container.querySelector(`[data-sprint-card="${si}"]`);
        if (card) {
          card.querySelectorAll('.quiz-opt').forEach(b => {
            b.classList.remove('is-correct', 'is-wrong');
            const bIdx = Number(b.dataset.sqOpt);
            if (bIdx === q.ans) b.classList.add('is-correct');
            else if (bIdx === oi && oi !== q.ans) b.classList.add('is-wrong');
          });
          card.querySelector(`[data-sq-exp="${si}"]`)?.classList.add('visible');
        }

        const qKey = `${it.topicId}::${it.qi}`;
        if (oi !== q.ans) {
          state.wrongMap[qKey] = { topicId: it.topicId, qi: it.qi, ts: Date.now() };
          saveWrong();
          renderStudyDrawer();
          showToast('答错了，已自动收入「错题本」');
        } else if (state.wrongMap[qKey]) {
          delete state.wrongMap[qKey];
          saveWrong();
          renderStudyDrawer();
          showToast('✓ 答对啦，已从错题本移出！');
        }

        const sc = calcSprintScore();
        const scPill = container.querySelector('#sprint-score-pill');
        if (scPill) scPill.textContent = `已答 ${sc.answered}/${sc.total} · 对 ${sc.correct}`;
        const wCount = getWrongKeys().length;
        const hubWBtn = container.querySelector('[data-hub-wrong-label]');
        if (hubWBtn) hubWBtn.textContent = `✕ 错题本 (${wCount})`;
        const heroWBtn = document.querySelector('[data-home-hub="wrong"]');
        if (heroWBtn) heroWBtn.textContent = `✕ 错题本 ${wCount}`;
      });
    });
  }

  function renderStudyDrawer() {
    const drawer = document.getElementById('reviewed-drawer');
    const body = document.getElementById('reviewed-drawer-body');
    const progBtn = document.getElementById('sidebar-progress');
    const bmBtn = document.getElementById('sidebar-bookmarks');
    const wrBtn = document.getElementById('sidebar-wrong');
    const sbStar = document.getElementById('sb-star-count');
    const sbWrong = document.getElementById('sb-wrong-count');
    const fill = document.getElementById('sidebar-progress-fill');

    const total = BOOK.topicOrder.length;
    const done = state.doneSet.size;
    const pct = total ? Math.round((done / total) * 100) : 0;

    if (progBtn) {
      progBtn.textContent = `${done}/${total} 已复习 ${state.drawerTab === 'reviewed' ? '▴' : '▾'}`;
      progBtn.classList.toggle('is-open', state.drawerTab === 'reviewed');
    }
    if (sbStar) sbStar.textContent = String(state.bookmarkSet.size);
    if (sbWrong) sbWrong.textContent = String(getWrongKeys().length);
    if (bmBtn) bmBtn.classList.toggle('is-open', state.drawerTab === 'bookmarks');
    if (wrBtn) wrBtn.classList.toggle('is-open', state.drawerTab === 'wrong');
    if (fill) fill.style.width = `${pct}%`;

    if (!drawer || !body) return;
    const isOpen = !!state.drawerTab;
    drawer.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (!isOpen) return;

    body.innerHTML = buildStudyHubHtml(state.drawerTab, 'sb', 'btn-close-rev-drawer');
    body.querySelector('#btn-close-rev-drawer')?.addEventListener('click', () => {
      state.drawerTab = null;
      renderStudyDrawer();
    });
    bindStudyHubEvents(body, renderStudyDrawer, (tab) => {
      state.drawerTab = tab;
      renderStudyDrawer();
    });
  }

  function getTrackOrder(topicId) {
    const t = BOOK.topicMap[topicId];
    if (!t) return BOOK.topicOrder;
    const isExam = t.chapterId === 'exam';
    return BOOK.topicOrder.filter(id => (BOOK.topicMap[id].chapterId === 'exam') === isExam);
  }

  function renderSidebar() {
    const tree = document.getElementById('sidebar-tree');
    if (!tree) return;

    // 把「期末真题高频考点特训」独立置顶展示，并以虚线分隔下方教材同步章节，便于考前单独复习
    const orderedChapters = [
      ...BOOK.chapters.filter(c => c.isExamTrack),
      ...BOOK.chapters.filter(c => !c.isExamTrack)
    ];

    let html = '';
    for (let ci = 0; ci < orderedChapters.length; ci++) {
      const ch = orderedChapters[ci];
      if (ci === 1 && orderedChapters[0] && orderedChapters[0].isExamTrack) {
        html += `<div class="sidebar-exam-divider"><span>教材同步章节目录</span></div>`;
      }
      const chOpen = state.openChapters.has(ch.id);
      const { done, total } = countChapterProgress(ch);
      const allDone = done === total && total > 0;
      const noneDone = done === 0;

      html += `<div class="tree-chapter ${ch.isExamTrack ? 'is-exam-chapter' : ''}">
        <div class="tree-ch-box ${chOpen ? 'is-open' : ''}" role="button" tabindex="0" data-toggle-ch="${ch.id}">
          <span class="tree-ch-left">
            <span class="tree-arrow">▶</span>
            <span>${ch.isExamTrack ? '<span class="exam-track-badge">真题</span>' : ''}${FMT.renderTitle(ch.title)}</span>
          </span>
          <span class="ch-right-controls">
            <span class="tree-count-pill">${done}/${total}</span>
            <button class="ch-batch-btn ${allDone ? 'is-muted' : ''}" type="button" data-ch-mark-all="${ch.id}" title="一键标注本章全部知识点复习完成">全标</button>
            <button class="ch-batch-btn ${noneDone ? 'is-muted' : ''}" type="button" data-ch-clear-all="${ch.id}" title="一键取消本章全部复习标注">取消</button>
          </span>
        </div>
        <div class="tree-children ${chOpen ? 'open' : ''}">
          <div class="tree-children-inner">`;

      for (const sec of ch.sections) {
        if (sec.isLeaf) {
          const t = sec.topic;
          const isDone = state.doneSet.has(t.id);
          const isStar = state.bookmarkSet.has(t.id);
          const isActive = state.route === 'topic' && state.topicId === t.id;
          const displayTitle = `${sec.num ? sec.num + ' ' : ''}${sec.title}`;
          html += `<div class="tree-section">
            <div class="tree-sec-box tree-leaf-box ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" data-nav-topic="${t.id}" data-done-card="${t.id}">
              <span class="tree-topic-link" style="font-size:14px;font-weight:700;">
                ${isStar ? '<span class="topic-star-dot" title="已收藏">★</span>' : ''}<span class="topic-label-text">${FMT.renderTitle(displayTitle)}</span>
              </span>
              <button class="plan-circle ${isDone ? 'checked' : ''}" type="button" data-done-circle="${t.id}" title="点击标记/取消复习完成" aria-label="标记复习完成">${isDone ? '✓' : ''}</button>
            </div>
          </div>`;
        } else {
          const secOpen = state.openSections.has(sec.id);
          html += `<div class="tree-section">
            <button class="tree-sec-box ${secOpen ? 'is-open' : ''}" type="button" data-toggle-sec="${sec.id}">
              <span class="tree-sec-left">
                <span class="tree-arrow">▶</span>
                <span>${FMT.escapeHtml(sec.num)} ${FMT.renderTitle(sec.title)}</span>
              </span>
            </button>
            <div class="tree-children ${secOpen ? 'open' : ''}">
              <div class="tree-children-inner">
                <div class="tree-topics-list">`;

          for (const t of sec.topics) {
            const isDone = state.doneSet.has(t.id);
            const isStar = state.bookmarkSet.has(t.id);
            const isActive = state.route === 'topic' && state.topicId === t.id;
            html += `<div class="tree-topic-box ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" data-nav-topic="${t.id}" data-done-card="${t.id}">
              <span class="tree-topic-link">
                ${isStar ? '<span class="topic-star-dot" title="已收藏">★</span>' : ''}<span class="topic-label-text">${FMT.escapeHtml(t.num)} ${FMT.renderTitle(t.title)}</span>
              </span>
              <button class="plan-circle ${isDone ? 'checked' : ''}" type="button" data-done-circle="${t.id}" title="点击标记/取消复习完成" aria-label="标记复习完成">${isDone ? '✓' : ''}</button>
            </div>`;
          }

          html += `</div></div></div></div>`;
        }
      }

      html += `</div></div></div>`;
    }

    tree.innerHTML = html;

    tree.querySelectorAll('[data-toggle-ch]').forEach(box => {
      box.addEventListener('click', () => {
        const id = box.dataset.toggleCh;
        if (state.openChapters.has(id)) state.openChapters.delete(id);
        else state.openChapters.add(id);
        renderSidebar();
      });
    });

    tree.querySelectorAll('[data-ch-mark-all]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        markChapterBatch(btn.dataset.chMarkAll, true);
      });
    });

    tree.querySelectorAll('[data-ch-clear-all]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        markChapterBatch(btn.dataset.chClearAll, false);
      });
    });

    tree.querySelectorAll('[data-toggle-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleSec;
        if (state.openSections.has(id)) state.openSections.delete(id);
        else state.openSections.add(id);
        renderSidebar();
      });
    });

    tree.querySelectorAll('[data-done-circle]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleDone(btn.dataset.doneCircle);
      });
    });

    tree.querySelectorAll('[data-nav-topic]').forEach(box => {
      box.addEventListener('click', () => {
        window.location.hash = `#/topic/${box.dataset.navTopic}`;
        if (isDrawerViewport()) {
          state.sidebarHidden = true;
          applySidebarVisibility();
        }
      });
    });
  }

  function scrollActiveTopicIntoView() {
    if (state.route !== 'topic' || !state.topicId) return;
    requestAnimationFrame(() => {
      const el = document.querySelector(`#sidebar-tree [data-nav-topic="${CSS.escape(state.topicId)}"]`);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  }

  // ==================== 首页渲染 ====================
  function renderHome(wrap, animate = true) {
    const total = BOOK.topicOrder.length;
    const done = state.doneSet.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const wrongCount = getWrongKeys().length;

    let resumeHtml = '';
    if (state.lastRead && BOOK.topicMap[state.lastRead.topicId]) {
      const lt = BOOK.topicMap[state.lastRead.topicId];
      resumeHtml = `<div class="resume-banner" id="btn-resume-last" role="button" tabindex="0" title="点击继续复习上次阅读的知识点">
        <div class="resume-left">
          <span class="resume-pill">↻ 继续上次复习</span>
          <span class="resume-topic-name">${FMT.renderTitle((lt.num ? lt.num + ' ' : '') + lt.title)}</span>
          <span class="resume-time">${FMT.escapeHtml(formatRelativeTime(state.lastRead.ts))}</span>
        </div>
        <span class="resume-arrow">继续阅读 →</span>
      </div>`;
    }

    let examSpotlightHtml = '';
    const examCh = BOOK.chapters.find(c => c.isExamTrack);
    if (examCh) {
      const ep = countChapterProgress(examCh);
      const ePct = ep.total ? Math.round((ep.done / ep.total) * 100) : 0;
      const eAllDone = ep.done === ep.total && ep.total > 0;
      const eNoneDone = ep.done === 0;
      const eQuizCount = getTotalQuizCount(examCh.id);
      const eChips = examCh.sections.map(sec => {
        const t = sec.topic;
        const isDone = state.doneSet.has(t.id);
        const isStar = state.bookmarkSet.has(t.id);
        return `<div class="home-topic-card ${isDone ? 'is-done' : ''}" data-home-nav="${t.id}" data-done-card="${t.id}">
          <span>${isStar ? '<span class="topic-star-dot">★</span>' : ''}<span class="topic-label-text">${FMT.renderTitle((sec.num ? sec.num + ' ' : '') + sec.title)}</span></span>
          <button class="plan-circle ${isDone ? 'checked' : ''}" type="button" data-home-circle="${t.id}" title="标记复习完成">${isDone ? '✓' : ''}</button>
        </div>`;
      }).join('');

      examSpotlightHtml = `<section class="exam-spotlight-section" id="exam-spotlight-section" aria-label="期末真题高频考点专属目录">
        <article class="home-chapter-card is-exam-card">
          <div class="exam-card-eyebrow-row">
            <span class="exam-card-eyebrow">⚡ 期末真题高频考点专属目录 · 4 套东南真题精析</span>
            <div class="home-ch-actions">
              <button class="ch-batch-btn" type="button" id="btn-sprint-exam-only" title="仅抽取期末真题高频专题自测题">🎲 专刷真题 (${eQuizCount} 题)</button>
            </div>
          </div>
          <div class="home-ch-head">
            <h2 class="home-ch-title">${FMT.renderTitle(examCh.title)}</h2>
            <div class="home-ch-actions">
              <span class="tree-count-pill">${ep.done}/${ep.total}</span>
              <button class="ch-batch-btn ${eAllDone ? 'is-muted' : ''}" type="button" data-home-mark-all="${examCh.id}" title="一键标注全部专题完成">一键全标</button>
              <button class="ch-batch-btn ${eNoneDone ? 'is-muted' : ''}" type="button" data-home-clear-all="${examCh.id}" title="一键取消全部专题标注">一键取消</button>
            </div>
          </div>
          <div class="ch-progress-track" aria-hidden="true"><div class="ch-progress-fill" style="width:${ePct}%"></div></div>
          <p class="home-ch-desc">${FMT.renderText(examCh.desc || '')}</p>
          ${examCh.poem ? `<div class="home-ch-poem">${FMT.escapeHtml(examCh.poem)}</div>` : ''}
          <div class="exam-card-grid-chips">${eChips}</div>
        </article>
      </section>`;
    }

    let cardsHtml = '';
    for (const ch of BOOK.chapters) {
      if (ch.isExamTrack) continue;
      const p = countChapterProgress(ch);
      const chPct = p.total ? Math.round((p.done / p.total) * 100) : 0;
      const allDone = p.done === p.total && p.total > 0;
      const noneDone = p.done === 0;
      let secsHtml = '';
      for (const sec of ch.sections) {
        if (sec.isLeaf) {
          const t = sec.topic;
          const isDone = state.doneSet.has(t.id);
          const isStar = state.bookmarkSet.has(t.id);
          secsHtml += `<div class="home-sec-block">
            <div class="home-topic-chips">
              <div class="home-topic-card ${isDone ? 'is-done' : ''}" data-home-nav="${t.id}" data-done-card="${t.id}">
                <span>${isStar ? '<span class="topic-star-dot">★</span>' : ''}<span class="topic-label-text">${FMT.renderTitle((sec.num ? sec.num + ' ' : '') + sec.title)}</span></span>
                <button class="plan-circle ${isDone ? 'checked' : ''}" type="button" data-home-circle="${t.id}" title="标记复习完成">${isDone ? '✓' : ''}</button>
              </div>
            </div>
          </div>`;
        } else {
          secsHtml += `<div class="home-sec-block">
            <div class="home-sec-name">${FMT.escapeHtml(sec.num)} ${FMT.renderTitle(sec.title)}</div>
            <div class="home-topic-chips">
              ${sec.topics.map(t => {
                const isDone = state.doneSet.has(t.id);
                const isStar = state.bookmarkSet.has(t.id);
                return `<div class="home-topic-card ${isDone ? 'is-done' : ''}" data-home-nav="${t.id}" data-done-card="${t.id}">
                  <span>${isStar ? '<span class="topic-star-dot">★</span>' : ''}<span class="topic-label-text">${FMT.escapeHtml(t.num)} ${FMT.renderTitle(t.title)}</span></span>
                  <button class="plan-circle ${isDone ? 'checked' : ''}" type="button" data-home-circle="${t.id}" title="标记复习完成">${isDone ? '✓' : ''}</button>
                </div>`;
              }).join('')}
            </div>
          </div>`;
        }
      }

      const poemHtml = ch.poem ? `<div class="home-ch-poem">${FMT.escapeHtml(ch.poem)}</div>` : '';

      cardsHtml += `<article class="home-chapter-card">
        <div class="home-ch-head">
          <h2 class="home-ch-title">${FMT.renderTitle(ch.title)}</h2>
          <div class="home-ch-actions">
            <span class="tree-count-pill">${p.done}/${p.total}</span>
            <button class="ch-batch-btn ${allDone ? 'is-muted' : ''}" type="button" data-home-mark-all="${ch.id}" title="一键标注本章全部完成">一键全标</button>
            <button class="ch-batch-btn ${noneDone ? 'is-muted' : ''}" type="button" data-home-clear-all="${ch.id}" title="一键取消本章复习标注">一键取消</button>
          </div>
        </div>
        <div class="ch-progress-track" aria-hidden="true"><div class="ch-progress-fill" style="width:${chPct}%"></div></div>
        <p class="home-ch-desc">${FMT.renderText(ch.desc || '')}</p>
        ${poemHtml}
        ${secsHtml}
      </article>`;
    }

    wrap.innerHTML = `<div class="${animate ? 'page-animate' : ''}">
      <section class="home-hero">
        <span class="home-eyebrow">陈建龙《线性代数（第三版）》同步手册</span>
        <h1>简洁专注 · 像翻演草笔记一样吃透线性代数</h1>
        <p>严格同步教材目录（第 1 章至第 5 章及全书串联附录），完整收录定义定理、<strong>具体计算方法与不跳步手算演算</strong>、易混辨析与交互自测。支持<strong>关键词快搜</strong>、<strong>标星收藏</strong>、<strong>错题本重刷</strong>、<strong>公式级挖空</strong>与<strong>护眼夜间模式</strong>。</p>
        <div class="home-stats-row">
          <span class="stat-pill">共 ${BOOK.chapters.length} 章 · ${total} 节 · ${getTotalQuizCount('all')} 题</span>
          <button class="stat-pill-btn ${state.homeHubTab === 'reviewed' ? 'is-open' : ''}" type="button" data-home-hub="reviewed">
            ✓ 已复习 ${done}/${total} ${state.homeHubTab === 'reviewed' ? '▴' : '▾'}
          </button>
          <button class="stat-pill-btn ${state.homeHubTab === 'bookmarks' ? 'is-open' : ''}" type="button" data-home-hub="bookmarks">
            ★ 收藏难题 ${state.bookmarkSet.size}
          </button>
          <button class="stat-pill-btn ${state.homeHubTab === 'wrong' ? 'is-open' : ''}" type="button" data-home-hub="wrong">
            ✕ 错题本 ${wrongCount}
          </button>
          <button class="stat-pill-btn ${state.homeHubTab === 'sprint' ? 'is-open' : ''}" type="button" data-home-hub="sprint">
            🎲 随机刷题
          </button>
          <button class="stat-pill-btn" type="button" id="btn-home-open-lab">
            ◫ 矩阵演算器
          </button>
          ${examCh ? `<button class="stat-pill-btn" type="button" id="btn-home-exam-jump">⚡ 期末高频目录 (${countChapterProgress(examCh).total} 专题)</button>` : ''}
          ${state.installPromptEvent ? `<button class="stat-pill-btn" id="btn-pwa-install" type="button">⬇ 安装到桌面 / 离线 App</button>` : ''}
        </div>
        <div class="hero-progress-wrap" aria-label="总复习进度">
          <div class="hero-progress-track"><div class="hero-progress-fill" style="width:${pct}%"></div></div>
          <span class="hero-progress-pct">${pct}%</span>
        </div>
        ${resumeHtml}
        <div class="home-reviewed-panel ${state.homeHubTab ? 'open' : ''}" id="home-reviewed-panel">
          ${state.homeHubTab ? buildStudyHubHtml(state.homeHubTab, 'hm', 'btn-close-home-hub') : ''}
        </div>
      </section>

      ${examSpotlightHtml}

      <section class="home-chapter-grid">
        ${cardsHtml}
      </section>

      <section class="home-backup-bar" aria-label="学习进度备份与迁移">
        <span class="home-backup-info">学习进度、收藏与错题均保存在本机；可用 JSON 备份在电脑与手机之间无损同步：</span>
        <div class="home-backup-actions">
          <button class="cartoon-btn small" type="button" id="btn-export-backup">⬇ 导出进度备份</button>
          <button class="cartoon-btn small" type="button" id="btn-import-backup">⬆ 导入恢复进度</button>
        </div>
      </section>

      <footer class="home-shortcut-bar">
        <span>桌面快捷键：<code>Ctrl+K</code> 或 <code>/</code> 搜索 · <code>M</code> 矩阵演算器 · <code>←</code> <code>→</code> 翻节 · <code>C</code> 挖空 · <code>D</code> 标记完成 · <code>S</code> 收藏 · <code>B</code> 隐藏目录</span>
        <span>点击任意行间公式块可放大查看</span>
      </footer>
    </div>`;

    wrap.querySelector('#btn-home-open-lab')?.addEventListener('click', () => openLabModal());
    wrap.querySelector('#btn-home-exam-jump')?.addEventListener('click', () => {
      state.openChapters.add('exam');
      renderSidebar();
      document.getElementById('exam-spotlight-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    wrap.querySelector('#btn-sprint-exam-only')?.addEventListener('click', () => {
      state.sprintScope = 'exam';
      state.sprintCount = 5;
      generateSprintQuiz();
      state.homeHubTab = 'sprint';
      renderHome(wrap, false);
      document.getElementById('home-reviewed-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    wrap.querySelector('#btn-export-backup')?.addEventListener('click', exportBackupJson);
    wrap.querySelector('#btn-import-backup')?.addEventListener('click', () => {
      document.getElementById('import-backup-input')?.click();
    });

    const resumeEl = wrap.querySelector('#btn-resume-last');
    if (resumeEl && state.lastRead) {
      const goResume = () => { window.location.hash = `#/topic/${state.lastRead.topicId}`; };
      resumeEl.addEventListener('click', goResume);
      resumeEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); goResume(); }
      });
    }

    const pwaInstallBtn = wrap.querySelector('#btn-pwa-install');
    if (pwaInstallBtn && state.installPromptEvent) {
      pwaInstallBtn.addEventListener('click', async () => {
        const promptEv = state.installPromptEvent;
        state.installPromptEvent = null;
        promptEv.prompt();
        try { await promptEv.userChoice; } catch (e) {}
        renderHome(wrap, false);
      });
    }

    wrap.querySelectorAll('[data-home-hub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.homeHub;
        state.homeHubTab = state.homeHubTab === tab ? null : tab;
        renderHome(wrap, false);
      });
    });

    const homeHubPanel = wrap.querySelector('#home-reviewed-panel');
    if (homeHubPanel && state.homeHubTab) {
      homeHubPanel.querySelector('#btn-close-home-hub')?.addEventListener('click', () => {
        state.homeHubTab = null;
        renderHome(wrap, false);
      });
      bindStudyHubEvents(homeHubPanel, () => renderHome(wrap, false), (tab) => {
        state.homeHubTab = tab;
        renderHome(wrap, false);
      });
    }

    wrap.querySelectorAll('[data-home-mark-all]').forEach(btn => {
      btn.addEventListener('click', () => markChapterBatch(btn.dataset.homeMarkAll, true));
    });
    wrap.querySelectorAll('[data-home-clear-all]').forEach(btn => {
      btn.addEventListener('click', () => markChapterBatch(btn.dataset.homeClearAll, false));
    });
    wrap.querySelectorAll('[data-home-circle]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleDone(btn.dataset.homeCircle);
      });
    });
    wrap.querySelectorAll('[data-home-nav]').forEach(card => {
      card.addEventListener('click', () => {
        window.location.hash = `#/topic/${card.dataset.homeNav}`;
      });
    });
  }

  // ==================== 具体计算方法卡片 ====================
  function renderMethodCardHtml(m, clozeKey, startCollapsed, sectionId) {
    if (!m) return '';
    const tagHtml = `<span class="method-tag">${FMT.escapeHtml(m.tag || '具体计算方法')}</span>`;
    const stepsHtml = (m.steps && m.steps.length)
      ? `<div class="method-steps-block">
          <div class="method-sub-label">标准操作步骤</div>
          <ol class="method-steps-list">
            ${m.steps.map((st, idx) => `<li>
              <span class="step-badge">${idx + 1}</span>
              <div class="step-content">${FMT.renderText(st)}</div>
            </li>`).join('')}
          </ol>
        </div>`
      : '';

    let exampleHtml = '';
    if (m.example) {
      const ex = m.example;
      const derivHtml = Array.isArray(ex.derivation)
        ? `<div class="draft-steps">
            ${ex.derivation.map((d, di) => `<div class="draft-step-row">
              <div class="draft-step-tag">第 ${di + 1} 步</div>
              <div class="draft-step-body">${FMT.renderText(d)}</div>
            </div>`).join('')}
          </div>`
        : (ex.derivation ? `<div class="draft-step-body">${FMT.renderText(ex.derivation)}</div>` : '');

      exampleHtml = `<div class="method-example-sheet">
        <div class="draft-problem">
          <span class="draft-pill">手算例题</span>
          <div class="draft-problem-body">${FMT.renderText(ex.problem)}</div>
        </div>
        ${derivHtml}
        ${ex.verify ? `<div class="draft-verify">
          <span class="draft-verify-label">结论 / 验算</span>
          <div class="draft-verify-body">${FMT.renderText(ex.verify)}</div>
        </div>` : ''}
      </div>`;
    }

    return `<section class="method-card ${startCollapsed ? 'is-collapsed' : ''}" ${sectionId ? `id="${sectionId}" data-jump-target` : ''} data-method-card data-cloze-card="${clozeKey}">
      <div class="method-header" data-method-toggle>
        <div class="method-title-group">
          <span class="method-fold-arrow" aria-hidden="true">▶</span>
          ${tagHtml}
          <span class="method-title-text">${FMT.renderTitle(m.title || '标准计算流程')}</span>
        </div>
        <div class="method-header-actions">
          <button class="method-head-btn" type="button" data-card-cloze="${clozeKey}" data-stop-fold>遮挡重点</button>
          <span class="method-head-btn" data-method-fold-label>${startCollapsed ? '展开演算' : '收起演算'}</span>
        </div>
      </div>
      <div class="method-body-collapse">
        <div class="method-body-inner">
          <div class="method-body-pad">
            <div class="cloze-hint-bar">挖空练习中：点击任意黑色遮挡块可单独翻开公式或关键步骤，再次点击重新隐藏。</div>
            ${m.tip ? `<div class="method-tip-bar"><strong>口诀 / 适用场景：</strong>${FMT.renderText(m.tip)}</div>` : ''}
            ${stepsHtml}
            ${exampleHtml}
          </div>
        </div>
      </div>
    </section>`;
  }

  function markScrollableMathBlocks(container) {
    requestAnimationFrame(() => {
      container.querySelectorAll('.katex-display-wrap').forEach(el => {
        el.classList.toggle('is-scrollable', el.scrollWidth > el.clientWidth + 6);
      });
    });
  }

  function updateQuizScorePill(t) {
    const pill = document.getElementById('quiz-score-pill');
    if (!pill || !t.quizzes || !t.quizzes.length) return;
    let answered = 0, correct = 0;
    t.quizzes.forEach((q, qi) => {
      const k = `${t.id}::${qi}`;
      if (state.quizAnsMap[k] !== undefined) {
        answered++;
        if (state.quizAnsMap[k] === q.ans) correct++;
      }
    });
    pill.textContent = answered > 0 ? `已答 ${answered}/${t.quizzes.length} · 对 ${correct}` : `共 ${t.quizzes.length} 题`;
  }

  // ==================== 知识点详情页 ====================
  function renderTopic(wrap, topicId) {
    const t = BOOK.topicMap[topicId];
    if (!t) {
      renderHome(wrap);
      return;
    }

    state.globalCloze = false;
    updateGlobalClozeBtn();

    const isDone = state.doneSet.has(t.id);
    const isStar = state.bookmarkSet.has(t.id);
    const trackOrder = getTrackOrder(t.id);
    const idx = trackOrder.indexOf(t.id);
    const prevT = idx > 0 ? BOOK.topicMap[trackOrder[idx - 1]] : null;
    const nextT = idx >= 0 && idx < trackOrder.length - 1 ? BOOK.topicMap[trackOrder[idx + 1]] : null;
    const isStarred = t.title.includes('*');

    // 1. 核心定义、定理与公式
    let pointsBody = '';
    const bullets = [];
    const flushBullets = () => {
      if (!bullets.length) return;
      pointsBody += `<ul class="note-list">${bullets.map(b => `<li>${FMT.renderText(b)}</li>`).join('')}</ul>`;
      bullets.length = 0;
    };
    for (const item of t.points) {
      if (typeof item === 'string') {
        bullets.push(item);
      } else if (item && item.formula) {
        flushBullets();
        pointsBody += `<div class="formula-box">
          ${item.label ? `<div class="formula-box-label">${FMT.renderTitle(item.label)}</div>` : ''}
          <div class="formula-box-body">${FMT.renderText(item.formula)}</div>
        </div>`;
      } else if (item && item.table) {
        flushBullets();
        pointsBody += `<div class="simple-table-wrap"><table class="simple-table">
          <thead><tr>${item.table.headers.map(h => `<th>${FMT.renderText(h)}</th>`).join('')}</tr></thead>
          <tbody>${item.table.rows.map(r => `<tr>${r.map(c => `<td>${FMT.renderText(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
      }
    }
    flushBullets();

    // 2. 主计算方法卡片
    const mainMethodHtml = t.method ? renderMethodCardHtml(t.method, 'method_main', false, 'sec-method') : '';

    // 2.5 拓展计算技巧组
    let extraMethodsHtml = '';
    if (t.extraMethods && t.extraMethods.length) {
      const itemsHtml = t.extraMethods.map((em, ei) =>
        renderMethodCardHtml(em, `method_extra_${ei}`, true)
      ).join('');
      extraMethodsHtml = `<section class="extra-methods-card" id="sec-extra" data-jump-target>
        <div class="note-card-head">
          <h2 class="note-card-title"><span class="card-num-badge">算</span>进阶计算方法与高频题型套路（共 ${t.extraMethods.length} 个 · 点击展开）</h2>
          <button class="cartoon-btn small" type="button" id="btn-toggle-all-extra">全部展开</button>
        </div>
        <div class="extra-methods-list">${itemsHtml}</div>
      </section>`;
    }

    // 3. 易混概念辨析
    let distHtml = '';
    if (t.distinctions && t.distinctions.length) {
      distHtml = `<section class="note-card" id="sec-dist" data-jump-target data-cloze-card="dist">
        <div class="note-card-head">
          <h2 class="note-card-title"><span class="card-num-badge">辨</span>易混概念辨析与高频避坑</h2>
          <button class="cartoon-btn small" type="button" data-card-cloze="dist">遮挡本卡重点</button>
        </div>
        <div class="cloze-hint-bar">挖空练习中：点击任意黑色遮挡块可逐个揭晓答案，再次点击重新隐藏。</div>
        <div class="distinction-list">
          ${t.distinctions.map(d => `<div class="distinction-item">
            <div class="distinction-head">
              <span class="distinction-tag">${FMT.escapeHtml(d[0])}</span>
              <span>${FMT.renderText(d[1])}</span>
            </div>
            <div class="distinction-body">${FMT.renderText(d[2])}</div>
          </div>`).join('')}
        </div>
      </section>`;
    }

    // 4. 经典易错题与持久化自测（自动联动错题本）
    let quizHtml = '';
    if (t.quizzes && t.quizzes.length) {
      const letters = ['A', 'B', 'C', 'D'];
      quizHtml = `<section class="note-card" id="sec-quiz" data-jump-target>
        <div class="note-card-head">
          <h2 class="note-card-title"><span class="card-num-badge">练</span>经典易错题与即时自测</h2>
          <div class="quiz-head-right">
            <span class="quiz-score-pill" id="quiz-score-pill"></span>
            <button class="cartoon-btn small" type="button" id="btn-reset-quiz">重置做题</button>
          </div>
        </div>
        <div class="quiz-list">
          ${t.quizzes.map((q, qi) => {
            const qKey = `${t.id}::${qi}`;
            const savedOpt = state.quizAnsMap[qKey];
            const hasSaved = savedOpt !== undefined;
            return `<div class="quiz-card" data-quiz-idx="${qi}">
              <div class="quiz-q">${qi + 1}. ${FMT.renderText(q.q)}</div>
              ${q.formula ? `<div class="quiz-formula-box">${FMT.renderText(q.formula)}</div>` : ''}
              <div class="quiz-options">
                ${q.opts.map((opt, oi) => {
                  let cls = '';
                  if (hasSaved) {
                    if (oi === q.ans) cls = 'is-correct';
                    else if (oi === savedOpt && savedOpt !== q.ans) cls = 'is-wrong';
                  }
                  return `<button class="quiz-opt ${cls}" type="button" data-q="${qi}" data-opt="${oi}">
                    <span class="quiz-opt-letter">${letters[oi] || oi + 1}</span>
                    <span class="quiz-opt-body">${FMT.renderText(opt)}</span>
                  </button>`;
                }).join('')}
              </div>
              <div class="quiz-explain ${hasSaved ? 'visible' : ''}" data-exp="${qi}">
                <strong>解析：</strong>${FMT.renderText(q.exp)}
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>`;
    }

    wrap.innerHTML = `<div class="page-animate">
      <header class="topic-header-card">
        <div class="topic-path-row">
          <span class="topic-path">${FMT.renderTitle(t.chapterTitle)} &nbsp;/&nbsp; ${FMT.renderTitle(t.sectionTitle)}</span>
          ${isStarred ? '<span class="starred-pill">* 教材选学拓展</span>' : ''}
        </div>
        <div class="topic-title-row">
          <h1 class="topic-title">${FMT.renderTitle((t.num ? t.num + ' ' : '') + t.title)}</h1>
          <div class="topic-actions-group">
            <button class="cartoon-btn small ${isStar ? 'active-ink' : ''}" type="button" id="btn-page-star" title="标星收藏本节难题 (快捷键 S)">
              ${isStar ? '★ 已收藏' : '☆ 收藏'}
            </button>
            <button class="cartoon-btn small ${isDone ? 'active-ink' : ''}" type="button" id="btn-page-done" title="标记复习完成 (快捷键 D)">
              ${isDone ? '✓ 已完成复习' : '○ 标记复习完成'}
            </button>
          </div>
        </div>
        <p class="topic-summary">${FMT.renderText(t.summary)}</p>
        <div class="topic-quick-jump" aria-label="本页板块速跳">
          <span class="quick-jump-label">本页速跳：</span>
          <button type="button" class="quick-jump-pill" data-jump-to="sec-core">记 核心概念</button>
          ${t.method ? '<button type="button" class="quick-jump-pill" data-jump-to="sec-method">算 计算方法</button>' : ''}
          ${t.extraMethods && t.extraMethods.length ? `<button type="button" class="quick-jump-pill" data-jump-to="sec-extra">算 进阶套路 (${t.extraMethods.length})</button>` : ''}
          ${t.distinctions && t.distinctions.length ? '<button type="button" class="quick-jump-pill" data-jump-to="sec-dist">辨 易混辨析</button>' : ''}
          ${t.quizzes && t.quizzes.length ? `<button type="button" class="quick-jump-pill" data-jump-to="sec-quiz">练 自测题 (${t.quizzes.length})</button>` : ''}
          <button type="button" class="quick-jump-pill" id="btn-topic-open-lab">◫ 演算草稿</button>
        </div>
      </header>

      <section class="note-card" id="sec-core" data-jump-target data-cloze-card="core">
        <div class="note-card-head">
          <h2 class="note-card-title"><span class="card-num-badge">记</span>核心概念、定理与公式</h2>
          <button class="cartoon-btn small" type="button" data-card-cloze="core">遮挡本卡重点</button>
        </div>
        <div class="cloze-hint-bar">挖空练习中：点击任意黑色遮挡块可单独翻开验证记忆，再次点击可重新遮住。</div>
        ${pointsBody}
      </section>

      ${mainMethodHtml}
      ${extraMethodsHtml}
      ${distHtml}
      ${quizHtml}

      <nav class="topic-footer-nav" aria-label="章节顺序翻页">
        ${prevT ? `<a href="#/topic/${prevT.id}" class="footer-nav-card">
          <span class="footer-nav-dir">← 上一个知识点</span>
          <span class="footer-nav-title">${FMT.renderTitle((prevT.num ? prevT.num + ' ' : '') + prevT.title)}</span>
        </a>` : '<div></div>'}
        ${nextT ? `<a href="#/topic/${nextT.id}" class="footer-nav-card next">
          <span class="footer-nav-dir">下一个知识点 →</span>
          <span class="footer-nav-title">${FMT.renderTitle((nextT.num ? nextT.num + ' ' : '') + nextT.title)}</span>
        </a>` : '<div></div>'}
      </nav>
    </div>`;

    updateQuizScorePill(t);
    markScrollableMathBlocks(wrap);

    // 绑定所有计算方法卡片折叠切换
    wrap.querySelectorAll('[data-method-toggle]').forEach(head => {
      head.addEventListener('click', (ev) => {
        if (ev.target.closest('[data-stop-fold]')) return;
        const card = head.closest('[data-method-card]');
        if (!card) return;
        const collapsed = card.classList.toggle('is-collapsed');
        const lbl = head.querySelector('[data-method-fold-label]');
        if (lbl) lbl.textContent = collapsed ? '展开演算' : '收起演算';
        if (!collapsed) markScrollableMathBlocks(card);
      });
    });

    // 绑定进阶方法组「全部展开 / 全部收起」
    const toggleAllExtra = wrap.querySelector('#btn-toggle-all-extra');
    if (toggleAllExtra) {
      toggleAllExtra.addEventListener('click', () => {
        const cards = Array.from(wrap.querySelectorAll('.extra-methods-list [data-method-card]'));
        const anyCollapsed = cards.some(c => c.classList.contains('is-collapsed'));
        cards.forEach(c => {
          c.classList.toggle('is-collapsed', !anyCollapsed);
          const lbl = c.querySelector('[data-method-fold-label]');
          if (lbl) lbl.textContent = anyCollapsed ? '收起演算' : '展开演算';
        });
        toggleAllExtra.textContent = anyCollapsed ? '全部收起' : '全部展开';
        if (anyCollapsed) markScrollableMathBlocks(wrap);
      });
    }

    // 页头收藏与完成按钮 + 本页速跳
    document.getElementById('btn-page-done')?.addEventListener('click', () => toggleDone(t.id));
    document.getElementById('btn-page-star')?.addEventListener('click', () => toggleBookmark(t.id));
    document.getElementById('btn-topic-open-lab')?.addEventListener('click', () => openLabModal());
    wrap.querySelectorAll('[data-jump-to]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.jumpTo);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // 单卡一键挖空
    wrap.querySelectorAll('[data-card-cloze]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const key = btn.dataset.cardCloze;
        const card = wrap.querySelector(`[data-cloze-card="${key}"]`);
        if (!card) return;
        if (card.classList.contains('is-collapsed')) {
          card.classList.remove('is-collapsed');
          const lbl = card.querySelector('[data-method-fold-label]');
          if (lbl) lbl.textContent = '收起演算';
        }
        const turningOn = !card.classList.contains('cloze-on');
        card.classList.toggle('cloze-on', turningOn);
        card.querySelectorAll('.key-term').forEach(el => el.classList.remove('revealed'));
        const isMethodBtn = btn.classList.contains('method-head-btn');
        btn.textContent = turningOn
          ? (isMethodBtn ? '显示重点' : '显示本卡重点')
          : (isMethodBtn ? '遮挡重点' : '遮挡本卡重点');
        btn.classList.toggle('active-ink', turningOn);
      });
    });

    // 点击单个遮挡重点块翻开/重新遮住
    wrap.querySelectorAll('.key-term').forEach(term => {
      const toggleTerm = () => {
        if (!term.closest('.cloze-on')) return;
        term.classList.toggle('revealed');
      };
      term.addEventListener('click', toggleTerm);
      term.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleTerm(); }
      });
    });

    // 自测题点击（自动持久化 + 自动错题本联动）
    wrap.querySelectorAll('.quiz-opt').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const qi = Number(optBtn.dataset.q);
        const oi = Number(optBtn.dataset.opt);
        const q = t.quizzes[qi];
        const card = wrap.querySelector(`.quiz-card[data-quiz-idx="${qi}"]`);
        if (!card || !q) return;

        const qKey = `${t.id}::${qi}`;
        state.quizAnsMap[qKey] = oi;
        saveQuizAns();

        card.querySelectorAll('.quiz-opt').forEach(b => {
          b.classList.remove('is-correct', 'is-wrong');
          const bIdx = Number(b.dataset.opt);
          if (bIdx === q.ans) b.classList.add('is-correct');
          else if (bIdx === oi && oi !== q.ans) b.classList.add('is-wrong');
        });
        card.querySelector(`[data-exp="${qi}"]`)?.classList.add('visible');

        if (oi !== q.ans) {
          state.wrongMap[qKey] = { topicId: t.id, qi, ts: Date.now() };
          saveWrong();
          renderStudyDrawer();
          showToast('答错了，已自动收入「错题本」便于考前重刷');
        } else if (state.wrongMap[qKey]) {
          delete state.wrongMap[qKey];
          saveWrong();
          renderStudyDrawer();
          showToast('✓ 已做对，自动从错题本移出！');
        }
        updateQuizScorePill(t);
      });
    });

    document.getElementById('btn-reset-quiz')?.addEventListener('click', () => {
      t.quizzes.forEach((_, qi) => { delete state.quizAnsMap[`${t.id}::${qi}`]; });
      saveQuizAns();
      wrap.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('is-correct', 'is-wrong'));
      wrap.querySelectorAll('.quiz-explain').forEach(e => e.classList.remove('visible'));
      updateQuizScorePill(t);
      showToast('已重置本节自测题作答');
    });
  }

  // ==================== 极简全书快搜引擎 ====================
  function stripMathForSearch(str) {
    if (!str) return '';
    return String(str)
      .replace(/\\(boldsymbol|mathrm|mathbf|text|operatorname|left|right|begin\{[^}]+\}|end\{[^}]+\}|xrightarrow|xlongequal|substack|dfrac|frac|sqrt|cdot|cdots|dots|quad|qquad|le|ge|neq|iff|implies|sim|simeq|in|notin|mathbb|mathrm|sum|prod|overline|tilde|hat)/g, ' ')
      .replace(/==|\*\*|\$+|`|\\|[{}^_~&|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildSearchIndex() {
    searchIndex = BOOK.topicOrder.map(id => {
      const t = BOOK.topicMap[id];
      const titlePlain = stripMathForSearch(`${t.num || ''} ${t.title}`);
      const chPlain = stripMathForSearch(t.chapterTitle);
      const summaryPlain = stripMathForSearch(t.summary);

      const methodTexts = [];
      if (t.method) {
        methodTexts.push(stripMathForSearch(`${t.method.tag || ''} ${t.method.title || ''} ${t.method.tip || ''} ${(t.method.steps || []).join(' ')}`));
      }
      if (Array.isArray(t.extraMethods)) {
        t.extraMethods.forEach(em => {
          methodTexts.push(stripMathForSearch(`${em.tag || ''} ${em.title || ''} ${em.tip || ''}`));
        });
      }
      const methodsPlain = methodTexts.join(' · ');

      const pointTexts = [];
      (t.points || []).forEach(p => {
        if (typeof p === 'string') pointTexts.push(stripMathForSearch(p));
        else if (p && p.formula) pointTexts.push(stripMathForSearch(`${p.label || ''} ${p.formula}`));
        else if (p && p.table) pointTexts.push(stripMathForSearch(p.table.rows.map(r => r.join(' ')).join(' ')));
      });
      const pointsPlain = pointTexts.join(' ');

      const distPlain = (t.distinctions || []).map(d => stripMathForSearch(d.join(' '))).join(' ');

      return {
        id,
        t,
        titlePlain,
        titleLower: titlePlain.toLowerCase(),
        chPlain,
        chLower: chPlain.toLowerCase(),
        summaryPlain,
        summaryLower: summaryPlain.toLowerCase(),
        methodsPlain,
        methodsLower: methodsPlain.toLowerCase(),
        pointsPlain,
        pointsLower: pointsPlain.toLowerCase(),
        distPlain,
        distLower: distPlain.toLowerCase(),
        allLower: `${titlePlain} ${chPlain} ${summaryPlain} ${methodsPlain} ${pointsPlain} ${distPlain}`.toLowerCase()
      };
    });
  }

  function highlightMatches(text, tokens) {
    let safe = FMT.escapeHtml(text);
    for (const tok of tokens) {
      if (!tok) continue;
      const escTok = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      safe = safe.replace(new RegExp(`(${escTok})`, 'gi'), '<mark class="search-hit">$1</mark>');
    }
    return safe;
  }

  function makeSnippet(sourceText, tokens) {
    if (!sourceText) return '';
    const lower = sourceText.toLowerCase();
    let bestPos = -1;
    for (const tok of tokens) {
      const p = lower.indexOf(tok);
      if (p !== -1 && (bestPos === -1 || p < bestPos)) bestPos = p;
    }
    if (bestPos === -1) return sourceText.slice(0, 96);
    const start = Math.max(0, bestPos - 26);
    const end = Math.min(sourceText.length, bestPos + 82);
    return (start > 0 ? '…' : '') + sourceText.slice(start, end) + (end < sourceText.length ? '…' : '');
  }

  function runSearch(query) {
    state.searchQuery = query;
    const clearBtn = document.getElementById('btn-search-clear');
    if (clearBtn) clearBtn.style.display = query.trim() ? '' : 'none';

    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) {
      // 无输入时展示全部章节精选（或最近学习 + 各章重点）
      state.searchResults = searchIndex.slice(0, 12).map(item => ({
        item,
        tag: '目录',
        snippet: item.summaryPlain,
        tokens: []
      }));
    } else {
      const scored = [];
      for (const item of searchIndex) {
        if (!tokens.every(tok => item.allLower.includes(tok))) continue;
        let score = 0;
        let bestTag = '核心';
        let bestSrc = item.pointsPlain;

        if (tokens.some(tok => item.titleLower.includes(tok))) {
          score += 50; bestTag = '标题'; bestSrc = item.summaryPlain;
        }
        if (tokens.some(tok => item.methodsLower.includes(tok))) {
          score += 32;
          if (bestTag !== '标题') { bestTag = '计算方法'; bestSrc = item.methodsPlain; }
        }
        if (tokens.some(tok => item.summaryLower.includes(tok))) score += 20;
        if (tokens.some(tok => item.pointsLower.includes(tok))) score += 14;
        if (tokens.some(tok => item.distLower.includes(tok))) {
          score += 12;
          if (bestTag === '核心' && !tokens.some(tok => item.pointsLower.includes(tok))) {
            bestTag = '易混辨析'; bestSrc = item.distPlain;
          }
        }
        scored.push({ item, score, tag: bestTag, snippet: makeSnippet(bestSrc, tokens), tokens });
      }
      scored.sort((a, b) => b.score - a.score);
      state.searchResults = scored.slice(0, 20);
    }

    state.searchSelectedIdx = 0;
    renderSearchResults();
  }

  function renderSearchResults() {
    const box = document.getElementById('search-results');
    const countLbl = document.getElementById('search-count-label');
    if (!box) return;

    const list = state.searchResults;
    if (countLbl) {
      countLbl.textContent = state.searchQuery.trim()
        ? `命中 ${list.length} 个知识点`
        : `共 ${BOOK.topicOrder.length} 个知识点可检索`;
    }

    if (!list.length) {
      box.innerHTML = `<div class="search-empty">未找到包含「${FMT.escapeHtml(state.searchQuery)}」的内容，换个关键词试试（如：伴随、秩、施密特、特征值、配方法、正定）</div>`;
      return;
    }

    box.innerHTML = list.map((r, i) => {
      const isDone = state.doneSet.has(r.item.id);
      const isStar = state.bookmarkSet.has(r.item.id);
      return `<button type="button" class="search-item ${i === state.searchSelectedIdx ? 'is-selected' : ''}" data-search-idx="${i}">
        <div class="search-item-head">
          <span class="search-item-title">${isStar ? '★ ' : ''}${isDone ? '✓ ' : ''}${highlightMatches(r.item.titlePlain, r.tokens)}</span>
          <span class="search-item-meta">
            <span class="search-match-pill">${FMT.escapeHtml(r.tag)}</span>
            <span class="search-item-ch">${FMT.escapeHtml(r.item.chPlain)}</span>
          </span>
        </div>
        <div class="search-item-snippet">${highlightMatches(r.snippet, r.tokens)}</div>
      </button>`;
    }).join('');

    box.querySelectorAll('[data-search-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const hit = state.searchResults[Number(btn.dataset.searchIdx)];
        if (hit) {
          closeSearchModal();
          window.location.hash = `#/topic/${hit.item.id}`;
          if (isDrawerViewport()) {
            state.sidebarHidden = true;
            applySidebarVisibility();
          }
        }
      });
    });
  }

  function openSearchModal(initialQuery) {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    if (!modal || !input) return;
    state.searchOpen = true;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (typeof initialQuery === 'string') input.value = initialQuery;
    runSearch(input.value);
    requestAnimationFrame(() => {
      input.focus();
      input.select();
    });
  }

  function closeSearchModal() {
    const modal = document.getElementById('search-modal');
    if (!modal) return;
    state.searchOpen = false;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // ==================== 离线精确分数「矩阵分步演算器」UI ====================
  const LAB_HINTS = {
    rref: '每行一行，元素间用空格或逗号分隔（支持整数、分数如 -2/3，最多 6×6）：',
    inv: '输入 n×n 方阵（最多 6×6），自动拼合 (A | E) 仅作初等行变换化为 (E | A⁻¹)：',
    det: '输入 n×n 方阵（最多 6×6），采用“对换变号、倍加不变”化上三角形求精确行列式：',
    hom: '输入齐次线性方程组 Ax = 0 的系数矩阵 A（最多 6×6），自动求行最简形与最简整数基础解系：',
    nonhom: '输入增广矩阵 (A | b)（最后一列自动作右端常数列 b，最多 6×6），完整判定无解/唯一解/通解：',
    schmidt: '按列输入线性无关向量组（第 j 列为 α_j，最多 6×6），自动正交化并输出标准正交向量组：'
  };

  function setLabMode(mode) {
    state.labMode = mode;
    document.querySelectorAll('[data-lab-mode]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.labMode === mode);
    });
    const hint = document.getElementById('lab-input-hint');
    if (hint && LAB_HINTS[mode]) hint.textContent = LAB_HINTS[mode];
  }

  function runMatrixLab() {
    const input = document.getElementById('lab-matrix-input');
    const out = document.getElementById('lab-output');
    if (!input || !out || !window.LA_LAB) return;
    try {
      const res = window.LA_LAB.run(state.labMode, input.value);
      const stepsHtml = res.steps.map((st, idx) => `<div class="draft-step-row">
        <div class="draft-step-tag">第 ${idx + 1} 步 · ${FMT.renderText(st.label)}</div>
        <div class="draft-step-body">
          <div>${FMT.renderText(st.desc)}</div>
          ${FMT.renderText(st.tex)}
        </div>
      </div>`).join('');

      out.innerHTML = `<div class="lab-result-title">${FMT.renderText(res.title)}</div>
        <div class="method-example-sheet">
          <div class="draft-steps">${stepsHtml}</div>
          <div class="draft-verify">
            <span class="draft-verify-label">精确结论</span>
            <div class="draft-verify-body">${FMT.renderText(res.conclusion)}</div>
          </div>
        </div>`;
      markScrollableMathBlocks(out);
    } catch (err) {
      out.innerHTML = `<div class="lab-error-box">⚠ ${FMT.renderText(err && err.message ? err.message : '输入格式有误，请检查矩阵行列是否对齐')}</div>`;
    }
  }

  function initLabModal() {
    const presetsRow = document.getElementById('lab-presets-row');
    if (presetsRow && window.LA_LAB && Array.isArray(window.LA_LAB.PRESETS)) {
      presetsRow.innerHTML = `<span class="quick-tag-label">教材例题一键填入：</span>` +
        window.LA_LAB.PRESETS.map((p, idx) =>
          `<button type="button" class="quick-tag-chip" data-lab-preset="${idx}">${FMT.escapeHtml(p.name)}</button>`
        ).join('');

      presetsRow.querySelectorAll('[data-lab-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = window.LA_LAB.PRESETS[Number(btn.dataset.labPreset)];
          if (!p) return;
          setLabMode(p.mode);
          const ta = document.getElementById('lab-matrix-input');
          if (ta) ta.value = p.text;
          runMatrixLab();
        });
      });
    }

    document.querySelectorAll('[data-lab-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        setLabMode(btn.dataset.labMode);
        const ta = document.getElementById('lab-matrix-input');
        if (ta && ta.value.trim()) runMatrixLab();
      });
    });

    document.getElementById('btn-lab-run')?.addEventListener('click', runMatrixLab);
    document.getElementById('btn-lab-clear')?.addEventListener('click', () => {
      const ta = document.getElementById('lab-matrix-input');
      const out = document.getElementById('lab-output');
      if (ta) { ta.value = ''; ta.focus(); }
      if (out) out.innerHTML = `<div class="reviewed-empty">已清空矩阵，可输入新矩阵或点击上方教材例题一键填入。</div>`;
    });
    document.getElementById('lab-matrix-input')?.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
        ev.preventDefault();
        runMatrixLab();
      }
    });
    document.getElementById('btn-open-lab')?.addEventListener('click', () => openLabModal());
    document.getElementById('lab-backdrop')?.addEventListener('click', closeLabModal);
    document.getElementById('btn-lab-close')?.addEventListener('click', closeLabModal);
  }

  function openLabModal(presetMode) {
    const modal = document.getElementById('lab-modal');
    const ta = document.getElementById('lab-matrix-input');
    if (!modal) return;
    if (state.searchOpen) closeSearchModal();
    state.labOpen = true;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (presetMode) setLabMode(presetMode);
    if (ta && !ta.value.trim() && window.LA_LAB && window.LA_LAB.PRESETS[0]) {
      const p0 = window.LA_LAB.PRESETS[0];
      setLabMode(p0.mode);
      ta.value = p0.text;
      runMatrixLab();
    }
    requestAnimationFrame(() => ta && ta.focus());
  }

  function closeLabModal() {
    const modal = document.getElementById('lab-modal');
    if (!modal) return;
    state.labOpen = false;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // ==================== 宽公式点击放大灯箱 ====================
  function applyFormulaZoom() {
    const inner = document.querySelector('#formula-modal-stage .formula-zoom-inner');
    const lbl = document.getElementById('fz-pct-label');
    if (inner) inner.style.setProperty('--fz', String(state.formulaZoom));
    if (lbl) lbl.textContent = `${Math.round(state.formulaZoom * 100)}%`;
  }

  function openFormulaModal(displayWrapEl) {
    const modal = document.getElementById('formula-modal');
    const stage = document.getElementById('formula-modal-stage');
    if (!modal || !stage || !displayWrapEl) return;
    state.formulaOpen = true;
    state.formulaZoom = window.innerWidth <= 680 ? 1.15 : 1.3;
    const katexDisp = displayWrapEl.querySelector('.katex-display');
    const innerHtml = katexDisp ? katexDisp.outerHTML : displayWrapEl.innerHTML;
    stage.innerHTML = `<div class="formula-zoom-inner">${innerHtml}</div>`;
    applyFormulaZoom();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeFormulaModal() {
    const modal = document.getElementById('formula-modal');
    if (!modal) return;
    state.formulaOpen = false;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function initFormulaZoom() {
    document.body.addEventListener('click', (ev) => {
      const wrap = ev.target && ev.target.closest('.katex-display-wrap');
      if (!wrap) return;
      if (wrap.closest('#formula-modal')) return;
      // 若处于挖空隐藏状态，交由挖空翻开事件处理，不弹出放大镜
      const clozeCard = wrap.closest('.cloze-on');
      const hiddenTerm = wrap.closest('.key-term:not(.revealed)');
      if (clozeCard && hiddenTerm) return;
      const sel = window.getSelection ? window.getSelection().toString() : '';
      if (sel && sel.trim().length > 0) return;
      openFormulaModal(wrap);
    });

    document.getElementById('formula-backdrop')?.addEventListener('click', closeFormulaModal);
    document.getElementById('btn-fz-close')?.addEventListener('click', closeFormulaModal);
    document.getElementById('btn-fz-in')?.addEventListener('click', () => {
      state.formulaZoom = Math.min(2.0, +(state.formulaZoom + 0.15).toFixed(2));
      applyFormulaZoom();
    });
    document.getElementById('btn-fz-out')?.addEventListener('click', () => {
      state.formulaZoom = Math.max(0.85, +(state.formulaZoom - 0.15).toFixed(2));
      applyFormulaZoom();
    });
    document.getElementById('btn-fz-reset')?.addEventListener('click', () => {
      state.formulaZoom = window.innerWidth <= 680 ? 1.15 : 1.3;
      applyFormulaZoom();
    });
  }

  // ==================== 学习进度 JSON 导出 / 导入同步 ====================
  function exportBackupJson() {
    const payload = {
      app: 'linalg-handbook',
      version: 2,
      exportedAt: new Date().toISOString(),
      done: Array.from(state.doneSet),
      bookmarks: Array.from(state.bookmarkSet),
      wrong: state.wrongMap,
      quizAns: state.quizAnsMap,
      lastRead: state.lastRead,
      theme: state.theme
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const a = document.createElement('a');
    a.href = url;
    a.download = `linalg-progress-${ymd}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`✓ 已导出备份（已复习 ${state.doneSet.size} 节、收藏 ${state.bookmarkSet.size}、错题 ${getWrongKeys().length}）`);
  }

  function importBackupFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (!data || typeof data !== 'object') throw new Error('无效 JSON 格式');
        if (Array.isArray(data.done)) {
          data.done.forEach(id => { if (BOOK.topicMap[id]) state.doneSet.add(id); });
          saveDone();
        }
        if (Array.isArray(data.bookmarks)) {
          data.bookmarks.forEach(id => { if (BOOK.topicMap[id]) state.bookmarkSet.add(id); });
          saveBookmarks();
        }
        if (data.wrong && typeof data.wrong === 'object') {
          for (const k of Object.keys(data.wrong)) {
            const rec = data.wrong[k];
            if (rec && BOOK.topicMap[rec.topicId] && BOOK.topicMap[rec.topicId].quizzes[rec.qi]) {
              state.wrongMap[k] = rec;
            }
          }
          saveWrong();
        }
        if (data.quizAns && typeof data.quizAns === 'object') {
          Object.assign(state.quizAnsMap, data.quizAns);
          saveQuizAns();
        }
        if (data.lastRead && data.lastRead.topicId && BOOK.topicMap[data.lastRead.topicId]) {
          state.lastRead = data.lastRead;
          try { localStorage.setItem(STORAGE_LAST, JSON.stringify(state.lastRead)); } catch (e) {}
        }
        if (data.theme === 'dark' || data.theme === 'light') {
          state.theme = data.theme;
          try { localStorage.setItem(STORAGE_THEME, state.theme); } catch (e) {}
          applyTheme();
        }
        refreshAllProgressUI();
        showToast(`✓ 已合并恢复进度：已复习 ${state.doneSet.size} 节 · 收藏 ${state.bookmarkSet.size} · 错题 ${getWrongKeys().length}`);
      } catch (e) {
        showToast('导入失败：请选择有效的线代笔记 JSON 备份文件');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // ==================== 手机底栏、全局挖空与路由 ====================
  function syncMobileBottomBar() {
    const bar = document.getElementById('mobile-bottom-bar');
    if (!bar) return;
    if (state.route !== 'topic' || !state.topicId || !BOOK.topicMap[state.topicId]) {
      bar.classList.remove('active');
      bar.style.display = 'none';
      return;
    }
    bar.style.display = '';
    bar.classList.add('active');

    const trackOrder = getTrackOrder(state.topicId);
    const idx = trackOrder.indexOf(state.topicId);
    const prevBtn = document.getElementById('mbar-prev');
    const nextBtn = document.getElementById('mbar-next');
    const clozeBtn = document.getElementById('mbar-cloze');
    const doneBtn = document.getElementById('mbar-done');

    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx < 0 || idx >= trackOrder.length - 1;
    if (clozeBtn) {
      clozeBtn.textContent = state.globalCloze ? '显示' : '挖空';
      clozeBtn.classList.toggle('active-ink', state.globalCloze);
    }
    if (doneBtn) {
      const done = state.doneSet.has(state.topicId);
      doneBtn.textContent = done ? '✓ 已完' : '○ 完成';
      doneBtn.classList.toggle('active-ink', done);
    }
  }

  function updateGlobalClozeBtn() {
    const btn = document.getElementById('btn-global-cloze');
    const lbl = document.getElementById('global-cloze-label');
    if (btn && lbl) {
      if (state.route !== 'topic') {
        btn.style.display = 'none';
      } else {
        btn.style.display = 'inline-flex';
        btn.classList.toggle('active-ink', state.globalCloze);
        lbl.textContent = state.globalCloze ? '显示全部重点' : '一键挖空练习';
      }
    }
    syncMobileBottomBar();
  }

  function toggleGlobalCloze() {
    const wrap = document.getElementById('content-wrap');
    if (!wrap) return;
    state.globalCloze = !state.globalCloze;
    wrap.querySelectorAll('[data-cloze-card]').forEach(card => {
      card.classList.toggle('cloze-on', state.globalCloze);
      card.querySelectorAll('.key-term').forEach(el => el.classList.remove('revealed'));
      const btn = card.querySelector('[data-card-cloze]');
      if (btn) {
        const isMethodBtn = btn.classList.contains('method-head-btn');
        btn.textContent = state.globalCloze
          ? (isMethodBtn ? '显示重点' : '显示本卡重点')
          : (isMethodBtn ? '遮挡重点' : '遮挡本卡重点');
        btn.classList.toggle('active-ink', state.globalCloze);
      }
    });
    updateGlobalClozeBtn();
  }

  function handleRoute() {
    const raw = (window.location.hash || '#/home').replace(/^#\/?/, '');
    const parts = raw.split('/');
    const route = parts[0] || 'home';
    const arg = parts[1] || null;

    const wrap = document.getElementById('content-wrap');
    const crumb = document.getElementById('topbar-crumb');

    if (route === 'topic' && arg && BOOK.topicMap[arg]) {
      state.route = 'topic';
      state.topicId = arg;
      const t = BOOK.topicMap[arg];
      state.openChapters.add(t.chapterId);
      state.openSections.add(t.sectionId);
      saveLastRead(arg);
      if (crumb) {
        crumb.innerHTML = `${FMT.renderTitle(t.chapterTitle)} · ${FMT.renderTitle((t.num ? t.num + ' ' : '') + t.title)}`;
      }
      renderTopic(wrap, arg);
    } else {
      state.route = 'home';
      state.topicId = null;
      if (crumb) crumb.textContent = '线性代数（第三版）· 极简知识与计算手册';
      renderHome(wrap, true);
      updateGlobalClozeBtn();
    }

    renderSidebar();
    renderStudyDrawer();
    syncMobileBottomBar();
    scrollActiveTopicIntoView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (ev) => {
      const target = ev.target;
      const inInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      // 弹窗 ESC 优先级：公式放大镜 > 矩阵演算器 > 搜索弹窗
      if (state.formulaOpen) {
        if (ev.key === 'Escape') { ev.preventDefault(); closeFormulaModal(); }
        return;
      }

      if (state.labOpen) {
        if (ev.key === 'Escape') { ev.preventDefault(); closeLabModal(); }
        return;
      }

      // Ctrl+K / Cmd+K 任何时候都能开关快搜
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        if (state.searchOpen) closeSearchModal();
        else openSearchModal();
        return;
      }

      // 搜索弹窗打开时的键盘导航
      if (state.searchOpen) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          closeSearchModal();
        } else if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          if (state.searchResults.length) {
            state.searchSelectedIdx = (state.searchSelectedIdx + 1) % state.searchResults.length;
            renderSearchResults();
            document.querySelector('.search-item.is-selected')?.scrollIntoView({ block: 'nearest' });
          }
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          if (state.searchResults.length) {
            state.searchSelectedIdx = (state.searchSelectedIdx - 1 + state.searchResults.length) % state.searchResults.length;
            renderSearchResults();
            document.querySelector('.search-item.is-selected')?.scrollIntoView({ block: 'nearest' });
          }
        } else if (ev.key === 'Enter') {
          const hit = state.searchResults[state.searchSelectedIdx];
          if (hit) {
            ev.preventDefault();
            closeSearchModal();
            window.location.hash = `#/topic/${hit.item.id}`;
          }
        }
        return;
      }

      if (inInput || ev.ctrlKey || ev.metaKey || ev.altKey) return;

      if (ev.key === '/') {
        ev.preventDefault();
        openSearchModal();
      } else if (ev.key.toLowerCase() === 'm') {
        ev.preventDefault();
        openLabModal();
      } else if (ev.key === 'Escape') {
        if (isDrawerViewport() && !state.sidebarHidden) {
          state.sidebarHidden = true;
          applySidebarVisibility();
        } else if (state.drawerTab) {
          state.drawerTab = null;
          renderStudyDrawer();
        }
      } else if (ev.key.toLowerCase() === 'b') {
        state.sidebarHidden = !state.sidebarHidden;
        if (!isDrawerViewport()) {
          try { localStorage.setItem(STORAGE_SIDEBAR, state.sidebarHidden ? '1' : '0'); } catch (e) {}
        }
        applySidebarVisibility();
      } else if (state.route === 'topic' && state.topicId) {
        const trackOrder = getTrackOrder(state.topicId);
        const idx = trackOrder.indexOf(state.topicId);
        if (ev.key === 'ArrowLeft' && idx > 0) {
          window.location.hash = `#/topic/${trackOrder[idx - 1]}`;
        } else if (ev.key === 'ArrowRight' && idx >= 0 && idx < trackOrder.length - 1) {
          window.location.hash = `#/topic/${trackOrder[idx + 1]}`;
        } else if (ev.key.toLowerCase() === 'c') {
          toggleGlobalCloze();
        } else if (ev.key.toLowerCase() === 'd') {
          toggleDone(state.topicId);
        } else if (ev.key.toLowerCase() === 's') {
          toggleBookmark(state.topicId);
        }
      }
    });
  }

  function setupTouchGestures() {
    let startX = 0, startY = 0, tracking = false;
    document.addEventListener('touchstart', (ev) => {
      if (!isDrawerViewport() || ev.touches.length !== 1 || state.searchOpen || state.labOpen || state.formulaOpen) return;
      const t = ev.touches[0];
      // 若手指落在可横向滚动的公式框或表格内且侧栏当前关闭，不拦截滑动
      if (state.sidebarHidden && ev.target && ev.target.closest('.katex-display-wrap, .simple-table-wrap')) {
        tracking = false;
        return;
      }
      startX = t.clientX;
      startY = t.clientY;
      tracking = (state.sidebarHidden && startX <= 30) || (!state.sidebarHidden);
    }, { passive: true });

    document.addEventListener('touchend', (ev) => {
      if (!tracking || !ev.changedTouches.length) return;
      tracking = false;
      const t = ev.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = Math.abs(t.clientY - startY);
      if (dy > 55) return;
      if (state.sidebarHidden && dx > 55) {
        state.sidebarHidden = false;
        applySidebarVisibility();
      } else if (!state.sidebarHidden && dx < -55) {
        state.sidebarHidden = true;
        applySidebarVisibility();
      }
    }, { passive: true });
  }

  function registerPwa() {
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (ev) => {
      ev.preventDefault();
      state.installPromptEvent = ev;
      if (state.route === 'home') {
        const wrap = document.getElementById('content-wrap');
        if (wrap) renderHome(wrap, false);
      }
    });
  }

  function init() {
    loadState();
    applyTheme();
    applySidebarVisibility();
    buildSearchIndex();
    setupKeyboardShortcuts();
    setupTouchGestures();
    initLabModal();
    initFormulaZoom();
    registerPwa();

    // 进度 JSON 导入
    const importInput = document.getElementById('import-backup-input');
    importInput?.addEventListener('change', () => {
      const f = importInput.files && importInput.files[0];
      if (f) importBackupFile(f);
      importInput.value = '';
    });

    // 悬浮回到顶部按钮
    const backTopBtn = document.getElementById('btn-back-top');
    if (backTopBtn) {
      const syncBackTop = () => {
        backTopBtn.classList.toggle('visible', window.scrollY > 360);
      };
      window.addEventListener('scroll', syncBackTop, { passive: true });
      backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      syncBackTop();
    }

    document.getElementById('btn-toggle-sidebar')?.addEventListener('click', () => {
      state.sidebarHidden = !state.sidebarHidden;
      if (!isDrawerViewport()) {
        try { localStorage.setItem(STORAGE_SIDEBAR, state.sidebarHidden ? '1' : '0'); } catch (e) {}
      }
      applySidebarVisibility();
    });

    document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
    document.getElementById('btn-open-search')?.addEventListener('click', () => openSearchModal());
    document.getElementById('search-backdrop')?.addEventListener('click', closeSearchModal);
    document.getElementById('btn-search-close')?.addEventListener('click', closeSearchModal);

    const searchInput = document.getElementById('search-input');
    searchInput?.addEventListener('input', () => runSearch(searchInput.value));
    document.getElementById('btn-search-clear')?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        runSearch('');
        searchInput.focus();
      }
    });
    document.querySelectorAll('[data-qtag]').forEach(chip => {
      chip.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = chip.dataset.qtag;
          runSearch(chip.dataset.qtag);
          searchInput.focus();
        }
      });
    });

    // 侧栏 3 标签切换（已复习 / 收藏 / 错题本）
    document.querySelectorAll('[data-drawer-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.drawerTab;
        state.drawerTab = state.drawerTab === tab ? null : tab;
        renderStudyDrawer();
      });
    });

    document.getElementById('sidebar-scrim')?.addEventListener('click', () => {
      state.sidebarHidden = true;
      applySidebarVisibility();
    });

    document.getElementById('btn-global-cloze')?.addEventListener('click', toggleGlobalCloze);

    // 手机单手底栏
    document.getElementById('mbar-menu')?.addEventListener('click', () => {
      state.sidebarHidden = !state.sidebarHidden;
      applySidebarVisibility();
    });
    document.getElementById('mbar-prev')?.addEventListener('click', () => {
      const trackOrder = getTrackOrder(state.topicId);
      const idx = trackOrder.indexOf(state.topicId);
      if (idx > 0) window.location.hash = `#/topic/${trackOrder[idx - 1]}`;
    });
    document.getElementById('mbar-next')?.addEventListener('click', () => {
      const trackOrder = getTrackOrder(state.topicId);
      const idx = trackOrder.indexOf(state.topicId);
      if (idx >= 0 && idx < trackOrder.length - 1) window.location.hash = `#/topic/${trackOrder[idx + 1]}`;
    });
    document.getElementById('mbar-cloze')?.addEventListener('click', toggleGlobalCloze);
    document.getElementById('mbar-done')?.addEventListener('click', () => {
      if (state.topicId) toggleDone(state.topicId);
    });

    window.addEventListener('resize', () => {
      const wrap = document.getElementById('content-wrap');
      if (wrap && state.route === 'topic') markScrollableMathBlocks(wrap);
    });

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  init();
})();
