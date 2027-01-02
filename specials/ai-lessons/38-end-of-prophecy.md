# End of Prophecy
预言的终结

T hree paradoxes of high dimension were stated early in the book, and only the last was proved. Two directions chosen at random are almost at right angles. A random point on a sphere is almost on any randomly chosen equator. A random point within a ball is almost on the sphere that bounds it. All three run against intuition, since the eye learned its geometry in two dimensions and three, where all three are false. The crust gave way to a count of volume and the number 𝑒, while the other two need a mathematics of chance, whose tools are now in hand: expectation, variance, and the rule that variances of independent quantities add.

本书开头陈述了高维的三个悖论，而只证明了最后一个。随机选取的两个方向几乎成直角。球面上随机选取的一点几乎落在任意随机选取的赤道上。球体内部随机选取的一点几乎落在包围它的球面上。三者都违背直觉，因为眼睛是在二维和三维中学到几何的，而在那里三者都不成立。外壳悖论让位于对体积的计数和数 𝑒，另外两个则需要一门关于机会的数学，而它的工具如今已在手中：期望、方差，以及独立量的方差相加的法则。

blunt instrument
钝器

Variance measures how far a random variable strays from its mean on average, and to turn that into a statement about how often it strays far, one inequality suffices. Let 𝑓 be a random variable that is never negative, and 𝑡 a positive number. On every outcome, 𝑓 is at least 𝑡 times the quantity that is 1 where 𝑓 ≥ 𝑡and 0 elsewhere: where 𝑓 ≥ 𝑡 this says 𝑓 ≥ 𝑡, and elsewhere it says 𝑓 ≥ 0. Expectation preserves inequalities that hold outcome by outcome, since it is an average with weights that are not negative, and so 𝔼\[𝑓\] ≥ 𝑡 𝑃(𝑓 ≥ 𝑡), which is

方差度量一个随机变量平均而言偏离其均值多远；要把它变成关于它多常大幅偏离的陈述，只需一个不等式。设 𝑓 是一个永不取负的随机变量，𝑡 是一个正数。在每一个结果上，𝑓 至少是这样一个量的 𝑡 倍：当 𝑓 ≥ 𝑡 时它为 1，其他情况为 0：在 𝑓 ≥ 𝑡 处这说的是 𝑓 ≥ 𝑡，其他地方说的是 𝑓 ≥ 0。期望保持逐结果成立的不等式，因为它是以非负权重作的平均，于是 𝔼\[𝑓\] ≥ 𝑡 𝑃(𝑓 ≥ 𝑡)，也就是

𝑃(𝑓 ≥ 𝑡) ≤ 𝔼\[𝑓\] 𝑡 . Applied to the squared deviation (𝑓 − 𝜇)2 , which is never negative and has expectation 𝕍(𝑓), with 𝑡 2 in place of 𝑡, it gives

𝑃(𝑓 ≥ 𝑡) ≤ 𝔼\[𝑓\] 𝑡 。把它应用于平方偏差 (𝑓 − 𝜇)2 ——它永不取负、期望为 𝕍(𝑓)——并用 𝑡 2 代替 𝑡，得到

𝑃(|𝑓 − 𝜇| ≥ 𝑡) ≤ 𝕍(𝑓) 𝑡 2

This is Chebyshev’s inequality, after Pafnuty Chebyshev, who published it in 1867. A random variable strays from its mean by 𝑘 standard deviations or more with probability at most 1/𝑘2 , whatever its distribution: by two standard deviations at most a quarter of the time, by ten at most one time in a hundred. The bound is often far from the truth and

这就是切比雪夫不等式，以 1867 年发表它的帕夫努季·切比雪夫命名。一个随机变量偏离其均值 𝑘 个标准差或更多的概率至多为 1/𝑘2 ，无论其分布如何：偏离两个标准差至多四分之一的时间，偏离十个标准差至多百分之一的时间。这个界常常离真相很远，而且

261 iii · 349


<!-- Page 270 -->
![page 270](images/image-297.png)

chapter 35

never wrong. For a quantity with the normal distribution the share beyond two standard deviations is under one in twenty, and beyond ten it is less than one in 1022. The two paradoxes of chance run on the bound all the same.

永不出错。对于具有正态分布的量，超出两个标准差的份额不到二十分之一，超出十个标准差的则小于 1022 分之一。那两个关于机会的悖论照样靠这个界运行。

m ixed s ignals
混合信号

The simplest random vector in ℝ 𝑑 has entries that are each +1 or −1, by the toss of a fair coin, independently, and it is called a random sign vector. Its length is exactly √𝑑, since each squared entry is 1, and so it lies on the sphere of radius √𝑑 about the origin, at one of the 2 𝑑 vertices of a cube. Two random sign vectors 𝐱 and 𝐲, drawn independently, have the dot product

ℝ 𝑑 中最简单的随机向量，其每个元素由公平硬币的投掷独立地取 +1 或 −1，称为随机符号向量。它的长度恰好是 √𝑑，因为每个元素的平方都是 1，于是它落在以原点为中心、半径 √𝑑 的球面上，位于一个立方体的 2 𝑑 个顶点之一。两个独立抽取的随机符号向量 𝐱 和 𝐲 有点积

𝐱 ⋅ 𝐲 = 𝑥1 𝑦1 + 𝑥2 𝑦2 + ⋯ + 𝑥𝑑 𝑦𝑑 ,

a sum of 𝑑 terms, each of which is +1 or −1 with equal probability, independently of the others. Each term has mean 0 and variance 1, so the sum has mean 0 and, since variances of independent quantities add, variance 𝑑, so that its standard deviation is √𝑑. The cosine of the angle between the two vectors is the dot product divided by the two lengths,

这是 𝑑 项之和，每一项都独立地以相等概率取 +1 或 −1。每一项均值为 0、方差为 1，所以和的均值为 0，并且由于独立量的方差相加，方差为 𝑑，于是其标准差为 √𝑑。两个向量夹角的余弦是点积除以两个长度，

cos 𝜃 = 𝐱 ⋅ 𝐲 √𝑑 √𝑑 = 𝐱 ⋅ 𝐲 𝑑 ,

with mean 0 and standard deviation √𝑑/𝑑 = 1/√𝑑. The dot product grows like √𝑑, the lengths it is divided by like √𝑑 each, and so the cosine shrinks like 1/√𝑑. By Chebyshev,

其均值为 0，标准差为 √𝑑/𝑑 = 1/√𝑑。点积按 √𝑑 增长，作为除数的两个长度各按 √𝑑 增长，所以余弦按 1/√𝑑 缩小。由切比雪夫不等式，

𝑃(| cos 𝜃| ≥ 𝑡) ≤ 1/𝑑 𝑡 2 = 1 𝑑 𝑡2 .

In ℝ 1000, with 𝑡 = 1 10 , at least nine pairs in ten have | cos 𝜃| < 0.1, which puts the angle within 6 ∘ of a right angle. In ℝ 10,000 the typical cosine is 0.01, and a cosine as large as 0.05 turns up at most four times in a hundred. This is the first paradox, with a rate attached: in high dimension, the right angle is the default.

在 ℝ 1000 中，取 𝑡 = 1 10 ，十对中至少九对有 | cos 𝜃| < 0.1，这使夹角与直角相差不到 6 ∘ 。在 ℝ 10,000 中，典型的余弦是 0.01，而高达 0.05 的余弦至多每百次出现四次。这就是第一个悖论，附带了一个速率：在高维中，直角是默认情形。

10

−10 figure 35.1. Five walks of 100 coin tosses (grey), and ±√𝑡, the standard deviation after 𝑡 steps. The same sum describes a walk, for a walker lost in fog, who takes 𝑑 steps, each one pace for ward or one pace back by the toss of a coin, ends up about √𝑑 paces from the start, having covered about 1/√𝑑 of the distance walked. The dot prod uct of two unrelated vectors is such a walk: each coordinate pushes the total one way or the other, the pushes mostly cancel, and what survives is the size of a random walk of 𝑑 steps, small beside the 𝑑 that perfect agreement would produce. Read in the space of word vectors, it says that vectors with nothing in common, like independent random ones, stand at nearly right angles.

−10 图 35.1. 五次 100 次投掷的行走（灰色），以及 ±√𝑡，即 𝑡 步后的标准差。同一个和也描述一个在雾中迷路的行者的行走：他走 𝑑 步，每步由投硬币决定向前一步或向后一步，最终距起点约 √𝑑 步，只走过路程的约 1/√𝑑。两个无关向量的点积就是这样一次行走：每个坐标把总和往这边或那边推，这些推力大多相互抵消，留下来的是 𝑑 步随机行走的规模，与完全一致会产生的 𝑑 相比很小。放在词向量的空间里读，它说的是毫无共同之处的东西——比如独立的随机向量——几乎成直角。

262


<!-- Page 271 -->
![page 271](images/image-298.png)

end of prophecy

Too large. The raw dot product of two unrelated vectors in ℝ 𝑑 is not small but of size √𝑑, which for 𝑑 in the hundreds is in the tens. Scores of that size, fed to a softmax, run it

太大。ℝ 𝑑 中两个无关向量的原始点积并不小，而是有 √𝑑 的量级，当 𝑑 有几百时就是几十。把这种量级的分数喂给 softmax，会让它运行得

cold, pressed against a vertex where it hardly responds. Dividing such scores by √𝑑 brings them back to a size near 1, which is exactly what language models do.

冷淡，被压在一个顶点上，几乎不响应。把这些分数除以 √𝑑，就把它们带回接近 1 的量级，这正是语言模型所做的。

p inball
弹球

1 8 28 56 70 56 28 8 1 figure 35.2. A board of pegs laid out as Pascal’s triangle, with one path. The bins fill in proportion to row eight. Where the walker ends is governed by the triangle. After 𝑑 steps, 𝑘 of them forward and 𝑑 − 𝑘 back, the walker stands at 2𝑘 − 𝑑, and since ( 𝑑 𝑘 ) of the 2 𝑑 equally likely sequences of steps have exactly 𝑘 forward, the chance of standing there is ( 𝑑 𝑘 )/2𝑑 . The distribution of positions after 𝑑 steps is row 𝑑 of Pascal’s triangle, divided by the sum of the row. In 1874 Galton showed the Royal Institution a board on which balls fall through rows of pegs set out like the triangle, each ball knocked left or right at every peg as if by a coin, so that the bins at the bottom fill in the proportions of a row. After an even number 𝑑 of steps the likeliest place for the walker is back at the start, with chance( 𝑑 𝑑/2)/2𝑑 . That chance shrinks as 𝑑 grows, and in a way that nothing about coins would suggest:

1 8 28 56 70 56 28 8 1 图 35.2. 一块按帕斯卡三角形排列钉子的板，画有一条路径。箱子按第八行的比例填满。行者的落点由三角形支配。走了 𝑑 步后，其中 𝑘 步向前、𝑑 − 𝑘 步向后，行者位于 2𝑘 − 𝑑，而由于 2 𝑑 个等可能的步序中有 ( 𝑑 𝑘 ) 个恰好 𝑘 步向前，站在那里的机会是 ( 𝑑 𝑘 )/2𝑑 。𝑑 步后位置的分布是帕斯卡三角形第 𝑑 行除以该行之和。1874 年，高尔顿向皇家研究院展示了一块板：小球穿过按三角形排列的钉子行落下，每颗球在每根钉子上都像被硬币决定一样被拨向左或右，于是底部的箱子按某一行的比例填满。走了偶数步 𝑑 后，行者最可能的位置是回到起点，机会为( 𝑑 𝑑/2)/2𝑑 。这个机会随 𝑑 增长而缩小，其方式毫无硬币的迹象：

1 2 𝑑 ( 𝑑 𝑑/2 ) ≈ √ 2 𝜋𝑑 .

For 𝑑 = 10 the two sides are 0.2461 and 0.2523, for 𝑑 = 100 they are 0.07959 and 0.07979, and for 𝑑 = 1000 they are 0.025225 and 0.025231. De Moivre found the form of this approximation in 1733, and his friend James Stirling supplied its constant, which de Moivre described as the square root of the circumference of a circle of radius 1: a count of coin tosses had produced 𝜋. It enters through the factorials. The middle entry of the row is 𝑑!/((𝑑/2)!) 2 , and Stirling’s approximation, stated here without proof,

当 𝑑 = 10 时，两边是 0.2461 和 0.2523；当 𝑑 = 100 时是 0.07959 和 0.07979；当 𝑑 = 1000 时是 0.025225 和 0.025231。德·莫弗在 1733 年发现了这个近似的形式，他的朋友詹姆斯·斯特林给出了它的常数，德·莫弗把它描述为半径 1 的圆周长的平方根：对硬币投掷的计数竟产生了 𝜋。它通过阶乘进入。该行的中间项是 𝑑!/((𝑑/2)!) 2 ，而斯特林近似——这里不加证明地陈述——

𝑛! ≈ √2𝜋𝑛 ( 𝑛 𝑒 ) 𝑛 ,

put into the middle entry, gives de Moivre’s √2/(𝜋𝑑). The 𝜋 in it is the 𝜋 of the bell, carried into the factorials by the integral that defines them. The same formula says how far a count of runs falls short. A fair coin tossed a thousand times has 2 1000 equally likely

代入中间项，给出德·莫弗的 √2/(𝜋𝑑)。其中的 𝜋 是钟形的 𝜋，由定义阶乘的积分带进阶乘。同一个公式也说明了对连续次数序列的计数差了多少。一枚公平硬币抛一千次，有 2 1000 个等可能的

runs, and the logarithm of the number with exactly five hundred heads, the middle entry of row 1000, is 689.5, against 1000 ln 2 = 693.1. The shortfall is 1 2 ln(500𝜋) ≈ 3.68, the logarithm of √𝜋𝑑/2 at 𝑑 = 1000.

序列，其中恰好五百次正面的序列数——第 1000 行的中间项——的对数是 689.5，而 1000 ln 2 = 693.1。差额是 1 2 ln(500𝜋) ≈ 3.68，即在 𝑑 = 1000 时 √𝜋𝑑/2 的对数。

263


<!-- Page 272 -->

chapter 35

Seen whole, these are the rows that settled onto a bell when they counted heads: centered on the start and squeezed sideways by √𝑑, the walker’s typical distance, they settle onto the normal density 𝑒 −𝑥 2 /2/√2𝜋, and de Moivre’s formula fixes its top, since the

整体来看，这些就是在计数正面时收敛到钟形的那些行：以起点为中心，按行者的典型距离 √𝑑 横向压缩，它们收敛到正态密度 𝑒 −𝑥 2 /2/√2𝜋，而德·莫弗的公式确定了它的顶端，因为

middle bar, of width 2/√𝑑 and area √2/(𝜋𝑑), has height 1/√2𝜋.

中间那根条形宽 2/√𝑑、面积 √2/(𝜋𝑑)，所以高度为 1/√2𝜋。

law of averages
平均律

The addition of variances says how far the average of a mini-batch strays from the mean, and in what sense a mean is a long-run average. Let 𝑓1 , … , 𝑓𝛣 be independent random variables, each with mean 𝜇 and variance 𝑣, and let 𝑓̄be their average. By linearity 𝑓̄has mean 𝜇, and its variance is that of the sum, 𝐵𝑣, divided by 𝐵 2 , since dividing a quantity by 𝐵 divides its variance by 𝐵 2 :

方差相加律说明一个小批量的均值偏离均值多远，以及均值在何种意义上是长期平均。设 𝑓1 , … , 𝑓𝛣 是独立随机变量，每个均值为 𝜇、方差为 𝑣，令 𝑓̄为它们的平均值。由线性性，𝑓̄的均值为 𝜇，其方差是和的方差 𝐵𝑣 除以 𝐵 2 ，因为把一个量除以 𝐵 会使其方差除以 𝐵 2 ：

𝕍(𝑓) = ̄ 𝑣 𝐵 . The same holds for random vectors, whose variance is the sum of the variances of their entries. This is the second property claimed for mini-batches: the average squared distance of a mini-batch gradient from the true gradient is 1/𝐵 times that of a single example’s gradient. For the teacher’s five students at 𝑦 = 𝑥, a single student’s gradient scattered by about 42, so a mini-batch of 𝐵 students drawn independently scatters by about 42/𝐵. The standard deviation, a distance rather than a squared one, falls only like 1/√𝐵, so that four times the batch only halves the typical distance. Chebyshev turns the shrinking variance into a statement about every average:

𝕍(𝑓) = ̄ 𝑣 𝐵 。对随机向量同样成立，其方差是各元素方差之和。这就是对小批量声称的第二条性质：小批量梯度与真实梯度的平均平方距离，是单个样本梯度平方距离的 1/𝐵。对老师在 𝑦 = 𝑥 处的五个学生，单个学生的梯度散布约 42，所以由 𝐵 个独立抽取的学生组成的小批量散布约 42/𝐵。标准差是距离而非平方距离，只按 1/√𝐵 下降，所以批量扩大四倍只把典型距离减半。切比雪夫把缩小的方差变成关于每个平均值的陈述：

𝑃(|𝑓 − 𝜇| ≥ 𝑡) ≤ ̄ 𝑣 𝐵 𝑡2 ,

which goes to zero as 𝐵 grows, for every fixed 𝑡. The average of many independent draws is, with probability as close to 1 as one likes, as close to the mean as one likes. This is the law of large numbers, proved for coins by Bernoulli in his Ars Conjectandi, published in 1713, and it is the exact sense in which a mean is a long-run average. For a fair die, with mean 3.5 and variance 35/12, the average of ten thousand rolls lies within 0.1 of 3.5 with probability at least 1 − (35/12)/(10,000 × 0.01) ≈ 0.97.

它随 𝐵 增长趋于零，对每个固定的 𝑡 都成立。许多独立抽取的平均值，能以任意接近 1 的概率，任意接近均值。这就是大数定律，伯努利在其 1713 年出版的《猜度术》中对硬币作了证明；它正是均值作为长期平均的精确含义。对一颗公平骰子，均值为 3.5、方差为 35/12，一万次投掷的平均值落在 3.5 的 0.1 之内的概率至少为 1 − (35/12)/(10,000 × 0.01) ≈ 0.97。

trop ics
球面

The second paradox concerns the sphere itself and not the vertices of a cube. A point is chosen on the unit sphere of ℝ 𝑑 at randomwhen every region of the sphere has probability in proportion to its area, and the normal distribution makes such a point. With each of 𝑑 coordinates drawn from it independently, the vector 𝐱 they form has for its density the product of their 𝑑 densities, as independent quantities have the product of their distributions: 1 (2𝜋)𝑑/2 𝑒 −𝑥 2 1 /2 ⋯ 𝑒 −𝑥 2 𝑑 /2 = 1 (2𝜋)𝑑/2 𝑒 −‖𝐱‖2 /2 .

第二个悖论关乎球面本身，而非立方体的顶点。当选中的方式使球面上每个区域的概率与其面积成正比时，就说在 ℝ 𝑑 的单位球面上随机选了一点，而正态分布造就这样一点。把 𝑑 个坐标各自独立地从它抽取，它们构成的向量 𝐱 的密度是这 𝑑 个密度的乘积，因为独立量的分布相乘：1 (2𝜋)𝑑/2 𝑒 −𝑥 2 1 /2 ⋯ 𝑒 −𝑥 2 𝑑 /2 = 1 (2𝜋)𝑑/2 𝑒 −‖𝐱‖2 /2 。

264


<!-- Page 273 -->

end of prophecy

The density depends on the length of 𝐱 and on nothing else, so every rotation and every reflection of ℝ 𝑑 , which keep lengths, leave it unchanged, and with no direction favored, 𝐱/‖𝐱‖ is a point of the unit sphere chosen at random. Expectations for that point are integrals, and they keep the two properties the argument uses: expectation is linear, and a symmetry of the sphere, which carries each region to a region of the same area, does not change it.

这个密度只依赖于 𝐱 的长度，别无其他，所以 ℝ 𝑑 的每个旋转和每个反射——它们保持长度——都不改变它；由于不偏爱任何方向，𝐱/‖𝐱‖ 就是从单位球面上随机选取的一点。对该点的期望是积分，并且保持论证所用的两条性质：期望是线性的，而球面的对称性——把每个区域送到面积相同的区域——不改变期望。

−1 0 1 𝑑 = 3 𝑑 = 10 𝑑 = 100

cosine of the angle

figure 35.3. The density of the cosine between a fixed and a random direction: flat at 1 2 in ℝ 3 (dotted), crowding toward 0 in ℝ 10 (black), and in ℝ 100 nearly all within 0.2 of 0. Let 𝐯 be a random point of the unit sphere. Re versing the sign of the first coordinate is a reflection, which carries the sphere to itself, so 𝑣1 and −𝑣1 have the same expectation, which must be 0. The same reflection reverses 𝑣1 𝑣2 , so that has expectation 0 too, and so does 𝑣𝑖 𝑣𝑗 for every pair 𝑖 ≠ 𝑗. Exchanging two coordinates is also a symmetry of the sphere, so the expectations of 𝑣 2 1 , 𝑣 2 2 , … , 𝑣 2 𝑑 are all equal, and since they add up to the expectation of 𝑣 2 1 + ⋯ + 𝑣2 𝑑 , which is 1 for every point of the unit sphere, each is 1/𝑑. For any fixed unit vector 𝐮, the dot product 𝐮 ⋅ 𝐯 has mean ∑𝑖 𝑢𝑖𝔼\[𝑣𝑖 \] = 0 and variance

图 35.3. 固定方向与随机方向之间夹角余弦的密度：在 ℝ 3 中平坦于 1 2 （虚线），在 ℝ 10 中向 0 聚集（黑色），在 ℝ 100 中几乎全部落在 0 的 0.2 之内。令 𝐯 为单位球面上的随机点。翻转第一个坐标的符号是一个反射，它把球面映回自身，所以 𝑣1 与 −𝑣1 有相同的期望，而该期望必为 0。同一个反射也翻转 𝑣1 𝑣2 ，所以它的期望也为 0；对每个 𝑖 ≠ 𝑗，𝑣𝑖 𝑣𝑗 的期望同样为 0。交换两个坐标也是球面的一种对称性，所以 𝑣 2 1 、𝑣 2 2 、… 、𝑣 2 𝑑 的期望都相等；由于它们加起来是 𝑣 2 1 + ⋯ + 𝑣2 𝑑 的期望——对单位球面上的每一点这都是 1——所以每一个都是 1/𝑑。对任意固定的单位向量 𝐮，点积 𝐮 ⋅ 𝐯 的均值为 ∑𝑖 𝑢𝑖𝔼\[𝑣𝑖 \] = 0，方差为

𝔼\[(𝐮 ⋅ 𝐯)2 \] = ∑ 𝑖,𝑗 𝑢𝑖 𝑢𝑗 𝔼\[𝑣𝑖 𝑣𝑗 \] = ∑ 𝑖 𝑢 2 𝑖 1 𝑑 = 1 𝑑 .

The cosine between a fixed direction and a random one has standard deviation 1/√𝑑, as it did for random signs, and by Chebyshev

固定方向与随机方向之间的余弦，其标准差和随机符号情形一样是 1/√𝑑，由切比雪夫不等式

𝑃(|𝐮 ⋅ 𝐯| ≥ 𝑡) ≤ 1 𝑑 𝑡2 .

The points with 𝐮 ⋅ 𝐯 = 0 form theequator of the sphere perpendicular to 𝐮, and |𝐮 ⋅ 𝐯| is the height of 𝐯 above or below it. In ℝ 1000, at least nine tenths of the sphere’s area lies

满足 𝐮 ⋅ 𝐯 = 0 的点构成垂直于 𝐮 的球面赤道，而 |𝐮 ⋅ 𝐯| 是 𝐯 在它上方或下方的高度。在 ℝ 1000 中，球面面积至少有十分之九落在

within a height of 0.1 of that equator, and since 𝐮 was any unit vector, the same is true of every equator, each named in advance, and this is the second paradox. No point lies near all of them, since every point is a pole of one. The argument also checks itself in a case where the answer was already known. In ℝ 3 , Archimedes proved that a sphere and the cylinder wrapped around it have equal areas between any two horizontal planes, so the height of a random point of the sphere has density 1 2 everywhere between −1 and 1. Its variance is ∫ 1 −1 1 2 𝑡 2 𝑑𝑡 = 1 3 , which is 1/𝑑 for 𝑑 = 3.

该赤道高度 0.1 的范围之内；由于 𝐮 是任意单位向量，对每一条事先指定的赤道也是如此，这就是第二个悖论。没有任何点靠近所有这些赤道，因为每个点都是其中一条的极点。这个论证还在答案已知的情形中作了自我检验。在 ℝ 3 中，阿基米德证明球面与包住它的圆柱在任意两个水平面之间的面积相等，所以球面上随机点的高度在 −1 与 1 之间处处密度为 1 2 。其方差为 ∫ 1 −1 1 2 𝑡 2 𝑑𝑡 = 1 3 ，当 𝑑 = 3 时正是 1/𝑑。

the crust
外壳

The third paradox needed chance only to say what at random means, that a point chosen at random in the ball falls in a region with a chance equal to that region’s share of the

第三个悖论只需要机会来说明“随机”是什么意思：在球体中随机选取的点落在某个区域的概率，等于该区域所占的

265


<!-- Page 274 -->
![page 274](images/image-299.png)

chapter 35

volume. The ball of radius 1 − 𝜀 is the unit ball shrunk by 1 − 𝜀 in each of 𝑑 directions, so it holds the fraction (1 − 𝜀)𝑑 of the unit ball’s volume, close to 𝑒 −𝜀𝑑 in high dimension, and one inequality turns the estimate into a clean guarantee: since 1 − 𝜀 ≤ 𝑒−𝜀 , (1 − 𝜀)𝑑 ≤ 𝑒−𝜀𝑑 , for every 𝜀 between 0 and 1 and every dimension 𝑑, and the bound collapses as 𝑑 grows. In ℝ 1000, the ball of radius 0.99 holds less than one part in twenty thousand of the unit ball, and the rest, all but 0.004 percent of the volume, lies in the crust between radius 0.99 and radius 1. What chance adds is that random vectors share the fact: a random sign vector lies on the sphere of radius √𝑑 exactly, and a random vector whose 𝑑 entries are independent, each with mean 0 and variance 1, and whose squares have a finite variance 𝑣 (for random signs 𝑣 = 0, since every square is 1), has squared length with mean 𝑑 and, by the same addition of variances, variance 𝑣𝑑, whose square root is small beside 𝑑, so that its length too lies close to √𝑑 in proportion, in a thin shell. For the normal distribution the shell can be seen directly. A vector whose 𝑑 entries

体积份额。半径为 1 − 𝜀 的球是单位球在 𝑑 个方向上各缩小 1 − 𝜀 倍所得，所以它占有单位球体积的 (1 − 𝜀)𝑑 份额，在高维中接近 𝑒 −𝜀𝑑 ，而一个不等式把这个估计变成干净的保证：由于 1 − 𝜀 ≤ 𝑒−𝜀 ，对 0 与 1 之间的每个 𝜀 和每个维数 𝑑 都有 (1 − 𝜀)𝑑 ≤ 𝑒−𝜀𝑑 ，并且这个界随 𝑑 增长而坍缩。在 ℝ 1000 中，半径 0.99 的球所占不到单位球的两万分之一，其余——除 0.004 个百分点外的全部体积——都在半径 0.99 与半径 1 之间的外壳里。机会增添的是：随机向量共有这个事实。随机符号向量恰好落在半径 √𝑑 的球面上；而一个其 𝑑 个元素相互独立、每个均值为 0、方差为 1，且这些元素的平方具有有限方差 𝑣 的随机向量（对随机符号 𝑣 = 0，因为每个平方都是 1），其平方长度均值为 𝑑，并由同样的方差相加律得到方差 𝑣𝑑，其平方根相对 𝑑 很小，所以它的长度也按比例接近 √𝑑，落在一个薄壳里。对正态分布，这个壳可以直接看出来。一个其 𝑑 个元素

are drawn from it independently has the density 𝑒 −‖𝐱‖2 /2/(2𝜋)𝑑/2, largest at the origin

独立地从它抽取的向量，其密度为 𝑒 −‖𝐱‖2 /2/(2𝜋)𝑑/2，在原点最大，

and smaller at every distance from it. The ball of radius 𝑟 grows by its boundary, a shell of volume about 𝑑 𝑉𝑑 𝑟 𝑑−1 𝑑𝑟, so the probability that the length falls between 𝑟 and 𝑟 + 𝑑𝑟 is

而在离原点任意距离处都更小。半径为 𝑟 的球随其边界增长，增加一个体积约为 𝑑 𝑉𝑑 𝑟 𝑑−1 𝑑𝑟 的壳，所以长度落在 𝑟 与 𝑟 + 𝑑𝑟 之间的概率是

proportional to 𝑟 𝑑−1 𝑒 −𝑟 2 /2 𝑑𝑟.

正比于 𝑟 𝑑−1 𝑒 −𝑟 2 /2 𝑑𝑟。

The power climbs and the exponential falls, and their product is largest where its logarithm, (𝑑 − 1)ln 𝑟 − 𝑟 2 /2, has derivative zero, at 𝑟 = √𝑑 − 1. Near the origin the density is large and the volume small; far out the volume is large and the density small. In ℝ 1000, nineteen

幂上升而指数下降，它们的乘积在其对数 (𝑑 − 1)ln 𝑟 − 𝑟 2 /2 导数为零处最大，即 𝑟 = √𝑑 − 1。在原点附近密度大、体积小；在远处体积大、密度小。在 ℝ 1000 中，二十个

such vectors in twenty have length between 30.2 and 33.0, and the chance of a length below 10 is less than 10−300 . Where the density is largest, there is almost no probability.

这样的向量中有十九个长度在 30.2 与 33.0 之间，而长度低于 10 的概率小于 10−300 。在密度最大的地方，几乎没有概率。

cos ines
余弦

1.90 0.63

figure 35.4. The five students, centered, and the ellipse whose semi-axes are the standard deviations along the principal directions, 1.90 and 0.63. The cross term met in adding variances deserves its name. For two random variables 𝑓 and 𝑔 with means 𝜇 and 𝜈, the covariance is

图 35.4. 五位学生，中心化之后，以及以主方向上的标准差 1.90 和 0.63 为半轴的椭圆。方差相加时遇到的交叉项名副其实。对均值为 𝜇 和 𝜈 的两个随机变量 𝑓 和 𝑔，协方差是

cov(𝑓, 𝑔) = 𝔼\[(𝑓 − 𝜇)(𝑔 − 𝜈)\],

positive when the two tend to stray from their means in the same direction, negative when they tend to stray in opposite directions, zero when neither tendency wins. In these terms

当两者倾向于朝同一方向偏离各自均值时为正，倾向于朝相反方向偏离时为负，两种倾向都不占优时为零。用这些术语说

𝕍(𝑓 + 𝑔) = 𝕍(𝑓) + 𝕍(𝑔) + 2 cov(𝑓, 𝑔),

and the covariance of a quantity with itself is its variance.

一个量与其自身的协方差就是它的方差。

266


<!-- Page 275 -->
![page 275](images/image-300.png)
![page 275](images/image-301.png)

end of prophecy

For data, the distribution is uniform. With one of the five students chosen at random, and 𝑓 and 𝑔 the two quiz scores, the centered scores are the columns𝐭 = (−2, −1, 0, 1, 2)T and 𝐬 = (−1, −2, 0, 2, 1)T of ℝ 5 , one entry per student, and every expectation is an average over the five:

对数据而言，分布是均匀的。随机选中五位学生之一，以 𝑓 和 𝑔 为两次测验的成绩，中心化后的成绩是 ℝ 5 的列向量𝐭 = (−2, −1, 0, 1, 2)T 和 𝐬 = (−1, −2, 0, 2, 1)T ，每个学生一项，而每个期望都是对这五人的平均：

𝕍(𝑓) = 1 5 𝐭 ⋅ 𝐭 = 2, 𝕍(𝑔) = 1 5 𝐬 ⋅ 𝐬 = 2, cov(𝑓, 𝑔) = 1 5 𝐭 ⋅ 𝐬 = 8 5 = 1.6.

With each centered column put on the scale of 1/√5, as 𝐭 = 𝐭/ ̃ √5 and ̃𝐬 = 𝐬/√5, the variance is a squared length, the standard deviation is a length, and the covariance is a dot product, all of ordinary vectors in ℝ 5 , and the correlation, the covariance divided by the two standard deviations, is

把每个中心化列向量按 1/√5 的尺度放置，如 𝐭 = 𝐭/ ̃ √5 和 ̃𝐬 = 𝐬/√5，方差就成了平方长度，标准差成了长度，协方差成了点积，全都是 ℝ 5 中普通向量的量；而相关系数，即协方差除以两个标准差，是

corr(𝑓, 𝑔) = cov(𝑓, 𝑔) √𝕍(𝑓) √𝕍(𝑔) = 𝐭 ⋅ ̃𝐬 ̃ ‖𝐭‖ ‖ ̃𝐬‖ ̃ = cos 𝜃,

the cosine of the angle between the two centered columns of scores. For the class it is 1.6/2 = 0.8, an angle of about 37∘ in ℝ 5 . That correlations lie between −1 and 1 is the fact that cosines do. Two quantities are uncorrelated exactly when their centered columns are perpendicular, and a quantity equally likely to be −1, 0, or 1, set beside its own square, shows that perpendicular is not independent. Correlation is not causation, but it is cosine similarity.

两个中心化成绩列向量之间夹角的余弦。对这个班，它是 1.6/2 = 0.8，在 ℝ 5 中约为 37∘ 的角。相关系数落在 −1 与 1 之间，正是余弦的事实。两个量不相关，当且仅当它们的中心化列向量相互垂直；而一个等可能取 −1、0 或 1 的量，与它自己的平方并列，表明垂直并不等于独立。相关性不是因果性，但它是余弦相似度。

1 5 𝐀 T

𝐀 𝐂

figure 35.5. The covariance matrix 𝐂 = 1 5𝚨𝚨T as a table of dot products: the centered first scores against the centered second, over 5, give 1.6. The portrait. With the centered points placed as the columns of the 2 × 5 matrix 𝐀, as for the best-fitting line, the product 𝐀𝐀T collects every dot product among its rows, the kind of table that 𝐀 T𝐀 held in the normal equations, and divided by the number of points the table is the covariance matrix, 𝐂 = 1 5 𝐀𝐀T = \[ 2 1.6 1.6 2 \],

图 35.5. 协方差矩阵 𝐂 = 1 5𝚨𝚨T 作为点积表：中心化后的第一次成绩与中心化后的第二次成绩，除以 5，得到 1.6。画像。把中心化后的点作为 2 × 5 矩阵 𝐀 的各列放置，一如求最佳拟合直线时那样，乘积 𝐀𝐀T 收集了它的各行之间的一切点积，这正是正规方程中 𝐀 T𝐀 所持的那种表；除以点数后，该表就是协方差矩阵，𝐂 = 1 5 𝐀𝐀T = \[ 2 1.6 1.6 2 \],

with the variances on the diagonal and the covariance off it. It is symmetric, as every covariance matrix is, since the covariance of 𝑓 with 𝑔 is the covariance of 𝑔 with 𝑓. One small matrix holds every variance and covariance of the class, and for data with a thousand features the covariance matrix is 1000 × 1000 and holds all of them just as completely. The variance of the class along a unit direction 𝐮, the variance of the coordinates 𝐮 ⋅ 𝐱𝑗 of the five centered points, is 1 5 ‖𝐀T 𝐮‖2 . For this cloud ‖𝐀T 𝐮‖2 has its largest value,

对角线上是方差，非对角线上是协方差。它是对称的，正如每个协方差矩阵都是对称的，因为 𝑓 与 𝑔 的协方差就是 𝑔 与 𝑓 的协方差。一个小矩阵容纳了这个班所有的方差和协方差；对有一千个特征的数据，协方差矩阵是 1000 × 1000，同样完整地容纳着它们全部。这个班沿单位方向 𝐮 的方差，即五个中心化点的坐标 𝐮 ⋅ 𝐱𝑗 的方差，是 1 5 ‖𝐀T 𝐮‖2 。对这团点，‖𝐀T 𝐮‖2 取最大值时

𝜎 2 1 = 18, along 𝐮1 , and its smallest, 𝜎 2 2 = 2, along 𝐮2 . The variances along the principal directions are therefore 18/5 = 3.6 and 2/5 = 0.4, and the standard deviations are

𝜎 2 1 = 18，沿 𝐮1 方向，而最小的 𝜎 2 2 = 2 沿 𝐮2 方向。因此沿主方向的方差是 18/5 = 3.6 和 2/5 = 0.4，标准差是

𝜎1 √5 ≈ 1.90, 𝜎2 √5 ≈ 0.63.

标准差是 𝜎1 √5 ≈ 1.90，𝜎2 √5 ≈ 0.63。

The singular values of a centered data matrix, divided by the square root of the number of points, are the standard deviations of the data along its principal directions. The ellipse

中心化数据矩阵的奇异值除以点数的平方根，就是数据沿其主方向的标准差。那条

267


<!-- Page 276 -->

chapter 35

that bounds the image of the unit sphere under the matrix 𝐀/√5 has exactly these for its semi-axes (Figure 35.4), and principal component analysis, which kept the directions of largest singular value, kept the directions of greatest variance. The two variances along the principal directions add up to 3.6 + 0.4 = 4, the sum of the two variances on the diagonal of 𝐂, since turning the axes changes how the total is divided and not the total.

椭圆作为矩阵 𝐀/√5 把单位球面映成的像的边界，其半轴恰是这些值（图 35.4）；而主成分分析保留了奇异值最大的方向，也就是方差最大的方向。沿主方向的两个方差相加为 3.6 + 0.4 = 4，即 𝐂 对角线上两个方差之和，因为转动坐标轴改变的是总量的分配方式，而不是总量。

curse & bless ing
诅咒与祝福

The curse. To fill a cube of ℝ 𝑑 with sample points, so that every point of the cube is

诅咒。要用样本点填满 ℝ 𝑑 的一个立方体，使得立方体中每一点都

within a tenth of its side from one of them, takes more than 10𝑑 points once 𝑑 is past a dozen. For a picture of a digit, 28 pixels on a side, 𝑑 = 784, and 10784 is a number with no physical meaning. Whoever must fill a space of high dimension, by sampling it, searching it, or covering it, is defeated before starting, and the name for this, from the dynamic programming of Richard Bellman in the 1950s, is the curse of dimensionality. The blessing. Whoever needs only to spread out in such a space is rewarded. A space ℝ 𝑑 has room for only 𝑑 directions that are exactly perpendicular to one another. Relax exactly to nearly, and the number of directions becomes enormous. Chebyshev is too blunt to show how enormous, but a sharper inequality, proved by other means, bounds the chance that a fixed and a random unit vector have | cos 𝜃| ≥ 𝑡 by 2𝑒−𝑑𝑡2 /2. The bound has the

距离其中某点不超过边长的十分之一，一旦 𝑑 超过十几，所需点数就超过 10𝑑 。对一张数字图片，每边 28 个像素，𝑑 = 784，而 10784 是一个没有物理意义的数。凡是要通过抽样、搜索或覆盖来填满一个高维空间的人，还未开始就已失败；这个说法来自理查德·贝尔曼在 20 世纪 50 年代的动态规划，叫作维度灾难。祝福。而只需要在这样的空间中散开的人，则会得到回报。空间 ℝ 𝑑 只能容纳 𝑑 个彼此恰好垂直的方向。把“恰好”放宽为“几乎”，方向的数量就变得巨大。切比雪夫太钝，看不出有多巨大，但另一个用别的方法证明的更锐利的不等式，把一个固定单位向量和一个随机单位向量满足 | cos 𝜃| ≥ 𝑡 的概率界定为 2𝑒−𝑑𝑡2 /2。这个界具有

shape of the bell’s tails, as it should, since the cosine has nearly the normal distribution with variance 1/𝑑, and it falls exponentially in 𝑑 where Chebyshev’s falls only like 1/𝑑. Among 𝑚 random directions there are fewer than 𝑚 2 /2 pairs, and the probability that some pair fails is at most the sum of the probabilities that each pair fails, since the quantity that is 1 when some pair fails is never more than the sum of the quantities that are 1 when a particular pair does. The chance of any failure at all is therefore at most

钟形尾部的形状，理应如此，因为余弦几乎服从方差为 1/𝑑 的正态分布；它随 𝑑 指数下降，而切比雪夫的界只按 1/𝑑 下降。在 𝑚 个随机方向中，配对少于 𝑚 2 /2 对，而某一对失败的概率至多是各对失败概率之和，因为当某一对失败时取值为 1 的量，绝不超过各对分别失败时取值为 1 的那些量之和。因此任何失败的概率至多为

𝑚 2 2 ⋅ 2𝑒−𝑑𝑡2 /2 = 𝑚 2 𝑒 −𝑑𝑡2 /2 ,

which is less than 1 whenever 𝑚 is less than 𝑒 𝑑𝑡2 /4, and a chance of failure less than one

只要 𝑚 小于 𝑒 𝑑𝑡2 /4，这个值就小于 1，而失败概率小于一

means that some choice succeeds. In ℝ 1024, with 𝑡 = 0.22, that is more than two hundred

意味着存在某种选择成功。在 ℝ 1024 中，取 𝑡 = 0.22，这超过二十

thousand directions, every pair within 13∘ of a right angle: room for every word of a large vocabulary, each one nearly unrelated to all the others, in a space of a thousand dimensions, and language models store their words in spaces of thousands of dimensions.

万个方向，每一对都与直角相差不到 13∘ ：在一千维的空间里，为大词表中的每个词都留出了位置，每个词都几乎与其他所有词无关；而语言模型正是把词存放在数千维的空间中。

268


<!-- Page 277 -->

interlude
