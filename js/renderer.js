// 线性代数公式与重点文本渲染器：支持 KaTeX 离线渲染（$...$ / $$...$$）、`行内记号`、**加粗** 与 ==重点挖空==
(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMath(expr, displayMode) {
    const cleanExpr = String(expr).trim();
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        const html = window.katex.renderToString(cleanExpr, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false,
          trust: false
        });
        if (displayMode) {
          return `<div class="katex-display-wrap">${html}</div>`;
        }
        return `<span class="math-inline">${html}</span>`;
      } catch (e) {
        // 回退到安全文本显示
      }
    }
    if (displayMode) {
      return `<div class="katex-display-wrap"><code class="inline-code">${escapeHtml(cleanExpr)}</code></div>`;
    }
    return `<code class="inline-code">${escapeHtml(cleanExpr)}</code>`;
  }

  // 解析正文：先保护 $$块公式$$、$行内公式$、与 `行内代码`，防止内部的 = 或 * 干扰 ==重点== 匹配
  function renderText(text) {
    if (text === null || text === undefined) return '';
    const stash = [];
    const put = (html) => {
      const idx = stash.length;
      stash.push(html);
      return `\u0002M${idx}\u0002`;
    };

    let s = String(text);

    // 1. 保护 $$...$$ 块级公式
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => put(renderMath(expr, true)));

    // 2. 保护 $...$ 行内公式（避免误匹配空串）
    s = s.replace(/\$([^$\n]+?)\$/g, (_, expr) => put(renderMath(expr, false)));

    // 3. 保护 `行内代码/记号`
    s = s.replace(/`([^`]+)`/g, (_, c) => put(`<code class="inline-code">${escapeHtml(c)}</code>`));

    // 4. 转义剩余纯文本 HTML 特殊字符
    s = escapeHtml(s);

    // 5. 解析 ==重点加黑加粗（挖空模式下自动遮挡，连同内部 KaTeX 公式一并隐藏）==
    s = s.replace(/==([\s\S]+?)==/g, '<span class="key-term" role="button" tabindex="0" title="挖空模式下点击可单独揭晓/重新遮挡">$1</span>');

    // 6. 解析 **加粗**
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // 7. 支持显式换行 \n
    s = s.replace(/\n/g, '<br/>');

    // 8. 还原公式与代码占位符（支持嵌套占位符一次还原）
    s = s.replace(/\u0002M(\d+)\u0002/g, (_, i) => stash[Number(i)]);
    return s;
  }

  // 渲染纯展示标题（支持标题中含有 $n$ 等行内数学符号，如 "第2章 $n$ 维向量"）
  function renderTitle(text) {
    if (!text) return '';
    const s = String(text);
    if (!s.includes('$')) return escapeHtml(s);
    const stash = [];
    let out = s.replace(/\$([^$\n]+?)\$/g, (_, expr) => {
      const idx = stash.length;
      stash.push(renderMath(expr, false));
      return `\u0002T${idx}\u0002`;
    });
    out = escapeHtml(out).replace(/\u0002T(\d+)\u0002/g, (_, i) => stash[Number(i)]);
    return out;
  }

  window.LA_FMT = {
    escapeHtml,
    renderMath,
    renderText,
    renderTitle
  };
})();
