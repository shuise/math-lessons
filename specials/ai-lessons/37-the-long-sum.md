# The Long Sum
漫长的求和

E very distribution in this book has been a list: ten probabilities for ten digits, six for the faces of a die, fifty thousand for the words that might come next, each a column of numbers that are never negative and add up to one. Among them is the count of heads in 𝑛 tosses of a fair coin, whose distribution is row 𝑛 of Pascal’s triangle divided by the sum of the row, with mean 𝑛/2 and standard deviation √𝑛/2, and whose rows can be drawn as bars, one for each count, every bar as wide as one count and as tall as its probability. Centered on the mean, squeezed sideways by the standard deviation and stretched upward by the same factor, so that each bar keeps its probability as its area, the rows for 4, 16 and 64 tosses settle onto a single shape, a bell, which their bars, ever more numerous and ever thinner, close in on as a curve. No list can hold that curve, since between any two of its points lie infinitely many others, and the chance it gives a stretch of values is the area beneath it above that stretch, as the chance of a stretch of counts was the area of its bars. A quantity that can take any value in a stretch of the line, such as the height of a person chosen at random from a whole people or the place where a falling ball comes to rest, has a curve of this kind in place of a list. The area beneath a curve is the oldest problem of the calculus, older than the derivative by nearly two thousand years, and it is solved by cutting a region into pieces thin enough to measure, adding the pieces, and asking what the sums close in on.

本书中每一个分布都是一张列表：十个数字对应十个概率，骰子的六个面对应六个概率，下一个可能出现的词对应五万个概率，每一个都是一列永不为负、加起来等于一的数。其中就有公平硬币投掷 𝑛 次时正面朝上的次数：它的分布是帕斯卡三角形第 𝑛 行除以该行之和，均值为 𝑛/2，标准差为 √𝑛/2；这些行可以画成条形，每个计数一根，每根的宽度等于一个计数，高度等于它的概率。以均值为中心，沿横向按标准差压缩、沿纵向按同一因子拉伸，使每根条形都把概率保持为面积，于是 4 次、16 次和 64 次投掷对应的各行收敛到同一个形状——一条钟形曲线；随着条形越来越多、越来越细，它们作为一条曲线逼近它。没有哪张列表能容纳那条曲线，因为它任意两点之间都有无穷多个别的点；它给一段数值区间的机会，就是它在这段区间上方之下的面积，正如一段计数区间的机会曾是那些条形的面积。一个能在直线的某段区间取任意值的量——比如从整个人口中随机选出的一人的身高，或一个落下的球停下的位置——就用这样一条曲线来代替列表。曲线下的面积是微积分最古老的问题，比导数早了近两千年；解法是把一个区域切成薄到可以度量的小块，把小块加起来，再问这些和收敛到什么。

sl ivers
薄片

figure 34.1. A disk cut into five rings, each nearly a strip. A disk can be built from its rings. Cut into 𝑛 rings of equal width ℎ = 𝑅/𝑛, a disk of radius𝑅has between radius(𝑘−1)ℎ and radius 𝑘ℎ a ring that is nearly a strip as long as its outer circle and as wide as ℎ, of area about 2𝜋𝑘ℎ ⋅ ℎ, and adding the 𝑛 rings gives

图 34.1. 一个圆盘被切成五个环，每个环几乎是一条带。圆盘可以由它的各个环构建出来。把半径为 𝑅 的圆盘切成 𝑛 个等宽 ℎ = 𝑅/𝑛 的环，在半径 (𝑘−1)ℎ 与半径 𝑘ℎ 之间的那个环几乎是一条带，长度等于它的外圆周长、宽度为 ℎ，面积约为 2𝜋𝑘ℎ ⋅ ℎ，把 𝑛 个环加起来得到

2𝜋ℎ2 (1 + 2 + ⋯ + 𝑛) = 2𝜋ℎ2 𝑛(𝑛 + 1) 2 = 𝜋𝑅2 (1 + 1 𝑛 ),

251 vii · 624


<!-- Page 260 -->
![page 260](images/image-278.png)
![page 260](images/image-279.png)
![page 260](images/image-280.png)
![page 260](images/image-281.png)
![page 260](images/image-282.png)
![page 260](images/image-283.png)

chapter 34

−2 0 2 4 tosses

−2 0 2 16 tosses

−2 0 2 64 tosses

figure 34.2. The count of heads in 4, 16 and 64 tosses: rows of Pascal’s triangle centered, squeezed sideways by the standard deviation and stretched upward to match, each bar’s area its probability. They close in on one curve.

图 34.2. 4 次、16 次和 64 次投掷中正面朝上的次数：帕斯卡三角形的各行取中心对齐，沿横向按标准差压缩并相应向上拉伸，每根条形的面积就是它的概率。它们收敛到同一条曲线。

since the sum of the first 𝑛 counting numbers is the triangular number 𝑛(𝑛 + 1)/2 and 𝑛ℎ = 𝑅. Each strip overstates its ring by 𝜋ℎ2 , a whisker of a whisker, and the 𝑛 of them together overstate the disk by the fraction 1/𝑛, which vanishes as the rings are made thinner. The area of the disk is 𝜋𝑅2 , and this is the law that a region grows by its boundary, read in reverse. A disk grows by a ring whose area is its circumference times its width, and here the disk is assembled from such rings, every one of them a little wrong, and all the errors together come to nothing.

因为前 𝑛 个计数数之和是三角数 𝑛(𝑛 + 1)/2，且 𝑛ℎ = 𝑅。每条带都把它的环高估了 𝜋ℎ2，微乎其微，而 𝑛 条带合起来把圆盘高估了 1/𝑛 的比例，当环变薄时这一比例消失。圆盘的面积是 𝜋𝑅2，这正是“区域随其边界增长”定律的逆读。圆盘由一个环增长而来，环的面积等于其周长乘以宽度；这里圆盘由这样的环组装而成，每一个都有些许误差，而所有误差合起来归于零。

0 1 1

𝑦 = 𝑥2

figure 34.3. Ten strips over 𝑦 = 𝑥2 , each as tall as the curve at its right edge, overstating the area by 0.05. The region under the curve 𝑦 = 𝑥 2 between 𝑥 = 0 and 𝑥 = 1, cut into 𝑛 strips of width ℎ = 1/𝑛, each bearing a rectangle as tall as the curve at the strip’s right edge, is covered by the rectangles with a little to spare, and their total area is

图 34.3. 在 𝑦 = 𝑥2 上的十条带，每一条都和曲线在它右边缘处一样高，把面积高估了 0.05。曲线 𝑦 = 𝑥 2 在 𝑥 = 0 与 𝑥 = 1 之间的区域，切成 𝑛 条宽 ℎ = 1/𝑛 的带，每根矩形条的高度等于曲线在该带右边缘处的高度，这些矩形覆盖了整个区域且略有富余，它们的总面积是

ℎ((ℎ)2 + (2ℎ)2 + ⋯ + (𝑛ℎ)2 ) = 1 2 + 22 + ⋯ + 𝑛2

𝑛 3 .

For 𝑛 = 10 this is 385/1000 = 0.385. Rectangles as tall as the curve at each strip’s left edge fall short instead, by nearly as much as the others overshoot, and their total is 0.285, so the area lies between the two. With a hundred strips the bounds are 0.32835 and 0.33835, and with a thousand they are 0.3328335 and 0.3338335. The two sums differ by exactly ℎ, the area of the tallest strip, and they close in from both sides on one number, which is 1 3 . Each lies within ℎ of it, so each is 1 3 + 𝑂(ℎ) as ℎ shrinks, which is 1 3 + 𝑂(1/𝑛) as the number of strips grows. Whatever the curve, the recipe is the same: over a stretch from 𝑎 to 𝑏, cut into strips of width ℎ, add the products of each height 𝑓(𝑥) with the width, and let ℎ shrink. When the sums close in on a single number, that number is the integral of 𝑓 from 𝑎 to 𝑏, written

当 𝑛 = 10 时，这是 385/1000 = 0.385。高度取曲线在各带左边缘处的矩形则反而不足，不足的量几乎与另一边高出的量相同，总和为 0.285，因此面积介于两者之间。用一百条带时，上下界是 0.32835 和 0.33835；用一千条带时是 0.3328335 和 0.3338335。两个和恰好相差 ℎ，即最高那根带的面积，它们从两侧逼近同一个数，即 1 3 。每个数都在它 1 3 的 ℎ 范围内，所以当 ℎ 缩小时每个都是 1 3 + 𝑂(ℎ)，也就是随着带数增加为 1 3 + 𝑂(1/𝑛)。无论曲线如何，配方都一样：在从 𝑎 到 𝑏 的区间上，切成宽 ℎ 的带，把每个高度 𝑓(𝑥) 与宽度的乘积相加，再让 ℎ 缩小。当这些和收敛到单独一个数时，那个数就是 𝑓 从 𝑎 到 𝑏 的积分，记作

∫ 𝑏

𝑎 𝑓(𝑥) 𝑑𝑥.

The integral sign1 is a stretched letter S, and it stands where the summation sign ∑ stood

积分号1 是一个被拉长的字母 S，它占据的位置正是求和号 ∑ 的位置

1The sign ∫ is a long s, the form the letter took at the start or in the middle of a word, as the Greek 𝜎 gives way to 𝜍 at the end of one. Leibniz chose it for summa, a sum, in a manuscript of 29 October 1675.

1符号 ∫ 是一个长 s，即字母在词首或词中所取的形式，正如希腊字母 𝜎 在词尾让位于 𝜍。莱布尼茨在 1675 年 10 月 29 日的一份手稿中因 summa（和）而选用了它。

252


<!-- Page 261 -->
![page 261](images/image-284.png)
![page 261](images/image-285.png)

the long sum

for a finite sum, and the 𝑑𝑥 where the width ℎ stood, so that ∫ 1 0 𝑥 2 𝑑𝑥 = 1 3 . The method is ancient, for in the third century BC Archimedes found the area of a slice cut from a parabola by a straight line, filling it with triangles: one large triangle first, then two smaller ones in the gaps it left, then four smaller still, each generation adding a quarter of the area added by the one before. The slice holds 1 + 1 4 + 1 16 + ⋯ = 4 3 times the first triangle, the sum of a geometric series of the same kind that adds halves to 1.

用于有限求和，而 𝑑𝑥 占据了原先宽度 ℎ 的位置，于是 ∫ 1 0 𝑥 2 𝑑𝑥 = 1 3 。这个方法很古老：公元前 3 世纪，阿基米德用三角形填满一条由直线从抛物线上切下的弓形，求出了它的面积：先放一个大三角形，再在它留下的空隙里放两个较小的，接着放四个更小的，每一代增加的面积都是上一代的四分之一。该弓形面积等于第一个三角形的 1 + 1 4 + 1 16 + ⋯ = 4 3 倍，这是一个几何级数的和，与逐项加半而趋于 1 的级数同类。

undo ing
逆运算

Sums of slivers give areas one at a time, and each new curve asks for a new trick of sum mation. The trick that ends the tricks is to let one end of the region move. With 𝑎 fixed, and 𝐴(𝑥) the area under 𝑓 from 𝑎 to 𝑥, the region gains, when 𝑥 moves to 𝑥 + ℎ, a strip of width ℎ whose height starts at 𝑓(𝑥) and changes only a little across so narrow a strip, so that 𝐴(𝑥 + ℎ) = 𝐴(𝑥) + 𝑓(𝑥) ℎ + 𝑂(ℎ2 ),

薄片之和一次给出一个面积，而每条新曲线都要求新的求和技巧。终结所有技巧的技巧，是让区域的一端移动。固定 𝑎，令 𝐴(𝑥) 为 𝑓 从 𝑎 到 𝑥 之下的面积；当 𝑥 移到 𝑥 + ℎ 时，区域增加一条宽 ℎ 的带，其高度从 𝑓(𝑥) 开始，在如此窄的带上变化很小，于是 𝐴(𝑥 + ℎ) = 𝐴(𝑥) + 𝑓(𝑥) ℎ + 𝑂(ℎ2 ),

where the leftover is the sliver by which the strip differs from a rectangle of height 𝑓(𝑥). The sliver is ℎ wide, and where the slope of 𝑓 stays below some number 𝑀, the curve cannot climb or fall by more than 𝑀ℎ across it, so that its area is at most 𝑀ℎ2 . That is the expansion that defines a derivative, and it says

其中余项是那条带与高为 𝑓(𝑥) 的矩形之差所形成的薄片。薄片宽 ℎ，在 𝑓 的斜率始终低于某个数 𝑀 的地方，曲线在其上上升或下降都不超过 𝑀ℎ，所以它的面积至多为 𝑀ℎ2 。这正是定义导数的展开式，它给出

𝐴 ′ (𝑥) = 𝑓(𝑥).

The area grows at a rate equal to the height of its edge, a region of the line growing by its boundary one dimension down, exactly as the disk grew by its circle.

面积增长的速率等于其边缘的高度，直线中的一个区域低一维地随其边界增长，正如圆盘随其圆周增长一样。

𝑎 𝑥 𝑥 + ℎ 𝛢(𝑥) 𝑓 𝛰(ℎ2 ) 𝑓(𝑥) ℎ

figure 34.4. What the area 𝛢(𝑥) (grey) gains as 𝑥 moves by ℎ: a rectangle of height 𝑓(𝑥), and a sliver (darker) that is 𝛰(ℎ2 ). If 𝐹 is any function with 𝐹 ′ = 𝑓, then 𝐴 − 𝐹 has derivative zero everywhere, and a function whose rate of change is zero everywhere does not change, so 𝐴(𝑥) = 𝐹(𝑥) + 𝑐 for one number 𝑐, a constant term of the kind that differentiation erases and no derivative records. At 𝑥 = 𝑎 the area is 0, so 𝑐 = −𝐹(𝑎), and at 𝑥 = 𝑏 ∫ 𝑏

图 34.4. 当 𝑥 移动 ℎ 时，面积 𝛢(𝑥)（灰色）增加的是：一个高度为 𝑓(𝑥) 的矩形，以及一个为 𝛰(ℎ2 ) 的薄片（深色）。若 𝐹 是任何满足 𝐹 ′ = 𝑓 的函数，则 𝐴 − 𝐹 处处导数为零，而一个变化率处处为零的函数不变，所以 𝐴(𝑥) = 𝐹(𝑥) + 𝑐，其中 𝑐 是某个数，即微分会抹去、导数不会记录的那类常数项。在 𝑥 = 𝑎 处面积为 0，所以 𝑐 = −𝐹(𝑎)，而在 𝑥 = 𝑏 处 ∫ 𝑏

𝑎 𝑓(𝑥) 𝑑𝑥 = 𝐹(𝑏) − 𝐹(𝑎)

This is the fundamental theorem of calculus: to find an area, find a function whose derivative is the curve, and subtract. Newton and Leibniz found it independently in the 1660s and 1670s, and with it the centuries of separate tricks for separate areas became one method. Since (𝑥3 /3)′ = 𝑥 2 , the area under 𝑥 2 from 0 to 1 is 1 3 − 0, the number the slivers closed in on. Since (𝜋𝑟2 ) ′ = 2𝜋𝑟, the rings of a disk add up to ∫ 𝑅 0 2𝜋𝑟 𝑑𝑟 = 𝜋𝑅2 . Integration is differentiation run backward. Two conventions finish the definition. Where 𝑓 is negative its strips have negative height, and the area there counts as negative. An area that runs out to infinity is the limit

这就是微积分基本定理：要求一个面积，找一个导数等于该曲线的函数，然后作差。牛顿和莱布尼茨在 17 世纪 60 年代和 70 年代各自独立发现了它，有了它，几个世纪以来针对不同面积的各式技巧合而为一。由于 (𝑥3 /3)′ = 𝑥 2 ，𝑥 2 从 0 到 1 之下的面积是 1 3 − 0，正是薄片们收敛到的那个数。由于 (𝜋𝑟2 ) ′ = 2𝜋𝑟，圆盘的环加起来是 ∫ 𝑅 0 2𝜋𝑟 𝑑𝑟 = 𝜋𝑅2 。积分就是倒过来运行的微分。还有两条约定完善了这个定义。在 𝑓 为负的地方，它的带高为负，那里的面积按负计算。延伸到无穷远的面积是那些

253


<!-- Page 262 -->
![page 262](images/image-286.png)
![page 262](images/image-287.png)

chapter 34

of areas that stop: since (−𝑒−𝑥) ′ = 𝑒 −𝑥 , ∫ 𝑏

到此为止的面积的极限：因为 (−𝑒−𝑥) ′ = 𝑒 −𝑥 ，∫ 𝑏

0 𝑒 −𝑥 𝑑𝑥 = 1 − 𝑒−𝑏 ,

which closes in on 1 as 𝑏 grows, so that ∫ ∞ 0 𝑒 −𝑥 𝑑𝑥 = 1. The region under 𝑒 −𝑥 never ends, yet it has area exactly one. Run backward, the slopes of the activation functions give their areas. The step that is 0 for negative inputs and 1 for positive ones encloses, from far to the left up to 𝑥, no area while 𝑥 is negative and the area 𝑥 once it is positive: ReLU is the area under the step. The derivative of softplus is the sigmoid, so the area under the sigmoid up to 𝑥 is ln(1 + 𝑒𝑥 ), which goes to 0 far to the left.

它随 𝑏 增大收敛到 1，于是 ∫ ∞ 0 𝑒 −𝑥 𝑑𝑥 = 1。𝑒 −𝑥 之下的区域永无尽头，然而它的面积恰好为一。倒过来运行，激活函数的斜率给出它们的面积。那个对负输入为 0、对正输入为 1 的阶跃，从极左一直到 𝑥，在 𝑥 为负时不包围任何面积，一旦为正则包围面积 𝑥：ReLU 就是阶跃之下的面积。softplus 的导数是 sigmoid，所以 sigmoid 之下直到 𝑥 的面积是 ln(1 + 𝑒𝑥 )，它在极左处趋于 0。

stretch & squash
拉伸与压扁

The logarithm has derivative 1/𝑥, and ln 1 = 0, so

对数的导数是 1/𝑥，且 ln 1 = 0，所以

ln 𝑥 = ∫ 𝑥

1 𝑑𝑡 𝑡 ,

the area under the hyperbola 𝑦 = 1/𝑡 from 1 to 𝑥, counted negative when 𝑥 is less than 1. Written this way the logarithm needs no exponential at all, and its central law can be seen in the curve itself.

即双曲线 𝑦 = 1/𝑡 从 1 到 𝑥 之下的面积，当 𝑥 小于 1 时按负计算。这样写来，对数根本不需要指数，它的核心规律可以在曲线本身中看出来。

1 2 4 1 𝑦 = 1/𝑡

figure 34.5. Under 𝑦 = 1/𝑡, the region from 1 to 2 (grey), made twice as wide and half as tall, is the region from 2 to 4. Both have area ln 2. Stretching the plane sideways by a factor 𝑎 while squashing it vertically by the same factor sends the point (𝑥, 𝑦) to (𝑎𝑥, 𝑦/𝑎), and this is the diagonal matrix with entries 𝑎 and 1/𝑎, whose product is 1. Every strip of the region under the hyperbola from 1 to 𝑏 becomes a strip 𝑎 times as wide and 1/𝑎 times as tall, of the same area, so the area of the whole is unchanged. The hyperbola goes to itself, since 𝑥𝑦 = 1 gives (𝑎𝑥)(𝑦/𝑎) = 1, and the region from 1 to 𝑏 goes to the region from 𝑎 to 𝑎𝑏. Hence

图 34.5. 在 𝑦 = 1/𝑡 之下，从 1 到 2 的区域（灰色）横向变宽两倍、纵向变矮一半，就成了从 2 到 4 的区域。两者面积都是 ln 2。把平面横向拉伸 𝑎 倍、同时纵向压缩同样倍数，会把点 (𝑥, 𝑦) 送到 (𝑎𝑥, 𝑦/𝑎)，这就是对角线元素为 𝑎 和 1/𝑎 的对角矩阵，其乘积为 1。双曲线之下从 1 到 𝑏 区域的每一条带，都变成宽 𝑎 倍、高 1/𝑎 倍、面积相同的带，所以整体的面积不变。双曲线映回自身，因为 𝑥𝑦 = 1 给出 (𝑎𝑥)(𝑦/𝑎) = 1，而从 1 到 𝑏 的区域变成从 𝑎 到 𝑎𝑏 的区域。于是

ln(𝑎𝑏) = ∫ 𝑎𝑏

1 𝑑𝑡 𝑡 = ∫ 𝑎

1 𝑑𝑡 𝑡 + ∫ 𝑎𝑏

𝑎 𝑑𝑡 𝑡 = ln 𝑎 + ln 𝑏.

Grégoire de Saint-Vincent, in a book printed in 1647, showed that intervals along the axis in equal ratios carry equal areas under the hyperbola, and two years later his student Alphonse de Sarasa pointed out what that made the area: a logarithm, which turns multiplication into addition. Napier had found the same numbers in 1614, as times: a point whose speed is always the distance it still has to run takes the time ∫ 107 𝑥 𝑑𝑦/𝑦 to bring that distance down from ten million to 𝑥, and his logarithm of 𝑥, the distance that a second point,

格雷古瓦·德·圣樊尚在 1647 年出版的一本书中表明，沿轴上成等比的区间在双曲线下带有相等的面积；两年后，他的学生阿方斯·德·萨拉萨指出这使该面积成为什么：一个把乘法变成加法的对数。纳皮尔早在 1614 年就以时间的名义发现了同样的数：一个点的速度始终等于它尚需走完的距离，它把那段距离从一千万降到 𝑥 所需的时间是 ∫ 107 𝑥 𝑑𝑦/𝑦；而他的 𝑥 的对数，即另一个点

254


<!-- Page 263 -->
![page 263](images/image-288.png)

the long sum

running steadily at ten million, covers in that time, is ten million times an area under the hyperbola. The same squeeze settles a claim about the hyperbolic functions. The point (cosh 𝑡, sinh 𝑡) lies on the hyperbola 𝑥 2 − 𝑦 2 = 1, and 𝑡 is twice the area of the region bounded by the segment from the origin to (1, 0), the arc of the hyperbola from (1, 0) to (cosh 𝑡, sinh 𝑡), and the segment back to the origin. Each point can be measured along the two diagonals instead, with 𝑢 = (𝑥 + 𝑦)/√2 and 𝑣 = (𝑥 − 𝑦)/√2. This change of coordinates has perpendicular unit vectors for its columns, so it moves no length and no angle, and no area either, and the hyperbola becomes 𝑢𝑣 = 1 2 , since 𝑥 2 − 𝑦 2 = (𝑥 + 𝑦)(𝑥 − 𝑦) = 2𝑢𝑣. The two ends of the arc become the points with 𝑢 = 1/√2 and 𝑢 = 𝑒 𝑡 /√2, because cosh 𝑡 + sinh 𝑡 = 𝑒𝑡 . A segment dropped from each end straight down to the 𝑢-axis makes a right triangle with a vertex at the origin, and the two triangles both have area 1 2 𝑢𝑣 = 1 4 , so that the region bounded by the two segments from the origin and the arc has the same area as the region under the arc down to the axis:

以一千万匀速奔走在同样时间内走过的距离，是双曲线下面积的一千万倍。同样的挤压也解决了一个关于双曲函数的论断。点 (cosh 𝑡, sinh 𝑡) 落在双曲线 𝑥 2 − 𝑦 2 = 1 上，而 𝑡 等于由从原点到 (1, 0) 的线段、从 (1, 0) 到 (cosh 𝑡, sinh 𝑡) 的双曲线弧、以及返回原点的线段所围区域面积的两倍。也可以改用两条对角线来度量每个点，取 𝑢 = (𝑥 + 𝑦)/√2 和 𝑣 = (𝑥 − 𝑦)/√2。这个坐标变换的列是相互垂直的单位向量，因此不改变任何长度和角度，也不改变面积；双曲线变成 𝑢𝑣 = 1 2 ，因为 𝑥 2 − 𝑦 2 = (𝑥 + 𝑦)(𝑥 − 𝑦) = 2𝑢𝑣。弧的两端变成 𝑢 = 1/√2 和 𝑢 = 𝑒 𝑡 /√2 处的点，因为 cosh 𝑡 + sinh 𝑡 = 𝑒𝑡 。从每端向 𝑢 轴垂直落下的线段与顶点在原点的两边构成直角三角形，两个三角形的面积都是 1 2 𝑢𝑣 = 1 4 ，因此由从原点出发的两条线段和该弧围成的区域，与该弧下直到轴的区域面积相同：

∫ 𝑒 𝑡 /√2

1/√2 𝑑𝑢 2𝑢 = 1 2 (ln 𝑒 𝑡 √2 − ln 1 √2 ) = 𝑡 2 .

The hyperbolic angle is twice an area, as the circle’s angle is.

双曲角是面积的两倍，正如圆的角度一样。

factor ials
阶乘

One area with no end leads to a whole family. For any positive number 𝑠,

一个没有尽头的面积引出一整个家族。对任意正数 𝑠，

∫ ∞

0 𝑒 −𝑠𝑥 𝑑𝑥 = 1 𝑠 ,

since (−𝑒−𝑠𝑥/𝑠)′ = 𝑒 −𝑠𝑥 and the area out to 𝑏 is (1 − 𝑒−𝑠𝑏)/𝑠. The integral on the left is a function of 𝑠, and it can be differentiated. Its rate of change in 𝑠 is the area under the rates of change of the curves 𝑒 −𝑠𝑥, which holds here and is taken without proof: the derivative passes inside the integral sign. The rate of 𝑒 −𝑠𝑥 in 𝑠 is −𝑥 𝑒 −𝑠𝑥, and the rate of 1/𝑠 is −1/𝑠2 , so ∫ ∞

因为 (−𝑒−𝑠𝑥/𝑠)′ = 𝑒 −𝑠𝑥 ，而延伸到 𝑏 的面积是 (1 − 𝑒−𝑠𝑏)/𝑠。左边的积分是 𝑠 的函数，可以求导。它在 𝑠 上的变化率，就是曲线 𝑒 −𝑠𝑥 的变化率之下的面积；这里这一点成立但未加证明：导数可以穿入积分号。𝑒 −𝑠𝑥 关于 𝑠 的变化率是 −𝑥 𝑒 −𝑠𝑥 ，而 1/𝑠 的变化率是 −1/𝑠2 ，所以 ∫ ∞

0 𝑥 𝑒 −𝑠𝑥 𝑑𝑥 = 1 𝑠 2 .

Each further derivative brings down one more factor of −𝑥 on the left and one more factor on the right, which is −2, then −3, and so on, by the power rule, so that after 𝑛 derivatives

每多求一次导数，左边就多带下一个因子 −𝑥，右边也多带一个因子，按幂法则是 −2、再 −3，如此下去，于是求了 𝑛 次导数后

∫ ∞

0 𝑥 𝑛 𝑒 −𝑠𝑥 𝑑𝑥 = 𝑛! 𝑠 𝑛+1 ,

and at 𝑠 = 1

而在 𝑠 = 1 处

𝑛! = ∫ ∞

0 𝑥 𝑛 𝑒 −𝑥 𝑑𝑥

255


<!-- Page 264 -->
![page 264](images/image-289.png)
![page 264](images/image-290.png)
![page 264](images/image-291.png)
![page 264](images/image-292.png)

chapter 34

The factorial, a count of the orders in which 𝑛 things can be taken, is an area. Euler wrote an integral equivalent to this one to Goldbach in January 1730, three months after a first letter that had captured the factorials in an infinite product, and it was to Goldbach again, the next year, that he wrote of the number 𝑒 by that name. At 𝑛 = 0 the integral is the area under 𝑒 −𝑥, which is 1. The value 0! = 1 was forced once by the formula for choosing, which would break at 𝑘 = 0 under any other value; here it is the area of a region that can be drawn. The integral does not care whether 𝑛 is an integer. For any 𝑟 ≥ 0, the area under 𝑥 𝑟 𝑒 −𝑥 is finite, and it is the natural meaning of 𝑟!,

阶乘，即 𝑛 件事物可被排列的次序数，是一个面积。欧拉在 1730 年 1 月把与这个积分等价的一个积分写信告诉了哥德巴赫，那是他用无穷乘积捕捉到阶乘的第一封信之后三个月；次年又是写给哥德巴赫，他在信中用数 𝑒 这个名字提到了它。当 𝑛 = 0 时，积分是 𝑒 −𝑥 之下的面积，即 1。0! = 1 这个值曾由组合公式所强制——取任何其他值都会在 𝑘 = 0 处使公式失效；而在这里，它是一个可以画出来的区域的面积。这个积分并不关心 𝑛 是否为整数。对任意 𝑟 ≥ 0，𝑥 𝑟 𝑒 −𝑥 之下的面积是有限的，它就是 𝑟! 的自然含义，

𝑟! = ∫ ∞

0 𝑥 𝑟 𝑒 −𝑥 𝑑𝑥,

which agrees with the count whenever 𝑟 is an integer.

当 𝑟 为整数时它与计数结果一致。

bell
钟形

figure 34.6. 𝑒 −(𝑥2+𝑦2 ) , darker for larger, on a grid of small squares, added by columns (dotted) or by rings. The area under the bell curve 𝑒 −𝑥 2 over the whole line,

图 34.6. 𝑒 −(𝑥2+𝑦2 ) ，值越大颜色越深，画在由小方格组成的网格上，可按列（虚线）或按环相加。钟形曲线 𝑒 −𝑥 2 在整条直线之下的面积，

𝐼 = ∫ ∞

−∞ 𝑒 −𝑥 2 𝑑𝑥,

is found by a detour through the plane, where the field 𝑒 −(𝑥2+𝑦2 ) is 1 at the origin and falls away alike in every direction, its level sets the circles about the origin. Add the field over the plane as the strips added a curve over the line: cut the plane into a grid of small squares of side ℎ, multiply the value of the field at the center of each square by the square’s area ℎ 2 , add, and let ℎ shrink. A finite sum can be added in any order, as the crossing rule regrouped one, and this one can be added in two. Added a column at a time, it factors. The field is 𝑒 −(𝑥2+𝑦2 ) = 𝑒 −𝑥 2 𝑒 −𝑦2 , the area of a square is ℎ ⋅ ℎ, and by the distributive law a sum of products over every pair of a row and a column is the product of the two sums:

是通过在平面中绕路求出的：在那里，场 𝑒 −(𝑥2+𝑦2 ) 在原点为 1，并在每个方向上同样地衰减，其等值集是围绕原点的圆。把平面上的场相加，正如用带求直线上曲线的面积：把平面切成边长 ℎ 的小方格网格，把每个方格中心处场的值乘以方格面积 ℎ 2 ，相加，再令 ℎ 缩小。有限和可以按任意次序相加，正如交叉法则曾把一项重新组合，而这一项可以按两种次序相加。按一列列加时，它可分解。场是 𝑒 −(𝑥2+𝑦2 ) = 𝑒 −𝑥 2 𝑒 −𝑦2 ，一个方格的面积是 ℎ ⋅ ℎ，由分配律，对每一行与每一列的每一对乘积求和，等于两个和相乘：

∑ 𝑥 ∑ 𝑦 𝑒 −𝑥 2 ℎ ⋅ 𝑒−𝑦2 ℎ = (∑ 𝑥 𝑒 −𝑥 2 ℎ)(∑ 𝑦 𝑒 −𝑦2 ℎ),

which closes in on 𝐼 ⋅ 𝐼 = 𝐼2 . Added a ring at a time, it is an area of a single variable. The field depends only on the distance 𝑟 from the origin, so that it is nearly constant on the ring between two of its level sets, and the squares at distances between 𝑟 and 𝑟 + 𝑑𝑟 fill a ring of area about 2𝜋𝑟 𝑑𝑟, and the sum is ∫ ∞

它收敛到 𝐼 ⋅ 𝐼 = 𝐼2 。按一环环加时，它是单变量的面积。场只依赖于到原点的距离 𝑟，所以在它的两个等值集之间的环上几乎为常数，而距离在 𝑟 与 𝑟 + 𝑑𝑟 之间的小方格填满一个面积约为 2𝜋𝑟 𝑑𝑟 的环，于是求和为 ∫ ∞

0 𝑒 −𝑟 2 2𝜋𝑟 𝑑𝑟 = 𝜋,

256


<!-- Page 265 -->

the long sum

since by the chain rule (−𝜋𝑒−𝑟 2 ) ′ = 2𝜋𝑟 𝑒−𝑟 2 , and −𝜋𝑒−𝑟 2 climbs from −𝜋 at 𝑟 = 0 toward 0 far out. The two orders of adding must agree, so 𝐼 2 = 𝜋, and

因为由链式法则 (−𝜋𝑒−𝑟 2 ) ′ = 2𝜋𝑟 𝑒−𝑟 2 ，而 −𝜋𝑒−𝑟 2 从 𝑟 = 0 处的 −𝜋 爬升到远处的 0。两种相加次序必须一致，所以 𝐼 2 = 𝜋，且

∫ ∞

−∞ 𝑒 −𝑥 2 𝑑𝑥 = √𝜋

A circle has entered a question about a curve on a line, carried in by the rings. Laplace was the first to find this value, in 1774, though the turn through the plane is usually credited to Siméon Poisson. Stretched sideways by √2, which multiplies every strip’s width and so the area by √2, the curve becomes 𝑒 −𝑥 2 /2, of area √2𝜋. Divided by that,

一个圆进入了一个关于直线上曲线的问题，由那些环带进来。拉普拉斯在 1774 年第一个发现这个值，尽管取道平面通常归功于西梅翁·泊松。横向拉伸 √2，它把每条带的宽度因而面积乘以 √2，曲线变成 𝑒 −𝑥 2 /2，面积为 √2𝜋。除以它之后，

1 √2𝜋 𝑒 −𝑥 2 /2

is a curve with area one, the normal density, the bell curve in the scale used by probability and the curve onto which the rows of the triangle settled. It is made as softmax makes a distribution from scores: raise 𝑒 to the score −𝑥 2 /2 at every point of the line, and divide by the total, which is now an area.

就是一条面积为一的曲线，即正态密度，也就是概率所用尺度下的钟形曲线，以及三角形的各行收敛到的那条曲线。它的构造一如 softmax 从分数构造分布：在直线上每一点把 𝑒 取到分数 −𝑥 2 /2 次幂，再除以总量——而这个总量现在是一个面积。

Half a factorial. The same detour prices a factorial that the count could not. The substitution 𝑥 = 𝑢 2 in the integral for 𝑟!, under which a strip of width 𝑑𝑢 becomes a

半个阶乘。同样的绕路给出了计数无法给出的一个阶乘的值。在 𝑟! 的积分中作代换 𝑥 = 𝑢 2 ，在此代换下，一条宽 𝑑𝑢 的带变成一条

strip of width 2𝑢 𝑑𝑢, as the derivative of 𝑢 2 is 2𝑢, turns ( 1 2 )! into 2∫ ∞ 0 𝑢 2 𝑒 −𝑢 2 𝑑𝑢, and a derivative in 𝑠 finishes the work, for ∫ ∞ 0 𝑒 −𝑠𝑢 2 𝑑𝑢 = 1 2 √𝜋/𝑠, half of the bell’s area squeezed

宽 2𝑢 𝑑𝑢 的带，因为 𝑢 2 的导数是 2𝑢；这把 ( 1 2 )! 变成 2∫ ∞ 0 𝑢 2 𝑒 −𝑢 2 𝑑𝑢，而对 𝑠 求一次导数就可完成工作，因为 ∫ ∞ 0 𝑒 −𝑠𝑢 2 𝑑𝑢 = 1 2 √𝜋/𝑠，即钟形面积的一半被横向压缩

sideways by √𝑠, and one derivative brings down −𝑢 2 on the left and − 1 4 √𝜋 𝑠−3/2 on the right. At 𝑠 = 1, ( 1 2 )! = 2 ⋅ √𝜋 4 = √𝜋 2 ≈ 0.8862,

了 √𝑠 倍，一次导数在左边带下 −𝑢 2 ，在右边带下 − 1 4 √𝜋 𝑠−3/2 。在 𝑠 = 1 处，( 1 2 )! = 2 ⋅ √𝜋 4 = √𝜋 2 ≈ 0.8862，

and a second derivative gives ( 3 2 )! = 3 4 √𝜋 ≈ 1.3293.

再求一次导数给出 ( 3 2 )! = 3 4 √𝜋 ≈ 1.3293。

shell game
壳层游戏

The volume of the ball of radius 1 in ℝ 𝑑 , call it 𝑉𝑑 , has been 𝜋 in the plane, 4 3 𝜋 in space, and 𝜋 𝑚 /𝑚! in every even dimension 𝑑 = 2𝑚, the last stated without a reason, which the

半径为 1 的球在 ℝ 𝑑 中的体积，记作 𝑉𝑑 ，在平面中是 𝜋，在空间中是 4 3 𝜋，在每个偶数维 𝑑 = 2𝑚 中是 𝜋 𝑚 /𝑚!；最后这个说法尚未给出理由，而那个

same field supplies. The field 𝑒 −(𝑥2 1+⋯+𝑥2 𝑑 ) on ℝ 𝑑 , added over a grid of small boxes, each of volume ℎ 𝑑 , the boxes by which volume in ℝ 𝑑 is measured, can again be summed in two orders. By columns the sum factors as before, now into 𝑑 factors, one for each coordinate, and it closes in on 𝐼 𝑑 = 𝜋𝑑/2 . By shells, the field depends only on the distance 𝑟 from the origin, its level sets are the spheres about the origin, and the boxes at distances between 𝑟 and 𝑟 + 𝑑𝑟 fill a shell. The

同样的场提供了理由。ℝ 𝑑 上的场 𝑒 −(𝑥2 1+⋯+𝑥2 𝑑 ) 在一个小盒子网格上相加，每个盒子体积为 ℎ 𝑑 ——这正是 ℝ 𝑑 中度量体积所用的盒子——同样可以按两种次序求和。按列求和如前分解，只是现在分成 𝑑 个因子，每个坐标一个，收敛到 𝐼 𝑑 = 𝜋𝑑/2 。按壳层求和时，场只依赖于到原点的距离 𝑟，其等值集是围绕原点的球面，距离在 𝑟 与 𝑟 + 𝑑𝑟 之间的盒子填满一个壳层。那个

257


<!-- Page 266 -->
![page 266](images/image-293.png)

chapter 34

1 5 10 15 20 1 2 3 4 5 8 15𝜋 2

dimension 𝑑

figure 34.7. The volume 𝑉𝑑 of the unit ball, largest in dimension five, at 8 15𝜋 2 , and then falling toward zero.

图 34.7. 单位球的体积 𝑉𝑑 ，在第五维最大，为 8 15𝜋 2 ，随后趋向零。

ball of radius 𝑟 has volume 𝑉𝑑 𝑟 𝑑 , and growing the radius by 𝑑𝑟 adds 𝑑 𝑉𝑑 𝑟 𝑑−1𝑑𝑟, plus

半径为 𝑟 的球体积为 𝑉𝑑 𝑟 𝑑 ，把半径增加 𝑑𝑟 会增加 𝑑 𝑉𝑑 𝑟 𝑑−1𝑑𝑟，再加上

whiskers of whiskers, by the binomial theorem, the region growing by its boundary, and so the sum closes in on 𝑑 𝑉𝑑 ∫ ∞

微乎其微的余项，由二项式定理，即区域随其边界增长，所以求和收敛到 𝑑 𝑉𝑑 ∫ ∞

0 𝑟 𝑑−1 𝑒 −𝑟 2 𝑑𝑟.

Substituting 𝑥 = 𝑟 2 , so that 2𝑟 𝑑𝑟 becomes𝑑𝑥, turns the integral into 1 2 ∫ ∞ 0 𝑥 𝑑/2−1 𝑒 −𝑥 𝑑𝑥 = 1 2 ( 𝑑 2 − 1)!. In even dimension 𝑑 = 2𝑚 this is 1 2 (𝑚 − 1)!, and setting the two orders equal,

作代换 𝑥 = 𝑟 2 ，使 2𝑟 𝑑𝑟 变成 𝑑𝑥，积分变为 1 2 ∫ ∞ 0 𝑥 𝑑/2−1 𝑒 −𝑥 𝑑𝑥 = 1 2 ( 𝑑 2 − 1)!。在偶数维 𝑑 = 2𝑚 中这是 1 2 (𝑚 − 1)!，令两种次序相等，

2𝑚 𝑉2𝑚 ⋅ 1 2 (𝑚 − 1)! = 𝜋𝑚 , 𝑉2𝑚 = 𝜋 𝑚 𝑚!

since 𝑚 (𝑚 − 1)! = 𝑚!. Each pair of coordinates contributes one factor of 𝜋, because each pair is a plane, and a plane holds the rings that brought 𝜋 into 𝐼 2 . The factorial comes from the shells, which grow as a power of the radius against a field that falls as 𝑒 −𝑟 2 , and the area under such a curve is a factorial. The odd dimensions take the factorials of halves. For 𝑑 = 3 the shell integral is ∫ ∞ 0 𝑟 2 𝑒 −𝑟 2 𝑑𝑟 = √𝜋 4 , found in passing above, and

因为 𝑚 (𝑚 − 1)! = 𝑚!。每一对坐标贡献一个因子 𝜋，因为每一对都是一个平面，而平面容纳着把 𝜋 带进 𝐼 2 的那些环。阶乘来自壳层：壳层按半径的幂增长，而场按 𝑒 −𝑟 2 衰减，这样一条曲线下的面积就是一个阶乘。奇数维取的是半数的阶乘。对 𝑑 = 3，壳层积分是 ∫ ∞ 0 𝑟 2 𝑒 −𝑟 2 𝑑𝑟 = √𝜋 4 ，上文顺带求出过，且

3 𝑉3 ⋅ √𝜋 4 = 𝜋3/2 gives 𝑉3 = 4𝜋 3 ,

the volume Archimedes found. In every dimension the answer is 𝑉𝑑 = 𝜋𝑑/2/( 𝑑 2 )!, with ( 3 2 )! = 3 4 √𝜋 giving the 4 3 𝜋 of space and ( 5 2 )! = 15 8 √𝜋 giving the 8 15𝜋 2 of dimension five.

这正是阿基米德求出的体积。在每一维中答案都是 𝑉𝑑 = 𝜋𝑑/2/( 𝑑 2 )!，其中 ( 3 2 )! = 3 4 √𝜋 给出空间的 4 3 𝜋，( 5 2 )! = 15 8 √𝜋 给出第五维的 8 15𝜋 2 。

per un it length
单位长度

When the heights of everyone in a people are measured and sorted into bins one centimeter wide, the fraction of the people in each bin is a probability, and together they form a distribution of the old kind, a column of numbers adding up to one. Halve the width of the bins, and every fraction roughly halves with it; halve it again, and they halve again, so that the probability of any one bin shrinks toward zero. What settles is the probability per

当把一个民族中所有人的身高测量出来并按一厘米宽的区间分类时，每个区间中的人数占比就是一个概率，合起来形成一种旧式的分布——一列加起来等于一的数。把区间宽度减半，每个占比也大致减半；再减半，它们再减半，于是任何一个区间的概率都趋向于零。最终稳定下来的是单位

258


<!-- Page 267 -->
![page 267](images/image-294.png)
![page 267](images/image-295.png)
![page 267](images/image-296.png)

the long sum

unit length, the fraction in a bin divided by its width, which closes in on a curve 𝑝(𝑥), and the probability that a height falls between 𝑎 and 𝑏 is the area beneath the curve:

长度上的概率，即某区间中的占比除以它的宽度，它收敛到一条曲线 𝑝(𝑥)，而一个身高落在 𝑎 与 𝑏 之间的概率就是这条曲线之下的面积：

𝑃(𝑎 ≤ 𝑥 ≤ 𝑏) = ∫ 𝑏

𝑎 𝑝(𝑥) 𝑑𝑥.

Such a curve, never negative and of area one, is a probability density, and the normal density is the most important of them. Seen from far enough away, a column of ants is a line.

这样一条永不取负、面积为一的曲线就是概率密度，其中正态密度最重要。从足够远处看，一队蚂蚁就是一条线。

150 160 170 180 190 height (cm)

figure 34.8. Heights with mean 170 and standard deviation 7 centimeters, in bins 8 wide (grey) and 2 wide (outlined), each bar as tall as its fraction per centimeter. The bars approach the density. A density is not a probability, and two differences matter. The probability of any single value is zero, the area of a strip of no width, though values are taken all the time, and so is the probability of any list of values, however long, the rationals among them. And a density can exceed 1, since only its area is bounded: a point chosen evenly from the stretch between 0 and 1 2 has density 2 there, and 0 elsewhere. Expectation changes in the same way. For a list, the expectation of 𝑓 is the dot product 𝐩⋅𝐟 = ∑𝑖 𝑝𝑖𝑓𝑖 , a sum of values weighted by their probabilities. For a density, the values are weighted by the probability of a sliver, 𝑝(𝑥) 𝑑𝑥, and the sum becomes the long one:

图 34.8. 均值为 170、标准差为 7 厘米的身高，用宽 8（灰色）和宽 2（轮廓线）的区间统计，每根条形高度等于每厘米的占比。这些条形趋近于密度。密度不是概率，有两点区别值得注意。任何单独取值的概率都是零——那是一条无宽度带的面积——尽管取值总在发生；同样，任何数值列表的概率也是零，无论列表多长，其中包括有理数。而密度可以超过 1，因为只有它的面积受限：从 0 到 1 2 之间均匀取一点，在该区间的密度是 2，别处为 0。期望也相应地改变。对列表，𝑓 的期望是点积 𝐩⋅𝐟 = ∑𝑖 𝑝𝑖𝑓𝑖 ，即各值按其概率加权的和。对密度，各值按一条薄片的概率 𝑝(𝑥) 𝑑𝑥 加权，求和变成了那个漫长的和：

𝔼\[𝑓\] = ∫ 𝑓(𝑥) 𝑝(𝑥) 𝑑𝑥

It is a dot product with an entry for every point of the line, and linear for the same reason. Two functions have such a dot product as well, ∫𝑓(𝑥) 𝑔(𝑥) 𝑑𝑥, and the inequality that bounds a dot product by the two lengths holds for it by the same three rules, in the form Schwarz proved for integrals. A point chosen evenly from 0 to 1 has 𝑝(𝑥) = 1 there, mean ∫ 1 0 𝑥 𝑑𝑥 = 1 2 , and mean square ∫ 1 0 𝑥 2 𝑑𝑥 = 1 3 , the first area of this chapter, so its variance is 1 3 − 1 4 = 1 12 . For the normal density the mean is 0, since the bell is symmetric, and the variance is 1: differentiating ∫𝑒 −𝑠𝑥 2 /2 𝑑𝑥 = √2𝜋/𝑠 once in 𝑠 brings down − 1 2 𝑥 2 on the left and − 1 2 √2𝜋 on the right at 𝑠 = 1, so that ∫𝑥 2 𝑒 −𝑥 2 /2 𝑑𝑥 = √2𝜋. The normal density

它是一个对每个直线上的点都有一项的点积，并且出于同样的原因是线性的。两个函数也有这样的点积，∫𝑓(𝑥) 𝑔(𝑥) 𝑑𝑥，用两个长度界定点积的不等式，同样由那三条法则对它成立，取施瓦茨为积分证明的形式。从 0 到 1 均匀取一点，在其上 𝑝(𝑥) = 1，均值为 ∫ 1 0 𝑥 𝑑𝑥 = 1 2 ，均方为 ∫ 1 0 𝑥 2 𝑑𝑥 = 1 3 ——本章的第一个面积——所以它的方差是 1 3 − 1 4 = 1 12 。对正态密度，由于钟形对称，均值为 0，方差为 1：把 ∫𝑒 −𝑠𝑥 2 /2 𝑑𝑥 = √2𝜋/𝑠 对 𝑠 求一次导数，左边带下 − 1 2 𝑥 2 ，在 𝑠 = 1 处右边带下 − 1 2 √2𝜋，于是 ∫𝑥 2 𝑒 −𝑥 2 /2 𝑑𝑥 = √2𝜋。正态密度

shifted by 𝜇, stretched by a factor 𝑐and squashed by the same, has mean 𝜇 and standard deviation 𝑐, and with it the normal distribution takes every center and every width. Independence carries over as expectation did. Two quantities were independent when their table was the outer product of its margins, every entry the product of two probabilities, and two quantities that each take values in a stretch are independent when the density of the pair, a field on the plane, is the product of their two densities. Two coordinates drawn independently from the normal distribution have the density 1 √2𝜋 𝑒 −𝑥 2 /2 ⋅ 1 √2𝜋 𝑒 −𝑦2 /2 = 1 2𝜋 𝑒 −(𝑥2+𝑦2 )/2 ,

平移 𝜇、拉伸 𝑐 倍再同样压扁后，均值为 𝜇、标准差为 𝑐，有了它，正态分布可以取任意中心和任意宽度。独立性也像期望一样延续过来。两个量独立，当且仅当它们的表是其边缘分布的外积，每一项都是两个概率的乘积；而两个各自在某区间取值的量独立，当且仅当这一对量的密度（平面上的一个场）等于它们两个密度的乘积。从正态分布中独立抽取的两个坐标，其密度为 1 √2𝜋 𝑒 −𝑥 2 /2 ⋅ 1 √2𝜋 𝑒 −𝑦2 /2 = 1 2𝜋 𝑒 −(𝑥2+𝑦2 )/2 ，

259


<!-- Page 268 -->

chapter 34

the field of the bell’s detour through the plane, stretched by√2 and scaled to total one. It depends only on the distance from the origin, and so a point drawn this way favors no direction. No combination of powers, exponentials, logarithms and sines has the bell curve for its derivative, as Joseph Liouville’s theory of the 1830s shows, and so the areas under it cannot be found by subtracting, only by slivers. Ten strips between −1 and 1, each as tall as the normal density at its middle, give 0.6835, and the limit is 0.6827: about two values in three of a normally distributed quantity lie within one standard deviation of the mean.

即钟形绕道平面所得的场，横向拉伸 √2 并缩放使总量为一。它只依赖于到原点的距离，因此这样抽出的点不偏爱任何方向。正如约瑟夫·刘维尔在 19 世纪 30 年代的理论所示，幂、指数、对数与正弦的任何组合都不以钟形曲线为导数，所以它下面的面积不能靠作差求得，只能靠薄片。在 −1 与 1 之间取十条带，每条高度等于正态密度在其中点处的值，得到 0.6835，而极限是 0.6827：正态分布的量大约每三个值中有两个落在均值的一个标准差之内。

luck of the draw
抽取之运

The starting values of a network’s parameters, chosen at random so that no two neurons begin alike, are often drawn from a normal distribution of variance 1/𝑛 for a neuron reading 𝑛 inputs, and the addition of variances says why. With its bias at 0 and its weights drawn independently, each with mean 0 and variance 𝑣, the pre-activation 𝐰 ⋅ 𝐱 for a fixed input is a sum of 𝑛 independent terms, of variance 𝑣‖𝐱‖2 , which is 𝑣𝑛 on average for standardized inputs. With 𝑣 = 1 a neuron reading the 784 grey levels of a digit starts at a typical size of 28, where the slope of the sigmoid is below 10−12; with 𝑣 = 1/𝑛 it starts near 1, on the steep middle of the curve. For ReLU neurons the variance is doubled, for the reason that scaled an orthogonal start by √2, and a random orthogonal matrix keeps to the same scale, since each of its rows is a unit vector, whose 𝑛 squared entries average 1/𝑛. The machines of this book have drawn all along from a distribution that was never written as a list. The pictures a network reads come from the distribution of all the digits that might be written, and a picture is a point of ℝ 784, so that no list could hold its chances,

网络参数的初始值随机选取，以使没有两个神经元起初完全相同；对一个读取 𝑛 个输入的神经元，这些值常从方差为 1/𝑛 的正态分布中抽取，而方差相加律说明了原因。设其偏置为 0，权重独立抽取、每个均值为 0、方差为 𝑣，则对固定输入，预激活 𝐰 ⋅ 𝐱 是 𝑛 个独立项之和，方差为 𝑣‖𝐱‖2 ，对标准化输入平均为 𝑣𝑛。取 𝑣 = 1 时，一个读取数字 784 个灰度值的神经元起始的典型量级是 28，而那里 sigmoid 的斜率低于 10−12；取 𝑣 = 1/𝑛 时，它从接近 1 处开始，即曲线陡峭的中段。对 ReLU 神经元方差加倍，理由是乘了 √2 来缩放一个正交的起点；随机正交矩阵保持同样的量级，因为它的每一行都是单位向量，其 𝑛 个平方项平均为 1/𝑛。本书中的机器一直从一个从未写成列表的分布中抽取。网络读取的图片来自所有可能被写出的数字的分布，而一张图片是 ℝ 784 中的一个点，因此没有列表能容纳它的概率，

nor any curve over a line. A network is wanted for the pictures it has not encountered, and the loss it is truly after is theexpected loss, the expectation of its loss on a picture drawn from that distribution. The loss on the training set averages over one sample from the distribution, and a network set to fit that sample can fit it better than it fits the rest, as the cubic fitted the teacher’s five students; the held-out loss averages over a second sample, which played no part in the setting, and it is an honest estimate of the expected loss, nearer the more examples are held out.

直线上也没有任何曲线能容纳。我们需要一个网络来处理它未曾遇到的图片，而它真正追求的损失是期望损失，即在其分布下抽取的一张图片上损失的期望。训练集上的损失是对该分布的一个样本求平均，一个被设定为拟合该样本的网络，可能拟合它比拟合其余部分更好，正如三次曲线拟合了老师的那五个学生；留出损失则对第二个样本求平均，这个样本在设定中未起任何作用，因此它是对期望损失的一个诚实估计，留出的样本越多就越接近。

260


<!-- Page 269 -->

35
