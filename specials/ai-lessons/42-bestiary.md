# Bestiary
动物志


A photograph of a million pixels is a vector in a space of a million dimensions, and a layer of the kind built so far, taking such a photograph to another of the same size, has a weight for every pair of an input and an output, 106 × 106 = 1012 parameters in a single layer, more than most whole networks have had. The layers that actually read photographs use filters of 3 × 3 pixels, nine parameters each. All the networks built so far have the same two parts, affine functions and activation functions applied entry by entry, and are trained the same way, by descent with backprop agation. Networks that look nothing alike differ mainly in the matrices of their affine functions, and in two ways: some entries are forced to be 0, so that an output does not depend on certain inputs, and some entries are forced to be equal to one another, so that one parameter does the work of many. This choice of zeros and equalities, made before training begins, is most of what is meant by an architecture.

一张一百万像素的照片是百万维空间中的一个向量，而迄今为止所构建的那种层，把这样一张照片变成同样大小的另一张，需要为每一对输入和输出设一个权重，单单一层就有 106 × 106 = 1012 个参数，比大多数完整网络曾经拥有的还多。真正读取照片的层使用 3 × 3 像素的滤波器，每个只有九个参数。迄今为止所有网络都有同样的两个部分：仿射函数和逐条目施加的激活函数，并以同样的方式训练——用带反向传播的下降法。看起来毫不相像的网络，差别主要在于它们仿射函数的矩阵，且以两种方式体现：有些条目被强制为 0，使某个输出不依赖某些输入；有些条目被强制彼此相等，使一个参数干许多参数的活。这种在训练开始之前就做出的关于 0 和相等的选择，正是“架构”一词的大部分含义。


round rob in

轮转


The constraints are clearest on a row of numbers rather than a picture, 𝑛 of them, with the ends joined so that the row is a ring: every position has a neighbor on each side, the last position next to the first. A signal on the ring is a column 𝐱 in ℝ 𝑛 . The cyclic shift 𝐒 moves every entry one place along, the last entry around to the first:

约束在一排数字上比在图片上看得最清楚：取 𝑛 个数，把两端接起来使这排数成为一个环：每个位置两侧都有一个邻居，最后一个位置紧挨着第一个。环上的一个信号是 ℝ 𝑛 中的一列 𝐱。循环移位 𝐒 把每个条目沿环移动一个位置，最后一个条目绕回第一个：


𝐒 ( 𝑥1 𝑥2 𝑥3 ⋮ 𝑥𝑛 ) = ( 𝑥𝑛 𝑥1 𝑥2 ⋮ 𝑥𝑛−1 ) .

A plain shift along a row would push the last entry off the end and forget it, and nothing could undo it; on the ring every entry stays. The cyclic shift is a matrix of 0s and 1s, with its 1s just below the diagonal and one more in the top right corner. Shifting 𝑛 times returns every entry to its place, so 𝐒 𝑛 = 𝐈, the equation 𝑧 𝑛 = 1 that a turn of the circle by an 𝑛-th

在一排数上做普通的移位会把最后一个条目推出末端并遗忘它，而且无法撤销；在环上每个条目都留存。循环移位是一个由 0 和 1 组成的矩阵，其 1 位于对角线正下方，另有一个在右上角。移位 𝑛 次会让每个条目各回原位，所以 𝐒 𝑛 = 𝐈，也就是方程 𝑧 𝑛 = 1——圆旋转一个 𝑛 分之一


287 i · 625


<!-- Page 296 -->
![page 296](images/image-319.png)

chapter 38

of a full turn satisfies, and the shift is such a turn, of the ring by one place. Shifting back is the same as shifting forward 𝑛 − 1 times, so 𝐒 −1 = 𝐒𝑛−1, which is also 𝐒 T .

整圈所满足的方程，而移位正是这样的旋转——把环旋转一个位置。向后移位等同于向前移位 𝑛 − 1 次，所以 𝐒 −1 = 𝐒𝑛−1，它也等于 𝐒 T 。


𝐒 six parameters three parameters

figure 38.1. On a ring of six: the cyclic shift 𝐒, its last 1 wrapping around; a matrix that commutes with it, constant along each wrapped diagonal; and the local one, three levels and zeros elsewhere. A pattern on the ring means the same thing wherever it sits. A layer that is to find patterns should therefore treat every position alike: shift ing the input around the ring and then applying the layer should give the same result as applying the layer and then shifting its output the same way. For a layer 𝐳 = 𝐂𝐱 + 𝐛 whose bias has the same number at every position, which the cyclic shift leaves alone, the demand is the equation

图 38.1. 在一个六元环上：循环移位 𝐒，它最后那个 1 绕回原位；一个与它可交换的矩阵，沿每条绕回的对角线取值恒定；以及局部的那个矩阵，只有三层，其余全为 0。环上的一个模式无论处在什么位置都表示同一件事。因此，用来寻找模式的层应当同等对待每个位置：先把输入沿环移位再施加这一层，应当等同于先施加这一层再把输出同样移位。对一层 𝐳 = 𝐂𝐱 + 𝐛 而言，若它的偏置在每个位置都取相同的数——循环移位对此不加改变——那么这个要求就是方程


𝐂𝐒 = 𝐒𝐂.

The equation decides which entries of𝐂are free, and the columns of 𝐂 show how. The cyclic shift moves each standard basis vector to the next, 𝐒𝐞𝑗 = 𝐞𝑗+1, with 𝐞𝑛 going around to 𝐞1 . Applied to 𝐞𝑗 , the left side of the equation gives 𝐂𝐒𝐞𝑗 = 𝐂𝐞𝑗+1, column 𝑗 + 1 of 𝐂, and the right side gives 𝐒𝐂𝐞𝑗 , column 𝑗 of 𝐂 moved one place along the ring, so that each column of 𝐂 is the column before it, shifted, and the whole matrix is fixed by its first column, (𝑐0 , 𝑐1 , … , 𝑐𝑛−1) T . Since 𝐒 𝑘 𝐞1 = 𝐞𝑘+1, the matrix 𝑐0 𝐈 + 𝑐1𝐒 + ⋯ + 𝑐𝑛−1𝐒 𝑛−1 has the same first column, and it commutes with 𝐒, as every power of 𝐒 does, so its later columns follow by the same shifting and the two matrices agree: 𝐂 = 𝑐0 𝐈 + 𝑐1 𝐒 + 𝑐2 𝐒 2 + ⋯ + 𝑐𝑛−1 𝐒 𝑛−1 , with 𝑛 parameters where a general matrix has 𝑛 2 . Each power 𝐒 𝑘 has its 1s along a single diagonal, 𝑘 places below the main one and wrapping around the ring, so a matrix that commutes with the cyclic shift is constant along each of its wrapped diagonals. Treating every position alike is a set of equalities among the entries. To respect a symmetry, a layer must commute with it. The second constraint is a set of zeros. A pattern in a picture or a sound is local, made of neighbors, and if each output depends only on the inputs within one place of it, only the main diagonal and the two beside it survive:

这个方程决定了 𝐂 中哪些条目是自由的，而 𝐂 的各列说明了原因。循环移位把每个标准基向量移到下一个：𝐒𝐞𝑗 = 𝐞𝑗+1，其中 𝐞𝑛 绕回 𝐞1。作用于 𝐞𝑗 时，方程左边给出 𝐂𝐒𝐞𝑗 = 𝐂𝐞𝑗+1，即 𝐂 的第 𝑗 + 1 列；右边给出 𝐒𝐂𝐞𝑗 ，即 𝐂 的第 𝑗 列沿环移动一个位置。因此 𝐂 的每一列都是前一列的移位，整个矩阵由它的第一列 (𝑐0 , 𝑐1 , … , 𝑐𝑛−1) T 决定。由于 𝐒 𝑘 𝐞1 = 𝐞𝑘+1，矩阵 𝑐0 𝐈 + 𝑐1𝐒 + ⋯ + 𝑐𝑛−1𝐒 𝑛−1 与它有相同的第一列，并且像 𝐒 的每个幂一样与 𝐒 可交换，所以它后面的各列也按同样的移位得出，两个矩阵一致：𝐂 = 𝑐0 𝐈 + 𝑐1 𝐒 + 𝑐2 𝐒 2 + ⋯ + 𝑐𝑛−1 𝐒 𝑛−1 ，只有 𝑛 个参数，而一般矩阵有 𝑛 2 个。𝐒 的每个幂 𝐒 𝑘 的 1 都位于单条对角线上，在主对角线下方 𝑘 个位置并绕环回绕，因此与循环移位可交换的矩阵，沿每条绕回的对角线取值恒定。同等对待每个位置，就是条目之间的一组相等关系。要尊重一种对称性，层就必须与它可交换。第二个约束是一组 0。图片或声音中的模式是局部的，由邻居构成；如果每个输出只依赖它前后一个位置之内的输入，那么只剩下主对角线及其两侧的两条：


𝐂 = 𝑟 𝐒−1 + 𝑞 𝐈 + 𝑝 𝐒 = \[ 𝑞 𝑟 𝑝 𝑝 𝑞 𝑟 𝑝 𝑞 𝑟 𝑝 𝑞 𝑟 𝑝 𝑞 𝑟 𝑟 𝑝 𝑞 \]

,

shown for 𝑛 = 6, with blanks for 0s: three parameters, whatever the length of the ring. The output at position 𝑖 is 𝑝 𝑥𝑖−1 + 𝑞 𝑥𝑖 + 𝑟 𝑥𝑖+1, the same three numbers applied to every

，这里对 𝑛 = 6 展示，空白处代表 0：无论环有多长，都只有三个参数。位置 𝑖 的输出是 𝑝 𝑥𝑖−1 + 𝑞 𝑥𝑖 + 𝑟 𝑥𝑖+1，同样的三个数施加于每一个


288


<!-- Page 297 -->
![page 297](images/image-320.png)

best iary

window of three, and these three numbers are the layer’s filter. Applying such a layer is called convolution. With 𝑝 = −1, 𝑞 = 0 and 𝑟 = 1 the output is 𝑥𝑖+1 − 𝑥𝑖−1, which is 0 wherever the signal is level and nonzero beside each step from one level to another: on a ring of eight, the signal (0, 0, 0, 1, 1, 1, 0, 0)T comes out as (0, 0, 1, 1, 0, −1, −1, 0)T , marking the two ends of the block of 1s.

三个数的窗口，而这三个数就是这一层的滤波器。施加这样一层称为卷积。取 𝑝 = −1、𝑞 = 0、𝑟 = 1 时，输出是 𝑥𝑖+1 − 𝑥𝑖−1：信号平稳之处它为 0，在每个电平跳变的旁边则非 0；在八元环上，信号 (0, 0, 0, 1, 1, 1, 0, 0)T 变成 (0, 0, 1, 1, 0, −1, −1, 0)T ，标出了那一段 1 的两端。


0 0 0 1 1 1 0 0

𝐱 0 0 1 1 0 −1 −1 0

𝐂𝐱 𝐂

figure 38.2. The filter −1, 0, 1 on the ring of eight, read clockwise from the top: 1 black, 0 grey, −1 pale. Backpropagation needs no new rule for the equalities. Each of the three parameters 𝑝, 𝑞 and 𝑟 is used at every position of the ring, and where a value is used more than once its rates add: the rate for 𝑞 is the sum, over all 𝑛 positions, of the rate that a separate parameter at that one position would have received. A filter learns from every window at once. The same matrices can be reached a second way, by averaging any matrix 𝐂 over all the cyclic shifts, 𝐂 =̄ 1 𝑛 𝑛−1 ∑ 𝑘=0 𝐒 −𝑘 𝐂 𝐒𝑘 .

图 38.2. 八元环上 −1、0、1 的滤波器，从顶端顺时针读取：1 为黑，0 为灰，−1 为浅色。反向传播对相等关系不需要新规则。三个参数 𝑝、𝑞 和 𝑟 每一个都在环的所有位置上使用，而一个值被多次使用时，它的梯度会相加：𝑞 的梯度是在全部 𝑛 个位置上，若该位置各有一个独立参数本来会收到的梯度之和。一个滤波器同时从每个窗口中学习。这些矩阵还有第二种得到方式：把任意矩阵 𝐂 对所有循环移位取平均，𝐂 =̄ 1 𝑛 𝑛−1 ∑ 𝑘=0 𝐒 −𝑘 𝐂 𝐒𝑘 。


Then 𝐒 −1𝐂𝐒̄ is the same sum with every 𝑘 raised by one, and since 𝐒 𝑛 = 𝐈 the raised sum runs over the same terms in another order, so that 𝐒 −1𝐂𝐒 = ̄ 𝐂̄ , and multiplying on the left by 𝐒 gives 𝐂𝐒 = 𝐒 ̄ 𝐂̄ . The average commutes with the cyclic shift, so its diagonals are constant. Applied to the rates of a layer whose entries are all free, the same average gives the rates of the shared parameters, each divided by 𝑛.

于是 𝐒 −1𝐂𝐒̄ 是把每个 𝑘 都加一后的同一个和式；由于 𝐒 𝑛 = 𝐈，提升后的和式只是以另一种顺序遍历同样的项，所以 𝐒 −1𝐂𝐒 = ̄ 𝐂̄ ，左乘 𝐒 得 𝐂𝐒 = 𝐒 ̄ 𝐂̄ 。这个平均值与循环移位可交换，所以它的对角线取值恒定。把一个所有条目都自由的层的梯度拿来施加同样的平均，就得到共享参数的梯度，每个都除以 𝑛。


figure 38.3. A four, filtered by \[−1 0 1\] along its rows (center) and down its columns (right): lighter than the grey of zero where negative, darker where positive. The same averaging was the device of Minsky and Papert’s proof about parity. They averaged a machine’s pre-activation over every shuffle of the pixels, which forced each pixel to carry the same coefficient as every other pixel, each pair the same as every other pair, and so on, because parity does not care which pixels are inked. Here the shuffles are the cyclic shifts, and the forced equalities are the constant diagonals. Their book also studied machines whose units each look only at a patch of small diameter, and those supply the other half, the zeros. A layer of convolution is a row of units of the kind Perceptrons analyzed, each looking at a small window, with coefficients made equal by a symmetry. What those machines lacked was a middle that could be taught, and many such middles stacked one on another.

图 38.3. 一个 4，沿各行（中）和沿各列（右）用 \[−1 0 1\] 滤波：负值处比代表 0 的灰色更浅，正值处更深。同样的平均手法是明斯基（Minsky）和帕珀特（Papert）关于奇偶性证明的关键。他们把一台机器的激活前值对像素的每一种 shuffle 取平均，这就迫使每个像素携带与每个其他像素相同的系数，每一对与每一对其他对相同，如此等等，因为奇偶性并不在意哪些像素被着色。这里的 shuffle 就是循环移位，而被迫的相等就是恒定对角线。他们的书还研究了这样的机器：每个单元只看一个小直径的区块——这提供了另一半，即那些 0。卷积层就是一行《感知机》所分析的那种单元，每个看一个小窗口，系数因对称性而相等。那些机器缺少的是一个可以被训练的中间层，以及许多这样的中间层一层层堆叠起来。


289

<!-- Image omitted -->


<!-- Page 298 -->
![page 298](images/image-321.png)
![page 298](images/image-322.png)

chapter 38

figure 38.4. The first layer’s eight 5 × 5 filters (top, lighter than the grey of zero where negative), and what each makes of the four (bottom).

图 38.4. 第一层的八个 5 × 5 滤波器（上，负值处比代表 0 的灰色更浅），以及每一个对 4 产生的效果（下）。


stenc ils

模板


A picture is a grid, and with its left edge joined to its right and its top to its bottom, it has cyclic shifts in two directions, across and down. A layer that commutes with both and depends only on a small window applies one small square of numbers, a filter of 3 × 3 or 5 × 5, at every position of the picture. The filter that takes each pixel’s right neighbor minus its left neighbor turns a four into a map of its upright strokes, positive along one side of each stroke and negative along the other, and the same filter turned on its side finds the crossbar.

一幅图是一个网格，把它的左边与右边、上边与下边接起来，它就在两个方向上都有循环移位：横向和纵向。一个与两者都可交换、且只依赖小窗口的层，会在图片的每个位置施加同一个小数字方阵——一个 3 × 3 或 5 × 5 的滤波器。取每个像素的右邻居减去左邻居的滤波器，会把一个 4 变成它竖直笔画的图：每条笔画的一侧为正，另一侧为负；把同一个滤波器侧过来，就能找到横杠。


picture first map second map

figure 38.5. Two layers of 3 × 3 filters. A unit of the second map reads a window of the first (dark), each unit of which (outlined) reads a window of the picture, so it depends on a 5 × 5 patch (light). A layer of convolution applies several filters at once, each producing its own map, so that the output is a stack of pic tures, one for each filter, and the next layer’s filters read all the maps of the stack together. Each layer widens the window, for a unit two layers of 3 × 3 filters deep depends on a 5 × 5 patch of the picture, and after 𝐿 such layers on a patch 2𝐿 + 1 pixels across, so a few layers of small win dows reach across the whole picture. Be tween layers it is common to keep only the largest number in each 2 × 2 block of every map, which halves the width and height of the maps, widens the windows faster, and makes a shift by one pixel matter less. Keeping the largest is not an affine function, though backpropagation passes through it as easily as through a ReLU: the sensitivity goes back to the entry that was kept, and the others receive none. A picture is not a ring, and at its borders, and after the maps are thinned, the layers commute with shifts only approximately. The equalities are imposed all the same. For the fours and nines, a layer of eight filters of 5 × 5, each applied wherever it fits inside the 28 × 28 picture, makes eight maps of 24 × 24, and keeping the largest of each 2 × 2 block leaves 12 × 12. A layer of sixteen filters of 5 × 5, each reading all eight maps, makes sixteen maps of 8 × 8, thinned to 4 × 4. ReLUs follow each layer of filters, and a single output neuron reads the 4 × 4 × 16 = 256 numbers that remain. The network

图 38.5. 两层 3 × 3 滤波器。第二张图中的一个单元读取第一张图的一个窗口（深色），而其中每个单元（描边）又读取图片的一个窗口，因此它依赖一个 5 × 5 的区块（浅色）。卷积层同时施加多个滤波器，每个生成自己的图，于是输出是一叠图片，每个滤波器一张；下一层的滤波器一起读取这一叠的所有图。每一层都扩大窗口：深两层 3 × 3 滤波器的一个单元依赖图片的 5 × 5 区块，经过 𝐿 这样的层后依赖的是边长 2𝐿 + 1 像素的区块，所以少数几层小窗口就能跨越整幅图片。层与层之间，通常只保留每张图中每 2 × 2 区块里最大的那个数，这使图的宽高减半，让窗口扩大得更快，也使一个像素的移位变得不那么要紧。保留最大值不是仿射函数，但反向传播穿过它和穿过 ReLU 一样容易：敏感度回传给被保留的那个条目，其余条目得不到任何梯度。图片不是环，在它的边界处，以及在图被变薄之后，各层只在近似意义上与移位可交换。相等关系仍照旧施加。对于 4 和 9，一层八个 5 × 5 的滤波器——每个只要能放进 28 × 28 的图片就施加一次——生成八张 24 × 24 的图，保留每个 2 × 2 区块的最大值后剩下 12 × 12。再一层十六个 5 × 5 的滤波器，每个读取全部八张图，生成十六张 8 × 8 的图，变薄到 4 × 4。每层滤波器之后都有 ReLU，最后由一个输出神经元读取剩下的 4 × 4 × 16 = 256 个数。这个网络


290

<!-- Image omitted -->


<!-- Page 299 -->

best iary

has 3,681 parameters. Trained by descent with backpropagation on the same 11,791 digits as the eight ReLU neurons of the earlier network, it misjudged 8 of the 1,991 held back, in each of two runs from different random starts. The ladder now reads 239 for comparing each digit with the average four and the average nine, about sixty for a single trained neuron, 33 for eight ReLU neurons with 6,289 parameters, and 8 for a network with fewer parameters than that, whose matrices have millions of entries, nearly all of them set to 0 or made equal to others. Some of its first filters respond to upright strokes, some to the crossbar, some to slanted edges. Fukushima built a network of local windows repeated across the picture in 1980, though its layers were not trained by descent. LeCun and his colleagues at Bell Laboratories trained such a network by backpropagation in 1989 to read handwritten zip codes, and by 1998 their networks read all ten digits with fewer than one error in a hundred, and a system built on them was reading several million checks a day, in years when neural networks were out of fashion. In 2012 networks with five layers of convolution, trained on two of the chips made for drawing the pictures of video games, were set to sort photographs into a thousand kinds. Allowed five guesses for each photograph, the winning entry, an average of seven such networks, missed the right kind on 15.3 percent of the test photographs, against 26.2 percent for the best entry built any other way. After that year the networks were no longer out of fashion.

有 3,681 个参数。用与早先那个网络的八个 ReLU 神经元相同的 11,791 个数字，通过带反向传播的下降法训练，在两次不同随机起点的运行中，它都在保留的 1,991 个数字里判错了 8 个。现在的阶梯是：把每个数字与平均的 4 和平均的 9 比较为 239，单个训练好的神经元约为六十，八个 ReLU 神经元带 6,289 个参数为 33，而一个参数比它还少的网络为 8——它的矩阵有数百万个条目，几乎全被设为 0 或与其他条目相等。它最初的一些滤波器对竖直笔画有反应，一些对横杠，一些对斜边。福岛（Fukushima）在 1980 年构建了一个把局部窗口在图片上反复铺开的网络，不过它的各层不是用下降法训练的。LeCun 和他在贝尔实验室的同事在 1989 年用反向传播训练了这样一个网络来读取手写邮政编码；到 1998 年，他们的网络读取全部十个数字的错误率低于百分之一，而在神经网络不再流行的那些年里，基于它们的系统每天读取数百万张支票。2012 年，具有五层卷积、在两种为绘制电子游戏画面而制造的芯片上训练的网络，被用于对照片进行千类分类。每张照片允许五次猜测，获胜的参赛作品——七个这样网络的平均——在 15.3% 的测试照片上错过了正确类别，而用其他任何方法构建的最佳作品是 26.2%。那一年之后，网络不再过时。


currents

水流


A sentence, a recording or a day of prices is a stream, a sequence of columns 𝐱1 , 𝐱2 , … with no fixed length. A network for streams carries a column 𝐡𝑡 , its state, from each step to the next, and updates it by

一个句子、一段录音或一天的价格都是一条流——一列 𝐱1 , 𝐱2 , … 的列向量序列，没有固定长度。处理流的网络把一列 𝐡𝑡（它的状态）从每一步带到下一步，并按以下方式更新：


𝐡𝑡 = 𝜍(𝐳𝑡 ), 𝐳𝑡 = 𝐖𝐡𝑡−1 + 𝐔𝐱𝑡 + 𝐛.

The zeros are in what each step sees: the new state depends on the past only through the last state. The equalities are in time: the same 𝐖, 𝐔 and 𝐛 at every step, so that a pattern means the same thing early in the stream and late, and apart from the start of the stream the network commutes with a shift in time. A stream also reads its columns in order, so that hunter chases stag and stag chases hunter leave the network in different states. Unrolled, a stream of a hundred steps is a network a hundred layers deep in which every layer has the same weights. Jeffrey Elman’s networks of this kind, in 1990, learned to predict the next word of simple sentences. The depth is the trouble, and here it takes its plainest form. The sensitivity of the state at step 𝑡 to the state 𝑘 steps earlier is a product of 𝑘 factors diag(𝜍′ (𝐳𝑠 ))𝐖, one for each step 𝑠 in between, and every factor carries the same 𝐖. In a stack of layers with weights of their own, one layer can stretch what another shrinks; here a single matrix multiplies itself, and nothing can compensate. If the activation function is tanh, whose slope never exceeds 1, and the largest singular value of 𝐖 is 0.9, thirty steps shrink every sensitivity

0 出现在每一步能看到的东西里：新状态只通过上一个状态依赖过去。相等关系则体现在时间中：每一步都用同样的 𝐖、𝐔 和 𝐛，于是一个模式在流的早期和晚期都表示同一件事；除了流的起点之外，网络与时间移位可交换。流还按顺序读取它的各列，所以 hunter chases stag 和 stag chases hunter 会让网络处于不同的状态。展开后，一百步的流就是一百层深的网络，其中每一层的权重都相同。Jeffrey Elman 在 1990 年用这类网络学会了预测简单句子的下一个词。麻烦在于深度，而这里它呈现出最朴素的形式：第 𝑡 步的状态对 𝑘 步之前的状态的敏感度，是 𝑘 个因子 diag(𝜍′ (𝐳𝑠 ))𝐖 的乘积，中间每一步 𝑠 各有一个，而每个因子都带着同一个 𝐖。在每层各有自己权重的一叠层中，一层可以拉伸另一层压缩的东西；而这里是同一个矩阵不断自乘，没有什么能补偿。若激活函数是斜率从不超过 1 的 tanh，且 𝐖 的最大奇异值为 0.9，三十步会把每个敏感度缩小到


291


<!-- Page 300 -->
![page 300](images/image-323.png)

chapter 38

𝐖 𝐖 𝐖 𝐡0 𝐡1 𝐡2 𝐡3

𝐱1 𝐱2 𝐱3

figure 38.6. A stream unrolled, the same 𝐖, 𝐔 and 𝐛 at every step. The sensitivity of the last state to the first passes back through each.

图 38.6. 一条展开的流，每一步都用同样的 𝐖、𝐔 和 𝐛。最后一个状态对第一个状态的敏感度要逐个往回穿过每一步。


to at most 0.930 ≈ 0.04 of what it was, and the network can hardly learn to use what the stream said thirty steps back. A 𝐖 with larger singular values slows the fading and can make the product explode instead. Hochreiter’s analysis of 1991 was made for networks of exactly this kind, and in 1997 he and Jürgen Schmidhuber published a cure, the long short-term memory. Its cell carries a second column 𝐜𝑡 beside the state and updates it by adding:

至多原来的 0.930 ≈ 0.04，网络几乎无法学会利用流在三十步之前说的话。奇异值更大的 𝐖 会减缓衰减，却可能让乘积反而爆炸。Hochreiter 在 1991 年的分析正是针对这类网络做出的；1997 年，他和 Jürgen Schmidhuber 发表了一种疗法——长短期记忆（long short-term memory）。它的细胞在状态旁边带着第二列 𝐜𝑡，并通过加法更新它：


𝐜𝑡 = 𝐜𝑡−1 + diag(𝐢𝑡 ) 𝐠𝑡 ,

where 𝐠𝑡 is a candidate for what to write, squashed by tanh or a close cousin of it, and 𝐢 𝑡 is a column of numbers between 0 and 1 from sigmoids, saying how much of each entry to write. The state is read off the cell through tanh and one more column of sigmoids. Along the path from 𝐜𝑡−1 to 𝐜𝑡 the derivative is the identity matrix, with no 𝐖 and no activation function’s slope in it, so a sensitivity can travel back along that path over hundreds of steps without fading. A version from 2000 lets the cell forget as well, by scaling 𝐜𝑡−1 with sigmoids of its own before adding, and the derivative along the path stays near the identity wherever the network keeps those sigmoids near 1. In 2014 Sutskever, Vinyals and Le used such cells to translate English into French. One network read the English sentence, a word at a time, into a single column of fixed size, and a second network wrote the French from that column alone, so that every English sentence, short or long, had to pass through that one column. The network learned better when each English sentence was fed in backward, which put its first words close to the first words of the French.

其中 𝐠𝑡 是待写入内容的候选，由 tanh 或与之很接近的函数压扁；𝐢 𝑡 是由 sigmoid 给出的一列 0 到 1 之间的数，表示每个条目要写入多少。状态通过 tanh 和又一列 sigmoid 从细胞中读出。沿 𝐜𝑡−1 到 𝐜𝑡 的路径，导数是单位矩阵，其中没有 𝐖，也没有激活函数的斜率，所以敏感度能沿这条路径往回走过数百步而不衰减。2000 年的一个版本还让细胞可以遗忘：在相加之前用它自己的 sigmoid 缩放 𝐜𝑡−1；只要网络把那些 sigmoid 保持在 1 附近，路径上的导数就接近单位矩阵。2014 年，Sutskever、Vinyals 和 Le 用这样的细胞把英语翻译成法语。一个网络一次一个词地读英语句子，变成固定大小的单列；第二个网络仅凭那一列写出法语，于是每个英语句子，无论长短，都必须经过那一列。当每个英语句子倒着输入时，网络学得更好，因为这让它最初的几个词靠近法语最初的几个词。


webs

网


Some data come as a web: atoms joined by bonds, people joined by acquaintance, roads joined at towns. A graph is a set of nodes and the edges between them, and it is recorded in its adjacency matrix 𝐀, with a 1 in row 𝑖and column 𝑗 when nodes 𝑖and 𝑗 are joined and a 0 otherwise. Each node is given a column of numbers, and the columns set side by side form a matrix 𝐇, one column per node. With each node counted as its own neighbor, by 1s down the diagonal of 𝐀, and each column divided by its sum, the result is 𝐀̂ , and

有些数据以网的形式出现：由化学键连接的原子、由相识关系连接的人、在城镇交汇的道路。图是节点的集合以及节点之间的边，它记录在邻接矩阵 𝐀 中：当节点 𝑖 和 𝑗 相连时，第 𝑖 行第 𝑗 列为 1，否则为 0。每个节点被赋予一列数，这些列并排起来构成矩阵 𝐇，每个节点一列。把每个节点也算作它自己的邻居——在 𝐀 的对角线上填 1——再把每列除以它自己的和，得到的就是 𝐀̂ ，而


292


<!-- Page 301 -->
![page 301](images/image-324.png)
![page 301](images/image-325.png)

best iary

column 𝑗 of 𝐇𝐀̂ is the average of the columns of node 𝑗 and its neighbors. A round of message passing is 𝐇 ← 𝜍(𝐖𝐇𝐀) ∶ ̂

𝐇𝐀̂ 的第 𝑗 列是节点 𝑗 及其邻居各列的平均。一轮消息传递是 𝐇 ← 𝜍(𝐖𝐇𝐀) ∶ ̂


every node averages what its neighbors hold, and passes the average through one layer, with the same 𝐖 at every node.

每个节点平均它的邻居所持有的内容，并把这个平均送过一层，每个节点都用同一个 𝐖。


1

2

3 4 5 6

figure 38.7. A graph of six nodes. Node 5 is joined to nodes 1, 4 and 6. The zeros are the missing edges, since a node’s new column depends only on its neighbors, the equality is the single 𝐖, and the symmetry they respect is the freedom to number the nodes in any order. Renumbering the nodes by a permutation matrix 𝐏, a matrix with a single 1 in each row and each column, rearranges the columns of 𝐇, giving 𝐇𝐏, and turns the averaged adjacency matrix into 𝐏 T𝐀𝐏̂ . A permutation matrix is orthogonal, since its columns are the standard basis vectors in another order, so 𝐏𝐏T = 𝐈, and 𝐖(𝐇𝐏)(𝐏T𝐀𝐏) = 𝐖𝐇 ̂ 𝐀 𝐏. ̂

图 38.7. 一个有六个节点的图。节点 5 与节点 1、4 和 6 相连。那些 0 就是缺失的边，因为一个节点的新列只依赖它的邻居；相等关系就是那唯一的 𝐖；而它们尊重的对称性，是可以用任意顺序给节点编号的自由。用置换矩阵 𝐏 给节点重新编号——每行每列恰有一个 1 的矩阵——会重排 𝐇 的各列，得到 𝐇𝐏，并把取平均后的邻接矩阵变成 𝐏 T𝐀𝐏̂ 。置换矩阵是正交的，因为它的列是换了顺序的标准基向量，所以 𝐏𝐏T = 𝐈，而 𝐖(𝐇𝐏)(𝐏T𝐀𝐏) = 𝐖𝐇 ̂ 𝐀 𝐏。̂


The activation function acts entry by entry, so it does not care how the columns are arranged. With the nodes renumbered, the round of message passing gives the same answer, renumbered: the layer commutes with every renumbering.

激活函数逐条目作用，所以它不在意各列如何排列。节点重新编号后，这一轮消息传递给出相同的答案，只是编号也跟着重排：该层与任何重新编号都可交换。


𝚨̂ 𝚨̂ 2 𝚨̂ 3

figure 38.8. 𝚨̂ , 𝚨̂ 2 and 𝚨̂ 3 for the graph, grey where nonzero. Column 6 holds the nodes that node 6 depends on after one, two and three rounds. Each round carries information one edge further. The entry of 𝐀 2 in row 𝑖and column 𝑗 is the sum over all nodes 𝑚 of 𝐴𝑖𝑚𝐴𝑚𝑗, which counts the nodes joined to both, that is, the walks of two steps from 𝑖 to 𝑗, and in the same way 𝐀 𝑘 counts the walks of 𝑘 steps. Since 𝐀̂ also counts each node as its own neighbor, a walk may pause, and the entries of 𝐀̂ 𝑘 are nonzero ex actly for the pairs of nodes joined by some walk of at most 𝑘 steps. In the graph of six nodes, node 6 depends after one round on itself and node 5, after two rounds on nodes 1 and 4 as well, and after three on all the rest. Justin Gilmer and his colleagues showed in 2017 that a few rounds of message passing, trained on molecules, predict their chemical properties well. The network learns what each round should compute, while the graph is supplied with the data, and the network has no say in it.

图 38.8. 这个图的 𝚨̂ 、𝚨̂ 2 和 𝚨̂ 3，非零处为灰色。第 6 列存放节点 6 在一轮、两轮和三轮之后所依赖的节点。每一轮把信息沿一条边传得更远。𝐀 2 的第 𝑖 行第 𝑗 列的条目是对所有节点 𝑚 的 𝐴𝑖𝑚𝐴𝑚𝑗 求和，它数出同时与 𝑖 和 𝑗 相连的节点，也就是从 𝑖 到 𝑗 的两步游走；同样地，𝐀 𝑘 数出 𝑘 步游走。由于 𝐀̂ 也把每个节点算作它自己的邻居，游走可以停留，而 𝐀̂ 𝑘 的条目恰好在那些由至多 𝑘 步的某条游走连接的节点对上非零。在这个六节点图中，节点 6 在一轮后依赖它自己和节点 5，两轮后还依赖节点 1 和 4，三轮后依赖其余所有节点。Justin Gilmer 及其同事在 2017 年表明，在分子上训练的少数几轮消息传递，能很好地预测它们的化学性质。网络学习每一轮该计算什么，而图是随数据一同提供的，网络对此没有发言权。


293


<!-- Page 302 -->

chapter 38

f ield gu ide

野外指南


habitat zeros equalities commutes with

no shape none none nothing in particular grid outside a small window one filter at every position cyclic shifts stream all but the last state and the new input one cell at every step shifts in time

web all but the neighbors one 𝐖 at every node renumberings

The hourglass is not a row of the table but a shape that any row can take. The translator of 2014 was a stream narrowed to a single column and widened again. For a picture the choice of zeros and equalities is easy, since an eye in a peacock’s tail is recognized as an eye wherever it sits, and for a molecule it is easy, since nobody numbers atoms in any particular order. For a sentence the choice was a stream: one cell at every step, and the past reached only through the last state.

沙漏不是表中的一行，而是任何一行都可以采取的一种形状。2014 年的翻译器是一条收窄到单列又重新变宽的流。对图片而言，0 和相等的选择很容易，因为孔雀尾巴上的眼睛无论长在哪里都被认作眼睛；对分子而言也很容易，因为没人按某种特定顺序给原子编号。对一个句子而言，选择就是流：每一步一个细胞，过去只能通过最后一个状态触及。


294


<!-- Page 303 -->

39
