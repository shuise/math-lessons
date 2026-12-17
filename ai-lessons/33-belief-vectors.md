# Belief Vectors
信念向量

S mudges pose a question that the digit network, which reads a picture of a handwritten digit and returns ten numbers, was never built to answer. Shown a numeral whose upper loop may or may not have closed, and asked what it sees, the network ought to answer not with a digit but with something like probably a four, possibly a nine, conceivably a seven, with a weight attached to each. The loss written for that network compared its ten outputs with a target: for an image of a four, a column of ten numbers with a 1 in the position of the four and 0 everywhere else. The target is not at fault, for it records which digit this image was, not how sure anyone could have been. Over many smudges that look alike, some of them fours and some nines, the one output that makes their squared misses least is the average of their targets, a column of frequencies, just as the point nearest a cloud of points is its average. The fault lies in the outputs, ten numbers under no obligation to be read as weights at all. What the network should report is a belief: ten numbers, one for each digit, none of them negative, adding up to one. Ten numbers in a column are a vector of ℝ 10, and

污迹提出了一个问题，而那个读取手写数字图片并返回十个数的数字网络，从来不是为回答这个问题而建造的。给它看一个上部圆环可能闭合也可能没闭合的数字，问它看到了什么，它本该回答的不是一个数字，而是类似“大概是个四，可能是个九，也许是个七”这样的东西，并且每一项都附有一个权重。为那个网络写下的损失，把它的十个输出与一个目标作比较：对一张四的图像，目标是一列十个数，在四的位置上是 1，其余处处是 0。目标并没有错，因为它记录的是这张图像是哪个数字，而不是任何人本可以有多确定。在许多看起来相像的污迹中，有些是四，有些是九，使它们的误差平方和最小的那一个输出，是它们目标的平均值，即一列频率，正如离一片点云最近的点就是它的平均。毛病出在输出上：这十个数根本没有任何义务被读成权重。网络应当报告的是一种信念：十个数，每个数字一个，没有一个为负，加起来等于 1。一列中的十个数是 ℝ 10 中的一个向量，而

a belief is nothing more exotic than that. Probability does not enter this book as a new subject with its own objects but as a region of a space the reader has long inhabited.

信念也不过如此而已。概率并不是作为一个拥有自己研究对象的新学科进入本书的，而是作为读者早已栖居的一个空间中的一片区域进入的。

credo
信条

A situation with 𝑛 possible outcomes, exactly one of which will occur, is given a probability distribution by attaching to each outcome 𝑖 a number 𝑝𝑖 , its probability, so that every 𝑝𝑖 is at least 0 and the numbers add up to 1. Collected into a column, they form a vector 𝐩 of ℝ 𝑛 , and the two conditions cut out of ℝ 𝑛 the set

对于一个有 𝑛 种可能结果、其中恰好一种会发生的情形，我们给它一个概率分布：给每个结果 𝑖 附上一个数 𝑝𝑖 ，即它的概率，使每个 𝑝𝑖 至少为 0，且这些数加起来等于 1。把它们收集成一列，就构成 ℝ 𝑛 中的一个向量 𝐩，而这两个条件从 ℝ 𝑛 中截出集合

Δ 𝑛−1 = { 𝐩 ∈ ℝ𝑛 ∶ 𝑝𝑖 ≥ 0 for every 𝑖, 𝑝1 + ⋯ + 𝑝𝑛 = 1 },

the probability simplex. The second condition can be written 𝟏 ⋅ 𝐩 = 1, where 𝟏 is the column of ones, and it says that 𝐩 lies on a hyperplane perpendicular to 𝟏. The first condition keeps 𝐩 on the side of every coordinate hyperplane where that coordinate is not negative. The superscript counts dimensions as the sphere’s does, for the condition 𝟏 ⋅ 𝐩 = 1 consumes one of the 𝑛 directions, and Δ 𝑛−1, though it sits in ℝ 𝑛 , has dimension

即概率单纯形。第二个条件可写成 𝟏 ⋅ 𝐩 = 1，其中 𝟏 是全为 1 的列，它表示 𝐩 位于一个垂直于 𝟏 的超平面上。第一个条件使 𝐩 保持在每一个坐标超平面的该坐标非负的那一侧。上标像球面那样计数维数，因为条件 𝟏 ⋅ 𝐩 = 1 消耗了 𝑛 个方向中的一个，而 Δ 𝑛−1 虽然位于 ℝ 𝑛 中，其维数却是

225 iii · 8

<!-- Page 234 -->
![page 234](images/image-255.png)
![page 234](images/image-256.png)

chapter 30

0 1 2 3 4 5 6 7 8 9 figure 30.1. Three beliefs about the ten digits, 0 to 9 downward, darker for more probability: certainty of a four, a vertex; 0.5, 0.3 and 0.2 on four, nine and seven; and the center.

图 30.1. 关于十个数字（0 到 9 自上而下）的三种信念，颜色越深概率越大：确信是四，即一个顶点；四、九、七分别为 0.5、0.3 和 0.2；以及中心。

𝑛 − 1. A belief, then, is a probability distribution, a point of the probability simplex, and from here on it goes by that name, or by distribution for short.

𝑛 − 1。于是，信念就是概率分布，即概率单纯形上的一个点，从今往后我们就用这个名字称呼它，或简称为分布。

center 𝐩

𝐞1 𝐞2 𝐞3

figure 30.2. The simplex on three outcomes, the certainties at its vertices. Ruling out the third moves 𝐩 (black) straight away from that vertex to the opposite edge. For a coin, 𝑛 = 2, and the simplex is the segment from (1, 0)T , certain heads, to (0, 1)T , certain tails, with the fair coin at its midpoint. For three out comes it is a triangle, tilted in ℝ 3 , with vertices at the three standard basis vectors. For the ten digits it is a solid of dimension nine, and for a language model choosing among, say, fifty thousand words, one of dimension 49,999, which no one can draw. The vertices are the certainties, for the standard ba sis vector 𝐞𝑖 puts all of its probability on outcome 𝑖, and every target of the digit network was a vertex. The center, with every 𝑝𝑖 = 1/𝑛, is the distribution of one who has no preference at all, and every shade of belief between is a point of the simplex. A set of outcomes is called an event, and its probability is the sum of the probabilities of its outcomes. On a die, with the six faces equally likely, the event the roll is even has probability 1 6 + 1 6 + 1 6 = 1 2 . That sum is a dot product: the probability of an event 𝐴 is 𝐩 ⋅ 𝐚, where 𝐚 has a 1 in the position of each outcome in 𝐴 and a 0 elsewhere.

图 30.2. 三种结果的单纯形，确定性位于其顶点。排除第三种，会使 𝐩（黑色）沿直线从该顶点移向对边。对一枚硬币，𝑛 = 2，单纯形是从 (1, 0)T （确定正面）到 (0, 1)T （确定反面）的线段，公平硬币在其中点。对三种结果，它是 ℝ 3 中倾斜的一个三角形，顶点在三个标准基向量处。对十个数字，它是九维的立体；而对一个在比如五万个词中选择的语言模型，它是 49,999 维的，无人能把它画出来。顶点就是各种确定性，因为标准基向量 𝐞𝑖 把全部概率放在结果 𝑖 上，而数字网络的每个目标都是一个顶点。中心处每个 𝑝𝑖 = 1/𝑛，是毫无偏好者的分布，其间每一种深浅的信念都是单纯形上的一个点。一组结果称为一个事件，其概率是该组中各结果概率之和。对一颗骰子，六个面等可能，掷出偶数这一事件的概率为 1 6 + 1 6 + 1 6 = 1 2 。这个和是一个点积：事件 𝐴 的概率是 𝐩 ⋅ 𝐚，其中 𝐚 在 𝐴 中每个结果的位置上是 1，其余处为 0。

three and a half
三又二分之一

A quantity that depends on the outcome, such as the spots on the face of a die, the amount a game pays, or the loss a network suffers on an example drawn at random, is called a random variable. The name is old and ill chosen, since such a quantity is neither random nor a variable but a function of the outcome, fixed once the outcome is known. It is recorded by its value on each outcome, 𝑓𝑖 on outcome 𝑖, which is again a column, 𝐟. Its expectation, or mean, is the average of its values, each weighted by the probability of its outcome:

一个依赖于结果的量，例如骰子面上的点数、一场游戏支付的金额，或网络在随机抽取的样本上遭受的损失，称为随机变量。这个名字由来已久且起得不好，因为这样的量既不随机也不是变量，而是结果的一个函数，一旦结果确定它就固定了。它被记录为它在每个结果上的值：在结果 𝑖 上为 𝑓𝑖，这又是一列，𝐟。它的期望或均值，是其各值的平均，每个值都以其结果的概率加权：

𝔼\[𝑓\] = 𝑛 ∑ 𝑖=1 𝑝𝑖 𝑓𝑖 = 𝐩 ⋅ 𝐟

226

<!-- Page 235 -->
![page 235](images/image-257.png)
![page 235](images/image-258.png)

bel ief vectors

For a fair die, 𝐟 = (1, 2, 3, 4, 5, 6)T and every 𝑝𝑖 is 1 6 , so 𝔼\[𝑓\] = 21/6 = 3.5. No roll of the die shows three and a half spots, and the mean is not a prediction of any single roll but the long-run average, in a sense that can be made exact.

对一颗公平的骰子，𝐟 = (1, 2, 3, 4, 5, 6)T 且每个 𝑝𝑖 都是 1 6 ，所以 𝔼\[𝑓\] = 21/6 = 3.5。没有任何一次掷骰会显示三个半点，而均值并不是对任何单次掷骰的预测，而是长期平均，这一点可以精确表述。

𝐩

𝐟 T 𝔼\[𝑓\]

figure 30.3. Expectation for a fair die: the values 1 to 6 times the probabilities 1 6 give 𝔼\[𝑓\] = 3.5. The dot product, which has so far measured how well two vectors align, here sets a distribution against a list of values. Because a dot product is linear in each of its arguments, expectation is linear,

图 30.3. 公平骰子的期望：数值 1 到 6 乘以概率 1 6 得到 𝔼\[𝑓\] = 3.5。点积至今衡量的是两个向量对齐得有多好，这里则把一个分布与一列数值相对。因为点积对它的每个自变量都是线性的，所以期望是线性的，

𝔼\[𝑓 + 𝑔\] = 𝔼\[𝑓\] + 𝔼\[𝑔\], 𝔼\[𝑐 𝑓\] = 𝑐 𝔼\[𝑓\],

for any two random variables on the same outcomes and any number 𝑐, with no conditions of any kind. The probability of an event is the expectation of the quantity that is 1 on the event and 0 off it, so the last section’s formula is a special case of this one. Blends. A blend of two distributions is a distribution. If 𝐩 and 𝐪 lie on the simplex and 0 ≤ 𝑡 ≤ 1, then (1 − 𝑡)𝐩 + 𝑡𝐪 has entries that are not negative and add up to (1 − 𝑡) + 𝑡 = 1, so the whole segment between two distributions lies on the simplex. Its expectations blend the same way: ((1 − 𝑡)𝐩 + 𝑡𝐪) ⋅ 𝐟 = (1 − 𝑡) 𝐩 ⋅ 𝐟 + 𝑡 𝐪 ⋅ 𝐟. A point of the simplex is a blend of its vertices, 𝐩 = 𝑝1 𝐞1 + ⋯ + 𝑝𝑛 𝐞𝑛 , and its expectation is the same blend of the values at the vertices.

对同一组结果上的任意两个随机变量和任意数 𝑐 都成立，没有任何附加条件。事件的概率，等于在事件上为 1、在事件外为 0 的那个量的期望，所以上一节的公式是这一个的特例。混合。两个分布的混合仍是分布。若 𝐩 和 𝐪 位于单纯形上且 0 ≤ 𝑡 ≤ 1，则 (1 − 𝑡)𝐩 + 𝑡𝐪 的各项非负，且加起来等于 (1 − 𝑡) + 𝑡 = 1，所以两个分布之间的整条线段都位于单纯形上。它们的期望也以同样方式混合：((1 − 𝑡)𝐩 + 𝑡𝐪) ⋅ 𝐟 = (1 − 𝑡) 𝐩 ⋅ 𝐟 + 𝑡 𝐪 ⋅ 𝐟。单纯形上的一点是其顶点的混合，𝐩 = 𝑝1 𝐞1 + ⋯ + 𝑝𝑛 𝐞𝑛 ，而它的期望就是各顶点处数值的同样混合。

scatter
离散

The mean says where a random variable is centered and nothing about how far it strays. With 𝜇 = 𝔼\[𝑓\], the variance of 𝑓 is the expected squared distance of 𝑓 from its mean,

均值说明一个随机变量以何处为中心，却不说明它偏离多远。令 𝜇 = 𝔼\[𝑓\]，则 𝑓 的方差是 𝑓 与其均值距离的平方的期望，

𝕍(𝑓) = 𝔼\[(𝑓 − 𝜇)2 \] = 𝑛 ∑ 𝑖=1 𝑝𝑖 (𝑓𝑖 − 𝜇)2 ,

and its square root, measured in the same units as 𝑓, is the standard deviation: the typical size of the amount by which 𝑓 misses its mean. Expanding the square and using linearity,

而它的平方根，以与 𝑓 相同的单位度量，就是标准差：𝑓 偏离其均值的典型大小。展开平方并利用线性性，

𝕍(𝑓) = 𝔼\[𝑓2 \] − 2𝜇 𝔼\[𝑓\] + 𝜇2 = 𝔼\[𝑓2 \] − 𝜇2 ,

which is often the quicker way to compute it. For the die, 𝔼\[𝑓2 \] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6, and the variance is 91/6 − 49/4 = 35/12, a little under 3, with a standard deviation of about 1.71.

这往往是更快捷的计算方式。对骰子，𝔼\[𝑓2 \] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6，方差为 91/6 − 49/4 = 35/12，略小于 3，标准差约为 1.71。

The class, as a distribution. Variance has appeared in this book before, under another name. With one of the five students chosen at random, each with probability 1 5 , and 𝑓 that student’s score on the first quiz, the values are 5, 6, 7, 8, 9, and the expectation under the uniform distribution is the plain average, here 7. The deviations from it are

把全班看作一个分布。方差在本书中曾以另一个名字出现过。随机选中五名学生中的一名，每人概率为 1 5 ，令 𝑓 为该学生在第一次测验中的成绩，其值为 5, 6, 7, 8, 9，在均匀分布下的期望就是普通的平均值，这里为 7。与它的偏差是

227

<!-- Page 236 -->

chapter 30

−2, −1, 0, 1, 2, so the variance is (4 + 1 + 0 + 1 + 4)/5 = 2 and the standard deviation √2. The second quiz has the deviations −1, −2, 0, 2, 1 and variance 2 as well. The cloud of five points was once measured by its spread, the total squared distance of the points from their average, which came to 20, and 20 is 5 × (2 + 2), the number of points times the sum of the variances of the coordinates. Standardizing the first scores meant subtracting 7 and dividing by √2, the square root of the average of the five squared deviations. In the language of this chapter, that was subtracting the mean and dividing by the standard deviation, so that a standardized score counts standard deviations from the mean.

−2, −1, 0, 1, 2，所以方差为 (4 + 1 + 0 + 1 + 4)/5 = 2，标准差为 √2。第二次测验的偏差是 −1, −2, 0, 2, 1，方差也是 2。那片五个点的点云，曾用它的展布来度量，即各点与其平均值的距离平方和，结果为 20，而 20 = 5 × (2 + 2)，即点数乘以各坐标方差之和。把第一次成绩标准化，意味着减去 7 再除以 √2，也就是五个偏差平方的平均值的平方根。用本章的语言说，那就是减去均值再除以标准差，于是标准化后的成绩计算的是距均值有多少个标准差。

The best single guess. The point nearest to a cloud, in total squared distance, is its average. In the language of distributions the proof rests on the fact that, for any number 𝑐,

最佳的单一猜测。在一片点云中，按距离平方和最近的点是它的平均值。用分布的语言，证明依赖于这样一个事实：对任意数 𝑐，

𝔼\[(𝑓 − 𝑐)2 \] = 𝕍(𝑓) + (𝜇 − 𝑐)2 ,

as one sees by writing 𝑓 − 𝑐 = (𝑓 − 𝜇) + (𝜇 − 𝑐) and expanding: the cross term is 2(𝜇 − 𝑐) 𝔼\[𝑓 − 𝜇\], and 𝔼\[𝑓 − 𝜇\] = 𝜇 − 𝜇 = 0. Of all constant guesses at a random variable, the mean has the smallest expected squared miss, and the variance is what remains when the guess is as good as a constant can be. The one-ReLU model, once its neuron had died, was a constant guess at the second score, and descent drove it to 7, the mean, where half the average squared miss is 1 2𝕍 = 1.

只要写出 𝑓 − 𝑐 = (𝑓 − 𝜇) + (𝜇 − 𝑐) 并展开即可看出：交叉项是 2(𝜇 − 𝑐) 𝔼\[𝑓 − 𝜇\]，而 𝔼\[𝑓 − 𝜇\] = 𝜇 − 𝜇 = 0。在对一个随机变量的所有常数猜测中，均值的期望误差平方最小，而当猜测已好到常数所能达到的程度时，剩下的就是方差。单 ReLU 模型在其神经元死亡后，就是对第二次成绩的一个常数猜测，下降法把它推到均值 7，那里平均误差平方的一半为 1 2𝕍 = 1。

ruled out
排除

Distributions change when something is learned. Suppose the digit network, shown the smudge, narrows the candidates to four, nine, and seven, with the distribution 𝐩 = (0.5, 0.3, 0.2)T in that order, and that something else, a glimpse of the rest of the page, rules out the seven. The four and the nine keep the relative weights they had, five to three, and the weights must again add up to one. So

当学到某些东西时，分布会改变。假设给数字网络看那片污迹，它把候选缩小到四、九、七，按此顺序分布为 𝐩 = (0.5, 0.3, 0.2)T，而另一件事——瞥见纸面的其余部分——排除了七。四和九保持它们原有的相对权重，五比三，而这些权重必须再次加起来等于 1。于是

(0.5, 0.3, 0.2)T ⟶ (0.5, 0.3, 0)T ⟶ 1 0.8 (0.5, 0.3, 0)T = (0.625, 0.375, 0)T .

Conditioning. In general, let 𝐴 be an event with 𝑃(𝐴) = 𝐩 ⋅ 𝐚 not zero. The distribution conditioned on 𝐴 sets to zero the probability of every outcome outside 𝐴 and divides the rest by 𝑃(𝐴):

条件化。一般地，设 𝐴 是一个满足 𝑃(𝐴) = 𝐩 ⋅ 𝐚 不为零的事件。以 𝐴 为条件的分布，把 𝐴 之外每个结果的概率置零，并将其余的除以 𝑃(𝐴)：

𝑝(𝑖 ∣ 𝐴) = 𝑝𝑖 𝑃(𝐴) for 𝑖 in 𝐴, 𝑝(𝑖 ∣ 𝐴) = 0 otherwise.

The probability of an event 𝐵 conditioned on 𝐴, written 𝑃(𝐵 ∣ 𝐴)and read the probability of 𝐵 given 𝐴, is the sum of these over the outcomes in 𝐵, which is 𝑃(𝐴 and 𝐵)/𝑃(𝐴). Given that a fair die shows an even number, the faces 2, 4, 6 each have probability 1 3 , and the expected number of spots is 4.

以 𝐴 为条件的事件 𝐵 的概率，记作 𝑃(𝐵 ∣ 𝐴)，读作“给定 𝐴 时 𝐵 的概率”，是这些值在 𝐵 中各结果上的和，即 𝑃(𝐴 and 𝐵)/𝑃(𝐴)。已知一颗公平骰子掷出偶数，则面 2、4、6 各有概率 1 3 ，点数的期望为 4。

228

<!-- Page 237 -->
![page 237](images/image-259.png)

bel ief vectors

𝐩

(0.625, 0.375, 0) four T nine seven

figure 30.4. Ruling out the seven: 𝐩 moves straight away from its vertex until its probability is gone. Conditioning can be watched on the simplex. The conditioned distribution lies on the face of the sim plex where the excluded outcomes have probability zero, and when a single outcome is excluded it lies on the line through 𝐩 and that outcome’s vertex. With three outcomes and the third ruled out, the points 𝐞3 + 𝑡(𝐩 − 𝐞3 ) of that line have third entry 1 − 𝑡 + 𝑡 𝑝3 , which is zero at 𝑡 = 1/(𝑝1 + 𝑝2 ), and there the point is (𝑝1 , 𝑝2 , 0)T /(𝑝1+𝑝2 ), the conditioned distribution. To learn that an outcome did not happen is to move straight away from its vertex until its probability is gone.

图 30.4. 排除七：𝐩 沿直线离开其顶点，直到它的概率消失。条件化可以在单纯形上被观察到。条件分布位于单纯形中被排除结果概率为零的那个面上，而当只排除单个结果时，它位于穿过 𝐩 和该结果顶点的直线上。在有三个结果且第三个被排除时，该直线上的点 𝐞3 + 𝑡(𝐩 − 𝐞3 ) 的第三项为 1 − 𝑡 + 𝑡 𝑝3 ，在 𝑡 = 1/(𝑝1 + 𝑝2 ) 处为零，此时该点为 (𝑝1 , 𝑝2 , 0)T /(𝑝1+𝑝2 )，即条件分布。得知某个结果没有发生，就是沿直线离开它的顶点，直到它的概率消失。

umbrella
雨伞

𝐏 𝟏

𝐏𝟏

𝟏 T 𝟏 T𝐏

figure 30.5. The umbrella table, darker for more probability, and its margins: the row sums, the weather, beside it; the column sums, the umbrella, beneath. Most questions involve more than one random variable. Will it rain, and is the person at the door carrying an umbrella? Each has two outcomes, and together they have four, which are naturally arranged in a table with a row for each kind of weather and a column for each answer about the umbrella:

图 30.5. 雨伞表，颜色越深概率越大，及其边缘和：行和即天气，列在旁边；列和即雨伞，列在下方。大多数问题涉及不止一个随机变量。会不会下雨，门口的人是否带着雨伞？每个变量有两个结果，合起来有四个，很自然地排成一张表：每行对应一种天气，每列对应关于雨伞的一个回答：

𝐏 = \[ 0.24 0.06 0.14 0.56 \] rain dry

with the first column for umbrella and the second for none. The four entries are not negative and add up to one, so the ta ble is a distribution on four outcomes, a point of the simplex Δ 3 written as a 2 × 2 matrix instead of a column. The distribution of the weather alone comes from adding along each row, which gives 𝐏𝟏 = (0.30, 0.70)T , rain with probability 0.30. The distribution of the umbrella alone comes from adding down each column, which gives the row 𝟏 T𝐏 = \[0.38 0.62\]. These

第一列对应带伞，第二列对应不带。四个项非负且加起来等于 1，所以这张表是四个结果上的分布，即单纯形 Δ 3 上的一个点，只是写成 2 × 2 矩阵而非一列。只看天气的分布由沿每行相加得到，给出 𝐏𝟏 = (0.30, 0.70)T ，即下雨的概率为 0.30。只看雨伞的分布由沿每列向下相加得到，给出行 𝟏 T𝐏 = \[0.38 0.62\]。这些

are the marginal distributions, written in the margins of the table. Conditioning on the umbrella crosses out the second column, leaving (0.24, 0.14)T , and rescaling by 0.38 gives

就是边缘分布，写在表格的边缘处。以雨伞为条件，划掉第二列，留下 (0.24, 0.14)T ，再按 0.38 重新缩放，得到

𝑃(rain ∣ umbrella) = 0.24 0.38 ≈ 0.63.

The sight of an umbrella has raised the probability of rain from 0.30 to 0.63. The other column, conditioned the same way, gives 𝑃(rain ∣ none) = 0.06/0.62 ≈ 0.10. Each column of the table, rescaled to add up to one, is the distribution of the weather given the corresponding answer about the umbrella. Independence. Two random variables are independent when learning the value of one leaves the distribution of the other unchanged. In the table, that says that every column, rescaled, is the same distribution, the marginal one, so that every column is a multiple of

看见一把雨伞，把下雨的概率从 0.30 提高到了 0.63。另一列以同样方式条件化，给出 𝑃(rain ∣ none) = 0.06/0.62 ≈ 0.10。表中每一列经重新缩放使其加起来为 1 后，就是在关于雨伞的相应回答下天气的分布。独立性。当得知一个随机变量的值不改变另一个变量的分布时，这两个变量就是独立的。在表中，这就是说每一列经缩放后都是同一个分布，即边缘分布，于是每一列都是

229

<!-- Page 238 -->
![page 238](images/image-260.png)

chapter 30

the same vector. A table whose columns are all multiples of one vector has rank one, and a matrix of rank one is an outer product, here one that the margins alone determine. Were the weather and the umbrella independent, the table would be

同一个向量的倍数。各列都同为某个向量之倍数的表秩为 1，而秩为 1 的矩阵就是一个外积，这里是一个仅由边缘和即可确定的外积。倘若天气与雨伞独立，该表就会是

( 0.30 0.70 ) \[0.38 0.62\] = \[ 0.114 0.186 0.266 0.434 \],

the column of one marginal distribution times the row of the other, and either column of it, rescaled, returns (0.30, 0.70)T . Conversely, a table of rank one is always the outer product of its own marginals, for if 𝐏 = 𝐜𝐝T , its row sums are 𝐏𝟏 = (𝐝 ⋅ 𝟏) 𝐜, its column sums are 𝟏 T𝐏 = (𝟏 ⋅ 𝐜) 𝐝T , and its entries add up to (𝟏 ⋅ 𝐜)(𝐝 ⋅ 𝟏) = 1, so that the product of the two marginals is (𝐝 ⋅ 𝟏)(𝟏 ⋅ 𝐜) 𝐜𝐝T = 𝐏. The probability of any pair of outcomes is then the product of their separate probabilities. Independent quantities have a table of rank one.

即一个边缘分布的列乘以另一个的行，而其中任一列经缩放后都还原为 (0.30, 0.70)T 。反过来，秩为 1 的表总是其自身边缘的外积，因为若 𝐏 = 𝐜𝐝T ，其行和为 𝐏𝟏 = (𝐝 ⋅ 𝟏) 𝐜，列和为 𝟏 T𝐏 = (𝟏 ⋅ 𝐜) 𝐝T ，且其各项之和为 (𝟏 ⋅ 𝐜)(𝐝 ⋅ 𝟏) = 1，于是两个边缘的乘积为 (𝐝 ⋅ 𝟏)(𝟏 ⋅ 𝐜) 𝐜𝐝T = 𝐏。这样，任意一对结果的概率就等于它们各自概率的乘积。独立的量所对应的表秩为 1。

= 𝐩 𝐪 T 𝚸

figure 30.6. Independence: the joint table is one marginal’s column times the other’s row, a matrix of rank one. The real table has rank two, since its columns, (0.24, 0.14)T and (0.06, 0.56)T , are not multiples of one another, and the umbrella carries information about the rain. Two examples drawn separately from a training set are independent, and so are two rolls of a die, whose table is 6 × 6, every entry 1 36 , the column of sixths times the row of sixths.

图 30.6. 独立性：联合表是一个边缘的列乘以另一个的行，是秩为 1 的矩阵。真实的表秩为 2，因为它的两列 (0.24, 0.14)T 和 (0.06, 0.56)T 彼此不成倍数，雨伞携带了关于下雨的信息。从训练集中分别抽取的两个样本是独立的，两次掷骰也是独立的，其表为 6 × 6，每项都是 1 36 ，即六分之一列乘以六分之一行。

square deal
平方交易

Means add always, variances when the quantities are independent, and the reason is the expansion of a square. Let 𝑓 and 𝑔 be random variables with means 𝜇 and 𝜈, and write 𝑢 = 𝑓 − 𝜇 and 𝑣 = 𝑔 − 𝜈 for their deviations, each with mean zero. Then

均值总是相加，方差则在各量独立时相加，原因就在于平方的展开。设 𝑓 和 𝑔 是均值分别为 𝜇 和 𝜈 的随机变量，记它们的偏差为 𝑢 = 𝑓 − 𝜇 和 𝑣 = 𝑔 − 𝜈，二者均值均为零。于是

𝕍(𝑓 + 𝑔) = 𝔼\[(𝑢 + 𝑣)2 \] = 𝔼\[𝑢2 \] + 2 𝔼\[𝑢𝑣\] + 𝔼\[𝑣2 \] = 𝕍(𝑓) + 2 𝔼\[𝑢𝑣\] + 𝕍(𝑔),

and everything rests on the cross term. With the joint table 𝐏,

而一切关键在于交叉项。用联合表 𝐏，

𝔼\[𝑢𝑣\] = ∑ 𝑖,𝑗 𝑃𝑖𝑗 𝑢𝑖 𝑣𝑗 = 𝐮T𝐏 𝐯,

where 𝐮 and 𝐯 now hold the values of the two deviations. If 𝑓 and 𝑔 are independent, 𝐏 = 𝐩𝐪T for their two marginal distributions, and 𝐮 T 𝐩𝐪T 𝐯 = (𝐩 ⋅ 𝐮)(𝐪 ⋅ 𝐯) = 𝔼\[𝑢\] 𝔼\[𝑣\] = 0. The cross term vanishes, as it does in Pythagoras when two sides meet at a right angle, and

其中 𝐮 和 𝐯 现在存放两个偏差的取值。若 𝑓 和 𝑔 独立，则 𝐏 = 𝐩𝐪T ，其中 𝐩、𝐪 是它们的两个边缘分布，且 𝐮 T 𝐩𝐪T 𝐯 = (𝐩 ⋅ 𝐮)(𝐪 ⋅ 𝐯) = 𝔼\[𝑢\] 𝔼\[𝑣\] = 0。交叉项消失，正如勾股定理中两边成直角相交时那样，于是

𝕍(𝑓 + 𝑔) = 𝕍(𝑓) + 𝕍(𝑔) (𝑓, 𝑔 independent)

For two rolls of a die the variance of the total is 35 12 + 35 12 = 35 6 , which a direct count over the 36 equally likely pairs confirms. Independence is enough to kill the cross term, and more

对两次掷骰，总和的方差为 35 12 + 35 12 = 35 6 ，对 36 个等可能数对的直接计数证实了这一点。独立性足以消除交叉项，而且更多

230

<!-- Page 239 -->
![page 239](images/image-261.png)

bel ief vectors

than is needed: if 𝑓 is −1, 0 or 1, each with probability 1 3 , and 𝑔 = 𝑓2 , then 𝑔 is wholly determined by 𝑓, and yet the cross term is 𝔼\[𝑓 (𝑓2 − 2 3 )\] = 𝔼\[𝑓3 \] − 2 3 𝔼\[𝑓\] = 0, so that the variance of 𝑓 + 𝑔 is still the sum of the two variances. Nor can independence simply be dropped, for if 𝑔 is 𝑓 itself, the two are as far from independent as they can be, and 𝕍(2𝑓) = 4𝕍(𝑓), twice what the formula would give. The same holds, one quantity added at a time, for any number of independent quan tities, so that the variance of a sum of 𝐵 of them is the sum of their variances. A sum of 𝐵 independent rolls of a die has mean 3.5𝐵, growing in proportion to 𝐵, and variance 35 12𝐵, so that its standard deviation grows only in proportion to √𝐵. From the gap between 𝐵 and √𝐵 spring two of the strange facts about spaces of high dimension.

事实上还绰绰有余：若 𝑓 以各 1 3 的概率取 −1、0 或 1，且 𝑔 = 𝑓2 ，则 𝑔 完全由 𝑓 决定，然而交叉项却是 𝔼\[𝑓 (𝑓2 − 2 3 )\] = 𝔼\[𝑓3 \] − 2 3 𝔼\[𝑓\] = 0，所以 𝑓 + 𝑔 的方差仍是两个方差之和。但也不能干脆丢掉独立性，因为若 𝑔 就是 𝑓 本身，两者就再不可能更不独立了，而 𝕍(2𝑓) = 4𝕍(𝑓)，是该公式给出值的两倍。同样的结论，一个量一个量地加下去，对任意数目的独立量都成立，所以 𝐵 个这样的量之和的方差，等于它们方差之和。𝐵 次独立掷骰之和的均值为 3.5𝐵，与 𝐵 成正比增长，而方差为 35 12𝐵，于是其标准差只与 √𝐵 成正比增长。正是从 𝐵 与 √𝐵 之间的差距中，产生了关于高维空间的两个奇特事实。

0 1 2 1 𝑛 = 4 16 64

fraction of heads

figure 30.7. The fraction of heads in 𝑛 = 4, 16 and 64 tosses: row 𝑛 of Pascal’s triangle over its sum, set at 𝑘/𝑛 and scaled by 𝑛. It narrows in proportion to 1/√𝑛. Coins make the check exact: a fair coin tossed 𝑛 times shows 𝑘 heads with probability ( 𝑛 𝑘 )/2𝑛 , as ( 𝑛 𝑘 ) of the 2 𝑛 equally likely runs have exactly 𝑘 heads, so that the distribution of the count is row 𝑛 of Pascal’s triangle divided by the sum of the row, a point of the simplex in ℝ 𝑛+1. For 𝑛 = 4 it is 1 16 (1, 4, 6, 4, 1)T . Its mean, the dot product with the values(0, 1, 2, 3, 4)T , is 1 16 (0+4+12+12+4) = 2, and its variance, the dot product with the squared deviations(4, 1, 0, 1, 4)T , is 1 16 (4+4+0+4+4) = 1. The count is also a sum of 𝑛 independent quanti ties, one for each toss, each 1 for heads and 0 for tails, with mean 1 2 and variance 1 4 , so its variance is 𝑛/4, which is 1 for 𝑛 = 4. The row and the rule agree, as they must for every 𝑛, and the agreement is a fact about the triangle that no one need check entry by entry: the entries of row 𝑛, each weighted by its squared distance from the middle, add up to 𝑛 4 2 𝑛 . Random vectors. Nothing changes when the random variable is a vector, such as the gradient of a training example drawn at random. Its mean is the vector of the means of its entries, its variance is the expected squared distance from that mean, 𝔼\[‖𝐟 − 𝝁‖2 \], which is the sum of the variances of its entries, and for independent random vectors the cross term 𝔼\[𝐮 ⋅ 𝐯\] is a sum of cross terms of entries, each of them zero. The scatter of the single students’ gradients about the class’s, met in descent by mini-batches, was a variance in exactly this sense.

图 30.7. 𝑛 = 4、16 和 64 次抛掷中正面所占的比例：帕斯卡三角的第 𝑛 行除以其和，置于 𝑘/𝑛 处并按 𝑛 缩放。它以 1/√𝑛 的比例变窄。硬币使检验变得精确：一枚公平硬币抛 𝑛 次，出现 𝑘 次正面的概率为 ( 𝑛 𝑘 )/2𝑛 ，因为 2 𝑛 个等可能的结果串中有 ( 𝑛 𝑘 ) 个恰有 𝑘 个正面，所以计数的分布就是帕斯卡三角第 𝑛 行除以该行之和，是 ℝ 𝑛+1 单纯形上的一个点。当 𝑛 = 4 时，它是 1 16 (1, 4, 6, 4, 1)T 。其均值，即与数值 (0, 1, 2, 3, 4)T 的点积，为 1 16 (0+4+12+12+4) = 2；其方差，即与偏差平方 (4, 1, 0, 1, 4)T 的点积，为 1 16 (4+4+0+4+4) = 1。这个计数也是 𝑛 个独立量之和，每次抛掷一个，正面为 1、反面为 0，均值为 1 2 、方差为 1 4 ，所以其方差为 𝑛/4，当 𝑛 = 4 时即为 1。该行与这条规则相符，而且对每个 𝑛 都必然相符；这种相符是关于三角的一个事实，无需逐项检验：第 𝑛 行的各项，各以其到中点的距离平方加权，加起来等于 𝑛 4 2 𝑛 。随机向量。当随机变量是向量时，一切都不变，例如随机抽取的一个训练样本的梯度。它的均值是其各项均值组成的向量，它的方差是到该均值距离的平方的期望 𝔼\[‖𝐟 − 𝝁‖2 \] ，即其各项方差之和；对独立随机向量，交叉项 𝔼\[𝐮 ⋅ 𝐯\] 是各项交叉项之和，每一项都为零。单个学生梯度相对于全班梯度的离散，在下降法中以小批量来应对，正是这种意义上的方差。

no b ias
无偏

Descent by sampling estimated the gradient of a loss from a mini-batch, and the language of distributions can now say what kind of estimate that is. The loss of a network is an average over its 𝑀 training examples, 𝐿 = 1 𝛭 ∑𝑗 𝐿𝑗 , and its gradient is the average of the examples’ gradients ∇𝐿𝑗 . One example drawn at random, each with probability 1/𝑀, has

采样下降法从小批量估计损失的梯度，而分布的语言现在可以说明那是怎样的一种估计。网络的损失是在其 𝑀 个训练样本上的平均，𝐿 = 1 𝛭 ∑𝑗 𝐿𝑗 ，其梯度就是各样本梯度 ∇𝐿𝑗 的平均。随机抽取一个样本，每个概率为 1/𝑀，其

231

<!-- Page 240 -->
![page 240](images/image-262.png)

chapter 30

for its gradient a random vector, whose expectation under the uniform distribution is

梯度是一个随机向量，其在均匀分布下的期望为

𝛭 ∑ 𝑗=1 1 𝑀 ∇𝐿𝑗 = ∇𝐿,

the true gradient. A mini-batch draws 𝐵 examples in this way and averages their gradients, so that by linearity its expectation is the average of 𝐵 copies of ∇𝐿, which is ∇𝐿 again. The estimate is right on average. The argument used only linearity and needs no independence, for the mini-batch is right on average however the draws are related, provided each one is equally likely to be any example. For the teacher’s five students at 𝑦 = 𝑥, the five single-student gradients average to (0, 0.4)T , which is the whole class’s gradient. Being right on average says nothing about any one estimate. The five single-student gradients point in nearly opposite directions, four of them far longer than their mean. How far a mini-batch of 𝐵 strays from the truth depends on the variance of an average of independent draws, which the formula of the last section computes. The digit network, meanwhile, has nowhere to put a distribution. Its last layer is affine, and an affine layer can output any column of ℝ 10 at all, negative entries and all, or

即真正的梯度。小批量以这种方式抽取 𝐵 个样本并平均它们的梯度，所以由线性性，其期望是 𝐵 个 ∇𝐿 副本的平均，仍为 ∇𝐿。这个估计在平均意义下是正确的。这个论证只用了线性性，并不需要独立性，因为只要每次抽取都等可能地是任一样本，无论各次抽取之间如何关联，小批量在平均意义下都是正确的。对老师在 𝑦 = 𝑥 处的五名学生，五个单学生梯度平均为 (0, 0.4)T ，正是全班的梯度。平均意义下正确，对任何一次具体的估计却什么也没说。这五个单学生梯度几乎指向相反方向，其中四个远比它们的均值要长。一个含 𝐵 个样本的小批量偏离真值多远，取决于独立抽取之平均的方差，上一节的公式计算的正是它。与此同时，数字网络却没有地方放置一个分布。它的最后一层是仿射的，而仿射层可以输出 ℝ 10 中的任意一列，包括各项为负的情况，或者

entries that add up to seventeen. The simplex is a small region of that space, a slanted solid in the corner where no entry is negative, and nothing in the network keeps its outputs there.

各项加起来等于十七的情况。单纯形只是那个空间中的一小片区域，是位于没有任何项为负的角落里的一个倾斜立体，而网络中没有任何东西把它的输出保持在那里。

232

<!-- Page 241 -->

31
