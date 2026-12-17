# Dimensions
维度

W hat comes next need not be guessed, as every power of a sum is made from the one before it by one more multiplication, and a pattern so made can be watched as it forms, term by term, rather than spotted afterward in a finished list. To pass from (𝑎 + 𝑏)3 to (𝑎 + 𝑏)4 is to multiply by one more factor of 𝑎 + 𝑏, and the work splits in two. Multiplying by 𝑎 raises every power of 𝑎 by one, and multiplying by 𝑏 does the same for 𝑏:

接下来要发生什么无需猜测，因为和的每一次幂都是由前一次再乘一遍得到的，而这样形成的模式可以逐项目睹其成形，而不是事后在一份完成的清单中去发现。从 (𝑎 + 𝑏)3 走到 (𝑎 + 𝑏)4，就是再乘上一个 𝑎 + 𝑏 因子，而工作一分为二。乘以 𝑎 会把 𝑎 的每一次幂都提高一次，乘以 𝑏 则对 𝑏 做同样的事：

𝑎(𝑎 + 𝑏)3 = 𝑎4 + 3𝑎3 𝑏 + 3𝑎2 𝑏 2 + 𝑎𝑏3 𝑏(𝑎 + 𝑏)3 = 𝑎3 𝑏 + 3𝑎2 𝑏 2 + 3𝑎𝑏3 + 𝑏4

Each product lines up beneath its match, and adding down the columns gives

每个乘积都排在与之对应的项之下，按列相加便得到

(𝑎 + 𝑏)4 = 𝑎4 + 4𝑎3 𝑏 + 6𝑎2 𝑏 2 + 4𝑎𝑏3 + 𝑏4 . The coefficients 1, 3, 3, 1 have become 1, 4, 6, 4, 1, and each new one is the sum of two old neighbors, 4 = 1 + 3 and 6 = 3 + 3 and 4 = 3 + 1, with a 1 at either end where there is only one neighbor to take; nothing else enters. The next power is made from this one in exactly the same way, and the power after that from the next, so that the coefficients of every power of a sum can be produced without a single multiplication, by addition alone.

(𝑎 + 𝑏)4 = 𝑎4 + 4𝑎3 𝑏 + 6𝑎2 𝑏 2 + 4𝑎𝑏3 + 𝑏4。系数 1、3、3、1 变成了 1、4、6、4、1，其中每一个新数都是原来两个相邻数之和：4 = 1 + 3、6 = 3 + 3、4 = 3 + 1，而在两端只有一个相邻数可取的地方则是 1；没有别的东西进入。下一次幂正以完全相同的方式由这一次生成，再下一次又由下一次生成，于是和的每一次幂的系数都能只用加法、一次乘法也不用地产生出来。

1 1 1 1 2 1 1 3 3 1 1 4 6 4 1 1 5 10 10 5 1 1 6 15 20 15 6 1 1 7 21 35 35 21 7 1 4 6 10

figure 2.1. Pascal’s triangle.

图 2.1. 帕斯卡三角。

Write the coefficients of each power as a row, beginning with (𝑎 + 𝑏)0 = 1, and stack the rows so that every entry sits between the two it came from (Figure 2.1). The rule that

把每一次幂的系数写成一行，从 (𝑎 + 𝑏)0 = 1 开始，再把各行堆叠起来，使每一项都位于它所由来的那两项之间（图 2.1）。这条规则

11 i · 399


<!-- Page 20 -->
![page 20](images/image-009.png)
![page 20](images/image-010.png)

chapter 2

built (𝑎 + 𝑏)4 builds the whole array: each entry is the sum of the two above it, and each row begins and ends with 1. Row 𝑛 holds the coefficients of (𝑎 + 𝑏)𝑛 , with its entries counted from the left starting at zero, so that entry 𝑘 of row 𝑛 is the coefficient of 𝑎 𝑛−𝑘𝑏 𝑘 . Each row reads the same backward as forward, since exchanging 𝑎 and 𝑏 exchanges 𝑎 𝑛−𝑘𝑏 𝑘 with 𝑎 𝑘 𝑏 𝑛−𝑘. Set 𝑎 = 𝑏 = 1 in (𝑎+𝑏)𝑛 and every term becomes its own coefficient, so that each row adds up to (1 + 1)𝑛 = 2𝑛 : the rows shown sum to 1, 2, 4, 8, 16, 32, 64, 128. Read along its diagonals, the triangle lists the counting numbers, then the triangular numbers 1, 3, 6, 10, 15, which count stones laid in a triangle, then 1, 4, 10, 20, which count stones piled in a pyramid on a triangular base, and so outward, one dimension at a time.

造出 (𝑎 + 𝑏)4 的那条规则造出了整个阵列：每一项都是它上方两项之和，每一行都以 1 开头、以 1 结尾。第 𝑛 行容纳 (𝑎 + 𝑏)𝑛 的系数，其各项从左边起从零开始计数，于是第 𝑛 行的第 𝑘 项是 𝑎 𝑛−𝑘𝑏 𝑘 的系数。每一行正读反读都一样，因为交换 𝑎 和 𝑏 就是把 𝑎 𝑛−𝑘𝑏 𝑘 与 𝑎 𝑘 𝑏 𝑛−𝑘 对调。在 (𝑎+𝑏)𝑛 中令 𝑎 = 𝑏 = 1，每一项都变成自己的系数，于是每行之和为 (1 + 1)𝑛 = 2𝑛：图中各行之和依次为 1、2、4、8、16、32、64、128。沿对角线读去，这个三角依次列出计数数，然后是三角形数 1、3、6、10、15——它们数的是摆成三角形的石子——然后是 1、4、10、20，数的是堆在三角形底座上的金字塔形石子，如此向外扩展，每次增加一个维度。

p ick & m ix
挑与混

The rule tells how the entries are built, not what they are; to learn that, multiply out (𝑎 + 𝑏)𝑛 slowly. It is a product of 𝑛 factors, (𝑎 + 𝑏)(𝑎 + 𝑏) ⋯ (𝑎 + 𝑏),

这条规则告诉我们各项如何构建，却没说它们是什么；要知道这一点，就慢慢把 (𝑎 + 𝑏)𝑛 展开。它是 𝑛 个因子的乘积，(𝑎 + 𝑏)(𝑎 + 𝑏) ⋯ (𝑎 + 𝑏)，

and expanding it means choosing, from each factor, either its 𝑎 or its 𝑏, multiplying the choices together, and adding the results over every possible way of choosing. A way of choosing that takes 𝑏 from exactly 𝑘 of the factors, and 𝑎 from the other 𝑛 − 𝑘, produces 𝑎 𝑛−𝑘𝑏 𝑘 . The coefficient of 𝑎 𝑛−𝑘𝑏 𝑘 therefore counts the ways to choose which 𝑘 of the 𝑛 factors supply a 𝑏. This number is written ( 𝑛 𝑘 ) and read 𝑛 choose 𝑘.

展开它意味着从每个因子中选取它的 𝑎 或 𝑏，把所选的乘在一起，并对所有可能的选法求和。一种选法若恰好从 𝑘 个因子中取 𝑏、从其余 𝑛 − 𝑘 个中取 𝑎，就产生 𝑎 𝑛−𝑘𝑏 𝑘。因此 𝑎 𝑛−𝑘𝑏 𝑘 的系数就是数出从 𝑛 个因子中选哪 𝑘 个提供 𝑏 的方法数。这个数写作 ( 𝑛 𝑘 )，读作“𝑛 选 𝑘”。

4 + 6

figure 2.2. Two of five factors, chosen ten ways; shaded cells supply 𝑏. Four choices take the last factor and six leave it: ( 5 2 ) = 4 + 6. It can be counted directly. Pick the 𝑘 factors one at a time: there are 𝑛 candidates for the first pick, 𝑛−1 for the second, and so on down to 𝑛 − 𝑘 + 1 for the last, which makes 𝑛(𝑛 − 1) ⋯ (𝑛 − 𝑘 + 1) ways to pick in order. Each set of 𝑘 factors has been picked many times over, once for every order in which its members could have been taken, and there are 𝑘(𝑘 − 1) ⋯ 2 ⋅ 1 such orders. Dividing, ( 𝑛 𝑘 ) = 𝑛(𝑛 − 1) ⋯ (𝑛 − 𝑘 + 1) 𝑘(𝑘 − 1) ⋯ 2 ⋅ 1 .

图 2.2. 五个因子中取两个，共十种取法；着色格提供 𝑏。四种取法取了最后一个因子，六种没有取：( 5 2 ) = 4 + 6。这可以直接数出来。逐个挑选这 𝑘 个因子：第一次有 𝑛 个候选，第二次有 𝑛−1 个，依此类推直到最后一次有 𝑛 − 𝑘 + 1 个，于是按次序挑选共有 𝑛(𝑛 − 1) ⋯ (𝑛 − 𝑘 + 1) 种方法。每一组 𝑘 个因子都被挑了很多次，其成员每有一种取出顺序就被挑一次，而这样的顺序有 𝑘(𝑘 − 1) ⋯ 2 ⋅ 1 个。相除得到 ( 𝑛 𝑘 ) = 𝑛(𝑛 − 1) ⋯ (𝑛 − 𝑘 + 1) 𝑘(𝑘 − 1) ⋯ 2 ⋅ 1。

For 𝑛 = 5 and 𝑘 = 2 this is (5 ⋅ 4)/(2 ⋅ 1) = 10, one of the two middle entries of row five. The product 𝑘(𝑘−1) ⋯ 2⋅1 is thefactorial 𝑘!, so that 3! = 6 and 5! = 120. Multiplying the top and bottom of the fraction by (𝑛 − 𝑘)! completes the top to 𝑛! and gives the symmetric form ( 𝑛 𝑘 ) = 𝑛! 𝑘! (𝑛 − 𝑘)! . At 𝑘 = 0 this reads 𝑛!/(0! 𝑛!), which ought to be 1, since there is exactly one way to choose nothing: take 𝑎 from every factor. That holds only if 0! = 1. As with 𝑥 0 = 1, nobody chose this value: the formula admits no other, and any rival would break it at 𝑘 = 0.

对 𝑛 = 5、𝑘 = 2，这就是 (5 ⋅ 4)/(2 ⋅ 1) = 10，是第五行两个中间项之一。乘积 𝑘(𝑘−1) ⋯ 2⋅1 就是阶乘 𝑘!，所以 3! = 6、5! = 120。把这个分数的上下同乘 (𝑛 − 𝑘)!，分子就补全为 𝑛!，并给出对称形式 ( 𝑛 𝑘 ) = 𝑛! 𝑘! (𝑛 − 𝑘)!。在 𝑘 = 0 时它读作 𝑛!/(0! 𝑛!)，其值应为 1，因为什么也不选的方法恰好只有一种：从每个因子中取 𝑎。这只有在 0! = 1 时才成立。和 𝑥 0 = 1 一样，这个值并非谁选定的：公式不容许别的值，任何别的值都会在 𝑘 = 0 处破坏它。

12


<!-- Page 21 -->
![page 21](images/image-011.png)

d imens ions

Counting also explains the triangle’s rule. To choose 𝑘 of 𝑛 factors, either take the last factor, and then 𝑘 − 1 more from the first 𝑛 − 1, or leave it, and take all 𝑘 from the first 𝑛 − 1: ( 𝑛 𝑘 ) = ( 𝑛 − 1 𝑘 − 1 ) + ( 𝑛 − 1 𝑘 ).

计数也能解释三角的规则。要从 𝑛 个因子中选 𝑘 个，要么取最后一个因子，再从前 𝑛 − 1 个中取 𝑘 − 1 个；要么不取它，而从前 𝑛 − 1 个中取满 𝑘 个：( 𝑛 𝑘 ) = ( 𝑛 − 1 𝑘 − 1 ) + ( 𝑛 − 1 𝑘 )。

Assembled, the counting gives the expansion of every power of a sum. Thesummation sign ∑, a Greek capital S, instructs that the terms be added for 𝑘 = 0, 1, … , 𝑛:

把这些计数装配起来，就给出和的每一次幂的展开。求和符号 ∑ 是一个希腊大写 S，它指示对 𝑘 = 0、1、… 、𝑛 的各项求和：

(𝑎 + 𝑏)𝑛 = 𝑛 ∑ 𝑘=0 ( 𝑛 𝑘 )𝑎𝑛−𝑘𝑏 𝑘

Written out, this is

写出来就是

(𝑎 + 𝑏)𝑛 = 𝑎𝑛 + 𝑛 𝑎𝑛−1𝑏 + ( 𝑛 2 )𝑎𝑛−2𝑏 2 + ⋯ + 𝑛 𝑎 𝑏𝑛−1 + 𝑏𝑛 .

This is the binomial theorem, and the entries of the triangle are the binomial coefficients.

这就是二项式定理，而这个三角中的各项就是二项式系数。

ascens ion
上升

1 point 1 1 segment 1 2 1 square 1 3 3 1 cube 1 4 6 4 1 tesseract

figure 2.3. The triangle upside down, beside the cubes whose vertices it counts. Turn the triangle over, so that its point rests at the bottom and its rows rise, connoting geometric di mension instead of algebraic expansion. A point is a single vertex. A segment has two vertices, its endpoints, at 0 and 1. A square has four, at (0, 0), (1, 0), (0, 1) and (1, 1), and a cube has eight, whose coordinates are the eight triples of 0s and 1s (Figure 2.5). Sort the vertices of the cube by how many 1s they contain. One vertex, 000, has none; three have one; three have two; and one, 111, has three. That is 1, 3, 3, 1, row three. The square sorts the same way into 1, 2, 1, the segment into 1, 1, and the point into 1. A vertex of the cube in dimension 𝑛 with 𝑘 ones is a choice of which 𝑘 of its 𝑛 coordinates are 1, and there are ( 𝑛 𝑘 ) such choices. Stand the cube on its

图 2.3. 倒置的三角，旁边是它所数出顶点的立方体。把三角翻过来，让尖端朝下、各行向上升起，暗示的是几何维度而非代数展开。一个点只有一个顶点。一条线段有两个顶点，即它在 0 和 1 处的端点。一个正方形有四个，在 (0, 0)、(1, 0)、(0, 1) 和 (1, 1)，而一个立方体有八个，其坐标是 0 和 1 组成的八组三元组（图 2.5）。按所含 1 的个数给立方体的顶点分类：一个顶点 000 没有 1；三个有一个；三个有两个；一个即 111 有三个。这就是 1、3、3、1，即第三行。正方形同样分成 1、2、1，线段分成 1、1，点则分成 1。维度 𝑛 的立方体中带 𝑘 个 1 的顶点，就是选择其 𝑛 个坐标中哪 𝑘 个为 1，共有 ( 𝑛 𝑘 ) 种选法。把立方体立在它的

vertex 000, with 111 straight above it, and the vertices hang in four evenly spaced levels of one, three, three and one. The same numbers count the faces that meet at a single vertex: at 000 meet the vertex itself, three edges, three square faces, and the one solid cube, a face of dimension 𝑘 for each choice of 𝑘 of the three directions. Nothing stops the counting at three. The cube in dimension four, called the tesseract, has a vertex for every list of four 0s and 1s, sixteen in all, and they fall into levels of 1, 4, 6, 4, 1. The tesseract cannot be built in three dimensions, and a drawing shows only its shadow, but its vertices can be counted anyway: there are 2 4 = 16 of them, the sum of row four. Every row sum 2 𝑛 counts the vertices of the cube in dimension 𝑛.

顶点 000 之上，111 正对着它，各顶点便悬挂在四个等间距的层上，分别为一个、三个、三个和一个。同样的这些数也数出在单个顶点处相交的面：在 000 处相交的有顶点本身、三条棱、三个正方形面，以及那一个实体立方体——三个方向中每选 𝑘 个就对应一个 𝑘 维的面。计数并不在三维处停止。四维的立方体称为超立方体（tesseract），四个 0 和 1 组成的每个列表对应一个顶点，共十六个，它们分成 1、4、6、4、1 各层。超立方体无法在三维中构造，图画只能显示它的影子，但它的顶点照样可以数出来：共有 2 4 = 16 个，即第四行之和。每一行之和 2 𝑛 数出维度 𝑛 的立方体的顶点数。

13


<!-- Page 22 -->
![page 22](images/image-012.png)
![page 22](images/image-013.png)
![page 22](images/image-014.png)
![page 22](images/image-015.png)

chapter 2

0 1 2 3 4

figure 2.4. From point to tesseract, each the last dragged one unit along a new direction. The vertices double: 1, 2, 4, 8, 16.

图 2.4. 从点到超立方体，每一个都是把前一个沿一个新方向拖动一个单位。顶点数翻倍：1、2、4、8、16。

000 100 010

001 110

101 011 111

figure 2.5. The vertices of the cube. The triangle’s rule appears in the geometry as well. A cube is a square dragged one unit along a new direc tion. The square’s vertices stay at the bottom, with last coordinate 0, and their copies appear at the top, with last coordinate 1, each carrying one more 1 than the vertex it copies. The vertices of the cube with 𝑘 ones are therefore the square’s vertices with 𝑘 ones, together with the copies of its vertices with 𝑘 − 1 ones, and the count is the rule itself: 3 = 2 + 1. Each cube is built from the one below, as each row of the upturned triangle is built from the row beneath. The climb continues: a photograph a thousand pixels on a side is a list of a million grey levels, each between 0 and 1, and so a point of the cube in dimension one million, whose row of the triangle has a middle entry more than three hundred thousand digits long. The machines of this book work far up the triangle, in rows numbered by the hundred, the thousand and the million.

图 2.5. 立方体的顶点。三角的规则也出现在几何中。立方体是把一个正方形沿一个新方向拖动一个单位得到的。正方形的顶点留在底部，最后一个坐标为 0，它们的副本出现在顶部，最后一个坐标为 1，每个副本都比它所复制的顶点多带一个 1。因此，带 𝑘 个 1 的立方体顶点，就是带 𝑘 个 1 的正方形顶点，加上带 𝑘 − 1 个 1 的顶点的副本，而这个计数正是那条规则本身：3 = 2 + 1。每个立方体都由下面那个构建而成，正如倒置三角的每一行都由它下面那一行构建而成。这种攀升还在继续：一张每边一千像素的照片是一百万个灰度值的列表，每个值都在 0 和 1 之间，因此它是维度一百万的立方体中的一个点，而三角中相应那一行的中间项长达三十多万位数字。本书中的机器工作在三角的高处，在那些以百、以千、以百万编号的行里。

crust
地壳

What has the binomial theorem itself, and not only its coefficients, to do with dimension? It governs how a region grows. Draw a disk of radius 𝑅, whose area is 𝜋𝑅2 , and let the radius grow by a small amount, which by long custom is called 𝜀. Row two of the triangle expands the new area, 𝜋(𝑅 + 𝜀)2 = 𝜋𝑅2 + 2𝜋𝑅 𝜀 + 𝜋𝜀2 , so the area has grown by 2𝜋𝑅 𝜀 + 𝜋𝜀2 . The number 2𝜋𝑅 in the first term is the circumference. The added area is a thin ring around the disk (Figure 2.7), and a ring so thin is nearly a strip, as long as the circumference and as wide as 𝜀, with area length times width. The second term, 𝜋𝜀2 , is what the strip misses: a whisker of a whisker, one small number times another. With 𝑅 = 1 and 𝜀 = 1/100, the first term is about 0.0628 and the second about 0.000314, two hundred

二项式定理本身——而不只是它的系数——与维度有什么关系？它支配着一个区域如何增长。画一个半径为 𝑅 的圆盘，其面积为 𝜋𝑅2，让半径增长一个很小的量，按照悠久的惯例称之为 𝜀。三角的第二行展开新的面积，𝜋(𝑅 + 𝜀)2 = 𝜋𝑅2 + 2𝜋𝑅 𝜀 + 𝜋𝜀2，于是面积增加了 2𝜋𝑅 𝜀 + 𝜋𝜀2。第一项中的数 2𝜋𝑅 就是圆周长。增加的面积是圆盘周围一圈薄环（图 2.7），而如此之薄的环几乎就是一条带子，长度等于圆周长，宽度等于 𝜀，面积等于长乘宽。第二项 𝜋𝜀2 是这条带子所遗漏的：须眉之须眉，一个小数字乘以另一个。取 𝑅 = 1、𝜀 = 1/100，第一项约为 0.0628，第二项约为 0.000314，小了两百

14


<!-- Page 23 -->
![page 23](images/image-016.png)

d imens ions

𝑠 2 𝑠𝜀

1, 2, 1 𝑠 3

1 3 3 1

figure 2.6. A square and a cube grown by 𝜀 from one vertex, in pieces 1, 2, 1 and 1, 3, 3, 1. The strips and slabs are the leading growth.

图 2.6. 一个正方形和一个立方体从一个顶点按 𝜀 增长，分成 1、2、1 和 1、3、3、1 几块。那些条带和板层是增长的主导部分。

times smaller; with 𝜀 = 1/1000 the second is two thousand times smaller. The smaller the growth, the more completely the circumference accounts for it.

倍；取 𝜀 = 1/1000 时第二项小了两千倍。增长越小，圆周长就越完整地解释了它。

𝑅 𝜀

figure 2.7. A thin ring. The ball does the same with row three. Its volume is 4 3 𝜋𝑅3 , and 4 3 𝜋(𝑅 + 𝜀)3 = 4 3 𝜋𝑅3 + 4𝜋𝑅2 𝜀 + 4𝜋𝑅 𝜀2 + 4 3 𝜋𝜀3 . The leading piece of the growth, 4𝜋𝑅2 𝜀, is a shell of thickness 𝜀wrapped around the ball, and 4𝜋𝑅2 is the area of the sphere it wraps. Archimedes won both the volume of the ball and the area of its surface, by other means, in the third century BC; here the second falls out of the first by multiplying out a cube. A square makes a good test. A square of side𝑠 has area𝑠 2 , and (𝑠 + 𝜀)2 = 𝑠 2 + 2𝑠 𝜀 + 𝜀2 , but 2𝑠 is only half of the perimeter 4𝑠. Yet the method has not failed: lengthening the side while one vertex is held fixed adds strips along two sides only, whereas the disk grew evenly in every direction because its radius is measured from the center. Measure the square from its center too, by its half-side ℎ, so that its area is 4ℎ2 . Then 4(ℎ + 𝜀)2 = 4ℎ2 + 8ℎ 𝜀 + 4𝜀2 , and 8ℎ is the whole perimeter. Every power behaves alike. By the binomial theorem,

图 2.7. 一圈薄环。球体对第三行做同样的事。它的体积是 4 3 𝜋𝑅3，而 4 3 𝜋(𝑅 + 𝜀)3 = 4 3 𝜋𝑅3 + 4𝜋𝑅2 𝜀 + 4𝜋𝑅 𝜀2 + 4 3 𝜋𝜀3。增长的主导部分 4𝜋𝑅2 𝜀 是包裹在球体外、厚度为 𝜀 的一层壳，而 4𝜋𝑅2 是它所包裹的球面面积。阿基米德在公元前二世纪用别的方法赢得了球体的体积及其表面积；这里第二者是通过展开一个立方体而从第一者中掉出来的。正方形是个很好的检验。边长为 𝑠 的正方形面积为 𝑠 2，且 (𝑠 + 𝜀)2 = 𝑠 2 + 2𝑠 𝜀 + 𝜀2，但 2𝑠 只是周长 4𝑠 的一半。然而这个方法并未失败：在固定一个顶点的同时加长边长，只沿两条边增加条带，而圆盘之所以在各个方向均匀增长，是因为它的半径是从中心量起的。也从中心来度量正方形，用它的半边长 ℎ，于是其面积为 4ℎ2。那么 4(ℎ + 𝜀)2 = 4ℎ2 + 8ℎ 𝜀 + 4𝜀2，而 8ℎ 正是整个周长。每一种幂都表现相同。由二项式定理，

(𝑅 + 𝜀)𝑛 = 𝑅𝑛 + 𝑛𝑅𝑛−1𝜀 + ( 𝑛 2 )𝑅𝑛−2 𝜀 2 + ⋯ + 𝜀𝑛 ,

so the leading piece of the growth is 𝑛𝑅𝑛−1 𝜀, its coefficient 𝑛 taken from row 𝑛, just after its leading 1, and every term after it contains 𝜀 2 or a higher power. Those terms are small, and smaller in proportion as 𝜀 shrinks: once 𝜀 is less than 1, all of them together come to less than (𝑅 + 1)𝑛 𝜀 2 , a fixed multiple of 𝜀 2 . An amount that stays below some fixed multiple of 𝜀 2 whenever 𝜀 is small enough is written 𝑂(𝜀2 ), read “big-O of 𝜀 squared” or simply “higher-order terms”, and with it the whiskers of whiskers are gathered under one sign, (𝑅 + 𝜀)𝑛 = 𝑅𝑛 + 𝑛𝑅𝑛−1𝜀 + 𝑂(𝜀2 ).

于是增长的主导部分是 𝑛𝑅𝑛−1 𝜀，其系数 𝑛 取自第 𝑛 行、紧跟在开头的 1 之后，而它后面的每一项都含有 𝜀 2 或更高次幂。那些项很小，而且随着 𝜀 缩小成比例地更小：一旦 𝜀 小于 1，它们全体加起来不到 (𝑅 + 1)𝑛 𝜀 2，即 𝜀 2 的某个固定倍数。当 𝜀 足够小时始终低于 𝜀 2 某个固定倍数的量记作 𝑂(𝜀2)，读作“𝜀 平方的大 O”，或简称“高阶项”；有了它，须眉之须眉便被归拢到一个符号之下：(𝑅 + 𝜀)𝑛 = 𝑅𝑛 + 𝑛𝑅𝑛−1𝜀 + 𝑂(𝜀2)。

The 𝜋𝜀2 of the disk is such an amount, and so is the 4𝜋𝑅 𝜀2 + 4 3 𝜋𝜀3 of the ball. A machine that learns measures change in exactly this way, keeping the first piece and setting the rest

圆盘的 𝜋𝜀2 就是这样一个量，球体的 4𝜋𝑅 𝜀2 + 4 3 𝜋𝜀3 也是如此。一台会学习的机器正是以这种方式度量变化：保留第一部分，而把其余的

15


<!-- Page 24 -->

chapter 2

aside, though where the disk had a single radius to grow, the largest machines have trillions of numbers to adjust. The disk grows by its circle, the ball by its sphere, and the square, measured from its center, by its perimeter. In each case the factor that appears, the 2 in 2𝜋𝑅 or the 3 that turns 4 3 𝜋𝑅3 into 4𝜋𝑅2 , is the entry just after the leading 1 in a row of the triangle. A region grows by its boundary, one dimension down. The rule works where nothing can be drawn. The ball of radius 𝑅 in dimension four, made of the points within 𝑅 of a center, has volume 1 2 𝜋 2𝑅 4 , and row four says that the sphere bounding it has size 4 ⋅ 1 2 𝜋 2𝑅 3 = 2𝜋2𝑅 3 , a three-dimensional volume wrapped around a ball that nobody has seen. The volumes of the balls form a pattern of their own, stranger than the triangle’s. In each even dimension 2𝑚, the ball of radius 𝑅 has volume

搁置一旁——不过，圆盘只有单一半径需要增长，而最大的机器却有数以万亿计的数字要调整。圆盘靠它的圆周增长，球体靠它的球面增长，而正方形若从中心度量，则靠它的周长增长。在每种情形中，出现的那个因子——2𝜋𝑅 中的 2，或把 4 3 𝜋𝑅3 变成 4𝜋𝑅2 的 3——正是三角某一行中紧跟在开头 1 之后的那一项。一个区域靠它的边界增长，也就是低一个维度的东西。这条规则在无法画图的地方也成立。维度四中半径为 𝑅 的球，由距中心不超过 𝑅 的点构成，其体积为 1 2 𝜋 2𝑅 4，而第四行表明界定它的球面大小为 4 ⋅ 1 2 𝜋 2𝑅 3 = 2𝜋2𝑅 3——一个包裹着从未有人见过的球体的三维体积。这些球的体积构成了自己的模式，比三角的还要奇怪。在每一个偶数维度 2𝑚 中，半径为 𝑅 的球的体积为

𝜋 𝑚 𝑚! 𝑅 2𝑚

so that the disk has 𝜋𝑅2 , the ball in dimension four 1 2 𝜋 2𝑅 4 , in six 1 6 𝜋 3𝑅 6 , and in eight 1 24𝜋 4𝑅 8 . Dimension zero fits as well, since a ball there is a single point, of volume 1, and 𝜋 0 /0! = 1 because 0! = 1. The odd dimensions keep the same company less tidily, with 4 3 𝜋𝑅3 in three and 8 15𝜋 2𝑅 5 in five; the pattern is stated here without proof. Take 𝑅 = 1 and the volumes climb, from 2 in dimension one through 𝜋, 4.19 and 4.93 to 5.26 in dimension five, and then fall, to 5.17 in six, 2.55 in ten and 0.026 in twenty, since the factorial below grows faster than any power of 𝜋 above. In high dimension the ball of radius 1 holds almost nothing. Why should 𝜋 enter once for every two dimensions, and what are the factorials, which count the orders in which things can be chosen, doing in a volume?

于是圆盘有 𝜋𝑅2，四维的球有 1 2 𝜋 2𝑅 4，六维有 1 6 𝜋 3𝑅 6，八维有 1 24𝜋 4𝑅 8。零维也吻合，因为那里的球只是一个点，体积为 1，而 𝜋 0 /0! = 1，因为 0! = 1。奇数维度与同一伙人相处得不那么整齐：三维是 4 3 𝜋𝑅3，五维是 8 15𝜋 2𝑅 5；这个模式在此不加证明地陈述。取 𝑅 = 1，体积一路攀升，从一维的 2 经过 𝜋、4.19 和 4.93，到五维的 5.26，然后下降——六维为 5.17，十维为 2.55，二十维为 0.026——因为下面的阶乘比上面的任何 𝜋 的幂都增长得更快。在高维中，半径为 1 的球几乎装不下任何东西。为什么每两个维度就出现一次 𝜋？而那些阶乘——它们数的是事物可以被选取的次序——在一个体积里又在做什么？

16


<!-- Page 25 -->

3
