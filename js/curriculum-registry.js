// 线性代数教材三级目录注册中心：大章节 (Chapter) -> 子章节 (Section) -> 子知识点 (Topic)
// 严格同步陈建龙等《线性代数（第三版）》目录结构
(function () {
  const chapters = [];
  const topicMap = Object.create(null);
  const topicOrder = [];

  /**
   * 构造单个知识点对象
   * @param {string} id 唯一标识
   * @param {string} num 节号，如 '1.1.1'
   * @param {string} title 知识点标题（带 * 表示教材选学内容）
   * @param {string} summary 一句话定位摘要
   * @param {Array} points 核心定义、定理、公式与对比表（字符串或 { table: { headers, rows } }）
   * @param {Object|null} method 主具体计算方法卡片 { tag, title, tip, steps: [], example: { problem, derivation: [], verify } }
   * @param {Array} distinctions 易混概念辨析与避坑提醒 [ [tag, title, body], ... ]
   * @param {Array} quizzes 经典自测题 [ { q, formula?, opts: [], ans: 0..3, exp }, ... ]
   * @param {Array} extraMethods 可折叠的拓展计算技巧与高频题型解法数组
   */
  function T(id, num, title, summary, points, method, distinctions, quizzes, extraMethods) {
    return {
      id,
      num,
      title,
      summary,
      points: points || [],
      method: method || null,
      extraMethods: extraMethods || [],
      distinctions: distinctions || [],
      quizzes: quizzes || []
    };
  }

  // 构造包含多个子知识点的子章节
  function S(id, num, title, topics) {
    return { id, num, title, isLeaf: false, topics };
  }

  // 构造无下级拆分的独立节（直接可点击进入，如 3.4 / 4.1 / 4.2 / 4.3 / 4.5 / 4.6 / 5.4 / 5.5）
  function L(id, num, title, summary, points, method, distinctions, quizzes, extraMethods) {
    return {
      id,
      num,
      title,
      isLeaf: true,
      topic: T(id, num, title, summary, points, method, distinctions, quizzes, extraMethods)
    };
  }

  function registerChapter(ch) {
    chapters.push(ch);
    for (const sec of ch.sections) {
      if (sec.isLeaf && sec.topic) {
        const t = sec.topic;
        t.chapterId = ch.id;
        t.chapterTitle = ch.title;
        t.sectionId = sec.id;
        t.sectionTitle = `${sec.num} ${sec.title}`.trim();
        topicMap[t.id] = t;
        topicOrder.push(t.id);
      } else if (Array.isArray(sec.topics)) {
        for (const t of sec.topics) {
          t.chapterId = ch.id;
          t.chapterTitle = ch.title;
          t.sectionId = sec.id;
          t.sectionTitle = `${sec.num} ${sec.title}`.trim();
          topicMap[t.id] = t;
          topicOrder.push(t.id);
        }
      }
    }
  }

  window.LA_BOOK = {
    chapters,
    topicMap,
    topicOrder,
    registerChapter,
    T,
    S,
    L
  };
})();
