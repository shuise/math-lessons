# The Chain Rule
链式法则

L ayer by layer, a neural network is a composition, and a long one. An input passes through an affine stage, then an activation function, then another affine stage and another activation function, as many times as the builder chooses, and the loss that judges the output is one more stage at the end, so that every parameter reaches the loss only through all the stages that follow it. The derivative of each stage on its own is already known, the weight matrix 𝐖 for an affine stage and a diagonal matrix of slopes for an activation function, and what is wanted is the derivative of the whole. Each derivative is a linear transformation, the one that predicts how a stage’s output moves when its input moves a little, and the derivative of a composition is the composition of the derivatives. Composing linear transformations is multiplying their matrices, and so the derivative of the whole is the product of the derivatives of its stages.

逐层来看，神经网络是一个复合，而且是很长的复合。输入经过一个仿射阶段，再经过一个激活函数，再经过另一个仿射阶段和另一个激活函数，次数由构建者任意选择；而评判输出的损失是末尾再多出的一个阶段，因此每个参数只有经过其后所有阶段才能抵达损失。每个阶段自身的导数已经知道——仿射阶段是权重矩阵 𝐖，激活函数则是斜率的对角矩阵——而所求的是整体的导数。每个导数都是一个线性变换，它预测当输入稍微移动时某阶段的输出如何移动；复合的导数就是各导数的复合。复合线性变换就是将其矩阵相乘，因此整体的导数就是其各阶段导数的乘积。

relay
中继

For 𝐺 ∶ ℝ𝑛 → ℝ𝑘 and 𝐹 ∶ ℝ𝑘 → ℝ𝑚 , the composition 𝐹 ∘ 𝐺 is the function that applies 𝐺 first and then 𝐹, (𝐹 ∘ 𝐺)(𝐱) = 𝐹(𝐺(𝐱)). Suppose that 𝐺 has a derivative at a point 𝐩, and 𝐹 has one at the point 𝐪 = 𝐺(𝐩) to which 𝐺 sends it. When the input moves by a small 𝐡, the expansion of 𝐺 at 𝐩 gives

对于 𝐺 ∶ ℝ𝑛 → ℝ𝑘 和 𝐹 ∶ ℝ𝑘 → ℝ𝑚，复合 𝐹 ∘ 𝐺 是先应用 𝐺 再应用 𝐹 的函数，(𝐹 ∘ 𝐺)(𝐱) = 𝐹(𝐺(𝐱))。假设 𝐺 在点 𝐩 处有导数，而 𝐹 在 𝐺 把它送到的点 𝐪 = 𝐺(𝐩) 处有导数。当输入移动一个小的 𝐡 时，𝐺 在 𝐩 处的展开式给出

𝐺(𝐩 + 𝐡) = 𝐪 + \[𝐷𝐺\] 𝐩 𝐡 + 𝑂(‖𝐡‖2 ),

so that the input to 𝐹 moves from 𝐪 by 𝐝 = \[𝐷𝐺\] 𝐩 𝐡 + 𝑂(‖𝐡‖2 ). That displacement is never longer than a fixed multiple of ‖𝐡‖ once 𝐡 is small, since\[𝐷𝐺\] 𝐩 𝐡 has length at most 𝜎1 ‖𝐡‖, where 𝜎1 is the largest singular value of \[𝐷𝐺\] 𝐩 , while the leftover, kept below a fixed multiple of ‖𝐡‖2 , is eventually shorter than 𝐡 itself. The expansion of 𝐹 at 𝐪 then gives

于是 𝐹 的输入从 𝐪 移动了 𝐝 = \[𝐷𝐺\] 𝐩 𝐡 + 𝑂(‖𝐡‖2 )。一旦 𝐡 足够小，这个位移的长度绝不超过 ‖𝐡‖ 的某个固定倍数，因为\[𝐷𝐺\] 𝐩 𝐡 的长度至多为 𝜎1 ‖𝐡‖，其中 𝜎1 是 \[𝐷𝐺\] 𝐩 的最大奇异值；而余项保持在 ‖𝐡‖2 的固定倍数之下，最终比 𝐡 本身还短。于是 𝐹 在 𝐪 处的展开式给出

𝐹(𝐺(𝐩 + 𝐡)) = 𝐹(𝐪) + \[𝐷𝐹\] 𝐪 𝐝 + 𝑂(‖𝐝‖2 )

= 𝐹(𝐪) + \[𝐷𝐹\] 𝐪 \[𝐷𝐺\] 𝐩 𝐡 + \[𝐷𝐹\] 𝐪 𝑂(‖𝐡‖2 ) + 𝑂(‖𝐝‖2 ).

179 viii · 172


<!-- Page 188 -->
![page 188](images/image-214.png)
![page 188](images/image-215.png)
![page 188](images/image-216.png)
![page 188](images/image-217.png)
![page 188](images/image-218.png)

chapter 25

𝐺 𝐹

𝐩 𝐪 = 𝐺(𝐩) 𝐹(𝐪) \[𝐷𝐺\] 𝐩 \[𝐷𝐹\] 𝐪 \[𝐷𝐺\] 𝐩

figure 25.1. The chain rule close up. A small disk about 𝐩, carried by 𝐺 and then 𝐹 (grey), nearly agrees with its images under \[𝐷𝐺\] 𝐩 and \[𝐷𝐹\] 𝐪 \[𝐷𝐺\] 𝐩 (dashed), the more so as it shrinks.

图 25.1. 链式法则的特写。𝐩 附近的一个小圆盘，经 𝐺 再经 𝐹 搬运（灰色），与其在 \[𝐷𝐺\] 𝐩 和 \[𝐷𝐹\] 𝐪 \[𝐷𝐺\] 𝐩 下的像（虚线）几乎一致，圆盘越小就越一致。

= \[𝐷(𝐹 ∘ 𝐺)\] \[𝐷𝐹\] \[𝐷𝐺\]

figure 25.2. The chain rule in shapes, for 𝐺 ∶ ℝ3 → ℝ4 and then 𝐹 ∶ ℝ4 → ℝ2 . Each entry of the product is a row of one derivative against a column of the other.

图 25.2. 链式法则的形状表示，其中 𝐺 ∶ ℝ3 → ℝ4，接着 𝐹 ∶ ℝ4 → ℝ2。乘积的每一项都是一个导数的一行与另一个导数的一列相乘。

Both leftovers are 𝑂(‖𝐡‖2 ). The first is a matrix applied to a vector kept below a fixed multiple of ‖𝐡‖2 , and as no matrix stretches a vector by more than its largest singular value, it is kept below a larger multiple; the second is held under a fixed multiple of ‖𝐝‖2 , and ‖𝐝‖2 under a fixed multiple of ‖𝐡‖2 . So

两个余项都是 𝑂(‖𝐡‖2 )。第一个是矩阵作用在一个保持在 ‖𝐡‖2 固定倍数之下的向量上，而由于没有矩阵能把向量拉伸超过其最大奇异值，它被保持在某个更大的倍数之下；第二个被限制在 ‖𝐝‖2 的固定倍数之下，而 ‖𝐝‖2 又在 ‖𝐡‖2 的固定倍数之下。因此

𝐹(𝐺(𝐩 + 𝐡)) = 𝐹(𝐪) + \[𝐷𝐹\] 𝐪 \[𝐷𝐺\] 𝐩 𝐡 + 𝑂(‖𝐡‖2 ),

and the matrix in front of 𝐡 is the derivative of the composition, written first without the points and then with them,

而 𝐡 前面的矩阵就是复合的导数，先不写点，再写上点，

\[𝐷(𝐹 ∘ 𝐺)\] = \[𝐷𝐹\] \[𝐷𝐺\] \[𝐷(𝐹 ∘ 𝐺)\] 𝐩 = \[𝐷𝐹\]𝐺(𝐩) \[𝐷𝐺\] 𝐩

The derivative of a composition is the composition of the derivatives, which for their matrices is a product: this is the chain rule. The shapes agree, with \[𝐷𝐹\] of shape 𝑚 × 𝑘 and \[𝐷𝐺\] of shape 𝑘 × 𝑛, which can be multiplied because the number of outputs of 𝐺 is the number of inputs of 𝐹. The product is 𝑚 × 𝑛, the shape of the derivative of a function from ℝ 𝑛 to ℝ 𝑚 .

复合的导数就是各导数的复合，对于它们的矩阵来说就是乘积：这就是链式法则。形状也吻合：\[𝐷𝐹\] 的形状是 𝑚 × 𝑘，\[𝐷𝐺\] 的形状是 𝑘 × 𝑛，二者可以相乘，因为 𝐺 的输出数等于 𝐹 的输入数。乘积是 𝑚 × 𝑛，正是从 ℝ 𝑛 到 ℝ 𝑚 的函数的导数的形状。

f ine pr int
细则

Where. The derivative of 𝐹 is evaluated at 𝐺(𝐩), the point the first stage delivered, not at 𝐩. In a network, the derivative of each layer is taken at the values that layer actually received, and so a composition is differentiated only after it has been run forward. Order. The product is written \[𝐷𝐹\] \[𝐷𝐺\], with the first stage on the right, as 𝐀𝐁 means do 𝐁, then 𝐀: \[𝐷𝐺\] acts on the displacement first, and the order of a matrix product cannot be changed.

在哪里。𝐹 的导数在 𝐺(𝐩) 处求值，也就是第一阶段交付的那个点，而不是在 𝐩 处。在网络中，每一层的导数都在该层实际接收到的取值处计算，因此复合只有在前向运行之后才能求导。次序。乘积写作 \[𝐷𝐹\] \[𝐷𝐺\]，第一阶段在右边，因为 𝐀𝐁 表示先做 𝐁、再做 𝐀：\[𝐷𝐺\] 先作用于位移，而矩阵乘积的次序不能改变。

180


<!-- Page 189 -->

the cha in rule

small cases
小情形

One dimension. When 𝑛 = 𝑘 = 𝑚 = 1, each derivative is a 1 × 1 matrix, a single number, and the chain rule reads (𝑓 ∘ 𝑔)′ = 𝑓′ 𝑔 ′ , (𝑓 ∘ 𝑔)′ (𝑎) = 𝑓′ (𝑔(𝑎)) 𝑔′ (𝑎).

一维。当 𝑛 = 𝑘 = 𝑚 = 1 时，每个导数都是 1 × 1 矩阵，即一个单独的数，链式法则读作 (𝑓 ∘ 𝑔)′ = 𝑓′ 𝑔 ′ ，(𝑓 ∘ 𝑔)′ (𝑎) = 𝑓′ (𝑔(𝑎)) 𝑔′ (𝑎)。

This is the rule taught in school as “the derivative of the outside, evaluated at the inside, times the derivative of the inside.” It is a product of matrices, performed on matrices too small to look like matrices. For example, 𝑒 𝑥 2 is the exponential applied after the square, so its derivative is 𝑒 𝑥 2 ⋅ 2𝑥. One neuron, again. A neuron, 𝑓(𝐱) = 𝜍(𝐰 ⋅ 𝐱 + 𝑏), is the pre-activation 𝐱 ↦ 𝐰 ⋅ 𝐱 + 𝑏 followed by the activation function. The pre-activation is a scalar field with gradient 𝐰, so its derivative is the row 𝐰 T , and the activation function has derivative𝜍 ′ (𝑧)at 𝑧 = 𝐰 ⋅𝐩+𝑏. The chain rule gives \[𝐷𝑓\] 𝐩 = 𝜍 ′ (𝑧) 𝐰T , a row, and stood upright it is the gradient 𝜍 ′ (𝑧) 𝐰 found earlier by expansion.

这就是学校里教的法则：“外层函数的导数，在内层处求值，乘以内层函数的导数。”它是矩阵的乘积，只不过作用在小得不像矩阵的矩阵上。例如，𝑒 𝑥 2 是先平方再取指数，所以它的导数是 𝑒 𝑥 2 ⋅ 2𝑥。再看单个神经元。神经元 𝑓(𝐱) = 𝜍(𝐰 ⋅ 𝐱 + 𝑏) 是激活前 𝐱 ↦ 𝐰 ⋅ 𝐱 + 𝑏 接着再作用激活函数。激活前是梯度为 𝐰 的标量场，所以它的导数是那一行 𝐰 T；激活函数在 𝑧 = 𝐰 ⋅𝐩+𝑏 处的导数是𝜍 ′ (𝑧)。链式法则给出 \[𝐷𝑓\] 𝐩 = 𝜍 ′ (𝑧) 𝐰T，是一行；把它竖直立起，就是前面用展开式求得的梯度 𝜍 ′ (𝑧) 𝐰。

Gradients. When the last stage is a scalar field, as a loss always is, the derivative of the composite, \[𝐷(𝑓 ∘ 𝐺)\] = \[𝐷𝑓\] \[𝐷𝐺\], is a row, and its gradient is that row stood upright. Standing a product upright reverses its order, (𝐀𝐁)T = 𝐁T𝐀 T , so that ∇(𝑓 ∘ 𝐺) = \[𝐷𝐺\] T ∇𝑓, ∇(𝑓 ∘ 𝐺)(𝐩) = \[𝐷𝐺\] T 𝐩 ∇𝑓(𝐺(𝐩)),

梯度。当最后一个阶段是标量场时（损失总是如此），复合的导数 \[𝐷(𝑓 ∘ 𝐺)\] = \[𝐷𝑓\] \[𝐷𝐺\] 是一行，其梯度就是把这一行竖直立起。把乘积竖直立起会颠倒其次序，(𝐀𝐁)T = 𝐁T𝐀 T，因此 ∇(𝑓 ∘ 𝐺) = \[𝐷𝐺\] T ∇𝑓，∇(𝑓 ∘ 𝐺)(𝐩) = \[𝐷𝐺\] T 𝐩 ∇𝑓(𝐺(𝐩))，

and the gradient at the output is carried back to the input by the transpose of the stage’s derivative. For the teacher’s loss 𝐿(𝚽) = ‖𝐲 − 𝐀𝚽‖2 , the affine function 𝐺(𝚽) = 𝐲 − 𝐀𝚽, whose derivative is −𝐀, is followed by 𝑓(𝐫) = ‖𝐫‖2 , whose gradient is 2𝐫, as for any squared length, so that ∇𝐿(𝚽) = (−𝐀)T 2𝐫 = −2 𝐀T 𝐫, the result found by expansion, in one line.

而输出处的梯度由该阶段导数的转置带回输入处。对于老师的损失 𝐿(𝚽) = ‖𝐲 − 𝐀𝚽‖2，仿射函数 𝐺(𝚽) = 𝐲 − 𝐀𝚽（其导数为 −𝐀）后面接着 𝑓(𝐫) = ‖𝐫‖2，后者的梯度是 2𝐫（任何平方长度都是如此），所以 ∇𝐿(𝚽) = (−𝐀)T 2𝐫 = −2 𝐀T 𝐫，这正是用展开式求得的结果，只用了一行。

no vacancy
没有空缺

The table of derivatives has one slot empty, for the logarithm, which is defined by undoing the exponential, and the chain rule fills it. Suppose 𝑓 ∶ ℝ → ℝ has an inverse 𝑓 −1, and that the inverse has a derivative; when 𝑓 ′ is not zero this is guaranteed by a theorem of analysis that this book does not prove. Both sides of 𝑓(𝑓−1(𝑦)) = 𝑦 can then be differentiated: the right side leaves 𝑦 alone and has derivative 1, and the chain rule applied to the left side gives

导数表还为对数留着一个空格，对数是通过撤销指数来定义的，而链式法则填补了它。假设 𝑓 ∶ ℝ → ℝ 有反函数 𝑓 −1，且该反函数有导数；当 𝑓 ′ 不为零时，这是本书不予证明的分析学定理所保证的。于是 𝑓(𝑓−1(𝑦)) = 𝑦 两边都可以求导：右边保持 𝑦 不变，导数为 1；对左边应用链式法则得到

𝑓 ′ (𝑓−1(𝑦)) (𝑓−1) ′ (𝑦) = 1, so (𝑓−1) ′ (𝑦) = 1 𝑓 ′ (𝑓−1(𝑦)) .

For the logarithm, 𝑓 is the exponential, 𝑓 ′ = 𝑓, and 𝑓(ln 𝑦) = 𝑦, so

对于对数，𝑓 就是指数函数，𝑓 ′ = 𝑓，且 𝑓(ln 𝑦) = 𝑦，所以

(ln 𝑦)′ = 1 𝑒 ln 𝑦 = 1 𝑦

181


<!-- Page 190 -->
![page 190](images/image-219.png)
![page 190](images/image-220.png)

chapter 25

𝑥 𝑒 𝑥

ln 𝑥

figure 25.3. The exponential and the logarithm, mirror images across the diagonal (dotted), with their tangents. Reflection exchanges rise and run, so the slopes are 𝑒 𝑎 and 1/𝑒𝑎 .

图 25.3. 指数函数与对数，关于对角线（虚线）互为镜像，并画出各自的切线。反射交换了纵增量与横增量，因此斜率分别是 𝑒 𝑎 和 1/𝑒𝑎 。

for every positive 𝑦, and the last slot of the table is filled: (ln 𝑥)′ = 1/𝑥. The same two lines work in any dimension. If 𝐹 ∶ ℝ𝑛 → ℝ𝑛 has an inverse with a derivative, then 𝐹 −1 ∘ 𝐹 leaves every point alone, its derivative is the identity matrix, and the chain rule gives \[𝐷𝐹−1\] 𝐹(𝐩) \[𝐷𝐹\] 𝐩 = 𝐈, so that

对每个正的 𝑦 成立，于是表中最后一格被填上：(ln 𝑥)′ = 1/𝑥。同样这两行在任何维度都成立。如果 𝐹 ∶ ℝ𝑛 → ℝ𝑛 有一个可导的反函数，那么 𝐹 −1 ∘ 𝐹 使每一点保持不变，其导数是单位矩阵，链式法则给出 \[𝐷𝐹−1\] 𝐹(𝐩) \[𝐷𝐹\] 𝐩 = 𝐈，因此

\[𝐷𝐹−1\] = \[𝐷𝐹\] −1 , \[𝐷𝐹−1\] 𝐹(𝐩) = \[𝐷𝐹\] −1 𝐩 ,

the inverse of the derivative matrix.

即导数矩阵的逆。

byproduct
副产品

𝑢𝑣

𝑢 𝑢 ′ ℎ 𝑣 𝑣 ′ ℎ

figure 25.4. The product rule as area. The rectangle 𝑢 by 𝑣 gains two strips, 𝑢 ′ ℎ by 𝑣 and 𝑢 by 𝑣 ′ ℎ, and a corner 𝑢 ′ 𝑣 ′ ℎ 2 . The product of two functions is a composition too: functions 𝑢 and 𝑣 of one variable, set side by side as 𝐻(𝑥) = (𝑢(𝑥), 𝑣(𝑥)) T , a function from ℝ to ℝ 2 , and followed by the multiplication𝑃(𝑠, 𝑡) = 𝑠𝑡, a scalar field on ℝ 2 , give the product 𝑢 𝑣. With one input frozen at a time,

图 25.4. 作为面积的乘积法则。𝑢 乘 𝑣 的矩形增加了两条带：𝑢 ′ ℎ 乘 𝑣 的一条，以及 𝑢 乘 𝑣 ′ ℎ 的一条，还有一个角上的 𝑢 ′ 𝑣 ′ ℎ 2。两个函数的乘积也是一种复合：单变量函数 𝑢 和 𝑣 并排放置为 𝐻(𝑥) = (𝑢(𝑥), 𝑣(𝑥)) T，一个从 ℝ 到 ℝ 2 的函数，后面接着乘法𝑃(𝑠, 𝑡) = 𝑠𝑡（ℝ 2 上的标量场），就得到乘积 𝑢 𝑣。每次冻结一个输入，

\[𝐷𝑃\] = \[𝑡 𝑠\], \[𝐷𝐻\] 𝑥 = \[ 𝑢 ′ (𝑥) 𝑣 ′ (𝑥) \],

and the chain rule gives

而链式法则给出

(𝑢 𝑣)′ = \[𝑣 𝑢\] \[ 𝑢 ′

𝑣 ′ \] = 𝑢 ′ 𝑣 + 𝑢 𝑣′ .

The product rule is a row times a column: each factor’s rate of change, weighted by the other factor. For quotients, one more derivative is needed, that of 𝑡 ↦ 1/𝑡. For 𝑡 ≠ 0, an exact identity, checked by putting the right side over a common denominator, gives

乘积法则就是一行乘以一列：每个因子的变化率都由另一个因子加权。对于商，还需要多求一个导数，即 𝑡 ↦ 1/𝑡 的导数。对于 𝑡 ≠ 0，把右边通分即可验证一个精确的恒等式：

1 𝑡 + ℎ = 1 𝑡 − ℎ 𝑡 2 + ℎ 2

𝑡 2 (𝑡 + ℎ) ,

182


<!-- Page 191 -->

the cha in rule

and the last term is 𝑂(ℎ2 ), being at most 2ℎ2 /|𝑡|3 once |ℎ| ≤ |𝑡|/2, so that (1/𝑡)′ = −1/𝑡2 , and by the chain rule (1/𝑣)′ = −𝑣 ′ /𝑣2 , which with the product rule gives

而最后一项是 𝑂(ℎ2 )，因为一旦 |ℎ| ≤ |𝑡|/2，它至多为 2ℎ2 /|𝑡|3，所以 (1/𝑡)′ = −1/𝑡2；由链式法则 (1/𝑣)′ = −𝑣 ′ /𝑣2，再与乘积法则结合给出

( 𝑢 𝑣 ) ′ = 𝑢 ′ 𝑣 − 𝑢 𝑣 ′

𝑣 2 = 𝑢 ′ 𝑣 − 𝑢 𝑣 ′

𝑣 2 .

the bends
弯曲处

The slopes of the smooth activation functions can now be found, each in a line or two.

现在可以求出那些平滑激活函数的斜率了，每个只用一两行。

The sigmoid. The sigmoid 𝜍(𝑧) = 1/(1 + 𝑒−𝑧) is 𝑡 ↦ 1/𝑡 applied after 𝑧 ↦ 1 + 𝑒−𝑧 , whose derivative is −𝑒 −𝑧. By the chain rule,

sigmoid。sigmoid 𝜍(𝑧) = 1/(1 + 𝑒−𝑧) 是 𝑡 ↦ 1/𝑡 接在 𝑧 ↦ 1 + 𝑒−𝑧 之后，后者的导数是 −𝑒 −𝑧。由链式法则，

𝜍 ′ (𝑧) = − 1 (1 + 𝑒−𝑧) 2 ⋅ (−𝑒−𝑧) = 1 1 + 𝑒−𝑧 ⋅ 𝑒 −𝑧 1 + 𝑒−𝑧 = 𝜍(𝑧)(1 − 𝜍(𝑧)).

The slope of the sigmoid is computed from its value alone, and since 𝑢(1−𝑢) = 1 4 −(𝑢− 1 2 ) 2 , it is never more than 1 4 , which it reaches at 𝑧 = 0, and where 𝜍(𝑧) is close to 0 or to 1, far from 𝑧 = 0, the slope is close to 0.

sigmoid 的斜率仅由其值即可算出；由于 𝑢(1−𝑢) = 1 4 −(𝑢− 1 2 ) 2，它永不超过 1 4，并在 𝑧 = 0 处达到该值；而在远离 𝑧 = 0、使 𝜍(𝑧) 接近 0 或 1 的地方，斜率接近 0。

The hyperbolic tangent. By the quotient rule and the derivatives of sinh and cosh,

双曲正切。由商的法则以及 sinh 和 cosh 的导数，

(tanh 𝑧)′ = ( sinh 𝑧 cosh 𝑧 ) ′ = cosh2 𝑧 − sinh2 𝑧 cosh2 𝑧 = 1 − tanh2 𝑧,

using cosh2 𝑧 − sinh2 𝑧 = 1, which follows from the definitions of cosh and sinh. The slope is largest, equal to 1, at 𝑧 = 0. Softplus. The softplus function 𝑠(𝑧) = ln(1 + 𝑒𝑧 ) is ReLU with its corner relaxed. By the chain rule and (ln 𝑦)′ = 1/𝑦,

利用 cosh2 𝑧 − sinh2 𝑧 = 1，这由 cosh 和 sinh 的定义得出。斜率在 𝑧 = 0 处最大，等于 1。Softplus。softplus 函数 𝑠(𝑧) = ln(1 + 𝑒𝑧 ) 是把拐角磨圆的 ReLU。由链式法则和 (ln 𝑦)′ = 1/𝑦，

𝑠 ′ (𝑧) = 𝑒 𝑧 1 + 𝑒𝑧 = 1 𝑒 −𝑧 + 1 = 𝜍(𝑧).

The derivative of softplus is the sigmoid, as the derivative of ReLU is the step, 0 for negative inputs and 1 for positive ones, and the sigmoid is that step relaxed. ReLU. The slope of ReLU is 0 for 𝑧 < 0 and exactly 1 for 𝑧 > 0; at 𝑧 = 0 there is none, and programs that train networks simply use 0 there. For positive 𝑧, then, a rate passes through ReLU unchanged.

softplus 的导数是 sigmoid，正如 ReLU 的导数是阶跃函数——负输入为 0、正输入为 1——而 sigmoid 就是那个阶跃函数的圆滑版。ReLU。ReLU 的斜率在 𝑧 < 0 时为 0，在 𝑧 > 0 时恰为 1；在 𝑧 = 0 处没有斜率，而训练网络的程序干脆在那里取 0。因此对于正的 𝑧，变化率原封不动地穿过 ReLU。

the works
全局

A neural network with 𝐾 layers takes an input 𝐱 = 𝐚0 through pre-activations 𝐳ℓ and activations 𝐚ℓ ,

一个有 𝐾 层的神经网络接受输入 𝐱 = 𝐚0，经过激活前的值 𝐳ℓ 和激活值 𝐚ℓ，

𝐳ℓ = 𝐖ℓ 𝐚ℓ−1 + 𝐛ℓ , 𝐚ℓ = 𝜍(𝐳ℓ ) (ℓ = 1, … , 𝐾 − 1),

183


<!-- Page 192 -->
![page 192](images/image-221.png)

chapter 25

𝐖1 𝜍 𝐖2 𝜍 𝐖3 𝐱 𝐳1 𝐚1 𝐳2 𝐚2 ̂𝐲

=

\[𝜕 ̂𝐲/𝜕𝐱\] 𝐖3 diag(𝜍′ (𝐳2 )) 𝐖2 diag(𝜍′ (𝐳1 )) 𝐖1

figure 25.5. A network of 𝛫 = 3 layers from ℝ 3 to ℝ 2 , and its derivative, the product of its stages’ derivatives, first stage on the right. Full matrices alternate with diagonal ones, whose slopes are taken in the forward pass.

图 25.5. 一个由 𝛫 = 3 层组成、从 ℝ 3 到 ℝ 2 的网络，以及它的导数——各阶段导数的乘积，第一阶段在最右边。全矩阵与对角矩阵交替出现，它们的斜率在前向传播中取得。

and puts out ̂𝐲 = 𝐳𝛫 = 𝐖𝛫𝐚𝛫−1 + 𝐛𝛫, with no activation function at the end. Each stage has its derivative, and the chain rule multiplies them, the first stage on the right:

并输出 ̂𝐲 = 𝐳𝛫 = 𝐖𝛫𝐚𝛫−1 + 𝐛𝛫，末尾没有激活函数。每个阶段都有自己的导数，链式法则把它们相乘，第一阶段在右边：

\[ 𝜕 ̂𝐲 𝜕𝐱 \] = 𝐖𝛫 diag(𝜍′ (𝐳𝛫−1))𝐖𝛫−1 ⋯𝐖2 diag(𝜍′ (𝐳1 ))𝐖1 ,

where diag(𝜍′ (𝐳ℓ )) is the diagonal matrix of the slopes 𝜍 ′ at the entries of 𝐳ℓ . Full matrices alternate with diagonal ones, and every diagonal factor is evaluated at the values 𝐳ℓ that the input actually produced on its way through, so that the formula cannot be used until the network has been run forward and those values kept. For a loss at the end, the product gains one more factor, a row, on the left, and the cost of multiplying it out depends on the order in which the factors are taken.

其中 diag(𝜍′ (𝐳ℓ )) 是斜率 𝜍 ′ 在 𝐳ℓ 各项处取值的对角矩阵。完整矩阵与对角矩阵交替出现，每个对角因子都在输入实际穿过网络时产生的 𝐳ℓ 值处求值，因此只有先让网络前向运行并保留这些值，才能使用该公式。若末尾还有一个损失，乘积会在左边多出一个因子（一行），而把它展开相乘的代价取决于取各因子的次序。

part ial cred it
部分功劳

The teacher’s model with one ReLU neuron,

老师的带一个 ReLU 神经元的模型，

̂𝑦 = 𝑤2 ReLU(𝑤1 𝑥 + 𝑏1 ) + 𝑏2 , has no formula for its best setting, and so raises a question: at a given setting, does changing a parameter a little help, and how fast? The chain rule answers it, at the setting 𝑤1 = 1, 𝑏1 = −6.5, 𝑤2 = 2, 𝑏2 = 6 (Figure 25.6), say, with the four parameters collected in the vector 𝚽 = (𝑤1 , 𝑏1 , 𝑤2 , 𝑏2 ) T . For the five first scores 𝑥𝑗 = 5, 6, 7, 8, 9, the pre-activations 𝑧𝑗 = 𝑥𝑗 − 6.5 are −1.5, −0.5, 0.5, 1.5, 2.5, none of them at the corner, the activations are 0, 0, 0.5, 1.5, 2.5, and the predictions are ̂𝐲 = (6, 6, 7, 9, 11)T . Against the second scores 𝐲 = (6, 5, 7, 9, 8)T the errors are 𝐫 = 𝐲 − ̂𝐲 = (0, −1, 0, 0, −3)T , and the loss 𝐿 = ‖𝐫‖2 is 10. The loss is the parameters-to-predictions function 𝚽 ↦ ̂𝐲, from ℝ 4 to ℝ 5 , followed by ̂𝐲 ↦ ‖𝐲 − ̂𝐲‖2 , whose derivative is the row (−2𝐫)T . Row 𝑗 of the derivative of the first function holds the rates at which the prediction ̂𝑦𝑗 = 𝑤2 ReLU(𝑤1 𝑥𝑗 + 𝑏1 ) + 𝑏2 responds

̂𝑦 = 𝑤2 ReLU(𝑤1 𝑥 + 𝑏1 ) + 𝑏2 对其最佳设定没有公式，于是引出一个问题：在某个给定设定下，稍微改变一个参数是否有帮助，有多快？链式法则给出答案，比如说在设定 𝑤1 = 1、𝑏1 = −6.5、𝑤2 = 2、𝑏2 = 6 处（图 25.6），四个参数收集在向量 𝚽 = (𝑤1 , 𝑏1 , 𝑤2 , 𝑏2 ) T 中。对于五个第一次分数 𝑥𝑗 = 5, 6, 7, 8, 9，激活前的值 𝑧𝑗 = 𝑥𝑗 − 6.5 为 −1.5、−0.5、0.5、1.5、2.5，没有一个落在拐角上；激活值为 0、0、0.5、1.5、2.5，预测值为 ̂𝐲 = (6, 6, 7, 9, 11)T。对照第二次分数 𝐲 = (6, 5, 7, 9, 8)T，误差为 𝐫 = 𝐲 − ̂𝐲 = (0, −1, 0, 0, −3)T，损失 𝐿 = ‖𝐫‖2 为 10。损失是“参数到预测”的函数 𝚽 ↦ ̂𝐲（从 ℝ 4 到 ℝ 5）后面接着 ̂𝐲 ↦ ‖𝐲 − ̂𝐲‖2，后者的导数是那一行 (−2𝐫)T。第一个函数的导数的第 𝑗 行包含预测 ̂𝑦𝑗 = 𝑤2 ReLU(𝑤1 𝑥𝑗 + 𝑏1 ) + 𝑏2 对四个参数的响应速率

184


<!-- Page 193 -->
![page 193](images/image-222.png)
![page 193](images/image-223.png)

the cha in rule

5 6 7 8 9 5 7 9 11

quiz 1 \[𝜕 ̂𝐲/𝜕𝚽\] 𝑤1 𝑏1 𝑤2 𝑏2

(−2𝐫)T \[𝜕𝐿/𝜕𝚽\]

figure 25.6. The five students and the one-ReLU model, flat up to 6.5 and then rising with slope 2. It misses the second student by 1 and the fifth by 3. figure 25.7. The derivative of the loss, (−2𝐫)T \[𝜕 ̂𝐲/𝜕𝚽\], zeros white: the doubled errors (left) against the derivative of the predictions (above), a row per student and a column per parameter. The second student’s error reaches only 𝑏2 ; the fifth’s reaches all four parameters.

图 25.6. 五名学生与单 ReLU 模型，在 6.5 之前是平的，之后以斜率 2 上升。它对第二名学生的误差为 1，对第五名为 3。图 25.7. 损失的导数 (−2𝐫)T \[𝜕 ̂𝐲/𝜕𝚽\]，零处为白色：加倍的误差（左）对照预测的导数（上），每名学生一行，每个参数一列。第二名学生的误差只到达 𝑏2；第五名的误差则到达全部四个参数。

to the four parameters. By the chain rule in one dimension these are 𝑤2 ReLU′ (𝑧𝑗 ) 𝑥𝑗 , 𝑤2 ReLU′ (𝑧𝑗 ), ReLU(𝑧𝑗 ), and 1, and so

对四个参数的响应。由一维链式法则，这些是 𝑤2 ReLU′ (𝑧𝑗 ) 𝑥𝑗、𝑤2 ReLU′ (𝑧𝑗 )、ReLU(𝑧𝑗 ) 和 1，因此

\[ 𝜕 ̂𝐲 𝜕𝚽 \] = \[ 0 0 0 1 0 0 0 1 14 2 0.5 1 16 2 1.5 1 18 2 2.5 1 \] .

The chain rule then gives the derivative of the loss, a row times a matrix,

于是链式法则给出损失的导数，一行乘以一个矩阵，

\[ 𝜕𝐿 𝜕𝚽 \] = (−2𝐫)T \[ 𝜕 ̂𝐲 𝜕𝚽 \] = \[0 2 0 0 6\] \[ 𝜕 ̂𝐲 𝜕𝚽 \] = \[108 12 15 8\],

each entry the row against one column of the derivative, as 2 × 0 + 6 × 18 = 108 for 𝑤1 , and the gradient is this row stood upright, ∇𝐿(𝚽) = (108, 12, 15, 8)T . Each number has a reading: all four are positive, so raising any one parameter a little raises the loss, and lowering it lowers it. The loss responds most to 𝑤1 , at rate 108, because 𝑤1 multiplies the first score, which is as large as 9 for the student the model misses most. The first two rows of the derivative are \[0 0 0 1\]: the first two students sit on the flat part of the activation function, where ReLU and its slope are both 0, so that of the four parameters only 𝑏2 can move their predictions. The second student’s error of −1 therefore reaches only 𝑏2 , while the fifth student’s error of −3 reaches all four. In a network of ReLU neurons, an error reaches a parameter only along a path on which no activation function has slope zero.

每一项都是那一行与导数的一列相乘，例如对 𝑤1 有 2 × 0 + 6 × 18 = 108；梯度就是把这一行竖直立起，∇𝐿(𝚽) = (108, 12, 15, 8)T。每个数都有读法：四个全为正，因此把任一参数稍微调高都会抬高损失，调低则降低。损失对 𝑤1 的响应最强，速率为 108，因为 𝑤1 乘以第一次分数，而对模型误差最大的那名学生来说，这个分数高达 9。导数的前两行是 \[0 0 0 1\]：前两名学生落在激活函数的平坦部分，那里 ReLU 及其斜率都是 0，因此四个参数中只有 𝑏2 能移动他们的预测。于是第二名学生的 −1 误差只到达 𝑏2，而第五名学生的 −3 误差到达全部四个。在 ReLU 神经元的网络中，误差只有沿着没有任何激活函数斜率为零的路径才能到达某个参数。

185


<!-- Page 194 -->


<!-- Page 195 -->

part v i i

# L E A R N I N G
学习

It is the part the book is named for.

这正是书名所指的那一部分。


<!-- Page 196 -->


<!-- Page 197 -->
![page 197](images/image-224.png)

26
