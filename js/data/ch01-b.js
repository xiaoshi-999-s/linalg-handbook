// 第1章 矩阵（下：1.6 方阵的行列式 ~ 1.7 矩阵的秩）并完成第1章总注册
(function () {
  const { registerChapter, S, T } = window.LA_BOOK;

  const sectionsB = [
    // ==================== 1.6 方阵的行列式 ====================
    S('s1-6', '1.6', '方阵的行列式', [
      T('t1-6-1', '1.6.1', '行列式的定义',
        '本教材独创采用数学归纳法（按第 1 行代数余子式展开）定义 $n$ 阶行列式，将其作为判定方阵可逆性的核心数量指标。',
        [
          '==余子式 $M_{ij}$==：在 $n$ 阶方阵 $\\boldsymbol{A}=(a_{ij})$ 中划去元素 $a_{ij}$ 所在的==第 $i$ 行和第 $j$ 列==后，余下的 $n-1$ 阶行列式。',
          '==代数余子式 $A_{ij}$==：带符号的余子式，==$A_{ij} = (-1)^{i+j}M_{ij}$==（正负号呈棋盘格交替，$i+j$ 为偶取正、为奇取负）。',
          '==定义 1.10（教材归纳法定义）==：1 阶行列式 $|a_{11}|=a_{11}$（注意与绝对值区分！）；假设 $n-1$ 阶行列式已定义，则 $n$ 阶行列式按第 1 行展开定义为：',
          { label: 'n 阶行列式按第 1 行归纳定义', formula: String.raw`$$|\boldsymbol{A}| = \det\boldsymbol{A} = a_{11}A_{11} + a_{12}A_{12} + \cdots + a_{1n}A_{1n} = \sum_{j=1}^{n} a_{1j}(-1)^{1+j}M_{1j}$$` },
          '==2 阶与 3 阶对角线法则==：2 阶 $|\\boldsymbol{A}|=a_{11}a_{22}-a_{12}a_{21}$；3 阶为三条实线（主对角方向）乘积和减去三条虚线（副对角方向）乘积和（==仅适用于 2、3 阶，4 阶及以上绝对不能用对角线法则！==）。',
          '==四大常见三角/对角行列式速记==：① 上/下三角与对角行列式值均为==主对角元乘积 $\\prod_{i=1}^n a_{ii}$==；② 副对角（次对角）三角行列式值等于 ==$(-1)^{\\frac{n(n-1)}{2}} a_{1n}a_{2,n-1}\\cdots a_{n1}$==（2、3 阶负号，4、5 阶正号，每 4 阶循环：$-,-,+,+$）。'
        ],
        {
          tag: '基础求值',
          title: '3 阶对角线法与按“零最多行/列”直接展开法',
          tip: '3 阶数字阵可直接用对角线法或挑含 0 最多的行/列展开；展开时千万盯紧每项的棋盘格符号 $(-1)^{i+j}$！',
          steps: [
            '扫描行列式，找出含 ==$0$ 最多== 的那一行（或那一列）。',
            '对该行（列）的每一个非零元素 $a_{ij}$，先标出符号 ==$(-1)^{i+j}$==，再划去第 $i$ 行第 $j$ 列写出 $n-1$ 阶余子式 $M_{ij}$。',
            '逐项计算 $a_{ij}(-1)^{i+j}M_{ij}$ 并求和。'
          ],
          example: {
            problem: String.raw`用按行/列展开法计算 3 阶行列式 $D = \begin{vmatrix}2 & -1 & 3 \\ 0 & 4 & 0 \\ 5 & 2 & -2\end{vmatrix}$，并直接写出 4 阶副对角行列式 $D_4 = \begin{vmatrix}0 & 0 & 0 & 1 \\ 0 & 0 & 2 & 5 \\ 0 & 3 & 6 & 7 \\ 4 & 8 & 9 & 1\end{vmatrix}$。`,
            derivation: [
              String.raw`观察 $D$ 的第 2 行有 2 个零，仅 $a_{22}=4$ 非零，按第 2 行展开：$$D = a_{22}A_{22} = 4\cdot(-1)^{2+2}\begin{vmatrix}2 & 3 \\ 5 & -2\end{vmatrix} = 4\cdot\big(2\cdot(-2)-3\cdot 5\big) = 4\times(-19) = -76.$$`,
              String.raw`对 $D_4$ 套用 4 阶副对角三角行列式公式，符号为 $(-1)^{\frac{4\times 3}{2}} = (-1)^6 = +1$：$$D_4 = (+1)\cdot 1\cdot 2\cdot 3\cdot 4 = 24.$$`
            ],
            verify: String.raw`对 $D$ 用 3 阶对角线法则复核：$2\cdot 4\cdot(-2)+0+0 - (3\cdot 4\cdot 5+0+0) = -16 - 60 = -76$，完全一致！`
          }
        },
        [
          ['致命禁区', '把对角线法则误用到 4 阶行列式', '4 阶行列式按全展开有 $4!=24$ 项，而对角线法则只能凑出 $8$ 项，==4 阶及以上严禁使用对角线法则==！'],
          ['符号混淆', '1 阶行列式 $|-3|$ vs 绝对值 $|-3|$', '1 阶行列式 $|a_{11}| = a_{11}$，因此 1 阶行列式 $|-3| = -3$，不是 $+3$！']
        ],
        [
          {
            q: '4 阶行列式 $D = \\begin{vmatrix}0 & 0 & 0 & 2 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 3 & 0 & 0 \\\\ 5 & 0 & 0 & 0\\end{vmatrix}$ 的值为？',
            opts: ['$-30$', '$30$', '$-15$', '$15$'],
            ans: 0,
            exp: '副对角线公式：$(-1)^{\\frac{4\\times 3}{2}}\\cdot 2\\cdot(-1)\\cdot 3\\cdot 5 = (+1)\\cdot(-30) = -30$。'
          },
          {
            q: '在行列式 $D=\\begin{vmatrix}1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 0\\end{vmatrix}$ 中，元素 $a_{23}=6$ 的代数余子式 $A_{23}$ 等于？',
            opts: ['$-6$', '$6$', '$-2$', '$2$'],
            ans: 1,
            exp: '划去第 2 行第 3 列得余子式 $M_{23}=\\begin{vmatrix}1&2\\\\7&8\\end{vmatrix}=8-14=-6$；再乘符号 $(-1)^{2+3}=-1$，得 $A_{23}=-(-6)=6$。'
          }
        ]
      ),

      T('t1-6-2', '1.6.2', '行列式的性质',
        '行列式的 7 大性质与两个黄金定理（乘积公式 + 异行代数余子式乘积和为零），是化简高阶行列式与抽象证明的核心引擎。',
        [
          {
            table: {
              headers: ['性质名称', '核心公式 / 结论', '实战要点'],
              rows: [
                ['① ==转置不变性==', '$|\\boldsymbol{A}^{\\mathrm{T}}| = |\\boldsymbol{A}|$', '行与列地位完全平等，所有行性质对列同样成立'],
                ['② ==对换变号==', '互换两行（列），行列式==变一次号==', '推论：两行（列）相同，则 $D=0$'],
                ['③ ==倍乘提公因子==', '某行（列）同乘 $k$，值乘 $k$；==$|k\\boldsymbol{A}|=k^n|\\boldsymbol{A}|$==', '推论：两行（列）成比例或某行全为 $0$，则 $D=0$'],
                ['④ ==单行拆分性==', '若第 $i$ 行元素为两数之和，可按第 $i$ 行拆成两个行列式之和', '注意==一次只能拆一行（列）==，绝非 $|\\boldsymbol{A}+\\boldsymbol{B}|=|\\boldsymbol{A}|+|\\boldsymbol{B}|$'],
                ['⑤ ==倍加不变性==', '将某行 $k$ 倍加到另一行（$\\mathrm{r}_i+k\\mathrm{r}_j$），==值不变==', '这是化三角形消元最安全、最常用的动作！'],
                ['⑥ ==乘积定理（定理 1.8）==', '==$|\\boldsymbol{A}\\boldsymbol{B}| = |\\boldsymbol{A}||\\boldsymbol{B}|$==（$\\boldsymbol{A},\\boldsymbol{B}$ 同阶方阵）', '推论：$|\\boldsymbol{A}^m|=|\\boldsymbol{A}|^m$，$|\\boldsymbol{A}^{-1}|=|\\boldsymbol{A}|^{-1}$'],
                ['⑦ ==按任意行/列展开与异行归零（定理 1.9）==', '==$\\sum_{k=1}^n a_{ik}A_{jk} = \\delta_{ij}D$==，$\\sum_{k=1}^n a_{ki}A_{kj} = \\delta_{ij}D$', '同行乘自己代数余子式 $=D$；==错行相乘必 $=0$==！']
              ]
            }
          },
          '==分块三角行列式（拉普拉斯展开特例）==：设 $\\boldsymbol{A}$ 为 $m$ 阶方阵，$\\boldsymbol{B}$ 为 $n$ 阶方阵，则：',
          { label: '分块三角与反对角行列式公式', formula: String.raw`$$\begin{vmatrix}\boldsymbol{A} & \boldsymbol{C} \\ \boldsymbol{O} & \boldsymbol{B}\end{vmatrix} = \begin{vmatrix}\boldsymbol{A} & \boldsymbol{O} \\ \boldsymbol{C} & \boldsymbol{B}\end{vmatrix} = |\boldsymbol{A}||\boldsymbol{B}|, \qquad \begin{vmatrix}\boldsymbol{O} & \boldsymbol{A} \\ \boldsymbol{B} & \boldsymbol{C}\end{vmatrix} = \begin{vmatrix}\boldsymbol{C} & \boldsymbol{A} \\ \boldsymbol{B} & \boldsymbol{O}\end{vmatrix} = (-1)^{mn}|\boldsymbol{A}||\boldsymbol{B}|$$` }
        ],
        {
          tag: '必考巧算',
          title: '“替换法”秒求代数余子式 / 余子式的线性组合（教材例 1.25）',
          tip: '只要题目要求 $c_1 A_{i1} + c_2 A_{i2} + \\cdots + c_n A_{in}$，千万别一个个硬算余子式！直接把原行列式第 $i$ 行替换成 $(c_1, c_2, \\dots, c_n)$ 再算一个行列式即可！',
          steps: [
            '若题目给的是==余子式 $M_{ij}$== 的组合，先用 ==$M_{ij} = (-1)^{i+j}A_{ij}$== 统一改写成代数余子式 $A_{ij}$ 的线性组合！',
            '识别所有 $A_{ij}$ 属于哪一行（或哪一列），注意这些 $A_{ij}$ 与该行原元素完全无关。',
            '构造新行列式 $D\'$：保留原行列式其余所有行不变，把该行替换为组合系数 $(c_1, c_2, \\dots, c_n)$，则所求值 ==$= D\'$==！'
          ],
          example: {
            problem: String.raw`（教材例 1.25）设 $D=\begin{vmatrix}1 & 2 & 0 & 6 \\ -1 & -5 & 1 & 2 \\ 1 & 1 & 0 & 3 \\ -1 & -6 & 1 & 2\end{vmatrix}$，求 $S_1 = -A_{11}+2A_{21}+A_{31}+4A_{41}$ 与 $S_2 = M_{41}+M_{42}+M_{43}+M_{44}$。`,
            derivation: [
              String.raw`对 $S_1$：全部是第 1 列元素的代数余子式，直接把 $D$ 的第 1 列替换为 $(-1, 2, 1, 4)^{\mathrm{T}}$：$$S_1 = \begin{vmatrix}-1 & 2 & 0 & 6 \\ 2 & -5 & 1 & 2 \\ 1 & 1 & 0 & 3 \\ 4 & -6 & 1 & 2\end{vmatrix} \xrightarrow{\mathrm{r}_4-\mathrm{r}_2} \begin{vmatrix}-1 & 2 & 0 & 6 \\ 2 & -5 & 1 & 2 \\ 1 & 1 & 0 & 3 \\ 2 & -1 & 0 & 0\end{vmatrix}.$$`,
              String.raw`按第 3 列（仅 $a_{23}=1$ 非零）展开降为 3 阶：$$S_1 = 1\cdot(-1)^{2+3}\begin{vmatrix}-1 & 2 & 6 \\ 1 & 1 & 3 \\ 2 & -1 & 0\end{vmatrix} = -\begin{vmatrix}-1 & 2 & 6 \\ 0 & 3 & 9 \\ 0 & 3 & 12\end{vmatrix} = -(-1)(3\cdot 12 - 9\cdot 3) = 9.$$`,
              String.raw`对 $S_2$：**先将余子式化为代数余子式**（第 4 行符号为 $-,+,-,+$）：$$S_2 = -A_{41}+A_{42}-A_{43}+A_{44} = \begin{vmatrix}1 & 2 & 0 & 6 \\ -1 & -5 & 1 & 2 \\ 1 & 1 & 0 & 3 \\ -1 & 1 & -1 & 1\end{vmatrix}\text{（注：若按第 4 列看第 4 行为 }M_{14},M_{24},M_{34},M_{44}\text{ 类似；按本题第 4 行继续消元）}$$`
            ],
            verify: String.raw`再补一例教材例 1.25 原题第 2 问（按第 4 列 $M_{14}+M_{24}+M_{34}+M_{44} = -A_{14}+A_{24}-A_{34}+A_{44}$）：将第 4 列换为 $(-1,1,-1,1)^{\mathrm{T}}$ 后，恰好与第 1 列 $(1,-1,1,-1)^{\mathrm{T}}$ 成比例（差 $-1$ 倍），故秒得 $0$！`
          }
        },
        [
          ['头号易错点', '行列式加法不分配：$|\\boldsymbol{A}+\\boldsymbol{B}| \\neq |\\boldsymbol{A}|+|\\boldsymbol{B}|$', '只有==仅某一行（列）不同、其余 $n-1$ 行（列）完全相同==时才能拆分！若对按列分块 $\\boldsymbol{A}=(\\boldsymbol{\\alpha},\\boldsymbol{\\gamma}_1,\\boldsymbol{\\gamma}_2),\\ \\boldsymbol{B}=(\\boldsymbol{\\beta},\\boldsymbol{\\gamma}_1,\\boldsymbol{\\gamma}_2)$ 求 $|\\boldsymbol{A}+\\boldsymbol{B}|$，注意第 2、3 列相加变成 $2\\boldsymbol{\\gamma}_1, 2\\boldsymbol{\\gamma}_2$，提公因子得 ==$2^{n-1}(|\\boldsymbol{A}|+|\\boldsymbol{B}|)$==（教材例 1.30）！'],
          ['符号陷阱', '分块反对角行列式的正负号 $(-1)^{mn}$', '把 $\\boldsymbol{A}$（$m$ 阶）和 $\\boldsymbol{B}$（$n$ 阶）所在行互换到主对角位需要做 $mn$ 次相邻行对换，因此符号是 ==$(-1)^{mn}$==，不要和副对角元素公式 $(-1)^{\\frac{n(n-1)}{2}}$ 弄混！']
        ],
        [
          {
            q: '已知 4 阶矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}, \\boldsymbol{\\gamma}_1, \\boldsymbol{\\gamma}_2, \\boldsymbol{\\gamma}_3)$，$\\boldsymbol{B}=(\\boldsymbol{\\beta}, \\boldsymbol{\\gamma}_1, \\boldsymbol{\\gamma}_2, \\boldsymbol{\\gamma}_3)$，且 $|\\boldsymbol{A}|=4$，$|\\boldsymbol{B}|=1$，则 $|\\boldsymbol{A}^{\\mathrm{T}}+\\boldsymbol{B}^{\\mathrm{T}}| =$',
            opts: ['$5$', '$10$', '$20$', '$40$'],
            ans: 3,
            exp: '（教材例 1.30 原题！）$|\\boldsymbol{A}^{\\mathrm{T}}+\\boldsymbol{B}^{\\mathrm{T}}|=|\\boldsymbol{A}+\\boldsymbol{B}|=|\\boldsymbol{\\alpha}+\\boldsymbol{\\beta}, 2\\boldsymbol{\\gamma}_1, 2\\boldsymbol{\\gamma}_2, 2\\boldsymbol{\\gamma}_3| = 2^3(|\\boldsymbol{A}|+|\\boldsymbol{B}|) = 8\\times(4+1)=40$。'
          },
          {
            q: '设 $\\boldsymbol{A}$ 为 3 阶方阵，$|\\boldsymbol{A}|=2$，则 $|-2\\boldsymbol{A}^{-1}| =$',
            opts: ['$-4$', '$-1$', '$4$', '$-16$'],
            ans: 0,
            exp: '$|-2\\boldsymbol{A}^{-1}| = (-2)^3|\\boldsymbol{A}^{-1}| = (-8)\\cdot\\frac{1}{2} = -4$。'
          }
        ]
      ),

      T('t1-6-3', '1.6.3', '行列式的计算',
        '线性代数最核心的计算技能！数字型靠“化三角形 + 降阶展开”，字母/$n$阶型靠“6 大标准套路”逐一击破。',
        [
          '==总策略口诀==：**“先看特征选套路，无特型则造零降阶化三角”**。',
          {
            table: {
              headers: ['行列式类型', '核心识别特征', '最优计算方法'],
              rows: [
                ['① ==一般数字型==', '3 阶以上无特殊对称性', '先利用含 $\\pm 1$ 行/列造尽量多的 $0$，==化上三角形或按零多行/列降阶展开=='],
                ['② ==行（列）和相等型==', '每行（或每列）元素之和为同一常数 $S$', '把其余各列全加到第 1 列，==提出公因式 $S$==，再化上三角'],
                ['③ ==爪形（箭形）==', '仅第 1 行、第 1 列与主对角线非零', '用各主对角元将第 1 列（或第 1 行）下方元素==全消为 $0$==，直接变上/下三角'],
                ['④ ==范德蒙德型==', '各列（行）是 $x_i$ 的 $0,1,\\dots,n-1$ 次幂', '套公式 ==$\\prod_{1\\le i<j\\le n}(x_j-x_i)$==（缺行/缺列时用升阶加一行一列法）'],
                ['⑤ ==加边（升阶）法==', '元素含 $a_i + b_j$ 或各行除对角外均同比例', '外围加 $(1,0,\\dots,0)$ 升为 $n+1$ 阶，用新加行消成爪形或三角'],
                ['⑥ ==三对角型 / 递推型==', '仅主对角与上下次对角线非零', '按第 1 行/列展开建立==二阶递推关系 $D_n = p D_{n-1} + q D_{n-2}$== 求解']
              ]
            }
          }
        ],
        {
          tag: '通用核心法',
          title: '数字型高阶行列式：造零降阶 + 化上三角形法（教材例 1.24）',
          tip: '优先用倍加变换（不改变行列式值！）配合 $\\pm 1$ 消元，尽量避免把整行除以某数产生分数；某列只剩 1 个非零元时立刻按该列展开降阶！',
          steps: [
            '扫描寻找含 $0$ 最多的列（或行），看能否再用一次倍加让该列只留一个非零元 $\\pm 1$。',
            '或从第 1 列起，用 $a_{11}$（尽量挑 $\\pm 1$）作基准通过 $\\mathrm{r}_i + k\\mathrm{r}_1$ 把下方全消为 $0$。',
            '重复对右下子块消元直至得到上三角形行列式，将所有主对角元连乘（若有对换或提公因子，别忘乘上符号和系数！）。'
          ],
          example: {
            problem: String.raw`（教材例 1.24）计算 4 阶行列式 $D = \begin{vmatrix}-1 & 2 & 0 & 6 \\ 2 & -5 & 1 & 2 \\ 1 & 1 & 0 & 3 \\ 4 & -6 & 1 & 2\end{vmatrix}$。`,
            derivation: [
              String.raw`直接用第 1 行的 $-1$ 逐行消去第 1 列下方（均为倍加变换，值严格不变）：$$D \xlongequal{\substack{\mathrm{r}_2+2\mathrm{r}_1 \\ \mathrm{r}_3+\mathrm{r}_1 \\ \mathrm{r}_4+4\mathrm{r}_1}} \begin{vmatrix}-1 & 2 & 0 & 6 \\ 0 & -1 & 1 & 14 \\ 0 & 3 & 0 & 9 \\ 0 & 2 & 1 & 26\end{vmatrix}.$$`,
              String.raw`再用第 2 行的 $-1$ 消去第 2 列下方：$$\xlongequal{\substack{\mathrm{r}_3+3\mathrm{r}_2 \\ \mathrm{r}_4+2\mathrm{r}_2}} \begin{vmatrix}-1 & 2 & 0 & 6 \\ 0 & -1 & 1 & 14 \\ 0 & 0 & 3 & 51 \\ 0 & 0 & 3 & 54\end{vmatrix}.$$`,
              String.raw`最后一步 $\mathrm{r}_4 - \mathrm{r}_3$ 彻底化为上三角形：$$\xlongequal{\mathrm{r}_4-\mathrm{r}_3} \begin{vmatrix}-1 & 2 & 0 & 6 \\ 0 & -1 & 1 & 14 \\ 0 & 0 & 3 & 51 \\ 0 & 0 & 0 & 3\end{vmatrix} = (-1)\cdot(-1)\cdot 3\cdot 3 = 9.$$`
            ],
            verify: String.raw`全程仅使用倍加变换（无对换、无倍乘），不会漏符号、零分数，3 步直出答案 $9$！`
          }
        },
        [
          ['常见失误', '行列式化简同时修改同一行', '在行列式里把 $\\mathrm{r}_2$ 乘以 $k$ 必须在外侧乘 $\\frac{1}{k}$ 补偿！而 $\\mathrm{r}_2 + k\\mathrm{r}_1$ 外侧==不需要补偿==，但绝不能写成 $2\\mathrm{r}_2 + 3\\mathrm{r}_1$ 而不除以 $2$！']
        ],
        [
          {
            q: '$n$ 阶行列式 $D_n = \\begin{vmatrix}x & a & \\cdots & a \\\\ a & x & \\cdots & a \\\\ \\vdots & \\vdots & & \\vdots \\\\ a & a & \\cdots & x\\end{vmatrix}$ 的值为？',
            opts: [
              '$[x + (n-1)a](x-a)^{n-1}$',
              '$[x + na](x-a)^{n-1}$',
              '$(x+a)(x-a)^{n-1}$',
              '$x^n - a^n$'
            ],
            ans: 0,
            exp: '（教材例 1.26）每行和均为 $x+(n-1)a$，全加到第 1 列提公因式，再各行减第 1 行即化上三角得 $[x+(n-1)a](x-a)^{n-1}$。'
          },
          {
            q: '计算 4 阶范德蒙德行列式 $\\begin{vmatrix}1 & 1 & 1 & 1 \\\\ 1 & 2 & 3 & 4 \\\\ 1 & 4 & 9 & 16 \\\\ 1 & 8 & 27 & 64\\end{vmatrix} =$',
            opts: ['$6$', '$12$', '$24$', '$48$'],
            ans: 1,
            exp: '这里 $x_1=1, x_2=2, x_3=3, x_4=4$，由范德蒙德公式：$(2-1)(3-1)(4-1)(3-2)(4-2)(4-3) = 1\\cdot 2\\cdot 3\\cdot 1\\cdot 2\\cdot 1 = 12$。'
          },
          {
            q: '4 阶爪形行列式 $D = \\begin{vmatrix}1 & 1 & 1 & 1 \\\\ 1 & 2 & 0 & 0 \\\\ 1 & 0 & 3 & 0 \\\\ 1 & 0 & 0 & 6\\end{vmatrix}$ 的值为？',
            opts: ['$0$', '$1$', '$6$', '$36$'],
            ans: 0,
            exp: '套爪形行列式公式：$D = 2\\cdot 3\\cdot 6\\left(1 - \\frac{1}{2} - \\frac{1}{3} - \\frac{1}{6}\\right) = 36\\cdot 0 = 0$！'
          },
          {
            q: '已知 $n$ 阶三对角行列式 $D_n = \\begin{vmatrix}2 & 1 & & \\\\ 1 & 2 & 1 & \\\\ & \\ddots & \\ddots & 1 \\\\ & & 1 & 2\\end{vmatrix}$，则 5 阶行列式 $D_5 =$',
            opts: ['$5$', '$6$', '$10$', '$32$'],
            ans: 1,
            exp: '由教材例 1.28 递推公式 $D_n=2D_{n-1}-D_{n-2}$ 与初值 $D_1=2,\\ D_2=3$ 得 $D_n = n+1$，故 $D_5 = 6$。'
          }
        ],
        [
          {
            tag: '套路 1',
            title: '行（列）和相等型 $n$ 阶行列式（教材例 1.26）',
            tip: '每行元素之和都等于同一个数 $S$ 时，==“全加到第 1 列 → 提公因式 $S$ → 各行减第 1 行”==三板斧秒杀！',
            steps: [
              '将第 $2,3,\\dots,n$ 列全部加到第 1 列，使第 1 列全变为行和 $S$。',
              '提取第 1 列的公因式 $S$，使第 1 列全为 $1$。',
              '从第 2 行起逐行减去第 1 行（$\\mathrm{r}_i - \\mathrm{r}_1$），化为上三角形直接读出结果。'
            ],
            example: {
              problem: String.raw`计算 4 阶行列式 $D = \begin{vmatrix}a & b & b & b \\ b & a & b & b \\ b & b & a & b \\ b & b & b & a\end{vmatrix}$。`,
              derivation: [
                String.raw`每行和均为 $a+3b$，将第 2,3,4 列加到第 1 列并提公因式：$$D = (a+3b)\begin{vmatrix}1 & b & b & b \\ 1 & a & b & b \\ 1 & b & a & b \\ 1 & b & b & a\end{vmatrix}.$$`,
                String.raw`第 2,3,4 行均减去第 1 行：$$D = (a+3b)\begin{vmatrix}1 & b & b & b \\ 0 & a-b & 0 & 0 \\ 0 & 0 & a-b & 0 \\ 0 & 0 & 0 & a-b\end{vmatrix} = (a+3b)(a-b)^3.$$`
              ],
              verify: String.raw`代入 $a=1,b=0$ 得 $1$（单位阵），代入 $a=b$ 得 $0$（四行全相同），全部吻合。`
            }
          },
          {
            tag: '套路 2',
            title: '爪形（箭形）行列式消元法',
            tip: '只有第 1 行、第 1 列与主对角线非零时，==借主对角线逐列消掉第 1 行（或逐行消掉第 1 列）==，立刻变三角！',
            steps: [
              '检查各主对角元 $a_2, a_3, \\dots, a_n$ 是否非零（若有 $0$ 需单独按该行/列展开）。',
              '对 $i=2,\\dots,n$，做行变换 ==$\\mathrm{r}_1 - \\frac{b_i}{a_i}\\mathrm{r}_i$==（将第 1 行第 $i$ 列元素消成 $0$）。',
              '此时行列式化为下三角形，左上角元素变为 ==$a_1 - \\sum_{i=2}^n \\frac{b_i c_i}{a_i}$==，连乘主对角元即得！'
            ],
            example: {
              problem: String.raw`计算爪形行列式 $D_n = \begin{vmatrix}1 & 1 & 1 & \cdots & 1 \\ 1 & a_1 & 0 & \cdots & 0 \\ 1 & 0 & a_2 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 1 & 0 & 0 & \cdots & a_{n-1}\end{vmatrix}\ (a_i \neq 0)$。`,
              derivation: [
                String.raw`对第 $2,3,\dots,n$ 行，分别乘 $-\frac{1}{a_1}, -\frac{1}{a_2}, \dots, -\frac{1}{a_{n-1}}$ 加到第 1 行，把第 1 行右侧所有 $1$ 消为 $0$：$$D_n = \begin{vmatrix}1 - \sum_{i=1}^{n-1}\frac{1}{a_i} & 0 & 0 & \cdots & 0 \\ 1 & a_1 & 0 & \cdots & 0 \\ 1 & 0 & a_2 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 1 & 0 & 0 & \cdots & a_{n-1}\end{vmatrix}.$$`,
                String.raw`已成下三角形，直接连乘主对角元：$$D_n = a_1a_2\cdots a_{n-1}\left(1 - \sum_{i=1}^{n-1}\frac{1}{a_i}\right).$$`
              ],
              verify: String.raw`取 $n=2$：$\begin{vmatrix}1&1\\1&a_1\end{vmatrix}=a_1-1 = a_1(1-\frac{1}{a_1})$，精确无误！`
            }
          },
          {
            tag: '套路 3',
            title: '范德蒙德（Vandermonde）行列式与缺行补行法（教材例 1.27）',
            tip: '背熟公式 ==$V_n(x_1,\\dots,x_n) = \\prod_{1\\le i < j \\le n}(x_j - x_i)$==（永远是**大下标减左小下标**！）；若少了某一行，就加一行一列用变量 $x$ 补齐，求 $x^k$ 的系数！',
            steps: [
              '核对第 1 行全为 $1$，第 2 行为 $x_1,\\dots,x_n$，往下依次为平方、立方至 $n-1$ 次方（若为转置形态，利用转置不变性直接套用）。',
              '按“右减左”写出所有两两差值乘积：$(x_2-x_1)(x_3-x_1)\\cdots(x_n-x_{n-1})$，共 $\\frac{n(n-1)}{2}$ 个因子。',
              '【缺行技巧】若缺了 $k$ 次方行（如缺 $x^2$ 行，多了 $x^3$ 行），在最右增一列 $(1, x, x^2, x^3)^{\\mathrm{T}}$ 并在缺失位置补入 $x^2$ 行升阶，比较两边 $x^2$ 的系数即可！'
            ],
            example: {
              problem: String.raw`计算缺行范德蒙德行列式 $D = \begin{vmatrix}1 & 1 & 1 \\ a & b & c \\ a^3 & b^3 & c^3\end{vmatrix}$。`,
              derivation: [
                String.raw`构造 4 阶完整范德蒙德行列式：$$f(x) = \begin{vmatrix}1 & 1 & 1 & 1 \\ a & b & c & x \\ a^2 & b^2 & c^2 & x^2 \\ a^3 & b^3 & c^3 & x^3\end{vmatrix} = (b-a)(c-a)(c-b)(x-a)(x-b)(x-c).$$`,
                String.raw`一方面按第 4 列展开，$x^2$ 的系数为 $(-1)^{3+4}D = -D$。`,
                String.raw`另一方面展开多项式 $(x-a)(x-b)(x-c) = x^3 - (a+b+c)x^2 + \cdots$，故 $x^2$ 系数为 $-(a+b+c)(b-a)(c-a)(c-b)$。`,
                String.raw`比较系数立得：$$D = (a+b+c)(b-a)(c-a)(c-b).$$`
              ],
              verify: String.raw`取 $a=0,b=1,c=2$：原式 $=\begin{vmatrix}1&1&1\\0&1&2\\0&1&8\end{vmatrix}=6$，公式 $=3\cdot 1\cdot 2\cdot 1=6$，完美匹配！`
            }
          },
          {
            tag: '套路 4',
            title: '加边法（升阶法）化繁为简',
            tip: '遇到各行去掉对角元后呈相同常数（如 $a_{ij}=c$ 对 $i\\neq j$）或 $a_{ij}=a_i+b_j$ 时，外围加 1 行 1 列升为 $n+1$ 阶，一键变爪形！',
            steps: [
              '在原 $n$ 阶行列式最上方加一行 $(1, 0, \\dots, 0)$，最左侧加一列 $(1, c_1, \\dots, c_n)^{\\mathrm{T}}$，由按第 1 行展开知其值严格等于原行列式。',
              '用新加的第 1 列消去其余各列中的公共项，化为爪形行列式或三角形行列式。',
              '套用爪形公式写出最终答案。'
            ],
            example: {
              problem: String.raw`用加边法计算 $D_n = \begin{vmatrix}x_1+a & a & \cdots & a \\ a & x_2+a & \cdots & a \\ \vdots & \vdots & \ddots & \vdots \\ a & a & \cdots & x_n+a\end{vmatrix}\ (x_i\neq 0)$。`,
              derivation: [
                String.raw`左加一列 $(1,a,\dots,a)^{\mathrm{T}}$、上加一行 $(1,0,\dots,0)$ 升为 $n+1$ 阶：$$D_n = \begin{vmatrix}1 & 0 & 0 & \cdots & 0 \\ a & x_1+a & a & \cdots & a \\ a & a & x_2+a & \cdots & a \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ a & a & a & \cdots & x_n+a\end{vmatrix}.$$`,
                String.raw`从第 2 列起每列减去第 1 列（$\mathrm{c}_j-\mathrm{c}_1$），瞬间变成爪形：$$D_n = \begin{vmatrix}1 & -1 & -1 & \cdots & -1 \\ a & x_1 & 0 & \cdots & 0 \\ a & 0 & x_2 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ a & 0 & 0 & \cdots & x_n\end{vmatrix}.$$`,
                String.raw`套爪形消元（$\mathrm{r}_1 + \sum \frac{1}{x_i}\mathrm{r}_{i+1}$）：$$D_n = x_1x_2\cdots x_n\left(1 + a\sum_{i=1}^{n}\frac{1}{x_i}\right).$$`
              ],
              verify: String.raw`当 $x_1=\dots=x_n=x-a$ 时退化为 $(x-a)^n(1+\frac{na}{x-a})=[x+(n-1)a](x-a)^{n-1}$，与例 1.26 完全一致！`
            }
          },
          {
            tag: '套路 5',
            title: '三对角线型行列式：按第 1 行展开 + 递推法（教材例 1.28）',
            tip: '遇到只有主对角与相邻两条次对角线非零的 $n$ 阶行列式，==按第 1 行展开，再把第二个子行列式按第 1 列展开==，必得二阶递推公式 $D_n = a D_{n-1} - bc D_{n-2}$！',
            steps: [
              '按第 1 行展开，第 1 项是 $a D_{n-1}$，第 2 项带负号且其第 1 列仅首元非零。',
              '把第 2 个余子式按第 1 列展开，得到递推关系 ==$D_n = a D_{n-1} - bc D_{n-2}$==。',
              '算出初值 $D_1, D_2$，用特征方程 $r^2-ar+bc=0$ 或猜想+数学归纳法解出通项 $D_n$。'
            ],
            example: {
              problem: String.raw`（教材例 1.28）计算 $n$ 阶三对角行列式 $D_n = \begin{vmatrix}2 & 1 & & \\ 1 & 2 & 1 & \\ & \ddots & \ddots & 1 \\ & & 1 & 2\end{vmatrix}$。`,
              derivation: [
                String.raw`按第 1 行展开：$$D_n = 2D_{n-1} - 1\cdot\begin{vmatrix}1 & 1 & 0 & \cdots \\ 0 & 2 & 1 & \cdots \\ 0 & 1 & 2 & \cdots \\ \vdots & \vdots & \vdots & \ddots\end{vmatrix}.$$`,
                String.raw`将右端行列式再按第 1 列展开，得递推公式：$D_n = 2D_{n-1} - D_{n-2}\ (n\ge 3)$。`,
                String.raw`改写为等差递推 $D_n - D_{n-1} = D_{n-1} - D_{n-2} = \dots = D_2 - D_1$。算出 $D_1=2,\ D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$，故公差为 $1$，于是 $D_n = n+1$！`
              ],
              verify: String.raw`代入 $n=3$：$D_3 = 2D_2 - D_1 = 6-2 = 4 = 3+1$，精准无误。`
            }
          }
        ]
      ),

      T('t1-6-4', '1.6.4', '行列式的应用',
        '用行列式给出方阵可逆的充要条件、伴随矩阵逆公式 $\\boldsymbol{A}^{-1}=\\frac{1}{|\\boldsymbol{A}|}\\boldsymbol{A}^*$，以及求解 $n$ 元方阵线性方程组的克拉默法则。',
        [
          '==定义 1.11（伴随矩阵 $\\boldsymbol{A}^*$）==：对 $n$ 阶方阵 $\\boldsymbol{A}=(a_{ij})$（$n\\ge 2$），把各元素的==代数余子式按转置位置排列==得到的矩阵称为伴随矩阵：',
          { label: '伴随矩阵定义与第一核心恒等式', formula: String.raw`$$\boldsymbol{A}^* = \begin{pmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{pmatrix}, \qquad \boldsymbol{A}\boldsymbol{A}^* = \boldsymbol{A}^*\boldsymbol{A} = |\boldsymbol{A}|\boldsymbol{E}$$` },
          '==定理 1.10（可逆充要条件与伴随逆公式）==：方阵 $\\boldsymbol{A}$ 可逆 $\\iff$ ==$|\\boldsymbol{A}|\\neq 0$==；且当 $|\\boldsymbol{A}|\\neq 0$ 时，==$\\boldsymbol{A}^{-1}=\\frac{1}{|\\boldsymbol{A}|}\\boldsymbol{A}^*$==（也常反写为 ==$\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{A}^{-1}$== 来消灭 $\\boldsymbol{A}^*$！）。',
          '==伴随矩阵高频公式全家桶（考试必背！）==：',
          {
            table: {
              headers: ['公式', '适用条件', '推导要领'],
              rows: [
                ['==$|\\boldsymbol{A}^*| = |\\boldsymbol{A}|^{n-1}$==', '所有 $n\\ge 2$ 方阵（含不可逆！）', '由 $\\boldsymbol{A}\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{E}$ 两边取行列式，$\\boldsymbol{A}$ 不可逆时另证均为 $0$'],
                ['==$(k\\boldsymbol{A})^* = k^{n-1}\\boldsymbol{A}^*$==', '任意常数 $k$', '每个 $n-1$ 阶代数余子式提取 $k^{n-1}$'],
                ['==$(\\boldsymbol{A}^{\\mathrm{T}})^* = (\\boldsymbol{A}^*)^{\\mathrm{T}}$==', '任意方阵', '转置与求代数余子式可交换'],
                ['==$(\\boldsymbol{A}^{-1})^* = (\\boldsymbol{A}^*)^{-1} = \\frac{1}{|\\boldsymbol{A}|}\\boldsymbol{A}$==', '$\\boldsymbol{A}$ 可逆', '由 $\\boldsymbol{A}^* = |\\boldsymbol{A}|\\boldsymbol{A}^{-1}$ 两边取逆'],
                ['==$(\\boldsymbol{A}\\boldsymbol{B})^* = \\boldsymbol{B}^*\\boldsymbol{A}^*$==', '同阶方阵（穿脱原则！）', '可逆时由 $|\\boldsymbol{A}\\boldsymbol{B}|(\\boldsymbol{A}\\boldsymbol{B})^{-1}$ 直接推出'],
                ['==$(\\boldsymbol{A}^*)^* = |\\boldsymbol{A}|^{n-2}\\boldsymbol{A}$==', '$n\\ge 2$（$n=2$ 时 $(\\boldsymbol{A}^*)^*=\\boldsymbol{A}$）', '套公式 $(\\boldsymbol{A}^*)^* = |\\boldsymbol{A}^*|(\\boldsymbol{A}^*)^{-1} = |\\boldsymbol{A}|^{n-1}\\cdot\\frac{1}{|\\boldsymbol{A}|}\\boldsymbol{A}$']
              ]
            }
          },
          '==定理 1.12（克拉默 / Cramer 法则）==：对 $n$ 个方程、$n$ 个未知量的线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$，若系数行列式 ==$D=|\\boldsymbol{A}|\\neq 0$==，则方程组有==唯一解== ==$x_j = \\frac{D_j}{D}\\ (j=1,\\dots,n)$==（$D_j$ 是用常数列 $\\boldsymbol{b}$ 替换 $\\boldsymbol{A}$ 的第 $j$ 列所得行列式）。特别地，方阵齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 有非零解 $\\iff$ ==$|\\boldsymbol{A}|=0$==！'
        ],
        {
          tag: '化简消星法',
          title: '用 $\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{A}^{-1}$ 化简含伴随矩阵的矩阵方程与行列式',
          tip: '只要题目给出 $\\boldsymbol{A}$ 可逆（$|\\boldsymbol{A}|\\neq 0$）并出现 $\\boldsymbol{A}^*$，第一反应就是用 ==$\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{A}^{-1}$== 把 $\\boldsymbol{A}^*$ 彻底替换掉，再做代数化简！',
          steps: [
            '先计算或由已知条件提取出 $|\\boldsymbol{A}|$（确认 $|\\boldsymbol{A}|\\neq 0$）。',
            '将表达式中所有 $\\boldsymbol{A}^*$ 替换为 ==$|\\boldsymbol{A}|\\boldsymbol{A}^{-1}$==，或将方程两边同乘 $\\boldsymbol{A}$ 利用 ==$\\boldsymbol{A}\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{E}$== 消去 $\\boldsymbol{A}^*$。',
            '化简后再结合初等变换法求最终结果，避免盲目算 9 个代数余子式！'
          ],
          example: {
            problem: String.raw`设 3 阶方阵 $\boldsymbol{A}$ 满足 $|\boldsymbol{A}|=2$，求行列式 $|(2\boldsymbol{A})^{-1} - 3\boldsymbol{A}^*|$ 的值。`,
            derivation: [
              String.raw`用 $\boldsymbol{A}^* = |\boldsymbol{A}|\boldsymbol{A}^{-1} = 2\boldsymbol{A}^{-1}$ 消去伴随矩阵：$$(2\boldsymbol{A})^{-1} - 3\boldsymbol{A}^* = \frac{1}{2}\boldsymbol{A}^{-1} - 3(2\boldsymbol{A}^{-1}) = \left(\frac{1}{2} - 6\right)\boldsymbol{A}^{-1} = -\frac{11}{2}\boldsymbol{A}^{-1}.$$`,
              String.raw`对 3 阶矩阵提取数乘因子（注意是 3 次方！）：$$\left|-\frac{11}{2}\boldsymbol{A}^{-1}\right| = \left(-\frac{11}{2}\right)^3|\boldsymbol{A}^{-1}| = -\frac{1331}{8}\cdot\frac{1}{2} = -\frac{1331}{16}.$$`
            ],
            verify: String.raw`复核两处易错点：$(2\boldsymbol{A})^{-1}=\frac{1}{2}\boldsymbol{A}^{-1}$（不是 $\frac{1}{8}$）；提取行列式系数时是 $(-\frac{11}{2})^3$（3 阶方阵的 3 次方）！`
          }
        },
        [
          ['头号书写错', '伴随矩阵 $\\boldsymbol{A}^*$ 忘记转置！', '第 $i$ 行第 $j$ 列元素的代数余子式 $A_{ij}$ 必须放在 $\\boldsymbol{A}^*$ 的==第 $j$ 行第 $i$ 列==！2 阶特例：$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^*=\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$（主对调、副变号）。'],
          ['局限性提醒', '克拉默法则的适用边界', '克拉默法则仅适用于==方程个数 = 未知量个数且 $|\\boldsymbol{A}|\\neq 0$==；当 $|\\boldsymbol{A}|=0$ 时，非齐次方程组可能无解也可能有无穷多解，无法用克拉默法则区分（需用第 3 章高斯消元法）。']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}$ 为 4 阶方阵，且 $|\\boldsymbol{A}|=-3$，则 $|\\boldsymbol{A}^*| =$',
            opts: ['$-27$', '$27$', '$81$', '$-9$'],
            ans: 0,
            exp: '由 $|\\boldsymbol{A}^*|=|\\boldsymbol{A}|^{n-1}=(-3)^{4-1}=(-3)^3=-27$。'
          },
          {
            q: '若 3 阶方阵 $\\boldsymbol{A}$ 满足 $|\\boldsymbol{A}|=\\frac{1}{2}$，则 $|(3\\boldsymbol{A})^{-1} - 2\\boldsymbol{A}^*|$ 等于？',
            opts: ['$-\\frac{8}{27}$', '$-\\frac{16}{27}$', '$\\frac{16}{27}$', '$-\\frac{4}{9}$'],
            ans: 1,
            exp: '$\\boldsymbol{A}^*=\\frac{1}{2}\\boldsymbol{A}^{-1}$，故 $(3\\boldsymbol{A})^{-1}-2\\boldsymbol{A}^*=\\frac{1}{3}\\boldsymbol{A}^{-1}-\\boldsymbol{A}^{-1}=-\\frac{2}{3}\\boldsymbol{A}^{-1}$；取 3 阶行列式得 $(-\\frac{2}{3})^3\\cdot 2 = -\\frac{8}{27}\\cdot 2 = -\\frac{16}{27}$。'
          }
        ],
        [
          {
            tag: '克拉默法则',
            title: '用克拉默法则解含参方阵方程组 / 仅求单个未知量 $x_k$',
            tip: '当题目只需算某一个分量（如只需 $x_2$）或讨论方阵齐次方程组何时有非零解时，克拉默法则比全套消元更直接！',
            steps: [
              '计算系数行列式 $D=|\\boldsymbol{A}|$；若为齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$，令 ==$D=0$== 即得有非零解的充要条件。',
              '对非齐次且 $D\\neq 0$，把 $\\boldsymbol{A}$ 的第 $k$ 列换为右端常数列 $\\boldsymbol{b}$，算出 $D_k$。',
              '直接输出 ==$x_k = \\frac{D_k}{D}$==。'
            ],
            example: {
              problem: String.raw`当 $\lambda$ 取何值时，齐次线性方程组 $\begin{cases}(\lambda-1)x_1 + x_2 + x_3 = 0, \\ x_1 + (\lambda-1)x_2 + x_3 = 0, \\ x_1 + x_2 + (\lambda-1)x_3 = 0\end{cases}$ 有非零解？`,
              derivation: [
                String.raw`系数矩阵为 3 阶方阵，故有非零解 $\iff$ 系数行列式 $D=0$。`,
                String.raw`利用行和相等型（每行和为 $\lambda+1$）速算行列式：$$D = (\lambda+1)\begin{vmatrix}1 & 1 & 1 \\ 1 & \lambda-1 & 1 \\ 1 & 1 & \lambda-1\end{vmatrix} = (\lambda+1)\begin{vmatrix}1 & 1 & 1 \\ 0 & \lambda-2 & 0 \\ 0 & 0 & \lambda-2\end{vmatrix} = (\lambda+1)(\lambda-2)^2.$$`,
                String.raw`令 $D=0$，解得 $\lambda = -1$ 或 $\lambda = 2$。`
              ],
              verify: String.raw`当 $\lambda=2$ 时三行全相同，秩为 1 必有非零解；当 $\lambda=-1$ 时三行之和为零向量，也必有非零解！`
            }
          }
        ]
      )
    ]),

    // ==================== 1.7 矩阵的秩 ====================
    S('s1-7', '1.7', '矩阵的秩', [
      T('t1-7-1', '1.7.1', '基本概念',
        '矩阵的秩 $\\mathrm{r}(\\boldsymbol{A})$ 刻画矩阵所含“独立信息”的真正维数，也是本教材后续定义向量组线性相关性与方程组解结构的基石。',
        [
          '==$k$ 阶子式==：在 $m\\times n$ 矩阵 $\\boldsymbol{A}$ 中任取 $k$ 行 $k$ 列（$k\\le\\min\\{m,n\\}$），交点元素按原顺序组成的 $k$ 阶行列式（共有 $C_m^k C_n^k$ 个）。',
          '==定义 1.12（矩阵的秩）==：非零矩阵 $\\boldsymbol{A}$ 中==不为零的子式的最高阶数==称为 $\\boldsymbol{A}$ 的秩，记作 ==$\\mathrm{r}(\\boldsymbol{A})$==；规定 ==$\\mathrm{r}(\\boldsymbol{O})=0$==。',
          '基本范围：==$0 \\le \\mathrm{r}(\\boldsymbol{A}_{m\\times n}) \\le \\min\\{m,n\\}$==；且 $\\mathrm{r}(\\boldsymbol{A})\\ge r \\iff$ 存在一个 $r$ 阶非零子式；$\\mathrm{r}(\\boldsymbol{A})<r \\iff$ 所有 $r$ 阶子式全为 $0$。',
          '==定义 1.13（满秩分类）==：若 $\\mathrm{r}(\\boldsymbol{A})=m$ 称==行满秩矩阵==；若 $\\mathrm{r}(\\boldsymbol{A})=n$ 称==列满秩矩阵==；若 $n$ 阶方阵 $\\mathrm{r}(\\boldsymbol{A})=n$ 称==满秩方阵（非奇异矩阵）==，等价于可逆、等价于 $|\\boldsymbol{A}|\\neq 0$。',
          '==行阶梯形矩阵的秩==：直接等于其==非零行的行数==！'
        ],
        {
          tag: '概念判别',
          title: '子式法与行阶梯形法直接判定矩阵秩',
          tip: '若矩阵已是行阶梯形，直接数非零行数；若为 2 阶或含简单零块的低阶矩阵，找最高阶非零子式往往更快。',
          steps: [
            '判断矩阵是否已为行阶梯形：若是，直接数==非零行数==即为 $\\mathrm{r}(\\boldsymbol{A})$。',
            '若是低阶矩阵（如 $2\\times 3$ 或 $3\\times 3$ 含大量零），先找一个显然非零的 $k$ 阶子式（确定下界 $\\mathrm{r}(\\boldsymbol{A})\\ge k$），再检验所有 $k+1$ 阶子式是否全为 $0$。',
            '对一般 $3\\times 4$ 及以上矩阵，切勿逐一算所有子式，转用 1.7.2 初等行变换法化阶梯！'
          ],
          example: {
            problem: String.raw`（教材例 1.39 改编）求 $\boldsymbol{A}=\begin{pmatrix}1 & 2 \\ 2 & 4\end{pmatrix}$ 与行阶梯形矩阵 $\boldsymbol{C}=\begin{pmatrix}1 & 6 & 3 & 1 & 2 \\ 0 & 2 & 4 & 1 & 0 \\ 0 & 0 & 0 & 5 & 7 \\ 0 & 0 & 0 & 0 & 0\end{pmatrix}$ 的秩。`,
            derivation: [
              String.raw`对 $\boldsymbol{A}$：唯一的 2 阶子式 $|\boldsymbol{A}|=4-4=0$，而 1 阶子式 $|1|=1\neq 0$，故 $\mathrm{r}(\boldsymbol{A})=1$。`,
              String.raw`对 $\boldsymbol{C}$：它是行阶梯形，非零行共 3 行（取第 1,2,3 行与第 1,2,4 列即得非零 3 阶上三角子式 $\begin{vmatrix}1&6&1\\0&2&1\\0&0&5\end{vmatrix}=10\neq 0$，而所有 4 阶子式含全零行必为 $0$），故 $\mathrm{r}(\boldsymbol{C})=3$。`
            ],
            verify: String.raw`行阶梯形的非零首元分别在第 1、2、4 列，共 3 个主元，因此秩严格等于 3。`
          }
        },
        [
          ['概念辨析', '“降秩矩阵”与“奇异矩阵”', '对方阵而言：==奇异 $\\iff$ 降秩（$\\mathrm{r}(\\boldsymbol{A})<n$）$\\iff |\\boldsymbol{A}|=0 \\iff$ 不可逆==；非奇异 $\\iff$ 满秩 $\\iff |\\boldsymbol{A}|\\neq 0 \\iff$ 可逆。']
        ],
        [
          {
            q: '若 $4\\times 5$ 矩阵 $\\boldsymbol{A}$ 的所有 3 阶子式全为零，而存在非零 2 阶子式，则 $\\mathrm{r}(\\boldsymbol{A}) =$',
            opts: ['$1$', '$2$', '$3$', '$4$'],
            ans: 1,
            exp: '所有 3 阶子式全为 0，由按行展开知所有 4 阶子式也必全为 0，故非零子式最高阶数为 2。'
          },
          {
            q: '矩阵 $\\boldsymbol{A}=\\begin{pmatrix}1 & 2 & 3 & 4 \\\\ 0 & 0 & 5 & 6 \\\\ 0 & 0 & 0 & 0\\end{pmatrix}$ 的秩为？',
            opts: ['$1$', '$2$', '$3$', '$4$'],
            ans: 1,
            exp: '$\\boldsymbol{A}$ 已是行阶梯形矩阵，非零行共有 2 行，故 $\\mathrm{r}(\\boldsymbol{A})=2$。'
          }
        ]
      ),

      T('t1-7-2', '1.7.2', '几个重要结论',
        '“初等变换不改变矩阵的秩”使算秩极简，而秩的 8 大不等式与伴随阵秩三段论是期中期末与考研证明题的绝对核心！',
        [
          '==定理 1.13（算秩根本定理）==：==初等变换不改变矩阵的秩==。推论：$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}})$；若 $\\boldsymbol{P},\\boldsymbol{Q}$ 可逆，则 ==$\\mathrm{r}(\\boldsymbol{P}\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A}\\boldsymbol{Q})=\\mathrm{r}(\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q})=\\mathrm{r}(\\boldsymbol{A})$==。',
          '==矩阵等价的秩判别==：同型矩阵 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 等价 $\\iff$ ==$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$==（且唯一等价标准形为 $\\boldsymbol{E}_{m\\times n}^{(r)}$）。',
          '==必背 8 大秩的恒等式与不等式（教材性质 1.11 ~ 1.14 及核心推论）==：',
          {
            table: {
              headers: ['性质 / 结论', '数学表达式', '高频用途'],
              rows: [
                ['① ==拼块秩界==', '$\\max\\{\\mathrm{r}(\\boldsymbol{A}),\\mathrm{r}(\\boldsymbol{B})\\} \\le \\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B}) \\le \\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})$', '判断增广阵秩与方程组相容性'],
                ['② ==矩阵和的秩==', '==$\\mathrm{r}(\\boldsymbol{A}+\\boldsymbol{B}) \\le \\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})$==', '放缩和矩阵的秩上界'],
                ['③ ==乘积秩上界==', '==$\\mathrm{r}(\\boldsymbol{A}\\boldsymbol{B}) \\le \\min\\{\\mathrm{r}(\\boldsymbol{A}),\\mathrm{r}(\\boldsymbol{B})\\}$==', '口诀：**越乘越小**'],
                ['④ ==Sylvester 不等式==', '==$\\mathrm{r}(\\boldsymbol{A}_{s\\times n}\\boldsymbol{B}_{n\\times t}) \\ge \\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})-n$==', '特别地，==$\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}\\implies \\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})\\le n$=='],
                ['⑤ ==乘以满秩阵保秩==', '若 $\\boldsymbol{P}$ 列满秩则 $\\mathrm{r}(\\boldsymbol{P}\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A})$；若 $\\boldsymbol{Q}$ 行满秩则 $\\mathrm{r}(\\boldsymbol{A}\\boldsymbol{Q})=\\mathrm{r}(\\boldsymbol{A})$', '推广可逆阵保秩结论'],
                ['⑥ ==Gram 阵保秩==', '实矩阵恒有 ==$\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{A}\\boldsymbol{A}^{\\mathrm{T}}) = \\mathrm{r}(\\boldsymbol{A})$==', '最小二乘与正定性核心桥梁'],
                ['⑦ ==伴随矩阵秩三段论==', '==$\\mathrm{r}(\\boldsymbol{A}^*) = \\begin{cases}n, & \\mathrm{r}(\\boldsymbol{A})=n \\\\ 1, & \\mathrm{r}(\\boldsymbol{A})=n-1 \\\\ 0, & \\mathrm{r}(\\boldsymbol{A})<n-1\\end{cases}$==', '教材例 1.45，期末/考研超高频必考！'],
                ['⑧ ==满秩分解存在性==', '若 $\\mathrm{r}(\\boldsymbol{A}_{s\\times n})=r>0$，存在列满秩 $\\boldsymbol{G}_{s\\times r}$ 与行满秩 $\\boldsymbol{H}_{r\\times n}$ 使 ==$\\boldsymbol{A}=\\boldsymbol{G}\\boldsymbol{H}$==', '教材例 1.43（具体算法见 3.3.3）']
              ]
            }
          }
        ],
        {
          tag: '核心算秩法',
          title: '初等行变换化行阶梯形求具体/含参数矩阵的秩（教材例 1.42）',
          tip: '遇到含参数 $a$ 的矩阵求秩，==切忌在未讨论 $a$ 是否为零前用含 $a$ 的因式作除数！== 优先把不含参数（最好是 $1$）的行换到第一行再消元，最后按阶梯对角线上的含参因式分类讨论！',
          steps: [
            '仅作初等行变换（也可加列变换，但只做行变换最不易乱），优先将首元为常数 $1$ 的行对换到顶部。',
            '自上而下消成行阶梯形 $\\boldsymbol{B}$，使参数尽可能集中在最底行（或最后几个主对角位）并因式分解。',
            '令各含参主对角因式分别等于 $0$ 与不等于 $0$，逐一将参数值代回阶梯形 $\\boldsymbol{B}$ 数非零行数，做到==不重不漏==。'
          ],
          example: {
            problem: String.raw`（教材例 1.42）求含参矩阵 $\boldsymbol{A}=\begin{pmatrix}a & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a\end{pmatrix}$ 的秩（按参数 $a$ 分类讨论）。`,
            derivation: [
              String.raw`先对换 $\mathrm{r}_1\leftrightarrow\mathrm{r}_3$ 把常数 $1$ 换到左上角，避开分母出现 $a$：$$\boldsymbol{A} \xrightarrow{\mathrm{r}_1\leftrightarrow\mathrm{r}_3} \begin{pmatrix}1 & 1 & a \\ 1 & a & 1 \\ a & 1 & 1\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_2-\mathrm{r}_1 \\ \mathrm{r}_3-a\mathrm{r}_1}} \begin{pmatrix}1 & 1 & a \\ 0 & a-1 & 1-a \\ 0 & 1-a & 1-a^2\end{pmatrix}.$$`,
              String.raw`做 $\mathrm{r}_3+\mathrm{r}_2$ 消去第 2 列下方并因式分解：$$\xrightarrow{\mathrm{r}_3+\mathrm{r}_2} \begin{pmatrix}1 & 1 & a \\ 0 & a-1 & 1-a \\ 0 & 0 & (1-a)(a+2)\end{pmatrix} = \boldsymbol{B}.$$`,
              String.raw`按对角因式 $(a-1)$ 与 $(a+2)$ 分类讨论：
- 当 $a\neq 1$ 且 $a\neq -2$ 时，三行均为非零行，故 $\mathrm{r}(\boldsymbol{A})=3$；
- 当 $a=1$ 时，$\boldsymbol{B}=\begin{pmatrix}1&1&1\\0&0&0\\0&0&0\end{pmatrix}$，非零行数 $=1$，故 $\mathrm{r}(\boldsymbol{A})=1$；
- 当 $a=-2$ 时，$\boldsymbol{B}=\begin{pmatrix}1&1&-2\\0&-3&3\\0&0&0\end{pmatrix}$，非零行数 $=2$，故 $\mathrm{r}(\boldsymbol{A})=2$。`
            ],
            verify: String.raw`若先算行列式 $|\boldsymbol{A}|=(a+2)(a-1)^2$，可立刻锁定只需讨论 $a=1$ 和 $a=-2$ 两个临界点，绝不会漏情况！`
          }
        },
        [
          ['常犯错误', '仅凭 $|\\boldsymbol{A}|=0$ 断定 $\\mathrm{r}(\\boldsymbol{A})=n-1$', '==错误！== $|\\boldsymbol{A}|=0$ 只能说明 $\\mathrm{r}(\\boldsymbol{A})\\le n-1$，具体是 $n-1$ 还是更小（如上例 $a=1$ 时秩掉到 $1$），必须把临界参数代回矩阵数非零行！'],
          ['伴随阵易错', '当 $n$ 阶矩阵 $\\mathrm{r}(\\boldsymbol{A})=n-1$ 时，$\\mathrm{r}(\\boldsymbol{A}^*)$ 是多少？', '永远是 ==$1$==（不是 $n-1$！）。因为 $\\boldsymbol{A}\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{E}=\\boldsymbol{O} \\implies \\mathrm{r}(\\boldsymbol{A}^*)+\\mathrm{r}(\\boldsymbol{A})\\le n \\implies \\mathrm{r}(\\boldsymbol{A}^*)\\le 1$，又因至少存在一个 $n-1$ 阶非零子式故 $\\boldsymbol{A}^*\\neq\\boldsymbol{O}$，从而严格等于 $1$！']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}$ 为 4 阶方阵，且 $\\mathrm{r}(\\boldsymbol{A})=3$，则其伴随矩阵的秩 $\\mathrm{r}(\\boldsymbol{A}^*)$ 等于？',
            opts: ['$0$', '$1$', '$3$', '$4$'],
            ans: 1,
            exp: '由伴随矩阵秩三段论：$n=4$ 且 $\\mathrm{r}(\\boldsymbol{A})=n-1=3$ 时，必有 $\\mathrm{r}(\\boldsymbol{A}^*)=1$。'
          },
          {
            q: '设 $\\boldsymbol{A}$ 为 $4\\times 3$ 矩阵，$\\boldsymbol{B}$ 为 $3\\times 5$ 矩阵，且 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}$，若 $\\mathrm{r}(\\boldsymbol{A})=2$，则 $\\mathrm{r}(\\boldsymbol{B})$ 最大可能值为？',
            opts: ['$0$', '$1$', '$2$', '$3$'],
            ans: 1,
            exp: '由 Sylvester 推论 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}\\implies \\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})\\le 3$（中间维度 $n=3$），因 $\\mathrm{r}(\\boldsymbol{A})=2$，故 $\\mathrm{r}(\\boldsymbol{B})\\le 3-2=1$。'
          },
          {
            q: '设 $n$ 阶方阵 $\\boldsymbol{A}$ 满足 $\\boldsymbol{A}^2 = \\boldsymbol{A}$（幂等矩阵），则 $\\mathrm{r}(\\boldsymbol{A}) + \\mathrm{r}(\\boldsymbol{E} - \\boldsymbol{A})$ 必等于？',
            opts: ['$0$', '$1$', '$n$', '$2n$'],
            ans: 2,
            exp: '一方面 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A}) \\ge \\mathrm{r}(\\boldsymbol{A}+\\boldsymbol{E}-\\boldsymbol{A})=n$；另一方面 $\\boldsymbol{A}(\\boldsymbol{E}-\\boldsymbol{A})=\\boldsymbol{O} \\implies \\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A})\\le n$，夹逼得严格等于 $n$！'
          },
          {
            q: '设 3 阶含参矩阵 $\\boldsymbol{A} = \\begin{pmatrix}a & 1 & 1 \\\\ 1 & a & 1 \\\\ 1 & 1 & a\\end{pmatrix}$，若 $\\mathrm{r}(\\boldsymbol{A}) = 2$，则实数 $a$ 的值为？',
            opts: ['$1$', '$-2$', '$1$ 或 $-2$', '$0$'],
            ans: 1,
            exp: '由教材例 1.42：$|\\boldsymbol{A}|=(a+2)(a-1)^2$；代入 $a=1$ 得 $\\mathrm{r}(\\boldsymbol{A})=1$，代入 $a=-2$ 得 $\\mathrm{r}(\\boldsymbol{A})=2$，故 $a=-2$！'
          }
        ],
        [
          {
            tag: '证明神技',
            title: '分块打洞构造法证明抽象秩不等式（教材 p.63 证法二）',
            tip: '遇到证明 $\\mathrm{r}(\\boldsymbol{A}\\boldsymbol{B})\\ge\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})-n$ 或 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A})=n$（幂等阵 $\\boldsymbol{A}^2=\\boldsymbol{A}$）时，把它们装进一个分块对角阵，用分块初等变换打洞化简！',
            steps: [
              '将待关联的矩阵放进一个分块矩阵（如 $\\begin{pmatrix}\\boldsymbol{A} & \\boldsymbol{O} \\\\ \\boldsymbol{E}_n & \\boldsymbol{B}\\end{pmatrix}$ 或 $\\begin{pmatrix}\\boldsymbol{A} & \\boldsymbol{O} \\\\ \\boldsymbol{O} & \\boldsymbol{E}-\\boldsymbol{A}\\end{pmatrix}$）。',
              '构造分块可逆阵左乘、右乘（相当于分块初等行、列变换，严格保秩！），把其中一个块消成目标乘积 $\\boldsymbol{A}\\boldsymbol{B}$ 或单位块 $\\boldsymbol{E}$。',
              '对比变换前后的秩即秒出结论！'
            ],
            example: {
              problem: String.raw`设 $n$ 阶方阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2=\boldsymbol{A}$（幂等阵），证明：$\mathrm{r}(\boldsymbol{A}) + \mathrm{r}(\boldsymbol{E}-\boldsymbol{A}) = n$。`,
              derivation: [
                String.raw`一方面，由 $\mathrm{r}(\boldsymbol{A})+\mathrm{r}(\boldsymbol{E}-\boldsymbol{A}) \ge \mathrm{r}(\boldsymbol{A}+(\boldsymbol{E}-\boldsymbol{A})) = \mathrm{r}(\boldsymbol{E}) = n$（利用和矩阵秩不等式）。`,
                String.raw`另一方面，由 $\boldsymbol{A}^2=\boldsymbol{A}$ 得 $\boldsymbol{A}(\boldsymbol{E}-\boldsymbol{A}) = \boldsymbol{O}$，套用 Sylvester 推论得 $\mathrm{r}(\boldsymbol{A}) + \mathrm{r}(\boldsymbol{E}-\boldsymbol{A}) \le n$。`,
                String.raw`两面夹逼，立得 $\mathrm{r}(\boldsymbol{A}) + \mathrm{r}(\boldsymbol{E}-\boldsymbol{A}) = n$！（若用分块打洞法：$\begin{pmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}-\boldsymbol{A}\end{pmatrix} \to \begin{pmatrix}\boldsymbol{A}&\boldsymbol{A}\\\boldsymbol{E}-\boldsymbol{A}&\boldsymbol{E}-\boldsymbol{A}\end{pmatrix} \to \begin{pmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{E}&\boldsymbol{O}\end{pmatrix}$ 也可一步证出秩为 $n$！）`
              ],
              verify: String.raw`“夹逼法（和不等式下界 + 零乘积上界）”与“分块打洞法”是抽象秩证明的两大王牌！`
            }
          }
        ]
      )
    ])
  ];

  registerChapter({
    id: 'ch1',
    title: '第1章 矩阵',
    desc: '矩阵与特殊矩阵、矩阵运算与高次幂、分块矩阵、初等变换与初等矩阵、逆矩阵、归纳定义行列式与六大求法、矩阵的秩。',
    poem: '凡物皆数千古传，数系几度被拓展。矩阵代数为哪般？莫过集成数与算。\n加减数乘尚简单，矩阵乘除非等闲。深究子式可得秩，初等变换不变量。',
    sections: [...window.LA_CH1_SECTIONS_A, ...sectionsB]
  });
})();
