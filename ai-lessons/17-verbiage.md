# Verbiage
措辞

S o far a matrix has been treated as a number in its own right, a rectangle of entries that could be added and multiplied, raised to powers, and fed to a series, and on the page, treated so, it does nothing at all; given a vector, it acts. An 𝑚 × 𝑛 matrix 𝐀 accepts any vector 𝐱 in ℝ 𝑛 and returns the vector 𝐀𝐱 in ℝ 𝑚 , so that it defines a function

迄今为止，矩阵一直被当作一个自成一体的数来对待，一个由元素组成的矩形，可以相加、相乘、乘幂，还可以喂给级数；而在书页上这样对待时，它什么也不做；一旦给定一个向量，它才起作用。一个 𝑚 × 𝑛 矩阵 𝐀 接受 ℝ 𝑛 中的任意向量 𝐱，并返回 ℝ 𝑚 中的向量 𝐀𝐱，于是它定义了一个函数

𝐀 ∶ ℝ𝑛 → ℝ𝑚 , 𝐱 ⟼ 𝐀𝐱,

which goes by the same name as the matrix. The digit layer is such a function with a shift added, carrying 784 grey levels to the responses of a hundred neurons, and the rotation 𝑒 𝐉𝜃 is another, carrying the plane to itself. The matrix has changed its part of speech: it

它与矩阵同名。数字层就是这样一个加了平移的函数，把 784 个灰度带到一百个神经元的响应；旋转 𝑒 𝐉𝜃 是另一个，把平面带到自身。矩阵已经改变了它的词性：它

was a noun, a thing to which operations are done, and now it is a verb, an operation done to vectors, and the question to ask of any verb is what it does.

原是个名词，是被施加运算的东西，如今成了动词，是对向量施加的运算，而对任何动词都要问的问题，是它做了什么。

ℝ 𝑛 ℝ 𝑚 𝐀 𝐱 𝐀𝐱

figure 16.1. A 3 × 5 matrix as a function from ℝ 5 to ℝ 3 . Not every function from ℝ 𝑛 to ℝ 𝑚 is a ma trix. Squaring every entry of a vector is a function from ℝ 𝑛 to itself, and so is applying an activation function to every entry, and neither can be writ ten as 𝐀𝐱. What sets the matrices apart is that they respect the two operations that ℝ 𝑛 possesses. Each entry of 𝐀𝐱 is the dot product of a row of 𝐀 with 𝐱, and since the dot product distributes over sums and lets numbers pass through it,

图 16.1. 一个 3 × 5 矩阵作为从 ℝ 5 到 ℝ 3 的函数。并非每个从 ℝ 𝑛 到 ℝ 𝑚 的函数都是矩阵。把向量的每个元素平方是从 ℝ 𝑛 到自身的函数，对每个元素施加激活函数也是，两者都不能写成 𝐀𝐱。矩阵之所以与众不同，是因为它们尊重 ℝ 𝑛 所具有的两种运算。𝐀𝐱 的每个元素都是 𝐀 的一行与 𝐱 的点积，而由于点积对加法有分配律、且允许数从其中穿过，

𝐀(𝐯 + 𝐰) = 𝐀𝐯 + 𝐀𝐰, 𝐀(𝑐 𝐯) = 𝑐 𝐀𝐯,

for all vectors 𝐯 and 𝐰 and every number 𝑐. Adding two inputs and then applying 𝐀 gives the same result as applying 𝐀 to each and adding the outputs, and scaling before acting gives the same result as acting before scaling. Linear transformations. A function 𝑇 ∶ ℝ𝑛 → ℝ𝑚 is linear, or a linear transformation, if 𝑇(𝐯 + 𝐰) = 𝑇(𝐯) + 𝑇(𝐰) and 𝑇(𝑐 𝐯) = 𝑐 𝑇(𝐯)

对所有向量 𝐯、𝐰 和每个数 𝑐 都成立。先加两个输入再施加 𝐀，与分别施加 𝐀 再把输出相加，结果相同；先缩放再作用，与先作用再缩放，结果相同。线性变换。函数 𝑇 ∶ ℝ𝑛 → ℝ𝑚 是线性的，或称线性变换，若 𝑇(𝐯 + 𝐰) = 𝑇(𝐯) + 𝑇(𝐰) 且 𝑇(𝑐 𝐯) = 𝑐 𝑇(𝐯)

105 i · 82


<!-- Page 114 -->
![page 114](images/image-123.png)

chapter 16

for all vectors 𝐯 and 𝐰 in ℝ 𝑛 and every real number 𝑐. Linear transformation is the proper name for the verb a matrix has become, and it is the name used from here on, though many writers shorten it to linear map. Applied over and over, the two rules carry any linear combination through intact:

对所有 𝐯、𝐰 ∈ ℝ 𝑛 和每个实数 𝑐 成立。线性变换是矩阵所变成的那个动词的正式名称，下文一律用这个名称，尽管许多作者把它简写为线性映射。这两条规则反复使用，能把任何线性组合原封不动地带过去：

𝑇(𝑐1 𝐯1 + 𝑐2 𝐯2 + ⋯ + 𝑐𝑘 𝐯𝑘 ) = 𝑐1𝑇(𝐯1 ) + 𝑐2𝑇(𝐯2 ) + ⋯ + 𝑐𝑘𝑇(𝐯𝑘 ).

The input space and the output space share the same two operations, and a linear trans formation honors both, so that whatever recipe assembled an input from other inputs assembles its image from their images. Through the origin. Setting 𝑐 = 0 in the second rule gives 𝑇(𝟎) = 𝑇(0 ⋅ 𝟎) = 0 ⋅ 𝑇(𝟎) = 𝟎: every linear transformation sends the zero vector to the zero vector, and here the purist’s distinction begins to matter. The function 𝑓(𝑥) = 2𝑥 + 1 sends 0 to 1, so it is not linear in this sense, and the failure shows in the other rule as well, since 𝑓(1 + 1) = 5 while 𝑓(1) + 𝑓(1) = 6. Its graph is a line, though not a line through the origin, and the purist calls 𝑓 affine: a linear function, 𝑥 ↦ 2𝑥, followed by a shift by the constant 1. A layer 𝐳 = 𝐖𝐱 + 𝐛 is affine in the same way, the linear transformation 𝐱 ↦ 𝐖𝐱 followed by a shift by 𝐛, and it sends the zero input to 𝐛 rather than to 𝟎. From here on, linear carries the purist’s meaning, and the bias is kept apart.

输入空间与输出空间共享同样的两种运算，而线性变换同时尊重二者，于是无论用什么配方把输入由其他输入装配出来，同一种配方就能把它的像由那些输入的像装配出来。过原点。在第二条规则中取 𝑐 = 0 得 𝑇(𝟎) = 𝑇(0 ⋅ 𝟎) = 0 ⋅ 𝑇(𝟎) = 𝟎：每个线性变换都把零向量送到零向量，严格派的区分在这里开始要紧了。函数 𝑓(𝑥) = 2𝑥 + 1 把 0 送到 1，所以在这个意义上它不是线性的，而且这条失败在另一规则中也显现，因为 𝑓(1 + 1) = 5 而 𝑓(1) + 𝑓(1) = 6。它的图像是一条直线，不过不是过原点的直线，严格派称 𝑓 为仿射：线性函数 𝑥 ↦ 2𝑥 后面接一个常数 1 的平移。层 𝐳 = 𝐖𝐱 + 𝐛 以同样方式是仿射的，即线性变换 𝐱 ↦ 𝐖𝐱 后面接一个 𝐛 的平移，它把零输入送到 𝐛 而非 𝟎。从此以后，“线性”取严格派的含义，偏置则单独另放。

𝐱

1

𝐖 𝐛 = 𝐖𝐱 + 𝐛

figure 16.2. The bias as one more column, weighing one more input, always 1. Keeping it apart costs less than it seems, for if every input is lengthened by one extra coordinate, always equal to 1, and 𝐖 by one extra column, equal to 𝐛, the 𝑚 × (𝑛 + 1) matrix \[𝐖 𝐛\] gives

图 16.2. 偏置作为额外一列，衡量一个额外的输入，它始终为 1。把它单独放开的代价比看起来的小，因为若把每个输入都加长一个恒等于 1 的额外坐标，并把 𝐖 加长一个等于 𝐛 的额外列，则 𝑚 × (𝑛 + 1) 矩阵 \[𝐖 𝐛\] 给出

\[𝐖 𝐛\] ( 𝐱 1 ) = 𝐖𝐱 + 1 ⋅ 𝐛 = 𝐖𝐱 + 𝐛,

by the column reading, and the layer is linear in the lengthened input, with the bias riding along as the weight on an input that never varies. Many diagrams of networks draw it so, as one more neuron in the in put layer, permanently firing 1. The shift has not disappeared; it has been hidden in a coordinate that is never allowed to move. Activation functions are not linear. They fail both rules. For ReLU(𝑥) = max(0, 𝑥),

按列的读法，于是这一层在加长后的输入上是线性的，偏置则作为对一个永不变化的输入的权重搭便车。许多网络图正是这样画的：在输入层中多画一个神经元，永远发放 1。平移并未消失，只是被藏进了一个永不允许变动的坐标里。激活函数不是线性的。两条规则它都不满足。对 ReLU(𝑥) = max(0, 𝑥)，

ReLU(1) + ReLU(−1) = 1 while ReLU(1 + (−1)) = 0,

and ReLU(−1 ⋅ 1) = 0 while −1 ⋅ ReLU(1) = −1. A network therefore alternates two kinds of act: linear transformations followed by shifts, and activation functions applied entry by entry, which are not linear at all; the linear kind, taken by itself, can be understood completely.

且 ReLU(−1 ⋅ 1) = 0 而 −1 ⋅ ReLU(1) = −1。因此网络交替进行两类动作：线性变换后接平移，以及逐元素施加、根本不线性的激活函数；线性那一类单独拿出来，可以被完全理解。

bas ics
基础

106


<!-- Page 115 -->
![page 115](images/image-124.png)
![page 115](images/image-125.png)
![page 115](images/image-126.png)

verb iage

𝐞1 𝐞2

𝐚1 𝐚2 (2, 1)T 2𝐚1 + 𝐚2

figure 16.3. The grid of unit squares (grey) carried to a grid of parallelograms on the two columns. The point (2, 1)T goes to 2𝐚1 + 𝐚2 .

图 16.3. 单位正方形的网格（灰色）被带成以那两列为边的平行四边形网格。点 (2, 1)T 去到 2𝐚1 + 𝐚2 。

𝐞2

𝐀 𝐚2

figure 16.4. Fed 𝐞2 , a matrix returns its second column. The standard basis of ℝ 𝑛 consists of the 𝑛 vectors 𝐞1 , 𝐞2 , … , 𝐞𝑛 , where 𝐞𝑗 has a 1 in position 𝑗 and 0 in every other position. In the plane these are 𝐞1 = (1, 0)T and 𝐞2 = (0, 1)T . Every vector is a linear combination of them, with its own entries as the coefficients:

图 16.4. 喂给 𝐞2 ，矩阵返回它的第二列。ℝ 𝑛 的标准基由 𝑛 个向量 𝐞1 , 𝐞2 , … , 𝐞𝑛 组成，其中 𝐞𝑗 在第 𝑗 位为 1，其余各位为 0。在平面中它们就是 𝐞1 = (1, 0)T 和 𝐞2 = (0, 1)T 。每个向量都是它们的线性组合，以自身的分量为系数：

𝐱 = 𝑥1 𝐞1 + 𝑥2 𝐞2 + ⋯ + 𝑥𝑛 𝐞𝑛 . A linear transformation 𝑇 respects linear combinations, and so

𝐱 = 𝑥1 𝐞1 + 𝑥2 𝐞2 + ⋯ + 𝑥𝑛 𝐞𝑛 。线性变换 𝑇 尊重线性组合，因此

𝑇(𝐱) = 𝑥1𝑇(𝐞1 ) + 𝑥2𝑇(𝐞2 ) + ⋯ + 𝑥𝑛𝑇(𝐞𝑛 ).

The right side calls for nothing beyond the entries of 𝐱 and the 𝑛 vectors 𝑇(𝐞1 ), … , 𝑇(𝐞𝑛 ). A linear transformation has infinitely many inputs, and yet it is decided entirely by its values on 𝑛 of them: once it is known where the standard basis goes, the image of every other vector follows by arithmetic, and no freedom remains anywhere. Set to work as columns, those 𝑛 vectors make the 𝑚 × 𝑛 matrix 𝐀 whose column 𝑗 is 𝑇(𝐞𝑗 ), and by the column reading 𝐀𝐱 is 𝑥1 times the first column plus 𝑥2 times the second, and so on, which is 𝑥1𝑇(𝐞1 ) + ⋯ + 𝑥𝑛𝑇(𝐞𝑛 ), which is 𝑇(𝐱).

右边所要求的，不过是 𝐱 的分量和那 𝑛 个向量 𝑇(𝐞1 ), … , 𝑇(𝐞𝑛 ) 而已。一个线性变换有无穷多个输入，却完全由其中 𝑛 个上的取值决定：一旦知道标准基去往何处，其他每个向量的像都由算术得出，处处再无自由余地。把那 𝑛 个向量当作列来使用，它们构成 𝑚 × 𝑛 矩阵 𝐀，其第 𝑗 列是 𝑇(𝐞𝑗 )；按列的读法，𝐀𝐱 是 𝐀 的第一列的 𝑥1 倍加第二列的 𝑥2 倍，如此等等，即 𝑥1𝑇(𝐞1 ) + ⋯ + 𝑥𝑛𝑇(𝐞𝑛 )，也就是 𝑇(𝐱)。

The master fact. Every linear transformation 𝑇 ∶ ℝ𝑛 → ℝ𝑚 is multiplication by a matrix, namely 𝑇(𝐱) = 𝐀𝐱, 𝐀 = \[𝑇(𝐞1 ) 𝑇(𝐞2 ) ⋯ 𝑇(𝐞𝑛 )\]

根本事实。每个线性变换 𝑇 ∶ ℝ𝑛 → ℝ𝑚 都是乘以一个矩阵，即 𝑇(𝐱) = 𝐀𝐱，𝐀 = \[𝑇(𝐞1 ) 𝑇(𝐞2 ) ⋯ 𝑇(𝐞𝑛 )\]

and there is only one such matrix, since column 𝑗 of any matrix that does the job must be 𝐀𝐞𝑗 = 𝑇(𝐞𝑗 ). Conversely, every matrix defines a linear transformation, and so linear transformations from ℝ 𝑛 to ℝ 𝑚 and 𝑚 × 𝑛 matrices are the same objects, seen once as actions and once as arrays. In the plane the master fact can be watched. A line consists of the points 𝐩 + 𝑡 𝐝, a starting point 𝐩 and a direction 𝐝, with 𝑡 ranging over the real numbers, and a linear

而且这样的矩阵只有一个，因为任何能胜任的矩阵的第 𝑗 列必为 𝐀𝐞𝑗 = 𝑇(𝐞𝑗 )。反之，每个矩阵都定义一个线性变换，于是从 ℝ 𝑛 到 ℝ 𝑚 的线性变换与 𝑚 × 𝑛 矩阵是同一批对象，一次看作作用，一次看作阵列。在平面中这个根本事实可以当场观看。一条直线由诸点 𝐩 + 𝑡 𝐝 构成，𝐩 是起点，𝐝 是方向，𝑡 取遍实数，而一个线性

107


<!-- Page 116 -->
![page 116](images/image-127.png)
![page 116](images/image-128.png)
![page 116](images/image-132.png)

chapter 16

identity \[ 1 0 0 1 \] scaling \[ 3/2 0 0 1/2 \] rotation \[ √3/2 −1/2 1/2 √3/2 \]

shear \[ 1 3/4 0 1 \] reflection \[ 0 1 1 0 \] projection \[ 1 0 0 0 \]

figure 16.5. The gallery: the unit square and its winking face (grey, dashed), their images, and the two columns (arrows).

图 16.5. 画廊：单位正方形及其眨眼的表情（灰色虚线）、它们的像，以及那两列（箭头）。

transformation sends these to the points 𝑇(𝐩) + 𝑡 𝑇(𝐝), which form a line again, or shrink to the single point 𝑇(𝐩)if 𝑇(𝐝) = 𝟎. Parallel lines share a direction, and so do their images, and evenly spaced points 𝐩, 𝐩 + 𝐝, 𝐩 + 2𝐝, … go to evenly spaced points. A plane ruled into unit squares is carried over whole: lines stay lines, parallels stay parallel, the spacing stays even, the origin stays put, and the grid of squares lands as a grid of identical parallelograms, each a copy of the one built on the two columns (flat, if those columns lie along one line), so that two arrows fix the whole picture. To see what a matrix does, read its columns. The master fact also explains, after the event, the definition of the matrix product. The composition of two linear transformations is linear, since each stage respects sums and multiples and so the two together do, and by the master fact it has a matrix. Where does the composite 𝐱 ↦ 𝐀(𝐁𝐱) send 𝐞𝑗 ? To 𝐀 applied to 𝐁𝐞𝑗 , which is 𝐀 applied to column 𝑗 of 𝐁, and that is column 𝑗 of 𝐀𝐁, by the definition of the product. The matrix of the composition, 𝐁 first and then 𝐀, is the product 𝐀𝐁, as its columns attest one basis vector at a time.

变换把这些送到点 𝑇(𝐩) + 𝑡 𝑇(𝐝)，它们又构成一条直线，或者在 𝑇(𝐝) = 𝟎 时缩成单独一点 𝑇(𝐩)。平行线共享一个方向，它们的像也共享一个方向，等距的点 𝐩, 𝐩 + 𝐝, 𝐩 + 2𝐝, … 去到等距的点。一个被单位正方形划分的平面被整体带过去：直线仍是直线，平行仍是平行，间距仍均匀，原点原地不动，正方形网格落成一张全等平行四边形的网格，每一个都是那两列所搭成之物的副本（若两列共线，则退化为扁平），于是两支箭头就定住了整幅图。要看一个矩阵做了什么，读它的各列。这个根本事实也事后解释了矩阵乘积的定义。两个线性变换的复合仍是线性的，因为每一阶段都尊重加法与数乘，合起来亦如此，而按根本事实它有一个矩阵。复合 𝐱 ↦ 𝐀(𝐁𝐱) 把 𝐞𝑗 送到哪里？送到 𝐀 作用于 𝐁𝐞𝑗 ，也就是 𝐀 作用于 𝐁 的第 𝑗 列，而按乘积定义这正是 𝐀𝐁 的第 𝑗 列。这个复合（先 𝐁 后 𝐀）的矩阵就是乘积 𝐀𝐁，其各列一次一个基向量地为此作证。

a gallery
画廊

With the columns as a guide, a 2 × 2 matrix can be identified at a glance: once the images of 𝐞1 and 𝐞2 are drawn and the parallelogram completed, the action is on the page. A few kinds recur so often that they deserve portraits, collected in Figure 16.5, where the unit square carries a winking face, so that turning and flipping can be told apart. Scalings. A diagonal matrix with diagonal entries 𝜆1 and 𝜆2 has columns (𝜆1 , 0)T and (0, 𝜆2 ) T . It stretches the horizontal axis by the factor 𝜆1 and the vertical axis by 𝜆2 , turning

以各列为向导，一个 2 × 2 矩阵可以一眼认出：一旦画出 𝐞1 和 𝐞2 的像并补全平行四边形，其作用便跃然纸上。有几种类型反复出现，值得为它们画像，收集在图 16.5 中；那里单位正方形带着一张眨眼的表情，以便区分旋转与翻转。缩放。对角元素为 𝜆1 和 𝜆2 的对角矩阵，其列为 (𝜆1 , 0)T 和 (0, 𝜆2 ) T 。它把水平轴拉伸 𝜆1 倍、垂直轴拉伸 𝜆2 倍，把

108


<!-- Page 117 -->

verb iage

the unit square into a rectangle with sides |𝜆1 | and |𝜆2 |, and a negative factor reverses its axis as well as stretching it. When 𝜆1 = 𝜆2 = 𝑐 the matrix is 𝑐𝐈, which stretches every vector by the same factor 𝑐. This is the only act available to an ordinary number: set to work on vectors, the number 𝑐 can lengthen them, shorten them, or reverse them, and nothing more; every other portrait in the gallery shows something no real number can do. Rotations. The matrix 𝐑𝜃 = 𝑒 𝐉𝜃 = \[ cos 𝜃 − sin 𝜃 sin 𝜃 cos 𝜃 \]

单位正方形变成边长为 |𝜆1 | 和 |𝜆2 | 的矩形，负因子在拉伸的同时还反转其轴。当 𝜆1 = 𝜆2 = 𝑐 时矩阵为 𝑐𝐈，它把每个向量都按同一因子 𝑐 拉伸。这是普通数唯一能做的动作：数 𝑐 作用在向量上，只能使它们变长、变短或反向，别无其他；画廊中其他每一幅画像展示的都不是实数所能做的事。旋转。矩阵 𝐑𝜃 = 𝑒 𝐉𝜃 = \[ cos 𝜃 − sin 𝜃 sin 𝜃 cos 𝜃 \]

has columns (cos 𝜃, sin 𝜃)T and (− sin 𝜃, cos 𝜃)T , the vectors 𝐞1 and 𝐞2 turned counter clockwise by 𝜃. It took an infinite series to find this matrix, and its columns identify it at a glance. At 𝜃 = 𝜋/2 it is 𝐉, the quarter turn. A rotation changes where the square sits and nothing else about it, since lengths, angles, and area all survive. Shears. The matrix 𝐒𝑐 = \[ 1 𝑐 0 1 \]

的列为 (cos 𝜃, sin 𝜃)T 和 (− sin 𝜃, cos 𝜃)T ，即 𝐞1 和 𝐞2 逆时针转过 𝜃 所得。找到这个矩阵费了一个无穷级数，而它的各列让人一眼认出它。当 𝜃 = 𝜋/2 时它是 𝐉，即四分之一转。旋转只改变正方形的位置，别的一点也不变，因为长度、角度和面积都保留下来。剪切。矩阵 𝐒𝑐 = \[ 1 𝑐 0 1 \]

has columns (1, 0)T and (𝑐, 1)T . It sends (𝑥, 𝑦)T to (𝑥 + 𝑐𝑦, 𝑦)T , holding the horizontal axis fixed and sliding every horizontal line along itself by 𝑐 times its height, as a deck of cards slides when its bottom card is held and its top card pushed. The square becomes a parallelogram with the same base and the same height, and therefore the same area, though its angles are right angles no longer. It has been met already, as 𝑒 𝑐𝚴, the exponential of a matrix that cannot be undone. Reflections. The matrix with columns 𝐞2 and 𝐞1 , \[ 0 1 1 0 \],

的列为 (1, 0)T 和 (𝑐, 1)T 。它把 (𝑥, 𝑦)T 送到 (𝑥 + 𝑐𝑦, 𝑦)T ，固定水平轴，并把每条水平线沿自身滑动其高度乘以 𝑐 的距离，正如按住底牌、推动顶牌时一摞牌发生的滑动。正方形变成底和高都相同的平行四边形，因而面积相同，只是它的角不再是直角了。它已经见过面了，就是 𝑒 𝑐𝚴，即一个不可撤销矩阵的指数。反射。以 𝐞2 和 𝐞1 为列的矩阵 \[ 0 1 1 0 \]，

exchanges the two coordinates, sending (𝑥, 𝑦)T to (𝑦, 𝑥)T . Each point on the diagonal line 𝑦 = 𝑥 stays where it is, and each point off that line goes to the point directly across it at the same distance: this is reflection across the diagonal. The vector 𝐞2 is a counterclockwise quarter turn from 𝐞1 , and under any rotation the image of 𝐞2 stays a counterclockwise quarter turn from the image of 𝐞1 ; the reflection, sending 𝐞1 to 𝐞2 and 𝐞2 to 𝐞1 , leaves the image of 𝐞2 a clockwise quarter turn from the image of 𝐞1 , which no rotation can do. A reflection reverses the sense of turning, which is why a left hand drawn on the plane reflects to a right, and why the face in the gallery comes out winking with the other eye. Reflecting twice restores every point, so this matrix squares to 𝐈.

交换两个坐标，把 (𝑥, 𝑦)T 送到 (𝑦, 𝑥)T 。对角线 𝑦 = 𝑥 上的每一点原地不动，而不在该线上的每一点都去到正对面等距的点：这就是沿对角线反射。向量 𝐞2 相对 𝐞1 是逆时针四分之一转，而在任何旋转下 𝐞2 的像相对 𝐞1 的像仍是逆时针四分之一转；这个反射把 𝐞1 送到 𝐞2、把 𝐞2 送到 𝐞1 ，使得 𝐞2 的像相对 𝐞1 的像成了顺时针四分之一转，这是任何旋转都做不到的。反射颠倒了转动的方向，这就是为什么画在平面上的左手反射后成了右手，也是为什么画廊中那张脸最后用另一只眼睛眨眼。反射两次使每一点复原，所以这个矩阵的平方是 𝐈。

Projections. The matrix

投影。矩阵

𝐏 = \[ 1 0 0 0 \]

has columns 𝐞1 and 𝟎. It sends (𝑥, 𝑦)T to (𝑥, 0)T , dropping each point straight onto the horizontal axis, as a sun directly overhead drops the shadow of a pole onto level ground.

的列为 𝐞1 和 𝟎。它把 (𝑥, 𝑦)T 送到 (𝑥, 0)T ，把每个点径直落到水平轴上，正如正上方的太阳把一根竿的影子投到平地上。

109


<!-- Page 118 -->

chapter 16

The square is flattened to a segment, and every vertical line is crushed to a single point. The columns show why: whatever the input, the output is a blend of 𝐞1 and 𝟎, and such blends fill the horizontal axis and nothing more. Applying 𝐏 a second time changes nothing, 𝐏 2 = 𝐏, since a point already on the axis stays where it is; the shadow of a shadow is the shadow itself. A matrix with this property is a projection. The nilpotent 𝐍 is a crusher of a harsher kind, flattening the plane onto the same axis and then, at its second application, crushing that axis to the origin. Beyond the square. Rectangular matrices act too, between spaces of different sizes. The 2 × 3 matrix \[ 1 0 0 0 1 0 \]

正方形被压平为一条线段，每条竖线被压成单独一点。各列说明了原因：无论输入是什么，输出都是 𝐞1 与 𝟎 的混合，而这种混合只填满水平轴，别无其他。再次施加 𝐏 毫无变化，𝐏 2 = 𝐏，因为已在轴上的点原地不动；影子的影子就是影子本身。具有这种性质的矩阵称为投影。幂零矩阵 𝐍 是更凶狠的压碎者：先把平面压平到同一条轴上，再在第二次施加时把那条轴压到原点。方阵之外。矩形矩阵同样起作用，只不过是在大小不同的空间之间。那个 2 × 3 矩阵 \[ 1 0 0 0 1 0 \]

sends(𝑥, 𝑦, 𝑧)T to (𝑥, 𝑦)T , forgetting height and carrying each point of space to its shadow on the floor under the same overhead sun. A 3 × 2 matrix carries the plane into space, and unless its two columns lie along one line their blends fill a plane through the origin, which is the whole of what the matrix can produce. The digit layer, read as the linear transformation 𝐱 ↦ 𝐖𝐱, carries ℝ 784 into ℝ 100, and it cannot avoid sending many different images to the same hundred numbers.

把 (𝑥, 𝑦, 𝑧)T 送到 (𝑥, 𝑦)T ，忘掉高度，把空间中的每一点带到同一头顶太阳下地面上的影子。3 × 2 矩阵把平面带进空间，除非它的两列共线，否则它们的混合会填满一个过原点的平面，这就是该矩阵所能产生的全部。数字层若读作线性变换 𝐱 ↦ 𝐖𝐱，则把 ℝ 784 带进 ℝ 100，它无法避免把许多不同的图像送到同一百个数上。

u-turn
掉头

Most of the gallery can be undone. A scaling by 𝜆1 and 𝜆2 is undone by the scaling by 1/𝜆1 and 1/𝜆2 , provided neither factor is zero. The rotation 𝐑𝜃 is undone by 𝐑−𝜃, since 𝐉𝜃 and −𝐉𝜃 commute and the exponent law for commuting matrices gives 𝑒 −𝐉𝜃 𝑒 𝐉𝜃 = 𝑒 𝚭 = 𝐈. The shear 𝐒𝑐 is undone by 𝐒−𝑐, which slides each line back to where it began:

画廊中大多数动作都可以撤销。只要两个因子都不为零，按 𝜆1 和 𝜆2 的缩放可由按 1/𝜆1 和 1/𝜆2 的缩放撤销。旋转 𝐑𝜃 由 𝐑−𝜃 撤销，因为 𝐉𝜃 与 −𝐉𝜃 可交换，且可交换矩阵的指数律给出 𝑒 −𝐉𝜃 𝑒 𝐉𝜃 = 𝑒 𝚭 = 𝐈。剪切 𝐒𝑐 由 𝐒−𝑐 撤销，它把每条线滑回原处：

\[ 1 −𝑐 0 1 \] \[ 1 𝑐 0 1 \] = \[ 1 𝑐 − 𝑐 0 1 \] = 𝐈,

and the product in the other order is 𝐈 as well. The reflection undoes itself, while the projection cannot be undone at all, for the reason found for 𝐍: 𝐏 sends (0, 0)T and (0, 1)T to the same point, and nothing can send one output back to two different inputs. Inverses. A square matrix 𝐀 is invertible if there is a matrix 𝐁 with

而按另一顺序相乘也得到 𝐈。反射撤销自身，而投影根本无法撤销，理由与 𝐍 相同：𝐏 把 (0, 0)T 和 (0, 1)T 送到同一点，没有什么能把一个输出送回两个不同的输入。逆。方阵 𝐀 是可逆的，若存在矩阵 𝐁 使得

𝐁𝐀 = 𝐈 and 𝐀𝐁 = 𝐈.

Such a 𝐁 is an inverse of 𝐀. A square matrix with no inverse is singular. Both equations are demanded because matrices do not commute: 𝐁𝐀 = 𝐈 says that 𝐁 undoes 𝐀, and 𝐀𝐁 = 𝐈 says that 𝐀 undoes 𝐁. The notation 𝐀 −1 has been used for the inverse as though there could be only one, and the definite article has to be earned. Suppose that 𝐁 and 𝐂 are both inverses of 𝐀. Then

这样的 𝐁 是 𝐀 的一个逆。没有逆的方阵称为奇异的。要求两个等式，是因为矩阵不可交换：𝐁𝐀 = 𝐈 表示 𝐁 撤销 𝐀，𝐀𝐁 = 𝐈 表示 𝐀 撤销 𝐁。记号 𝐀 −1 一直被用来表示逆，仿佛只能有一个，而定冠词的资格必须挣得。设 𝐁 和 𝐂 都是 𝐀 的逆。于是

𝐁 = 𝐁𝐈 = 𝐁(𝐀𝐂) = (𝐁𝐀)𝐂 = 𝐈𝐂 = 𝐂.

110


<!-- Page 119 -->
![page 119](images/image-133.png)

verb iage

Each step uses one fact: 𝐈 changes nothing, 𝐀𝐂 = 𝐈, multiplication is associative, 𝐁𝐀 = 𝐈, and 𝐈 changes nothing again. The inverse, when it exists, is unique, and the notation 𝐀 −1 is honest. The argument used less than it was given, since 𝐁 was needed only to undo 𝐀 from the left and 𝐂 only from the right, so that a matrix with a way back on each side has the same way back on both.

每一步用一个事实：𝐈 不改变任何东西，𝐀𝐂 = 𝐈，乘法结合律，𝐁𝐀 = 𝐈，以及 𝐈 再次不改变任何东西。逆若存在就是唯一的，记号 𝐀 −1 是名副其实的。这个论证所用的比给定的少，因为 𝐁 只需从左边撤销 𝐀，𝐂 只需从右边，于是两侧各有退路的矩阵，其左右退路是同一条。

unbend ing
展平

Some of the gallery moves shapes without distorting them. A rotation carries the unit square to a unit square, and so does a reflection, while a scaling changes lengths and a shear changes angles: the square’s angle at the origin, a right angle before the shear, is one no longer after it, since its sides now run along 𝐞1 and (𝑐, 1)T , whose dot product is 𝑐. Which matrices preserve every length and every angle? Both are recorded by the dot product. The length of 𝐯 is ‖𝐯‖ = √𝐯 ⋅ 𝐯, and the angle 𝜃 between 𝐯 and 𝐰 satisfies cos 𝜃 = 𝐯 ⋅ 𝐰 / ‖𝐯‖ ‖𝐰‖. A matrix that preserves every dot product therefore preserves every length and every angle. Preserving lengths alone is in fact enough, since expanding (𝐯 + 𝐰) ⋅ (𝐯 + 𝐰) shows that

画廊中有些变换移动形状却不使其变形。旋转把单位正方形带成单位正方形，反射亦然，而缩放改变长度、剪切改变角度：正方形在原点处的角，在剪切前是直角，剪切后不再是了，因为它的两边现在沿着 𝐞1 和 (𝑐, 1)T ，其点积为 𝑐。哪些矩阵保持每一个长度和每一个角度？两者都由点积记录。𝐯 的长度是 ‖𝐯‖ = √𝐯 ⋅ 𝐯，而 𝐯 与 𝐰 之间的角 𝜃 满足 cos 𝜃 = 𝐯 ⋅ 𝐰 / ‖𝐯‖ ‖𝐰‖。因此保持每个点积的矩阵，就保持每个长度和每个角度。事实上只要保持长度就足够了，因为展开 (𝐯 + 𝐰) ⋅ (𝐯 + 𝐰) 可得

𝐯 ⋅ 𝐰 = 1 2 (‖𝐯 + 𝐰‖2 − ‖𝐯‖2 − ‖𝐰‖2 ),

an expression built from lengths alone, so that a matrix preserving all lengths preserves all dot products too. The question needs one condition, and the dot product supplies it.

一个只由长度构成的表达式，所以保持所有长度的矩阵也保持所有点积。这个问题只需要一个条件，而点积提供了它。

Orthogonal matrices. An 𝑛 × 𝑛 matrix 𝐐 is orthogonal if

正交矩阵。𝑛 × 𝑛 矩阵 𝐐 是正交的，若

(𝐐𝐯) ⋅ (𝐐𝐰) = 𝐯 ⋅ 𝐰

for all vectors 𝐯 and 𝐰 in ℝ 𝑛 . The definition makes a demand of every pair of vectors, infinitely many demands in all, and the master fact suggests testing it on the standard basis alone. The basis vectors are unit vectors, mutually perpendicular: 𝐞𝑖 ⋅ 𝐞𝑗 is 1 when 𝑖 = 𝑗 and 0 when 𝑖 ≠ 𝑗. The columns of 𝐐, written 𝐪1 , … , 𝐪𝑛 , are the images 𝐐𝐞1 , … , 𝐐𝐞𝑛 . The test by columns. A square matrix 𝐐 is orthogonal exactly when its columns are unit vectors, mutually perpendicular:

对所有 𝐯、𝐰 ∈ ℝ 𝑛 成立。这个定义对每一对向量都提出要求，总共无穷多条，而根本事实提示我们只需在标准基上检验即可。基向量是单位向量，彼此垂直：当 𝑖 = 𝑗 时 𝐞𝑖 ⋅ 𝐞𝑗 为 1，当 𝑖 ≠ 𝑗 时为 0。𝐐 的各列记作 𝐪1 , … , 𝐪𝑛 ，就是像 𝐐𝐞1 , … , 𝐐𝐞𝑛 。按列检验。方阵 𝐐 是正交的，当且仅当它的各列是彼此垂直的单位向量：

𝐪𝑖 ⋅ 𝐪𝑗 = { 1 if 𝑖 = 𝑗, 0 if 𝑖 ≠ 𝑗.

One direction is immediate, since an orthogonal 𝐐 gives 𝐪𝑖 ⋅𝐪𝑗 = (𝐐𝐞𝑖 )⋅(𝐐𝐞𝑗 ) = 𝐞𝑖 ⋅𝐞𝑗 . For the other, if the columns pass the test, then expanding 𝐐𝐯 = ∑𝑖 𝑣𝑖 𝐪𝑖 and 𝐐𝐰 = ∑𝑗 𝑤𝑗 𝐪𝑗 by columns gives

一个方向是显然的，因为正交的 𝐐 给出 𝐪𝑖 ⋅𝐪𝑗 = (𝐐𝐞𝑖 )⋅(𝐐𝐞𝑗 ) = 𝐞𝑖 ⋅𝐞𝑗 。反过来，若各列通过该检验，则按列展开 𝐐𝐯 = ∑𝑖 𝑣𝑖 𝐪𝑖 和 𝐐𝐰 = ∑𝑗 𝑤𝑗 𝐪𝑗 得

(𝐐𝐯) ⋅ (𝐐𝐰) = ∑ 𝑖 ∑ 𝑗 𝑣𝑖 𝑤𝑗 (𝐪𝑖 ⋅ 𝐪𝑗 ) = ∑ 𝑖 𝑣𝑖 𝑤𝑖 = 𝐯 ⋅ 𝐰,

111


<!-- Page 120 -->
![page 120](images/image-134.png)
![page 120](images/image-135.png)

chapter 16

since every term with 𝑖 ≠ 𝑗 vanishes and every term with 𝑖 = 𝑗 carries the factor 1. Infinitely many demands have shrunk to a finite list, checked by eye. The rotation 𝐑𝜃 passes: each column has length 1, because cos 2 𝜃 + sin2 𝜃 = 1, and the dot product of the two columns is − cos 𝜃 sin 𝜃 + sin 𝜃 cos 𝜃 = 0. The reflection of the gallery passes, its columns being 𝐞2 and 𝐞1 , and so does every matrix whose columns are the standard basis vectors in some new order, which shuffles the entries of each vector it acts on. Scalings fail unless every factor is ±1, and shears fail unless 𝑐 = 0. 1

因为每项 𝑖 ≠ 𝑗 都消失，而每项 𝑖 = 𝑗 都带有因子 1。无穷多条要求缩成了一个有限清单，一眼即可核对。旋转 𝐑𝜃 通过：每列长度为 1，因为 cos 2 𝜃 + sin2 𝜃 = 1，两列的点积为 − cos 𝜃 sin 𝜃 + sin 𝜃 cos 𝜃 = 0。画廊中的反射也通过，其各列为 𝐞2 和 𝐞1 ；任何以某种新顺序把标准基向量作为各列的矩阵同样通过，它会重新洗牌它所作用之向量的各个分量。缩放除非每个因子都是 ±1 否则不通过，剪切除非 𝑐 = 0 否则不通过。1

𝐐

𝐐 T 𝐈

figure 16.6. Row 2 of 𝐐 T and column 2 of 𝐐 give entry (2, 2) of 𝐐 T𝐐 = 𝚰, namely 𝐪2 ⋅ 𝐪2 = 1. Off the diagonal, 0. The inverse, for free. Row 𝑖 of 𝐐 T is column 𝑖 of 𝐐, so the entry in row 𝑖 and column 𝑗 of 𝐐 T𝐐 is 𝐪𝑖 ⋅ 𝐪𝑗 , and the test by columns says precisely that

图 16.6. 𝐐 T 的第 2 行与 𝐐 的第 2 列给出 𝐐 T𝐐 = 𝚰 的第 (2, 2) 个元素，即 𝐪2 ⋅ 𝐪2 = 1。非对角处为 0。逆，白送。𝐐 T 的第 𝑖 行是 𝐐 的第 𝑖 列，所以 𝐐 T𝐐 的第 𝑖 行第 𝑗 列元素是 𝐪𝑖 ⋅ 𝐪𝑗 ，而按列检验说的正是

𝐐 T𝐐 = 𝐈.

The transpose undoes 𝐐 from the left, and it undoes 𝐐 from the right as well, though showing this needs one fact about ℝ 𝑛 , which is proved once dimension is given an exact meaning: ℝ 𝑛 has room for at most 𝑛 unit vectors that are mutually perpendicular. Any vector 𝐯 leaves a remainder

转置从左边撤销 𝐐，也从右边撤销 𝐐，不过要证明后者需要用一条关于 ℝ 𝑛 的事实，这条事实要等维数获得精确含义后才证明：ℝ 𝑛 最多容纳 𝑛 个彼此垂直的单位向量。任意向量 𝐯 都会留下一个余量

𝐫 = 𝐯 − (𝐪1 ⋅ 𝐯) 𝐪1 − (𝐪2 ⋅ 𝐯) 𝐪2 − ⋯ − (𝐪𝑛 ⋅ 𝐯) 𝐪𝑛 ,

whose dot product with each column 𝐪𝑗 is 𝐪𝑗 ⋅ 𝐯 − 𝐪𝑗 ⋅ 𝐯 = 0, since only the term with 𝑖 = 𝑗 survives the perpendicularity. If 𝐫 were not zero, then 𝐫/‖𝐫‖ would be an (𝑛 + 1)-st unit vector perpendicular to all the others, which the fact forbids, and so 𝐫 = 𝟎 and

它与每一列 𝐪𝑗 的点积为 𝐪𝑗 ⋅ 𝐯 − 𝐪𝑗 ⋅ 𝐯 = 0，因为由于垂直性，只有 𝑖 = 𝑗 的那一项存活。若 𝐫 不为零，则 𝐫/‖𝐫‖ 就是第 (𝑛 + 1) 个与其余所有向量垂直的单位向量，而那条事实禁止此事，所以 𝐫 = 𝟎，且

𝐯 = (𝐪1 ⋅ 𝐯) 𝐪1 + (𝐪2 ⋅ 𝐯) 𝐪2 + ⋯ + (𝐪𝑛 ⋅ 𝐯) 𝐪𝑛

for every 𝐯. The right side is 𝐐 applied to the vector of dot products (𝐪1 ⋅ 𝐯, … , 𝐪𝑛 ⋅ 𝐯)T , which is 𝐐 T 𝐯. Thus 𝐐𝐐T 𝐯 = 𝐯 for every 𝐯, and a matrix that leaves every vector where it is must be 𝐈, column by column. Both equations hold, and

对每个 𝐯 成立。右边是 𝐐 作用于那个点积向量 (𝐪1 ⋅ 𝐯, … , 𝐪𝑛 ⋅ 𝐯)T ，而它就是 𝐐 T 𝐯。于是对每个 𝐯 有 𝐐𝐐T 𝐯 = 𝐯，而一个让每个向量原地不动的矩阵，逐列看必为 𝐈。两个等式都成立，且

𝐐 −1 = 𝐐T

For a general matrix, finding the inverse, when there is one, is real labor, while for an orthogonal matrix it costs nothing: turn the array over, rows into columns, and the inverse is in hand. The formula for 𝐯 says more than was asked of it. The columns of an orthogonal matrix form a frame of perpendicular unit vectors, as serviceable as the standard basis for locating any point in ℝ 𝑛 , and in such a frame the coordinates of a vector are found by dot products alone, one measurement against each vector, with no equations to solve.

对一般矩阵，求逆（当逆存在时）是真正的苦功，而对正交矩阵却不费吹灰之力：把阵列翻过来，行变成列，逆就到手了。关于 𝐯 的公式所说的比被问到的更多。正交矩阵的各列构成一副由垂直单位向量组成的标架，用来定位 ℝ 𝑛 中任意一点时和标准基一样好用；在这样的标架中，一个向量的坐标只需用点积即可求出，对每个向量作一次测量，无需解方程。

1The name orthogonal matrix is slightly unjust, since the columns must be unit vectors as well as perpen dicular, and orthonormal matrix would be more descriptive; the shorter name has stuck.

1“正交矩阵”这个名字略欠公道，因为各列不仅必须垂直，还必须是单位向量，“标准正交矩阵”会更贴切；较短的名字却沿用下来了。

112


<!-- Page 121 -->
![page 121](images/image-136.png)
![page 121](images/image-137.png)
![page 121](images/image-138.png)

verb iage

The subtraction that produced 𝐫 works for any list of perpendicular unit vectors, however short: a vector stripped of its components along the list leaves a remainder perpendicular to every member of it, and the remainder, divided by its length and appended, lengthens the list by one, provided the vector was not already a combination of the list, for then nothing remains; this is the completion step. Orthogonal matrices are exactly the linear transformations that move ℝ 𝑛 rigidly. An orthogonal matrix is undone with a flip.

产生 𝐫 的那种减法对任何一列垂直单位向量都有效，无论这列多短：一个向量被剥去沿该列各方向的分量后，留下一个与该列每个成员都垂直的余量；若该向量原本不是该列的组合，则把这个余量除以自身长度再添进去，就把列加长一个；若原本就是组合，则什么也不剩；这就是补全步骤。正交矩阵正是那些刚性移动 ℝ 𝑛 的线性变换。正交矩阵用一次翻转即可撤销。

juggl ing
旋转杂技

𝑖 𝑖

𝑗 𝑗

figure 16.7. A turn of one coordinate plane in ℝ 5 : the identity, with cosines and sines where rows and columns 𝑖 and 𝑗 cross. In the plane every rotation is some 𝐑𝜃 ; in space a rotation turns about an axis. About the vertical axis, along 𝐞3 , the matrix \[ cos 𝜃 − sin 𝜃 0 sin 𝜃 cos 𝜃 0 0 0 1 \]

图 16.7. ℝ 5 中一个坐标平面的转动：单位矩阵，在第 𝑖、𝑗 行与第 𝑖、𝑗 列交叉处填入余弦和正弦。在平面中每个旋转都是某个 𝐑𝜃 ；在空间中旋转是绕一根轴转动。绕沿 𝐞3 的竖直轴，矩阵 \[ cos 𝜃 − sin 𝜃 0 sin 𝜃 cos 𝜃 0 0 0 1 \]

turns the horizontal plane, the plane of 𝐞1 and 𝐞2 , by the angle 𝜃, and holds 𝐞3 still. Its columns pass the test by inspection. The same block can be set into any two coordinates of any ℝ 𝑛 : with cos 𝜃, − sin 𝜃, sin 𝜃, cos 𝜃 written where rows 𝑖and 𝑗 cross columns 𝑖and 𝑗, and every other entry left as it is in 𝐈, the result turns the plane of 𝐞𝑖 and 𝐞𝑗 by 𝜃 while fixing every other basis vector. Several such blocks can be set side by side, each turning its own pair of coordinates by its own angle, up to one block for every two dimensions, and the result is orthogonal as well: rotating a space of a thousand dimensions needs nothing new.

把水平面，即 𝐞1 和 𝐞2 所在的平面，转过角度 𝜃，而让 𝐞3 保持不动。它的各列一眼即可通过检验。同样的方块可以嵌入任意 ℝ 𝑛 的任意两个坐标之中：把 cos 𝜃、− sin 𝜃、sin 𝜃、cos 𝜃 写在第 𝑖、𝑗 行与第 𝑖、𝑗 列交叉之处，其余元素保持 𝐈 中的原样，结果就把 𝐞𝑖 和 𝐞𝑗 所在的平面转过 𝜃，同时固定其他每个基向量。若干个这样的方块可以并排放置，各自按自己的角度转动自己那一对坐标，最多每两维一个方块，结果仍是正交的：旋转一个千维空间并不需要任何新东西。

dog puppy kitten cat dog kitten puppy cat 𝐐

figure 16.8. Words in a cartoon plane, before and after an orthogonal 𝐐: new coordinates, and the same lengths, angles and arrows. Word vectors dwell in spaces of sev eral hundred dimensions, and when one orthogonal matrix 𝐐 is applied to every one of them, every coordi nate of every word changes, and yet every length, every dot product, and every cosine similarity is exactly what it was; because 𝐐 is linear, the arithmetic of analogies survives too, writing each word for its vector:

图 16.8. 卡通平面中的词，在某个正交 𝐐 作用前后：坐标变了，而长度、角度和箭头依旧。词向量栖息在几百维的空间中，当把同一个正交矩阵 𝐐 施加到每一个词向量上时，每个词的每个坐标都变了，然而每个长度、每个点积、每个余弦相似度都分毫不差；因为 𝐐 是线性的，类比的算术也照样成立，用每个词代表它的向量来写就是：

𝐐(dog) − 𝐐(puppy) + 𝐐(kitten) = 𝐐(dog − puppy + kitten),

which stands as near to 𝐐(cat) as before. A network reading the rotated vectors, with its first weight matrix 𝐖 replaced by 𝐖𝐐T , computes what it computed before, since (𝐖𝐐T )(𝐐𝐱) = 𝐖(𝐐T𝐐)𝐱 = 𝐖𝐱. Nothing a network computes from word vectors depends on their coordinates as such; only the relations among the vectors matter, and those a rotation cannot touch.

它距 𝐐(cat) 的远近与先前一样。一个读取旋转后向量的网络，若把它的第一个权重矩阵 𝐖 换成 𝐖𝐐T ，算出的仍是先前的结果，因为 (𝐖𝐐T )(𝐐𝐱) = 𝐖(𝐐T𝐐)𝐱 = 𝐖𝐱。网络用词向量算出的任何东西，都不取决于这些坐标本身；要紧的只是向量之间的关系，而旋转碰不了这些关系。

113


<!-- Page 122 -->


<!-- Page 123 -->
![page 123](images/image-139.png)
![page 123](images/image-140.png)

17
