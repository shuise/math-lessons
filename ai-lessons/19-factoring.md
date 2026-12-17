# Factoring
分解

I nto a layer of a hundred neurons go the 784 grey levels of a handwritten digit, and out of it come a hundred numbers, every neuron weighing the whole picture through one row of a 100 × 784 matrix of weights; where so much enters and so little leaves, something must be lost on the way, and what is lost is not left to chance. Two different pictures may produce exactly the same hundred numbers, and then nothing downstream of the layer, however clever, can ever tell them apart. Which pictures the layer confuses in this way, how many independent directions of change it cannot see, and how much of the space of a hundred numbers its outputs ever reach are facts about the matrix of weights alone, though none of its 78,400 entries shows them. Factoring is the old remedy for such reticence. Written as 2 2 ⋅ 3 ⋅ 5, the number 60 answers at a glance what the bare 60 keeps to itself, that 7 does not divide it and that 4 is the largest square that does, for to factor is to rewrite a thing as a product of simpler things, so that what the original form concealed, the product displays. The product of two matrices is the composition of their linear transformations, and to factor a matrix is to draw from the one a company of simpler linear transformations, each doing one plain thing, whose composition is the whole; from such a company it might be read, as readily as the divisors of 60 from its primes, what the whole keeps, what it crushes, and how much of the output space it fills. Whether every matrix, handed over with no account of how it was built, can be taken apart in this way, and how simple the parts can be made, is a question that needs words first for each of these, and numbers to count them.

一幅手写数字的 784 个灰度值进入一个由一百个神经元组成的层，从里面出来的是一百个数，每个神经元都通过 100 × 784 权重矩阵的一行去衡量整幅图像；在如此多的东西进入、如此少的东西离开的地方，途中必有损失，而损失什么并非听天由命。两幅不同的图像可能产生完全相同的一百个数，此时这一层下游的任何东西，无论多么聪明，都永远无法把它们区分开。这一层以这种方式混淆哪些图像、它看不见多少个独立的变化方向、它的输出究竟能抵达那百数空间的多大一部分，这些都只是关于权重矩阵的事实，尽管它的 78,400 个元素没有一个显示这些事实。分解是对付这种缄默的古老良方。写成 2 2 ⋅ 3 ⋅ 5 之后，数 60 一眼就回答了光秃秃的 60 所藏在心里的事情：7 不能整除它，而能整除它的最大平方数是 4；因为分解就是把一个东西重写为若干更简单东西的乘积，于是原形式所隐藏的，乘积展示出来。两个矩阵的乘积是它们线性变换的复合，而分解一个矩阵，就是从这一个之中引出一批更简单的线性变换，每个只做一件平白的事，它们的复合就是整体；从这样一批变换中，人可以像从 60 的素数看出其因子那样，轻易读出整体保留什么、压碎什么、填满输出空间的多少。是否每一个矩阵——在交到手上时并未说明它是如何构造的——都能以这种方式拆开，以及这些部分能简单到什么程度，这是一个问题，为此首先需要给每一样东西命名，还需要数来计数。

crushed
压碎

Some matrices cannot be undone at all, and the projection 𝐏 showed why: it sends whole lines to single points, and nothing afterward can tell the points of such a line apart. A less tidy example is the matrix

有些矩阵根本无法撤销，投影 𝐏 已说明了原因：它把整条整条的行送到单独的点，此后的任何东西都无法把这样一条线上的各点区分开。一个不那么整齐的例子是矩阵

𝐀 = \[ 2 2 1 1 \],

121 iii · 105


<!-- Page 130 -->
![page 130](images/image-147.png)
![page 130](images/image-148.png)

chapter 18

inputs

kernel 𝐀 outputs (2, 1)T

image

figure 18.1. 𝚨 carries its inputs (left) to its outputs (right). Each grey line 𝑥1 + 𝑥2 = 𝑐 is crushed to a point; the kernel (dashed) goes to 𝟎, and the image is a line.

图 18.1. 𝚨 把它的输入（左）带到输出（右）。每条灰线 𝑥1 + 𝑥2 = 𝑐 被压成一点；核（虚线）去到 𝟎，而像是一条直线。

which sends(𝑥1 , 𝑥2 ) T to (2𝑥1 + 2𝑥2 , 𝑥1 + 𝑥2 ) T , which is(𝑥1 + 𝑥2 )times the vector(2, 1)T . Every output lies on the line through (2, 1)T , and every line 𝑥1 + 𝑥2 = 𝑐 is crushed to the single point 𝑐 (2, 1)T (Figure 18.1). Two things about 𝐀 deserve names: where its outputs live, and what it sends to zero.

它把 (𝑥1 , 𝑥2 ) T 送到 (2𝑥1 + 2𝑥2 , 𝑥1 + 𝑥2 ) T ，即 (𝑥1 + 𝑥2 ) 乘以向量 (2, 1)T 。每个输出都落在过 (2, 1)T 的直线上，而每条直线 𝑥1 + 𝑥2 = 𝑐 都被压成单独一点 𝑐 (2, 1)T（图 18.1）。关于 𝐀 有两件事值得命名：它的输出住在哪里，以及它把什么送到零。

Image and kernel. The image of an 𝑚 × 𝑛 matrix 𝐀 is the set of all its outputs 𝐀𝐱, as 𝐱 ranges over ℝ 𝑛 , and it lies among the outputs, in ℝ 𝑚 . The kernel of 𝐀 is the set of all inputs 𝐱 with 𝐀𝐱 = 𝟎, and it lies among the inputs, in ℝ 𝑛 . By the column reading, every output is a blend of the columns, so the image is the set of all linear combinations of the columns: a point, a line, a plane, or some flat region of higher dimension, always passing through the origin. The kernel always contains 𝟎 and, by linearity, contains every linear combination of anything it contains, so it too is flat and passes through the origin. For this 𝐀 the image is the line through (2, 1)T and the kernel is the line 𝑥1 + 𝑥2 = 0, through (1, −1)T . Both are lines in a plane, though not in the same plane, for the inputs and the outputs of 𝐀, vectors in ℝ 2 alike, belong to two separate copies of it, one the matrix reads from and one it writes to, which is why Figure 18.1 draws two planes and never lays one line over the other. For a matrix that is not square the two could not even be compared, since the kernel lies in ℝ 𝑛 and the image in ℝ 𝑚 . The kernel is where information dies. Two inputs give the same output exactly when their difference lies in the kernel, since 𝐀𝐯 = 𝐀𝐰 is the same statement as 𝐀(𝐯 − 𝐰) = 𝟎. Every grey line among the inputs in Figure 18.1 is a copy of the kernel, shifted, and the matrix cannot tell any two of its points apart. A matrix whose kernel is the origin alone never confuses two inputs, and a matrix with a larger kernel confuses whole families of them. Rank and nullity. The rank of 𝐀 is the dimension of its image, and the nullity of 𝐀 is the dimension of its kernel. Dimension here carries its everyday meaning, 0 for a point, 1 for a line, 2 for a plane, and so on, until it is made exact below. The rank counts the independent directions that survive the matrix, and the nullity counts those it crushes to nothing. Every 2 × 2 matrix met so far is a linear transformation from the plane to the plane,

像与核。𝑚 × 𝑛 矩阵 𝐀 的像，是当 𝐱 取遍 ℝ 𝑛 时它所有输出 𝐀𝐱 的集合，它位于输出之中，即在 ℝ 𝑚 里。𝐀 的核是所有满足 𝐀𝐱 = 𝟎 的输入 𝐱 的集合，它位于输入之中，即在 ℝ 𝑛 里。按列的读法，每个输出都是各列的混合，所以像就是各列一切线性组合的集合：一个点、一条线、一个平面，或某个更高维的平坦区域，且总过原点。核总包含 𝟎，并且由于线性，包含它所含之物的任意线性组合，所以它也平坦且过原点。对这个 𝐀，像是过 (2, 1)T 的直线，核是直线 𝑥1 + 𝑥2 = 0，即过 (1, −1)T 的直线。两者都是平面中的直线，却不在同一个平面里，因为 𝐀 的输入和输出虽然都是 ℝ 2 中的向量，却属于它的两个分开的副本，一个是矩阵读取的，一个是它写入的，这就是为什么图 18.1 画了两个平面，从不把一条线叠到另一条上。对非方阵，二者甚至无法比较，因为核在 ℝ 𝑛 而像在 ℝ 𝑚 。核是信息消亡之处。两个输入给出相同输出，当且仅当它们的差落在核中，因为 𝐀𝐯 = 𝐀𝐰 与 𝐀(𝐯 − 𝐰) = 𝟎 是同一句话。图 18.1 中输入里的每条灰线都是核的一个平移副本，矩阵无法区分其中任意两点。核只有原点的矩阵永不混淆两个输入，而核更大的矩阵会把成群的输入混为一谈。秩与零化度。𝐀 的秩是其像的维数，𝐀 的零化度是其核的维数。这里的维数取日常含义，点为 0，线为 1，平面为 2，如此等等，直到下文把它精确化。秩计数的是经过矩阵后存活下来的独立方向，零化度计数的是被它压成虚无的方向。迄今为止遇到的每个 2 × 2 矩阵，都是从平面到平面的线性变换，

122


<!-- Page 131 -->

factor ing

and here are their ranks and nullities: 2 × 2 matrix rank nullity identity, rotation, shear, reflection 2 0 scaling with 𝜆1 , 𝜆2 ≠ 0 2 0 projection 𝐏, nilpotent 𝐍, the matrix 𝐀 above 1 1 zero matrix 𝐙 0 2 The sums are always two, the number of columns. The 2 × 3 matrix that casts shadows, forgetting the height of each point in space, reaches every point of the plane, so its rank is 2, and it crushes the vertical line through the origin of space, so its nullity is 1, and 2 + 1 = 3. These are instances of a general law, stated here without proof. The conservation law. For every 𝑚 × 𝑛 matrix 𝐀,

下面是它们的秩与零化度：2 × 2 矩阵 秩 零化度 单位、旋转、剪切、反射 2 0 带 𝜆1 , 𝜆2 ≠ 0 的缩放 2 0 投影 𝐏、幂零 𝐍、上面那个矩阵 𝐀 1 1 零矩阵 𝐙 0 2 和总是二，即列数。那个投下影子、忘掉空间中每一点高度的 2 × 3 矩阵，抵达平面上的每一点，所以秩为 2；它把穿过空间原点的竖线压碎，所以零化度为 1，而 2 + 1 = 3。这些都是一条一般定律的实例，这里不加证明地陈述它。守恒律。对每个 𝑚 × 𝑛 矩阵 𝐀，

rank 𝐀 + nullity 𝐀 = 𝑛

The count on the right is the number of columns, which is the dimension of the input space, and the law divides it between the directions that survive the matrix and those it crushes. The law puts a number on what a layer of a hundred neurons reading 784 pixels must lose. Fed a digit 𝐱, the layer computes 𝐖𝐱 + 𝐛 with a 100 × 784 weight matrix 𝐖, one row for each neuron and one column for each pixel, and the image of 𝐖 lies inside ℝ 100, so its rank is at most 100, and the conservation law then forces a nullity of at least 784 − 100 = 684. There is a family of changes to the pixels of an image, 684 dimensions of them at least, to which the layer is entirely blind: adding any one of them to an image changes neither 𝐖𝐱 nor 𝐖𝐱 + 𝐛. Whatever the layer is going to notice about a digit, it must notice in at most a hundred directions out of 784, and training is in large part the business of choosing which. The law also settles which square matrices have a way back. For an 𝑛 × 𝑛 matrix, nullity 0 means rank 𝑛, so the image is an 𝑛-dimensional flat region inside ℝ 𝑛 , which can only be all of ℝ 𝑛 , as is proved below. Each output is then reached from exactly one input, since two inputs reaching the same output would differ by a nonzero vector in the kernel. The function sending each output back to its one input is linear, because sums and multiples of outputs come from the same sums and multiples of inputs, and by the master fact it is a matrix, which is the inverse. Three conditions on a square matrix thereby become one: nothing crushed, nothing missed, and a way back. Narrow places. A product can only lose: the image of 𝐀𝐁 lies inside the image of 𝐀, since every output of 𝐀𝐁 is an output of 𝐀, so rank 𝐀𝐁 ≤ rank 𝐀. The kernel of 𝐁 lies inside the kernel of 𝐀𝐁, since whatever 𝐁 crushes stays crushed, so the nullity of 𝐀𝐁 is at least that of 𝐁, and the conservation law turns this into rank 𝐀𝐁 ≤ rank 𝐁. In a stack of layers without activation functions, then, no stage can restore a direction that an earlier stage destroyed, and the rank of the whole is no greater than the width of its narrowest layer. Networks are sometimes built around such a narrow place on purpose.

右边的计数是列数，即输入空间的维数，而这条定律把它分给经过矩阵后存活的方向和被它压碎的方向。这条定律给一个读取 784 个像素的一百神经元层所必丢之物，标上了一个数。喂给一个数字 𝐱，这一层用 100 × 784 的权重矩阵 𝐖 计算 𝐖𝐱 + 𝐛，每个神经元一行，每个像素一列，而 𝐖 的像位于 ℝ 100 之内，所以它的秩至多为 100，于是守恒律迫使零化度至少为 784 − 100 = 684。存在对图像像素的这样一族改变，至少有 684 个维度，这一层对它们完全视而不见：把其中任意一个加到图像上，既不改变 𝐖𝐱，也不改变 𝐖𝐱 + 𝐛。这一层要对一个数字注意到什么，就只能在 784 个方向中至多一百个方向上注意到，而训练在很大程度上就是选择哪些方向的事情。这条定律还判定哪些方阵有退路。对 𝑛 × 𝑛 矩阵，零化度 0 意味着秩为 𝑛，于是像是 ℝ 𝑛 之内一个 𝑛 维的平坦区域，而它只能是整个 ℝ 𝑛 ，如下文所证。于是每个输出都恰好从一个输入到达，因为两个输入若到达同一输出，就会相差核中的一个非零向量。把每个输出送回它那唯一输入的函数是线性的，因为输出的和与数乘来自输入的同样的和与数乘，而按根本事实它是一个矩阵，即逆。对方阵的三条条件由此合而为一：没有压碎，没有遗漏，有退路。狭窄处。乘积只会损失：𝐀𝐁 的像落在 𝐀 的像之内，因为 𝐀𝐁 的每个输出都是 𝐀 的输出，所以 rank 𝐀𝐁 ≤ rank 𝐀。𝐁 的核落在 𝐀𝐁 的核之内，因为凡 𝐁 压碎的始终被压碎，所以 𝐀𝐁 的零化度至少是 𝐁 的零化度，而守恒律把它变成 rank 𝐀𝐁 ≤ rank 𝐁。因此，在一叠没有激活函数的层中，没有任何阶段能恢复早先阶段毁掉的方向，整体的秩不大于其最窄那一层的宽度。有时人们故意围绕这样一个狭窄处来构造网络。

123


<!-- Page 132 -->
![page 132](images/image-149.png)

chapter 18

figure 18.2. Layers of widths six, four, two, four and six, without activation functions. The narrowest caps the rank at two.

图 18.2. 宽度依次为六、四、二、四、六的各层，均无激活函数。最窄的一层把秩限制在二。

one-track m ind
单轨思维

The matrix 𝐀 that crushed the lines 𝑥1 + 𝑥2 = 𝑐 has rank one, and it is an outer product:

那个把直线 𝑥1 + 𝑥2 = 𝑐 压碎的矩阵 𝐀 秩为 1，而且它是一个外积：

( 2 1 ) \[1 1\] = \[ 2 2 1 1 \].

Outer products were called the thinnest nonzero matrices, and rank makes the word exact.

外积曾被称作最薄的非零矩阵，而秩使这个说法变得精确。

𝐯 T

𝐮 𝐮𝐯T figure 18.3. An outer product, darker for larger. Column 𝑗 of 𝐮𝐯T is 𝑣𝑗 𝐮. For nonzero 𝐮 in ℝ 𝑚 and 𝐯 in ℝ 𝑛 , the column reading of 𝐮𝐯T shows that column 𝑗 is 𝑣𝑗 𝐮, so that every column is a multiple of 𝐮. Read as an action,

𝐮 𝐮𝐯T 图 18.3. 一个外积，越大越暗。𝐮𝐯T 的第 𝑗 列是 𝑣𝑗 𝐮。对 ℝ 𝑚 中的非零 𝐮 和 ℝ 𝑛 中的 𝐯，按列读 𝐮𝐯T 可知第 𝑗 列是 𝑣𝑗 𝐮，所以每一列都是 𝐮 的倍数。作为作用来读，

(𝐮𝐯T )𝐱 = 𝐮 (𝐯T 𝐱) = (𝐯 ⋅ 𝐱) 𝐮,

by associativity. The matrix measures 𝐱 against 𝐯, by the dot product, and emits that much of 𝐮. Its image is the line through 𝐮, and its rank is one. Its kernel is the set of all 𝐱 with 𝐯 ⋅ 𝐱 = 0, the hyperplane perpendicular to 𝐯 that a neuron with weights 𝐯 and no bias draws through the origin, of dimension 𝑛 − 1, and the conservation law balances, 1 + (𝑛 − 1) = 𝑛. Conversely, a matrix of rank one has every column on a single line through the origin, say the line through 𝐮, so that column 𝑗 is some multiple 𝑣𝑗 𝐮, and the matrix is 𝐮𝐯T with 𝐯 = (𝑣1 , … , 𝑣𝑛 ) T . The matrices of rank one are exactly the outer products of nonzero vectors. A rank-one matrix is a single neuron with a single direction of output: it passes judgment on its input along one direction and reports the verdict along another, and whatever lies perpendicular to the first direction is lost on it. A matrix of higher rank does more, and it is fair to ask whether it does more in some essentially new way or only by doing this several times at once.

由结合律。这个矩阵借点积用 𝐯 去衡量 𝐱，然后放出那么多倍的 𝐮。它的像是过 𝐮 的直线，秩为 1。它的核是所有满足 𝐯 ⋅ 𝐱 = 0 的 𝐱 的集合，即垂直于 𝐯 的超平面——一个权重为 𝐯、无偏置的神经元正是画出这个过原点的超平面——其维数为 𝑛 − 1，而守恒律恰好平衡：1 + (𝑛 − 1) = 𝑛。反过来，秩为 1 的矩阵其每一列都在过原点的单条直线上，比如过 𝐮 的直线，于是第 𝑗 列是某个倍数 𝑣𝑗 𝐮，该矩阵就是 𝐮𝐯T ，其中 𝐯 = (𝑣1 , … , 𝑣𝑛 ) T 。秩为 1 的矩阵恰是非零向量的外积。秩 1 矩阵是只有一个输出方向的单独一个神经元：它沿一个方向对输入作出判断，再沿另一个方向报告裁决，而垂直于第一个方向的一切都被它丢失。更高秩的矩阵做得更多，于是公平的问题是：它究竟是以某种本质上的新方式做得更多，还是只是把这件事同时做了几遍。

flatland
平面国

In space the flat objects through the origin are familiar: the origin itself, the lines through it, the planes through it, and space as a whole. What they share is a closure property: the sum of two vectors lying in a plane through the origin lies in that plane, and a multiple of either lies in it still. That property can be stated in any number of dimensions, and it needs no picture. Subspaces. A set 𝑆 of vectors in ℝ 𝑛 is asubspaceif it contains 𝟎 and is closed under addition and scaling: whenever 𝐯 and 𝐰 lie in 𝑆 and 𝑐 is a number, 𝐯 + 𝐰 and 𝑐 𝐯 lie in 𝑆.

在空间中，过原点的平坦对象是熟悉的：原点本身、过它的直线、过它的平面，以及整个空间。它们共有的是一条闭合性质：两个位于某个过原点平面中的向量之和仍在该平面内，其中任一个的倍数也仍在其内。这条性质可以在任意维数下陈述，不需要图像。子空间。ℝ 𝑛 中向量的集合 𝑆 是子空间，若它包含 𝟎 且对加法和缩放封闭：只要 𝐯、𝐰 在 𝑆 中且 𝑐 是数，𝐯 + 𝐰 和 𝑐 𝐯 就在 𝑆 中。

124


<!-- Page 133 -->
![page 133](images/image-150.png)
![page 133](images/image-151.png)

factor ing

subspace misses 𝟎

quadrant circle

figure 18.4. A line through the origin, a line missing it, a quadrant, a circle: only the first is a subspace. It follows that a subspace contains every linear com bination of its members. The two extremes qualify: the set containing 𝟎 alone, and the whole of ℝ 𝑛 . A line through the origin qualifies, since every point on it is a multiple of one direction 𝐝, and 𝑎𝐝 + 𝑏𝐝 and 𝑐(𝑎𝐝)are multiples of 𝐝 too. The line 𝑦 = 𝑥 + 1 in the plane does not, since it misses the origin. The first quadrant, all (𝑥, 𝑦)T with 𝑥 ≥ 0 and 𝑦 ≥ 0, contains the origin and is closed under addition, and fails anyway, since scaling by −1 throws its vectors into the third quadrant. The unit circle fails as badly as anything can (Figure 18.4). In ℝ 𝑛 , the set of all 𝐱 with 𝐰 ⋅ 𝐱 = 0, a hyperplane through the origin, is a subspace, because 𝐰 ⋅ (𝐮 + 𝐯) = 𝐰 ⋅ 𝐮 + 𝐰 ⋅ 𝐯 and 𝐰 ⋅ (𝑐 𝐮) = 𝑐 (𝐰 ⋅ 𝐮). A sheet of paper through the origin is the picture: no adding or stretching of arrows that lie in it can carry them off it.

图 18.4. 一条过原点的直线、一条不过原点的直线、一个象限、一个圆：只有第一个是子空间。由此可知，子空间包含其成员的每一个线性组合。两个极端也合格：只含 𝟎 的集合，以及整个 ℝ 𝑛 。过原点的直线合格，因为其上每一点都是某个方向 𝐝 的倍数，而 𝑎𝐝 + 𝑏𝐝 和 𝑐(𝑎𝐝) 也是 𝐝 的倍数。平面中的直线 𝑦 = 𝑥 + 1 不合格，因为它不过原点。第一象限，即所有满足 𝑥 ≥ 0 且 𝑦 ≥ 0 的 (𝑥, 𝑦)T ，包含原点且对加法封闭，但仍不合格，因为用 −1 缩放会把它的向量抛进第三象限。单位圆失败得不能再彻底（图 18.4）。在 ℝ 𝑛 中，所有满足 𝐰 ⋅ 𝐱 = 0 的 𝐱 的集合，即过原点的一个超平面，是子空间，因为 𝐰 ⋅ (𝐮 + 𝐯) = 𝐰 ⋅ 𝐮 + 𝐰 ⋅ 𝐯 且 𝐰 ⋅ (𝑐 𝐮) = 𝑐 (𝐰 ⋅ 𝐮)。一张穿过原点的纸就是它的图像：把躺在纸上的箭头相加或拉伸，都无法把它们带离纸面。

independents
线性无关

𝐯1 𝐯2

𝐯1 + 𝐯2 𝐰

figure 18.5. Two vectors not on one line span a plane. Their sum adds nothing; a vector 𝐰 off the plane would. A subspace can be grown from a few of its vectors. The linear combinations 𝑐1 𝐯1 + ⋯ + 𝑐𝑘 𝐯𝑘 of vectors 𝐯1 , … , 𝐯𝑘 in ℝ 𝑛 , taken with every choice of coefficients, make up their span, writ ten span(𝐯1 , … , 𝐯𝑘 ), and it is a subspace, since a sum of two combinations, or a multiple of one, is another combination. It is the smallest subspace containing the vectors, since any subspace that contains them contains all their combinations. One nonzero vector spans a line, and two vectors that do not lie along one line span a plane (Fig ure 18.5). From a handful of vectors a whole sub space rises, and every subspace of ℝ 𝑛 is the span of something, if only of all its own members. A list that spans may carry passengers. In Figure 18.5 the vectors 𝐯1 , 𝐯2 , and 𝐯1 + 𝐯2 span the same plane as 𝐯1 and 𝐯2 alone, and the third vector adds nothing, because it is already a combination of the other two. A list without passengers is called independent. Independence. Vectors 𝐯1 , … , 𝐯𝑘 arelinearly independent if the only combination of them equal to 𝟎 is the one with every coefficient zero:

图 18.5. 不在同一条直线上的两个向量张成一个平面。它们的和没有增添任何东西；而平面外的向量 𝐰 才会。子空间可以由它的少数几个向量生长出来。ℝ 𝑛 中向量 𝐯1 , … , 𝐯𝑘 的线性组合 𝑐1 𝐯1 + ⋯ + 𝑐𝑘 𝐯𝑘 ，在系数取遍一切选择时，构成它们的张成空间，记作 span(𝐯1 , … , 𝐯𝑘 )，而它是子空间，因为两个组合之和、或一个组合的倍数，仍是组合。它是包含这些向量的最小子空间，因为任何包含它们的子空间都包含它们的一切组合。一个非零向量张成一条直线，两个不共线的向量张成一个平面（图 18.5）。从少数几个向量中升起一整个子空间，而 ℝ 𝑛 的每个子空间都是某个东西的张成，哪怕只是它自己所有成员的张成。一个张成用的列表可能夹带“乘客”。在图 18.5 中，向量 𝐯1 、𝐯2 和 𝐯1 + 𝐯2 张成的平面与 𝐯1 、𝐯2 单独张成的相同，第三个向量毫无增添，因为它已是前两个的组合。没有乘客的列表称为无关的。线性无关。向量 𝐯1 , … , 𝐯𝑘 线性无关，若它们等于 𝟎 的组合只有系数全为零的那一个：

𝑐1 𝐯1 + 𝑐2 𝐯2 + ⋯ + 𝑐𝑘 𝐯𝑘 = 𝟎 only when 𝑐1 = 𝑐2 = ⋯ = 𝑐𝑘 = 0.

Otherwise they are dependent.

否则它们就是相关的。

125


<!-- Page 134 -->

chapter 18

If some combination vanishes with a coefficient 𝑐𝑗 ≠ 0, then dividing by 𝑐𝑗 solves for 𝐯𝑗 in terms of the others, so a dependent list always has a member that is a combination of the rest, and an independent list never does. The definition has a reading in terms of the kernel: for the 𝑛 × 𝑘 matrix 𝐕 whose columns are 𝐯1 , … , 𝐯𝑘 , a combination of the columns with coefficients 𝐜 is 𝐕𝐜, and so the columns of 𝐕 are independent exactly when the kernel of 𝐕 contains 𝟎 alone. One fact about independence is used again and again: an independent list can be lengthened by any vector outside its span, and stays independent. For if 𝐯1 , … , 𝐯𝑘 are independent, 𝐰 is not in their span, and 𝑐 𝐰 + 𝑐1 𝐯1 + ⋯ + 𝑐𝑘 𝐯𝑘 = 𝟎, then 𝑐 must be zero, since otherwise 𝐰 could be solved for as a combination of the 𝐯𝑖 , and then independence forces every 𝑐𝑖 = 0.

若某个组合以系数 𝑐𝑗 ≠ 0 的方式为零，则除以 𝑐𝑗 就能用其余向量解出 𝐯𝑗 ，所以相关的列表总有一个成员是其余成员的组合，而无关的列表从不如此。这个定义可用核来读：对以 𝐯1 , … , 𝐯𝑘 为列的 𝑛 × 𝑘 矩阵 𝐕，以 𝐜 为系数的列组合就是 𝐕𝐜，于是 𝐕 的各列无关，当且仅当 𝐕 的核只含 𝟎。关于无关性有一条事实被反复使用：无关列表可以由其张成空间之外的任意向量加长，且保持无关。因为若 𝐯1 , … , 𝐯𝑘 无关，𝐰 不在其张成中，而 𝑐 𝐰 + 𝑐1 𝐯1 + ⋯ + 𝑐𝑘 𝐯𝑘 = 𝟎，则 𝑐 必为零，否则 𝐰 就能被解为 𝐯𝑖 的组合，而无关性进而迫使每个 𝑐𝑖 = 0。

Bases. A basis of a subspace 𝑆 is a list of vectors in 𝑆 that is independent and spans 𝑆. The standard basis 𝐞1 , … , 𝐞𝑛 is a basis of ℝ 𝑛 : it spans, since 𝐱 = 𝑥1 𝐞1 + ⋯ + 𝑥𝑛 𝐞𝑛 , and it is independent, since that combination is 𝟎 only when every 𝑥𝑖 is zero. A basis is a coordinate system for the subspace it spans. Every vector of 𝑆 is some combination of the basis, because the basis spans, and only one, because if two combinations gave the same vector their difference would be a combination equal to 𝟎 with coefficients not all zero.

基。子空间 𝑆 的一个基，是 𝑆 中一个无关且张成 𝑆 的向量列表。标准基 𝐞1 , … , 𝐞𝑛 是 ℝ 𝑛 的一个基：它张成，因为 𝐱 = 𝑥1 𝐞1 + ⋯ + 𝑥𝑛 𝐞𝑛 ；它无关，因为该组合为 𝟎 仅当每个 𝑥𝑖 为零。基是它所张成子空间的一个坐标系。𝑆 的每个向量都是基的某个组合，因为基张成；而且只有一个，因为若两个组合给出同一向量，它们的差就是一个系数不全为零却等于 𝟎 的组合。

forgetful
遗忘

How long can an independent list be? In the plane, three vectors are always dependent, and it is natural to guess that in ℝ 𝑛 any 𝑛 + 1 vectors are. The guess is true, and the reason lies in a fact about matrices with more columns than rows.

一个无关列表能有多长？在平面中，三个向量总是相关的，于是自然会猜测在 ℝ 𝑛 中任意 𝑛 + 1 个向量都相关。这个猜测是真的，其原因在于一条关于列数多于行数的矩阵的事实。

The wide matrix. Every matrix with more columns than rows sends some nonzero vector to 𝟎. Let 𝐀 be 𝑘 × 𝑚 with 𝑚 > 𝑘. The statement asks for a nonzero solution 𝐱 of the 𝑘 equations 𝑎𝑖1𝑥1 + 𝑎𝑖2𝑥2 + ⋯ + 𝑎𝑖𝑚𝑥𝑚 = 0, 𝑖 = 1, … , 𝑘, in 𝑚 unknowns, and the proof is the elimination taught in school for simultaneous equations, run just far enough to make a point. The argument is an induction on the number of equations: one equation is settled directly, and 𝑘 equations are brought down to 𝑘 − 1. If every coefficient is zero, any nonzero 𝐱 will do, so suppose some coefficient is not, and number the unknowns and equations so that 𝑎11 ≠ 0: renumbering the equations leaves the solutions alone, and renumbering the unknowns only reorders the entries of 𝐱. With one equation and at least two unknowns, 𝑥2 = 1, every later unknown 0, and 𝑥1 = −𝑎12/𝑎11 will do. With 𝑘 equations, the first can be solved for 𝑥1 ,

宽矩阵。每个列数多于行数的矩阵都把某个非零向量送到 𝟎。设 𝐀 为 𝑘 × 𝑚 且 𝑚 > 𝑘。这个命题要求 𝑘 个方程 𝑎𝑖1𝑥1 + 𝑎𝑖2𝑥2 + ⋯ + 𝑎𝑖𝑚𝑥𝑚 = 0（𝑖 = 1, … , 𝑘）有一个非零解 𝐱，其中有 𝑚 个未知数，而证明正是学校里教的联立方程消元法，只进行到足以说明问题为止。这个论证是对方程个数作归纳：一个方程可直接处理，而 𝑘 个方程可降为 𝑘 − 1 个。若每个系数都是零，任意非零 𝐱 都行，所以设某个系数非零，并把未知数和方程编号，使 𝑎11 ≠ 0：给方程重新编号不影响解，给未知数重新编号只是重排 𝐱 的分量。只有一个方程而至少两个未知数时，取 𝑥2 = 1、其后未知数皆为 0、且 𝑥1 = −𝑎12/𝑎11 即可。有 𝑘 个方程时，第一个方程可解出 𝑥1 ，

𝑥1 = − 𝑎12𝑥2 + ⋯ + 𝑎1𝑚𝑥𝑚 𝑎11 ,

and this, substituted into the other 𝑘 − 1 equations, leaves 𝑘 − 1 equations of the same kind in the 𝑚 − 1 unknowns 𝑥2 , … , 𝑥𝑚, still with more unknowns than equations, so by

把它代入其余 𝑘 − 1 个方程，就剩下关于 𝑚 − 1 个未知数 𝑥2 , … , 𝑥𝑚 的 𝑘 − 1 个同类方程，仍然未知数多于方程，所以由

126


<!-- Page 135 -->
![page 135](images/image-152.png)

factor ing

0 1 2 3

figure 18.6. The subspaces of ℝ 3 by dimension, each drawn only near the origin.

图 18.6. ℝ 3 的各子空间按维数排列，每个都只在原点附近画出。

the case of one fewer equation they have a solution with 𝑥2 , … , 𝑥𝑚 not all zero. With 𝑥1 then given by the displayed formula, the first equation holds by the choice of 𝑥1 , the others by the substitution, and 𝐱 is not zero. A wide matrix always forgets something. The weight matrix of the digit layer is 100 × 784, and so, without appeal to the conservation law, some nonzero change to an image goes entirely unnoticed by it, as by any layer with fewer neurons than inputs.

少一个方程的情形，它们有一个使 𝑥2 , … , 𝑥𝑚 不全为零的解。再由上面写出的公式给出 𝑥1 后，第一个方程因 𝑥1 的取法而成立，其余方程因代入而成立，且 𝐱 不为零。宽矩阵总会忘掉某些东西。数字层的权重矩阵是 100 × 784，所以无须诉诸守恒律，对图像的某种非零改变就完全被它忽略——任何神经元数少于输入数的层都是如此。

𝐱

𝐀 𝟎

figure 18.7. A 3 × 5 matrix sends some nonzero 𝐱 to 𝟎. The length of an independent list. Suppose a subspace 𝑆 is spanned by 𝑘 vectors. Then any 𝑚 > 𝑘 vectors of 𝑆 are depen dent. If 𝐯1 , … , 𝐯𝑘 span 𝑆 and 𝐲1 , … , 𝐲𝑚 lie in 𝑆, each 𝐲𝑗 is a combi nation of the spanning vectors, say 𝐲𝑗 = 𝑎1𝑗𝐯1 + ⋯ + 𝑎𝑘𝑗𝐯𝑘 , and the coefficients form a 𝑘 ×𝑚 matrix 𝐀. With 𝐕 the matrix whose columns are the 𝐯𝑖 and 𝐘 the matrix whose columns are the 𝐲𝑗 , the column reading says precisely that column 𝑗 of 𝐕𝐀 is 𝐲𝑗 , so 𝐘 = 𝐕𝐀. The matrix 𝐀 is wide, so some nonzero 𝐜 has 𝐀𝐜 = 𝟎, and then 𝐘𝐜 = 𝐕(𝐀𝐜) = 𝐕𝟎 = 𝟎,

图 18.7. 一个 3 × 5 矩阵把某个非零 𝐱 送到 𝟎。无关列表的长度。设子空间 𝑆 由 𝑘 个向量张成。则 𝑆 中任意 𝑚 > 𝑘 个向量都是相关的。若 𝐯1 , … , 𝐯𝑘 张成 𝑆 且 𝐲1 , … , 𝐲𝑚 落在 𝑆 中，每个 𝐲𝑗 都是张成向量的一个组合，比如 𝐲𝑗 = 𝑎1𝑗𝐯1 + ⋯ + 𝑎𝑘𝑗𝐯𝑘 ，这些系数构成一个 𝑘 × 𝑚 矩阵 𝐀。设 𝐕 是以 𝐯𝑖 为列的矩阵，𝐘 是以 𝐲𝑗 为列的矩阵，按列的读法恰好说明 𝐕𝐀 的第 𝑗 列是 𝐲𝑗 ，所以 𝐘 = 𝐕𝐀。矩阵 𝐀 是宽的，故存在某个非零 𝐜 使 𝐀𝐜 = 𝟎，于是 𝐘𝐜 = 𝐕(𝐀𝐜) = 𝐕𝟎 = 𝟎，

a combination of the 𝐲𝑗 equal to zero with coefficients not all zero. Since ℝ 𝑛 is spanned by the 𝑛 vectors of the standard basis, any 𝑛 + 1 vectors in ℝ 𝑛 are dependent.

这就是 𝐲𝑗 的一个系数不全为零、却等于零的组合。由于 ℝ 𝑛 由标准基的 𝑛 个向量张成，ℝ 𝑛 中任意 𝑛 + 1 个向量都相关。

head count
清点数目

Two bases of the same subspace have the same number of vectors. If one has 𝑝 vectors and the other 𝑞, then the first spans and the second is independent, so 𝑞 ≤ 𝑝, and the same argument with the roles exchanged gives 𝑝 ≤ 𝑞. The common length is a property of the subspace and not of any choice made in describing it. Dimension. The dimension of a subspace is the number of vectors in any basis of it. Every subspace 𝑆 of ℝ 𝑛 has a basis, and so a dimension, for a basis can be grown by choosing vectors of 𝑆 one at a time, each outside the span of those already chosen. Each new list is independent, since an independent list lengthened by a vector outside its span stays independent, and an independent list in ℝ 𝑛 has at most 𝑛 vectors, so the choosing stops, and it can stop only when the list spans 𝑆. The origin alone has the empty list for its basis, and dimension 0. A line through the origin has dimension 1, a plane through

同一子空间的两个基含有相同数目的向量。若一个基有 𝑝 个向量、另一个有 𝑞 个，则第一个张成、第二个无关，所以 𝑞 ≤ 𝑝；交换两者角色作同样论证得 𝑝 ≤ 𝑞。这个共同的长度是子空间的属性，与描述它时所作的任何选择无关。维数。子空间的维数是它的任一基中向量的个数。ℝ 𝑛 的每个子空间 𝑆 都有基，因而有维数，因为基可以通过一次次挑选 𝑆 的向量来生长，每次挑的都在已挑向量的张成之外。每一个新列表都无关，因为无关列表由张成之外的向量加长后仍无关，而 ℝ 𝑛 中的无关列表至多有 𝑛 个向量，所以挑选会停止，而且只有在列表张成 𝑆 时才会停。只有原点的集合以空列表为基，维数为 0。过原点的直线维数为 1，过原点的平面

127


<!-- Page 136 -->
![page 136](images/image-153.png)
![page 136](images/image-154.png)

chapter 18

the origin dimension 2, and ℝ 𝑛 dimension 𝑛, by its standard basis. The everyday sense of the word was right, and it is now exact. Two facts used earlier follow quickly.

维数为 2，而 ℝ 𝑛 按标准基维数为 𝑛。这个词的日常含义是对的，如今它变得精确了。早先用到的两条事实很快随之而来。

Perpendicular vectors. Nonzero vectors that are mutually perpendicular are independent. If 𝑐1𝐪1 + ⋯ + 𝑐𝑘𝐪𝑘 = 𝟎, the dot product of both sides with 𝐪𝑗 leaves only 𝑐𝑗 (𝐪𝑗 ⋅ 𝐪𝑗 ) = 0, every other term vanishing, and since 𝐪𝑗 ≠ 𝟎, 𝑐𝑗 = 0. So ℝ 𝑛 has room for at most 𝑛 mutually perpendicular unit vectors, which is the fact needed to show that an orthogonal matrix is undone from the right as well as the left. Full dimension. If 𝑆 lies inside 𝑇 and the two have the same dimension, they are equal, since a vector of 𝑇 outside 𝑆 could be appended to a basis of 𝑆 to give an independent list in 𝑇 one vector too long. In particular, a subspace of ℝ 𝑛 of dimension 𝑛 is all of ℝ 𝑛 , which is the fact a square matrix that crushes nothing needs in order to have an inverse. The subspaces of space can now be listed completely. A subspace of ℝ 3 has dimension 0, 1, 2, or 3, and so it is the origin, a line through the origin, a plane through the origin, or all of ℝ 3 ; there is nothing else. In ℝ 𝑛 the list runs from 0 to 𝑛, and between the lines and the whole space lie flat regions of every intermediate dimension, the hyperplanes among them, of dimension 𝑛 − 1.

垂直向量。彼此垂直的非零向量是无关的。若 𝑐1𝐪1 + ⋯ + 𝑐𝑘𝐪𝑘 = 𝟎，两边与 𝐪𝑗 作点积后只剩 𝑐𝑗 (𝐪𝑗 ⋅ 𝐪𝑗 ) = 0，其余各项皆消，而由于 𝐪𝑗 ≠ 𝟎，得 𝑐𝑗 = 0。所以 ℝ 𝑛 最多容纳 𝑛 个彼此垂直的单位向量，这正是证明正交矩阵从右侧也能撤销所需的事实。满维。若 𝑆 包含在 𝑇 之内且两者维数相同，它们就相等，因为 𝑇 中一个在 𝑆 之外的向量可以添到 𝑆 的一个基上，在 𝑇 中得到一个多出一个向量的无关列表。特别地，ℝ 𝑛 中维数为 𝑛 的子空间就是整个 ℝ 𝑛 ，这是一个什么都不压碎的方阵要有逆所需的事实。空间的各子空间现在可以完全列出。ℝ 3 的子空间维数为 0、1、2 或 3，因此它是原点、过原点的直线、过原点的平面，或整个 ℝ 3 ；别无其他。在 ℝ 𝑛 中，清单从 0 延伸到 𝑛，在直线与整个空间之间躺着每一种中间维数的平坦区域，其中包括维数为 𝑛 − 1 的超平面。

two spaces
两个空间

Every 𝑚 × 𝑛 matrix 𝐀 carries two subspaces with it, one in each space: its image, in ℝ 𝑚 , and its kernel, in ℝ 𝑛 . That both are subspaces is quickly checked: sums and multiples of outputs are outputs, since 𝐀𝐱 + 𝐀𝐲 = 𝐀(𝐱 + 𝐲)and 𝑐 𝐀𝐱 = 𝐀(𝑐 𝐱); and if 𝐀𝐱 = 𝟎 and 𝐀𝐲 = 𝟎, then 𝐀(𝐱 + 𝐲) = 𝟎 and 𝐀(𝑐 𝐱) = 𝟎. The rank and nullity are their dimensions, now in the exact sense.

每个 𝑚 × 𝑛 矩阵 𝐀 都随身带着两个子空间，每个空间中一个：它的像在 ℝ 𝑚 中，它的核在 ℝ 𝑛 中。两者都是子空间，一验便知：输出的和与倍数仍是输出，因为 𝐀𝐱 + 𝐀𝐲 = 𝐀(𝐱 + 𝐲) 且 𝑐 𝐀𝐱 = 𝐀(𝑐 𝐱)；又若 𝐀𝐱 = 𝟎 且 𝐀𝐲 = 𝟎，则 𝐀(𝐱 + 𝐲) = 𝟎 且 𝐀(𝑐 𝐱) = 𝟎。秩与零化度就是它们的维数，如今是精确意义上的维数。

ℝ 𝑛 𝐀

ℝ 𝑚 ≅ kernel

image

figure 18.8. A matrix from its inputs, ℝ 𝑛 , to its outputs, ℝ 𝑚 . The kernel goes to 𝟎, each line parallel to it to a point, and what survives goes one to one onto the image. Each subspace has a reading in terms of the columns 𝐚1 , … , 𝐚𝑛 . The image is their span, since 𝐀𝐱 = 𝑥1 𝐚1 + ⋯ + 𝑥𝑛 𝐚𝑛 . The kernel consists of the recipes that produce nothing: an 𝐱 lies in the kernel exactly when 𝑥1 𝐚1 + ⋯ + 𝑥𝑛 𝐚𝑛 = 𝟎, so that the ker nel records every dependence among the columns. Two bounds follow: the rank is at most 𝑚, since the image lies in ℝ 𝑚 , and at most 𝑛, since the image is spanned by 𝑛 columns. The nullity is zero exactly when the columns are independent. A matrix can conceal a great deal behind inno cent entries. Consider

图 18.8. 一个矩阵从输入 ℝ 𝑛 到输出 ℝ 𝑚 。核去到 𝟎，每条与它平行的线去到一个点，存活下来的部分一一对应地盖到像上。每个子空间都可以按列 𝐚1 , … , 𝐚𝑛 来读。像是它们的张成，因为 𝐀𝐱 = 𝑥1 𝐚1 + ⋯ + 𝑥𝑛 𝐚𝑛 。核由那些产出虚无的配方构成：𝐱 落在核中，当且仅当 𝑥1 𝐚1 + ⋯ + 𝑥𝑛 𝐚𝑛 = 𝟎，于是核记录了各列之间的一切相关关系。由此得出两个界：秩至多为 𝑚，因为像在 ℝ 𝑚 中；至多为 𝑛，因为像由 𝑛 列张成。零化度为零当且仅当各列无关。矩阵能在无辜的元素背后隐藏大量东西。考虑

𝐀 = \[ 1 2 3 4 5 6 7 8 9 \],

128


<!-- Page 137 -->

factor ing

the first nine counting numbers in order, with nothing in their arrangement to suggest that anything is lost. The columns are 𝐚1 = (1, 4, 7)T , 𝐚2 = (2, 5, 8)T , and 𝐚3 = (3, 6, 9)T , and each differs from the one before it by (1, 1, 1)T , so that 𝐚3 − 𝐚2 = 𝐚2 − 𝐚1 , which is to say 𝐚1 − 2 𝐚2 + 𝐚3 = 𝟎. The vector(1, −2, 1)T is a recipe for nothing, and lies in the kernel. The first two columns are not multiples of one another, so they are independent, and the image, spanned by all three columns, is already spanned by those two: it is a plane through the origin, and the rank is 2. The kernel is exactly the line through (1, −2, 1)T . If 𝑥1 𝐚1 + 𝑥2 𝐚2 + 𝑥3 𝐚3 = 𝟎, substituting 𝐚3 = 2𝐚2 − 𝐚1 gives(𝑥1 − 𝑥3 ) 𝐚1 + (𝑥2 + 2𝑥3 ) 𝐚2 = 𝟎, and independence of the first two columns gives 𝑥1 = 𝑥3 and 𝑥2 = −2𝑥3 , so that 𝐱 = 𝑥3 (1, −2, 1)T . The nullity is 1, and 2 + 1 = 3, as the conservation law requires. This innocent grid of numbers flattens all of space onto a plane, and the direction it destroys is a direction no entry announces. One thing more can be read from the example. A direction perpendicular to the plane of outputs is perpendicular to both of the columns that span it, and (1, −2, 1)T is such a direction: (1, −2, 1)T ⋅ (1, 4, 7)T = 1 − 8 + 7 = 0, (1, −2, 1)T ⋅ (2, 5, 8)T = 2 − 10 + 8 = 0. The arrow standing straight up from the plane of outputs is, entry for entry, the very arrow the matrix crushes. For this matrix, whose entries climb by equal steps along every row and every column alike, part of that is an accident of its arithmetic. What is no accident is that the same arrow is crushed by the transpose: the entries of 𝐀 T𝐰 are the dot products

依次数下去的前九个计数数，其排列中没有任何东西暗示有损失。各列是 𝐚1 = (1, 4, 7)T 、𝐚2 = (2, 5, 8)T 和 𝐚3 = (3, 6, 9)T ，每一个都比前一个多 (1, 1, 1)T ，所以 𝐚3 − 𝐚2 = 𝐚2 − 𝐚1 ，即 𝐚1 − 2 𝐚2 + 𝐚3 = 𝟎。向量 (1, −2, 1)T 是一份产出虚无的配方，落在核中。前两列互不成倍数，所以无关，而由全部三列张成的像，其实已由那两列张成：它是一个过原点的平面，秩为 2。核恰是过 (1, −2, 1)T 的直线。若 𝑥1 𝐚1 + 𝑥2 𝐚2 + 𝑥3 𝐚3 = 𝟎，代入 𝐚3 = 2𝐚2 − 𝐚1 得 (𝑥1 − 𝑥3 ) 𝐚1 + (𝑥2 + 2𝑥3 ) 𝐚2 = 𝟎，再由前两列无关得 𝑥1 = 𝑥3 且 𝑥2 = −2𝑥3 ，于是 𝐱 = 𝑥3 (1, −2, 1)T 。零化度为 1，而 2 + 1 = 3，正如守恒律所要求。这张无辜的数字网格把整个空间压平到一个平面上，而它所毁灭的方向，没有任何元素宣告。从这个例子中还能读出一件事情。垂直于输出平面的方向，垂直于张成它的那两列，而 (1, −2, 1)T 正是这样的方向：(1, −2, 1)T ⋅ (1, 4, 7)T = 1 − 8 + 7 = 0，(1, −2, 1)T ⋅ (2, 5, 8)T = 2 − 10 + 8 = 0。那支从输出平面直直立起的箭头，逐元素看正是矩阵所压碎的那支箭头。对这个矩阵——其元素沿每一行和每一列都按等步递增——其中一部分是它算术上的偶然。并非偶然的是：同一支箭头也被转置压碎：𝐀 T𝐰 的各个元素是

of 𝐰 with the columns of 𝐀, so an arrow perpendicular to the plane of outputs is sent to 𝟎. The transpose runs from the output space back to the input space and carries an image and a kernel of its own, so that a matrix carries four subspaces, two in each space.

𝐰 与 𝐀 各列的点积，所以垂直于输出平面的箭头被送到 𝟎。转置从输出空间跑回输入空间，并带着它自己的像和核，于是一个矩阵携有四个子空间，每个空间中两个。

pr ime movers
主要推动者

Can a linear transformation be factored? Easily, and far too easily, since for any square matrix 𝐀 and any invertible 𝐁 of the same size,

线性变换能分解吗？容易，而且太容易了，因为对任意方阵 𝐀 和任意同大小的可逆矩阵 𝐁，

𝐀 = (𝐀𝐁−1) 𝐁.

A factorization that asks nothing of its factors says nothing about the matrix. Whole numbers are spared this, for 60, broken as 6 ⋅ 10 or as 4 ⋅ 15 and broken again until nothing more will break, yields the same primes in the same numbers every time, which Euclid came within a step of proving and Gauss, in 1801, was the first to state and prove in full, whereas there are no prime matrices to which every factorization must lead. What restores order is to prescribe the kinds of factor: once each factor must be of some transparent kind, orthogonal or diagonal or triangular, a matrix that has such a factorization usually has only one, up to a few harmless choices. Here the likeness to

对其因子不作任何要求的分解，对矩阵也说不出什么。整数免于这种窘境，因为 60 无论拆成 6 ⋅ 10 还是 4 ⋅ 15，再一直拆到无可再拆，每次都得到同样的素数、同样的个数；欧几里得差一步就证明了这一点，而高斯在 1801 年第一个完整陈述并证明了它；然而并不存在某种“素数矩阵”，使每一种分解都必须走向它。恢复秩序的办法是规定因子的种类：一旦每个因子都必须是某种透明的类型——正交的、对角的或三角的——那么具有这种分解的矩阵通常只有一个分解，至多差几个无害的选择。在这里，与

129


<!-- Page 138 -->

chapter 18

the primes breaks a second time, for a number has one factorization into primes, while a matrix has many, one for each choice of kinds, and each answers a different question about the matrix. Nearly all of them ask something of the matrix before they begin: that it be square, or symmetric, or that its columns be independent. The factorization on which data science and machine learning rely most asks nothing at all. Every matrix, of every shape, is a rigid motion, followed by a stretch along perpendicular axes, followed by a second rigid motion.

素数之类的相似第二次破灭了，因为一个数只有一种素因数分解，而矩阵有许多种，因子的每种选择对应一种，且每一种都回答关于矩阵的不同问题。它们几乎全都在开始之前就对矩阵提出要求：要求它是方阵、是对称的，或要求它的列无关。而数据科学与机器学习最倚重的那个分解，则什么也不要求。任何形状的任何矩阵，都是先作一次刚性运动，再沿相互垂直的轴拉伸，最后再作一次刚性运动。

130


<!-- Page 139 -->

19
