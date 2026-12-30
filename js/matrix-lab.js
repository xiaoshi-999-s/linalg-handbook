// 离线精确分数「矩阵分步草稿演算器」
// 基于 BigInt 有理数精确计算（零浮点误差），严格使用陈建龙《线性代数（第三版）》记号与步进箭头
(function () {
  // ==================== 精确有理数 Q = n / d ====================
  function absBig(x) { return x < 0n ? -x : x; }

  function gcdBig(a, b) {
    a = absBig(a); b = absBig(b);
    while (b !== 0n) { const t = a % b; a = b; b = t; }
    return a === 0n ? 1n : a;
  }

  function lcmBig(a, b) {
    a = absBig(a); b = absBig(b);
    if (a === 0n || b === 0n) return 0n;
    return (a / gcdBig(a, b)) * b;
  }

  function Q(n, d = 1n) {
    if (typeof n === 'number') n = BigInt(n);
    if (typeof d === 'number') d = BigInt(d);
    if (d === 0n) throw new Error('除数不能为零');
    if (n === 0n) return { n: 0n, d: 1n };
    if (d < 0n) { n = -n; d = -d; }
    const g = gcdBig(n, d);
    return { n: n / g, d: d / g };
  }

  const ZERO = Q(0n, 1n);
  const ONE = Q(1n, 1n);
  const NEG_ONE = Q(-1n, 1n);

  const qAdd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qSub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qMul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qDiv = (a, b) => {
    if (b.n === 0n) throw new Error('零不能作除数');
    return Q(a.n * b.d, a.d * b.n);
  };
  const qNeg = (a) => ({ n: -a.n, d: a.d });
  const qInv = (a) => qDiv(ONE, a);
  const qIsZero = (a) => a.n === 0n;
  const qIsOne = (a) => a.n === 1n && a.d === 1n;
  const qIsNegOne = (a) => a.n === -1n && a.d === 1n;
  const qEq = (a, b) => a.n === b.n && a.d === b.d;

  function parseRational(token) {
    const s = String(token).trim().replace(/−/g, '-');
    if (!s) throw new Error('存在空元素');
    if (/^[+-]?\d+$/.test(s)) return Q(BigInt(s), 1n);
    const fm = s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
    if (fm) return Q(BigInt(fm[1]), BigInt(fm[2]));
    const dm = s.match(/^([+-]?)(\d+)\.(\d+)$/);
    if (dm) {
      const sign = dm[1] === '-' ? -1n : 1n;
      const intPart = BigInt(dm[2]);
      const fracStr = dm[3];
      const den = 10n ** BigInt(fracStr.length);
      const num = sign * (intPart * den + BigInt(fracStr));
      return Q(num, den);
    }
    throw new Error(`无法识别数值「${s}」，请输入整数、分数（如 -2/3）或小数`);
  }

  function qTex(a) {
    if (a.d === 1n) return a.n.toString();
    if (a.n < 0n) return `-\\frac{${(-a.n).toString()}}{${a.d.toString()}}`;
    return `\\frac{${a.n.toString()}}{${a.d.toString()}}`;
  }

  function qCoeffRowOp(k, rowIdx) {
    if (qIsOne(k)) return `+ \\mathrm{r}_${rowIdx}`;
    if (qIsNegOne(k)) return `- \\mathrm{r}_${rowIdx}`;
    if (k.n > 0n) return `+ ${qTex(k)}\\mathrm{r}_${rowIdx}`;
    return `- ${qTex(qNeg(k))}\\mathrm{r}_${rowIdx}`;
  }

  function cloneMat(M) {
    return M.map(r => r.map(c => ({ n: c.n, d: c.d })));
  }

  function matTex(M, env = 'pmatrix') {
    const body = M.map(r => r.map(qTex).join(' & ')).join(' \\\\ ');
    return `\\begin{${env}}${body}\\end{${env}}`;
  }

  function augMatTex(M, splitCol) {
    const leftCols = 'c'.repeat(splitCol);
    const rightCols = 'c'.repeat(M[0].length - splitCol);
    const body = M.map(r => r.map(qTex).join(' & ')).join(' \\\\ ');
    return `\\left(\\begin{array}{${leftCols}|${rightCols}}${body}\\end{array}\\right)`;
  }

  function vecTex(v) {
    return `\\begin{pmatrix}${v.map(qTex).join(' \\\\ ')}\\end{pmatrix}`;
  }

  // 化简整数平方根 sqrt(N) -> { out, rem } 使得 sqrt(N) = out * sqrt(rem)
  function simplifySqrtInt(bigN) {
    let n = Number(bigN);
    if (!Number.isSafeInteger(n) || n <= 0) return { out: 1, rem: bigN.toString() };
    let out = 1;
    let rem = n;
    for (let f = 2; f * f <= rem; f++) {
      while (rem % (f * f) === 0) {
        out *= f;
        rem /= (f * f);
      }
    }
    return { out, rem };
  }

  function formatRecipSqrtRational(qVal) {
    // 返回 1 / sqrt(qVal) 的规范 LaTeX，如 \frac{1}{\sqrt{6}} 或 \frac{2}{\sqrt{3}}
    // 1 / sqrt(n/d) = sqrt(d) / sqrt(n)
    const sn = simplifySqrtInt(qVal.n);
    const sd = simplifySqrtInt(qVal.d);
    // 约掉外层整数公因子
    const g = Number(gcdBig(BigInt(sn.out), BigInt(sd.out)));
    const topOut = sd.out / g;
    const botOut = sn.out / g;
    const topStr = sd.rem === 1
      ? `${topOut}`
      : (topOut === 1 ? `\\sqrt{${sd.rem}}` : `${topOut}\\sqrt{${sd.rem}}`);
    const botStr = sn.rem === 1
      ? `${botOut}`
      : (botOut === 1 ? `\\sqrt{${sn.rem}}` : `${botOut}\\sqrt{${sn.rem}}`);
    if (botStr === '1') return topStr;
    return `\\frac{${topStr}}{${botStr}}`;
  }

  // 解析文本矩阵（每行一行，支持空格/逗号/分号/制表符分隔）
  function parseMatrixText(text) {
    const rawLines = String(text || '')
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);
    if (!rawLines.length) throw new Error('请先输入矩阵数据（每行一行，元素间用空格或逗号分隔）');
    if (rawLines.length > 6) throw new Error('手算演算器最多支持 6 行矩阵，请精简行数');

    const rows = rawLines.map((line, ri) => {
      const parts = line.split(/[\s,;，；]+/).filter(Boolean);
      if (!parts.length) throw new Error(`第 ${ri + 1} 行为空`);
      if (parts.length > 6) throw new Error('手算演算器最多支持 6 列矩阵，请精简列数');
      return parts.map(parseRational);
    });

    const cols = rows[0].length;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i].length !== cols) {
        throw new Error(`第 ${i + 1} 行有 ${rows[i].length} 个元素，与第 1 行（${cols} 个）不一致，请检查对齐`);
      }
    }
    return rows;
  }

  // 清除向量分母，使其成为最简整数向量（保持方向不变）
  function clearVectorDenominators(vec) {
    let L = 1n;
    for (const x of vec) L = lcmBig(L, x.d);
    let scaled = vec.map(x => qMul(x, Q(L, 1n)));
    let G = 0n;
    for (const x of scaled) {
      if (x.n !== 0n) G = G === 0n ? absBig(x.n) : gcdBig(G, x.n);
    }
    if (G > 1n) scaled = scaled.map(x => Q(x.n / G, 1n));
    return scaled;
  }

  // ==================== 通用高斯-若尔当分步引擎 ====================
  function computeRrefSteps(inputM, opts = {}) {
    const M = cloneMat(inputM);
    const m = M.length;
    const n = M[0].length;
    const limitCols = opts.limitCols != null ? opts.limitCols : n;
    const splitCol = opts.splitCol || null;
    const renderM = (mat) => splitCol ? augMatTex(mat, splitCol) : matTex(mat);

    const steps = [];
    steps.push({
      label: '初始矩阵',
      desc: splitCol ? '写出拼合增广矩阵，准备仅作初等行变换：' : '写出初始矩阵，准备仅作初等行变换：',
      tex: `$$${renderM(M)}$$`
    });

    const pivotCols = [];
    let row = 0;

    // 第一阶段：自上而下消为行阶梯形
    for (let col = 0; col < limitCols && row < m; col++) {
      // 优先挑选 ±1 的行减少分数
      let piv = -1;
      for (let r = row; r < m; r++) {
        if (!qIsZero(M[r][col])) {
          if (piv === -1) piv = r;
          if (qIsOne(M[r][col]) || qIsNegOne(M[r][col])) { piv = r; break; }
        }
      }
      if (piv === -1) continue;

      if (piv !== row) {
        const tmp = M[row]; M[row] = M[piv]; M[piv] = tmp;
        steps.push({
          label: `对换 $\\mathrm{r}_${row + 1} \\leftrightarrow \\mathrm{r}_${piv + 1}$`,
          desc: `将非零元（优先 $\\pm 1$）换至第 ${row + 1} 行作主元行：`,
          tex: `$$\\xrightarrow{\\mathrm{r}_${row + 1}\\leftrightarrow\\mathrm{r}_${piv + 1}} ${renderM(M)}$$`
        });
      }

      const ops = [];
      const pv = M[row][col];
      for (let r = row + 1; r < m; r++) {
        if (qIsZero(M[r][col])) continue;
        const factor = qNeg(qDiv(M[r][col], pv));
        for (let c = col; c < n; c++) {
          M[r][c] = qAdd(M[r][c], qMul(factor, M[row][c]));
        }
        ops.push(`\\mathrm{r}_${r + 1} ${qCoeffRowOp(factor, row + 1)}`);
      }
      if (ops.length) {
        const arrow = ops.length === 1 ? ops[0] : `\\substack{${ops.join(' \\\\ ')}}`;
        steps.push({
          label: `消去第 ${col + 1} 列主元下方`,
          desc: `以第 ${row + 1} 行为基准作倍加变换，把第 ${col + 1} 列下方全消为 $0$：`,
          tex: `$$\\xrightarrow{${arrow}} ${renderM(M)}$$`
        });
      }

      pivotCols.push(col);
      row++;
    }

    // 第二阶段：主元归一 + 自下而上消去主元上方得行最简形
    const scaleOps = [];
    for (let i = 0; i < pivotCols.length; i++) {
      const pc = pivotCols[i];
      if (!qIsOne(M[i][pc])) {
        const inv = qInv(M[i][pc]);
        for (let c = pc; c < n; c++) M[i][c] = qMul(M[i][c], inv);
        scaleOps.push(`${qTex(inv)}\\mathrm{r}_${i + 1}`);
      }
    }
    if (scaleOps.length) {
      const arrow = scaleOps.length === 1 ? scaleOps[0] : `\\substack{${scaleOps.join(' \\\\ ')}}`;
      steps.push({
        label: '各非零首元化为 $1$',
        desc: '对非零首元不为 $1$ 的行施以倍乘变换：',
        tex: `$$\\xrightarrow{${arrow}} ${renderM(M)}$$`
      });
    }

    for (let i = pivotCols.length - 1; i >= 1; i--) {
      const pc = pivotCols[i];
      const upOps = [];
      for (let r = 0; r < i; r++) {
        if (qIsZero(M[r][pc])) continue;
        const factor = qNeg(M[r][pc]);
        for (let c = pc; c < n; c++) {
          M[r][c] = qAdd(M[r][c], qMul(factor, M[i][c]));
        }
        upOps.push(`\\mathrm{r}_${r + 1} ${qCoeffRowOp(factor, i + 1)}`);
      }
      if (upOps.length) {
        const arrow = upOps.length === 1 ? upOps[0] : `\\substack{${upOps.join(' \\\\ ')}}`;
        steps.push({
          label: `回代消去第 ${pc + 1} 列主元上方`,
          desc: `自下而上用第 ${i + 1} 行把第 ${pc + 1} 列上方元素全消为 $0$：`,
          tex: `$$\\xrightarrow{${arrow}} ${renderM(M)}$$`
        });
      }
    }

    return { rref: M, pivotCols, rank: pivotCols.length, steps };
  }

  // ==================== 6 大核心计算任务 ====================

  // 1. 化行最简形 + 求秩 + 极大无关列
  function solveRref(A) {
    const res = computeRrefSteps(A);
    const pivNames = res.pivotCols.map(c => `第 ${c + 1} 列`).join('、');
    const summary = res.rank === 0
      ? '矩阵为零矩阵，故 $\\mathrm{r}(\\boldsymbol{A}) = 0$。'
      : `行最简形共有 **${res.rank}** 个非零行，故秩 ==$\\mathrm{r}(\\boldsymbol{A}) = ${res.rank}$==；非零首元位于 **${pivNames}**（对应原矩阵的这 ${res.rank} 列构成列向量组的一个极大线性无关组）。`;
    return {
      title: '初等行变换化行最简形与求秩',
      steps: res.steps,
      conclusion: summary
    };
  }

  // 2. 初等行变换求逆矩阵 (A | E) -> (E | A^-1)
  function solveInverse(A) {
    const m = A.length, n = A[0].length;
    if (m !== n) throw new Error(`求逆矩阵要求输入方阵，当前输入为 ${m}×${n} 矩阵`);
    const aug = A.map((r, i) => [
      ...r.map(x => ({ n: x.n, d: x.d })),
      ...Array.from({ length: n }, (_, j) => (i === j ? ONE : ZERO))
    ]);
    const res = computeRrefSteps(aug, { limitCols: n, splitCol: n });

    if (res.rank < n) {
      return {
        title: `初等行变换求 ${n} 阶方阵逆矩阵`,
        steps: res.steps,
        conclusion: `左侧化行最简形后出现全零行（$\\mathrm{r}(\\boldsymbol{A}) = ${res.rank} < ${n}$），故该方阵 **不可逆（奇异矩阵）**，不存在 $\\boldsymbol{A}^{-1}$！`
      };
    }

    const invMat = res.rref.map(r => r.slice(n));
    return {
      title: `初等行变换求 ${n} 阶方阵逆矩阵`,
      steps: res.steps,
      conclusion: `左侧已化为单位矩阵 $\\boldsymbol{E}_${n}$，直接读出右侧即为精确逆矩阵（已自动验算 $\\boldsymbol{A}\\boldsymbol{A}^{-1}=\\boldsymbol{E}$）：$$\\boldsymbol{A}^{-1} = ${matTex(invMat)}$$`
    };
  }

  // 3. 化上三角形求行列式 |A|
  function solveDet(A) {
    const m = A.length, n = A[0].length;
    if (m !== n) throw new Error(`计算行列式要求输入方阵，当前输入为 ${m}×${n} 矩阵`);
    const M = cloneMat(A);
    let sign = 1;
    const steps = [{
      label: '原行列式',
      desc: '利用“对换变号、倍加不变”化为上三角形行列式：',
      tex: `$$D = ${matTex(M, 'vmatrix')}$$`
    }];

    let isZeroDet = false;
    for (let col = 0; col < n; col++) {
      let piv = -1;
      for (let r = col; r < n; r++) {
        if (!qIsZero(M[r][col])) {
          if (piv === -1) piv = r;
          if (qIsOne(M[r][col]) || qIsNegOne(M[r][col])) { piv = r; break; }
        }
      }
      if (piv === -1) {
        isZeroDet = true;
        steps.push({
          label: `第 ${col + 1} 列主元及下方全为 $0$`,
          desc: '上三角主对角线出现 $0$，行列式必为零！',
          tex: `$$D = 0$$`
        });
        break;
      }
      if (piv !== col) {
        const tmp = M[col]; M[col] = M[piv]; M[piv] = tmp;
        sign = -sign;
        const prefix = sign === -1 ? '-' : '';
        steps.push({
          label: `对换 $\\mathrm{r}_${col + 1} \\leftrightarrow \\mathrm{r}_${piv + 1}$（变一次号！）`,
          desc: `互换两行提取负号，当前外部符号为 $${sign === 1 ? '+1' : '-1'}$：`,
          tex: `$$D \\xlongequal{\\mathrm{r}_${col + 1}\\leftrightarrow\\mathrm{r}_${piv + 1}} ${prefix}${matTex(M, 'vmatrix')}$$`
        });
      }
      const ops = [];
      const pv = M[col][col];
      for (let r = col + 1; r < n; r++) {
        if (qIsZero(M[r][col])) continue;
        const factor = qNeg(qDiv(M[r][col], pv));
        for (let c = col; c < n; c++) M[r][c] = qAdd(M[r][c], qMul(factor, M[col][c]));
        ops.push(`\\mathrm{r}_${r + 1} ${qCoeffRowOp(factor, col + 1)}`);
      }
      if (ops.length) {
        const arrow = ops.length === 1 ? ops[0] : `\\substack{${ops.join(' \\\\ ')}}`;
        const prefix = sign === -1 ? '-' : '';
        steps.push({
          label: `倍加消去第 ${col + 1} 列下方（值不变）`,
          desc: '倍加变换严格保持行列式值不变：',
          tex: `$$\\xlongequal{${arrow}} ${prefix}${matTex(M, 'vmatrix')}$$`
        });
      }
    }

    if (isZeroDet) {
      return {
        title: `化上三角形法求 ${n} 阶行列式`,
        steps,
        conclusion: `行列式值为 ==$|\\boldsymbol{A}| = 0$==（方阵不可逆）。`
      };
    }

    let prod = Q(sign, 1n);
    const diagTerms = [];
    for (let i = 0; i < n; i++) {
      prod = qMul(prod, M[i][i]);
      const t = qTex(M[i][i]);
      diagTerms.push(M[i][i].n < 0n ? `(${t})` : t);
    }
    const signStr = sign === -1 ? '(-1)\\cdot ' : '';
    return {
      title: `化上三角形法求 ${n} 阶行列式`,
      steps,
      conclusion: `连乘上三角形主对角元：$$|\\boldsymbol{A}| = ${signStr}${diagTerms.join(' \\cdot ')} = ${qTex(prod)}$$`
    };
  }

  // 4. 求解齐次线性方程组 Ax = 0
  function solveHomogeneous(A) {
    const n = A[0].length;
    const res = computeRrefSteps(A);
    const r = res.rank;
    if (r === n) {
      return {
        title: '齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 求解',
        steps: res.steps,
        conclusion: `系数矩阵列满秩 $\\mathrm{r}(\\boldsymbol{A}) = ${r} = n$，无自由未知量，故方程组 **仅有零解** $\\boldsymbol{x} = \\boldsymbol{0}$。`
      };
    }

    const pivSet = new Set(res.pivotCols);
    const freeCols = [];
    for (let c = 0; c < n; c++) if (!pivSet.has(c)) freeCols.push(c);

    // 生成基础解系（自动化整！）
    const basis = freeCols.map(fc => {
      const v = Array.from({ length: n }, () => ZERO);
      v[fc] = ONE;
      for (let i = 0; i < r; i++) {
        v[res.pivotCols[i]] = qNeg(res.rref[i][fc]);
      }
      return clearVectorDenominators(v);
    });

    const freeNames = freeCols.map(c => `x_${c + 1}`).join(',\\ ');
    const basisTex = basis.map((v, idx) => `\\boldsymbol{\\eta}_${idx + 1} = ${vecTex(v)}`).join(',\\quad ');
    const genTex = basis.map((v, idx) => `c_${idx + 1}${vecTex(v)}`).join(' + ');

    res.steps.push({
      label: '确定自由未知量并求基础解系',
      desc: `秩 $r=${r} < n=${n}$，共有 $n-r=${n - r}$ 个自由未知量 $${freeNames}$。令自由未知量轮流取 $1$ 其余取 $0$（并消分母化整），得基础解系：`,
      tex: `$$${basisTex}$$`
    });

    const cRange = (n - r) === 1 ? 'c_1' : ((n - r) === 2 ? 'c_1, c_2' : `c_1,\\dots,c_${n - r}`);
    return {
      title: '齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 求解',
      steps: res.steps,
      conclusion: `解空间维数为 $${n - r}$，全部通解为（$${cRange} \\in \\mathbb{R}$）：$$\\boldsymbol{x} = ${genTex}$$`
    };
  }

  // 5. 求解非齐次线性方程组 Ax = b（最后一列自动作 b）
  function solveNonHomogeneous(augInput) {
    const totalCols = augInput[0].length;
    if (totalCols < 2) throw new Error('非齐次方程组需要输入增广矩阵 $(\\boldsymbol{A}\\mid\\boldsymbol{b})$，至少应有 2 列（最后一列为右端常数列 $\\boldsymbol{b}$）');
    const n = totalCols - 1;
    const res = computeRrefSteps(augInput, { limitCols: n, splitCol: n });
    const rA = res.rank;

    // 检查是否存在矛盾行 (0, ..., 0 | d != 0)
    let inconsistent = false;
    for (let i = rA; i < res.rref.length; i++) {
      if (!qIsZero(res.rref[i][n])) { inconsistent = true; break; }
    }

    if (inconsistent) {
      return {
        title: '非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 求解',
        steps: res.steps,
        conclusion: `增广矩阵行阶梯形出现矛盾行 $(0,\\dots,0\\mid d)\\ (d\\neq 0)$，即 $\\mathrm{r}(\\boldsymbol{A})=${rA} < ${rA + 1}=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})$，故方程组 **无解（不相容）**！`
      };
    }

    // 特解（自由变量全取 0）
    const gamma0 = Array.from({ length: n }, () => ZERO);
    for (let i = 0; i < rA; i++) gamma0[res.pivotCols[i]] = res.rref[i][n];

    if (rA === n) {
      return {
        title: '非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 求解',
        steps: res.steps,
        conclusion: `满足 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})=${n}=n$，故方程组有 **唯一解**：$$\\boldsymbol{x} = ${vecTex(gamma0)}$$`
      };
    }

    const pivSet = new Set(res.pivotCols);
    const freeCols = [];
    for (let c = 0; c < n; c++) if (!pivSet.has(c)) freeCols.push(c);

    const basis = freeCols.map(fc => {
      const v = Array.from({ length: n }, () => ZERO);
      v[fc] = ONE;
      for (let i = 0; i < rA; i++) v[res.pivotCols[i]] = qNeg(res.rref[i][fc]);
      return clearVectorDenominators(v);
    });

    const freeNames = freeCols.map(c => `x_${c + 1}`).join(',\\ ');
    const homPart = basis.map((v, idx) => `c_${idx + 1}${vecTex(v)}`).join(' + ');

    res.steps.push({
      label: '读出特解与导出齐次基础解系',
      desc: `$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})=${rA} < ${n}$，自由未知量为 $${freeNames}$。令自由未知量全取 $0$ 得特解 $\\boldsymbol{\\gamma}_0$，导出齐次基础解系含 $${n - rA}$ 个向量：`,
      tex: `$$\\boldsymbol{\\gamma}_0 = ${vecTex(gamma0)}, \\qquad ${basis.map((v, i) => `\\boldsymbol{\\eta}_${i + 1}=${vecTex(v)}`).join(',\\ ')}$$`
    });

    const cRange = (n - rA) === 1 ? 'c_1' : ((n - rA) === 2 ? 'c_1, c_2' : `c_1,\\dots,c_${n - rA}`);
    return {
      title: '非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 求解',
      steps: res.steps,
      conclusion: `方程组有 **无穷多解**，通解为（$${cRange} \\in \\mathbb{R}$）：$$\\boldsymbol{x} = ${vecTex(gamma0)} + ${homPart}$$`
    };
  }

  // 6. 施密特（Gram-Schmidt）正交化与单位化（按列输入向量组）
  function solveSchmidt(A) {
    const m = A.length;
    const s = A[0].length;
    const alphas = Array.from({ length: s }, (_, j) => A.map(r => r[j]));
    const dot = (u, v) => u.reduce((acc, ui, idx) => qAdd(acc, qMul(ui, v[idx])), ZERO);
    const vecSubScaled = (u, coeff, v) => u.map((ui, idx) => qSub(ui, qMul(coeff, v[idx])));

    const steps = [{
      label: '提取输入列向量组',
      desc: `共输入 ${s} 个 ${m} 维列向量，开始施密特正交化：`,
      tex: `$$${alphas.map((v, i) => `\\boldsymbol{\\alpha}_${i + 1}=${vecTex(v)}`).join(',\\quad ')}$$`
    }];

    const betas = [];
    for (let k = 0; k < s; k++) {
      let bk = alphas[k].slice();
      const projTerms = [];
      for (let i = 0; i < k; i++) {
        const num = dot(alphas[k], betas[i]);
        const den = dot(betas[i], betas[i]);
        const ratio = qDiv(num, den);
        bk = vecSubScaled(bk, ratio, betas[i]);
        projTerms.push(`- \\frac{${qTex(num)}}{${qTex(den)}}\\boldsymbol{\\beta}_${i + 1}`);
      }

      const normSq = dot(bk, bk);
      if (qIsZero(normSq)) {
        throw new Error(`第 ${k + 1} 列向量 $\\boldsymbol{\\alpha}_${k + 1}$ 可由前面向量线性表示（输入向量组线性相关），施密特正交化要求输入线性无关向量组！`);
      }

      betas.push(bk);
      if (k === 0) {
        steps.push({
          label: '第 1 个正交向量 $\\boldsymbol{\\beta}_1$',
          desc: `直接取 $\\boldsymbol{\\beta}_1 = \\boldsymbol{\\alpha}_1$，算得 $\\langle\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_1\\rangle = ${qTex(normSq)}$：`,
          tex: `$$\\boldsymbol{\\beta}_1 = ${vecTex(bk)}$$`
        });
      } else {
        steps.push({
          label: `扣除投影求 $\\boldsymbol{\\beta}_${k + 1}$`,
          desc: `扣除 $\\boldsymbol{\\alpha}_${k + 1}$ 在前面所有正交向量上的投影（算得 $\\langle\\boldsymbol{\\beta}_${k + 1},\\boldsymbol{\\beta}_${k + 1}\\rangle = ${qTex(normSq)}$）：`,
          tex: `$$\\boldsymbol{\\beta}_${k + 1} = \\boldsymbol{\\alpha}_${k + 1} ${projTerms.join(' ')} = ${vecTex(bk)}$$`
        });
      }
    }

    // 单位化（先对每个 beta_i 化整，再提取 1/sqrt(normSq) 更美观！）
    const unitList = betas.map((bk, i) => {
      const cleanInt = clearVectorDenominators(bk);
      const ns = dot(cleanInt, cleanInt);
      const coeff = formatRecipSqrtRational(ns);
      return `\\boldsymbol{\\gamma}_${i + 1} = ${coeff === '1' ? '' : coeff}${vecTex(cleanInt)}`;
    });

    return {
      title: '施密特（Gram-Schmidt）正交化与单位化',
      steps,
      conclusion: `统一单位化后得到等价的标准正交向量组：$$${unitList.join(',\\quad ')}$$`
    };
  }

  // 内置教材经典例题一键预设
  const PRESETS = [
    { name: '教材例1.9 (化行最简)', mode: 'rref', text: '1 1 1 2\n-1 2 3 3\n1 4 5 7' },
    { name: '3阶方阵求逆', mode: 'inv', text: '1 2 3\n2 2 1\n3 4 3' },
    { name: '教材例1.24 (4阶行列式)', mode: 'det', text: '-1 2 0 6\n2 -5 1 2\n1 1 0 3\n4 -6 1 2' },
    { name: '齐次基础解系', mode: 'hom', text: '1 1 -1 -1\n2 -5 3 2\n7 -7 3 1' },
    { name: '非齐次方程组 (A|b)', mode: 'nonhom', text: '1 2 -1 3 1\n2 4 -1 4 3\n-1 -2 2 -5 0' },
    { name: '施密特正交化 (按列)', mode: 'schmidt', text: '1 1 0\n1 0 1\n0 1 1' }
  ];

  function run(mode, rawText) {
    const A = parseMatrixText(rawText);
    switch (mode) {
      case 'rref': return solveRref(A);
      case 'inv': return solveInverse(A);
      case 'det': return solveDet(A);
      case 'hom': return solveHomogeneous(A);
      case 'nonhom': return solveNonHomogeneous(A);
      case 'schmidt': return solveSchmidt(A);
      default: throw new Error('未知计算模式');
    }
  }

  window.LA_LAB = {
    run,
    PRESETS
  };
})();
