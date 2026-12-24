# 高一三角函数压轴大题集（共 10 题）

> **使用提示：** 本套题库涵盖高一三角函数全部核心考点，难度由浅入深递增，题型完全不重复。文中<span style="color: red; font-weight: bold;">红色加粗部分</span>为每道题的**关键破题步骤、核心技巧或易错提示**。

---

### 第 1 题：同角三角函数与诱导公式的综合求值（基础压轴）
**考查重点：** 象限角符号判定、诱导公式、弦切互化（齐次式技巧）

**题目：**
已知 $\alpha$ 为第二象限角，且 $\sin\left(\frac{\pi}{2} + \alpha\right) = -\frac{3}{5}$。
1. 求 $\tan \alpha$ 的值；
2. 求 $\dfrac{\sin(\pi - \alpha) + \cos(\pi + \alpha)}{\sin\left(\frac{3\pi}{2} + \alpha\right) - \sin(2\pi - \alpha)}$ 及 $\sin^2 \alpha - 2\sin\alpha\cos\alpha$ 的值。

**详细解答：**
1. 由诱导公式 $\sin\left(\frac{\pi}{2} + \alpha\right) = \cos\alpha$，得 $\cos\alpha = -\frac{3}{5}$。
   <span style="color: red; font-weight: bold;">【关键步骤】因为 $\alpha$ 为第二象限角，所以 $\sin\alpha > 0$（求平方根前必须先定象限符号）。</span>
   由 $\sin^2\alpha + \cos^2\alpha = 1$ 得：
   $$\sin\alpha = \sqrt{1 - \cos^2\alpha} = \sqrt{1 - \left(-\frac{3}{5}\right)^2} = \frac{4}{5}$$
   因此 $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = -\dfrac{4}{3}$。

2. 先用诱导公式化简分式：
   $$\text{原式} = \frac{\sin\alpha - \cos\alpha}{-\cos\alpha + \sin\alpha} = 1$$
   （或分子分母同除以 $\cos\alpha$ 得 $\dfrac{\tan\alpha - 1}{-1 + \tan\alpha} = 1$）。
   <span style="color: red; font-weight: bold;">【关键步骤】对于齐次式 $\sin^2\alpha - 2\sin\alpha\cos\alpha$，将分母看作 $1 = \sin^2\alpha + \cos^2\alpha$，再分子分母同除以 $\cos^2\alpha$ 实现“弦化切”：</span>
   $$\sin^2\alpha - 2\sin\alpha\cos\alpha = \frac{\sin^2\alpha - 2\sin\alpha\cos\alpha}{\sin^2\alpha + \cos^2\alpha} = \frac{\tan^2\alpha - 2\tan\alpha}{\tan^2\alpha + 1}$$
   代入 $\tan\alpha = -\frac{4}{3}$：
   $$\text{原式} = \frac{\frac{16}{9} - 2\left(-\frac{4}{3}\right)}{\frac{16}{9} + 1} = \frac{\frac{40}{9}}{\frac{25}{9}} = \frac{8}{5}$$

---

### 第 2 题：三角恒等变换与“拆角/凑角”求值（中档压轴）
**考查重点：** 两角和差公式、已知三角函数值求角（严格卡范围）

**题目：**
已知 $\alpha, \beta \in \left(0, \frac{\pi}{2}\right)$，且 $\sin\alpha = \frac{\sqrt{5}}{5}$，$\cos(\alpha + \beta) = -\frac{\sqrt{10}}{10}$。
1. 求 $\sin(\alpha + \beta)$ 与 $\cos\beta$ 的值；
2. 说明“已知三角函数值求角”中的凑角与范围限制方法。

**详细解答：**
1. 因为 $\alpha, \beta \in \left(0, \frac{\pi}{2}\right)$，所以 $\alpha + \beta \in (0, \pi)$。
   由 $\cos(\alpha + \beta) = -\frac{\sqrt{10}}{10} < 0$，可知 $\alpha + \beta \in \left(\frac{\pi}{2}, \pi\right)$，因此 $\sin(\alpha + \beta) > 0$。
   $$\sin(\alpha + \beta) = \sqrt{1 - \left(-\frac{\sqrt{10}}{10}\right)^2} = \frac{3\sqrt{10}}{10}$$
   同理，由 $\alpha \in \left(0, \frac{\pi}{2}\right)$ 且 $\sin\alpha = \frac{\sqrt{5}}{5}$，得 $\cos\alpha = \frac{2\sqrt{5}}{5}$。
   <span style="color: red; font-weight: bold;">【关键步骤】利用“凑角”技巧 $\beta = (\alpha + \beta) - \alpha$，将未知角转化为已知角之和差：</span>
   $$\begin{aligned}
   \cos\beta &= \cos[(\alpha + \beta) - \alpha] \\
   &= \cos(\alpha + \beta)\cos\alpha + \sin(\alpha + \beta)\sin\alpha \\
   &= \left(-\frac{\sqrt{10}}{10}\right)\cdot\frac{2\sqrt{5}}{5} + \frac{3\sqrt{10}}{10}\cdot\frac{\sqrt{5}}{5} = \frac{\sqrt{2}}{10}
   \end{aligned}$$

2. <span style="color: red; font-weight: bold;">【易错提示】求角题必须“先定范围，再选函数”：</span>
   利用 $\alpha + 2\beta = (\alpha + \beta) + \beta$ 算出对应三角函数值后，需根据 $\alpha, \beta$ 的范围精确缩小目标角区间（保证目标函数在该区间内单调），才能锁定唯一角度。例如若 $\tan\alpha = \frac{1}{2}, \tan(\alpha+\beta) = -3$，则 $\tan\beta = \frac{-3 - \frac{1}{2}}{1 + (-3)\frac{1}{2}} = 7$，进而：
   $$\tan(\alpha + 2\beta) = \tan[(\alpha+\beta)+\beta] = \frac{-3 + 7}{1 - (-3)(7)} = \frac{2}{11}$$

---

### 第 3 题：二倍角降幂与辅助角公式化简（典型解答题）
**考查重点：** 降幂扩角公式、辅助角公式、单调区间与对称性

**题目：**
已知函数 $f(x) = 2\sqrt{3}\sin x \cos x + 2\cos^2 x - 1$。
1. 求函数 $f(x)$ 的最小正周期及单调递增区间；
2. 求函数 $f(x)$ 图象的对称轴方程与对称中心坐标；
3. 若 $x \in \left[0, \frac{\pi}{2}\right]$，求 $f(x)$ 的最大值与最小值及对应的 $x$ 值。

**详细解答：**
1. <span style="color: red; font-weight: bold;">【关键步骤】先降幂扩角，再用辅助角公式化为 $A\sin(\omega x + \varphi)$ 的标准形式：</span>
   $$f(x) = \sqrt{3}\sin 2x + \cos 2x = 2\sin\left(2x + \frac{\pi}{6}\right)$$
   * 最小正周期：$T = \dfrac{2\pi}{2} = \pi$。
   * 单调递增区间：令 $2k\pi - \frac{\pi}{2} \le 2x + \frac{\pi}{6} \le 2k\pi + \frac{\pi}{2}\ (k \in \mathbb{Z})$，
     解得 $k\pi - \frac{\pi}{3} \le x \le k\pi + \frac{\pi}{6}\ (k \in \mathbb{Z})$。
     故单调递增区间为 $\left[k\pi - \frac{\pi}{3},\ k\pi + \frac{\pi}{6}\right]\ (k \in \mathbb{Z})$。

2. * 对称轴：令 $2x + \frac{\pi}{6} = k\pi + \frac{\pi}{2}\ (k \in \mathbb{Z})$，得 $x = \frac{k\pi}{2} + \frac{\pi}{6}\ (k \in \mathbb{Z})$。
   * 对称中心：令 $2x + \frac{\pi}{6} = k\pi\ (k \in \mathbb{Z})$，得 $x = \frac{k\pi}{2} - \frac{\pi}{12}\ (k \in \mathbb{Z})$，
     <span style="color: red; font-weight: bold;">【易错提示】对称中心必须写成点坐标形式：</span> $\left(\frac{k\pi}{2} - \frac{\pi}{12},\ 0\right)\ (k \in \mathbb{Z})$。

3. <span style="color: red; font-weight: bold;">【关键步骤】整体代换求相位的范围：</span>当 $x \in \left[0, \frac{\pi}{2}\right]$ 时，$2x + \frac{\pi}{6} \in \left[\frac{\pi}{6}, \frac{7\pi}{6}\right]$。
   * 当 $2x + \frac{\pi}{6} = \frac{\pi}{2}$，即 $x = \frac{\pi}{6}$ 时，$\sin\left(2x + \frac{\pi}{6}\right) = 1$，$f(x)_{\max} = 2$。
   * 当 $2x + \frac{\pi}{6} = \frac{7\pi}{6}$，即 $x = \frac{\pi}{2}$ 时，$\sin\left(2x + \frac{\pi}{6}\right) = -\frac{1}{2}$，$f(x)_{\min} = -1$。

---

### 第 4 题：由图象特征反求解析式与图象变换（数形结合）
**考查重点：** $f(x) = A\sin(\omega x + \varphi)$ 的参数确定、平移与伸缩变换

**题目：**
已知函数 $f(x) = A\sin(\omega x + \varphi)$（$A > 0, \omega > 0, |\varphi| < \frac{\pi}{2}$）的图象经过最高点 $M\left(\frac{\pi}{12}, 2\right)$，且与该最高点相邻的对称中心为 $N\left(\frac{\pi}{3}, 0\right)$。
1. 求函数 $f(x)$ 的解析式；
2. 将 $f(x)$ 的图象先向右平移 $\frac{\pi}{6}$ 个单位长度，再将所有点的横坐标伸长为原来的 $2$ 倍（纵坐标不变），得到函数 $g(x)$ 的图象。判断 $g(x)$ 是否为奇函数并说明理由，再求出 $g(x)$ 在 $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ 上的值域。

**详细解答：**
1. 由最高点 $M\left(\frac{\pi}{12}, 2\right)$ 知 $A = 2$。
   <span style="color: red; font-weight: bold;">【关键步骤】最高点与相邻对称中心的水平距离为四分之一周期：</span>
   $$\frac{T}{4} = \frac{\pi}{3} - \frac{\pi}{12} = \frac{\pi}{4} \implies T = \pi \implies \omega = \frac{2\pi}{\pi} = 2$$
   将点 $M\left(\frac{\pi}{12}, 2\right)$ 代入 $f(x) = 2\sin(2x + \varphi)$：
   $$\sin\left(\frac{\pi}{6} + \varphi\right) = 1 \implies \frac{\pi}{6} + \varphi = 2k\pi + \frac{\pi}{2}\ (k \in \mathbb{Z}) \implies \varphi = 2k\pi + \frac{\pi}{3}$$
   因为 $|\varphi| < \frac{\pi}{2}$，所以 $\varphi = \frac{\pi}{3}$。故 $f(x) = 2\sin\left(2x + \frac{\pi}{3}\right)$。

2. <span style="color: red; font-weight: bold;">【关键步骤】所有图象变换均只针对自变量 $x$ 本身操作（左加右减，伸长除系数）：</span>
   * 向右平移 $\frac{\pi}{6}$ 个单位：$y = 2\sin\left[2\left(x - \frac{\pi}{6}\right) + \frac{\pi}{3}\right] = 2\sin 2x$；
   * 横坐标伸长为原来的 $2$ 倍（即 $x$ 换为 $\frac{x}{2}$）：$g(x) = 2\sin x$。
   **奇偶性判断：** 定义域为 $\mathbb{R}$ 关于原点对称，且 $g(-x) = 2\sin(-x) = -2\sin x = -g(x)$，所以 $g(x)$ **是奇函数**。
   **值域：** 当 $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ 时，$\sin x \in [-1, 1]$，故 $g(x)$ 的值域为 $[-2, 2]$。

---

### 第 5 题：含参 $\omega$ 的单调性与极值点个数问题（高一高频拉分题）
**考查重点：** 整体代换、不等式组求解参数 $\omega$ 的取值范围

**题目：**
已知函数 $f(x) = \sin\left(\omega x + \frac{\pi}{3}\right)$（$\omega > 0$）。
1. 若 $f(x)$ 在区间 $\left[0, \frac{\pi}{3}\right]$ 上单调递增，求 $\omega$ 的取值范围；
2. 若 $f(x)$ 在区间 $(0, \pi)$ 上恰有 $2$ 个最大值点，求 $\omega$ 的取值范围。

**详细解答：**
1. 当 $x \in \left[0, \frac{\pi}{3}\right]$ 时，令 $t = \omega x + \frac{\pi}{3}$，则 $t \in \left[\frac{\pi}{3}, \frac{\omega\pi}{3} + \frac{\pi}{3}\right]$。
   <span style="color: red; font-weight: bold;">【关键步骤】区间单调性问题转化为“整体相位区间是标准单调区间的子集”：</span>
   因为 $\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$，所以必有：
   $$\frac{\omega\pi}{3} + \frac{\pi}{3} \le \frac{\pi}{2} \implies \frac{\omega}{3} \le \frac{1}{6} \implies \omega \le \frac{1}{2}$$
   结合 $\omega > 0$，得 $\omega \in \left(0, \frac{1}{2}\right]$。

2. 当 $x \in (0, \pi)$ 时，$t = \omega x + \frac{\pi}{3} \in \left(\frac{\pi}{3}, \omega\pi + \frac{\pi}{3}\right)$。
   函数 $y = \sin t$ 的最大值点为 $t = \frac{\pi}{2} + 2k\pi\ (k \in \mathbb{Z})$，大于 $\frac{\pi}{3}$ 的最大值点依次为：
   $$t_1 = \frac{\pi}{2},\quad t_2 = \frac{5\pi}{2},\quad t_3 = \frac{9\pi}{2},\ \dots$$
   <span style="color: red; font-weight: bold;">【易错提示】严格区分开闭区间端点！在开区间内恰有 2 个最大值点，意味着右端点必须“大于第 2 个，且小于等于第 3 个”：</span>
   $$\frac{5\pi}{2} < \omega\pi + \frac{\pi}{3} \le \frac{9\pi}{2}$$
   两边同除以 $\pi$ 并减去 $\frac{1}{3}$，得 $\frac{13}{6} < \omega \le \frac{25}{6}$。
   故 $\omega$ 的取值范围是 $\left(\frac{13}{6}, \frac{25}{6}\right]$。

---

### 第 6 题：换元法求三角函数的值域与最值（含二次函数分类讨论）
**考查重点：** 换元 $t = \sin x \pm \cos x$、二次函数在闭区间上的最值

**题目：**
已知函数 $f(x) = \sin x + \cos x + 2\sin x\cos x - a$（$a \in \mathbb{R}$）。
1. 求函数 $f(x)$ 的最大值与最小值（用 $a$ 表示）；
2. 若对任意 $x \in \left[0, \frac{\pi}{2}\right]$，不等式 $f(x) \ge 0$ 恒成立，求实数 $a$ 的取值范围。

**详细解答：**
1. <span style="color: red; font-weight: bold;">【关键步骤】设 $t = \sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$，务必写出新元范围 $t \in [-\sqrt{2}, \sqrt{2}]$，并利用平方关系 $2\sin x\cos x = t^2 - 1$ 换元：</span>
   $$g(t) = t^2 + t - 1 - a = \left(t + \frac{1}{2}\right)^2 - \frac{5}{4} - a,\quad t \in [-\sqrt{2}, \sqrt{2}]$$
   对称轴为 $t = -\frac{1}{2} \in [-\sqrt{2}, \sqrt{2}]$。
   * 当 $t = -\frac{1}{2}$ 时，取得最小值：$f(x)_{\min} = -\frac{5}{4} - a$；
   * 比较端点值，$t = \sqrt{2}$ 离对称轴更远，取得最大值：$f(x)_{\max} = 1 + \sqrt{2} - a$。

2. 当 $x \in \left[0, \frac{\pi}{2}\right]$ 时，$x + \frac{\pi}{4} \in \left[\frac{\pi}{4}, \frac{3\pi}{4}\right]$，所以 $t = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right) \in [1, \sqrt{2}]$。
   <span style="color: red; font-weight: bold;">【关键步骤】参变分离，将恒成立转化为求函数最小值：</span>
   不等式 $f(x) \ge 0$ 恒成立等价于 $a \le t^2 + t - 1$ 在 $t \in [1, \sqrt{2}]$ 上恒成立。
   因为 $h(t) = t^2 + t - 1$ 在 $[1, \sqrt{2}]$ 上单调递增，所以 $h(t)_{\min} = h(1) = 1$。
   因此实数 $a$ 的取值范围为 $(-\infty, 1]$。

---

### 第 7 题：正弦定理与余弦定理的边角互化（解三角形基础压轴）
**考查重点：** 边角互化、面积公式、锐角三角形的隐含条件

**题目：**
在 $\triangle ABC$ 中，内角 $A, B, C$ 的对边分别为 $a, b, c$，满足 $2a\cos C = 2b - c$。
1. 求角 $A$ 的大小；
2. 若 $a = 2\sqrt{3}$，且 $\triangle ABC$ 为锐角三角形，求 $\triangle ABC$ 面积的取值范围。

**详细解答：**
1. <span style="color: red; font-weight: bold;">【关键步骤】齐次边式用正弦定理“边化角”，并利用 $\sin B = \sin(A + C)$ 消角：</span>
   $$2\sin A\cos C = 2\sin(A + C) - \sin C = 2\sin A\cos C + 2\cos A\sin C - \sin C$$
   消去同类项得 $(2\cos A - 1)\sin C = 0$。
   因为 $C \in (0, \pi)$，$\sin C > 0$，故 $\cos A = \frac{1}{2}$，得 $A = \frac{\pi}{3}$。

2. 由正弦定理 $\frac{a}{\sin A} = 4$，得 $b = 4\sin B,\ c = 4\sin C$。
   $$S = \frac{1}{2}bc\sin A = 4\sqrt{3}\sin B\sin\left(\frac{2\pi}{3} - B\right) = 2\sqrt{3}\sin\left(2B - \frac{\pi}{6}\right) + \sqrt{3}$$
   <span style="color: red; font-weight: bold;">【易错提示】“锐角三角形”必须同时限制三个角都小于 $\frac{\pi}{2}$，不能只限制 $B$：</span>
   $$\begin{cases} 0 < B < \frac{\pi}{2} \\ 0 < \frac{2\pi}{3} - B < \frac{\pi}{2} \end{cases} \implies \frac{\pi}{6} < B < \frac{\pi}{2}$$
   从而 $2B - \frac{\pi}{6} \in \left(\frac{\pi}{6}, \frac{5\pi}{6}\right)$，$\sin\left(2B - \frac{\pi}{6}\right) \in \left(\frac{1}{2}, 1\right]$。
   因此面积 $S$ 的取值范围为 $\left(2\sqrt{3},\ 3\sqrt{3}\right]$。

---

### 第 8 题：解三角形中的几何辅助线（中线/角平分线问题）
**考查重点：** 角平分线面积法、基本不等式（乘“1”法）求最值

**题目：**
在 $\triangle ABC$ 中，$A = \frac{2\pi}{3}$，边 $a, b, c$ 对应角 $A, B, C$，点 $D$ 在边 $BC$ 上。
1. 若 $AD$ 是 $\angle BAC$ 的平分线，且 $AD = 2$，求 $\frac{1}{b} + \frac{1}{c}$ 的值；
2. 在 (1) 的条件下，求 $b + 2c$ 的最小值。

**详细解答：**
1. <span style="color: red; font-weight: bold;">【关键步骤】角平分线问题优先使用“等面积法”：$S_{\triangle ABC} = S_{\triangle ABD} + S_{\triangle ACD}$：</span>
   $$\frac{1}{2}bc\sin\frac{2\pi}{3} = \frac{1}{2}c\cdot AD\sin\frac{\pi}{3} + \frac{1}{2}b\cdot AD\sin\frac{\pi}{3}$$
   因为 $\sin\frac{2\pi}{3} = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$ 且 $AD = 2$，约分得 $bc = 2(b + c)$，两边同除以 $bc$ 得：
   $$\frac{1}{b} + \frac{1}{c} = \frac{1}{2}$$

2. <span style="color: red; font-weight: bold;">【关键步骤】利用基本不等式“乘 $1$ 法”配凑定值积：</span>
   $$b + 2c = 2(b + 2c)\left(\frac{1}{b} + \frac{1}{c}\right) = 2\left(3 + \frac{b}{c} + \frac{2c}{b}\right) \ge 2\left(3 + 2\sqrt{2}\right) = 6 + 4\sqrt{2}$$
   当且仅当 $\frac{b}{c} = \frac{2c}{b}$，即 $b = \sqrt{2}c$ 时取等号。
   故 $b + 2c$ 的最小值为 $6 + 4\sqrt{2}$。

---

### 第 9 题：三角函数实际应用与几何建模最值（综合建模题）
**考查重点：** 建立三角函数模型、统一角变量与换元求最值

**题目：**
有一块半径为 $R$ 的半圆形钢板，圆心为 $O$，直径为 $AB$。现要从中裁剪出一个等腰梯形 $ABCD$，其中下底 $AB$ 为半圆的直径，上底 $CD$ 的两个端点 $C, D$ 均在半圆弧上。设 $\angle BOC = \theta\ \left(0 < \theta < \frac{\pi}{2}\right)$。
1. 将等腰梯形 $ABCD$ 的周长 $L(\theta)$ 表示为 $\theta$ 的函数；
2. 当 $\theta$ 为何值时，梯形 $ABCD$ 的周长最大？并求出最大周长。

**详细解答：**
1. 连接 $OC, OD$，过点 $C$ 作 $CE \perp AB$ 于 $E$。
   在 $\text{Rt}\triangle OCE$ 中，$CD = 2OE = 2R\cos\theta$；在等腰 $\triangle OBC$ 中，$BC = AD = 2R\sin\frac{\theta}{2}$。
   又下底 $AB = 2R$，故周长函数为：
   $$L(\theta) = 2R + 2R\cos\theta + 4R\sin\frac{\theta}{2},\quad \theta \in \left(0, \frac{\pi}{2}\right)$$

2. <span style="color: red; font-weight: bold;">【关键步骤】用二倍角公式 $\cos\theta = 1 - 2\sin^2\frac{\theta}{2}$ 统一角度为 $\frac{\theta}{2}$，化为二次函数：</span>
   $$L(\theta) = R\left(-4\sin^2\frac{\theta}{2} + 4\sin\frac{\theta}{2} + 4\right)$$
   令 $t = \sin\frac{\theta}{2} \in \left(0, \frac{\sqrt{2}}{2}\right)$，则：
   $$L(t) = R\left[-4\left(t - \frac{1}{2}\right)^2 + 5\right]$$
   因为对称轴 $t = \frac{1}{2} \in \left(0, \frac{\sqrt{2}}{2}\right)$，所以当 $t = \frac{1}{2}$，即 $\theta = \frac{\pi}{3}$ 时，周长取得最大值 $5R$。

---

### 第 10 题：三角函数与方程的根、恒成立综合压轴（终极压轴题）
**考查重点：** 换元与图象交点、对称性求所有根之和、含参存在性与恒成立

**题目：**
已知函数 $f(x) = \sin\left(2x - \frac{\pi}{6}\right) + 2\cos^2 x - 1$。
1. 化简 $f(x)$ 并求其最小正周期；
2. 若关于 $x$ 的方程 $f(x) = m$ 在区间 $[0, \pi]$ 上有且仅有两个不同的实数根 $x_1, x_2$，求实数 $m$ 的取值范围，并求出 $x_1 + x_2$ 的值；
3. 若对任意 $x_1 \in \left[0, \frac{\pi}{2}\right]$，总存在 $x_2 \in \left[0, \frac{\pi}{2}\right]$，使得 $f(x_1) \le k \cdot \sin x_2 + 1$ 成立，求实数 $k$ 的取值范围。

**详细解答：**
1. 化简：
   $$f(x) = \sin\left(2x - \frac{\pi}{6}\right) + \cos 2x = \frac{\sqrt{3}}{2}\sin 2x + \frac{1}{2}\cos 2x = \sin\left(2x + \frac{\pi}{6}\right)$$
   最小正周期 $T = \pi$。

2. 当 $x \in [0, \pi]$ 时，令 $t = 2x + \frac{\pi}{6} \in \left[\frac{\pi}{6}, \frac{13\pi}{6}\right]$。
   <span style="color: red; font-weight: bold;">【关键步骤】利用 $\sin t$ 图象的对称轴求根之和（不必求出具体的根）：</span>
   * 当 $m \in \left(\frac{1}{2}, 1\right)$ 时，两根关于 $t = \frac{\pi}{2}$ 对称，$t_1 + t_2 = \pi \implies x_1 + x_2 = \frac{\pi}{3}$；
   * 当 $m \in \left(-1, \frac{1}{2}\right)$ 时，两根关于 $t = \frac{3\pi}{2}$ 对称，$t_1 + t_2 = 3\pi \implies x_1 + x_2 = \frac{4\pi}{3}$。
   （注：$m = \frac{1}{2}$ 时有 3 个根，$m = \pm 1$ 时只有 1 个根。）
   综上，$m \in \left(-1, \frac{1}{2}\right) \cup \left(\frac{1}{2}, 1\right)$。

3. <span style="color: red; font-weight: bold;">【关键步骤】“任意 $x_1$，存在 $x_2$ 使 $f(x_1) \le g(x_2)$”等价于 $f(x)_{\max} \le g(x)_{\max}$：</span>
   * 在 $\left[0, \frac{\pi}{2}\right]$ 上，$f(x)_{\max} = 1$；
   * 对 $g(x) = k\sin x + 1$，因为 $\sin x \in [0, 1]$，需按 $k$ 的正负分类讨论：
     * 若 $k \ge 0$，则 $g(x)_{\max} = k + 1 \ge 1$，恒成立；
     * 若 $k < 0$，则 $g(x)_{\max} = k\cdot 0 + 1 = 1 \ge 1$，同样恒成立！
   综上，实数 $k$ 的取值范围为 $\mathbb{R}$。