# The Matrix
矩阵

A layer of a neural network that reads 784 inputs with 100 neurons is a function 𝐹 ∶ ℝ784 → ℝ100, and at each input it has 78,400 rates of change, one for each output responding to each input. So many rates need a structure that keeps them in order and puts them to work. A table with a row for each output and a column for each input keeps them in order, and the table, being a matrix, puts them to work, acting on a change in the inputs, as any matrix acts on a vector, to give the change in the outputs. That matrix is the derivative, and its entries come from the rules of one variable, applied one input at a time.

一个读取 784 个输入、拥有 100 个神经元的神经网络层是一个函数 𝐹 ∶ ℝ784 → ℝ100，在每个输入处它有 78,400 个变化率，每个输出对每个输入各有一个。如此多的变化率需要一个结构来保持它们有序并让它们发挥作用。一张表格为每个输出设一行、为每个输入设一列，从而保持它们有序；而这张表作为矩阵，又能让它们发挥作用：它作用于输入的变化，正如任何矩阵作用于向量那样，给出输出的变化。这个矩阵就是导数，它的各项来自单变量的法则，逐个输入地应用。

freeze frame
定格

A field of several variables becomes a function of one variable as soon as all but one of its inputs are frozen, and then the rules of the last chapter apply. Let 𝑓 be a scalar field on ℝ 𝑛 and 𝐩 a point. With every input except 𝑥𝑗 held at its value in 𝐩, and 𝑥𝑗 alone free to vary, what remains is a function of one variable, and its derivative at 𝑝𝑗 , the 𝑗-th entry of 𝐩, is the partial derivative of 𝑓 with respect to 𝑥𝑗 at 𝐩, written 𝜕𝑓 𝜕𝑥𝑗 (𝐩).

一个多变量的场，只要除一个输入外的其余输入都被冻结，就变成单变量的函数，于是上一章的法则便适用。设 𝑓 是 ℝ 𝑛 上的标量场，𝐩 是一个点。让除 𝑥𝑗 以外的每个输入都保持在 𝐩 处的取值，只有 𝑥𝑗 可以自由变化，剩下的是一个单变量函数，它在 𝑝𝑗（即 𝐩 的第 𝑗 项）处的导数，就是 𝑓 关于 𝑥𝑗 在 𝐩 处的偏导数，记作 𝜕𝑓 𝜕𝑥𝑗 (𝐩)。

The curled 𝜕 marks a derivative taken with the other inputs held fixed. Computing one needs nothing new: the frozen inputs are constants, and the old rules serve. For the plate,

卷曲的 𝜕 表示在其他输入保持不变的情况下求导。计算它不需要新东西：被冻结的输入是常数，旧的法则依然适用。对于这块板，

𝑇(𝑥, 𝑦) = 70 − 𝑥2 − 4𝑦2 , 𝜕𝑇 𝜕𝑥 = −2𝑥, 𝜕𝑇 𝜕𝑦 = −8𝑦,

the two entries of the vector (−2𝑥, −8𝑦)T that the plate’s expansion produced. The plate could be multiplied out, though most fields cannot. The field 𝑓(𝑥, 𝑦) = 𝑒 𝑥 sin 𝑦 has no finite expansion to multiply, yet with 𝑦 held fixed it is a constant multiple of 𝑒 𝑥 , and with 𝑥 held fixed a constant multiple of sin 𝑦, so that 𝜕𝑓 𝜕𝑥 = 𝑒 𝑥 sin 𝑦, 𝜕𝑓 𝜕𝑦 = 𝑒 𝑥 cos 𝑦.

即向量 (−2𝑥, −8𝑦)T 的两项，它们是由这块板的展开式产生的。这块板可以展开相乘，尽管大多数场不行。场 𝑓(𝑥, 𝑦) = 𝑒 𝑥 sin 𝑦 没有可以相乘的有限展开式，但保持 𝑦 不变时，它是 𝑒 𝑥 的常数倍；保持 𝑥 不变时，它是 sin 𝑦 的常数倍，因此 𝜕𝑓 𝜕𝑥 = 𝑒 𝑥 sin 𝑦，𝜕𝑓 𝜕𝑦 = 𝑒 𝑥 cos 𝑦。

173 f. i · 89


<!-- Page 182 -->

chapter 24

full house
全员

𝑥1 𝑥2 𝑥3 𝐹1

𝐹3 𝐹4 𝐹2

figure 24.1. The derivative of a function with three inputs and four outputs: a column per input, a row per output. Row 2 is the gradient of 𝐹2 , on its side. A function 𝐹 ∶ ℝ𝑛 → ℝ𝑚 has 𝑚 outputs 𝐹1 , … , 𝐹𝑚, each a scalar field onℝ 𝑛 , and the definition of the differential carries over to it with a matrix in place of the vector 𝐠. Suppose there is an 𝑚 × 𝑛 matrix 𝐌 for which

图 24.1. 一个有三输入、四输出的函数的导数：每个输入对应一列，每个输出对应一行。第 2 行是 𝐹2 的梯度，侧放着。函数 𝐹 ∶ ℝ𝑛 → ℝ𝑚 有 𝑚 个输出 𝐹1 , … , 𝐹𝑚，每个都是ℝ 𝑛 上的标量场；微分的定义也适用于它，只是用矩阵代替向量 𝐠。假设存在一个 𝑚 × 𝑛 矩阵 𝐌，使得

𝐹(𝐩 + 𝐡) = 𝐹(𝐩) + 𝐌𝐡 + 𝑂(‖𝐡‖2 ),

where the leftover is now a vector in ℝ 𝑚 , and it is its length that stays below a fixed multiple of ‖𝐡‖2 once 𝐡 is small enough. The linear transformation 𝐡 ↦ 𝐌𝐡 is the dif ferential 𝑑𝐹𝐩 , and the matrix 𝐌 is the derivative of 𝐹 at 𝐩, written \[𝐷𝐹\] 𝐩 . 1 By the master fact, a linear transformation and its matrix determine each other, so the differential and the derivative are one object, described once as a transformation and once as a matrix. The entries of the derivative are partial derivatives. Moving the input 𝑥𝑗 alone at unit rate is moving with velocity 𝐞𝑗 , the 𝑗-th standard basis vector, and the expansion with 𝐡 = 𝑡 𝐞𝑗 gives 𝐹(𝐩 + 𝑡 𝐞𝑗 ) = 𝐹(𝐩) + 𝑡 𝐌𝐞𝑗 + 𝑂(𝑡2 ), so that the outputs change at the rates 𝐌𝐞𝑗 , the 𝑗-th column of 𝐌. Entry 𝑖 of that column is the rate at which output 𝐹𝑖 responds to 𝑥𝑗 alone, which is the partial derivative of 𝐹𝑖 with respect to 𝑥𝑗 , and so

其中余项现在是 ℝ 𝑚 中的一个向量，当 𝐡 足够小时，是它的长度保持在 ‖𝐡‖2 的某个固定倍数之下。线性变换 𝐡 ↦ 𝐌𝐡 就是微分 𝑑𝐹𝐩，而矩阵 𝐌 就是 𝐹 在 𝐩 处的导数，记作 \[𝐷𝐹\] 𝐩。1 根据基本事实，线性变换与其矩阵相互确定，因此微分与导数是同一个对象，一次描述为变换，一次描述为矩阵。导数的各项就是偏导数。让输入 𝑥𝑗 单独以单位速率变化，就是以速度 𝐞𝑗（第 𝑗 个标准基向量）运动；取 𝐡 = 𝑡 𝐞𝑗 的展开式给出 𝐹(𝐩 + 𝑡 𝐞𝑗 ) = 𝐹(𝐩) + 𝑡 𝐌𝐞𝑗 + 𝑂(𝑡2 )，于是输出以 𝐌𝐞𝑗（即 𝐌 的第 𝑗 列）的速率变化。该列的第 𝑖 项就是输出 𝐹𝑖 对 𝑥𝑗 单独变化的响应速率，即 𝐹𝑖 关于 𝑥𝑗 的偏导数，因此

\[𝐷𝐹\] 𝐩 = \[ 𝜕𝐹1 𝜕𝑥1 ⋯ 𝜕𝐹1 𝜕𝑥𝑛 ⋮ ⋮ 𝜕𝐹𝑚 𝜕𝑥1 ⋯ 𝜕𝐹𝑚 𝜕𝑥𝑛 \]

evaluated at 𝐩. Rows answer to outputs and columns to inputs, so the shape of the derivative records the shape of the function: a 4 × 3 derivative belongs to a function with three inputs and four outputs. There is one such matrix at every point, its entries changing as the point moves. Where the variables need naming, as when a function has inputs of several kinds, the derivative is also written \[𝜕𝐹/𝜕𝐱\], the brackets marking a whole matrix of partial derivatives, with a row for each entry of 𝐹 and a column for each entry of 𝐱.

在 𝐩 处求值。行对应输出，列对应输入，所以导数的形状记录了函数的形状：4 × 3 的导数属于一个三输入、四输出的函数。每一点都有一个这样的矩阵，其各项随点的移动而变化。在需要给变量命名的地方，比如一个函数有几种不同类型的输入时，导数也写作 \[𝜕𝐹/𝜕𝐱\]，方括号表示整个偏导数矩阵，𝐹 的每一项对应一行，𝐱 的每一项对应一列。

on its s ide
侧置

For a scalar field, 𝑚 = 1, and the derivative \[𝐷𝑓\] 𝐩 is a 1 × 𝑛 matrix, a single row of

对于标量场，𝑚 = 1，导数 \[𝐷𝑓\] 𝐩 是一个 1 × 𝑛 矩阵，即单独一行

partial derivatives. A row times a column is a dot product, so the expansion 𝑓(𝐩 + 𝐡) = 𝑓(𝐩) + \[𝐷𝑓\] 𝐩 𝐡 + 𝑂(‖𝐡‖2 ) is the one that defined the differential of a scalar field, and its

偏导数。行乘以列就是点积，因此展开式 𝑓(𝐩 + 𝐡) = 𝑓(𝐩) + \[𝐷𝑓\] 𝐩 𝐡 + 𝑂(‖𝐡‖2 ) 正是定义标量场微分的那一个，而它的

1Many books call this matrix the Jacobian, after Carl Jacobi; it is the same matrix, and this book calls it the derivative.

1许多书把这个矩阵称为雅可比矩阵，以卡尔·雅可比命名；它是同一个矩阵，本书称之为导数。

174


<!-- Page 183 -->
![page 183](images/image-208.png)
![page 183](images/image-209.png)

the matr ix

𝐡

\[𝐷𝑓\] 𝐩 ⋅

∇𝑓(𝐩) ⋅ 𝐡

figure 24.2. For a scalar field on ℝ 4 the derivative is a row, giving one number from 𝐡. The gradient is the same numbers stood upright.

图 24.2. 对于 ℝ 4 上的标量场，导数是一行，由 𝐡 得出一个数。梯度则是同样这些数竖直立起。

vector, the gradient, is the row stood upright:

向量，即梯度，是把那一行竖直立起所得：

∇𝑓(𝐩) = \[𝐷𝑓\] T 𝐩

For the plate the row is \[−2𝑥 −8𝑦\] and the gradient (−2𝑥, −8𝑦)T , while for 𝑒 𝑥 sin 𝑦 the gradient is (𝑒𝑥 sin 𝑦, 𝑒 𝑥 cos 𝑦)T . From here on, the derivative of a scalar field is a row, which acts on displacements, and its gradient, the same numbers, is a column, an arrow that can be added to a point. For a function with 𝑚 outputs, row 𝑖 of the derivative is the derivative of the single output 𝐹𝑖 , its gradient laid on its side. The kernel of the row has a meaning already met. When \[𝐷𝑓\] 𝐩 is not zero, its rank is 1, and by the conservation law its kernel has dimension 𝑛 − 1 and consists of the directions 𝐡 with ∇𝑓(𝐩) ⋅ 𝐡 = 0, along which the field does not change to first order, and these are the directions along the level set through 𝐩. For the plate they form the tangent line to an ellipse; for a field on ℝ 3 , the tangent plane to a level surface.

对于这块板，那一行是 \[−2𝑥 −8𝑦\]，梯度是 (−2𝑥, −8𝑦)T；而对于 𝑒 𝑥 sin 𝑦，梯度是 (𝑒𝑥 sin 𝑦, 𝑒 𝑥 cos 𝑦)T。从此以后，标量场的导数是一行，作用于位移；它的梯度（同样这些数）是一列，是可以加到点上的箭头。对于有 𝑚 个输出的函数，导数的第 𝑖 行就是单个输出 𝐹𝑖 的导数，即它的梯度侧放。那一行的核有一个已经遇到过的含义。当 \[𝐷𝑓\] 𝐩 不为零时，它的秩为 1，由守恒律，它的核维数为 𝑛 − 1，由满足 ∇𝑓(𝐩) ⋅ 𝐡 = 0 的方向 𝐡 组成——沿这些方向场在一阶近似下不变，而它们正是穿过 𝐩 的等值集的方向。对这块板来说，它们构成椭圆的切线；对 ℝ 3 上的场来说，则是等值面的切平面。

h inge
铰链

A door, seen from above, is hinged at the origin and shut along the positive 𝑥-axis. When it has swung open through the angle 𝜃, the point of the door at distance 𝑟 from the hinge is at 𝐹(𝑟, 𝜃) = ( 𝑟 cos 𝜃 𝑟 sin 𝜃 ) .

一扇门从上方看，以原点为铰链，沿正 𝑥 轴关闭。当它转过角度 𝜃 打开时，门上距铰链 𝑟 处的点位于 𝐹(𝑟, 𝜃) = ( 𝑟 cos 𝜃 𝑟 sin 𝜃 ) 。

With one input frozen at a time,

每次冻结一个输入，

\[𝐷𝐹\] = \[ cos 𝜃 −𝑟 sin 𝜃 sin 𝜃 𝑟 cos 𝜃 \],

and at 𝑟 = 2, 𝜃 = 0, \[𝐷𝐹\] = \[ 1 0 0 2 \].

而在 𝑟 = 2、𝜃 = 0 处，\[𝐷𝐹\] = \[ 1 0 0 2 \]。

The derivative can be read in two ways.

导数可以有两种读法。

175


<!-- Page 184 -->
![page 184](images/image-210.png)
![page 184](images/image-211.png)

chapter 24

𝐖 𝜍 𝐱 𝐳 𝜍(𝐳)

𝐖 diag(𝜍′ (𝐳)) figure 24.3. An affine stage and an activation function, with their derivatives: 𝐖, full, and the diagonal of slopes.

𝐖 diag(𝜍′ (𝐳)) 图 24.3. 一个仿射阶段和一个激活函数，以及它们的导数：𝐖 是完整的矩阵，另一者则是斜率的对角线。

An approximation. The expansion predicts where 𝐹 goes near the point. From 𝑟 = 2, 𝜃 = 0, where 𝐹 = (2, 0)T , a move of the inputs by 𝐡 = (0.1, 0.05)T gives

一个近似。展开式预测 𝐹 在该点附近走向何方。从 𝑟 = 2、𝜃 = 0（此处 𝐹 = (2, 0)T）出发，输入移动 𝐡 = (0.1, 0.05)T 给出

𝐹(2.1, 0.05) ≈ ( 2 0 ) + \[ 1 0 0 2 \] ( 0.1 0.05 ) = ( 2.1 0.1 ) ,

while the true value is (2.0973 … , 0.1049 …)T . The error is a few thousandths, much smaller than the displacement and comparable to ‖𝐡‖2 = 0.0125, as a leftover of order ‖𝐡‖2 should be. In this reading the derivative answers the question where will the function be, near here?

而真实值是 (2.0973 … , 0.1049 …)T。误差只有千分之几，远小于位移，且与 ‖𝐡‖2 = 0.0125 相当，正如 ‖𝐡‖2 量级的余项所应有的那样。在这种读法下，导数回答的问题是：函数在这附近将位于何处？

(1, 0)T (0, 2)T

figure 24.4. The columns of \[𝐷𝐹\] at 𝑟 = 2, 𝜃 = 0: the velocities as 𝑟 alone grows and as 𝜃 alone grows, tangent to the circle. A linear transformation. The derivative also turns rates of change of the inputs into rates of change of the outputs. If 𝑟 grows at rate 1 while 𝜃 is held fixed, the point moves with velocity \[𝐷𝐹\] 𝐞1 , the first col umn, (1, 0)T : straight outward. If 𝜃 grows at rate 1 while 𝑟 is held at 2, the point moves with velocity \[𝐷𝐹\] 𝐞2 = (0, 2)T , along the circle of radius 2 at speed 2 (Figure 24.4): the farther a point of the door is from the hinge, the faster it moves as the door swings. The columns of the derivative are the velocities of the out put when each input moves alone, and any other com bination of input rates produces the same combination of columns, since a matrix times a vector is a combination of its columns. In this reading the derivative answers the question at what rates do the outputs respond, right now?

图 24.4. 在 𝑟 = 2、𝜃 = 0 处 \[𝐷𝐹\] 的各列：即仅 𝑟 增长和仅 𝜃 增长时的速度，与圆相切。线性变换。导数还把输入的变化率转化为输出的变化率。若 𝑟 以速率 1 增长而 𝜃 保持不变，该点以速度 \[𝐷𝐹\] 𝐞1（第一列，(1, 0)T）运动：笔直向外。若 𝜃 以速率 1 增长而 𝑟 保持在 2，该点以速度 \[𝐷𝐹\] 𝐞2 = (0, 2)T 运动，沿半径为 2 的圆以速度 2 运动（图 24.4）：门上一点离铰链越远，门摆动时它移动得越快。导数的各列就是每个输入单独变化时输出的运动速度，而输入速率的任何其他组合都会产生同样的各列组合，因为矩阵乘以向量就是其各列的组合。在这种读法下，导数回答的问题是：输出此刻以怎样的速率响应？

stage d irect ions
各阶段的方向

Every stage of a neural network now has a derivative that can be written down.

神经网络的每个阶段现在都有了一个可以写下来的导数。

The affine stage. For 𝐹(𝐱) = 𝐖𝐱 + 𝐛,

仿射阶段。对于 𝐹(𝐱) = 𝐖𝐱 + 𝐛，

𝐹(𝐩 + 𝐡) = 𝐖𝐩 + 𝐖𝐡 + 𝐛 = 𝐹(𝐩) + 𝐖𝐡,

176


<!-- Page 185 -->

the matr ix

with nothing left over, so that \[𝐷𝐹\] 𝐩 = 𝐖

没有余项，因此 \[𝐷𝐹\] 𝐩 = 𝐖

at every point. No rule was needed, as the expansion was exact, and the bias has vanished, since shifting every output by the same vector changes no rate. The activation function. With 𝜍 an activation function applied to each entry of a vector, so that 𝐹(𝐳) has the entries 𝜍(𝑧1 ), … , 𝜍(𝑧𝑚), output 𝑖 depends on input 𝑖 alone, every partial derivative off the diagonal is zero, and

在每一点都成立。这里不需要法则，因为展开式是精确的；偏置也消失了，因为把所有输出平移同一个向量不会改变任何变化率。激活函数。设 𝜍 是作用于向量每一项上的激活函数，使 𝐹(𝐳) 的各项为 𝜍(𝑧1 ), … , 𝜍(𝑧𝑚)，则输出 𝑖 只依赖于输入 𝑖，对角线以外的每个偏导数都是零，于是

\[𝐷𝐹\] 𝐳 = diag(𝜍′ (𝑧1 ), … , 𝜍′ (𝑧𝑚)),

the diagonal matrix of the slopes of the activation function at the current inputs. For ReLU these slopes are 1 where 𝑧𝑖 is positive and 0 where it is negative, and at 𝑧𝑖 = 0, the corner, there is no derivative. A network alternates the two kinds of stage, and so its derivatives alternate too, full matrices 𝐖 and diagonal ones in turn.

即当前输入处激活函数斜率的对角矩阵。对 ReLU 来说，当 𝑧𝑖 为正时这些斜率为 1，为负时为 0，而在 𝑧𝑖 = 0（拐角）处没有导数。网络交替使用这两类阶段，因此它的导数也交替出现：先是完整的矩阵 𝐖，再是对角矩阵，如此轮替。

One neuron. A single neuron computes𝑓(𝐱) = 𝜍(𝐰⋅𝐱+𝑏). At a point𝐩, with 𝑧 = 𝐰⋅𝐩+𝑏, a move of the input by 𝐡 moves the pre-activation by 𝐰 ⋅ 𝐡, and the expansion of 𝜍at 𝑧, with displacement 𝐰 ⋅ 𝐡, gives

单个神经元。一个神经元计算𝑓(𝐱) = 𝜍(𝐰⋅𝐱+𝑏)。在点𝐩处，令 𝑧 = 𝐰⋅𝐩+𝑏，输入移动 𝐡 会使激活前的值移动 𝐰 ⋅ 𝐡，而 𝜍 在 𝑧 处以 𝐰 ⋅ 𝐡 为位移的展开式给出

𝑓(𝐩 + 𝐡) = 𝜍(𝑧 + 𝐰 ⋅ 𝐡) = 𝜍(𝑧) + 𝜍′ (𝑧) 𝐰 ⋅ 𝐡 + 𝑂(‖𝐡‖2 ),

since the expansion of𝜍leaves an amount below a fixed multiple of(𝐰 ⋅ 𝐡)2 , and |𝐰 ⋅ 𝐡| ≤ ‖𝐰‖ ‖𝐡‖. The gradient is ∇𝑓(𝐩) = 𝜍′ (𝑧) 𝐰.

因为 𝜍 的展开式留下的量低于 (𝐰 ⋅ 𝐡)2 的某个固定倍数，且 |𝐰 ⋅ 𝐡| ≤ ‖𝐰‖ ‖𝐡‖。梯度为 ∇𝑓(𝐩) = 𝜍′ (𝑧) 𝐰。

The neuron’s output changes fastest when the input moves along 𝐰, the pattern the neuron stores, as the pre-activation alone did, and the activation function changes only the length of the gradient, by the factor 𝜍 ′ (𝑧). Where the sigmoid has flattened out, far from 𝑧 = 0, that factor is close to zero, and the neuron scarcely stirs at any small change in its input.

当输入沿 𝐰（即神经元所存储的模式）移动时，神经元的输出变化最快，正如单靠激活前的值那样；激活函数只改变梯度的长度，改变倍数为 𝜍 ′ (𝑧)。在 sigmoid 已经趋于平缓的地方，即远离 𝑧 = 0 处，该因子接近零，神经元对输入的任何微小变化几乎无动于衷。

homework
作业

The contour map of the teacher’s loss has so far been drawn without its arrows. With 𝚽 = (𝑎, 𝑐)T the setting, the loss is

到目前为止，老师损失的等高线图一直没有画出它的箭头。取 𝚽 = (𝑎, 𝑐)T 为设定，损失为

𝐿(𝚽) = ‖𝐲 − 𝐀𝚽‖2 ,

with 𝐀 the 5 × 2 matrix whose columns are the ones and the first scores, and 𝐲 the second scores. With 𝐫 = 𝐲 − 𝐀𝚽 the errors at the setting 𝚽, a move of the setting by 𝐡 changes the errors to 𝐫 − 𝐀𝐡, and

其中 𝐀 是 5 × 2 矩阵，其两列分别是全 1 列和第一次分数列，𝐲 是第二次分数。令 𝐫 = 𝐲 − 𝐀𝚽 为设定 𝚽 处的误差，设定移动 𝐡 会使误差变为 𝐫 − 𝐀𝐡，于是

𝐿(𝚽 + 𝐡) = ‖𝐫 − 𝐀𝐡‖2 = ‖𝐫‖2 − 2 (𝐀𝐡) ⋅ 𝐫 + ‖𝐀𝐡‖2 .

177


<!-- Page 186 -->
![page 186](images/image-212.png)
![page 186](images/image-213.png)

chapter 24

𝑎 𝑐

−∇𝐿 𝑦 = 𝑥

𝑦 = 7 figure 24.5. The teacher’s loss, with the level sets of Figure 22.6. At the line 𝑦 = 𝑥 the direction of fastest decrease points straight down; the best setting ends the dashed segment. Unequal scales make angles on the page untrue.

𝑦 = 7 图 24.5. 老师的损失，连同图 22.6 的等值集。在直线 𝑦 = 𝑥 处，下降最快的方向笔直向下；最佳设定位于虚线段的末端。刻度不等会使页面上的角度失真。

By the crossing rule, (𝐀𝐡) ⋅ 𝐫 = 𝐡 ⋅ (𝐀T 𝐫), so the middle term is (−2𝐀T 𝐫) ⋅ 𝐡. The last term is at most 𝜎 2 1 ‖𝐡‖2 , where 𝜎1 is the largest singular value of 𝐀, which makes it 𝑂(‖𝐡‖2 ), and so ∇𝐿(𝚽) = −2 𝐀T 𝐫

由交叉法则，(𝐀𝐡) ⋅ 𝐫 = 𝐡 ⋅ (𝐀T 𝐫)，所以中间项是 (−2𝐀T 𝐫) ⋅ 𝐡。最后一项至多为 𝜎 2 1 ‖𝐡‖2，其中 𝜎1 是 𝐀 的最大奇异值，这使它成为 𝑂(‖𝐡‖2)，因此 ∇𝐿(𝚽) = −2 𝐀T 𝐫

The setting is flat exactly when 𝐀 T 𝐫 = 𝟎, which is 𝐀 T𝐀𝚽 = 𝐀T 𝐲, the normal equations. They were first found by dropping a perpendicular; here they are the statement that the gradient is zero. Freezing gives the same result one entry at a time:

设定恰好平坦当且仅当 𝐀 T 𝐫 = 𝟎，即 𝐀 T𝐀𝚽 = 𝐀T 𝐲，这就是正规方程。它们最初是通过作垂线得到的；在这里它们表示梯度为零。逐个分量冻结得到同样的结果：

𝜕𝐿 𝜕𝑎 = −2 5 ∑ 𝑗=1 (𝑦𝑗 − 𝑎 − 𝑐 𝑥𝑗 ), 𝜕𝐿 𝜕𝑐 = −2 5 ∑ 𝑗=1 𝑥𝑗 (𝑦𝑗 − 𝑎 − 𝑐 𝑥𝑗 ),

which are the two entries of −2𝐀T 𝐫, since the rows of 𝐀 T are the column of ones and the column of first scores. At the line 𝑦 = 𝑥, the setting (0, 1)T , the errors are 𝐫 = (1, −1, 0, 1, −1)T and the gradient is ∇𝐿(0, 1) = −2 ( 1 − 1 + 0 + 1 − 1 5 − 6 + 0 + 8 − 9 ) = ( 0 4 ) .

即 −2𝐀T 𝐫 的两项，因为 𝐀 T 的各行分别是全 1 列和第一次分数列。在直线 𝑦 = 𝑥 处，设定为 (0, 1)T，误差为 𝐫 = (1, −1, 0, 1, −1)T，梯度为 ∇𝐿(0, 1) = −2 ( 1 − 1 + 0 + 1 − 1 5 − 6 + 0 + 8 − 9 ) = ( 0 4 ) 。

The loss rises at rate 4 per unit of slope and does not change, to first order, when only the intercept moves. The partial derivative in 𝑎 is zero because the line passes through (7, 7)T , the class average on both quizzes, and for any line through that point the errors add up to zero. The direction of fastest decrease at 𝑦 = 𝑥 is −∇𝐿 = (0, −4)T , which lowers the slope and leaves the intercept alone (Figure 24.5). The best setting (1.4, 0.8)T lies in the direction (1.4, −0.2)T from (0, 1)T , about 82∘ away from −∇𝐿. The gradient is perpendicular to the long thin level set through (0, 1)T , and so it points almost straight across the ellipse, while the best setting lies far along it.

损失每单位斜率上升 4，而当只有截距变化时，它在一阶近似下不变。关于 𝑎 的偏导数为零，因为这条直线经过 (7, 7)T，即两次测验的班级平均值；任何经过该点的直线，其误差之和都为零。在 𝑦 = 𝑥 处下降最快的方向是 −∇𝐿 = (0, −4)T，它降低斜率而不动截距（图 24.5）。最佳设定 (1.4, 0.8)T 位于从 (0, 1)T 出发的 (1.4, −0.2)T 方向上，与 −∇𝐿 相差约 82∘。梯度垂直于经过 (0, 1)T 的那条细长等值集，因此它几乎笔直地横穿椭圆，而最佳设定却远在椭圆的长轴方向上。

178


<!-- Page 187 -->

25
