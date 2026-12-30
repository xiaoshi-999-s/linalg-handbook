// 第5章 二次型（5.1 ~ 5.5 *） + 附录：全书知识大串联与万能计算速查
// 严格同步陈建龙等《线性代数（第三版）》目录、记号与核心例题
(function () {
  const { registerChapter, S, L, T } = window.LA_BOOK;

  // ==================== 第5章 二次型 ====================
  registerChapter({
    id: 'ch5',
    title: '第5章 二次型',
    desc: '二次型与对称矩阵表示、合同矩阵、正交变换法与拉格朗日配方法化标准形、惯性定理与规范形、正定二次型与奇异值分解(SVD)、二次曲面*。',
    poem: '对称矩阵二次型，相关理论总对应。是否合同有标准，惯性指数定分明。\n线面多姿无穷尽，分门别类看方程。坐标变换寻常事，斗转星移扭乾坤。',
    sections: [
      // ==================== 5.1 二次型及其矩阵表示 ====================
      S('s5-1', '5.1', '二次型及其矩阵表示', [
        T('t5-1-1', '5.1.1', '二次型的定义',
          '二次型是 $n$ 个变量的纯二次齐次多项式，与 $n$ 阶实对称矩阵构成严格的一一对应关系！',
          [
            '==定义==：含有 $n$ 个变量 $x_1, x_2, \\dots, x_n$ 的二次齐次多项式称为 $n$ 元==二次型==（本书默认实二次型）：',
            { label: '二次型的多项式与对称矩阵表示', formula: String.raw`$$f(x_1,\dots,x_n) = \sum_{i=1}^{n} a_{ii}x_i^2 + 2\sum_{1\le i < j\le n} a_{ij}x_ix_j = \boldsymbol{x}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}\qquad (\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A})$$` },
            '==一一对应填表口诀==：平方项 $c_i x_i^2$ 的系数原封不动填在==主对角元 $a_{ii}$==；交叉项 $d_{ij}x_ix_j$ 的系数==平分一半（除以 $2$）==分别填在对称位置 ==$a_{ij}=a_{ji}=\\frac{d_{ij}}{2}$==！',
            '==二次型的秩==：即其唯一对应的实对称矩阵的秩 ==$\\mathrm{r}(f) = \\mathrm{r}(\\boldsymbol{A})$==。',
            '==标准形==：仅含平方项、不含任何交叉项的二次型 $k_1y_1^2+k_2y_2^2+\\dots+k_ny_n^2$（对应对角矩阵）。'
          ],
          {
            tag: '互写基本功',
            title: '二次型多项式 $\\leftrightarrow$ 唯一对称矩阵 $\\boldsymbol{A}$ 快速互化（含非对称矩阵转对称化）',
            tip: '若题目给出 $\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}$ 而 $\\boldsymbol{B}$ 不是对称矩阵，则它对应的唯一对称矩阵必为 ==$\\boldsymbol{A} = \\frac{1}{2}(\\boldsymbol{B}+\\boldsymbol{B}^{\\mathrm{T}})$==！',
            steps: [
              '**多项式 $\\to$ 矩阵 $\\boldsymbol{A}$**：画出 $n\\times n$ 空阵；主对角填 $x_i^2$ 系数（缺平方项填 $0$）；其余位置 $(i,j)$ 和 $(j,i)$ 均填 $x_ix_j$ 系数的==一半==！',
              '**矩阵 $\\boldsymbol{A} \\to$ 多项式**：主对角元直接乘 $x_i^2$；上三角每个元素 $a_{ij}\\ (i<j)$ ==乘以 $2$== 后配 $x_ix_j$！',
              '**非对称阵 $\\boldsymbol{B}$ 纠偏**：教材习题 5 自测第 2 题高频坑——若给定非对称阵 $\\boldsymbol{B}$，必须先对称化 $\\boldsymbol{A}=\\frac{1}{2}(\\boldsymbol{B}+\\boldsymbol{B}^{\\mathrm{T}})$ 才是该二次型真正的矩阵！'
            ],
            example: {
              problem: String.raw`（教材习题 5 自测改编）① 写出二次型 $f(x_1,x_2,x_3) = x_1^2 - 3x_2^2 - 2x_1x_2 + 5x_1x_3 - 6x_2x_3$ 对应的对称矩阵 $\boldsymbol{A}$；② 求二次型 $\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix}1 & 2 & 3 \\ 0 & 1 & 2 \\ 1 & 0 & 3\end{pmatrix}\boldsymbol{x}$ 对应的对称矩阵。`,
              derivation: [
                String.raw`第①题：主对角元为 $(1, -3, 0)$（缺 $x_3^2$ 填 0！）；交叉项除以 2 得 $a_{12}=a_{21}=-1$、$a_{13}=a_{31}=\frac{5}{2}$、$a_{23}=a_{32}=-3$，故 $$\boldsymbol{A} = \begin{pmatrix}1 & -1 & \frac{5}{2} \\ -1 & -3 & -3 \\ \frac{5}{2} & -3 & 0\end{pmatrix}.$$`,
                String.raw`第②题：记给定非对称阵为 $\boldsymbol{B}$，对称化得：$$\boldsymbol{A} = \frac{1}{2}(\boldsymbol{B}+\boldsymbol{B}^{\mathrm{T}}) = \frac{1}{2}\left[\begin{pmatrix}1&2&3\\0&1&2\\1&0&3\end{pmatrix}+\begin{pmatrix}1&0&1\\2&1&0\\3&2&3\end{pmatrix}\right] = \begin{pmatrix}1 & 1 & 2 \\ 1 & 1 & 1 \\ 2 & 1 & 3\end{pmatrix}.$$`
              ],
              verify: String.raw`检查第②题展开：原式 $x_1^2+x_2^2+3x_3^2+2x_1x_2+(3+1)x_1x_3+2x_2x_3$，交叉项除以 2 正是 $1, 2, 1$！`
            }
          },
          [
            ['头号粗心错', '交叉项忘记除以 2 或写反系数！', '永远默念：“==多项式变矩阵，交叉项除以 2；矩阵变多项式，上三角乘以 2==”！特别注意像 $(a_1x_1+a_2x_2+a_3x_3)^2 = (\\boldsymbol{\\alpha}^{\\mathrm{T}}\\boldsymbol{x})^2 = \\boldsymbol{x}^{\\mathrm{T}}(\\boldsymbol{\\alpha}\\boldsymbol{\\alpha}^{\\mathrm{T}})\\boldsymbol{x}$，对应的对称矩阵就是秩 1 阵 $\\boldsymbol{\\alpha}\\boldsymbol{\\alpha}^{\\mathrm{T}}$！']
          ],
          [
            {
              q: '二次型 $f(x_1,x_2,x_3) = (x_1 + 2x_2 - x_3)^2$ 对应的实对称矩阵 $\\boldsymbol{A}$ 的秩 $\\mathrm{r}(\\boldsymbol{A}) =$',
              opts: ['$1$', '$2$', '$3$', '$0$'],
              ans: 0,
              exp: '记 $\\boldsymbol{\\alpha}=(1,2,-1)^{\\mathrm{T}}$，则 $f=(\\boldsymbol{\\alpha}^{\\mathrm{T}}\\boldsymbol{x})^2=\\boldsymbol{x}^{\\mathrm{T}}(\\boldsymbol{\\alpha}\\boldsymbol{\\alpha}^{\\mathrm{T}})\\boldsymbol{x}$，矩阵 $\\boldsymbol{A}=\\boldsymbol{\\alpha}\\boldsymbol{\\alpha}^{\\mathrm{T}}$ 是非零秩 1 矩阵，故秩为 $1$！'
            },
            {
              q: '对称矩阵 $\\boldsymbol{A}=\\begin{pmatrix}1 & -1 & 2 \\\\ -1 & 1 & 1 \\\\ 2 & 1 & 2\\end{pmatrix}$ 所对应的二次型为？',
              opts: [
                '$x_1^2+x_2^2+2x_3^2-x_1x_2+2x_1x_3+x_2x_3$',
                '$x_1^2+x_2^2+2x_3^2-2x_1x_2+4x_1x_3+2x_2x_3$',
                '$x_1^2+x_2^2+2x_3^2-2x_1x_2+2x_1x_3+2x_2x_3$',
                '$2x_1^2+2x_2^2+4x_3^2-2x_1x_2+4x_1x_3+2x_2x_3$'
              ],
              ans: 1,
              exp: '（教材习题 5 自测第 1 题！）主对角元直接作平方项系数 $1,1,2$；上三角元 $-1,2,1$ 均乘以 2 得交叉项 $-2x_1x_2+4x_1x_3+2x_2x_3$！'
            }
          ]
        ),

        T('t5-1-2', '5.1.2', '矩阵的合同',
          '对二次型作可逆线性变量替换 $\\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$，其矩阵就从 $\\boldsymbol{A}$ 变为 $\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$——这正是矩阵的“合同”关系！',
          [
            '==定义（矩阵合同）==：设 $\\boldsymbol{A},\\boldsymbol{B}$ 为 $n$ 阶方阵，若存在 $n$ 阶可逆矩阵 $\\boldsymbol{P}$ 使得 ==$\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P} = \\boldsymbol{B}$==，称 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ ==合同==，记作 ==$\\boldsymbol{A}\\simeq\\boldsymbol{B}$==。',
            '==线性变换与合同的对应==：对二次型 $f=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$ 作可逆线性变换 $\\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$，得到新二次型 $g(\\boldsymbol{y})=\\boldsymbol{y}^{\\mathrm{T}}(\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P})\\boldsymbol{y}$，故==二次型化标准形 $\\iff$ 找可逆矩阵 $\\boldsymbol{P}$ 使 $\\boldsymbol{A}$ 合同于对角矩阵==！',
            '==合同的基本性质==：① 满足自反、对称、传递性；② ==保持对称性==（与对称阵合同的矩阵必对称！）；③ ==保持秩不变==（$\\mathrm{r}(\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P})=\\mathrm{r}(\\boldsymbol{A})$）；④ ==定理 5.1==：任何实对称矩阵都合同于对角阵（因为存在正交阵 $\\boldsymbol{Q}$ 使 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{Q}^{-1}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{\\Lambda}$！）。'
          ],
          {
            tag: '变换追踪',
            title: '已知可逆线性变换 $\\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$ 求变换后的新二次型矩阵',
            tip: '牢记“$\\boldsymbol{x}=\\boldsymbol{P}\\boldsymbol{y}$ 代入得 $\\boldsymbol{B}=\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$”；如果题目反过来给的是 $\\boldsymbol{y}=\\boldsymbol{C}\\boldsymbol{x}$，必须先解出 $\\boldsymbol{x}=\\boldsymbol{C}^{-1}\\boldsymbol{y}$！',
            steps: [
              '确认变量替换方向是 ==$\\boldsymbol{x} = \\boldsymbol{P}\\boldsymbol{y}$==（旧变量用新变量表示！），检查 $|\\boldsymbol{P}|\\neq 0$。',
              '代入二次型 $\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x} = (\\boldsymbol{P}\\boldsymbol{y})^{\\mathrm{T}}\\boldsymbol{A}(\\boldsymbol{P}\\boldsymbol{y}) = \\boldsymbol{y}^{\\mathrm{T}}(\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P})\\boldsymbol{y}$。',
              '计算三阵乘积 ==$\\boldsymbol{B} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$== 即得新二次型矩阵。'
            ],
            example: {
              problem: String.raw`设二次型 $f(x_1,x_2)=x_1^2 + 4x_1x_2 + x_2^2$，作可逆线性变换 $\begin{cases}x_1 = y_1 - y_2, \\ x_2 = y_1 + y_2,\end{cases}$ 求变换后的二次型矩阵 $\boldsymbol{B}$ 与表达式。`,
              derivation: [
                String.raw`写出 $\boldsymbol{A}=\begin{pmatrix}1&2\\2&1\end{pmatrix}$，$\boldsymbol{P}=\begin{pmatrix}1&-1\\1&1\end{pmatrix}$（$|\boldsymbol{P}|=2\neq 0$ 可逆）。`,
                String.raw`计算 $\boldsymbol{B}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{P}$：$$\boldsymbol{B} = \begin{pmatrix}1&1\\-1&1\end{pmatrix}\begin{pmatrix}1&2\\2&1\end{pmatrix}\begin{pmatrix}1&-1\\1&1\end{pmatrix} = \begin{pmatrix}3&3\\1&-1\end{pmatrix}\begin{pmatrix}1&-1\\1&1\end{pmatrix} = \begin{pmatrix}6 & 0 \\ 0 & -2\end{pmatrix}.$$`,
                String.raw`因此变换后的二次型为标准形 $g(y_1,y_2) = 6y_1^2 - 2y_2^2$！`
              ],
              verify: String.raw`直接展开 $(y_1-y_2)^2 + 4(y_1^2-y_2^2) + (y_1+y_2)^2 = 6y_1^2 - 2y_2^2$，精准无误！`
            }
          },
          [
            ['三大关系辨析', '合同 $\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$ vs 相似 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}$', '仅当变换矩阵 $\\boldsymbol{P}$ 是==正交矩阵==（$\\boldsymbol{P}^{\\mathrm{T}}=\\boldsymbol{P}^{-1}$）时，合同变换与相似变换合二为一！一般可逆阵作合同变换==会改变特征值的具体数值==（例如上题特征值是 $3,-1$，合同后变成 $6,-2$），但==绝不改变特征值的正负号个数==（惯性定理！）！']
          ],
          [
            {
              q: '下列变换关系中，对任意实对称矩阵 $\\boldsymbol{A}$ 与可逆阵 $\\boldsymbol{P}$，$\\boldsymbol{B}=\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$ 与 $\\boldsymbol{A}$ ==不一定相同==的是？',
              opts: ['矩阵的秩', '对称性', '特征值的具体数值', '正、负特征值的个数'],
              ans: 2,
              exp: '一般合同变换保持秩、对称性和正负惯性指数（正负特征值个数），但会缩放特征值的绝对大小（只有正交变换才保持特征值本身不变）！'
            },
            {
              q: '若矩阵 $\\boldsymbol{A}$ 是实对称矩阵，而 $\\boldsymbol{B}$ 不是对称矩阵，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$？',
              opts: ['一定不合同', '可能合同', '一定不相似', '一定不等价'],
              ans: 0,
              exp: '因为 $(\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P})^{\\mathrm{T}} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{P} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}$，凡与对称阵合同的矩阵必仍是对称阵，故 $\\boldsymbol{A}$ 与非对称阵 $\\boldsymbol{B}$ 绝不合同！（注：教材例 5.7 原汁原味考点！）'
            }
          ]
        )
      ]),

      // ==================== 5.2 化二次型为标准形 ====================
      S('s5-2', '5.2', '化二次型为标准形', [
        T('t5-2-1', '5.2.1', '用正交变换化二次型为标准形',
          '正交变换 $\\boldsymbol{x}=\\boldsymbol{Q}\\boldsymbol{y}$ 既消灭了全部交叉项，又严格保持几何形状与尺度不变，所得标准形系数恰好就是 $\\boldsymbol{A}$ 的全部特征值！',
          [
            '==核心结论==：对任意实二次型 $f(\\boldsymbol{x})=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$，总存在正交变换 ==$\\boldsymbol{x}=\\boldsymbol{Q}\\boldsymbol{y}$==（$\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{Q}=\\boldsymbol{E}$），使其化为标准形：',
            { label: '正交变换标准形（系数 = 特征值！）', formula: String.raw`$$f(\boldsymbol{x}) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2 \qquad (\lambda_1,\dots,\lambda_n\text{ 为 }\boldsymbol{A}\text{ 的全部特征值})$$` },
            '==解题双向思维==：① **正向**：已知 $f$ 求正交变换 $\\boldsymbol{x}=\\boldsymbol{Q}\\boldsymbol{y}$ 与标准形 $\\iff$ 直接复用 4.6 节实对称矩阵正交对角化 5 步大法；② **逆向（期末高频！）**：已知 $f$ 经正交变换化为给定标准形 $c_1y_1^2+\\dots+c_ny_n^2$ 反求原二次型未知参数 $\\implies$ 立刻知道 ==$\\boldsymbol{A}$ 的全部特征值就是 $c_1,\\dots,c_n$==，用 ==$\\mathrm{tr}(\\boldsymbol{A})=\\sum c_i$==、==$|\\boldsymbol{A}|=\\prod c_i$== 与 ==$|c_k\\boldsymbol{E}-\\boldsymbol{A}|=0$== 秒解参数！'
          ],
          {
            tag: '高频双向大题',
            title: '已知正交变换后标准形反求参数 + 构造正交阵 $\\boldsymbol{Q}$（教材例 5.3）',
            tip: '看到“经正交变换化为标准形 $c_1y_1^2+c_2y_2^2+c_3y_3^2$”，马上圈出==“特征值就是 $c_1, c_2, c_3$”==！先用迹和行列式秒定参数，再求单位正交特征向量拼 $\\boldsymbol{Q}$！',
            steps: [
              '写出原二次型对应的实对称矩阵 $\\boldsymbol{A}$（含未知参数）以及标准形对应的对角阵 $\\boldsymbol{\\Lambda}=\\mathrm{diag}(c_1,\\dots,c_n)$。',
              '因正交变换即相似变换 $\\boldsymbol{Q}^{-1}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{\\Lambda}$，列方程 ==$\\mathrm{tr}(\\boldsymbol{A})=\\sum c_i$==、==$|\\boldsymbol{A}|=\\prod c_i$==（或直接代已知特征值 $|c_k\\boldsymbol{E}-\\boldsymbol{A}|=0$）解出全部未知参数！',
              '将参数代回 $\\boldsymbol{A}$，按 4.6 节标准步骤求出各特征值对应的单位正交特征向量 $\\boldsymbol{q}_1,\\dots,\\boldsymbol{q}_n$。',
              '按 $\\boldsymbol{\\Lambda}$ 的对角元顺序拼出 $\\boldsymbol{Q}=(\\boldsymbol{q}_1,\\dots,\\boldsymbol{q}_n)$，写出正交变换 $\\boldsymbol{x}=\\boldsymbol{Q}\\boldsymbol{y}$！'
            ],
            example: {
              problem: String.raw`（教材例 5.3）设二次型 $f(x_1,x_2,x_3) = x_1^2 + ax_2^2 + x_3^2 + 2bx_1x_2 + 2x_1x_3 + 2x_2x_3$ 经正交变换 $\boldsymbol{x}=\boldsymbol{Q}\boldsymbol{y}$ 化为 $y_2^2 + 4y_3^2$，求 $a, b$ 的值及正交矩阵 $\boldsymbol{Q}$。`,
              derivation: [
                String.raw`写出矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & b & 1 \\ b & a & 1 \\ 1 & 1 & 1\end{pmatrix}$ 与标准形对角阵 $\boldsymbol{\Lambda}=\mathrm{diag}(0, 1, 4)$（特征值为 $0, 1, 4$！）。`,
                String.raw`用迹定 $a$：$\mathrm{tr}(\boldsymbol{A}) = 1+a+1 = 0+1+4 = 5 \implies a = 3$！`,
                String.raw`用行列式定 $b$（因为 $0$ 是特征值，故 $|\boldsymbol{A}|=0$）：$$|\boldsymbol{A}| = \begin{vmatrix}1 & b & 1 \\ b & 3 & 1 \\ 1 & 1 & 1\end{vmatrix} \xlongequal{\mathrm{r}_1-\mathrm{r}_3} \begin{vmatrix}0 & b-1 & 0 \\ b & 3 & 1 \\ 1 & 1 & 1\end{vmatrix} = -(b-1)(b-1) = -(b-1)^2 = 0 \implies b = 1!$$`,
                String.raw`代回 $a=3, b=1$，分别解 $(0\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$、$(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$、$(4\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 并单位化，得：$$\boldsymbol{q}_1=\frac{1}{\sqrt{2}}(1,0,-1)^{\mathrm{T}},\quad \boldsymbol{q}_2=\frac{1}{\sqrt{3}}(1,-1,1)^{\mathrm{T}},\quad \boldsymbol{q}_3=\frac{1}{\sqrt{6}}(1,2,1)^{\mathrm{T}}.$$`,
                String.raw`按 $(0,1,4)$ 顺序拼得正交阵 $\boldsymbol{Q}=(\boldsymbol{q}_1,\boldsymbol{q}_2,\boldsymbol{q}_3)$，正交变换为 $\boldsymbol{x}=\boldsymbol{Q}\boldsymbol{y}$！`
              ],
              verify: String.raw`验算 $\boldsymbol{q}_1,\boldsymbol{q}_2,\boldsymbol{q}_3$ 两两内积全为 0，且 $\boldsymbol{A}(1,2,1)^{\mathrm{T}}=(4,8,4)^{\mathrm{T}}=4(1,2,1)^{\mathrm{T}}$，100% 精准！`
            }
          },
          [
            ['极易看漏', '标准形缺项说明对应特征值为 $0$！', '像上题标准形只写了 $y_2^2+4y_3^2$，意味着 $y_1^2$ 的系数是 ==$0$==，对应的对角阵是 $\\mathrm{diag}(0,1,4)$，拼接 $\\boldsymbol{Q}$ 时==第 1 列必须放属于 $\\lambda=0$ 的单位特征向量==！']
          ],
          [
            {
              q: '已知二次型 $f(x_1,x_2,x_3) = a(x_1^2+x_2^2+x_3^2) + 4x_1x_2 + 4x_1x_3 + 4x_2x_3$ 经正交变换化为 $6y_1^2$，则 $a =$',
              opts: ['$1$', '$2$', '$3$', '$6$'],
              ans: 1,
              exp: '（教材习题 5 自测第 7 题！）正交变换后特征值为 $6, 0, 0$，由迹相等得 $\\mathrm{tr}(\\boldsymbol{A}) = 3a = 6+0+0 = 6 \\implies a = 2$！（验证 $a=2$ 时矩阵全为 2，秩 1，特征值正是 $6,0,0$！）'
            },
            {
              q: '用正交变换化二次型为标准形时，关于所得标准形的平方项系数，下列说法正确的是？',
              opts: ['只能是 $1, -1, 0$', '必然是矩阵 $\\boldsymbol{A}$ 的全部特征值（忽略排列次序）', '与配方法得到的系数完全相同', '一定是全正数'],
              ans: 1,
              exp: '正交变换同时是相似变换，因此标准形对角元唯一由 $\\boldsymbol{A}$ 的特征值决定（仅排列次序可调）；而一般配方法只保正负个数，系数具体大小会变！'
            },
            {
              q: '已知二次型 $f(x_1,x_2,x_3) = x_1^2 + x_2^2 + x_3^2 + 2a(x_1x_2 + x_1x_3 + x_2x_3)$ 经正交变换化为 $f = 3y_1^2$，则实数 $a =$',
              opts: ['$-1$', '$0$', '$1$', '$2$'],
              ans: 2,
              exp: '矩阵 $\\boldsymbol{A}=(1-a)\\boldsymbol{E}+a\\boldsymbol{J}_3$ 的特征值为 $1+2a,\\ 1-a,\\ 1-a$；标准形 $3y_1^2$ 表明特征值为 $3,0,0$，故 $1-a=0\\implies a=1$（验算 $1+2a=3$）！'
            },
            {
              q: '在单位球面 $\\|\\boldsymbol{x}\\|=1$（$x_1^2+x_2^2+x_3^2=1$）约束下，实二次型 $f(\\boldsymbol{x})=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$ 的最大值与最小值分别等于 $\\boldsymbol{A}$ 的？',
              opts: ['最大主对角元与最小主对角元', '最大特征值与最小特征值', '行列式 $|\\boldsymbol{A}|$ 与迹 $\\mathrm{tr}(\\boldsymbol{A})$', '正惯性指数 $p$ 与负惯性指数 $q$'],
              ans: 1,
              exp: '正交变换 $\\boldsymbol{x}=\\boldsymbol{Q}\\boldsymbol{y}$ 保长度 $\\|\\boldsymbol{y}\\|=\\|\\boldsymbol{x}\\|=1$，故 $f=\\sum \\lambda_i y_i^2 \\in [\\lambda_{\\min},\\ \\lambda_{\\max}]$，在对应特征向量处精确取到最大、最小特征值！'
            }
          ]
        ),

        T('t5-2-2', '5.2.2', '用配方法化二次型为标准形',
          '当题目只要求“用可逆线性变换（不要求正交）化标准形”或只需判断正负惯性指数时，拉格朗日配方法比算特征值快得多、算力省十倍！',
          [
            '==拉格朗日配方法核心思想==：每次集中一个变量的所有项配成完全平方，把它“吞进”一个新变量里，剩余式子变量数减 1，循环到底！',
            '==两大分支情形==：',
            '• **情形 ①（含平方项，如 $a_{11}\\neq 0$）**：把含 $x_1$ 的全部项（平方项 + 交叉项）集中配成一个完全平方 $a_{11}(x_1 + \\cdots)^2$，余下只含 $x_2,\\dots,x_n$ 的二次型继续配方！',
            '• **情形 ②（不含任何平方项，全是交叉项如 $2a_{12}x_1x_2$）**：先作可逆==平方差替换== ==$x_1 = y_1 + y_2,\\ x_2 = y_1 - y_2,\\ x_i = y_i\\ (i\\ge 3)$==，使 $x_1x_2 = y_1^2 - y_2^2$ 立刻造出平方项，再转回情形 ①！',
            '==最后写变换矩阵的致命细节==：配方直接得到的是 ==$\\boldsymbol{y} = \\boldsymbol{C}\\boldsymbol{x}$==，题目若要求写出标准形式 ==$\\boldsymbol{x} = \\boldsymbol{P}\\boldsymbol{y}$==，务必反解出 $\\boldsymbol{x}$（即 $\\boldsymbol{P} = \\boldsymbol{C}^{-1}$），并且别忘了核查 $|\\boldsymbol{C}|\\neq 0$（确保变换可逆！）！'
          ],
          {
            tag: '拉格朗日配方',
            title: '分情形（有平方项 / 无平方项）拉格朗日配方法完整手算（教材例 5.4 & 5.5）',
            tip: '配方凑完几个平方项后，如果新变量个数少于 $n$（说明降秩），必须==用未用过的原变量补足成 $n$ 个方程（如 $y_3 = x_3$）==，使变换矩阵 $\\boldsymbol{C}$ 为上/下三角可逆方阵！',
            steps: [
              '**挑变量**：优先找系数为 $\\pm 1$ 的平方项（如 $x_1^2$）避免分数；若全无平方项，先对任意交叉项 $x_ix_j$ 作 $x_i=y_i+y_j,\\ x_j=y_i-y_j$ 造出平方项！',
              '**集中配方**：将含该变量的全部项括在一起配完全平方，减去多加出来的平方尾项并合并同类项。',
              '**逐元递推**：对剩余变量重复配方，直到变成纯平方和 $\\sum k_i y_i^2$。',
              '**补全与反解**：列出 $\\boldsymbol{y}=\\boldsymbol{C}\\boldsymbol{x}$（若不足 $n$ 个新变量，补 $y_k=x_k$ 使 $|\\boldsymbol{C}|\\neq 0$），反解出 ==$\\boldsymbol{x}=\\boldsymbol{C}^{-1}\\boldsymbol{y}$==（若是两步替换，乘起来 $\\boldsymbol{x}=\\boldsymbol{P}_1\\boldsymbol{P}_2^{-1}\\boldsymbol{z}$）！'
            ],
            example: {
              problem: String.raw`（教材例 5.4 & 例 5.5 精华演示）用配方法化下面两个二次型为标准形并写出可逆线性变换：① $f_1=x_1^2-3x_2^2-2x_1x_2+2x_1x_3-6x_2x_3$；② $f_2 = x_1x_2 + x_1x_3 - 3x_2x_3$（无平方项！）。`,
              derivation: [
                String.raw`**第①题（有平方项 $x_1^2$）**：集中含 $x_1$ 的项配方：$$\begin{aligned} f_1 &= \big[x_1^2 - 2x_1(x_2-x_3) + (x_2-x_3)^2\big] - (x_2-x_3)^2 - 3x_2^2 - 6x_2x_3 \\ &= (x_1-x_2+x_3)^2 - (4x_2^2 + 4x_2x_3 + x_3^2) = (x_1-x_2+x_3)^2 - (2x_2+x_3)^2. \end{aligned}$$ 令 $\begin{cases}y_1=x_1-x_2+x_3 \\ y_2=2x_2+x_3 \\ y_3=x_3\end{cases}$（补 $y_3=x_3$ 保可逆！），反解得 $\begin{cases}x_1=y_1+\frac{1}{2}y_2-\frac{3}{2}y_3 \\ x_2=\frac{1}{2}y_2-\frac{1}{2}y_3 \\ x_3=y_3\end{cases}$，标准形为 $f_1 = y_1^2 - y_2^2$！`,
                String.raw`**第②题（无平方项！）**：先作平方差替换 $x_1=y_1+y_2,\ x_2=y_1-y_2,\ x_3=y_3$（即 $\boldsymbol{x}=\boldsymbol{P}_1\boldsymbol{y}$），代入得：$$f_2 = (y_1^2-y_2^2) + (y_1+y_2)y_3 - 3(y_1-y_2)y_3 = y_1^2 - 2y_1y_3 - y_2^2 + 4y_2y_3.$$`,
                String.raw`现在已有 $y_1^2, -y_2^2$，集中配方：$$f_2 = (y_1^2-2y_1y_3+y_3^2) - (y_2^2-4y_2y_3+4y_3^2) + 3y_3^2 = (y_1-y_3)^2 - (y_2-2y_3)^2 + 3y_3^2.$$ 令 $\begin{cases}z_1=y_1-y_3\\z_2=y_2-2y_3\\z_3=y_3\end{cases}\implies \begin{cases}y_1=z_1+z_3\\y_2=z_2+2z_3\\y_3=z_3\end{cases}$，代回 $\boldsymbol{x}=\boldsymbol{P}_1\boldsymbol{y}$ 得可逆变换 $\boldsymbol{x}=\begin{pmatrix}1&1&3\\1&-1&-1\\0&0&1\end{pmatrix}\boldsymbol{z}$，标准形为 $f_2 = z_1^2 - z_2^2 + 3z_3^2$！`
              ],
              verify: String.raw`检验第②题 $|\boldsymbol{P}| = 1(-1-1) = -2 \neq 0$ 确为可逆变换，且 $p=2, q=1, r=3$！`
            }
          },
          [
            ['致命错误', '忘了验证所设新变量 $\\boldsymbol{y}=\\boldsymbol{C}\\boldsymbol{x}$ 是否可逆！', '例如把 $f=(x_1+x_2)^2+(x_2-x_3)^2+(x_3+x_1)^2$ 直接设 $y_1=x_1+x_2,\\ y_2=x_2-x_3,\\ y_3=x_3+x_1$ 是==大错特错==的！因为 $(x_1+x_2)-(x_2-x_3)=x_1+x_3$，变换矩阵行列式 $|\\boldsymbol{C}|=0$（不可逆）！必须展开重新配方才能看到它的真正秩只有 2！']
          ],
          [
            {
              q: '二次型 $f(x_1,x_2,x_3) = (x_1+x_2)^2 + (x_2-x_3)^2 + (x_3+x_1)^2$ 的秩 $\\mathrm{r}(f) =$',
              opts: ['$1$', '$2$', '$3$', '$0$'],
              ans: 1,
              exp: '（教材习题 5 自测第 4 题经典坑！）注意第三个括号 $x_3+x_1 = (x_1+x_2)-(x_2-x_3)$ 是前两个的线性组合！令 $y_1=x_1+x_2,\\ y_2=x_2-x_3,\\ y_3=x_3$（可逆！），则 $f=y_1^2+y_2^2+(y_1-y_2)^2=2y_1^2-2y_1y_2+2y_2^2=2(y_1-\\frac{1}{2}y_2)^2+\\frac{3}{2}y_2^2$，秩为 $2$！'
            },
            {
              q: '化二次型 $f(x_1,x_2)=4x_1x_2$ 为标准形时，第一步宜采用的可逆线性变换是？',
              opts: [
                '$x_1=y_1+y_2,\\ x_2=y_1+y_2$',
                '$x_1=y_1+y_2,\\ x_2=y_1-y_2$',
                '$x_1=y_1,\\ x_2=0$',
                '$x_1=2y_1,\\ x_2=2y_2$'
              ],
              ans: 1,
              exp: '平方差替换 $x_1=y_1+y_2,\\ x_2=y_1-y_2$ 行列式为 $-2\\neq 0$（可逆），直接把 $4x_1x_2$ 化为标准形 $4y_1^2-4y_2^2$！'
            }
          ],
          [
            {
              tag: '矩阵流神器',
              title: '初等合同变换法（成对做相同行变换和列变换，同步产出 $\\boldsymbol{P}$！）',
              tip: '如果不喜欢配多项式容易漏项，直接对拼合阵 $\\begin{pmatrix}\\boldsymbol{A} \\\\ \\boldsymbol{E}\\end{pmatrix}$ 操作：**每次对 $\\boldsymbol{A}$ 做一次行变换后立刻做完全相同的列变换，同时对下方 $\\boldsymbol{E}$ 只做那次列变换！** 顶部变对角阵 $\\boldsymbol{\\Lambda}$ 时，底部就是 $\\boldsymbol{P}$！',
              steps: [
                '构造上下拼合矩阵 $\\begin{pmatrix}\\boldsymbol{A} \\\\ \\boldsymbol{E}\\end{pmatrix}$。',
                '每次对上半部分 $\\boldsymbol{A}$ 做==一对完全相同的初等行变换和列变换==（如 $\\mathrm{r}_2+k\\mathrm{r}_1$ 配 $\\mathrm{c}_2+k\\mathrm{c}_1$），使 $\\boldsymbol{A}$ 始终保持对称且逐步化为对角阵 $\\boldsymbol{\\Lambda}$。',
                '每做一次列变换，==同步对下半部分 $\\boldsymbol{E}$ 做完全相同的列变换==（行变换不作用于 $\\boldsymbol{E}$！）。',
                '当上方化成对角阵 $\\boldsymbol{\\Lambda}$ 时，下方即得可逆矩阵 $\\boldsymbol{P}$，严格满足 ==$\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{\\Lambda}$==！'
              ],
              example: {
                problem: String.raw`用初等合同变换法求可逆矩阵 $\boldsymbol{P}$ 使 $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{P}$ 为对角阵，其中 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & 1 \\ 2 & 5 & 0 \\ 1 & 0 & 4\end{pmatrix}$。`,
                derivation: [
                  String.raw`列拼合阵 $\begin{pmatrix}\boldsymbol{A}\\\boldsymbol{E}\end{pmatrix}$，先用第 1 行/列消第 1 列与第 1 行（做 $\mathrm{r}_2-2\mathrm{r}_1,\ \mathrm{r}_3-\mathrm{r}_1$ 同步配 $\mathrm{c}_2-2\mathrm{c}_1,\ \mathrm{c}_3-\mathrm{c}_1$，下方只做列变换！）：$$\begin{pmatrix}1 & 2 & 1 \\ 2 & 5 & 0 \\ 1 & 0 & 4 \\ \hline 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_1,\ \mathrm{r}_3-\mathrm{r}_1 \\ \mathrm{c}_2-2\mathrm{c}_1,\ \mathrm{c}_3-\mathrm{c}_1}} \begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & -2 & 3 \\ \hline 1 & -2 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}.$$`,
                  String.raw`再用第 2 行/列消去 $-2$（做 $\mathrm{r}_3+2\mathrm{r}_2$ 配 $\mathrm{c}_3+2\mathrm{c}_2$）：$$\xrightarrow{\substack{\mathrm{r}_3+2\mathrm{r}_2 \\ \mathrm{c}_3+2\mathrm{c}_2}} \begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \\ \hline 1 & -2 & -5 \\ 0 & 1 & 2 \\ 0 & 0 & 1\end{pmatrix}.$$`,
                  String.raw`直接读出对角阵 $\boldsymbol{\Lambda}=\mathrm{diag}(1,1,-1)$ 与可逆变换矩阵 $\boldsymbol{P}=\begin{pmatrix}1&-2&-5\\0&1&2\\0&0&1\end{pmatrix}$！`
                ],
                verify: String.raw`验算 $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{P}$ 的 $(3,3)$ 元：$(-5,2,1)\boldsymbol{A}(-5,2,1)^{\mathrm{T}} = 25+20+4-40-10+0 = -1$，零出错！`
              }
            }
          ]
        )
      ]),

      // ==================== 5.3 惯性定理和规范形 ====================
      S('s5-3', '5.3', '惯性定理和规范形', [
        T('t5-3-1', '5.3.1', '惯性定理',
          '无论采用正交变换、配方法还是合同初等变换，实二次型化出的标准形中正、负平方项的个数永远是不变量！这就是决定实对称矩阵合同的西尔维斯特惯性定理！',
          [
            '==定理 5.3（惯性定理）==：实二次型 $f=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$ 经任何可逆线性变换化为标准形 $k_1y_1^2+\\dots+k_ny_n^2$ 时，非零系数个数恒等于 ==$r=\\mathrm{r}(\\boldsymbol{A})$==，其中==正系数个数 $p$（正惯性指数）==与==负系数个数 $q$（负惯性指数）==是==唯一确定==的，与所用可逆变换无关（满足 $p+q=r$，$p-q$ 称为符号差）。',
            '==核心联系==：正惯性指数 $p =$ $\\boldsymbol{A}$ 的==正特征值个数==；负惯性指数 $q =$ $\\boldsymbol{A}$ 的==负特征值个数==！',
            '==实对称矩阵合同的充要条件（核心定理！）==：两个 $n$ 阶实对称矩阵 $\\boldsymbol{A},\\boldsymbol{B}$ 合同（$\\boldsymbol{A}\\simeq\\boldsymbol{B}$） $\\iff$ ==有相同的秩与正惯性指数== $\\iff$ ==有相同的正、负惯性指数 $(p,q)$== $\\iff$ ==特征值中正数个数与负数个数分别相同==！'
          ],
          {
            tag: '三关系速判',
            title: '同时判别若干矩阵的“等价、相似、合同”关系（教材例 5.7）',
            tip: '拿到一组矩阵问哪些等价、哪些相似、哪些合同，按“==一查秩（定等价）→ 二查特征值与对角化（定相似）→ 三查对称性与正负特征值个数（定合同）==”三步秒杀！',
            steps: [
              '**判等价**：只算每个矩阵的秩 $\\mathrm{r}(\\cdot)$，同型且秩相等即等价！',
              '**判相似**：先看特征值（含重数）是否全相同；若有重特征值，再核实是否都可对角化（或比较若尔当标准形）。',
              '**判合同（针对实对称阵）**：先剔除非对称矩阵（实对称阵绝不与非对称阵合同！），再数每个实对称阵特征值里==正数个数 $p$ 和负数个数 $q$==，$(p,q)$ 相同即合同！'
            ],
            example: {
              problem: String.raw`（教材例 5.7）设 $\boldsymbol{A}=\begin{pmatrix}1 & 1 \\ 1 & 1\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}1 & 1 \\ 2 & 2\end{pmatrix}$，$\boldsymbol{C}=\begin{pmatrix}3 & 0 \\ 0 & 0\end{pmatrix}$，$\boldsymbol{D}=\begin{pmatrix}2 & 0 \\ 0 & 0\end{pmatrix}$，问其中哪些等价、哪些相似、哪些合同？`,
              derivation: [
                String.raw`**① 判等价**：四个矩阵均为 $2\times 2$ 且秩全为 $1$，故 **$\boldsymbol{A},\boldsymbol{B},\boldsymbol{C},\boldsymbol{D}$ 两两等价**！`,
                String.raw`**② 判相似**：分别求特征值：$\boldsymbol{A}$ 为 $2,0$；$\boldsymbol{B}$ 为 $3,0$；$\boldsymbol{C}$ 为 $3,0$；$\boldsymbol{D}$ 为 $2,0$。因全无重根均必可对角化，故 **$\boldsymbol{A}\sim\boldsymbol{D}$** 且 **$\boldsymbol{B}\sim\boldsymbol{C}$**（其余均不相似）！`,
                String.raw`**③ 判合同**：先排除非对称阵 $\boldsymbol{B}$（$\boldsymbol{B}$ 与任何对称阵均不合同！）；剩下的对称阵 $\boldsymbol{A},\boldsymbol{C},\boldsymbol{D}$ 特征值均为 1 正 1 零（$p=1, q=0$），故 **$\boldsymbol{A}, \boldsymbol{C}, \boldsymbol{D}$ 两两合同**！`
              ],
              verify: String.raw`一眼看清三大关系的层次：$\boldsymbol{A}$ 与 $\boldsymbol{C}$ 合同但不相似；$\boldsymbol{B}$ 与 $\boldsymbol{C}$ 相似但不合同；四者全等价！`
            }
          },
          [
            ['极速技巧', '只问正负惯性指数，别急着算特征值！', '如果题目只求 $p, q$ 而不要求正交阵 $\\boldsymbol{Q}$，优先用==拉格朗日配方法==！配完直接数正负平方项个数，1 分钟出答案，远快于解三次特征方程！']
          ],
          [
            {
              q: '实二次型 $f(x_1,x_2,x_3) = x_1^2 - 3x_2^2 - 2x_1x_2 + 2x_1x_3 - 6x_2x_3$ 的秩与正惯性指数分别是？',
              opts: ['$r=3,\\ p=2$', '$r=2,\\ p=1$', '$r=2,\\ p=2$', '$r=3,\\ p=1$'],
              ans: 1,
              exp: '（教材习题 5 自测第 5 题！）配方得 $f=(x_1-x_2+x_3)^2 - (2x_2+x_3)^2$，非零项 2 个（1 正 1 负），故 $r=2,\\ p=1$！'
            },
            {
              q: '与实对称矩阵 $\\boldsymbol{A}=\\mathrm{diag}(2, -3, 0)$ 合同的矩阵是？',
              opts: ['$\\mathrm{diag}(5, -1, 0)$', '$\\mathrm{diag}(2, 3, 0)$', '$\\mathrm{diag}(-2, -3, 0)$', '$\\begin{pmatrix}2 & 1 & 0 \\\\ 0 & -3 & 0 \\\\ 0 & 0 & 0\\end{pmatrix}$'],
              ans: 0,
              exp: 'A 与 $\\boldsymbol{A}$ 均为实对称矩阵且均有 $p=1, q=1$，故合同！B 是 $(2,0)$，C 是 $(0,2)$，D 不是对称阵！'
            }
          ]
        ),

        T('t5-3-2', '5.3.2', '规范形',
          '在标准形基础上再把所有正系数缩放成 $+1$、所有负系数缩放成 $-1$ 并按“正前负后零末尾”排列，即得每个实二次型全球唯一的规范形！',
          [
            '==实二次型的规范形==：形如 ==$z_1^2 + \\cdots + z_p^2 - z_{p+1}^2 - \\cdots - z_{p+q}^2$== 的标准形，其矩阵为 ==$\\mathrm{diag}(\\boldsymbol{E}_p, -\\boldsymbol{E}_q, \\boldsymbol{O})$==。',
            '==唯一性==：任意实二次型的标准形==不唯一==（如 $2y_1^2-3y_2^2$ 和 $5y_1^2-y_2^2$），但==规范形完全唯一==，完全由 $(p,q)$（或 $(r, p)$）决定！',
            '==化规范形缩放公式==：从任意标准形 $\\sum_{i=1}^r k_i y_i^2$ 出发，只需作缩放替换 ==$y_i = \\frac{1}{\\sqrt{|k_i|}} z_i\\ (i=1,\\dots,r)$==（$i>r$ 时 $y_i=z_i$），并把正项排前面、负项排后面即可！'
          ],
          {
            tag: '一步缩范',
            title: '由标准形（或正负惯性指数）直接写出规范形与完整可逆变换',
            tip: '若题目只问“写出规范形”，==根本不用算变换矩阵==，只要算出正负惯性指数 $(p,q)$ 直接写 $z_1^2+\\dots+z_p^2-z_{p+1}^2-\\dots-z_{p+q}^2$！',
            steps: [
              '用配方法或特征值法先求标准形 $k_1y_1^2+\\dots+k_ny_n^2$（并记录 $\\boldsymbol{x}=\\boldsymbol{P}_1\\boldsymbol{y}$）。',
              '作变量排序与缩放变换 $y_i = \\frac{1}{\\sqrt{|k_i|}}z_{\\pi(i)}$（记 $\\boldsymbol{y}=\\boldsymbol{P}_2\\boldsymbol{z}$），使所有正项系数变 $+1$ 排前、负项变 $-1$ 排后。',
              '若需完整变换，乘起来写 $\\boldsymbol{x} = (\\boldsymbol{P}_1\\boldsymbol{P}_2)\\boldsymbol{z}$ 即可！'
            ],
            example: {
              problem: String.raw`设四元二次型 $f(x_1,x_2,x_3,x_4)$ 经配方已化为标准形 $f = 4y_1^2 - 9y_2^2 + 3y_4^2$，写出其规范形与从 $\boldsymbol{y}$ 到 $\boldsymbol{z}$ 的可逆线性变换。`,
              derivation: [
                String.raw`统计正负惯性指数：正项 2 个（$4y_1^2, 3y_4^2$），负项 1 个（$-9y_2^2$），零项 1 个（$0y_3^2$），故 $p=2,\ q=1,\ r=3$，规范形唯一为：$$f = z_1^2 + z_2^2 - z_3^2.$$`,
                String.raw`写出排序+缩放变换（让 $4y_1^2\to z_1^2,\ 3y_4^2\to z_2^2,\ -9y_2^2\to -z_3^2,\ y_3\to z_4$）：$$\begin{cases}y_1 = \frac{1}{2}z_1, \\ y_2 = \frac{1}{3}z_3, \\ y_3 = z_4, \\ y_4 = \frac{1}{\sqrt{3}}z_2.\end{cases}$$`
              ],
              verify: String.raw`代回验算：$4(\frac{1}{2}z_1)^2 - 9(\frac{1}{3}z_3)^2 + 3(\frac{1}{\sqrt{3}}z_2)^2 = z_1^2 + z_2^2 - z_3^2$，精准！`
            }
          },
          [
            ['小陷阱', '规范形中项的排列顺序', '标准规范形习惯把==正平方项全写前面、负平方项全写后面==（即 $z_1^2+\\dots+z_p^2-z_{p+1}^2-\\dots-z_{p+q}^2$）；另外复数域内的规范形甚至没有负号，只剩 $z_1^2+\\dots+z_r^2$（仅由秩 $r$ 决定）。']
          ],
          [
            {
              q: '已知四元实二次型 $f(x_1,x_2,x_3,x_4)$ 的秩为 $3$，负惯性指数为 $1$，则其规范形为？',
              opts: [
                '$z_1^2 + z_2^2 - z_3^2$',
                '$z_1^2 - z_2^2 - z_3^2$',
                '$z_1^2 + z_2^2 + z_3^2 - z_4^2$',
                '$z_1^2 - z_2^2$'
              ],
              ans: 0,
              exp: '（教材习题 5 自测第 6 题！）由 $r=3,\\ q=1$ 得 $p=r-q=2$，故规范形为 $z_1^2+z_2^2-z_3^2$！'
            },
            {
              q: '关于同一实二次型的标准形与规范形，下列说法正确的是？',
              opts: ['标准形唯一，规范形不唯一', '标准形不唯一，规范形唯一', '标准形与规范形均唯一', '两者均不唯一'],
              ans: 1,
              exp: '可逆变换缩放系数可产生无穷多种标准形，但正负惯性指数 $(p,q)$ 唯一锁定了唯一的规范形！'
            }
          ]
        )
      ]),

      // ==================== 5.4 正定二次型 ====================
      L('t5-4', '5.4', '正定二次型',
        '正定二次型对应高维开口向上的“严格碗状”曲面（在优化、极值判定与数值计算中极其关键），掌握七大等价判别法与奇异值分解 (SVD) 压轴收官！',
        [
          '==定义 5.3（正定 / 负定）==：若对==任意非零向量 $\\boldsymbol{x}\\neq\\boldsymbol{0}$==，恒有 ==$f(\\boldsymbol{x})=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x} > 0$==（或 $<0$），称 $f$ 为==正定（负定）二次型==，对应实对称矩阵 $\\boldsymbol{A}$ 为==正定（负定）矩阵==。（类似地，恒 $\\ge 0$ 称==半正定==；有正有负称==不定==）。',
          '==正定矩阵六大黄金充要刻画（实对称矩阵 $\\boldsymbol{A}$ 正定 $\\iff$ 以下任一成立！）==：',
          {
            table: {
              headers: ['判别维度', '充要条件', '最佳适用场景'],
              rows: [
                ['① ==惯性指数==', '正惯性指数 ==$p = n$==（规范形为 $z_1^2+\\dots+z_n^2$）', '配方法直观得出'],
                ['② ==特征值==', '$\\boldsymbol{A}$ 的==全部特征值均大于零==（$\\lambda_i > 0$）', '抽象证明、特征值易算的矩阵'],
                ['③ ==合同标准形==', '==$\\boldsymbol{A}$ 与单位矩阵 $\\boldsymbol{E}$ 合同==（$\\boldsymbol{A}\\simeq\\boldsymbol{E}$）', '理论证明'],
                ['④ ==满秩分解==', '存在可逆实阵 $\\boldsymbol{P}$ 使得 ==$\\boldsymbol{A} = \\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{P}$==', '证明 $\\boldsymbol{C}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{C}$ 正定或求矩阵平方根'],
                ['⑤ ==顺序主子式（西尔维斯特/霍尔维茨定理）==', '==各阶顺序主子式全大于零：$\\Delta_1>0,\\ \\Delta_2>0,\\ \\dots,\\ \\Delta_n>0$==', '**具体数字阵 / 含参矩阵判正定首选！**'],
                ['⑥ ==负定秒转正定==', '$\\boldsymbol{A}$ 负定 $\\iff -\\boldsymbol{A}$ 正定 $\\iff$ ==$(-1)^k\\Delta_k > 0$==（奇负偶正！）', '$\\Delta_1<0,\\ \\Delta_2>0,\\ \\Delta_3<0,\\dots$']
              ]
            }
          },
          '==两条极速排错必要条件==：正定矩阵必满足 ==主对角元全大于零（$a_{ii}>0$）== 且 ==$|\\boldsymbol{A}|>0$==（看到主对角线出现 $0$ 或负数，1 秒直接否决正定！）。',
          '==半正定矩阵与奇异值分解 SVD（教材 p.220 压轴知识点）==：实对称矩阵 $\\boldsymbol{A}$ 半正定 $\\iff$ 特征值全 $\\ge 0$ $\\iff \\boldsymbol{A}=\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{P}$（$\\boldsymbol{P}$ 不必可逆）。对任意秩为 $r$ 的 $s\\times n$ 实矩阵 $\\boldsymbol{A}$，$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 必半正定且恰有 $r$ 个正特征值 $\\lambda_1\\ge\\dots\\ge\\lambda_r>0$，记==奇异值== $\\sigma_i=\\sqrt{\\lambda_i}$ 与 $\\boldsymbol{D}=\\mathrm{diag}(\\sigma_1,\\dots,\\sigma_r)$，则必存在正交阵 $\\boldsymbol{U}_{s\\times s},\\boldsymbol{V}_{n\\times n}$ 使：',
          { label: '奇异值分解（SVD，教材 p.220）', formula: String.raw`$$\boldsymbol{A} = \boldsymbol{U}^{\mathrm{T}}\begin{pmatrix}\boldsymbol{D} & \boldsymbol{O} \\ \boldsymbol{O} & \boldsymbol{O}\end{pmatrix}\boldsymbol{V}$$` }
        ],
        {
          tag: '正定判别双轨法',
          title: '顺序主子式法（含参首选）+ 特征值法判别正定性（教材例 5.8 & 例 5.9）',
          tip: '题目含参数 $a$ 问“$a$ 为何值时二次型正定”，==无脑选顺序主子式 $\\Delta_1>0,\\ \\Delta_2>0,\\ \\dots,\\ \\Delta_n>0$== 联立解不等式组，千万别去算含参特征值！',
          steps: [
            '写出二次型对应的实对称矩阵 $\\boldsymbol{A}$（先扫一眼主对角元，有 $\\le 0$ 的直接判不正定！）。',
            '自左上角起依次切出 1 阶、2 阶、……、$n$ 阶顺序主子式 $\\Delta_1=a_{11},\\ \\Delta_2=\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix},\\dots,\\Delta_n=|\\boldsymbol{A}|$。',
            '联立不等式组 ==$\\Delta_1>0,\\ \\Delta_2>0,\\ \\dots,\\ \\Delta_n>0$== 并求交集，即得正定的充要参数范围！',
            '（若是抽象证明题如“证 $\\boldsymbol{A}+\\boldsymbol{B}$ 或 $\\boldsymbol{A}^{-1}$ 正定”，优先用==定义 $\\boldsymbol{x}^{\\mathrm{T}}(\\boldsymbol{A}+\\boldsymbol{B})\\boldsymbol{x}>0$== 或==特征值 $\\lambda_i^{-1}>0$== 秒证！）。'
          ],
          example: {
            problem: String.raw`（教材例 5.9）问实数 $a$ 为何值时，二次型 $f(x_1,x_2,x_3) = x_1^2 + x_2^2 + 5x_3^2 + 2ax_1x_2 - 2x_1x_3 + 4x_2x_3$ 为正定二次型？`,
            derivation: [
              String.raw`写出对称矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & a & -1 \\ a & 1 & 2 \\ -1 & 2 & 5\end{pmatrix}$。`,
              String.raw`依次计算三阶顺序主子式：$$\Delta_1 = 1 > 0;\qquad \Delta_2 = \begin{vmatrix}1 & a \\ a & 1\end{vmatrix} = 1 - a^2;$$ $$\Delta_3 = |\boldsymbol{A}| = \begin{vmatrix}1 & a & -1 \\ a & 1 & 2 \\ -1 & 2 & 5\end{vmatrix} \xlongequal{\substack{\mathrm{r}_2-a\mathrm{r}_1 \\ \mathrm{r}_3+\mathrm{r}_1}} \begin{vmatrix}1 & a & -1 \\ 0 & 1-a^2 & 2+a \\ 0 & 2+a & 4\end{vmatrix} = 4(1-a^2)-(2+a)^2 = -5a^2-4a = -a(5a+4).$$`,
              String.raw`联立 $\begin{cases}\Delta_1 = 1 > 0, \\ \Delta_2 = 1-a^2 > 0 \implies -1 < a < 1, \\ \Delta_3 = -a(5a+4) > 0 \implies -\dfrac{4}{5} < a < 0.\end{cases}$`,
              String.raw`取交集得充要条件为：$-\dfrac{4}{5} < a < 0$！`
            ],
            verify: String.raw`取区间内一点 $a=-\frac{1}{2}$ 代入验算：$\Delta_1=1>0,\ \Delta_2=\frac{3}{4}>0,\ \Delta_3=\frac{1}{2}\cdot\frac{3}{2}=\frac{3}{4}>0$，完全正确！`
          }
        },
        [
          ['致命反例！（教材 p.220）', '顺序主子式全 $\\ge 0$ 能推出矩阵半正定吗？', '==绝对不能！== 反例 $\\boldsymbol{A}=\\begin{pmatrix}0 & 0 \\\\ 0 & -1\\end{pmatrix}$ 的顺序主子式 $\\Delta_1=0\\ge 0,\\ \\Delta_2=0\\ge 0$，但 $f=-x_2^2\\le 0$ 根本不是半正定！（判定半正定必须要求==所有==主子式（不仅是顺序主子式）全 $\\ge 0$，或全部特征值 $\\ge 0$！）'],
          ['高频运算闭环', '正定矩阵经哪些运算后仍保持正定？', '若 $\\boldsymbol{A},\\boldsymbol{B}$ 均为正定矩阵，则 ==$\\boldsymbol{A}+\\boldsymbol{B}$、$k\\boldsymbol{A}\\ (k>0)$、$\\boldsymbol{A}^{-1}$、$\\boldsymbol{A}^*$、$\\boldsymbol{A}^m$、$\\boldsymbol{C}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{C}$（$\\boldsymbol{C}$ 列满秩！）== 均保持正定！但 ==$\\boldsymbol{A}\\boldsymbol{B}$ 未必对称（从而未必正定）==，仅当 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}$ 时 $\\boldsymbol{A}\\boldsymbol{B}$ 才正定！']
        ],
        [
          {
            q: '下列实对称矩阵中，属于==正定矩阵==的是？',
            opts: [
              '$\\begin{pmatrix}1 & 2 \\\\ 2 & 1\\end{pmatrix}$',
              '$\\begin{pmatrix}2 & -1 \\\\ -1 & 2\\end{pmatrix}$',
              '$\\begin{pmatrix}0 & 1 \\\\ 1 & 2\\end{pmatrix}$',
              '$\\begin{pmatrix}-1 & 0 \\\\ 0 & -2\\end{pmatrix}$'
            ],
            ans: 1,
            exp: 'A 中 $\\Delta_2 = 1-4 = -3 < 0$；C 中主对角元出现 $0$ 直接淘汰；D 负定；B 中 $\\Delta_1=2>0,\\ \\Delta_2=4-1=3>0$，正定！'
          },
          {
            q: '关于 $n$ 阶实对称矩阵 $\\boldsymbol{A}$ 的负定性，以下判别条件正确的是？',
            opts: [
              '所有顺序主子式全小于 $0$',
              '奇数阶顺序主子式 $<0$，偶数阶顺序主子式 $>0$',
              '行列式 $|\\boldsymbol{A}|<0$',
              '主对角元全小于 $0$'
            ],
            ans: 1,
            exp: '$\\boldsymbol{A}$ 负定 $\\iff -\\boldsymbol{A}$ 正定 $\\iff$ $-\\boldsymbol{A}$ 的 $k$ 阶顺序主子式 $(-1)^k\\Delta_k > 0$，即奇负偶正（$\\Delta_1<0,\\ \\Delta_2>0,\\ \\Delta_3<0,\\dots$）！'
          },
          {
            q: '设 3 阶实对称矩阵 $\\boldsymbol{A} = \\begin{pmatrix}1 & a & 0 \\\\ a & 2 & 0 \\\\ 0 & 0 & 3\\end{pmatrix}$ 为正定矩阵，则实数 $a$ 的取值范围是？',
            opts: ['$-2 < a < 2$', '$-\\sqrt{2} < a < \\sqrt{2}$', '$a > \\sqrt{2}$', '$-1 < a < 1$'],
            ans: 1,
            exp: '由顺序主子式全大于零：$\\Delta_1=1>0$，$\\Delta_2=2-a^2>0 \\implies -\\sqrt{2}<a<\\sqrt{2}$，$\\Delta_3=3(2-a^2)>0$ 给出同一范围！'
          },
          {
            q: '设 $\\boldsymbol{A}, \\boldsymbol{B}$ 均为 $n$ 阶正定矩阵，则下列矩阵中==不一定==正定的是？',
            opts: ['$\\boldsymbol{A} + \\boldsymbol{B}$', '$\\boldsymbol{A}^{-1}$', '$\\boldsymbol{A}\\boldsymbol{B}$', '$\\boldsymbol{A}^2$'],
            ans: 2,
            exp: '$\\boldsymbol{A}\\boldsymbol{B}$ 未必是对称矩阵（仅当 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}$ 时才对称从而正定）；其余三项均实对称且恒正定！'
          }
        ]
      ),

      // ==================== 5.5 二次曲面 * ====================
      L('t5-5', '5.5', '二次曲面 *',
        '将空间一般二次曲面方程通过“先正交旋转消交叉项 + 再配方平移消一次项”化为标准方程，一眼识别椭球面、双曲面、抛物面与柱面！',
        [
          '==一般方程矩阵写法==：$\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x} + \\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{x} + c = 0$，其中 $\\boldsymbol{x}=(x_1,x_2,x_3)^{\\mathrm{T}}$，$\\boldsymbol{A}$ 为 3 阶实对称阵，$\\boldsymbol{B}=(b_1,b_2,b_3)^{\\mathrm{T}}$ 为一次项系数列向量。',
          '==化简几何两部曲==：① ==正交旋转变换 $\\boldsymbol{x}=\\boldsymbol{Q}\\boldsymbol{y}$==（使 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\mathrm{diag}(\\lambda_1,\\lambda_2,\\lambda_3)$）：消去全部交叉项，变为 $\\lambda_1y_1^2+\\lambda_2y_2^2+\\lambda_3y_3^2 + b_1\'y_1+b_2\'y_2+b_3\'y_3 + c = 0$；② ==配方平移变换==：对所有非零平方项配完全平方消去一次项，移项归一化读出曲面类型！',
          {
            table: {
              headers: ['特征值 $\\lambda_1,\\lambda_2,\\lambda_3$ 符号特征', '典型标准方程', '常见二次曲面类型'],
              rows: [
                ['全同号（三正）', '$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$（或 $0$、$-1$）', '==椭球面==（右端为 0 退化为一点，$-1$ 为虚椭球面）'],
                ['两正一负（均非零）', '$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$ / $-1$ / $0$', '==单叶双曲面==（$=1$）、==双叶双曲面==（$=-1$）、==二次锥面==（$=0$）'],
                ['恰有一个零特征值', '$\\frac{x^2}{a^2}\\pm\\frac{y^2}{b^2}=2z$ 或 $=1$', '含 $z$ 一次项为==椭圆/双曲抛物面==；无 $z$ 一次项为==椭圆/双曲柱面==（母线平行于零特征值对应的特征向量！）'],
                ['恰有两个零特征值', '$x^2 = 2py$ 或 $x^2 = a^2$', '==抛物柱面== 或 一对平行平面']
              ]
            }
          }
        ],
        {
          tag: '几何化简',
          title: '正交变换识别二次曲面类型 + 求柱面母线方向（教材例 5.15）',
          tip: '如果方程不含一次项且只要判别曲面类型，==直接算 $\\boldsymbol{A}$ 的三个特征值 $\\lambda_1,\\lambda_2,\\lambda_3$ 就能秒定标准方程 $\\lambda_1y_1^2+\\lambda_2y_2^2+\\lambda_3y_3^2+c=0$==，根本不用求正交阵 $\\boldsymbol{Q}$！若问柱面母线方向，它恰好就是==属于零特征值 $\\lambda=0$ 的特征向量方向==！',
          steps: [
            '写出二次项矩阵 $\\boldsymbol{A}$ 与一次项向量 $\\boldsymbol{B}$。',
            '求 $\\boldsymbol{A}$ 的特征值 $\\lambda_1,\\lambda_2,\\lambda_3$（若无一次项，直接写 $\\lambda_1y_1^2+\\lambda_2y_2^2+\\lambda_3y_3^2+c=0$ 即可定型！）。',
            '若含一次项，则需先求出正交阵 $\\boldsymbol{Q}$，算出新一次项系数 $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{Q}=(b_1\',b_2\',b_3\')$，再配方平移消一次项。',
            '若是柱面求母线方向：直接解 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$（属于特征值 $0$ 的特征向量），该非零向量即母线方向向量！'
          ],
          example: {
            problem: String.raw`（教材例 5.15）已知二次曲面 $x_1^2 + 3x_2^2 + x_3^2 + 2ax_1x_2 + 2x_1x_3 + 2x_2x_3 = 4$ 是一个柱面，求参数 $a$、曲面标准方程与母线方向向量。`,
            derivation: [
              String.raw`写出对称阵 $\boldsymbol{A}=\begin{pmatrix}1 & a & 1 \\ a & 3 & 1 \\ 1 & 1 & 1\end{pmatrix}$。因为方程无一次项且表示**柱面**，必至少有一个特征值为 $0$，即 $|\boldsymbol{A}|=0$！`,
              String.raw`计算行列式：$$|\boldsymbol{A}| = \begin{vmatrix}1 & a & 1 \\ a & 3 & 1 \\ 1 & 1 & 1\end{vmatrix} = -(a-1)^2 = 0 \implies a = 1.$$`,
              String.raw`代入 $a=1$ 求特征值：$|\lambda\boldsymbol{E}-\boldsymbol{A}| = \lambda(\lambda-1)(\lambda-4)$，得 $\lambda_1=0,\ \lambda_2=1,\ \lambda_3=4$。故标准方程为 $y_2^2 + 4y_3^2 = 4$，即 $\dfrac{y_2^2}{4} + y_3^2 = 1$（**椭圆柱面**！）。`,
              String.raw`母线平行于新坐标系的 $y_1$ 轴，对应原坐标系方向为 $\boldsymbol{Q}(1,0,0)^{\mathrm{T}}=\boldsymbol{q}_1$（即属于 $\lambda_1=0$ 的特征向量）！解 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 得基础解 $(1,0,-1)^{\mathrm{T}}$，故母线方向向量为 $(1,0,-1)^{\mathrm{T}}$（单位化为 $\frac{1}{\sqrt{2}}(1,0,-1)^{\mathrm{T}}$）！`
            ],
            verify: String.raw`验算 $\boldsymbol{A}(1,0,-1)^{\mathrm{T}} = (1-1, 1-1, 1-1)^{\mathrm{T}} = \boldsymbol{0}$，精准命中！`
          }
        },
        [
          ['几何直觉', '二次锥面 vs 双曲面', '当特征值两正一负且无一次项时：常数项移到右端若为 $0$（如 $y_1^2+y_2^2-y_3^2=0$）是==二次锥面==；右端非零（如 $=1$ 或 $=-1$）才是==单叶/双叶双曲面==！']
        ],
        [
          {
            q: '二次曲面 $x_1^2 + x_2^2 + x_3^2 + 4x_1x_2 + 4x_1x_3 + 4x_2x_3 = 0$ 代表哪种曲面？',
            opts: ['椭球面', '单叶双曲面', '二次锥面', '椭圆柱面'],
            ans: 2,
            exp: '（教材例 5.16！）矩阵 $\\boldsymbol{A}=-\\boldsymbol{E}+2\\boldsymbol{J}_3$，特征值秒得 $5, -1, -1$（一正两负），且右端常数项为 $0$，标准方程 $5y_1^2-y_2^2-y_3^2=0$，故是**二次锥面**！'
          },
          {
            q: '若空间无一次项的二次曲面 $\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x} = 1$ 表示椭球面，则实对称矩阵 $\\boldsymbol{A}$ 必定是？',
            opts: ['正定矩阵', '负定矩阵', '半正定矩阵（不可逆）', '不定矩阵'],
            ans: 0,
            exp: '椭球面标准方程 $\\lambda_1y_1^2+\\lambda_2y_2^2+\\lambda_3y_3^2=1$ 要求三个特征值全大于零，即 $\\boldsymbol{A}$ 必为正定矩阵！'
          }
        ]
      )
    ]
  });

  // ==================== 附录：全书知识大串联与万能计算速查 ====================
  registerChapter({
    id: 'app',
    title: '附录 全书大串联与万能计算速查',
    desc: '打通第 1 至第 5 章全部知识脉络：可逆矩阵 20 个等价刻画、等价/相似/合同全景对比、初等变换十大核心应用速查表。',
    poem: '五章脉络一线牵，秩与变换贯全篇。\n可逆等价二十论，算理烂熟自生莲。',
    sections: [
      L('ta-1', '附1', '可逆矩阵的 20 个等价刻画（全书总枢纽）',
        '教材第 5 章二维码专题精华：设 $\\boldsymbol{A}$ 为 $n$ 阶实方阵，以下 20 条跨五章命题完全彼此等价，做概念判断与综合证明题时随时秒级互推！',
        [
          {
            table: {
              headers: ['所属章节', '等价命题（对 $n$ 阶实方阵 $\\boldsymbol{A}$，任一条成立 $\\iff$ 全部成立！）'],
              rows: [
                ['第 1 章 矩阵', '① ==$\\boldsymbol{A}$ 可逆==（非奇异）；② 存在方阵 $\\boldsymbol{B}$ 使 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{E}$（或 $\\boldsymbol{B}\\boldsymbol{A}=\\boldsymbol{E}$）；③ ==$\\boldsymbol{A}$ 的行最简形是 $\\boldsymbol{E}$==；④ $\\boldsymbol{A}$ 与 $\\boldsymbol{E}$ 等价；⑤ ==$\\boldsymbol{A}$ 可表为有限个初等矩阵的乘积==；⑥ ==$|\\boldsymbol{A}| \\neq 0$==；⑦ ==$\\mathrm{r}(\\boldsymbol{A}) = n$==（满秩）；⑧ $\\boldsymbol{A}^{\\mathrm{T}}$ 可逆；⑨ $\\boldsymbol{A}^*$ 可逆（且 $\\mathrm{r}(\\boldsymbol{A}^*)=n$）'],
                ['第 2 章 向量', '⑩ ==$\\boldsymbol{A}$ 的列向量组线性无关==；⑪ ==$\\boldsymbol{A}$ 的行向量组线性无关==；⑫ $\\boldsymbol{A}$ 的列向量组构成 $\\mathbb{R}^n$ 的一组==基==；⑬ $\\boldsymbol{A}$ 的行向量组构成 $\\mathbb{R}^n$ 的一组基；⑭ 任意 $n$ 维列向量 $\\boldsymbol{b}$ 均可由 $\\boldsymbol{A}$ 的列向量组==唯一线性表示=='],
                ['第 3 章 方程组', '⑮ 齐次方程组 ==$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解==；⑯ 对任意 $\\boldsymbol{b}\\in\\mathbb{R}^n$，非齐次方程组 ==$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 有唯一解==；⑰ 对任意 $\\boldsymbol{b}\\in\\mathbb{R}^n$，$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 均有解（相容）'],
                ['第 4 章 特征值', '⑱ ==$0$ 不是 $\\boldsymbol{A}$ 的特征值==（$\\boldsymbol{A}$ 的全部特征值均非零）；⑲ $\\boldsymbol{A}$ 的特征多项式常数项 $c(0)=(-1)^n|\\boldsymbol{A}|\\neq 0$'],
                ['第 5 章 二次型', '⑳ ==$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 为正定矩阵==（且 $\\boldsymbol{A}\\boldsymbol{A}^{\\mathrm{T}}$ 正定，全部奇异值 $\\sigma_1,\\dots,\\sigma_n > 0$）！']
              ]
            }
          }
        ],
        {
          tag: '综合串讲',
          title: '用“可逆 20 等价链”一招贯通跨章节综合证明题',
          tip: '凡是证明题里出现“证矩阵可逆 / 证齐次仅有零解 / 证列线性无关 / 证 0 不是特征值”，全部是同一件事，哪条最贴近已知条件就转哪条！',
          steps: [
            '识别题干中隐藏的等价条件（如题给“任意 $\\boldsymbol{b}$ 均有解”瞬间翻译成“$|\\boldsymbol{A}|\\neq 0$”！）。',
            '把待证目标翻译到最顺手的一环（例如要证 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 可逆，直接证齐次方程组 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解！）。',
            '两头接通完成极简证明！'
          ],
          example: {
            problem: String.raw`设 $\boldsymbol{A}$ 为 $n$ 阶实方阵，证明：$\boldsymbol{A}$ 可逆 $\iff \boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 是正定矩阵。`,
            derivation: [
              String.raw`首先对任何 $\boldsymbol{A}$，$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 必对称，且对任意 $\boldsymbol{x}\in\mathbb{R}^n$ 有 $$\boldsymbol{x}^{\mathrm{T}}(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})\boldsymbol{x} = (\boldsymbol{A}\boldsymbol{x})^{\mathrm{T}}(\boldsymbol{A}\boldsymbol{x}) = \|\boldsymbol{A}\boldsymbol{x}\|^2 \ge 0.$$`,
              String.raw`因此 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 正定 $\iff$ 对所有 $\boldsymbol{x}\neq\boldsymbol{0}$ 有 $\|\boldsymbol{A}\boldsymbol{x}\|^2 > 0$ $\iff$ $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 仅有零解 $\iff$ （由等价链 ⑮ $\leftrightarrow$ ①）$\boldsymbol{A}$ 可逆！`
            ],
            verify: String.raw`全程仅 3 行，完美展示“等价链”跨章互译的威力！`
          }
        },
        [
          ['仅限方阵提醒', '上述 20 条全部以“$\\boldsymbol{A}$ 为 $n$ 阶方阵”为前提！', '对非方阵 $m\\times n$，行满秩与列满秩不等价（比如列满秩只等价于 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解及 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 正定，但不能推对任意 $\\boldsymbol{b}$ 均有解！）。']
        ],
        [
          {
            q: '设 $\\boldsymbol{A}$ 为 $n$ 阶实方阵，下列条件中==不能==等价推出 $\\boldsymbol{A}$ 可逆的是？',
            opts: ['$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 正定', '$0$ 不是 $\\boldsymbol{A}$ 的特征值', '$\\boldsymbol{A}$ 的行向量组构成 $\\mathbb{R}^n$ 的基', '$\\mathrm{tr}(\\boldsymbol{A})\\neq 0$'],
            ans: 3,
            exp: '迹非零绝不保证可逆（如 $\\mathrm{diag}(1,0)$ 迹为 $1\\neq 0$ 但不可逆）；A、B、C 均是可逆矩阵的严格充要条件！'
          }
        ]
      ),

      L('ta-2', '附2', '等价 · 相似 · 合同三大矩阵关系全景对比',
        '期末选择判断题的超级收割机！一张表彻底分清矩阵的等价、相似、合同三种关系的定义、充要条件、不变量与蕴含方向。',
        [
          {
            table: {
              headers: ['对比维度', '矩阵等价（$\\boldsymbol{A}\\cong\\boldsymbol{B}$）', '矩阵相似（$\\boldsymbol{A}\\sim\\boldsymbol{B}$）', '矩阵合同（$\\boldsymbol{A}\\simeq\\boldsymbol{B}$）'],
              rows: [
                ['==适用范围==', '任意同型 $m\\times n$ 矩阵', '同阶 $n$ 阶方阵', '同阶 $n$ 阶方阵（重点：实对称阵）'],
                ['==变换定义==', '==$\\boldsymbol{P}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{B}$==（$\\boldsymbol{P},\\boldsymbol{Q}$ 可逆）', '==$\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{B}$==（$\\boldsymbol{P}$ 可逆）', '==$\\boldsymbol{P}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{B}$==（$\\boldsymbol{P}$ 可逆）'],
                ['==标准形==', '$\\boldsymbol{E}_{m\\times n}^{(r)} = \\begin{pmatrix}\\boldsymbol{E}_r&\\boldsymbol{O}\\\\\\boldsymbol{O}&\\boldsymbol{O}\\end{pmatrix}$', '对角阵 $\\boldsymbol{\\Lambda}$ / 若尔当标准形 $\\boldsymbol{J}$', '$\\mathrm{diag}(\\boldsymbol{E}_p, -\\boldsymbol{E}_q, \\boldsymbol{O})$（实对称阵）'],
                ['==充要条件==', '==同型且 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$==', '复数域内==同若尔当标准形==（均可对角化时 $\\iff$ ==同特征值==）', '实对称阵 $\\iff$ ==同正、负惯性指数 $(p,q)$=='],
                ['==核心不变量==', '仅保持==秩==不变', '保持==秩、行列式、迹、特征值、最小多项式==全不变', '保持==对称性、秩、正负惯性指数==不变（改变特征值大小！）']
              ]
            }
          },
          '==三大关系逻辑箭头（必背！）==：',
          '• **任意方阵**：相似 $\\implies$ 等价；合同 $\\implies$ 等价；但一般“相似”与“合同”==互不推出==！',
          '• **实对称矩阵专属红利**：实对称矩阵 ==相似 $\\implies$ 合同 $\\implies$ 等价==！（因为两实对称矩阵相似 $\\implies$ 特征值完全相同 $\\implies$ 正负特征值个数必然相同 $\\implies$ 必合同！但合同未必相似，如 $\\mathrm{diag}(1,2)$ 与 $\\mathrm{diag}(3,5)$ 合同但不相似！）。',
          '• **正交相似（$\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{Q}^{-1}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{B}$）**：既是相似，又是合同，又是等价！'
        ],
        {
          tag: '秒判流程',
          title: '实对称矩阵三关系阶梯判别口诀',
          tip: '对实对称矩阵记住这条单向金字塔：==“正交相似 $\\iff$ 相似 $\\implies$ 合同 $\\implies$ 等价”==！',
          steps: [
            '先确认两个矩阵是否==都是实对称矩阵==（若一个对称、一个不对称，立刻判==不合同==！）。',
            '算两者的全部特征值（含重数）：全相等 $\\implies$ ==相似且合同且等价==！',
            '特征值不全等，但正数个数 $p$ 和负数个数 $q$ 分别相同 $\\implies$ ==合同且等价，但不相似==！',
            '$(p,q)$ 不同但非零特征值总数 $p+q$（即秩）相同 $\\implies$ ==仅等价，既不相似也不合同==！'
          ],
          example: {
            problem: String.raw`对比三个 3 阶实对称矩阵 $\boldsymbol{A}=\mathrm{diag}(1,2,0)$、$\boldsymbol{B}=\mathrm{diag}(3,5,0)$、$\boldsymbol{C}=\mathrm{diag}(1,-2,0)$ 之间的等价、相似、合同关系。`,
            derivation: [
              String.raw`三者的秩均为 $2$，故 **$\boldsymbol{A},\boldsymbol{B},\boldsymbol{C}$ 两两等价**。`,
              String.raw`看特征值：三者特征值各不相同，故**两两均不相似**。`,
              String.raw`看正负惯性指数：$\boldsymbol{A}$ 与 $\boldsymbol{B}$ 均为 $(p=2, q=0)$，故 **$\boldsymbol{A}\simeq\boldsymbol{B}$（合同）**；$\boldsymbol{C}$ 为 $(p=1, q=1)$，故 $\boldsymbol{C}$ 与 $\boldsymbol{A},\boldsymbol{B}$ **均不合同**！`
            ],
            verify: String.raw`一目了然：$\boldsymbol{A}$ 与 $\boldsymbol{B}$ 等价且合同但不相似；$\boldsymbol{A}$ 与 $\boldsymbol{C}$ 仅等价！`
          }
        },
        [
          ['常犯误判', '两实对称矩阵相似，是否一定存在==正交矩阵==使它们相似？', '==是的！== 因为 $\\boldsymbol{A}\\sim\\boldsymbol{B}$ 且均实对称，故它们正交相似于同一个对角阵 $\\boldsymbol{\\Lambda}$：$\\boldsymbol{Q}_1^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}_1=\\boldsymbol{\\Lambda}=\\boldsymbol{Q}_2^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{Q}_2$，令正交阵 $\\boldsymbol{Q}=\\boldsymbol{Q}_1\\boldsymbol{Q}_2^{\\mathrm{T}}$ 即得 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{B}$！']
        ],
        [
          {
            q: '关于两个 $n$ 阶实对称矩阵 $\\boldsymbol{A}$ 和 $\\boldsymbol{B}$，以下推断中==必定正确==的是？',
            opts: ['若 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 合同，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 相似', '若 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 相似，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 合同', '若 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 等价，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 合同', '若 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 同秩，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 相似'],
            ans: 1,
            exp: '实对称阵相似 $\\implies$ 特征值全同 $\\implies$ 正负惯性指数全同 $\\implies$ 必合同！其余三项均不成立。'
          }
        ]
      ),

      L('ta-3', '附3', '初等变换的十大核心应用速查表',
        '教材第 5 章二维码压轴专题！一表厘清全书 10 大手算场景中“能做行变换、能做列变换、还是严禁混用”，考前扫一眼永不违规！',
        [
          {
            table: {
              headers: ['#', '计算任务', '构造矩阵与目标形态', '允许的变换类型（红线！）'],
              rows: [
                ['1', '==求矩阵的秩==', '$\\boldsymbol{A} \\to$ 行阶梯形（数非零行数）', '行、列均可（推荐只做行变换）'],
                ['2', '==化行最简形==', '$\\boldsymbol{A} \\to$ 行最简形 $\\boldsymbol{M}$', '==仅允许初等行变换=='],
                ['3', '==化等价标准形==', '$\\boldsymbol{A} \\to \\boldsymbol{E}_{m\\times n}^{(r)}$', '行、列变换可混用'],
                ['4', '==求逆矩阵 $\\boldsymbol{A}^{-1}$==', '$(\\boldsymbol{A}\\mid\\boldsymbol{E}) \\to (\\boldsymbol{E}\\mid\\boldsymbol{A}^{-1})$', '==仅允许初等行变换（严禁混用列！）=='],
                ['5', '==一步求 $\\boldsymbol{A}^{-1}\\boldsymbol{B}$ / 过渡阵==', '$(\\boldsymbol{A}\\mid\\boldsymbol{B}) \\to (\\boldsymbol{E}\\mid\\boldsymbol{A}^{-1}\\boldsymbol{B})$', '==仅允许初等行变换=='],
                ['6', '==解线性方程组==', '$(\\boldsymbol{A}\\mid\\boldsymbol{b}) \\to$ 行最简形', '==仅允许初等行变换（严禁列变换！）=='],
                ['7', '==求向量组极大无关组与线性表示==', '竖排 $(\\boldsymbol{\\alpha}_1,\\dots,\\boldsymbol{\\alpha}_s) \\to$ 行最简形 $\\boldsymbol{M}$', '==仅允许初等行变换（保列关系！）=='],
                ['8', '==求矩阵满秩分解 $\\boldsymbol{A}=\\boldsymbol{B}\\boldsymbol{C}$==', '$\\boldsymbol{A} \\to$ 行最简形 $\\boldsymbol{M}$；$\\boldsymbol{B}=$ 原主元列，$\\boldsymbol{C}=\\boldsymbol{M}$ 非零行', '==仅允许初等行变换=='],
                ['9', '==算高阶行列式 $|\\boldsymbol{A}|$==', '$|\\boldsymbol{A}| =$ 上三角形主对角元乘积', '行、列均可（注意==对换变号、倍乘提系数、倍加不变==）'],
                ['10', '==初等合同变换化二次型标准形==', '$\\begin{pmatrix}\\boldsymbol{A}\\\\\\boldsymbol{E}\\end{pmatrix} \\to \\begin{pmatrix}\\boldsymbol{\\Lambda}\\\\\\boldsymbol{P}\\end{pmatrix}$', '==对 $\\boldsymbol{A}$ 成对做相同行与列变换，对 $\\boldsymbol{E}$ 仅做列变换==']
              ]
            }
          }
        ],
        {
          tag: '考前总口诀',
          title: '一张口诀记牢全部初等变换使用红线',
          tip: '==“求秩、求行列式、化等价标准形——行列通吃；求逆、解方程、找无关组、满秩分解、求过渡阵——死守纯行变换；化二次型合同标准形——行列必须成双成对！”==',
          steps: [
            '考场下笔前花 2 秒钟确认当前任务属于 10 大场景中的哪一种。',
            '只要涉及解未知数、求列组合系数、求 $\\boldsymbol{A}^{-1}$ 或 $\\boldsymbol{A}^{-1}\\boldsymbol{B}$，立刻给自己的手加上“==只做行变换==”安全锁！',
            '每算完一步，顺手用一句极简验算（如 $\\boldsymbol{A}\\boldsymbol{A}^{-1}=\\boldsymbol{E}$、$\\mathrm{tr}(\\boldsymbol{A})=\\sum\\lambda_i$、特解代回原第 1 式）保 100% 满分！'
          ],
          example: {
            problem: String.raw`快速自检：以下 4 个操作哪些合法、哪些违规？① 用 $(\boldsymbol{A}\mid\boldsymbol{b})$ 解方程组时顺手互换了第 1 列与第 2 列；② 求 $\boldsymbol{A}^{-1}$ 时对 $(\boldsymbol{A}\mid\boldsymbol{E})$ 先做行变换再做列变换；③ 算 4 阶行列式时交替用行倍加和列倍加；④ 求向量组秩时把列向量横着排做行变换。`,
            derivation: [
              String.raw`① **违规！**（解方程组换列等于互换了未知量 $x_1, x_2$，不记录变量置换就会写反解！）。`,
              String.raw`② **违规！**（求逆严禁行列混用，见 1.5.3！）。`,
              String.raw`③ **合法！**（行列式转置不变，行倍加与列倍加均可自由混用且值不变！）。`,
              String.raw`④ **合法！**（因为 $\mathrm{r}(\boldsymbol{A}^{\mathrm{T}})=\mathrm{r}(\boldsymbol{A})$，仅求秩时横排竖排均可——但如果要继续找极大无关组，就必须竖排！）。`
            ],
            verify: String.raw`这 4 条边界分清楚，考场 95% 的“过程白算”低级失误彻底归零！`
          }
        },
        [
          ['考前提醒', '记清本教材的 5 个核心记号习惯', '① 单位阵记 ==$\\boldsymbol{E}$==；② 秩记 ==$\\mathrm{r}(\\boldsymbol{A})$==；③ 内积记 ==$\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle$==；④ 特征多项式记 ==$c(\\lambda)=|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$==；⑤ 合同记 ==$\\simeq$==。']
        ],
        [
          {
            q: '以下四个计算任务中，允许在化简过程中==自由混用初等行变换和初等列变换==的是？',
            opts: ['用 $(\\boldsymbol{A},\\boldsymbol{E})$ 求逆矩阵', '用 $(\\boldsymbol{A},\\boldsymbol{b})$ 解线性方程组', '求矩阵的秩与化等价标准形', '求向量组的极大线性无关组并用其表示其余向量'],
            ans: 2,
            exp: '只有求矩阵的秩、化等价标准形与算行列式允许自由混用行、列变换；其余三项均必须死守单一的初等行变换！'
          }
        ]
      )
    ]
  });
})();
