// 第2章 n 维向量（2.1 ~ 2.6）
// 严格同步陈建龙等《线性代数（第三版）》目录、以秩定义线性相关性体系及记号
(function () {
  const { registerChapter, S, T } = window.LA_BOOK;

  registerChapter({
    id: 'ch2',
    title: '第2章 $n$ 维向量',
    desc: 'n 维向量与线性表示、以矩阵秩刻画线性相关性、等价刻画 I & II、极大无关组、向量空间与基坐标变换、内积施密特正交化与正交矩阵。',
    poem: '物理几何论向量，通观大小及方向。且看加法与数乘，代数形式可推广。\n分块矩阵向量组，手足情深深相伴。线性相关有冗余，选出代表得精华。',
    sections: [
      // ==================== 2.1 n 维向量及其运算 ====================
      S('s2-1', '2.1', '$n$ 维向量及其运算', [
        T('t2-1-1', '2.1.1', '$n$ 维向量的概念',
          '将二维、三维几何向量推广为由 $n$ 个实数组成的有序数组，用代数工具统一研究高维空间结构。',
          [
            '==$n$ 维向量==：由 $n$ 个数 $a_1, a_2, \\dots, a_n$ 组成的有序数组，称为 $n$ 维向量，$a_i$ 称为第 $i$ 个==分量==。',
            '写成一行 $(a_1, a_2, \\dots, a_n)$ 称为==行向量==；写成一列 $(a_1, a_2, \\dots, a_n)^{\\mathrm{T}}$ 称为==列向量==（本书除特别说明外，向量均指==列向量==，记作 $\\boldsymbol{\\alpha}, \\boldsymbol{\\beta}, \\boldsymbol{\\gamma}, \\boldsymbol{\\eta}$）。',
            '==零向量 $\\boldsymbol{0}$==：所有分量全为 $0$ 的向量；==$n$ 维基本单位向量组== $\\boldsymbol{e}_1, \\boldsymbol{e}_2, \\dots, \\boldsymbol{e}_n$（$\\boldsymbol{e}_i$ 的第 $i$ 个分量为 $1$，其余全为 $0$）。',
            '所有 $n$ 维实向量的全体记作 ==$\\mathbb{R}^n$==。'
          ],
          {
            tag: '结构识别',
            title: '从矩阵按行/列拆出向量组，或用基本单位向量组展开任意向量',
            tip: '任意 $n$ 维向量 $\\boldsymbol{\\alpha}=(a_1,a_2,\\dots,a_n)^{\\mathrm{T}}$ 都可唯一写成 ==$\\boldsymbol{\\alpha} = a_1\\boldsymbol{e}_1 + a_2\\boldsymbol{e}_2 + \\cdots + a_n\\boldsymbol{e}_n$==。',
            steps: [
              '明确向量的==维数 $n$==（每个向量的分量个数）与==向量个数 $s$==（共有几个向量），切勿把二者搞混！',
              '遇到 $m\\times n$ 矩阵 $\\boldsymbol{A}$：它由 $n$ 个 ==$m$ 维列向量==组成，也由 $m$ 个 ==$n$ 维行向量==组成。',
              '在横排书写列向量时务必加上转置符号 $(\\cdots)^{\\mathrm{T}}$ 以节省版面并保持严谨。'
            ],
            example: {
              problem: String.raw`设矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & 0 & -2 & 3 \\ 2 & 5 & 1 & 4\end{pmatrix}$，指出其列向量组与行向量组各自的维数与个数，并用基本单位向量表示第 3 列。`,
              derivation: [
                String.raw`列向量组为 $\boldsymbol{\alpha}_1=(1,2)^{\mathrm{T}},\ \boldsymbol{\alpha}_2=(0,5)^{\mathrm{T}},\ \boldsymbol{\alpha}_3=(-2,1)^{\mathrm{T}},\ \boldsymbol{\alpha}_4=(3,4)^{\mathrm{T}}$，共 **4 个 2 维**列向量。`,
                String.raw`行向量组为 $\boldsymbol{\beta}_1=(1,0,-2,3),\ \boldsymbol{\beta}_2=(2,5,1,4)$，共 **2 个 4 维**行向量。`,
                String.raw`第 3 列分解：$\boldsymbol{\alpha}_3 = (-2, 1)^{\mathrm{T}} = -2\boldsymbol{e}_1 + 1\boldsymbol{e}_2$。`
              ],
              verify: String.raw`矩阵 $m\times n$ 记法口诀：“列向量有 $n$ 个、每个 $m$ 维；行向量有 $m$ 个、每个 $n$ 维”。`
            }
          },
          [
            ['易混概念', '向量的维数 vs 向量组的个数', '向量组 $\\boldsymbol{\\alpha}_1=(1,2,3)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(4,5,6)^{\\mathrm{T}}$ 是“==2 个 3 维向量==”，维数是分量个数 $3$，而不是向量个数 $2$！']
          ],
          [
            {
              q: '一个 $3\\times 5$ 矩阵的所有列向量构成一个？',
              opts: ['3 个 5 维向量组成的向量组', '5 个 3 维向量组成的向量组', '3 个 3 维向量组成的向量组', '5 个 5 维向量组成的向量组'],
              ans: 1,
              exp: '$3\\times 5$ 矩阵共有 5 列，每一列含 3 个分量，故为 5 个 3 维列向量。'
            },
            {
              q: '关于 $n$ 维基本单位向量组 $\\boldsymbol{e}_1, \\dots, \\boldsymbol{e}_n$，下列说法正确的是？',
              opts: ['所有 $n$ 维向量都可由它们唯一线性表示', '只有在 $n\\le 3$ 时才有定义', '每个 $\\boldsymbol{e}_i$ 的所有分量都为 $1$', '任意两个 $\\boldsymbol{e}_i$ 之和为零向量'],
              ans: 0,
              exp: '任意 $\\boldsymbol{\\alpha}=(a_1,\\dots,a_n)^{\\mathrm{T}}=\\sum_{i=1}^n a_i\\boldsymbol{e}_i$，且系数 $a_i$ 唯一确定。'
            }
          ]
        ),

        T('t2-1-2', '2.1.2', '$n$ 维向量的线性运算',
          '同维向量的加法与数乘本质上就是 $n\\times 1$（或 $1\\times n$）矩阵的线性运算：按对应分量逐项相加减或倍乘。',
          [
            '==向量相等==：同维向量 $\\boldsymbol{\\alpha}=(a_1,\\dots,a_n)^{\\mathrm{T}}$ 与 $\\boldsymbol{\\beta}=(b_1,\\dots,b_n)^{\\mathrm{T}}$ 相等当且仅当==对应分量全相等==（$a_i=b_i$）。',
            '==加法与减法==：$\\boldsymbol{\\alpha}\\pm\\boldsymbol{\\beta}=(a_1\\pm b_1,\\dots,a_n\\pm b_n)^{\\mathrm{T}}$（不同维向量不能相加）。',
            '==数乘==：$k\\boldsymbol{\\alpha}=(ka_1,\\dots,ka_n)^{\\mathrm{T}}$；特别地，负向量 $-\\boldsymbol{\\alpha}=(-1)\\boldsymbol{\\alpha}$。'
          ],
          {
            tag: '基础计算',
            title: '按分量逐项计算向量线性表达式',
            tip: '写竖列对齐分量，逐行心算各分量线性组合，避免横向抄错位。',
            steps: [
              '确认所有参与运算的向量维数一致且均为列（或均为行）向量。',
              '对第 $i$ 个分量独立计算 $c_1 a_i + c_2 b_i + \\cdots$。',
              '汇总所有 $n$ 个分量写出结果向量。'
            ],
            example: {
              problem: String.raw`设 $\boldsymbol{\alpha}=(1,-2,3)^{\mathrm{T}}$，$\boldsymbol{\beta}=(2,1,-1)^{\mathrm{T}}$，计算 $3\boldsymbol{\alpha} - 2\boldsymbol{\beta}$。`,
              derivation: [
                String.raw`逐分量代入计算：$$3\boldsymbol{\alpha} - 2\boldsymbol{\beta} = \begin{pmatrix}3\cdot 1 - 2\cdot 2 \\ 3\cdot(-2) - 2\cdot 1 \\ 3\cdot 3 - 2\cdot(-1)\end{pmatrix} = \begin{pmatrix}-1 \\ -8 \\ 11\end{pmatrix}.$$`
              ],
              verify: String.raw`反验：$\frac{1}{3}[(-1,-8,11)^{\mathrm{T}} + (4,2,-2)^{\mathrm{T}}] = (1,-2,3)^{\mathrm{T}} = \boldsymbol{\alpha}$。`
            }
          },
          [
            ['记号规范', '数字 $0$ 与零向量 $\\boldsymbol{0}$', '手写或公式中，$k\\boldsymbol{\\alpha}=\\boldsymbol{0}$ 推出 ==$k=0$ 或 $\\boldsymbol{\\alpha}=\\boldsymbol{0}$==（注意这里没有矩阵零因子现象，因为 $k$ 是纯标量！）。']
          ],
          [
            {
              q: '已知 $\\boldsymbol{\\alpha}=(3,5,1,2)^{\\mathrm{T}}$，$\\boldsymbol{\\beta}=(-1,2,3,0)^{\\mathrm{T}}$，且 $2\\boldsymbol{\\alpha}+\\boldsymbol{\\eta}=3\\boldsymbol{\\beta}$，则 $\\boldsymbol{\\eta} =$',
              opts: ['$(-9,-4,7,-4)^{\\mathrm{T}}$', '$(-9,4,7,-4)^{\\mathrm{T}}$', '$(9,4,-7,4)^{\\mathrm{T}}$', '$(-3,-4,7,-4)^{\\mathrm{T}}$'],
              ans: 0,
              exp: '（教材习题 2 自测第 1 题！）$\\boldsymbol{\\eta}=3\\boldsymbol{\\beta}-2\\boldsymbol{\\alpha}=(-3-6,\\ 6-10,\\ 9-2,\\ 0-4)^{\\mathrm{T}}=(-9,-4,7,-4)^{\\mathrm{T}}$。'
            },
            {
              q: '若实数 $k$ 与非零 $n$ 维向量 $\\boldsymbol{\\alpha}$ 满足 $k\\boldsymbol{\\alpha}=\\boldsymbol{0}$，则必有？',
              opts: ['$k=0$', '$k=1$', '$k$ 可取任意实数', '$n=1$'],
              ans: 0,
              exp: '因 $\\boldsymbol{\\alpha}\\neq\\boldsymbol{0}$，至少存在某个分量 $a_i\\neq 0$，由 $ka_i=0$ 必推得 $k=0$。'
            }
          ]
        ),

        T('t2-1-3', '2.1.3', '线性运算的性质',
          '向量的加法与数乘满足 8 条标准线性空间公理，允许我们像普通代数式一样自由移项、合并同类项与解向量方程。',
          [
            '==8 条基本运算律==（对任意 $\\boldsymbol{\\alpha},\\boldsymbol{\\beta},\\boldsymbol{\\gamma}\\in\\mathbb{R}^n$ 及 $k,l\\in\\mathbb{R}$）：① 交换律 $\\boldsymbol{\\alpha}+\\boldsymbol{\\beta}=\\boldsymbol{\\beta}+\\boldsymbol{\\alpha}$；② 结合律 $(\\boldsymbol{\\alpha}+\\boldsymbol{\\beta})+\\boldsymbol{\\gamma}=\\boldsymbol{\\alpha}+(\\boldsymbol{\\beta}+\\boldsymbol{\\gamma})$；③ 零元 $\\boldsymbol{\\alpha}+\\boldsymbol{0}=\\boldsymbol{\\alpha}$；④ 负元 $\\boldsymbol{\\alpha}+(-\\boldsymbol{\\alpha})=\\boldsymbol{0}$；⑤ $1\\boldsymbol{\\alpha}=\\boldsymbol{\\alpha}$；⑥ $(kl)\\boldsymbol{\\alpha}=k(l\\boldsymbol{\\alpha})$；⑦ $(k+l)\\boldsymbol{\\alpha}=k\\boldsymbol{\\alpha}+l\\boldsymbol{\\alpha}$；⑧ $k(\\boldsymbol{\\alpha}+\\boldsymbol{\\beta})=k\\boldsymbol{\\alpha}+k\\boldsymbol{\\beta}$。',
            '==常用推论==：$0\\boldsymbol{\\alpha}=\\boldsymbol{0}$；$k\\boldsymbol{0}=\\boldsymbol{0}$；若 $\\boldsymbol{\\alpha}+\\boldsymbol{\\beta}=\\boldsymbol{\\alpha}+\\boldsymbol{\\gamma}$ 则 $\\boldsymbol{\\beta}=\\boldsymbol{\\gamma}$（加法消去律成立）。'
          ],
          {
            tag: '方程化简',
            title: '利用 8 条运算律先消元求解向量方程组',
            tip: '遇到含两个未知向量 $\\boldsymbol{x},\\boldsymbol{y}$ 的向量方程组，完全套用初中加减消元法先解出符号表达，最后再代数值！',
            steps: [
              '把未知向量视为未知元，按标量系数加减消元，解出 $\\boldsymbol{x},\\boldsymbol{y}$ 关于已知向量 $\\boldsymbol{\\alpha},\\boldsymbol{\\beta}$ 的表达式。',
              '代入各分量一次算出结果向量。'
            ],
            example: {
              problem: String.raw`已知 $\begin{cases}2\boldsymbol{x} + \boldsymbol{y} = \boldsymbol{\alpha}, \\ \boldsymbol{x} - \boldsymbol{y} = \boldsymbol{\beta},\end{cases}$ 其中 $\boldsymbol{\alpha}=(4,1,-2)^{\mathrm{T}}$，$\boldsymbol{\beta}=(-1,2,5)^{\mathrm{T}}$，求 $\boldsymbol{x},\boldsymbol{y}$。`,
              derivation: [
                String.raw`两式相加消去 $\boldsymbol{y}$：$3\boldsymbol{x} = \boldsymbol{\alpha}+\boldsymbol{\beta} = (3,3,3)^{\mathrm{T}} \implies \boldsymbol{x}=(1,1,1)^{\mathrm{T}}$。`,
                String.raw`代入第 2 式：$\boldsymbol{y} = \boldsymbol{x} - \boldsymbol{\beta} = (1-(-1), 1-2, 1-5)^{\mathrm{T}} = (2,-1,-4)^{\mathrm{T}}$。`
              ],
              verify: String.raw`验算第 1 式：$2(1,1,1)^{\mathrm{T}}+(2,-1,-4)^{\mathrm{T}}=(4,1,-2)^{\mathrm{T}}=\boldsymbol{\alpha}$。`
            }
          },
          [
            ['结构铺垫', '8 条运算律为何单独列一节？', '正是这 8 条公理构成了现代数学中==抽象线性空间（向量空间）==的全部定义，无论是多项式、连续函数还是矩阵，只要满足这 8 条，本章全部理论均可无缝迁移！']
          ],
          [
            {
              q: '若 $3(\\boldsymbol{\\alpha}-\\boldsymbol{x}) = 2(\\boldsymbol{\\beta}+\\boldsymbol{x})$，则 $\\boldsymbol{x} =$',
              opts: ['$\\frac{3}{5}\\boldsymbol{\\alpha} - \\frac{2}{5}\\boldsymbol{\\beta}$', '$\\frac{3}{5}\\boldsymbol{\\alpha} + \\frac{2}{5}\\boldsymbol{\\beta}$', '$3\\boldsymbol{\\alpha} - 2\\boldsymbol{\\beta}$', '$\\boldsymbol{\\alpha} - \\boldsymbol{\\beta}$'],
              ans: 0,
              exp: '展开 $3\\boldsymbol{\\alpha}-3\\boldsymbol{x}=2\\boldsymbol{\\beta}+2\\boldsymbol{x}\\implies 5\\boldsymbol{x}=3\\boldsymbol{\\alpha}-2\\boldsymbol{\\beta}\\implies\\boldsymbol{x}=\\frac{3}{5}\\boldsymbol{\\alpha}-\\frac{2}{5}\\boldsymbol{\\beta}$。'
            },
            {
              q: '下列哪条运算律在 $n$ 维向量加法与数乘中==不成立==？',
              opts: ['加法交换律', '数乘对向量加法的分配律', '向量乘法交换律（普通 $n$ 维向量无乘法运算）', '加法结合律'],
              ans: 2,
              exp: '线性运算仅包含加法与数乘，一般 $n$ 维向量之间并不定义封闭的“向量乘向量”运算（内积结果是标量，外积仅限 3 维）。'
            }
          ]
        ),

        T('t2-1-4', '2.1.4', '线性组合和线性表示',
          '“一个向量能否写成另几个向量的加权和”是线性代数最核心的问题，等价于判断非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{\\eta}$ 是否有解。',
          [
            '==线性组合==：给定向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 与实数 $k_1,\\dots,k_s$，和式 ==$k_1\\boldsymbol{\\alpha}_1 + k_2\\boldsymbol{\\alpha}_2 + \\cdots + k_s\\boldsymbol{\\alpha}_s$== 称为它们的一个线性组合。',
            '==线性表示（生成）==：若存在实数 $k_1,\\dots,k_s$ 使得 ==$\\boldsymbol{\\eta} = k_1\\boldsymbol{\\alpha}_1 + \\cdots + k_s\\boldsymbol{\\alpha}_s$==，则称 $\\boldsymbol{\\eta}$ 可由 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性表示（或生成）。',
            '==三大等价桥梁（核心转化！）==：记 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$，则 $\\boldsymbol{\\eta}$ 可由 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性表示 $\\iff$ 线性方程组 ==$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{\\eta}$ 有解== $\\iff$ ==$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{A},\\boldsymbol{\\eta})$==！',
            '特别结论：==零向量 $\\boldsymbol{0}$ 可由任何同维向量组线性表示==（全取 $0$ 系数）；任意向量 $\\boldsymbol{\\alpha}_i$ 都可由包含它自身的向量组线性表示。'
          ],
          {
            tag: '核心判定与求解',
            title: '用增广阵初等行变换判定线性表示并求表示系数',
            tip: '把向量组按**列**排成 $\\boldsymbol{A}$，目标向量 $\\boldsymbol{\\eta}$ 放最后一列组成 $(\\boldsymbol{A}\\mid\\boldsymbol{\\eta})$，只作初等行变换化行阶梯形/行最简形！',
            steps: [
              '构造增广矩阵 ==$(\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\dots, \\boldsymbol{\\alpha}_s \\mid \\boldsymbol{\\eta})$==（注意：每个向量竖着写为==一列==！）。',
              '只作==初等行变换==将其化为行阶梯形（需要系数则继续化为行最简形）。',
              '看是否出现矛盾行 $(0,\\dots,0\\mid d)\\ (d\\neq 0)$：若有则==不能线性表示==；若无则==可以线性表示==，自由列取任意常数（若无自由列则表示==唯一==），直接读出系数 $k_1,\\dots,k_s$！'
            ],
            example: {
              problem: String.raw`判定 $\boldsymbol{\eta}=(2,1,3)^{\mathrm{T}}$ 能否由 $\boldsymbol{\alpha}_1=(1,0,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(1,1,2)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(0,1,1)^{\mathrm{T}}$ 线性表示，若能请写出全部表示方式。`,
              derivation: [
                String.raw`竖排拼成增广阵 $(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\eta})$ 并做初等行变换：$$\left(\begin{array}{ccc|c}1 & 1 & 0 & 2 \\ 0 & 1 & 1 & 1 \\ 1 & 2 & 1 & 3\end{array}\right) \xrightarrow{\mathrm{r}_3-\mathrm{r}_1} \left(\begin{array}{ccc|c}1 & 1 & 0 & 2 \\ 0 & 1 & 1 & 1 \\ 0 & 1 & 1 & 1\end{array}\right) \xrightarrow{\substack{\mathrm{r}_3-\mathrm{r}_2 \\ \mathrm{r}_1-\mathrm{r}_2}} \left(\begin{array}{ccc|c}1 & 0 & -1 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0\end{array}\right).$$`,
                String.raw`无矛盾行（$\mathrm{r}(\boldsymbol{A})=\mathrm{r}(\boldsymbol{A},\boldsymbol{\eta})=2$），故**能线性表示**；且第 3 列为自由列，令 $k_3=c$（任意实数），读出 $k_1 = 1+c,\ k_2 = 1-c$。`,
                String.raw`所有线性表示方式为：$$\boldsymbol{\eta} = (1+c)\boldsymbol{\alpha}_1 + (1-c)\boldsymbol{\alpha}_2 + c\boldsymbol{\alpha}_3 \quad (c\in\mathbb{R}).$$`
              ],
              verify: String.raw`取 $c=0$ 验算：$\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2=(2,1,3)^{\mathrm{T}}=\boldsymbol{\eta}$；取 $c=1$ 验算：$2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_3=(2,1,3)^{\mathrm{T}}=\boldsymbol{\eta}$，完美！`
            }
          },
          [
            ['行列陷阱', '千万别把向量横着当行放进矩阵做行变换！', '判定线性表示（写方程组 $\\sum k_j\\boldsymbol{\\alpha}_j=\\boldsymbol{\\eta}$）时，必须把每个向量==竖着按列排==再做初等行变换；如果横着按行排做行变换，解出来的完全不是原组合系数！']
          ],
          [
            {
              q: '向量 $\\boldsymbol{\\eta}=(1, 2, a)^{\\mathrm{T}}$ 不能由 $\\boldsymbol{\\alpha}_1=(1,1,1)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(0,1,2)^{\\mathrm{T}}$ 线性表示的充要条件是？',
              opts: ['$a = 3$', '$a \\neq 3$', '$a = 0$', '$a \\neq 0$'],
              ans: 1,
              exp: '将 $(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2\\mid\\boldsymbol{\\eta})$ 化阶梯形：$\\begin{pmatrix}1&0&1\\\\1&1&2\\\\1&2&a\\end{pmatrix}\\to\\begin{pmatrix}1&0&1\\\\0&1&1\\\\0&0&a-3\\end{pmatrix}$，不能表示 $\\iff a-3\\neq 0 \\iff a\\neq 3$。'
            },
            {
              q: '关于零向量 $\\boldsymbol{0}$ 与线性表示的关系，正确的是？',
              opts: ['$\\boldsymbol{0}$ 不能由任何非零向量组线性表示', '$\\boldsymbol{0}$ 只能由包含零向量的向量组线性表示', '$\\boldsymbol{0}$ 可由任意同维向量组线性表示', '若 $\\boldsymbol{\\eta}$ 可由 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2$ 线性表示，则表示系数必唯一'],
              ans: 2,
              exp: '取全零系数 $0\\boldsymbol{\\alpha}_1+\\dots+0\\boldsymbol{\\alpha}_s=\\boldsymbol{0}$ 永远成立；D 错误，仅当向量组线性无关时表示才唯一。'
            }
          ]
        )
      ]),

      // ==================== 2.2 向量组的秩与线性相关性 ====================
      S('s2-2', '2.2', '向量组的秩与线性相关性', [
        T('t2-2-1', '2.2.1', '向量组的秩与线性相关性',
          '本教材的核心特色路径：先直接用所构成矩阵的秩定义向量组的秩，再一键定义线性相关与线性无关，由易到难！',
          [
            '==定义 2.3（向量组的秩）==：$n$ 维列向量组 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\dots,\\boldsymbol{\\alpha}_s$ 所对应矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\dots,\\boldsymbol{\\alpha}_s)$ 的秩称为该向量组的==秩==，记作 ==$\\mathrm{r}\\{\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\dots,\\boldsymbol{\\alpha}_s\\}$==。',
            '==教材核心定义（用秩判别线性相关性）==：对于含 $s$ 个向量的向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$：',
            { label: '秩与线性相关性一一对应', formula: String.raw`$$\begin{cases} \mathrm{r}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\} = s \iff \text{向量组}\ \mathbf{线性无关}\text{（无冗余）}, \\ \mathrm{r}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s\} < s \iff \text{向量组}\ \mathbf{线性相关}\text{（有冗余）}. \end{cases}$$` },
            '==瞬间秒判特例==：① 单个向量 $\\boldsymbol{\\alpha}$ 线性无关 $\\iff \\boldsymbol{\\alpha}\\neq\\boldsymbol{0}$；② 两个向量线性相关 $\\iff$ ==分量对应成比例==；③ $n$ 个 $n$ 维向量构成方阵 $\\boldsymbol{A}$，线性无关 $\\iff$ ==$|\\boldsymbol{A}|\\neq 0$==，线性相关 $\\iff$ ==$|\\boldsymbol{A}|=0$==；④ ==当个数 $s > n$（向量个数大于维数）时，必有 $\\mathrm{r}\\le n < s$，故必线性相关！=='
          ],
          {
            tag: '标准判别法',
            title: '具体向量组线性相关性的“拼矩阵求秩 / 算行列式”法',
            tip: '个数等于维数（$s=n$）时优先算==行列式 $|\\boldsymbol{A}|$==；个数小于维数（$s<n$）时拼矩阵化==行阶梯形数非零行数==；个数大于维数（$s>n$）直接秒答==必线性相关==！',
            steps: [
              '先比数量：比较向量个数 $s$ 与向量维数 $n$，若 ==$s > n$== 无需计算直接判线性相关。',
              '若 ==$s = n$==：拼成 $n$ 阶方阵 $\\boldsymbol{A}$，算 $|\\boldsymbol{A}|$（非零则无关，为零则相关）。',
              '若 ==$s < n$==：把向量拼成矩阵（求秩时按行排或按列排均可，因为 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}})$），初等行变换化行阶梯形：若非零行数 ==$=s$== 则无关，==$<s$== 则相关！'
            ],
            example: {
              problem: String.raw`判定向量组 $\boldsymbol{\alpha}_1=(1,2,3,4)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(2,3,4,5)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(3,4,5,6)^{\mathrm{T}}$，$\boldsymbol{\alpha}_4=(4,5,6,7)^{\mathrm{T}}$ 的秩与线性相关性（教材习题 2 自测第 2 题）。`,
              derivation: [
                String.raw`拼成矩阵 $\boldsymbol{A}=(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)$ 并作初等行变换：$$\boldsymbol{A} = \begin{pmatrix}1 & 2 & 3 & 4 \\ 2 & 3 & 4 & 5 \\ 3 & 4 & 5 & 6 \\ 4 & 5 & 6 & 7\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_4-\mathrm{r}_3 \\ \mathrm{r}_3-\mathrm{r}_2 \\ \mathrm{r}_2-\mathrm{r}_1}} \begin{pmatrix}1 & 2 & 3 & 4 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1\end{pmatrix}.$$`,
                String.raw`继续消去后两行：$$\xrightarrow{\substack{\mathrm{r}_3-\mathrm{r}_2 \\ \mathrm{r}_4-\mathrm{r}_2 \\ \mathrm{r}_1-\mathrm{r}_2}} \begin{pmatrix}0 & 1 & 2 & 3 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0\end{pmatrix} \xrightarrow{\mathrm{r}_1\leftrightarrow\mathrm{r}_2} \begin{pmatrix}1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0\end{pmatrix}.$$`,
                String.raw`行阶梯形非零行数为 $2$，故向量组的秩 $\mathrm{r}\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4\} = 2 < 4$，因此该向量组**线性相关**！`
              ],
              verify: String.raw`直观验证：任意相邻两列之差均为 $(1,1,1,1)^{\mathrm{T}}$，故 $\boldsymbol{\alpha}_3 = 2\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1$，确实相关且秩为 2！`
            }
          },
          [
            ['细节提醒', '仅求秩时行排/列排均可，但求极大无关组必须列排！', '因为 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}})$，单纯算向量组的秩和判定相关性时横排竖排都可以；但若后面还要找哪几个向量是极大无关组及线性表示系数，必须==按列排并只做初等行变换==！']
          ],
          [
            {
              q: '若 4 个 3 维向量构成一个向量组，则它们？',
              opts: ['一定线性无关', '一定线性相关', '可能线性无关也可能线性相关', '秩一定等于 3'],
              ans: 1,
              exp: '向量个数 $s=4 > $ 维数 $n=3$，秩至多为 3，必有 $\\mathrm{r} < 4$，故一定线性相关！'
            },
            {
              q: '3 维向量组 $\\boldsymbol{\\alpha}_1=(1,1,a)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(1,a,1)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_3=(a,1,1)^{\\mathrm{T}}$ 线性无关的充要条件是？',
              opts: ['$a\\neq 1$', '$a\\neq -2$', '$a\\neq 1$ 且 $a\\neq -2$', '$a=1$ 或 $a=-2$'],
              ans: 2,
              exp: '3 个 3 维向量线性无关 $\\iff$ 方阵行列式 $|\\boldsymbol{A}|=(a+2)(a-1)^2\\neq 0 \\iff a\\neq 1$ 且 $a\\neq -2$。'
            }
          ]
        ),

        T('t2-2-2', '2.2.2', '向量组秩的性质',
          '向量组之间的“可线性表示”等价于矩阵乘法分解 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$，由此导出“表示不增秩”“等价必同秩”以及矩阵“三秩相等”等黄金定律。',
          [
            '==向量组等价==：若向量组 (II) 中每个向量均可由向量组 (I) 线性表示，称 (II) 可由 (I) 线性表示；若二者==可以互相线性表示==，则称两向量组==等价==。',
            '==矩阵乘法翻译==：记 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$，$\\boldsymbol{B}=(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_t)$，则 **(II) 可由 (I) 线性表示 $\\iff$ 存在 $s\\times t$ 矩阵 $\\boldsymbol{P}$ 使得 ==$\\boldsymbol{B} = \\boldsymbol{A}\\boldsymbol{P}$==**！',
            '==核心秩不等式==：若 (II) 可由 (I) 线性表示（$\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$），则 ==$\\mathrm{r}(\\boldsymbol{B}) \\le \\mathrm{r}(\\boldsymbol{A})$==（口诀：**“被表示的秩 $\\le$ 表示者的秩”**）。',
            '==三大重磅推论==：① ==等价的向量组必有相同的秩==（但同秩的向量组未必等价！）；② **以少表多必相关**：若线性无关组 (II) 可由 (I) 线性表示，则 $t\\le s$（逆否命题：若 $t > s$ 且 (II) 可由 (I) 表示，则 (II) 必线性相关！）；③ ==矩阵的行秩 = 列秩 = 矩阵的秩（三秩相等）==。'
          ],
          {
            tag: '矩阵转换证法',
            title: '“写出 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$ 算 $|\\boldsymbol{P}|$”秒证线性变换后向量组的相关性（教材例 2.3）',
            tip: '遇到给定 $\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_2,\\boldsymbol{\\beta}_3$ 是 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 的线性组合，证明 $\\boldsymbol{\\beta}$ 组线性无关时，==直接写出 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$ 并算 $|\\boldsymbol{P}|$== 比展开定义解方程快十倍！',
            steps: [
              '将已知线性关系按**列**整理成矩阵等式 ==$(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_s) = (\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)\\boldsymbol{P}$==（注意：$\\boldsymbol{\\beta}_j$ 的系数写在 $\\boldsymbol{P}$ 的第 $j$ ==列==！）。',
              '计算方阵行列式 $|\\boldsymbol{P}|$。',
              '若 $|\\boldsymbol{P}|\\neq 0$，则 $\\boldsymbol{P}$ 可逆，由推论 1.6 立即得 ==$\\mathrm{r}(\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{A}\\boldsymbol{P})=\\mathrm{r}(\\boldsymbol{A})$==，故两向量组==等价且相关性完全相同==！若 $|\\boldsymbol{P}|=0$，则 $\\mathrm{r}(\\boldsymbol{B})\\le\\mathrm{r}(\\boldsymbol{P})<s$，故 $\\boldsymbol{\\beta}$ 组必线性相关！'
            ],
            example: {
              problem: String.raw`（教材例 2.3）设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，令 $\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2$，$\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3$，$\boldsymbol{\beta}_3=\boldsymbol{\alpha}_3+2\boldsymbol{\alpha}_1$，证明 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性无关。`,
              derivation: [
                String.raw`按列写出矩阵关系 $\boldsymbol{B}=\boldsymbol{A}\boldsymbol{P}$：$$(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3) = (\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)\begin{pmatrix}1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 2 & 1\end{pmatrix} = \boldsymbol{A}\boldsymbol{P}.$$`,
                String.raw`计算过渡系数矩阵的行列式：$$|\boldsymbol{P}| = \begin{vmatrix}1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 2 & 1\end{vmatrix} = 1\cdot 1\cdot 1 + 2\cdot 2\cdot 2 = 9 \neq 0.$$`,
                String.raw`故 $\boldsymbol{P}$ 可逆！于是 $\mathrm{r}\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3\} = \mathrm{r}(\boldsymbol{A}\boldsymbol{P}) = \mathrm{r}(\boldsymbol{A}) = 3$，从而 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性无关！`
              ],
              verify: String.raw`顺手记一个万能规律：对循环组合 $\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1+k\boldsymbol{\alpha}_2,\ \dots,\ \boldsymbol{\beta}_n=\boldsymbol{\alpha}_n+k\boldsymbol{\alpha}_1$，系数行列式为 $1 + (-1)^{n-1}k^n$！当 $k=-1$ 时恒为 $0$（必相关），当 $k=1$ 时奇阶无关、偶阶相关！`
            }
          },
          [
            ['超级易混', '“向量组等价” vs “矩阵等价”', '==向量组等价==要求可互相线性表示（充要条件：==$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B})$==，两向量组个数可以不同！）；==矩阵等价==只要求同型且 ==$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$==（两矩阵列空间可以完全不同！）。例如 $\\mathbb{R}^3$ 中 $\\boldsymbol{e}_1$ 与 $\\boldsymbol{e}_2$ 作为矩阵同型且秩都为 1（矩阵等价），但作为向量组不能互相表示（向量组不等价）！']
          ],
          [
            {
              q: '同维向量组 (I) 与 (II) 等价的充要条件是（记对应列矩阵为 $\\boldsymbol{A},\\boldsymbol{B}$）？',
              opts: ['$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$', '$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B})$', '$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B})$', '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 同型且秩相等'],
              ans: 2,
              exp: '(II) 可由 (I) 表示 $\\iff \\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B})$；(I) 可由 (II) 表示 $\\iff \\mathrm{r}(\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B})$；合起来正是 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{B})$！'
            },
            {
              q: '设 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\alpha}_4$ 线性无关，令 $\\boldsymbol{\\beta}_1=\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2,\\ \\boldsymbol{\\beta}_2=\\boldsymbol{\\alpha}_2+\\boldsymbol{\\alpha}_3,\\ \\boldsymbol{\\beta}_3=\\boldsymbol{\\alpha}_3+\\boldsymbol{\\alpha}_4,\\ \\boldsymbol{\\beta}_4=\\boldsymbol{\\alpha}_4+\\boldsymbol{\\alpha}_1$，则 $\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_4$？',
              opts: ['线性无关', '线性相关', '相关性取决于维数', '秩一定等于 2'],
              ans: 1,
              exp: '偶阶加号循环：$\\boldsymbol{\\beta}_1 - \\boldsymbol{\\beta}_2 + \\boldsymbol{\\beta}_3 - \\boldsymbol{\\beta}_4 = \\boldsymbol{0}$（或算 $|\\boldsymbol{P}|=1+(-1)^{4-1}1^4=0$），故线性相关！'
            }
          ]
        )
      ]),

      // ==================== 2.3 向量组线性相关性的等价刻画 ====================
      S('s2-3', '2.3', '向量组线性相关性的等价刻画', [
        T('t2-3-1', '2.3.1', '等价刻画 I',
          '定理 2.2 把“秩与个数的关系”转化为最经典的齐次线性组合判定式，是证明抽象向量组线性无关的万能出发点！',
          [
            '==定理 2.2（等价刻画 I）==：$n$ 维向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ ==线性相关== $\\iff$ 存在==不全为零==的数 $k_1,\\dots,k_s$ 使得 ==$k_1\\boldsymbol{\\alpha}_1 + k_2\\boldsymbol{\\alpha}_2 + \\cdots + k_s\\boldsymbol{\\alpha}_s = \\boldsymbol{0}$==。',
            '等价反面：$\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ ==线性无关== $\\iff$ 由 $k_1\\boldsymbol{\\alpha}_1 + \\cdots + k_s\\boldsymbol{\\alpha}_s = \\boldsymbol{0}$ ==必能推出 $k_1 = k_2 = \\cdots = k_s = 0$==。',
            '==五大常用推论（口诀化速记）==：① ==含零必相关==（含 $\\boldsymbol{0}$ 的向量组必相关）；② ==部分相关，整体必相关==；③ ==整体无关，部分必无关==；④ ==低维无关，增维（加分量）必无关==（反过来：高维相关，截短仍相关！）；⑤ 齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解 $\\iff \\boldsymbol{A}$ 的列向量组线性无关。'
          ],
          {
            tag: '证明万能模版',
            title: '“设齐次线性组合为零 → 强推全零系数”抽象证明法（含教材 p.91 幂零链例题）',
            tip: '所有“证明抽象向量组线性无关”的证明题，第一句话永远写：**“设存在实数 $k_1,\\dots,k_s$ 使 $k_1\\boldsymbol{\\alpha}_1+\\dots+k_s\\boldsymbol{\\alpha}_s=\\boldsymbol{0}$”**，然后两边利用已知条件（如左乘 $\\boldsymbol{A}^m$ 或取内积）逐一剥出 $k_i=0$！',
            steps: [
              '**起手式**：设 $k_1\\boldsymbol{\\beta}_1 + k_2\\boldsymbol{\\beta}_2 + \\cdots + k_s\\boldsymbol{\\beta}_s = \\boldsymbol{0}$。',
              '**施压剥系数**：根据已知条件对等式两边做操作（整理成已知无关组的线性组合、或两边反复左乘矩阵 $\\boldsymbol{A}^{k-1}$ 消灭高次项、或与某向量取内积）。',
              '**收尾**：逐一推出 $k_1 = k_2 = \\cdots = k_s = 0$，由定理 2.2 结论得证！'
            ],
            example: {
              problem: String.raw`（教材 p.91 经典例题）设 $n$ 阶矩阵 $\boldsymbol{A}$ 与非零向量 $\boldsymbol{\eta}$ 满足 $\boldsymbol{A}^k\boldsymbol{\eta}=\boldsymbol{0}$ 但 $\boldsymbol{A}^{k-1}\boldsymbol{\eta}\neq\boldsymbol{0}$，证明向量组 $\boldsymbol{\eta}, \boldsymbol{A}\boldsymbol{\eta}, \boldsymbol{A}^2\boldsymbol{\eta}, \dots, \boldsymbol{A}^{k-1}\boldsymbol{\eta}$ 线性无关。`,
              derivation: [
                String.raw`设存在数 $x_0, x_1, \dots, x_{k-1}$ 使得 $$x_0\boldsymbol{\eta} + x_1\boldsymbol{A}\boldsymbol{\eta} + x_2\boldsymbol{A}^2\boldsymbol{\eta} + \cdots + x_{k-1}\boldsymbol{A}^{k-1}\boldsymbol{\eta} = \boldsymbol{0}.$$`,
                String.raw`两边同时左乘 $\boldsymbol{A}^{k-1}$，由于 $m\ge k$ 时 $\boldsymbol{A}^m\boldsymbol{\eta}=\boldsymbol{0}$，高次项全灭，只剩第一项：$$x_0\boldsymbol{A}^{k-1}\boldsymbol{\eta} = \boldsymbol{0}.$$ 因 $\boldsymbol{A}^{k-1}\boldsymbol{\eta}\neq\boldsymbol{0}$，必得 $x_0 = 0$！`,
                String.raw`将 $x_0=0$ 代回原式，两边再左乘 $\boldsymbol{A}^{k-2}$ 得 $x_1\boldsymbol{A}^{k-1}\boldsymbol{\eta}=\boldsymbol{0}\implies x_1=0$。依次左乘 $\boldsymbol{A}^{k-3}, \dots, \boldsymbol{E}$ 逐一剥出 $x_0=x_1=\dots=x_{k-1}=0$，故该向量组线性无关！`
              ],
              verify: String.raw`这个“从最高次往回剥洋葱”技巧在特征向量线性无关证明、若尔当链证明中反复出现，务必掌握！`
            }
          },
          [
            ['逻辑陷阱', '“部分无关”能推出“整体无关”吗？', '==不能！== 正确口诀是：==“小相关 $\\Rightarrow$ 大相关；大无关 $\\Rightarrow$ 小无关”==（包含关系和分量延伸关系遵循同一逻辑：==“接长无关、截短相关”==）。']
          ],
          [
            {
              q: '若三维向量组 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 线性无关，给每个向量末尾增加一个任意第 4 分量得到四维向量组 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3$，则 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2, \\boldsymbol{\\beta}_3$？',
              opts: ['一定线性无关', '一定线性相关', '相关性由第 4 分量决定', '秩必为 4'],
              ans: 0,
              exp: '增维（接长）不破坏线性无关性！因为 $\\sum k_i\\boldsymbol{\\beta}_i=\\boldsymbol{0}$ 的前 3 个分量方程就是 $\\sum k_i\\boldsymbol{\\alpha}_i=\\boldsymbol{0}$，直接迫使 $k_1=k_2=k_3=0$！'
            },
            {
              q: '下列说法中，==必定正确==的是？',
              opts: ['若向量组中任意两个向量都不成比例，则该向量组线性无关', '含零向量的任何向量组都线性相关', '若部分向量组线性无关，则整体向量组线性无关', '若向量组 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 线性相关，则其中任意一个向量都可由其余两个线性表示'],
              ans: 1,
              exp: 'A 错（3 个两两不共线的共面向量仍相关）；C 错（反了）；D 错（只能保证“至少有一个”而非“任意一个”，如 $(1,0)^{\\mathrm{T}},(2,0)^{\\mathrm{T}},(0,1)^{\\mathrm{T}}$ 中 $(0,1)^{\\mathrm{T}}$ 不能由前两个表示）；B 对，给零向量配系数 1、其余配 0 即得非平凡零组合！'
            }
          ]
        ),

        T('t2-3-2', '2.3.2', '等价刻画 II',
          '从“是否有冗余向量”的角度刻画线性相关性，并给出全书极其重要的“唯一线性表示定理（定理 2.4）”。',
          [
            '==定理 2.3（等价刻画 II）==：向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s\\ (s\\ge 2)$ ==线性相关== $\\iff$ 组中==至少存在一个向量==，可由其余 $s-1$ 个向量线性表示。',
            '==定理 2.4（添一变相关 $\\Rightarrow$ 唯一线性表示！）==：如果向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ ==线性无关==，但添入向量 $\\boldsymbol{\\eta}$ 后 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s,\\boldsymbol{\\eta}$ ==线性相关==，则 ==$\\boldsymbol{\\eta}$ 可由 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性表示，且表示方式唯一==！',
            '反面推论：若 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性无关，且 $\\boldsymbol{\\eta}$ ==不能==由 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性表示，则 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s,\\boldsymbol{\\eta}$ 仍==线性无关==（这是“扩充基”的理论依据！）。'
          ],
          {
            tag: '唯一表示判别',
            title: '判定一个向量是否可被“唯一线性表示”的标准三步法',
            tip: '$\\boldsymbol{\\eta}$ 可由 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ ==唯一==线性表示 $\\iff$ ==$\\mathrm{r}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s) = \\mathrm{r}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s,\\boldsymbol{\\eta}) = s$==（既能表示，且原向量组必须线性无关！）。',
            steps: [
              '拼成增广阵 $(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s\\mid\\boldsymbol{\\eta})$，只作初等行变换化行阶梯形。',
              '检查==存在性==：是否有矛盾行（即是否满足 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{\\eta})$）。',
              '检查==唯一性==：是否满足 $\\mathrm{r}(\\boldsymbol{A})=s$（无自由列，即 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性无关）。两者同时成立才是唯一线性表示！'
            ],
            example: {
              problem: String.raw`设 $\boldsymbol{\alpha}_1=(1,1,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(1,2,3)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(1,3,t)^{\mathrm{T}}$，讨论 $t$ 为何值时 $\boldsymbol{\beta}=(1,2,4)^{\mathrm{T}}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 唯一线性表示、有无穷多表示、或不能线性表示。`,
              derivation: [
                String.raw`对增广阵 $(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\beta})$ 作初等行变换：$$\left(\begin{array}{ccc|c}1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 2 \\ 1 & 3 & t & 4\end{array}\right) \xrightarrow{\substack{\mathrm{r}_2-\mathrm{r}_1 \\ \mathrm{r}_3-\mathrm{r}_1}} \left(\begin{array}{ccc|c}1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 1 \\ 0 & 2 & t-1 & 3\end{array}\right) \xrightarrow{\mathrm{r}_3-2\mathrm{r}_2} \left(\begin{array}{ccc|c}1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & t-5 & 1\end{array}\right).$$`,
                String.raw`分类讨论底行 $(0, 0, t-5 \mid 1)$：
- 当 $t \neq 5$ 时，$\mathrm{r}(\boldsymbol{A})=\mathrm{r}(\boldsymbol{A},\boldsymbol{\beta})=3=s$，故 $\boldsymbol{\beta}$ 可**唯一线性表示**；
- 当 $t = 5$ 时，底行为 $(0,0,0\mid 1)$ 出现矛盾，$\mathrm{r}(\boldsymbol{A})=2 < 3=\mathrm{r}(\boldsymbol{A},\boldsymbol{\beta})$，故**不能线性表示**！（本题无“无穷多表示”情形）。`
              ],
              verify: String.raw`当 $t=5$ 时 $\boldsymbol{\alpha}_3=2\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1$，前两个向量的线性组合均满足第 3 分量 $=2\times$ 第 2 分量 $-$ 第 1 分量，而 $\boldsymbol{\beta}$ 的 $2\times 2-1=3\neq 4$，确实不能表示！`
            }
          },
          [
            ['咬文嚼字坑', '“至少有一个” vs “每一个”', '定理 2.3 只说相关组中==至少存在一个==向量可由其余向量线性表示；绝不能说“任意一个向量都能由其余向量线性表示”！（例如 $(1,0)^{\\mathrm{T}},(2,0)^{\\mathrm{T}},(0,1)^{\\mathrm{T}}$ 相关，但 $(0,1)^{\\mathrm{T}}$ 无法由前两个表示）。']
          ],
          [
            {
              q: '已知向量组 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$ 线性无关，而 $\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3, \\boldsymbol{\\beta}$ 线性相关，则以下结论==必定成立==的是？',
              opts: ['$\\boldsymbol{\\alpha}_1$ 一定可由 $\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\beta}$ 线性表示', '$\\boldsymbol{\\beta}$ 可由 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 唯一线性表示', '$\\boldsymbol{\\beta}$ 必为零向量', '$\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\beta}$ 必线性相关'],
              ans: 1,
              exp: '直接命中定理 2.4！A 错（若 $\\boldsymbol{\\beta}=\\boldsymbol{\\alpha}_2$，则 $\\boldsymbol{\\alpha}_1$ 不能由 $\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\beta}$ 表示）；C、D 均显然有反例。'
            },
            {
              q: '设 $\\boldsymbol{\\beta}$ 可由向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性表示，则表示方式==唯一==的充要条件是？',
              opts: ['$\\boldsymbol{\\beta}\\neq\\boldsymbol{0}$', '$\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性无关', '$s = n$', '$\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s,\\boldsymbol{\\beta}$ 线性无关'],
              ans: 1,
              exp: '若有两种表示相减即得 $\\sum (k_i-l_i)\\boldsymbol{\\alpha}_i=\\boldsymbol{0}$，要求恒有 $k_i=l_i$ 当且仅当 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 线性无关！'
            }
          ]
        )
      ]),

      // ==================== 2.4 向量组的极大线性无关组 ====================
      S('s2-4', '2.4', '向量组的极大线性无关组', [
        T('t2-4-1', '2.4.1', '向量组的极大线性无关组',
          '极大线性无关组是整个向量组的“最精简代表队”——去掉了全部冗余信息，既保留了全部生成能力，内部又毫无多余成员。',
          [
            '==定义==：非零向量组 $S$ 的部分组 $\\boldsymbol{\\alpha}_{i_1},\\dots,\\boldsymbol{\\alpha}_{i_r}$ 满足：① ==本身线性无关==；② ==再从 $S$ 中任取一个向量加进来都会线性相关==（等价于：$S$ 中任意向量都可由它线性表示），则称它为 $S$ 的一个==极大线性无关组==（简称极大无关组）。',
            '==四大核心性质==：① 极大无关组与原向量组==等价==；② 同一向量组的任意两个极大无关组==等价且所含向量个数相同==；③ 极大无关组所含向量个数 ==$=$ 向量组的秩 $r$==；④ ==原向量组中任意 $r$ 个线性无关的向量都是一个极大无关组==！',
            '注意：极大线性无关组一般==不唯一==（只有当原向量组本身线性无关时，其唯一极大无关组就是它自己）；全零向量组规定没有极大无关组（秩为 $0$）。'
          ],
          {
            tag: '概念应用',
            title: '利用极大无关组证明秩的性质与维数关系',
            tip: '涉及“合并两个向量组后的秩”或“比较向量组秩”时，把原向量组直接替换成它的极大无关组（个数正好是 $r$！）往往瞬间看穿本质。',
            steps: [
              '设向量组 (I) 的秩为 $r_1$，取其极大无关组 $\\boldsymbol{\\alpha}_{i_1},\\dots,\\boldsymbol{\\alpha}_{i_{r_1}}$；设 (II) 的秩为 $r_2$，取其极大无关组 $\\boldsymbol{\\beta}_{j_1},\\dots,\\boldsymbol{\\beta}_{j_{r_2}}$。',
              '由于极大无关组与原组等价，合并后的向量组可由这 $r_1+r_2$ 个代表向量全部线性表示。',
              '由“被表示的秩 $\\le$ 表示者个数”，立刻得 ==$\\mathrm{r}\\{(\\text{I}),(\\text{II})\\} \\le r_1 + r_2$==（教材 p.94 结论）。'
            ],
            example: {
              problem: String.raw`设向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 的秩为 $2$，已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 线性无关，问 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 是否一定是该向量组的极大无关组？$\boldsymbol{\alpha}_4$ 能否由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 唯一线性表示？`,
              derivation: [
                String.raw`因向量组的秩 $r=2$，而 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 恰好是 2 个线性无关的向量，故任添原组中另一向量所得 3 个向量的秩 $\le 2 < 3$（必相关）！`,
                String.raw`因此 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ **一定是极大线性无关组**。`,
                String.raw`再由定理 2.4（$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 无关且添上 $\boldsymbol{\alpha}_4$ 后相关），$\boldsymbol{\alpha}_4$ **必可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 唯一线性表示**！`
              ],
              verify: String.raw`牢记：只要“找齐了 $r$ 个线性无关的组内向量”，它就自动成为极大无关组，无需逐一验证其余向量！`
            }
          },
          [
            ['常见误解', '极大无关组是唯一的吗？', '==一般不唯一！== 例如 $\\boldsymbol{\\alpha}_1=(1,0)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(0,1)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_3=(1,1)^{\\mathrm{T}}$ 的秩为 2，任意挑两个都是极大无关组（共有 3 个不同的极大无关组）。']
          ],
          [
            {
              q: '关于非零向量组的极大线性无关组，下列叙述中==错误==的是？',
              opts: ['极大无关组与原向量组等价', '任意两个极大无关组所含向量个数必相等', '极大无关组一定是唯一的', '原向量组中任意 $r$ 个线性无关向量构成极大无关组（$r$ 为向量组的秩）'],
              ans: 2,
              exp: '同一向量组可以有多个不同的极大线性无关组，唯一不变的是它们所含向量的个数（均等于秩 $r$）。'
            },
            {
              q: '若向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_5$ 的任意 3 个向量都线性相关，且存在 2 个向量线性无关，则该向量组的极大无关组含几个向量？',
              opts: ['$1$ 个', '$2$ 个', '$3$ 个', '$5$ 个'],
              ans: 1,
              exp: '存在 2 个无关 $\\Rightarrow r\\ge 2$；任意 3 个相关 $\\Rightarrow r < 3$，故 $r=2$，极大无关组恰含 2 个向量。'
            }
          ]
        ),

        T('t2-4-2', '2.4.2', '向量组的极大无关组的计算 (I)',
          '对于维数低、结构简洁或含抽象符号的向量组，可直接先定秩 $r$ 再找出 $r$ 个无关向量（或找非零 $r$ 阶子式所在列），称为直接法；一般复杂数值组见 3.3.3 节行变换间接法！',
          [
            '==直接法核心依据==：① 若已求出向量组的秩为 $r$，只需在其中挑出任意 $r$ 个线性无关的向量即可；② 矩阵 $(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$ 中任一个==非零 $r$ 阶子式所涉及的那 $r$ 个列向量==必线性无关，因而就是一个极大无关组！',
            '==适用场景==：含参数的低维向量组（如教材例 2.9）、由已知无关组线性组合构成的抽象向量组（如教材例 2.10）。'
          ],
          {
            tag: '直接法手算',
            title: '“先定秩 $r$ + 挑 $r$ 个无关向量”直接法（教材例 2.9 & 例 2.10）',
            tip: '遇到抽象向量组（看不到具体坐标，没法做数值初等行变换！），必须先找线性关系定上界，再用定义证部分组无关定下界！',
            steps: [
              '观察向量间的直观线性关系（如全部相加得 $\\boldsymbol{0}$）或利用维数限制，确定秩的上界 $r \\le k$。',
              '从中挑出 $k$ 个看似独立的向量，用定义（或 2 阶/3 阶非零子式）验证这 $k$ 个向量线性无关，确定下界 $r \\ge k$。',
              '夹逼得出秩严格等于 $k$，所挑出的这 $k$ 个向量就是极大线性无关组！'
            ],
            example: {
              problem: String.raw`（教材例 2.10）已知向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，求向量组 $\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2$，$\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3$，$\boldsymbol{\beta}_3=\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_1$ 的一个极大无关组并用它表示其余向量。`,
              derivation: [
                String.raw`观察发现 $\boldsymbol{\beta}_1 + \boldsymbol{\beta}_2 + \boldsymbol{\beta}_3 = (\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2)+(\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3)+(\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_1) = \boldsymbol{0}$，故三者线性相关，秩至多为 $2$（$r\le 2$）。`,
                String.raw`验证 $\boldsymbol{\beta}_1, \boldsymbol{\beta}_2$ 线性无关：设 $k_1(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2)+k_2(\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3)=\boldsymbol{0}$，整理得 $$k_1\boldsymbol{\alpha}_1 + (k_2-k_1)\boldsymbol{\alpha}_2 - k_2\boldsymbol{\alpha}_3 = \boldsymbol{0}.$$ 因 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，必有 $k_1=0,\ k_2-k_1=0,\ -k_2=0 \implies k_1=k_2=0$！`,
                String.raw`因此向量组的秩为 $2$，$\boldsymbol{\beta}_1,\boldsymbol{\beta}_2$ 就是一个极大无关组，且其余向量表示为 $\boldsymbol{\beta}_3 = -\boldsymbol{\beta}_1 - \boldsymbol{\beta}_2$！`
              ],
              verify: String.raw`也可写成矩阵 $\boldsymbol{B}=\boldsymbol{A}\begin{pmatrix}1&0&-1\\-1&1&0\\0&-1&1\end{pmatrix}$，中间系数阵秩为 2 且前两列无关，同样秒出！`
            }
          },
          [
            ['方法分工', '2.4.2 直接法 (I) vs 3.3.3 行变换法 (II)', '抽象向量组和 2 维含参向量组用本节==直接法 (I)==；3 维及以上的具体数字向量组（尤其还要写其余向量的线性表示）一律用 ==3.3.3 节初等行变换化行最简形法 (II)==，高效又不会漏！']
          ],
          [
            {
              q: '已知参数 $a, b$ 互异，向量组 $\\boldsymbol{\\alpha}_1=(1,2)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(1,a)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_3=(1,b)^{\\mathrm{T}}$ 的一个极大线性无关组一定是？',
              opts: ['$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$', '$\\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$', '$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_3$', '$\\boldsymbol{\\alpha}_1$'],
              ans: 1,
              exp: '（教材例 2.9！）因为没说 $a\\neq 2$，所以 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2$ 可能重合；唯一确定成不了比例的是 $\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$（行列式 $b-a\\neq 0$），且 3 个 2 维向量秩至多为 2，故 $\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3$ 必为极大无关组！'
            },
            {
              q: '设 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\alpha}_4)$ 的秩为 2，且由第 1、3 行和第 2、4 列组成的 2 阶子式非零，则必为一个极大无关组的是？',
              opts: ['$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_3$', '$\\boldsymbol{\\alpha}_2, \\boldsymbol{\\alpha}_4$', '$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$', '$\\boldsymbol{\\alpha}_3, \\boldsymbol{\\alpha}_4$'],
              ans: 1,
              exp: '非零 $r$ 阶子式所在的 $r$ 个列向量（这里是第 2、4 列）必线性无关，因而必是极大线性无关组！'
            }
          ]
        )
      ]),

      // ==================== 2.5 向量空间 ====================
      S('s2-5', '2.5', '向量空间', [
        T('t2-5-1', '2.5.1', '向量空间的概念',
          '对加法和数乘封闭的 $\\mathbb{R}^n$ 非空子集称为向量空间（子空间），代表高维空间中过原点的直线、平面及其推广。',
          [
            '==定义 2.6（向量空间 / 子空间）==：设 $V$ 为 $\\mathbb{R}^n$ 的==非空子集==，若对任意 $\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\in V$ 及任意实数 $k\\in\\mathbb{R}$，都有 ==① $\\boldsymbol{\\alpha}+\\boldsymbol{\\beta}\\in V$（加法封闭）== 且 ==② $k\\boldsymbol{\\alpha}\\in V$（数乘封闭）==，则称 $V$ 是一个==向量空间==（也是 $\\mathbb{R}^n$ 的子空间）。',
            '==常见四大向量空间==：① $\\mathbb{R}^n$ 本身；② 零空间 $\\{\\boldsymbol{0}\\}$；③ ==生成子空间== $\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s) = \\{k_1\\boldsymbol{\\alpha}_1+\\dots+k_s\\boldsymbol{\\alpha}_s \\mid k_i\\in\\mathbb{R}\\}$；④ 齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的==解空间==。',
            '==秒杀排除判据==：任何向量空间==必定包含零向量 $\\boldsymbol{0}$==（取 $k=0$ 即得 $0\\boldsymbol{\\alpha}=\\boldsymbol{0}\\in V$）！凡是不含 $\\boldsymbol{0}$ 的集合（如不过原点的平面 $x_1+x_2=1$）绝不是向量空间！'
          ],
          {
            tag: '三步判别法',
            title: '检验给定集合 $V \\subseteq \\mathbb{R}^n$ 是否为向量空间的标准三步',
            tip: '第一步先代 $\\boldsymbol{0}$ 检验！如果 $\\boldsymbol{0}\\notin V$ 直接写反例否定；如果 $\\boldsymbol{0}\\in V$，再一步验线性组合 $k\\boldsymbol{\\alpha}+l\\boldsymbol{\\beta}\\in V$（合并检验加法和数乘封闭）！',
            steps: [
              '**检验非空（优先查 $\\boldsymbol{0}$）**：将 $\\boldsymbol{0}=(0,\\dots,0)^{\\mathrm{T}}$ 代入集合条件；若不满足直接下结论“不是向量空间”。',
              '**检验加法与数乘封闭**：任取 $\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\in V$ 和任意实数 $k,l\\in\\mathbb{R}$，验证 $k\\boldsymbol{\\alpha}+l\\boldsymbol{\\beta}$ 是否仍满足 $V$ 的条件。',
              '**反例证伪**：若怀疑不封闭（例如条件含平方、绝对值、常数项非零或限制 $x_1\\ge 0$），举一个最简具体反例即可（如取 $k=-1$ 破坏非负性）。'
            ],
            example: {
              problem: String.raw`判断下列两个 $\mathbb{R}^3$ 的子集是否为向量空间：① $V_1 = \{(x_1, x_2, x_3)^{\mathrm{T}} \mid x_1 - 2x_2 + x_3 = 0\}$；② $V_2 = \{(x_1, x_2, x_3)^{\mathrm{T}} \mid x_1 - 2x_2 + x_3 = 1\}$。`,
              derivation: [
                String.raw`对 $V_1$：首先 $(0,0,0)^{\mathrm{T}}$ 满足 $0-0+0=0$，故 $V_1$ 非空。任取 $\boldsymbol{\alpha}=(a_1,a_2,a_3)^{\mathrm{T}},\ \boldsymbol{\beta}=(b_1,b_2,b_3)^{\mathrm{T}}\in V_1$ 及 $k,l\in\mathbb{R}$，考察 $k\boldsymbol{\alpha}+l\boldsymbol{\beta}$：$$(ka_1+lb_1)-2(ka_2+lb_2)+(ka_3+lb_3) = k(a_1-2a_2+a_3)+l(b_1-2b_2+b_3)=0+0=0.$$ 故 $k\boldsymbol{\alpha}+l\boldsymbol{\beta}\in V_1$，$V_1$ **是向量空间**！`,
                String.raw`对 $V_2$：零向量 $(0,0,0)^{\mathrm{T}}$ 代入得 $0\neq 1$，故 $\boldsymbol{0}\notin V_2$，$V_2$ **不是向量空间**！`
              ],
              verify: String.raw`几何直观：$V_1$ 是过原点的平面（子空间），$V_2$ 是不过原点的平移平面（仿射子空间，不是向量空间）。`
            }
          },
          [
            ['高频反例', '非齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}\\ (\\boldsymbol{b}\\neq\\boldsymbol{0})$ 的解集', '它==不是向量空间==！不仅不含 $\\boldsymbol{0}$，且两个解相加满足 $\\boldsymbol{A}(\\boldsymbol{x}_1+\\boldsymbol{x}_2)=2\\boldsymbol{b}\\neq\\boldsymbol{b}$，加法不封闭！']
          ],
          [
            {
              q: '下列 $\\mathbb{R}^3$ 的子集中，==是==向量空间的是？',
              opts: [
                '$\\{(x_1, x_2, x_3)^{\\mathrm{T}} \\mid x_1 \\ge 0\\}$',
                '$\\{(x_1, x_2, x_3)^{\\mathrm{T}} \\mid x_1^2 + x_2^2 = 0\\}$',
                '$\\{(x_1, x_2, x_3)^{\\mathrm{T}} \\mid x_1 + x_2 + x_3 = 1\\}$',
                '$\\{(x_1, x_2, x_3)^{\\mathrm{T}} \\mid x_1 x_2 = 0\\}$'
              ],
              ans: 1,
              exp: 'A 对负实数数乘不封闭；C 不含零向量；D 对加法不封闭（如 $(1,0,0)^{\\mathrm{T}}+(0,1,0)^{\\mathrm{T}}=(1,1,0)^{\\mathrm{T}}$ 乘积为 1）；B 在实数域下等价于 $x_1=x_2=0$，即 $z$ 轴 $\\{(0,0,x_3)^{\\mathrm{T}}\\}$，是 1 维向量空间！'
            },
            {
              q: '由向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 生成的子空间 $\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$ 与另一组生成子空间 $\\mathrm{L}(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_t)$ 相等的充要条件是？',
              opts: ['两向量组向量个数相等', '两向量组秩相等', '两向量组等价（可互相线性表示）', '两组对应向量相等'],
              ans: 2,
              exp: '生成同一向量空间 $\\iff$ 彼此每个向量都在对方的生成空间内 $\\iff$ 两个向量组可以互相线性表示（即向量组等价）！'
            }
          ]
        ),

        T('t2-5-2', '2.5.2', '向量空间的基和维数',
          '基就是向量空间的“坐标系标尺”，维数就是标尺的个数（等于生成向量组的秩）。',
          [
            '==基的定义==：向量空间 $V$ 中的一组向量 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_r$ 若同时满足 ① ==线性无关==；② ==$V$ 中任意向量都可由它们线性表示==（即 $V=\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_r)$），则称其为 $V$ 的一组==基==。',
            '==维数==：基中所含向量的个数 $r$ 称为 $V$ 的==维数==，记作 ==$\\dim V = r$==（零空间 $\\{\\boldsymbol{0}\\}$ 没有基，规定 $\\dim\\{\\boldsymbol{0}\\}=0$）。',
            '==重要结论==：① 生成空间 $\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$ 的一组基就是该向量组的==一个极大线性无关组==，且 ==$\\dim\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s) = \\mathrm{r}\\{\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s\\}$==；② $\\dim\\mathbb{R}^n=n$，==$\\mathbb{R}^n$ 中任意 $n$ 个线性无关的向量都构成 $\\mathbb{R}^n$ 的一组基==！'
          ],
          {
            tag: '求基与维数',
            title: '求生成空间 $\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$ 或验证 $\\mathbb{R}^n$ 的基',
            tip: '验证 $n$ 个向量是否为 $\\mathbb{R}^n$ 的基，只需算 $n$ 阶行列式 $|\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_n|\\neq 0$ 即可（不用再证“任意向量可线性表示”）！',
            steps: [
              '若目标是验证 $n$ 个向量为 $\\mathbb{R}^n$ 的基：拼成 $n$ 阶方阵 $\\boldsymbol{A}$，只算 $|\\boldsymbol{A}|\\neq 0$ 即完事！',
              '若目标是求子空间 $V=\\mathrm{L}(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$ 的基与维数：将向量按列排成矩阵 $\\boldsymbol{A}$，仅作初等行变换化行阶梯形。',
              '非零行数即为 ==$\\dim V$==，非零首元所在列对应的==原向量==即构成 $V$ 的一组基！'
            ],
            example: {
              problem: String.raw`求子空间 $V = \mathrm{L}(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)$ 的维数与一组基，其中 $\boldsymbol{\alpha}_1=(1,1,0)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(1,2,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(0,1,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_4=(2,3,1)^{\mathrm{T}}$。`,
              derivation: [
                String.raw`按列排成矩阵 $\boldsymbol{A}$ 并做初等行变换化行阶梯形：$$\boldsymbol{A}=\begin{pmatrix}1 & 1 & 0 & 2 \\ 1 & 2 & 1 & 3 \\ 0 & 1 & 1 & 1\end{pmatrix} \xrightarrow{\mathrm{r}_2-\mathrm{r}_1} \begin{pmatrix}1 & 1 & 0 & 2 \\ 0 & 1 & 1 & 1 \\ 0 & 1 & 1 & 1\end{pmatrix} \xrightarrow{\mathrm{r}_3-\mathrm{r}_2} \begin{pmatrix}1 & 1 & 0 & 2 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0\end{pmatrix}.$$`,
                String.raw`非零行有 2 行，非零首元出现在第 1、2 列，故 $\dim V = 2$，且原向量 $\boldsymbol{\alpha}_1=(1,1,0)^{\mathrm{T}},\ \boldsymbol{\alpha}_2=(1,2,1)^{\mathrm{T}}$ 是 $V$ 的一组基！`
              ],
              verify: String.raw`验证 $\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1$、$\boldsymbol{\alpha}_4=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2$，确由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 全部生成！`
            }
          },
          [
            ['易犯错误', '误把行阶梯形的列当作原空间的基！', '==绝对不行！== 初等行变换改变了列向量本身（改变了列空间），行阶梯形只用来==锁定主元列的编号==，最终写出的基向量必须是==原矩阵 $\\boldsymbol{A}$ 中对应编号的列==！']
          ],
          [
            {
              q: '向量空间 $V=\\{(x_1, x_2, x_3, x_4)^{\\mathrm{T}} \\mid x_1 + x_2 + x_3 + x_4 = 0\\}$ 的维数是？',
              opts: ['$1$', '$2$', '$3$', '$4$'],
              ans: 2,
              exp: '这是一个 4 元齐次线性方程组，系数矩阵秩为 1，自由未知量个数 $= 4 - 1 = 3$，故 $\\dim V = 3$。'
            },
            {
              q: '关于向量空间的基，以下说法正确的是？',
              opts: ['一个向量空间的基是唯一的', '一个向量空间的维数是唯一的', '零向量可以是某一组基中的成员', '$\\mathbb{R}^3$ 中任意 2 个线性无关向量构成其一组基'],
              ans: 1,
              exp: '基不唯一但维数唯一；基必须线性无关故不能含零向量；$\\mathbb{R}^3$ 的基必须含 3 个线性无关向量。'
            }
          ]
        ),

        T('t2-5-3', '2.5.3', '向量在基下的坐标',
          '选定一组基后，向量空间里的每个抽象向量都唯一对应一个坐标列向量，从而把抽象运算彻底坐标化。',
          [
            '==定义==：设 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 是向量空间 $V$ 的一组基，对任意 $\\boldsymbol{\\alpha}\\in V$，存在==唯一==数组 $x_1,\\dots,x_s$ 使得 ==$\\boldsymbol{\\alpha} = x_1\\boldsymbol{\\alpha}_1 + x_2\\boldsymbol{\\alpha}_2 + \\cdots + x_s\\boldsymbol{\\alpha}_s$==，称列向量 ==$\\boldsymbol{x}=(x_1,x_2,\\dots,x_s)^{\\mathrm{T}}$== 为 $\\boldsymbol{\\alpha}$ 在该基下的==坐标==。',
            '==基的顺序至关重要==：交换基向量的排列顺序，同一向量的坐标分量也会随之调换！例如 $(x,y,0)^{\\mathrm{T}}$ 在基 $\\boldsymbol{e}_1,\\boldsymbol{e}_2$ 下坐标为 $(x,y)^{\\mathrm{T}}$，在基 $\\boldsymbol{e}_2,\\boldsymbol{e}_1$ 下坐标则为 $(y,x)^{\\mathrm{T}}$。',
            '==矩阵写法==：记基矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$，则 ==$\\boldsymbol{\\alpha} = \\boldsymbol{A}\\boldsymbol{x}$==（若为 $\\mathbb{R}^n$ 的基则 $\\boldsymbol{A}$ 可逆，==$\\boldsymbol{x}=\\boldsymbol{A}^{-1}\\boldsymbol{\\alpha}$==）。'
          ],
          {
            tag: '坐标求法',
            title: '增广行变换一步法求向量在指定基下的坐标',
            tip: '拼成 $(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s \\mid \\boldsymbol{\\alpha})$ 做初等行变换化行最简形，右列就是坐标！',
            steps: [
              '按基向量的==严格顺序==竖排拼出矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s)$，将待求向量 $\\boldsymbol{\\alpha}$ 拼在最右侧得 $(\\boldsymbol{A}\\mid\\boldsymbol{\\alpha})$。',
              '只作初等行变换，将左侧化为行最简形（对 $\\mathbb{R}^n$ 即化为 $\\boldsymbol{E}_n$）。',
              '直接读出右侧列向量非零行对应的元素，即为所求坐标 $\\boldsymbol{x}$！'
            ],
            example: {
              problem: String.raw`求 $\boldsymbol{\alpha}=(3, 5, 4)^{\mathrm{T}}$ 在 $\mathbb{R}^3$ 的基 $\boldsymbol{\alpha}_1=(1,1,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(1,2,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(0,1,2)^{\mathrm{T}}$ 下的坐标。`,
              derivation: [
                String.raw`拼合 $(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\alpha})$ 作初等行变换：$$\left(\begin{array}{ccc|c}1 & 1 & 0 & 3 \\ 1 & 2 & 1 & 5 \\ 1 & 1 & 2 & 4\end{array}\right) \xrightarrow{\substack{\mathrm{r}_2-\mathrm{r}_1 \\ \mathrm{r}_3-\mathrm{r}_1}} \left(\begin{array}{ccc|c}1 & 1 & 0 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 2 & 1\end{array}\right).$$`,
                String.raw`自下而上化为行最简形：$$\xrightarrow{\frac{1}{2}\mathrm{r}_3} \left(\begin{array}{ccc|c}1 & 1 & 0 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 1 & \frac{1}{2}\end{array}\right) \xrightarrow{\mathrm{r}_2-\mathrm{r}_3} \left(\begin{array}{ccc|c}1 & 1 & 0 & 3 \\ 0 & 1 & 0 & \frac{3}{2} \\ 0 & 0 & 1 & \frac{1}{2}\end{array}\right) \xrightarrow{\mathrm{r}_1-\mathrm{r}_2} \left(\begin{array}{ccc|c}1 & 0 & 0 & \frac{3}{2} \\ 0 & 1 & 0 & \frac{3}{2} \\ 0 & 0 & 1 & \frac{1}{2}\end{array}\right).$$`,
                String.raw`因此所求坐标为 $\boldsymbol{x} = \left(\dfrac{3}{2},\ \dfrac{3}{2},\ \dfrac{1}{2}\right)^{\mathrm{T}}$。`
              ],
              verify: String.raw`代回验算：$\frac{3}{2}(1,1,1)^{\mathrm{T}}+\frac{3}{2}(1,2,1)^{\mathrm{T}}+\frac{1}{2}(0,1,2)^{\mathrm{T}} = (3, 5, 4)^{\mathrm{T}} = \boldsymbol{\alpha}$！`
            }
          },
          [
            ['容易忽略', '基向量自身在该基下的坐标永远是基本单位向量', '$\\boldsymbol{\\alpha}_j$ 在基 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 下的坐标正是 $\\boldsymbol{e}_j$（第 $j$ 位为 $1$，其余为 $0$）！']
          ],
          [
            {
              q: '在 $\\mathbb{R}^2$ 中，向量 $\\boldsymbol{\\alpha}=(2, 5)^{\\mathrm{T}}$ 在基 $\\boldsymbol{e}_2=(0,1)^{\\mathrm{T}},\\ \\boldsymbol{e}_1=(1,0)^{\\mathrm{T}}$ 下的坐标是？',
              opts: ['$(2, 5)^{\\mathrm{T}}$', '$(5, 2)^{\\mathrm{T}}$', '$(-2, 5)^{\\mathrm{T}}$', '$(2, -5)^{\\mathrm{T}}$'],
              ans: 1,
              exp: '$\\boldsymbol{\\alpha} = 5\\boldsymbol{e}_2 + 2\\boldsymbol{e}_1$，因为基的顺序是先 $\\boldsymbol{e}_2$ 后 $\\boldsymbol{e}_1$，故坐标为 $(5,2)^{\\mathrm{T}}$！'
            },
            {
              q: '已知基矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3)$ 可逆，则向量 $\\boldsymbol{\\alpha}$ 在该基下的坐标等于？',
              opts: ['$\\boldsymbol{A}\\boldsymbol{\\alpha}$', '$\\boldsymbol{A}^{-1}\\boldsymbol{\\alpha}$', '$\\boldsymbol{\\alpha}^{\\mathrm{T}}\\boldsymbol{A}$', '$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{\\alpha}$'],
              ans: 1,
              exp: '由 $\\boldsymbol{\\alpha}=\\boldsymbol{A}\\boldsymbol{x}$ 两边左乘 $\\boldsymbol{A}^{-1}$ 即得 $\\boldsymbol{x}=\\boldsymbol{A}^{-1}\\boldsymbol{\\alpha}$。'
            }
          ]
        ),

        T('t2-5-4', '2.5.4', '基变换与坐标变换',
          '切换两套基时，记住“新基 = 旧基 × $\\boldsymbol{P}$”与“旧坐标 = $\\boldsymbol{P}$ × 新坐标”两个反向对称公式，永远不会把 $\\boldsymbol{P}$ 和 $\\boldsymbol{P}^{-1}$ 搞混！',
          [
            '==基变换公式与过渡矩阵==：设 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$（旧基）与 $\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_s$（新基）是向量空间 $V$ 的两组基，将每个新基向量 $\\boldsymbol{\\beta}_j$ 在旧基下的坐标排成第 $j$ 列构成方阵 $\\boldsymbol{P}=(\\boldsymbol{p}_1,\\dots,\\boldsymbol{p}_s)$，称 $\\boldsymbol{P}$ 为==从基 $\\boldsymbol{\\alpha}$ 到基 $\\boldsymbol{\\beta}$ 的过渡矩阵==（必可逆！）：',
            { label: '基变换与坐标变换黄金双公式', formula: String.raw`$$\underbrace{(\boldsymbol{\beta}_1,\dots,\boldsymbol{\beta}_s)}_{\text{新基 }\boldsymbol{B}} = \underbrace{(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_s)}_{\text{旧基 }\boldsymbol{A}}\boldsymbol{P}, \qquad \underbrace{\boldsymbol{x}}_{\text{旧坐标}} = \boldsymbol{P}\underbrace{\boldsymbol{y}}_{\text{新坐标}}\quad \bigl(\text{即 }\boldsymbol{y} = \boldsymbol{P}^{-1}\boldsymbol{x}\bigr)$$ ` },
            '==防反神口诀==：向量本身不变，故 ==$\\boldsymbol{A}\\boldsymbol{x} = \\boldsymbol{B}\\boldsymbol{y} = (\\boldsymbol{A}\\boldsymbol{P})\\boldsymbol{y} \\implies \\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$==！推导只需 1 秒，考试绝不靠死背！',
            '==反向过渡==：从基 $\\boldsymbol{\\beta}$ 回到基 $\\boldsymbol{\\alpha}$ 的过渡矩阵正是 ==$\\boldsymbol{P}^{-1}$==。'
          ],
          {
            tag: '一步求过渡阵',
            title: '用 $(\\boldsymbol{A}\\mid\\boldsymbol{B})\\xrightarrow{\\text{行}}(\\boldsymbol{E}\\mid\\boldsymbol{P})$ 一步秒求过渡矩阵与新坐标',
            tip: '因为 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P} \\implies \\boldsymbol{P}=\\boldsymbol{A}^{-1}\\boldsymbol{B}$，直接把旧基放左、新基放右，只做初等行变换把左半化成 $\\boldsymbol{E}$，右半就是 $\\boldsymbol{P}$！（根本不用先求 $\\boldsymbol{A}^{-1}$ 再做乘法！）',
            steps: [
              '分清**谁是旧基 $\\boldsymbol{A}$、谁是新基 $\\boldsymbol{B}$**（从 $\\boldsymbol{A}$ 到 $\\boldsymbol{B}$ 的过渡矩阵满足 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$）。',
              '拼合矩阵 ==$(\\boldsymbol{A} \\mid \\boldsymbol{B})$==，仅作初等行变换将左半部分化为 $\\boldsymbol{E}$；此时右半部分直接得到 ==$\\boldsymbol{P} = \\boldsymbol{A}^{-1}\\boldsymbol{B}$==！',
              '（若 $\\boldsymbol{A}$ 是自然基 $\\boldsymbol{E}$，则 $\\boldsymbol{P}=\\boldsymbol{B}$；若 $\\boldsymbol{B}$ 是自然基 $\\boldsymbol{E}$，则 $\\boldsymbol{P}=\\boldsymbol{A}^{-1}$，如教材例 2.13！）。',
              '求新坐标 $\\boldsymbol{y}$：套用 ==$\\boldsymbol{y}=\\boldsymbol{P}^{-1}\\boldsymbol{x}$==（或直接对 $(\\boldsymbol{P}\\mid\\boldsymbol{x})$ 做行变换）。'
            ],
            example: {
              problem: String.raw`（教材例 2.13）在 $\mathbb{R}^3$ 中，设基 $\boldsymbol{\alpha}_1=(1,2,3)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(2,3,4)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(1,1,0)^{\mathrm{T}}$，求从基 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 到自然基 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$ 的过渡矩阵 $\boldsymbol{P}$。`,
              derivation: [
                String.raw`记旧基 $\boldsymbol{A}=(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)$，新基 $\boldsymbol{B}=(\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3)=\boldsymbol{E}_3$。由 $\boldsymbol{E}_3 = \boldsymbol{A}\boldsymbol{P}$ 得 $\boldsymbol{P}=\boldsymbol{A}^{-1}$。`,
                String.raw`对 $(\boldsymbol{A}\mid \boldsymbol{E}_3)$ 作初等行变换：$$\left(\begin{array}{ccc|ccc}1 & 2 & 1 & 1 & 0 & 0 \\ 2 & 3 & 1 & 0 & 1 & 0 \\ 3 & 4 & 0 & 0 & 0 & 1\end{array}\right) \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_1 \\ \mathrm{r}_3-3\mathrm{r}_1}} \left(\begin{array}{ccc|ccc}1 & 2 & 1 & 1 & 0 & 0 \\ 0 & -1 & -1 & -2 & 1 & 0 \\ 0 & -2 & -3 & -3 & 0 & 1\end{array}\right).$$`,
                String.raw`继续消元化左侧为 $\boldsymbol{E}_3$：$$\xrightarrow{\substack{\mathrm{r}_3-2\mathrm{r}_2 \\ -\mathrm{r}_2}} \left(\begin{array}{ccc|ccc}1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 2 & -1 & 0 \\ 0 & 0 & -1 & 1 & -2 & 1\end{array}\right) \xrightarrow{\substack{-\mathrm{r}_3 \\ \mathrm{r}_2+\mathrm{r}_3 \\ \mathrm{r}_1+\mathrm{r}_3}} \left(\begin{array}{ccc|ccc}1 & 2 & 0 & 2 & -2 & 1 \\ 0 & 1 & 0 & 3 & -3 & 1 \\ 0 & 0 & 1 & -1 & 2 & -1\end{array}\right) \xrightarrow{\mathrm{r}_1-2\mathrm{r}_2} \left(\begin{array}{ccc|ccc}1 & 0 & 0 & -4 & 4 & -1 \\ 0 & 1 & 0 & 3 & -3 & 1 \\ 0 & 0 & 1 & -1 & 2 & -1\end{array}\right).$$`,
                String.raw`故所求过渡矩阵为 $\boldsymbol{P} = \boldsymbol{A}^{-1} = \begin{pmatrix}-4 & 4 & -1 \\ 3 & -3 & 1 \\ -1 & 2 & -1\end{pmatrix}$。`
              ],
              verify: String.raw`验算 $\boldsymbol{A}\boldsymbol{P}$ 第 1 列：$-4(1,2,3)^{\mathrm{T}}+3(2,3,4)^{\mathrm{T}}-1(1,1,0)^{\mathrm{T}}=(1,0,0)^{\mathrm{T}}=\boldsymbol{e}_1$，丝毫不差！`
            }
          },
          [
            ['头号失分坑', '过渡矩阵的方向和坐标变换方向正好相反！', '从旧基 $\\boldsymbol{A}$ 到新基 $\\boldsymbol{B}$ 的过渡矩阵满足 ==$\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$==，但对应的坐标关系却是 ==$\\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$==（旧坐标在左、新坐标在右！）。永远先默写一行 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{B}\\boldsymbol{y}$ 再代入 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$，100% 不反！']
          ],
          [
            {
              q: '若从基 (I) 到基 (II) 的过渡矩阵为 $\\boldsymbol{P}$，向量 $\\boldsymbol{\\alpha}$ 在基 (I) 下的坐标为 $\\boldsymbol{x}$，在基 (II) 下的坐标为 $\\boldsymbol{y}$，则下列关系正确的是？',
              opts: ['$\\boldsymbol{y} = \\boldsymbol{P}\\boldsymbol{x}$', '$\\boldsymbol{x} = \\boldsymbol{P}\\boldsymbol{y}$', '$\\boldsymbol{x} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{y}$', '$\\boldsymbol{y} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{x}$'],
              ans: 1,
              exp: '由 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$ 与 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{B}\\boldsymbol{y}$ 立刻得出 $\\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$（即 $\\boldsymbol{y}=\\boldsymbol{P}^{-1}\\boldsymbol{x}$）。'
            },
            {
              q: '在 $\\mathbb{R}^2$ 中，从基 $\\boldsymbol{\\alpha}_1=(1,0)^{\\mathrm{T}},\\boldsymbol{\\alpha}_2=(1,1)^{\\mathrm{T}}$ 到基 $\\boldsymbol{\\beta}_1=(2,1)^{\\mathrm{T}},\\boldsymbol{\\beta}_2=(0,1)^{\\mathrm{T}}$ 的过渡矩阵 $\\boldsymbol{P} =$',
              opts: [
                '$\\begin{pmatrix}1 & -1 \\\\ 1 & 1\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & 1 \\\\ -1 & 1\\end{pmatrix}$',
                '$\\begin{pmatrix}2 & 0 \\\\ 1 & 1\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & 0 \\\\ 1 & 1\\end{pmatrix}$'
              ],
              ans: 0,
              exp: '用定义直接看：$\\boldsymbol{\\beta}_1=(2,1)^{\\mathrm{T}}=1\\cdot\\boldsymbol{\\alpha}_1+1\\cdot\\boldsymbol{\\alpha}_2$（第 1 列 $(1,1)^{\\mathrm{T}}$）；$\\boldsymbol{\\beta}_2=(0,1)^{\\mathrm{T}}=-1\\cdot\\boldsymbol{\\alpha}_1+1\\cdot\\boldsymbol{\\alpha}_2$（第 2 列 $(-1,1)^{\\mathrm{T}}$），故 $\\boldsymbol{P}=\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$。'
            },
            {
              q: '设从基 (I) 到基 (II) 的过渡矩阵为 $\\boldsymbol{P}$，从基 (II) 到基 (III) 的过渡矩阵为 $\\boldsymbol{Q}$，则从基 (III) 回到基 (I) 的过渡矩阵为？',
              opts: ['$\\boldsymbol{P}\\boldsymbol{Q}$', '$\\boldsymbol{Q}\\boldsymbol{P}$', '$\\boldsymbol{P}^{-1}\\boldsymbol{Q}^{-1}$', '$\\boldsymbol{Q}^{-1}\\boldsymbol{P}^{-1}$'],
              ans: 3,
              exp: '由 $\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{P}$ 与 $\\boldsymbol{C}=\\boldsymbol{B}\\boldsymbol{Q}=\\boldsymbol{A}(\\boldsymbol{P}\\boldsymbol{Q})$ 知从 (I) 到 (III) 为 $\\boldsymbol{P}\\boldsymbol{Q}$，反过来 $\\boldsymbol{A}=\\boldsymbol{C}(\\boldsymbol{P}\\boldsymbol{Q})^{-1}=\\boldsymbol{C}\\boldsymbol{Q}^{-1}\\boldsymbol{P}^{-1}$！'
            },
            {
              q: '在 $\\mathbb{R}^3$ 中，已知新基 $\\boldsymbol{\\alpha}_1=(1,1,0)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(0,1,1)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_3=(0,0,1)^{\\mathrm{T}}$，则向量 $\\boldsymbol{v}=(2,3,2)^{\\mathrm{T}}$ 在该新基下的坐标为？',
              opts: ['$(2, 1, 1)^{\\mathrm{T}}$', '$(2, 3, 2)^{\\mathrm{T}}$', '$(1, 2, 1)^{\\mathrm{T}}$', '$(2, 5, 5)^{\\mathrm{T}}$'],
              ans: 0,
              exp: '解 $y_1\\boldsymbol{\\alpha}_1+y_2\\boldsymbol{\\alpha}_2+y_3\\boldsymbol{\\alpha}_3=(2,3,2)^{\\mathrm{T}}$：$y_1=2,\\ y_1+y_2=3\\implies y_2=1,\\ y_2+y_3=2\\implies y_3=1$，故坐标为 $(2,1,1)^{\\mathrm{T}}$！'
            }
          ]
        )
      ]),

      // ==================== 2.6 内积与正交矩阵 ====================
      S('s2-6', '2.6', '内积与正交矩阵', [
        T('t2-6-1', '2.6.1', '$n$ 维向量的内积',
          '内积为 $n$ 维代数向量引入了长度（模）、夹角与垂直（正交）等几何度量概念。',
          [
            '==内积定义（教材记号 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle$）==：对 $n$ 维实列向量 $\\boldsymbol{\\alpha}=(a_1,\\dots,a_n)^{\\mathrm{T}},\\ \\boldsymbol{\\beta}=(b_1,\\dots,b_n)^{\\mathrm{T}}$，定义：',
            { label: '内积、长度（范数）与夹角公式', formula: String.raw`$$\langle\boldsymbol{\alpha},\boldsymbol{\beta}\rangle = \boldsymbol{\alpha}^{\mathrm{T}}\boldsymbol{\beta} = \sum_{i=1}^{n} a_i b_i, \qquad \|\boldsymbol{\alpha}\| = \sqrt{\langle\boldsymbol{\alpha},\boldsymbol{\alpha}\rangle} = \sqrt{\sum_{i=1}^{n} a_i^2}, \qquad \cos\theta = \frac{\langle\boldsymbol{\alpha},\boldsymbol{\beta}\rangle}{\|\boldsymbol{\alpha}\|\|\boldsymbol{\beta}\|}$$` },
            '==内积 4 条基本性质==：① 对称性 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle=\\langle\\boldsymbol{\\beta},\\boldsymbol{\\alpha}\\rangle$；② 齐次性 $\\langle k\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle=k\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle$；③ 可加性 $\\langle\\boldsymbol{\\alpha}+\\boldsymbol{\\beta},\\boldsymbol{\\gamma}\\rangle=\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\gamma}\\rangle+\\langle\\boldsymbol{\\beta},\\boldsymbol{\\gamma}\\rangle$；④ ==正定性== $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\alpha}\\rangle\\ge 0$，且等号成立 $\\iff \\boldsymbol{\\alpha}=\\boldsymbol{0}$。',
            '==三大几何核心不等式与定义==：① ==柯西-施瓦茨不等式== $|\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle| \\le \\|\\boldsymbol{\\alpha}\\|\\|\\boldsymbol{\\beta}\\|$（等号成立 $\\iff \\boldsymbol{\\alpha},\\boldsymbol{\\beta}$ 线性相关）；② ==三角不等式== $\\|\\boldsymbol{\\alpha}+\\boldsymbol{\\beta}\\| \\le \\|\\boldsymbol{\\alpha}\\|+\\|\\boldsymbol{\\beta}\\|$；③ ==单位向量==：$\\|\\boldsymbol{\\alpha}\\|=1$，任意非零向量==单位化==为 $\\frac{\\boldsymbol{\\alpha}}{\\|\\boldsymbol{\\alpha}\\|}$；④ ==正交（垂直）==：$\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle=0$（零向量与任意向量都正交！）。'
          ],
          {
            tag: '几何计算',
            title: '计算向量长度、单位化、夹角及求正交向量',
            tip: '求与已知多个向量同时正交的非零向量 $\\boldsymbol{x}$，本质就是解齐次线性方程组 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{x}=\\boldsymbol{0}$！',
            steps: [
              '计算内积 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle=\\sum a_i b_i$ 与各自平方和开根得 $\\|\\boldsymbol{\\alpha}\\|,\\|\\boldsymbol{\\beta}\\|$。',
              '若求单位化向量，乘以 $\\frac{1}{\\|\\boldsymbol{\\alpha}\\|}$；若求夹角，算 $\\cos\\theta=\\frac{\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle}{\\|\\boldsymbol{\\alpha}\\|\\|\\boldsymbol{\\beta}\\|}$。',
              '若求与已知向量组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_k$ 都正交的向量 $\\boldsymbol{x}$，把 $\\boldsymbol{\\alpha}_1^{\\mathrm{T}},\\dots,\\boldsymbol{\\alpha}_k^{\\mathrm{T}}$ 当作行排成矩阵解齐次方程组！'
            ],
            example: {
              problem: String.raw`设 $\boldsymbol{\alpha}=(1,-1,2)^{\mathrm{T}}$，$\boldsymbol{\beta}=(2,1,-1)^{\mathrm{T}}$，求 $\langle\boldsymbol{\alpha},\boldsymbol{\beta}\rangle$、$\|\boldsymbol{\alpha}\|$、二者夹角 $\theta$，并求一个与它们都正交的单位向量 $\boldsymbol{\gamma}$。`,
              derivation: [
                String.raw`算内积与模长：$\langle\boldsymbol{\alpha},\boldsymbol{\beta}\rangle = 1\cdot 2 + (-1)\cdot 1 + 2\cdot(-1) = -1$；$\|\boldsymbol{\alpha}\|=\sqrt{1+1+4}=\sqrt{6}$，$\|\boldsymbol{\beta}\|=\sqrt{4+1+1}=\sqrt{6}$。`,
                String.raw`夹角：$\cos\theta = \dfrac{-1}{\sqrt{6}\cdot\sqrt{6}} = -\dfrac{1}{6}$，故 $\theta = \arccos\left(-\dfrac{1}{6}\right)$。`,
                String.raw`求同时正交的向量 $\boldsymbol{x}=(x_1,x_2,x_3)^{\mathrm{T}}$：解 $\begin{cases}x_1-x_2+2x_3=0 \\ 2x_1+x_2-x_3=0\end{cases}$，化行最简形 $\begin{pmatrix}1&-1&2\\2&1&-1\end{pmatrix}\to\begin{pmatrix}1&0&\frac{1}{3}\\0&1&-\frac{5}{3}\end{pmatrix}$，取整解 $\boldsymbol{x}=(-1,5,3)^{\mathrm{T}}$，单位化得 $\boldsymbol{\gamma}=\dfrac{1}{\sqrt{35}}(-1,5,3)^{\mathrm{T}}$。`
              ],
              verify: String.raw`检验正交：$\langle\boldsymbol{\alpha},\boldsymbol{x}\rangle=-1-5+6=0$，$\langle\boldsymbol{\beta},\boldsymbol{x}\rangle=-2+5-3=0$，且 $\|\boldsymbol{\gamma}\|=1$！`
            }
          },
          [
            ['易漏特例', '零向量与自身正交吗？', '==是的！== $\\langle\\boldsymbol{0},\\boldsymbol{0}\\rangle=0$，零向量与包括它自身在内的所有向量都正交；但构成==正交向量组==时，定义特别要求每个成员都是==非零向量==！']
          ],
          [
            {
              q: '向量 $\\boldsymbol{\\alpha}=(1, 2, -2)^{\\mathrm{T}}$ 单位化后的向量是？',
              opts: ['$\\frac{1}{9}(1,2,-2)^{\\mathrm{T}}$', '$\\frac{1}{3}(1,2,-2)^{\\mathrm{T}}$', '$\\frac{1}{\\sqrt{5}}(1,2,-2)^{\\mathrm{T}}$', '$(1,2,-2)^{\\mathrm{T}}$'],
              ans: 1,
              exp: '$\\|\\boldsymbol{\\alpha}\\| = \\sqrt{1^2+2^2+(-2)^2} = \\sqrt{9} = 3$，单位化为 $\\frac{1}{3}(1,2,-2)^{\\mathrm{T}}$。'
            },
            {
              q: '若向量 $\\boldsymbol{\\alpha}=(1, k, -1)^{\\mathrm{T}}$ 与 $\\boldsymbol{\\beta}=(2, -1, 3)^{\\mathrm{T}}$ 正交，则 $k =$',
              opts: ['$-1$', '$1$', '$5$', '$-5$'],
              ans: 0,
              exp: '由 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle = 1\\cdot 2 + k\\cdot(-1) + (-1)\\cdot 3 = -1 - k = 0$，解得 $k = -1$。'
            }
          ]
        ),

        T('t2-6-2', '2.6.2', '正交向量组和施密特正交化方法',
          '正交向量组天然线性无关；施密特正交化是把任意线性无关向量组改造为标准正交向量组的必考核心算法（第 4 章实对称阵正交对角化的核心引擎！）。',
          [
            '==正交向量组==：由两两正交的==非零向量==构成的向量组；若每个向量还是单位向量，则称为==标准正交向量组（正交规范组）==。',
            '==定理 2.9==：==正交向量组必定线性无关==！（证明：对 $\\sum k_i\\boldsymbol{\\alpha}_i=\\boldsymbol{0}$ 两边与 $\\boldsymbol{\\alpha}_j$ 做内积，立刻得 $k_j\\langle\\boldsymbol{\\alpha}_j,\\boldsymbol{\\alpha}_j\\rangle=0\\implies k_j=0$）。',
            '==施密特（Gram-Schmidt）正交化递推公式==（由线性无关组 $\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s$ 构造等价标准正交组 $\\boldsymbol{\\gamma}_1,\\dots,\\boldsymbol{\\gamma}_s$）：',
            { label: '施密特正交化 + 单位化两步公式', formula: String.raw`$$\begin{aligned} \text{① 正交化：}\quad &\boldsymbol{\beta}_1 = \boldsymbol{\alpha}_1, \\ &\boldsymbol{\beta}_2 = \boldsymbol{\alpha}_2 - \frac{\langle\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1\rangle}{\langle\boldsymbol{\beta}_1,\boldsymbol{\beta}_1\rangle}\boldsymbol{\beta}_1, \\ &\boldsymbol{\beta}_3 = \boldsymbol{\alpha}_3 - \frac{\langle\boldsymbol{\alpha}_3,\boldsymbol{\beta}_1\rangle}{\langle\boldsymbol{\beta}_1,\boldsymbol{\beta}_1\rangle}\boldsymbol{\beta}_1 - \frac{\langle\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2\rangle}{\langle\boldsymbol{\beta}_2,\boldsymbol{\beta}_2\rangle}\boldsymbol{\beta}_2, \quad \cdots \\[6pt] \text{② 单位化：}\quad &\boldsymbol{\gamma}_i = \frac{\boldsymbol{\beta}_i}{\|\boldsymbol{\beta}_i\|} \quad (i=1,2,\dots,s). \end{aligned}$$` }
          ],
          {
            tag: '期末必考大算法',
            title: '施密特正交化“去分母省算力”手算标准流程',
            tip: '手算神技：==每算出一个正交向量 $\\boldsymbol{\\beta}_k$ 如果带分数，可以先整体乘以分母最小公倍数化成整数向量再算下一个 $\\boldsymbol{\\beta}_{k+1}$！== 方向不变故正交性完全不受影响，最后一步再统一单位化，计算量直接减半！',
            steps: [
              '取 ==$\\boldsymbol{\\beta}_1 = \\boldsymbol{\\alpha}_1$==（挑最简、含零最多的排第一更省事！）。',
              '用 $\\boldsymbol{\\alpha}_2$ 减去它在 $\\boldsymbol{\\beta}_1$ 上的投影得 $\\boldsymbol{\\beta}_2 = \\boldsymbol{\\alpha}_2 - \\frac{\\langle\\boldsymbol{\\alpha}_2,\\boldsymbol{\\beta}_1\\rangle}{\\langle\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_1\\rangle}\\boldsymbol{\\beta}_1$；立刻心算验证 $\\langle\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_2\\rangle=0$，若有分数可先乘常数化整！',
              '用 $\\boldsymbol{\\alpha}_3$ 同时减去它在 $\\boldsymbol{\\beta}_1$ 和 $\\boldsymbol{\\beta}_2$ 上的投影得 $\\boldsymbol{\\beta}_3$；立刻验算 $\\langle\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_3\\rangle=\\langle\\boldsymbol{\\beta}_2,\\boldsymbol{\\beta}_3\\rangle=0$！',
              '最后把所有 $\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_s$ 分别除以各自模长 $\\|\\boldsymbol{\\beta}_i\\|$，得到标准正交向量组 $\\boldsymbol{\\gamma}_1,\\dots,\\boldsymbol{\\gamma}_s$。'
            ],
            example: {
              problem: String.raw`用施密特正交化方法将线性无关组 $\boldsymbol{\alpha}_1=(1,1,0)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(1,0,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(0,1,1)^{\mathrm{T}}$ 化为标准正交向量组。`,
              derivation: [
                String.raw`取 $\boldsymbol{\beta}_1 = \boldsymbol{\alpha}_1 = (1,1,0)^{\mathrm{T}}$，算得 $\langle\boldsymbol{\beta}_1,\boldsymbol{\beta}_1\rangle = 2$。`,
                String.raw`求 $\boldsymbol{\beta}_2$：$\langle\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1\rangle = 1$，故 $$\boldsymbol{\beta}_2 = (1,0,1)^{\mathrm{T}} - \frac{1}{2}(1,1,0)^{\mathrm{T}} = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)^{\mathrm{T}}.$$ 【去分母技巧】乘以 $2$ 取同方向整数向量 $\tilde{\boldsymbol{\beta}}_2 = (1,-1,2)^{\mathrm{T}}$（验证 $\langle\boldsymbol{\beta}_1,\tilde{\boldsymbol{\beta}}_2\rangle = 1-1+0=0$，$\langle\tilde{\boldsymbol{\beta}}_2,\tilde{\boldsymbol{\beta}}_2\rangle = 6$）。`,
                String.raw`求 $\boldsymbol{\beta}_3$：算 $\langle\boldsymbol{\alpha}_3,\boldsymbol{\beta}_1\rangle = 1$，$\langle\boldsymbol{\alpha}_3,\tilde{\boldsymbol{\beta}}_2\rangle = 0-1+2 = 1$，故 $$\boldsymbol{\beta}_3 = (0,1,1)^{\mathrm{T}} - \frac{1}{2}(1,1,0)^{\mathrm{T}} - \frac{1}{6}(1,-1,2)^{\mathrm{T}} = \left(-\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right)^{\mathrm{T}}.$$ 乘 $\frac{3}{2}$ 化简得 $\tilde{\boldsymbol{\beta}}_3 = (-1, 1, 1)^{\mathrm{T}}$。`,
                String.raw`统一单位化：$$\boldsymbol{\gamma}_1 = \frac{1}{\sqrt{2}}\begin{pmatrix}1\\1\\0\end{pmatrix},\quad \boldsymbol{\gamma}_2 = \frac{1}{\sqrt{6}}\begin{pmatrix}1\\-1\\2\end{pmatrix},\quad \boldsymbol{\gamma}_3 = \frac{1}{\sqrt{3}}\begin{pmatrix}-1\\1\\1\end{pmatrix}.$$`
              ],
              verify: String.raw`两两内积：$\langle\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_2\rangle=0$、$\langle\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_3\rangle=0$、$\langle\boldsymbol{\gamma}_2,\boldsymbol{\gamma}_3\rangle\propto -1-1+2=0$，模长全为 1，精准无误！`
            }
          },
          [
            ['致命写错公式', '减去的投影里误把 $\\boldsymbol{\\beta}_1$ 写成 $\\boldsymbol{\\alpha}_1$ 或 $\\boldsymbol{\\beta}_2$ 写成 $\\boldsymbol{\\alpha}_2$！', '求 $\\boldsymbol{\\beta}_3$ 时减去的一定是 $\\boldsymbol{\\alpha}_3$ 在==已经正交化好的 $\\boldsymbol{\\beta}_1, \\boldsymbol{\\beta}_2$== 上的投影，千万不能把 $\\boldsymbol{\\beta}_2$ 误写成 $\\boldsymbol{\\alpha}_2$！']
          ],
          [
            {
              q: '关于正交向量组与线性无关向量组的关系，下列说法正确的是？',
              opts: ['线性无关向量组必定是正交向量组', '正交向量组必定是线性无关向量组', '两两正交的向量组（可能含零向量）必定线性无关', '正交向量组的元素个数可以大于维数 $n$'],
              ans: 1,
              exp: '正交向量组定义中已要求全为非零向量，故由定理 2.9 必线性无关（且个数 $\\le n$）；反之线性无关未必正交；含零向量则必线性相关。'
            },
            {
              q: '对 $\\boldsymbol{\\alpha}_1=(1,1,1)^{\\mathrm{T}},\\ \\boldsymbol{\\alpha}_2=(1,0,2)^{\\mathrm{T}}$ 做施密特正交化，取 $\\boldsymbol{\\beta}_1=\\boldsymbol{\\alpha}_1$，则 $\\boldsymbol{\\beta}_2 =$',
              opts: ['$(0,-1,1)^{\\mathrm{T}}$', '$(1,-1,1)^{\\mathrm{T}}$', '$(2,-1,1)^{\\mathrm{T}}$', '$(0,1,-1)^{\\mathrm{T}}$'],
              ans: 0,
              exp: '$\\langle\\boldsymbol{\\alpha}_2,\\boldsymbol{\\beta}_1\\rangle=1+0+2=3$，$\\langle\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_1\\rangle=3$，故 $\\boldsymbol{\\beta}_2=(1,0,2)^{\\mathrm{T}}-\\frac{3}{3}(1,1,1)^{\\mathrm{T}}=(0,-1,1)^{\\mathrm{T}}$！'
            },
            {
              q: '设 $\\boldsymbol{\\gamma}_1, \\boldsymbol{\\gamma}_2, \\boldsymbol{\\gamma}_3$ 是 $\\mathbb{R}^3$ 的一个标准正交基，任意向量 $\\boldsymbol{\\alpha}\\in\\mathbb{R}^3$ 在该基下的坐标分量 $c_i$ 等于？',
              opts: ['$c_i = \\langle\\boldsymbol{\\alpha}, \\boldsymbol{\\gamma}_i\\rangle$', '$c_i = \\|\\boldsymbol{\\alpha}\\| \\cdot \\|\\boldsymbol{\\gamma}_i\\|$', '$c_i = \\frac{1}{\\langle\\boldsymbol{\\alpha}, \\boldsymbol{\\gamma}_i\\rangle}$', '$c_i = \\langle\\boldsymbol{\\gamma}_1,\\boldsymbol{\\gamma}_2\\rangle$'],
              ans: 0,
              exp: '对 $\\boldsymbol{\\alpha}=c_1\\boldsymbol{\\gamma}_1+c_2\\boldsymbol{\\gamma}_2+c_3\\boldsymbol{\\gamma}_3$ 两边与 $\\boldsymbol{\\gamma}_i$ 作内积，由标准正交性直接得 $c_i = \\langle\\boldsymbol{\\alpha}, \\boldsymbol{\\gamma}_i\\rangle$！'
            },
            {
              q: '施密特正交化中，将带分数的 $\\boldsymbol{\\beta}_2=\\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)^{\\mathrm{T}}$ 乘以 $2$ 化整为 $\\tilde{\\boldsymbol{\\beta}}_2=(1,-1,2)^{\\mathrm{T}}$ 再继续算 $\\boldsymbol{\\beta}_3$，对最终单位化结果的影响是？',
              opts: [
                '会改变 $\\boldsymbol{\\beta}_3$ 的方向导致结果错误',
                '投影项中常数因子恰好完全约掉，最终标准正交向量组完全不变',
                '仅能对 $\\boldsymbol{\\beta}_1$ 化整，不能对 $\\boldsymbol{\\beta}_2$ 化整',
                '会使 $\\boldsymbol{\\beta}_1$ 与 $\\tilde{\\boldsymbol{\\beta}}_2$ 不再正交'
              ],
              ans: 1,
              exp: '对正交向量乘正数 $k>0$ 后，投影项 $\\frac{\\langle\\boldsymbol{\\alpha}_3,k\\boldsymbol{\\beta}_2\\rangle}{\\langle k\\boldsymbol{\\beta}_2,k\\boldsymbol{\\beta}_2\\rangle}(k\\boldsymbol{\\beta}_2)$ 中的 $k^2$ 分子分母严格抵消，且单位化后完全不变！'
            }
          ]
        ),

        T('t2-6-3', '2.6.3', '正交矩阵',
          '逆矩阵就等于转置矩阵的“完美”实方阵，几何上代表刚体旋转与镜面反射（严格保持向量长度与夹角不变）。',
          [
            '==定义 2.11（正交矩阵）==：若 $n$ 阶实方阵 $\\boldsymbol{A}$ 满足 ==$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A} = \\boldsymbol{E}$==（等价于 ==$\\boldsymbol{A}^{-1} = \\boldsymbol{A}^{\\mathrm{T}}$== 或 $\\boldsymbol{A}\\boldsymbol{A}^{\\mathrm{T}}=\\boldsymbol{E}$），称 $\\boldsymbol{A}$ 为==正交矩阵==。',
            '==定理 2.10（充要刻画）==：$n$ 阶实方阵 $\\boldsymbol{A}$ 为正交矩阵 $\\iff$ $\\boldsymbol{A}$ 的==列向量组（或行向量组）是 $\\mathbb{R}^n$ 的标准正交基==（即每列模长为 $1$，且不同两列内积为 $0$）。',
            '==性质 2.4（正交矩阵五大核心性质）==：① ==$|\\boldsymbol{A}| = \\pm 1$==（由 $|\\boldsymbol{A}|^2=|\\boldsymbol{A}^{\\mathrm{T}}||\\boldsymbol{A}|=|\\boldsymbol{E}|=1$ 推出）；② 若 $\\boldsymbol{A}$ 正交，则 ==$\\boldsymbol{A}^{\\mathrm{T}}=\\boldsymbol{A}^{-1}$ 也正交==；③ 若 $\\boldsymbol{A},\\boldsymbol{B}$ 均为 $n$ 阶正交阵，则 ==$\\boldsymbol{A}\\boldsymbol{B}$ 也正交==；④ ==保内积、保长度==：$\\langle\\boldsymbol{A}\\boldsymbol{x},\\boldsymbol{A}\\boldsymbol{y}\\rangle = \\langle\\boldsymbol{x},\\boldsymbol{y}\\rangle$，$\\|\\boldsymbol{A}\\boldsymbol{x}\\|=\\|\\boldsymbol{x}\\|$；⑤ 常见典范：平面旋转矩阵 $\\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$。'
          ],
          {
            tag: '判别与补全',
            title: '快速判别正交矩阵 & 补全正交矩阵缺失元素/列向量',
            tip: '用定理 2.10 看列（或行）是否“两两垂直 + 各自长度为 1”，比硬乘 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 快一倍！',
            steps: [
              '**判别正交**：逐列检验各列元素平方和是否都等于 ==$1$==，且不同两列内积是否全等于 ==$0$==。',
              '**含参反求 / 补全未知列**：利用已知列之间正交列方程（$\\langle\\boldsymbol{\\alpha}_i,\\boldsymbol{\\alpha}_j\\rangle=0$），再用各列（或各行）平方和 $=1$ 定出未知数（注意开方时正负号可能对应两种解，若题给 $|\\boldsymbol{A}|=1$ 可唯一锁定符号！）。'
            ],
            example: {
              problem: String.raw`已知 3 阶正交矩阵 $\boldsymbol{A}$ 的前两列分别为 $\boldsymbol{\alpha}_1=\dfrac{1}{3}(1,2,2)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=\dfrac{1}{3}(2,1,-2)^{\mathrm{T}}$，且 $|\boldsymbol{A}|=1$，求第 3 列 $\boldsymbol{\alpha}_3$。`,
              derivation: [
                String.raw`设 $\boldsymbol{\alpha}_3=(x_1,x_2,x_3)^{\mathrm{T}}$，由正交性 $\langle\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3\rangle=0$ 与 $\langle\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\rangle=0$ 列齐次方程组：$$\begin{cases}x_1 + 2x_2 + 2x_3 = 0, \\ 2x_1 + x_2 - 2x_3 = 0.\end{cases}$$`,
                String.raw`两式相加得 $3x_1+3x_2=0\implies x_2=-x_1$；代回第 1 式得 $-x_1+2x_3=0\implies x_3=\frac{1}{2}x_1$。取基础解 $(2,-2,1)^{\mathrm{T}}$，单位化得 $\boldsymbol{\alpha}_3 = \pm\dfrac{1}{3}(2,-2,1)^{\mathrm{T}}$。`,
                String.raw`利用 $|\boldsymbol{A}|=1$ 定符号：先取正号算行列式 $\dfrac{1}{27}\begin{vmatrix}1&2&2\\2&1&-2\\2&-2&1\end{vmatrix}=\dfrac{1}{27}(1(1-4)-2(2+4)+2(-4-2))=\dfrac{-27}{27}=-1$！故必须取负号才使 $|\boldsymbol{A}|=1$，即 $\boldsymbol{\alpha}_3=\dfrac{1}{3}(-2,2,-1)^{\mathrm{T}}$！`
              ],
              verify: String.raw`验证模长 $\frac{4+4+1}{9}=1$，且与前两列内积均为 $0$，行列式严格等于 $+1$！`
            }
          },
          [
            ['常见概念坑', '$|\\boldsymbol{A}|=\\pm 1$ 能否反推 $\\boldsymbol{A}$ 是正交矩阵？', '==绝对不能！== 正交阵必然 $|\\boldsymbol{A}|=\\pm 1$，但反过来极易举反例（例如 $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ 行列式为 $1$，显然不是正交阵）。'],
            ['加法不封闭', '两个正交矩阵之和仍是正交矩阵吗？', '==不一定！== 如 $\\boldsymbol{E}+\\boldsymbol{E}=2\\boldsymbol{E}$ 不是正交阵（正交阵对==乘法、转置、求逆==封闭，但对加法、数乘不封闭！）。']
          ],
          [
            {
              q: '若 $\\boldsymbol{A}$ 是 $n$ 阶正交矩阵且 $|\\boldsymbol{A}|=-1$，则 $|\\boldsymbol{E}+\\boldsymbol{A}| =$',
              opts: ['$0$', '$1$', '$-1$', '$2^n$'],
              ans: 0,
              exp: '经典技巧！$|\\boldsymbol{E}+\\boldsymbol{A}| = |\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{A}| = |\\boldsymbol{A}^{\\mathrm{T}}(\\boldsymbol{A}+\\boldsymbol{E})| = |\\boldsymbol{A}^{\\mathrm{T}}||\\boldsymbol{E}+\\boldsymbol{A}| = -|\\boldsymbol{E}+\\boldsymbol{A}| \\implies |\\boldsymbol{E}+\\boldsymbol{A}|=0$！'
            },
            {
              q: '设 $\\boldsymbol{A}=\\begin{pmatrix}a & \\frac{1}{2} \\\\ b & c\\end{pmatrix}$ 为正交矩阵，则 $a^2$ 等于？',
              opts: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$1$'],
              ans: 2,
              exp: '正交矩阵的每一行也是单位向量，故第 1 行满足 $a^2 + (\\frac{1}{2})^2 = 1 \\implies a^2 = \\frac{3}{4}$！'
            }
          ]
        )
      ])
    ]
  });
})();
