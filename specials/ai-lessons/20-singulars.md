# Singulars
奇异值

W ritten out in its entries, a matrix is a poor likeness of the linear transformation it records. The entries depend on the axes in which the matrix happens to be set down, so that the same transformation, described from axes set at another angle, wears entirely different numbers, while what belongs to the transformation itself, how far it stretches, in which directions, and where those directions go, is written nowhere among them. In the matrix 𝐀 = \[ 3 0 4 5 \]

把矩阵逐项写出，它不过是对它所记录的线性变换的一幅粗劣摹本。这些元素依赖于矩阵碰巧被写下的那组坐标轴，因此同一个变换若从另一角度的坐标轴来描述，就会披上完全不同的数字；而属于变换本身的东西——它伸展多远、沿哪些方向、那些方向又去向何处——在这些数字中却哪儿也找不到。在矩阵 𝐀 = \[ 3 0 4 5 \] 中

there is no angle to read off, and no stretch sitting on a diagonal. The columns say where 𝐞1 and 𝐞2 go, which is a start, yet two directions chosen by the coordinate system are not the directions the matrix cares about, and the four entries keep its form hidden however long one looks at them. A matrix is an action, though, and an action can be watched, by feeding 𝐀 every unit vector at once, the whole circle of them. A unit vector at angle 𝑡 is (cos𝑡, sin 𝑡)T , and 𝐀 sends it to (3 cos𝑡, 4 cos𝑡 + 5 sin 𝑡)T , whose squared length is 9 cos 2 𝑡 + 16 cos 2 𝑡 + 40 cos𝑡sin 𝑡 + 25 sin2 𝑡 = 25 + 40 sin 𝑡 cos𝑡 = 25 + 20 sin 2𝑡,

既没有可读出的角度，也没有落在对角线上的伸展。各列说明了 𝐞1 和 𝐞2 去向何方，这算是个开端；然而坐标系选定的两个方向并不是矩阵所关心的方向，无论盯多久，那四个元素都把它的形态藏着。可是矩阵是一种作用，而作用可以被观察：把每一个单位向量一次全都喂给 𝐀，也就是整个单位圆。角度为 𝑡 的单位向量是 (cos𝑡, sin 𝑡)T，𝐀 把它送到 (3 cos𝑡, 4 cos𝑡 + 5 sin 𝑡)T，其长度的平方为 9 cos 2 𝑡 + 16 cos 2 𝑡 + 40 cos𝑡sin 𝑡 + 25 sin2 𝑡 = 25 + 40 sin 𝑡 cos𝑡 = 25 + 20 sin 2𝑡，

using cos 2 𝑡 + sin2 𝑡 = 1 and the double-angle formula sin 2𝑡 = 2 sin 𝑡 cos𝑡. As 𝑡 runs around the circle, the squared length rises and falls between 25 + 20 = 45 and 25 − 20 = 5. It is longest when sin 2𝑡 = 1, at 𝑡 = 45∘ , and shortest when sin 2𝑡 = −1, at 𝑡 = 135∘ . The longest output has length √45 = 3√5, the shortest √5, and these are the two stretches hidden in the matrix. The two input directions,

这里用到 cos 2 𝑡 + sin2 𝑡 = 1 以及倍角公式 sin 2𝑡 = 2 sin 𝑡 cos𝑡。当 𝑡 绕圆一周时，长度的平方在 25 + 20 = 45 与 25 − 20 = 5 之间起落。它在 sin 2𝑡 = 1 时最长，即 𝑡 = 45∘；在 sin 2𝑡 = −1 时最短，即 𝑡 = 135∘。最长的输出长度为 √45 = 3√5，最短的为 √5，这正是藏在矩阵中的两个伸展量。那两个输入方向

𝐯1 = 1 √2 ( 1 1 ) , 𝐯2 = 1 √2 ( −1 1 ) ,

are perpendicular, which is no surprise, since 45∘ and 135∘ differ by a right angle. Their images,

彼此垂直，这并不奇怪，因为 45∘ 与 135∘ 相差一个直角。它们的像

𝐀𝐯1 = 3 √2 ( 1 3 ) , 𝐀𝐯2 = 1 √2 ( −3 1 ) ,

131 iv · 783


<!-- Page 140 -->
![page 140](images/image-155.png)
![page 140](images/image-156.png)
![page 140](images/image-157.png)
![page 140](images/image-158.png)
![page 140](images/image-159.png)

chapter 19

𝐯1 𝐯2 𝐕 T 𝚺 𝐔 𝜎1𝐮1

𝜎2𝐮2

figure 19.1. The disk and its face, with 𝐯1 and 𝐯2 (grey), turned onto the axes by 𝐕 T , stretched by 𝚺 and turned into place by 𝐔. The black dot, 𝐞1 , lands on the first column of 𝚨. Drawn at 1/√5 of true size.

图 19.1. 圆盘及其表面，𝐯1 和 𝐯2（灰色），经 𝐕 T 转到坐标轴上，由 𝚺 拉伸，再由 𝐔 转回原位。黑点 𝐞1 落在 𝚨 的第一列上。按真实尺寸的 1/√5 绘制。

are perpendicular as well, since (1, 3)T ⋅ (−3, 1)T = 0, and that is a surprise. A matrix with no right angles visible anywhere in its entries has taken one right angle to another. With the images written as stretches of unit vectors,

也彼此垂直，因为 (1, 3)T ⋅ (−3, 1)T = 0，这倒是件意外之事。一个在其元素中哪儿也看不到直角的矩阵，竟把一个直角变成了另一个直角。把这些像写成单位向量的伸展形式，

𝐀𝐯1 = 3√5 𝐮1 , 𝐮1 = 1 √10 ( 1 3 ) , 𝐀𝐯2 = √5 𝐮2 , 𝐮2 = 1 √10 ( −3 1 ) ,

the whole circle comes into focus. Every unit vector is 𝐱 = 𝑐1 𝐯1 + 𝑐2 𝐯2 with 𝑐 2 1 + 𝑐2 2 = 1, by the perpendicular-frame formula, and its image is 𝐀𝐱 = 3√5 𝑐1 𝐮1 + √5 𝑐2 𝐮2 . In the frame of 𝐮1 and 𝐮2 the image has coordinates 𝑦1 = 3√5 𝑐1 and 𝑦2 = √5 𝑐2 , which satisfy 𝑦 2 1 45 + 𝑦 2 2 5 = 1,

整个圆便清晰起来。由垂直标架公式，每个单位向量都是 𝐱 = 𝑐1 𝐯1 + 𝑐2 𝐯2，其中 𝑐 2 1 + 𝑐2 2 = 1，它的像是 𝐀𝐱 = 3√5 𝑐1 𝐮1 + √5 𝑐2 𝐮2。在 𝐮1 和 𝐮2 的标架中，像的坐标为 𝑦1 = 3√5 𝑐1 和 𝑦2 = √5 𝑐2，它们满足 𝑦 2 1 45 + 𝑦 2 2 5 = 1，

the equation of an ellipse, with its long axis along 𝐮1 and its short axis along 𝐮2 .

这是一条椭圆的方程，其长轴沿 𝐮1，短轴沿 𝐮2。

sandw ich
三明治

The four equations of the opening can be bundled into matrices, with 𝐯1 and 𝐯2 as the columns of 𝐕, 𝐮1 and 𝐮2 as the columns of 𝐔, and the two stretches on the diagonal of 𝚺:

开头的四个方程可以打包成矩阵：以 𝐯1 和 𝐯2 作为 𝐕 的各列，𝐮1 和 𝐮2 作为 𝐔 的各列，两个伸展量放在 𝚺 的对角线上：

𝐕 = 1 √2 \[ 1 −1 1 1 \], 𝚺 = \[ 3√5 0 0 √5 \], 𝐔 = 1 √10 \[ 1 −3 3 1 \].

Column 𝑗 of 𝐀𝐕 is 𝐀𝐯𝑗 , and column 𝑗 of 𝐔𝚺 is 𝐮𝑗 times the 𝑗-th stretch, so the two equations 𝐀𝐯𝑗 = 𝜎𝑗𝐮𝑗 say together that 𝐀𝐕 = 𝐔𝚺. Both 𝐕 and 𝐔 have perpendicular unit columns, so both are orthogonal, and 𝐕 −1 = 𝐕T , so that multiplying on the right by 𝐕 T gives \[ 3 0 4 5 \] = 1 √10 \[ 1 −3 3 1 \] \[ 3√5 0 0 √5 \] 1 √2 \[ 1 1 −1 1 \]

𝐀𝐕 的第 𝑗 列是 𝐀𝐯𝑗，而 𝐔𝚺 的第 𝑗 列是 𝐮𝑗 乘以第 𝑗 个伸展量，因此两个方程 𝐀𝐯𝑗 = 𝜎𝑗𝐮𝑗 合起来就是说 𝐀𝐕 = 𝐔𝚺。𝐕 和 𝐔 的各列都是相互垂直的单位向量，所以两者都是正交矩阵，且 𝐕 −1 = 𝐕T，于是右乘 𝐕 T 得到 \[ 3 0 4 5 \] = 1 √10 \[ 1 −3 3 1 \] \[ 3√5 0 0 √5 \] 1 √2 \[ 1 1 −1 1 \]

The reader who doubts it can multiply the right side out and watch the square roots cancel and the entries 3, 0, 4, 5 return exactly.

心存怀疑的读者可以把右边乘开，看着平方根相消，元素 3、0、4、5 分毫不差地回来。

132


<!-- Page 141 -->
![page 141](images/image-160.png)
![page 141](images/image-161.png)

s ingulars

𝐯1 3√5 𝐯2 √5

figure 19.2. ‖𝚨𝐯‖ set out along each unit vector 𝐯, at 1/√5 of true size; not an ellipse, but longest, 3√5, along 𝐯1 , and shortest, √5, across it. Read from right to left, the factors act in turn: 𝐕 T is the rotation of the plane by −45∘ , which carries 𝐯1 to 𝐞1 and 𝐯2 to 𝐞2 . The matrix 𝚺 stretches the horizontal axis by 3√5 and the vertical axis by √5, turning the circle into an ellipse whose axes lie along the coordinate axes. The matrix 𝐔 is a rotation too, by the angle whose cosine is 1/√10 and whose sine is 3/√10, about 71.6∘ , and it turns the ellipse into place (Figure 19.1). The matrix that looked like four unrelated numbers is an eighth of a turn backward, a stretch along the axes, and a turn of about 71.6∘ forward. One consequence is easy to check: rotations change no areas, so the only change of area happens in 𝚺, which multi plies every area by 3√5 ⋅ √5 = 15. The unit square should therefore go to a figure of area 15, and it does: its image is the parallelogram on the columns (3, 4)T and (0, 5)T , with a vertical base of length 5 and a height of 3.

图 19.2. ‖𝚨𝐯‖ 沿每个单位向量 𝐯 画出，按真实尺寸的 1/√5；它不是椭圆，但沿 𝐯1 最长，为 3√5，沿其垂直方向最短，为 √5。从右往左读，各因子依次起作用：𝐕 T 是把平面旋转 −45∘，它把 𝐯1 带到 𝐞1、把 𝐯2 带到 𝐞2。矩阵 𝚺 把水平轴拉伸 3√5 倍、竖直轴拉伸 √5 倍，把圆变成轴落在坐标轴上的椭圆。矩阵 𝐔 也是旋转，转角余弦为 1/√10、正弦为 3/√10，约 71.6∘，它把椭圆转到就位（图 19.1）。那个看似四个互不相干数字的矩阵，原来是向后转八分之一圈、沿坐标轴拉伸、再向前转约 71.6∘。一个容易验证的推论是：旋转不改变面积，所以面积的改变只发生在 𝚺 中，它把每个面积乘以 3√5 ⋅ √5 = 15。因此单位正方形应当变成一个面积为 15 的图形，事实正是如此：它的像是以 (3, 4)T 和 (0, 5)T 两列为边的平行四边形，竖直底边长为 5，高为 3。

full stretch
全然伸展

The example worked because two directions turned up, perpendicular before the matrix acted and perpendicular after. For a matrix of any size the same can be arranged, and the reason fits in a sentence: whatever is perpendicular to the direction a matrix stretches most is sent to something perpendicular to the image of that direction.

这个例子之所以成立，是因为出现了两个方向，在矩阵作用前垂直，作用后仍垂直。对任意大小的矩阵都能安排出这样的方向，理由一句话就说得清：凡是与矩阵伸展最烈的方向垂直者，都会被送到与那个方向的像相垂直的东西。

𝐰 𝐯1 𝚨 𝚨𝐰 𝚨𝐯1

figure 19.3. Tilting 𝐯1 toward 𝐰 moves its output along 𝚨𝐰 (dashed), which at the longest output runs with the ellipse, at right angles to 𝚨𝐯1 . Drawn at 1/√5 of true size. Let 𝐀 be any 𝑚 × 𝑛 matrix. As a unit vector 𝐯 moves over the unit sphere ofℝ 𝑛 , the length ‖𝐀𝐯‖ varies without jumps, and a quantity that varies without jumps over a sphere, which is closed and bounded, reaches a largest value somewhere on it; this is the extreme value theorem of analysis, taken here on trust. That largest value is 𝜎1 , reached at a unit vector 𝐯1 . The right angle. If 𝐰 is a unit vector perpendic ular to 𝐯1 , then 𝐀𝐰 is perpendicular to 𝐀𝐯1 . Tilted toward 𝐰, the vector 𝐯1 becomes, for a number𝑡, the vector 𝐯1+𝑡 𝐰, of squared length 1+ 𝑡 2 , since 𝐯1 and 𝐰 are perpendicular unit vectors, and so (𝐯1 + 𝑡 𝐰)/√1 + 𝑡2 is a unit vector. Its image cannot be longer than 𝜎1 , and squaring and clearing the denominator gives

图 19.3. 把 𝐯1 朝 𝐰 倾斜，其输出便沿 𝚨𝐰 移动（虚线）；在最长输出处，它与椭圆相切，与 𝚨𝐯1 成直角。按真实尺寸的 1/√5 绘制。设 𝐀 为任意 𝑚 × 𝑛 矩阵。当单位向量 𝐯 在 ℝ 𝑛 的单位球面上移动时，长度 ‖𝐀𝐯‖ 连续变化；而一个在球面上连续变化的量，由于球面闭且有界，必在某处取得最大值；这就是分析中的极值定理，此处姑且信而用之。这个最大值就是 𝜎1，在某个单位向量 𝐯1 处取得。直角。若 𝐰 是与 𝐯1 垂直的单位向量，则 𝐀𝐰 与 𝐀𝐯1 垂直。朝 𝐰 倾斜后，向量 𝐯1 对某数 𝑡 变成 𝐯1+𝑡 𝐰，其长度平方为 1+ 𝑡 2，因为 𝐯1 与 𝐰 是互相垂直的单位向量，于是 (𝐯1 + 𝑡 𝐰)/√1 + 𝑡2 是单位向量。它的像不可能长于 𝜎1，平方并去分母即得

‖𝐀𝐯1 ‖ 2 + 2𝑡 (𝐀𝐯1 ⋅ 𝐀𝐰) + 𝑡2 ‖𝐀𝐰‖2 ≤ 𝜎2 1 (1 + 𝑡2 ).

With 𝑐 = 𝐀𝐯1 ⋅ 𝐀𝐰 and 𝑑 = 𝜎2 1 − ‖𝐀𝐰‖2 , which is not negative, since 𝐰 is a unit vector

令 𝑐 = 𝐀𝐯1 ⋅ 𝐀𝐰，𝑑 = 𝜎2 1 − ‖𝐀𝐰‖2，后者非负，因为 𝐰 是单位向量

133


<!-- Page 142 -->
![page 142](images/image-162.png)

chapter 19

and its image is no longer than 𝜎1 , and with ‖𝐀𝐯1 ‖ 2 = 𝜎2 1 , the inequality simplifies to 2𝑡 𝑐 ≤ 𝑡2 𝑑 for every number 𝑡.

且它的像不长于 𝜎1，再结合 ‖𝐀𝐯1 ‖ 2 = 𝜎2 1，该不等式就化简为对所有数 𝑡 都有 2𝑡 𝑐 ≤ 𝑡2 𝑑。

Were𝑐 not zero, the choice𝑡 = 𝑠 𝑐, for a small positive number 𝑠, would turn the inequality into 2𝑠 𝑐2 ≤ 𝑠2 𝑐 2 𝑑, and dividing by 𝑠 𝑐 2 would give 2 ≤ 𝑠 𝑑, which fails once 𝑠 is small

倘若 𝑐 不为零，取 𝑡 = 𝑠 𝑐（𝑠 为很小的正数），不等式就变成 2𝑠 𝑐2 ≤ 𝑠2 𝑐 2 𝑑，两边除以 𝑠 𝑐 2 便得 2 ≤ 𝑠 𝑑，而一旦 𝑠 足够小，这便不成立

enough. So 𝑐 = 0, which is the claim. A small tilt toward 𝐰 would gain length roughly in proportion to 𝑡 if 𝐀𝐰 leaned toward 𝐀𝐯1 at all, and at the longest stretch there is nothing to gain: the matrix keeps every right angle at 𝐯1 . The frame. The search then repeats among the unit vectors perpendicular to 𝐯1 , which form a sphere of one fewer dimension: the one whose image is longest is 𝐯2 , and that length is 𝜎2 . Since 𝐯2 was chosen from a smaller set, 𝜎2 ≤ 𝜎1 . The argument above, run inside this smaller sphere, shows that 𝐀𝐰 is perpendicular to 𝐀𝐯2 whenever 𝐰 is a unit vector perpendicular to both 𝐯1 and 𝐯2 , since the tilted vectors 𝐯2 + 𝑡 𝐰 stay perpendicular to 𝐯1 . Next comes the longest image among unit vectors perpendicular to 𝐯1 and 𝐯2 , and so on. Each choice adds a unit vector perpendicular to all the earlier ones, and while fewer than 𝑛 have been chosen the completion step supplies another, so the choices run for exactly 𝑛 steps. The result is a frame of mutually perpendicular unit vectors 𝐯1 , … , 𝐯𝑛 for the input space, which is to say a basis of unit vectors, each perpendicular to the others: an orthonormal basis. Its stretches are

够小。所以 𝑐 = 0，这正是所要证明的。倘若 𝐀𝐰 哪怕稍稍偏向 𝐀𝐯1，朝 𝐰 的小小倾斜就会使长度大致按 𝑡 的比例增加；而在最长伸展处无利可图：矩阵在 𝐯1 处保持每一个直角。标架。接着在与 𝐯1 垂直的单位向量中重复搜寻，它们构成一个少一维的球面：其中像最长的是 𝐯2，该长度就是 𝜎2。由于 𝐯2 是从更小的集合中选出的，故 𝜎2 ≤ 𝜎1。把上述论证在这个更小的球面内进行，可知只要 𝐰 是同时垂直于 𝐯1 和 𝐯2 的单位向量，𝐀𝐰 就垂直于 𝐀𝐯2，因为倾斜后的向量 𝐯2 + 𝑡 𝐰 始终垂直于 𝐯1。接下来在同时垂直于 𝐯1 和 𝐯2 的单位向量中找最长的像，如此等等。每次选择都增添一个与之前所有向量垂直的单位向量，而在选够 𝑛 个之前，补全步骤总会再提供一个，于是选择恰好进行 𝑛 步。结果是为输入空间得到一组互相垂直的单位向量 𝐯1 , … , 𝐯𝑛 构成的标架，也就是一组单位向量基，每个都与其他向量垂直：一个标准正交基。它的各伸展量为

𝜎1 ≥ 𝜎2 ≥ ⋯ ≥ 𝜎𝑛 ≥ 0, 𝜎𝑗 = ‖𝐀𝐯𝑗 ‖,

and their images are mutually perpendicular: for 𝑖 < 𝑗 the vector 𝐯𝑗 is a unit vector perpendicular to 𝐯1 , … , 𝐯𝑖 , so at the 𝑖-th step the right-angle argument applies to it and gives 𝐀𝐯𝑗 ⟂ 𝐀𝐯𝑖 .

而它们的像也互相垂直：对 𝑖 < 𝑗，向量 𝐯𝑗 是垂直于 𝐯1 , … , 𝐯𝑖 的单位向量，因此在第 𝑖 步时直角论证适用于它，得到 𝐀𝐯𝑗 ⟂ 𝐀𝐯𝑖。

no except ions
无一例外

Some of the stretches may be zero, and once one is zero all later ones are, since they never increase. If 𝑟 of them are positive, then for 𝑗 ≤ 𝑟 the vector 𝐮𝑗 = 𝐀𝐯𝑗 /𝜎𝑗 is a unit vector, and 𝐀𝐯𝑗 = 𝜎𝑗 𝐮𝑗 (𝑗 ≤ 𝑟), 𝐀𝐯𝑗 = 𝟎 (𝑗 > 𝑟).

有些伸展量可能为零，而一旦某个为零，其后所有的都为零，因为它们从不增大。若其中有 𝑟 个为正，则对 𝑗 ≤ 𝑟，向量 𝐮𝑗 = 𝐀𝐯𝑗 /𝜎𝑗 是单位向量，且 𝐀𝐯𝑗 = 𝜎𝑗 𝐮𝑗（𝑗 ≤ 𝑟），𝐀𝐯𝑗 = 𝟎（𝑗 > 𝑟）。

The vectors 𝐮1 , … , 𝐮𝑟 are mutually perpendicular unit vectors in ℝ 𝑚 , which has room for at most 𝑚 of them, so 𝑟 is at most 𝑚 as well as at most 𝑛. If 𝑟 < 𝑚, the list can be lengthened to an orthonormal basis of ℝ 𝑚 by the completion step, applied to vectors outside its span until 𝑚 vectors are in hand. Bundled as in the example, 𝐯1 , … , 𝐯𝑛 make the columns of 𝐕 and 𝐮1 , … , 𝐮𝑚 the columns of 𝐔, both orthogonal, and 𝚺 is the 𝑚 × 𝑛 matrix with 𝜎1 , … , 𝜎𝑟 in the posi tions (1, 1), … , (𝑟, 𝑟)and zeros everywhere else. Column 𝑗 of 𝐀𝐕 is 𝐀𝐯𝑗 , and column 𝑗 of 𝐔𝚺 is 𝜎𝑗𝐮𝑗 for 𝑗 ≤ 𝑟 and 𝟎 otherwise, so 𝐀𝐕 = 𝐔𝚺, and multiplying on the right by 𝐕 T = 𝐕−1 gives the theorem.

向量 𝐮1 , … , 𝐮𝑟 是 ℝ 𝑚 中互相垂直的单位向量，而 ℝ 𝑚 至多容纳 𝑚 个这样的向量，所以 𝑟 既不超过 𝑚 也不超过 𝑛。若 𝑟 < 𝑚，可用补全步骤把这个列表扩充为 ℝ 𝑚 的标准正交基：对其张成空间之外的向量不断应用补全步骤，直到取得 𝑚 个向量。像例子中那样打包：𝐯1 , … , 𝐯𝑛 组成 𝐕 的各列，𝐮1 , … , 𝐮𝑚 组成 𝐔 的各列，两者都是正交矩阵；𝚺 则是 𝑚 × 𝑛 矩阵，在位置 (1, 1), … , (𝑟, 𝑟) 上放 𝜎1 , … , 𝜎𝑟，其余处处为零。𝐀𝐕 的第 𝑗 列是 𝐀𝐯𝑗，而 𝐔𝚺 的第 𝑗 列在 𝑗 ≤ 𝑟 时为 𝜎𝑗𝐮𝑗、否则为 𝟎，所以 𝐀𝐕 = 𝐔𝚺；右乘 𝐕 T = 𝐕−1 即得该定理。

134


<!-- Page 143 -->
![page 143](images/image-163.png)
![page 143](images/image-164.png)

s ingulars

The singular value decomposition. Every 𝑚 × 𝑛 matrix 𝐀 can be written as

奇异值分解。每个 𝑚 × 𝑛 矩阵 𝐀 都可以写成

𝐀 = 𝐔𝚺𝐕T

with 𝐔 and 𝐕 orthogonal and 𝚺 zero except for the entries 𝜎1 ≥ 𝜎2 ≥ ⋯ ≥ 𝜎𝑟 > 0 in its first 𝑟 diagonal positions.

其中 𝐔 和 𝐕 是正交矩阵，𝚺 除前 𝑟 个对角位置上的元素 𝜎1 ≥ 𝜎2 ≥ ⋯ ≥ 𝜎𝑟 > 0 外全为零。

= 𝚨 𝐔 𝚺 𝐕 T

figure 19.4. The shapes of 𝐔𝚺𝐕T for a 3 × 4 matrix: square orthogonal factors, and between them a rectangle zero off its diagonal. The 𝜎𝑗 are the singular values of 𝐀, the 𝐯𝑗 its right singular vectors, and the 𝐮𝑗 its left singular vectors, right and left for the side of 𝚺 on which they stand. The decomposition was found indepen dently by Eugenio Beltrami in 1873 and Camille Jordan in 1874, and it has been rediscovered by ev ery generation since that needed it. Every matrix is a rigid motion, a stretch along the axes, and a rigid motion. The sphere comes out an ellipsoid for every matrix, without exception. The orthog onal 𝐕 T carries the unit sphere of ℝ 𝑛 onto itself. The diagonal 𝚺 carries each point (𝑦1 , … , 𝑦𝑛 ) T of that sphere to (𝜎1 𝑦1 , … , 𝜎𝑟 𝑦𝑟 , 0, … , 0)T , and these images make an ellipsoid with its axes along the coordinate axes. If some singular value is zero, the sphere is flattened onto the first 𝑟 axes, and since 𝑦 2 1 +⋯+ 𝑦2 𝑟 may then take any value from 0 to 1, the ellipsoid there is solid, of dimension 𝑟 and filled in to its center. The orthogonal 𝐔 turns it into place, with its axes along 𝐮1 , … , 𝐮𝑟 and their lengths 𝜎1 , … , 𝜎𝑟 . In the plane a matrix makes of the circle an ellipse, or a segment if it has rank one, or a point if it is zero. The gallery can be read again with this in hand, beginning with the shear 𝐒1 , with rows \[1 1\]and \[0 1\], which looked like neither a stretch nor a rotation. A computation like the opening one shows that, as a unit vector goes around the circle, the squared length of its image runs between (3 − √5)/2 and (3 + √5)/2, so that the singular values of the shear are 𝜎1 = 1 + √5 2 ≈ 1.618, 𝜎2 = √5 − 1 2 ≈ 0.618,

图 19.4. 一个 3 × 4 矩阵的 𝐔𝚺𝐕T 的形状：两边是方形的正交因子，中间是一个对角元之外全为零的矩形。𝜎𝑗 是 𝐀 的奇异值，𝐯𝑗 是它的右奇异向量，𝐮𝑗 是它的左奇异向量，之所以称右、左，是依它们站在 𝚺 的哪一侧。这一分解由欧金尼奥·贝尔特拉米于 1873 年、卡米尔·若尔当于 1874 年各自独立发现，此后每一个需要它的世代都重新发现过它。每个矩阵都是一次刚性运动、一次沿坐标轴的拉伸、再一次刚性运动。对每一个矩阵，球面都变成一个椭球面，毫无例外。正交的 𝐕 T 把 ℝ 𝑛 的单位球面映到自身。对角的 𝚺 把该球面上每一点 (𝑦1 , … , 𝑦𝑛 ) T 送到 (𝜎1 𝑦1 , … , 𝜎𝑟 𝑦𝑟 , 0, … , 0)T，这些像构成一个轴沿坐标轴的椭球面。若某个奇异值为零，球面就被压平到前 𝑟 条轴上；由于此时 𝑦 2 1 +⋯+ 𝑦2 𝑟 可取从 0 到 1 的任意值，那里的椭球面是实的，维数为 𝑟，一直填到中心。正交的 𝐔 把它转到就位，其轴沿 𝐮1 , … , 𝐮𝑟，长度为 𝜎1 , … , 𝜎𝑟。在平面中，矩阵把圆变成椭圆；若秩为 1 则变成线段；若为零则变成一点。有了这些认识，可以重新读一遍那组图，从剪切 𝐒1 开始，它的两行是 \[1 1\] 和 \[0 1\]，看上去既不像拉伸也不像旋转。与开头类似的计算表明，当单位向量绕圆一周时，其像长度的平方在 (3 − √5)/2 与 (3 + √5)/2 之间变化，于是该剪切的奇异值为 𝜎1 = 1 + √5 2 ≈ 1.618，𝜎2 = √5 − 1 2 ≈ 0.618，

the golden ratio and its reciprocal, whose product is 1, as it must be for a linear transfor mation that preserves area: the shear is a rotation, a stretch by the golden ratio along one axis with a compression by the same factor along the other, and a second rotation. The nilpotent 𝐍, which sends 𝐞2 to 𝐞1 and 𝐞1 to 𝟎, has singular values 1 and 0, with 𝐯1 = 𝐞2 , 𝐮1 = 𝐞1 , and 𝐯2 = 𝐞1 crushed. A rotation has both singular values equal to 1, and its decomposition is nothing more than itself. The factors also give the way back. For a square 𝐀 with every 𝜎𝑗 positive, the sock-shoe theorem undoes the three factors in reverse order,

黄金比例及其倒数，其乘积为 1——对一个保持面积的线性变换理应如此：该剪切是一次旋转、沿一条轴按黄金比例拉伸而沿另一条轴按同一因子压缩、再一次旋转。幂零矩阵 𝐍 把 𝐞2 送到 𝐞1、把 𝐞1 送到 𝟎，它的奇异值为 1 和 0，其中 𝐯1 = 𝐞2，𝐮1 = 𝐞1，而 𝐯2 = 𝐞1 被压碎。旋转的两个奇异值都等于 1，其分解不过是它自身。这些因子还给出返回的途径。对每个 𝜎𝑗 都为正的方阵 𝐀，穿袜脱靴定理按相反顺序解开这三个因子，

𝐀 −1 = 𝐕 𝚺−1 𝐔 T ,

where 𝚺 −1 carries 1/𝜎𝑗 on its diagonal and both outer inverses are free, being transposes.

其中 𝚺 −1 在对角线上放 1/𝜎𝑗，而两边外侧的逆不费力气，因为它们就是转置。

135


<!-- Page 144 -->
![page 144](images/image-165.png)

chapter 19

𝚨

𝚨 T 𝐱

𝐰 𝚨𝐱

𝚨 T𝐰 kernel of 𝚨 kernel of 𝚨 T

image of 𝚨 T image of 𝚨 ℝ 𝑛 ℝ 𝑚

figure 19.5. The four subspaces, each space a box on its two perpendicular pieces (the bars). Sliding 𝐱 along the kernel to the image of 𝚨 T (open dot) leaves 𝚨𝐱 (circled) alone, and 𝚨 carries that image onto its own, one to one; 𝚨 T does the same for 𝐰.

图 19.5. 四个子空间，每个空间用一个方框表示，内分两个互相垂直的部分（横条）。把 𝐱 沿核滑到 𝚨 T 的像（空心点），𝚨𝐱（圈出）不变；𝚨 把那个像一一对应地映到它自己的像上；𝚨 T 对 𝐰 也做同样的事。

The formula breaks exactly when some 𝜎𝑗 is zero, since that is a division by zero, and a zero singular value marks a direction the matrix crushes.

恰恰当某个 𝜎𝑗 为零时该公式失效，因为那意味着除以零；而零奇异值正标出矩阵压碎的方向。

quarters
四等分

The decomposition supplies an orthonormal basis for each space, and the two bases divide the spaces cleanly. In the input space, every 𝐱 is 𝑐1 𝐯1 + ⋯ + 𝑐𝑛 𝐯𝑛 with 𝑐𝑗 = 𝐯𝑗 ⋅ 𝐱, and

分解为两个空间各提供一组标准正交基，而这两组基把空间干净地分开。在输入空间中，每个 𝐱 都是 𝑐1 𝐯1 + ⋯ + 𝑐𝑛 𝐯𝑛，其中 𝑐𝑗 = 𝐯𝑗 ⋅ 𝐱，且

𝐀𝐱 = 𝑐1𝜎1𝐮1 + ⋯ + 𝑐𝑟𝜎𝑟𝐮𝑟 .

Since the 𝐮𝑗 are independent, 𝐀𝐱 = 𝟎 exactly when 𝑐1 = ⋯ = 𝑐𝑟 = 0, so the kernel of 𝐀 is the span of 𝐯𝑟+1, … , 𝐯𝑛 , of dimension 𝑛 − 𝑟. The image of 𝐀 is the span of 𝐮1 , … , 𝐮𝑟 , since every output is a combination of them and each 𝐮𝑗 = 𝐀(𝐯𝑗 /𝜎𝑗 ) is an output; its dimension is 𝑟. The conservation law now has its proof: each of the 𝑛 directions 𝐯𝑗 of the input basis either has a positive singular value and survives, landing along 𝐮𝑗 , or has 𝜎𝑗 = 0 and dies. The survivors number 𝑟, the rank; the dead number 𝑛 − 𝑟, the nullity; and

由于 𝐮𝑗 线性无关，𝐀𝐱 = 𝟎 当且仅当 𝑐1 = ⋯ = 𝑐𝑟 = 0，所以 𝐀 的核是 𝐯𝑟+1, … , 𝐯𝑛 的张成空间，维数为 𝑛 − 𝑟。𝐀 的像是 𝐮1 , … , 𝐮𝑟 的张成空间，因为每个输出都是它们的线性组合，且每个 𝐮𝑗 = 𝐀(𝐯𝑗 /𝜎𝑗 ) 都是一个输出；其维数为 𝑟。守恒律至此得证：输入基的 𝑛 个方向 𝐯𝑗 中，每一个要么有正的奇异值而存活下来，落在 𝐮𝑗 的方向上；要么 𝜎𝑗 = 0 而消亡。存活者有 𝑟 个，即秩；消亡者有 𝑛 − 𝑟 个，即零化度；而

rank 𝐀 + nullity 𝐀 = 𝑟 + (𝑛 − 𝑟) = 𝑛.

The rank is the number of positive singular values, and the nullity is the number of columns of 𝚺 that hold only zeros. The transpose has a decomposition too, since the transpose of a product reverses its order: 𝐀 T = (𝐔𝚺𝐕T ) T = 𝐕 𝚺T𝐔 T . This is a singular value decomposition of 𝐀 T , with the same singular values and with the roles of the two bases exchanged. The same reading gives the image of 𝐀 T as the span of 𝐯1 , … , 𝐯𝑟 and the kernel of 𝐀 T as the span of 𝐮𝑟+1, … , 𝐮𝑚. Every matrix therefore carries four subspaces, two in each space, and each space is split by them into two perpendicular pieces (Figure 19.5). In the input space, the image of 𝐀 T , spanned by the first 𝑟 of the 𝐯’s,

秩就是正奇异值的个数，零化度就是 𝚺 中只含零的列的个数。转置也有分解，因为乘积的转置会颠倒次序：𝐀 T = (𝐔𝚺𝐕T ) T = 𝐕 𝚺T𝐔 T。这是 𝐀 T 的一个奇异值分解，奇异值相同，两组基的角色互换。同样的读法给出：𝐀 T 的像是 𝐯1 , … , 𝐯𝑟 的张成空间，𝐀 T 的核是 𝐮𝑟+1, … , 𝐮𝑚 的张成空间。因此每个矩阵都携带四个子空间，每个空间各两个，而每个空间都被它们分成两个互相垂直的部分（图 19.5）。在输入空间中，𝐀 T 的像由 𝐯 的前 𝑟 个张成，

136


<!-- Page 145 -->

s ingulars

is perpendicular to the kernel of 𝐀, spanned by the rest, and the two together fill ℝ 𝑛 . In the output space, the image of 𝐀 is perpendicular to the kernel of 𝐀 T , and the two fill ℝ 𝑚 . The matrix 𝐀 carries the first piece of the input space onto the first piece of the output space, one to one, stretching 𝐯𝑗 to 𝜎𝑗𝐮𝑗 , and crushes the second piece; 𝐀 T does the same in the other direction with the same singular values. The right angles in this picture do not depend on the factors. The crossing rule, (𝐀𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝐀T𝐰), shows them in two lines. If 𝐀 T𝐰 = 𝟎, the right side vanishes for

与由其余向量张成的 𝐀 的核垂直，两者合起来填满 ℝ 𝑛。在输出空间中，𝐀 的像与 𝐀 T 的核垂直，两者填满 ℝ 𝑚。矩阵 𝐀 把输入空间的第一部分一一对应地映到输出空间的第一部分，把 𝐯𝑗 拉伸为 𝜎𝑗𝐮𝑗，而把第二部分压碎；𝐀 T 以相同的奇异值沿相反方向做同样的事。这幅图中的直角并不依赖于各因子。交叉法则 (𝐀𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝐀T𝐰) 用两行就显示了它们。若 𝐀 T𝐰 = 𝟎，则右边对

every 𝐯, so 𝐰 is perpendicular to every output of 𝐀. Conversely, if 𝐰 is perpendicular to every output, taking 𝐯 = 𝐀T𝐰 gives ‖𝐀T𝐰‖2 = (𝐀𝐀T𝐰) ⋅ 𝐰 = 0, so 𝐀 T𝐰 = 𝟎. The kernel of 𝐀 T is therefore exactly the set of vectors perpendicular to the image of 𝐀. With the roles of 𝐀 and 𝐀 T exchanged, the kernel of 𝐀 is the set of vectors perpendicular to the image of 𝐀 T , which is the span of the rows of 𝐀; this can be read straight from the definition too, since 𝐀𝐱 = 𝟎 says that each row has dot product zero with 𝐱. What the factors add is the count. Both images have dimension 𝑟, so 𝐀 and 𝐀 T have the same rank, and the number of independent columns of any matrix equals the number of independent rows, a fact no inspection of a large array would suggest. This picture, four subspaces in two perpendicular pairs, with the matrix carrying one piece of the input space onto one piece of the output space, one to one, is often called the fundamental theorem of linear algebra. 1 This settles the matrix whose entries are the first nine counting numbers. Its singular values are about 16.85, 1.07, and 0; the rank is 2 and the nullity 1, as its columns already showed. Its kernel is the line through (1, −2, 1)T , and the image of its transpose is the plane perpendicular to that line. Its rows obey the same relation as its columns,(1, 2, 3)T − 2 (4, 5, 6)T + (7, 8, 9)T = 𝟎, so the kernel of 𝐀 T is the same line, and the image of 𝐀 is the same plane. In general the four subspaces are four different things, and the coincidence here is an accident of the arithmetic: entries that climb by equal steps along rows and columns alike. That the plane of outputs stood at right angles to the crushed direction of 𝐀 T was no accident at all.

每个 𝐯 都为零，所以 𝐰 垂直于 𝐀 的每一个输出。反过来，若 𝐰 垂直于每个输出，取 𝐯 = 𝐀T𝐰 便得 ‖𝐀T𝐰‖2 = (𝐀𝐀T𝐰) ⋅ 𝐰 = 0，于是 𝐀 T𝐰 = 𝟎。因此 𝐀 T 的核恰好就是与 𝐀 的像垂直的向量集合。把 𝐀 与 𝐀 T 的角色互换，𝐀 的核就是与 𝐀 T 的像垂直的向量集合，而后者正是 𝐀 的各行的张成空间；这一点也可直接从定义读出，因为 𝐀𝐱 = 𝟎 说的就是每一行与 𝐱 的点积为零。各因子所增添的是计数。两个像的维数都是 𝑟，所以 𝐀 与 𝐀 T 秩相同，且任意矩阵的独立列数等于独立行数——这是单靠端详一个大数阵绝看不出来的事实。这幅图景——四个子空间分成两对互相垂直的部分，矩阵把输入空间的一部分一一对应地映到输出空间的一部分——常被称为线性代数基本定理。1 这就解决了元素为头九个自然数的那个矩阵。它的奇异值约为 16.85、1.07 和 0；秩为 2，零化度为 1，正如它的各列已经显示的。它的核是过 (1, −2, 1)T 的直线，其转置的像是与那条直线垂直的平面。它的各行遵循与各列相同的关系：(1, 2, 3)T − 2 (4, 5, 6)T + (7, 8, 9)T = 𝟎，所以 𝐀 T 的核是同一条直线，𝐀 的像是同一个平面。一般情形下四个子空间是四个不同的东西，这里的重合只是算术上的巧合：元素沿行和沿列都以相等的步长上升。而输出平面与 𝐀 T 被压碎的方向恰好成直角，这一点绝非偶然。

channel surf ing
频道冲浪

A matrix of rank one is an outer product 𝐮𝐯T , which measures its input along 𝐯 and emits that much of 𝐮, and the question left open was whether a matrix of higher rank does something essentially new or only does this several times at once. Any product 𝐁𝐂 is the sum, over 𝑘, of column 𝑘 of 𝐁 times row 𝑘 of 𝐂, since the entry in row 𝑖 and column 𝑗 is ∑𝑘 𝑏𝑖𝑘𝑐𝑘𝑗 either way. Multiplied out column by row, 𝐔𝚺𝐕T gives the second answer:

秩为 1 的矩阵是一个外积 𝐮𝐯T，它沿 𝐯 度量输入，再按那个量放出 𝐮；尚未回答的问题是：秩更高的矩阵究竟做了本质上新的事，还是只是同时把这件事做好几遍。任意乘积 𝐁𝐂 都是对 𝑘 求和：𝐁 的第 𝑘 列乘以 𝐂 的第 𝑘 行，因为无论怎么算，第 𝑖 行第 𝑗 列的元素都是 ∑𝑘 𝑏𝑖𝑘𝑐𝑘𝑗。按列乘行展开，𝐔𝚺𝐕T 给出第二种答案：

𝐀 = 𝜎1 𝐮1 𝐯 T 1 + 𝜎2 𝐮2 𝐯 T 2 + ⋯ + 𝜎𝑟 𝐮𝑟 𝐯 T 𝑟

1Other books name the pieces after the rows and columns of the matrix: the image of 𝚨 is its column space, the image of 𝚨 T its row space, and the kernel of 𝚨 T its left null space.

1 其他书以矩阵的行和列来命名这些部件：𝚨 的像是它的列空间，𝚨 T 的像是它的行空间，𝚨 T 的核是它的左零空间。

137


<!-- Page 146 -->
![page 146](images/image-166.png)
![page 146](images/image-167.png)
![page 146](images/image-168.png)

chapter 19

Both sides agree on the input basis: applied to 𝐯𝑗 , the right side gives 𝜎𝑖 𝐮𝑖 (𝐯𝑖 ⋅ 𝐯𝑗 ) summed over 𝑖, which is 𝜎𝑗𝐮𝑗 for 𝑗 ≤ 𝑟 and 𝟎 otherwise, as 𝐀 does. Two matrices that agree on a basis agree on every combination of it, and so are equal. Each term is a channel: the 𝑗-th measures how much of the input lies along 𝐯𝑗 , multi plies by 𝜎𝑗 , and sends the result out along 𝐮𝑗 . The channels do not interfere, since the 𝐯’s are perpendicular and an input along one of them registers on no other, and their outputs do not overlap, since the 𝐮’s are perpendicular too. A matrix of rank 𝑟 is 𝑟 single neurons, each with a single direction of output, working side by side on perpendicular channels. The digit layer is at most a hundred such channels, each listening to one direction in a space of 784.

两边在输入基上一致：作用于 𝐯𝑗 时，右边给出对 𝑖 求和的 𝜎𝑖 𝐮𝑖 (𝐯𝑖 ⋅ 𝐯𝑗)；当 𝑗 ≤ 𝑟 时为 𝜎𝑗𝐮𝑗，否则为 𝟎，与 𝐀 的作用相同。两个在某一组基上一致的矩阵，在这组基的任意线性组合上也一致，故二者相等。每一项都是一个通道：第 𝑗 个度量输入沿 𝐯𝑗 的分量，乘以 𝜎𝑗，再把结果沿 𝐮𝑗 送出去。各通道互不干扰，因为 𝐯 们互相垂直，沿其中一个方向的输入不会在别的方向上留下读数；它们的输出也不重叠，因为 𝐮 们同样互相垂直。秩为 𝑟 的矩阵就是 𝑟 个单一神经元，每个只有一个输出方向，并在互相垂直的通道上并肩工作。数字层至多只有上百个这样的通道，每个都在 784 维空间中聆听一个方向。

=

𝐀 𝐔 𝚺 𝐕 T

figure 19.6. Rank three from ℝ 5 to ℝ 4 , as 𝐔𝚺𝐕T . Channel 𝑗 is row 𝑗 of 𝐕 T , then 𝜎𝑗 , then column 𝑗 of 𝐔. Inputs along 𝐯4 and 𝐯5 are crushed, and nothing arrives along 𝐮4 . The channels come ordered, largest singular value first, and in the matrices that arise from mea surement the singular values typically fall away fast: a handful of large ones, and then a long tail of small ones that carry little but detail and noise.

图 19.6. 从 ℝ 5 到 ℝ 4 的秩三映射，写作 𝐔𝚺𝐕T。通道 𝑗 是先取 𝐕 T 的第 𝑗 行，然后 𝜎𝑗，再取 𝐔 的第 𝑗 列。沿 𝐯4 和 𝐯5 的输入被压碎，沿 𝐮4 则没有东西到达。各通道排列有序，最大的奇异值在前；而在由测量产生的矩阵中，奇异值通常迅速衰减：少数几个大的，随后是一条长长的细尾，几乎只携带细节与噪声。

138


<!-- Page 147 -->

20
