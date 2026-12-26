// 线性代数极简黑白学习手册主引擎：
// 三级大框折叠目录、计划书圆圈划除、可展开已复习层级清单、章节一键全标/取消、
// 可折叠具体计算方法与分步手算草稿纸演算、一键挖空练习（支持遮挡公式）与自测题
(function () {
  const BOOK = window.LA_BOOK;
  const FMT = window.LA_FMT;

  const STORAGE_DONE = 'linalg_book_done_v1';
  const STORAGE_SIDEBAR = 'linalg_book_sidebar_hidden_v1';

  const state = {
    route: 'home',
    topicId: null,
    doneSet: new Set(),
    openChapters: new Set(['ch1']),
    openSections: new Set(['s1-1']),
    sidebarHidden: false,
    globalCloze: false,
    reviewedDrawerOpen: false,
    homeReviewedOpen: false,
    revOpenCh: new Set(),
    revOpenSec: new Set(),
    installPromptEvent: null
  };

  function isDrawerViewport() {
    return window.innerWidth <= 1023;
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]');
      if (Array.isArray(raw)) raw.forEach(id => state.doneSet.add(id));
    } catch (e) {}
    try {
      const saved = localStorage.getItem(STORAGE_SIDEBAR);
      // 手机与竖屏平板默认先收起抽屉，避免遮挡阅读画布；桌面宽屏默认展开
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
    try {
      localStorage.setItem(STORAGE_DONE, JSON.stringify(Array.from(state.doneSet)));
    } catch (e) {}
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

  function toggleDone(topicId) {
    if (state.doneSet.has(topicId)) state.doneSet.delete(topicId);
    else state.doneSet.add(topicId);
    saveDone();
    refreshAllProgressUI();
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
    renderReviewedDrawer();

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
      syncMobileBottomBar();
    }
  }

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
      if (chDoneCount > 0) {
        groups.push({ ch, chDoneCount, secItems });
      }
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
              <div class="rev-topic-item" data-rev-nav="${t.id}">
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
                ${item.topics.map(t => `<div class="rev-topic-item" data-rev-nav="${t.id}">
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

  function bindReviewedTreeEvents(container, rerenderFn) {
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
    container.querySelectorAll('[data-rev-nav]').forEach(item => {
      item.addEventListener('click', () => {
        window.location.hash = `#/topic/${item.dataset.revNav}`;
        if (isDrawerViewport()) {
          state.sidebarHidden = true;
          applySidebarVisibility();
        }
      });
    });
  }

  function renderReviewedDrawer() {
    const drawer = document.getElementById('reviewed-drawer');
    const body = document.getElementById('reviewed-drawer-body');
    const progBtn = document.getElementById('sidebar-progress');
    if (progBtn) {
      progBtn.textContent = `${state.doneSet.size} / ${BOOK.topicOrder.length} 已复习 ${state.reviewedDrawerOpen ? '▴' : '▾'}`;
      progBtn.classList.toggle('is-open', state.reviewedDrawerOpen);
    }
    if (!drawer || !body) return;
    drawer.classList.toggle('open', state.reviewedDrawerOpen);
    drawer.setAttribute('aria-hidden', state.reviewedDrawerOpen ? 'false' : 'true');
    if (!state.reviewedDrawerOpen) return;

    body.innerHTML = `
      <div class="reviewed-drawer-head">
        <span>已复习清单（按章节→子章节收纳）</span>
        <button class="ch-batch-btn" type="button" id="btn-close-rev-drawer">收起</button>
      </div>
      ${buildReviewedTreeHtml('sb')}
    `;
    body.querySelector('#btn-close-rev-drawer')?.addEventListener('click', () => {
      state.reviewedDrawerOpen = false;
      renderReviewedDrawer();
    });
    bindReviewedTreeEvents(body, renderReviewedDrawer);
  }

  function renderSidebar() {
    const tree = document.getElementById('sidebar-tree');
    const progBtn = document.getElementById('sidebar-progress');
    if (progBtn) {
      progBtn.textContent = `${state.doneSet.size} / ${BOOK.topicOrder.length} 已复习 ${state.reviewedDrawerOpen ? '▴' : '▾'}`;
      progBtn.classList.toggle('is-open', state.reviewedDrawerOpen);
    }
    if (!tree) return;

    let html = '';
    for (const ch of BOOK.chapters) {
      const chOpen = state.openChapters.has(ch.id);
      const { done, total } = countChapterProgress(ch);
      const allDone = done === total && total > 0;
      const noneDone = done === 0;

      html += `<div class="tree-chapter">
        <div class="tree-ch-box ${chOpen ? 'is-open' : ''}" role="button" tabindex="0" data-toggle-ch="${ch.id}">
          <span class="tree-ch-left">
            <span class="tree-arrow">▶</span>
            <span>${FMT.renderTitle(ch.title)}</span>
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
          const isActive = state.route === 'topic' && state.topicId === t.id;
          const displayTitle = `${sec.num ? sec.num + ' ' : ''}${sec.title}`;
          html += `<div class="tree-section">
            <div class="tree-sec-box tree-leaf-box ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" data-nav-topic="${t.id}" data-done-card="${t.id}">
              <span class="tree-topic-link" style="font-size:14px;font-weight:700;">
                <span class="topic-label-text">${FMT.renderTitle(displayTitle)}</span>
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
            const isActive = state.route === 'topic' && state.topicId === t.id;
            html += `<div class="tree-topic-box ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" data-nav-topic="${t.id}" data-done-card="${t.id}">
              <span class="tree-topic-link">
                <span class="topic-label-text">${FMT.escapeHtml(t.num)} ${FMT.renderTitle(t.title)}</span>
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

  function renderHome(wrap, animate = true) {
    const total = BOOK.topicOrder.length;
    const done = state.doneSet.size;

    let cardsHtml = '';
    for (const ch of BOOK.chapters) {
      const p = countChapterProgress(ch);
      const allDone = p.done === p.total && p.total > 0;
      const noneDone = p.done === 0;
      let secsHtml = '';
      for (const sec of ch.sections) {
        if (sec.isLeaf) {
          const t = sec.topic;
          const isDone = state.doneSet.has(t.id);
          secsHtml += `<div class="home-sec-block">
            <div class="home-topic-chips">
              <div class="home-topic-card ${isDone ? 'is-done' : ''}" data-home-nav="${t.id}" data-done-card="${t.id}">
                <span class="topic-label-text">${FMT.renderTitle((sec.num ? sec.num + ' ' : '') + sec.title)}</span>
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
                return `<div class="home-topic-card ${isDone ? 'is-done' : ''}" data-home-nav="${t.id}" data-done-card="${t.id}">
                  <span class="topic-label-text">${FMT.escapeHtml(t.num)} ${FMT.renderTitle(t.title)}</span>
                  <button class="plan-circle ${isDone ? 'checked' : ''}" type="button" data-home-circle="${t.id}" title="标记复习完成">${isDone ? '✓' : ''}</button>
                </div>`;
              }).join('')}
            </div>
          </div>`;
        }
      }

      const poemHtml = ch.poem
        ? `<div class="home-ch-poem">${FMT.escapeHtml(ch.poem)}</div>`
        : '';

      cardsHtml += `<article class="home-chapter-card">
        <div class="home-ch-head">
          <h2 class="home-ch-title">${FMT.renderTitle(ch.title)}</h2>
          <div class="home-ch-actions">
            <span class="tree-count-pill">${p.done}/${p.total}</span>
            <button class="ch-batch-btn ${allDone ? 'is-muted' : ''}" type="button" data-home-mark-all="${ch.id}" title="一键标注本章全部完成">一键全标</button>
            <button class="ch-batch-btn ${noneDone ? 'is-muted' : ''}" type="button" data-home-clear-all="${ch.id}" title="一键取消本章复习标注">一键取消</button>
          </div>
        </div>
        <p class="home-ch-desc">${FMT.renderText(ch.desc || '')}</p>
        ${poemHtml}
        ${secsHtml}
      </article>`;
    }

    wrap.innerHTML = `<div class="${animate ? 'page-animate' : ''}">
      <section class="home-hero">
        <span class="home-eyebrow">陈建龙《线性代数（第三版）》同步手册</span>
        <h1>简洁专注 · 像翻演草笔记一样吃透线性代数</h1>
        <p>严格同步教材目录（第 1 章至第 5 章及全书串联附录），完整收录定义定理、<strong>具体计算方法与不跳步手算演算</strong>、易混辨析与交互自测。点击右侧小圆圈即可划掉已复习知识点；进入任意节后可点击顶栏<strong>一键挖空练习</strong>遮挡重点概念与核心公式。</p>
        <div class="home-stats-row">
          <span class="stat-pill">共 ${BOOK.chapters.length} 个章节模块</span>
          <span class="stat-pill">共 ${total} 个细化知识点</span>
          <button class="stat-pill-btn ${state.homeReviewedOpen ? 'is-open' : ''}" id="btn-home-reviewed" type="button" title="点击按章节→子章节展开查看已复习的知识点">
            已复习 ${done} / ${total} 个知识点 ${state.homeReviewedOpen ? '▴ 收起清单' : '▾ 展开已复习'}
          </button>
          ${state.installPromptEvent ? `<button class="stat-pill-btn" id="btn-pwa-install" type="button">⬇ 安装到桌面 / 离线 App</button>` : ''}
        </div>
        <div class="home-reviewed-panel ${state.homeReviewedOpen ? 'open' : ''}" id="home-reviewed-panel">
          ${state.homeReviewedOpen ? buildReviewedTreeHtml('hm') : ''}
        </div>
      </section>

      <section class="home-chapter-grid">
        ${cardsHtml}
      </section>
    </div>`;

    const homeRevBtn = wrap.querySelector('#btn-home-reviewed');
    const homeRevPanel = wrap.querySelector('#home-reviewed-panel');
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
    if (homeRevBtn) {
      homeRevBtn.addEventListener('click', () => {
        state.homeReviewedOpen = !state.homeReviewedOpen;
        renderHome(wrap, false);
      });
    }
    if (homeRevPanel && state.homeReviewedOpen) {
      bindReviewedTreeEvents(homeRevPanel, () => renderHome(wrap, false));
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

  // 生成可折叠的「具体计算方法与分步手算演算」卡片
  function renderMethodCardHtml(m, clozeKey, startCollapsed) {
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

    return `<section class="method-card ${startCollapsed ? 'is-collapsed' : ''}" data-method-card data-cloze-card="${clozeKey}">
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

  function renderTopic(wrap, topicId) {
    const t = BOOK.topicMap[topicId];
    if (!t) {
      renderHome(wrap);
      return;
    }

    state.globalCloze = false;
    updateGlobalClozeBtn();

    const isDone = state.doneSet.has(t.id);
    const idx = BOOK.topicOrder.indexOf(t.id);
    const prevT = idx > 0 ? BOOK.topicMap[BOOK.topicOrder[idx - 1]] : null;
    const nextT = idx < BOOK.topicOrder.length - 1 ? BOOK.topicMap[BOOK.topicOrder[idx + 1]] : null;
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

    // 2. 主计算方法卡片（默认展开，可折叠）
    let mainMethodHtml = '';
    if (t.method) {
      mainMethodHtml = renderMethodCardHtml(t.method, 'method_main', false);
    }

    // 2.5 拓展计算技巧与高频题型解法（默认折叠收纳，点击展开）
    let extraMethodsHtml = '';
    if (t.extraMethods && t.extraMethods.length) {
      const itemsHtml = t.extraMethods.map((em, ei) =>
        renderMethodCardHtml(em, `method_extra_${ei}`, true)
      ).join('');
      extraMethodsHtml = `<section class="extra-methods-card">
        <div class="note-card-head">
          <h2 class="note-card-title"><span class="card-num-badge">算</span>进阶计算方法与高频题型套路（共 ${t.extraMethods.length} 个 · 点击展开）</h2>
          <button class="cartoon-btn small" type="button" id="btn-toggle-all-extra">全部展开</button>
        </div>
        <div class="extra-methods-list">${itemsHtml}</div>
      </section>`;
    }

    // 3. 易混概念辨析与避坑提醒
    let distHtml = '';
    if (t.distinctions && t.distinctions.length) {
      distHtml = `<section class="note-card" data-cloze-card="dist">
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

    // 4. 经典易错题与自测题
    let quizHtml = '';
    if (t.quizzes && t.quizzes.length) {
      const letters = ['A', 'B', 'C', 'D'];
      quizHtml = `<section class="note-card">
        <div class="note-card-head">
          <h2 class="note-card-title"><span class="card-num-badge">练</span>经典易错题与即时自测</h2>
          <button class="cartoon-btn small" type="button" id="btn-reset-quiz">重置做题</button>
        </div>
        <div class="quiz-list">
          ${t.quizzes.map((q, qi) => `<div class="quiz-card" data-quiz-idx="${qi}">
            <div class="quiz-q">${qi + 1}. ${FMT.renderText(q.q)}</div>
            ${q.formula ? `<div class="quiz-formula-box">${FMT.renderText(q.formula)}</div>` : ''}
            <div class="quiz-options">
              ${q.opts.map((opt, oi) => `<button class="quiz-opt" type="button" data-q="${qi}" data-opt="${oi}">
                <span class="quiz-opt-letter">${letters[oi] || oi + 1}</span>
                <span class="quiz-opt-body">${FMT.renderText(opt)}</span>
              </button>`).join('')}
            </div>
            <div class="quiz-explain" data-exp="${qi}">
              <strong>解析：</strong>${FMT.renderText(q.exp)}
            </div>
          </div>`).join('')}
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
          <button class="cartoon-btn small ${isDone ? 'active-ink' : ''}" type="button" id="btn-page-done">
            ${isDone ? '✓ 已完成复习' : '○ 标记复习完成'}
          </button>
        </div>
        <p class="topic-summary">${FMT.renderText(t.summary)}</p>
      </header>

      <section class="note-card" data-cloze-card="core">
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

    // 绑定所有计算方法卡片折叠切换
    wrap.querySelectorAll('[data-method-toggle]').forEach(head => {
      head.addEventListener('click', (ev) => {
        if (ev.target.closest('[data-stop-fold]')) return;
        const card = head.closest('[data-method-card]');
        if (!card) return;
        const collapsed = card.classList.toggle('is-collapsed');
        const lbl = head.querySelector('[data-method-fold-label]');
        if (lbl) lbl.textContent = collapsed ? '展开演算' : '收起演算';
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
      });
    }

    // 绑定页头完成标记
    const pageDoneBtn = document.getElementById('btn-page-done');
    if (pageDoneBtn) {
      pageDoneBtn.addEventListener('click', () => toggleDone(t.id));
    }

    // 绑定单卡一键挖空
    wrap.querySelectorAll('[data-card-cloze]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const key = btn.dataset.cardCloze;
        const card = wrap.querySelector(`[data-cloze-card="${key}"]`);
        if (!card) return;
        // 若是折叠中的方法卡，点遮挡重点时自动展开便于练习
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

    // 绑定点击单个遮挡重点块翻开/重新遮住
    wrap.querySelectorAll('.key-term').forEach(term => {
      const toggleTerm = () => {
        if (!term.closest('.cloze-on')) return;
        term.classList.toggle('revealed');
      };
      term.addEventListener('click', toggleTerm);
      term.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          toggleTerm();
        }
      });
    });

    // 绑定自测题选项点击
    wrap.querySelectorAll('.quiz-opt').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const qi = Number(optBtn.dataset.q);
        const oi = Number(optBtn.dataset.opt);
        const q = t.quizzes[qi];
        const card = wrap.querySelector(`.quiz-card[data-quiz-idx="${qi}"]`);
        if (!card || !q) return;

        card.querySelectorAll('.quiz-opt').forEach(b => {
          b.classList.remove('is-correct', 'is-wrong');
          const bIdx = Number(b.dataset.opt);
          if (bIdx === q.ans) b.classList.add('is-correct');
          else if (bIdx === oi && oi !== q.ans) b.classList.add('is-wrong');
        });
        const exp = card.querySelector(`[data-exp="${qi}"]`);
        if (exp) exp.classList.add('visible');
      });
    });

    const resetBtn = document.getElementById('btn-reset-quiz');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        wrap.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('is-correct', 'is-wrong'));
        wrap.querySelectorAll('.quiz-explain').forEach(e => e.classList.remove('visible'));
        showToast('已重置本节自测题');
      });
    }
  }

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

    const idx = BOOK.topicOrder.indexOf(state.topicId);
    const prevBtn = document.getElementById('mbar-prev');
    const nextBtn = document.getElementById('mbar-next');
    const clozeBtn = document.getElementById('mbar-cloze');
    const doneBtn = document.getElementById('mbar-done');

    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx < 0 || idx >= BOOK.topicOrder.length - 1;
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
    renderReviewedDrawer();
    syncMobileBottomBar();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function setupTouchGestures() {
    let startX = 0, startY = 0, tracking = false;
    document.addEventListener('touchstart', (ev) => {
      if (!isDrawerViewport() || ev.touches.length !== 1) return;
      const t = ev.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      // 仅在“从屏幕最左侧边缘右滑打开”或“侧栏已打开时左滑关闭”才接管手势，绝不干扰宽矩阵/表格横向滑动！
      tracking = (state.sidebarHidden && startX <= 34) || (!state.sidebarHidden);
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
    // 仅在 http/https 下注册离线 Service Worker（双击本地 file:// 打开时自动跳过不报错）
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
    applySidebarVisibility();
    setupTouchGestures();
    registerPwa();

    document.getElementById('btn-toggle-sidebar')?.addEventListener('click', () => {
      state.sidebarHidden = !state.sidebarHidden;
      if (!isDrawerViewport()) {
        try { localStorage.setItem(STORAGE_SIDEBAR, state.sidebarHidden ? '1' : '0'); } catch (e) {}
      }
      applySidebarVisibility();
    });

    document.getElementById('sidebar-progress')?.addEventListener('click', () => {
      state.reviewedDrawerOpen = !state.reviewedDrawerOpen;
      renderReviewedDrawer();
    });

    document.getElementById('sidebar-scrim')?.addEventListener('click', () => {
      state.sidebarHidden = true;
      applySidebarVisibility();
    });

    document.getElementById('btn-global-cloze')?.addEventListener('click', toggleGlobalCloze);

    // 绑定手机单手快捷底栏按钮
    document.getElementById('mbar-menu')?.addEventListener('click', () => {
      state.sidebarHidden = !state.sidebarHidden;
      applySidebarVisibility();
    });
    document.getElementById('mbar-prev')?.addEventListener('click', () => {
      const idx = BOOK.topicOrder.indexOf(state.topicId);
      if (idx > 0) window.location.hash = `#/topic/${BOOK.topicOrder[idx - 1]}`;
    });
    document.getElementById('mbar-next')?.addEventListener('click', () => {
      const idx = BOOK.topicOrder.indexOf(state.topicId);
      if (idx >= 0 && idx < BOOK.topicOrder.length - 1) window.location.hash = `#/topic/${BOOK.topicOrder[idx + 1]}`;
    });
    document.getElementById('mbar-cloze')?.addEventListener('click', toggleGlobalCloze);
    document.getElementById('mbar-done')?.addEventListener('click', () => {
      if (state.topicId) toggleDone(state.topicId);
    });

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  init();
})();
