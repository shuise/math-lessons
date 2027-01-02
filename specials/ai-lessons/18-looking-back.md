# Looking Back
回顾

A network is a chain of stages, each a matrix or a function applied after the one before, and the chains are long, so that a single product 𝐀𝑘 ⋯ 𝐀2𝐀1 may stand for dozens of steps taken in a fixed order. Matrices do not commute, and the order of such a product cannot be altered without altering the result. Two things are asked of a chain all the same, and each of them runs against its order: to undo it, returning every output to the input it came from, and to carry it across a dot product, from the vector on one side to the vector on the other, which turns out to be the work of the transpose. Both reverse the chain, and they reverse it for one reason, which is found by reading a product in the direction its vector travels.

网络是一条由各个环节组成的链，每个环节都是一个矩阵或函数，接在前一个之后，而链很长，一个单独的乘积 𝐀𝑘 ⋯ 𝐀2𝐀1 就可能代表按固定次序取出的几十个步骤。矩阵不可交换，这种乘积的次序一改，结果就改。尽管如此，人们仍对一条链提出两件事，而每一件都与其次序对着干：撤销它，把每个输出送回它由之而来的输入；以及把它搬过一个点积，从一边的向量搬到另一边的向量——后者结果证明是转置的活儿。两者都把链反转，而且是出于同一个理由而反转，这个理由只要沿着向量行进的方向去读一个乘积就能找到。

r ight to left
从右到左

𝐑𝐒 shear, then turn 𝐒𝐑 turn, then shear figure 17.1. Two orders, on the winking square (grey, dashed), with 𝐑 a turn by 30∘ and 𝐒 a shear: 𝐑𝐒 and 𝐒𝐑 give two images. A matrix acts on the vector written to its right, so in 𝐀𝐁𝐱 the matrix 𝐁, standing next to 𝐱, acts first, and 𝐀 acts on what 𝐁 has made:

𝐑𝐒 先剪切后旋转 𝐒𝐑 先旋转后剪切 图 17.1. 两种顺序作用在眨眼的正方形上（灰色虚线），其中 𝐑 是转过 30∘ 的旋转，𝐒 是剪切：𝐑𝐒 和 𝐒𝐑 给出两幅不同的像。矩阵作用于写在它右边的向量，所以在 𝐀𝐁𝐱 中，紧挨着 𝐱 的矩阵 𝐁 先起作用，而 𝐀 作用于 𝐁 造出的东西：

(𝐀𝐁)𝐱 = 𝐀(𝐁𝐱).

𝐀𝐁 means do 𝐁, then do 𝐀. The order of writing is the reverse of the order of acting, as it is for func tions in general, where 𝑓(𝑔(𝑥)) applies 𝑔 first. The convention is perverse but consistent, and a reader who wants the order of events must read a product from right to left, in the direction the vector travels. Read this way, the failure of commutativity stops being a strange fact about arrays of numbers: 𝐀𝐁 and 𝐁𝐀 are two procedures made of the same two steps taken in opposite orders, and there was never a reason to expect them to agree, so that what needs explaining is the agreement when it occurs. Two rotations of the plane commute, since turning by 𝛼 and then by 𝛽 and turning in the other order both turn by 𝛼 + 𝛽. Two diagonal matrices commute, since each stretches every axis on its own, and no axis interferes with another.

𝐀𝐁 表示先做 𝐁，再做 𝐀。书写的顺序与作用的顺序相反，正如一般而言的函数那样，𝑓(𝑔(𝑥)) 先施加 𝑔。这个约定别扭却一致，想知道事件次序的读者必须从右往左读乘积，即沿向量行进的方向。这样读来，交换律的失效就不再是关于数字阵列的怪事了：𝐀𝐁 和 𝐁𝐀 是由同样两个步骤按相反次序构成的两套程序，本来就没有理由期待它们一致，于是需要解释的反倒是它们一致的时候。平面的两个旋转可交换，因为先转 𝛼 再转 𝛽，与按相反次序转，都是转过 𝛼 + 𝛽。两个对角矩阵可交换，因为各自独立地拉伸每一根轴，没有哪根轴干扰另一根。

115 x · 57


<!-- Page 124 -->
![page 124](images/image-141.png)
![page 124](images/image-142.png)
![page 124](images/image-143.png)

chapter 17

A multiple 𝑐𝐈 commutes with every matrix, since stretching every vector by 𝑐 can be done equally well before or after anything linear.

倍数 𝑐𝐈 与每个矩阵都可交换，因为把每个向量拉伸 𝑐 倍，放在任何线性操作之前或之后做都一样。

socks and shoes
袜子与鞋子

𝐁 𝐀

𝐁 −1 𝐀 −1 𝐱 𝐁𝐱 𝐀𝐁𝐱

figure 17.2. Forward, 𝚩 and then 𝚨; back, 𝚨 undone first. Most of the gallery of motions has a way back, and when a way back exists there is only one. If 𝐀 and 𝐁 are both invertible, the product 𝐀𝐁, which does 𝐁 and then 𝐀, has a way back too, and it is found as clothes are taken off. Getting dressed puts on socks, then shoes, and getting undressed takes off the shoes first, as who ever walks into a building through a series of doors walks out through the last door first. Undoing 𝐁, then 𝐀 means undoing 𝐀 first and then 𝐁:

图 17.2. 前进时先 𝚩 后 𝚨；后退时先撤销 𝚨。那一画廊的动作大多有退路，而退路一旦存在就只有一条。若 𝐀 和 𝐁 都可逆，则先做 𝐁 后做 𝐀 的乘积 𝐀𝐁 也有退路，而且它正如脱衣服那样找到。穿衣服先穿袜子再穿鞋，脱衣服则先脱鞋，正如一个人穿过一连串的门走进楼房后，出门时先过最后一道门。撤销 𝐁 再撤销 𝐀，意思是先撤销 𝐀 再撤销 𝐁：

(𝐀𝐁)−1 = 𝐁−1𝐀 −1

The verification is two lines of regrouping,

验证就是两行重新分组，

(𝐁−1𝐀 −1)(𝐀𝐁) = 𝐁−1(𝐀−1𝐀)𝐁 = 𝐁−1𝐁 = 𝐈, (𝐀𝐁)(𝐁−1𝐀 −1) = 𝐀(𝐁𝐁−1)𝐀−1 = 𝐀𝐀−1 = 𝐈,

and since an inverse is unique, this is the inverse. The same argument extends to any number of factors: the way back from a chain of invertible matrices is the chain of their inverses in the opposite order,

而由于逆是唯一的，这就是那个逆。同样的论证可推广到任意多个因子：从一串可逆矩阵返回的退路，就是按相反次序排列的它们的逆所组成的链，

(𝐀1𝐀2 ⋯ 𝐀𝑘 ) −1 = 𝐀−1 𝑘 ⋯ 𝐀−1 2 𝐀 −1 1 ,

which is the sock-shoe theorem.

这就是袜子—鞋子定理。

sw itch ing s ides
交换两边

The transpose of a product reverses its factors,

乘积的转置颠倒其因子，

(𝐀𝐁)T = 𝐁T𝐀 T ,

and a check on an example confirms the rule without explaining it. The transpose was defined by its arrangement, rows turned into columns, and its meaning is found in the dot product.

在一个例子上的检验确认了这条规则，却没有解释它。转置是通过它的排列来定义的，即行变成列，而它的含义要在点积中寻找。

Crossing over. Let 𝐀 be an 𝑚 × 𝑛 matrix, 𝐯 a vector in ℝ 𝑛 , and 𝐰 a vector in ℝ 𝑚 , so that 𝐀𝐯 and 𝐰 both lie in ℝ 𝑚 and their dot product makes sense. Then

穿过去。设 𝐀 为 𝑚 × 𝑛 矩阵，𝐯 为 ℝ 𝑛 中的向量，𝐰 为 ℝ 𝑚 中的向量，于是 𝐀𝐯 和 𝐰 都在 ℝ 𝑚 中，它们的点积有意义。那么

(𝐀𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝐀T𝐰)

116


<!-- Page 125 -->
![page 125](images/image-144.png)
![page 125](images/image-145.png)
![page 125](images/image-146.png)

look ing back

𝐖T

+ = 𝐱 T 𝐱 T𝐖T 𝐛 T 𝐳 T

figure 17.3. A layer computed with the input as a row. One neuron’s weights are a column of 𝐖T , giving one entry of 𝐳 T .

图 17.3. 以输入为行来计算的一层。一个神经元的权重是 𝐖T 的一列，给出 𝐳 T 的一个元素。

The proof is a regrouping of one finite double sum. Entry 𝑖 of 𝐀𝐯 is ∑𝑗 𝑎𝑖𝑗𝑣𝑗 and entry 𝑗 of 𝐀 T𝐰 is ∑𝑖 𝑎𝑖𝑗𝑤𝑖 , so

证明就是把一个有限二重和重新分组。𝐀𝐯 的第 𝑖 个分量是 ∑𝑗 𝑎𝑖𝑗𝑣𝑗 ，𝐀 T𝐰 的第 𝑗 个分量是 ∑𝑖 𝑎𝑖𝑗𝑤𝑖 ，所以

(𝐀𝐯) ⋅ 𝐰 = 𝑚 ∑ 𝑖=1 ( 𝑛 ∑ 𝑗=1 𝑎𝑖𝑗 𝑣𝑗 )𝑤𝑖 = 𝑛 ∑ 𝑗=1 𝑣𝑗 ( 𝑚 ∑ 𝑖=1 𝑎𝑖𝑗 𝑤𝑖 ) = 𝐯 ⋅ (𝐀T𝐰).

A matrix can cross from one side of a dot product to the other, provided it is transposed on the way: this is the crossing rule.

一个矩阵可以从点积的一边穿到另一边，只要途中把它转置：这就是穿越规则。

⋅ ⋅ 𝐀

𝐀 T 𝐯 𝐀 T𝐰 𝐀𝐯 𝐰

ℝ 𝑛 ℝ 𝑚

figure 17.4. 𝚨 carries ℝ 𝑛 to ℝ 𝑚 , and 𝚨 T carries it back: (𝚨𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝚨T𝐰). The transpose is the only matrix that allows this. If 𝐁 is any matrix with (𝐀𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝐁𝐰) for all 𝐯 and 𝐰, then with 𝐯 = 𝐞𝑗 and 𝐰 = 𝐞𝑖 the left side is entry 𝑖 of column 𝑗 of 𝐀, which is 𝑎𝑖𝑗, and the right side is entry 𝑗 of column 𝑖 of 𝐁, which is 𝑏𝑗𝑖, so that 𝑏𝑗𝑖 = 𝑎𝑖𝑗 for every 𝑖 and 𝑗 and 𝐁 = 𝐀T . The transpose travels the other way: 𝐀 carries ℝ 𝑛 to ℝ 𝑚 , and 𝐀 T carries ℝ 𝑚 back to ℝ 𝑛 , from the output space to the input space. It does not in general undo anything, since 𝐀 may have crushed what no matrix can restore, and yet it answers a precise question: for a fixed 𝐰 in the output space, the dot product of 𝐀𝐯 with 𝐰 is the dot product of 𝐯 with the single vector 𝐀 T𝐰.

图 17.4. 𝚨 把 ℝ 𝑛 带到 ℝ 𝑚 ，而 𝚨 T 把它带回来：(𝚨𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝚨T𝐰)。转置是唯一允许这件事的矩阵。若 𝐁 是满足对所有 𝐯、𝐰 都有 (𝐀𝐯) ⋅ 𝐰 = 𝐯 ⋅ (𝐁𝐰) 的任意矩阵，则取 𝐯 = 𝐞𝑗、𝐰 = 𝐞𝑖 时，左边是 𝐀 的第 𝑗 列的第 𝑖 个元素，即 𝑎𝑖𝑗，右边是 𝐁 的第 𝑖 列的第 𝑗 个元素，即 𝑏𝑗𝑖，于是对所有 𝑖、𝑗 有 𝑏𝑗𝑖 = 𝑎𝑖𝑗，且 𝐁 = 𝐀T 。转置走的是反方向：𝐀 把 ℝ 𝑛 带到 ℝ 𝑚 ，而 𝐀 T 把 ℝ 𝑚 带回 ℝ 𝑛 ，从输出空间回到输入空间。它一般并不撤销什么，因为 𝐀 可能已经压碎了任何矩阵都无法恢复的东西；然而它回答了一个确切的问题：对输出空间中固定的 𝐰，𝐀𝐯 与 𝐰 的点积，等于 𝐯 与单独一个向量 𝐀 T𝐰 的点积。

The reversal explained. For a product, since 𝐀𝐁𝐯 is 𝐀 applied to 𝐁𝐯, the outer factor 𝐀 crosses first, and then 𝐁: ((𝐀𝐁)𝐯) ⋅ 𝐰 = (𝐁𝐯) ⋅ (𝐀T𝐰) = 𝐯 ⋅ (𝐁T (𝐀T𝐰)) = 𝐯 ⋅ ((𝐁T𝐀 T )𝐰).

反转得到解释。对于一个乘积，由于 𝐀𝐁𝐯 是 𝐀 作用于 𝐁𝐯，外层因子 𝐀 先穿过去，然后是 𝐁：((𝐀𝐁)𝐯) ⋅ 𝐰 = (𝐁𝐯) ⋅ (𝐀T𝐰) = 𝐯 ⋅ (𝐁T (𝐀T𝐰)) = 𝐯 ⋅ ((𝐁T𝐀 T )𝐰)。

The left side is also 𝐯 ⋅ ((𝐀𝐁)T𝐰), and since only one matrix can stand in that position, (𝐀𝐁)T = 𝐁T𝐀 T . The factors cross one at a time, the outermost first, and on the far side the one that crossed first stands nearest 𝐰 and acts first. The reversal left unexplained until now has its reason, the same as the sock-shoe theorem’s: a composite is built from the inside out, and to undo it or to carry it across a dot product is to pass back through it. For an orthogonal matrix the two reversals are not merely alike but identical, since there 𝐐 −1 = 𝐐T and the two rules are one rule. Whatever passes back through a composite meets its last step first.

左边也是 𝐯 ⋅ ((𝐀𝐁)T𝐰)，而由于只有唯一一个矩阵能站在那个位置，(𝐀𝐁)T = 𝐁T𝐀 T 。因子一次穿过一个，最外层先过，而在远端，最先穿过的那个站在离 𝐰 最近处、最先起作用。这个迄今未获解释的反转现在有了理由，与袜子—鞋子定理的理由相同：复合体是由内向外搭成的，撤销它或把它搬过点积，就是反向穿过它。对正交矩阵，这两种反转不仅相似，而且完全相同，因为那里 𝐐 −1 = 𝐐T ，两条规则合为一条。任何反向穿过复合体的东西，先遇到的是它的最后一步。

117


<!-- Page 126 -->

chapter 17

The reversal turns up wherever the input stands on the other side. Much of the software that runs neural networks stores each input as a row rather than a column, and for a row 𝐱 T the transpose rule gives(𝐖𝐱)T = 𝐱T𝐖T , so that a layer is computed there as 𝐱 T𝐖T + 𝐛T , with the input on the left and the transposed weights on the right. In that convention the order on the page matches the order of events, though nothing is gained or lost by the choice: the two conventions are one arithmetic, read in opposite directions. The same reversal governs any computation that passes information backward through a network, layer by layer, multiplying by transposes in the order opposite to the one in which the data came forward.

只要输入站在另一边，这种反转就会出现。运行神经网络的许多软件把每个输入存为行而非列，对行 𝐱 T 转置规则给出 (𝐖𝐱)T = 𝐱T𝐖T ，于是那里的一层按 𝐱 T𝐖T + 𝐛T 计算，输入在左，转置后的权重在右。在这种约定下，书页上的次序与事件的次序一致，不过这个选择既不增益也不损失：两种约定是同一套算术，只是按相反方向来读。同样的反转支配着任何把信息逐层向后传过网络的计算，即按与数据前进时相反的次序乘以转置。

118


<!-- Page 127 -->

part v

# S H A P E
形状

A matrix, factored, shows what a layer keeps, what it crushes, and which few directions carry most of the data.

一个矩阵一经分解，就显示出一层保留什么、压碎什么，以及哪少数几个方向承载了大部分数据。


<!-- Page 128 -->


<!-- Page 129 -->

18
