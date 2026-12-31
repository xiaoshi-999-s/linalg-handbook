// 考前冲刺专属目录：基于东南大学 4 套《线性代数》期末真题（20-21-1 A / 22-23-3 A / 23-24-3 A / 24-25 秋 B）提炼的高频考点特训
// 独立成章、独立勾选进度、支持在「随机刷题」中单独抽练真题高频题型！
(function () {
  const { registerChapter, L } = window.LA_BOOK;

  registerChapter({
    id: 'exam',
    isExamTrack: true,
    title: '考前冲刺 · 期末真题高频考点特训',
    desc: '深度拆解 4 套东南大学《线性代数》期末真题（20-21 A / 22-23 A / 23-24 A / 24-25 秋 B）的固定命题模板：30% 填空秒杀、矩阵方程与技巧行列式、子空间标准正交基、最小二乘解、若尔当形与最小多项式、二次型最值正定及 10% 压轴证明五大套路。',
    poem: '四卷真题摸规律，填空三十分秒拿。\n最小二乘若尔当，打洞凯莱证压轴。',
    sections: [
      // ==================== 考1：命题全景与 30% 填空题十大秒杀公式 ====================
      L('te-1', '考1', '期末命题全景与 30% 填空题十大秒杀公式',
        '4 套期末真题结构高度稳定（120 分钟闭卷 100%）：题一固定占 30%（10 空 × 3 分），专考反直觉小结论与 15 秒公式秒杀！',
        [
          '==4 套期末真题七大题固定分值蓝图==：',
          {
            table: {
              headers: ['题号与分值', '20-21-1 A 卷', '22-23-3 A 卷', '23-24-3 A 卷', '24-25 秋 B 卷'],
              rows: [
                ['==一（30%）==', '10 题填空（含 1 多选）', '10 题填空', '9 题 10 空填空', '8 题 10 空（含 1 单选）'],
                ['==二（10%）==', '4 阶含参行列式', '4 阶数值行列式', '4 阶含参行列式', '矩阵方程 $\\boldsymbol{X}\\boldsymbol{A}=2\\boldsymbol{X}+\\boldsymbol{B}$'],
                ['==三（10%–14%）==', '两子空间交集证明与求解', '双参 $p,t$ 线性方程组', '反求基矩阵（求逆）', '向量相关求参 + 极大无关组'],
                ['==四（10%–14%）==', '矩阵方程含 $\\boldsymbol{A}^*$', '矩阵方程 $\\boldsymbol{A}\\boldsymbol{X}=3\\boldsymbol{X}+\\boldsymbol{C}$', '含参方程组 + ==最小二乘解==', '子空间证明 + ==标准正交基=='],
                ['==五（14%–15%）==', '==Jordan 形 / 最小多项式 / $\\boldsymbol{A}^2$==', '抽象关系 $\\boldsymbol{A}\\boldsymbol{C}=\\boldsymbol{C}\\boldsymbol{B}$ 对角化', '奇异对称阵对角化 + $k\\boldsymbol{E}-\\boldsymbol{A}$ 正定 + 反求 $\\boldsymbol{A}$', '含参下三角对角化 + ==Jordan 形 / 最小多项式=='],
                ['==六（12%–13%）==', '正交变换化二次型', '秩 2 二次型求参 + 正交化', '配方 + 惯性 + ==迹反证正交变换==', '$(\\boldsymbol{B}\\boldsymbol{x})^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}$ 球面最值 + 正定'],
                ['==七（10%）==', '幂等阵 + 2 阶分块阵秩', '正交解空间 + $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$ 正定', '同解充要 + 打洞证 $\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A}\\boldsymbol{B})$', '$\\mathrm{r}(3\\boldsymbol{A}^{\\mathrm{T}})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{A}\\boldsymbol{B})$ + 凯莱证逆']
              ]
            }
          },
          '==30% 填空题十大必背秒杀公式（直接覆盖四套卷 90% 填空！）==：',
          {
            table: {
              headers: ['高频套路', '15 秒秒杀公式', '真题出处'],
              rows: [
                ['① ==伴随阵消星==', '$\\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{A}^{-1}=|\\boldsymbol{A}^{-1}|^{-1}\\boldsymbol{A}^{-1}$；2 阶特例 ==$(\\boldsymbol{A}^*)^*=\\boldsymbol{A}$==', '20-21 #1、23-24 #3、24-25 #3'],
                ['② ==秩 1 矩阵全家桶==', '$\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$ 特征值为 ==$\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha},0,\\dots,0$==；==$|\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}+\\boldsymbol{E}|=1+\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha}$==', '20-21 #9、22-23 #2、24-25 #6'],
                ['③ ==分块矩阵行列式==', '$\\begin{vmatrix}\\boldsymbol{O}&\\boldsymbol{A}^{\\mathrm{T}}\\\\\\boldsymbol{A}&\\boldsymbol{O}\\end{vmatrix}=(-1)^n|\\boldsymbol{A}|^2$；下三角分块直接乘对角块行列式', '23-24 #2、24-25 #3'],
                ['④ ==凯莱降幂 / 多项式求逆==', '2 阶特征方程 ==$\\boldsymbol{A}^2-\\mathrm{tr}(\\boldsymbol{A})\\boldsymbol{A}+|\\boldsymbol{A}|\\boldsymbol{E}=\\boldsymbol{O}$==；多项式方程移常数项提 $\\boldsymbol{A}$ 得 $\\boldsymbol{A}^{-1}$', '22-23 #1、23-24 #9'],
                ['⑤ ==内积模长展开==', '$\\langle\\boldsymbol{\\alpha}+\\boldsymbol{\\beta},\\boldsymbol{\\alpha}-\\boldsymbol{\\beta}\\rangle=\\|\\boldsymbol{\\alpha}\\|^2-\\|\\boldsymbol{\\beta}\\|^2$；$\\|\\boldsymbol{\\alpha}-\\boldsymbol{\\beta}\\|^2=\\|\\boldsymbol{\\alpha}\\|^2-2\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle+\\|\\boldsymbol{\\beta}\\|^2$', '20-21 #3、23-24 #4'],
                ['⑥ ==矩阵多项式行列式==', '已知特征值 $\\lambda_i$，则 ==$|f(\\boldsymbol{A})|=\\prod f(\\lambda_i)$==', '22-23 #8'],
                ['⑦ ==余子式线性组合==', '求 $k_1A_{i1}+\\dots+k_nA_{in}$：直接把原行列式第 $i$ 行换成 $(k_1,\\dots,k_n)$ 算新行列式！', '22-23 #10'],
                ['⑧ ==既相似又合同==', '实对称阵既相似又合同 $\\iff$ 正交相似，利用 ==$\\mathrm{tr}(\\boldsymbol{A})=\\mathrm{tr}(\\boldsymbol{B})$== 与 ==$|\\boldsymbol{A}|=|\\boldsymbol{B}|$== 秒定未知元', '20-21 #5、23-24 #7'],
                ['⑨ ==伴随阵二次型惯性==', '3 阶负定阵特征值全 $<0 \\implies |\\boldsymbol{A}|<0 \\implies \\boldsymbol{A}^*=|\\boldsymbol{A}|\\boldsymbol{A}^{-1}$ 特征值==全 $>0$==（$p=3$！）', '22-23 #7'],
                ['⑩ ==非交换防坑 + 周期幂==', '==$\\boldsymbol{A}^2-\\boldsymbol{B}^2\\neq(\\boldsymbol{A}+\\boldsymbol{B})(\\boldsymbol{A}-\\boldsymbol{B})$==（须先解出 $\\boldsymbol{A},\\boldsymbol{B}$）；对换阵 $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}^2=\\boldsymbol{E}$', '24-25 #1、24-25 #2']
              ]
            }
          }
        ],
        {
          tag: '真题秒杀示范',
          title: '3 道东南真题填空压轴题 30 秒速解拆解',
          tip: '填空题绝不许硬算高次幂或 9 个代数余子式！看到 $x^{100}$ 立刻想哈密顿-凯莱，看到 $\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}+\\boldsymbol{E}$ 立刻用特征值连乘！',
          steps: [
            '**遇高次多项式 $f(\\boldsymbol{A})$**：先写 2 阶特征方程 $\\boldsymbol{A}^2-\\mathrm{tr}(\\boldsymbol{A})\\boldsymbol{A}+|\\boldsymbol{A}|\\boldsymbol{E}=\\boldsymbol{O}$，用长除法或直接配出零因子。',
            '**遇 2 阶 $\\boldsymbol{A}^*$ 反求 $\\boldsymbol{A}$ 与分块阵**：口诀“2 阶伴随求两次回原阵”，再套 $(-1)^n|\\boldsymbol{A}|^2$。',
            '**遇 $|\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}+k\\boldsymbol{E}|$**：先读 $\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$ 特征值 $\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha},0,\\dots,0$，加 $k$ 后连乘得 $(k+\\boldsymbol{\\beta}^{\\mathrm{T}}\\boldsymbol{\\alpha})k^{n-1}$！'
          ],
          example: {
            problem: String.raw`【真题三连】①（23-24 #9）$\boldsymbol{A}=\begin{pmatrix}1 & 3 \\ 2 & 4\end{pmatrix}$，$f(x)=x^{100}-5x^{99}-2x^{98}-3$，求 $f(\boldsymbol{A})$；②（24-25 #3）已知 2 阶矩阵伴随阵 $\boldsymbol{A}^*=\begin{pmatrix}2 & 1 \\ 3 & 4\end{pmatrix}$，$\boldsymbol{M}=\begin{pmatrix}\boldsymbol{O}&\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{A}&\boldsymbol{O}\end{pmatrix}$，求 $\boldsymbol{A}$ 与 $|\boldsymbol{M}|$；③（24-25 #6）3 维列向量 $\langle\boldsymbol{\alpha},\boldsymbol{\beta}\rangle=2$，求 $|\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}+\boldsymbol{E}|$。`,
            derivation: [
              String.raw`**①（哈密顿-凯莱降次）**：算 $\mathrm{tr}(\boldsymbol{A})=5$，$|\boldsymbol{A}|=4-6=-2$，故特征多项式 $\lambda^2-5\lambda-2=0 \implies \boldsymbol{A}^2-5\boldsymbol{A}-2\boldsymbol{E}=\boldsymbol{O}$！于是 $$f(\boldsymbol{A}) = \boldsymbol{A}^{98}(\boldsymbol{A}^2-5\boldsymbol{A}-2\boldsymbol{E}) - 3\boldsymbol{E} = -3\boldsymbol{E} = \begin{pmatrix}-3 & 0 \\ 0 & -3\end{pmatrix}!$$`,
              String.raw`**②（2 阶伴随回原阵 + 分块行列式）**：对 2 阶矩阵有 $\boldsymbol{A}=(\boldsymbol{A}^*)^*$（主对调、副变号），立得 $\boldsymbol{A}=\begin{pmatrix}4 & -1 \\ -3 & 2\end{pmatrix}$！算 $|\boldsymbol{A}|=8-3=5$，由 $n=2$ 套分块公式得 $$|\boldsymbol{M}| = (-1)^2|\boldsymbol{A}^{\mathrm{T}}||\boldsymbol{A}| = 5^2 = 25!$$`,
              String.raw`**③（秩 1 矩阵特征值秒杀）**：$\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}$ 是 3 阶秩 1 矩阵，特征值为 $\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}=2, 0, 0$；故 $\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}+\boldsymbol{E}$ 的特征值为 $3, 1, 1$，行列式为 $3\times 1\times 1 = 3$！`
            ],
            verify: String.raw`三道总计 12 分的期末填空题，掌握套路合计用时不到 1 分钟且零计算量！`
          }
        },
        [
          ['头号送命坑（24-25 #2）', '已知 $\\boldsymbol{A}+\\boldsymbol{B}$ 与 $\\boldsymbol{A}-\\boldsymbol{B}$，直接乘起来当 $\\boldsymbol{A}^2-\\boldsymbol{B}^2$！', '==大错特错！== $(\\boldsymbol{A}+\\boldsymbol{B})(\\boldsymbol{A}-\\boldsymbol{B})=\\boldsymbol{A}^2-\\boldsymbol{A}\\boldsymbol{B}+\\boldsymbol{B}\\boldsymbol{A}-\\boldsymbol{B}^2$，除非 $\\boldsymbol{A}\\boldsymbol{B}=\\boldsymbol{B}\\boldsymbol{A}$，否则绝不等于 $\\boldsymbol{A}^2-\\boldsymbol{B}^2$！必须先由和差解出 $\\boldsymbol{A}=\\frac{1}{2}[(\\boldsymbol{A}+\\boldsymbol{B})+(\\boldsymbol{A}-\\boldsymbol{B})]$ 与 $\\boldsymbol{B}$，再分别平方相减！'],
          ['符号翻车（22-23 #7）', '3 阶负定实对称阵 $\\boldsymbol{A}$ 的伴随阵 $\\boldsymbol{A}^*$ 是正定还是负定？', '==是正定（正惯性指数 $p=3$）！== 因为奇数阶负定阵的行列式 $|\\boldsymbol{A}|=\\lambda_1\\lambda_2\\lambda_3 < 0$，于是 $\\boldsymbol{A}^*$ 的每个特征值 $\\frac{|\\boldsymbol{A}|}{\\lambda_i} = \\frac{\\text{负}}{\\text{负}} > 0$！若是偶数阶负定阵，$|\\boldsymbol{A}|>0$，则 $\\boldsymbol{A}^*$ 仍负定！']
        ],
        [
          {
            q: '【24-25 秋 B 卷改编】已知 3 维列向量 $\\boldsymbol{\\alpha}, \\boldsymbol{\\beta}$ 满足内积 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle = 2$，则 3 阶行列式 $|\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}} + \\boldsymbol{E}| =$',
            opts: ['$1$', '$2$', '$3$', '$9$'],
            ans: 2,
            exp: '$\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}$ 的特征值为 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\beta}\\rangle=2, 0, 0$，故 $\\boldsymbol{\\alpha}\\boldsymbol{\\beta}^{\\mathrm{T}}+\\boldsymbol{E}$ 的特征值为 $3, 1, 1$，行列式 $=3\\times 1\\times 1=3$！'
          },
          {
            q: '【23-24 A 卷真题】设 $\\boldsymbol{A}=\\begin{pmatrix}1 & 3 \\\\ 2 & 4\\end{pmatrix}$，$f(x)=x^{100}-5x^{99}-2x^{98}-3$，则 $f(\\boldsymbol{A}) =$',
            opts: ['$\\boldsymbol{O}$', '$3\\boldsymbol{E}$', '$-3\\boldsymbol{E}$', '$\\boldsymbol{A}-3\\boldsymbol{E}$'],
            ans: 2,
            exp: '由 $\\mathrm{tr}(\\boldsymbol{A})=5,\\ |\\boldsymbol{A}|=-2$ 与哈密顿-凯莱定理知 $\\boldsymbol{A}^2-5\\boldsymbol{A}-2\\boldsymbol{E}=\\boldsymbol{O}$，故 $f(\\boldsymbol{A})=\\boldsymbol{A}^{98}(\\boldsymbol{A}^2-5\\boldsymbol{A}-2\\boldsymbol{E})-3\\boldsymbol{E}=-3\\boldsymbol{E}$！'
          },
          {
            q: '【22-23 A 卷真题】已知 3 元二次型 $f=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$ 经正交变换化为 $-y_1^2-2y_2^2-y_3^2$，则二次型 $\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}^*\\boldsymbol{x}$ 的正惯性指数为？',
            opts: ['$0$', '$1$', '$2$', '$3$'],
            ans: 3,
            exp: '$\\boldsymbol{A}$ 的特征值为 $-1,-2,-1$，故 $|\\boldsymbol{A}|=-2<0$；$\\boldsymbol{A}^*$ 的特征值为 $\\frac{-2}{-1}=2,\\ \\frac{-2}{-2}=1,\\ \\frac{-2}{-1}=2$，全为正数，正惯性指数为 $3$！'
          },
          {
            q: '【24-25 秋 B 卷真题】设 2 阶方阵 $\\boldsymbol{A}$ 的伴随阵 $\\boldsymbol{A}^*=\\begin{pmatrix}2 & 1 \\\\ 3 & 4\\end{pmatrix}$，$\\boldsymbol{M}=\\begin{pmatrix}\\boldsymbol{O} & \\boldsymbol{A}^{\\mathrm{T}} \\\\ \\boldsymbol{A} & \\boldsymbol{O}\\end{pmatrix}$，则 $|\\boldsymbol{M}| =$',
            opts: ['$-25$', '$25$', '$5$', '$-5$'],
            ans: 1,
            exp: '2 阶矩阵 $|\\boldsymbol{A}|=|\\boldsymbol{A}^*|=8-3=5$，由 2 阶分块行列式公式 $|\\boldsymbol{M}|=(-1)^2|\\boldsymbol{A}^{\\mathrm{T}}||\\boldsymbol{A}|=25$！'
          }
        ]
      ),

      // ==================== 考2：4 阶技巧行列式与矩阵方程 ====================
      L('te-2', '考2', '4 阶技巧行列式与矩阵方程（必考 10%–20%）',
        '每套试卷必在第二题或第四题稳定送出 10 分以上的基础大题：4 阶含参/数值行列式与需先合并同类项再求逆的矩阵方程！',
        [
          '==4 阶行列式两大东南常考模型==：',
          '• **模型 ①（各行/列同构差值型，20-21 二）**：如 $\\begin{vmatrix}x+a&b&c&d\\\\a&x+b&c&d\\\\a&b&x+c&d\\\\a&b&c&x+d\\end{vmatrix}$，==全加到第 1 列（或各行减第 1 行）==立刻出现公因子 $x+a+b+c+d$ 或爪形结构！',
          '• **模型 ②（次对角 $x$ + 末列常数型，23-24 二）**：如 $\\begin{vmatrix}x&0&0&1\\\\1&x&0&2\\\\0&1&x&3\\\\0&0&1&4+x\\end{vmatrix}$，==直接按第 4 列展开==，四个 3 阶余子式全为纯上/下三角阵，1 步直出多项式！',
          '==矩阵方程三大标准变形（死守左右乘顺序！）==：',
          {
            table: {
              headers: ['真题方程形态', '标准移项与合并', '求解公式与初等变换法'],
              rows: [
                ['$\\boldsymbol{A}\\boldsymbol{X} = 3\\boldsymbol{X} + \\boldsymbol{C}$（22-23 四）', '$(\\boldsymbol{A}-3\\boldsymbol{E})\\boldsymbol{X} = \\boldsymbol{C}$', '左乘逆：==$\\boldsymbol{X} = (\\boldsymbol{A}-3\\boldsymbol{E})^{-1}\\boldsymbol{C}$==（可用 $(\\boldsymbol{A}-3\\boldsymbol{E}\\mid\\boldsymbol{C})\\to(\\boldsymbol{E}\\mid\\boldsymbol{X})$ 一步行变换！）'],
                ['$\\boldsymbol{X}\\boldsymbol{A} = 2\\boldsymbol{X} + \\boldsymbol{B}$（24-25 二）', '$\\boldsymbol{X}(\\boldsymbol{A}-2\\boldsymbol{E}) = \\boldsymbol{B}$', '右乘逆：==$\\boldsymbol{X} = \\boldsymbol{B}(\\boldsymbol{A}-2\\boldsymbol{E})^{-1}$==（先求逆再==右乘==，或转置做行变换！）'],
                ['$\\boldsymbol{A}\\boldsymbol{B}\\boldsymbol{A}^{-1} = \\boldsymbol{B}\\boldsymbol{A}^* + 2\\boldsymbol{E}$（20-21 四）', '两边右乘 $\\boldsymbol{A}$ 利用 $\\boldsymbol{A}^*\\boldsymbol{A}=|\\boldsymbol{A}|\\boldsymbol{E}$ 消星！', '化为 ==$(\\boldsymbol{A}-|\\boldsymbol{A}|\\boldsymbol{E})\\boldsymbol{B} = 2\\boldsymbol{A}$==，再左乘 $(\\boldsymbol{A}-|\\boldsymbol{A}|\\boldsymbol{E})^{-1}$！']
              ]
            }
          }
        ],
        {
          tag: '24-25 真题大题',
          title: '右乘矩阵方程 $\\boldsymbol{X}\\boldsymbol{A}=2\\boldsymbol{X}+\\boldsymbol{B}$ 零出错手算（24-25 秋 B 卷二题 10%）',
          tip: '移项时千万别把 $2\\boldsymbol{X}$ 的系数写成标量 $2$，必须补单位阵写作 ==$\\boldsymbol{X}(\\boldsymbol{A}-2\\boldsymbol{E})=\\boldsymbol{B}$==；且 $\\boldsymbol{X}$ 在左边，求出的逆矩阵必须==乘在 $\\boldsymbol{B}$ 的右边==！',
          steps: [
            '**合并同类项**：移项提左公因子 $\\boldsymbol{X}$ 得 $\\boldsymbol{X}(\\boldsymbol{A}-2\\boldsymbol{E})=\\boldsymbol{B}$，记 $\\boldsymbol{M}=\\boldsymbol{A}-2\\boldsymbol{E}$。',
            '**验可逆并求 $\\boldsymbol{M}^{-1}$**：对 $(\\boldsymbol{M}\\mid\\boldsymbol{E})$ 仅作初等行变换化为 $(\\boldsymbol{E}\\mid\\boldsymbol{M}^{-1})$（顺手心算 $\\boldsymbol{M}\\boldsymbol{M}^{-1}=\\boldsymbol{E}$ 验算！）。',
            '**右乘得 $\\boldsymbol{X}$**：计算 ==$\\boldsymbol{X} = \\boldsymbol{B}\\boldsymbol{M}^{-1}$==，最后把 $\\boldsymbol{X}$ 代回原方程验算 $\\boldsymbol{X}\\boldsymbol{A}=2\\boldsymbol{X}+\\boldsymbol{B}$！'
          ],
          example: {
            problem: String.raw`（24-25 秋 B 卷二题，10%）已知 $\boldsymbol{A}=\begin{pmatrix}0 & 0 & -5 \\ 0 & 1 & 0 \\ 1 & 1 & 4\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}1 & 1 & 0 \\ 0 & 2 & 1\end{pmatrix}$，$\boldsymbol{X}$ 满足 $\boldsymbol{X}\boldsymbol{A}=2\boldsymbol{X}+\boldsymbol{B}$，求 $\boldsymbol{X}$。`,
            derivation: [
              String.raw`移项化简：$\boldsymbol{X}(\boldsymbol{A}-2\boldsymbol{E})=\boldsymbol{B}$。写出 $\boldsymbol{M}=\boldsymbol{A}-2\boldsymbol{E}=\begin{pmatrix}-2 & 0 & -5 \\ 0 & -1 & 0 \\ 1 & 1 & 2\end{pmatrix}$。`,
              String.raw`对 $(\boldsymbol{M}\mid\boldsymbol{E})$ 作初等行变换求逆（先 $\mathrm{r}_1\leftrightarrow\mathrm{r}_3$ 把 $1$ 换到左上角免分数！）：$$\left(\begin{array}{ccc|ccc}-2 & 0 & -5 & 1 & 0 & 0 \\ 0 & -1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 2 & 0 & 0 & 1\end{array}\right) \xrightarrow{\substack{\mathrm{r}_1\leftrightarrow\mathrm{r}_3 \\ -\mathrm{r}_2 \\ \mathrm{r}_3+2\mathrm{r}_1}} \left(\begin{array}{ccc|ccc}1 & 1 & 2 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & -1 & 0 \\ 0 & 2 & -1 & 1 & 0 & 2\end{array}\right) \xrightarrow{\substack{\mathrm{r}_1-\mathrm{r}_2 \\ \mathrm{r}_3-2\mathrm{r}_2 \\ -\mathrm{r}_3}} \left(\begin{array}{ccc|ccc}1 & 0 & 2 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 & -1 & 0 \\ 0 & 0 & 1 & -1 & -2 & -2\end{array}\right) \xrightarrow{\mathrm{r}_1-2\mathrm{r}_3} \left(\begin{array}{ccc|ccc}1 & 0 & 0 & 2 & 5 & 5 \\ 0 & 1 & 0 & 0 & -1 & 0 \\ 0 & 0 & 1 & -1 & -2 & -2\end{array}\right).$$`,
              String.raw`由此得 $\boldsymbol{M}^{-1}=\begin{pmatrix}2 & 5 & 5 \\ 0 & -1 & 0 \\ -1 & -2 & -2\end{pmatrix}$，右乘求 $\boldsymbol{X}$：$$\boldsymbol{X} = \boldsymbol{B}\boldsymbol{M}^{-1} = \begin{pmatrix}1 & 1 & 0 \\ 0 & 2 & 1\end{pmatrix}\begin{pmatrix}2 & 5 & 5 \\ 0 & -1 & 0 \\ -1 & -2 & -2\end{pmatrix} = \begin{pmatrix}2 & 4 & 5 \\ -1 & -4 & -2\end{pmatrix}.$$`
            ],
            verify: String.raw`代回原方程验算：$\boldsymbol{X}\boldsymbol{A}=\begin{pmatrix}5&9&10\\-2&-6&-3\end{pmatrix} = 2\begin{pmatrix}2&4&5\\-1&-4&-2\end{pmatrix}+\begin{pmatrix}1&1&0\\0&2&1\end{pmatrix}=2\boldsymbol{X}+\boldsymbol{B}$，10 分稳拿！`
          }
        },
        [
          ['致命错误', '矩阵方程 $\\boldsymbol{X}\\boldsymbol{A}=2\\boldsymbol{X}+\\boldsymbol{B}$ 错算成 $(\\boldsymbol{A}-2\\boldsymbol{E})^{-1}\\boldsymbol{B}$', '本题中 $\\boldsymbol{B}$ 是 $2\\times 3$、$\\boldsymbol{A}-2\\boldsymbol{E}$ 是 $3\\times 3$，左乘甚至根本乘不了！若两者同阶更隐蔽，务必看清 $\\boldsymbol{X}$ 在左还是在右：==$\\boldsymbol{X}\\boldsymbol{M}=\\boldsymbol{B}\\implies \\boldsymbol{X}=\\boldsymbol{B}\\boldsymbol{M}^{-1}$==，==$\\boldsymbol{M}\\boldsymbol{X}=\\boldsymbol{B}\\implies \\boldsymbol{X}=\\boldsymbol{M}^{-1}\\boldsymbol{B}$==！']
        ],
        [
          {
            q: '【20-21 A 卷真题改编】若 3 阶可逆矩阵 $\\boldsymbol{A}$ 满足 $|\\boldsymbol{A}|=2$，且矩阵 $\\boldsymbol{B}$ 满足 $\\boldsymbol{A}\\boldsymbol{B}\\boldsymbol{A}^{-1} = \\boldsymbol{B}\\boldsymbol{A}^* + 2\\boldsymbol{E}$，两边右乘 $\\boldsymbol{A}$ 化简后的方程是？',
            opts: ['$\\boldsymbol{A}\\boldsymbol{B} = 2\\boldsymbol{B} + 2\\boldsymbol{E}$', '$(\\boldsymbol{A}-2\\boldsymbol{E})\\boldsymbol{B} = 2\\boldsymbol{A}$', '$\\boldsymbol{B}(\\boldsymbol{A}-2\\boldsymbol{E}) = 2\\boldsymbol{A}$', '$(\\boldsymbol{A}+2\\boldsymbol{E})\\boldsymbol{B} = 2\\boldsymbol{E}$'],
            ans: 1,
            exp: '两边同时右乘 $\\boldsymbol{A}$：左端 $\\boldsymbol{A}\\boldsymbol{B}\\boldsymbol{A}^{-1}\\boldsymbol{A}=\\boldsymbol{A}\\boldsymbol{B}$，右端 $\\boldsymbol{B}(\\boldsymbol{A}^*\\boldsymbol{A})+2\\boldsymbol{A}=|\\boldsymbol{A}|\\boldsymbol{B}+2\\boldsymbol{A}=2\\boldsymbol{B}+2\\boldsymbol{A}$，移项得 $(\\boldsymbol{A}-2\\boldsymbol{E})\\boldsymbol{B}=2\\boldsymbol{A}$！'
          },
          {
            q: '【20-21 A 卷二题】4 阶行列式 $D = \\begin{vmatrix}x+a & b & c & d \\\\ a & x+b & c & d \\\\ a & b & x+c & d \\\\ a & b & c & x+d\\end{vmatrix}$ 的值为？',
            opts: ['$x^3(x+a+b+c+d)$', '$x^4+abcd$', '$(x+a)(x+b)(x+c)(x+d)$', '$x^2(x+a+b+c+d)^2$'],
            ans: 0,
            exp: '第 2,3,4 列全加到第 1 列得每行首元均为 $x+a+b+c+d$，提出后再用第 2,3,4 行减去第 1 行立刻化为上三角，主对角元为 $1,x,x,x$，故 $D=x^3(x+a+b+c+d)$！'
          },
          {
            q: '【23-24 A 卷二题】4 阶行列式 $D = \\begin{vmatrix}x & 0 & 0 & 1 \\\\ 1 & x & 0 & 2 \\\\ 0 & 1 & x & 3 \\\\ 0 & 0 & 1 & 4+x\\end{vmatrix}$ 展开后等于？',
            opts: ['$x^4+4x^3+3x^2+2x+1$', '$x^4+4x^3-3x^2+2x-1$', '$x^4-4x^3+3x^2-2x+1$', '$x^3(x+4)$'],
            ans: 1,
            exp: '按第 4 列展开：$D = (-1)^{1+4}\\cdot 1\\cdot 1 + (-1)^{2+4}\\cdot 2\\cdot x + (-1)^{3+4}\\cdot 3\\cdot x^2 + (-1)^{4+4}(4+x)\\cdot x^3 = x^4+4x^3-3x^2+2x-1$！'
          }
        ],
        [
          {
            tag: '20-21 二题',
            title: '4 阶含参行列式“全加第 1 列 + 行减第 1 行”秒杀（10%）',
            tip: '遇到每行非对角元按列完全相同（即 $\\boldsymbol{D}=x\\boldsymbol{E}+\\boldsymbol{1}\\boldsymbol{v}^{\\mathrm{T}}$）的 $n$ 阶行列式，永远等于 $x^{n-1}(x+\\sum v_i)$！',
            steps: [
              '将第 $2,3,4$ 列全部加到第 1 列，第 1 列全变为公因子 $x+a+b+c+d$。',
              '提取公因子使第 1 列全为 $1$，再执行 $\\mathrm{r}_i-\\mathrm{r}_1\\ (i=2,3,4)$。',
              '立刻得到上三角形行列式，对角元为 $1,x,x,x$，一步得结果！'
            ],
            example: {
              problem: String.raw`（20-21 A 卷二题，10%）计算 $D = \begin{vmatrix}x+a & b & c & d \\ a & x+b & c & d \\ a & b & x+c & d \\ a & b & c & x+d\end{vmatrix}$。`,
              derivation: [
                String.raw`做列变换 $\mathrm{c}_1+\mathrm{c}_2+\mathrm{c}_3+\mathrm{c}_4$ 并提公因子：$$D = (x+a+b+c+d)\begin{vmatrix}1 & b & c & d \\ 1 & x+b & c & d \\ 1 & b & x+c & d \\ 1 & b & c & x+d\end{vmatrix}.$$`,
                String.raw`做行变换 $\mathrm{r}_2-\mathrm{r}_1,\ \mathrm{r}_3-\mathrm{r}_1,\ \mathrm{r}_4-\mathrm{r}_1$：$$D = (x+a+b+c+d)\begin{vmatrix}1 & b & c & d \\ 0 & x & 0 & 0 \\ 0 & 0 & x & 0 \\ 0 & 0 & 0 & x\end{vmatrix} = x^3(x+a+b+c+d).$$`
              ],
              verify: String.raw`用秩 1 矩阵特征值验算：矩阵可拆为 $x\boldsymbol{E} + (1,1,1,1)^{\mathrm{T}}(a,b,c,d)$，特征值为 $x+a+b+c+d, x, x, x$，连乘完全吻合！`
            }
          }
        ]
      ),

      // ==================== 考3：向量组、子空间交与标准正交基 ====================
      L('te-3', '考3', '向量组、子空间证明与标准正交基（10%–14% 高频大题）',
        '东南真题极爱把第 2 章与第 3 章融合出综合大题：向量组求参找极大无关组、两子空间交集求解，以及“证子空间 + 求标准正交基”压轴组合！',
        [
          '==三大必考向量空间大题模板==：',
          '• **模板 ①（证子空间 + 求标准正交基，24-25 四 13%）**：给定由正交/线性方程刻画的集合 $V=\\{\\boldsymbol{\\eta}\\in\\mathbb{R}^3\\mid\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\eta}\\rangle=\\langle\\boldsymbol{\\beta},\\boldsymbol{\\eta}\\rangle\\}$：① 证非空（$\\boldsymbol{0}\\in V$）与线性运算封闭（$\\boldsymbol{\\eta}_1,\\boldsymbol{\\eta}_2\\in V \\implies k_1\\boldsymbol{\\eta}_1+k_2\\boldsymbol{\\eta}_2\\in V$）；② 化为齐次方程组 $(\\boldsymbol{\\alpha}-\\boldsymbol{\\beta})^{\\mathrm{T}}\\boldsymbol{\\eta}=0$ 求基础解系（即 $V$ 的一组基）；③ 对基础解系作==施密特正交化 + 单位化==得标准正交基！',
          '• **模板 ②（两子空间交空间非零证明与求解，20-21 三 14%）**：在 $\\mathbb{R}^3$ 中有两个 2 维子空间 $\\mathrm{span}(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2)$ 与 $\\mathrm{span}(\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_2)$：4 个 3 维向量必线性相关，从而必存在不全为零的 $x_1,x_2,y_1,y_2$ 使 $x_1\\boldsymbol{\\alpha}_1+x_2\\boldsymbol{\\alpha}_2 = y_1\\boldsymbol{\\beta}_1+y_2\\boldsymbol{\\beta}_2 = \\boldsymbol{\\gamma}\\neq\\boldsymbol{0}$！具体求解直接解齐次方程组 ==$(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,-\\boldsymbol{\\beta}_1,-\\boldsymbol{\\beta}_2)\\boldsymbol{z}=\\boldsymbol{0}$==！',
          '• **模板 ③（含参线性相关 + 极大无关组 / 反求基矩阵，23-24 三 & 24-25 三）**：竖排成矩阵做==纯初等行变换==：3 阶方阵先令行列式 $=0$ 定参数，再化行最简形直读极大无关组与线性表示系数；若给 $(\\boldsymbol{e}_1,\\boldsymbol{e}_2,\\boldsymbol{e}_3)=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3)\\boldsymbol{B}$，直接求 $\\boldsymbol{B}^{-1}$ 得 $(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3)=\\boldsymbol{B}^{-1}$！'
        ],
        {
          tag: '24-25 四题 13%',
          title: '证明 $V=\\{\\boldsymbol{\\eta}\\mid\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\eta}\\rangle=\\langle\\boldsymbol{\\beta},\\boldsymbol{\\eta}\\rangle\\}$ 是子空间并求标准正交基',
          tip: '验证子空间千万别漏写 ==“非空（$\\boldsymbol{0}\\in V$）”==！化正交基时，每算出带分数的正交向量先整体乘分母化整，再统一单位化！',
          steps: [
            '**第 1 步（证明子空间，5 分）**：写明 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{0}\\rangle=0=\\langle\\boldsymbol{\\beta},\\boldsymbol{0}\\rangle\\implies\\boldsymbol{0}\\in V$（非空）；任取 $\\boldsymbol{\\eta}_1,\\boldsymbol{\\eta}_2\\in V$ 与 $k,l\\in\\mathbb{R}$，利用内积线性性验证 $k\\boldsymbol{\\eta}_1+l\\boldsymbol{\\eta}_2\\in V$。',
            '**第 2 步（化齐次方程求基）**：条件 $\\langle\\boldsymbol{\\alpha},\\boldsymbol{\\eta}\\rangle=\\langle\\boldsymbol{\\beta},\\boldsymbol{\\eta}\\rangle \\iff (\\boldsymbol{\\alpha}-\\boldsymbol{\\beta})^{\\mathrm{T}}\\boldsymbol{\\eta}=0$，求出基础解系 $\\boldsymbol{\\xi}_1,\\boldsymbol{\\xi}_2$。',
            '**第 3 步（施密特正交化与单位化，8 分）**：对 $\\boldsymbol{\\xi}_1,\\boldsymbol{\\xi}_2$ 正交化并各自除以模长，立刻验算内积 $=0$ 且都在 $V$ 内！'
          ],
          example: {
            problem: String.raw`（24-25 秋 B 卷四题，13%）设 $\boldsymbol{\alpha}=(2,0,1)^{\mathrm{T}}$，$\boldsymbol{\beta}=(1,-2,-1)^{\mathrm{T}}$，$V=\{\boldsymbol{\eta}\in\mathbb{R}^3\mid\langle\boldsymbol{\alpha},\boldsymbol{\eta}\rangle=\langle\boldsymbol{\beta},\boldsymbol{\eta}\rangle\}$。(1) 证明 $V$ 是 $\mathbb{R}^3$ 的子空间；(2) 求 $V$ 的一组标准正交基。`,
            derivation: [
              String.raw`**(1) 证明子空间**：首先 $\langle\boldsymbol{\alpha},\boldsymbol{0}\rangle=0=\langle\boldsymbol{\beta},\boldsymbol{0}\rangle$，故 $\boldsymbol{0}\in V$（$V$ 非空）。任取 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2\in V$ 及 $k_1,k_2\in\mathbb{R}$，由内积线性性：$$\langle\boldsymbol{\alpha}, k_1\boldsymbol{\eta}_1+k_2\boldsymbol{\eta}_2\rangle = k_1\langle\boldsymbol{\alpha},\boldsymbol{\eta}_1\rangle+k_2\langle\boldsymbol{\alpha},\boldsymbol{\eta}_2\rangle = k_1\langle\boldsymbol{\beta},\boldsymbol{\eta}_1\rangle+k_2\langle\boldsymbol{\beta},\boldsymbol{\eta}_2\rangle = \langle\boldsymbol{\beta}, k_1\boldsymbol{\eta}_1+k_2\boldsymbol{\eta}_2\rangle,$$ 故 $k_1\boldsymbol{\eta}_1+k_2\boldsymbol{\eta}_2\in V$（对加法与数乘均封闭），因此 $V$ 是 $\mathbb{R}^3$ 的子空间！`,
              String.raw`**(2) 求基并施密特正交化**：由 $\langle\boldsymbol{\alpha}-\boldsymbol{\beta},\boldsymbol{\eta}\rangle=0$ 且 $\boldsymbol{\alpha}-\boldsymbol{\beta}=(1,2,2)^{\mathrm{T}}$，知 $V$ 即方程 $x_1+2x_2+2x_3=0$ 的解空间。取基础解系（$V$ 的一组基）：$$\boldsymbol{\xi}_1 = (-2, 1, 0)^{\mathrm{T}},\qquad \boldsymbol{\xi}_2 = (-2, 0, 1)^{\mathrm{T}}.$$`,
              String.raw`施密特正交化：取 $\boldsymbol{\gamma}_1=\boldsymbol{\xi}_1=(-2,1,0)^{\mathrm{T}}$（$\|\boldsymbol{\gamma}_1\|^2=5$）；$$\boldsymbol{\gamma}_2 = \boldsymbol{\xi}_2 - \frac{\langle\boldsymbol{\xi}_2,\boldsymbol{\gamma}_1\rangle}{\langle\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_1\rangle}\boldsymbol{\gamma}_1 = (-2,0,1)^{\mathrm{T}} - \frac{4}{5}(-2,1,0)^{\mathrm{T}} = \left(-\frac{2}{5}, -\frac{4}{5}, 1\right)^{\mathrm{T}} \xrightarrow{\times 5} \tilde{\boldsymbol{\gamma}}_2 = (-2,-4,5)^{\mathrm{T}}.$$`,
              String.raw`算 $\|\tilde{\boldsymbol{\gamma}}_2\|=\sqrt{4+16+25}=\sqrt{45}=3\sqrt{5}$，单位化得 $V$ 的一组标准正交基：$$\boldsymbol{q}_1 = \frac{1}{\sqrt{5}}\begin{pmatrix}-2 \\ 1 \\ 0\end{pmatrix},\qquad \boldsymbol{q}_2 = \frac{1}{3\sqrt{5}}\begin{pmatrix}-2 \\ -4 \\ 5\end{pmatrix}.$$`
            ],
            verify: String.raw`验算：$\langle(1,2,2),\boldsymbol{q}_1\rangle=0$、$\langle(1,2,2),\boldsymbol{q}_2\rangle\propto -2-8+10=0$、$\langle\boldsymbol{q}_1,\boldsymbol{q}_2\rangle\propto 4-4+0=0$ 且模长全为 1！（偷懒小技巧：第 2 步若先挑 $\boldsymbol{\xi}_1=(0,1,-1)^{\mathrm{T}}$，可得更简标准正交基 $\frac{1}{\sqrt{2}}(0,1,-1)^{\mathrm{T}}$ 与 $\frac{1}{3\sqrt{2}}(-4,1,1)^{\mathrm{T}}$！）`
          }
        },
        [
          ['易丢步骤分', '证明子空间忘记说明“非空”', '根据子空间定义，$V\\neq\\varnothing$ 是第一前提！哪怕只需写一句“因为 $\\boldsymbol{0}\\in V$，故 $V$ 非空”，在 5 分的证明题里经常单独占 1 分！']
        ],
        [
          {
            q: '【24-25 秋 B 卷三题】若向量组 $\\boldsymbol{\\alpha}=(1,2,3)^{\\mathrm{T}},\\ \\boldsymbol{\\beta}=(4,5,6)^{\\mathrm{T}},\\ \\boldsymbol{\\gamma}=(2,1,a)^{\\mathrm{T}}$ 线性相关，则实数 $a =$',
            opts: ['$-1$', '$0$', '$1$', '$2$'],
            ans: 1,
            exp: '令行列式 $\\begin{vmatrix}1&4&2\\\\2&5&1\\\\3&6&a\\end{vmatrix}=0$：作 $\\mathrm{r}_2-2\\mathrm{r}_1,\\ \\mathrm{r}_3-3\\mathrm{r}_1$ 得 $\\begin{vmatrix}1&4&2\\\\0&-3&-3\\\\0&-6&a-6\\end{vmatrix}=-3(a-6)-18=-3a=0 \\implies a=0$！'
          },
          {
            q: '【20-21 A 卷三题改编】在 $\\mathbb{R}^3$ 中，任意两个 2 维子空间 $V_1, V_2$ 的交空间 $V_1\\cap V_2$ 的维数至少是？',
            opts: ['$0$', '$1$', '$2$', '$3$'],
            ans: 1,
            exp: '由维数公式 $\\dim(V_1\\cap V_2)=\\dim V_1+\\dim V_2-\\dim(V_1+V_2) \\ge 2+2-3=1$，故必存在非零公共向量！'
          },
          {
            q: '【23-24 A 卷 #6 真题】设 $\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2$ 是向量空间 $V$ 的一组基，则向量 $2\\boldsymbol{\\alpha}_1-\\boldsymbol{\\alpha}_2$ 在基 $\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2,\\ \\boldsymbol{\\alpha}_1-2\\boldsymbol{\\alpha}_2$ 下的坐标为？',
            opts: ['$(1, 1)^{\\mathrm{T}}$', '$(1, -1)^{\\mathrm{T}}$', '$(2, -1)^{\\mathrm{T}}$', '$(-1, 1)^{\\mathrm{T}}$'],
            ans: 0,
            exp: '设 $2\\boldsymbol{\\alpha}_1-\\boldsymbol{\\alpha}_2 = x(\\boldsymbol{\\alpha}_1+\\boldsymbol{\\alpha}_2)+y(\\boldsymbol{\\alpha}_1-2\\boldsymbol{\\alpha}_2)=(x+y)\\boldsymbol{\\alpha}_1+(x-2y)\\boldsymbol{\\alpha}_2$，解得 $x=1,\\ y=1$！'
          }
        ],
        [
          {
            tag: '20-21 三题 14%',
            title: '求两个 2 维子空间交空间全部向量的标准步骤',
            tip: '$\\boldsymbol{\\gamma}\\in\\mathrm{span}(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2)\\cap\\mathrm{span}(\\boldsymbol{\\beta}_1,\\boldsymbol{\\beta}_2) \\iff x_1\\boldsymbol{\\alpha}_1+x_2\\boldsymbol{\\alpha}_2 - y_1\\boldsymbol{\\beta}_1 - y_2\\boldsymbol{\\beta}_2 = \\boldsymbol{0}$，直接解这个 4 元齐次方程组再代回算 $x_1\\boldsymbol{\\alpha}_1+x_2\\boldsymbol{\\alpha}_2$！',
            steps: [
              '构造矩阵 $\\boldsymbol{C}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,-\\boldsymbol{\\beta}_1,-\\boldsymbol{\\beta}_2)$，初等行变换化行最简形。',
              '求出齐次方程组 $\\boldsymbol{C}(x_1,x_2,y_1,y_2)^{\\mathrm{T}}=\\boldsymbol{0}$ 的通解。',
              '将 $x_1,x_2$ 代回 $\\boldsymbol{\\gamma}=x_1\\boldsymbol{\\alpha}_1+x_2\\boldsymbol{\\alpha}_2$，并用 $y_1\\boldsymbol{\\beta}_1+y_2\\boldsymbol{\\beta}_2$ 双向核对！'
            ],
            example: {
              problem: String.raw`（20-21 A 卷三题(2)）已知 $\boldsymbol{\alpha}_1=(1,0,2)^{\mathrm{T}}, \boldsymbol{\alpha}_2=(2,-1,3)^{\mathrm{T}}, \boldsymbol{\beta}_1=(-3,2,-5)^{\mathrm{T}}, \boldsymbol{\beta}_2=(0,1,1)^{\mathrm{T}}$，求所有既可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性表示、又可由 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2$ 线性表示的向量 $\boldsymbol{\gamma}$。`,
              derivation: [
                String.raw`列系数矩阵 $(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,-\boldsymbol{\beta}_1,-\boldsymbol{\beta}_2)$ 并化行最简形：$$\begin{pmatrix}1 & 2 & 3 & 0 \\ 0 & -1 & -2 & -1 \\ 2 & 3 & 5 & -1\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_3-2\mathrm{r}_1 \\ \mathrm{r}_3-\mathrm{r}_2 \\ -\mathrm{r}_2}} \begin{pmatrix}1 & 2 & 3 & 0 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 0\end{pmatrix} \xrightarrow{\substack{\mathrm{r}_2-2\mathrm{r}_3 \\ \mathrm{r}_1-3\mathrm{r}_3 \\ \mathrm{r}_1-2\mathrm{r}_2}} \begin{pmatrix}1 & 0 & 0 & -2 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0\end{pmatrix}.$$`,
                String.raw`令自由未知量 $y_2=k\ (k\in\mathbb{R})$，得 $x_1=2k,\ x_2=-k,\ y_1=0$。`,
                String.raw`代回得全部公共向量：$$\boldsymbol{\gamma} = 2k\boldsymbol{\alpha}_1 - k\boldsymbol{\alpha}_2 = k(0, 1, 1)^{\mathrm{T}}\quad (k\in\mathbb{R}).$$`
              ],
              verify: String.raw`另一侧验算：$y_1\boldsymbol{\beta}_1+y_2\boldsymbol{\beta}_2 = 0 + k(0,1,1)^{\mathrm{T}} = k(0,1,1)^{\mathrm{T}}$，两边完全一致！`
            }
          }
        ]
      ),

      // ==================== 考4：含参方程组、同解判别与最小二乘解 ====================
      L('te-4', '考4', '含参方程组、同解判别与最小二乘解（连续 3 套必考！）',
        '最小二乘解（正规方程 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$）是东南真题的超级特色考点（22-23、23-24、24-25 连续三套卷全考！），搭配含参方程组分类与同解方程组稳占 12%–17%！',
        [
          '==必背铁律 ①：最小二乘解（最佳近似解，连续 3 年考！）==：当线性方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 无解（不相容）时，其最小二乘解等价于求解==相容的正规方程组==：',
          { label: '最小二乘正规方程组（永远有解！）', formula: String.raw`$$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x} = \boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}$$` },
          '• **特大坑预警（23-24 四 & 24-25 #7 连续考！）**：当 $\\boldsymbol{A}$ ==非列满秩==时，$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 不可逆，此时==最小二乘解不唯一（有无穷多个）==，必须按普通非齐次方程组用初等行变换求 $(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\mid\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b})$ 的==完整通解==！',
          '==必背铁律 ②：同解方程组快速判别（23-24 七.1 & 24-25 #4）==：两个 $n$ 元齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 与 $\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$ 同解 $\\iff$ 行最简形完全相同 $\\iff$ ==$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$ 且其中一方的基础解系全部满足另一方==！',
          '==必背铁律 ③：非齐次解的极大无关个数与秩（24-25 #5）==：若非齐次方程组 $\\boldsymbol{A}_{m\\times n}\\boldsymbol{x}=\\boldsymbol{b}\\ (\\boldsymbol{b}\\neq\\boldsymbol{0})$ ==恰有 $k$ 个线性无关的解向量==（任意 $k+1$ 个解线性相关），则基础解系含 $k-1$ 个向量，故 ==$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b}) = n - (k-1)$==！（口诀：**非齐次无关解上限 = 齐次基础解系个数 + 1**！）'
        ],
        {
          tag: '23-24 四题 14%',
          title: '含参方程组有解/无解分类 + 无解时求全部最小二乘解（23-24 A 卷四题）',
          tip: '先对增广矩阵 $(\\boldsymbol{A}\\mid\\boldsymbol{b})$ 做纯行变换分出“唯一解/无解”临界参数；遇到无解参数时，把该参数代回原 $\\boldsymbol{A}$，算出 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 与 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$ 解正规方程！',
          steps: [
            '**第 1 步（增广阵行变换讨论）**：将 $(\\boldsymbol{A}\\mid\\boldsymbol{b})$ 化为行阶梯形，由最末行锁定有解与无解的参数临界值。',
            '**第 2 步（有解情形求解）**：在有解条件下继续化行最简形写出唯一解或通解。',
            '**第 3 步（无解情形算正规方程）**：将无解参数代入 $\\boldsymbol{A}$，算出对称阵 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 与右端 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$，对 $(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\mid\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b})$ 做行变换求全部最小二乘解！'
          ],
          example: {
            problem: String.raw`（23-24 A 卷四题，14%）已知 $\boldsymbol{A}=\begin{pmatrix}1 & 1 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & a\end{pmatrix}$，$\boldsymbol{b}=\begin{pmatrix}0 \\ 1 \\ 0\end{pmatrix}$。(1) $a$ 为何值时 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有解并求解；(2) $a$ 为何值时无解并求全部最小二乘解。`,
            derivation: [
              String.raw`**(1) 增广阵行变换**：$$(\boldsymbol{A}\mid\boldsymbol{b}) = \left(\begin{array}{ccc|c}1 & 1 & 1 & 0 \\ 0 & -1 & 0 & 1 \\ 1 & 0 & a & 0\end{array}\right) \xrightarrow{\substack{\mathrm{r}_3-\mathrm{r}_1 \\ \mathrm{r}_3-\mathrm{r}_2}} \left(\begin{array}{ccc|c}1 & 1 & 1 & 0 \\ 0 & -1 & 0 & 1 \\ 0 & 0 & a-1 & -1\end{array}\right).$$ 当 $a\neq 1$ 时有唯一解，回代化行最简形得 $\boldsymbol{x}=\left(\dfrac{a}{a-1},\ -1,\ \dfrac{1}{1-a}\right)^{\mathrm{T}}$。`,
              String.raw`**(2) 当 $a=1$ 时无解，求最小二乘解**：代回 $a=1$ 得 $\boldsymbol{A}=\begin{pmatrix}1&1&1\\0&-1&0\\1&0&1\end{pmatrix}$，计算：$$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A} = \begin{pmatrix}2 & 1 & 2 \\ 1 & 2 & 1 \\ 2 & 1 & 2\end{pmatrix},\qquad \boldsymbol{A}^{\mathrm{T}}\boldsymbol{b} = \begin{pmatrix}0 \\ -1 \\ 0\end{pmatrix}.$$`,
              String.raw`对正规方程增广阵作初等行变换：$$\left(\begin{array}{ccc|c}2 & 1 & 2 & 0 \\ 1 & 2 & 1 & -1 \\ 2 & 1 & 2 & 0\end{array}\right) \xrightarrow{\substack{\mathrm{r}_3-\mathrm{r}_1 \\ \mathrm{r}_1\leftrightarrow\mathrm{r}_2 \\ \mathrm{r}_2-2\mathrm{r}_1}} \left(\begin{array}{ccc|c}1 & 2 & 1 & -1 \\ 0 & -3 & 0 & 2 \\ 0 & 0 & 0 & 0\end{array}\right) \to \left(\begin{array}{ccc|c}1 & 0 & 1 & \frac{1}{3} \\ 0 & 1 & 0 & -\frac{2}{3} \\ 0 & 0 & 0 & 0\end{array}\right).$$`,
              String.raw`写出全部最小二乘解（$k\in\mathbb{R}$）：$$\boldsymbol{x} = \begin{pmatrix}\frac{1}{3} \\ -\frac{2}{3} \\ 0\end{pmatrix} + k\begin{pmatrix}-1 \\ 0 \\ 1\end{pmatrix}.$$`
            ],
            verify: String.raw`验算误差向量：对任一解有 $\boldsymbol{A}\boldsymbol{x}-\boldsymbol{b}=\left(-\frac{1}{3},-\frac{1}{3},\frac{1}{3}\right)^{\mathrm{T}}$，与 $\boldsymbol{A}$ 的三列内积全为 $0$，严格正交！`
          }
        },
        [
          ['常踩大坑（24-25 #5）', '误以为“非齐次有 3 个线性无关解 $\\implies n-r=3$”！', '==错！== 非齐次方程组把特解 $\\boldsymbol{\\gamma}_0$ 也算进了线性无关解里，因此最大线性无关解个数 $= (n-r) + 1$！所以 $3\\times 4$ 矩阵若恰有 3 个线性无关解，则 $n-r=3-1=2 \\implies \\mathrm{r}(\\boldsymbol{A})=4-2=2$！'],
          ['同解巧解（24-25 #4）', '遇到 $\\boldsymbol{B}$ 已是行最简形的同解方程组题，别傻做 $\\boldsymbol{A}$ 的含参消元！', '直接由 $\\boldsymbol{B}$ 读出基础解向量 $\\boldsymbol{\\eta}$，代回 $\\boldsymbol{A}\\boldsymbol{\\eta}=\\boldsymbol{0}$ 秒定参数，再顺手核验 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})$ 即可！']
        ],
        [
          {
            q: '【24-25 秋 B 卷 #5 真题】设 $\\boldsymbol{A}$ 为 $3\\times 4$ 矩阵，$\\boldsymbol{b}\\neq\\boldsymbol{0}$。若 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 有 3 个线性无关的解向量，且任意 4 个解都线性相关，则 $\\mathrm{r}(\\boldsymbol{A})$ 与 $\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})$ 分别为？',
            opts: ['$1,\\ 1$', '$2,\\ 2$', '$3,\\ 3$', '$2,\\ 3$'],
            ans: 1,
            exp: '有解故 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{b})$；又最大线性无关解个数 $=n-r+1=3 \\implies 4-r=2 \\implies r=2$！'
          },
          {
            q: '【24-25 秋 B 卷 #4 真题】设 $\\boldsymbol{A}=\\begin{pmatrix}1 & 1 & 2 \\\\ 0 & 3 & 3 \\\\ 3 & 2 & a\\end{pmatrix}$，$\\boldsymbol{B}=\\begin{pmatrix}1 & 0 & b \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0\\end{pmatrix}$，则 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 与 $\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$ 同解的充要条件是？',
            opts: ['$a=5,\\ b=1$', '$a=5,\\ b=-1$', '$a=1,\\ b=5$', '$a=3,\\ b=1$'],
            ans: 0,
            exp: '由 $\\boldsymbol{B}$ 得基础解 $\\boldsymbol{\\eta}=(-b,-1,1)^{\\mathrm{T}}$；代入 $\\boldsymbol{A}\\boldsymbol{\\eta}=\\boldsymbol{0}$：第 1 行 $-b-1+2=0\\implies b=1$，第 3 行 $-3b-2+a=0\\implies a=5$（且此时 $\\mathrm{r}(\\boldsymbol{A})=2=\\mathrm{r}(\\boldsymbol{B})$）！'
          },
          {
            q: '【24-25 秋 B 卷 #7 真题】方程组 $\\begin{pmatrix}1 & -1 \\\\ 1 & -1\\end{pmatrix}\\boldsymbol{x}=\\begin{pmatrix}1 \\\\ -1\\end{pmatrix}$ 的全部最小二乘解为（$k\\in\\mathbb{R}$）？',
            opts: ['仅唯一解 $(0,0)^{\\mathrm{T}}$', '$k(1,1)^{\\mathrm{T}}$', '$(1,0)^{\\mathrm{T}}+k(1,1)^{\\mathrm{T}}$', '无最小二乘解'],
            ans: 1,
            exp: '算 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}=\\begin{pmatrix}2&-2\\\\-2&2\\end{pmatrix}$ 与 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}=\\begin{pmatrix}1-1\\\\-1+1\\end{pmatrix}=\\begin{pmatrix}0\\\\0\\end{pmatrix}$！正规方程化为 $x_1-x_2=0$，故全部最小二乘解为 $k(1,1)^{\\mathrm{T}}$！'
          },
          {
            q: '【22-23 A 卷 #5 改编】关于非齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 的正规方程 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{b}$，下列说法必正确的是？',
            opts: ['一定有唯一解', '永远有解（相容），且当 $\\boldsymbol{A}$ 列满秩时有唯一解', '当 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{b}$ 无解时正规方程也无解', '解的个数永远为 1 或 0'],
            ans: 1,
            exp: '正规方程永远相容（总存在最小二乘解）；仅当 $\\boldsymbol{A}$ 列满秩（$\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}$ 可逆）时唯一，否则有无穷多个最小二乘解！'
          }
        ]
      ),

      // ==================== 考5：对角化、若尔当标准形与最小多项式 ====================
      L('te-5', '考5', '可对角化判别、若尔当标准形与最小多项式（4/4 套必考！）',
        '教材把 4.4、4.5 标了选学星号 `*`，但东南大学**连续四套期末真题无一例外全考了若尔当标准形与最小多项式**！属于考前必须 100% 拿满的 15 分大题！',
        [
          '==3 阶矩阵若尔当标准形与最小多项式秒杀表（期末 99% 是 3 阶！）==：',
          {
            table: {
              headers: ['特征值结构', '关键秩检定', '唯一若尔当标准形 $\\boldsymbol{J}$', '最小多项式 $m(\\lambda)$'],
              rows: [
                ['三互异单根 $\\lambda_1,\\lambda_2,\\lambda_3$', '自动可对角化', '$\\mathrm{diag}(\\lambda_1,\\lambda_2,\\lambda_3)$', '$(\\lambda-\\lambda_1)(\\lambda-\\lambda_2)(\\lambda-\\lambda_3)$'],
                ['二重根 $\\lambda_1$ + 单根 $\\lambda_2$', '==$\\mathrm{r}(\\lambda_1\\boldsymbol{E}-\\boldsymbol{A}) = 1$==（可对角化）', '$\\mathrm{diag}(\\lambda_1,\\lambda_1,\\lambda_2)$', '==$(\\lambda-\\lambda_1)(\\lambda-\\lambda_2)$==（无重根！）'],
                ['二重根 $\\lambda_1$ + 单根 $\\lambda_2$', '==$\\mathrm{r}(\\lambda_1\\boldsymbol{E}-\\boldsymbol{A}) = 2$==（不可对角化）', '$\\mathrm{diag}\\big(\\begin{pmatrix}\\lambda_1&1\\\\0&\\lambda_1\\end{pmatrix},\\ \\lambda_2\\big)$', '==$(\\lambda-\\lambda_1)^2(\\lambda-\\lambda_2)$=='],
                ['三重根 $\\lambda_0$', '$\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})=0$（3 块）', '$\\mathrm{diag}(\\lambda_0,\\lambda_0,\\lambda_0)$', '$\\lambda-\\lambda_0$'],
                ['三重根 $\\lambda_0$', '==$\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})=1$==（2 块：2+1）', '$\\mathrm{diag}\\big(\\begin{pmatrix}\\lambda_0&1\\\\0&\\lambda_0\\end{pmatrix},\\ \\lambda_0\\big)$', '==$(\\lambda-\\lambda_0)^2$=='],
                ['三重根 $\\lambda_0$', '==$\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})=2$==（1 块：3）', '$\\begin{pmatrix}\\lambda_0&1&0\\\\0&\\lambda_0&1\\\\0&0&\\lambda_0\\end{pmatrix}$', '==$(\\lambda-\\lambda_0)^3$==']
              ]
            }
          },
          '==必背三大黄金桥梁（直接考填空 + 大题！）==：',
          '• **① 可对角化 ⇔ 最小多项式无重根**（20-21 #10 多选必考！注意：“两矩阵有相同特征多项式与最小多项式”对 $n\\le 3$ 是相似充要条件，但对 ==$n\\ge 4$ 不是充要条件==，如 4 阶 $\\mathrm{diag}(J_2,J_2)$ 与 $\\mathrm{diag}(J_2,J_1,J_1)$！）。',
          '• **② 最小多项式次幂 = 每个特征值最大若尔当块的阶数**（23-24 #8：3 阶阵 $m(\\lambda)=(\\lambda-5)^2\\implies$ 必有一个 2 阶块和一个 1 阶块！）。',
          '• **③ $\\boldsymbol{A}^2$ 的若尔当标准形速推法（20-21 五）**：若 $\\lambda\\neq 0$，平方后各若尔当块==阶数不变，主对角元变为 $\\lambda^2$==；若 $\\lambda=0$，$J_2(0)^2=\\boldsymbol{O}$ 裂成两个 1 阶零块，$J_3(0)^2$ 裂成一个 2 阶零块与一个 1 阶零块！'
        ],
        {
          tag: '24-25 五题 15%',
          title: '含参下三角矩阵对角化判别、求 $\\boldsymbol{P}$ 与 Jordan 形/最小多项式全流程',
          tip: '看到下三角/上三角矩阵的 4 连问，第一问直接读主对角元；第二问==只对重特征值算秩==；第四问套“块数 $= n - \\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})$”秒写 Jordan 形与最小多项式！',
          steps: [
            '**第 1 步（读特征值）**：下三角阵主对角元即为全部特征值，区分“$a\\neq 4$（二重根 4 + 单根 $a$）”与“$a=4$（三重根 4）”。',
            '**第 2 步（判可对角化）**：分别计算 $4\\boldsymbol{E}-\\boldsymbol{A}$ 在 $a\\neq 4$ 与 $a=4$ 时的秩，对比 $3-k_i$ 得出精确充要条件。',
            '**第 3 步（求 $\\boldsymbol{P}$ 与 $\\boldsymbol{\\Lambda}$）**：代入 $a=1$，解 $(4\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{x}=\\boldsymbol{0}$ 与 $(\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{x}=\\boldsymbol{0}$ 拼成 $\\boldsymbol{P}$，用 $\\boldsymbol{A}\\boldsymbol{P}=\\boldsymbol{P}\\boldsymbol{\\Lambda}$ 验算。',
            '**第 4 步（写 Jordan 形与最小多项式）**：代入 $a=4$，由块数 $=3-\\mathrm{r}(4\\boldsymbol{E}-\\boldsymbol{A})$ 直接锁定分拆并写 $m(\\lambda)$！'
          ],
          example: {
            problem: String.raw`（24-25 秋 B 卷五题，15%）设 $\boldsymbol{A}=\begin{pmatrix}4 & 0 & 0 \\ 0 & 4 & 0 \\ 3 & 2 & a\end{pmatrix}$。(1) 求特征值；(2) $a$ 满足何条件时 $\boldsymbol{A}$ 可对角化；(3) $a=1$ 时求可逆 $\boldsymbol{P}$ 与 $\boldsymbol{\Lambda}$ 使 $\boldsymbol{A}\boldsymbol{P}=\boldsymbol{P}\boldsymbol{\Lambda}$；(4) $a=4$ 时写出 $\boldsymbol{A}$ 的若尔当标准形与最小多项式。`,
            derivation: [
              String.raw`**(1)** 下三角矩阵直接读对角元：特征值为 $\lambda_1=\lambda_2=4,\ \lambda_3=a$。`,
              String.raw`**(2)** 写出 $4\boldsymbol{E}-\boldsymbol{A}=\begin{pmatrix}0 & 0 & 0 \\ 0 & 0 & 0 \\ -3 & -2 & 4-a\end{pmatrix}$，其秩恒为 $1$！
- 当 $a\neq 4$ 时，二重根 $\lambda=4$ 满足 $\mathrm{r}(4\boldsymbol{E}-\boldsymbol{A})=1=3-2$，故**可对角化**；
- 当 $a=4$ 时，三重根 $\lambda=4$ 要求 $\mathrm{r}(4\boldsymbol{E}-\boldsymbol{A})=3-3=0$，但实际秩为 $1\neq 0$，故**不可对角化**。
综上：当且仅当 **$a\neq 4$** 时 $\boldsymbol{A}$ 与对角阵相似！`,
              String.raw`**(3)** $a=1$ 时：解 $(4\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$（$-3x_1-2x_2+3x_3=0$）得基础解 $\boldsymbol{\xi}_1=(1,0,1)^{\mathrm{T}},\ \boldsymbol{\xi}_2=(-2,3,0)^{\mathrm{T}}$；解 $(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 得 $\boldsymbol{\xi}_3=(0,0,1)^{\mathrm{T}}$。令 $$\boldsymbol{P}=\begin{pmatrix}1 & -2 & 0 \\ 0 & 3 & 0 \\ 1 & 0 & 1\end{pmatrix},\qquad \boldsymbol{\Lambda}=\begin{pmatrix}4 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 1\end{pmatrix}.$$`,
              String.raw`**(4)** $a=4$ 时，三重特征值 $\lambda=4$ 对应的若尔当块个数 $=3-\mathrm{r}(4\boldsymbol{E}-\boldsymbol{A})=3-1=2$，3 阶拆为 2 块必为 $2+1$，故 $$\boldsymbol{J} = \begin{pmatrix}4 & 1 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 4\end{pmatrix},\qquad \text{最小多项式 } m(\lambda) = (\lambda-4)^2.$$`
            ],
            verify: String.raw`验算 $a=4$：$(4\boldsymbol{E}-\boldsymbol{A})^2 = \begin{pmatrix}0&0&0\\0&0&0\\-3&-2&0\end{pmatrix}^2 = \boldsymbol{O}$ 且 $4\boldsymbol{E}-\boldsymbol{A}\neq\boldsymbol{O}$，证实最小多项式确为 $(\lambda-4)^2$！`
          }
        },
        [
          ['易漏分情况（20-21 五）', '已知含参矩阵“有一个二重特征值”，千万别只算判别式 $\\Delta=0$！', '若特征多项式已拆为 $(\\lambda-1)(\\lambda^2+2\\lambda-3-a)$，出现二重特征值有==两种完全不同的可能==：① $\\lambda=1$ 也是二次因式的根（得 $a=0$）；② 二次因式自身有二重根（$\\Delta=0$ 得 $a=-4$）！漏掉任意一种都会扣一半大题分！'],
          ['4 阶概念陷阱（20-21 #10）', '“两个 $n$ 阶矩阵相似 $\\iff$ 有相同特征多项式与最小多项式”对吗？', '==错！== 这仅在 $n\\le 3$ 时碰巧成立；当 $n=4$ 时，若尔当形 $\\mathrm{diag}(J_2(0),J_2(0))$ 与 $\\mathrm{diag}(J_2(0),0,0)$ 特征多项式都是 $\\lambda^4$、最小多项式都是 $\\lambda^2$，但秩分别是 $2$ 和 $1$，根本不相似！']
        ],
        [
          {
            q: '【23-24 A 卷 #8 真题】设 3 阶矩阵 $\\boldsymbol{A}$ 的最小多项式为 $(\\lambda-5)^2$，则 $\\boldsymbol{A}$ 的若尔当标准形为？',
            opts: [
              '$\\mathrm{diag}(5,5,5)$',
              '$\\begin{pmatrix}5&1&0\\\\0&5&0\\\\0&0&5\\end{pmatrix}$',
              '$\\begin{pmatrix}5&1&0\\\\0&5&1\\\\0&0&5\\end{pmatrix}$',
              '无法唯一确定'
            ],
            ans: 1,
            exp: '最小多项式仅含因子 $(\\lambda-5)$ 说明特征值全为 $5$；最高次幂为 $2$ 说明最大若尔当块为 2 阶，剩下 1 阶必为 $(5)$，故唯一锁定为 $\\mathrm{diag}(J_2(5), 5)$！'
          },
          {
            q: '【20-21 A 卷 #10 真题改编】关于 $n$ 阶复方阵 $\\boldsymbol{A}$ 相似对角化，下列说法==错误==的是？',
            opts: [
              '$\\boldsymbol{A}$ 可对角化 $\\iff \\boldsymbol{A}$ 有 $n$ 个线性无关的特征向量',
              '$\\boldsymbol{A}$ 可对角化 $\\iff \\boldsymbol{A}$ 的最小多项式没有重根',
              '两个 $n$ 阶矩阵相似 $\\iff$ 它们有相同的特征多项式与最小多项式',
              '若 $\\boldsymbol{A}$ 有 $n$ 个互异特征值，则 $\\boldsymbol{A}$ 必可对角化'
            ],
            ans: 2,
            exp: 'C 在 $n\\ge 4$ 时反例立现：$\\mathrm{diag}(J_2(0),J_2(0))$ 与 $\\mathrm{diag}(J_2(0),0,0)$ 特征多项式同为 $\\lambda^4$、最小多项式同为 $\\lambda^2$，但不相似！'
          },
          {
            q: '【20-21 A 卷五题精选】已知 3 阶矩阵 $\\boldsymbol{A}$ 的若尔当标准形为 $\\boldsymbol{J}=\\begin{pmatrix}1&0&0\\\\0&-1&1\\\\0&0&-1\\end{pmatrix}$，则 $\\boldsymbol{A}^2$ 的若尔当标准形是？',
            opts: [
              '$\\boldsymbol{E}_3$',
              '$\\begin{pmatrix}1&1&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$',
              '$\\begin{pmatrix}1&1&0\\\\0&1&1\\\\0&0&1\\end{pmatrix}$',
              '$\\mathrm{diag}(1,-1,-1)$'
            ],
            ans: 1,
            exp: '特征值 $-1\\neq 0$ 的 2 阶若尔当块平方后仍为 2 阶块（主对角变为 $(-1)^2=1$），加上原有的 1 阶块 $(1^2)=(1)$，故 $\\boldsymbol{A}^2$ 相似于 $\\mathrm{diag}(J_2(1), 1)$！'
          },
          {
            q: '【22-23 A 卷 #6 真题】矩阵 $\\boldsymbol{A}=\\begin{pmatrix}1 & 0 & 1 \\\\ 0 & 0 & 2 \\\\ 1 & 0 & 1\\end{pmatrix}$ 的若尔当标准形是？',
            opts: [
              '$\\mathrm{diag}(2,0,0)$',
              '$\\begin{pmatrix}0&1&0\\\\0&0&0\\\\0&0&2\\end{pmatrix}$',
              '$\\begin{pmatrix}2&1&0\\\\0&2&0\\\\0&0&0\\end{pmatrix}$',
              '$\\begin{pmatrix}0&1&0\\\\0&0&1\\\\0&0&0\\end{pmatrix}$'
            ],
            ans: 1,
            exp: '特征多项式 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|=\\lambda^2(\\lambda-2)$，特征值 $0,0,2$；但 $\\mathrm{r}(0\\boldsymbol{E}-\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{A})=2 \\neq 3-2=1$（不可对角化！），故二重根 $0$ 只有 1 个 2 阶块 $J_2(0)$！'
          }
        ],
        [
          {
            tag: '20-21 五题 14%',
            title: '含参阵二重特征值双分类 + 推 $\\boldsymbol{A}^2$ 的 Jordan 形完整演练',
            tip: '遇到“有二重特征值”务必把“外根撞内根”和“内部判别式 $\\Delta=0$”两支全部写出！',
            steps: [
              '因式分解特征多项式 $|\\lambda\\boldsymbol{E}-\\boldsymbol{A}|=(\\lambda-1)(\\lambda^2+2\\lambda-3-a)$。',
              '分两支解出全部参数：$a=0$（根 $1,1,-3$）与 $a=-4$（根 $1,-1,-1$）。',
              '对两支分别算重根对应的 $\\mathrm{r}(\\lambda_0\\boldsymbol{E}-\\boldsymbol{A})$，写出 $\\boldsymbol{J}$、$m(\\lambda)$ 及 $\\boldsymbol{A}^2$ 的若尔当标准形！'
            ],
            example: {
              problem: String.raw`（20-21 A 卷五题，14%）已知 $\boldsymbol{A}=\begin{pmatrix}1 & 0 & 2 \\ 0 & 1 & 1 \\ 0 & a & -3\end{pmatrix}$ 有一个二重特征值，求 $a$，并分别写出 $\boldsymbol{A}$ 的 Jordan 标准形、最小多项式及 $\boldsymbol{A}^2$ 的 Jordan 标准形。`,
              derivation: [
                String.raw`算特征多项式：$$|\lambda\boldsymbol{E}-\boldsymbol{A}| = (\lambda-1)\begin{vmatrix}\lambda-1 & -1 \\ -a & \lambda+3\end{vmatrix} = (\lambda-1)(\lambda^2+2\lambda-3-a).$$`,
                String.raw`**情况①（$1$ 为重根）**：令 $1^2+2(1)-3-a=0\implies a=0$，特征值为 $1,1,-3$。算 $\mathrm{r}(\boldsymbol{E}-\boldsymbol{A})=\mathrm{r}\begin{pmatrix}0&0&-2\\0&0&-1\\0&0&4\end{pmatrix}=1=3-2$，故可对角化：$$\boldsymbol{J}_{\boldsymbol{A}}=\mathrm{diag}(1,1,-3),\quad m(\lambda)=(\lambda-1)(\lambda+3),\quad \boldsymbol{J}_{\boldsymbol{A}^2}=\mathrm{diag}(1,1,9).$$`,
                String.raw`**情况②（二次因式自身有二重根）**：令 $\Delta=4+4(3+a)=0\implies a=-4$，特征值为 $1,-1,-1$。算 $\mathrm{r}(-\boldsymbol{E}-\boldsymbol{A})=\mathrm{r}\begin{pmatrix}-2&0&-2\\0&-2&-1\\0&4&2\end{pmatrix}=2$，故 $\lambda=-1$ 只有 1 个 2 阶块：$$\boldsymbol{J}_{\boldsymbol{A}}=\begin{pmatrix}1&0&0\\0&-1&1\\0&0&-1\end{pmatrix},\quad m(\lambda)=(\lambda-1)(\lambda+1)^2,\quad \boldsymbol{J}_{\boldsymbol{A}^2}=\begin{pmatrix}1&0&0\\0&1&1\\0&0&1\end{pmatrix}.$$`
              ],
              verify: String.raw`情况②中验证 $\boldsymbol{J}_{\boldsymbol{A}}^2=\begin{pmatrix}1&0&0\\0&1&-2\\0&0&1\end{pmatrix}$，秩差 $\mathrm{r}(\boldsymbol{E}-\boldsymbol{J}_{\boldsymbol{A}}^2)=1$，确与 $\mathrm{diag}(1, J_2(1))$ 相似！`
            }
          }
        ]
      ),

      // ==================== 考6：实对称矩阵正交对角化与反求矩阵 A ====================
      L('te-6', '考6', '实对称矩阵正交对角化与五连问反求矩阵 $\\boldsymbol{A}$（必考 14%）',
        '实对称矩阵最经典的综合压轴考法：利用“不可逆 $\\implies \\lambda=0$” + “不同特征值特征向量正交”一连串定特征值、定参数、补正交阵 $\\boldsymbol{Q}$、判 $k\\boldsymbol{E}-\\boldsymbol{A}$ 正定并反求原矩阵 $\\boldsymbol{A}=\\boldsymbol{Q}\\boldsymbol{\\Lambda}\\boldsymbol{Q}^{\\mathrm{T}}$！',
        [
          '==实对称阵五连问黄金链路（23-24 五题 14% 标杆模板）==：',
          '• **第 1 环（挖隐藏特征值）**：看到“$\\boldsymbol{A}$ 不可逆 / 奇异 / 降秩” $\\implies$ 立刻读出 ==$0$ 是特征值==！看到 $\\boldsymbol{A}\\boldsymbol{\\alpha}=c\\boldsymbol{\\alpha}\\ (\\boldsymbol{\\alpha}\\neq\\boldsymbol{0})$ $\\implies$ 立刻读出特征值 $c$ 与特征向量 $\\boldsymbol{\\alpha}$！',
          '• **第 2 环（正交定参数 + 补齐最后向量）**：实对称矩阵属于不同特征值的特征向量必正交：由 ==$\\boldsymbol{\\alpha}_1^{\\mathrm{T}}\\boldsymbol{\\alpha}_2=0$== 秒定未知参数 $a$；再解齐次方程组 ==$\\begin{pmatrix}\\boldsymbol{\\alpha}_1^{\\mathrm{T}}\\\\\\boldsymbol{\\alpha}_2^{\\mathrm{T}}\\end{pmatrix}\\boldsymbol{x}=\\boldsymbol{0}$== 补出第 3 个特征向量 $\\boldsymbol{\\alpha}_3$！',
          '• **第 3 环（单位化拼 $\\boldsymbol{Q}$）**：三个向量已天然两两正交，直接各自单位化拼成 $\\boldsymbol{Q}=(\\boldsymbol{q}_1,\\boldsymbol{q}_2,\\boldsymbol{q}_3)$，对应 $\\boldsymbol{Q}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{Q}=\\boldsymbol{\\Lambda}$！',
          '• **第 4 环（判 $k\\boldsymbol{E}-\\boldsymbol{A}$ 正定）**：正交相似得 $\\boldsymbol{Q}^{\\mathrm{T}}(k\\boldsymbol{E}-\\boldsymbol{A})\\boldsymbol{Q}=k\\boldsymbol{E}-\\boldsymbol{\\Lambda}$，故 $k\\boldsymbol{E}-\\boldsymbol{A}$ 正定 $\\iff$ ==$k > \\lambda_{\\max}(\\boldsymbol{A})$==！（同理 $k\\boldsymbol{E}+\\boldsymbol{A}$ 正定 $\\iff k > -\\lambda_{\\min}(\\boldsymbol{A})$！）。',
          '• **第 5 环（免求逆反求 $\\boldsymbol{A}$）**：利用正交阵 $\\boldsymbol{Q}^{-1}=\\boldsymbol{Q}^{\\mathrm{T}}$，直接用谱分解算 ==$\\boldsymbol{A}=\\boldsymbol{Q}\\boldsymbol{\\Lambda}\\boldsymbol{Q}^{\\mathrm{T}} = \\lambda_1\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}} + \\lambda_2\\boldsymbol{q}_2\\boldsymbol{q}_2^{\\mathrm{T}} + \\lambda_3\\boldsymbol{q}_3\\boldsymbol{q}_3^{\\mathrm{T}}$==（零特征值项直接消失，省 1/3 计算量！）。'
        ],
        {
          tag: '23-24 五题 14%',
          title: '3 阶奇异实对称矩阵“特征值→求参→正交阵→正定→反求 $\\boldsymbol{A}$”五连问全解',
          tip: '反求 $\\boldsymbol{A}$ 时，用谱分解 $\\lambda_1\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}}+\\lambda_2\\boldsymbol{q}_2\\boldsymbol{q}_2^{\\mathrm{T}}$ 因为 $\\lambda_3=0$，压根不需要算 $\\boldsymbol{q}_3\\boldsymbol{q}_3^{\\mathrm{T}}$，既快又极难算错！',
          steps: [
            '由 $\\boldsymbol{A}\\boldsymbol{\\alpha}_1=3\\boldsymbol{\\alpha}_1,\\ \\boldsymbol{A}\\boldsymbol{\\alpha}_2=\\boldsymbol{\\alpha}_2$ 及不可逆，锁定全部特征值 $\\lambda_1=3,\\ \\lambda_2=1,\\ \\lambda_3=0$。',
            '利用 $\\boldsymbol{\\alpha}_1^{\\mathrm{T}}\\boldsymbol{\\alpha}_2=0$ 求 $a$，再解 $\\boldsymbol{\\alpha}_1^{\\mathrm{T}}\\boldsymbol{x}=0,\\ \\boldsymbol{\\alpha}_2^{\\mathrm{T}}\\boldsymbol{x}=0$ 得 $\\boldsymbol{\\alpha}_3$。',
            '全部单位化组成正交阵 $\\boldsymbol{Q}=(\\boldsymbol{q}_1,\\boldsymbol{q}_2,\\boldsymbol{q}_3)$，由特征值 $k-3,k-1,k>0$ 得 $k>3$。',
            '套谱分解 $\\boldsymbol{A}=3\\boldsymbol{q}_1\\boldsymbol{q}_1^{\\mathrm{T}}+1\\cdot\\boldsymbol{q}_2\\boldsymbol{q}_2^{\\mathrm{T}}$ 一步算出 $\\boldsymbol{A}$ 并用 $\\mathrm{tr}(\\boldsymbol{A})=4$ 验算！'
          ],
          example: {
            problem: String.raw`（23-24 A 卷五题，14%）已知 3 阶实对称矩阵 $\boldsymbol{A}$ 不可逆，$\boldsymbol{\alpha}_1=(1,1,1)^{\mathrm{T}}$，$\boldsymbol{\alpha}_2=(1,a,1)^{\mathrm{T}}$ 满足 $\boldsymbol{A}\boldsymbol{\alpha}_1=3\boldsymbol{\alpha}_1,\ \boldsymbol{A}\boldsymbol{\alpha}_2=\boldsymbol{\alpha}_2$。(1) 求特征值；(2) 求 $a$；(3) 求正交阵 $\boldsymbol{Q}$ 与对角阵 $\boldsymbol{\Lambda}$ 使 $\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{\Lambda}$；(4) $k$ 满足何条件时 $k\boldsymbol{E}-\boldsymbol{A}$ 正定；(5) 求 $\boldsymbol{A}$。`,
            derivation: [
              String.raw`**(1)–(2)** 由定义 $\lambda_1=3,\ \lambda_2=1$，又因 $\boldsymbol{A}$ 不可逆故 $\lambda_3=0$。由不同特征值特征向量正交得 $\boldsymbol{\alpha}_1^{\mathrm{T}}\boldsymbol{\alpha}_2 = 1+a+1=0 \implies a=-2$。`,
              String.raw`**(3)** 求属于 $\lambda_3=0$ 的特征向量 $\boldsymbol{\alpha}_3$：解 $\begin{cases}x_1+x_2+x_3=0 \\ x_1-2x_2+x_3=0\end{cases}$，得 $\boldsymbol{\alpha}_3=(-1,0,1)^{\mathrm{T}}$。分别单位化得 $$\boldsymbol{q}_1=\frac{1}{\sqrt{3}}\begin{pmatrix}1\\1\\1\end{pmatrix},\quad \boldsymbol{q}_2=\frac{1}{\sqrt{6}}\begin{pmatrix}1\\-2\\1\end{pmatrix},\quad \boldsymbol{q}_3=\frac{1}{\sqrt{2}}\begin{pmatrix}-1\\0\\1\end{pmatrix},\qquad \boldsymbol{\Lambda}=\begin{pmatrix}3&0&0\\0&1&0\\0&0&0\end{pmatrix}.$$`,
              String.raw`**(4)** $k\boldsymbol{E}-\boldsymbol{A}$ 的特征值为 $k-3,\ k-1,\ k$，全大于零 $\iff$ **$k > 3$**！`,
              String.raw`**(5)** 谱分解速算 $\boldsymbol{A}=3\boldsymbol{q}_1\boldsymbol{q}_1^{\mathrm{T}}+1\cdot\boldsymbol{q}_2\boldsymbol{q}_2^{\mathrm{T}}$：$$\boldsymbol{A} = 3\cdot\frac{1}{3}\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix} + \frac{1}{6}\begin{pmatrix}1&-2&1\\-2&4&-2\\1&-2&1\end{pmatrix} = \begin{pmatrix}\frac{7}{6} & \frac{2}{3} & \frac{7}{6} \\ \frac{2}{3} & \frac{5}{3} & \frac{2}{3} \\ \frac{7}{6} & \frac{2}{3} & \frac{7}{6}\end{pmatrix}.$$`
            ],
            verify: String.raw`验算三项全对：$\mathrm{tr}(\boldsymbol{A})=\frac{7+10+7}{6}=4=3+1+0$；第 1 列与第 3 列相同故 $|\boldsymbol{A}|=0$；$\boldsymbol{A}(1,1,1)^{\mathrm{T}}=(3,3,3)^{\mathrm{T}}$，14 分全拿！`
          }
        },
        [
          ['高效替代法', '若题目只让求 $\\boldsymbol{A}$ 而不让求正交阵 $\\boldsymbol{Q}$', '直接拼 $\\boldsymbol{P}=(\\boldsymbol{\\alpha}_1,\\boldsymbol{\\alpha}_2,\\boldsymbol{\\alpha}_3)$ 免单位化，算 $\\boldsymbol{A}=\\boldsymbol{P}\\boldsymbol{\\Lambda}\\boldsymbol{P}^{-1}$ 也可；但只要已经求出了 $\\boldsymbol{Q}$，用 $\\boldsymbol{A}=\\sum\\lambda_i\\boldsymbol{q}_i\\boldsymbol{q}_i^{\\mathrm{T}}$ 绝对最快！']
        ],
        [
          {
            q: '【20-21 A 卷 #7 真题】设 $\\boldsymbol{A}$ 是 3 阶实对称矩阵，$\\boldsymbol{\\xi}_1=(1,0,-1)^{\\mathrm{T}},\\ \\boldsymbol{\\xi}_2=(t,2,1)^{\\mathrm{T}}$ 分别是属于特征值 $0$ 和 $1$ 的特征向量，则 $t =$',
            opts: ['$-1$', '$0$', '$1$', '$2$'],
            ans: 2,
            exp: '实对称阵不同特征值的特征向量必正交：$\\langle\\boldsymbol{\\xi}_1,\\boldsymbol{\\xi}_2\\rangle=t+0-1=0\\implies t=1$！'
          },
          {
            q: '【22-23 A 卷六题(1)】已知三元二次型 $f=(1-a)x_1^2+(1-a)x_2^2+2x_3^2+2(1+a)x_1x_2$ 的秩为 $2$，则实数 $a =$',
            opts: ['$-1$', '$0$', '$1$', '$2$'],
            ans: 1,
            exp: '二次型矩阵 $\\boldsymbol{A}=\\begin{pmatrix}1-a&1+a&0\\\\1+a&1-a&0\\\\0&0&2\\end{pmatrix}$，秩为 2 $\\iff$ 左上 2 阶子块行列式 $(1-a)^2-(1+a)^2=-4a=0\\implies a=0$（此时非零行恰为 2）！'
          },
          {
            q: '【23-24 A 卷五题改编】已知 3 阶实对称矩阵 $\\boldsymbol{A}$ 的特征值为 $3, 1, -2$，则 $k\\boldsymbol{E}+\\boldsymbol{A}$ 为正定矩阵的充要条件是？',
            opts: ['$k > 3$', '$k > 2$', '$k > -2$', '$k < -3$'],
            ans: 1,
            exp: '$k\\boldsymbol{E}+\\boldsymbol{A}$ 的特征值为 $k+3,\\ k+1,\\ k-2$，全部大于零 $\\iff k > 2$（即 $k > -\\lambda_{\\min}$）！'
          }
        ]
      ),

      // ==================== 考7：二次型综合：配方、瑞利商最值、正定与迹反证 ====================
      L('te-7', '考7', '二次型综合：配方、瑞利商最值、正定与迹反证（4/4 套必考！）',
        '每套卷第六题（12%–13%）雷打不动考察二次型综合！近年命题正从单纯算正交变换升级为“$(\\boldsymbol{B}\\boldsymbol{x})^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}$ 球面最值 + $k\\boldsymbol{E}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$ 正定 + 迹反证能否正交变换”！',
        [
          '==期末第六题四大高频设问与秒杀公式==：',
          {
            table: {
              headers: ['高频设问类型', '核心数学原理与必背公式', '真题出处'],
              rows: [
                ['① ==Gram 型二次型矩阵==', '$f(\\boldsymbol{x})=(\\boldsymbol{B}\\boldsymbol{x})^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{x}^{\\mathrm{T}}(\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B})\\boldsymbol{x} = \\|\\boldsymbol{B}\\boldsymbol{x}\\|^2 \\ge 0$，故 ==$\\boldsymbol{A}=\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$ 必半正定==！', '24-25 六(1)'],
                ['② ==球面约束瑞利商最值==', '在球面 ==$\\|\\boldsymbol{x}\\|^2 = R^2$== 上，$f(\\boldsymbol{x})=\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{A}\\boldsymbol{x}$ 的最大值 $=R^2\\lambda_{\\max}$，==最小值 $=R^2\\lambda_{\\min}$==！（若 $\\boldsymbol{B}_{m\\times n}$ 有 $m<n$，必有非零解 $\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$，故 $\\lambda_{\\min}=0$，最小值秒得 ==$0$==！）', '24-25 六(2)'],
                ['③ ==$k\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{x}+f(\\boldsymbol{x})$ 正定条件==', '对应矩阵 $k\\boldsymbol{E}+\\boldsymbol{A}$ 的特征值为 $k+\\lambda_i$，正定 $\\iff$ ==$k > -\\lambda_{\\min}(\\boldsymbol{A})$==（对 $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$ 且 $\\mathrm{r}(\\boldsymbol{B})<n$ 时 $\\lambda_{\\min}=0\\implies k>0$！）', '23-24 五(4)、24-25 六(3)'],
                ['④ ==判断能否经正交变换化为某标准形==', '正交变换同时是==相似变换==！若目标标准形系数之和 $\\neq \\mathrm{tr}(\\boldsymbol{A})$，或乘积 $\\neq |\\boldsymbol{A}|$，==一句话直接证伪“不能”==！（若只问可逆线性变换，则只需核对正负惯性指数 $(p,q)$！）', '23-24 六(4)']
              ]
            }
          }
        ],
        {
          tag: '24-25 六题 12%',
          title: '$f(\\boldsymbol{x})=(\\boldsymbol{B}\\boldsymbol{x})^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}$ 的矩阵、球面最值与正定条件三连解',
          tip: '看到 $2\\times 3$ 矩阵 $\\boldsymbol{B}$ 构造的 $f(\\boldsymbol{x})=(\\boldsymbol{B}\\boldsymbol{x})^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}$：记住 ==$\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$ 必有非零解==，所以 $f\\ge 0$ 且一定能取到 $0$，无需硬算三次特征方程也能 10 秒锁定最小值 $0$ 与 $k>0$！',
          steps: [
            '**第 1 步（求二次型矩阵）**：将 $f(\\boldsymbol{x})=(\\boldsymbol{B}\\boldsymbol{x})^{\\mathrm{T}}\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{x}^{\\mathrm{T}}(\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B})\\boldsymbol{x}$ 展开，算出对称矩阵 $\\boldsymbol{A}=\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$。',
            '**第 2 步（求球面最小值）**：一方面 $f(\\boldsymbol{x})=\\|\\boldsymbol{B}\\boldsymbol{x}\\|^2\\ge 0$；另一方面因 $\\mathrm{r}(\\boldsymbol{B})=2<3$，求出 $\\boldsymbol{B}\\boldsymbol{x}=\\boldsymbol{0}$ 的一个非零解并缩放到 $\\|\\boldsymbol{x}\\|^2=3$，说明下界 $0$ 严格可取到！（也可算出 $\\boldsymbol{A}$ 的特征值 $3,2,0$ 用瑞利商 $3\\lambda_{\\min}=0$ 验证）。',
            '**第 3 步（求 $k$ 使 $g$ 正定）**：利用 $g(\\boldsymbol{x})=\\boldsymbol{x}^{\\mathrm{T}}(k\\boldsymbol{E}+\\boldsymbol{A})\\boldsymbol{x}$ 的特征值 $k+3,k+2,k$ 全大于零（或直接用定义法分 $k>0$ 与 $k\\le 0$ 讨论），立得 $k>0$！'
          ],
          example: {
            problem: String.raw`（24-25 秋 B 卷六题，12%）设 $\boldsymbol{B}=\begin{pmatrix}1 & -1 & 1 \\ 0 & 1 & 1\end{pmatrix}$，二次型 $f(\boldsymbol{x})=(\boldsymbol{B}\boldsymbol{x})^{\mathrm{T}}\boldsymbol{B}\boldsymbol{x}$。(1) 求 $f$ 的矩阵 $\boldsymbol{A}$；(2) 求 $x_1^2+x_2^2+x_3^2=3$ 时 $f$ 的最小值；(3) 实数 $k$ 满足何条件时 $g(\boldsymbol{x})=k\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}+(\boldsymbol{B}\boldsymbol{x})^{\mathrm{T}}\boldsymbol{B}\boldsymbol{x}$ 正定？`,
            derivation: [
              String.raw`**(1)** 直接算 $\boldsymbol{A}=\boldsymbol{B}^{\mathrm{T}}\boldsymbol{B}$：$$\boldsymbol{A}=\begin{pmatrix}1 & 0 \\ -1 & 1 \\ 1 & 1\end{pmatrix}\begin{pmatrix}1 & -1 & 1 \\ 0 & 1 & 1\end{pmatrix}=\begin{pmatrix}1 & -1 & 1 \\ -1 & 2 & 0 \\ 1 & 0 & 2\end{pmatrix}.$$`,
              String.raw`**(2)** 一方面，对任意 $\boldsymbol{x}\in\mathbb{R}^3$ 有 $f(\boldsymbol{x})=\|\boldsymbol{B}\boldsymbol{x}\|^2 \ge 0$；另一方面，解 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 得非零解 $\boldsymbol{x}_0=(-2,-1,1)^{\mathrm{T}}$（$\|\boldsymbol{x}_0\|^2=6$），令 $\boldsymbol{x}^*=\dfrac{1}{\sqrt{2}}(-2,-1,1)^{\mathrm{T}}$ 则满足 $x_1^2+x_2^2+x_3^2=3$ 且 $f(\boldsymbol{x}^*)=\|\boldsymbol{B}\boldsymbol{x}^*\|^2=0$！故所求**最小值为 $0$**！（另解：算 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=\lambda(\lambda-2)(\lambda-3)$，特征值为 $3,2,0$，由正交变换得 $f=3y_1^2+2y_2^2+0y_3^2\ge 0$，最小值为 $3\times 0=0$！）`,
              String.raw`**(3)** $g(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}(k\boldsymbol{E}+\boldsymbol{A})\boldsymbol{x}$，矩阵 $k\boldsymbol{E}+\boldsymbol{A}$ 的三个特征值为 $k+3,\ k+2,\ k$，故 $g$ 正定 $\iff$ 全特征值 $>0 \iff$ **$k > 0$**！（或用定义法：若 $k>0$，对任意 $\boldsymbol{x}\neq\boldsymbol{0}$ 有 $g(\boldsymbol{x})=k\|\boldsymbol{x}\|^2+\|\boldsymbol{B}\boldsymbol{x}\|^2>0$；若 $k\le 0$，取 $\boldsymbol{x}_0=(-2,-1,1)^{\mathrm{T}}\neq\boldsymbol{0}$ 使 $g(\boldsymbol{x}_0)=6k\le 0$ 不正定！）`
            ],
            verify: String.raw`验算特征值：$\mathrm{tr}(\boldsymbol{A})=1+2+2=5=3+2+0$，2 阶主子式之和 $=(2-1)+(2-1)+(4-0)=6=3\cdot 2+0$，$|\boldsymbol{A}|=0$，三问无懈可击！`
          }
        },
        [
          ['概念对比（24-25 #8）', '2 阶实对称矩阵 $|\\boldsymbol{A}|=|\\boldsymbol{B}|<0$，它们一定合同吗？一定相似吗？', '==一定合同，但未必相似！== 因为 2 阶实对称矩阵行列式 $\\lambda_1\\lambda_2<0$ 表明特征值必为==一正一负==（$p=1, q=1$），惯性指数完全相同故必合同；但具体特征值数值未必相等（如 $\\mathrm{diag}(1,-2)$ 与 $\\mathrm{diag}(2,-1)$），故未必相似！']
        ],
        [
          {
            q: '【23-24 A 卷六题(4) 真题】二次型 $f(x_1,x_2,x_3)=x_1^2+x_2^2+2x_1x_2-4x_1x_3$（其矩阵迹为 $2$），能否经==正交变换==化为标准形 $y_1^2-y_2^2+y_3^2$？',
            opts: ['能，因为正负惯性指数都是 $(2,1)$', '不能，因为正交变换保迹，而 $\\mathrm{tr}(\\boldsymbol{A})=2 \\neq 1-1+1=1$', '能，只需把配方矩阵单位化即可', '无法判断，必须先解出全部三个特征值'],
            ans: 1,
            exp: '正交变换是相似变换，必然保持矩阵的迹与行列式不变！原矩阵对角元之和 $\\mathrm{tr}(\\boldsymbol{A})=1+1+0=2$，而目标对角阵迹为 $1-1+1=1\\neq 2$，一句话直接否决！'
          },
          {
            q: '【20-21 A 卷 #8 真题】若二元二次型 $f(x_1,x_2)=x_1^2+2ax_1x_2+ax_2^2$ 可经可逆线性变换化为 $g(y_1,y_2)=y_1y_2$，则实数 $a$ 的取值范围是？',
            opts: ['$0 < a < 1$', '$a < 0$ 或 $a > 1$', '$a > 0$', '$a < 1$'],
            ans: 1,
            exp: '$g=y_1y_2$ 经平方差变换化为 $\\frac{1}{4}(z_1^2-z_2^2)$，正负惯性指数为 $(1,1)$，即 2 阶对称阵行列式 $<0$！故 $\\begin{vmatrix}1&a\\\\a&a\\end{vmatrix}=a-a^2=a(1-a)<0 \\implies a<0$ 或 $a>1$！'
          },
          {
            q: '【24-25 秋 B 卷 #8 真题改编】设 $\\boldsymbol{A},\\boldsymbol{B}$ 都是 2 阶实对称矩阵且 $|\\boldsymbol{A}|=|\\boldsymbol{B}|<0$，则下列结论中==错误==的是？',
            opts: ['$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 一定合同', '$\\boldsymbol{A}\\boldsymbol{B}$ 与 $\\boldsymbol{B}\\boldsymbol{A}$ 一定相似', '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 一定相似', '$\\boldsymbol{A},\\boldsymbol{B}$ 均为可逆矩阵且特征值一正一负'],
            ans: 2,
            exp: '行列式 $<0$ 锁定两矩阵可逆且均为一正一负特征值，故必合同；又因 $\\boldsymbol{A}$ 可逆，$\\boldsymbol{A}^{-1}(\\boldsymbol{A}\\boldsymbol{B})\\boldsymbol{A}=\\boldsymbol{B}\\boldsymbol{A}$ 故 $\\boldsymbol{A}\\boldsymbol{B}\\sim\\boldsymbol{B}\\boldsymbol{A}$；但特征值数值未必相等，故未必相似！'
          }
        ]
      ),

      // ==================== 考8：10% 期末压轴证明题五大必考套路 ====================
      L('te-8', '考8', '10% 期末压轴证明题五大必考套路（8 道真题精讲）',
        '四套期末真题最后一题均为 2 × 5 分证明题（共 8 道），全都可以归入下面五大固定证明套路，背熟模板即可稳拿压轴分！',
        [
          '==东南期末 8 道压轴证明题全景分类模板==：',
          {
            table: {
              headers: ['证明套路', '核心杀手锏', '对应真题（全部覆盖！）'],
              rows: [
                ['① ==凯莱定理 / 幂等反证==', '3 阶特征多项式 $\\lambda^3-\\mathrm{tr}(\\boldsymbol{A})\\lambda^2+k\\lambda-|\\boldsymbol{A}|=0$ 代入 $\\boldsymbol{A}$；幂等阵若可逆左乘 $\\boldsymbol{A}^{-1}$ 立刻推出 $\\boldsymbol{A}=\\boldsymbol{E}$ 矛盾！', '20-21 七.1、24-25 七.2'],
                ['② ==分块初等变换打洞法==', '把待证矩阵塞进分块阵 $\\begin{pmatrix}\\boldsymbol{E}&\\boldsymbol{A}\\\\\\boldsymbol{B}&\\boldsymbol{E}\\end{pmatrix}$ 左右乘分块三角可逆阵（严格保秩！）', '20-21 七.2、23-24 七.2'],
                ['③ ==解空间维数 $n-r$ 法==', '要证两齐次同解或向量相关，先看解包含关系，再比维数 $n-\\mathrm{r}(\\cdot)$（两空间维数相等 + 包含 $\\implies$ 严格相等！）', '22-23 七.1、23-24 七.1'],
                ['④ ==线性表示保列空间秩==', '要证 $\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{A}\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{A})$：右块 $\\boldsymbol{A}\\boldsymbol{B}$ 每列均为 $\\boldsymbol{A}$ 的列组合，作分块列变换 $\\begin{pmatrix}\\boldsymbol{E}&-\\boldsymbol{B}\\\\\\boldsymbol{O}&\\boldsymbol{E}\\end{pmatrix}$ 秒消！', '24-25 七.1'],
                ['⑤ ==二次型定义法证正定==', '证 $\\boldsymbol{M}$ 正定：先证对称 $\\boldsymbol{M}^{\\mathrm{T}}=\\boldsymbol{M}$，再把 $\\boldsymbol{x}^{\\mathrm{T}}\\boldsymbol{M}\\boldsymbol{x}$ 凑成平方和 $\\|\\boldsymbol{A}\\boldsymbol{x}\\|^2+\\|\\boldsymbol{B}\\boldsymbol{x}\\|^2$，用列满秩推 $>0$！', '22-23 七.2']
              ]
            }
          }
        ],
        {
          tag: '高频压轴证明 3 联',
          title: '23-24 & 24-25 最新三道满分证明题标准书写范例',
          tip: '证明题每道仅 5 分，阅卷按关键步踩点给分！千万不要长篇大论，==每个结论写清 3–4 行硬核等式==，干净利落拿满分！',
          steps: [
            '**分块打洞模板（证 $\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{A}\\boldsymbol{B})=\\mathrm{r}(\\boldsymbol{E}-\\boldsymbol{B}\\boldsymbol{A})$）**：从中心矩阵 $\\begin{pmatrix}\\boldsymbol{E}&\\boldsymbol{A}\\\\\\boldsymbol{B}&\\boldsymbol{E}\\end{pmatrix}$ 出发，左、右分别打洞消去 $\\boldsymbol{A},\\boldsymbol{B}$，两端都得 $n+\\mathrm{r}(\\cdot)$！',
            '**哈密顿-凯莱模板（证 $\\boldsymbol{A}^{-1}=\\boldsymbol{A}^2+k\\boldsymbol{E}$）**：直接写出 3 阶特征多项式 $c(\\lambda)=\\lambda^3-\\mathrm{tr}(\\boldsymbol{A})\\lambda^2+k\\lambda-|\\boldsymbol{A}|$，代入条件后令 $c(\\boldsymbol{A})=\\boldsymbol{O}$ 移项即证！',
            '**拼块保秩模板（证 $\\mathrm{r}(3\\boldsymbol{A}^{\\mathrm{T}})=\\mathrm{r}(\\boldsymbol{A},\\boldsymbol{A}\\boldsymbol{B})$）**：先用 $\\mathrm{r}(3\\boldsymbol{A}^{\\mathrm{T}})=\\mathrm{r}(\\boldsymbol{A}^{\\mathrm{T}})=\\mathrm{r}(\\boldsymbol{A})$，再右乘可逆分块阵 $\\begin{pmatrix}\\boldsymbol{E}&-\\boldsymbol{B}\\\\\\boldsymbol{O}&\\boldsymbol{E}\\end{pmatrix}$ 得 $(\\boldsymbol{A},\\boldsymbol{O})$！'
          ],
          example: {
            problem: String.raw`【真题压轴三连】①（23-24 七.2）设 $\boldsymbol{A},\boldsymbol{B}$ 为 $n$ 阶方阵，证 $\mathrm{r}(\boldsymbol{E}-\boldsymbol{A}\boldsymbol{B})=\mathrm{r}(\boldsymbol{E}-\boldsymbol{B}\boldsymbol{A})$；②（24-25 七.2）设 3 阶方阵 $\mathrm{tr}(\boldsymbol{A})=0,\ |\boldsymbol{A}|=1$，证存在数 $k$ 使 $\boldsymbol{A}^{-1}=\boldsymbol{A}^2+k\boldsymbol{E}$；③（24-25 七.1）证 $\mathrm{r}(3\boldsymbol{A}^{\mathrm{T}})=\mathrm{r}(\boldsymbol{A},\boldsymbol{A}\boldsymbol{B})$。`,
            derivation: [
              String.raw`**①（分块打洞法）**：构造中心分块阵 $\begin{pmatrix}\boldsymbol{E}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{E}\end{pmatrix}$，注意下述分块三角阵行列式全为 $1$（均可逆，乘之保秩）：$$\begin{pmatrix}\boldsymbol{E}&-\boldsymbol{A}\\\boldsymbol{O}&\boldsymbol{E}\end{pmatrix}\begin{pmatrix}\boldsymbol{E}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{E}\end{pmatrix}\begin{pmatrix}\boldsymbol{E}&\boldsymbol{O}\\-\boldsymbol{B}&\boldsymbol{E}\end{pmatrix}=\begin{pmatrix}\boldsymbol{E}-\boldsymbol{A}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}\end{pmatrix},$$ $$\begin{pmatrix}\boldsymbol{E}&\boldsymbol{O}\\-\boldsymbol{B}&\boldsymbol{E}\end{pmatrix}\begin{pmatrix}\boldsymbol{E}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{E}\end{pmatrix}\begin{pmatrix}\boldsymbol{E}&-\boldsymbol{A}\\\boldsymbol{O}&\boldsymbol{E}\end{pmatrix}=\begin{pmatrix}\boldsymbol{E}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}-\boldsymbol{B}\boldsymbol{A}\end{pmatrix}.$$ 两边取秩得 $n+\mathrm{r}(\boldsymbol{E}-\boldsymbol{A}\boldsymbol{B}) = \mathrm{r}\begin{pmatrix}\boldsymbol{E}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{E}\end{pmatrix} = n+\mathrm{r}(\boldsymbol{E}-\boldsymbol{B}\boldsymbol{A})$，消去 $n$ 即证！`,
              String.raw`**②（哈密顿-凯莱定理）**：3 阶方阵 $\boldsymbol{A}$ 的特征多项式为 $$c(\lambda)=|\lambda\boldsymbol{E}-\boldsymbol{A}|=\lambda^3 - \mathrm{tr}(\boldsymbol{A})\lambda^2 + k\lambda - |\boldsymbol{A}|$$（其中 $k$ 为 $\boldsymbol{A}$ 的全部 2 阶主子式之和）。代入 $\mathrm{tr}(\boldsymbol{A})=0$ 与 $|\boldsymbol{A}|=1$，得 $c(\lambda)=\lambda^3+k\lambda-1$。由哈密顿-凯莱定理有 $\boldsymbol{A}^3+k\boldsymbol{A}-\boldsymbol{E}=\boldsymbol{O}$，即 $\boldsymbol{A}(\boldsymbol{A}^2+k\boldsymbol{E})=\boldsymbol{E}$。因 $|\boldsymbol{A}|=1\neq 0$ 故 $\boldsymbol{A}$ 可逆，两边左乘 $\boldsymbol{A}^{-1}$ 即得 $\boldsymbol{A}^{-1}=\boldsymbol{A}^2+k\boldsymbol{E}$！`,
              String.raw`**③（可逆分块列变换）**：由 $3\neq 0$ 与转置保秩得 $\mathrm{r}(3\boldsymbol{A}^{\mathrm{T}})=\mathrm{r}(\boldsymbol{A}^{\mathrm{T}})=\mathrm{r}(\boldsymbol{A})$；又因分块矩阵 $\begin{pmatrix}\boldsymbol{E}&-\boldsymbol{B}\\\boldsymbol{O}&\boldsymbol{E}\end{pmatrix}$ 可逆，故 $$\mathrm{r}(\boldsymbol{A},\boldsymbol{A}\boldsymbol{B}) = \mathrm{r}\!\left((\boldsymbol{A},\boldsymbol{A}\boldsymbol{B})\begin{pmatrix}\boldsymbol{E}&-\boldsymbol{B}\\\boldsymbol{O}&\boldsymbol{E}\end{pmatrix}\right) = \mathrm{r}(\boldsymbol{A},\boldsymbol{O}) = \mathrm{r}(\boldsymbol{A}) = \mathrm{r}(3\boldsymbol{A}^{\mathrm{T}})!$$`
            ],
            verify: String.raw`每道证明均仅 3–4 行，零废话、逻辑严丝合缝，是期末 10 分证明题的教科书级标准答卷！`
          }
        },
        [
          ['常见丢分点（22-23 七.2）', '证 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$ 正定时，忘记先写“对称性”！', '正定矩阵定义第一条就是==实对称==！必须先写明 $(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B})^{\\mathrm{T}}=\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$，再由 $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{A}$ 可逆推 $\\mathrm{r}(\\boldsymbol{A})=n$（列满秩），从而对任意 $\\boldsymbol{x}\\neq\\boldsymbol{0}$ 有 $\\|\\boldsymbol{A}\\boldsymbol{x}\\|^2>0$，故 $\\boldsymbol{x}^{\\mathrm{T}}(\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B})\\boldsymbol{x}=\\|\\boldsymbol{A}\\boldsymbol{x}\\|^2+\\|\\boldsymbol{B}\\boldsymbol{x}\\|^2>0$！']
        ],
        [
          {
            q: '【20-21 七.1 真题】设方阵 $\\boldsymbol{A}$ 满足 $\\boldsymbol{A}^2=\\boldsymbol{A}$ 且 $\\boldsymbol{A}\\neq\\boldsymbol{E}$，用反证法证明 $|\\boldsymbol{A}|=0$ 的最简一步是？',
            opts: [
              '假设 $|\\boldsymbol{A}|\\neq 0$，则 $\\boldsymbol{A}$ 可逆，对 $\\boldsymbol{A}^2=\\boldsymbol{A}$ 两边左乘 $\\boldsymbol{A}^{-1}$ 立得 $\\boldsymbol{A}=\\boldsymbol{E}$，矛盾！',
              '直接算 $\\mathrm{tr}(\\boldsymbol{A})=0$',
              '说明 $\\boldsymbol{A}$ 是正交矩阵',
              '用配方法化对角阵'
            ],
            ans: 0,
            exp: '两行满分证明：若 $|\\boldsymbol{A}|\\neq 0$ 则 $\\boldsymbol{A}^{-1}$ 存在，由 $\\boldsymbol{A}^{-1}\\boldsymbol{A}^2=\\boldsymbol{A}^{-1}\\boldsymbol{A}$ 立刻得出 $\\boldsymbol{A}=\\boldsymbol{E}$，与题设 $\\boldsymbol{A}\\neq\\boldsymbol{E}$ 矛盾，故 $|\\boldsymbol{A}|=0$！'
          },
          {
            q: '【23-24 七.1 真题】设 $\\boldsymbol{A}$ 为 $m\\times n$ 矩阵，$\\boldsymbol{B}$ 为 $s\\times m$ 矩阵，则齐次方程组 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 与 $\\boldsymbol{B}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 同解的充要条件是？',
            opts: ['$\\boldsymbol{B}$ 可逆', '$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{B}\\boldsymbol{A})$', '$\\mathrm{r}(\\boldsymbol{A}) = \\mathrm{r}(\\boldsymbol{B})$', '$\\boldsymbol{B}$ 行满秩'],
            ans: 1,
            exp: '$\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解天然都是 $\\boldsymbol{B}\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 的解（解空间满足包含关系），因此两解空间相等 $\\iff$ 维数相等 $n-\\mathrm{r}(\\boldsymbol{A})=n-\\mathrm{r}(\\boldsymbol{B}\\boldsymbol{A}) \\iff \\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B}\\boldsymbol{A})$！'
          },
          {
            q: '【22-23 七.2 真题】设 $\\boldsymbol{A},\\boldsymbol{B}$ 均为 $m\\times n$ 实矩阵，且 $\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{A}$ 可逆，则以下关键中间结论成立的是？',
            opts: ['$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 均为列满秩（$\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})=n$），故 $\\boldsymbol{A}^{\\mathrm{T}}\\boldsymbol{A}+\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{B}$ 正定', '$\\boldsymbol{A}$ 与 $\\boldsymbol{B}$ 必为方阵', '$\\boldsymbol{A}+\\boldsymbol{B}$ 必可逆', '$\\mathrm{r}(\\boldsymbol{A})=m$'],
            ans: 0,
            exp: '因 $n=\\mathrm{r}(\\boldsymbol{B}^{\\mathrm{T}}\\boldsymbol{A})\\le\\min\\{\\mathrm{r}(\\boldsymbol{A}),\\mathrm{r}(\\boldsymbol{B})\\}\\le n$，立刻锁定 $\\mathrm{r}(\\boldsymbol{A})=\\mathrm{r}(\\boldsymbol{B})=n$，故 $\\boldsymbol{A}\\boldsymbol{x}=\\boldsymbol{0}$ 仅有零解，从而对 $\\boldsymbol{x}\\neq\\boldsymbol{0}$ 有 $\\|\\boldsymbol{A}\\boldsymbol{x}\\|^2+\\|\\boldsymbol{B}\\boldsymbol{x}\\|^2>0$！'
          }
        ],
        [
          {
            tag: '20-21 七.2 难题',
            title: '2 阶分块阵 $\\mathrm{r}\\begin{pmatrix}\\boldsymbol{A}&\\boldsymbol{B}\\\\\\boldsymbol{C}&\\boldsymbol{D}\\end{pmatrix}=2 \\implies |\\boldsymbol{A}||\\boldsymbol{D}|-|\\boldsymbol{B}||\\boldsymbol{C}|=0$ 满分分类证明',
            tip: '遇到分块矩阵的行列式恒等式，按“左上角块 $\\boldsymbol{A}$ 是否可逆”分类，可逆时直接做舒尔补（分块打洞）秒出 $\\boldsymbol{D}=\\boldsymbol{C}\\boldsymbol{A}^{-1}\\boldsymbol{B}$！',
            steps: [
              '**情形 ①（$|\\boldsymbol{A}|\\neq 0$，即 $\\boldsymbol{A}$ 可逆）**：左乘可逆分块阵 $\\begin{pmatrix}\\boldsymbol{E}&\\boldsymbol{O}\\\\-\\boldsymbol{C}\\boldsymbol{A}^{-1}&\\boldsymbol{E}\\end{pmatrix}$ 把左下角消成 $\\boldsymbol{O}$，利用秩 $=2=\\mathrm{r}(\\boldsymbol{A})$ 推出舒尔补 $\\boldsymbol{D}-\\boldsymbol{C}\\boldsymbol{A}^{-1}\\boldsymbol{B}=\\boldsymbol{O}$，两边取行列式即证！',
              '**情形 ②（$|\\boldsymbol{A}|=0$）**：若 $|\\boldsymbol{B}|=0$ 或 $|\\boldsymbol{C}|=0$ 结论显然成立；若 $|\\boldsymbol{B}|\\neq 0$，则由 $\\boldsymbol{B}$ 可逆打洞得 $\\boldsymbol{C}=\\boldsymbol{D}\\boldsymbol{B}^{-1}\\boldsymbol{A}$，取行列式立得 $|\\boldsymbol{C}|=0$，故必有 $|\\boldsymbol{A}||\\boldsymbol{D}|-|\\boldsymbol{B}||\\boldsymbol{C}|=0$！'
            ],
            example: {
              problem: String.raw`（20-21 A 卷七.2，5%）设 $\boldsymbol{A},\boldsymbol{B},\boldsymbol{C},\boldsymbol{D}$ 均为 2 阶方阵，且 $\mathrm{r}\begin{pmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{D}\end{pmatrix}=2$，证明 $\begin{vmatrix}|\boldsymbol{A}| & |\boldsymbol{B}| \\ |\boldsymbol{C}| & |\boldsymbol{D}|\end{vmatrix}=0$。`,
              derivation: [
                String.raw`待证即 $|\boldsymbol{A}||\boldsymbol{D}|-|\boldsymbol{B}||\boldsymbol{C}|=0$。`,
                String.raw`**情况①（$|\boldsymbol{A}|\neq 0$）**：$\boldsymbol{A}$ 可逆，左乘可逆分块阵打洞：$$\begin{pmatrix}\boldsymbol{E}&\boldsymbol{O}\\-\boldsymbol{C}\boldsymbol{A}^{-1}&\boldsymbol{E}\end{pmatrix}\begin{pmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{D}\end{pmatrix}=\begin{pmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{O}&\boldsymbol{D}-\boldsymbol{C}\boldsymbol{A}^{-1}\boldsymbol{B}\end{pmatrix}.$$ 因整体秩为 $2=\mathrm{r}(\boldsymbol{A})$，故右下块必为零矩阵：$\boldsymbol{D}=\boldsymbol{C}\boldsymbol{A}^{-1}\boldsymbol{B}$，两边取行列式得 $|\boldsymbol{D}|=|\boldsymbol{C}||\boldsymbol{A}|^{-1}|\boldsymbol{B}|\implies |\boldsymbol{A}||\boldsymbol{D}|-|\boldsymbol{B}||\boldsymbol{C}|=0$！`,
                String.raw`**情况②（$|\boldsymbol{A}|=0$）**：只需证 $|\boldsymbol{B}||\boldsymbol{C}|=0$。若 $|\boldsymbol{B}|=0$ 已成立；若 $|\boldsymbol{B}|\neq 0$（$\boldsymbol{B}$ 可逆），类似作分块行变换消去 $\boldsymbol{D}$ 得 $\begin{pmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{C}-\boldsymbol{D}\boldsymbol{B}^{-1}\boldsymbol{A}&\boldsymbol{O}\end{pmatrix}$，由秩为 $2=\mathrm{r}(\boldsymbol{B})$ 得 $\boldsymbol{C}=\boldsymbol{D}\boldsymbol{B}^{-1}\boldsymbol{A}$，取行列式得 $|\boldsymbol{C}|=|\boldsymbol{D}||\boldsymbol{B}|^{-1}|\boldsymbol{A}|=0$！综上恒有 $|\boldsymbol{A}||\boldsymbol{D}|-|\boldsymbol{B}||\boldsymbol{C}|=0$！`
              ],
              verify: String.raw`两步分类覆盖一切可能，完全不依赖任何额外假设！`
            }
          }
        ]
      )
    ]
  });
})();
