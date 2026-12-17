# Forecast
预测

T hree axes at right angles fix every point of ℝ 3 , the space of a room, each point reached by one step along each axis, its three coordinates the measures of those steps. No fourth axis can join them, since a vector at right angles to all three is the zero vector: in ℝ 𝑑 no more than 𝑑 nonzero vectors can stand at right angles to one another. The word vectors of the last chapter lie in ℝ 300, where at most 300 could be exactly perpendicular,

三条成直角的轴确定了 ℝ 3（一个房间的空间）中的每一点，每一点都由沿每条轴各迈一步而到达，它的三个坐标就是这些步长。不可能有第四条轴加入它们，因为与三条轴都垂直的向量是零向量：在 ℝ 𝑑 中，两两垂直的非零向量最多只有 𝑑 个。上一章的词向量位于 ℝ 300 中，那里最多只有 300 个能恰好互相垂直，

and yet two of the 50,000 commonest words, chosen at random, meet within ten degrees of a right angle 96 times in 100. Such crowding cannot be drawn, and it is no fact about words but the first of three paradoxes of high dimension, statements about points chosen at random that are false in the plane and in ℝ 3 , where a picture can check them, and true in high dimension, where no picture can be drawn. There intuition, schooled on two dimensions and three, is worse than no help, predicting with confidence what is false in a thousand, and the tools that keep working are those we know well: the dot product, powers, and 𝑒.

然而从五万个最常见词中随机取两个，每 100 次中有 96 次它们的夹角与直角相差不到十度。这样的拥挤无法画出来，而且它并非关于词的事实，而是高维的三个悖论中的第一个：这些关于随机选取的点的陈述，在平面和 ℝ 3 中（那里可以用图形检验）是假的，在高维中（那里无法作图）却为真。在那里，受二维和三维训练的直觉还不如没有帮助，它信心满满地预言在千维中为假的事情；而始终有效的工具正是我们熟悉的那些：点积、幂和 𝑒。

well-rounded
圆润

ℝ 1 ℝ 2 ℝ 3

figure 9.1. The unit sphere and the unit ball in ℝ 1 , ℝ 2 and ℝ 3 . The unit sphere in ℝ 𝑑 is the set of all vectors of length 1, and the unit ball is the set of all vectors of length at most 1. In the plane they are the circle and the disk, in ℝ 3 the sphere and the ball of ordinary speech, and on the line the two points 1 and −1 and the segment between them. Each is defined by the length of a list, ‖𝐱‖ = 1 or ‖𝐱‖ ≤ 1, and the length of a list makes sense however many entries it has, so spheres and balls exist in every dimension. With 𝑟 in place of 1, the same definitions give the sphere and the ball of radius 𝑟. Volume in ℝ 𝑑 is measured as it is in ℝ 3 , by boxes. A box whose edges run along the 𝑑 axes has a volume equal to the product of its 𝑑 edge lengths, so that a cube of side 𝑟 has volume 𝑟 𝑑 , and any solid can be filled as closely as one likes with small boxes. Stretch a

图 9.1. ℝ 1、ℝ 2 和 ℝ 3 中的单位球面与单位球。ℝ 𝑑 中的单位球面是所有长度为 1 的向量构成的集合，单位球则是所有长度不超过 1 的向量构成的集合。在平面中它们是圆周与圆盘，在 ℝ 3 中是日常语言中的球面与球体，在直线上则是 1 和 −1 两点及其间的线段。二者都由列表的长度定义，‖𝐱‖ = 1 或 ‖𝐱‖ ≤ 1，而无论列表有多少项，其长度都有意义，因此球面和球存在于每个维度。把 1 换成 𝑟，同样的定义就给出半径为 𝑟 的球面与球。ℝ 𝑑 中的体积像 ℝ 3 中一样用盒子来度量。一个各棱沿着 𝑑 条轴的盒子，其体积等于 𝑑 条棱长之积，因此边长为 𝑟 的立方体体积为 𝑟 𝑑，而任何立体都可以用尽可能小的盒子任意紧密地填满。把一个

51 iii · 338


<!-- Page 60 -->

chapter 9

solid by a factor 𝑟 in every direction and each of its boxes is stretched by 𝑟 along each of 𝑑 edges, so that its volume, and with it the solid’s, is multiplied by 𝑟 𝑑 , as areas in the plane are multiplied by 𝑟 2 and volumes in ℝ 3 by 𝑟 3 . The ball of radius 𝑟 is the unit ball stretched by 𝑟, and so it holds 𝑟 𝑑 times the volume of the unit ball, whose own volume, in an even dimension 𝑑 = 2𝑚, is 𝜋 𝑚 /𝑚!. The unit ball sits inside the cube whose edges run from −1 to 1, touching the middle of each face, and in high dimension it fills almost none of that cube, whose volume is 2 𝑑 . In the plane the disk fills 𝜋/4 of its square, 79 percent, and in ℝ 3 the ball fills 52 percent of its cube. In ℝ 10 it fills a quarter of one percent, in ℝ 20 about two and a half parts in a hundred million, and in ℝ 100 less than one part in 1069. Nearly all of the cube lies out

立体在每个方向上拉伸 𝑟 倍，它的每个盒子都沿 𝑑 条棱各拉伸 𝑟 倍，于是它的体积、连同该立体的体积，都乘以 𝑟 𝑑，正如平面中面积乘以 𝑟 2、ℝ 3 中体积乘以 𝑟 3。半径为 𝑟 的球就是单位球拉伸 𝑟 倍，因此它拥有的体积是单位球的 𝑟 𝑑 倍；而单位球自身的体积在偶数维 𝑑 = 2𝑚 中为 𝜋 𝑚 /𝑚!。单位球位于各棱从 −1 延伸到 1 的立方体之内，与每个面的中部相切；在高维中它几乎填不满那个体积为 2 𝑑 的立方体。在平面中圆盘占其正方形的 𝜋/4，即 79%；在 ℝ 3 中球占其立方体的 52%。在 ℝ 10 中只占四分之一百分点，在 ℝ 20 中约为亿分之二点五，在 ℝ 100 中不足 1069 分之一。立方体几乎全部体积都在

toward its vertices, the 2 𝑑 lists of 1s and −1s, each at distance √𝑑 from the center, while the ball reaches only to distance 1, so that in ℝ 100 every vertex stands ten times as far out

朝向它的顶点，即那 2 𝑑 张由 1 和 −1 组成的列表，每一个距中心 √𝑑，而球只延伸到距离 1，因此在 ℝ 100 中每个顶点向外远达

as the surface of the ball.

即球面十倍之远。

strange but true
奇怪却真实

The three paradoxes concern three objects already met, the angle between two vectors, the surface of a sphere and the inside of a ball. Each begins with a choice made at random, no direction favored over another, and each says where the choice lands: at an angle near 90 degrees, at a point near an equator, at a point near the surface. In the plane and in ℝ 3 , where angles and points are spread out, all three are false, while in high dimension each holds so nearly always that its exceptions may be ignored.

这三个悖论涉及三个已经遇到过的对象：两个向量之间的夹角、球面与球的内部。每一个都以一次随机选择开始，不偏向任何方向；每一个都说明选择落在何处：落在一个接近 90 度的角上，落在一个接近赤道的点上，落在一个接近表面的点上。在平面和 ℝ 3 中，角和点都铺展开来，三者全都为假；而在高维中，每一个都几乎总是成立，其例外可以忽略。

paradox 1 : angles Two directions chosen at random are almost at right angles.

悖论 1：角度 随机选取的两个方向几乎成直角。

In the plane this is false, since two directions chosen at random are as likely to meet at 10 degrees as at 90, every angle from 0 to 180 degrees as likely as every other.

在平面中这是假的，因为随机选取的两个方向成 10 度与成 90 度的可能性相同，从 0 到 180 度的每个角度都机会均等。

paradox 2 : equators A random point on a sphere is almost on any randomly chosen equator.

悖论 2：赤道 球面上的随机点几乎位于任意随机选取的赤道上。

On a globe, a point chosen at random lies within a tenth of the radius of the equator only one time in ten, since on a sphere in ℝ 3 , as Archimedes knew, belts of equal height have equal area. The tropics reach four times as far, to a height of a little under four tenths, and catch the point about two times in five.

在地球仪上，随机选取的点只有十分之一的机会落在距赤道半径十分之一的范围之内，因为正如阿基米德所知，在 ℝ 3 的球面上，等高的带面积相等。热带延伸的距离是它的四倍，达到略小于十分之四的高度，大约每五次能抓住这个点两次。

paradox 3 : surface A random point within a ball is almost on the sphere that bounds it.

悖论 3：表面 球内的随机点几乎位于界定它的球面上。

52


<!-- Page 61 -->
![page 61](images/image-052.png)

forecast

A point chosen at random in an orange lies within one percent of the radius of the peel about three times in a hundred, and in a disk about two. Here almost has a size. In ℝ 1000, two directions chosen at random meet within ten degrees of a right angle all but about three times in a hundred million; a point chosen at random on the sphere lies within a tenth of the radius of the equator all but fifteen times in ten thousand; and a point chosen at random in the ball lies within a hundredth of the radius of its surface all but about four times in a hundred thousand. In higher dimension the margins can be drawn tighter still. The third paradox yields to a count of volume and the number 𝑒, and so it comes first, while the first two are best proved with a mathematics of chance, and are shown here only as they happen, by counting.

在一个橙子中随机取一点，它落在距果皮半径百分之一的范围内的机会约为百分之三，在圆盘中约为百分之二。这里“几乎”有了大小。在 ℝ 1000 中，随机选取的两个方向成直角相差十度以内的情形，每亿次中只有约三次例外；球面上随机取一点，距赤道半径十分之一以内的情形，每一万次中只有十五次例外；球内随机取一点，距其表面半径百分之一以内的情形，每十万次中只有约四次例外。在更高维中，这些余量还能收得更紧。第三个悖论靠体积计数和数 𝑒 就能解决，因此先讲它；而前两个最好用机会的数学来证明，这里只是按它们发生的样子、通过计数展示出来。

the crust
外壳

The crust of the unit ball is everything within a distance 𝜀 of its surface. What the crust bounds is the ball of radius 1 − 𝜀, the unit ball scaled by 1 − 𝜀 along each of 𝑑 directions, and so it holds the fraction (1 − 𝜀)𝑑 of the volume, and the crust holds the rest. A point chosen at random in the ball, no part favored over another, falls in a region with a chance equal to that region’s share of the volume, and so the crust’s share is the chance that the point lies within 𝜀 of the surface. With 𝜀 = 0.01, the crust’s share 1 − 0.99𝑑 climbs with the dimension: 𝑑 share in the crust 2 2.0% 3 3.0% 10 9.6% 100 63.4% 1000 99.996%

单位球的外壳是其表面距离 𝜀 以内的全部区域。外壳所围住的是半径为 1 − 𝜀 的球，即单位球沿 𝑑 个方向各缩放 1 − 𝜀，因此它占有体积的 (1 − 𝜀)𝑑 比例，其余部分归外壳。在球内随机取一点，不偏向任何部分，它落入某区域的概率等于该区域所占的体积比例，所以外壳的比例就是该点落在距表面 𝜀 以内的概率。取 𝜀 = 0.01，外壳的比例 1 − 0.99𝑑 随维数攀升：𝑑 外壳占比 2 2.0% 3 3.0% 10 9.6% 100 63.4% 1000 99.996%

𝑑 100 1000 0 1 − 1 𝑒 1

figure 9.2. The share of the unit ball within 0.01 of its surface, against 𝑑. At 𝑑 = 100 it is near 1 − 1/𝑒. Shrinking a solid by one percent in one direction costs one percent of its volume. Shrinking it by one percent in a thousand directions at once costs one percent of what remains, a thousand times over, and the costs compound. Costs that compound lead to the number 𝑒. Put 𝑥 = −𝜀𝑑, and the share of the inner ball is

图 9.2. 单位球中距表面 0.01 以内的占比，随 𝑑 的变化。在 𝑑 = 100 时它接近 1 − 1/𝑒。把一个立体在一个方向上缩小百分之一，会损失其体积的百分之一；在一千个方向上同时缩小百分之一，会一千次地损失所剩部分的百分之一，而损失会复利叠加。复利叠加的损失通向数 𝑒。令 𝑥 = −𝜀𝑑，则内球的占比为

(1 − 𝜀)𝑑 = (1 + 𝑥 𝑑 ) 𝑑 ,

compound interest at the negative rate 𝑥, com pounded 𝑑 times, which closes on 𝑒 𝑥 as 𝑑 grows with 𝑥 held fixed. In high dimension, then,

这是以负利率 𝑥 计、复利 𝑑 次的复利；当 𝑑 增大而 𝑥 保持不变时，它趋近于 𝑒 𝑥。于是，在高维中，

(1 − 𝜀)𝑑 ≈ 𝑒 −𝜀𝑑

53


<!-- Page 62 -->
![page 62](images/image-053.png)
![page 62](images/image-054.png)
![page 62](images/image-055.png)

chapter 9

and the thickness of the crust and the dimension of the ball act only through their product, so that the natural measure of thickness is the fraction 1/𝑑 of the radius. A crust that thin leaves the inner ball close to 1/𝑒 of the volume, about 37 percent, in every high dimension, and so holds nearly two thirds of the ball: it is the 63.4 percent of the table at 𝑑 = 100, where one percent of the radius is one part in 𝑑, and in ℝ 1000 a crust one thousandth of

而外壳的厚度与球的维数只通过它们的乘积起作用，因此厚度的自然度量是半径的 1/𝑑。这样薄的外壳使内球在每个高维中都只剩下接近 1/𝑒 的体积，约 37%，于是外壳占了球体的近三分之二：这就是表中 𝑑 = 100 时的 63.4%，此时半径的百分之一就是 1/𝑑；而在 ℝ 1000 中，厚度为半径千分之一的

the radius thick holds 63 percent. Peel a second layer as thin, and the inner ball keeps 1/𝑒 of what was left, 1/𝑒2 of the whole; peel ten, and it keeps𝑒 −10. In ℝ 1000 a crust one percent

外壳占 63%。再剥去同样薄的一层，内球保留剩余部分的 1/𝑒，即整体的 1/𝑒2；剥十层，则保留 𝑒 −10。在 ℝ 1000 中，厚度百分之一的外壳

thick is ten such layers, and the inner ball keeps about 𝑒 −10 of the volume, or 0.000045, near the true value of 0.991000, which is 0.000043, one part in twenty-three thousand. In high dimension a ball is nearly all crust.

等于这样的十层，内球约保留体积的 𝑒 −10，即 0.000045，接近真值 0.991000 的 0.000043，相差约两万三千分之一。在高维中，一个球几乎全是外壳。

heads & ta ils
正面与反面

× = × = × = × = × = × = × = × = figure 9.3. Two lists of eight tosses, multiplied entry by entry: four agree, four differ, and the dot product is 0. Choosing a vector at random needs a rule for the choosing, and the simplest rule uses a coin. Toss a coin 𝑑 times and record +1 for each head and −1 for each tail. The result is a list of 𝑑 entries, each +1 or −1, and as every entry squares to 1 its length is exactly √𝑑, so that every such list lies on the sphere of radius √𝑑. Make two such lists independently, and their dot

× = × = × = × = × = × = × = × = 图 9.3. 两张各含八次抛掷的列表，逐项相乘：四项相同，四项不同，点积为 0。随机选取一个向量需要一条选取规则，而最简单的规则用一枚硬币。把硬币抛 𝑑 次，正面记为 +1，反面记为 −1。结果是一张含 𝑑 项的列表，每项为 +1 或 −1；由于每项平方都为 1，其长度恰为 √𝑑，因此每张这样的列表都位于半径为 √𝑑 的球面上。独立地造出两张这样的列表，它们的点

product adds +1 for every place where the two agree and −1 for every place where they differ, and dividing by the two lengths gives

积就在两者相同的每个位置加 +1，在相异的每个位置加 −1；除以两个长度后得到

cos 𝜃 = agreements − disagreements 𝑑 .

For 𝑑 = 2 there are only three possible angles, as the second list agrees with the first in both places, an angle of 0, or in neither, an angle of 180 degrees, each a quarter of the time, or in exactly one place, a right angle, half the time. As the lists lengthen, agreements and disagreements draw nearer to balance, and the angle closes in on 90 degrees. The chance that the two lists agree in exactly 𝑘 of their 𝑑 places is ( 𝑑 𝑘 )/2𝑑 , an entry of row 𝑑 of Pascal’s triangle divided by the sum of the row, and so the share of pairs at each angle can be counted exactly, with no experiment:

当 𝑑 = 2 时只有三种可能的角度：第二张列表在两处都与第一张相同，夹角为 0；两处都不同，夹角为 180 度，各占四分之一的机会；恰好一处相同，则为直角，占一半的机会。随着列表变长，相同与相异越来越趋于平衡，角度也就逼近 90 度。两张列表在 𝑑 个位置中恰好有 𝑘 处相同的概率是 ( 𝑑 𝑘 )/2𝑑，即帕斯卡三角形第 𝑑 行的一项除以该行之和，因此每个角度上词对的比例都可以精确计数，无需实验：

𝑑 within 2 ∘ of a right angle 2 50% 10 25% 100 24% 1000 73% 10,000 99.95% 100,000 all but a vanishing share

𝑑 与直角相差 2 ∘ 以内 2 50% 10 25% 100 24% 1000 73% 10,000 99.95% 100,000 除微不足道的比例外全部

54


<!-- Page 63 -->
![page 63](images/image-056.png)
![page 63](images/image-057.png)
![page 63](images/image-058.png)

forecast

0 and 1 −1 and 1

figure 9.4. A square’s vertices from an origin at a vertex, where they keep to one quarter of the plane, and at the center, where they spread every way. In few dimensions the possible angles are few and widely spaced, which is why the share at first falls, but past a hundred dimensions the right angle takes over, and wins more decisively as the dimensions multiply: for 𝑑 = 100,000 the pairs that miss it by more than 2 degrees are rarer than one in a thousand trillion trillion. The table shows only that it wins; how fast, and why, are questions about chance. The coin lists are kin to an old acquaintance. A picture of a digit, rounded to black and white, is a vertex of a cube, a list of 0s and 1s, and two vertices chosen by coin are not nearly per pendicular at all, since each has a 1 in about half its places and the two share a 1 in about a quarter, so that the cosine between them is about 1 4 𝑑/1 2 𝑑 = 1 2 , an angle of about 60 degrees, in every dimension. No entry is negative, and so the vertices all lie in the region where no coordinate is negative, which holds only one part in 2 𝑑 of the sphere. Replace each 0 by −1, which moves the origin to the center of the cube and doubles every distance, and the vertices become the coin lists of the table, spread in every direction and meeting close to right angles. It is the move the survey made when it put no opinion at 0, an origin set at the middle of the scale, made now for a cube. The word vectors were not chosen by tossing coins, and yet they behave like the coin lists.

图 9.4. 一个正方形的顶点：原点取在一个顶点上时，它们只占平面的四分之一；原点取在中心时，它们向四面展开。在低维中，可能的夹角很少且间隔很大，这就是为什么这一比例起初会下降；但超过一百维后，直角占据主导，并且随着维数增加而赢得更加彻底：对于 𝑑 = 100,000，偏离直角超过 2 度的配对，比一千亿亿亿分之一还罕见。这张表只表明直角会胜出；它胜出的速度有多快、原因是什么，则是关于概率的问题。硬币列表与一个老相识是近亲。一幅四舍五入为黑白的数字图像，是立方体的一个顶点，即一张由 0 和 1 组成的列表；而由硬币选出的两个顶点一点也不接近垂直，因为每个顶点大约一半位置上是 1，两者大约四分之一的位置上都为 1，所以它们之间的余弦约为 1 4 𝑑/1 2 𝑑 = 1 2，即约 60 度的夹角，这在每个维度都成立。没有条目是负的，因此这些顶点全都位于没有坐标为负的区域，而该区域只占球面的 2 𝑑 分之一。把每个 0 换成 −1，就把原点移到立方体中心，并使每个距离加倍；顶点于是变成表中的硬币列表，向各个方向展开，彼此接近直角。这正是调查在把“无意见”放在 0 时所做的移动——把原点设在量表的中间——如今对立方体再做一次。词向量并不是靠抛硬币选出来的，但它们的行为却像硬币列表。

m iddle ground
中间地带

𝐮

𝐱

figure 9.5. Two directions and their equators. Each lies above the other’s equator by 𝐮 ⋅ 𝐱 (dotted). Each unit vector 𝐮 has its equator: the points 𝐱 of the unit sphere with 𝐮 ⋅ 𝐱 = 0, those at right angles to 𝐮, make up the equator perpendicular to 𝐮. On a globewhose north pole is𝐮this is the familiar equator, and in ℝ 𝑑 it is the unit sphere of a space with one dimension fewer. For any point 𝐱 of the sphere, the dot product 𝐮 ⋅ 𝐱 is the cosine of the angle between 𝐮 and 𝐱, a number between −1 and 1, and it tells how far 𝐱 lies above or below the equator, so it is called the height of 𝐱, positive toward 𝐮 and negative away from it. On the globe it is the sine of the latitude. To choose an equator at random is to choose its pole 𝐮 at random, and so a random point with a ran dom equator is nothing but a pair of random directions, such as two coin lists shrunk to length 1. The height of 𝐱 above the equator perpendicular to 𝐮 is 𝐮 ⋅ 𝐱, the cosine of the angle between them, and the same number is the height of 𝐮 above the equator perpendicular to 𝐱, so that the crowding of angles toward 90 degrees is a crowding of points toward equators, and the second paradox is the first, seen on the sphere.

图 9.5. 两个方向及其赤道。每个都高出对方的赤道 𝐮 ⋅ 𝐱（虚线）。每个单位向量 𝐮 都有自己的赤道：单位球面上满足 𝐮 ⋅ 𝐱 = 0 的点 𝐱，即与 𝐮 成直角的那些点，构成垂直于 𝐮 的赤道。在一个以 𝐮 为北极的地球仪上，这就是熟悉的赤道；在 ℝ 𝑑 中，它是少一维空间的单位球面。对球面上的任一点 𝐱，点积 𝐮 ⋅ 𝐱 就是 𝐮 与 𝐱 夹角的余弦，一个介于 −1 与 1 之间的数，它告诉我们 𝐱 在赤道之上或之下多远，因此称为 𝐱 的高度：朝向 𝐮 为正，背离为负。在地球仪上它就是纬度的正弦。随机选取一条赤道就是随机选取它的极 𝐮，因此一个随机点配一条随机赤道，不过是一对随机方向，比如两张缩短到长度 1 的硬币列表。𝐱 在垂直于 𝐮 的赤道之上的高度是 𝐮 ⋅ 𝐱，即二者夹角的余弦；同一个数也是 𝐮 在垂直于 𝐱 的赤道之上的高度。因此角度向 90 度拥挤，也就是点向赤道拥挤；第二个悖论不过是第一个悖论在球面上的样子。

55


<!-- Page 64 -->
![page 64](images/image-059.png)

chapter 9

𝐮

figure 9.6. The belt within a tenth of the radius of an equator. The equator need not even be chosen at ran dom, once the points are spread evenly over the whole sphere and not only over the vertices that coins can reach: no direction is then favored above another, and whatever equator is named in advance, nearly every random point lies close to it. The belt within a tenth of the radius of an equator holds a tenth of the sphere in ℝ 3 , 23 percent of it in ℝ 10 , 68 percent in ℝ 100, and in ℝ 1000 all but 0.15 percent of it. No globe can show what this implies. On a globe the equator and a great circle through the poles are two equators at right angles, and their belts cross in two small patches. In ℝ 1000 each belt

图 9.6. 距赤道半径十分之一以内的带。一旦点均匀分布在整张球面上，而不只是分布在硬币能够到达的顶点上，赤道甚至不必随机选取：此时没有任何方向被偏向，无论事先指定哪条赤道，几乎每个随机点都靠近它。距赤道半径十分之一以内的带，在 ℝ 3 中占球面的十分之一，在 ℝ 10 中占 23%，在 ℝ 100 中占 68%，在 ℝ 1000 中占除 0.15% 以外的全部。没有哪个地球仪能显示这意味着什么。在地球仪上，赤道和一条穿过两极的大圆是两条互相垂直的赤道，它们的带在两个小块中相交。在 ℝ 1000 中，每条带

misses at most 0.15 percent of the sphere, so the two together miss at most 0.3 percent, and more than 99.7 percent of the sphere lies within a tenth of the radius of both equators at once. Take ten equators, at right angles to one another, and at least 98 percent of the sphere lies close to all ten. None of this could be guessed from ℝ 2 or ℝ 3 , where all three paradoxes fail, any more than the nameless numbers of the line could be guessed from the counting numbers first met in school.

最多漏掉球面的 0.15%，因此两条合起来最多漏掉 0.3%，球面超过 99.7% 的部分同时位于两条赤道半径十分之一的范围之内。取十条两两垂直的赤道，球面至少 98% 的部分同时靠近这十条。这一切都无法从 ℝ 2 或 ℝ 3 猜出——在那里三个悖论全都失效——正如直线上那些无名之数无法从学校里最先遇到的计数数猜出一样。

56


<!-- Page 65 -->

interlude
