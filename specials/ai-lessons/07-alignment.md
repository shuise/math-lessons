# Alignment
对齐

H ow alike are two faces, or two customers, two portfolios, two words? Each becomes a vector once it is written in numbers, and resemblance between vectors is a question the machines ask without rest, many times over in every layer of every network in this book. The answer is a number, given by the one product of two vectors that survives in every dimension, and the rule that yields it was already at work in the multiplication of complex numbers.

两张面孔、两位顾客、两个投资组合、两个词，有多相像？一旦用数字写出来，每一个都成了向量；而向量之间的相似度，是本书中机器无休止追问的问题，在本书每一张网络的每一层里都要问上许多遍。答案是一个数，由唯一一种在每个维度中都存续的向量乘积给出，而产生这一乘积的规则早就已经在复数的乘法中起作用了。

between
介于之间

Take two vectors of the plane, 𝐮 = (𝑢1 , 𝑢2 ) T and 𝐯 = (𝑣1 , 𝑣2 ) T , each of length 1, and read them as complex numbers. Each is then a point of the unit circle, and so an exponential:

取平面上的两个向量，𝐮 = (𝑢1 , 𝑢2 ) T 和 𝐯 = (𝑣1 , 𝑣2 ) T，长度都为 1，把它们读作复数。于是每一个都是单位圆上的点，因而也是一个指数：

𝑧 = 𝑢1 + 𝑖 𝑢2 = 𝑒 𝑖𝛼 , 𝑤 = 𝑣1 + 𝑖 𝑣2 = 𝑒 𝑖𝛽 ,

where 𝛼 and 𝛽 are the angles of 𝐮 and 𝐯, and the angle between them is 𝛽 − 𝛼. Multiplying complex numbers adds their angles, so subtracting the angle 𝛼 calls for a factor whose angle is −𝛼, and the conjugate is exactly such a factor: ̄𝑧 = 𝑒−𝑖𝛼, the mirror image of 𝑧 across the real axis. By the law of exponents,

其中 𝛼 和 𝛽 是 𝐮 和 𝐯 的幅角，它们之间的夹角是 𝛽 − 𝛼。复数相乘会把幅角相加，因此要减去角 𝛼，就需要一个幅角为 −𝛼 的因子；而共轭恰好就是这样一个因子：̄𝑧 = 𝑒−𝑖𝛼，即 𝑧 关于实轴的镜像。由指数法则，

̄𝑧 𝑤 = 𝑒−𝑖𝛼 𝑒 𝑖𝛽 = 𝑒 𝑖(𝛽−𝛼) = cos(𝛽 − 𝛼) + 𝑖sin(𝛽 − 𝛼).

Computed again from the coordinates, the same product multiplies out as

再用坐标计算一遍，同一个乘积展开为

̄𝑧 𝑤 = (𝑢1 − 𝑖 𝑢2 )(𝑣1 + 𝑖 𝑣2 ) = (𝑢1 𝑣1 + 𝑢2 𝑣2 ) + 𝑖 (𝑢1 𝑣2 − 𝑢2 𝑣1 ).

Equal complex numbers have equal real parts, and so

相等的复数有相等的实部，因此

cos(𝛽 − 𝛼) = 𝑢1 𝑣1 + 𝑢2 𝑣2 .

39 iii · 358


<!-- Page 48 -->
![page 48](images/image-041.png)

chapter 7

𝑧 𝑤

̄𝑧 ̄𝑧 𝑤

figure 7.1. ̄𝑧 𝑤 has angle 𝛽 − 𝛼, the angle between 𝑧 and 𝑤. The cosine of the angle between two vectors, which seemed to demand a protractor, yields to two multiplications and an addition upon their coordi nates. The imaginary part carries the sine, whose sign tells which way to turn from one vector to the other, a sense of turning that the plane possesses and higher spaces lack. The cosine is even, so noth ing turns on which angle is subtracted from which, and the formula, as it should, treats the two vectors alike. Vectors of other lengths are first scaled to length 1. Dividing𝐮by its length ‖𝐮‖ gives a vector of length 1 pointing the same way, as a complex number 𝑟 𝑒 𝑖𝜑 is divided by 𝑟 to land on the unit circle.1 Scale both vectors and apply the formula, and the cosine of the angle 𝜃 between any two nonzero vectors of the plane is

图 7.1. ̄𝑧 𝑤 的幅角为 𝛽 − 𝛼，即 𝑧 与 𝑤 之间的夹角。两个向量夹角的余弦看似需要量角器，却通过对坐标做两次乘法和一次加法就得出来了。虚部带着正弦，其符号告诉我们从一个向量转向另一个向量的方向，这种转向感是平面所具有而更高维空间所没有的。余弦是偶函数，所以用哪个角减哪个角都无关紧要，而这个公式也如其所愿地对两个向量一视同仁。长度不同的向量先被缩放到长度 1。把 𝐮 除以它的长度 ‖𝐮‖，就得到一个同向且长度为 1 的向量，正如复数 𝑟 𝑒 𝑖𝜑 除以 𝑟 后就落到单位圆上。1 把两个向量都缩放再套用公式，平面上任意两个非零向量之间夹角 𝜃 的余弦就是

cos 𝜃 = 𝑢1 𝑣1 + 𝑢2 𝑣2 ‖𝐮‖ ‖𝐯‖ .

The numerator is the product that survives, called the dot product of 𝐮 and 𝐯, written 𝐮 ⋅ 𝐯 = 𝑢1 𝑣1 + 𝑢2 𝑣2 , and the formula rearranges to

分子就是那个存续下来的乘积，称为 𝐮 与 𝐯 的点积，记作 𝐮 ⋅ 𝐯 = 𝑢1 𝑣1 + 𝑢2 𝑣2，而公式可改写为

𝐮 ⋅ 𝐯 = ‖𝐮‖ ‖𝐯‖ cos 𝜃

As a first check, for 𝐮 = (1, 0)T and 𝐯 = (1, 1)T the dot product is 1, the lengths are 1 and √2, and cos 𝜃 = 1/√2, the cosine of 45 degrees, as a sketch of the two vectors confirms. As a second, the quarter turn that carried 2 + 𝑖 to −1 + 2𝑖 becomes the pair (2, 1)T and (−1, 2)T , whose dot product is −2 + 2 = 0: a cosine of zero, a right angle, the quarter turn found again. To subtract angles, multiply by the conjugate.

第一重检验：对 𝐮 = (1, 0)T 和 𝐯 = (1, 1)T，点积为 1，长度为 1 和 √2，故 cos 𝜃 = 1/√2，即 45 度的余弦，画出两个向量即可确认。第二重检验：那个把 2 + 𝑖 变成 −1 + 2𝑖 的四分之一转，变成数对 (2, 1)T 与 (−1, 2)T，其点积为 −2 + 2 = 0：余弦为零，一个直角，于是四分之一转再次被找到。要相减角度，就乘以共轭。

the meter
这只仪表

The dot product of a vector with itself is 𝐯 ⋅ 𝐯 = 𝑣2 1 + 𝑣2 2 , the square of its length by the theorem of Pythagoras, so that ‖𝐯‖ = √𝐯 ⋅ 𝐯.

一个向量与自身的点积是 𝐯 ⋅ 𝐯 = 𝑣2 1 + 𝑣2 2，由毕达哥拉斯定理即其长度的平方，因此 ‖𝐯‖ = √𝐯 ⋅ 𝐯。

The one product knows lengths as well as angles, as the complex numbers foretold in 𝑧 ̄𝑧 = 𝑎2 + 𝑏2 . 1Double bars mark the length of a vector, to tell it from the |𝑧| of a complex number; the two agree whenever both make sense.

这一种乘积既知道角度也知道长度，正如复数在 𝑧 ̄𝑧 = 𝑎2 + 𝑏2 中早已预示的那样。1 双竖线表示向量的长度，以区别于复数的 |𝑧|；只要两者都有意义，它们就一致。

40


<!-- Page 49 -->
![page 49](images/image-042.png)
![page 49](images/image-043.png)
![page 49](images/image-044.png)

al ignment

− + 𝐯 𝐯 ′ 𝐯 ″

𝐮

figure 7.2. For a unit vector 𝐮, 𝐮 ⋅ 𝐯 is the signed length of the shadow of 𝐯 on the line of 𝐮: positive, zero, negative. The ratio 𝐮 ⋅ 𝐯 ‖𝐮‖ ‖𝐯‖

图 7.2. 对单位向量 𝐮，𝐮 ⋅ 𝐯 是 𝐯 在 𝐮 所在直线上的投影的带符号长度：正、零、负。比值 𝐮 ⋅ 𝐯 ‖𝐮‖ ‖𝐯‖

is called the cosine similarity of two nonzero vectors, and it behaves like a meter whose needle swings from −1 to 1, reading 1 when the vectors point the same way, −1 when they point in opposite ways, 0 when they meet at a right angle, and between these marks how nearly aligned they are. It is blind to length, since doubling 𝐮 doubles both the dot product and ‖𝐮‖ and leaves the ratio unchanged, so that only direction registers. A vector of length 1 is a unit vector, and dividing a nonzero vector by its length to make it one is called normalizing it. For unit vectors the dot product is the cosine similarity, with nothing to divide. Two nonzero vectors are at right angles exactly when their dot product is zero, and they are then called perpendicular, or orthogonal. 2 The dot product obeys three rules, each inherited from ordinary arithmetic entry by entry. It is indifferent to order, 𝐮⋅𝐯 = 𝐯⋅𝐮. It distributes over sums, 𝐮⋅(𝐯+𝐰) = 𝐮⋅𝐯+𝐮⋅𝐰. And numbers pass through it, (𝑐 𝐮) ⋅ 𝐯 = 𝑐 (𝐮 ⋅ 𝐯).

称为两个非零向量的余弦相似度，它的行为像一只仪表，指针在 −1 到 1 之间摆动：两向量同向时读数为 1，反向时为 −1，成直角时为 0，而在这些刻度之间则显示它们有多接近对齐。它对长度视而不见，因为把 𝐮 加倍会同时使点积和 ‖𝐮‖ 加倍，比值不变，所以只有方向被记录下来。长度为 1 的向量是单位向量，把一个非零向量除以它的长度使其成为单位向量，称为归一化。对单位向量而言，点积就是余弦相似度，无需再除以什么。两个非零向量成直角当且仅当它们的点积为零，此时称它们垂直，或正交。2 点积服从三条法则，每一条都是逐项从普通算术继承而来的。它与顺序无关，𝐮⋅𝐯 = 𝐯⋅𝐮。它对加法有分配律，𝐮⋅(𝐯+𝐰) = 𝐮⋅𝐯+𝐮⋅𝐰。数可以穿过它，(𝑐 𝐮) ⋅ 𝐯 = 𝑐 (𝐮 ⋅ 𝐯)。

and so on
如此等等

× × ×

× × 𝐮 𝐯 𝐮 ⋅ 𝐯

figure 7.3. Matching entries multiplied and added: one number. The formula 𝑢1 𝑣1+𝑢2 𝑣2 goes on as it began, and for vec tors of ℝ 𝑛 the dot product multiplies matching entries and adds:

图 7.3. 对应的项相乘再相加：得到一个数。公式 𝑢1 𝑣1+𝑢2 𝑣2 一如既往地延续下去，对 ℝ 𝑛 中的向量，点积就是把对应的项相乘再相加：

𝐮 ⋅ 𝐯 = 𝑢1 𝑣1 + 𝑢2 𝑣2 + ⋯ + 𝑢𝑛 𝑣𝑛 . The three rules hold as before, since each is checked one entry at a time, and the length of a vector is again ‖𝐯‖ = √𝐯 ⋅ 𝐯. In ℝ 3 this is the theorem of Pythagoras applied twice: the diagonal across the floor of a box with sides 𝑎, 𝑏 and 𝑐 has length √𝑎 2 + 𝑏2 , and the long diagonal, from a corner of the floor to the opposite corner of the ceiling, is the hypotenuse of a right triangle whose legs are that first diagonal and an upright edge of length 𝑐, which gives √𝑎 2 + 𝑏2 + 𝑐2 . In ℝ 𝑛 there is nothing to draw, and the formula becomes the definition. The distance between two points is the length of the vector from one to the other, ‖𝐮 − 𝐯‖, the same from either end, as 𝐯 − 𝐮 is 𝐮 − 𝐯 reversed. The cosine formula can be written in ℝ 𝑛 as well,

𝐮 ⋅ 𝐯 = 𝑢1 𝑣1 + 𝑢2 𝑣2 + ⋯ + 𝑢𝑛 𝑣𝑛。三条法则依旧成立，因为每一条都是逐项检验的，而向量长度仍为 ‖𝐯‖ = √𝐯 ⋅ 𝐯。在 ℝ 3 中，这是把毕达哥拉斯定理用了两次：一个边长为 𝑎、𝑏、𝑐 的盒子，其底面上的对角线长为 √𝑎 2 + 𝑏2，而从底面一角到天花板对角的长对角线，则是一个直角三角形的斜边，其两条直角边是那条底面对角线和一条长为 𝑐 的竖直棱，于是得到 √𝑎 2 + 𝑏2 + 𝑐2。在 ℝ 𝑛 中无可作图，公式便成了定义。两点之间的距离是从一点指向另一点的向量的长度 ‖𝐮 − 𝐯‖，从哪一端算都一样，因为 𝐯 − 𝐮 就是 𝐮 − 𝐯 的反向。余弦公式在 ℝ 𝑛 中也可以写出来，

cos 𝜃 = 𝐮 ⋅ 𝐯 ‖𝐮‖ ‖𝐯‖ ,

2Orthogonal is from the Greek for right-angled, and it is the word the subject prefers.

2“正交”一词来自希腊语，意为“直角”，是本学科偏好的用词。

41


<!-- Page 50 -->
![page 50](images/image-045.png)

chapter 7

but here it must be defended. In the plane it was derived, while in ℝ 784 it is only a formula,

但在这里它必须得到辩护。在平面上它是推导出来的，而在 ℝ 784 中它只是一个公式，

and no formula is entitled to call itself a cosine until it is known to lie between −1 and 1. No picture can settle the matter, but the three rules can. Take two unit vectors 𝐚 and 𝐛, so that 𝐚 ⋅ 𝐚 = 𝐛 ⋅ 𝐛 = 1. Since a length is never negative, expanding by the rules gives

而任何公式在已知其取值介于 −1 与 1 之间以前，都无权自称余弦。没有图形能裁定这件事，但三条法则能。取两个单位向量 𝐚 和 𝐛，使 𝐚 ⋅ 𝐚 = 𝐛 ⋅ 𝐛 = 1。由于长度永不非负，按法则展开可得

0 ≤ ‖𝐚 − 𝐛‖2 = 𝐚 ⋅ 𝐚 − 2 𝐚 ⋅ 𝐛 + 𝐛 ⋅ 𝐛 = 2 − 2 𝐚 ⋅ 𝐛,

so 𝐚 ⋅ 𝐛 ≤ 1. In the same way

所以 𝐚 ⋅ 𝐛 ≤ 1。同样地

0 ≤ ‖𝐚 + 𝐛‖2 = 2 + 2 𝐚 ⋅ 𝐛,

so 𝐚 ⋅ 𝐛 ≥ −1. Apply this to the normalized vectors 𝐮/‖𝐮‖ and 𝐯/‖𝐯‖, and the cosine formula lands between −1 and 1 for any two nonzero vectors in any dimension. Cleared of its denominators, the same fact reads |𝐮 ⋅ 𝐯| ≤ ‖𝐮‖ ‖𝐯‖, and it is known as the Cauchy– Schwarz inequality, after Augustin-Louis Cauchy, who proved it for sums in 1821, and Hermann Schwarz, who proved it for integrals in 1888. The argument shows, too, where the extremes fall: the value 1 requires ‖𝐚 − 𝐛‖ = 0, which means 𝐚 = 𝐛, and −1 requires 𝐚 = −𝐛, so that only vectors pointing the same way read 1, and only vectors pointing opposite ways read −1.

所以 𝐚 ⋅ 𝐛 ≥ −1。把它应用于归一化后的向量 𝐮/‖𝐮‖ 和 𝐯/‖𝐯‖，余弦公式在任意维度中对任意两个非零向量都落在 −1 与 1 之间。去掉分母后，同一事实写作 |𝐮 ⋅ 𝐯| ≤ ‖𝐮‖ ‖𝐯‖，称为柯西–施瓦茨不等式，以奥古斯丁-路易·柯西（他于 1821 年对和证明了它）和赫尔曼·施瓦茨（他于 1888 年对积分证明了它）命名。这个论证还表明了极值出现在哪里：值 1 要求 ‖𝐚 − 𝐛‖ = 0，即 𝐚 = 𝐛，而 −1 要求 𝐚 = −𝐛，因此只有同向的向量读数为 1，只有反向的向量读数为 −1。

𝐮 𝐯 𝐮 − 𝐯

𝟎 𝜃

figure 7.4. Two vectors and the origin: a triangle, in a plane of its own. There is therefore exactly one angle 𝜃 between 0 and 180 degrees with the cosine the formula gives, since a point traveling the upper half of the unit circle, from 1 to −1, has a first coordinate that falls the whole way, passing every value between 1 and −1 exactly once. The angle whose cosine is 𝑐 is written arccos𝑐, so that arccos 0 is 90 degrees and arccos 1 2 is 60. It is the very angle a protractor would measure, for the origin and the heads of 𝐮 and 𝐯 make a triangle in a plane of their own, and expanding its third side by the rules gives

图 7.4. 两个向量与原点：一个自成一体的平面中的三角形。因此，在 0 到 180 度之间恰有一个角 𝜃 具有公式给出的余弦值，因为一个点沿单位圆上半周从 1 走到 −1 时，其第一坐标一路下降，把 1 与 −1 之间的每个值恰好经过一次。余弦为 𝑐 的角记作 arccos𝑐，于是 arccos 0 是 90 度，arccos 1 2 是 60 度。这正是量角器会量出的那个角，因为原点与 𝐮、𝐯 的头部在一个自成一体的平面中构成一个三角形，而按法则展开它的第三边可得

‖𝐮 − 𝐯‖2 = ‖𝐮‖2 + ‖𝐯‖2 − 2 ‖𝐮‖ ‖𝐯‖ cos 𝜃,

the law of cosines, which fixes the triangle’s angle at the origin. When the angle is a right angle, 𝐮 ⋅ 𝐯 = 0 and the expansion of ‖𝐮 + 𝐯‖2 becomes

即余弦定理，它确定了三角形在原点处的角。当该角为直角时，𝐮 ⋅ 𝐯 = 0，而 ‖𝐮 + 𝐯‖2 的展开式变为

‖𝐮 + 𝐯‖2 = ‖𝐮‖2 + ‖𝐯‖2 , the theorem of Pythagoras, now proved in every dimension for any two perpendicular vectors, not only for the edges of a box, and for no other pairs.

‖𝐮 + 𝐯‖2 = ‖𝐮‖2 + ‖𝐯‖2，即毕达哥拉斯定理，如今在每个维度中对任意两个垂直向量都得到证明，而不仅限于盒子的棱，并且对其他任何向量对都不成立。

straw poll
粗略民意调查

Vectors need not be arrows at all. Five people answer five questions, each on a scale from −2 for strong disagreement through 0 for no opinion to 2 for strong agreement:

向量根本不必是箭。五个人回答五个问题，每个问题的量表从 −2（强烈不同意）经过 0（无意见）到 2（强烈同意）：

42


<!-- Page 51 -->
![page 51](images/image-046.png)
![page 51](images/image-047.png)

al ignment

Ana Ben Cal Dee Eve Early mornings are the best time to work. 1 2 −1 1 2 Pineapple belongs on pizza. −1 −1 2 1 −2 I would rather be alone than at a party. 1 2 −1 0 2 I would rather read than watch. 1 0 −1 0 2 Winter is the best season. 0 1 0 2 0

Ana Ben Cal Dee Eve 清晨是工作的最佳时间。1 2 −1 1 2 菠萝应该放在披萨上。−1 −1 2 1 −2 我宁愿独处也不愿参加聚会。1 2 −1 0 2 我宁愿读书也不愿看电视。1 0 −1 0 2 冬天是最好的季节。0 1 0 2 0

Each person is a column of five numbers, a vector of ℝ 5 , and alignment may be read between each pair. Ana’s vector has length √1 + 1 + 1 + 1 + 0 = 2. Ana and Ben have dot product 2 + 1 + 2 + 0 + 0 = 5, and with Ben’s length √10 their cosine similarity is 5/(2√10) ≈ 0.79, an angle of about 38 degrees, broadly alike though not identical. Ana and Cal have dot product −5, and with Cal’s length √7 their similarity is about −0.94, an angle of 161 degrees: Cal is nearly Ana turned around.

每个人都是一列五个数，即 ℝ 5 中的一个向量，每两人之间都可以读出对齐程度。Ana 的向量长度为 √1 + 1 + 1 + 1 + 0 = 2。Ana 与 Ben 的点积为 2 + 1 + 2 + 0 + 0 = 5，结合 Ben 的长度 √10，其余弦相似度约为 5/(2√10) ≈ 0.79，夹角约 38 度：大致相像，但并不相同。Ana 与 Cal 的点积为 −5，结合 Cal 的长度 √7，其相似度约为 −0.94，夹角 161 度：Cal 几乎就是 Ana 掉了个头。

−1 0 1 Ben Dee

Cal

Ana, Eve

figure 7.5. Cosine similarity with Ana, each needle at its angle from her. Ana and Dee have dot product 1−1+0+0+0 = 0. They agree about mornings and quarrel over pineapple, and on the rest one or the other has no opinion, so agreement and disagreement cancel ex actly and the two vectors meet at a right angle: taken together, Ana’s views neither echo Dee’s nor contra dict them. Eve gives Ana’s answers twice as emphat ically, and her vector is twice Ana’s, yet their cosine similarity is exactly 1, since it registers only direc tion, and by it the two are of one mind. Whether that is right depends on what the length was recording, which here was intensity, and intensity is what cosine similarity discards by design. One subtle feature made this table work: the scale put no opinion at 0. Score the same answers from 1 to 5 instead, by adding 3 to every entry, and every vector has only positive entries, every dot product is positive, and Ana and Cal, who disagree on everything they hold an opinion about, come out at a similarity of 0.81. Cosine similarity compares directions from the origin, so the origin must mean something, and in the table it means indifference, every direction taken from having no opinion at all. Another origin is common, and it answers another question. Subtracting from each answer the average answer to its question moves the origin to the middle of the group, and this is called centering. Centered, the two scales give identical similarities, as the 3 added to every answer is taken away again with the average, but not the similarities above, for now each person is measured against the group rather than against indifference. Ana and Dee both give mornings exactly the group’s average answer, so the agreement that balanced their quarrel over pineapple vanishes, and on each of the other four questions one stands above the average and the other below. Centered, their similarity is −0.91, and neither origin is the wrong one.

图 7.5. 与 Ana 的余弦相似度，每根指针都处于与她夹角的位置。Ana 与 Dee 的点积为 1−1+0+0+0 = 0。她们在清晨问题上一致，在菠萝问题上争执，而其余问题上两人中总有一方无意见，因此赞成与反对恰好抵消，两个向量成直角：合起来看，Ana 的观点既不呼应 Dee，也不反驳 Dee。Eve 把 Ana 的回答加倍强调，她的向量是 Ana 的两倍，但两人的余弦相似度恰为 1，因为它只记录方向，以此衡量二人同心同德。这是否正确取决于长度所记录的东西——这里记录的是强度，而强度正是余弦相似度有意丢弃的。一个微妙之处使这张表得以成立：量表把“无意见”放在 0。若把同样的回答改为从 1 到 5 计分，即每项加 3，那么每个向量都只有正项，每个点积都为正，而 Ana 与 Cal——凡有意见之处他们处处相左——得出的相似度却是 0.81。余弦相似度比较的是从原点出发的方向，所以原点必须有意义；在这张表中它表示“无所谓”，每个方向都始于毫无意见。另一种原点也很常见，它回答的是另一个问题。从每个回答中减去该问题的平均回答，就把原点移到了群体的中间，这称为中心化。中心化后，两种量表给出相同的相似度，因为加在每个答案上的 3 又随平均值被减去；但上面的那些相似度则不同了，因为现在每个人是相对于群体而非相对于“无所谓”来衡量的。Ana 和 Dee 在清晨问题上都恰好给出群体的平均答案，于是那份曾与菠萝之争相抵消的一致消失了；而在其余四个问题上，一人高于平均，另一人低于平均。中心化后，她们的相似度为 −0.91，两种原点都谈不上错。

43


<!-- Page 52 -->
![page 52](images/image-048.png)

chapter 7

perfect match
完美匹配

Which unit vector 𝐮 gives the largest dot product with a fixed nonzero vector 𝐠? Since ‖𝐮‖ = 1, 𝐠 ⋅ 𝐮 = ‖𝐠‖ cos 𝜃,

哪个单位向量 𝐮 与一个固定的非零向量 𝐠 的点积最大？由于 ‖𝐮‖ = 1，𝐠 ⋅ 𝐮 = ‖𝐠‖ cos 𝜃，

and the cosine is at most 1, with 1 reached only at 𝜃 = 0. The largest value is ‖𝐠‖, and the only unit vector that reaches it is 𝐠/‖𝐠‖, which points along 𝐠 itself. The smallest value, −‖𝐠‖, belongs to the opposite direction, and in between, every direction at right angles to 𝐠 scores zero. In the plane there are two such directions; in ℝ 3 , a whole flat plane of them; in ℝ 𝑛 , directions enough to fill a space of one dimension fewer.

而余弦至多为 1，且仅在 𝜃 = 0 时取到 1。最大值是 ‖𝐠‖，唯一达到它的单位向量是 𝐠/‖𝐠‖，它沿着 𝐠 本身的方向。最小值 −‖𝐠‖ 属于相反的方向；介于两者之间，凡与 𝐠 成直角的方向都得零分。在平面中有两个这样的方向；在 ℝ 3 中有一整个平面；在 ℝ 𝑛 中，这样的方向足以填满一个少一维的空间。

0

0 −‖𝐠‖ ‖𝐠‖ 𝐠

figure 7.6. Unit vectors scored against 𝐠: highest along it, zero across it, lowest against it. Read 𝐠 as a stored pattern and 𝐮 as an input to be judged, and the dot product scores each input by how closely it matches the pattern, the best score among inputs of one length going to the one that points along the pattern. A machine that holds a vector and scores what it is shown by a dot product is about the simplest machine there is.

图 7.6. 单位向量相对于 𝐠 的得分：沿 𝐠 最高，横跨 𝐠 为零，逆着 𝐠 最低。把 𝐠 读作一个存储的模式，把 𝐮 读作待判定的输入，那么点积就按每个输入与该模式的吻合程度打分；在长度相同的输入中，最佳得分归于指向该模式的那个。一台持有一个向量、并用点积给所见之物打分的机器，大约就是最简单的机器了。

44


<!-- Page 53 -->

8
