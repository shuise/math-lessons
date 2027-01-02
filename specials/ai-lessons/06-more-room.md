# More Room
更多空间

I magine a room, and in it a corner where two walls meet the floor, three flat surfaces set at right angles, each to each. Every point of the room, a mote of dust or the tip of a lamp, is fixed by three numbers measured from that corner: its distance from the first wall, its distance from the second, and its height above the floor. Descartes is said to have conceived the idea while watching a fly crawl across the ceiling above his bed, a story with no witness and no shortage of tellers. The three numbers are the coordinates of the point, the corner where all three vanish is the origin, and the three edges running out from it, where the surfaces meet in pairs, are the axes, along which every distance is measured.

想象一个房间，其中有一个墙角，两面墙与地板在此相遇，三个平面两两成直角。房间里的每一点——一粒尘埃或灯尖——都由从那个墙角量出的三个数确定：它到第一面墙的距离、到第二面墙的距离，以及它高出地板的高度。据说笛卡尔是在躺在床上时看着一只苍蝇在天花板上爬行而想到这个主意的，这个故事没有目击者，却从不缺少讲述者。这三个数就是该点的坐标，三者都为零的那个墙角是原点，而从它伸出的三条棱——即各平面两两相交之处——就是坐标轴，一切距离都沿着它们来量度。

𝑥 𝑦 𝑧

𝑧 𝑥 𝑦

figure 6.1. A point of the room, fixed by its distances from two walls and the floor. The plane, like a page of an atlas, asks for two coordinates, measured along two axes at right angles, but the machines of this book demand far more room. A handwritten digit, scanned as a grid of 28 × 28 grey levels, is a list of 784 numbers, and such a list fixes a point as surely as three numbers fix a mote of dust, in a room of 784 walls, each set at right angles to all the rest. No one can stand in such a room or sketch its corner, nor does the arithmetic ask it: whatever can be done with three coordinates can be done with 784, or with a million, and the rest of the book is spent in rooms like these.

图 6.1. 房间中的一个点，由它到两面墙和地板的距离确定。平面就像地图册的一页，需要两个坐标，沿着两条成直角的轴量度；但本书中的机器需要大得多的空间。一个手写数字被扫描成 28 × 28 的灰度网格后，就是一张含 784 个数的列表；这样一张列表确定一个点，正如三个数确定一粒尘埃，只不过那是一个有 784 面墙的房间，每面墙都与其余各面成直角。没有人能站进这样的房间，或画出它的墙角，算术也不要求这样做：凡用三个坐标能做的事，用 784 个、乃至一百万个坐标同样能做，而本书余下的部分都将待在这样的房间里。

addresses
地址

A list of 𝑛 real numbers, taken in order, is the address of a point in a space of 𝑛 dimensions, and the set of all such lists is written ℝ 𝑛 , read aloud as “R n”, not “R to the 𝑛”, since the raised 𝑛 counts the entries in each list. The number line is ℝ 1 , the plane ℝ 2 , the room ℝ 3 , and the digit dwells in ℝ 784. Order matters, as each place in the list belongs to one axis, so that (1, 2, 3)and (3, 2, 1)are different points of the room, the one close to the first wall and high up, the other farther from it and low by the floor. A real room ends at its walls, while ℝ 𝑛 runs on through them, its axes stretching

按顺序列出的一张含 𝑛 个实数的列表，就是 𝑛 维空间中一个点的地址，所有这类列表构成的集合记作 ℝ 𝑛，读作“R n”，而不是“R 的 𝑛 次方”，因为上标的 𝑛 计的是每张列表中的项数。数轴是 ℝ 1，平面是 ℝ 2，房间是 ℝ 3，而数字则居于 ℝ 784。顺序很重要，因为列表中的每个位置都属于一条轴，于是 (1, 2, 3) 与 (3, 2, 1) 是房间中不同的点：前者靠近第一面墙且位置很高，后者离墙较远且贴近地板。真实的房间到墙为止，而 ℝ 𝑛 却穿过墙继续延伸，它的轴

35 iv · 657


<!-- Page 44 -->
![page 44](images/image-036.png)
![page 44](images/image-037.png)

chapter 6

without end both ways from the origin, so that a coordinate may be negative and every list of real numbers, signs and all, is a point. The dimension of the space is the length of its lists, which is also the number of independent directions in which a point may move: a step along one axis alters one coordinate and leaves the rest untouched, and there are as many axes as entries.

从原点向两个方向无限延伸，因此坐标可以为负，而且每一张实数列表——连同其符号——都是一个点。空间的维数就是其列表的长度，也就是一个点可以独立移动的方向数：沿一条轴迈一步会改变一个坐标而使其余坐标不变，轴的条数与项数一样多。

three faces
三副面孔

The object that fills these rooms bears one name and shows three faces. To a physicist a vector is an arrow, a displacement or a velocity or a force, a thing of length and direction that may be slid anywhere in space so long as its length and heading are kept. To a geometer it is a point, a place in space. To a machine it is a list of numbers, grey levels or prices or measurements, stored one after another. These are one object: set the tail of an arrow at the origin and its head lands on a point, whose coordinates are a list. Every arrow from the origin ends at exactly one point, every point is the head of exactly one such arrow, and every list is the address of both. The question decides the reading, the arrow for motion, the point for place, the list for computation. Only the list survives the climb into dimensions beyond drawing, and it carries the arrow with it, since length and direction can both be recovered from its entries.

充满这些房间的对象只有一个名字，却呈现三副面孔。在物理学家看来，向量是一支箭，是位移、速度或力，是有长度和方向的东西，只要保持其长度和朝向，就可以在空间中任意滑动。在几何学家看来，它是一个点，是空间中的一个位置。在机器看来，它是一张数字列表——灰度、价格或测量值——一个接一个地存储着。这三者是同一个对象：把一支箭的尾部放在原点，它的箭头就落在一个点上，而该点的坐标正是一张列表。每一支从原点出发的箭恰好终止于一个点，每一个点恰好是这样一支箭的箭头，而每一张列表都是这两者的地址。问题决定了读法：问运动就用箭，问位置就用点，问计算就用列表。只有列表能一路攀升到无法绘画的高维，并且它把箭也一起带了上去，因为长度和方向都可以从它的各项中恢复出来。

= T

figure 6.2. A vector is a column; laid on its side, it carries a T. A vector is written in bold, as 𝐯 or 𝐱, and its entries are stacked in a column:

图 6.2. 向量是一列；把它放倒时，会带一个 T。向量用粗体书写，如 𝐯 或 𝐱，它的各项堆叠成一列：

𝐯 = ( 𝑣1 𝑣2 ⋮ 𝑣𝑛 ) .

The column is the shape in which vectors are handed to the machines, and the habit is best formed early. In a line of text a column sits awkwardly, so there it is laid on its side and marked with a small T, for transpose: (3, 1, 4)T is the column whose entries are 3, 1 and 4. A point named only as a place, such as the point (1, 2, 3) of the room, keeps its plain form.

列是向量交给机器时的形状，最好一开始就养成这个习惯。在一行文字中，列摆放起来很别扭，因此就把它放倒，并标上一个小 T 表示转置：(3, 1, 4)T 就是各项为 3、1、4 的那个列。仅仅作为位置来命名的点，例如房间中的点 (1, 2, 3)，则保持其原本的形式。

walk & stretch
行走与拉伸

Arrows come first: to add 𝐮 and 𝐯, slide 𝐯, keeping its length and heading, until its tail rests on the head of 𝐮. The arrow from the tail of 𝐮 to the head of 𝐯, so placed, is the sum 𝐮 + 𝐯, ending where a walk along 𝐮 and then along 𝐯 would end. Laid the other way round, 𝐮 after 𝐯, the two arrows trace the other two sides of a parallelogram and reach the same far corner, so 𝐮 + 𝐯 = 𝐯 + 𝐮. Scaling stretches an arrow: 2𝐮 points the same way as 𝐮 and is twice as long, 1 2 𝐮 is half as long, and −𝐮 is 𝐮 reversed. The difference 𝐯 − 𝐮 is the arrow that must be added to 𝐮 to reach 𝐯, which is the arrow from the head of 𝐮 to the head of 𝐯.

先说箭：要把 𝐮 和 𝐯 相加，就保持 𝐯 的长度和朝向滑动它，直到它的尾部落在 𝐮 的头部。这样放置后，从 𝐮 的尾部指向 𝐯 的头部的箭就是和 𝐮 + 𝐯，它终止于沿 𝐮 走完再沿 𝐯 走完所到达的地方。若换个顺序，先 𝐯 后 𝐮，两支箭就描出平行四边形的另外两条边，并到达同一个远角，所以 𝐮 + 𝐯 = 𝐯 + 𝐮。缩放会拉伸一支箭：2𝐮 与 𝐮 同向且长度是它的两倍，1 2 𝐮 长度减半，而 −𝐮 是 𝐮 的反向。差 𝐯 − 𝐮 就是必须加到 𝐮 上才能到达 𝐯 的那支箭，即从 𝐮 的头部指向 𝐯 的头部的箭。

36


<!-- Page 45 -->
![page 45](images/image-038.png)
![page 45](images/image-039.png)

more room

𝐮 𝐯 𝐮 + 𝐯

figure 6.3. Head to tail in either order: the same diagonal. Written as lists, the walks become arithmetic. A walk along 𝐮 shifts the first coordinate by 𝑢1 , the second by 𝑢2 , and so on down the list, a walk along 𝐯 shifts them by 𝑣1 , 𝑣2 , and so on, and the two walks together shift each coordinate by the sum, so that vectors add entry by entry,

图 6.3. 无论首尾相接的顺序如何，都是同一条对角线。写成列表后，行走就变成了算术。沿 𝐮 行走使第一个坐标改变 𝑢1，第二个改变 𝑢2，如此沿着列表往下；沿 𝐯 行走使它们改变 𝑣1、𝑣2，等等；两次行走合起来使每个坐标改变两者之和，因此向量是逐项相加的，

𝐮 + 𝐯 = ( 𝑢1 + 𝑣1 𝑢2 + 𝑣2 ⋮ 𝑢𝑛 + 𝑣𝑛 ) , 𝑐 𝐮 = ( 𝑐 𝑢1 𝑐 𝑢2 ⋮ 𝑐 𝑢𝑛 ) ,

and scaling by a number 𝑐 multiplies every entry by 𝑐. In the plane, (2, 1)T + (1, 3)T = (3, 4)T . The vector whose entries are all zero is the zero vector 𝟎, the arrow that goes nowhere, and 𝐮 + 𝟎 = 𝐮. Every law of ordinary addition holds for vectors, as each holds in every entry on its own.

而乘以一个数 𝑐 就是把每一项都乘以 𝑐。在平面中，(2, 1)T + (1, 3)T = (3, 4)T。各项全为零的向量是零向量 𝟎，即哪儿也不去的箭，且 𝐮 + 𝟎 = 𝐮。普通加法的每条法则对向量都成立，因为它在每一项上各自成立。

𝐮 𝐯 1 2 (𝐮 + 𝐯)

figure 6.4. Two digits and their average, each grey level halfway between. Two vectors of ℝ 784 are added by 784 additions, one per

图 6.4. 两个数字及其平均值，每个灰度都取二者之中点。ℝ 784 中的两个向量靠 784 次加法相加，每条轴

axis, and the length of the lists makes no other difference to the rules. Adding and scaling are, moreover, exactly what an average requires: the average of 𝑁 vectors is their sum scaled by one over their number,

一次，列表的长度对法则没有别的影响。而且，加法与缩放正是求平均值所需要的：𝑁 个向量的平均值是它们的和乘以它们个数的倒数，

𝐦 = 1 𝑁 (𝐱1 + 𝐱2 + ⋯ + 𝐱𝛮),

and as both operations act entry by entry, each entry of 𝐦 is the ordinary average of the corresponding entries, taken one axis at a time. Averaged, two pictures 𝐮 and 𝐯, a four and a nine, give 1 2 (𝐮 + 𝐯), in which every pixel stands halfway between its two grey levels, the four and the nine laid one over the other, each half faded: a double exposure, and no digit at all. The 5,842 fours among the sixty thousand digits average to something better, a four, blurred, yet one that any reader would name: dark along the upright stroke and the crossbar that nearly every four shares, and a faint grey at the top, where some writers close the four and others leave it open.

由于两种运算都是逐项起作用的，𝐦 的每一项都是对应各项的普通平均值，一次取一条轴。把两幅图像 𝐮 和 𝐯——一个 4 和一个 9——平均，得到 1 2 (𝐮 + 𝐯)，其中每个像素都处在两个灰度值的正中间，4 和 9 叠在一起，各自淡去一半：这是一次双重曝光，根本不成其为数字。而六万个数字中的 5,842 个 4 平均起来则得到更好的结果——一个模糊的 4，却是任何读者都能叫出的 4：在几乎所有 4 共有的竖笔和横杠上颜色较深，而在顶部则是淡淡的灰色，因为有些书写者把 4 的圈闭合，另一些则让它敞开着。

cornered
角点

The vertices of a cube were counted earlier by their coordinates, lists of 0s and 1s, and those lists are now vectors. The unit cube in ℝ 𝑛 , with one vertex at the origin and edges of length 1 along the axes, has a vertex for every list of 𝑛 zeros and ones, 2 𝑛 in all, every one a point of a room of 𝑛 dimensions. Round every grey level of a digit’s picture to black or white, 1 where there is ink and 0 where there is none, and the digit becomes a list of 784 zeros and ones, a vertex of the

早先我们按坐标数过立方体的顶点，那是一些由 0 和 1 组成的列表，而现在这些列表就是向量。ℝ 𝑛 中的单位立方体，有一个顶点在原点，各条轴方向的棱长为 1，它对于每一张由 𝑛 个 0 和 1 组成的列表都有一个顶点，总共 2 𝑛 个，每一个都是 𝑛 维房间中的一个点。把一个数字图像的每个灰度都取整为黑或白，有墨处记为 1，无墨处记为 0，这个数字就变成一张由 784 个 0 和 1 组成的列表，即

37


<!-- Page 46 -->
![page 46](images/image-040.png)

chapter 6

28 × 28 784

figure 6.5. A digit in black and white: a vertex of the unit cube in ℝ 784 .

图 6.5. 一个黑白数字：ℝ 784 中单位立方体的一个顶点。

unit cube in ℝ 784. That cube has 2 784 vertices, a number 237 digits long. Choose one

ℝ 784 中单位立方体的一个顶点。那个立方体有 2 784 个顶点，这个数有 237 位。随机选一个，

at random, deciding each pixel by the toss of a coin, and the picture is static, a grey fizz without a stroke in it; choose another, and it is static again. Nearly every vertex of this cube is such static, and two chosen at random disagree in about half their 784 pixels, where two scrawled fours, rounded the same way, disagree in far fewer. Every handwritten digit ever scanned at this size, rounded the same way, is one of these vertices, and together they are as nothing beside the whole: the sixty thousand of the collection make up a fraction of the vertices whose decimal begins with more than two hundred zeros. The digits huddle in a vanishingly small part of an enormous room.

用抛硬币来决定每个像素，图像就是一片雪花噪音，里面没有一笔一画；再选一个，还是噪音。这个立方体几乎每个顶点都是这样的噪音，随机选两个，它们在约一半的 784 个像素上不一致，而两个潦草写就、以同样方式取整的 4 不一致的地方要少得多。以这种尺寸扫描过的每一个手写数字，以同样方式取整后，都是这些顶点之一；而它们合在一起，与全体相比简直微不足道：这六万个样本只占顶点中极小的一部分，其小数表示以二百多个零开头。这些数字蜷缩在一个巨大房间中微乎其微的一角。

product placement
乘积植入

The complex plane is ℝ 2 with something more. Its points 𝑎 + 𝑏𝑖 carry a real coordinate 𝑎

复平面就是 ℝ 2 再加上一点东西。它的点 𝑎 + 𝑏𝑖 带有一个实坐标 𝑎

and an imaginary coordinate 𝑏, any two of them multiply, by the rule (𝑎 + 𝑏𝑖)(𝑐 + 𝑑𝑖) = (𝑎𝑐 − 𝑏𝑑) + (𝑎𝑑 + 𝑏𝑐) 𝑖, to give a third point of the plane, and multiplication by a point of the unit circle turns the whole plane about the origin. Nothing of the kind comes with ℝ 𝑛 , whose vectors add, subtract and scale, but in general admit no product of two vectors giving a third that keeps the laws of arithmetic and allows division. Ferdinand Frobenius proved in 1877 that such a product, with the order of the factors allowed to matter, exists only for lists of one, two or four numbers: the real numbers, the complex numbers, and a system of four coordinates found in 1843.1 The complex numbers, which made the turning of the plane a matter of multiplication, leave no heir in ℝ 784, where vectors are

和一个虚坐标 𝑏，其中任意两点都可以按规则 (𝑎 + 𝑏𝑖)(𝑐 + 𝑑𝑖) = (𝑎𝑐 − 𝑏𝑑) + (𝑎𝑑 + 𝑏𝑐) 𝑖 相乘，得到平面上的第三个点；而乘以单位圆上的一个点，就会使整个平面绕原点旋转。ℝ 𝑛 却没有这类东西：它的向量可以相加、相减和缩放，但一般不允许两个向量相乘得到第三个向量、同时保持算术法则并允许除法。费迪南德·弗罗贝尼乌斯在 1877 年证明，这样的乘积（允许因子的顺序起作用）只存在于含一个数、两个数或四个数的列表中：即实数、复数，以及 1843 年发现的一个四坐标系统。1 复数使平面的旋转成为乘法之事，但它在 ℝ 784 中没有留下继承者；在那里，向量只能

added and scaled but never divided.

被相加和缩放，却永远不能被除。

1William Hamilton’s quaternions, which he cut into the stone of a Dublin bridge on 16 October 1843 as 𝑖 2 = 𝑗2 = 𝑘2 = 𝑖𝑗𝑘 = −1. In them 𝑖𝑗 and 𝑗𝑖 differ. They still turn the cameras of video games and the orientations of spacecraft.

1威廉·哈密顿的四元数，他在 1843 年 10 月 16 日把 𝑖 2 = 𝑗2 = 𝑘2 = 𝑖𝑗𝑘 = −1 刻在都柏林一座桥的石头上。在四元数中，𝑖𝑗 与 𝑗𝑖 不同。它们至今仍在转动电子游戏的摄像机和航天器的姿态。

38


<!-- Page 47 -->

7
