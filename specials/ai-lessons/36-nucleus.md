# Nucleus
核心

B ackpropagation needs one thing from the loss and nothing else: the seed, the sensitivity of the loss to the output pre-activations, which for a classifier are the logits 𝐳 = (𝑧1 , … , 𝑧𝑛 ) T , so that the seed is the row \[𝜕𝐿/𝜕𝐳\], one entry for each score. For one example whose true answer is 𝑐, the cross-entropy loss is

反向传播只需要损失函数提供一样东西，别无其他：种子，即损失对输出预激活的敏感度；对分类器而言，这些预激活就是 logits 𝐳 = (𝑧1 , … , 𝑧𝑛 ) T ，于是种子就是行向量 \[𝜕𝐿/𝜕𝐳\]，每个分数对应一项。对某个真实答案为 𝑐 的样本，交叉熵损失是

𝐿 = ln(𝑒𝑧1 + 𝑒𝑧2 + ⋯ + 𝑒𝑧𝑛 ) − 𝑧𝑐 ,

and it threatens to make the row expensive.

而这有可能让这个行向量变得昂贵。

two-l iner
两行推导

With 𝑆 = 𝑒𝑧1+⋯+𝑒𝑧𝑛 , the derivative with respect to one score 𝑧𝑗 , the others held fixed, takes two lines. The first term is the logarithm of 𝑆, and by the chain rule, with (ln 𝑆)′ = 1/𝑆 and (𝑒𝑧𝑗 ) ′ = 𝑒 𝑧𝑗 , 𝜕 𝜕𝑧𝑗 ln 𝑆 = 1 𝑆 𝑒 𝑧𝑗 = ̂𝑦𝑗 ,

令 𝑆 = 𝑒𝑧1+⋯+𝑒𝑧𝑛 ，对其中一个分数 𝑧𝑗 求导（其余保持不变）只需两行。第一项是 𝑆 的对数，由链式法则，利用 (ln 𝑆)′ = 1/𝑆 和 (𝑒𝑧𝑗 ) ′ = 𝑒 𝑧𝑗 ，有 𝜕 𝜕𝑧𝑗 ln 𝑆 = 1 𝑆 𝑒 𝑧𝑗 = ̂𝑦𝑗 ，

the network’s own probability for outcome 𝑗. The second term, −𝑧𝑐 , has derivative −1 when 𝑗 = 𝑐 and 0 for every other 𝑗, which is to say −𝑦𝑗 , where 𝐲 = 𝐞𝑐 is the target, so that

即网络自己赋予结果 𝑗 的概率。第二项 −𝑧𝑐 在 𝑗 = 𝑐 时导数为 −1，对其他每个 𝑗 为 0，也就是 −𝑦𝑗 ，其中 𝐲 = 𝐞𝑐 是目标，于是

\[ 𝜕𝐿 𝜕𝐳 \] = ( ̂𝐲 − 𝐲)T

The seed is distribution minus truth. The exponentials, the division inside softmax, and the logarithm of the surprise have between them left a difference of two points of the simplex.

种子就是分布减去真相。指数运算、softmax 内部的除法以及惊讶度的对数，它们合在一起最终只留下单纯形上两点之差。

dé jà vu
既视感

245 v · 537


<!-- Page 254 -->
![page 254](images/image-270.png)
![page 254](images/image-271.png)

chapter 33

̂𝐲 − 𝐲 ̂𝐲

four = 𝐲 nine seven

figure 33.1. The seed for the smudge, on the triangle of the four, the nine and the seven: the arrow ̂𝐲 − 𝐲 from the truth, a vertex, to the distribution, lying along the triangle. In the first account of backpropagation the output layer had no activation function, the prediction was the pre-activations themselves, ̂𝐲 = 𝐳𝛫, the loss was 1 2 ‖ ̂𝐲 − 𝐲‖2 , and the seed was \[𝐬𝛫\] = ( ̂𝐲 − 𝐲)T , guess minus target. Here the prediction is the soft max of the logits and the loss is a surprise, and the seed is ( ̂𝐲 − 𝐲)T again: the same symbols, standing in the same place, playing the same part. What they mean has changed, since ̂𝐲 is now a distribution and 𝐲 a vertex of the simplex, and the formula has not. Nothing after the seed changes: the backward step \[𝐬ℓ \] = \[𝐬ℓ+1\]𝐖ℓ+1 𝐃ℓ runs exactly as before, the deliveries \[𝐬ℓ \] T for the biases and \[𝐬ℓ \] T 𝐚 T ℓ−1 for the weights are made exactly as before, and the cost is still a small multiple of one forward pass. The only new work is in the forward pass, which applies softmax to the scores at the end, and in the seed, which subtracts the target from the result. A program that trained the digit network on squared miss trains it on cross-entropy after a change to two lines, and the backward pass, which is most of the program, goes untouched.

图 33.1. 污迹样本的种子，画在由 4、9 和 7 构成的三角形上：箭头 ̂𝐲 − 𝐲 从真相（一个顶点）指向分布，落在三角形之内。在反向传播最初的叙述中，输出层没有激活函数，预测就是预激活本身，̂𝐲 = 𝐳𝛫，损失是 1 2 ‖ ̂𝐲 − 𝐲‖2 ，种子是 \[𝐬𝛫\] = ( ̂𝐲 − 𝐲)T ，即猜测减去目标。这里预测是 logits 的 softmax，损失是一种惊讶度，而种子仍然是 ( ̂𝐲 − 𝐲)T：同样的符号，站在同样的位置，扮演同样的角色。它们的含义变了——因为现在 ̂𝐲 是一个分布，而 𝐲 是单纯形的一个顶点——但公式没有变。种子之后的一切都没有变：反向步骤 \[𝐬ℓ \] = \[𝐬ℓ+1\]𝐖ℓ+1 𝐃ℓ 完全照旧运行，递送给偏置的 \[𝐬ℓ \] T 和递送给权重的 \[𝐬ℓ \] T 𝐚 T ℓ−1 也完全照旧，代价仍然是一次前向传播的小倍数。唯一的新工作在前向传播（在末尾对分数应用 softmax）和种子（从结果中减去目标）里。一个原先按平方误差训练数字网络的程序，只要改两行就能改用交叉熵训练，而构成程序大部分的反向传播则原封不动。

close read ing
细读

For the smudge, with only the four, the nine, and the seven in play, the scores 4.1, 3.6, 3.2 gave the distribution ̂𝐲 ≈ (0.497, 0.301, 0.202)T , and the truth was the four, so ̂𝐲 − 𝐲 ≈ (0.497 − 1, 0.301, 0.202)T = (−0.503, 0.301, 0.202)T . A step of descent moves the scores against this, raising the score of the four and lowering the scores of the nine and the seven. Each wrong answer is pushed down in proportion to the probability the network gave it, and the right answer is pushed up by its shortfall, 1− ̂𝑦𝑐 , the amount of probability it lacked. A wrong answer given probability zero would not be pushed at all, nor would the right answer given probability one, there being nothing to correct.

对于污迹样本，只有 4、9 和 7 参与，分数 4.1、3.6、3.2 给出的分布是 ̂𝐲 ≈ (0.497, 0.301, 0.202)T ，而真相是 4，所以 ̂𝐲 − 𝐲 ≈ (0.497 − 1, 0.301, 0.202)T = (−0.503, 0.301, 0.202)T 。下降的一步沿着相反方向移动分数，提高 4 的分数，降低 9 和 7 的分数。每个错误答案按其被赋予的概率成比例地下压，而正确答案按其缺口 1− ̂𝑦𝑐 上推，即它所缺少的那部分概率。被赋予零概率的错误答案根本不会被推动，被赋予概率一的正确答案也不会，因为没有什么需要纠正。

− = −0.503 0.301 0.202 ̂𝐲 𝐲 ̂𝐲 − 𝐲

figure 33.2. The seed for the smudge. Its entries add up to zero, and the true answer’s is its shortfall, negated. The entries add up to zero, since those of ̂𝐲 add up to one, and so do those of 𝐲, so that ( ̂𝐲 − 𝐲) ⋅ 𝟏 = 1 − 1 = 0. That is the blindness of softmax appearing in the gradient, for softmax cannot see a change of the scores along 𝟏, hence neither can the loss, whose gradient has no component along 𝟏. A step against the seed raises the score of the four by exactly as much as it lowers the scores of the nine and the seven together, and it does not move the scores along 𝟏, the one direction that would change no probability.

图 33.2. 污迹样本的种子。它的各项之和为零，而正确答案那一项是其缺口的相反数。各项之和为零，因为 ̂𝐲 的各项之和为 1，𝐲 的各项之和也为 1，于是 ( ̂𝐲 − 𝐲) ⋅ 𝟏 = 1 − 1 = 0。这就是 softmax 的盲点出现在梯度中：softmax 看不见分数沿 𝟏 方向的变化，因此损失也看不见，它的梯度在 𝟏 方向上没有分量。沿着种子的反方向走一步，把 4 的分数提高的量恰好等于把 9 和 7 的分数一起降低的量，而且不会沿 𝟏 方向移动分数——那是唯一不会改变任何概率的方向。

246


<!-- Page 255 -->
![page 255](images/image-272.png)
![page 255](images/image-273.png)

nucleus

cancellat ion
抵消

The two lines of the first section took a shortcut, simplifying the loss before differentiating. The long way, through the two stages one at a time, shows where the complications went.

第一节的两行推导走了一条捷径：在求导之前先简化了损失。而逐次经过两个阶段的漫长路径，则展示了那些复杂之处去了哪里。

− =

figure 33.3. The derivative of softmax: a diagonal matrix minus an outer product. The first stage is softmax, from scores to distribu tion. By the quotient rule, the entry ̂𝑦𝑖 = 𝑒 𝑧𝑖/𝑆 has partial derivative 𝜕 ̂𝑦𝑖 𝜕𝑧𝑗 = 𝑒 𝑧𝑖 𝑆 \[𝑖 = 𝑗\] − 𝑒 𝑧𝑖𝑒 𝑧𝑗 𝑆 2 = ̂𝑦𝑖 \[𝑖 = 𝑗\] − ̂𝑦𝑖 ̂𝑦𝑗 ,

图 33.3. softmax 的导数：一个对角矩阵减去一个外积。第一阶段是 softmax，从分数到分布。由商的求导法则，元素 ̂𝑦𝑖 = 𝑒 𝑧𝑖/𝑆 的偏导数为 𝜕 ̂𝑦𝑖 𝜕𝑧𝑗 = 𝑒 𝑧𝑖 𝑆 \[𝑖 = 𝑗\] − 𝑒 𝑧𝑖𝑒 𝑧𝑗 𝑆 2 = ̂𝑦𝑖 \[𝑖 = 𝑗\] − ̂𝑦𝑖 ̂𝑦𝑗 ，

where \[𝑖 = 𝑗\] is 1 when 𝑖 = 𝑗 and 0 otherwise. Assem bled into a matrix, \[𝐷 softmax\] 𝐳 = diag( ̂𝐲) − ̂𝐲 ̂𝐲T , a diagonal matrix minus an outer product. It sends 𝟏 to ̂𝐲 − ̂𝐲 ( ̂𝐲 ⋅ 𝟏) = ̂𝐲 − ̂𝐲 = 𝟎, so 𝟏 is in its kernel, as it must be. For the smudge it is \[ 0.250 −0.150 −0.100 −0.150 0.211 −0.061 −0.100 −0.061 0.161 \],

其中当 𝑖 = 𝑗 时 \[𝑖 = 𝑗\] 为 1，否则为 0。把它们组装成矩阵，\[𝐷 softmax\] 𝐳 = diag( ̂𝐲) − ̂𝐲 ̂𝐲T ，即一个对角矩阵减去一个外积。它把 𝟏 映到 ̂𝐲 − ̂𝐲 ( ̂𝐲 ⋅ 𝟏) = ̂𝐲 − ̂𝐲 = 𝟎，所以 𝟏 在它的核中，理应如此。对污迹样本，它是 \[ 0.250 −0.150 −0.100 −0.150 0.211 −0.061 −0.100 −0.061 0.161 \],

every row and every column adding up to zero. The second stage is the surprise, ln(1/ ̂𝑦𝑐 ), a scalar field on the distributions whose only partial derivative that is not zero is −1/ ̂𝑦𝑐 , in position 𝑐, so that its derivative is the row −𝐞T 𝑐 / ̂𝑦𝑐 . The chain rule multiplies the two, the last stage on the left:

每一行和每一列之和都为零。第二阶段是惊讶度 ln(1/ ̂𝑦𝑐 )，它是定义在分布上的一个标量场，唯一非零的偏导数位于位置 𝑐，为 −1/ ̂𝑦𝑐 ，因此它的导数是行向量 −𝐞T 𝑐 / ̂𝑦𝑐 。链式法则把两者相乘，最后一级在左边：

− 1 ̂𝑦𝑐 𝐞 T 𝑐 (diag( ̂𝐲) − ̂𝐲 ̂𝐲T ) = − 1 ̂𝑦𝑐 ( ̂𝑦𝑐 𝐞 T 𝑐 − ̂𝑦𝑐 ̂𝐲 T ) = ̂𝐲T − 𝐞T 𝑐 .

\[𝐷 softmax\] 𝐳

−𝐞T 𝑐 / ̂𝑦𝑐 ( ̂𝐲 − 𝐲)T

figure 33.4. The seed the long way, for 𝑛 = 5. The derivative of the surprise, a row whose one nonzero entry sits at 𝑐, picks out row 𝑐 of the derivative of softmax. The factor 1/ ̂𝑦𝑐 that the logarithm produced is can celed exactly by the factor ̂𝑦𝑐 that row 𝑐 of the soft max derivative carries, and what survives is the seed. Neither stage is simple alone: the logarithm’s deriva tive grows without bound as the probability of the truth goes to zero, and the derivative of softmax is a full matrix that fades to zero near every vertex of the simplex, and yet, composed, they leave ̂𝐲 − 𝐲. The price of separation. The cancellation is also a saving. For a language model with fifty thousand words, the derivative of softmax has 2.5 billion entries, and the seed computed the long way, naively, would mean forming that matrix and multiplying a row by it, for every word of every text in every step of training. The seed itself has fifty thousand entries and costs one subtraction each. Programs that train networks do not separate the two stages, but compute the loss directly from the scores, as ln 𝑆 − 𝑧𝑐 , with the largest score subtracted first so that no exponential overflows, and the seed directly as ̂𝐲 − 𝐲.

图 33.4. 以漫长路径求得的种子，取 𝑛 = 5。惊讶度的导数是一个行向量，其唯一非零元素位于 𝑐 处，它挑出 softmax 导数矩阵的第 𝑐 行。对数产生的因子 1/ ̂𝑦𝑐 恰好被 softmax 导数第 𝑐 行携带的因子 ̂𝑦𝑐 抵消，留下来的正是种子。单独看，两个阶段都不简单：当真相的概率趋于零时，对数的导数无界增长；而 softmax 的导数是一个满矩阵，在单纯形的每个顶点附近都衰减为零；然而复合起来，它们留下的是 ̂𝐲 − 𝐲。分离的代价。这种抵消也是一种节省。对于一个有五万个词的语言模型，softmax 的导数有 25 亿个元素；若按漫长路径、以朴素方式计算种子，就意味着在训练的每一步中，对每段文本的每个词都要构造那个矩阵并用一行去乘它。种子本身只有五万个元素，每个元素只需一次减法。训练网络的程序并不把两个阶段分开，而是直接从分数计算损失，即 ln 𝑆 − 𝑧𝑐 ，并先减去最大的分数以免任何指数溢出；种子则直接取 ̂𝐲 − 𝐲。

247


<!-- Page 256 -->
![page 256](images/image-274.png)

chapter 33

rescue
补救

−6 −4 −2 0 2 4 0.5 1 cross-entropy

squared miss

score lead of the true answer figure 33.5. Two outcomes, the first true: the size of the seed against the score lead 𝑧. Under cross-entropy it nears 1 when the network is confidently wrong; under the squared miss (dashed), 0. Softmax alone passes back very little near a vertex of the simplex, and the seed shows that cross-entropy does not inherit the defect. With two outcomes, the first of them true, and 𝑧 the score lead of the true answer, the network’s probability for it is ̂𝑦 = 𝜍(𝑧), the sigmoid. Under cross-entropy the seed is ̂𝑦 − 1, whereas under the squared miss of the distribution, half the squared length of ( ̂𝑦, 1 − ̂𝑦)T − (1, 0)T , which is 1 2 (( ̂𝑦 − 1)2 + (1 − ̂𝑦)2 ) = ( ̂𝑦 − 1)2 , the chain rule puts the slope of the sigmoid in the way, and the seed is 2( ̂𝑦 − 1) 𝜍′ (𝑧) = 2( ̂𝑦 − 1) ̂𝑦 (1 − ̂𝑦).

正确答案的分数领先量 图 33.5. 两种结果，第一种为真：种子的大小相对于分数领先量 𝑧。在交叉熵下，当网络自信地出错时它趋近 1；在平方误差下（虚线）则为 0。单靠 softmax 在单纯形顶点附近回传的东西极少，而种子表明交叉熵并没有继承这个缺陷。在两种结果中第一种为真、且 𝑧 为正确答案的分数领先量时，网络赋予它的概率是 ̂𝑦 = 𝜍(𝑧)，即 sigmoid。在交叉熵下种子为 ̂𝑦 − 1，而在该分布的平方误差下，则是 ( ̂𝑦, 1 − ̂𝑦)T − (1, 0)T 的平方长度的一半，即 1 2 (( ̂𝑦 − 1)2 + (1 − ̂𝑦)2 ) = ( ̂𝑦 − 1)2 ，此时链式法则把 sigmoid 的斜率挡在路上，种子为 2( ̂𝑦 − 1) 𝜍′ (𝑧) = 2( ̂𝑦 − 1) ̂𝑦 (1 − ̂𝑦)。

𝑧 ̂𝑦 cross-entropy squared miss

−5 0.007 −0.993 −0.0132 −3 0.047 −0.953 −0.0861 0 0.500 −0.500 −0.2500 2 0.881 −0.119 −0.0250

A network that is confidently wrong, at 𝑧 = −5, receives under cross-entropy a seed 75 times as strong as under the squared miss. The squared miss applied to a distribution repeats at the top of the network the saturation found inside it: the more confidently wrong the network, the flatter the sigmoid, and the less it learns. Under cross-entropy the slope of the sigmoid is canceled, as the slope of softmax was, and the network that is most wrong is pushed hardest. One neuron. The smallest case is a single sigmoid neuron reporting the probability ̂𝑦 = 𝜍(𝐰⋅𝐱+𝑏)that its input belongs to the first of two classes, say that a bulb planted at the depth and in the soil that the input records will come up, with 𝑦 = 1 for a bulb that came up and 𝑦 = 0 for one that did not. Its cross-entropy loss is 𝑦 ln(1/ ̂𝑦)+(1−𝑦)ln(1/(1− ̂𝑦)), its seed is ̂𝑦 − 𝑦, and the deliveries of backpropagation give the gradient

一个自信地出错的网络，在 𝑧 = −5 处，在交叉熵下得到的种子比在平方误差下强 75 倍。把平方误差用在分布上，等于在网络顶端重演了它内部就有的饱和：网络越自信地出错，sigmoid 就越平坦，它学到的就越少。在交叉熵下，sigmoid 的斜率被抵消了，正如 softmax 的斜率曾被抵消一样，而错得最厉害的网络被推动得最猛。单个神经元。最小的情形是一个 sigmoid 神经元，它报告其输入属于两类中的第一类的概率 ̂𝑦 = 𝜍(𝐰⋅𝐱+𝑏)：比如说，按输入所记录的深度和土壤栽下的球茎会发芽，发芽的球茎记 𝑦 = 1，没发芽的记 𝑦 = 0。它的交叉熵损失是 𝑦 ln(1/ ̂𝑦)+(1−𝑦)ln(1/(1− ̂𝑦))，它的种子是 ̂𝑦 − 𝑦，反向传播的递送给出梯度

∇𝐰𝐿 = ( ̂𝑦 − 𝑦) 𝐱, 𝜕𝐿 𝜕𝑏 = ̂𝑦 − 𝑦.

This is logistic regression, trained by descent. Each step moves the weight vector to ward the inputs the neuron underrated and away from those it overrated, by an amount proportional to the error in its probability.

这就是逻辑回归，用下降法训练。每一步都把权重向量朝神经元低估的那些输入移动、背离它高估的那些输入，移动量与它概率上的误差成正比。

248


<!-- Page 257 -->
![page 257](images/image-275.png)
![page 257](images/image-276.png)

nucleus

𝐇

(𝐘 − 𝐘) ̂ T

(𝐘 − 𝐘) ̂ T𝐇

figure 33.6. The batch’s correction to the last layer’s weights, up to 1/𝛣: (𝐘 − 𝐘) ̂ T times 𝚮. One example contributes the outer product of its seed and the values it brought into the layer.

图 33.6. 这一批次对最后一层权重的修正，差一个因子 1/𝛣：(𝐘 − 𝐘) ̂ T 乘以 𝚮。每个样本贡献的是它的种子与它带入该层的值的外积。

bulk
批量

For a mini-batch of 𝐵 examples, the seeds stacked as rows, one row per example, form a 𝐵 × 𝑛 matrix 𝐘 − 𝐘, ̂

对含 𝐵 个样本的小批量，把种子按行堆叠（每个样本一行），构成一个 𝐵 × 𝑛 矩阵 𝐘 − 𝐘 ̂，

whose row 𝑗 is ( ̂𝐲𝑗 − 𝐲𝑗 ) T , the predicted distribution of example 𝑗 minus its target. Each row adds up to zero, and each row is the start of its own example’s backward pass. The gradient for the last layer’s weights is the average of the outer products delivered for each example, 1 𝐵 𝛣 ∑ 𝑗=1 ( ̂𝐲𝑗 − 𝐲𝑗 ) 𝐚T 𝛫−1,𝑗 = 1 𝐵 (𝐘 − 𝐘) ̂ T𝐇,

其第 𝑗 行是 ( ̂𝐲𝑗 − 𝐲𝑗 ) T ，即样本 𝑗 的预测分布减去它的目标。每一行之和为零，而每一行都是它自己那个样本反向传播的起点。最后一层权重的梯度是各样本递送的外积的平均值，1 𝐵 𝛣 ∑ 𝑗=1 ( ̂𝐲𝑗 − 𝐲𝑗 ) 𝐚T 𝛫−1,𝑗 = 1 𝐵 (𝐘 − 𝐘) ̂ T𝐇，

where row 𝑗 of 𝐇 holds the values 𝐚 T 𝛫−1,𝑗 that example 𝑗 brought into the last layer. The shapes agree, (𝐘 − 𝐘) ̂ T being 𝑛 × 𝐵 and 𝐇 being 𝐵 by the width of the layer, and the product has the shape of the weight matrix. One matrix product delivers the whole batch’s correction to the last layer, and its rank is at most 𝐵, as for every layer. Every row of 𝐘 − 𝐘 ̂ moves probability from some answers to others, from the digits the network wrongly favored to the one it should have, and moves the most where the network was most wrong. The rows then pass down through the network, layer after layer, by the same backward step as before, which knows nothing of the loss.

其中 𝐇 的第 𝑗 行保存样本 𝑗 带入最后一层的值 𝐚 T 𝛫−1,𝑗 。形状是匹配的：(𝐘 − 𝐘) ̂ T 是 𝑛 × 𝐵，𝐇 是 𝐵 行、列数为该层的宽度，乘积的形状正是权重矩阵的形状。一次矩阵乘法就递送出整批次对最后一层的修正，其秩至多为 𝐵，每一层都是如此。𝐘 − 𝐘 ̂ 的每一行都把概率从某些答案移向另一些答案，从网络错误偏爱的数字移向它本应偏爱的那个，而且在网络错得最厉害的地方移动得最多。随后这些行沿网络逐层向下传递，用的还是那个对损失一无所知的反向步骤。

249


<!-- Page 258 -->


<!-- Page 259 -->
![page 259](images/image-277.png)

34
