# Lines & Layers
线与层

N otation gives out long before the mathematics does, and in this book it first gives out at the step from one neuron to many. One neuron’s pre-activation fits on a single line of the page, and a hundred of them do not. Suppose a picture of a handwritten digit, 28 pixels on a side, arrives as a vector 𝐱 of 𝑛 = 784 grey levels and is handed to a layer of 100 neurons, all reading the same input. Neuron 𝑖 has its own weight vector 𝐰𝑖 and its own bias 𝑏𝑖 , and it computes

记法远远早于数学本身耗尽，而在这本书里，它首先在从单个神经元跨向多个神经元的这一步上耗尽。一个神经元的预激活值能写在书页的一行之内，而一百个神经元的就写不下了。设想一幅手写数字的图像，每边 28 个像素，以一个含 𝑛 = 784 个灰度值的向量 𝐱 的形式到达，并被交给一个由 100 个神经元组成的层，它们全都读取同一个输入。神经元 𝑖 有它自己的权重向量 𝐰𝑖 和它自己的偏置 𝑏𝑖 ，它计算

𝑧𝑖 = 𝐰𝑖 ⋅ 𝐱 + 𝑏𝑖 = 𝑤𝑖1𝑥1 + 𝑤𝑖2𝑥2 + ⋯ + 𝑤𝑖,784 𝑥784 + 𝑏𝑖 ,

one such equation for each 𝑖 from 1 to 100. Every weight now needs two subscripts, one naming the neuron that owns it and one naming the input it multiplies, and there are 78,400 of them in this single layer, with a hundred biases besides. The wiring diagram, in which every input reaches every neuron, is a weave too dense to draw at full size; Figure 14.1 shows it at the scale of four inputs and three neurons, and already it has twelve edges. The connections have outrun the alphabet.

对于从 1 到 100 的每一个 𝑖，都有这样一个方程。现在每个权重都需要两个下标，一个标明拥有它的神经元，一个标明它所相乘的输入，仅在这一层中就有 78,400 个权重，此外还有一百个偏置。那种每个输入都连到每个神经元的接线图，是一幅密到无法按全尺寸画出的织锦；图 14.1 以四个输入和三个神经元的尺度展示它，而它已经有十二条边了。连接数已经超出了字母表所能提供的。

𝑥1 𝑥2 𝑥3 𝑥4 𝑧1 𝑧2 𝑧3

𝑤21, … , 𝑤24

figure 14.1. Every input wired to every neuron. One neuron’s weights will become one row of a matrix. The way out is to stop writing the equations one at a time and to arrange the numbers instead, setting the weights in a rectangle whose row 𝑖 holds the weights of neuron 𝑖, so that column 𝑗 holds every weight attached to input 𝑗. Matrices. A matrix is a rectangular array of num bers. A matrix with 𝑚 rows and 𝑛 columns is an 𝑚 × 𝑛 matrix, and the entry in row 𝑖 and column 𝑗 is written 𝑎𝑖𝑗: row first, column second, always. The weights of the layer form a 100 × 784 matrix 𝐖, with one row per neuron and one column per input, so that the shape of the matrix records the shape of the wiring. Each neuron takes the dot product of its own row with the input, and the answers, computed at once and stacked, form a single vector.

图 14.1. 每个输入都连到每个神经元。一个神经元的权重将成为矩阵的一行。出路在于不再一次写一个方程，而是把这些数排列起来，把权重放进一个矩形中，其第 𝑖 行存放神经元 𝑖 的权重，而第 𝑗 列存放所有连到输入 𝑗 的权重。矩阵。矩阵是数的矩形阵列。一个有 𝑚 行 𝑛 列的矩阵是一个 𝑚 × 𝑛 矩阵，位于第 𝑖 行第 𝑗 列的元素记作 𝑎𝑖𝑗：始终是先行后列。这一层的权重构成一个 100 × 784 的矩阵 𝐖，每个神经元占一行，每个输入占一列，于是矩阵的形状记录下接线的形状。每个神经元取自己那一行与输入的点积，这些结果被一次性算出并堆叠起来，形成一个单独的向量。

91 vi · 55


<!-- Page 100 -->
![page 100](images/image-100.png)
![page 100](images/image-101.png)

chapter 14

The matrix-vector product. For an 𝑚 × 𝑛 matrix 𝐀 and a vector 𝐱 with 𝑛 entries, the product 𝐀𝐱 is the vector with 𝑚 entries whose 𝑖-th entry is the dot product of row 𝑖 of 𝐀 with 𝐱: (𝐀𝐱)𝑖 = 𝑛 ∑ 𝑗=1 𝑎𝑖𝑗 𝑥𝑗 = 𝑎𝑖1𝑥1 + 𝑎𝑖2𝑥2 + ⋯ + 𝑎𝑖𝑛𝑥𝑛 .

矩阵—向量乘积。对于一个 𝑚 × 𝑛 矩阵 𝐀 和一个含 𝑛 个分量的向量 𝐱，乘积 𝐀𝐱 是一个含 𝑚 个分量的向量，其第 𝑖 个分量是 𝐀 的第 𝑖 行与 𝐱 的点积：(𝐀𝐱)𝑖 = 𝑛 ∑ 𝑗=1 𝑎𝑖𝑗 𝑥𝑗 = 𝑎𝑖1𝑥1 + 𝑎𝑖2𝑥2 + ⋯ + 𝑎𝑖𝑛𝑥𝑛 。

For instance,

例如，

\[ 2 −1 3 0 4 1 \] ( 1 2 5 ) = ( 2 ⋅ 1 + (−1) ⋅ 2 + 3 ⋅ 5 0 ⋅ 1 + 4 ⋅ 2 + 1 ⋅ 5 ) = ( 15 13 ) .

The number of columns of the matrix must equal the number of entries of the vector, since otherwise the dot products cannot be formed, and the answer has as many entries as the matrix has rows. Each row, laid against the input in turn, reports how well the two agree: a matrix-vector product is many dot products, taken at once. With the biases gathered into a vector 𝐛, the hundred equations of the layer, each of 785 terms, condense to one, which stands beside the first equation of high-school algebra as its heir: 𝑦 = 𝑚 𝑥 + 𝑏 𝐳 = 𝐖𝐱 + 𝐛.

矩阵的列数必须等于向量的分量数，否则点积无法构成，而结果的分量数与矩阵的行数相同。每一行依次与输入比对，报告两者吻合得有多好：矩阵—向量乘积就是一次性取许多点积。把偏置收进一个向量 𝐛 之后，这一层的那一百个方程（每个含 785 项）压缩成一个，它作为继承者站在中学代数的第一个方程旁边：𝑦 = 𝑚 𝑥 + 𝑏 𝐳 = 𝐖𝐱 + 𝐛。

= + 𝐳 𝐖 𝐱 𝐛

figure 14.2. 𝐳 = 𝐖𝐱 + 𝐛 for three neurons and five inputs. One row, dotted with the input, plus its bias, gives one entry. On the left a number goes in and a number comes out, and between them stand one multipli cation and one addition: slope times input, plus intercept. On the right a vector goes in and a vec tor comes out, of different sizes if the layer pleases, and between them stand one multiplication and one addition. The slope has grown into a matrix and the intercept into a vector, and nothing else has changed. From this likeness to a line the arithmetic of matrices takes its name, linear algebra.1 A deep network, then, is a stack of such layers, the output of each passed through an activation function before it is handed to the next, and every part of that description is now in hand except one: the new slope is not a number, and nobody has yet said what arithmetic it obeys.

图 14.2. 三个神经元、五个输入下的 𝐳 = 𝐖𝐱 + 𝐛。一行与输入作点积，再加上它的偏置，给出一个分量。左边进去一个数，出来一个数，两者之间是一次乘法和一次加法：斜率乘以输入，再加截距。右边进去一个向量，出来一个向量，若这一层愿意，二者大小可以不同，两者之间同样是一次乘法和一次加法。斜率已长成一个矩阵，截距已长成一个向量，此外别无改变。矩阵算术正是从这种与直线的相似中得名，叫作线性代数。1 于是，一个深度网络就是这样一些层的堆叠，每一层的输出在交给下一层之前都要经过一个激活函数，而这段描述中的每一部分如今都已掌握，只差一件：这个新的斜率不是一个数，还没有人说过它遵循怎样的算术。

shortcut
捷径

Layers come in sequence, each reading what the one before it has written. With the activation functions set aside for a moment, and the biases with them, only the slopes

各层依次排列，每一层读取前一层写下的东西。暂且把激活函数搁到一边，连偏置也一起搁下，只剩斜率

1The purist reserves the word linear for lines through the origin, where the intercept is zero, and calls 𝑦 = 𝑚𝑥 + 𝑏 affine; the purist is followed here only when the distinction matters.

1严格派把“线性”一词留给过原点的直线，即截距为零者，而把 𝑦 = 𝑚𝑥 + 𝑏 称为仿射；本书只在这种区别要紧时才追随严格派。

92


<!-- Page 101 -->
![page 101](images/image-102.png)
![page 101](images/image-103.png)
![page 101](images/image-104.png)

l ines & layers

𝐁 𝐀 = 𝐀𝐁 𝐱 𝐁𝐱 𝐀(𝐁𝐱) 𝐱 (𝐀𝐁)𝐱

figure 14.3. Two layers, 𝚩 and then 𝚨, or one, 𝚨𝚩.

图 14.3. 两层，先是 𝚩 后是 𝚨，或者一层，𝚨𝚩。

remain. An input 𝐱 with 𝑝 entries passes through a first layer with an 𝑛 × 𝑝 matrix 𝐁, and the result passes through a second layer with an 𝑚 × 𝑛 matrix 𝐀:

留存下来。一个含 𝑝 个分量的输入 𝐱 先经过一个带 𝑛 × 𝑝 矩阵 𝐁 的第一层，结果再经过一个带 𝑚 × 𝑛 矩阵 𝐀 的第二层：

𝐱 ⟼ 𝐁𝐱 ⟼ 𝐀(𝐁𝐱). The matrix written nearest the input acts first, so that the order on the page runs opposite to the order of events. The question is whether some single matrix carries 𝐱 the whole way, from 𝑝 entries to 𝑚, in one step. Entry 𝑖 of 𝐀(𝐁𝐱) is the dot product of row 𝑖 of 𝐀 with the vector 𝐁𝐱, and entry 𝑘 of 𝐁𝐱 is in turn the dot product of row 𝑘 of 𝐁 with 𝐱, so that

𝐱 ⟼ 𝐁𝐱 ⟼ 𝐀(𝐁𝐱)。写得离输入最近的矩阵先起作用，于是书页上的顺序与事件的顺序相反。问题是是否存在某个单独的矩阵，能一步把 𝐱 从 𝑝 个分量一路带到 𝑚 个分量。𝐀(𝐁𝐱) 的第 𝑖 个分量是 𝐀 的第 𝑖 行与向量 𝐁𝐱 的点积，而 𝐁𝐱 的第 𝑘 个分量又是 𝐁 的第 𝑘 行与 𝐱 的点积，因此

(𝐀(𝐁𝐱)) 𝑖 = 𝑛 ∑ 𝑘=1 𝑎𝑖𝑘 (𝐁𝐱)𝑘 = 𝑛 ∑ 𝑘=1 𝑎𝑖𝑘 𝑝 ∑ 𝑗=1 𝑏𝑘𝑗 𝑥𝑗 = 𝑝 ∑ 𝑗=1 ( 𝑛 ∑ 𝑘=1 𝑎𝑖𝑘 𝑏𝑘𝑗)𝑥𝑗 .

The last step only regroups a finite sum, collecting every term that multiplies 𝑥𝑗 , one term 𝑎𝑖𝑘 𝑏𝑘𝑗 𝑥𝑗 from each 𝑘. What remains has the form of a matrix-vector product: a matrix whose entry in row 𝑖and column 𝑗 is the number in parentheses, applied to 𝐱. The arithmetic has chosen the definition, and the number in parentheses is a dot product, row 𝑖 of 𝐀 against column 𝑗 of 𝐁.

最后一步只是把一个有限和重新分组，收集每一个乘有 𝑥𝑗 的项，即来自每个 𝑘 的一项 𝑎𝑖𝑘 𝑏𝑘𝑗 𝑥𝑗。剩下的东西具有矩阵—向量乘积的形式：一个矩阵，其第 𝑖 行第 𝑗 列的元素就是括号里的那个数，作用于 𝐱。算术已经选定了这个定义，而括号里的那个数是一个点积，即 𝐀 的第 𝑖 行对 𝐁 的第 𝑗 列。

The matrix product. For an 𝑚 × 𝑛 matrix 𝐀 and an 𝑛 × 𝑝 matrix 𝐁, the product 𝐀𝐁 is the 𝑚 × 𝑝 matrix whose entry in row 𝑖and column 𝑗 is the dot product of row 𝑖 of 𝐀 with column 𝑗 of 𝐁:

矩阵乘积。对于一个 𝑚 × 𝑛 矩阵 𝐀 和一个 𝑛 × 𝑝 矩阵 𝐁，乘积 𝐀𝐁 是一个 𝑚 × 𝑝 矩阵，其第 𝑖 行第 𝑗 列的元素是 𝐀 的第 𝑖 行与 𝐁 的第 𝑗 列的点积：

(𝐀𝐁)𝑖𝑗 = 𝑛 ∑ 𝑘=1 𝑎𝑖𝑘 𝑏𝑘𝑗 = 𝑎𝑖1𝑏1𝑗 + 𝑎𝑖2𝑏2𝑗 + ⋯ + 𝑎𝑖𝑛𝑏𝑛𝑗.

With this definition 𝐀(𝐁𝐱) = (𝐀𝐁)𝐱 for every 𝐱, as it was built to ensure. The product is the composition of the two layers, 𝐁 first and then 𝐀, written as a single matrix. The dot product of a row of 𝐀 with a column of 𝐁 makes sense only when the two have the same size, which is to say when 𝐀 has as many columns as 𝐁 has rows. The shape rule records this: (𝑚 × 𝑛) (𝑛 × 𝑝) = (𝑚 × 𝑝).

有了这个定义，对每个 𝐱 都有 𝐀(𝐁𝐱) = (𝐀𝐁)𝐱，这正是它当初被构造出来所要保证的。乘积就是这两层的复合，先 𝐁 后 𝐀，写成一个单独的矩阵。𝐀 的一行与 𝐁 的一列的点积只有在两者长度相同时才有意义，也就是说，当 𝐀 的列数等于 𝐁 的行数时。形状规则记录了这一点：(𝑚 × 𝑛) (𝑛 × 𝑝) = (𝑚 × 𝑝)。

The inner dimensions must agree, and then they vanish, while the outer dimensions frame the result. In a network the rule is no constraint at all, since the 𝑛 outputs of one layer are the 𝑛 inputs of the next, and the matrices fit because the wiring does. A vector with 𝑛 entries is itself a matrix of shape 𝑛 × 1, a single column, and the matrix-vector product is nothing other than the case 𝑝 = 1.

内侧的两个维数必须一致，随后它们便消失，而外侧的维数框定了结果。在网络中这条规则根本不构成约束，因为一层的 𝑛 个输出正是下一层的 𝑛 个输入，矩阵之所以吻合，是因为接线吻合。一个含 𝑛 个分量的向量本身就是一个形状为 𝑛 × 1 的矩阵，即单独一列，而矩阵—向量乘积无非就是 𝑝 = 1 的情形。

93


<!-- Page 102 -->
![page 102](images/image-105.png)
![page 102](images/image-106.png)
![page 102](images/image-107.png)
![page 102](images/image-108.png)
![page 102](images/image-109.png)

chapter 14

𝐀 𝑚 × 𝑛 𝐁 𝑛 × 𝑝

𝐀𝐁 𝑚 × 𝑝 row 𝑖 col. 𝑗

figure 14.4. The corner picture: entry (𝑖, 𝑗) of 𝚨𝚩 sits where row 𝑖 meets column 𝑗. Computing by hand goes most smoothly when the matrices are arranged on the page so that the dot products line up of their own accord. The matrix 𝐀 goes at the left, 𝐁 above and to the right, and the corner where they meet stays empty, with room for 𝑚 rows and 𝑝 columns. Entry (𝑖, 𝑗) of the product belongs at the crossing of row 𝑖 of 𝐀, read across, with column 𝑗 of 𝐁, read down, as in Figure 14.4. The corner fills in square by square, each square the meeting place of the one row and the one column that pass through it. Here is a product computed in full:

图 14.4. 角落图：𝚨𝚩 的第 (𝑖, 𝑗) 个元素坐在第 𝑖 行与第 𝑗 列相交之处。当矩阵在书页上这样摆放、使点积自行对齐时，手算最为顺畅。矩阵 𝐀 放在左边，𝐁 放在上方偏右，两者相接的角落留空，容得下 𝑚 行和 𝑝 列。乘积的第 (𝑖, 𝑗) 个元素应放在 𝐀 的第 𝑖 行（横向读）与 𝐁 的第 𝑗 列（纵向读）的交叉处，如图 14.4。角落一格一格地被填满，每一格都是穿过它的那一行与那一列的相会之处。下面给出一个完整算出的乘积：

\[ 1 2 3 4 \] \[ 5 6 7 8 \] = \[ 1 ⋅ 5 + 2 ⋅ 7 1 ⋅ 6 + 2 ⋅ 8 3 ⋅ 5 + 4 ⋅ 7 3 ⋅ 6 + 4 ⋅ 8 \]

= \[ 19 22 43 50 \].

Four entries, four dot products, each of length two.

四个元素，四个点积，每个长度为二。

𝐗

𝐖 𝐖𝐗

figure 14.5. A batch as the columns of 𝚾. Each column of 𝐖𝚾 is 𝐖 times the column above it. At scale. The cost of a matrix product is easy to count, since each entry of 𝐀𝐁 is a dot product of length 𝑛, which takes 𝑛 multiplications, and there are 𝑚𝑝 entries, for 𝑚𝑛𝑝 multiplications in all. With the additions counted too, 𝑛 − 1 for each entry, the work is 2𝑚𝑛𝑝 − 𝑚𝑝 operations, and for square matrices of size 𝑛 it is 2𝑛3 − 𝑛 2 , in which only the leading term matters once 𝑛 is large. The rest can be gathered under a big-O, as the small terms of a growing disk were gathered under 𝑂(𝜀2 ): an amount that stays below some fixed multiple of 𝑛 3 once 𝑛 is large enough is written 𝑂(𝑛3 ), so that a product of two square matrices costs 𝑂(𝑛3 ) operations, and a matrix times a vector, at 2𝑛2 − 𝑛, costs 𝑂(𝑛2 ). The sign now attends to a count that grows instead of a step that shrinks, and the order of strength turns over with it: as 𝜀 shrank, a higher power of it was the smaller amount and the stronger claim, while as 𝑛 grows, a lower power is. The definition also shows at a glance that column 𝑗 of 𝐀𝐁 is 𝐀 applied to column 𝑗 of 𝐁, and this is how networks are fed in practice. The digit layer, handed not one image but a thousand, stacked side by side as the columns of a 784 × 1000 matrix 𝐗, returns the 100 × 1000 matrix 𝐖𝐗, whose columns are its responses to the thousand images, every one produced by the same rule and all of them at once, at a cost of 100 ⋅ 784 ⋅ 1000 = 78,400,000 multiplications. Training a modern network repeats products of this kind, at far greater sizes, an enormous number of times, and the chips built for the purpose are, before they are anything else,

图 14.5. 一个批次作为 𝚾 的各列。𝐖𝚾 的每一列都是 𝐖 乘以它上方的那一列。按比例绘制。矩阵乘积的代价容易计数，因为 𝐀𝐁 的每个元素都是一个长度为 𝑛 的点积，需要 𝑛 次乘法，而共有 𝑚𝑝 个元素，所以总共需要 𝑚𝑛𝑝 次乘法。若把加法也算上，每个元素需 𝑛 − 1 次，则工作量为 2𝑚𝑛𝑝 − 𝑚𝑝 次运算；对于大小为 𝑛 的方阵，它是 2𝑛3 − 𝑛 2 ，其中当 𝑛 很大时只有首项要紧。其余部分可以归到一个大 O 之下，正如一个增长的圆盘中的小项被归到 𝑂(𝜀2 ) 之下：当 𝑛 足够大时始终低于 𝑛 3 的某个固定倍数的量，记作 𝑂(𝑛3 )，于是两个方阵的乘积耗费 𝑂(𝑛3 ) 次运算，而矩阵乘向量耗费 2𝑛2 − 𝑛，即 𝑂(𝑛2 ) 次运算。这个记号现在关注的是不断增长的计数，而非不断缩小的步长，强弱次序也随之翻转：当 𝜀 缩小时，它的更高次幂是更小的量、更强的论断；而当 𝑛 增长时，更低次幂才是。这个定义还一眼显示出 𝐀𝐁 的第 𝑗 列就是 𝐀 作用于 𝐁 的第 𝑗 列，而实践中正是这样给网络喂数据的。数字层若拿到的不是一幅图像而是上千幅，并排堆叠为 784 × 1000 矩阵 𝐗 的各列，就返回 100 × 1000 的矩阵 𝐖𝐗，其各列是它对这一千幅图像的响应，每一列都由同一条规则生成，且全部一次性算出，代价为 100 ⋅ 784 ⋅ 1000 = 78,400,000 次乘法。训练一个现代网络会以大得多的规模、极其巨大的次数重复这类乘积，而为此造出的芯片，首先、也是最重要地，是

94


<!-- Page 103 -->
![page 103](images/image-110.png)

l ines & layers

engines for multiplying matrices. In purpose they descend from Napier’s rods, which kept the products of digits ready so that multiplying came down to adding.

矩阵乘法引擎。就用途而言，它们源自纳皮尔筹，后者预先备好各位数字之间的乘积，使乘法归结为加法。

The collapse. With the biases restored, the case of one dimension is a piece of high-school algebra: following the line 𝑦 = 2𝑥 + 1 by the line 𝑦 = 3𝑥 − 4 produces 𝑦 = 3(2𝑥 + 1) − 4 = 6𝑥 − 1, which is again a line, its slope the product of the two slopes. The same holds one level up, for a dot product distributes over sums, so a matrix-vector product does too, and a first layer 𝐱 ↦ 𝐁𝐱 + 𝐜 followed by a second layer 𝐲 ↦ 𝐀𝐲 + 𝐝 gives 𝐀(𝐁𝐱 + 𝐜) + 𝐝 = (𝐀𝐁) 𝐱 + (𝐀𝐜 + 𝐝),

坍缩。把偏置放回来，一维的情形是一段中学代数：让直线 𝑦 = 2𝑥 + 1 后面接上直线 𝑦 = 3𝑥 − 4，得到 𝑦 = 3(2𝑥 + 1) − 4 = 6𝑥 − 1，这仍是一条直线，其斜率是两个斜率之积。往上一层同样成立，因为点积对加法有分配律，所以矩阵—向量乘积也有，于是第一层 𝐱 ↦ 𝐁𝐱 + 𝐜 后面接第二层 𝐲 ↦ 𝐀𝐲 + 𝐝，给出 𝐀(𝐁𝐱 + 𝐜) + 𝐝 = (𝐀𝐁) 𝐱 + (𝐀𝐜 + 𝐝)，

a single layer with slope 𝐀𝐁 and intercept 𝐀𝐜 + 𝐝. Any stack of layers without activation functions, however tall, collapses in this way to a single layer, and all of its depth is wasted; the activation function between consecutive layers is what keeps them apart.

即一个斜率为 𝐀𝐁、截距为 𝐀𝐜 + 𝐝 的单独一层。任何不含激活函数的层堆叠，无论多高，都以这种方式坍缩为单独一层，其全部深度都白白浪费了；把相邻各层隔开的，正是它们之间的激活函数。

rec ipes
配方

𝐱

𝐀 𝐀𝐱 = + + 𝐚1 𝐚2 𝐚3 𝑥1 𝑥2 𝑥3

figure 14.6. Read by columns, 𝚨𝐱 is 𝑥1 of the first, 𝑥2 of the second and 𝑥3 of the third. The small product from the start of the chapter,

图 14.6. 按列来读，𝚨𝐱 是第一个的 𝑥1、第二个的 𝑥2 和第三个的 𝑥3。本章开头那个小小的乘积，

\[ 2 −1 3 0 4 1 \] ( 1 2 5 ) = ( 15 13 ) ,

bears a second reading. So far each entry of the answer has come from a row, 15 being the row \[2 −1 3\] times the input, a dot product, and 13 the row \[0 4 1\] times it. Read down the columns instead, the same arithmetic says some thing else entirely:

有第二种读法。迄今为止，结果的每个元素都来自一行，15 是行 \[2 −1 3\] 乘以输入所得的点积，13 是行 \[0 4 1\] 乘以它所得。改为沿各列向下读，同样的算术却说着完全不同的事情：

1 ( 2 0 ) + 2 ( −1 4 ) + 5 ( 3 1 ) = ( 2 − 2 + 15 0 + 8 + 5 ) = ( 15 13 ) .

The entries of the input have become amounts, and the columns of the matrix have become the things measured out: one of the first column, two of the second, five of the third, added together. Linear combinations. Scaling some vectors by numbers and adding the results produces a linear combination of those vectors, and the numbers are its coefficients. Write 𝐚1 , 𝐚2 , … , 𝐚𝑛 for the columns of an 𝑚 × 𝑛 matrix 𝐀. Then for every input 𝐱,

输入的分量变成了数量，矩阵的列变成了被量取的东西：第一列的一份、第二列的两份、第三列的五份，加在一起。线性组合。用数去缩放若干向量再把结果相加，就得到这些向量的一个线性组合，那些数就是它的系数。记 𝐚1 , 𝐚2 , … , 𝐚𝑛 为 𝑚 × 𝑛 矩阵 𝐀 的各列。于是对每个输入 𝐱，

𝐀𝐱 = 𝑥1 𝐚1 + 𝑥2 𝐚2 + ⋯ + 𝑥𝑛 𝐚𝑛 . Nothing needs proving beyond a regrouping, since entry 𝑖 of the right side is 𝑥1 𝑎𝑖1 + 𝑥2 𝑎𝑖2 + ⋯ + 𝑥𝑛 𝑎𝑖𝑛, which is entry 𝑖 of 𝐀𝐱 by definition. The two readings are one sum, added across the rows or down the columns. The input is a recipe and the columns are the ingredients on the shelf, with 𝑥𝑗 saying how much of ingredient 𝑗 goes in.

𝐀𝐱 = 𝑥1 𝐚1 + 𝑥2 𝐚2 + ⋯ + 𝑥𝑛 𝐚𝑛 。除重新分组之外无需任何证明，因为右边的第 𝑖 个分量是 𝑥1 𝑎𝑖1 + 𝑥2 𝑎𝑖2 + ⋯ + 𝑥𝑛 𝑎𝑖𝑛，按定义它就是 𝐀𝐱 的第 𝑖 个分量。两种读法是同一个和，或沿各行相加，或沿各列相加。输入是一份配方，各列是架子上的配料，而 𝑥𝑗 说明配料 𝑗 要放多少。

95


<!-- Page 104 -->
![page 104](images/image-111.png)

chapter 14

𝐚1 2𝐚2 5𝐚3

𝚨𝐱 (15, 13)T

figure 14.7. One of 𝐚1 , two of 𝐚2 and five of 𝐚3 , end to end, arrive at 𝚨𝐱. A matrix is woven, and like any cloth it has a warp and a weft, the threads that run its length and the threads that cross them, and it can be followed along either. Followed along the weft, row by row, it is a crowd of neurons, each passing judgment on the whole input by means of a dot product, so that each entry of the output is a verdict on how closely the input matches one stored pattern. Followed down the warp, column by column, it is a set of building blocks, and the output is assembled from them as in Figure 14.7. Column 𝑗, scaled by the amount of input 𝑗, is what that input contributes to the output, and in the digit layer it records the effect of a single pixel on all hundred neurons at once. Both readings are true at every moment, and neither is more fundamental than the other. The rows are how the layer looks at its input, the reading followed when the product is computed by hand and the one that reaches back to the dot product as a measure of alignment. The columns are how the layer answers, and they reveal a constraint that the rows conceal: whatever the input, the output is some blend of the 𝑛 columns and of nothing else. The digit layer has 784 columns to blend in a space of a hundred dimensions, which is plenty, while a layer with only three columns can produce only blends of three vectors, and these fill a flat region of at most three dimensions inside its output space, no matter how many dimensions that space has. Rows score; columns build. For an input that is zero everywhere but for a single 1 in position 𝑗, the rows make tedious work, a dot product for every neuron with nearly every term zero, while the columns make it immediate, since the recipe calls for one ingredient alone, and out comes column 𝑗, untouched.

图 14.7. 一个 𝐚1 、两个 𝐚2 和五个 𝐚3 首尾相接，抵达 𝚨𝐱。矩阵是织出来的，像任何布料一样，它有经线和纬线——沿长度方向走的线和与之横穿的线——沿着任一种都可以跟随它。沿纬线逐行跟随，它是一群神经元，每个都借点积对整个输入作出判断，于是输出的每个元素都是关于输入与某个存储模式匹配得多紧的裁决。沿经线逐列向下跟随，它是一组构件，输出正如图 14.7 那样由它们装配而成。第 𝑗 列按输入 𝑗 的量缩放后，就是该输入对输出的贡献，在数字层里它记录了一个像素对全部一百个神经元同时产生的影响。两种读法在每一时刻都成立，谁也不比谁更根本。行是这一层看待输入的方式，是手算乘积时遵循的读法，也是回溯到作为对齐度量的点积的那条读法。列是这一层作出回答的方式，它们揭示了行所掩盖的一个约束：无论输入是什么，输出都是 𝑛 个列的某种混合，绝无他物。数字层有 784 个列可在一个百维空间里混合，这绰绰有余；而一个只有三个列的层只能产生三个向量的混合，无论其输出空间有多少维，这些混合只填满其中至多三维的一个平坦区域。行打分，列建造。对于一个除第 𝑗 位为 1 外处处为零的输入，行做的是繁琐的活儿：每个神经元都要算一个点积，而几乎每一项都是零；列却让它一目了然，因为配方只要一味配料，出来便是原封不动的第 𝑗 列。

96


<!-- Page 105 -->

15
