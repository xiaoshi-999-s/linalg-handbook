// 第4章 矩阵的特征值和特征向量（4.1 ~ 4.6，含 4.4* 化零多项式与 4.5* 若尔当标准形）
// 严格同步陈建龙等《线性代数（第三版）》目录、记号（c(\lambda)=|\lambda E - A|）与核心方法
(function () {
  const { registerChapter, S, L, T } = window.LA_BOOK;

  registerChapter({
    id: 'ch4',
    title: '第4章 矩阵的特征值和特征向量',
    desc: '相似矩阵与不变量、特征值与特征向量、可相似对角化充要条件、哈密顿-凯莱定理与最小多项式*、若尔当标准形*、实对称矩阵的正交相似对角化。',
    poem: '矩阵相似必等价，常问可否对角化。一般方阵难求幂，对角化后事好办。\n为此先求特征值，解罢方程得向量。特征向量如不足，标准形归若尔当。',
    sections: [
      // ==================== 4.1 相似矩阵 ====================
      L('t4-1', '4.1', '相似矩阵',
        '同一线性变换在不同基下的矩阵彼此相似；相似对角化把复杂的方阵高次幂 $\\boldsymbol{A}^n$ 化为极简的对角阵乘幂！',
        [
          '==定义（相似矩阵）==：设 $\\boldsymbol{A},\\boldsymbol{B}$ 为 $n$ 阶方阵，若存在 $n$ 阶可逆矩阵 $\\boldsymbol{P}$ 使得 ==$\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P} = \\boldsymbol{B}$==，称 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ ==相似==，记作 ==$\\boldsymbol{A}\\sim\\boldsymbol{B}$==。若 $\\boldsymbol{A}$ 相似于对角阵 $\\boldsymbol{\\Lambda}$，称 $\\boldsymbol{A}$ ==可相似对角化==。',
          '==相似矩阵的六大核心不变量（若 $\\boldsymbol{A}\\sim\\boldsymbol{B}$，则以下必全相等！）==：',
          {
            table: {
              headers: ['不变量', '数学表达', '常用考点'],
              rows: [
                ['① ==同秩==', '$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{B})$', '更强：对任意常数 $k$ 与正整数 $t$，==$\\mathrm{r}(k\\boldsymbol{E}-\\boldsymbol{A})^t = \\mathrm{r}(k\\boldsymbol{E}-\\boldsymbol{B})^t$=='],
                ['② ==同行列式==', '$|\\boldsymbol{A}| = |\\boldsymbol{B}|$', '常用作定未知参数方程之一'],
                ['③ ==同迹（主对角元和）==', '==$\\mathrm{tr}(\\boldsymbol{A}) = \\mathrm{tr}(\\boldsymbol{B})$==', '最快的必要检验条件！'],
                ['④ ==同特征多项式与特征值==', '$|\\lambda\\boldsymbol{E}-\\boldsymbol{A}| = |\\lambda\\boldsymbol{E}-\\boldsymbol{B}|$', '包含重数完全相同'],
                ['⑤ ==多项式仍相似==', '$f(\\boldsymbol{A}) \\sim f(\\boldsymbol{B})$，特别地 ==$\\boldsymbol{A}^n = \\boldsymbol{P}\\boldsymbol{B}^n\\boldsymbol{P}^{-1}$==', '求高次幂与解递推数列'],
                ['⑥ ==可逆阵逆/伴随仍相似==', '$\\boldsymbol{A}^{-1}\\sim\\boldsymbol{B}^{-1}$，$\\boldsymbol{A}^*\\sim\\boldsymbol{B}^*$，$\\boldsymbol{A}^{\\mathrm{T}}\\sim\\boldsymbol{B}^{\\mathrm{T}}$', '综合大题转化工具']
              ]
            }
          },
          '==重要特例==：若 $\\boldsymbol{A}$ 相似于数量矩阵 $k\\boldsymbol{E}$，则 $\\boldsymbol{A} = \\boldsymbol{P}(k\\boldsymbol{E})\\boldsymbol{P}^{-1} = k\\boldsymbol{E}$（==只有数量矩阵自己才与数量矩阵相似！==）。'
        ],
        {
          tag: '不变量与求幂',
          title: '利用“同迹、同行列式、同秩”秒解含参相似矩阵问题 & 对角化求 $\\boldsymbol{A}^n$',
          tip: '题目告诉你“$\\boldsymbol{A}\\sim\\boldsymbol{B}$ 求参数 $a,b$”时，先写 ==$\\mathrm{tr}(\\boldsymbol{A})=\\mathrm{tr}(\\boldsymbol{B})$== 与 ==$|\\boldsymbol{A}|=|\\boldsymbol{B}|$==，90% 的双参数题两行直接解出！',
          steps: [
            '**求未知参数**：列出 $\\mathrm{tr}(\\boldsymbol{A})=\\mathrm{tr}(\\boldsymbol{B})$（一次方程，最简单！）和 $|\\boldsymbol{A}|=|\\boldsymbol{B}|$；若还有参数或遇重特征值，再补用 ==$\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})=\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{B})$==！',
            '**求高次幂 $\\boldsymbol{A}^n$**：由 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{\\Lambda}$ 改写为 ==$\\boldsymbol{A} = \\boldsymbol{P}\\boldsymbol{\\Lambda}\\boldsymbol{P}^{-1}$==（注意 $\\boldsymbol{P}$ 在左、$\\boldsymbol{P}^{-1}$ 在右！），直接得 ==$\\boldsymbol{A}^n = \\boldsymbol{P}\\boldsymbol{\\Lambda}^n\\boldsymbol{P}^{-1}$==！'
          ],
          example: {
            problem: String.raw`已知矩阵 $\boldsymbol{A}=\begin{pmatrix}2 & 0 & 0 \\ 0 & a & 1 \\ 0 & 2 & 3\end{pmatrix}$ 与对角阵 $\boldsymbol{B}=\begin{pmatrix}2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & b\end{pmatrix}$ 相似，求 $a, b$ 的值；并由 $\boldsymbol{P}^{-1}\begin{pmatrix}3 & -1 \\ -1 & 3\end{pmatrix}\boldsymbol{P}=\begin{pmatrix}2 & 0 \\ 0 & 4\end{pmatrix}$（其中 $\boldsymbol{P}=\begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix}$）求教材 4.1 递推数列 $\begin{pmatrix}x_n\\y_n\end{pmatrix}=\boldsymbol{M}^n\begin{pmatrix}1\\1\end{pmatrix}$。`,
            derivation: [
              String.raw`第一问利用 $\mathrm{tr}(\boldsymbol{A})=\mathrm{tr}(\boldsymbol{B})$ 与 $|\boldsymbol{A}|=|\boldsymbol{B}|$：$$\begin{cases}2 + a + 3 = 2 + 1 + b \implies b = a + 2, \\ 2(3a - 2) = 2b \implies 3a - 2 = b.\end{cases}$$ 联立解得 $3a-2 = a+2 \implies a=2,\ b=4$！`,
              String.raw`（检验充分性：$\boldsymbol{B}$ 的特征值 $2,1,4$ 互异，故 $a=2,b=4$ 时 $\boldsymbol{A}$ 有 3 个互异特征值必相似于 $\boldsymbol{B}$！）`,
              String.raw`第二问：先求 $\boldsymbol{P}^{-1}=\frac{1}{-2}\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，于是 $$\begin{pmatrix}x_n\\y_n\end{pmatrix} = \boldsymbol{P}\begin{pmatrix}2^n&0\\0&4^n\end{pmatrix}\boldsymbol{P}^{-1}\begin{pmatrix}1\\1\end{pmatrix} = \begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}2^n&0\\0&4^n\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} = \begin{pmatrix}2^n\\2^n\end{pmatrix}.$$`
            ],
            verify: String.raw`验算 $n=1$：$\begin{pmatrix}3&-1\\-1&3\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2\\2\end{pmatrix}$，与通项 $(2^n,2^n)^{\mathrm{T}}$ 完全吻合！`
          }
        },
        [
          ['必要非充分陷阱', '同迹、同行列式、同特征值就能保证两矩阵相似吗？', '==不能！== 反例：$\\boldsymbol{E}_2=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ 与 $\\boldsymbol{J}=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 同秩、同行列式、同迹、同特征值（均为二重根 $1$），但并不相似（因为 $\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{E}_2)=0\\neq 1=\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{J})$）！']
        ],
        [
          {
            q: '若 3 阶矩阵 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}=\\mathrm{diag}(1, 2, -1)$ 相似，则 $|\\boldsymbol{A}^2 + 2\\boldsymbol{E}| =$',
            opts: ['$12$', '$54$', '$36$', '$24$'],
            ans: 1,
            exp: '由多项式相似性 $\\boldsymbol{A}^2+2\\boldsymbol{E} \\sim \\boldsymbol{B}^2+2\\boldsymbol{E} = \\mathrm{diag}(1+2,\\ 4+2,\\ 1+2) = \\mathrm{diag}(3,6,3)$，行列式 $=3\\times 6\\times 3 = 54$！'
          },
          {
            q: '若矩阵 $\\boldsymbol{A}$ 相似于单位矩阵 $\\boldsymbol{E}$，则 $\\boldsymbol{A}$ 必定等于？',
            opts: ['任意可逆矩阵', '任意正交矩阵', '$\\boldsymbol{E}$ 本身', '任意秩为 $n$ 的对角阵'],
            ans: 2,
            exp: '若 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{E}$，则 $\\boldsymbol{A}=\\boldsymbol{P}\\boldsymbol{E}\\boldsymbol{P}^{-1}=\\boldsymbol{P}\\boldsymbol{P}^{-1}=\\boldsymbol{E}$！'
          }
        ]
      ),

      // ==================== 4.2 特征值与特征向量 ====================
      L('t4-2', '4.2', '特征值与特征向量',
        '特征向量是在矩阵变换 $\\boldsymbol{A}\\boldsymbol{\\xi}$ 下只伸缩不改方向的特殊非零向量，特征值就是伸缩比例——这是整个第 4、5 章的心脏！',
        [
          '==定义==：设 $\\boldsymbol{A}$ 为 $n$ 阶方阵，若存在数 $\\lambda$ 和==非零==列向量 $\\boldsymbol{\\xi}\\neq\\boldsymbol{0}$ 使 ==$\\boldsymbol{A}\\boldsymbol{\\xi} = \\lambda\\boldsymbol{\\xi}$==（即 ==$(\\lambda\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{\\xi}=\\boldsymbol{0}$==），称 $\\lambda$ 为 $\\boldsymbol{A}$ 的==特征值==，$\\boldsymbol{\\xi}$ 为 $\\boldsymbol{A}$ 属于 $\\lambda$ 的==特征向量==。',
          '==特征多项式（严格按教材记号！）==：==$c(\\lambda) = |\\lambda\\boldsymbol{E} - \\boldsymbol{A}|$==（首项为 $+\\lambda^n$）；方程 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|=0$ 称为特征方程，其全部 $n$ 个复根（计重数）为 $\\boldsymbol{A}$ 的全部特征值。',
          { label: '特征值两大铁律（韦达定理）', formula: String.raw`$$\lambda_1 + \lambda_2 + \cdots + \lambda_n = \mathrm{tr}(\boldsymbol{A}) = \sum_{i=1}^{n} a_{ii}, \qquad \lambda_1\lambda_2\cdots\lambda_n = |\boldsymbol{A}|$$` },
          '==派生矩阵的特征值与特征向量总表（设 $\\boldsymbol{A}\\boldsymbol{\\xi}=\\lambda\\boldsymbol{\\xi}$）==：',
          {
            table: {
              headers: ['派生矩阵', '对应特征值', '原特征向量 $\\boldsymbol{\\xi}$ 是否保持不变？'],
              rows: [
                ['$k\\boldsymbol{A}$', '==$k\\lambda$==', '✅ 保持不变'],
                ['$\\boldsymbol{A}^m\\ (m\\ge 1)$', '==$\\lambda^m$==', '✅ 保持不变'],
                ['矩阵多项式 $f(\\boldsymbol{A})$', '==$f(\\lambda)$==', '✅ 保持不变'],
                ['$\\boldsymbol{A}^{-1}$（可逆时）', '==$\\lambda^{-1}$==', '✅ 保持不变'],
                ['$\\boldsymbol{A}^*$（可逆时）', '==$|\\boldsymbol{A}|\\lambda^{-1}$==', '✅ 保持不变'],
                ['$\\boldsymbol{A}^{\\mathrm{T}}$', '==$\\lambda$（完全相同）==', '❌ ==一般会改变！=='],
                ['$\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}$', '==$\\lambda$（完全相同）==', '❌ 变为 ==$\\boldsymbol{P}^{-1}\\boldsymbol{\\xi}$==']
              ]
            }
          },
          '==三大重要性质==：① $\\boldsymbol{A}$ 可逆 $\\iff$ ==$0$ 不是 $\\boldsymbol{A}$ 的特征值==；② 属于同一特征值 $\\lambda_0$ 的所有特征向量（添上 $\\boldsymbol{0}$）构成齐次方程组 $(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{x}=\\boldsymbol{0}$ 的解空间（称为==特征子空间==）；③ ==属于不同特征值的特征向量必线性无关==！'
        ],
        {
          tag: '核心大算法',
          title: '求方阵全部特征值与特征向量的 4 步零错流程（含三次多项式避硬展技巧！）',
          tip: '算 3 阶特征多项式 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$ 时，==千万别盲目用对角线法则全部展开成 $\\lambda^3+p\\lambda^2+q\\lambda+r$==！优先观察行和/列和相等或两行相减，直接提一次公因式 $(\\lambda-\\lambda_1)$，剩下 2 阶十字相乘秒出全部根！',
          steps: [
            '**列特征行列式**：写出 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$（主对角元全变 $\\lambda - a_{ii}$，非对角元==全部变负号 $-a_{ij}$==！）。',
            '**巧提因式求根**：先看每行之和是否相等（可立刻提出 $(\\lambda - \\text{行和})$），或把某两行/列相减造零提出公因式，再展开剩下的 2 阶行列式求出全部特征值 $\\lambda_1,\\dots,\\lambda_n$；==立刻用 $\\sum\\lambda_i = \\mathrm{tr}(\\boldsymbol{A})$ 验算一遍！==',
            '**逐个解齐次方程组**：对每个互异特征值 $\\lambda_i$，解齐次线性方程组 ==$(\\lambda_i\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{x}=\\boldsymbol{0}$==，求出基础解系 $\\boldsymbol{\\xi}_{i1},\\dots,\\boldsymbol{\\xi}_{is}$。',
            '**规范写答案**：属于 $\\lambda_i$ 的全部特征向量为 $k_1\\boldsymbol{\\xi}_{i1}+\\dots+k_s\\boldsymbol{\\xi}_{is}$（必须注明==“$k_1,\\dots,k_s$ 不全为零”==！）。'
          ],
          example: {
            problem: String.raw`求矩阵 $\boldsymbol{A}=\begin{pmatrix}2 & -1 & 2 \\ 5 & -3 & 3 \\ -1 & 0 & -2\end{pmatrix}$ 的全部特征值与特征向量。`,
            derivation: [
              String.raw`写出特征行列式并通过行变换提公因式：$$|\lambda\boldsymbol{E}-\boldsymbol{A}| = \begin{vmatrix}\lambda-2 & 1 & -2 \\ -5 & \lambda+3 & -3 \\ 1 & 0 & \lambda+2\end{vmatrix} \xlongequal{\mathrm{c}_1+\mathrm{c}_3} \begin{vmatrix}\lambda-4 & 1 & -2 \\ -8 & \lambda+3 & -3 \\ \lambda+3 & 0 & \lambda+2\end{vmatrix}$$ （或直接按第 3 行展开：$=1\cdot(-3+2\lambda+6)+(\lambda+2)[(\lambda-2)(\lambda+3)+5] = (2\lambda+3)+(\lambda+2)(\lambda^2+\lambda-1) = \lambda^3+3\lambda^2+3\lambda+1 = (\lambda+1)^3$！）`,
              String.raw`验证迹：$\mathrm{tr}(\boldsymbol{A})=2-3-2=-3 = (-1)+(-1)+(-1)$，精准！故特征值为三重根 $\lambda_1=\lambda_2=\lambda_3=-1$。`,
              String.raw`解 $(-\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$：$$-\boldsymbol{E}-\boldsymbol{A} = \begin{pmatrix}-3 & 1 & -2 \\ -5 & 2 & -3 \\ 1 & 0 & 1\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_1\leftrightarrow\mathrm{r}_3 \\ \mathrm{r}_2+5\mathrm{r}_1 \\ \mathrm{r}_3+3\mathrm{r}_1}} \begin{pmatrix}1 & 0 & 1 \\ 0 & 2 & 2 \\ 0 & 1 & 1\end{pmatrix} \to \begin{pmatrix}1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0\end{pmatrix}.$$`,
              String.raw`得唯一基础解 $\boldsymbol{\xi}=(-1,-1,1)^{\mathrm{T}}$（也可取 $(1,1,-1)^{\mathrm{T}}$）。故全部特征向量为 $k(1,1,-1)^{\mathrm{T}}\ (k\neq 0)$。`
            ],
            verify: String.raw`验算 $\boldsymbol{A}\boldsymbol{\xi} = (2-1-2,\ 5-3-3,\ -1+0+2)^{\mathrm{T}} = (-1,-1,1)^{\mathrm{T}} = (-1)\boldsymbol{\xi}$！`
          }
        },
        [
          ['常犯概念错', '零向量是特征向量吗？不同特征值的特征向量之和还是特征向量吗？', '① ==零向量绝对不是特征向量！== 写全部特征向量时务必加“非零/系数不全为零”；② 属于==同一==特征值的两个特征向量之和（只要非零）仍是特征向量，但属于==不同==特征值的两个特征向量之和==绝不是特征向量==！'],
          ['行列式抄错符号', '写 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$ 忘记非对角元变负号', '因为是 $\\lambda\\boldsymbol{E} \\mathbf{-} \\boldsymbol{A}$，所以==所有非主对角线元素全部要加负号==（或者算 $|\\boldsymbol{A}-\\lambda\\boldsymbol{E}|=0$ 也可以，但注意奇阶时差一个负号，写多项式 $c(\\lambda)$ 时按教材统一用 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$！）。']
        ],
        [
          {
            q: '已知 3 阶矩阵 $\\boldsymbol{A}$ 的特征值为 $1, 2, -3$，则 $|\\boldsymbol{A}^* + 2\\boldsymbol{E}| =$',
            opts: ['$0$', '$-24$', '$-16$', '$16$'],
            ans: 3,
            exp: '先算 $|\\boldsymbol{A}|=1\\cdot 2\\cdot(-3)=-6$；$\\boldsymbol{A}^*$ 的特征值为 $\\frac{|\\boldsymbol{A}|}{\\lambda_i} = -6, -3, 2$；故 $\\boldsymbol{A}^*+2\\boldsymbol{E}$ 的特征值为 $-4, -1, 4$，行列式 $=(-4)(-1)(4)=16$！'
          },
          {
            q: '设 $\\boldsymbol{A} = \\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$，其中 $\\boldsymbol{\\alpha}=(1,2,3)^{\\mathrm{T}},\\ \\boldsymbol{\\beta}=(2,-1,1)^{\\mathrm{T}}$，则 $\\boldsymbol{A}$ 的三个特征值是？',
            opts: ['$3, 0, 0$', '$1, 2, 3$', '$2, -1, 1$', '$6, 0, 0$'],
            ans: 0,
            exp: '秩 1 矩阵必有 $n-1=2$ 个零特征值，剩下唯一的特征值等于迹 $\\mathrm{tr}(\\boldsymbol{A})=\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha}=2-2+3=3$，故特征值为 $3, 0, 0$！'
          },
          {
            q: '设 3 阶方阵 $\\boldsymbol{A}$ 的特征值为 $-1, 1, 2$，则矩阵 $\\boldsymbol{B} = \\boldsymbol{A}^3 - 2\\boldsymbol{A} + 3\\boldsymbol{E}$ 的行列式 $|\\boldsymbol{B}|$ 等于？',
            opts: ['$28$', '$42$', '$56$', '$-56$'],
            ans: 2,
            exp: '令 $f(\\lambda)=\\lambda^3-2\\lambda+3$，则 $\\boldsymbol{B}$ 的三个特征值为 $f(-1)=4,\\ f(1)=2,\\ f(2)=7$，故 $|\\boldsymbol{B}|=4\\times 2\\times 7=56$！'
          },
          {
            q: '若 3 阶方阵 $\\boldsymbol{A}$ 每行元素之和均为 $4$，且已知 $\\mathrm{tr}(\\boldsymbol{A})=5$、$|\\boldsymbol{A}|=-24$，则 $\\boldsymbol{A}$ 的另外两个特征值为？',
            opts: ['$3$ 与 $-2$', '$-3$ 与 $2$', '$6$ 与 $-1$', '$4$ 与 $-3$'],
            ans: 0,
            exp: '每行和为 $4$ 立刻锁定 $\\lambda_1=4$；由迹与行列式铁律得 $\\lambda_2+\\lambda_3=5-4=1$ 且 $\\lambda_2\\lambda_3=-24/4=-6$，解得 $3$ 与 $-2$！'
          }
        ],
        [
          {
            tag: '三大秒杀技',
            title: '不用算行列式！三类特殊矩阵 3 秒钟直读全部特征值',
            tip: '考场上遇到这三种矩阵千万别傻算 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$，直接秒写特征值节省 5 分钟！',
            steps: [
              '**① 三角阵 / 对角阵 / 分块三角阵**：上（下）三角阵的特征值就是==主对角线全部元素==；分块三角阵 $\\begin{pmatrix}\\boldsymbol{A}&\\boldsymbol{C}\\\\\\boldsymbol{O}&\\boldsymbol{B}\\end{pmatrix}$ 的特征值就是 $\\boldsymbol{A}$ 和 $\\boldsymbol{B}$ 的特征值合并！',
              '**② 秩 1 矩阵 $\\boldsymbol{A}=\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$**：必有 $n-1$ 个 ==$0$== 特征值，最后 1 个特征值就是迹 ==$\\mathrm{tr}(\\boldsymbol{A}) = \\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha}$==！',
              '**③ 每行和（或每列和）全等于 $c$ 的矩阵**：数 ==$c$ 必是一个特征值==，且全 1 向量 $(1,1,\\dots,1)^{\\mathrm{T}}$ 正是行和相等阵属于 $c$ 的特征向量！（特别地，若矩阵写成 $a\\boldsymbol{E} + b\\boldsymbol{J}$ 且 $\\boldsymbol{J}$ 为全 1 阵，则特征值秒得 $a+nb$ 与 $n-1$ 个 $a$！）'
            ],
            example: {
              problem: String.raw`不展开行列式，3 秒写出 4 阶矩阵 $\boldsymbol{A}=\begin{pmatrix}3 & 1 & 1 & 1 \\ 1 & 3 & 1 & 1 \\ 1 & 1 & 3 & 1 \\ 1 & 1 & 1 & 3\end{pmatrix}$ 的全部特征值与行列式 $|\boldsymbol{A}|$。`,
              derivation: [
                String.raw`拆成 $\boldsymbol{A} = 2\boldsymbol{E} + \boldsymbol{J}_4$，其中全 1 矩阵 $\boldsymbol{J}_4 = (1,1,1,1)^{\mathrm{T}}(1,1,1,1)$ 是秩 1 矩阵，特征值秒看为 $4, 0, 0, 0$！`,
                String.raw`由多项式特征值公式 $f(\lambda)=2+\lambda$，立得 $\boldsymbol{A}$ 的全部特征值为 $6, 2, 2, 2$！`,
                String.raw`行列式 $|\boldsymbol{A}| = 6\times 2\times 2\times 2 = 48$！`
              ],
              verify: String.raw`迹 $=3\times 4=12=6+2+2+2$，完全吻合！`
            }
          }
        ]
      ),

      // ==================== 4.3 矩阵可相似对角化的条件 ====================
      L('t4-3', '4.3', '矩阵可相似对角化的条件',
        '不是所有方阵都能对角化！核心判断只需盯住“重特征值”：每个 $k_i$ 重根是否正好能凑够 $k_i$ 个线性无关的特征向量！',
        [
          '==定理 4.3（核心充要条件）==：$n$ 阶矩阵 $\\boldsymbol{A}$ 可相似对角化 $\\iff$ $\\boldsymbol{A}$ 有 ==$n$ 个线性无关的特征向量==。若 $\\boldsymbol{\\xi}_1,\\dots,\\boldsymbol{\\xi}_n$ 是对应于 $\\lambda_1,\\dots,\\lambda_n$ 的 $n$ 个线性无关特征向量，令 $\\boldsymbol{P}=(\\boldsymbol{\\xi}_1,\\dots,\\boldsymbol{\\xi}_n)$，则 ==$\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P} = \\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$==。',
          '==定理 4.4（分块合并定理）==：属于不同特征值的线性无关特征向量合并在一起，==整体仍然线性无关==！',
          { label: '实战最常用充要判别（重数检验法）', formula: String.raw`$$\boldsymbol{A}\text{ 可相似对角化} \iff \text{对每个 } k_i \text{ 重特征值 } \lambda_i,\ \text{几何重数 } n - \mathrm{r}(\lambda_i\boldsymbol{E}-\boldsymbol{A}) = k_i \iff \mathrm{r}(\lambda_i\boldsymbol{E}-\boldsymbol{A}) = n - k_i$$` },
          '==两条黄金充分条件==：① 若 $\\boldsymbol{A}$ 有 ==$n$ 个互不相同的特征值==（全单根），则必可相似对角化！② 若 $\\boldsymbol{A}$ 为==实对称矩阵==，则必可（正交）相似对角化！（注意：重根对应的几何重数恒满足 $1 \\le n-\\mathrm{r}(\\lambda_i\\boldsymbol{E}-\\boldsymbol{A}) \\le k_i$，单根自动等于 $1$，所以==只需检查重根！==）。'
        ],
        {
          tag: '判别与对角化',
          title: '含参数矩阵可相似对角化的标准判别法 + 求 $\\boldsymbol{P}$ 与 $\\boldsymbol{\\Lambda}$',
          tip: '讨论参数 $a, b$ 使矩阵 $\\boldsymbol{A}$ 可相似对角化时：==单特征值根本不用管，只需把 $k$ 重特征值 $\\lambda_0$ 代入 $\\lambda_0\\boldsymbol{E}-\\boldsymbol{A}$，令其秩严格等于 $n - k$！==',
          steps: [
            '求出 $\\boldsymbol{A}$ 的全部特征值，并标注每个特征值的代数重数 $k_i$。',
            '对所有==重特征值（$k_i \\ge 2$）==，写出矩阵 $\\lambda_i\\boldsymbol{E}-\\boldsymbol{A}$ 并初等行变换化阶梯形。',
            '判定是否满足 ==$\\mathrm{r}(\\lambda_i\\boldsymbol{E}-\\boldsymbol{A}) = n - k_i$==：只要有一个重根不满足（即秩 $> n-k_i$），立即宣告==不可相似对角化==！',
            '若全满足，求出每个特征值对应的基础解系，按==严格对应顺序==竖排拼成 $\\boldsymbol{P}=(\\boldsymbol{\\xi}_1,\\dots,\\boldsymbol{\\xi}_n)$，则 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}=\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$！'
          ],
          example: {
            problem: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}1 & 0 & 0 \\ 0 & 2 & a \\ 1 & 0 & 2\end{pmatrix}$，问 $a$ 为何值时 $\boldsymbol{A}$ 可相似对角化？若可对角化，求 $\boldsymbol{P}$ 使 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$。`,
            derivation: [
              String.raw`算特征多项式：$$|\lambda\boldsymbol{E}-\boldsymbol{A}| = \begin{vmatrix}\lambda-1 & 0 & 0 \\ 0 & \lambda-2 & -a \\ -1 & 0 & \lambda-2\end{vmatrix} = (\lambda-1)(\lambda-2)^2.$$ 故特征值为单根 $\lambda_1=1$ 与二重根 $\lambda_2=\lambda_3=2$。`,
              String.raw`仅需检验二重根 $\lambda=2$：要求 $\mathrm{r}(2\boldsymbol{E}-\boldsymbol{A}) = 3 - 2 = 1$！写出：$$2\boldsymbol{E}-\boldsymbol{A} = \begin{pmatrix}1 & 0 & 0 \\ 0 & 0 & -a \\ -1 & 0 & 0\end{pmatrix} \xrightarrow{\mathrm{r}_3+\mathrm{r}_1} \begin{pmatrix}1 & 0 & 0 \\ 0 & 0 & -a \\ 0 & 0 & 0\end{pmatrix}.$$`,
              String.raw`显然 $\mathrm{r}(2\boldsymbol{E}-\boldsymbol{A})=1 \iff -a = 0 \iff a = 0$！故**当且仅当 $a=0$ 时 $\boldsymbol{A}$ 可相似对角化**！`,
              String.raw`当 $a=0$ 时，分别解 $(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 得 $\boldsymbol{\xi}_1=(1,0,-1)^{\mathrm{T}}$；解 $(2\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$（即 $x_1=0$）得 $\boldsymbol{\xi}_2=(0,1,0)^{\mathrm{T}},\ \boldsymbol{\xi}_3=(0,0,1)^{\mathrm{T}}$。令 $\boldsymbol{P}=\begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 0 & 1\end{pmatrix}$，则 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\mathrm{diag}(1,2,2)$！`
            ],
            verify: String.raw`用 $\boldsymbol{A}\boldsymbol{P} = \boldsymbol{P}\boldsymbol{\Lambda}$ 验算（永远比先求 $\boldsymbol{P}^{-1}$ 再算 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$ 快十倍！）：$\boldsymbol{A}\boldsymbol{\xi}_1=(1,0,-1)^{\mathrm{T}}=1\cdot\boldsymbol{\xi}_1$，另两列显然均为 $2$ 倍！`
          }
        },
        [
          ['验算捷径', '验证 $\\boldsymbol{P}^{-1}\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{\\Lambda}$ 绝不要先求 $\\boldsymbol{P}^{-1}$！', '只需检查两件事：① $|\\boldsymbol{P}|\\neq 0$（可逆）；② ==$\\boldsymbol{A}\\boldsymbol{P} = \\boldsymbol{P}\\boldsymbol{\\Lambda}$==（即每列满足 $\\boldsymbol{A}\\boldsymbol{\\xi}_i=\\lambda_i\\boldsymbol{\\xi}_i$），瞬间确认无错！'],
          ['顺序对齐', '$\\boldsymbol{P}$ 的列与 $\\boldsymbol{\\Lambda}$ 的对角元必须严格一一对应', '第 $j$ 列放哪个特征值的特征向量，$\\boldsymbol{\\Lambda}$ 的第 $(j,j)$ 位就必须放对应的那个特征值 $\\lambda_j$！']
        ],
        [
          {
            q: '下列 3 阶矩阵中，==不能==相似对角化的是？',
            opts: [
              '$\\begin{pmatrix}1 & 2 & 3 \\\\ 0 & 2 & 4 \\\\ 0 & 0 & 3\\end{pmatrix}$',
              '$\\begin{pmatrix}1 & 2 & 0 \\\\ 2 & 1 & 0 \\\\ 0 & 0 & 3\\end{pmatrix}$',
              '$\\begin{pmatrix}2 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2\\end{pmatrix}$',
              '$\\begin{pmatrix}2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2\\end{pmatrix}$'
            ],
            ans: 2,
            exp: 'A 有 3 个互异特征值 $1,2,3$；B 是实对称矩阵；D 本身就是对角阵；C 有三重特征值 $2$，但 $\\mathrm{r}(2\\boldsymbol{E}-\\boldsymbol{C})=1\\neq 3-3=0$，故不可对角化！'
          },
          {
            q: '若 $n$ 阶方阵 $\\boldsymbol{A}$ 可相似对角化，且 $\\mathrm{r}(\\boldsymbol{A})=r$，则 $\\boldsymbol{A}$ 的非零特征值的个数（计重数）必等于？',
            opts: ['$n - r$', '$r$', '$n$', '无法确定'],
            ans: 1,
            exp: '可对角化 $\\implies \\boldsymbol{A}\\sim\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$，而相似保秩，对角阵的秩恰好等于非零对角元（非零特征值）的个数 $r$！（注：不可对角化时该结论不成立，如 $\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ 秩为 1 但非零特征值 0 个！）'
          },
          {
            q: '矩阵 $\\boldsymbol{A} = \\begin{pmatrix}1 & a & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1\\end{pmatrix}$ 可相似对角化的充要条件是？',
            opts: ['仅当 $a=0$', '仅当 $a\\neq 0$', '任意实数 $a$', '对任何 $a$ 都不可对角化'],
            ans: 2,
            exp: '高频避坑题！特征值为二重根 $1$ 与单根 $2$；检验 $\\boldsymbol{E}-\\boldsymbol{A}=\\begin{pmatrix}0&-a&0\\\\0&-1&0\\\\0&0&0\\end{pmatrix}$，无论 $a$ 取何值其秩恒为 $1 = 3-2$，故对任意实数 $a$ 都可对角化！'
          },
          {
            q: '若 $n$ 阶方阵 $\\boldsymbol{A}$ 满足 $\\boldsymbol{A}^2 = \\boldsymbol{A}$（幂等矩阵），则关于 $\\boldsymbol{A}$ 的特征值与可对角化性，正确的是？',
            opts: [
              '特征值只能为 $0$ 或 $1$，且必可相似对角化',
              '特征值只能为 $0$ 或 $1$，但未必可相似对角化',
              '特征值只能为 $1$ 或 $-1$，且必可相似对角化',
              '必须满足 $|\\boldsymbol{A}|\\neq 0$ 才可相似对角化'
            ],
            ans: 0,
            exp: '由 $\\boldsymbol{A}(\\boldsymbol{A}-\\boldsymbol{E})=\\boldsymbol{O}$ 知化零多项式 $\\lambda(\\lambda-1)$ 无重根（或由 $\\mathrm{r}(\\boldsymbol{A})+\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A})=n$ 得两特征子空间维数之和为 $n$），故特征值只含 $0,1$ 且必可相似对角化！'
          }
        ]
      ),

      // ==================== 4.4 化零多项式 * ====================
      S('s4-4', '4.4', '化零多项式 *', [
        T('t4-4-1', '4.4.1', '哈密顿-凯莱定理',
          '“每个方阵都满足自己的特征方程”——哈密顿-凯莱定理是矩阵降次、求高次幂 $\\boldsymbol{A}^{100}$ 与求逆矩阵多项式表达式的终极神技！',
          [
            '==化零多项式==：若多项式 $f(\\lambda)$ 满足 ==$f(\\boldsymbol{A}) = \\boldsymbol{O}$==，则称 $f(\\lambda)$ 为方阵 $\\boldsymbol{A}$ 的一个==化零多项式==（注意：$\\boldsymbol{A}$ 的所有特征值必是其任意化零多项式的根）。',
            '==定理 4.5（哈密顿-凯莱 / Hamilton-Cayley 定理）==：设 $n$ 阶方阵 $\\boldsymbol{A}$ 的特征多项式为 $c(\\lambda) = |\\lambda\\boldsymbol{E}-\\boldsymbol{A}| = \\lambda^n + a_1\\lambda^{n-1} + \\cdots + a_{n-1}\\lambda + a_n$，则 ==$c(\\boldsymbol{A}) = \\boldsymbol{O}$==！',
            { label: '哈密顿-凯莱降次与求逆恒等式', formula: String.raw`$$\boldsymbol{A}^n + a_1\boldsymbol{A}^{n-1} + \cdots + a_{n-1}\boldsymbol{A} + a_n\boldsymbol{E} = \boldsymbol{O}; \qquad \text{当 }\boldsymbol{A}\text{ 可逆时}\ \boldsymbol{A}^{-1} = -\frac{1}{a_n}(\boldsymbol{A}^{n-1} + a_1\boldsymbol{A}^{n-2} + \cdots + a_{n-1}\boldsymbol{E})$$` },
            '==威力==：任何高次矩阵多项式 $g(\\boldsymbol{A})$（甚至 $\\boldsymbol{A}^{100}-2\\boldsymbol{A}^{50}$）都可以用 $c(\\lambda)$ 做==带余除法==降成次数不超过 $n-1$ 的低次多项式 $r(\\boldsymbol{A})$！'
          ],
          {
            tag: '高次幂降次神技',
            title: '哈密顿-凯莱 + 多项式带余除法秒算高次矩阵多项式 $g(\\boldsymbol{A})$（教材 p.172）',
            tip: '即使矩阵==不能对角化==（有重特征值缺特征向量），哈密顿-凯莱带余除法依然 100% 有效！遇到 $c(\\lambda)$ 有==重根 $\\lambda_0$== 时，把余式等式两边对 $\\lambda$ ==求导==再代入 $\\lambda_0$，立刻补足方程！',
            steps: [
              '求出特征多项式 $c(\\lambda) = |\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$ 及其全部根（含重数）。',
              '设待求高次式 $g(\\lambda) = c(\\lambda)q(\\lambda) + r(\\lambda)$，其中余式 $r(\\lambda)$ 次数 $\\le n-1$（3 阶就设 ==$r(\\lambda)=a\\lambda^2+b\\lambda+c$==）。',
              '把 $c(\\lambda)$ 的每个根代入得 $g(\\lambda_i)=r(\\lambda_i)$；若 $\\lambda_0$ 是 $k$ 重根，再对等式两边依次求 $1, 2, \\dots, k-1$ 阶导数并代入 $\\lambda_0$（即 $g\'(\\lambda_0)=r\'(\\lambda_0),\\dots$）！',
              '解出待定系数 $a,b,c$，由 $c(\\boldsymbol{A})=\\boldsymbol{O}$ 直接得 ==$g(\\boldsymbol{A}) = r(\\boldsymbol{A}) = a\\boldsymbol{A}^2+b\\boldsymbol{A}+c\\boldsymbol{E}$==！'
            ],
            example: {
              problem: String.raw`（教材 p.172 同型经典题）设 3 阶矩阵 $\boldsymbol{A}$ 的特征多项式为 $c(\lambda) = (\lambda-1)(\lambda+1)^2$，求矩阵 $\boldsymbol{A}^{100} - 2\boldsymbol{A}^{50}$ 的简洁表达式。`,
              derivation: [
                String.raw`设 $g(\lambda) = \lambda^{100} - 2\lambda^{50} = c(\lambda)q(\lambda) + (a\lambda^2 + b\lambda + c)$。`,
                String.raw`因 $c(\lambda)$ 有单根 $\lambda=1$ 和二重根 $\lambda=-1$，分别代入 $\lambda=1$、$\lambda=-1$，并对等式两边求导（$g'(\lambda)=100\lambda^{99}-100\lambda^{49}$，且 $[c(\lambda)q(\lambda)]'|_{\lambda=-1}=0$！）再代入 $\lambda=-1$：$$\begin{cases} \lambda=1: & 1 - 2 = a + b + c \implies a+b+c = -1, \\ \lambda=-1: & 1 - 2 = a - b + c \implies a-b+c = -1, \\ \text{求导代入 }\lambda=-1: & -100 - (-100) = 2a(-1) + b \implies -2a+b = 0. \end{cases}$$`,
                String.raw`三式立解得 $b = 0,\ a = 0,\ c = -1$！故 $r(\lambda) = -1$。`,
                String.raw`由哈密顿-凯莱定理 $c(\boldsymbol{A})=\boldsymbol{O}$，立得：$$\boldsymbol{A}^{100} - 2\boldsymbol{A}^{50} = r(\boldsymbol{A}) = -\boldsymbol{E}!$$`
              ],
              verify: String.raw`验证 $\boldsymbol{A}=\mathrm{diag}(1,-1,-1)$ 时 $\boldsymbol{A}^{100}-2\boldsymbol{A}^{50}=\boldsymbol{E}-2\boldsymbol{E}=-\boldsymbol{E}$；即使 $\boldsymbol{A}$ 含若尔当块 $\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$，其 100 次方右上角为 $-100$、2 倍 50 次方右上角为 $2(-50)=-100$，相减也正好为 $0$，结果依然是 $-\boldsymbol{E}$！`
            }
          },
          [
            ['严禁误证', '为什么不能把 $\\lambda=\\boldsymbol{A}$ 直接代进 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$ 写成 $|\\boldsymbol{A}\\boldsymbol{E}-\\boldsymbol{A}|=|\\boldsymbol{O}|=0$ 来证哈密顿-凯莱定理？', '==大错！== $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|$ 是先展开成标量多项式 $c(\\lambda)$ 再代矩阵得==矩阵 $\\boldsymbol{O}$==，而 $|\\boldsymbol{A}-\\boldsymbol{A}|$ 算出来是==数字 $0$==，类型完全不同！严格证明须借助伴随矩阵 $\\boldsymbol{B}(\\lambda)\\boldsymbol{B}^*(\\lambda)=c(\\lambda)\\boldsymbol{E}$ 比较 $\\lambda^i$ 系数矩阵（见教材 p.170）。']
          ],
          [
            {
              q: '设 2 阶方阵 $\\boldsymbol{A}$ 的迹 $\\mathrm{tr}(\\boldsymbol{A})=5$，行列式 $|\\boldsymbol{A}|=6$，则由哈密顿-凯莱定理必有？',
              opts: [
                '$\\boldsymbol{A}^2 - 5\\boldsymbol{A} + 6\\boldsymbol{E} = \\boldsymbol{O}$',
                '$\\boldsymbol{A}^2 + 5\\boldsymbol{A} + 6\\boldsymbol{E} = \\boldsymbol{O}$',
                '$\\boldsymbol{A}^2 - 6\\boldsymbol{A} + 5\\boldsymbol{E} = \\boldsymbol{O}$',
                '$\\boldsymbol{A}^2 - 5\\boldsymbol{A} - 6\\boldsymbol{E} = \\boldsymbol{O}$'
              ],
              ans: 0,
              exp: '2 阶特征多项式永远是 $c(\\lambda)=\\lambda^2 - \\mathrm{tr}(\\boldsymbol{A})\\lambda + |\\boldsymbol{A}| = \\lambda^2 - 5\\lambda + 6$，代入 $\\boldsymbol{A}$ 得 $\\boldsymbol{A}^2-5\\boldsymbol{A}+6\\boldsymbol{E}=\\boldsymbol{O}$！'
            },
            {
              q: '承上题，该 2 阶矩阵的逆矩阵 $\\boldsymbol{A}^{-1}$ 可表为？',
              opts: ['$\\frac{1}{6}(5\\boldsymbol{E} - \\boldsymbol{A})$', '$\\frac{1}{6}(\\boldsymbol{A} - 5\\boldsymbol{E})$', '$\\frac{1}{5}(6\\boldsymbol{E} - \\boldsymbol{A})$', '$5\\boldsymbol{E} - \\boldsymbol{A}$'],
              ans: 0,
              exp: '由 $\\boldsymbol{A}(5\\boldsymbol{E}-\\boldsymbol{A})=6\\boldsymbol{E}$ 两边除以 $6$ 立得 $\\boldsymbol{A}^{-1}=\\frac{1}{6}(5\\boldsymbol{E}-\\boldsymbol{A})$！'
            }
          ]
        ),

        T('t4-4-2', '4.4.2', '最小多项式',
          '所有化零多项式中“次数最低且首一”的那一个唯一核心多项式 $m(\\lambda)$，它直接控制着矩阵能否相似对角化以及若尔当块的最大阶数！',
          [
            '==定义 4.5（最小多项式）==：$n$ 阶矩阵 $\\boldsymbol{A}$ 的==首项系数为 $1$、次数最低==的化零多项式称为 $\\boldsymbol{A}$ 的==最小多项式==，记作 ==$m(\\lambda)$==。',
            '==四大核心性质（性质 4.10–4.12 及对角化刻画）==：',
            '• ① ==整除性==：$m(\\lambda)$ 整除 $\\boldsymbol{A}$ 的==任意==化零多项式 $\\varphi(\\lambda)$（特别地 ==$m(\\lambda) \\mid c(\\lambda)$==）；',
            '• ② ==唯一性==：任意方阵的最小多项式==唯一==，且相似矩阵有相同的最小多项式；',
            '• ③ ==同根性==：若 $c(\\lambda) = \\prod_{i=1}^s (\\lambda-\\lambda_i)^{c_i}$（$\\lambda_i$ 互异），则 $m(\\lambda)$ 必含==全部不同的特征值因子==，即 ==$m(\\lambda) = \\prod_{i=1}^s (\\lambda-\\lambda_i)^{t_i}\\ (1 \\le t_i \\le c_i)$==！',
            '• ④ ==对角化黄金等价定理==：$\\boldsymbol{A}$ 可相似对角化 $\\iff$ ==$m(\\lambda)$ 没有重根==（即 $m(\\lambda)=(\\lambda-\\lambda_1)(\\lambda-\\lambda_2)\\cdots(\\lambda-\\lambda_s)$，所有指数 $t_i=1$）！'
          ],
          {
            tag: '因式试探法',
            title: '系统求任意方阵最小多项式 $m(\\lambda)$ 的三步标准算法（教材例 4.14）',
            tip: '先把 $c(\\lambda)$ 彻底分解，列出所有满足 $1\\le t_i\\le c_i$ 的候选多项式，==从最低次开始往高次逐个代入 $\\boldsymbol{A}$ 检验谁先等于 $\\boldsymbol{O}$==！',
            steps: [
              '计算并完全因式分解特征多项式 ==$c(\\lambda) = \\prod_{i=1}^s (\\lambda - \\lambda_i)^{c_i}$==（单根的指数已经锁定为 $t_i = 1$！）。',
              '按次数从低到高写出所有候选式 $f(\\lambda) = \\prod_{i=1}^s (\\lambda - \\lambda_i)^{t_i}\\ (1\\le t_i\\le c_i)$；最低候选式是全一次乘积 $\\prod(\\lambda-\\lambda_i)$。',
              '依次代入计算 $f(\\boldsymbol{A})$（分块对角阵可分别求各对角块的最小多项式，再取==最小公倍式 $\\mathrm{lcm}$==！），第一个满足 $f(\\boldsymbol{A})=\\boldsymbol{O}$ 的就是 $m(\\lambda)$！'
            ],
            example: {
              problem: String.raw`（教材例 4.14）求矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2\end{pmatrix}$ 的最小多项式 $m(\lambda)$。`,
              derivation: [
                String.raw`（通法）先写特征多项式 $c(\lambda) = (\lambda-1)^2(\lambda-2)^2$，故 $m(\lambda) = (\lambda-1)^{t_1}(\lambda-2)^{t_2}$，其中 $1\le t_1, t_2 \le 2$。`,
                String.raw`先试最低次 $(\lambda-1)(\lambda-2)$：$$(\boldsymbol{A}-\boldsymbol{E})(\boldsymbol{A}-2\boldsymbol{E}) = \begin{pmatrix}0&1&0&0\\0&0&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}\begin{pmatrix}-1&1&0&0\\0&-1&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix} = \begin{pmatrix}0&-1&0&0\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix} \neq \boldsymbol{O}.$$`,
                String.raw`发现非零项全在左上 $2\times 2$ 块（对应 $\lambda=1$），故将 $(\lambda-1)$ 升为二次试 $(\lambda-1)^2(\lambda-2)$：$$(\boldsymbol{A}-\boldsymbol{E})^2(\boldsymbol{A}-2\boldsymbol{E}) = \begin{pmatrix}0&0&0&0\\0&0&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}\begin{pmatrix}-1&1&0&0\\0&-1&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix} = \boldsymbol{O}!$$`,
                String.raw`因此 $m(\lambda) = (\lambda-1)^2(\lambda-2)$！（【分块速解法】左上若尔当块 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 最小多项式为 $(\lambda-1)^2$，右下数量块 $2\boldsymbol{E}_2$ 最小多项式为 $(\lambda-2)$，取最小公倍式立得 $(\lambda-1)^2(\lambda-2)$！）`
              ],
              verify: String.raw`记住定理 4.8 绝配结论：$m(\lambda)$ 中 $(\lambda-\lambda_i)$ 的重数 $t_i$，正好等于 $\boldsymbol{A}$ 的若尔当标准形中以 $\lambda_i$ 为对角元的**最大若尔当块的阶数**！`
            }
          },
          [
            ['速判神技', '用最小多项式秒证幂等阵（$\\boldsymbol{A}^2=\\boldsymbol{A}$）、对合阵（$\\boldsymbol{A}^2=\\boldsymbol{E}$）必可相似对角化！', '幂等阵满足化零多项式 $\\lambda^2-\\lambda=\\lambda(\\lambda-1)$，对合阵满足 $\\lambda^2-1=(\\lambda-1)(\\lambda+1)$——它们均==无重根==！因为 $m(\\lambda)$ 必整除它，所以 $m(\\lambda)$ 也绝无重根，一句话秒证必可相似对角化！']
          ],
          [
            {
              q: '若 $n$ 阶方阵 $\\boldsymbol{A}$ 满足 $\\boldsymbol{A}^3 = \\boldsymbol{A}$，则关于 $\\boldsymbol{A}$ 是否可相似对角化，正确的是？',
              opts: ['一定可相似对角化', '一定不可相似对角化', '只有当 $|\\boldsymbol{A}|\\neq 0$ 时才可对角化', '无法判断'],
              ans: 0,
              exp: '$\\boldsymbol{A}$ 的化零多项式 $\\lambda^3-\\lambda=\\lambda(\\lambda-1)(\\lambda+1)$ 无重根 $\\implies$ 最小多项式 $m(\\lambda)$ 必无重根 $\\implies \\boldsymbol{A}$ 必定可相似对角化！'
            },
            {
              q: '若 $n$ 阶非零方阵 $\\boldsymbol{A}$ 满足 $\\boldsymbol{A}^2 = \\boldsymbol{O}$，则 $\\boldsymbol{A}$ 的最小多项式 $m(\\lambda) =$',
              opts: ['$\\lambda$', '$\\lambda^2$', '$\\lambda^n$', '$\\lambda(\\lambda-1)$'],
              ans: 1,
              exp: '$m(\\lambda)$ 必整除 $\\lambda^2$，且因 $\\boldsymbol{A}\\neq\\boldsymbol{O}$ 故 $m(\\lambda)\\neq\\lambda$，于是唯一可能为 $m(\\lambda)=\\lambda^2$！'
            }
          ]
        )
      ]),

      // ==================== 4.5 若尔当标准形 * ====================
      L('t4-5', '4.5', '若尔当标准形 *',
        '当矩阵不能相似对角化时，它在复数域内相似的最简“几乎对角”矩阵就是若尔当标准形 $\\boldsymbol{J}$——本教材用简洁的“秩差法”即可徒手求出！',
        [
          '==定义 4.6（若尔当块与若尔当标准形）==：主对角元全为 $\\lambda_0$、主对角线上方紧邻次对角线全为 $1$、其余全为 $0$ 的方阵称为==若尔当（Jordan）块==；主对角线上全由若尔当块组成的分块对角阵称为==若尔当形矩阵==；与 $\\boldsymbol{A}$ 相似的若尔当形矩阵 $\\boldsymbol{J}$ 称为 $\\boldsymbol{A}$ 的==若尔当标准形==。',
          '==基本定理==：任意 $n$ 阶复方阵 $\\boldsymbol{A}$ 都存在若尔当标准形 $\\boldsymbol{J}$，且在不计若尔当块排列次序的意义下==唯一==！因此，==两复方阵相似 $\\iff$ 它们有相同的若尔当标准形==！',
          '==秩差法核心公式（教材 p.178–180 精髓）==：设 $\\lambda_0$ 是 $\\boldsymbol{A}$ 的 $c$ 重特征值，记 $r_t = \\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})^t$（约定 $r_0 = n$），则：',
          { label: '由秩序列唯一锁定若尔当块阶数分布', formula: String.raw`$$\begin{aligned} &\text{① }\lambda_0\text{ 对应的若尔当块总个数（线性无关特征向量个数）} = n - \mathrm{r}(\lambda_0\boldsymbol{E}-\boldsymbol{A}) = r_0 - r_1；\\ &\text{② 阶数 }\ge t\text{ 的若尔当块个数 } d_t = r_{t-1} - r_t\quad(t=1,2,\dots)；\\ &\text{③ 恰好 }t\text{ 阶的若尔当块个数 } n_t = d_t - d_{t+1} = r_{t-1} - 2r_t + r_{t+1}；\\ &\text{④ }\lambda_0\text{ 的最高阶若尔当块阶数} = \text{最小多项式 }m(\lambda)\text{ 中 }(\lambda-\lambda_0)\text{ 的重数 }t_0\text{（定理 4.8）}. \end{aligned}$$` }
        ],
        {
          tag: '秩差法手算',
          title: '用特征多项式 + 秩差序列 $\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})^t$ 精准锁定若尔当标准形（教材例 4.16 / 4.17）',
          tip: '3 阶以下直接靠==重数 + 一个秩 $\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})$== 就能 100% 锁定！4 阶及以上出现 4 重根时，再多算一个平方秩 $\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})^2$ 就能区分 “$3+1$ 块” 和 “$2+2$ 块”！',
          steps: [
            '求出并因式分解特征多项式 $c(\\lambda)=\\prod(\\lambda-\\lambda_i)^{c_i}$：凡是单根（$c_i=1$），直接写出 $1$ 阶块 $(\\lambda_i)$。',
            '对每个重特征值 $\\lambda_0$（$c_i\\ge 2$），先算 ==$r_1 = \\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})$==，算出块总数 ==$s = n - r_1$==（把重数 $c_i$ 拆成 $s$ 个正整数之和）。',
            '若拆法唯一（如 $c=3$ 拆成 $s=2$ 块只能是 $2+1$；$c=3,s=1$ 只能是 $3$），直接写答案！',
            '若拆法不唯一（如 $c=4, s=2$ 可能是 $3+1$ 或 $2+2$），继续计算 ==$r_2 = \\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})^2$==，比较候选项的 $r_2$（或用公式 $d_t = r_{t-1}-r_t$）即可唯一锁定！'
          ],
          example: {
            problem: String.raw`（教材例 4.16 & 4.17 整合）① 已知 6 阶矩阵 $\boldsymbol{A}$ 的特征多项式 $c(\lambda)=(\lambda-1)^2(\lambda-2)^4$，且 $\mathrm{r}(\boldsymbol{E}-\boldsymbol{A})=5$，$\mathrm{r}(2\boldsymbol{E}-\boldsymbol{A})=4$，$\mathrm{r}(2\boldsymbol{E}-\boldsymbol{A})^2=3$，写出 $\boldsymbol{A}$ 的若尔当标准形；② 求 $\boldsymbol{B}=\begin{pmatrix}-1 & -2 & 6 \\ -1 & 0 & 3 \\ -1 & -1 & 4\end{pmatrix}$ 的若尔当标准形。`,
            derivation: [
              String.raw`**第①题**：对 $\lambda=1$（2 重）：块数 $=6-5=1$，把 2 拆成 1 块只能是 **1 个 2 阶块** $\begin{pmatrix}1&1\\0&1\end{pmatrix}$。对 $\lambda=2$（4 重）：块数 $=6-4=2$，把 4 拆成 2 块可能是 $3+1$ 或 $2+2$。看 $d_2 = r_1 - r_2 = 4 - 3 = 1$（阶数 $\ge 2$ 的块只有 **1 个**！），故必是 **$3+1$** 而非 $2+2$！因此：$$\boldsymbol{J}_{\boldsymbol{A}} = \mathrm{diag}\left(\begin{pmatrix}1&1\\0&1\end{pmatrix},\ \begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix},\ (2)\right).$$`,
              String.raw`**第②题（教材例 4.17）**：算 $|\lambda\boldsymbol{E}-\boldsymbol{B}| = (\lambda-1)^3$（三重根 $\lambda=1$）。再算：$$\boldsymbol{E}-\boldsymbol{B} = \begin{pmatrix}2 & 2 & -6 \\ 1 & 1 & -3 \\ 1 & 1 & -3\end{pmatrix} \implies \mathrm{r}(\boldsymbol{E}-\boldsymbol{B}) = 1.$$`,
              String.raw`故块总数 $= 3 - 1 = 2$！把 $3$ 拆成 $2$ 个正整数之和唯一为 **$2 + 1$**，因此：$$\boldsymbol{J}_{\boldsymbol{B}} = \begin{pmatrix}1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}!$$`
            ],
            verify: String.raw`检验第①题中 $2\boldsymbol{E}-\boldsymbol{J}_{\boldsymbol{A}}$ 的平方秩：3 阶块平方后秩从 2 降为 1，1 阶块为 0，左上 2 阶块满秩为 2，总秩 $=2+1+0=3=\mathrm{r}(2\boldsymbol{E}-\boldsymbol{A})^2$，丝毫不差！`
          }
        },
        [
          ['常见错认', '判断哪些矩阵是合法的若尔当形矩阵（教材 p.176）', '每个若尔当块内部的主对角元必须==完全相同==，且次对角线上的 $1$ ==不能跨不同特征值的块==！例如 $\\begin{pmatrix}1&1&0\\\\0&2&0\\\\0&0&2\\end{pmatrix}$ ==不是==若尔当形矩阵（因为 1 和 2 之间不能有次对角元 1）！']
        ],
        [
          {
            q: '已知 4 阶矩阵 $\\boldsymbol{A}$ 的特征多项式为 $(\\lambda-3)^4$，最小多项式为 $(\\lambda-3)^2$，且 $\\mathrm{r}(3\\boldsymbol{E}-\\boldsymbol{A})=2$，则 $\\boldsymbol{A}$ 的若尔当标准形中若尔当块的阶数分布是？',
            opts: ['$4$', '$3, 1$', '$2, 2$', '$2, 1, 1$'],
            ans: 2,
            exp: '块总数 $= 4 - \\mathrm{r}(3\\boldsymbol{E}-\\boldsymbol{A}) = 4 - 2 = 2$；又最小多项式指数为 2，说明最大块阶数为 2，把 4 拆成 2 块且最大为 2 唯一只能是 $2, 2$！'
          },
          {
            q: '3 阶方阵 $\\boldsymbol{A}$ 的特征多项式为 $(\\lambda+3)(\\lambda-1)^2$，且 $\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A})=2$，则 $\\boldsymbol{A}$ 的若尔当标准形为？',
            opts: [
              '$\\mathrm{diag}(-3, 1, 1)$',
              '$\\mathrm{diag}\\left((-3),\\ \\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\right)$',
              '$\\mathrm{diag}\\left(\\begin{pmatrix}-3&1\\\\0&-3\\end{pmatrix},\\ (1)\\right)$',
              '$\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&-3\\end{pmatrix}$'
            ],
            ans: 1,
            exp: '（教材例 4.18！）$-3$ 为单根给 1 阶块 $(-3)$；$1$ 为二重根，块数 $= 3 - \\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A}) = 3 - 2 = 1$，故为 1 个 2 阶块 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$！'
          }
        ]
      ),

      // ==================== 4.6 实对称矩阵的相似对角化 ====================
      L('t4-6', '4.6', '实对称矩阵的相似对角化',
        '实对称矩阵是线性代数中性质最完美的矩阵：特征值必全为实数，必可对角化，且存在正交矩阵 $\\boldsymbol{Q}$ 实现正交相似对角化 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{\\Lambda}$！',
        [
          '==定理 4.10==：实对称矩阵（$\\boldsymbol{A}^{\\mathrm{T}}=\\boldsymbol{A}$）的==特征值全部为实数==（绝无虚根！）。',
          '==定理 4.11（不同特征值自动正交！）==：实对称矩阵属于==不同特征值的特征向量必定正交==（$\\lambda_1\\neq\\lambda_2 \\implies \\langle\\boldsymbol{\\xi}_1,\\boldsymbol{\\xi}_2\\rangle=0$）。',
          '==定理 4.12（谱定理 / 主轴定理）==：任意 $n$ 阶实对称矩阵 $\\boldsymbol{A}$ 必存在 $n$ 阶==正交矩阵 $\\boldsymbol{Q}$==，使得：',
          { label: '实对称矩阵正交相似对角化', formula: String.raw`$$\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q} = \boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q} = \boldsymbol{\Lambda} = \mathrm{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$$` },
          '==直接推论==：对实对称矩阵的任一 $k$ 重特征值 $\\lambda_0$，必有 ==$\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A}) = n - k$==（永不缺特征向量！）。'
        ],
        {
          tag: '期末必考压轴算法',
          title: '求正交矩阵 $\\boldsymbol{Q}$ 使实对称矩阵 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{\\Lambda}$ 的标准 5 步大法',
          tip: '==不同特征值的特征向量天然正交，根本不用施密特！只需对【重特征值】求出的多个基础解向量内部做施密特正交化，最后全部单位化拼成 $\\boldsymbol{Q}$！==',
          steps: [
            '**第 1 步（求特征值）**：算 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|=0$ 得全部实特征值，立刻用 $\\sum\\lambda_i=\\mathrm{tr}(\\boldsymbol{A})$ 校验。',
            '**第 2 步（求特征向量）**：对每个互异特征值 $\\lambda_i$，解 $(\\lambda_i\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{x}=\\boldsymbol{0}$ 得基础解系；==立刻验算不同特征值的特征向量内积是否为 $0$==（若不为 $0$ 说明前面必算错！）。',
            '**第 3 步（重根正交化）**：仅对重特征值（$k_i\\ge 2$）对应的那组线性无关特征向量作==施密特正交化==（若为 2 个向量，直接挑正交解更好，如 $\\boldsymbol{\\xi}_1=(1,-1,0)^{\\mathrm{T}},\\ \\boldsymbol{\\xi}_2=(1,1,-2)^{\\mathrm{T}}$ 直接正交免施密特！）。',
            '**第 4 步（统一单位化）**：将全部 $n$ 个两两正交的特征向量各自除以自身长度，化为标准正交向量 $\\boldsymbol{q}_1,\\dots,\\boldsymbol{q}_n$。',
            '**第 5 步（对号组装）**：拼成正交矩阵 ==$\\boldsymbol{Q}=(\\boldsymbol{q}_1,\\dots,\\boldsymbol{q}_n)$==，写明 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$（列序与对角元顺序严格一致！）。'
          ],
          example: {
            problem: String.raw`求正交矩阵 $\boldsymbol{Q}$，将实对称矩阵 $\boldsymbol{A}=\begin{pmatrix}1 & 2 & 2 \\ 2 & 1 & 2 \\ 2 & 2 & 1\end{pmatrix}$ 化为对角阵 $\boldsymbol{\Lambda}$。`,
            derivation: [
              String.raw`**求特征值**：拆成 $\boldsymbol{A}=-\boldsymbol{E}+2\boldsymbol{J}_3$，秒得特征值 $\lambda_1=5$（单根），$\lambda_2=\lambda_3=-1$（二重根）。（验迹：$5-1-1=3=1+1+1$！）`,
              String.raw`**求 $\lambda_1=5$ 的特征向量**：行和相等阵属于行和的特征向量秒得 $\boldsymbol{\xi}_1=(1,1,1)^{\mathrm{T}}$，单位化得 $\boldsymbol{q}_1=\dfrac{1}{\sqrt{3}}(1,1,1)^{\mathrm{T}}$。`,
              String.raw`**求二重根 $\lambda=-1$ 的特征向量**：解 $(-\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$，即 $x_1+x_2+x_3=0$。基础解系为 $\boldsymbol{\alpha}_1=(-1,1,0)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(-1,0,1)^{\mathrm{T}}$。（验证它们均与 $\boldsymbol{\xi}_1$ 正交！）。`,
              String.raw`**对二重根内部正交化并单位化**：取 $\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1=(-1,1,0)^{\mathrm{T}}$；$$\boldsymbol{\beta}_2 = \boldsymbol{\alpha}_2 - \frac{\langle\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1\rangle}{\langle\boldsymbol{\beta}_1,\boldsymbol{\beta}_1\rangle}\boldsymbol{\beta}_1 = (-1,0,1)^{\mathrm{T}} - \frac{1}{2}(-1,1,0)^{\mathrm{T}} = \left(-\frac{1}{2}, -\frac{1}{2}, 1\right)^{\mathrm{T}} \xrightarrow{\times(-2)} (1,1,-2)^{\mathrm{T}}.$$ 单位化得 $\boldsymbol{q}_2=\dfrac{1}{\sqrt{2}}(-1,1,0)^{\mathrm{T}}$，$\boldsymbol{q}_3=\dfrac{1}{\sqrt{6}}(1,1,-2)^{\mathrm{T}}$。`,
              String.raw`**拼成正交矩阵 $\boldsymbol{Q}$**：$$\boldsymbol{Q} = \begin{pmatrix}\frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & 0 & -\frac{2}{\sqrt{6}}\end{pmatrix}, \qquad \boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q} = \begin{pmatrix}5 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1\end{pmatrix}.$$`
            ],
            verify: String.raw`检验三列两两内积：$-\frac{1}{\sqrt{6}}+\frac{1}{\sqrt{6}}+0=0$，$\frac{1}{\sqrt{18}}(1+1-2)=0$，$\frac{1}{\sqrt{12}}(-1+1+0)=0$，且每列平方和均为 1，满分！`
          }
        },
        [
          ['省时秘诀', '重特征值“巧挑正交基础解”跳过施密特！', '像上题解 $x_1+x_2+x_3=0$ 时，先随手写第一个解 $\\boldsymbol{\\beta}_1=(1,-1,0)^{\\mathrm{T}}$，第二个解直接找同时满足 $x_1+x_2+x_3=0$ 且与 $(1,-1,0)^{\\mathrm{T}}$ 垂直（即 $x_1=x_2$）的解，一眼看出 $(1,1,-2)^{\\mathrm{T}}$，彻底省去施密特分数计算！']
        ],
        [
          {
            q: '已知 3 阶实对称矩阵 $\\boldsymbol{A}$ 的特征值为 $1, 2, 3$，且属于 $\\lambda_1=1$ 的特征向量为 $(1,1,1)^{\\mathrm{T}}$，属于 $\\lambda_2=2$ 的特征向量为 $(1,-2,1)^{\\mathrm{T}}$，则属于 $\\lambda_3=3$ 的一个特征向量必为？',
            opts: ['$(1,0,-1)^{\\mathrm{T}}$', '$(1,0,1)^{\\mathrm{T}}$', '$(1,1,-2)^{\\mathrm{T}}$', '$(2,-1,-1)^{\\mathrm{T}}$'],
            ans: 0,
            exp: '实对称矩阵不同特征值的特征向量必正交！所求向量须同时垂直于 $(1,1,1)^{\\mathrm{T}}$ 和 $(1,-2,1)^{\\mathrm{T}}$，逐一验内积只有 $(1,0,-1)^{\\mathrm{T}}$ 满足 $1+0-1=0$ 且 $1+0-1=0$！'
          },
          {
            q: '设 3 阶实对称矩阵 $\\boldsymbol{A}$ 满足 $\\mathrm{r}(\\boldsymbol{A})=1$ 且 $\\mathrm{tr}(\\boldsymbol{A})=4$，则 $\\boldsymbol{A}$ 相似于哪个对角阵？',
            opts: ['$\\mathrm{diag}(4,0,0)$', '$\\mathrm{diag}(2,2,0)$', '$\\mathrm{diag}(4,1,0)$', '不能相似对角化'],
            ans: 0,
            exp: '实对称矩阵必可相似对角化，故非零特征值个数 $=\\mathrm{r}(\\boldsymbol{A})=1$（有 2 个零特征值），又迹 $=4$，故非零特征值必为 $4$，即相似于 $\\mathrm{diag}(4,0,0)$！'
          },
          {
            q: '设 $\\boldsymbol{A}, \\boldsymbol{B}$ 均为 $n$ 阶实对称矩阵，则 $\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 相似的充要条件是？',
            opts: [
              '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 有相同的秩',
              '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 有相同的正、负惯性指数',
              '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 有相同的特征值（计重数）',
              '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 有相同的迹与行列式'
            ],
            ans: 2,
            exp: '实对称矩阵必可相似对角化，故二者都相似于各自特征值构成的对角阵，从而相似 $\\iff$ 全部特征值（计重数）完全相同！（注意 B 是合同的充要条件，不是相似！）'
          },
          {
            q: '已知 3 阶实对称矩阵 $\\boldsymbol{A}$ 的特征值为 $2, -1, -1$，属于 $\\lambda_1=2$ 的单位特征向量为 $\\boldsymbol{q}_1=\\frac{1}{\\sqrt{3}}(1,1,1)^{\\mathrm{T}}$，则 $\\boldsymbol{A}$ 的左上角元素 $a_{11} =$',
            opts: ['$0$', '$1$', '$2$', '$-1$'],
            ans: 0,
            exp: '由谱分解与 $\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}}+\\boldsymbol{q}_2\\boldsymbol{q}_2^{\\mathrm{T}}+\\boldsymbol{q}_3\\boldsymbol{q}_3^{\\mathrm{T}}=\\boldsymbol{E}$ 得 $\\boldsymbol{A}=2\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}}-(\\boldsymbol{E}-\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}})=3\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}}-\\boldsymbol{E}=\\boldsymbol{J}_3-\\boldsymbol{E}$，故主对角元全为 $0$！'
          }
        ],
        [
          {
            tag: '高频反求题',
            title: '由特征值与部分特征向量反求实对称矩阵 $\\boldsymbol{A}$',
            tip: '给一个 3 阶实对称矩阵的特征值和其中 1–2 个特征向量要求反求 $\\boldsymbol{A}$：==利用正交性补齐剩余特征向量 → 单位化拼 $\\boldsymbol{Q}$ → 用 $\\boldsymbol{A} = \\boldsymbol{Q}\\boldsymbol{\\Lambda}\\boldsymbol{Q}^{\\mathrm{T}}$（免求逆！）直出 $\\boldsymbol{A}$！==',
            steps: [
              '利用“实对称矩阵不同特征值的特征向量互相正交”，列齐次方程组补齐所有缺失的特征向量。',
              '将所有特征向量正交化并单位化，拼成正交矩阵 $\\boldsymbol{Q}$。',
              '利用 $\\boldsymbol{Q}^{-1}=\\boldsymbol{Q}^{\\mathrm{T}}$，直接按谱分解公式计算 ==$\\boldsymbol{A} = \\boldsymbol{Q}\\boldsymbol{\\Lambda}\\boldsymbol{Q}^{\\mathrm{T}} = \\lambda_1\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}} + \\lambda_2\\boldsymbol{q}_2\\boldsymbol{q}_2^{\\mathrm{T}} + \\cdots + \\lambda_n\\boldsymbol{q}_n\\boldsymbol{q}_n^{\\mathrm{T}}$==！（若有零特征值，谱分解连算都不用算，几秒钟直出 $\\boldsymbol{A}$！）'
            ],
            example: {
              problem: String.raw`已知 3 阶实对称矩阵 $\boldsymbol{A}$ 的特征值为 $\lambda_1=6,\ \lambda_2=\lambda_3=0$，且属于 $\lambda_1=6$ 的一个特征向量为 $\boldsymbol{\xi}_1=(1,1,1)^{\mathrm{T}}$，求矩阵 $\boldsymbol{A}$。`,
              derivation: [
                String.raw`单位化 $\boldsymbol{\xi}_1$ 得 $\boldsymbol{q}_1 = \dfrac{1}{\sqrt{3}}(1,1,1)^{\mathrm{T}}$。`,
                String.raw`利用谱分解公式 $\boldsymbol{A} = \lambda_1\boldsymbol{q}_1\boldsymbol{q}_1^{\mathrm{T}} + \lambda_2\boldsymbol{q}_2\boldsymbol{q}_2^{\mathrm{T}} + \lambda_3\boldsymbol{q}_3\boldsymbol{q}_3^{\mathrm{T}}$，因为 $\lambda_2=\lambda_3=0$，后两项全灭！根本不用求 $\boldsymbol{q}_2,\boldsymbol{q}_3$！`,
                String.raw`直接一步算出：$$\boldsymbol{A} = 6\cdot\frac{1}{3}\begin{pmatrix}1\\1\\1\end{pmatrix}\begin{pmatrix}1 & 1 & 1\end{pmatrix} = \begin{pmatrix}2 & 2 & 2 \\ 2 & 2 & 2 \\ 2 & 2 & 2\end{pmatrix}!$$`
              ],
              verify: String.raw`验算：$\boldsymbol{A}$ 实对称，秩为 1，迹为 6，$\boldsymbol{A}(1,1,1)^{\mathrm{T}}=6(1,1,1)^{\mathrm{T}}$，10 秒绝杀！`
            }
          }
        ]
      )
    ]
  });
})();
