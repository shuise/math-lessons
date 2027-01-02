# Functions
函数

A function is a rule that accepts an input and returns an output, and the functions met so far, the exponential and the logarithm, the cosine and the sine, have been studied one at a time, each through its own series or circle. Two functions can also be joined into one by carrying them out in sequence, the output of the first handed to the second as its input; this is called composition. If 𝑔 sends 𝑥 to 𝑔(𝑥), and 𝑓 then sends 𝑔(𝑥) to 𝑓(𝑔(𝑥)), the two together make a single function, the composite 𝑓 ∘ 𝑔:

函数是一种规则，它接受一个输入并返回一个输出；迄今为止遇到的函数——指数、对数、余弦和正弦——都是一次研究一个的，各自通过自己的级数或圆来研究。两个函数也可以通过依次执行而合并为一个：把第一个的输出交给第二个作为其输入；这称为复合。若 𝑔 把 𝑥 送到 𝑔(𝑥)，而 𝑓 随后把 𝑔(𝑥) 送到 𝑓(𝑔(𝑥))，那么两者合起来构成一个单独的函数，即复合函数 𝑓 ∘ 𝑔：

(𝑓 ∘ 𝑔)(𝑥) = 𝑓(𝑔(𝑥)).

The function applied first is written nearest the input, on the right, so that a composite is read from right to left, against the direction of the page. Composites have already appeared without the name. To feed 𝑖𝑥 to the exponential is to compose it with the function that multiplies by 𝑖, and the logarithm was defined by undoing, which is composition again, since the exponential composed with the logarithm returns every positive number to where it started: 𝑒 ln 𝑥 = 𝑥. Composition looks too plain to matter, and yet the transformations with which this book began, images into numbers, numbers into judgments, judgments into words, are carried out in just this way, each stage handing its output to the next, so that every machine in these pages is a long composite of simple stages, none of which could do the work alone. A function can be taken apart as well as put together. Cosine and sine are the two halves into which the exponential falls when it is fed 𝑖𝑥, and both repeat after every turn of 2𝜋. The exponential has other children, which appear in a non-imaginary mirror: one of them went to toil inside the machines.

最先应用的函数写得离输入最近，即在右侧，因此复合函数要从右往左读，与书页的方向相反。复合此前已经出现过，只是没有这个名字。把 𝑖𝑥 喂给指数函数，就是把它与乘以 𝑖 的函数复合；而对数是通过“撤销”来定义的，这同样是复合，因为指数函数与对数复合后把每一个正数都送回它出发的地方：𝑒 ln 𝑥 = 𝑥。复合看起来太平凡，似乎无足轻重，然而本书开篇的那些变换——图像变成数字、数字变成判断、判断变成文字——正是以这种方式完成的：每一阶段把自己的输出交给下一阶段，因此这些页面里的每一台机器都是许多简单阶段的长链条复合，其中任何一个阶段都无法单独完成这项工作。函数既可以拆开，也可以合起来。余弦和正弦就是指数函数在被喂以 𝑖𝑥 时分裂成的两半，二者都在每转过 2𝜋 之后重复。指数函数还有别的子女，它们出现在一个非虚数的镜子里：其中一个走进了机器内部辛勤劳作。

better halves
更好的两半

A function 𝑓 is even when 𝑓(−𝑥) = 𝑓(𝑥) for every 𝑥, so that its graph is its own mirror image across the vertical axis; 𝑥 2 , 𝑥 4 and cos 𝑥 are even. It is odd when 𝑓(−𝑥) = −𝑓(𝑥), so that its graph is unchanged by a half turn about the origin; 𝑥, 𝑥 3 and sin 𝑥 are odd. The names come from the powers: a series made only of even powers is an even function, and a series made only of odd powers is an odd one.

若对每个 𝑥 都有 𝑓(−𝑥) = 𝑓(𝑥)，则函数 𝑓 为偶函数，其图像关于纵轴对称，是自身的镜像；𝑥 2、𝑥 4 和 cos 𝑥 都是偶函数。若 𝑓(−𝑥) = −𝑓(𝑥)，则它是奇函数，其图像绕原点旋转半周后不变；𝑥、𝑥 3 和 sin 𝑥 都是奇函数。这些名称来自幂次：只由偶次幂构成的级数是偶函数，只由奇次幂构成的级数是奇函数。

29 viii · 301


<!-- Page 38 -->
![page 38](images/image-031.png)

chapter 5

Even and odd functions multiply as signs do. An even function times an even one is even, and an odd function times an odd one is even, since the two changes of sign cancel, while an even function times an odd one is odd. These are the rules of signs, with the even functions in the part of plus and the odd ones in the part of minus, and quotients obey them too.

偶函数与奇函数的相乘遵循符号的法则。偶函数乘以偶函数仍为偶函数，奇函数乘以奇函数也为偶函数，因为两次变号相互抵消；而偶函数乘以奇函数则为奇函数。这就是符号法则，其中偶函数扮演正号的角色，奇函数扮演负号的角色，商也服从同样的法则。

= + 0 1 2 3 4 5 𝑒 𝑥 cosh 𝑥 sinh 𝑥

figure 5.1. The series for 𝑒 𝑥 , a cell per power, sorted into the even powers, cosh 𝑥, and the odd, sinh 𝑥. White cells are zeros. Most functions are neither, and every function is the sum of one even function and one odd function:

图 5.1. 𝑒 𝑥 的级数，每个幂次一格，按偶次幂（cosh 𝑥）与奇次幂（sinh 𝑥）分类排列。白色格子表示零。大多数函数既非偶函数也非奇函数，而每个函数都是一个偶函数与一个奇函数之和：

𝑓(𝑥) = 𝑓(𝑥) + 𝑓(−𝑥)

⏟2 even + 𝑓(𝑥) − 𝑓(−𝑥)

⏟2 odd .

Replacing 𝑥 by −𝑥 leaves the first part alone and changes the sign of the second. The split can be made in only one way, since a function that is both even and odd satisfies 𝑔(𝑥) = 𝑔(−𝑥) = −𝑔(𝑥) and is therefore zero. For a series the split is a sorting: the even part is the even powers, and the odd part is the odd powers. Sorted this way, 𝑒 𝑖𝑥 gives back cosine and sine. Since

把 𝑥 换成 −𝑥，第一部分不变，第二部分变号。这种分解只能以一种方式做出，因为一个既偶又奇的函数满足 𝑔(𝑥) = 𝑔(−𝑥) = −𝑔(𝑥)，因此恒为零。对级数而言，这种分解就是一种分类：偶部是偶次幂，奇部是奇次幂。这样分类后，𝑒 𝑖𝑥 便重新给出余弦和正弦。由于

cosine is even and sine is odd, 𝑒 −𝑖𝑥 = cos 𝑥 − 𝑖sin 𝑥, and the two halves of 𝑒 𝑖𝑥 are cos 𝑥 and 𝑖sin 𝑥:

余弦是偶函数而正弦是奇函数，𝑒 −𝑖𝑥 = cos 𝑥 − 𝑖sin 𝑥，而 𝑒 𝑖𝑥 的两半分别是 cos 𝑥 和 𝑖sin 𝑥：

cos 𝑥 = 𝑒 𝑖𝑥 + 𝑒−𝑖𝑥 2 , sin 𝑥 = 𝑒 𝑖𝑥 − 𝑒 −𝑖𝑥 2𝑖 . Now sort 𝑒 𝑥 itself. Its even half is the hyperbolic cosine and its odd half the hyperbolic sine:

cos 𝑥 = 𝑒 𝑖𝑥 + 𝑒−𝑖𝑥 2，sin 𝑥 = 𝑒 𝑖𝑥 − 𝑒 −𝑖𝑥 2𝑖。现在来对 𝑒 𝑥 本身作分类。它的偶半部是双曲余弦，奇半部是双曲正弦：

cosh 𝑥 = 𝑒 𝑥 + 𝑒−𝑥 2 = 1 + 𝑥 2 2! + 𝑥 4 4! + ⋯ ,

sinh 𝑥 = 𝑒 𝑥 − 𝑒 −𝑥 2 = 𝑥 + 𝑥 3 3! + 𝑥 5 5! + ⋯ ,

so that 𝑒 𝑥 = cosh 𝑥 + sinh 𝑥, exactly as 𝑒 𝑖𝑥 = cos 𝑥 + 𝑖sin 𝑥. At 𝑥 = 1 the two halves are both positive, and their sum is 𝑒 1 = 𝑒. The series are those of cosine and sine with every minus sign turned to plus. The alternating signs came from the powers of 𝑖, without which there is nothing to alternate. Put the 𝑖 back by feeding 𝑖𝑥 to the cosine series: since (𝑖𝑥)2 = −𝑥 2 , every minus sign turns to plus, and cos(𝑖𝑥) = cosh 𝑥. In the same way sin(𝑖𝑥) = 𝑖sinh 𝑥. The hyperbolic functions are the circular ones, fed an imaginary input.

于是 𝑒 𝑥 = cosh 𝑥 + sinh 𝑥，正如 𝑒 𝑖𝑥 = cos 𝑥 + 𝑖sin 𝑥。在 𝑥 = 1 时，两半皆为正，其和为 𝑒 1 = 𝑒。这些级数就是把余弦和正弦级数中的每个负号都变成正号。交替的符号来自 𝑖 的各次幂，没有它就无可交替。把 𝑖 放回去，办法是把 𝑖𝑥 喂给余弦级数：由于 (𝑖𝑥)2 = −𝑥 2，每个负号都变成正号，且 cos(𝑖𝑥) = cosh 𝑥。同样地 sin(𝑖𝑥) = 𝑖sinh 𝑥。双曲函数就是圆函数被喂以虚数输入。

taken to extremes
走向极端

Cosine and sine satisfy cos 2 𝑥 + sin2 𝑥 = 1, and their hyperbolic relatives satisfy the same equation with one sign changed. Multiply the sum of the two halves by their difference:

余弦和正弦满足 cos 2 𝑥 + sin2 𝑥 = 1，它们的双曲亲戚满足同样的方程，只是改了一个符号。把两半之和乘以两半之差：

(cosh 𝑥 + sinh 𝑥)(cosh 𝑥 − sinh 𝑥) = 𝑒𝑥 𝑒 −𝑥 = 1.

30


<!-- Page 39 -->
![page 39](images/image-032.png)
![page 39](images/image-033.png)
![page 39](images/image-034.png)

funct ions

𝑥 cosh 𝑥

sinh 𝑥

𝑥 𝑦

(cos 1, sin 1) (cosh 1, sinh 1)

figure 5.2. Left: cosh 𝑥 and sinh 𝑥, the sum and difference of 1 2 𝑒 𝑥 and 1 2 𝑒 −𝑥 (dashed). Right: the circle, the hyperbola 𝑥 2 − 𝑦2 = 1, and its asymptotes (dashed); the shaded slices out to the points at 1 each have area 1 2 .

图 5.2. 左：cosh 𝑥 与 sinh 𝑥，即 1 2 𝑒 𝑥 与 1 2 𝑒 −𝑥 的和与差（虚线）。右：圆、双曲线 𝑥 2 − 𝑦2 = 1 及其渐近线（虚线）；延伸到 1 处各点的阴影切片面积均为 1 2。

The left side is a difference of two squares, so

左边是两个平方之差，所以

cosh2 𝑥 − sinh2 𝑥 = 1.

Write 𝑡 for the input, and the point with coordinates (cosh 𝑡, sinh 𝑡) lies on the curve 𝑥 2 − 𝑦 2 = 1, which is a hyperbola, and since cosh 𝑡 is always positive, it lies on the right hand branch. As 𝑡 runs through the real line, sinh 𝑡 climbs from far below 0 to far above, and the point traces out the whole branch (Figure 5.2). Cosine and sine are named for a circle, their relatives for the hyperbola they trace.

用 𝑡 表示输入，那么坐标为 (cosh 𝑡, sinh 𝑡) 的点位于曲线 𝑥 2 − 𝑦 2 = 1 上，这是一条双曲线；由于 cosh 𝑡 恒为正，该点位于右支上。当 𝑡 遍历整条实数轴时，sinh 𝑡 从远低于 0 一路攀升到远高于 0，该点便描绘出整条分支（图 5.2）。余弦和正弦因圆而得名，它们的亲戚则因所描绘的双曲线而得名。

cosh 𝑥

1 + 𝑥 2 2 1

figure 5.3. A hanging chain, cosh 𝑥, against the parabola 1 + 𝑥 2 2 : close near the bottom. The input 𝑡 has a meaning on the hyperbola, as 𝜃 has on the circle, though not as a length. On the circle, the angle 𝜃 is also twice an area: the slice of the disk between the radius to 1 and the radius to the point at angle 𝜃 has area 𝜃/2, so that a full turn of 2𝜋 sweeps out the whole disk, of area 𝜋. On the hyperbola, 𝑡 is twice the area of the region bounded by the segment from 0 to 1, the arc of the hyperbola from 1 to the point (cosh 𝑡, sinh 𝑡), and the segment from that point back to 0; hence𝑡 is sometimes called a hyperbolic angle. Here the two families part ways. Cosine and sine stay between −1 and 1, and their point goes around a closed curve, returning to where it began after every turn. The point of the hyperbolic pair runs off along the branch toward its asymptotes and never comes back, and the two functions grow without bound, since for large 𝑥 the term 𝑒 −𝑥 is negligible and each of them is nearly 1 2 𝑒 𝑥 . Fed a real number, the exponential grows, and so do its children. The hyperbolic cosine has a shape that anyone can see. A chain hung between two hooks takes the shape of the graph of cosh, stretched by the same factor in both directions,

图 5.3. 一条悬挂的链条，cosh 𝑥，与抛物线 1 + 𝑥 2 2 对比：在底部附近二者很接近。输入 𝑡 在双曲线上有一种含义，正如 𝜃 在圆上有含义一样，尽管它不是长度。在圆上，角 𝜃 也是面积的两倍：圆盘中介于指向 1 的半径与指向角为 𝜃 的点的半径之间的切片面积为 𝜃/2，因此转满 2𝜋 一周就扫过整个圆盘，面积为 𝜋。在双曲线上，𝑡 是这样一个区域面积的两倍：该区域由从 0 到 1 的线段、从 1 到点 (cosh 𝑡, sinh 𝑡) 的双曲线弧、以及从该点回到 0 的线段围成；因此 𝑡 有时称为双曲角。在这里，两个家族分道扬镳。余弦和正弦始终待在 −1 与 1 之间，它们的点沿着一条闭合曲线绕行，每转一周就回到出发之地。而双曲函数对的点则沿着分支朝渐近线奔去，再也不回来，并且这两个函数无限增长，因为当 𝑥 很大时 𝑒 −𝑥 项可以忽略，二者都近似于 1 2 𝑒 𝑥。喂给指数函数一个实数，它就会增长，它的子女也一样。双曲余弦具有一个人人都能看出的形状。挂在两个钩子之间的链条呈现出 cosh 图像的形状，并在两个方向上按同一因子拉伸，

31


<!-- Page 40 -->

chapter 5

and the curve is called acatenary, from the Latin for chain. Galileo guessed that a hanging chain was a parabola, and in 1691 Leibniz, Huygens and Johann Bernoulli each found the exact curve. The guess was close: near the bottom of the chain

这条曲线称为悬链线（catenary），来自拉丁语中“链”一词。伽利略曾猜测悬挂的链条是抛物线，1691 年莱布尼茨、惠更斯和约翰·伯努利各自找到了精确的曲线。这个猜测很接近：在链条底部附近

cosh 𝑥 = 1 + 𝑥 2 2 + 𝑂(𝑥4 ),

and the first two terms are a parabola.

而前两项正是一条抛物线。

t ight squeeze
紧紧挤压

𝑥 1

−1 tanh 𝑥

figure 5.4. The hyperbolic tangent squeezes the line into the band between −1 and 1. The hyperbolic tangent is, naturally,

图 5.4. 双曲正切把整条直线挤压进 −1 与 1 之间的带状区域。双曲正切自然就是

tanh 𝑥 = sinh 𝑥 cosh 𝑥 = 𝑒 𝑥 − 𝑒 −𝑥 𝑒 𝑥 + 𝑒−𝑥 .

It is odd, being an odd function divided by an even one. Since cosh2 𝑥 − sinh2 𝑥 = 1, the square of sinh 𝑥 is always less than the square of cosh 𝑥, and cosh 𝑥 is positive, so

它是奇函数，因为它是一个奇函数除以一个偶函数。由于 cosh2 𝑥 − sinh2 𝑥 = 1，sinh 𝑥 的平方总小于 cosh 𝑥 的平方，而 cosh 𝑥 为正，所以

−1 < tanh 𝑥 < 1.

Multiplied top and bottom by 𝑒 −𝑥, the formula shows the hyperbolic tangent to be a composite,

把分子和分母同乘以 𝑒 −𝑥，该公式便显示双曲正切是一个复合函数，

tanh 𝑥 = 1 − 𝑒−2𝑥 1 + 𝑒−2𝑥 = 𝑓(𝑔(𝑥)),

of 𝑔(𝑥) = 𝑒−2𝑥 and then 𝑓(𝑢) = (1 − 𝑢)/(1 + 𝑢), which is 2/(1 + 𝑢) − 1. Each stage falls as its input rises, 𝑔 being the exponential run backward at double speed and 𝑓 holding its input in a denominator, and a fall after a fall is a rise, as two changes of sign cancel: tanh 𝑥 climbs the whole way, never falling back, toward 1 as 𝑒 −2𝑥 shrinks toward 0. By oddness it sinks toward −1 as 𝑥 falls. Near zero it barely changes its input, since dividing the series gives tanh 𝑥 = 𝑥 − 𝑥 3 3 + 𝑂(𝑥5 ), and far from zero it presses its input against the walls: tanh 3 is already 0.995. The function takes the entire real line and squeezes it into the open interval from −1 to 1, keeping every number in order (Figure 5.4), so that each real number receives its own place in the interval and no two share one. For decades this function, or a close cousin of it, was one of the simple stages of which neural networks were composed, set between the others and applied to every number passing through, and it still works inside the long short-term memory networks of 1997, which carried speech recognition and machine translation through much of the 2010s. Why a long composite should want the real line squashed, again and again along its length, is a question to be answered later.

其中 𝑔(𝑥) = 𝑒−2𝑥，然后是 𝑓(𝑢) = (1 − 𝑢)/(1 + 𝑢)，即 2/(1 + 𝑢) − 1。每一阶段都随输入的增大而减小：𝑔 是倒着跑、且速度加倍的指数函数，𝑓 则把输入按在分母里；而下降之后再下降就是上升，因为两次变号相互抵消：随着 𝑒 −2𝑥 收缩趋向 0，tanh 𝑥 一路上攀，从不回落，趋向 1。由奇性，当 𝑥 下降时它趋向 −1。在零附近它几乎不改变输入，因为把级数相除可得 tanh 𝑥 = 𝑥 − 𝑥 3 3 + 𝑂(𝑥5 )；而远离零时它把输入压向两侧墙壁：tanh 3 已经达到 0.995。这个函数取整条实数轴，把它挤压进从 −1 到 1 的开区间，并保持每个数的次序（图 5.4），于是每个实数都在区间中获得自己的位置，没有两个数共用一个位置。几十年来，这个函数或它的近亲一直是构成神经网络的简单阶段之一，被安插在其他阶段之间，作用于每一个经过的数；它至今仍在 1997 年的长短期记忆网络中发挥作用，而正是这些网络在 2010 年代的大部分时间里支撑了语音识别和机器翻译。为什么一个长复合会想要把实数轴沿着它的长度一次又一次地压扁，这个问题留待以后回答。

32


<!-- Page 41 -->

part i i

# D IM E N S I O N
维度

Yardstick and protractor are remade for spaces of vectors, in as many dimensions as the data demand.

码尺和量角器被重新改造，以适用于向量的空间，其维数随数据的需要而定。


<!-- Page 42 -->


<!-- Page 43 -->
![page 43](images/image-035.png)

6
