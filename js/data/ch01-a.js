// 第1章 矩阵（上：1.1 ~ 1.5）
// 严格同步陈建龙等《线性代数（第三版）》目录、记号与核心例题
(function () {
  const { S, T } = window.LA_BOOK;

  window.LA_CH1_SECTIONS_A = [
    // ==================== 1.1 矩阵的基本概念 ====================
    S('s1-1', '1.1', '矩阵的基本概念', [
      T('t1-1-1', '1.1.1', '矩阵的概念',
        '由 $m \\times n$ 个数排成的 $m$ 行 $n$ 列数表，是线性代数处理批量线性关系的最基本对象。',
        [
          '==定义 1.1==：由 $m \\times n$ 个数 $a_{ij}\\ (i=1,\\dots,m;\\ j=1,\\dots,n)$ 按一定次序排成 $m$ 行 $n$ 列的数表，称为一个 ==$m$ 行 $n$ 列矩阵==（简称 $m\\times n$ 矩阵），记作 $\\boldsymbol{A} = (a_{ij})_{m\\times n}$ 或 $\\boldsymbol{A}_{m\\times n}$。',
          '$a_{ij}$ 称为第 $i$ 行、第 $j$ 列的元素，$i$ 为==行指标==，$j$ 为==列指标==（永远先说行、后说列）。',
          '元素全为实数的称为==实矩阵==（本书默认实矩阵），含复数的称为复矩阵。行数与列数均为 $n$ 时称为 ==$n$ 阶方阵==，元素 $a_{11}, a_{22}, \\dots, a_{nn}$ 组成==主对角线==。',
          '只有一列的 $m\\times 1$ 矩阵称为==列矩阵（列向量）==，常用 $\\boldsymbol{\\alpha}, \\boldsymbol{\\beta}, \\boldsymbol{\\gamma}$ 表示；只有一行的 $1\\times n$ 矩阵称为==行矩阵（行向量）==，常加逗号记作 $(a_{11}, a_{12}, \\dots, a_{1n})$；$1\\times 1$ 矩阵 $(a_{11})$ 可直接视为一个数 $a_{11}$。'
        ],
        {
          tag: '建模转换',
          title: '从线性关系 / 线性方程组快速构造系数矩阵与增广矩阵',
          tip: '按未知量统一顺序对齐系数，缺项必须补 $0$，切勿遗漏负号。',
          steps: [
            '将方程组或变量关系式按统一顺序（如 $x_1, x_2, \\dots, x_n$）纵向对齐，常数项移到等号右侧。',
            '逐行提取各未知量的系数（缺失项系数填 ==$0$==），组成 $m\\times n$ ==系数矩阵 $\\boldsymbol{A}$==。',
            '把右端常数列 $\\boldsymbol{b}$ 拼在 $\\boldsymbol{A}$ 右侧，即得 $m\\times(n+1)$ ==增广矩阵 $(\\boldsymbol{A},\\boldsymbol{b})$==。'
          ],
          example: {
            problem: String.raw`写出线性方程组 $\begin{cases} 2x_1 - x_3 = 5, \\ -x_1 + 3x_2 + 4x_3 = 0, \\ x_2 - 2x_3 = -1 \end{cases}$ 的系数矩阵 $\boldsymbol{A}$ 与增广矩阵 $(\boldsymbol{A},\boldsymbol{b})$。`,
            derivation: [
              String.raw`补全缺项系数（第 1 式缺 $x_2$，第 3 式缺 $x_1$）：$$\begin{cases} 2x_1 + 0x_2 - 1x_3 = 5, \\ -1x_1 + 3x_2 + 4x_3 = 0, \\ 0x_1 + 1x_2 - 2x_3 = -1. \end{cases}$$`,
              String.raw`提取系数矩阵与增广矩阵：$$\boldsymbol{A} = \begin{pmatrix} 2 & 0 & -1 \\ -1 & 3 & 4 \\ 0 & 1 & -2 \end{pmatrix}, \qquad (\boldsymbol{A},\boldsymbol{b}) = \begin{pmatrix} 2 & 0 & -1 & 5 \\ -1 & 3 & 4 & 0 \\ 0 & 1 & -2 & -1 \end{pmatrix}.$$`
            ],
            verify: String.raw`共有 3 个方程、3 个未知量，故 $\boldsymbol{A}$ 为 $3\times 3$ 方阵，$(\boldsymbol{A},\boldsymbol{b})$ 为 $3\times 4$ 矩阵；主对角元为 $2, 3, -2$。`
          }
        },
        [
          ['核心区别', '矩阵 $\\boldsymbol{A}$ vs 行列式 $|\\boldsymbol{A}|$', '矩阵是一个 ==数表==（任意 $m\\times n$ 形状，用圆括号或方括号）；行列式是一个 ==数值==（仅对方阵定义，用双竖线 $|\\cdot|$）。'],
          ['读写顺序', '行指标 $i$ 与列指标 $j$', '在 $a_{ij}$ 和 $\\boldsymbol{A}_{m\\times n}$ 中，==第一个下标永远是行，第二个下标永远是列==（如 $a_{23}$ 是第 2 行第 3 列）。']
        ],
        [
          {
            q: '矩阵 $\\boldsymbol{A} = \\begin{pmatrix} 1 & -2 & 5 \\\\ 0 & 4 & 7 \\end{pmatrix}$ 中，元素 $a_{21}$ 与 $a_{13}$ 的值分别是？',
            opts: ['$-2$ 和 $7$', '$0$ 和 $5$', '$1$ 和 $7$', '$0$ 和 $4$'],
            ans: 1,
            exp: '$a_{21}$ 是第 2 行第 1 列元素，即 $0$；$a_{13}$ 是第 1 行第 3 列元素，即 $5$。'
          },
          {
            q: '关于矩阵与方阵的下列说法，正确的是？',
            opts: ['任何矩阵都有主对角线', '$1\\times n$ 矩阵是列向量', '只有行数等于列数的方阵才定义主对角线', '矩阵本质上等于一个数值'],
            ans: 2,
            exp: '主对角线是 $n$ 阶方阵元素 $a_{ii}$ 构成的；$1\\times n$ 是行向量；矩阵是数表而非单个数值。'
          }
        ]
      ),

      T('t1-1-2', '1.1.2', '几种特殊矩阵',
        '掌握零矩阵、对角阵、数量阵、单位阵、三角阵，以及线性代数计算中最核心的行阶梯形与行最简形矩阵。',
        [
          {
            table: {
              headers: ['特殊矩阵', '标准记号', '定义与核心特征'],
              rows: [
                ['==零矩阵==', '$\\boldsymbol{O}_{m\\times n}$ 或 $\\boldsymbol{O}$', '所有元素全为 $0$；注意==不同型的零矩阵不相等=='],
                ['==对角矩阵==', '$\\boldsymbol{\\Lambda} = \\mathrm{diag}(a_{11},\\dots,a_{nn})$', '方阵中主对角线以外的元素全为 $0$（主对角元本身可以为 $0$）'],
                ['==数量矩阵==', '$a\\boldsymbol{E}$', '主对角元全为同一个数 $a$ 的对角阵'],
                ['==单位矩阵==', '$\\boldsymbol{E}_n$ 或 $\\boldsymbol{E}$', '主对角元全为 $1$ 的数量矩阵（乘法单位元：$\\boldsymbol{E}_m\\boldsymbol{A}=\\boldsymbol{A}\\boldsymbol{E}_n=\\boldsymbol{A}$）'],
                ['==上（下）三角矩阵==', '$a_{ij}=0\\ (i>j\\text{ 或 }i<j)$', '方阵主对角线下方（上方）元素全为 $0$']
              ]
            }
          },
          '==行阶梯形矩阵==（非方阵也适用）：① 零行（全为 $0$ 的行，若有）全在所有非零行的==下方==；② 各非零行的第一个非零元素（称为==非零首元==）的列指标随行指标增大而==严格增大==。',
          '==行最简形矩阵==：在行阶梯形矩阵基础上，还满足 ① 每个非零行的==非零首元均为 $1$==；② 每个非零首元==所在列的其余元素全为 $0$==。'
        ],
        {
          tag: '判别方法',
          title: '“画阶梯线”快速判别行阶梯形与行最简形矩阵',
          tip: '判断行阶梯形只需画一条“只向下或向右、每下降一行至少右移一格”的阶梯折线；判断行最简形再查每个阶梯角是否为 $1$ 且正上方是否全为 $0$。',
          steps: [
            '从上到下检查：是否所有全零行都排在最底部？若零行夹在非零行上方，直接排除。',
            '圈出每个非零行最左侧的第一个非零数（==非零首元==），记录它们的列号 $j_1, j_2, \\dots, j_r$。',
            '验证是否严格递增 ==$j_1 < j_2 < \\dots < j_r$==：满足即为行阶梯形矩阵。',
            '继续检查每个非零首元是否都等于 ==$1$==，且其正上方所有元素是否全为 ==$0$==：全部满足才是行最简形矩阵。'
          ],
          example: {
            problem: String.raw`判断下面三个矩阵 $\boldsymbol{A}, \boldsymbol{B}, \boldsymbol{C}$ 分别属于行阶梯形还是行最简形：$$\boldsymbol{A}=\begin{pmatrix}1 & 2 & 0 & 1 \\ 0 & 0 & 3 & 5 \\ 0 & 0 & 0 & 0\end{pmatrix},\quad \boldsymbol{B}=\begin{pmatrix}1 & -1 & 0 & 1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0\end{pmatrix},\quad \boldsymbol{C}=\begin{pmatrix}1 & 2 & 0 \\ 0 & 1 & 3 \\ 0 & 0 & 0\end{pmatrix}.$$`,
            derivation: [
              String.raw`对 $\boldsymbol{A}$：零行在底，非零首元为 $a_{11}=1$（第 1 列）、$a_{23}=3$（第 3 列），列指标 $1<3$ 严格递增，故 $\boldsymbol{A}$ 是**行阶梯形**；因 $a_{23}=3\neq 1$，不是行最简形。`,
              String.raw`对 $\boldsymbol{B}$：非零首元为 $b_{11}=1$（第 1 列）、$b_{23}=1$（第 3 列），且第 1 列、第 3 列其余元素全为 $0$（第 2、4 列不受限制），故 $\boldsymbol{B}$ 是**行最简形**。`,
              String.raw`对 $\boldsymbol{C}$：非零首元为 $c_{11}=1$、$c_{22}=1$，是行阶梯形；但第 2 个非零首元 $c_{22}=1$ 的正上方 $c_{12}=2\neq 0$，故 $\boldsymbol{C}$ **只是行阶梯形，不是行最简形**。`
            ],
            verify: String.raw`将 $\boldsymbol{C}$ 做一步 $\mathrm{r}_1 - 2\mathrm{r}_2$ 化为 $\begin{pmatrix}1 & 0 & -6 \\ 0 & 1 & 3 \\ 0 & 0 & 0\end{pmatrix}$ 后即成为行最简形。`
          }
        },
        [
          ['常见误区', '行最简形 vs 单位矩阵', '行最简形==不要求是方阵==，也不要求自由列（不含非零首元的列）为 $0$；仅要求==主元列==（含非零首元的列）满足“首元为 $1$、上下全为 $0$”。'],
          ['唯一性区别', '行阶梯形不唯一 vs 行最简形唯一', '同一矩阵经初等行变换得到的==行阶梯形不唯一==，但==行最简形矩阵是唯一确定的==！']
        ],
        [
          {
            q: '下列矩阵中，属于行最简形矩阵的是？',
            opts: [
              '$\\begin{pmatrix}1 & 2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix}$',
              '$\\begin{pmatrix}1 & 0 & 3 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 0\\end{pmatrix}$',
              '$\\begin{pmatrix}1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 0\\end{pmatrix}$',
              '$\\begin{pmatrix}2 & 0 & 1 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 0\\end{pmatrix}$'
            ],
            ans: 1,
            exp: 'A 中第 2 主元正上方为 $2\\neq 0$；C 中零行未置于最底；D 中第 1 非零首元为 $2\\neq 1$；B 中主元列（第 1、2 列）首元均为 $1$ 且上下全为 $0$，第 3 列是自由列允许任意值，故 B 为行最简形。'
          },
          {
            q: '以下关于对角矩阵与数量矩阵的包含关系，正确的是？',
            opts: ['对角矩阵一定是数量矩阵', '单位矩阵 $\\boldsymbol{E}$ 既是数量矩阵也是对角矩阵和三角矩阵', '对角矩阵的主对角线元素不能出现 $0$', '任意两个零矩阵都相等'],
            ans: 1,
            exp: '单位矩阵 $\\boldsymbol{E}$ 满足对角、数量、上三角、下三角及对称矩阵的全部定义；对角矩阵主对角元允许为 $0$；不同型零矩阵不相等。'
          }
        ]
      )
    ]),

    // ==================== 1.2 矩阵的基本运算 ====================
    S('s1-2', '1.2', '矩阵的基本运算', [
      T('t1-2-1', '1.2.1', '矩阵的线性运算',
        '矩阵加法与数乘合称为矩阵的线性运算，完全按“同型对应位置逐元运算”进行，满足与实数加法类似的 8 条运算律。',
        [
          '==同型矩阵==：行数相等且列数也相等的两个矩阵。两个矩阵相等 $\\boldsymbol{A}=\\boldsymbol{B}$ 当且仅当==同型且对应位置元素全相等==（$a_{ij}=b_{ij}$）。',
          '==矩阵加法==：仅对同型矩阵定义，$\\boldsymbol{A}+\\boldsymbol{B}=(a_{ij}+b_{ij})_{m\\times n}$；减法 $\\boldsymbol{A}-\\boldsymbol{B}=\\boldsymbol{A}+(-\\boldsymbol{B})$。',
          '==数乘运算==：数 $k$ 乘矩阵 $\\boldsymbol{A}$ 等于==用 $k$ 乘遍 $\\boldsymbol{A}$ 的每一个元素==，即 $k\\boldsymbol{A}=(ka_{ij})_{m\\times n}$。',
          '线性运算满足 8 条基本律：加法交换律、加法结合律、零元 $\\boldsymbol{A}+\\boldsymbol{O}=\\boldsymbol{A}$、负元 $\\boldsymbol{A}+(-\\boldsymbol{A})=\\boldsymbol{O}$、$1\\boldsymbol{A}=\\boldsymbol{A}$、$(kl)\\boldsymbol{A}=k(l\\boldsymbol{A})$、$(k+l)\\boldsymbol{A}=k\\boldsymbol{A}+l\\boldsymbol{A}$、$k(\\boldsymbol{A}+\\boldsymbol{B})=k\\boldsymbol{A}+k\\boldsymbol{B}$。'
        ],
        {
          tag: '线性求解',
          title: '先化简、后代入求解线性矩阵方程',
          tip: '解仅含加减与数乘的矩阵方程（如 $3\\boldsymbol{X}-2\\boldsymbol{A}=\\boldsymbol{X}+4\\boldsymbol{B}$），切忌直接把每个矩阵拆开硬算，应先像初中解一元一次方程那样解出 $\\boldsymbol{X}$ 的表达式。',
          steps: [
            '移项合并同类项，把未知矩阵 $\\boldsymbol{X}$ 集中到等号左侧，已知矩阵移到右侧。',
            '两边同乘标量系数的倒数，得到 ==$\\boldsymbol{X} = c_1\\boldsymbol{A} + c_2\\boldsymbol{B}$==。',
            '逐位置代入元素计算结果，并用原方程任选一两个元素快速心算验算。'
          ],
          example: {
            problem: String.raw`已知 $\boldsymbol{A}=\begin{pmatrix}1 & -2 \\ 3 & 0\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}2 & 1 \\ -1 & 4\end{pmatrix}$，求满足 $2(\boldsymbol{X}+\boldsymbol{A}) = 3\boldsymbol{B} - \boldsymbol{X}$ 的矩阵 $\boldsymbol{X}$。`,
            derivation: [
              String.raw`展开并移项合并：$2\boldsymbol{X} + 2\boldsymbol{A} = 3\boldsymbol{B} - \boldsymbol{X} \implies 3\boldsymbol{X} = 3\boldsymbol{B} - 2\boldsymbol{A}$，故 $\boldsymbol{X} = \boldsymbol{B} - \dfrac{2}{3}\boldsymbol{A}$。`,
              String.raw`代入元素逐项计算：$$\boldsymbol{X} = \begin{pmatrix}2 & 1 \\ -1 & 4\end{pmatrix} - \frac{2}{3}\begin{pmatrix}1 & -2 \\ 3 & 0\end{pmatrix} = \begin{pmatrix}2-\frac{2}{3} & 1+\frac{4}{3} \\ -1-2 & 4-0\end{pmatrix} = \begin{pmatrix}\frac{4}{3} & \frac{7}{3} \\ -3 & 4\end{pmatrix}.$$`
            ],
            verify: String.raw`验算左上角元素：左 $=2(\frac{4}{3}+1)=\frac{14}{3}$，右 $=3\times 2 - \frac{4}{3}=\frac{14}{3}$，完全一致。`
          }
        },
        [
          ['易错对比', '矩阵数乘 $k\\boldsymbol{A}$ vs 行列式数乘 $k|\\boldsymbol{A}|$', '矩阵数乘 $k\\boldsymbol{A}$ 是把 $k$ 乘到==所有行、所有元素==；而把 $k$ 乘进 $n$ 阶行列式 $|\\boldsymbol{A}|$ 只乘进==某一行（或某一列）==，故 ==$|k\\boldsymbol{A}| = k^n|\\boldsymbol{A}|$==！']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}, \\boldsymbol{B}$ 为 $3\\times 3$ 矩阵，且 $2\\boldsymbol{A} - \\boldsymbol{X} = 3\\boldsymbol{B} + \\boldsymbol{X}$，则 $\\boldsymbol{X} =$',
            opts: ['$\\boldsymbol{A} - \\frac{3}{2}\\boldsymbol{B}$', '$2\\boldsymbol{A} - 3\\boldsymbol{B}$', '$\\frac{3}{2}\\boldsymbol{B} - \\boldsymbol{A}$', '$\\boldsymbol{A} + \\frac{3}{2}\\boldsymbol{B}$'],
            ans: 0,
            exp: '移项得 $2\\boldsymbol{X} = 2\\boldsymbol{A} - 3\\boldsymbol{B}$，两边同除以 $2$ 即得 $\\boldsymbol{X} = \\boldsymbol{A} - \\frac{3}{2}\\boldsymbol{B}$。'
          },
          {
            q: '若矩阵 $\\boldsymbol{A}$ 为 $2\\times 3$ 矩阵，$\\boldsymbol{B}$ 为 $3\\times 2$ 矩阵，则关于 $\\boldsymbol{A}+\\boldsymbol{B}$，下列说法正确的是？',
            opts: ['结果为 $2\\times 2$ 矩阵', '结果为 $3\\times 3$ 矩阵', '无意义，不同型矩阵不能相加', '需将 $\\boldsymbol{B}$ 自动补零后相加'],
            ans: 2,
            exp: '矩阵加减法要求两个矩阵必须是严格同型矩阵，此处形状不同，无法相加。'
          }
        ]
      ),

      T('t1-2-2', '1.2.2', '矩阵的乘法',
        '矩阵乘法是线性变换复合的代数体现；务必牢记相乘条件、行列点积手算法、三大非数性反常以及高次幂求法。',
        [
          '==相乘前提与结果形状==：设 $\\boldsymbol{A}=(a_{ij})_{m\\times s}$，$\\boldsymbol{B}=(b_{ij})_{s\\times n}$，==左矩阵列数必须等于右矩阵行数==（中间标 $s$ 相同），乘积 $\\boldsymbol{C}=\\boldsymbol{A}\\boldsymbol{B}$ 为 $m\\times n$ 矩阵，第 $(i,j)$ 元为：',
          { label: '矩阵乘法元素公式', formula: String.raw`$$c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{is}b_{sj} = \sum_{k=1}^{s} a_{ik}b_{kj} \quad (\text{左矩阵第 } i \text{ 行与右矩阵第 } j \text{ 列对应相乘再相加})$$` },
          '==三大反常（与实数乘法本质不同）==：① ==不满足交换律==（一般 $\\boldsymbol{A}\\boldsymbol{B}\\neq\\boldsymbol{B}\\boldsymbol{A}$，甚至一方无意义）；② ==有非零零因子==（$\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}$ 不能推出 $\\boldsymbol{A}=\\boldsymbol{O}$ 或 $\\boldsymbol{B}=\\boldsymbol{O}$）；③ ==不满足消去律==（$\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{A}\\boldsymbol{C}$ 且 $\\boldsymbol{A}\\neq\\boldsymbol{O}$ 不能推出 $\\boldsymbol{B}=\\boldsymbol{C}$）。',
          '满足的运算律：==结合律== $(\\boldsymbol{A}\\boldsymbol{B})\\boldsymbol{C}=\\boldsymbol{A}(\\boldsymbol{B}\\boldsymbol{C})$、左右分配律、$k(\\boldsymbol{A}\\boldsymbol{B})=(k\\boldsymbol{A})\\boldsymbol{B}=\\boldsymbol{A}(k\\boldsymbol{B})$、单位元 $\\boldsymbol{E}_m\\boldsymbol{A}=\\boldsymbol{A}\\boldsymbol{E}_n=\\boldsymbol{A}$。',
          '==方阵的幂与多项式==：仅对方阵定义 $\\boldsymbol{A}^0=\\boldsymbol{E}$，$\\boldsymbol{A}^k\\boldsymbol{A}^l=\\boldsymbol{A}^{k+l}$，$(\\boldsymbol{A}^k)^l=\\boldsymbol{A}^{kl}$；但一般 ==$(\\boldsymbol{A}\\boldsymbol{B})^k \\neq \\boldsymbol{A}^k\\boldsymbol{B}^k$==、==$(\\boldsymbol{A}+\\boldsymbol{B})^2 = \\boldsymbol{A}^2+\\boldsymbol{A}\\boldsymbol{B}+\\boldsymbol{B}\\boldsymbol{A}+\\boldsymbol{B}^2$==（仅当 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}$ 可交换时二项式公式与平方差才成立）。',
          '==教材例 1.6 核心结论==：若 $n$ 阶方阵 $\\boldsymbol{A}$ 与==任意== $n$ 阶矩阵均可交换，则 $\\boldsymbol{A}$ 必为==数量矩阵 $a\\boldsymbol{E}$==。'
        ],
        {
          tag: '核心手算法',
          title: '矩阵乘法的“位置对齐 + 逐行扫列”零错手算法',
          tip: '先核对“$(m\\times s)(s\\times n)=m\\times n$”，再固定左矩阵的一行，依次和右矩阵的每一列做内积填满结果的一整行。',
          steps: [
            '写出维度校验：确认左矩阵列数 ==$=$== 右矩阵行数，预先画出 $m\\times n$ 的结果矩阵空框。',
            '左手手指按住左矩阵第 $i$ 行，右手手指依次从左向右滑过右矩阵第 $1, 2, \\dots, n$ 列。',
            '对应元素相乘后累加，填入结果的第 $i$ 行第 $j$ 列；注意先算含 $0$ 最多的行列可大幅减少错误。'
          ],
          example: {
            problem: String.raw`计算 $\boldsymbol{A}\boldsymbol{B}$ 与 $\boldsymbol{B}\boldsymbol{A}$，其中 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & -1 \\ 0 & 3 & 1\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}2 & 0 \\ -1 & 4 \\ 3 & 1\end{pmatrix}$。`,
            derivation: [
              String.raw`核对维度：$\boldsymbol{A}$ 是 $2\times 3$，$\boldsymbol{B}$ 是 $3\times 2$，故 $\boldsymbol{A}\boldsymbol{B}$ 为 $2\times 2$ 矩阵，$\boldsymbol{B}\boldsymbol{A}$ 为 $3\times 3$ 矩阵。`,
              String.raw`计算 $\boldsymbol{A}\boldsymbol{B}$：$$\boldsymbol{A}\boldsymbol{B} = \begin{pmatrix} 1\cdot 2 + 2\cdot(-1) + (-1)\cdot 3 & 1\cdot 0 + 2\cdot 4 + (-1)\cdot 1 \\ 0\cdot 2 + 3\cdot(-1) + 1\cdot 3 & 0\cdot 0 + 3\cdot 4 + 1\cdot 1 \end{pmatrix} = \begin{pmatrix} -3 & 7 \\ 0 & 13 \end{pmatrix}.$$`,
              String.raw`计算 $\boldsymbol{B}\boldsymbol{A}$：$$\boldsymbol{B}\boldsymbol{A} = \begin{pmatrix} 2\cdot 1+0\cdot 0 & 2\cdot 2+0\cdot 3 & 2\cdot(-1)+0\cdot 1 \\ (-1)\cdot 1+4\cdot 0 & (-1)\cdot 2+4\cdot 3 & (-1)\cdot(-1)+4\cdot 1 \\ 3\cdot 1+1\cdot 0 & 3\cdot 2+1\cdot 3 & 3\cdot(-1)+1\cdot 1 \end{pmatrix} = \begin{pmatrix} 2 & 4 & -2 \\ -1 & 10 & 5 \\ 3 & 9 & -2 \end{pmatrix}.$$`
            ],
            verify: String.raw`注意 $\mathrm{tr}(\boldsymbol{A}\boldsymbol{B}) = -3+13 = 10$，而 $\mathrm{tr}(\boldsymbol{B}\boldsymbol{A}) = 2+10+(-2) = 10$，利用恒等式 $\mathrm{tr}(\boldsymbol{A}\boldsymbol{B})=\mathrm{tr}(\boldsymbol{B}\boldsymbol{A})$ 可秒验主对角线计算！`
          }
        },
        [
          ['重要技巧', '同一矩阵的多项式互相可交换', '虽然一般矩阵乘法不可交换，但 $f(\\boldsymbol{A})$ 与 $g(\\boldsymbol{A})$（同一方阵 $\\boldsymbol{A}$ 的任意两个多项式）==永远可交换==，因此可以像普通多项式一样因式分解，如 $\\boldsymbol{A}^2-3\\boldsymbol{A}+2\\boldsymbol{E}=(\\boldsymbol{A}-\\boldsymbol{E})(\\boldsymbol{A}-2\\boldsymbol{E})$！'],
          ['典型陷阱', '误写常数项为纯数字', '在矩阵多项式 $f(\\boldsymbol{A})$ 中，常数项 $c$ 必须写成 ==$c\\boldsymbol{E}$==，绝不能把矩阵和纯数字直接相加（如写成 $\\boldsymbol{A}+1$ 是错误的，必须写 $\\boldsymbol{A}+\\boldsymbol{E}$）。']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}, \\boldsymbol{B}$ 均为 $n$ 阶方阵，下列等式==一定成立==的是？',
            opts: ['$\\boldsymbol{A}\\boldsymbol{B} = \\boldsymbol{B}\\boldsymbol{A}$', '$(\\boldsymbol{A}+\\boldsymbol{B})(\\boldsymbol{A}-\\boldsymbol{B}) = \\boldsymbol{A}^2 - \\boldsymbol{B}^2$', '$(\\boldsymbol{A}+\\boldsymbol{E})(\\boldsymbol{A}-\\boldsymbol{E}) = \\boldsymbol{A}^2 - \\boldsymbol{E}$', '若 $\\boldsymbol{A}^2 = \\boldsymbol{O}$，则 $\\boldsymbol{A} = \\boldsymbol{O}$'],
            ans: 2,
            exp: '单位阵 $\\boldsymbol{E}$ 与任何同阶方阵可交换，故 $(\\boldsymbol{A}+\\boldsymbol{E})(\\boldsymbol{A}-\\boldsymbol{E})=\\boldsymbol{A}^2-\\boldsymbol{A}+\\boldsymbol{A}-\\boldsymbol{E}=\\boldsymbol{A}^2-\\boldsymbol{E}$ 恒成立；A、B 需 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}$；D 反例 $\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$。'
          },
          {
            q: '已知列向量 $\\boldsymbol{\\alpha}=(1,2,3)^{\\mathrm{T}}$，$\\boldsymbol{\\beta}=(2,-1,1)^{\\mathrm{T}}$，记 $\\boldsymbol{A}=\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$，则 $\\boldsymbol{A}^4 =$',
            opts: ['$3\\boldsymbol{A}$', '$27\\boldsymbol{A}$', '$81\\boldsymbol{A}$', '$9\\boldsymbol{A}$'],
            ans: 1,
            exp: '先算标量 $\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha} = 2\\cdot 1 + (-1)\\cdot 2 + 1\\cdot 3 = 3$。利用结合律 $\\boldsymbol{A}^4 = (\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha})^3 \\boldsymbol{A} = 3^3\\boldsymbol{A} = 27\\boldsymbol{A}$。'
          }
        ],
        [
          {
            tag: '高频秒杀',
            title: '求高次幂法①：秩 1 矩阵分解法 $\\boldsymbol{A}=\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$',
            tip: '只要矩阵各行（或各列）成比例，就能拆成“列向量 × 行向量”，利用乘法结合律秒出任意高次幂 ==$\\boldsymbol{A}^n = (\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha})^{n-1}\\boldsymbol{A}$==！',
            steps: [
              '观察矩阵各行是否成比例，将其写成一列乘一行的形式 ==$\\boldsymbol{A} = \\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$==。',
              '计算内积标量 ==$k = \\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha} = \\mathrm{tr}(\\boldsymbol{A})$==（恰好等于 $\\boldsymbol{A}$ 的迹！）。',
              '利用结合律 $\\boldsymbol{A}^n = \\boldsymbol{\\alpha}(\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha})\\cdots(\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha})\\boldsymbol{\\beta}^{\\mathrm{T}} = k^{n-1}\\boldsymbol{A}$ 直接写答案。'
            ],
            example: {
              problem: String.raw`求 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & 3 \\ 2 & 4 & 6 \\ -1 & -2 & -3\end{pmatrix}$ 的 $n$ 次幂 $\boldsymbol{A}^n\ (n\ge 1)$。`,
              derivation: [
                String.raw`各行均是 $(1,2,3)$ 的倍数，分解为 $\boldsymbol{A} = \begin{pmatrix}1 \\ 2 \\ -1\end{pmatrix}\begin{pmatrix}1 & 2 & 3\end{pmatrix} = \boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}$。`,
                String.raw`计算中间标量 $k = \boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha} = 1\cdot 1 + 2\cdot 2 + 3\cdot(-1) = 2$。`,
                String.raw`套用结合律：$$\boldsymbol{A}^n = (\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})^{n-1}\boldsymbol{A} = 2^{n-1}\begin{pmatrix}1 & 2 & 3 \\ 2 & 4 & 6 \\ -1 & -2 & -3\end{pmatrix}.$$`
              ],
              verify: String.raw`当 $n=1$ 时 $2^0\boldsymbol{A}=\boldsymbol{A}$；且 $\mathrm{tr}(\boldsymbol{A})=1+4-3=2=k$，完全吻合。`
            }
          },
          {
            tag: '高频秒杀',
            title: '求高次幂法②：拆分为 $\\lambda\\boldsymbol{E}+\\boldsymbol{B}$（幂零矩阵）+ 二项式展开',
            tip: '遇到主对角元全相同的上（下）三角阵或若尔当块，立刻拆成 ==$\\boldsymbol{A} = \\lambda\\boldsymbol{E} + \\boldsymbol{B}$==，因为 $\\lambda\\boldsymbol{E}$ 与 $\\boldsymbol{B}$ 可交换且 $\\boldsymbol{B}^k=\\boldsymbol{O}$ 会迅速截断！',
            steps: [
              '提取共同主对角元 $\\lambda$，令 $\\boldsymbol{B} = \\boldsymbol{A} - \\lambda\\boldsymbol{E}$，则 $\\boldsymbol{A} = \\lambda\\boldsymbol{E} + \\boldsymbol{B}$ 且 $\\lambda\\boldsymbol{E}$ 与 $\\boldsymbol{B}$ 可交换。',
              '依次计算 $\\boldsymbol{B}^2, \\boldsymbol{B}^3, \\dots$ 直到出现 ==$\\boldsymbol{B}^m = \\boldsymbol{O}$==（对 $3$ 阶严格上三角阵必有 $\\boldsymbol{B}^3=\\boldsymbol{O}$）。',
              '用牛顿二项式定理展开 ==$\\boldsymbol{A}^n = \\lambda^n\\boldsymbol{E} + n\\lambda^{n-1}\\boldsymbol{B} + \\frac{n(n-1)}{2}\\lambda^{n-2}\\boldsymbol{B}^2 + \\cdots$==，仅保留非零项即可！'
            ],
            example: {
              problem: String.raw`求 $\boldsymbol{A}=\begin{pmatrix}2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2\end{pmatrix}$ 的 $n$ 次幂 $\boldsymbol{A}^n\ (n\ge 2)$。`,
              derivation: [
                String.raw`拆分为 $\boldsymbol{A} = 2\boldsymbol{E} + \boldsymbol{B}$，其中 $\boldsymbol{B} = \begin{pmatrix}0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0\end{pmatrix}$。`,
                String.raw`计算 $\boldsymbol{B}$ 的幂次：$$\boldsymbol{B}^2 = \begin{pmatrix}0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0\end{pmatrix},\qquad \boldsymbol{B}^3 = \boldsymbol{O}\ (\text{从而 } k\ge 3 \text{ 时 } \boldsymbol{B}^k=\boldsymbol{O}).$$`,
                String.raw`因 $2\boldsymbol{E}$ 与 $\boldsymbol{B}$ 可交换，由二项式展开：$$\boldsymbol{A}^n = (2\boldsymbol{E}+\boldsymbol{B})^n = 2^n\boldsymbol{E} + n 2^{n-1}\boldsymbol{B} + \frac{n(n-1)}{2}2^{n-2}\boldsymbol{B}^2 = \begin{pmatrix}2^n & n2^{n-1} & n(n-1)2^{n-3} \\ 0 & 2^n & n2^{n-1} \\ 0 & 0 & 2^n\end{pmatrix}.$$`
              ],
              verify: String.raw`代入 $n=2$ 得 $\begin{pmatrix}4 & 4 & 1 \\ 0 & 4 & 4 \\ 0 & 0 & 4\end{pmatrix}$，与直接算 $\boldsymbol{A}^2$ 完全相同。`
            }
          }
        ]
      ),

      T('t1-2-3', '1.2.3', '矩阵的转置',
        '行列互换得到转置矩阵 $\\boldsymbol{A}^{\\mathrm{T}}$；转置的“穿脱原则”及对称/反对称矩阵是贯通全书（尤其内积与二次型）的基础工具。',
        [
          '==定义 1.5==：将 $m\\times n$ 矩阵 $\\boldsymbol{A}=(a_{ij})$ 的行换成同序数的列，得到 $n\\times m$ 矩阵称为 $\\boldsymbol{A}$ 的==转置矩阵==，记作 ==$\\boldsymbol{A}^{\\mathrm{T}}$==（即 $b_{ij}=a_{ji}$）。',
          '==性质 1.4（转置四大运算律）==：① $({\\boldsymbol{A}}^{\\mathrm{T}})^{\\mathrm{T}}=\\boldsymbol{A}$；② $(\\boldsymbol{A}+\\boldsymbol{B})^{\\mathrm{T}}=\\boldsymbol{A}^{\\mathrm{T}}+\\boldsymbol{B}^{\\mathrm{T}}$；③ $(k\\boldsymbol{A})^{\\mathrm{T}}=k\\boldsymbol{A}^{\\mathrm{T}}$；④ ==穿脱原则 $(\\boldsymbol{A}\\boldsymbol{B})^{\\mathrm{T}}=\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{A}^{\\mathrm{T}}$==（推广：$(\\boldsymbol{A}_1\\boldsymbol{A}_2\\cdots\\boldsymbol{A}_s)^{\\mathrm{T}}=\\boldsymbol{A}_s^{\\mathrm{T}}\\cdots\\boldsymbol{A}_2^{\\mathrm{T}}\\boldsymbol{A}_1^{\\mathrm{T}}$）。',
          '==对称矩阵==：满足 ==$\\boldsymbol{A}^{\\mathrm{T}}=\\boldsymbol{A}$== 的方阵（元素关于主对角线对称 $a_{ij}=a_{ji}$）。',
          '==反对称矩阵==：满足 ==$\\boldsymbol{A}^{\\mathrm{T}}=-\\boldsymbol{A}$== 的方阵（$a_{ij}=-a_{ji}$，特别地==主对角线元素必全为 $0$==）。',
          '常用构造性质：对任意矩阵 $\\boldsymbol{A}$，==$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 和 $\\boldsymbol{A}\\boldsymbol{A}^{\\mathrm{T}}$ 必为对称矩阵==；任意方阵 $\\boldsymbol{A}$ 都可唯一拆成对称阵与反对称阵之和：==$\\boldsymbol{A} = \\frac{1}{2}(\\boldsymbol{A}+\\boldsymbol{A}^{\\mathrm{T}}) + \\frac{1}{2}(\\boldsymbol{A}-\\boldsymbol{A}^{\\mathrm{T}})$==。'
        ],
        {
          tag: '代数证明与分解',
          title: '利用转置判定对称性与做对称/反对称分解',
          tip: '证明某个复杂矩阵 $\\boldsymbol{M}$ 是对称（或反对称）矩阵，唯一标准动作就是直接计算 $\\boldsymbol{M}^{\\mathrm{T}}$ 并套用“穿脱原则”看结果是否等于 $\\boldsymbol{M}$（或 $-\\boldsymbol{M}$）。',
          steps: [
            '写出目标矩阵的整体转置 $\\boldsymbol{M}^{\\mathrm{T}}$。',
            '先对加减号分配转置，再对乘积项按==反向顺序逐项转置==（穿脱原则）。',
            '代入已知条件（如 $\\boldsymbol{A}^{\\mathrm{T}}=\\boldsymbol{A}$ 或 $\\boldsymbol{B}^{\\mathrm{T}}=-\\boldsymbol{B}$）化简，并与原式 $\\boldsymbol{M}$ 对比。'
          ],
          example: {
            problem: String.raw`设 $\boldsymbol{A}, \boldsymbol{B}$ 均为 $n$ 阶对称矩阵，证明：$\boldsymbol{A}\boldsymbol{B}$ 是对称矩阵的充要条件是 $\boldsymbol{A}\boldsymbol{B} = \boldsymbol{B}\boldsymbol{A}$；并将 $\boldsymbol{M}=\begin{pmatrix}2 & 5 \\ -1 & 4\end{pmatrix}$ 分解为对称阵与反对称阵之和。`,
            derivation: [
              String.raw`计算 $(\boldsymbol{A}\boldsymbol{B})^{\mathrm{T}}$：由穿脱原则及 $\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A},\ \boldsymbol{B}^{\mathrm{T}}=\boldsymbol{B}$，得 $$(\boldsymbol{A}\boldsymbol{B})^{\mathrm{T}} = \boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}} = \boldsymbol{B}\boldsymbol{A}.$$`,
              String.raw`故 $\boldsymbol{A}\boldsymbol{B}$ 对称 $\iff (\boldsymbol{A}\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{A}\boldsymbol{B} \iff \boldsymbol{B}\boldsymbol{A}=\boldsymbol{A}\boldsymbol{B}$，证毕！`,
              String.raw`对 $\boldsymbol{M}$ 做唯一分解：$$\boldsymbol{S} = \frac{1}{2}(\boldsymbol{M}+\boldsymbol{M}^{\mathrm{T}}) = \begin{pmatrix}2 & 2 \\ 2 & 4\end{pmatrix},\qquad \boldsymbol{K} = \frac{1}{2}(\boldsymbol{M}-\boldsymbol{M}^{\mathrm{T}}) = \begin{pmatrix}0 & 3 \\ -3 & 0\end{pmatrix}.$$`
            ],
            verify: String.raw`检查 $\boldsymbol{S}^{\mathrm{T}}=\boldsymbol{S}$，$\boldsymbol{K}^{\mathrm{T}}=-\boldsymbol{K}$，且 $\boldsymbol{S}+\boldsymbol{K}=\begin{pmatrix}2 & 5 \\ -1 & 4\end{pmatrix}=\boldsymbol{M}$。`
          }
        },
        [
          ['高频陷阱', '两个对称矩阵的乘积一定对称吗？', '==不一定！== 同阶对称矩阵 $\\boldsymbol{A},\\boldsymbol{B}$ 的和、差、数乘、幂次 $\\boldsymbol{A}^k$ 仍对称，但乘积 $\\boldsymbol{A}\\boldsymbol{B}$ 对称当且仅当 ==$\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}$==；不过 $\\boldsymbol{A}\\boldsymbol{B}+\\boldsymbol{B}\\boldsymbol{A}$ 和 $\\boldsymbol{A}\\boldsymbol{B}\\boldsymbol{A}$ 永远是对称阵！'],
          ['重要特例', '奇数阶反对称矩阵的行列式', '若 $\\boldsymbol{A}^{\\mathrm{T}}=-\\boldsymbol{A}$ 且阶数 $n$ 为==奇数==，则 $|\\boldsymbol{A}|=|\\boldsymbol{A}^{\\mathrm{T}}|=|-\\boldsymbol{A}|=(-1)^n|\\boldsymbol{A}|=-|\\boldsymbol{A}| \\implies$ ==$|\\boldsymbol{A}|=0$==（必不可逆！）。']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}$ 为 $n$ 阶对称矩阵，$\\boldsymbol{B}$ 为 $n$ 阶反对称矩阵，则下列矩阵中==必定是反对称矩阵==的是？',
            opts: ['$\\boldsymbol{A}\\boldsymbol{B}$', '$\\boldsymbol{A}\\boldsymbol{B} + \\boldsymbol{B}\\boldsymbol{A}$', '$\\boldsymbol{A}\\boldsymbol{B} - \\boldsymbol{B}\\boldsymbol{A}$', '$\\boldsymbol{B}^2$'],
            ans: 1,
            exp: '计算转置：$(\\boldsymbol{A}\\boldsymbol{B}+\\boldsymbol{B}\\boldsymbol{A})^{\\mathrm{T}}=\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{A}^{\\mathrm{T}}+\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{B}^{\\mathrm{T}}=(-\\boldsymbol{B})\\boldsymbol{A}+\\boldsymbol{A}(-\\boldsymbol{B})=-(\\boldsymbol{A}\\boldsymbol{B}+\\boldsymbol{B}\\boldsymbol{A})$，故为反对称阵；而 $\\boldsymbol{A}\\boldsymbol{B}-\\boldsymbol{B}\\boldsymbol{A}$ 与 $\\boldsymbol{B}^2$ 都是对称阵。'
          },
          {
            q: '若 $\\boldsymbol{A}$ 为 $m\\times n$ 实矩阵且满足 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}=\\boldsymbol{O}$，则可以断定？',
            opts: ['$\\boldsymbol{A}$ 必为方阵', '$\\boldsymbol{A}=\\boldsymbol{O}$', '$\\boldsymbol{A}$ 只需主对角线为 $0$', '无法确定 $\\boldsymbol{A}$ 是否为零矩阵'],
            ans: 1,
            exp: '$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 的第 $j$ 个主对角元为 $\\sum_{i=1}^m a_{ij}^2$，所有元素平方和为 $0$ 推出每个实元素 $a_{ij}=0$，故必有 $\\boldsymbol{A}=\\boldsymbol{O}$。'
          }
        ]
      )
    ]),

    // ==================== 1.3 分块矩阵 ====================
    S('s1-3', '1.3', '分块矩阵', [
      T('t1-3-1', '1.3.1', '基本概念',
        '用横线和纵线把大矩阵切割为若干“小矩阵（子块）”，化大为小、凸显零块与单位块结构，是处理高阶矩阵与理论证明的利器。',
        [
          '用若干条贯通整行的横线与贯通整列的纵线，将矩阵 $\\boldsymbol{A}$ 划分为 $s\\times t$ 个子矩阵 $\\boldsymbol{A}_{kl}$，记作 ==$\\boldsymbol{A}=(\\boldsymbol{A}_{kl})_{s\\times t}$==，称为==分块矩阵==。',
          '分块的规则约束：横线必须==贯通整个矩阵==（同一大行中的子块行数必须相同），纵线也必须==贯通整个矩阵==（同一大列中的子块列数必须相同）。',
          '分块方式不是唯一的，应根据矩阵中 ==$\\boldsymbol{O}$ 块、$\\boldsymbol{E}$ 块、数量块与对角块== 的分布灵活设计。'
        ],
        {
          tag: '分块策略',
          title: '观察结构“切出 $\\boldsymbol{E}$ 与 $\\boldsymbol{O}$”的标准分块法',
          tip: '看到高阶矩阵里聚集着大片 $0$ 或单位块时，优先沿着零块/单位块的边界画横线和纵线。',
          steps: [
            '扫描矩阵寻找连续的零子块 $\\boldsymbol{O}$、单位子块 $\\boldsymbol{E}$ 或独立方阵块。',
            '沿这些块的边界画出贯通的横线与纵线，核对每个子块的行列尺寸（如 $2\\times 2$、$2\\times 1$）。',
            '用符号 $\\boldsymbol{E}_r, \\boldsymbol{O}, \\boldsymbol{A}_{12}$ 等重写出紧凑的分块表达式。'
          ],
          example: {
            problem: String.raw`对 4 阶矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & 0 & 2 & -1 \\ 0 & 1 & 3 & 4 \\ 0 & 0 & 5 & 0 \\ 0 & 0 & 0 & 5\end{pmatrix}$ 进行最简分块表示。`,
            derivation: [
              String.raw`观察到左上角是 $\boldsymbol{E}_2$，左下角是 $\boldsymbol{O}_{2\times 2}$，右下角是数量阵 $5\boldsymbol{E}_2$，故在 2、3 行间与 2、3 列间各画一条线。`,
              String.raw`写成分块上三角矩阵：$$\boldsymbol{A} = \begin{pmatrix}\boldsymbol{E}_2 & \boldsymbol{B} \\ \boldsymbol{O} & 5\boldsymbol{E}_2\end{pmatrix},\quad \text{其中 }\boldsymbol{B}=\begin{pmatrix}2 & -1 \\ 3 & 4\end{pmatrix}.$$`
            ],
            verify: String.raw`如此分块后，无论计算 $\boldsymbol{A}^2$、$|\boldsymbol{A}|=5^2=25$ 还是 $\boldsymbol{A}^{-1}$，都可直接用 $2\times 2$ 分块公式秒算！`
          }
        },
        [
          ['结构提醒', '分块线必须贯通', '不能出现“T 字形”半截分割线，否则子块无法按统一行/列指标写成 $(\\boldsymbol{A}_{kl})_{s\\times t}$。']
        ],
        [
          {
            q: '若将 $5\\times 6$ 矩阵用 2 条横线和 1 条纵线分块，一共可划分出多少个子块？',
            opts: ['$3$ 个', '$4$ 个', '$6$ 个', '$8$ 个'],
            ans: 2,
            exp: '2 条贯通横线将行分为 3 大行，1 条贯通纵线将列分为 2 大列，共 $3\\times 2 = 6$ 个子块。'
          },
          {
            q: '分块矩阵 $\\begin{pmatrix}\\boldsymbol{A}_{11} & \\boldsymbol{A}_{12} \\\\ \\boldsymbol{A}_{21} & \\boldsymbol{A}_{22}\\end{pmatrix}$ 中，若 $\\boldsymbol{A}_{11}$ 为 $2\\times 3$ 矩阵，$\\boldsymbol{A}_{22}$ 为 $4\\times 1$ 矩阵，则 $\\boldsymbol{A}_{12}$ 的形状必为？',
            opts: ['$2\\times 1$', '$3\\times 4$', '$4\\times 3$', '$2\\times 4$'],
            ans: 0,
            exp: '$\\boldsymbol{A}_{12}$ 与 $\\boldsymbol{A}_{11}$ 同大行（行数 $=2$），与 $\\boldsymbol{A}_{22}$ 同大列（列数 $=1$），故必为 $2\\times 1$。'
          }
        ]
      ),

      T('t1-3-2', '1.3.2', '常用的分块矩阵',
        '按列分块、按行分块和分块对角矩阵是全书三大核心分块形式，是将矩阵运算与向量组、线性方程组打通的桥梁。',
        [
          '==按列分块==：$\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2, \\dots, \\boldsymbol{\\alpha}_n)$，其中 $\\boldsymbol{\\alpha}_j$ 为 $\\boldsymbol{A}$ 的第 $j$ 个列向量。关键提取公式：==$\\boldsymbol{A}\\boldsymbol{e}_j = \\boldsymbol{\\alpha}_j$==（右乘基本单位列向量取第 $j$ 列）。',
          '==按行分块==：$\\boldsymbol{B}=\\begin{pmatrix}\\boldsymbol{\\beta}_1 \\\\ \\vdots \\\\ \\boldsymbol{\\beta}_m\\end{pmatrix}$，其中 $\\boldsymbol{\\beta}_i$ 为 $\\boldsymbol{B}$ 的第 $i$ 个行向量。关键提取公式：==$\\boldsymbol{e}_i^{\\mathrm{T}}\\boldsymbol{B} = \\boldsymbol{\\beta}_i$==（左乘基本单位行向量取第 $i$ 行）。',
          '==分块对角矩阵（准对角阵）==：$\\boldsymbol{A}=\\mathrm{diag}(\\boldsymbol{A}_{11}, \\boldsymbol{A}_{22}, \\dots, \\boldsymbol{A}_{ss})$，其中主对角线上的每个子块 $\\boldsymbol{A}_{ii}$ 都是==方阵==（阶数可互不相同），其余子块全为 $\\boldsymbol{O}$。',
          '分块对角阵三大极简性质（同分块尺寸）：① 幂次 ==$\\boldsymbol{A}^k = \\mathrm{diag}(\\boldsymbol{A}_{11}^k, \\dots, \\boldsymbol{A}_{ss}^k)$==；② 行列式 ==$|\\boldsymbol{A}| = |\\boldsymbol{A}_{11}|\\cdots|\\boldsymbol{A}_{ss}|$==；③ 可逆 $\\iff$ 各对角块均可逆，且 ==$\\boldsymbol{A}^{-1}=\\mathrm{diag}(\\boldsymbol{A}_{11}^{-1}, \\dots, \\boldsymbol{A}_{ss}^{-1})$==。'
        ],
        {
          tag: '视角转换',
          title: '用按列/按行分块写出矩阵乘法的线性组合形式',
          tip: '“左乘列向量得列的线性组合，右乘行向量得行的线性组合”——这是理解第 2 章向量组与第 3 章线性方程组的底层钥匙！',
          steps: [
            '对 $\\boldsymbol{A}\\boldsymbol{x}$：将 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_n)$ 按列分块，展开为 ==$\\boldsymbol{A}\\boldsymbol{x} = x_1\\boldsymbol{\\alpha}_1 + x_2\\boldsymbol{\\alpha}_2 + \\cdots + x_n\\boldsymbol{\\alpha}_n$==。',
            '对 $\\boldsymbol{A}\\boldsymbol{B}$ 按右阵 $\\boldsymbol{B}=(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_t)$ 列分块：==$\\boldsymbol{A}\\boldsymbol{B} = (\\boldsymbol{A}\\boldsymbol{\\beta}_1, \\dots, \\boldsymbol{A}\\boldsymbol{\\beta}_t)$==（$\\boldsymbol{A}\\boldsymbol{B}$ 的第 $j$ 列就是 $\\boldsymbol{A}$ 的各列以 $\\boldsymbol{B}$ 第 $j$ 列为系数的线性组合）。',
            '对 $\\boldsymbol{A}\\boldsymbol{B}$ 按左阵 $\\boldsymbol{A}$ 行分块：==$\\boldsymbol{A}\\boldsymbol{B} = \\begin{pmatrix}\\boldsymbol{\\gamma}_1\\boldsymbol{B} \\\\ \\vdots \\\\ \\boldsymbol{\\gamma}_s\\boldsymbol{B}\\end{pmatrix}$==（$\\boldsymbol{A}\\boldsymbol{B}$ 的第 $i$ 行就是 $\\boldsymbol{B}$ 的各行以 $\\boldsymbol{A}$ 第 $i$ 行为系数的线性组合）。'
          ],
          example: {
            problem: String.raw`已知 3 阶矩阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}\begin{pmatrix}1 \\ 0 \\ 0\end{pmatrix}=\begin{pmatrix}2 \\ -1 \\ 3\end{pmatrix}$，$\boldsymbol{A}\begin{pmatrix}0 \\ 1 \\ 0\end{pmatrix}=\begin{pmatrix}0 \\ 4 \\ 1\end{pmatrix}$，$\boldsymbol{A}\begin{pmatrix}0 \\ 0 \\ 1\end{pmatrix}=\begin{pmatrix}-2 \\ 5 \\ 0\end{pmatrix}$，直接写出 $\boldsymbol{A}$ 以及 $\boldsymbol{A}\begin{pmatrix}1 \\ 2 \\ -1\end{pmatrix}$。`,
            derivation: [
              String.raw`由 $\boldsymbol{A}\boldsymbol{e}_j = \boldsymbol{\alpha}_j$，三个等式右侧正是 $\boldsymbol{A}$ 的第 1、2、3 列，直接拼出：$$\boldsymbol{A} = \begin{pmatrix}2 & 0 & -2 \\ -1 & 4 & 5 \\ 3 & 1 & 0\end{pmatrix}.$$`,
              String.raw`利用按列线性组合视角：$$\boldsymbol{A}\begin{pmatrix}1 \\ 2 \\ -1\end{pmatrix} = 1\cdot\begin{pmatrix}2 \\ -1 \\ 3\end{pmatrix} + 2\cdot\begin{pmatrix}0 \\ 4 \\ 1\end{pmatrix} - 1\cdot\begin{pmatrix}-2 \\ 5 \\ 0\end{pmatrix} = \begin{pmatrix}4 \\ 2 \\ 5\end{pmatrix}.$$`
            ],
            verify: String.raw`按常规乘法验算：第 1 行 $2+0+2=4$，第 2 行 $-1+8-5=2$，第 3 行 $3+2+0=5$，完全一致。`
          }
        },
        [
          ['关键区别', '分块对角阵 vs 对角阵', '分块对角阵中对角块 $\\boldsymbol{A}_{ii}$ ==只需是方阵==（可以是满阵、阶数也可不同）；对角阵是每个块均为 $1\\times 1$ 的特例。']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}=\\mathrm{diag}(\\boldsymbol{A}_1, \\boldsymbol{A}_2)$，其中 $\\boldsymbol{A}_1=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$，$\\boldsymbol{A}_2=(3)$，则 $\\boldsymbol{A}^3 =$',
            opts: [
              '$\\mathrm{diag}\\left(\\begin{pmatrix}1&6\\\\0&1\\end{pmatrix},\\ (27)\\right)$',
              '$\\mathrm{diag}\\left(\\begin{pmatrix}1&8\\\\0&1\\end{pmatrix},\\ (9)\\right)$',
              '$\\mathrm{diag}\\left(\\begin{pmatrix}1&6\\\\0&1\\end{pmatrix},\\ (9)\\right)$',
              '$\\mathrm{diag}\\left(\\begin{pmatrix}3&6\\\\0&3\\end{pmatrix},\\ (27)\\right)$'
            ],
            ans: 0,
            exp: '分块对角阵的幂等于各对角块分别取幂：$\\boldsymbol{A}_1^3=\\begin{pmatrix}1&6\\\\0&1\\end{pmatrix}$，$\\boldsymbol{A}_2^3=(3^3)=(27)$。'
          },
          {
            q: '若矩阵 $\\boldsymbol{A},\\boldsymbol{B}$ 满足 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{C}$，把 $\\boldsymbol{B}$ 按列分块为 $(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_t)$，则 $\\boldsymbol{C}$ 的第 $j$ 列向量等于？',
            opts: ['$\\boldsymbol{A}\\boldsymbol{\\beta}_j$', '$\\boldsymbol{\\beta}_j\\boldsymbol{A}$', '$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{\\beta}_j$', '仅依赖 $\\boldsymbol{A}$ 的第 $j$ 列'],
            ans: 0,
            exp: '由按列分块乘法法则 $\\boldsymbol{A}(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_t)=(\\boldsymbol{A}\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{A}\\boldsymbol{\\beta}_t)$，第 $j$ 列正是 $\\boldsymbol{A}\\boldsymbol{\\beta}_j$。'
          }
        ]
      ),

      T('t1-3-3', '1.3.3', '基本运算',
        '分块矩阵的加减、数乘、乘法和转置均把子块视作“元素”形式运算，但务必严守乘法分块匹配规则与转置的双重转置规则。',
        [
          '==分块加法与数乘==：$\\boldsymbol{A},\\boldsymbol{B}$ 同型且==分块方式完全相同==时，对应子块相加 $(\\boldsymbol{A}_{kl}+\\boldsymbol{B}_{kl})$；数乘 $\\lambda\\boldsymbol{A}=(\\lambda\\boldsymbol{A}_{kl})$。',
          '==分块乘法（最易错条件）==：设 $\\boldsymbol{A}=(\\boldsymbol{A}_{ij})_{r\\times s}$，$\\boldsymbol{B}=(\\boldsymbol{B}_{jk})_{s\\times t}$，要求 ==$\\boldsymbol{A}$ 的列分法必须与 $\\boldsymbol{B}$ 的行分法完全一致==（使每个 $\\boldsymbol{A}_{ij}\\boldsymbol{B}_{jk}$ 均可乘且同型），则 $\\boldsymbol{A}\\boldsymbol{B}=(\\boldsymbol{C}_{ik})_{r\\times t}$，其中 ==$\\boldsymbol{C}_{ik}=\\sum_{j=1}^{s}\\boldsymbol{A}_{ij}\\boldsymbol{B}_{jk}$==。',
          '==分块转置（双重转置！）==：若 $\\boldsymbol{A}=(\\boldsymbol{A}_{ij})_{s\\times t}$，则 ==$\\boldsymbol{A}^{\\mathrm{T}} = (\\boldsymbol{A}_{ji}^{\\mathrm{T}})_{t\\times s}$== —— 不仅要把子块的==位置行列互换==，而且==每个子块内部也必须各自转置==！'
        ],
        {
          tag: '分块手算',
          title: '利用 $2\\times 2$ 分块乘法快速计算含零/单位块的高阶乘积',
          tip: '把 4 阶乘法化为 4 次极简 2 阶运算（碰到 $\\boldsymbol{O}$ 块直接消去、碰到 $\\boldsymbol{E}$ 块直接照抄），速度翻倍且不易出错！',
          steps: [
            '检查 $\\boldsymbol{A}$ 的列分法（如 $2+2$）与 $\\boldsymbol{B}$ 的行分法（必须也是 $2+2$）完全匹配。',
            '先按符号写出 4 个乘积子块公式（如 $\\boldsymbol{E}\\boldsymbol{B}_{11}+\\boldsymbol{A}_{12}\\boldsymbol{O}=\\boldsymbol{B}_{11}$），能化简的先约掉。',
            '只计算真正非平凡的 $2\\times 2$ 小乘法，最后拼回完整的 $4\\times 4$ 矩阵。'
          ],
          example: {
            problem: String.raw`用分块法计算乘积 $\boldsymbol{A}\boldsymbol{B}$，其中 $\boldsymbol{A}=\begin{pmatrix}1 & 0 & 1 & 2 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 0 & 2 & -1 \\ 0 & 1 & -1 & 3\end{pmatrix}$。`,
            derivation: [
              String.raw`均按 $2+2$ 分块：$\boldsymbol{A}=\begin{pmatrix}\boldsymbol{E}_2 & \boldsymbol{P} \\ \boldsymbol{O} & 2\boldsymbol{E}_2\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}\boldsymbol{B}_{11} & \boldsymbol{B}_{12} \\ \boldsymbol{B}_{21} & \boldsymbol{B}_{22}\end{pmatrix}$，其中 $\boldsymbol{P}=\begin{pmatrix}1&2\\-1&1\end{pmatrix}$。`,
              String.raw`先按符号展开分块乘法：$$\boldsymbol{A}\boldsymbol{B} = \begin{pmatrix}\boldsymbol{B}_{11}+\boldsymbol{P}\boldsymbol{B}_{21} & \boldsymbol{B}_{12}+\boldsymbol{P}\boldsymbol{B}_{22} \\ 2\boldsymbol{B}_{21} & 2\boldsymbol{B}_{22}\end{pmatrix}.$$`,
              String.raw`只需算两个 $2\times 2$ 乘积：$\boldsymbol{P}\boldsymbol{B}_{21}=\begin{pmatrix}1&2\\-1&1\end{pmatrix}\begin{pmatrix}1&0\\0&1\end{pmatrix}=\begin{pmatrix}1&2\\-1&1\end{pmatrix}$，$\boldsymbol{P}\boldsymbol{B}_{22}=\begin{pmatrix}1&2\\-1&1\end{pmatrix}\begin{pmatrix}2&-1\\-1&3\end{pmatrix}=\begin{pmatrix}0&5\\-3&4\end{pmatrix}$。`,
              String.raw`组装各块即得：$$\boldsymbol{A}\boldsymbol{B} = \begin{pmatrix}2 & 4 & 0 & 6 \\ -1 & 2 & -2 & 4 \\ 2 & 0 & 4 & -2 \\ 0 & 2 & -2 & 6\end{pmatrix}.$$`
            ],
            verify: String.raw`检验第 1 行第 4 列：$1\cdot 1 + 0\cdot 0 + 1\cdot(-1) + 2\cdot 3 = 6$，完全正确。`
          }
        },
        [
          ['致命高频坑', '分块转置忘记对子块转置', '把 $\\begin{pmatrix}\\boldsymbol{A} & \\boldsymbol{B} \\\\ \\boldsymbol{C} & \\boldsymbol{D}\\end{pmatrix}^{\\mathrm{T}}$ 错写成 $\\begin{pmatrix}\\boldsymbol{A} & \\boldsymbol{C} \\\\ \\boldsymbol{B} & \\boldsymbol{D}\\end{pmatrix}$ 是最常见失分点！正确结果必须是 ==$\\begin{pmatrix}\\boldsymbol{A}^{\\mathrm{T}} & \\boldsymbol{C}^{\\mathrm{T}} \\\\ \\boldsymbol{B}^{\\mathrm{T}} & \\boldsymbol{D}^{\\mathrm{T}}\\end{pmatrix}$==。'],
          ['顺序提醒', '分块乘法内部严禁交换子块顺序', '$\\boldsymbol{A}_{ij}\\boldsymbol{B}_{jk}$ 绝对不能写成 $\\boldsymbol{B}_{jk}\\boldsymbol{A}_{ij}$，因为子块仍是矩阵，不满足交换律。']
        ],
        [
          {
            q: '分块矩阵 $\\begin{pmatrix}\\boldsymbol{A} & \\boldsymbol{O} \\\\ \\boldsymbol{B} & \\boldsymbol{C}\\end{pmatrix}^{\\mathrm{T}}$ 等于？',
            opts: [
              '$\\begin{pmatrix}\\boldsymbol{A} & \\boldsymbol{B} \\\\ \\boldsymbol{O} & \\boldsymbol{C}\\end{pmatrix}$',
              '$\\begin{pmatrix}\\boldsymbol{A}^{\\mathrm{T}} & \\boldsymbol{B}^{\\mathrm{T}} \\\\ \\boldsymbol{O} & \\boldsymbol{C}^{\\mathrm{T}}\\end{pmatrix}$',
              '$\\begin{pmatrix}\\boldsymbol{A}^{\\mathrm{T}} & \\boldsymbol{O} \\\\ \\boldsymbol{B}^{\\mathrm{T}} & \\boldsymbol{C}^{\\mathrm{T}}\\end{pmatrix}$',
              '$\\begin{pmatrix}\\boldsymbol{C}^{\\mathrm{T}} & \\boldsymbol{B}^{\\mathrm{T}} \\\\ \\boldsymbol{O} & \\boldsymbol{A}^{\\mathrm{T}}\\end{pmatrix}$'
            ],
            ans: 1,
            exp: '分块矩阵转置需同时完成两步：① 子块位置整体转置；② 每个子块自身也要取转置。'
          },
          {
            q: '若 $\\boldsymbol{A}=(\\boldsymbol{A}_1, \\boldsymbol{A}_2)$ 按列分块，$\\boldsymbol{B}=\\begin{pmatrix}\\boldsymbol{B}_1 \\\\ \\boldsymbol{B}_2\\end{pmatrix}$ 按行分块，且 $\\boldsymbol{A}_i$ 列数等于 $\\boldsymbol{B}_i$ 行数，则 $\\boldsymbol{A}\\boldsymbol{B}=$',
            opts: ['$\\boldsymbol{A}_1\\boldsymbol{B}_1 + \\boldsymbol{A}_2\\boldsymbol{B}_2$', '$\\begin{pmatrix}\\boldsymbol{A}_1\\boldsymbol{B}_1 & \\boldsymbol{A}_2\\boldsymbol{B}_2\\end{pmatrix}$', '$\\begin{pmatrix}\\boldsymbol{A}_1\\boldsymbol{B}_1 \\\\ \\boldsymbol{A}_2\\boldsymbol{B}_2\\end{pmatrix}$', '$\\boldsymbol{B}_1\\boldsymbol{A}_1 + \\boldsymbol{B}_2\\boldsymbol{A}_2$'],
            ans: 0,
            exp: '将 $(1\\times 2)$ 分块阵乘以 $(2\\times 1)$ 分块阵，结果是 $(1\\times 1)$ 块，即 $\\boldsymbol{A}_1\\boldsymbol{B}_1 + \\boldsymbol{A}_2\\boldsymbol{B}_2$。'
          }
        ]
      )
    ]),

    // ==================== 1.4 初等变换与初等矩阵 ====================
    S('s1-4', '1.4', '初等变换与初等矩阵', [
      T('t1-4-1', '1.4.1', '初等变换',
        '初等变换是线性代数的“瑞士军刀”，用于化行最简形、求逆、求秩、解方程组、求极大无关组与满秩分解。',
        [
          '==三种初等行变换==（记号 $\\mathrm{r}$ 表示行 row，列变换把 $\\mathrm{r}$ 换成 $\\mathrm{c}$）：',
          {
            table: {
              headers: ['变换类型', '初等行变换记号', '初等列变换记号', '核心要求'],
              rows: [
                ['① ==对换变换==', '$\\mathrm{r}_i \\leftrightarrow \\mathrm{r}_j$', '$\\mathrm{c}_i \\leftrightarrow \\mathrm{c}_j$', '互换第 $i$ 行（列）与第 $j$ 行（列）'],
                ['② ==倍乘变换==', '$k\\mathrm{r}_i$', '$k\\mathrm{c}_i$', '用==非零数 $k\\neq 0$== 乘第 $i$ 行（列）'],
                ['③ ==倍加变换==', '$\\mathrm{r}_i + k\\mathrm{r}_j$', '$\\mathrm{c}_i + k\\mathrm{c}_j$', '把第 $j$ 行（列）的 $k$ 倍加到第 $i$ 行（列），$i\\neq j$']
              ]
            }
          },
          '==矩阵等价==：若 $\\boldsymbol{A}$ 经有限次初等变换（行、列均可）化为 $\\boldsymbol{B}$，则称 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 等价。等价关系满足自反性、对称性、传递性（每种初等变换均可逆）。',
          '==等价标准形==：任意 $m\\times n$ 矩阵 $\\boldsymbol{A}$ 都可通过有限次初等行、列变换化为唯一的等价标准形：',
          { label: '等价标准形', formula: String.raw`$$\boldsymbol{E}_{m\times n}^{(r)} = \begin{pmatrix} \boldsymbol{E}_{r\times r} & \boldsymbol{O}_{r\times (n-r)} \\ \boldsymbol{O}_{(m-r)\times r} & \boldsymbol{O}_{(m-r)\times (n-r)} \end{pmatrix} \quad (r = \mathrm{r}(\boldsymbol{A}),\ \boldsymbol{E}_{m\times n}^{(0)} = \boldsymbol{O}_{m\times n})$$` }
        ],
        {
          tag: '核心基本功',
          title: '初等行变换化行阶梯形 → 行最简形 → 等价标准形（教材例 1.9）',
          tip: '口诀：==“自上而下消左下（得阶梯），自下而上消正上（得最简），先换 1 到首行防分数”==。',
          steps: [
            '**第 1 阶段（化行阶梯形）**：从左往右找第一个非零列，优先用对换把含 $\\pm 1$ 的行换到当前顶行作主元行；用倍加将该主元==正下方==全消为 $0$；对余下子矩阵重复直至呈阶梯状。',
            '**第 2 阶段（化行最简形）**：先用倍乘把各非零首元全部化为 ==$1$==；再==从最后一个非零行自下而上==，用倍加把每个非零首元==正上方==全消为 $0$。',
            '**第 3 阶段（化等价标准形，若题目需要）**：对行最简形施以初等列变换，用各主元列把非主元列全消为 $0$，必要时对换列把单位块移至左上角得 $\\boldsymbol{E}_{m\\times n}^{(r)}$。'
          ],
          example: {
            problem: String.raw`（教材例 1.9）用初等行变换将 $\boldsymbol{A}=\begin{pmatrix}1 & 1 & 1 & 2 \\ -1 & 2 & 3 & 3 \\ 1 & 4 & 5 & 7\end{pmatrix}$ 化为行最简形，再经列变换化为等价标准形。`,
            derivation: [
              String.raw`用第 1 行主元 $1$ 消去第 1 列下方：$$\boldsymbol{A} \xrightarrow{\substack{\mathrm{r}_2+\mathrm{r}_1 \\ \mathrm{r}_3-\mathrm{r}_1}} \begin{pmatrix}1 & 1 & 1 & 2 \\ 0 & 3 & 4 & 5 \\ 0 & 3 & 4 & 5\end{pmatrix} \xrightarrow{\mathrm{r}_3-\mathrm{r}_2} \begin{pmatrix}1 & 1 & 1 & 2 \\ 0 & 3 & 4 & 5 \\ 0 & 0 & 0 & 0\end{pmatrix}\ (\text{已为行阶梯形}).$$`,
              String.raw`化第 2 行首元为 $1$，并自下而上消去其正上方 $1$：$$\xrightarrow{\frac{1}{3}\mathrm{r}_2} \begin{pmatrix}1 & 1 & 1 & 2 \\ 0 & 1 & \frac{4}{3} & \frac{5}{3} \\ 0 & 0 & 0 & 0\end{pmatrix} \xrightarrow{\mathrm{r}_1-\mathrm{r}_2} \begin{pmatrix}1 & 0 & -\frac{1}{3} & \frac{1}{3} \\ 0 & 1 & \frac{4}{3} & \frac{5}{3} \\ 0 & 0 & 0 & 0\end{pmatrix} = \boldsymbol{B}\ (\text{行最简形}).$$`,
              String.raw`再对 $\boldsymbol{B}$ 作初等列变换消去第 3、4 列：$$\boldsymbol{B} \xrightarrow{\substack{\mathrm{c}_3+\frac{1}{3}\mathrm{c}_1 \\ \mathrm{c}_4-\frac{1}{3}\mathrm{c}_1}} \begin{pmatrix}1 & 0 & 0 & 0 \\ 0 & 1 & \frac{4}{3} & \frac{5}{3} \\ 0 & 0 & 0 & 0\end{pmatrix} \xrightarrow{\substack{\mathrm{c}_3-\frac{4}{3}\mathrm{c}_2 \\ \mathrm{c}_4-\frac{5}{3}\mathrm{c}_2}} \begin{pmatrix}1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0\end{pmatrix} = \boldsymbol{E}_{3\times 4}^{(2)}.$$`
            ],
            verify: String.raw`行最简形有 2 个非零行，等价标准形左上角为 $\boldsymbol{E}_2$，因此 $\mathrm{r}(\boldsymbol{A})=2$。`
          }
        },
        [
          ['严禁误操作', '并行写多个倍加变换时的“自引用陷阱”', '同一箭头上同时写 $\\mathrm{r}_1-\\mathrm{r}_2$ 和 $\\mathrm{r}_2-\\mathrm{r}_1$ ==是严重错误==（会丢失信息改变秩！）！同一箭头上多个倍加必须==共用同一个未被修改的基准行==（如 $\\mathrm{r}_2+\\mathrm{r}_1$ 与 $\\mathrm{r}_3-\\mathrm{r}_1$）。'],
          ['符号规范', '矩阵变换用箭头 $\\to$，行列式才用等号 $=$', '初等变换会改变矩阵本身，矩阵之间只能写 ==$\\to$== 或 $\\sim$，==绝不能写等号 $=$==！']
        ],
        [
          {
            q: '下列操作中，==不属于==矩阵初等行变换的是？',
            opts: ['互换矩阵的第 1 行与第 3 行', '将第 2 行乘以 $-\\frac{1}{2}$', '将第 1 行的 $0$ 倍加到第 2 行', '将第 2 行乘以 $0$'],
            ans: 3,
            exp: '倍乘变换必须用非零常数 $k\\neq 0$，乘以 $0$ 会不可逆地毁掉该行信息；而倍加变换 $\\mathrm{r}_2+0\\mathrm{r}_1$ 是恒等变换，允许 $k=0$。'
          },
          {
            q: '任意非零矩阵经初等行变换化简，下列结论正确的是？',
            opts: ['行阶梯形与行最简形均唯一', '行阶梯形唯一，行最简形不唯一', '行阶梯形不唯一，但行最简形唯一', '行阶梯形和行最简形都不唯一'],
            ans: 2,
            exp: '行阶梯形的非零首元可任意倍乘非零数、上方元素也未清零，因而不唯一；但行最简形由原矩阵唯一确定。'
          }
        ]
      ),

      T('t1-4-2', '1.4.2', '初等矩阵',
        '对单位矩阵 $\\boldsymbol{E}$ 施行一次初等变换得到的方阵称为初等矩阵；它把“初等变换”精准翻译为“矩阵左乘/右乘”。',
        [
          '==三种初等矩阵（严格同步教材 p.21 记号）==：',
          {
            table: {
              headers: ['名称', '教材记号', '构造方式', '转置', '逆矩阵'],
              rows: [
                ['==对换矩阵==', '$\\boldsymbol{E}(i,j)$', '对换 $\\boldsymbol{E}$ 的第 $i,j$ 行（列）', '$\\boldsymbol{E}(i,j)^{\\mathrm{T}}=\\boldsymbol{E}(i,j)$', '$\\boldsymbol{E}(i,j)^{-1}=\\boldsymbol{E}(i,j)$'],
                ['==倍乘矩阵==', '$\\boldsymbol{E}(i(k))$', '用 $k\\neq 0$ 乘 $\\boldsymbol{E}$ 的第 $i$ 行（列）', '$\\boldsymbol{E}(i(k))^{\\mathrm{T}}=\\boldsymbol{E}(i(k))$', '$\\boldsymbol{E}(i(k))^{-1}=\\boldsymbol{E}(i(k^{-1}))$'],
                ['==倍加矩阵==', '$\\boldsymbol{E}(i,j(k))$', '将 $\\boldsymbol{E}$ 第 $j$ 行的 $k$ 倍加到第 $i$ 行（第 $(i,j)$ 元为 $k$）', '$\\boldsymbol{E}(i,j(k))^{\\mathrm{T}}=\\boldsymbol{E}(j,i(k))$', '$\\boldsymbol{E}(i,j(k))^{-1}=\\boldsymbol{E}(i,j(-k))$']
              ]
            }
          },
          '==定理 1.1（“左行右列”核心定理）==：对 $m\\times n$ 矩阵 $\\boldsymbol{A}$ 施行一次初等==行==变换，相当于在 $\\boldsymbol{A}$ 的==左边乘==以相应的 $m$ 阶初等矩阵；施行一次初等==列==变换，相当于在 $\\boldsymbol{A}$ 的==右边乘==以相应的 $n$ 阶初等矩阵。',
          '细查倍加矩阵的列效果：$\\boldsymbol{E}(i,j(k))$ 左乘 $\\boldsymbol{A}$ 是 $\\mathrm{r}_i + k\\mathrm{r}_j$；==右乘 $\\boldsymbol{A}$ 是 $\\mathrm{c}_j + k\\mathrm{c}_i$==（因为对 $\\boldsymbol{E}$ 把第 $i$ 列的 $k$ 倍加到第 $j$ 列，得到的正是第 $(i,j)$ 元为 $k$ 的同一个矩阵 $\\boldsymbol{E}(i,j(k))$！）。'
        ],
        {
          tag: '左行右列',
          title: '“左行右列”快速判断初等矩阵乘积结果与逆矩阵',
          tip: '记死口诀：==“左乘做行变换，右乘做列变换；对换逆自身，倍乘取倒数，倍加变负号”==！',
          steps: [
            '识别待乘初等矩阵 $\\boldsymbol{P}$ 是通过对 $\\boldsymbol{E}$ 做哪一次行变换（用于左乘）或列变换（用于右乘）得到的。',
            '若是 $\\boldsymbol{P}\\boldsymbol{A}$，直接对 $\\boldsymbol{A}$ 做相同的==行变换==；若是 $\\boldsymbol{A}\\boldsymbol{P}$，直接对 $\\boldsymbol{A}$ 做相同的==列变换==。',
            '若求多个初等矩阵乘积的逆，先用穿脱原则 $(\\boldsymbol{P}_1\\boldsymbol{P}_2)^{-1}=\\boldsymbol{P}_2^{-1}\\boldsymbol{P}_1^{-1}$，再把每个初等矩阵秒换成它的逆。'
          ],
          example: {
            problem: String.raw`设 $\boldsymbol{P}=\begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ 3 & 0 & 1\end{pmatrix}$，$\boldsymbol{A}=\begin{pmatrix}a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33}\end{pmatrix}$，不经矩阵乘法直接写出 $\boldsymbol{P}\boldsymbol{A}$、$\boldsymbol{A}\boldsymbol{P}$ 与 $\boldsymbol{P}^{-1}$。`,
            derivation: [
              String.raw`识别 $\boldsymbol{P}$：它在第 3 行第 1 列出现 $3$，即 $\boldsymbol{P} = \boldsymbol{E}(3, 1(3))$。从行看是 $\boldsymbol{E}\xrightarrow{\mathrm{r}_3+3\mathrm{r}_1}\boldsymbol{P}$；从列看是 $\boldsymbol{E}\xrightarrow{\mathrm{c}_1+3\mathrm{c}_3}\boldsymbol{P}$。`,
              String.raw`左乘 $\boldsymbol{P}\boldsymbol{A}$ 等价于对 $\boldsymbol{A}$ 作 $\mathrm{r}_3 + 3\mathrm{r}_1$：第 3 行变为 $(a_{31}+3a_{11},\ a_{32}+3a_{12},\ a_{33}+3a_{13})$，其余两行不变。`,
              String.raw`右乘 $\boldsymbol{A}\boldsymbol{P}$ 等价于对 $\boldsymbol{A}$ 作 $\mathrm{c}_1 + 3\mathrm{c}_3$：第 1 列变为 $(a_{11}+3a_{13},\ a_{21}+3a_{23},\ a_{31}+3a_{33})^{\mathrm{T}}$，其余两列不变。`,
              String.raw`由倍加矩阵求逆公式：$\boldsymbol{P}^{-1} = \boldsymbol{E}(3, 1(-3)) = \begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ -3 & 0 & 1\end{pmatrix}$。`
            ],
            verify: String.raw`检验 $\boldsymbol{P}\boldsymbol{P}^{-1}$：先对 $\boldsymbol{P}^{-1}$ 作 $\mathrm{r}_3+3\mathrm{r}_1$ 恰好消去 $-3$ 回到 $\boldsymbol{E}$！`
          }
        },
        [
          ['最易踩雷', '倍加矩阵 $\\boldsymbol{E}(i,j(k))$ 左乘与右乘的方向相反！', '以 $\\boldsymbol{E}(3,1(3))$ 为例（第 3 行第 1 列为 $3$）：左乘是“把第 1 行 $\\times 3$ 加到第 3 行”($\\mathrm{r}_3+3\\mathrm{r}_1$)，而右乘是“把第 3 列 $\\times 3$ 加到第 1 列”($\\mathrm{c}_1+3\\mathrm{c}_3$)。==不要靠死记，看它是由 $\\boldsymbol{E}$ 怎么做列变换得到的最稳！==']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}$ 为 3 阶方阵，若先将 $\\boldsymbol{A}$ 的第 1 行与第 2 行对换，再将第 3 列乘以 $2$，则结果矩阵可表示为？',
            opts: ['$\\boldsymbol{E}(1,2)\\boldsymbol{A}\\boldsymbol{E}(3(2))$', '$\\boldsymbol{E}(3(2))\\boldsymbol{A}\\boldsymbol{E}(1,2)$', '$\\boldsymbol{E}(3(2))\\boldsymbol{E}(1,2)\\boldsymbol{A}$', '$\\boldsymbol{A}\\boldsymbol{E}(1,2)\\boldsymbol{E}(3(2))$'],
            ans: 0,
            exp: '行变换左乘 $\\boldsymbol{E}(1,2)$，列变换右乘 $\\boldsymbol{E}(3(2))$，故为 $\\boldsymbol{E}(1,2)\\boldsymbol{A}\\boldsymbol{E}(3(2))$。'
          },
          {
            q: '已知 $\\boldsymbol{P}=\\begin{pmatrix}1 & 2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix}$，则 $\\boldsymbol{P}^{10} =$',
            opts: [
              '$\\begin{pmatrix}1 & 2^{10} & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix}$',
              '$\\begin{pmatrix}1 & 20 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix}$',
              '$\\begin{pmatrix}1 & 12 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1\\end{pmatrix}$',
              '$\\boldsymbol{E}$'
            ],
            ans: 1,
            exp: '$\\boldsymbol{P}=\\boldsymbol{E}(1,2(2))$，连续左乘 10 次相当于把第 2 行的 2 倍连续加到第 1 行 10 次，即 $\\mathrm{r}_1+20\\mathrm{r}_2$，得 $\\boldsymbol{E}(1,2(20))$。'
          }
        ]
      )
    ]),

    // ==================== 1.5 方阵的逆矩阵 ====================
    S('s1-5', '1.5', '方阵的逆矩阵', [
      T('t1-5-1', '1.5.1', '逆矩阵的概念',
        '逆矩阵是方阵“除法”的替代品；必须掌握定义、5 大运算性质、2 阶秒求口诀，以及抽象矩阵配凑求逆技巧。',
        [
          '==定义==：对 $n$ 阶方阵 $\\boldsymbol{A}$，若存在 $n$ 阶方阵 $\\boldsymbol{B}$ 使得 ==$\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}=\\boldsymbol{E}$==，则称 $\\boldsymbol{A}$ 为==可逆矩阵==，$\\boldsymbol{B}$ 为 $\\boldsymbol{A}$ 的==逆矩阵==，记作 $\\boldsymbol{A}^{-1}$。（注：仅需验证单边 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{E}$ 即可推得 $\\boldsymbol{B}\\boldsymbol{A}=\\boldsymbol{E}$，见推论 1.4）。',
          '==唯一性==：若方阵 $\\boldsymbol{A}$ 可逆，其逆矩阵唯一。',
          '==逆矩阵五大核心性质==：① $(\\boldsymbol{A}^{-1})^{-1}=\\boldsymbol{A}$；② 若 $k\\neq 0$，==$(k\\boldsymbol{A})^{-1}=\\frac{1}{k}\\boldsymbol{A}^{-1}$==；③ ==穿脱原则 $(\\boldsymbol{A}\\boldsymbol{B})^{-1}=\\boldsymbol{B}^{-1}\\boldsymbol{A}^{-1}$==；④ ==$(\\boldsymbol{A}^{\\mathrm{T}})^{-1}=(\\boldsymbol{A}^{-1})^{\\mathrm{T}}$==；⑤ $(\\boldsymbol{A}^m)^{-1}=(\\boldsymbol{A}^{-1})^m$。',
          '==2 阶方阵秒求逆公式==：当 $d=ad-bc\\neq 0$ 时，',
          { label: '二阶方阵求逆口诀：主对调、副变号、除以行列式', formula: String.raw`$$\begin{pmatrix}a & b \\ c & d\end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d & -b \\ -c & a\end{pmatrix}$$` }
        ],
        {
          tag: '矩阵方程',
          title: '解线性矩阵方程（左乘还是右乘千万别反！）',
          tip: '把未知矩阵 $\\boldsymbol{X}$ 单独孤立出来时，==系数矩阵在 $\\boldsymbol{X}$ 左边就在两边同时左乘其逆；在 $\\boldsymbol{X}$ 右边就在两边同时右乘其逆==！',
          steps: [
            '先通过移项与提取公因式，把方程化为标准形之一：$\\boldsymbol{A}\\boldsymbol{X}=\\boldsymbol{B}$、$\\boldsymbol{X}\\boldsymbol{A}=\\boldsymbol{B}$ 或 $\\boldsymbol{A}\\boldsymbol{X}\\boldsymbol{B}=\\boldsymbol{C}$。',
            '注意提公因式时常数项务必补 $\\boldsymbol{E}$（如 $\\boldsymbol{A}\\boldsymbol{X}+\\boldsymbol{X}=(\\boldsymbol{A}+\\boldsymbol{E})\\boldsymbol{X}$）。',
            '对应写出解表达式：$\\boldsymbol{X}=\\boldsymbol{A}^{-1}\\boldsymbol{B}$、$\\boldsymbol{X}=\\boldsymbol{B}\\boldsymbol{A}^{-1}$ 或 ==$\\boldsymbol{X}=\\boldsymbol{A}^{-1}\\boldsymbol{C}\\boldsymbol{B}^{-1}$==，最后代入具体矩阵计算。'
          ],
          example: {
            problem: String.raw`解矩阵方程 $\boldsymbol{A}\boldsymbol{X} = 2\boldsymbol{X} + \boldsymbol{B}$，其中 $\boldsymbol{A}=\begin{pmatrix}4 & 1 \\ 1 & 3\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}1 & 0 \\ -2 & 3\end{pmatrix}$。`,
            derivation: [
              String.raw`移项并在左侧提取公因式：$(\boldsymbol{A} - 2\boldsymbol{E})\boldsymbol{X} = \boldsymbol{B}$。`,
              String.raw`算出系数矩阵 $\boldsymbol{M}=\boldsymbol{A}-2\boldsymbol{E}=\begin{pmatrix}2 & 1 \\ 1 & 1\end{pmatrix}$，其行列式 $d = 2\cdot 1 - 1\cdot 1 = 1 \neq 0$，故可逆。`,
              String.raw`用二阶口诀（主对调、副变号、除以 $1$）秒得 $\boldsymbol{M}^{-1}=\begin{pmatrix}1 & -1 \\ -1 & 2\end{pmatrix}$。`,
              String.raw`两边同时**左乘** $\boldsymbol{M}^{-1}$：$$\boldsymbol{X} = \boldsymbol{M}^{-1}\boldsymbol{B} = \begin{pmatrix}1 & -1 \\ -1 & 2\end{pmatrix}\begin{pmatrix}1 & 0 \\ -2 & 3\end{pmatrix} = \begin{pmatrix}3 & -3 \\ -5 & 6\end{pmatrix}.$$`
            ],
            verify: String.raw`代入原方程检验：$\boldsymbol{A}\boldsymbol{X}=\begin{pmatrix}7 & -6 \\ -12 & 15\end{pmatrix}$，$2\boldsymbol{X}+\boldsymbol{B}=\begin{pmatrix}7 & -6 \\ -12 & 15\end{pmatrix}$，完全吻合。`
          }
        },
        [
          ['常见致命错', '误以为 $(\\boldsymbol{A}+\\boldsymbol{B})^{-1}=\\boldsymbol{A}^{-1}+\\boldsymbol{B}^{-1}$', '==大错特错！== 可逆矩阵之和甚至未必可逆（如 $\\boldsymbol{E}+(-\\boldsymbol{E})=\\boldsymbol{O}$），求 $(\\boldsymbol{A}+\\boldsymbol{B})^{-1}$ 绝对不能拆分！'],
          ['数乘逆矩阵坑', '$(k\\boldsymbol{A})^{-1}$ 是 $\\frac{1}{k}\\boldsymbol{A}^{-1}$ 还是 $\\frac{1}{k^n}\\boldsymbol{A}^{-1}$？', '是 ==$\\frac{1}{k}\\boldsymbol{A}^{-1}$==！（因为 $(k\\boldsymbol{A})(\\frac{1}{k}\\boldsymbol{A}^{-1})=\\boldsymbol{E}$）。容易与行列式 $|k\\boldsymbol{A}|=k^n|\\boldsymbol{A}|$ 混淆，切记区分！']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}, \\boldsymbol{B}$ 均为 $n$ 阶可逆矩阵，则 $(2\\boldsymbol{A}\\boldsymbol{B}^{\\mathrm{T}})^{-1} =$',
            opts: [
              '$2(\\boldsymbol{B}^{\\mathrm{T}})^{-1}\\boldsymbol{A}^{-1}$',
              '$\\frac{1}{2}(\\boldsymbol{B}^{-1})^{\\mathrm{T}}\\boldsymbol{A}^{-1}$',
              '$\\frac{1}{2}\\boldsymbol{A}^{-1}(\\boldsymbol{B}^{-1})^{\\mathrm{T}}$',
              '$\\frac{1}{2^n}(\\boldsymbol{B}^{-1})^{\\mathrm{T}}\\boldsymbol{A}^{-1}$'
            ],
            ans: 1,
            exp: '数乘因子 $2$ 变倒数 $\\frac{1}{2}$，乘积按穿脱原则倒序取逆，再由 $(\\boldsymbol{B}^{\\mathrm{T}})^{-1}=(\\boldsymbol{B}^{-1})^{\\mathrm{T}}$ 即得 B。'
          },
          {
            q: '已知 $n$ 阶方阵 $\\boldsymbol{A}$ 满足 $\\boldsymbol{A}^2 - 3\\boldsymbol{A} + 2\\boldsymbol{E} = \\boldsymbol{O}$，则 $(\\boldsymbol{A} - 4\\boldsymbol{E})^{-1} =$',
            opts: ['$-\\frac{1}{6}(\\boldsymbol{A} + \\boldsymbol{E})$', '$\\frac{1}{6}(\\boldsymbol{A} - \\boldsymbol{E})$', '$-\\frac{1}{6}(\\boldsymbol{A} - \\boldsymbol{E})$', '$\\frac{1}{2}(\\boldsymbol{A} - 3\\boldsymbol{E})$'],
            ans: 0,
            exp: '配凑因式 $(\\boldsymbol{A}-4\\boldsymbol{E})(\\boldsymbol{A}+\\boldsymbol{E}) = \\boldsymbol{A}^2-3\\boldsymbol{A}-4\\boldsymbol{E} = (\\boldsymbol{A}^2-3\\boldsymbol{A}+2\\boldsymbol{E})-6\\boldsymbol{E} = -6\\boldsymbol{E}$，两边同除以 $-6$ 得 $(\\boldsymbol{A}-4\\boldsymbol{E})^{-1}=-\\frac{1}{6}(\\boldsymbol{A}+\\boldsymbol{E})$。'
          }
        ],
        [
          {
            tag: '抽象求逆',
            title: '多项式配凑法求抽象矩阵逆（教材例 1.34 / 例 1.36）',
            tip: '题目只给矩阵多项式方程 $f(\\boldsymbol{A})=\\boldsymbol{O}$ 而没给具体元素，用==带余除法或待定系数配凑出 $(\\boldsymbol{A}-c\\boldsymbol{E})\\cdot g(\\boldsymbol{A}) = k\\boldsymbol{E}\\ (k\\neq 0)$==！',
            steps: [
              '设要求 $(\\boldsymbol{A}-c\\boldsymbol{E})^{-1}$，将已知多项式 $f(\\lambda)$ 除以一次式 $(\\lambda - c)$，得 $f(\\lambda) = (\\lambda - c)q(\\lambda) + r$（余数 $r = f(c)$）。',
              '代入矩阵 $\\boldsymbol{A}$ 并利用 $f(\\boldsymbol{A})=\\boldsymbol{O}$，立得 ==$(\\boldsymbol{A}-c\\boldsymbol{E})q(\\boldsymbol{A}) = -r\\boldsymbol{E}$==。',
              '只要 $r\\neq 0$，立即得出可逆且 ==$(\\boldsymbol{A}-c\\boldsymbol{E})^{-1} = -\\frac{1}{r}q(\\boldsymbol{A})$==。'
            ],
            example: {
              problem: String.raw`（教材例 1.34）已知 $n$ 阶方阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2 + 2\boldsymbol{A} - 9\boldsymbol{E} = \boldsymbol{O}$，求 $\boldsymbol{A}^{-1}$ 与 $(\boldsymbol{A}+4\boldsymbol{E})^{-1}$。`,
              derivation: [
                String.raw`求 $\boldsymbol{A}^{-1}$：移项提公因式得 $\boldsymbol{A}(\boldsymbol{A}+2\boldsymbol{E}) = 9\boldsymbol{E}$，两边除以 $9$ 得 $\boldsymbol{A}\cdot\frac{1}{9}(\boldsymbol{A}+2\boldsymbol{E})=\boldsymbol{E}$，故 $\boldsymbol{A}^{-1}=\frac{1}{9}(\boldsymbol{A}+2\boldsymbol{E})$。`,
                String.raw`求 $(\boldsymbol{A}+4\boldsymbol{E})^{-1}$：用多项式除法把 $\lambda^2+2\lambda-9$ 除以 $(\lambda+4)$，商为 $\lambda-2$、余数为 $-1$，即 $$(\boldsymbol{A}+4\boldsymbol{E})(\boldsymbol{A}-2\boldsymbol{E}) - \boldsymbol{E} = \boldsymbol{A}^2+2\boldsymbol{A}-9\boldsymbol{E}=\boldsymbol{O}.$$`,
                String.raw`移项即得 $(\boldsymbol{A}+4\boldsymbol{E})(\boldsymbol{A}-2\boldsymbol{E}) = \boldsymbol{E}$，故 $\boldsymbol{A}+4\boldsymbol{E}$ 可逆且 $(\boldsymbol{A}+4\boldsymbol{E})^{-1} = \boldsymbol{A}-2\boldsymbol{E}$。`
              ],
              verify: String.raw`另附教材例 1.36 经典恒等式：若 $\boldsymbol{E}-\boldsymbol{A}\boldsymbol{B}$ 可逆，则 $\boldsymbol{E}-\boldsymbol{B}\boldsymbol{A}$ 必可逆，且 $(\boldsymbol{E}-\boldsymbol{B}\boldsymbol{A})^{-1} = \boldsymbol{E} + \boldsymbol{B}(\boldsymbol{E}-\boldsymbol{A}\boldsymbol{B})^{-1}\boldsymbol{A}$！`
            }
          }
        ]
      ),

      T('t1-5-2', '1.5.2', '初等矩阵与可逆矩阵',
        '揭示可逆矩阵与初等矩阵的深刻等价性：任何可逆矩阵都可拆成有限个初等矩阵的乘积，任何矩阵都有标准分解 $\\boldsymbol{A}=\\boldsymbol{P}\\boldsymbol{E}_{m\\times n}^{(r)}\\boldsymbol{Q}$。',
        [
          '==定理 1.2–1.6（可逆矩阵核心等价刻画）==：对 $n$ 阶方阵 $\\boldsymbol{A}$，以下四个命题两两等价：① ==$\\boldsymbol{A}$ 可逆==；② ==$\\boldsymbol{A}$ 的行最简形为单位矩阵 $\\boldsymbol{E}$==；③ ==$\\boldsymbol{A}$ 与 $\\boldsymbol{E}$ 等价==；④ ==$\\boldsymbol{A}$ 可表示为有限个初等矩阵的乘积==（$\\boldsymbol{A}=\\boldsymbol{P}_1\\boldsymbol{P}_2\\cdots\\boldsymbol{P}_s$）。',
          '==矩阵等价的乘法刻画（定理 1.5）==：$m\\times n$ 矩阵 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 等价 $\\iff$ 存在 $m$ 阶可逆阵 $\\boldsymbol{P}$ 和 $n$ 阶可逆阵 $\\boldsymbol{Q}$ 使得 ==$\\boldsymbol{B}=\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}$==。',
          '==定理 1.7（矩阵的标准分解）==：对任意 $m\\times n$ 矩阵 $\\boldsymbol{A}$，存在 $m$ 阶可逆阵 $\\boldsymbol{P}$ 与 $n$ 阶可逆阵 $\\boldsymbol{Q}$，使得 ==$\\boldsymbol{A} = \\boldsymbol{P}\\boldsymbol{E}_{m\\times n}^{(r)}\\boldsymbol{Q}$==。'
        ],
        {
          tag: '标准分解',
          title: '同步追踪法求 $\\boldsymbol{P},\\boldsymbol{Q}$ 使 $\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{E}_{m\\times n}^{(r)}$（及逆向 $\\boldsymbol{A}=\\boldsymbol{P}_1\\boldsymbol{E}^{(r)}\\boldsymbol{Q}_1$）',
          tip: '把 $\\boldsymbol{E}_m$ 贴在 $\\boldsymbol{A}$ 右边同步做行变换自动攒出 $\\boldsymbol{P}$；把 $\\boldsymbol{E}_n$ 贴在下面同步做列变换自动攒出 $\\boldsymbol{Q}$！',
          steps: [
            '构造拼合阵 $(\\boldsymbol{A},\\ \\boldsymbol{E}_m)$，只做==初等行变换==将左侧 $\\boldsymbol{A}$ 化为行最简形 $\\boldsymbol{B}$，右侧同时变成可逆阵 $\\boldsymbol{P}$，此时必满足 ==$\\boldsymbol{P}\\boldsymbol{A}=\\boldsymbol{B}$==。',
            '构造上下拼合阵 $\\begin{pmatrix}\\boldsymbol{B} \\\\ \\boldsymbol{E}_n\\end{pmatrix}$，只做==初等列变换==将上方 $\\boldsymbol{B}$ 化为等价标准形 $\\boldsymbol{E}_{m\\times n}^{(r)}$，下方同时变成可逆阵 $\\boldsymbol{Q}$，此时必满足 ==$\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{E}_{m\\times n}^{(r)}$==。',
            '若题目要求写成 $\\boldsymbol{A}=\\boldsymbol{P}_1\\boldsymbol{E}_{m\\times n}^{(r)}\\boldsymbol{Q}_1$，只需取 $\\boldsymbol{P}_1=\\boldsymbol{P}^{-1},\\ \\boldsymbol{Q}_1=\\boldsymbol{Q}^{-1}$（或像教材例 1.15 将所有变换逆序反推）。'
          ],
          example: {
            problem: String.raw`求可逆阵 $\boldsymbol{P},\boldsymbol{Q}$，使 $\boldsymbol{P}\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{E}_{2\times 3}^{(1)}$，其中 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & -1 \\ -2 & -4 & 2\end{pmatrix}$。`,
            derivation: [
              String.raw`先拼 $(\boldsymbol{A},\ \boldsymbol{E}_2)$ 做初等行变换：$$\begin{pmatrix}1 & 2 & -1 & 1 & 0 \\ -2 & -4 & 2 & 0 & 1\end{pmatrix} \xrightarrow{\mathrm{r}_2+2\mathrm{r}_1} \begin{pmatrix}1 & 2 & -1 & 1 & 0 \\ 0 & 0 & 0 & 2 & 1\end{pmatrix}.$$ 读出 $\boldsymbol{B}=\begin{pmatrix}1 & 2 & -1 \\ 0 & 0 & 0\end{pmatrix}$，$\boldsymbol{P}=\begin{pmatrix}1 & 0 \\ 2 & 1\end{pmatrix}$。`,
              String.raw`再拼 $\begin{pmatrix}\boldsymbol{B} \\ \boldsymbol{E}_3\end{pmatrix}$ 做初等列变换：$$\begin{pmatrix}1 & 2 & -1 \\ 0 & 0 & 0 \\ \hline 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix} \xrightarrow{\substack{\mathrm{c}_2-2\mathrm{c}_1 \\ \mathrm{c}_3+\mathrm{c}_1}} \begin{pmatrix}1 & 0 & 0 \\ 0 & 0 & 0 \\ \hline 1 & -2 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}.$$ 读出 $\boldsymbol{Q}=\begin{pmatrix}1 & -2 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}$。`
            ],
            verify: String.raw`验算 $\boldsymbol{P}\boldsymbol{A}\boldsymbol{Q}=\begin{pmatrix}1 & 2 & -1 \\ 0 & 0 & 0\end{pmatrix}\begin{pmatrix}1 & -2 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}=\begin{pmatrix}1 & 0 & 0 \\ 0 & 0 & 0\end{pmatrix}=\boldsymbol{E}_{2\times 3}^{(1)}$！`
          }
        },
        [
          ['容易搞反', '$\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{E}^{(r)}$ vs $\\boldsymbol{A}=\\boldsymbol{P}\\boldsymbol{E}^{(r)}\\boldsymbol{Q}$', '一定要看清题目要求 $\\boldsymbol{P},\\boldsymbol{Q}$ 乘在等号哪一边！同步追踪法直接得到的是 ==$\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{E}^{(r)}$==，反过来则是 $\\boldsymbol{A}=\\boldsymbol{P}^{-1}\\boldsymbol{E}^{(r)}\\boldsymbol{Q}^{-1}$。']
        ],
        [
          {
            q: '关于 $n$ 阶方阵 $\\boldsymbol{A}$ 的可逆性，下列叙述中==错误==的是？',
            opts: ['$\\boldsymbol{A}$ 可逆当且仅当 $\\boldsymbol{A}$ 可写成有限个初等矩阵的乘积', '$\\boldsymbol{A}$ 可逆当且仅当 $\\boldsymbol{A}$ 仅用初等行变换就可化为 $\\boldsymbol{E}$', '任意两个同阶可逆矩阵彼此等价', '若 $\\boldsymbol{A}$ 不可逆，则 $\\boldsymbol{A}$ 不能化为等价标准形'],
            ans: 3,
            exp: '任何矩阵（无论是否可逆、是否为方阵）都可以化为等价标准形 $\\boldsymbol{E}_{m\\times n}^{(r)}$，不可逆方阵只是 $r < n$ 而已。'
          },
          {
            q: '设 $\\boldsymbol{A},\\boldsymbol{B}$ 为同型矩阵，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 等价的充要条件是？',
            opts: ['存在可逆阵 $\\boldsymbol{P}$ 使 $\\boldsymbol{B}=\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}$', '存在可逆阵 $\\boldsymbol{P},\\boldsymbol{Q}$ 使 $\\boldsymbol{B}=\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}$', '存在可逆阵 $\\boldsymbol{P}$ 使 $\\boldsymbol{B}=\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$', '$\\boldsymbol{A}=\\boldsymbol{B}$'],
            ans: 1,
            exp: 'A 是相似，C 是合同，B 才是矩阵等价的充要条件！'
          }
        ]
      ),

      T('t1-5-3', '1.5.3', '用初等变换求逆矩阵',
        '对 3 阶及更高阶的具体方阵，初等变换法是计算量最小、最不容易出错的标准求逆算法，还能同步判别矩阵是否可逆。',
        [
          '==初等行变换求逆法==：因为 $\\boldsymbol{P}_s\\cdots\\boldsymbol{P}_1(\\boldsymbol{A},\\boldsymbol{E}) = (\\boldsymbol{A}^{-1}\\boldsymbol{A},\\boldsymbol{A}^{-1}\\boldsymbol{E})=(\\boldsymbol{E},\\boldsymbol{A}^{-1})$，所以：',
          { label: '行变换求逆标准格式', formula: String.raw`$$(\boldsymbol{A},\ \boldsymbol{E}) \xrightarrow{\text{仅作初等行变换}} (\boldsymbol{E},\ \boldsymbol{A}^{-1})$$` },
          '==初等列变换求逆法==：$\\begin{pmatrix}\\boldsymbol{A} \\\\ \\boldsymbol{E}\\end{pmatrix} \\xrightarrow{\\text{仅作初等列变换}} \\begin{pmatrix}\\boldsymbol{E} \\\\ \\boldsymbol{A}^{-1}\\end{pmatrix}$。',
          '==同步判别不可逆==：若在仅做初等行变换的过程中，左边子块出现==全零行==（无法化成 $\\boldsymbol{E}$），则立即断定 ==$\\boldsymbol{A}$ 不可逆==！',
          '==铁律：行变换与列变换绝对不能混用！== 选定左右拼 $(\\boldsymbol{A},\\boldsymbol{E})$ 就从头到尾只做行变换；选定上下拼就只做列变换。'
        ],
        {
          tag: '必会大算法',
          title: '增广阵 $(\\boldsymbol{A},\\boldsymbol{E})\\to(\\boldsymbol{E},\\boldsymbol{A}^{-1})$ 初等行变换求 3 阶逆矩阵',
          tip: '策略：先自上而下把左侧化为上三角阵，再自下而上把主对角线上方消成 $0$，最后把主对角元除以自身化成 $1$（把分数尽量推迟到最后一步！）。',
          steps: [
            '构造 $n\\times 2n$ 拼合矩阵 $(\\boldsymbol{A} \\mid \\boldsymbol{E})$。',
            '仅用==初等行变换==，自上而下将左半部分化为上三角形（若主对角线出现无法消除的 $0$，说明 $\\boldsymbol{A}$ 不可逆）。',
            '从第 $n$ 行开始自下而上，将左半部分主对角线上方元素全消为 $0$，化为对角形。',
            '用倍乘把左半部分每个主对角元化为 $1$，此时右半部分即为 ==$\\boldsymbol{A}^{-1}$==；最后任取 2 组行列相乘验算 $\\boldsymbol{A}\\boldsymbol{A}^{-1}=\\boldsymbol{E}$！'
          ],
          example: {
            problem: String.raw`用初等行变换求 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & 3 \\ 2 & 2 & 1 \\ 3 & 4 & 3\end{pmatrix}$ 的逆矩阵 $\boldsymbol{A}^{-1}$。`,
            derivation: [
              String.raw`写出 $(\boldsymbol{A}\mid \boldsymbol{E})$ 并消去第 1 列下方：$$\left(\begin{array}{ccc|ccc}1 & 2 & 3 & 1 & 0 & 0 \\ 2 & 2 & 1 & 0 & 1 & 0 \\ 3 & 4 & 3 & 0 & 0 & 1\end{array}\right) \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_1 \\ \mathrm{r}_3-3\mathrm{r}_1}} \left(\begin{array}{ccc|ccc}1 & 2 & 3 & 1 & 0 & 0 \\ 0 & -2 & -5 & -2 & 1 & 0 \\ 0 & -2 & -6 & -3 & 0 & 1\end{array}\right).$$`,
              String.raw`消去第 2 列下方并调正符号：$$\xrightarrow{\mathrm{r}_3-\mathrm{r}_2} \left(\begin{array}{ccc|ccc}1 & 2 & 3 & 1 & 0 & 0 \\ 0 & -2 & -5 & -2 & 1 & 0 \\ 0 & 0 & -1 & -1 & -1 & 1\end{array}\right) \xrightarrow{-\mathrm{r}_3} \left(\begin{array}{ccc|ccc}1 & 2 & 3 & 1 & 0 & 0 \\ 0 & -2 & -5 & -2 & 1 & 0 \\ 0 & 0 & 1 & 1 & 1 & -1\end{array}\right).$$`,
              String.raw`自下而上先消第 3 列上方，再把第 2 行首元化为 $1$：$$\xrightarrow{\substack{\mathrm{r}_2+5\mathrm{r}_3 \\ \mathrm{r}_1-3\mathrm{r}_3}} \left(\begin{array}{ccc|ccc}1 & 2 & 0 & -2 & -3 & 3 \\ 0 & -2 & 0 & 3 & 6 & -5 \\ 0 & 0 & 1 & 1 & 1 & -1\end{array}\right) \xrightarrow{-\frac{1}{2}\mathrm{r}_2} \left(\begin{array}{ccc|ccc}1 & 2 & 0 & -2 & -3 & 3 \\ 0 & 1 & 0 & -\frac{3}{2} & -3 & \frac{5}{2} \\ 0 & 0 & 1 & 1 & 1 & -1\end{array}\right).$$`,
              String.raw`最后一步消去 $a_{12}=2$：$$\xrightarrow{\mathrm{r}_1-2\mathrm{r}_2} \left(\begin{array}{ccc|ccc}1 & 0 & 0 & 1 & 3 & -2 \\ 0 & 1 & 0 & -\frac{3}{2} & -3 & \frac{5}{2} \\ 0 & 0 & 1 & 1 & 1 & -1\end{array}\right) \implies \boldsymbol{A}^{-1} = \begin{pmatrix}1 & 3 & -2 \\ -\frac{3}{2} & -3 & \frac{5}{2} \\ 1 & 1 & -1\end{pmatrix}.$$`
            ],
            verify: String.raw`验算 $\boldsymbol{A}\boldsymbol{A}^{-1}$：第 1 行 $\times$ 第 1 列 $=1-3+3=1$；第 1 行 $\times$ 第 2 列 $=3-6+3=0$；第 3 行 $\times$ 第 3 列 $=-6+10-3=1$，全部准确！`
          }
        },
        [
          ['严禁混用', '为什么求逆时不能既做行变换又做列变换？', '行变换是左乘 $\\boldsymbol{P}$，列变换是右乘 $\\boldsymbol{Q}$。若混用，左边变成 $\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{E}$，右边却变成 $\\boldsymbol{P}\\boldsymbol{E}\\boldsymbol{Q}=\\boldsymbol{P}\\boldsymbol{Q}$，而 $\\boldsymbol{A}^{-1}=\\boldsymbol{Q}\\boldsymbol{P}\\neq \\boldsymbol{P}\\boldsymbol{Q}$！']
        ],
        [
          {
            q: '用初等行变换解矩阵方程 $\\boldsymbol{A}\\boldsymbol{X}=\\boldsymbol{B}$（$\\boldsymbol{A}$ 可逆）最省事的一步法是？',
            opts: [
              '对 $(\\boldsymbol{A},\\boldsymbol{B})$ 作初等行变换化为 $(\\boldsymbol{E},\\boldsymbol{X})$',
              '对 $(\\boldsymbol{A},\\boldsymbol{B})$ 作初等列变换化为 $(\\boldsymbol{E},\\boldsymbol{X})$',
              '对 $(\\boldsymbol{B},\\boldsymbol{A})$ 作初等行变换化为 $(\\boldsymbol{X},\\boldsymbol{E})$',
              '必须先求 $\\boldsymbol{A}^{-1}$ 再乘以 $\\boldsymbol{B}$，不能合并'
            ],
            ans: 0,
            exp: '左乘 $\\boldsymbol{A}^{-1}$ 作用在 $(\\boldsymbol{A},\\boldsymbol{B})$ 上得 $(\\boldsymbol{E},\\boldsymbol{A}^{-1}\\boldsymbol{B})=(\\boldsymbol{E},\\boldsymbol{X})$，一次行变换直接出解！'
          },
          {
            q: '设 $\\boldsymbol{A},\\boldsymbol{B}$ 为可逆方阵，则分块反对角矩阵 $\\begin{pmatrix}\\boldsymbol{O} & \\boldsymbol{A} \\\\ \\boldsymbol{B} & \\boldsymbol{O}\\end{pmatrix}^{-1} =$',
            opts: [
              '$\\begin{pmatrix}\\boldsymbol{O} & \\boldsymbol{A}^{-1} \\\\ \\boldsymbol{B}^{-1} & \\boldsymbol{O}\\end{pmatrix}$',
              '$\\begin{pmatrix}\\boldsymbol{O} & \\boldsymbol{B}^{-1} \\\\ \\boldsymbol{A}^{-1} & \\boldsymbol{O}\\end{pmatrix}$',
              '$\\begin{pmatrix}\\boldsymbol{A}^{-1} & \\boldsymbol{O} \\\\ \\boldsymbol{O} & \\boldsymbol{B}^{-1}\\end{pmatrix}$',
              '$\\begin{pmatrix}\\boldsymbol{B}^{-1} & \\boldsymbol{O} \\\\ \\boldsymbol{O} & \\boldsymbol{A}^{-1}\\end{pmatrix}$'
            ],
            ans: 1,
            exp: '验证乘法：$\\begin{pmatrix}\\boldsymbol{O}&\\boldsymbol{A}\\\\\\boldsymbol{B}&\\boldsymbol{O}\\end{pmatrix}\\begin{pmatrix}\\boldsymbol{O}&\\boldsymbol{B}^{-1}\\\\\\boldsymbol{A}^{-1}&\\boldsymbol{O}\\end{pmatrix}=\\begin{pmatrix}\\boldsymbol{E}&\\boldsymbol{O}\\\\\\boldsymbol{O}&\\boldsymbol{E}\\end{pmatrix}$！注意副对角分块求逆不仅取逆，==两个块还要上下互换位置==！'
          }
        ],
        [
          {
            tag: '省时妙招',
            title: '一步法直接求 $\\boldsymbol{A}^{-1}\\boldsymbol{B}$ 与 $\\boldsymbol{B}\\boldsymbol{A}^{-1}$',
            tip: '解 $\\boldsymbol{A}\\boldsymbol{X}=\\boldsymbol{B}$ 或 $\\boldsymbol{X}\\boldsymbol{A}=\\boldsymbol{B}$ 根本不用先求 $\\boldsymbol{A}^{-1}$ 再乘 $\\boldsymbol{B}$，直接拼在一起一次化简一步出结果！',
            steps: [
              '求 ==$\\boldsymbol{X}=\\boldsymbol{A}^{-1}\\boldsymbol{B}$==：左右拼 $(\\boldsymbol{A}\\mid\\boldsymbol{B})$，只作==初等行变换==化为 $(\\boldsymbol{E}\\mid\\boldsymbol{A}^{-1}\\boldsymbol{B})$。',
              '求 ==$\\boldsymbol{X}=\\boldsymbol{B}\\boldsymbol{A}^{-1}$==：上下拼 $\\begin{pmatrix}\\boldsymbol{A} \\\\ \\boldsymbol{B}\\end{pmatrix}$，只作==初等列变换==化为 $\\begin{pmatrix}\\boldsymbol{E} \\\\ \\boldsymbol{B}\\boldsymbol{A}^{-1}\\end{pmatrix}$；或者两边转置成 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{X}^{\\mathrm{T}}=\\boldsymbol{B}^{\\mathrm{T}}$，对 $(\\boldsymbol{A}^{\\mathrm{T}}\\mid\\boldsymbol{B}^{\\mathrm{T}})$ 做行变换更顺手！'
            ],
            example: {
              problem: String.raw`已知 $\boldsymbol{A}=\begin{pmatrix}1 & 2 \\ 2 & 5\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}1 & 3 \\ 0 & 4\end{pmatrix}$，用一步法求 $\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{B}$。`,
              derivation: [
                String.raw`拼合 $(\boldsymbol{A}\mid\boldsymbol{B})$ 并只做初等行变换：$$\left(\begin{array}{cc|cc}1 & 2 & 1 & 3 \\ 2 & 5 & 0 & 4\end{array}\right) \xrightarrow{\mathrm{r}_2-2\mathrm{r}_1} \left(\begin{array}{cc|cc}1 & 2 & 1 & 3 \\ 0 & 1 & -2 & -2\end{array}\right) \xrightarrow{\mathrm{r}_1-2\mathrm{r}_2} \left(\begin{array}{cc|cc}1 & 0 & 5 & 7 \\ 0 & 1 & -2 & -2\end{array}\right).$$`,
                String.raw`直接读出右侧即为 $\boldsymbol{X} = \begin{pmatrix}5 & 7 \\ -2 & -2\end{pmatrix}$。`
              ],
              verify: String.raw`验算 $\boldsymbol{A}\boldsymbol{X}=\begin{pmatrix}1&2\\2&5\end{pmatrix}\begin{pmatrix}5&7\\-2&-2\end{pmatrix}=\begin{pmatrix}1&3\\0&4\end{pmatrix}=\boldsymbol{B}$！`
            }
          },
          {
            tag: '高频公式',
            title: '四大常见分块矩阵求逆速查表与演算',
            tip: '遇到 4 阶以上含零块的分块矩阵，直接套用下面四个公式，用乘法验算 3 秒就能确认正负号！',
            steps: [
              '分块对角阵：==$\\begin{pmatrix}\\boldsymbol{A}&\\boldsymbol{O}\\\\\\boldsymbol{O}&\\boldsymbol{B}\\end{pmatrix}^{-1}=\\begin{pmatrix}\\boldsymbol{A}^{-1}&\\boldsymbol{O}\\\\\\boldsymbol{O}&\\boldsymbol{B}^{-1}\\end{pmatrix}$==。',
              '分块反对角阵（==位置互换！==）：==$\\begin{pmatrix}\\boldsymbol{O}&\\boldsymbol{A}\\\\\\boldsymbol{B}&\\boldsymbol{O}\\end{pmatrix}^{-1}=\\begin{pmatrix}\\boldsymbol{O}&\\boldsymbol{B}^{-1}\\\\\\boldsymbol{A}^{-1}&\\boldsymbol{O}\\end{pmatrix}$==。',
              '分块上三角阵：==$\\begin{pmatrix}\\boldsymbol{A}&\\boldsymbol{C}\\\\\\boldsymbol{O}&\\boldsymbol{B}\\end{pmatrix}^{-1}=\\begin{pmatrix}\\boldsymbol{A}^{-1}&-\\boldsymbol{A}^{-1}\\boldsymbol{C}\\boldsymbol{B}^{-1}\\\\\\boldsymbol{O}&\\boldsymbol{B}^{-1}\\end{pmatrix}$==。',
              '分块下三角阵：==$\\begin{pmatrix}\\boldsymbol{A}&\\boldsymbol{O}\\\\\\boldsymbol{C}&\\boldsymbol{B}\\end{pmatrix}^{-1}=\\begin{pmatrix}\\boldsymbol{A}^{-1}&\\boldsymbol{O}\\\\-\\boldsymbol{B}^{-1}\\boldsymbol{C}\\boldsymbol{A}^{-1}&\\boldsymbol{B}^{-1}\\end{pmatrix}$==（记忆：外侧分别左乘同行逆、右乘同列逆并添负号！）。'
            ],
            example: {
              problem: String.raw`求 4 阶分块上三角阵 $\boldsymbol{M}=\begin{pmatrix}1 & 1 & 2 & 0 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2\end{pmatrix}$ 的逆矩阵。`,
              derivation: [
                String.raw`按 $2+2$ 分块得 $\boldsymbol{A}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，$\boldsymbol{B}=2\boldsymbol{E}_2$，$\boldsymbol{C}=\begin{pmatrix}2&0\\1&3\end{pmatrix}$。`,
                String.raw`分别求对角块逆：$\boldsymbol{A}^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$，$\boldsymbol{B}^{-1}=\frac{1}{2}\boldsymbol{E}_2$。`,
                String.raw`算右上角块 $-\boldsymbol{A}^{-1}\boldsymbol{C}\boldsymbol{B}^{-1} = -\frac{1}{2}\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}2&0\\1&3\end{pmatrix} = -\frac{1}{2}\begin{pmatrix}1&-3\\1&3\end{pmatrix} = \begin{pmatrix}-\frac{1}{2}&\frac{3}{2}\\-\frac{1}{2}&-\frac{3}{2}\end{pmatrix}$。`,
                String.raw`拼回即得：$$\boldsymbol{M}^{-1} = \begin{pmatrix}1 & -1 & -\frac{1}{2} & \frac{3}{2} \\ 0 & 1 & -\frac{1}{2} & -\frac{3}{2} \\ 0 & 0 & \frac{1}{2} & 0 \\ 0 & 0 & 0 & \frac{1}{2}\end{pmatrix}.$$`
              ],
              verify: String.raw`口诀检验右上块：$\boldsymbol{A}(-\boldsymbol{A}^{-1}\boldsymbol{C}\boldsymbol{B}^{-1})+\boldsymbol{C}\boldsymbol{B}^{-1} = -\boldsymbol{C}\boldsymbol{B}^{-1}+\boldsymbol{C}\boldsymbol{B}^{-1}=\boldsymbol{O}$，百试不爽！`
            }
          }
        ]
      )
    ])
  ];
})();
