# Saturation
饱和

D epth is what lets a network compose many simple activation functions into one elaborate shape, and depth is also what puts its backward pass at risk. The backward step, \[𝐬ℓ \] = \[𝐬ℓ+1\]𝐖ℓ+1 𝐃ℓ , multiplies the sensitivity by two matrices at every layer: a weight matrix, and the diagonal matrix of the slopes of the activation function. In a network of a few layers this does no harm, but in a deep one the sensitivity reaching the first layer has been multiplied by dozens of such matrices, and a product of dozens of factors is seldom of moderate size. The backward pass itself, however depth may strain it, is not a property of networks at all, and the systems that train them run it through the ordinary programs in which networks are written.

深度使网络能够把许多简单的激活函数组合成一种精致的形状，而深度也正是使其反向通道处于危险之中的原因。反向步骤 \[𝐬ℓ \] = \[𝐬ℓ+1\]𝐖ℓ+1 𝐃ℓ 在每一层都把灵敏度乘以两个矩阵：一个权重矩阵，以及激活函数各斜率构成的对角矩阵。在只有几层的网络中这并无妨害，但在深度网络中，到达第一层的灵敏度已经乘以了几十个这样的矩阵，而几十个因子的乘积很少还能保持适中。然而，无论深度给它带来多大压力，反向通道本身根本不是网络的属性，训练网络的系统是通过书写网络所用的普通程序来运行它的。

d imm ing
变暗

𝑧 −4 −2 0 2 4 1/4 1

tanh′

𝜍 ′

figure 29.1. The slopes of the sigmoid, never above 1 4 , and of tanh (black). Both are nearly zero a few units from 0. The slope of the sigmoid is 𝜍 ′ = 𝜍(1 − 𝜍), and it is never more than 1 4 , so that every entry of 𝐃ℓ in a sigmoid network is at most 1 4 , and each backward step can shrink the sensitivity by a factor of four before the weights have any say. Ten backward steps can shrink it by a factor of 4 10, about a million. The plainest deep network is a chain of ten sig moid neurons, each feeding the next with weight 1 and bias 0, and on the input 0 its first pre-activation is 0, where the slope is 1 4 ; the next is 𝜍(0) = 0.5, where it is 0.235; the pre-activations then settle near 0.659, where the slope is 0.225. Each backward step multiplies the sensitivity by the slope at that layer, and after nine of them the sensitivity at the first neuron is 1.7 ×10−6 times the sensitivity at the last. The rates for the first neuron’s parameters are smaller by the same factor, so a step of descent that moves the last layer’s

图 29.1. sigmoid 的斜率从不超过 1 4 ，以及 tanh 的斜率（黑色）。两者在离 0 几个单位处都几乎为零。sigmoid 的斜率为 𝜍 ′ = 𝜍(1 − 𝜍)，从不超过 1 4 ，所以 sigmoid 网络中 𝐃ℓ 的每一项至多为 1 4 ，在权重发言之前，每个反向步骤就能把灵敏度缩小四倍。十个反向步骤能把它缩小 4 10 倍，约一百万倍。最朴素的深度网络是一条由十个 sigmoid 神经元组成的链，每个以权重 1、偏置 0 馈入下一个；在输入 0 上，它的第一个预激活是 0，那里斜率为 1 4 ；下一个是 𝜍(0) = 0.5，那里为 0.235；随后预激活稳定在 0.659 附近，那里斜率为 0.225。每个反向步骤把灵敏度乘以该层的斜率，九步之后，第一个神经元的灵敏度是最后一个的 1.7 ×10−6 倍。第一个神经元各参数的变化率也小同样的倍数，所以一步下降若把最后一层的

213 xi · 593

<!-- Page 222 -->
![page 222](images/image-248.png)

chapter 29

0

1

0.22 1.7 × 10 0.011 0.05 −6

figure 29.2. The chain of ten sigmoid neurons on the input 0. Each bar is the sensitivity there, in units of the last, a quarter or less at each step back.

图 29.2. 输入 0 上由十个 sigmoid 神经元组成的链。每根柱是该处的灵敏度，以最后一个为单位，每往回一步至多为四分之一。

parameters by a reasonable amount scarcely stirs the first layer’s. That is the best case, every pre-activation near the steep middle of the sigmoid, and a pre-activation far from 0 fares worse: the slope is 0.045 at a pre-activation of 3 and 0.0066 at 5, and the neuron has saturated: its output is pinned near 0 or 1, and it has grown lethargic, responding almost not at all to any change in its pre-activation. Whatever sensitivity reaches a saturated neuron, it passes back almost nothing, and the parameters below it hardly learn. The hyperbolic tangent is better in the middle, where its slope is 1, and worse at the edges, its slope 0.0099 at 3 and 0.00018 at 5. This is the vanishing gradient, which Sepp Hochreiter analyzed in his diploma thesis of 1991. In a deep network of sigmoids the layers near the output learn, while the layers near the input, the ones that see the raw data, hardly stir from their starting values. Depth, which is what makes networks expressive, made them all but untrainable, and for many years most networks stayed shallow.

参数移动一个合理的量，却几乎搅动不了第一层的参数。这还是最好的情形：每个预激活都在 sigmoid 陡峭的中部附近；而远离 0 的预激活更糟：在预激活为 3 处斜率为 0.045，在 5 处为 0.0066，此时神经元已经饱和：它的输出被钉在 0 或 1 附近，变得迟钝，对其预激活的任何变化几乎毫无反应。无论什么灵敏度到达一个饱和的神经元，它几乎什么都不往回传，它下方的参数也就几乎学不到东西。双曲正切在中部更好，那里斜率为 1，而在边缘更差，在 3 处斜率为 0.0099，在 5 处为 0.00018。这就是梯度消失，Sepp Hochreiter 在 1991 年的学位论文中对此作了分析。在 sigmoid 深度网络中，靠近输出的层在学习，而靠近输入的层——也就是看到原始数据的那些层——几乎不从它们的初始值动弹。深度使网络具有表达能力，却也使它们几乎无法训练，许多年来大多数网络都保持浅层。

next w inter
下一个冬天

The years after 1986 were warm ones for networks, which were tried on nearly every problem within reach. By the middle of the 1990s the field had begun to turn away from them, for reasons of the kind just computed. A network of one hidden layer was one nonlinear method among several, and a network of many layers was hard to train, since its first layers received almost nothing to learn from. Whoever trained even a shallow one chose the learning rate, the starting weights and the width of the hidden layer by trial, with no theorem to say whether the minimum that descent reached was a good one, or would be reached again from another start. The method that took their place came with a theorem. Vladimir Vapnik, at Bell Laboratories, with Boser and Guyon in 1992 and with Cortes in 1995, described what came to be called the support-vector machine, a single neuron that chooses, among all the hyperplanes that separate the examples, the one with the widest margin, the distance by which the nearest examples clear it. Finding that hyperplane is a problem whose loss has one bottom and no passes, so there is a single answer and a reliable way to reach it. For examples that no hyperplane separates, the machine does what the Mark I did, carrying each input by a fixed function into a space of many more dimensions, where only the hyperplane is learned. That function is never computed, since the method needs only dot

1986 年之后的那些年对网络来说是温暖的，人们几乎把网络试用于触手可及的每一个问题。到了 1990 年代中期，这个领域已经开始转而远离它们，原因正是刚才计算的那一类。单隐藏层的网络只是若干种非线性方法中的一种，而多层网络难以训练，因为它的最初几层几乎得不到可学习的东西。即便是训练一个浅层网络的人，也要靠试错来选择学习率、初始权重和隐藏层宽度，没有定理能说明下降法到达的极小值是否是一个好的极小值，或者从另一个起点是否还能再次到达它。取代它们的方法则附带一个定理。在贝尔实验室的 Vladimir Vapnik，1992 年与 Boser 和 Guyon、1995 年与 Cortes，描述了后来被称为支持向量机的东西：这是一个单一的神经元，在所有能把样本分开的超平面中，选择间隔最宽的那个，即最近样本越过它的距离。寻找这个超平面是一个损失只有一个谷底且没有通道的问题，所以答案唯一，而且有可靠的方法到达它。对于没有任何超平面能分开的样本，该机器就像 Mark I 那样做事：用一个固定的函数把每个输入带到一个维度高得多的空间，在那里只学习超平面。那个函数从不被计算，因为该方法只需要点

214

<!-- Page 223 -->
![page 223](images/image-249.png)

saturat ion

products in the larger space, and for the functions in use these come from dot products in the original one. In the plane, for instance,(𝐱 ⋅ 𝐲)2 is the dot product of(𝑥2 1 , √2 𝑥1 𝑥2 , 𝑥 2 2 ) T

积，而对于所用的这些函数，这些点积来自原始空间中的点积。例如，在平面中，(𝐱 ⋅ 𝐲)2 是 (𝑥2 1 , √2 𝑥1 𝑥2 , 𝑥 2 2 ) T

with the same column for 𝐲, so a dot product in a space of three dimensions is computed from one in two. On a grid of black and white pixels, with the dot product plus one raised to a power 𝑑, the larger space has a direction for every product of at most 𝑑 pixels, which makes the machine one of order 𝑑, exactly the kind whose limits Minsky and Papert had proved, and their theorems still held. On the standard collection of handwritten digits the machine of 1995 misjudged about one test digit in ninety, nearly as few as the best networks of its day, and the same examples always gave the same machine. Students and money moved toward the guarantees, as a generation earlier they had moved toward programs built from rules, and for networks it was winter again. A few stayed with deep ones, and from 2004 a small program of the Canadian Institute for Advanced Research, led by Geoffrey Hinton, with Yann LeCun and Yoshua Bengio among its members, kept at the problem of training them.

与 𝐲 的同一列向量的点积，所以三维空间中的点积由二维空间中的点积算出。在黑白像素的网格上，取点积加一后提升到 𝑑 次幂，更大的空间对至多 𝑑 个像素的每个乘积都有一个方向，这使得该机器成为 𝑑 阶的，正是 Minsky 和 Papert 曾证明其局限的那一类，而他们的定理仍然成立。在标准的手写数字集合上，1995 年的这台机器每九十个测试数字中约误判一个，几乎与当时最好的网络一样少，而且同样的样本总是给出同样的机器。学生和资金转向了那些有保证的方法，正如早一代人曾转向由规则构建的程序，对网络而言又是冬天了。少数人坚持研究深度网络，从 2004 年起，由 Geoffrey Hinton 领导、Yann LeCun 和 Yoshua Bengio 等参与的一个加拿大高级研究所的小型项目，继续攻克训练它们的问题。

the k ink
折角

The field had a habit of relaxing every corner and every jump, as the sigmoid relaxes the step function, because calculus wants smooth functions, yet the activation function that made deep networks easier to train is the one with its corner left in. The slope of ReLU is 0 for a negative pre-activation and exactly 1 for a positive one, so every entry of 𝐃ℓ in a ReLU network is 0 or 1. At an open neuron, one with positive pre-activation, the sensitivity passes back with no dimming at all, and at a closed one it stops. In 2011 Glorot, Bordes and Bengio reported that deep networks built from ReLUs trained better than networks built from the smooth activation functions, and within a few years ReLU had become the standard activation function for deep networks, and most of those used since are close variations on it. At its one point without a slope, a pre-activation of exactly 0, training programs use the slope 0.

这个领域习惯于把每个尖角和每个跳跃都柔化，正如 sigmoid 柔化了阶跃函数，因为微积分想要光滑的函数；然而，使深度网络更容易训练的激活函数，恰恰是那个把尖角保留下来的函数。ReLU 的斜率在预激活为负时是 0，在为正时恰好是 1，所以 ReLU 网络中 𝐃ℓ 的每一项都是 0 或 1。在一个开放的神经元——即预激活为正的神经元——处，灵敏度毫无衰减地向后传递，而在一个关闭的神经元处则停止。2011 年，Glorot、Bordes 和 Bengio 报告说，由 ReLU 构建的深度网络比由光滑激活函数构建的网络训练得更好，几年之内 ReLU 就成了深度网络的标准激活函数，此后使用的大多数都是它的近似变体。在它唯一没有斜率的那一点——预激活恰好为 0 处——训练程序采用斜率 0。

1 0 1 1 0 1 1 0 𝐖3 𝐃2 𝐖2 𝐃1 𝐖1

figure 29.3. Between the folds, a three-layer ReLU network is one product, its diagonal matrices of 0s and 1s recording which neurons are open. Between the folds. With ReLU in place of the sigmoid and the input 1, the chain of ten neu rons has every pre-activation equal to 1, every neuron open and every slope 1, and the sensi tivity at the first neuron equals the sensitivity at the last. In a wider network the diagonal matrices select, for each input fixes a pattern of open and closed neurons, and the inputs that open and close the same neurons form a region of the input space on which every 𝐃ℓ is the same diagonal matrix of 0s and 1s. There the network is a single affine function, and its derivative is the product

图 29.3. 在折痕之间，一个三层 ReLU 网络就是一个乘积，其对角矩阵中的 0 和 1 记录了哪些神经元是开放的。折痕之间。用 ReLU 代替 sigmoid 且输入为 1 时，十个神经元的链中每个预激活都等于 1，每个神经元都开放、每个斜率都是 1，第一个神经元的灵敏度等于最后一个的灵敏度。在更宽的网络中，对角矩阵起到选择作用，因为每个输入都固定了一种开放与关闭神经元的模式，而打开和关闭同一批神经元的那些输入构成输入空间中的一个区域，在该区域上每个 𝐃ℓ 都是同一个由 0 和 1 组成的对角矩阵。在那里网络就是一个仿射函数，其导数为乘积

𝐖𝛫 𝐃𝛫−1 𝐖𝛫−1 ⋯ 𝐃1 𝐖1 .

215

<!-- Page 224 -->
![page 224](images/image-250.png)
![page 224](images/image-251.png)

chapter 29

A ReLU network is made of affine pieces, joined along the folds where some pre-activation crosses 0, and on each piece its derivative is one matrix. The backward pass multiplies by the 𝐖’s and keeps, at each layer, only the entries of the open neurons: a sensitivity reaches a parameter only along a path of open neurons, as the one-ReLU model already showed.

ReLU 网络由仿射片段构成，沿着某些预激活穿越 0 的折痕连接起来，在每一片上它的导数都是一个矩阵。反向通道乘以各个 𝐖，并且在每层只保留开放神经元的项：灵敏度只能沿着一条由开放神经元组成的路径到达某个参数，正如单 ReLU 模型已经表明的那样。

𝐃ℓ

\[𝐬ℓ+1\]𝐖ℓ+1 \[𝐬ℓ \]

figure 29.4. The backward step at five ReLU neurons, two closed. With slopes 1 (dark) and 0, the row loses its entries at the closed neurons. A neuron that never opens. The same arithmetic has a cost, for a neuron that is closed on every training exam ple receives a sensitivity of zero from every example, its incoming weights and its bias get gradients of zero, and descent does not move them. Where the neuron reads the examples themselves, as in a first layer, nothing ever will; deeper in a network, a change in the layers below can open it again. With the bias 𝑏1 = −10, the one-ReLU model keeps its hidden neuron closed for all five students, since every first score is at most 9, and of its four parameters only 𝑏2 has a gradient that is not zero. Descent moves 𝑏2 to 7, the class average, and stops: the model has become the flat line 𝑦 = 7, with loss 1.00, at a flat point that is far from the best the model can do. The neuron is called dead, and in large networks some fraction of the neurons die this way during training, which practitioners watch for.

图 29.4. 五个 ReLU 神经元处的反向步骤，其中两个关闭。斜率为 1（深色）和 0，行向量在关闭的神经元处失去其项。永不开放的神经元。同样的算术也有代价，因为一个在每个训练样本上都关闭的神经元，从每个样本接收到的灵敏度都是零，它的入射权重和偏置得到的梯度都是零，下降法不会移动它们。当神经元读取样本本身时，如在第一层，就再没有什么能改变它；在网络的更深处，下方各层的变化可以重新打开它。取偏置 𝑏1 = −10 时，单 ReLU 模型对五名学生都保持其隐藏神经元关闭，因为每个第一次成绩至多为 9，而其四个参数中只有 𝑏2 的梯度非零。下降法把 𝑏2 移到 7，即全班平均值，然后停止：模型变成了水平直线 𝑦 = 7，损失为 1.00，停在一个远非模型所能达到的最佳之处的平坦点上。这个神经元被称为死亡神经元，在大型网络中，训练期间有一定比例的神经元以这种方式死去，这是实践者所要留意的。

elast ic
弹性

The slopes are only half of each backward step, the other half being the weight ma trix, which can shrink a sensitivity or stretch it. The row \[𝐬ℓ+1\]𝐖ℓ+1 is the transpose of 𝐖T ℓ+1\[𝐬ℓ+1\] T , and 𝐖T has the same singular values as 𝐖, since 𝐖T = 𝐕𝚺T𝐔 T , and so for a square weight matrix the length of the sensitivity is multiplied by a number between the smallest and the largest singular value of 𝐖ℓ+1. If every connection in the chain of ReLU neurons is given the weight 2 instead of 1, every neuron is still open and every slope still 1, and every backward step doubles the sensitivity, which after nine steps has grown by 2 9 = 512; with weight 1 2 it shrinks by the same factor. Fifty layers turn a factor of 1.1 per layer into 117, and 0.9 into 0.005. Sensitivities that grow without control make the gradient enormous and the steps of descent wild, and the problem is called the exploding gradient, the vanishing gradient’s twin. The same matrices act on small changes as they pass forward, so a network whose backward pass explodes also amplifies some small changes on their way forward. The two problems are one question, for the sensitivity at the first layer is the seed multiplied by the whole product 𝐖𝛫𝐃𝛫−1 ⋯𝐖2𝐃1 , and what matters is the spread of that product’s singular values: if they are far below 1, the sensitivity vanishes, if far above, it explodes, and if some are far below and others far above, it does both at once in different directions. Singular values of the individual factors near 1 are not enough, since small excesses compound over many layers. Training a deep network well requires keeping that

斜率只是每个反向步骤的一半，另一半是权重矩阵，它既能缩小也能拉伸灵敏度。行 \[𝐬ℓ+1\]𝐖ℓ+1 是 𝐖T ℓ+1\[𝐬ℓ+1\] T 的转置，而 𝐖T 与 𝐖 有相同的奇异值，因为 𝐖T = 𝐕𝚺T𝐔 T ，所以对于方阵权重矩阵，灵敏度的长度被乘以一个介于 𝐖ℓ+1 的最小与最大奇异值之间的数。如果把 ReLU 神经元链中的每条连接都赋予权重 2 而不是 1，每个神经元仍然开放、每个斜率仍然是 1，而每个反向步骤都使灵敏度加倍，九步之后增长到 2 9 = 512 倍；取权重 1 2 则缩小同样的倍数。五十层会把每层 1.1 的因子变成 117，把 0.9 变成 0.005。失控增长的灵敏度使梯度变得巨大、下降的步子变得狂野，这个问题被称为梯度爆炸，是梯度消失的孪生兄弟。同样的矩阵也作用于向前传递的微小变化，所以反向通道会爆炸的网络，也会在其前向途中放大某些微小变化。这两个问题其实是同一个问题，因为第一层的灵敏度是种子乘以整个乘积 𝐖𝛫𝐃𝛫−1 ⋯𝐖2𝐃1 ，要紧的是这个乘积奇异值的散布：若它们远低于 1，灵敏度就消失；若远高于 1，就爆炸；若有的远低、有的远高，它就在不同方向上同时表现两者。各个因子的奇异值接近 1 还不够，因为微小的超出会在许多层上累积。要训练好一个深度网络，就需要让那个

216

<!-- Page 225 -->

saturat ion

product from vanishing or exploding, from the first step of training to the last.

乘积从训练的第一步到最后一步都不消失也不爆炸。

r ight start
正确的开局

The square matrices that preserve every length are the orthogonal matrices, with 𝐐 T𝐐 = 𝐐𝐐T = 𝐈. A row passes through one unchanged in length, since

保持一切长度的方阵是正交矩阵，满足 𝐐 T𝐐 = 𝐐𝐐T = 𝐈。一个行向量穿过它时长度不变，因为

‖\[𝐬\]𝐐‖2 = \[𝐬\]𝐐 (\[𝐬\]𝐐)T = \[𝐬\] 𝐐𝐐T \[𝐬\]T = ‖\[𝐬\]‖2 ,

and a product of orthogonal matrices is orthogonal, with every singular value 1, so that a stack of layers with orthogonal weights and no activation functions carries every sensitivity back to the first layer at exactly its starting length, through any depth. In the chain of single neurons, the orthogonal 1 × 1 matrices are 1 and −1, and the weight 1 was this case. This is a reason to start the weights at an orthogonal matrix, and a common practice chooses a random orthogonal matrix for each layer, though the activation functions interfere. Between layers of ReLUs, the diagonal matrices close some neurons and with them some entries of every sensitivity, roughly half of them for a random start, and closing about half the entries halves the squared length on average, so that practitioners scale orthogonal starting weights up by√2, which restores it. Training then moves the weights away from orthogonal at its first step, since subtracting a gradient from an orthogonal matrix rarely leaves one. A good start does not keep the product well behaved for the length of training, and what keeps it so is the design of the network: the normalization layers, and connections that add each layer’s output to its input, so that every sensitivity has a path back to the first layer along which nothing dims it.

而正交矩阵的乘积仍是正交矩阵，每个奇异值都是 1，所以一叠具有正交权重且没有激活函数的层，无论多深，都会把每个灵敏度以恰好起始的长度带回第一层。在单神经元的链中，正交的 1 × 1 矩阵是 1 和 −1，而权重 1 正是这种情形。这就是把权重初始化为正交矩阵的一个理由，常见的做法是每层选一个随机的正交矩阵，尽管激活函数会干扰。在 ReLU 层之间，对角矩阵会关闭一些神经元，随之也关闭每个灵敏度的一些项，对随机起点而言大约是一半；关闭约一半的项会使平方长度平均减半，所以实践者把正交初始权重放大√2 倍，以恢复它。训练则在第一步就把权重移离正交，因为从正交矩阵中减去梯度很少还能得到正交矩阵。良好的开局并不能使乘积在整个训练过程中都表现良好，真正使它保持良好的是网络的设计：归一化层，以及把每层的输出加到其输入上的连接，使每个灵敏度都有一条通往第一层的路径，沿途没有任何东西使其衰减。

autop ilot
自动驾驶

𝑥 = 1

𝑦 = 𝑒 𝑢 = 𝑥𝑦 𝑣 = ln 𝑢 𝑓 = 𝑥𝑣 \[𝐬𝑓 \] = 1

1 1/𝑒 1/𝑒 1 + 1 = 2

figure 29.5. The record of 𝑓 = 𝑥 ln(𝑥𝑦). The input 𝑥 is used twice, and its two sensitivities add. Nothing in backpropagation required its stages to be the layers of a network, only a composition of stages, each with a derivative that can be evaluated where the forward pass went, and a record of the forward pass to evaluate it with. Any computer program that com putes a number from other numbers by additions, multiplications, exponentials, logarithms, sines, and the like is such a composition, since each of these has its derivative in the tables of Chapters 23 and 25.

图 29.5. 𝑓 = 𝑥 ln(𝑥𝑦) 的记录。输入 𝑥 被使用了两次，它的两个灵敏度相加。反向传播中没有任何东西要求它的各个阶段必须是网络的层，只要求它们是阶段的复合，每个阶段的导数都能在前向通道经过的地方求值，并且有一份前向通道的记录可供求值之用。任何通过加法、乘法、指数、对数、正弦等等从其他数计算出一个数的计算机程序，都是这样的复合，因为每一种运算的导数都在第 23 章和第 25 章的表中。

A program. The program that computes 𝑓(𝑥, 𝑦) = 𝑥 ln(𝑥𝑦) in three lines,

一个程序。用三行计算 𝑓(𝑥, 𝑦) = 𝑥 ln(𝑥𝑦) 的程序，

𝑢 = 𝑥𝑦, 𝑣 = ln 𝑢, 𝑓 = 𝑥𝑣,

run at 𝑥 = 1, 𝑦 = 𝑒, leaves the record 𝑢 = 𝑒and 𝑣 = 1, with 𝑓 = 1. Run backward, it starts from \[𝐬𝑓 \] = 1, with \[𝐬𝑢 \] written for the rate at which 𝑓 responds to 𝑢, and so on. The

在 𝑥 = 1, 𝑦 = 𝑒 上运行时，留下记录 𝑢 = 𝑒 和 𝑣 = 1，且 𝑓 = 1。反向运行时，它从 \[𝐬𝑓 \] = 1 开始，用 \[𝐬𝑢 \] 表示 𝑓 对 𝑢 的响应变化率，诸如此类。

217

<!-- Page 226 -->
![page 226](images/image-252.png)

chapter 29

last line gives \[𝐬𝑣 \] = 𝑥 = 1, and also a rate for 𝑥, namely 𝑣 = 1, since 𝑥 entered that line directly. The middle line gives \[𝐬𝑢 \] = \[𝐬𝑣 \]/𝑢 = 1/𝑒, by (ln 𝑢)′ = 1/𝑢. The first line gives \[𝐬𝑦 \] = \[𝐬𝑢 \] 𝑥 = 1/𝑒 and a second rate for 𝑥, \[𝐬𝑢 \] 𝑦 = 1. The input 𝑥 was used twice, and its two rates add: \[𝐬𝑥 \] = 1 + 1 = 2, \[𝐬𝑦 \] = 1 𝑒 . The two rates add because 𝑥 reaches 𝑓 by two paths, and the chain rule says so directly: using 𝑥 twice is the stage 𝑥 ↦ (𝑥, 𝑥)T , whose derivative is the column of two 1s, and a row times that column is a sum. Differentiating 𝑓 = 𝑥 ln 𝑥+𝑥 ln 𝑦 by hand givesln(𝑥𝑦)+1 = 2 and 𝑥/𝑦 = 1/𝑒, the same numbers.

最后一行给出 \[𝐬𝑣 \] = 𝑥 = 1，还给出 𝑥 的一个变化率，即 𝑣 = 1，因为 𝑥 直接进入了那一行。中间一行由 (ln 𝑢)′ = 1/𝑢 给出 \[𝐬𝑢 \] = \[𝐬𝑣 \]/𝑢 = 1/𝑒。第一行给出 \[𝐬𝑦 \] = \[𝐬𝑢 \] 𝑥 = 1/𝑒 以及 𝑥 的第二个变化率 \[𝐬𝑢 \] 𝑦 = 1。输入 𝑥 被使用了两次，它的两个变化率相加：\[𝐬𝑥 \] = 1 + 1 = 2，\[𝐬𝑦 \] = 1 𝑒 。两个变化率之所以相加，是因为 𝑥 通过两条路径到达 𝑓，链式法则直接说明了这一点：把 𝑥 使用两次就是阶段 𝑥 ↦ (𝑥, 𝑥)T ，其导数是由两个 1 组成的列，而一行乘以该列就是一个求和。手工对 𝑓 = 𝑥 ln 𝑥+𝑥 ln 𝑦 求导，得到ln(𝑥𝑦)+1 = 2 和 𝑥/𝑦 = 1/𝑒，数值相同。

forward reverse \[𝐷𝐿\]

figure 29.6. What one pass yields: forward, a column of the derivative, cheap with few inputs; backward, a row, and the derivative of a loss is a single row. Automatic differentiation. Done by program, for any such code, this is called automatic differentiation. As a program runs, the system records each operation and the values it produced; asked for a gradient, it runs back ward through the record, applying at each operation the derivative it knows for it and adding rates wherever a value was used more than once. The result is exact up to the rounding of the computer’s arithmetic, being neither the quotient of nudged parameters nor a for mula worked out by hand and typed in. Run backward from a single output, as here, it is called reverse mode, and it costs a small multiple of running the program once, however many inputs there are. There is also a forward mode, the other order of the product, which carries rates forward alongside the values and is the cheaper order when there are few inputs and many outputs; a loss has one output and as many inputs as the network has parameters, which is why training uses reverse mode. The systems that train networks are built on reverse mode, and a practitioner writes the network and its loss as an ordinary program and then one line more, which in one widely used system reads loss.backward()

图 29.6. 一遍通道产出什么：前向，导数的一列，输入少时便宜；反向，一行，而损失的导数就是单一的一行。自动微分。由程序来完成，对任何这样的代码，都称为自动微分。程序运行时，系统记录每个操作及其产生的值；当被要求给出梯度时，它沿着记录向后运行，在每个操作处应用它所知道的该操作的导数，并在某个值被多次使用的地方把变化率相加。结果精确到计算机算术的舍入为止，既不是扰动参数的商，也不是手工推导后键入的公式。像这里这样从单个输出向后运行，称为反向模式，无论有多少输入，它的代价只是运行程序一次的一个小倍数。还有前向模式，即乘积的另一种次序，它把变化率与值一起向前携带，在输入少而输出多时是更便宜的次序；损失只有一个输出，而输入数与网络的参数一样多，这就是为什么训练采用反向模式。训练网络的系统就建立在反向模式之上，实践者把网络及其损失写成一个普通程序，然后再加一行，在某个广泛使用的系统中这一行写作 loss.backward()

and after it every parameter of the network holds its rate, ready for the step of descent.

在它之后，网络的每个参数都持有其变化率，随时可供下降的一步使用。

218

<!-- Page 227 -->
![page 227](images/image-253.png)

interlude
