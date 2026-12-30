// 第3章 线性方程组（3.1 ~ 3.4 *）
// 严格同步陈建龙等《线性代数（第三版）》目录、记号与核心例题
(function () {
  const { registerChapter, S, L, T } = window.LA_BOOK;

  registerChapter({
    id: 'ch3',
    title: '第3章 线性方程组',
    desc: '高斯消元法、齐次方程组与基础解系、非齐次方程组相容性与解结构、极大无关组行变换法与满秩分解、最佳近似解（最小二乘法）*。',
    poem: '欲解线性方程组，需知初等行变换。矩阵化至最简形，字里行间有答案。\n西称高斯消元法，东方古著见九章。代数文章日月异，真理妙谛永流传。',
    sections: [
      // ==================== 3.1 线性方程组和高斯消元法 ====================
      S('s3-1', '3.1', '线性方程组和高斯消元法', [
        T('t3-1-1', '3.1.1', '线性方程组的概念',
          '线性方程组同时拥有“代数方程”“矩阵乘法”“列向量线性组合”三种等价表现形式，是串联前两章的枢纽。',
          [
            '==三种等价表示法==（$m$ 个方程、$n$ 个未知量）：',
            { label: '方程形式 / 矩阵形式 / 向量形式', formula: String.raw`$$\begin{cases}a_{11}x_1+\cdots+a_{1n}x_n=b_1 \\ \vdots \\ a_{m1}x_1+\cdots+a_{mn}x_n=b_m\end{cases} \iff \boldsymbol{A}\boldsymbol{x}=\boldsymbol{b} \iff x_1\boldsymbol{\alpha}_1 + x_2\boldsymbol{\alpha}_2 + \cdots + x_n\boldsymbol{\alpha}_n = \boldsymbol{b}$$` },
            '==基本术语==：右端 $\\boldsymbol{b}=\\boldsymbol{0}$ 时称为==齐次线性方程组==（$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$），否则为==非齐次线性方程组==；拼合矩阵 $(\\boldsymbol{A},\\boldsymbol{b})$ 称为==增广矩阵==。',
            '有解称为==相容的==，无解称为==不相容的==；全部解构成的集合称为==解集合==，具有相同解集合的两个方程组称为==同解线性方程组==，全部解的表达式称为==通解（一般解）==。'
          ],
          {
            tag: '三视角互译',
            title: '在不同题型中快速切换方程组的三种表达视角',
            tip: '遇到具体求解写==增广矩阵==；遇到证明线性表示或秩的关系立刻翻译成==向量形式 $x_1\\boldsymbol{\\alpha}_1+\\dots+x_n\\boldsymbol{\\alpha}_n=\\boldsymbol{b}$==！',
            steps: [
              '将方程组按未知量对齐写成系数阵 $\\boldsymbol{A}$ 与右端列向量 $\\boldsymbol{b}$。',
              '问“是否相容”$\\leftrightarrow$ 问“$\\boldsymbol{b}$ 能否由 $\\boldsymbol{A}$ 的列向量组线性表示”。',
              '问“齐次有无非零解”$\\leftrightarrow$ 问“$\\boldsymbol{A}$ 的列向量组是否线性相关”。'
            ],
            example: {
              problem: String.raw`将方程组 $\begin{cases}x_1 - 2x_2 + x_3 = 4, \\ 3x_1 + x_2 - x_3 = -1\end{cases}$ 同时写出矩阵形式与向量形式。`,
              derivation: [
                String.raw`矩阵形式：$$\begin{pmatrix}1 & -2 & 1 \\ 3 & 1 & -1\end{pmatrix}\begin{pmatrix}x_1 \\ x_2 \\ x_3\end{pmatrix} = \begin{pmatrix}4 \\ -1\end{pmatrix}.$$`,
                String.raw`向量形式：$$x_1\begin{pmatrix}1 \\ 3\end{pmatrix} + x_2\begin{pmatrix}-2 \\ 1\end{pmatrix} + x_3\begin{pmatrix}1 \\ -1\end{pmatrix} = \begin{pmatrix}4 \\ -1\end{pmatrix}.$$`
              ],
              verify: String.raw`两个方程、三个未知量（$m=2 < n=3$），系数阵秩为 2，故必相容且有无穷多解。`
            }
          },
          [
            ['关键区别', '“同解” vs “矩阵等价”', '两个方程组同解要求==增广矩阵行等价==（仅通过初等==行==变换互化），绝不能做初等列变换（列变换会改变未知量，导致解向量改变！）。']
          ],
          [
            {
              q: '线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 相容的充要条件翻译为向量语言是？',
              opts: ['$\\boldsymbol{A}$ 的列向量组线性无关', '$\\boldsymbol{b}$ 可由 $\\boldsymbol{A}$ 的列向量组线性表示', '$\\boldsymbol{b}$ 可由 $\\boldsymbol{A}$ 的行向量组线性表示', '$\\boldsymbol{b}=\\boldsymbol{0}$'],
              ans: 1,
              exp: '由向量形式 $x_1\\boldsymbol{\\alpha}_1+\\dots+x_n\\boldsymbol{\\alpha}_n=\\boldsymbol{b}$，有解当且仅当 $\\boldsymbol{b}$ 可由 $\\boldsymbol{A}$ 的列向量组线性表示。'
            },
            {
              q: '对增广矩阵 $(\\boldsymbol{A},\\boldsymbol{b})$ 施行以下哪种变换==一定不改变==方程组的解集合？',
              opts: ['任意初等行变换', '任意初等列变换', '交换 $\\boldsymbol{A}$ 的前两列', '在矩阵右侧再加一列'],
              ans: 0,
              exp: '初等行变换等价于左乘可逆矩阵 $\\boldsymbol{C}$，由 $\\boldsymbol{C}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{C}\\boldsymbol{b}\\iff\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$，严格保持同解！'
            }
          ]
        ),

        T('t3-1-2', '3.1.2', '高斯消元法',
          '对增广矩阵只作初等行变换化为行阶梯形或行最简形，是求解一切线性方程组（无论方阵与否、有无解、有无自由变量）的通法！',
          [
            '==同解定理==：若 $(\\boldsymbol{A},\\boldsymbol{b}) \\xrightarrow{\\text{初等行变换}} (\\boldsymbol{A}_1,\\boldsymbol{b}_1)$，则存在可逆阵 $\\boldsymbol{C}$ 使 $\\boldsymbol{A}_1=\\boldsymbol{C}\\boldsymbol{A},\\ \\boldsymbol{b}_1=\\boldsymbol{C}\\boldsymbol{b}$，故 $\\boldsymbol{A}_1\\boldsymbol{x}=\\boldsymbol{b}_1$ 与原方程组==严格同解==。',
            '==主元未知量与自由未知量==：将 $(\\boldsymbol{A},\\boldsymbol{b})$ 化为行最简形后，==非零首元所在列对应的未知量==为主元未知量（约束变量），其余未知量（共 $n-r$ 个）为==自由未知量==（可任取任意实数 $c_1, c_2, \\dots$）。',
            '==铁律：解方程组过程中只允许作初等行变换，严禁作初等列变换！=='
          ],
          {
            tag: '万能通解算法',
            title: '高斯-若尔当消元法（化行最简形一步读出通解）',
            tip: '化到**行最简形**后直接移项写出每个主元未知量关于自由未知量的表达式，再按常数项与各自由参数分列拆开，零回代错误！',
            steps: [
              '写出增广矩阵 $(\\boldsymbol{A}\\mid\\boldsymbol{b})$（若是齐次方程组，省略全零右端，只对系数矩阵 $\\boldsymbol{A}$ 操作）。',
              '==只作初等行变换==化为行阶梯形：若出现 $(0,\\dots,0\\mid d)\\ (d\\neq 0)$ 则立刻停止并答==无解==！',
              '继续化为==行最简形==，圈出各非零首元 $1$ 对应的==主元未知量==，其余未知量设为自由参数 $c_1, c_2, \\dots$。',
              '将每一非零行还原成等式，把自由未知量移到等号右侧（注意变号！），按向量形式写出通解！'
            ],
            example: {
              problem: String.raw`用高斯消元法求解线性方程组 $\begin{cases}x_1 + 2x_2 - x_3 + 3x_4 = 1, \\ 2x_1 + 4x_2 - x_3 + 4x_4 = 3, \\ -x_1 - 2x_2 + 2x_3 - 5x_4 = 0.\end{cases}$`,
              derivation: [
                String.raw`对增广阵作初等行变换化行阶梯形：$$\left(\begin{array}{cccc|c}1 & 2 & -1 & 3 & 1 \\ 2 & 4 & -1 & 4 & 3 \\ -1 & -2 & 2 & -5 & 0\end{array}\right) \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_1 \\ \mathrm{r}_3+\mathrm{r}_1}} \left(\begin{array}{cccc|c}1 & 2 & -1 & 3 & 1 \\ 0 & 0 & 1 & -2 & 1 \\ 0 & 0 & 1 & -2 & 1\end{array}\right).$$`,
                String.raw`化为行最简形：$$\xrightarrow{\substack{\mathrm{r}_3-\mathrm{r}_2 \\ \mathrm{r}_1+\mathrm{r}_2}} \left(\begin{array}{cccc|c}1 & 2 & 0 & 1 & 2 \\ 0 & 0 & 1 & -2 & 1 \\ 0 & 0 & 0 & 0 & 0\end{array}\right).$$`,
                String.raw`非零首元在第 1、3 列（主元变量 $x_1, x_3$），自由未知量为 $x_2, x_4$。移项还原得：$$\begin{cases}x_1 = 2 - 2x_2 - x_4, \\ x_3 = 1 + 2x_4.\end{cases}$$ 令 $x_2=c_1,\ x_4=c_2$，写成向量通解：$$\boldsymbol{x} = \begin{pmatrix}2 \\ 0 \\ 1 \\ 0\end{pmatrix} + c_1\begin{pmatrix}-2 \\ 1 \\ 0 \\ 0\end{pmatrix} + c_2\begin{pmatrix}-1 \\ 0 \\ 2 \\ 1\end{pmatrix}\quad (c_1,c_2\in\mathbb{R}).$$`
              ],
              verify: String.raw`代回原第 2 式验证特解 $(2,0,1,0)^{\mathrm{T}}$：$2(2)+0-1+0=3$；验证齐次项 $(-2,1,0,0)^{\mathrm{T}}$：$-4+4=0$；验证 $(-1,0,2,1)^{\mathrm{T}}$：$-2-2+4=0$，全部精确！`
            }
          },
          [
            ['易漏负号', '行最简形移项读解时的正负号翻转！', '行最简形第 1 行是 $(1, 2, 0, 1 \\mid 2)$，意思是 $x_1 + 2x_2 + x_4 = 2$，移项后是 $x_1 = 2 \\mathbf{-} 2x_2 \\mathbf{-} x_4$！==主元列右边的自由列系数移过去全要变负号==，而自由变量自身对应行填 $1$！']
          ],
          [
            {
              q: '某 4 元线性方程组的增广矩阵经初等行变换化为 $\\begin{pmatrix}1 & 0 & 2 & 0 & 3 \\\\ 0 & 1 & -1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 & -2\\end{pmatrix}$，则自由未知量应选为？',
              opts: ['$x_1$', '$x_2$', '$x_3$', '$x_4$'],
              ans: 2,
              exp: '非零首元分别在第 1、2、4 列，只有第 3 列不是主元列，故 $x_3$ 是唯一的自由未知量。'
            },
            {
              q: '上述方程组的通解中，$x_1$ 用自由未知量 $x_3$ 表示为？',
              opts: ['$3 + 2x_3$', '$3 - 2x_3$', '$-3 + 2x_3$', '$2x_3$'],
              ans: 1,
              exp: '第 1 行对应方程 $x_1 + 2x_3 = 3$，移项得 $x_1 = 3 - 2x_3$。'
            }
          ]
        )
      ]),

      // ==================== 3.2 齐次线性方程组 ====================
      S('s3-2', '3.2', '齐次线性方程组', [
        T('t3-2-1', '3.2.1', '有非零解的条件',
          '齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 永远至少有零解 $\\boldsymbol{x}=\\boldsymbol{0}$，核心问题是“什么时候存在非零解？”',
          [
            '==定理（核心充要条件）==：对 $m\\times n$ 齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$：',
            { label: '齐次方程组解的两种情形', formula: String.raw`$$\begin{cases} \mathrm{r}(\boldsymbol{A}) = n \iff \text{仅有零解（列向量组线性无关）}, \\ \mathrm{r}(\boldsymbol{A}) < n \iff \text{有非零解（有无穷多解，列向量组线性相关）}. \end{cases}$$` },
            '==两大极速推论==：① ==瘦宽推论（方程数少于未知量数）==：若 $m < n$，因 $\\mathrm{r}(\\boldsymbol{A})\\le m < n$，故==必有非零解==！② ==方阵推论（推论 3.2）==：若 $\\boldsymbol{A}$ 为 $n$ 阶方阵，则 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 有非零解 $\\iff$ ==$|\\boldsymbol{A}| = 0$==！'
          ],
          {
            tag: '含参判别',
            title: '讨论含参数齐次方程组何时有非零解的二选一策略',
            tip: '先看是不是方阵！是方阵（$m=n$）秒算 ==$|\\boldsymbol{A}|=0$==；非方阵（$m>n$）化行阶梯形令 ==$\\mathrm{r}(\\boldsymbol{A}) < n$==！',
            steps: [
              '核对方程个数 $m$ 与未知量个数 $n$。',
              '若 $m = n$：直接计算系数行列式 $|\\boldsymbol{A}|$ 并因式分解，令 $|\\boldsymbol{A}|=0$ 求出全部临界参数值。',
              '若 $m > n$：对 $\\boldsymbol{A}$ 作初等行变换化为行阶梯形，找出使非零行数小于 $n$ 的参数条件。'
            ],
            example: {
              problem: String.raw`（教材 p.124 例题）当 $\lambda$ 取何值时，齐次方程组 $\begin{cases}\lambda x_1 + x_2 + x_3 = 0, \\ x_1 + \lambda x_2 + x_3 = 0, \\ x_1 + x_2 + \lambda x_3 = 0\end{cases}$ 有非零解？`,
              derivation: [
                String.raw`系数矩阵为 3 阶方阵，故有非零解 $\iff |\boldsymbol{A}|=0$。`,
                String.raw`利用行和相等型计算行列式：$$|\boldsymbol{A}| = \begin{vmatrix}\lambda & 1 & 1 \\ 1 & \lambda & 1 \\ 1 & 1 & \lambda\end{vmatrix} = (\lambda+2)(\lambda-1)^2.$$`,
                String.raw`令 $|\boldsymbol{A}|=0$，解得 $\lambda = -2$ 或 $\lambda = 1$！`
              ],
              verify: String.raw`当 $\lambda=1$ 时 $\mathrm{r}(\boldsymbol{A})=1$（有 2 个自由变量）；当 $\lambda=-2$ 时 $\mathrm{r}(\boldsymbol{A})=2$（有 1 个自由变量），均有非零解！`
            }
          },
          [
            ['常见误区', '非方阵（如 4 个方程 3 个未知量）能用 $|\\boldsymbol{A}|=0$ 吗？', '==不能！== 非方阵根本没有行列式。此时必须化行阶梯形要求 $\\mathrm{r}(\\boldsymbol{A}) < 3$（等价于所有 3 阶子式全为 0）。']
          ],
          [
            {
              q: '3 个方程 4 个未知量的齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$？',
              opts: ['可能仅有零解', '必定有非零解', '可能无解', '解空间维数必为 1'],
              ans: 1,
              exp: '$m=3 < n=4$，必有 $\\mathrm{r}(\\boldsymbol{A})\\le 3 < 4$，故一定有非零解（解空间维数 $=4-\\mathrm{r}(\\boldsymbol{A})\\ge 1$，但未必恰好是 1）。'
            },
            {
              q: '若齐次线性方程组 $\\boldsymbol{A}_{4\\times 3}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解，则 $\\mathrm{r}(\\boldsymbol{A}) =$',
              opts: ['$1$', '$2$', '$3$', '$4$'],
              ans: 2,
              exp: '仅有零解 $\\iff \\mathrm{r}(\\boldsymbol{A}) = n = 3$（列满秩）。'
            }
          ]
        ),

        T('t3-2-2', '3.2.2', '齐次线性方程组的解的性质',
          '齐次线性方程组的全体解对加法与数乘封闭，天然构成 $\\mathbb{R}^n$ 的一个子空间——解空间（零空间）。',
          [
            '==性质 3.1 & 3.2（线性封闭性）==：若 $\\boldsymbol{\\eta}_1,\\boldsymbol{\\eta}_2$ 均为 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解，$k_1,k_2$ 为任意实数，则 ==$k_1\\boldsymbol{\\eta}_1 + k_2\\boldsymbol{\\eta}_2$ 仍是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解==。',
            '==解空间（零空间）==：全体解集合 $V = \\{\\boldsymbol{\\eta}\\in\\mathbb{R}^n \\mid \\boldsymbol{A}\\boldsymbol{\\eta}=\\boldsymbol{0}\\}$ 是 $\\mathbb{R}^n$ 的一个向量空间，其维数公式（==秩-零度定理==）为：',
            { label: '解空间维数核心公式', formula: String.raw`$$\dim V = n - \mathrm{r}(\boldsymbol{A}) \quad (\text{未知量个数} - \text{系数矩阵的秩})$$` },
            '==重要推论（矩阵乘积的列与解空间）==：若 $\\boldsymbol{A}_{m\\times n}\\boldsymbol{B}_{n\\times s}=\\boldsymbol{O}$，则 ==$\\boldsymbol{B}$ 的每一个列向量都是齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解==！由此立即得到 $\\mathrm{r}(\\boldsymbol{B}) \\le \\dim V = n - \\mathrm{r}(\\boldsymbol{A})$，即 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})\\le n$！'
          ],
          {
            tag: '结论串联',
            title: '利用 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}$ 快速判断矩阵的秩与构造解向量',
            tip: '看到题目出现 ==$\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}$==（特别是 $\\boldsymbol{B}\\neq\\boldsymbol{O}$），立刻反应出两件事：① $\\boldsymbol{B}$ 的所有非零列都是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的非零解；② $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})\\le n$！',
            steps: [
              '把 $\\boldsymbol{B}=(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_s)$ 按列分块，由 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}$ 得到 $\\boldsymbol{A}\\boldsymbol{\\beta}_j=\\boldsymbol{0}$。',
              '找出 $\\boldsymbol{B}$ 中线性无关的列向量（最多 $\\mathrm{r}(\\boldsymbol{B})$ 个），它们都是解空间 $V$ 里的线性无关解。',
              '比较个数与 $\\dim V = n - \\mathrm{r}(\\boldsymbol{A})$：若恰好相等，则 $\\boldsymbol{B}$ 的极大无关列就是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的基础解系！'
            ],
            example: {
              problem: String.raw`设 $\boldsymbol{A}$ 为 3 阶非零矩阵，$\boldsymbol{B}=\begin{pmatrix}1 & 2 \\ 2 & 4 \\ -1 & -2\end{pmatrix}$ 且满足 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$，问 $\mathrm{r}(\boldsymbol{A})$ 的可能取值，并当 $\mathrm{r}(\boldsymbol{A})=2$ 时直接写出 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的通解。`,
              derivation: [
                String.raw`显然 $\mathrm{r}(\boldsymbol{B})=1$，由 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$ 得 $\mathrm{r}(\boldsymbol{A}) \le 3 - \mathrm{r}(\boldsymbol{B}) = 2$；又因 $\boldsymbol{A}\neq\boldsymbol{O}$，故 $\mathrm{r}(\boldsymbol{A})$ 只能是 **$1$ 或 $2$**。`,
                String.raw`当 $\mathrm{r}(\boldsymbol{A})=2$ 时，$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解空间维数为 $3 - 2 = 1$（基础解系只需 1 个非零解）。`,
                String.raw`因 $\boldsymbol{B}$ 的第 1 列 $\boldsymbol{\beta}_1=(1,2,-1)^{\mathrm{T}}$ 满足 $\boldsymbol{A}\boldsymbol{\beta}_1=\boldsymbol{0}$ 且非零，故它就是基础解系！通解为 $\boldsymbol{x} = c(1,2,-1)^{\mathrm{T}}\ (c\in\mathbb{R})$。`
              ],
              verify: String.raw`根本不需要知道 $\boldsymbol{A}$ 的任何具体元素，直接用“列是解 + 维数配对”30 秒秒杀！`
            }
          },
          [
            ['维数提醒', '$\\dim V = 0$ 是什么意思？', '表示解空间只有零向量 $\\{\\boldsymbol{0}\\}$（即 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解，此时 $\\mathrm{r}(\\boldsymbol{A})=n$，没有基础解系）。']
          ],
          [
            {
              q: '已知 4 阶矩阵 $\\boldsymbol{A}$ 满足 $\\mathrm{r}(\\boldsymbol{A})=2$，则齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解空间维数为？',
              opts: ['$1$', '$2$', '$3$', '$4$'],
              ans: 1,
              exp: '$\\dim V = n - \\mathrm{r}(\\boldsymbol{A}) = 4 - 2 = 2$。'
            },
            {
              q: '设 $\\boldsymbol{A}$ 为 4 阶非零方阵，其伴随矩阵 $\\boldsymbol{A}^*\\neq\\boldsymbol{O}$ 且 $|\\boldsymbol{A}|=0$，则 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解空间维数为？',
              opts: ['$0$', '$1$', '$2$', '$3$'],
              ans: 1,
              exp: '$|\\boldsymbol{A}|=0\\Rightarrow\\mathrm{r}(\\boldsymbol{A})\\le 3$；又 $\\boldsymbol{A}^*\\neq\\boldsymbol{O}\\Rightarrow\\mathrm{r}(\\boldsymbol{A})\\ge 3$（因为若 $\\mathrm{r}(\\boldsymbol{A})\\le 2$ 则 $\\boldsymbol{A}^*=\\boldsymbol{O}$），故 $\\mathrm{r}(\\boldsymbol{A})=3$，解空间维数 $=4-3=1$！'
            }
          ]
        ),

        T('t3-2-3', '3.2.3', '基础解系',
          '基础解系就是齐次线性方程组解空间的一组基——抓住了基础解系，就抓住了全部无穷多个解！',
          [
            '==定义 3.1（基础解系）==：齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的一组解 $\\boldsymbol{\\eta}_1,\\boldsymbol{\\eta}_2,\\dots,\\boldsymbol{\\eta}_t$ 若满足：① ==线性无关==；② ==$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的任意解均可由它们线性表示==，则称其为一个==基础解系==。',
            '==定理 3.3（基础解系存在性与个数）==：当 $\\mathrm{r}(\\boldsymbol{A})=r < n$ 时，基础解系一定存在，且所含解向量个数严格等于 ==$t = n - r$==（自由未知量的个数）。',
            '==快速验证一组解是否为基础解系的三要素==：① 全是解（$\\boldsymbol{A}\\boldsymbol{\\eta}_i=\\boldsymbol{0}$）；② 彼此线性无关；③ 个数正好等于 ==$n - \\mathrm{r}(\\boldsymbol{A})$==！',
            '==通解公式==：==$\\boldsymbol{x} = c_1\\boldsymbol{\\eta}_1 + c_2\\boldsymbol{\\eta}_2 + \\cdots + c_{n-r}\\boldsymbol{\\eta}_{n-r}$==（$c_1,\\dots,c_{n-r}$ 为任意实数）。'
          ],
          {
            tag: '必考核心算法',
            title: '“化行最简形 + 自由变量轮流取 1 其余取 0”标准求基础解系法',
            tip: '给自由未知量赋单位矩阵列 $(1,0,\\dots,0)^{\\mathrm{T}},\\ (0,1,\\dots,0)^{\\mathrm{T}},\\dots$，天然保证求出的 $n-r$ 个解向量==自动线性无关==！若有分数，最后可以把单个基础解向量整体乘最小公倍数化整（不改变解空间）！',
            steps: [
              '对系数矩阵 $\\boldsymbol{A}$ ==仅作初等行变换==化为==行最简形==，确定秩 $r$ 与 $n-r$ 个自由未知量。',
              '写出同解方程组：把每个主元未知量移到左边，用自由未知量表示。',
              '让 $n-r$ 个自由未知量依次取 $(1,0,\\dots,0),\\ (0,1,\\dots,0),\\dots,(0,0,\\dots,1)$，分别算出对应的主元未知量，得到 $\\boldsymbol{\\eta}_1,\\dots,\\boldsymbol{\\eta}_{n-r}$。',
              '（可选美化）若某 $\\boldsymbol{\\eta}_i$ 含分数，可乘正整数去分母；最后写出通解 $\\boldsymbol{x}=c_1\\boldsymbol{\\eta}_1+\\dots+c_{n-r}\\boldsymbol{\\eta}_{n-r}$。'
            ],
            example: {
              problem: String.raw`求齐次线性方程组 $\begin{cases}x_1 + x_2 - x_3 - x_4 = 0, \\ 2x_1 - 5x_2 + 3x_3 + 2x_4 = 0, \\ 7x_1 - 7x_2 + 3x_3 + x_4 = 0\end{cases}$ 的基础解系与通解。`,
              derivation: [
                String.raw`对系数阵 $\boldsymbol{A}$ 作初等行变换化行最简形：$$\boldsymbol{A}=\begin{pmatrix}1 & 1 & -1 & -1 \\ 2 & -5 & 3 & 2 \\ 7 & -7 & 3 & 1\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_1 \\ \mathrm{r}_3-7\mathrm{r}_1}} \begin{pmatrix}1 & 1 & -1 & -1 \\ 0 & -7 & 5 & 4 \\ 0 & -14 & 10 & 8\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_3-2\mathrm{r}_2 \\ -\frac{1}{7}\mathrm{r}_2}} \begin{pmatrix}1 & 1 & -1 & -1 \\ 0 & 1 & -\frac{5}{7} & -\frac{4}{7} \\ 0 & 0 & 0 & 0\end{pmatrix}.$$`,
                String.raw`再做 $\mathrm{r}_1-\mathrm{r}_2$ 化行最简形：$$\xrightarrow{\mathrm{r}_1-\mathrm{r}_2} \begin{pmatrix}1 & 0 & -\frac{2}{7} & -\frac{3}{7} \\ 0 & 1 & -\frac{5}{7} & -\frac{4}{7} \\ 0 & 0 & 0 & 0\end{pmatrix}.$$ 秩 $r=2$，自由未知量为 $x_3, x_4$，同解方程组：$\begin{cases}x_1 = \frac{2}{7}x_3 + \frac{3}{7}x_4, \\ x_2 = \frac{5}{7}x_3 + \frac{4}{7}x_4.\end{cases}$`,
                String.raw`为避免分数，直接令 $(x_3, x_4)$ 分别取 $(7, 0)$ 和 $(0, 7)$（等价于取 $(1,0),(0,1)$ 后再乘 7！），立得两个整数基础解：$$\boldsymbol{\eta}_1 = (2, 5, 7, 0)^{\mathrm{T}},\qquad \boldsymbol{\eta}_2 = (3, 4, 0, 7)^{\mathrm{T}}.$$`,
                String.raw`通解为 $\boldsymbol{x} = c_1(2,5,7,0)^{\mathrm{T}} + c_2(3,4,0,7)^{\mathrm{T}}\ (c_1, c_2\in\mathbb{R})$。`
              ],
              verify: String.raw`代回原第 1 式验算：$\boldsymbol{\eta}_1$ 得 $2+5-7-0=0$；$\boldsymbol{\eta}_2$ 得 $3+4-0-7=0$；再代原第 2 式：$\boldsymbol{\eta}_1$ 得 $4-25+21+0=0$，完全准确！`
            }
          },
          [
            ['不唯一提醒', '自己算出的基础解系和参考答案不一样，是不是算错了？', '==不一定错！== 就像空间有无数组基，基础解系也不唯一。只要你算出的解满足：① 代回原方程全成立；② 彼此线性无关；③ 个数 $=n-r$，就 100% 满分！']
          ],
          [
            {
              q: '已知 $\\boldsymbol{\\eta}_1,\\boldsymbol{\\eta}_2$ 是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的基础解系，则下列向量组中==仍为基础解系==的是？',
              opts: ['$\\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2$', '$\\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_1-\\boldsymbol{\\eta}_2$', '$\\boldsymbol{\\eta}_1,\\ \\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2$', '$\\boldsymbol{\\eta}_1,\\ \\boldsymbol{0}$'],
              ans: 1,
              exp: '变换系数阵 $\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ 行列式为 $-2\\neq 0$，故 $\\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_1-\\boldsymbol{\\eta}_2$ 是 2 个线性无关的解，仍为基础解系！'
            },
            {
              q: '已知 4 元齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的基础解系为 $\\boldsymbol{\\eta}_1=(1,0,1,0)^{\\mathrm{T}},\\ \\boldsymbol{\\eta}_2=(0,1,0,1)^{\\mathrm{T}}$，则一个满足条件的系数矩阵 $\\boldsymbol{A}$ 可以是？',
              opts: [
                '$\\begin{pmatrix}1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & 1 & 0 & 0\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & -1 & 1 & -1\\end{pmatrix}$'
              ],
              ans: 0,
              exp: '把 $\\boldsymbol{\\eta}_1^{\\mathrm{T}},\\boldsymbol{\\eta}_2^{\\mathrm{T}}$ 作为系数行解方程 $\\begin{cases}a_1+a_3=0\\\\a_2+a_4=0\\end{cases}$，取两个线性无关解 $(1,0,-1,0)$ 与 $(0,1,0,-1)$ 排成矩阵 $\\boldsymbol{A}$ 即可！'
            },
            {
              q: '设 $\\boldsymbol{\\eta}_1, \\boldsymbol{\\eta}_2, \\boldsymbol{\\eta}_3$ 是齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的一个基础解系，则下列向量组中==不能==构成该方程组基础解系的是？',
              opts: [
                '$\\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_2+\\boldsymbol{\\eta}_3,\\ \\boldsymbol{\\eta}_3+\\boldsymbol{\\eta}_1$',
                '$\\boldsymbol{\\eta}_1-\\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_2-\\boldsymbol{\\eta}_3,\\ \\boldsymbol{\\eta}_3-\\boldsymbol{\\eta}_1$',
                '$\\boldsymbol{\\eta}_1,\\ \\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2,\\ \\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2+\\boldsymbol{\\eta}_3$',
                '$2\\boldsymbol{\\eta}_1,\\ \\boldsymbol{\\eta}_1+\\boldsymbol{\\eta}_2,\\ -\\boldsymbol{\\eta}_3$'
              ],
              ans: 1,
              exp: 'B 中三个向量相加恰好等于 $\\boldsymbol{0}$（线性相关！），因此不能构成基础解系；其余三组的组合系数行列式分别为 $2, 1, -2$（均非零），皆线性无关！'
            },
            {
              q: '设 $n$ 阶矩阵 $\\boldsymbol{A}, \\boldsymbol{B}$ 满足 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{O}$ 且 $\\boldsymbol{B}\\neq\\boldsymbol{O}$，则由此必可推出？',
              opts: [
                '$|\\boldsymbol{A}|\\neq 0$ 且 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})>n$',
                '$|\\boldsymbol{A}|=0$ 且 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})\\le n$',
                '$\\boldsymbol{A}=\\boldsymbol{O}$',
                '$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$'
              ],
              ans: 1,
              exp: '$\\boldsymbol{B}$ 的列向量皆为 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解，因 $\\boldsymbol{B}\\neq\\boldsymbol{O}$ 故有非零解（$|\\boldsymbol{A}|=0$），且 $\\mathrm{r}(\\boldsymbol{B})\\le$ 解空间维数 $n-\\mathrm{r}(\\boldsymbol{A})$，即 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{B})\\le n$！'
            }
          ],
          [
            {
              tag: '逆向题型',
              title: '已知基础解系反求齐次线性方程组（对偶转置法）',
              tip: '已知基础解系 $\\boldsymbol{\\eta}_1,\\dots,\\boldsymbol{\\eta}_t$ 反求方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$，本质就是**把方程系数 $(a_1,\\dots,a_n)$ 当成未知数，解以 $\\boldsymbol{\\eta}_i^{\\mathrm{T}}$ 为行的齐次方程组**！',
              steps: [
                '将已知的 $t$ 个基础解向量==横着排成 $t\\times n$ 矩阵 $\\boldsymbol{H}=\\begin{pmatrix}\\boldsymbol{\\eta}_1^{\\mathrm{T}} \\\\ \\vdots \\\\ \\boldsymbol{\\eta}_t^{\\mathrm{T}}\\end{pmatrix}$==。',
                '求解齐次线性方程组 ==$\\boldsymbol{H}\\boldsymbol{a} = \\boldsymbol{0}$==，求出它的基础解系 $\\boldsymbol{a}_1,\\dots,\\boldsymbol{a}_{n-t}$。',
                '把 $\\boldsymbol{a}_1^{\\mathrm{T}},\\dots,\\boldsymbol{a}_{n-t}^{\\mathrm{T}}$ 作为行系数写回方程组，即为所求（且方程个数最少）的齐次线性方程组！'
              ],
              example: {
                problem: String.raw`求一个以 $\boldsymbol{\eta}_1=(1,1,0,-1)^{\mathrm{T}}$，$\boldsymbol{\eta}_2=(2,1,1,0)^{\mathrm{T}}$ 为基础解系的齐次线性方程组。`,
                derivation: [
                  String.raw`把 $\boldsymbol{\eta}_1^{\mathrm{T}}, \boldsymbol{\eta}_2^{\mathrm{T}}$ 横排成 $\boldsymbol{H}$ 并化行最简形：$$\boldsymbol{H}=\begin{pmatrix}1 & 1 & 0 & -1 \\ 2 & 1 & 1 & 0\end{pmatrix} \xrightarrow{\mathrm{r}_2-2\mathrm{r}_1} \begin{pmatrix}1 & 1 & 0 & -1 \\ 0 & -1 & 1 & 2\end{pmatrix} \xrightarrow{\substack{-\mathrm{r}_2 \\ \mathrm{r}_1+\mathrm{r}_2}} \begin{pmatrix}1 & 0 & 1 & 1 \\ 0 & 1 & -1 & -2\end{pmatrix}.$$`,
                  String.raw`求 $\boldsymbol{H}\boldsymbol{a}=\boldsymbol{0}$ 的基础解系（$a_1=-a_3-a_4,\ a_2=a_3+2a_4$）：取 $(a_3,a_4)=(1,0)$ 与 $(0,1)$，得 $\boldsymbol{a}_1=(-1,1,1,0)^{\mathrm{T}}$，$\boldsymbol{a}_2=(-1,2,0,1)^{\mathrm{T}}$。`,
                  String.raw`写出所求齐次方程组：$$\begin{cases}-x_1 + x_2 + x_3 = 0, \\ -x_1 + 2x_2 + x_4 = 0.\end{cases}$$`
                ],
                verify: String.raw`代回验证：$\boldsymbol{\eta}_1$ 代入得 $-1+1+0=0$、$-1+2-1=0$；$\boldsymbol{\eta}_2$ 代入得 $-2+1+1=0$、$-2+2+0=0$，且系数阵秩 $=2=4-2$，满分！`
              }
            }
          ]
        )
      ]),

      // ==================== 3.3 非齐次线性方程组 ====================
      S('s3-3', '3.3', '非齐次线性方程组', [
        T('t3-3-1', '3.3.1', '非齐次线性方程组的相容性',
          '定理 3.4 用系数矩阵秩 $\\mathrm{r}(\\boldsymbol{A})$ 与增广矩阵秩 $\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})$ 的关系，彻底刻画了非齐次方程组“无解、唯一解、无穷多解”三大命运。',
          [
            '==定理 3.4（相容性判别总定理）==：对 $m\\times n$ 非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$：',
            {
              table: {
                headers: ['解的情况', '秩的充要条件', '行阶梯形标志'],
                rows: [
                  ['==无解（不相容）==', '==$\\mathrm{r}(\\boldsymbol{A}) < \\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})$==（即 $\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})=\\mathrm{r}(\\boldsymbol{A})+1$）', '出现矛盾行 $(0,\\dots,0\\mid d)\\ (d\\neq 0)$'],
                  ['==有唯一解==', '==$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b}) = n$==', '无矛盾行，且系数块有 $n$ 个非零首元（无自由未知量）'],
                  ['==有无穷多解==', '==$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b}) = r < n$==', '无矛盾行，且含 ==$n-r$== 个自由未知量']
                ]
              }
            },
            '==关键推论==：$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 对==任意==右端 $\\boldsymbol{b}\\in\\mathbb{R}^m$ 都有解 $\\iff$ ==$\\boldsymbol{A}$ 行满秩（$\\mathrm{r}(\\boldsymbol{A})=m$）==！'
          ],
          {
            tag: '期末压轴大题',
            title: '含参数非齐次线性方程组的分类讨论与求解（教材例 3.9）',
            tip: '若系数阵为方阵，可先算 ==$|\\boldsymbol{A}|$== 锁定唯一解条件与临界参数值；若为非方阵（如 4 方程 4 未知量但带双参 $p,q$），直接对增广阵 $(\\boldsymbol{A}\\mid\\boldsymbol{b})$ 做==不含参除数的初等行变换==化阶梯形再看底行！',
            steps: [
              '写出增广矩阵 $(\\boldsymbol{A}\\mid\\boldsymbol{b})$，优先把不含参数且首元为 $1$ 的行换到顶行。',
              '仅用初等行变换化为行阶梯形（==绝不要除以可能为零的含参因式！==），让参数尽量聚集在最末一两行。',
              '盯住最末几行：按系数元 $=0 / \\neq 0$ 与右端元 $=0 / \\neq 0$ 分三种情况（无解、唯一解、无穷多解）逐一讨论。',
              '将“无穷多解”的参数值代回行阶梯形，化行最简形写出完整通解！'
            ],
            example: {
              problem: String.raw`（教材例 3.9）设 $p, q$ 为参数，问方程组 $\begin{cases}x_1-3x_2-5x_3+2x_4=-1, \\ x_1+x_2+px_3+4x_4=1, \\ x_1-x_2-2x_3+3x_4=0, \\ x_1+7x_2+10x_3+7x_4=q\end{cases}$ 何时无解、唯一解、无穷多解？并在无穷多解时求通解。`,
              derivation: [
                String.raw`对增广阵作初等行变换（先以第 1 行消第 1 列，再换第 3 行到第 2 行避免出现分母）：$$\left(\begin{array}{cccc|c}1 & -3 & -5 & 2 & -1 \\ 1 & 1 & p & 4 & 1 \\ 1 & -1 & -2 & 3 & 0 \\ 1 & 7 & 10 & 7 & q\end{array}\right) \xrightarrow{\mathrm{r}_i-\mathrm{r}_1} \left(\begin{array}{cccc|c}1 & -3 & -5 & 2 & -1 \\ 0 & 4 & p+5 & 2 & 2 \\ 0 & 2 & 3 & 1 & 1 \\ 0 & 10 & 15 & 5 & q+1\end{array}\right) \xrightarrow{\substack{\mathrm{r}_2\leftrightarrow\mathrm{r}_3 \\ \mathrm{r}_3-2\mathrm{r}_2 \\ \mathrm{r}_4-5\mathrm{r}_2}} \left(\begin{array}{cccc|c}1 & -3 & -5 & 2 & -1 \\ 0 & 2 & 3 & 1 & 1 \\ 0 & 0 & p-1 & 0 & 0 \\ 0 & 0 & 0 & 0 & q-4\end{array}\right).$$`,
                String.raw`观察末两行（注意第 4 列始终缺主元，系数阵秩至多为 3，故**永无唯一解**！）：
- 当 $q \neq 4$ 时，第 4 行为 $(0,0,0,0\mid q-4)$，$\mathrm{r}(\boldsymbol{A})<\mathrm{r}(\boldsymbol{A},\boldsymbol{b})$，**无解**；
- 当 $q = 4$ 且 $p \neq 1$ 时，$\mathrm{r}(\boldsymbol{A})=\mathrm{r}(\boldsymbol{A},\boldsymbol{b})=3 < 4$，**有无穷多解**（1 个自由未知量 $x_4$），由第 3 行得 $x_3=0$，化简前两行得通解 $\boldsymbol{x}=\left(\frac{1}{2},\frac{1}{2},0,0\right)^{\mathrm{T}} + c\left(-\frac{1}{2},-\frac{1}{2},0,1\right)^{\mathrm{T}}$；
- 当 $q = 4$ 且 $p = 1$ 时，$\mathrm{r}(\boldsymbol{A})=\mathrm{r}(\boldsymbol{A},\boldsymbol{b})=2 < 4$，**有无穷多解**（2 个自由未知量 $x_3,x_4$），通解 $\boldsymbol{x}=\left(\frac{1}{2},\frac{1}{2},0,0\right)^{\mathrm{T}} + c_1\left(\frac{1}{2},-\frac{3}{2},1,0\right)^{\mathrm{T}} + c_2\left(-\frac{1}{2},-\frac{1}{2},0,1\right)^{\mathrm{T}}$。`
              ],
              verify: String.raw`本题堪称双参讨论典范：因为第 4 列本身无主元，所以永远不会出现唯一解；分 $q\neq 4$、$q=4,p\neq 1$、$q=4,p=1$ 三档不重不漏！`
            }
          },
          [
            ['避坑提醒', '含参方阵何时先算 $|\\boldsymbol{A}|$？', '当方程组是方阵（$m=n$）且参数分布分散时，先算 $|\\boldsymbol{A}|$ 可以一锤定音：$|\\boldsymbol{A}|\\neq 0$ 时必有唯一解！然后再把使 $|\\boldsymbol{A}|=0$ 的那几个具体参数代回增广矩阵做行变换区分“无解”和“无穷多解”，极不易算错！']
          ],
          [
            {
              q: '若非齐次线性方程组 $\\boldsymbol{A}_{m\\times n}\\boldsymbol{x}=\\boldsymbol{b}$ 有无穷多解，则其导出齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 必？',
              opts: ['仅有零解', '有非零解', '无解', '无法确定'],
              ans: 1,
              exp: '非齐次有无穷多解 $\\implies \\mathrm{r}(\\boldsymbol{A}) = r < n \\implies$ 导出齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 必有非零解（且基础解系含 $n-r$ 个解）！'
            },
            {
              q: '设 $\\boldsymbol{A}$ 是 $3\\times 4$ 矩阵，且 $\\mathrm{r}(\\boldsymbol{A})=3$，则对任意 $\\boldsymbol{b}\\in\\mathbb{R}^3$，非齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的解的情况是？',
              opts: ['必有唯一解', '必有无穷多解', '可能无解', '必仅有零解'],
              ans: 1,
              exp: '$\\boldsymbol{A}$ 行满秩（$3=\\mathrm{r}(\\boldsymbol{A})\\le\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})\\le 3$），故对任意 $\\boldsymbol{b}$ 恒相容；又因 $r=3 < n=4$，故必有无穷多解！'
            },
            {
              q: '设 $\\boldsymbol{\\gamma}_1, \\boldsymbol{\\gamma}_2, \\boldsymbol{\\gamma}_3$ 均为非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}\\ (\\boldsymbol{b}\\neq\\boldsymbol{0})$ 的解，则下列组合中仍为 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的解的是？',
              opts: [
                '$\\boldsymbol{\\gamma}_1 + \\boldsymbol{\\gamma}_2 - 2\\boldsymbol{\\gamma}_3$',
                '$2\\boldsymbol{\\gamma}_1 - 3\\boldsymbol{\\gamma}_2 + 2\\boldsymbol{\\gamma}_3$',
                '$\\boldsymbol{\\gamma}_1 + \\boldsymbol{\\gamma}_2 + \\boldsymbol{\\gamma}_3$',
                '$\\frac{1}{2}\\boldsymbol{\\gamma}_1 + \\frac{1}{2}\\boldsymbol{\\gamma}_2 - \\boldsymbol{\\gamma}_3$'
              ],
              ans: 1,
              exp: '特解加权组合为非齐次解的充要条件是系数之和等于 $1$：B 中 $2-3+2=1$（而 A、D 系数和为 $0$ 是导出齐次解，C 系数和为 $3$）！'
            },
            {
              q: '已知 4 元非齐次线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的系数矩阵秩 $\\mathrm{r}(\\boldsymbol{A})=2$，若 $\\boldsymbol{\\gamma}_1, \\boldsymbol{\\gamma}_2, \\boldsymbol{\\gamma}_3$ 是它的三个线性无关的解，则其全部通解为（$c_1,c_2\\in\\mathbb{R}$）？',
              opts: [
                '$\\boldsymbol{x} = c_1\\boldsymbol{\\gamma}_1 + c_2\\boldsymbol{\\gamma}_2$',
                '$\\boldsymbol{x} = \\boldsymbol{\\gamma}_1 + c_1(\\boldsymbol{\\gamma}_2 - \\boldsymbol{\\gamma}_1) + c_2(\\boldsymbol{\\gamma}_3 - \\boldsymbol{\\gamma}_1)$',
                '$\\boldsymbol{x} = \\boldsymbol{\\gamma}_1 + c_1(\\boldsymbol{\\gamma}_2 + \\boldsymbol{\\gamma}_3)$',
                '$\\boldsymbol{x} = \\boldsymbol{\\gamma}_1 + \\boldsymbol{\\gamma}_2 + c_1(\\boldsymbol{\\gamma}_3 - \\boldsymbol{\\gamma}_1)$'
              ],
              ans: 1,
              exp: '导出齐次解空间维数为 $n-r=4-2=2$；由 $\\boldsymbol{\\gamma}_1,\\boldsymbol{\\gamma}_2,\\boldsymbol{\\gamma}_3$ 线性无关知 $\\boldsymbol{\\gamma}_2-\\boldsymbol{\\gamma}_1$ 与 $\\boldsymbol{\\gamma}_3-\\boldsymbol{\\gamma}_1$ 线性无关且皆为齐次解，正好构成基础解系！'
            }
          ]
        ),

        T('t3-3-2', '3.3.2', '非齐次线性方程组的解的结构',
          '非齐次方程组的通解 = “任意一个特解 + 对应齐次方程组的全部通解”，几何上是把齐次解空间沿特解平移！',
          [
            '==解的叠加与差值性质==：① 非齐次方程组的==两个解之差==（$\\boldsymbol{\\gamma}_1-\\boldsymbol{\\gamma}_2$）必为导出齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解；② 非齐次特解 + 齐次解 = 非齐次解。',
            '==核心通解结构公式==：设 $\\boldsymbol{\\gamma}_0$ 是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的一个特解，$\\boldsymbol{\\eta}_1,\\dots,\\boldsymbol{\\eta}_{n-r}$ 是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的基础解系，则 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的全部通解为：',
            { label: '非齐次线性方程组通解结构', formula: String.raw`$$\boldsymbol{x} = \boldsymbol{\gamma}_0 + c_1\boldsymbol{\eta}_1 + c_2\boldsymbol{\eta}_2 + \cdots + c_{n-r}\boldsymbol{\eta}_{n-r} \qquad (c_1,\dots,c_{n-r}\in\mathbb{R})$$` },
            '==特解加权组合必背准则（高频选择填空！）==：若 $\\boldsymbol{\\gamma}_1,\\dots,\\boldsymbol{\\gamma}_k$ 都是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}\\ (\\boldsymbol{b}\\neq\\boldsymbol{0})$ 的解，则线性组合 $\\sum_{i=1}^k c_i\\boldsymbol{\\gamma}_i$：',
            '• 是==非齐次解== $\\iff$ ==系数之和 $\\sum_{i=1}^k c_i = 1$==；  • 是==导出齐次解== $\\iff$ ==系数之和 $\\sum_{i=1}^k c_i = 0$==！'
          ],
          {
            tag: '抽象拼通解',
            title: '由已知特解直接组装非齐次通解（教材例 3.12 抽象题套路）',
            tip: '题目不给具体矩阵，只给若干特解 $\\boldsymbol{\\gamma}_1,\\boldsymbol{\\gamma}_2,\\boldsymbol{\\gamma}_3$ 和秩 $\\mathrm{r}(\\boldsymbol{A})$ 时：==随便留一个 $\\boldsymbol{\\gamma}_1$ 当特解，用其余特解减去 $\\boldsymbol{\\gamma}_1$ 拼出齐次基础解系！==',
            steps: [
              '算出所需基础解系个数 ==$t = n - \\mathrm{r}(\\boldsymbol{A})$==。',
              '任取一个已知特解 $\\boldsymbol{\\gamma}_1$ 作为通解里的特解 $\\boldsymbol{\\gamma}_0$。',
              '构造差向量 $\\boldsymbol{\\gamma}_2-\\boldsymbol{\\gamma}_1,\\ \\boldsymbol{\\gamma}_3-\\boldsymbol{\\gamma}_1,\\dots$，它们全是齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解；验证其中恰好有 $t$ 个线性无关，即构成基础解系！',
              '拼出最终通解：$\\boldsymbol{x} = \\boldsymbol{\\gamma}_1 + c_1(\\boldsymbol{\\gamma}_2-\\boldsymbol{\\gamma}_1) + \\cdots + c_t(\\boldsymbol{\\gamma}_{t+1}-\\boldsymbol{\\gamma}_1)$！'
            ],
            example: {
              problem: String.raw`设 4 元非齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的系数矩阵秩 $\mathrm{r}(\boldsymbol{A})=2$，已知 $\boldsymbol{\gamma}_1=(1,2,3,4)^{\mathrm{T}}$，$\boldsymbol{\gamma}_2=(2,3,4,5)^{\mathrm{T}}$，$\boldsymbol{\gamma}_3=(1,3,5,7)^{\mathrm{T}}$ 均为其解，求该方程组的通解。`,
              derivation: [
                String.raw`因 $n=4,\ \mathrm{r}(\boldsymbol{A})=2$，导出齐次方程组基础解系应含 $4-2=2$ 个线性无关解。`,
                String.raw`作差得两个齐次解：$$\boldsymbol{\eta}_1 = \boldsymbol{\gamma}_2 - \boldsymbol{\gamma}_1 = (1,1,1,1)^{\mathrm{T}}, \qquad \boldsymbol{\eta}_2 = \boldsymbol{\gamma}_3 - \boldsymbol{\gamma}_1 = (0,1,2,3)^{\mathrm{T}}.$$`,
                String.raw`显然 $\boldsymbol{\eta}_1, \boldsymbol{\eta}_2$ 不成比例（线性无关），故构成 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系！`,
                String.raw`于是通解为：$$\boldsymbol{x} = (1,2,3,4)^{\mathrm{T}} + c_1(1,1,1,1)^{\mathrm{T}} + c_2(0,1,2,3)^{\mathrm{T}} \quad (c_1, c_2\in\mathbb{R}).$$`
              ],
              verify: String.raw`检查当 $c_1=c_2=0$ 得 $\boldsymbol{\gamma}_1$；$c_1=1,c_2=0$ 得 $\boldsymbol{\gamma}_2$；$c_1=0,c_2=1$ 得 $\boldsymbol{\gamma}_3$，全部命中！`
            }
          },
          [
            ['极易出错', '“线性无关的非齐次特解个数”与“齐次基础解系个数”差 1！', '如果 $\\mathrm{r}(\\boldsymbol{A})=r$，那么齐次基础解系有 ==$n-r$== 个向量，而非齐次方程组最多可以有 ==$n-r+1$== 个线性无关的特解！（因为通解是 $n-r$ 维仿射平面，过 $n-r+1$ 个不共面的点！）']
          ],
          [
            {
              q: '已知 $\\boldsymbol{\\gamma}_1, \\boldsymbol{\\gamma}_2, \\boldsymbol{\\gamma}_3$ 是非齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}\\ (\\boldsymbol{b}\\neq\\boldsymbol{0})$ 的三个解，则下列向量中==仍是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的解==的是？',
              opts: ['$\\boldsymbol{\\gamma}_1 + \\boldsymbol{\\gamma}_2 + \\boldsymbol{\\gamma}_3$', '$2\\boldsymbol{\\gamma}_1 - \\boldsymbol{\\gamma}_2$', '$\\boldsymbol{\\gamma}_1 - 2\\boldsymbol{\\gamma}_2 + \\boldsymbol{\\gamma}_3$', '$\\frac{1}{2}\\boldsymbol{\\gamma}_1 + \\frac{1}{2}\\boldsymbol{\\gamma}_2 + \\boldsymbol{\\gamma}_3$'],
              ans: 1,
              exp: '检查系数和：A 为 3；B 为 $2-1=1$（是非齐次解！）；C 为 $1-2+1=0$（是齐次解）；D 为 2。故仅 B 正确！'
            },
            {
              q: '设 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3)$，已知 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2$ 线性无关，且 $\\boldsymbol{\\alpha}_1=2\\boldsymbol{\\alpha}_2-\\boldsymbol{\\alpha}_3$，$\\boldsymbol{\\beta}=\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2+\\boldsymbol{\\alpha}_3$，则 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{\\beta}$ 的通解为？',
              opts: [
                '$(1,1,1)^{\\mathrm{T}} + k(1,-2,1)^{\\mathrm{T}}$',
                '$(1,1,1)^{\\mathrm{T}} + k(1,2,-1)^{\\mathrm{T}}$',
                '$(1,-2,1)^{\\mathrm{T}} + k(1,1,1)^{\\mathrm{T}}$',
                '仅有唯一解 $(1,1,1)^{\\mathrm{T}}$'
              ],
              ans: 0,
              exp: '（教材例 3.12 原题！）由 $\\boldsymbol{\\beta}=\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2+\\boldsymbol{\\alpha}_3$ 得特解 $(1,1,1)^{\\mathrm{T}}$；由 $\\boldsymbol{\\alpha}_1-2\\boldsymbol{\\alpha}_2+\\boldsymbol{\\alpha}_3=\\boldsymbol{0}$ 得齐次解 $(1,-2,1)^{\\mathrm{T}}$；又 $\\mathrm{r}(\\boldsymbol{A})=2$，故通解为 A！'
            }
          ],
          [
            {
              tag: '高频题型',
              title: '求两个齐次线性方程组的公共解（联立法 & 代入法）',
              tip: '已知两方程组均以方程给出，直接**上下拼联立**求解；若一个给方程、一个已给通解，把**通解代入另一方程**求参数更快！',
              steps: [
                '**方法 A（联立法）**：均给系数矩阵 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 与 $\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$ 时，拼合 $\\begin{pmatrix}\\boldsymbol{A} \\\\ \\boldsymbol{B}\\end{pmatrix}\\boldsymbol{x}=\\boldsymbol{0}$ 直接化行最简形求基础解系。',
                '**方法 B（通解代入法）**：若方程组 (I) 的通解已写成 $\\boldsymbol{x}=c_1\\boldsymbol{\\eta}_1+c_2\\boldsymbol{\\eta}_2$，将其直接代入 (II) 的方程 $\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$ 求出 $c_1,c_2$ 满足的关系，代回即得公共解！',
                '（附：判定两齐次方程组==同解== $\\iff$ ==$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})=\\mathrm{r}\\begin{pmatrix}\\boldsymbol{A}\\\\\\boldsymbol{B}\\end{pmatrix}$==！）'
              ],
              example: {
                problem: String.raw`求齐次方程组 (I) $x_1+x_2-x_3=0$ 与 (II) 通解为 $\boldsymbol{x}=c_1(1,0,1)^{\mathrm{T}}+c_2(0,1,2)^{\mathrm{T}}$ 的公共解。`,
                derivation: [
                  String.raw`采用方法 B，把 (II) 的通解 $\boldsymbol{x}=(c_1,\ c_2,\ c_1+2c_2)^{\mathrm{T}}$ 直接代入方程 (I)：$$c_1 + c_2 - (c_1 + 2c_2) = 0 \implies -c_2 = 0 \implies c_2 = 0.$$`,
                  String.raw`将 $c_2=0$ 代回 (II) 的通解，立得全部公共解为 $\boldsymbol{x} = c_1(1,0,1)^{\mathrm{T}}\ (c_1\in\mathbb{R})$！`
                ],
                verify: String.raw`把 $(1,0,1)^{\mathrm{T}}$ 代入 (I)：$1+0-1=0$，且它本身在 (II) 的解空间内，两步秒杀！`
              }
            }
          ]
        ),

        T('t3-3-3', '3.3.3', '向量组的极大线性无关组的计算 (II)',
          '线性代数最实用万能算法之一！仅靠一次初等行变换化行最简形，同时搞定“求秩 + 找极大无关组 + 写线性表示 + 求矩阵满秩分解 $\\boldsymbol{A}=\\boldsymbol{B}\\boldsymbol{C}$”四件事！',
          [
            '==定理 3.6（列关系保真神定理）==：==初等行变换不改变矩阵的列向量之间的线性关系！== 设 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_n) \\xrightarrow{\\text{初等行变换}} \\boldsymbol{B}=(\\boldsymbol{\\beta}_1,\\dots,\\boldsymbol{\\beta}_n)$，则：',
            '• ==推论 3.3==：$\\boldsymbol{A}$ 的第 $i_1,\\dots,i_r$ 列是极大无关组 $\\iff$ $\\boldsymbol{B}$ 的第 $i_1,\\dots,i_r$ 列是极大无关组！',
            '• ==推论 3.4==：$\\boldsymbol{\\alpha}_j = k_1\\boldsymbol{\\alpha}_{i_1}+\\dots+k_r\\boldsymbol{\\alpha}_{i_r} \\iff \\boldsymbol{\\beta}_j = k_1\\boldsymbol{\\beta}_{i_1}+\\dots+k_r\\boldsymbol{\\beta}_{i_r}$！（**表示系数完全一字不差！**）',
            '==矩阵的满秩分解（教材 p.138）==：设 $\\mathrm{r}(\\boldsymbol{A}_{s\\times n})=r>0$，将 $\\boldsymbol{A}$ 仅用初等行变换化为行最简形 $\\boldsymbol{M}$；取 ==$\\boldsymbol{B}$ 为 $\\boldsymbol{A}$ 中对应 $\\boldsymbol{M}$ 非零首元列的 $r$ 列==（$s\\times r$ 列满秩），取 ==$\\boldsymbol{C}$ 为 $\\boldsymbol{M}$ 的前 $r$ 个非零行==（$r\\times n$ 行满秩），则直接有 ==$\\boldsymbol{A} = \\boldsymbol{B}\\boldsymbol{C}$==！'
          ],
          {
            tag: '四合一神算法',
            title: '行最简形法求极大无关组 + 写出其余向量的线性表示',
            tip: '把所有向量**竖着按列排**，**只做初等行变换**化到**行最简形 $\\boldsymbol{M}$**：主元列号指回原向量就是极大无关组，非主元列上方的数字直接就是线性表示系数！',
            steps: [
              '把待求向量组按列排成矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_n)$。',
              '==只作初等行变换==（严禁列变换！）将 $\\boldsymbol{A}$ 化为==行最简形 $\\boldsymbol{M}$==。',
              '找出 $\\boldsymbol{M}$ 中所有非零首元 $1$ 所在的列号 $i_1, i_2, \\dots, i_r$，则==原向量组中的 $\\boldsymbol{\\alpha}_{i_1},\\dots,\\boldsymbol{\\alpha}_{i_r}$== 就是一个极大无关组！',
              '对任意非主元列 $j$，读取 $\\boldsymbol{M}$ 的第 $j$ 列的前 $r$ 个元素 $(c_{1j}, c_{2j}, \\dots, c_{rj})^{\\mathrm{T}}$，直接写出：==$\\boldsymbol{\\alpha}_j = c_{1j}\\boldsymbol{\\alpha}_{i_1} + c_{2j}\\boldsymbol{\\alpha}_{i_2} + \\cdots + c_{rj}\\boldsymbol{\\alpha}_{i_r}$==！'
            ],
            example: {
              problem: String.raw`求向量组 $\boldsymbol{\alpha}_1=(1,-2,-1,-1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(-1,2,1,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_3=(2,-3,1,4)^{\mathrm{T}}$，$\boldsymbol{\alpha}_4=(3,-5,0,3)^{\mathrm{T}}$，$\boldsymbol{\alpha}_5=(0,1,2,4)^{\mathrm{T}}$ 的一个极大无关组，并用其线性表示其余向量。`,
              derivation: [
                String.raw`按列排成矩阵 $\boldsymbol{A}$ 并仅作初等行变换化行阶梯形：$$\boldsymbol{A}=\begin{pmatrix}1 & -1 & 2 & 3 & 0 \\ -2 & 2 & -3 & -5 & 1 \\ -1 & 1 & 1 & 0 & 2 \\ -1 & 1 & 4 & 3 & 4\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_2+2\mathrm{r}_1 \\ \mathrm{r}_3+\mathrm{r}_1 \\ \mathrm{r}_4+\mathrm{r}_1}} \begin{pmatrix}1 & -1 & 2 & 3 & 0 \\ 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 3 & 3 & 2 \\ 0 & 0 & 6 & 6 & 4\end{pmatrix}.$$`,
                String.raw`继续消元化为行最简形 $\boldsymbol{M}$：$$\xrightarrow{\substack{\mathrm{r}_3-3\mathrm{r}_2 \\ \mathrm{r}_4-6\mathrm{r}_2}} \begin{pmatrix}1 & -1 & 2 & 3 & 0 \\ 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 & -1 \\ 0 & 0 & 0 & 0 & -2\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_4-2\mathrm{r}_3 \\ -\mathrm{r}_3 \\ \mathrm{r}_2-\mathrm{r}_3 \\ \mathrm{r}_1-2\mathrm{r}_2}} \begin{pmatrix}1 & -1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0\end{pmatrix} = \boldsymbol{M}.$$`,
                String.raw`观察 $\boldsymbol{M}$ 的非零首元 $1$ 出现在第 **1、3、5 列**，故极大线性无关组为原向量组的 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_3, \boldsymbol{\alpha}_5$！`,
                String.raw`直接读取 $\boldsymbol{M}$ 第 2 列 $(-1,0,0)^{\mathrm{T}}$ 与第 4 列 $(1,1,0)^{\mathrm{T}}$，零计算量写出其余向量的线性表示：$$\boldsymbol{\alpha}_2 = -\boldsymbol{\alpha}_1, \qquad \boldsymbol{\alpha}_4 = \boldsymbol{\alpha}_1 + \boldsymbol{\alpha}_3.$$`
              ],
              verify: String.raw`代回原向量组验算：$\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_3=(1+2,-2-3,-1+1,-1+4)^{\mathrm{T}}=(3,-5,0,3)^{\mathrm{T}}=\boldsymbol{\alpha}_4$，分毫不差！`
            }
          },
          [
            ['三大禁区', '求极大无关组时最常扣分的 3 个错误', '① 做了==列变换==（会破坏列号与线性关系）；② 把==行最简形的列向量==当成极大无关组写出（必须写==原向量 $\\boldsymbol{\\alpha}_i$==！）；③ 忘记把其余向量也用极大无关组线性表示出来！']
          ],
          [
            {
              q: '矩阵 $\\boldsymbol{A}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3,\\boldsymbol{\\alpha}_4)$ 仅经初等行变换化为行最简形 $\\begin{pmatrix}1 & 2 & 0 & -1 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 0 & 0 & 0\\end{pmatrix}$，则下列等式必定成立的是？',
              opts: [
                '$\\boldsymbol{\\alpha}_4 = -\\boldsymbol{\\alpha}_1 + 3\\boldsymbol{\\alpha}_3$',
                '$\\boldsymbol{\\alpha}_4 = \\boldsymbol{\\alpha}_1 - 3\\boldsymbol{\\alpha}_3$',
                '$\\boldsymbol{\\alpha}_2 = 2\\boldsymbol{\\alpha}_3$',
                '$\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_2$ 是极大无关组'
              ],
              ans: 0,
              exp: '主元列是第 1、3 列，故极大无关组为 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_3$；读取第 4 列 $(-1,3)^{\\mathrm{T}}$ 立得 $\\boldsymbol{\\alpha}_4=-\\boldsymbol{\\alpha}_1+3\\boldsymbol{\\alpha}_3$（读取第 2 列得 $\\boldsymbol{\\alpha}_2=2\\boldsymbol{\\alpha}_1$）！'
            },
            {
              q: '若上述矩阵 $\\boldsymbol{A}$ 要写为满秩分解 $\\boldsymbol{A}=\\boldsymbol{B}\\boldsymbol{C}$，则矩阵 $\\boldsymbol{C}$ 可直接取为？',
              opts: [
                '$\\begin{pmatrix}1 & 2 & 0 & -1 \\\\ 0 & 0 & 1 & 3\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & 0 \\\\ 0 & 1\\end{pmatrix}$',
                '$\\begin{pmatrix}1 & 2 \\\\ 0 & 0 \\\\ 0 & 1\\end{pmatrix}$',
                '$(\\boldsymbol{\\alpha}_1, \\boldsymbol{\\alpha}_3)$'
              ],
              ans: 0,
              exp: '满秩分解 $\\boldsymbol{A}=\\boldsymbol{B}\\boldsymbol{C}$ 中，$\\boldsymbol{B}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_3)$ 是原矩阵主元列，$\\boldsymbol{C}$ 正是行最简形去掉全零行剩下的前 $r$ 行！'
            }
          ],
          [
            {
              tag: '教材特色算法',
              title: '矩阵的满秩分解 $\\boldsymbol{A} = \\boldsymbol{B}\\boldsymbol{C}$ 一步构造法（教材 p.138 例 3.14）',
              tip: '任意秩为 $r$ 的 $s\\times n$ 矩阵都可写成“列满秩 $\\boldsymbol{B}_{s\\times r}$ × 行满秩 $\\boldsymbol{C}_{r\\times n}$”，只需一次初等行变换化行最简形，5 秒直接切出来！',
              steps: [
                '对 $\\boldsymbol{A}$ 仅作初等行变换化为行最简形 $\\boldsymbol{M}$，记非零行数为 $r$，记录非零首元所在列号 $i_1,\\dots,i_r$。',
                '构造列满秩矩阵 ==$\\boldsymbol{B} = (\\boldsymbol{\\alpha}_{i_1}, \\dots, \\boldsymbol{\\alpha}_{i_r})$==（直接从**原矩阵 $\\boldsymbol{A}$** 挑出这 $r$ 列！）。',
                '构造行满秩矩阵 ==$\\boldsymbol{C}$==（直接取**行最简形 $\\boldsymbol{M}$** 的前 $r$ 个非零行！），即得 $\\boldsymbol{A}=\\boldsymbol{B}\\boldsymbol{C}$！'
              ],
              example: {
                problem: String.raw`求矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & 1 & 3 \\ 2 & 4 & 3 & 7 \\ -1 & -2 & 0 & -2\end{pmatrix}$ 的满秩分解 $\boldsymbol{A}=\boldsymbol{B}\boldsymbol{C}$。`,
                derivation: [
                  String.raw`化 $\boldsymbol{A}$ 为行最简形 $\boldsymbol{M}$：$$\boldsymbol{A} \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_1 \\ \mathrm{r}_3+\mathrm{r}_1}} \begin{pmatrix}1 & 2 & 1 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_3-\mathrm{r}_2 \\ \mathrm{r}_1-\mathrm{r}_2}} \begin{pmatrix}1 & 2 & 0 & 2 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0\end{pmatrix} = \boldsymbol{M}.$$`,
                  String.raw`主元列为第 1、3 列，故从原矩阵 $\boldsymbol{A}$ 取第 1、3 列作 $\boldsymbol{B}$，取 $\boldsymbol{M}$ 前 2 行作 $\boldsymbol{C}$：$$\boldsymbol{B} = \begin{pmatrix}1 & 1 \\ 2 & 3 \\ -1 & 0\end{pmatrix},\qquad \boldsymbol{C} = \begin{pmatrix}1 & 2 & 0 & 2 \\ 0 & 0 & 1 & 1\end{pmatrix}.$$`
                ],
                verify: String.raw`直接相乘验证：$\boldsymbol{B}\boldsymbol{C}=\begin{pmatrix}1&2&1&3\\2&4&3&7\\-1&-2&0&-2\end{pmatrix}=\boldsymbol{A}$，丝毫不差！`
              }
            }
          ]
        )
      ]),

      // ==================== 3.4 线性方程组的最佳近似解 *（独立节） ====================
      L('t3-4', '3.4', '线性方程组的最佳近似解 *',
        '面对实际测量中大量矛盾（不相容）的方程组，寻找使误差向量长度 $\\|\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}\\|$ 最小的最小二乘解，是数据拟合与机器学习线性回归的数学基石！',
        [
          '==最佳近似解（最小二乘解）==：对（可能不相容的）方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$，寻找 $\\boldsymbol{x}_0\\in\\mathbb{R}^n$ 使误差长度 ==$\\|\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}_0\\| = \\min_{\\boldsymbol{x}\\in\\mathbb{R}^n}\\|\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}\\|$== 达到最小。',
          '==几何正投影原理==：$\\boldsymbol{A}\\boldsymbol{x}_0$ 正是 $\\boldsymbol{b}$ 在 $\\boldsymbol{A}$ 的列空间（像空间）$V=\\{\\boldsymbol{A}\\boldsymbol{\\eta}\\}$ 上的==正投影==，充要条件是误差向量 $\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}_0$ 与 $\\boldsymbol{A}$ 的每一列都正交，即 $\\boldsymbol{A}^{\\mathrm{T}}(\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}_0)=\\boldsymbol{0}$！',
          { label: '最小二乘正规方程（法方程）与唯一解公式', formula: String.raw`$$\text{正规方程：}\ \boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}_0 = \boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}\quad(\text{恒相容！}); \qquad \text{当 }\boldsymbol{A}\text{ 列满秩时唯一解：}\ \boldsymbol{x}_0 = (\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})^{-1}\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}$$` },
          '==极小最小二乘解==：若 $\\boldsymbol{A}$ 非列满秩，正规方程有无穷多个最小二乘解，其中==向量长度 $\\|\\boldsymbol{x}_0\\|$ 最小==的那个唯一解称为极小最小二乘解。'
        ],
        {
          tag: '最小二乘算法',
          title: '构造正规方程 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$ 求最小二乘解（含数据直线拟合）',
          tip: '只要碰到“求矛盾方程组的最小二乘解”或“用直线 $y=kx+b$ 拟合实验数据点”，直接写出 $\\boldsymbol{A},\\boldsymbol{b}$，两边同左乘 $\\boldsymbol{A}^{\\mathrm{T}}$ 解正规方程！',
          steps: [
            '写出原不相容线性方程组的系数矩阵 $\\boldsymbol{A}$ 与右端列向量 $\\boldsymbol{b}$。',
            '计算对称方阵 ==$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$== 与列向量 ==$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$==。',
            '求解恒相容的方阵线性方程组 ==$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x} = \\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$==（高斯消元或直接求逆），即得全部最小二乘解！',
            '（若要求极小最小二乘解，将通解的平方和 $\\|\\boldsymbol{x}\\|^2$ 对自由参数求导令零，解出最优自由参数代回即可）。'
          ],
          example: {
            problem: String.raw`求不相容方程组 $\begin{cases}x_1 + x_2 = 2, \\ x_1 - x_2 = 1, \\ 2x_1 + x_2 = 3\end{cases}$ 的最小二乘解，并算出最小残差平方和。`,
            derivation: [
              String.raw`写出 $\boldsymbol{A}=\begin{pmatrix}1 & 1 \\ 1 & -1 \\ 2 & 1\end{pmatrix}$，$\boldsymbol{b}=\begin{pmatrix}2 \\ 1 \\ 3\end{pmatrix}$。`,
              String.raw`计算正规方程系数阵与右端：$$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A} = \begin{pmatrix}1 & 1 & 2 \\ 1 & -1 & 1\end{pmatrix}\begin{pmatrix}1 & 1 \\ 1 & -1 \\ 2 & 1\end{pmatrix} = \begin{pmatrix}6 & 2 \\ 2 & 3\end{pmatrix},\qquad \boldsymbol{A}^{\mathrm{T}}\boldsymbol{b} = \begin{pmatrix}1 & 1 & 2 \\ 1 & -1 & 1\end{pmatrix}\begin{pmatrix}2 \\ 1 \\ 3\end{pmatrix} = \begin{pmatrix}9 \\ 4\end{pmatrix}.$$`,
              String.raw`解 $2\times 2$ 正规方程 $\begin{pmatrix}6 & 2 \\ 2 & 3\end{pmatrix}\begin{pmatrix}x_1 \\ x_2\end{pmatrix} = \begin{pmatrix}9 \\ 4\end{pmatrix}$：$|\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}| = 18-4 = 14\neq 0$，由二阶逆公式得：$$\boldsymbol{x}_0 = \frac{1}{14}\begin{pmatrix}3 & -2 \\ -2 & 6\end{pmatrix}\begin{pmatrix}9 \\ 4\end{pmatrix} = \frac{1}{14}\begin{pmatrix}19 \\ 6\end{pmatrix} = \begin{pmatrix}\frac{19}{14} \\ \frac{3}{7}\end{pmatrix}.$$`
            ],
            verify: String.raw`算出残差 $\boldsymbol{r}=\boldsymbol{b}-\boldsymbol{A}\boldsymbol{x}_0=\left(\frac{3}{14}, \frac{1}{14}, -\frac{2}{14}\right)^{\mathrm{T}}$，验证正交性 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{r}=\frac{1}{14}(3+1-4,\ 3-1-2)^{\mathrm{T}}=\boldsymbol{0}$，绝对正确！最小残差平方和 $\|\boldsymbol{r}\|^2=\frac{14}{196}=\frac{1}{14}$。`
          }
        },
        [
          ['重要保证', '为什么正规方程 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$ 永远有解？', '因为对任意实矩阵，有 $\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}})=\\mathrm{r}(\\boldsymbol{A})$，又 $\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A})\\le \\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A},\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b})=\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}}(\\boldsymbol{A},\\boldsymbol{b}))\\le \\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}})$，两面夹逼必得秩相等！']
        ],
        [
          {
            q: '线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 有==唯一==最小二乘解的充要条件是？',
            opts: ['$\\boldsymbol{A}$ 行满秩', '$\\boldsymbol{A}$ 列满秩', '$\\boldsymbol{A}$ 是方阵', '$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 相容'],
            ans: 1,
            exp: '正规方程 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$ 有唯一解 $\\iff \\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 可逆 $\\iff \\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A})=n \\iff \\mathrm{r}(\\boldsymbol{A})=n$（即 $\\boldsymbol{A}$ 列满秩）！'
          },
          {
            q: '若 $\\boldsymbol{x}_0$ 是 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的最小二乘解，则误差向量 $\\boldsymbol{r}=\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}_0$ 必满足？',
            opts: ['$\\boldsymbol{A}\\boldsymbol{r}=\\boldsymbol{0}$', '$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{r}=\\boldsymbol{0}$', '$\\boldsymbol{r}=\\boldsymbol{0}$', '$\\boldsymbol{b}^{\\mathrm{T}}\\boldsymbol{r}=0$'],
            ans: 1,
            exp: '几何正投影条件 $\\boldsymbol{b}-\\boldsymbol{A}\\boldsymbol{x}_0$ 与 $\\boldsymbol{A}$ 的每一列都正交，写成矩阵形式正是 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{r}=\\boldsymbol{0}$！'
          }
        ]
      )
    ]
  });
})();
