# Leap of Faith
信仰之跃

F or the smudged four the ten numbers that leave the digit network might be 4.1 for the four, 3.6 for the nine, 3.2 for the seven, and numbers below zero for the other seven digits. Some are negative, and their total is whatever it happens to be. These numbers are scores, or in the language of the trade logits, and the network’s preference can be read off them at a glance: the four leads. What cannot be read off them is a distribution. Something must stand between the scores and the distribution, a function from ℝ 10 to the simplex Δ 9 applied after the last layer, and a short list of reasonable demands leaves very little choice about what it can be.

对那片污迹般的四，离开数字网络的十个数可能是：四对应 4.1，九对应 3.6，七对应 3.2，其余七个数字对应的数都低于零。有些是负数，而它们的总和则只是碰巧是多少就是多少。这些数是分数，或者用行话说是对数几率（logits），网络的偏好一眼就能从它们读出：四领先。无法从中读出的是分布。在分数与分布之间必须有个东西，一个接在最后一层之后、从 ℝ 10 到单纯形 Δ 9 的函数，而一份简短的合理要求清单，几乎没给它留下什么选择余地。

w ish l ist
愿望清单

With the example stripped to three outcomes and scores 𝐳 = (𝑧1 , 𝑧2 , 𝑧3 ) T , the function from scores to distributions should meet four demands. The first two come from the definition of a distribution: every probability must be positive, or at least not negative, however negative its score, and the probabilities must add up to one. The third comes from the meaning of a score, since a higher score should get a higher probability and the order of the scores should survive. The fourth comes from training, for the network will learn by descent, its gradient computed by the chain rule, and the chain rule needs a derivative at every stage, so the function should be smooth, without jumps, and its derivative should tell every score which way to move. The obvious candidates fail. Dividing each score by the total meets the second demand and no other, since a negative score gives a negative share and a total of zero gives nothing at all. Squaring the scores before dividing makes everything positive and ruins the order, since (−3)2 beats 2 2 . Setting the negative scores to zero, as ReLU does, keeps the order of the positive ones, assigns probability zero to every outcome with a negative score, and there its derivative is zero, so that no score below zero ever learns which way to move. Only differences matter. There is a fifth demand, less obvious than the others, and it decides the matter. The biases of the last layer add a number to each score, and nothing in the training of a network fixes a zero point for the scores. A score of 4.1 means nothing

把这个例子缩减到三个结果，分数为 𝐳 = (𝑧1 , 𝑧2 , 𝑧3 ) T ，那么从分数到分布的函数应满足四项要求。前两项来自分布的定义：每个概率都必须为正，或至少不为负，无论其分数多负，而且各概率必须加起来等于 1。第三项来自分数的含义，因为更高的分数应得到更高的概率，分数的次序应当保留。第四项来自训练，因为网络将通过下降法学习，其梯度由链式法则计算，而链式法则在每个阶段都需要导数，所以该函数应当是光滑的、没有跳跃，其导数应告诉每个分数该往哪个方向移动。显而易见的候选者都失败了。把每个分数除以总和，只满足第二项要求，别的一项也不满足，因为负分数会给出负的份额，而总和为零则什么都给不出。在除法之前把分数平方，会使一切为正，却破坏了次序，因为 (−3)2 胜过 2 2 。像 ReLU 那样把负分数置零，保留了正分数的次序，给每个带负分数的结果分配概率零，而在那里其导数为零，于是任何低于零的分数都永远学不到该往哪个方向移动。只有差值要紧。还有第五项要求，它不如其他几项显眼，却决定了事情。最后一层的偏置给每个分数加上一个数，而网络训练中没有任何东西为分数固定一个零点。分数 4.1 单独来看毫无意义

233 viii · 452

<!-- Page 242 -->
![page 242](images/image-263.png)

chapter 31

2 1 1 2 𝐞1 𝐞2 𝐞3

figure 31.1. Softmax at every temperature, on the simplex. The scores (2, 1, 0)T run from the center, hot, toward 𝐞1 , cold, through 𝛵 = 2, 1, 1 2 (dots); the tie (1, 1, 0)T (black) runs to the midpoint of an edge.

图 31.1. 各种温度下的 softmax，画在单纯形上。分数 (2, 1, 0)T 从中心（热）走向 𝐞1 （冷），依次经过 𝛵 = 2、1、1 2 （点）；平局 (1, 1, 0)T （黑色）则走向一条边的中点。

alone, only beside another, as when the four leads the nine by half a point. The distribution should therefore depend on the differences of the scores and on nothing else, and adding the same number 𝑐 to every score should leave it unchanged. The simplest recipes that treat every outcome alike, as every candidate above did, convert each score with one positive function 𝑔 and then divide by the total, so that outcome 𝑖 is allotted the share 𝑔(𝑧𝑖 )/(𝑔(𝑧1 ) + 𝑔(𝑧2 ) + 𝑔(𝑧3 )). Two shares then stand in the ratio 𝑔(𝑧𝑖 )/𝑔(𝑧𝑗 ), and the fifth demand says that this ratio must not change when 𝑐 is added to both scores:

只有和另一个分数并排时才有意义，正如四领先九半分之类。因此分布应当只依赖于分数之间的差值，而不依赖其他任何东西；给每个分数加上同一个数 𝑐，应当使分布保持不变。最简单的、像上面每个候选者那样平等对待每个结果的配方，是用一个正函数 𝑔 转换每个分数，然后除以总和，于是结果 𝑖 分得的份额为 𝑔(𝑧𝑖 )/(𝑔(𝑧1 ) + 𝑔(𝑧2 ) + 𝑔(𝑧3 ))。于是两份份额之比为 𝑔(𝑧𝑖 )/𝑔(𝑧𝑗 )，而第五项要求说，当两个分数都加上 𝑐 时，这个比值必须不变：

𝑔(𝑥 + 𝑐) 𝑔(𝑦 + 𝑐) = 𝑔(𝑥) 𝑔(𝑦) for all 𝑥, 𝑦, 𝑐.

Setting 𝑦 = 0 gives 𝑔(𝑥 + 𝑐)/𝑔(𝑐) = 𝑔(𝑥)/𝑔(0), and with ℎ(𝑥) = 𝑔(𝑥)/𝑔(0), multiplying both sides by ℎ(𝑐) = 𝑔(𝑐)/𝑔(0) turns the condition into

令 𝑦 = 0 得到 𝑔(𝑥 + 𝑐)/𝑔(𝑐) = 𝑔(𝑥)/𝑔(0)，再令 ℎ(𝑥) = 𝑔(𝑥)/𝑔(0)，两边同乘 ℎ(𝑐) = 𝑔(𝑐)/𝑔(0)，就把条件变成

ℎ(𝑥 + 𝑐) = ℎ(𝑥) ℎ(𝑐),

the law of exponents, which pins ℎ down. With ℎ(1) = 𝑒𝛽 defining the number 𝛽, ℎ(2) = ℎ(1)ℎ(1) = 𝑒2𝛽, and by induction ℎ(𝑛) = 𝑒𝑛𝛽 for every positive integer 𝑛. Since ℎ(1/𝑞) multiplied by itself 𝑞 times is ℎ(1), it is 𝑒 𝛽/𝑞, and so ℎ(𝑟) = 𝑒𝑟𝛽 for every rational

即指数律，它把 ℎ 确定了下来。用 ℎ(1) = 𝑒𝛽 定义数 𝛽，则 ℎ(2) = ℎ(1)ℎ(1) = 𝑒2𝛽，并由归纳法对每个正整数 𝑛 有 ℎ(𝑛) = 𝑒𝑛𝛽。由于 ℎ(1/𝑞) 自乘 𝑞 次等于 ℎ(1)，它等于 𝑒 𝛽/𝑞，于是对每个有理数 ℎ(𝑟) = 𝑒𝑟𝛽，其中

𝑟 = 𝑛/𝑞, while ℎ(0) = 1 and ℎ(−𝑥) = 1/ℎ(𝑥) handle zero and the negatives. A smooth function is determined by its values at the rationals, which crowd every point of the line, so ℎ(𝑥) = 𝑒𝛽𝑥 for every 𝑥. The third demand asks that larger scores get larger shares, which requires 𝛽 > 0. Among recipes of this form, then, the five demands leave a single recipe and a single number: raise 𝑒 to each score, multiplied by a positive constant 𝛽, and divide by the total. The constant cannot be argued away, and for now it is set to 1. The exponential is the only way to turn differences into ratios.

𝑟 = 𝑛/𝑞；而 ℎ(0) = 1 和 ℎ(−𝑥) = 1/ℎ(𝑥) 则处理零和负数。一个光滑函数由它在有理数上的值决定，而有理数密布直线上的每一点，所以对每个 𝑥 都有 ℎ(𝑥) = 𝑒𝛽𝑥 。第三项要求较大的分数得到较大的份额，这要求 𝛽 > 0。于是，在这种形式的配方中，五项要求只留下一个配方和一个数：对 𝑒 取每个分数乘以正常数 𝛽 的幂，然后除以总和。这个常数无法被争论掉，目前先把它取为 1。指数是把差值变成比值的唯一方式。

234

<!-- Page 243 -->
![page 243](images/image-264.png)
![page 243](images/image-265.png)

leap of fa ith

soft power
软实力

The function is called softmax. For scores 𝐳 in ℝ 𝑛 ,

这个函数叫作 softmax。对 ℝ 𝑛 中的分数 𝐳，

softmax(𝐳)𝑖 = 𝑒 𝑧𝑖 𝑒 𝑧1 + 𝑒𝑧2 + ⋯ + 𝑒𝑧𝑛

Each entry is positive, because the exponential is; the entries add up to one, because of the division; a larger score gives a larger entry, because the exponential increases; and the function is smooth, because the exponential is its own derivative and has every derivative there is. For the scores (2, 1, 0)T ,

每一项都是正的，因为指数函数是正的；各项加起来等于 1，因为做了除法；更大的分数给出更大的项，因为指数函数递增；而函数是光滑的，因为指数函数以自身为导数，而且拥有一切阶数的导数。对分数 (2, 1, 0)T ，

softmax(2, 1, 0) = (𝑒2 , 𝑒, 1)T 𝑒 2 + 𝑒 + 1

≈ (0.665, 0.245, 0.090)T . Ratios. The ratio of two probabilities is the exponential of the difference of their scores,

≈ (0.665, 0.245, 0.090)T 。比值。两个概率之比，就是它们分数之差的指数，

softmax(𝐳)𝑖 softmax(𝐳)𝑗 = 𝑒 𝑧𝑖 𝑒 𝑧𝑗 = 𝑒 𝑧𝑖−𝑧𝑗 ,

which is the fifth demand met in full. A lead of one point in score makes an outcome 𝑒 ≈ 2.7 times as likely as its rival, and a lead of five points about 148 times as likely. Equal steps in score multiply the odds by equal factors, so a score is a logarithm of odds: 𝑧𝑖 − 𝑧𝑗 = ln(𝑝𝑖 /𝑝𝑗 ). The statistician Joseph Berkson coined the word logit, in 1944, for exactly this quantity, the logarithm of the odds, and the trade has used it for raw scores ever since. The scores of the opening, 4.1, 3.6, and 3.2, put the four half a point ahead of the nine and 0.9 ahead of the seven, so that it is 𝑒 0.5 ≈ 1.65 times as likely as the nine and

这正是第五项要求的完整体现。分数领先一分，使一个结果的可能性达到其对手的 𝑒 ≈ 2.7 倍；领先五分则约为 148 倍。分数上相等的步进，会使几率乘以相等的因子，所以分数就是几率的对数：𝑧𝑖 − 𝑧𝑗 = ln(𝑝𝑖 /𝑝𝑗 )。统计学家 Joseph Berkson 在 1944 年恰为这个量——几率的对数——创造了 logit 这个词，此后业界就一直用它来称呼原始分数。开头那几个分数 4.1、3.6 和 3.2，使四领先九半分、领先七 0.9 分，于是它是九的 𝑒 0.5 ≈ 1.65 倍可能，并且是七的

𝑒 0.9 ≈ 2.46 times as likely as the seven. If the other seven digits are left out of account, the distribution is about (0.50, 0.30, 0.20)T , the one assumed for the smudge.

𝑒 0.9 ≈ 2.46 倍可能。如果把其他七个数字撇开不计，分布大约是 (0.50, 0.30, 0.20)T ，也就是为那片污迹所假定的那个。

softmax

1 −1 figure 31.2. Softmax on two outcomes (above) and a sigmoid neuron with weights 1 and −1 (below). The neuron’s output is the first entry. Two outcomes. With only two outcomes, softmax gives the first of them the probability

图 31.2. 两个结果上的 softmax（上图）以及权重为 1 和 −1 的 sigmoid 神经元（下图）。神经元的输出是第一项。两个结果。只有两个结果时，softmax 给其中第一个的概率为

𝑒 𝑧1 𝑒 𝑧1 + 𝑒𝑧2 = 1 1 + 𝑒−(𝑧1−𝑧2 ) = 𝜍(𝑧1 − 𝑧2 ),

where 𝜍 is the sigmoid. The sigmoid was softmax all along, applied to the lead of one outcome over the other. A sigmoid neuron can therefore be read as reporting a probability, the probability that its input belongs to one of two classes, and its pre-activation 𝐰 ⋅ 𝐱 + 𝑏 as the logit of that probability. That its output has the form of a probability is a matter of arithmetic; whether it matches how often such inputs fall in the class is for training to

其中 𝜍 是 sigmoid。sigmoid 一直就是 softmax，只不过施加在一个结果领先另一个的差值上。因此，一个 sigmoid 神经元可以被读作在报告一个概率，即其输入属于两个类别之一的概率，而它的预激活 𝐰 ⋅ 𝐱 + 𝑏 就是该概率的对数几率。它的输出具有概率的形式，这是算术问题；它是否与这类输入落入该类的频率相符，则要靠训练来

235

<!-- Page 244 -->

chapter 31

bring about. Classifying by a single sigmoid neuron in this way is logistic regression, one of the oldest tools of statistics. The name. The hard maximum sends the scores to the vertex of the simplex belonging to the largest score: certainty for the leader, nothing for the rest. It is a perfectly good decision and a useless thing to train, since it jumps from vertex to vertex as the lead changes hands and has derivative zero everywhere else. Softmax is the hard maximum relaxed, gliding through the interior of the simplex where the hard maximum leaps across it.1

实现。以这种方式用单个 sigmoid 神经元分类，就是逻辑回归，是统计学最古老的工具之一。名字。硬最大值把分数送到属于最大分数的那个单纯形顶点：领先者得到确定性，其余一无所获。这是一个完全不错的决策，却是个无法训练的东西，因为随着领先权易手，它从一个顶点跳到另一个顶点，而在其他所有地方导数都为零。softmax 就是被柔化的硬最大值，在硬最大值跨越单纯形的地方，它滑过其内部。1

bl ind spot
盲点

2 1 0 softmax 0.665 0.245 0.090 𝐳 softmax(𝐳)

figure 31.3. Softmax takes (2, 1, 0)T to (0.665, 0.245, 0.090)T , darker for larger. The scores are left plain: adding one number to all three changes nothing. Adding the same number 𝑐 to every score multiplies every exponential by 𝑒 𝑐 , in numerator and denomina tor alike, so that

图 31.3. softmax 把 (2, 1, 0)T 变成 (0.665, 0.245, 0.090)T ，颜色越深表示越大。分数保持原样：给三者都加上一个数，什么也不会改变。给每个分数加上同一个数 𝑐，会使分子和分母中的每个指数都乘以 𝑒 𝑐 ，所以

softmax(𝐳 + 𝑐 𝟏) = softmax(𝐳).

Softmax is blind to motion along the direction 𝟏. The scores(2, 1, 0)T ,(12, 11, 10)T and (−1, −2, −3)T are three names for one distribution, while every other change of the scores is seen. Given the distribution, the scores can be recovered by taking logarithms, 𝑧𝑖 = ln 𝑝𝑖 + 𝑐, but only up to the unknown 𝑐, the one thing softmax forgot. Some such loss is unavoidable, since the distributions fill an object of dimension 𝑛 − 1, so that the derivative of any smooth function into the simplex has rank at most 𝑛 − 1 and, by the conservation law, a kernel at every point. For softmax that kernel is the direction 𝟏, everywhere, the one direction that carries no information about which outcome is preferred. The blindness is put to practical use, for exponentials quickly overflow a computer’s arithmetic, 𝑒 1000 being far beyond the largest number it stores, and so programs subtract

softmax 对沿 𝟏 方向的运动是盲的。分数 (2, 1, 0)T 、(12, 11, 10)T 和 (−1, −2, −3)T 是同一个分布的三个名字，而分数的其他任何变化都能被看到。给定分布，可以通过取对数恢复分数，𝑧𝑖 = ln 𝑝𝑖 + 𝑐，但只能恢复到未知数 𝑐 为止，而那正是 softmax 所遗忘的东西。这种损失不可避免，因为分布填满了一个 𝑛 − 1 维的对象，所以任何到单纯形的光滑函数的导数秩至多为 𝑛 − 1，并且由守恒律，在每一点都有核。对 softmax 而言，这个核处处都是 𝟏 方向，即唯一一个不携带任何关于偏好哪个结果之信息的方向。这种盲目性被投入实际用途：指数很快会溢出计算机的算术，𝑒 1000 远远超出它能存储的最大数，所以程序会减去

the largest score from every score before exponentiating. The leader’s score becomes 0 and every other score negative, so that every exponential lies between 0 and 1, and the distribution is unchanged.

每个分数中最大的那个，然后再取指数。领先者的分数变为 0，其他每个分数变为负，于是每个指数都介于 0 和 1 之间，而分布保持不变。

No vertex. Softmax never reaches the boundary of the simplex, for every exponential is positive, and so every outcome gets a positive probability, however dismal its score. A network that ends in softmax can believe that a smudge is a four with probability 0.999, and never with probability 1; every outcome it can name, it holds possible. The targets of the digit network were vertices of the simplex, which such a network can never hit exactly, only approach, by driving the leading score ever farther ahead of the rest.

没有顶点。softmax 从不触及单纯形的边界，因为每个指数都是正的，于是每个结果都得到正的概率，无论其分数多惨。以 softmax 结尾的网络，可以相信一片污迹以 0.999 的概率是四，而绝不会以概率 1 相信；它能命名的每个结果，它都认为有可能。数字网络的目标曾是单纯形的顶点，而这样的网络永远无法精确命中，只能趋近：把领先的分数不断推得比其余的更远。

1The name was given by John Bridle in 1990.

1这个名字由 John Bridle 于 1990 年给出。

236

<!-- Page 245 -->

leap of fa ith

hot & cold
热与冷

Restored, the constant is written 𝛽 = 1/𝑇 for a positive number 𝑇, and the recipe of the first section becomes

把这个常数恢复回来，写成 𝛽 = 1/𝑇，其中 𝑇 为正数，于是第一节的配方变成

softmax(𝐳/𝑇)𝑖 = 𝑒 𝑧𝑖 /𝛵

𝑒 𝑧1 /𝛵 + ⋯ + 𝑒𝑧𝑛 /𝛵 ,

and the odds between two outcomes are 𝑒 (𝑧𝑖−𝑧𝑗 )/𝛵. The number 𝑇, which stretches or

而两个结果之间的几率为 𝑒 (𝑧𝑖−𝑧𝑗 )/𝛵 。数 𝑇 在指数看到它之前拉伸或

shrinks every difference of scores before the exponential sees it, is called the temperature. For the scores (2, 1, 0)T , 𝑇 softmax(𝐳/𝑇) 1 4 (0.982, 0.018, 0.000)T 1 2 (0.867, 0.117, 0.016)T 1 (0.665, 0.245, 0.090)T 2 (0.506, 0.307, 0.186)T 4 (0.419, 0.326, 0.254)T

压缩每一个分数差，它被称为温度。对分数 (2, 1, 0)T ，有 𝑇 softmax(𝐳/𝑇) 1 4 (0.982, 0.018, 0.000)T 1 2 (0.867, 0.117, 0.016)T 1 (0.665, 0.245, 0.090)T 2 (0.506, 0.307, 0.186)T 4 (0.419, 0.326, 0.254)T

and Figure 31.1 draws the whole family as a single curve through the simplex.

而图 31.1 把整个族画成穿过单纯形的一条曲线。

2 1 0 softmax 1 2 𝐳 𝛵 ∶ 1 2 4

figure 31.4. (2, 1, 0)T through softmax at 𝛵 = 1 2 , 1, 2, 4. Cold, the distribution crowds onto the leader; hot, it spreads toward the center; the order never changes. Cold. As 𝑇 shrinks toward 0, dividing the top and bottom of the formula by 𝑒 𝑧1 /𝛵, where 𝑧1 is the largest score and larger than every other, turns the entry for outcome 𝑗 in the denominator into 𝑒 −(𝑧1−𝑧𝑗 )/𝛵, and since 𝑧1 − 𝑧𝑗 is positive, −(𝑧1 − 𝑧𝑗 )/𝑇 runs off to −∞ and the term goes to zero. What remains is 1/(1 + 0 + ⋯ + 0) for the leader and 0 for everyone else: as the temperature falls, the distribution slides toward the leader’s vertex, and in the limit softmax becomes the hard maximum. When two scores tie for the lead, as in (1, 1, 0)T , the same computation splits the distribution evenly between them, and the curve in Figure 31.1 heads for the middle of an edge. At no positive temperature does the distribution arrive.

图 31.4. (2, 1, 0)T 在 𝛵 = 1 2 、1、2、4 下经过 softmax。冷时，分布挤向领先者；热时，它向中心铺开；次序从不改变。冷。当 𝑇 向 0 收缩时，把公式的分子和分母都除以 𝑒 𝑧1 /𝛵——其中 𝑧1 是最大分数，比其他每个都大——会使分母中结果 𝑗 的项变成 𝑒 −(𝑧1−𝑧𝑗 )/𝛵；由于 𝑧1 − 𝑧𝑗 为正，−(𝑧1 − 𝑧𝑗 )/𝑇 奔向 −∞，该项趋于零。剩下的是领先者的 1/(1 + 0 + ⋯ + 0) 和其他所有人的 0：随着温度下降，分布滑向领先者的顶点，在极限下 softmax 变成硬最大值。当两个分数并列领先时，如 (1, 1, 0)T ，同样的计算把分布在它们之间均匀平分，图 31.1 中的曲线便朝向一条边的中点。在任何正温度下，分布都不会真正到达那里。

Hot. When 𝑇 grows without bound, every 𝑧𝑖 /𝑇 goes to 0, every exponential to 1, and every probability to 1/𝑛: as the temperature rises, the distribution slides toward the center of the simplex, where every outcome is equally likely and the scores have been forgotten. Between the two limits, temperature is a dial from certainty to indifference, and turning it moves the distribution along one curve from the center of the simplex toward the leader’s vertex, without ever changing the order of the probabilities. The physics. The formula is older than any network. In the statistical mechanics that Ludwig Boltzmann developed in the 1860s and 1870s, a gas in equilibrium at temperature

热。当 𝑇 无界增长时，每个 𝑧𝑖 /𝑇 趋于 0，每个指数趋于 1，每个概率趋于 1/𝑛：随着温度上升，分布滑向单纯形的中心，在那里每个结果都等可能，分数已被遗忘。在这两个极限之间，温度是一个从确定性到冷漠的旋钮，转动它会使分布沿着一条曲线从单纯形中心移向领先者的顶点，却从不改变各概率的次序。物理学。这个公式比任何网络都古老。在 Ludwig Boltzmann 于 1860 年代和 1870 年代发展的统计力学中，处于温度 𝑇 的平衡态气体，其每个分子处于能量为 𝐸 的状态的概率正比于

237

<!-- Page 246 -->

chapter 31

𝑇 finds each of its molecules in a state of energy 𝐸 with probability proportional to 𝑒 −𝛦/𝑘𝛵 , where 𝑘 is a constant fixing the units. With the score’s negative playing the energy, that is softmax at temperature 𝑘𝑇. Cold gases settle into their lowest states, and hot gases spread across all of them. Anyone who has used a system that writes text has met the dial. A language model ends, like the digit network, in a layer of scores, one for each word of its vocabulary (fifty thousand, say), and softmax turns them into a distribution of the next word, from which the system draws one word at random, appends it, and runs again. After the words each of the children received an equal, the scores for share, part and portion might stand at 2, 1 and 0, and with the rest of the vocabulary set aside the system draws share about two times in three, part one time in four, and portion one time in eleven. At a low temperature it nearly always draws the leader and repeats itself, while at a high temperature it reaches into the long tail of unlikely words, sometimes to good effect and often not. The setting called temperature in such a system is the 𝑇 of this section. Scale. The same dial is turned, unbidden, by the size of the scores. Doubling every score has the effect of halving the temperature, so a network whose scores grow large is a network whose softmax runs cold, pressed against a vertex of the simplex where small changes in the scores change the distribution hardly at all. Near a vertex softmax behaves like the saturated sigmoid, which it is when there are two outcomes, and by itself it passes back very little to the layers below. In a language model, scores that are dot products grow with the dimension of the vectors, and they are scaled down before softmax. The digit network now ends as nearly every classifier does: an affine layer of scores, then softmax, then a distribution, a point inside the simplex. The smudge goes in, and about (0.50, 0.30, 0.20)T comes out for the four, the nine, and the seven. The image was in fact a four, and the target says so with a 1 in one place and 0 in the others.

𝑒 −𝛦/𝑘𝛵 ，其中 𝑘 是确定单位的常数。若把分数的负值当作能量，这正是温度为 𝑘𝑇 的 softmax。冷气体沉降到它们的最低状态，热气体则散布到所有状态。任何用过会写文本的系统的人都遇到过这个旋钮。语言模型像数字网络一样，以一层分数结尾，词汇表中每个词对应一个分数（比如说五万个），softmax 把它们变成下一个词的分布，系统从中随机抽取一个词，接上去，再运行一次。在孩子们各得到一个相等的词之后，share、part 和 portion 的分数可能分别是 2、1 和 0；撇开词汇表的其余部分，系统抽到 share 约占三分之二，抽到 part 占四分之一，抽到 portion 占十一分之一。在低温下，它几乎总是抽到领先者并自我重复；而在高温下，它伸入不太可能的词的长尾，有时效果不错，但常常不然。这类系统中叫作 temperature 的设定，就是本节中的 𝑇 。尺度。同一个旋钮还会被分数的大小不请自来地转动。把每个分数加倍，等价于把温度减半，所以一个分数不断变大的网络，就是一个 softmax 运行得很冷的网络，被压在单纯形的某个顶点上，那里分数的微小变化几乎改变不了分布。在顶点附近，softmax 的表现就像饱和的 sigmoid——当只有两个结果时它正是 sigmoid——而且它本身向下层传递的东西很少。在语言模型中，作为点积的分数会随向量维度增长，所以在 softmax 之前要对它们缩小。数字网络现在以几乎每个分类器的方式结尾：一层分数的仿射层，然后是 softmax，然后是一个分布，即单纯形内部的一个点。污迹进去，出来的是四、九、七对应的约 (0.50, 0.30, 0.20)T 。这张图像实际上是四，目标以一处为 1、其余为 0 表明了这一点。

238

<!-- Page 247 -->

32
