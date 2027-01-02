# Circles
圆

T rigonometry usually arrives as a right triangle and a mnemonic: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent. A page of identities follows, sums and differences, doubles and halves, to be committed to memory one at a time. The triangle is a cramped home for the subject: its angles stop short of a right angle, while a wheel turns through any angle at all, and the identities, learned one by one, look like a list of separate facts when they are a single fact seen from many sides. Move the subject into the complex plane, where angles live on a circle, and the exponential, given an imaginary input, traces the circle out. The page of identities shrinks to a single line, and a question that looks like nonsense acquires an answer: what is 𝑖 𝑖 , an imaginary number raised to an imaginary power?

三角学通常以一个直角三角形和一句口诀登场：正弦是对边比斜边，余弦是邻边比斜边，正切是对边比邻边。接着是一页恒等式，和差、倍角与半角，要一条一条地背下来。三角形对这门学科来说是个逼仄的家：它的角够不到直角，而轮子却能转过任意角度；那些恒等式被逐条学会时，看起来像一份互不相干的事实清单，其实却是同一个事实从许多侧面被看到。把这门学科移入复平面，在那里角栖息于圆上，而指数函数一旦得到虚数输入，就会画出这个圆。那一页恒等式缩成一行，而一个看起来像胡说八道的问题获得了答案：𝑖 𝑖 是什么？一个虚数升到虚数次幂。

un ity
单位

The unit circle is the set of complex numbers at distance 1 from 0, the points 𝑎 + 𝑏𝑖 with 𝑎 2 + 𝑏2 = 1; angles are measured along it. Start at the point 1 and walk counterclockwise around the circle; the angle 𝜃 of the point reached is the distance walked. This is radian measure. The circumference of a circle of radius 1 is 2𝜋, so a full turn is an angle of 2𝜋, a half turn 𝜋, and a quarter turn 𝜋/2, and the familiar degree is a 360th of a turn, an angle of 2𝜋/360. A negative angle walks clockwise, and an angle beyond 2𝜋 goes around again, so that 𝜃 and 𝜃 + 2𝜋 reach the same point: two names, one point. The cosine and sine of 𝜃 are the coordinates of the point reached (Figure 4.1): that point is the complex number cos 𝜃 + 𝑖sin 𝜃. For an angle between 0 and 𝜋/2, drop a perpendicular from the point to the real axis. It cuts off a right triangle with hypotenuse 1, adjacent side cos 𝜃 and opposite side sin 𝜃, and the ratios of the mnemonic are these lengths divided by a hypotenuse of 1; a larger triangle with the same angles has the same ratios. The triangle is the first quarter of the circle, and the circle goes on where the triangle stops. The values at the quarter turns can be read from the picture: cos 0 = 1 and sin 0 = 0, while cos 𝜋 2 = 0 and sin 𝜋 2 = 1, and cos 𝜋 = −1.

单位圆是与 0 距离为 1 的复数之集合，即满足 𝑎 2 + 𝑏2 = 1 的点 𝑎 + 𝑏𝑖；角沿着它来度量。从点 1 出发，沿圆逆时针行走；到达之点的角 𝜃 就是走过的距离。这就是弧度制。半径为 1 的圆周长是 2𝜋，所以一整圈是角 2𝜋，半圈是 𝜋，四分之一圈是 𝜋/2，而熟悉的“度”是一圈的 360 分之一，即角 2𝜋/360。负角沿顺时针行走，超过 2𝜋 的角再绕一圈，于是 𝜃 与 𝜃 + 2𝜋 到达同一点：两个名称，一个点。𝜃 的余弦和正弦就是到达之点的坐标（图 4.1）：那个点就是复数 cos 𝜃 + 𝑖sin 𝜃。对于 0 与 𝜋/2 之间的角，从该点向实轴作垂线。它截出一个斜边为 1、邻边为 cos 𝜃、对边为 sin 𝜃 的直角三角形，而口诀中的比值就是这些长度除以为 1 的斜边；一个有相同角的更大三角形有相同的比值。三角形是圆的第一象限，而圆在三角形停止的地方继续下去。四分之一圈处的数值可以从图上读出：cos 0 = 1 且 sin 0 = 0，而 cos 𝜋 2 = 0 且 sin 𝜋 2 = 1，并且 cos 𝜋 = −1。

23 iv · 378


<!-- Page 32 -->
![page 32](images/image-025.png)
![page 32](images/image-026.png)

chapter 4

Re Im

𝜃 cos 𝜃 + 𝑖sin 𝜃

cos 𝜃 1 𝜃 𝜋 2 𝜋 3𝜋 2 2𝜋 sin 𝜃 cos 𝜃

figure 4.1. The point at angle 𝜃, and its height carried across: sin 𝜃 (black) and cos 𝜃 (grey). The arc, unrolled, is the segment from 0 to 𝜃.

图 4.1. 角为 𝜃 的点，以及被横向搬过来的高度：sin 𝜃（黑）与 cos 𝜃（灰）。展开后的弧就是从 0 到 𝜃 的线段。

The tangent is the ratio tan 𝜃 = sin 𝜃/ cos 𝜃, rise over run along the radius, which makes it the slope of the line from 0 to the point, defined whenever that line is not vertical. Let 𝜃 run on and record the height of the point against the angle. The graph of sin 𝜃 is a wave, which rises to 1 at 𝜋/2, returns to 0 at 𝜋, sinks to −1 at 3𝜋/2, and comes back to 0 at 2𝜋 to begin again. The cosine is the same wave started a quarter turn early, since cos 𝜃 = sin(𝜃 + 𝜋/2). A point turning steadily traces a wave in each of its coordinates, and the faster it turns the more tightly the waves are packed: as 𝜃 goes around once, the point at angle 𝑘𝜃 goes around 𝑘 times, and sin 𝑘𝜃 completes 𝑘 waves. Every point of the unit circle is at distance 1 from 0, so by the theorem of Pythagoras

正切是比值 tan 𝜃 = sin 𝜃/ cos 𝜃，即沿半径的“上升比前进”，这使它成为从 0 到该点的直线的斜率，只要那条直线不竖直，它就有定义。让 𝜃 继续走，把点的高度对着角记录下来。sin 𝜃 的图像是一条波，在 𝜋/2 升到 1，在 𝜋 回到 0，在 3𝜋/2 沉到 −1，在 2𝜋 又回到 0 重新开始。余弦是同一条波提早四分之一圈开始，因为 cos 𝜃 = sin(𝜃 + 𝜋/2)。一个匀速转动的点在其每个坐标上都描出一条波，转得越快，波就排得越密：当 𝜃 绕行一圈时，角为 𝑘𝜃 的点绕行 𝑘 圈，sin 𝑘𝜃 完成 𝑘 个波。单位圆上每一点与 0 的距离都是 1，所以由毕达哥拉斯定理

cos 2 𝜃 + sin2 𝜃 = 1.

r ight turns
右转

𝑧 𝑖𝑧

figure 4.2. Multiplying 𝑧 = 2 + 𝑖 by 𝑖 gives 𝑖𝑧 = −1 + 2𝑖, a quarter turn away. Complex numbers multiply by the ordinary rules of arithmetic together with the decree 𝑖 2 = −1:

图 4.2. 把 𝑧 = 2 + 𝑖 乘以 𝑖 得到 𝑖𝑧 = −1 + 2𝑖，相差四分之一圈。复数按照普通算术规则相乘，再加上那道法令 𝑖 2 = −1：

(𝑎+𝑏𝑖)(𝑐+𝑑𝑖) = 𝑎𝑐+𝑎𝑑𝑖+𝑏𝑐𝑖+𝑏𝑑𝑖2 = (𝑎𝑐−𝑏𝑑)+(𝑎𝑑+𝑏𝑐) 𝑖.

Take 𝑐 + 𝑑𝑖 to be 𝑖 itself. Then

令 𝑐 + 𝑑𝑖 就是 𝑖 本身。于是

𝑖 (𝑎 + 𝑏𝑖) = −𝑏 + 𝑎𝑖,

and the point (𝑎, 𝑏) moves to (−𝑏, 𝑎). Multiplication by 𝑖 sends 1 to 𝑖 and 𝑖 to −1, so it turns both axes a quarter turn counterclockwise. A complex number 𝑎 + 𝑏𝑖 is built from 𝑎 steps along the real axis and 𝑏 steps up the imaginary one, and 𝑖(𝑎 + 𝑏𝑖) = 𝑎 ⋅ 𝑖 + 𝑏 ⋅ (−1) is built from the same steps along the turned axes: the whole plane has turned (Figure 4.2). Multiplying by 𝑖 is a quarter turn. The old decree now has a picture: two quarter turns make a half turn, which sends every point to its opposite, and that is what 𝑖 2 = −1 says. The powers of 𝑖 march around the unit circle,

而点 (𝑎, 𝑏) 移到 (−𝑏, 𝑎)。乘以 𝑖 把 1 送到 𝑖、把 𝑖 送到 −1，所以它把两条轴都逆时针转了四分之一圈。复数 𝑎 + 𝑏𝑖 是由沿实轴走 𝑎 步、沿虚轴向上走 𝑏 步构成的，而 𝑖(𝑎 + 𝑏𝑖) = 𝑎 ⋅ 𝑖 + 𝑏 ⋅ (−1) 则是由同样的步数沿转过之后的轴构成：整个平面都转了（图 4.2）。乘以 𝑖 就是四分之一圈。那道古老的法令如今有了一幅图景：两个四分之一圈构成半圈，把每一点送到它的对立面，这正是 𝑖 2 = −1 所说的。𝑖 的各次幂绕着单位圆列队行进，

𝑖 0 = 1, 𝑖1 = 𝑖, 𝑖2 = −1, 𝑖3 = −𝑖, 𝑖4 = 1,

24


<!-- Page 33 -->
![page 33](images/image-027.png)

c ircles

1 2𝑖 −2

− 4 3 𝑖

2 3 𝑒 2𝑖

0 𝑒 𝑖𝑥 𝑖 ℎ 𝑒𝑖𝑥

figure 4.3. Left: the series for 𝑒 𝑖𝑥 at 𝑥 = 2, summed as a path whose every step is a quarter turn from the last; it closes on the point at angle 2. Right: a short step from 𝑒 𝑖𝑥 is at right angles to the radius.

图 4.3. 左：𝑒 𝑖𝑥 在 𝑥 = 2 处的级数，求和为一条路径，其每一步都相对上一步转四分之一圈；它闭合在角为 2 的点上。右：从 𝑒 𝑖𝑥 迈出的一小步与半径成直角。

one quarter turn per step, and return to the start after four. A power of 𝑖 depends only on the remainder when its exponent is divided by four, so 𝑖 17 = 𝑖 without a single

每走一步转四分之一圈，四步之后回到起点。𝑖 的幂只取决于其指数除以四所得的余数，所以 𝑖 17 = 𝑖，一次

multiplication, since 17 = 4 ⋅ 4 + 1 is four full turns and one quarter more. The conjugate of 𝑧 = 𝑎 + 𝑏𝑖 is ̄𝑧 = 𝑎 − 𝑏𝑖, its mirror image across the real axis, and

乘法也不用做，因为 17 = 4 ⋅ 4 + 1 是四整圈再加四分之一圈。𝑧 = 𝑎 + 𝑏𝑖 的共轭是 ̄𝑧 = 𝑎 − 𝑏𝑖，即它关于实轴的镜像，而

𝑧 ̄𝑧 = (𝑎 + 𝑏𝑖)(𝑎 − 𝑏𝑖) = 𝑎2 + 𝑏2 ,

the square of the distance |𝑧| from 0 to 𝑧, so that a complex number lies on the unit circle exactly when 𝑧 ̄𝑧 = 1.

是从 0 到 𝑧 的距离 |𝑧| 的平方，因此一个复数恰好在单位圆上，当且仅当 𝑧 ̄𝑧 = 1。

cross ing
穿越

The exponential was built from a series said to accept any input, and 𝑖𝑥 puts the claim to the test. First the law of exponents must be carried across. The law 𝑒 𝑧 𝑒 𝑤 = 𝑒 𝑧+𝑤 was proved by multiplying two series and grouping the terms with the binomial theorem, and the binomial theorem used nothing but the rules of arithmetic, chief among them that 𝑎𝑏 = 𝑏𝑎. Complex numbers obey all of these rules, so the same proof holds word for word, and 𝑒 𝑧 𝑒 𝑤 = 𝑒 𝑧+𝑤 for all complex numbers 𝑧 and 𝑤.

指数函数是由一个据说能接受任何输入的级数构建出来的，而 𝑖𝑥 把这一说法付诸检验。首先必须把指数法则搬过来。法则 𝑒 𝑧 𝑒 𝑤 = 𝑒 𝑧+𝑤 曾通过把两个级数相乘、再用二项式定理分组各项来证明，而二项式定理只用到了算术规则，其中首要的是 𝑎𝑏 = 𝑏𝑎。复数遵守所有这一切规则，所以同样的证明逐字成立，对一切复数 𝑧 和 𝑤 都有 𝑒 𝑧 𝑒 𝑤 = 𝑒 𝑧+𝑤。

Now feed the series 𝑖𝑥, for a real number 𝑥. The powers of 𝑖𝑥 cycle as the powers of 𝑖 do,

现在给级数喂入 𝑖𝑥，其中 𝑥 为实数。𝑖𝑥 的各次幂像 𝑖 的各次幂那样循环，

(𝑖𝑥)0 = 1, (𝑖𝑥)1 = 𝑖𝑥, (𝑖𝑥)2 = −𝑥 2 , (𝑖𝑥)3 = −𝑖𝑥3 , (𝑖𝑥)4 = 𝑥 4 , … ,

so that 𝑒 𝑖𝑥 = 1 + 𝑖𝑥 − 𝑥 2 2! − 𝑖 𝑥 3 3! + 𝑥 4 4! + 𝑖 𝑥 5 5! − ⋯ .

25


<!-- Page 34 -->

chapter 4

The even powers are real and the odd powers imaginary; gather them separately:

偶数次幂为实数，奇数次幂为虚数；把它们分别收集起来：

𝑒 𝑖𝑥 = (1 − 𝑥 2 2! + 𝑥 4 4! − ⋯) + 𝑖 (𝑥 − 𝑥 3 3! + 𝑥 5 5! − ⋯).

Call the two real series 𝐶(𝑥) and 𝑆(𝑥). Where in the plane is the point 𝐶(𝑥) + 𝑖 𝑆(𝑥)? It lies on the unit circle. Changing 𝑖 to −𝑖 in every term of the series reflects each term across the real axis, and so reflects the sum: the conjugate of 𝑒 𝑖𝑥 is 𝑒 −𝑖𝑥. Then

把这两个实级数称为 𝐶(𝑥) 和 𝑆(𝑥)。点 𝐶(𝑥) + 𝑖 𝑆(𝑥) 在平面上的何处？它在单位圆上。把级数每一项中的 𝑖 改成 −𝑖，会把每一项关于实轴反射，因而也把和反射：𝑒 𝑖𝑥 的共轭是 𝑒 −𝑖𝑥。于是

𝑒 𝑖𝑥 𝑒 𝑖𝑥 = 𝑒 𝑖𝑥 𝑒 −𝑖𝑥 = 𝑒 0 = 1,

and |𝑒𝑖𝑥| = 1 for every real 𝑥. It lies at angle 𝑥. Step from 𝑥 to 𝑥 + ℎ and use the law:

且对每个实数 𝑥 都有 |𝑒𝑖𝑥| = 1。它位于角 𝑥 处。从 𝑥 走到 𝑥 + ℎ，利用该法则：

𝑒 𝑖(𝑥+ℎ) − 𝑒 𝑖𝑥 = 𝑒 𝑖𝑥 (𝑒𝑖ℎ − 1) = 𝑖 ℎ 𝑒𝑖𝑥 + 𝑂(ℎ2 ).

The leading piece is 𝑖 ℎ 𝑒𝑖𝑥, the position 𝑒 𝑖𝑥 turned a quarter turn and scaled by ℎ: a

主导部分是 𝑖 ℎ 𝑒𝑖𝑥，即把位置 𝑒 𝑖𝑥 转四分之一圈再按 ℎ 缩放：一个

step of length ℎ at right angles to the radius, pointing counterclockwise along the circle (Figure 4.3, right). The rest is whiskers of whiskers, each no larger in size than it was for 𝑒 ℎ − 1, since every power of 𝑖 has size 1. As 𝑥 grows from 0, the point 𝑒 𝑖𝑥 starts at 𝑒 0 = 1 and is carried counterclockwise around the circle, covering a distance ℎ for every ℎ that 𝑥 grows. By the time the input has grown from 0 to 𝑥, the point has walked a distance 𝑥 along the circle, and so it sits at angle 𝑥. Its coordinates are cos 𝑥 and sin 𝑥:

长度为 ℎ、与半径成直角、沿圆逆时针指向的一步（图 4.3 右）。其余部分是须眉之须眉，每一项的大小都不超过它在 𝑒 ℎ − 1 中的大小，因为 𝑖 的每一次幂的大小都是 1。当 𝑥 从 0 增长时，点 𝑒 𝑖𝑥 从 𝑒 0 = 1 出发，被逆时针带着绕圆而行，𝑥 每增长 ℎ，它就走过距离 ℎ。等到输入从 0 增长到 𝑥 时，这个点已沿圆走了距离 𝑥，因此它位于角 𝑥 处。它的坐标是 cos 𝑥 和 sin 𝑥：

𝑒 𝑖𝑥 = cos 𝑥 + 𝑖sin 𝑥

This is Euler’s formula, published by Euler in 1748. The two real series are cosine and sine, and the formula hands over their series as a gift:

这就是欧拉公式，由欧拉在 1748 年发表。那两个实级数就是余弦和正弦，而公式把它们的级数作为礼物交了出来：

cos 𝑥 = 1 − 𝑥 2 2! + 𝑥 4 4! − ⋯ , sin 𝑥 = 𝑥 − 𝑥 3 3! + 𝑥 5 5! − ⋯ .

Three terms of the sine series at 𝑥 = 1 2 give 0.479427, and four of the cosine give 0.877582; a calculator set to radians agrees to five decimal places. Fed a real number, the exponential grows; fed an imaginary one, it turns.

在 𝑥 = 1 2 处，正弦级数取三项得 0.479427，余弦取四项得 0.877582；设为弧度制的计算器吻合到五位小数。喂给实数，指数函数就增长；喂给虚数，它就转动。

r ipe fru it
成熟的果实

Consequences fall out of Euler’s formula faster than they can be gathered. At 𝑥 = 𝜋 the point is a half turn from 1, so 𝑒 𝑖𝜋 = −1, or

各种推论从欧拉公式中掉落的速度快过来不及捡。在 𝑥 = 𝜋 处，该点距 1 为半圈，所以 𝑒 𝑖𝜋 = −1，即

𝑒 𝑖𝜋 + 1 = 0,

one line holding 0, 1, 𝑖, 𝜋 and 𝑒. At 𝑥 = 𝜋/2 it is a quarter turn, so 𝑒 𝑖𝜋/2 = 𝑖, and at 𝑥 = 2𝜋 it has come all the way around, so 𝑒 2𝜋𝑖 = 1.

一行之中容纳了 0、1、𝑖、𝜋 和 𝑒。在 𝑥 = 𝜋/2 处是四分之一圈，所以 𝑒 𝑖𝜋/2 = 𝑖；在 𝑥 = 2𝜋 处它绕了整整一圈，所以 𝑒 2𝜋𝑖 = 1。

26


<!-- Page 35 -->
![page 35](images/image-028.png)

c ircles

The page of identities comes next. By the exponent law, 𝑒 𝑖𝛼 𝑒 𝑖𝛽 = 𝑒 𝑖(𝛼+𝛽). Expand the left side by Euler’s formula and the rule for multiplying complex numbers:

接下来是那一页恒等式。由指数法则，𝑒 𝑖𝛼 𝑒 𝑖𝛽 = 𝑒 𝑖(𝛼+𝛽)。用欧拉公式和复数乘法规则展开左边：

(cos 𝛼 + 𝑖sin 𝛼)(cos 𝛽 + 𝑖sin 𝛽) = (cos 𝛼 cos 𝛽 −sin 𝛼 sin 𝛽) + 𝑖 (sin 𝛼 cos 𝛽 +cos 𝛼 sin 𝛽).

The right side is cos(𝛼 + 𝛽) + 𝑖sin(𝛼 + 𝛽). Two complex numbers are equal when their real parts agree and their imaginary parts agree, so

右边是 cos(𝛼 + 𝛽) + 𝑖sin(𝛼 + 𝛽)。两个复数相等，当且仅当它们的实部一致、虚部一致，所以

cos(𝛼 + 𝛽) = cos 𝛼 cos 𝛽 − sin 𝛼 sin 𝛽, sin(𝛼 + 𝛽) = sin 𝛼 cos 𝛽 + cos 𝛼 sin 𝛽.

With 𝛽 = 𝛼 these become the double-angle formulas, cos 2𝛼 = cos 2 𝛼 − sin2 𝛼 and sin 2𝛼 = 2 sin 𝛼 cos 𝛼, and with 𝛽 replaced by −𝛽 the difference formulas. The rest of the page follows by a line or two of the same algebra; there was only ever one identity, the law of exponents. Pascal’s triangle reaches the page as well. By the exponent law, (𝑒𝑖𝜃) 3 = 𝑒 3𝑖𝜃, so that

取 𝛽 = 𝛼，这些就变成倍角公式 cos 2𝛼 = cos 2 𝛼 − sin2 𝛼 与 sin 2𝛼 = 2 sin 𝛼 cos 𝛼；把 𝛽 换成 −𝛽 则得到差角公式。这一页其余部分都由同样的一两行代数得出；自始至终只有一个恒等式，那就是指数法则。帕斯卡三角也来到了这一页。由指数法则，(𝑒𝑖𝜃) 3 = 𝑒 3𝑖𝜃，于是

(cos 𝜃 + 𝑖sin 𝜃)3 = cos 3𝜃 + 𝑖sin 3𝜃,

the case 𝑛 = 3 of a rule that carries the name of Abraham de Moivre. Write 𝑐 and 𝑠 for cos 𝜃 and sin 𝜃, and expand the left side with row three of the triangle, 1, 3, 3, 1:

这是一条以亚伯拉罕·德莫弗命名的规则在 𝑛 = 3 的情形。记 𝑐 和 𝑠 为 cos 𝜃 和 sin 𝜃，用三角的第三行 1、3、3、1 展开左边：

(𝑐 + 𝑖𝑠)3 = 𝑐 3 + 3𝑐2 (𝑖𝑠) + 3𝑐 (𝑖𝑠)2 + (𝑖𝑠)3 = (𝑐3 − 3𝑐𝑠2 ) + 𝑖 (3𝑐2 𝑠 − 𝑠 3 ).

The real parts give cos 3𝜃 = 𝑐3 − 3𝑐𝑠2 , which is 4𝑐3 − 3𝑐 once 𝑠 2 is replaced by 1 − 𝑐2 , and the imaginary parts give sin 3𝜃 = 3𝑠 − 4𝑠3 in the same way. Row 𝑛 gives cos 𝑛𝜃 and sin 𝑛𝜃 for every 𝑛.

实部给出 cos 3𝜃 = 𝑐3 − 3𝑐𝑠2，把 𝑠 2 换成 1 − 𝑐2 后即为 4𝑐3 − 3𝑐；虚部同样给出 sin 3𝜃 = 3𝑠 − 4𝑠3。第 𝑛 行给出每个 𝑛 的 cos 𝑛𝜃 和 sin 𝑛𝜃。

1 𝑤 𝜑 𝑧

𝜃 𝑧𝑤

𝜑

figure 4.4. Multiplying 𝑧 by 𝑤: lengths multiply, angles add. The same equation has a picture. Multiplying a point of the unit circle by 𝑒 𝑖𝛼 adds 𝛼 to its angle, so

图 4.4. 把 𝑧 乘以 𝑤：长度相乘，角度相加。同一个等式有一幅图景。把单位圆上一点乘以 𝑒 𝑖𝛼，会给它的角加上 𝛼，所以

multiplication by 𝑒 𝑖𝛼 turns the whole plane through

乘以 𝑒 𝑖𝛼 会把整个平面转过

the angle 𝛼, and the quarter turn of𝑖is the case 𝛼 = 𝜋/2. Every nonzero complex number 𝑧 can be written as its distance from0 times a point of the unit circle, 𝑧 = 𝑟 𝑒 𝑖𝜃

角 𝛼，而 𝑖 的四分之一圈就是 𝛼 = 𝜋/2 的情形。每个非零复数 𝑧 都可以写成它到 0 的距离乘以单位圆上一点，即 𝑧 = 𝑟 𝑒 𝑖𝜃

with 𝑟 = |𝑧|, and then

其中 𝑟 = |𝑧|，于是

𝑟 𝑒 𝑖𝜃 ⋅ 𝑠 𝑒 𝑖𝜑 = 𝑟𝑠 𝑒 𝑖(𝜃+𝜑) . When complex numbers multiply, their lengths multi ply and their angles add. Turning solves equations. Which complex numbers 𝑧 satisfy 𝑧 𝑛 = 1? Lengths multiply, so the length of 𝑧 𝑛 is the length of 𝑧 to the 𝑛th power, which must be 1, and so 𝑧 lies on the unit circle, 𝑧 = 𝑒 𝑖𝜃. Then 𝑧 𝑛 = 𝑒 𝑖𝑛𝜃, and this is 1 exactly when 𝑛𝜃 is a whole

𝑟 𝑒 𝑖𝜃 ⋅ 𝑠 𝑒 𝑖𝜑 = 𝑟𝑠 𝑒 𝑖(𝜃+𝜑)。复数相乘时，它们的长度相乘、角度相加。转动能解方程。哪些复数 𝑧 满足 𝑧 𝑛 = 1？长度相乘，所以 𝑧 𝑛 的长度是 𝑧 的长度的 𝑛 次幂，它必须为 1，于是 𝑧 在单位圆上，𝑧 = 𝑒 𝑖𝜃。那么 𝑧 𝑛 = 𝑒 𝑖𝑛𝜃，而这恰在 𝑛𝜃 为整数

number of turns. That gives 𝑛 solutions,

圈数时等于 1。这给出 𝑛 个解，

𝑒 2𝜋𝑖𝑘/𝑛, 𝑘 = 0, 1, … , 𝑛 − 1,

27


<!-- Page 36 -->
![page 36](images/image-029.png)
![page 36](images/image-030.png)

chapter 4

spaced evenly around the circle at the vertices of a regular polygon with 𝑛 sides; for 𝑛 = 4 they are 1, 𝑖, −1 and −𝑖, the powers of 𝑖. Among the real numbers the equation 𝑧 𝑛 = 1 has at most two solutions, and among the complex numbers it has all 𝑛. Nor is this a peculiarity of one equation: in 1799 Gauss gave a proof that every polynomial equation of degree at least one, with real coefficients, has a solution among the complex numbers, and the same holds when the coefficients are complex. The ladder of number systems was climbed by insisting on solutions, and insisting on the solutions of polynomial equations leads no higher than the complex numbers.

沿圆均匀分布在一个正 𝑛 边形的顶点上；对 𝑛 = 4，它们是 1、𝑖、−1 和 −𝑖，即 𝑖 的各次幂。在实数中，方程 𝑧 𝑛 = 1 至多有两个解，而在复数中它有全部 𝑛 个解。这也不是某一个方程的特例：1799 年，高斯给出了一个证明，表明每个次数至少为一、系数为实数的多项式方程都在复数中有一个解，而系数为复数时同样成立。数系的梯子是靠坚持要解而爬上去的，而坚持要多项式方程的解，最高也只能爬到复数。

𝑒 2𝜋𝑖/6

−1 1

figure 4.5. The six solutions of 𝑧 6 = 1, at the vertices of a regular hexagon. The machines that write sentences put this to work. Many of them record where each word stands in a text by turning: the numbers that describe the word are taken two at a time, each pair is read as a complex number, and the pairs belonging to the word in position 𝑛 are multiplied by 𝑒 𝑖𝑛𝜃 , for a fixed angle 𝜃 that differs from pair to pair. The word in position 7 is turned through 7𝜃 and the word in position 3 through 3𝜃, and since turns add, what separates them is a turn of 4𝜃, which depends only on how far apart the two words stand. To add angles, multiply.

图 4.5. 𝑧 6 = 1 的六个解，位于一个正六边形的顶点上。会写句子的机器把这一点付诸实用。它们中有许多靠转动来记录每个词在文本中的位置：描述这个数的数字两两取用，每一对读作一个复数，而属于位置 𝑛 上那个词的那些对，都乘以 𝑒 𝑖𝑛𝜃，其中 𝜃 是固定的角，但逐对不同。位置 7 上的词转过 7𝜃，位置 3 上的词转过 3𝜃，由于转动可以相加，把它们分开的就是 4𝜃 的转动，这只取决于两个词相距多远。要加角度，就做乘法。

make-bel ieve
虚构

1 𝑖

𝜋 2

5𝜋 2 − 3𝜋 2

figure 4.6. Three names for 𝑖: a quarter turn, a turn and a quarter, and three quarters of a turn clockwise. Now for 𝑖 𝑖 . A power with a complex exponent is de fined as 𝑏 𝑥 was: write the base as an exponential and multiply the exponents. Since 𝑖 = 𝑒𝑖𝜋/2 ,

图 4.6. 𝑖 的三个名称：四分之一圈、一整圈加四分之一圈，以及顺时针四分之三圈。现在来看 𝑖 𝑖。复指数幂的定义方式与 𝑏 𝑥 相同：把底数写成指数形式，再把指数相乘。由于 𝑖 = 𝑒𝑖𝜋/2，

𝑖 𝑖 = (𝑒𝑖𝜋/2) 𝑖 = 𝑒 𝑖⋅𝑖𝜋/2 = 𝑒 −𝜋/2 = 0.2078795 … ,

a little more than a fifth: an imaginary number raised to an imaginary power is real. There is a catch: the angle 𝜋/2 is one name for the point𝑖, and 5𝜋/2 is another, since a full turn leads back to the same point. Under that name 𝑖 = 𝑒𝑖⋅5𝜋/2, and the same computation gives𝑖 𝑖 = 𝑒 −5𝜋/2 = 0.000388 …; under the name −3𝜋/2 it gives 𝑒 3𝜋/2 = 111.3 …. Each

略大于五分之一：一个虚数升到虚数次幂，结果是实数。但有个陷阱：角 𝜋/2 是点 𝑖 的一个名称，5𝜋/2 是另一个，因为转一整圈会回到同一点。在那个名称下 𝑖 = 𝑒𝑖⋅5𝜋/2，同样的计算给出 𝑖 𝑖 = 𝑒 −5𝜋/2 = 0.000388 …；在名称 −3𝜋/2 下则给出 𝑒 3𝜋/2 = 111.3 …。每

name of 𝑖 yields a different value of 𝑖 𝑖 , all of them real, all from the angle 𝜋/2 up to multiples of 2𝜋. A number is not its name, and 𝑖 is the same number under every name it has, yet the value of 𝑖 𝑖 depends on an angle.

一个 𝑖 的名称都给出不同的 𝑖 𝑖 值，它们全都是实数，全都从角 𝜋/2 加上 2𝜋 的倍数而来。数不等于它的名称，𝑖 在其每个名称下都是同一个数，然而 𝑖 𝑖 的值却取决于一个角。

28


<!-- Page 37 -->

5
