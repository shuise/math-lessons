# Depth
深度

E ach handwritten four or nine is a grid of 784 pixels, and the collection sets aside 11,791 fours and nines for training and 1,991 more for testing, digits the machine never sees until it is judged. A single neuron draws one hyperplane through the space of pixels, and as no hyperplane separates the training fours from the training nines, a single neuron does fairly well and no better: the rule of the two averages misjudged 239 of the test digits, and Rosenblatt’s rule four or five in every hundred. Eight ReLU neurons set between the pixels and the output do far better. Each weighs all 784 pixels into a pre-activation and applies ReLU to it, and the output neuron weighs the eight activations into its own, so that the network has 784 × 8 + 8 knobs in its middle layer and 9 more at its output, every one of them set from the training digits by a method of training not yet described. Tested on the digits held back, it misjudges 33, fewer than two in a hundred, where a single neuron trained by the same method misjudges about sixty.

每个手写的4或9都是784个像素组成的网格，数据集留出11,791个4和9用于训练，另有1,991个用于测试，这些数字在被评判之前机器从未见过。单个神经元在像素空间中画出一条超平面，由于没有超平面能把训练的4与训练的9分开，单个神经元做得相当好却也好不到哪里去：两个平均值的规则误判239个测试数字，罗森布拉特的规则每一百个误判四五个。在像素与输出之间设置八个ReLU神经元则好得多。每个都把全部784个像素加权成一个预激活并对它施加ReLU，输出神经元再把八个激活加权成自己的预激活，于是网络的中间层有784 × 8 + 8个旋钮，输出端再有9个，每一个都由训练数字通过一种尚未描述的训练方法设定。在留出的数字上测试，它误判33个，不到百分之二，而用同样方法训练的单个神经元误判约六十个。

feature f ilm
特征胶片

784 8 1

figure 13.1. Eight ReLU neurons between the 784 pixels and the output. The eight middle neurons can be seen for what they are, since each holds a weight for every pixel and the weights can be laid out on the grid. Five of them push the output toward four, and most of these respond to an upright stroke in the upper middle of the grid, ink in one narrow column with blank paper beside it, where the arms of a four stand open. The other three push toward nine, and the clearest of them looks for a bar across the top, the place where a nine closes its loop and a four does not. Nobody told the network about loops or strokes, and nobody chose its middle neurons, as someone chose the OR and the AND for XOR. Its examples carried labels, four or nine, and nothing else; the strokes and the bar are what it found useful for telling the two apart.

图13.1. 784个像素与输出之间的八个ReLU神经元。这八个中间神经元可以看清它们是什么，因为每个对每个像素都持有一个权重，权重可以铺在网格上。其中五个把输出推向4，它们大多对网格上中部的一道竖直笔画作出响应，即某一窄列有着墨而旁边是空白，那正是4的两臂张开之处。另外三个推向9，其中最清楚的一个寻找顶部的一道横杠，那是9合拢它的圈而4不合的地方。没有人告诉网络圈或笔画的事，也没有人选择它的中间神经元，不像有人为异或选择或和与与。它的例子只带有标签，4或9，别无其他；笔画和横杠是它自己找到的、用来区分两者的有用之处。

83 viii · 189


<!-- Page 92 -->
![page 92](images/image-087.png)
![page 92](images/image-088.png)
![page 92](images/image-089.png)

chapter 13

vote four

vote nine

figure 13.2. The weights of the eight middle neurons on the grid, darker than the grey of zero where ink raises the pre-activation. The top row pushes toward four, the bottom toward nine.

图13.2. 八个中间神经元的权重在网格上，在墨迹抬高预激活处比零的灰色更暗。上面一行推向4，下面一行推向9。

𝑥 1 4 1 2 3 4 1 1

figure 13.3. The parabola and the broken line drawn by four ReLU neurons.

图13.3. 抛物线及由四个ReLU神经元画出的折线。

A layer of neurons that sits between the input and the output is called a hidden layer, since nothing outside the network ever sees its values, and the quantities its neurons compute are called features. The digit arrives as 784 grey levels, and the hidden layer redescribes it in eight numbers of the network’s own invention, each measuring how strongly some pattern is present, and in those eight numbers the fours and nines, which no hyperplane could separate among the pixels, come close to separable for the output neuron.

位于输入与输出之间的一层神经元称为隐藏层，因为网络之外没有任何东西看到它的值，它的神经元所计算的量称为特征。数字以784个灰度到达，隐藏层用网络自己发明的八个数重新描述它，每个数度量某种模式出现的强度，而在这八个数中，那些在像素中没有任何超平面能分开的4和9，对输出神经元来说接近可分了。

connect the dots
连点成线

How much can a hidden layer express? With one input and ReLU neurons, the answer can be seen on the page. Draw the parabola 𝑦 = 𝑥 2 from 0 to 1, mark its values at 0, 1 4 , 1 2 , 3 4 and 1, and join the marks by straight segments. The broken line climbs with slopes 1 4 , 3 4 , 5 4 and 7 4 , and each ReLU that turns on at a corner adds its own slope to everything to its right. So the broken line is

一个隐藏层能表达多少？只有一个输入且用ReLU神经元时，答案可以在纸面上看到。画出从0到1的抛物线𝑦 = 𝑥 2，标出它在0、1 4 、1 2 、3 4和1处的值，用直线段把这些标记连起来。这条折线以斜率1 4 、3 4 、5 4和7 4攀升，每个在一个拐角处开启的ReLU把它自己的斜率加到它右侧的一切上。所以这条折线是

1 4 ReLU(𝑥) + 1 2 ReLU(𝑥 − 1 4 ) + 1 2 ReLU(𝑥 − 1 2 ) + 1 2 ReLU(𝑥 − 3 4 ),

four ReLU neurons in a hidden layer and an output neuron that adds them with weights. At 𝑥 = 1 it gives 1 4 + 3 8 + 1 4 + 1 8 = 1, as it should. The broken line misses the parabola only between the marks. A segment joining two points of 𝑦 = 𝑥 2 that are ℎ apart lies above the curve by at most ℎ 2 /4, at its middle, so with

四个ReLU神经元在一个隐藏层中，再加一个输出神经元把它们加权相加。在𝑥 = 1处它给出1 4 + 3 8 + 1 4 + 1 8 = 1，理应如此。折线只在标记之间偏离抛物线。连接𝑦 = 𝑥 2上相距ℎ的两点的线段，在其中点处高于曲线至多ℎ 2 /4，所以每四分之一

84


<!-- Page 93 -->

depth

marks every quarter the miss is at most 1 64 , and with 𝑚 equal pieces it is at most 1/(4𝑚2 ). A hundred ReLU neurons bring the broken line within 1 40,000 of the parabola everywhere. Each doubling of the neurons cuts the miss to a quarter. Nothing in this depended on the parabola. Any graph that can be drawn without lifting the pencil can be followed as closely as one likes by a broken line with enough corners, and a broken line with 𝑚 pieces over a stretch of the line is drawn by 𝑚 ReLU neurons, one turning on at each corner. The count runs the other way too: a ReLU has one corner, a sum of 𝑚 of them has at most 𝑚 corners, and so a hidden layer of 𝑚 ReLU neurons, fed one input, draws at most 𝑚 + 1 straight pieces. The idea of following a curve with simple functions is old, and Karl Weierstrass proved in 1885 that polynomials can follow any such graph over a stretch as closely as one likes; cut-off series have done such work in these pages already, ten terms of the series for 𝑒 giving six correct decimals and two terms of a series giving Galileo’s parabola near the bottom of a hanging chain. ReLU neurons do the same work with corners in place of powers.

做一次标记时，偏差至多为1 64，分成𝑚等份时至多为1/(4𝑚2 )。一百个ReLU神经元使折线处处进入抛物线1 40,000之内。神经元每翻一倍，偏差降为四分之一。这一切与抛物线无关。任何一笔画出的图像，都能用有足够多拐角的折线任意逼近，而在直线的一段上画出有𝑚段的折线，需要𝑚个ReLU神经元，每个在一个拐角处开启。反过来数也成立：一个ReLU有一个拐角，𝑚个之和至多有𝑚个拐角，所以一个由𝑚个ReLU神经元组成、喂入单个输入的隐藏层，至多画出𝑚 + 1段直线。用简单函数跟随曲线的想法很古老，卡尔·魏尔斯特拉斯1885年证明多项式能在一段上任意逼近任何这样的图像；截断级数在这些篇幅中已经做过这样的工作：𝑒的级数取十项给出六位正确小数，另一个级数取两项给出悬挂链底部的伽利略抛物线。ReLU神经元做同样的工作，只是用拐角代替幂。

anyth ing goes
万物皆可

With many inputs the pictures fail and the result survives. In 1989 George Cybenko proved that a network with one hidden layer of sigmoids can approximate any continuous function on a box in ℝ 𝑛 , and in the same year Hornik, Stinchcombe and White proved the same with a different argument and a wider family of activation functions. In 1993 Leshno, Lin, Pinkus and Schocken settled which activation functions work: among those continuous apart from a few jumps, which includes every one in this book, exactly those that are not polynomials. Stated carefully, the universal approximation theorem says that, given any continuous function on a box in ℝ 𝑛 and any tolerance, however small, some network with a single hidden layer, and an output neuron with no activation function of its own, comes within that tolerance of the function at every point of the box. The theorem is often quoted as though it explained why networks work, and it guarantees much less than that. It does not say how many hidden neurons are needed, and for some functions the number is astronomical. It does not say what the knobs should be, only that suitable settings exist; finding them is a separate problem, and the theorem is silent on it. It says nothing about examples at all. A network that matches a function on the examples it was trained on may still be wrong on every example it has not seen, and the theorem offers no protection against that. Nor does it say anything in favor of more than one hidden layer, although nearly every network in use has many.

输入一多，图像就失灵了，而结果依然成立。1989年乔治·西本科证明，有一个sigmoid隐藏层的网络能逼近ℝ 𝑛中一个盒子上的任何连续函数，同年Hornik、Stinchcombe和White用不同的论证和更广的激活函数族证明了同样的结论。1993年Leshno、Lin、Pinkus和Schocken确定了哪些激活函数可行：在除少数跳跃外连续的那些函数中（包括本书中的每一个），恰好是那些非多项式的。严格表述时，通用逼近定理说：给定ℝ 𝑛中盒子上的任何连续函数以及任何容差，无论多小，总有一个单隐藏层的网络，加上一个自身没有激活函数的输出神经元，在盒子的每一点都把函数逼近到该容差之内。这一定理常被引用，仿佛它解释了网络为何有效，而它保证的东西远少于此。它没有说需要多少隐藏神经元，对某些函数这个数是天文数字。它没有说旋钮该是多少，只说合适的设置存在；找到它们是另一个问题，定理对此沉默。它完全没有提到例子。一个在训练它的例子上与函数吻合的网络，仍可能在每个未见过的例子上都错，而定理对此不提供任何保护。它也没有说任何有利于多于一个隐藏层的话，尽管几乎每个在用网络都有很多层。

creases
折痕

With two inputs, a ReLU neuron creases the plane along the line where its pre-activation is zero, and a layer of 𝑚 of them creases it along 𝑚 lines. Inside each piece that the lines cut out, every ReLU stays on one side of its corner, so that there the output neuron’s

有两个输入时，一个ReLU神经元沿其预激活为零的直线在平面上折出褶痕，𝑚个组成的一层沿𝑚条直线折。在这些直线切出的每一块内，每个ReLU都停留在其拐角的一侧，因此那里输出神经元的

85


<!-- Page 94 -->
![page 94](images/image-090.png)
![page 94](images/image-091.png)
![page 94](images/image-092.png)

chapter 13

pre-activation is that of a single neuron fed the inputs directly, as if the layer had no activation function at all. How many pieces can there be? One line cuts the plane in two. A second, crossing the first, is cut by it into two stretches, and each stretch splits a piece in two, which makes four. A third is cut by the first two into at most three stretches and adds at most three pieces, which makes seven. In general the newest line meets each of the 𝑚 − 1 earlier ones at most once, so it is cut into at most 𝑚 stretches and adds at most 𝑚 pieces, and 𝑚 lines make at most

预激活就是单个神经元直接接收输入时的预激活，仿佛该层根本没有激活函数。能有多少块？一条直线把平面切成两块。第二条与第一条相交，被它切成两段，每段把一块切成两块，于是有四个。第三条被前两条切成至多三段，至多增加三块，于是有七个。一般地，最新的一条与前面𝑚 − 1条每条至多相交一次，因此被切成至多𝑚段，至多增加𝑚块，𝑚条直线至多形成

1 + (1 + 2 + ⋯ + 𝑚) = 1 + 𝑚 + ( 𝑚 2 )

pieces.

块。

figure 13.4. Three creases make seven pieces. A fourth (marked), cut into four stretches, makes eleven. The same count works in ℝ 𝑛 , whatever 𝑛 is. There a crease is a hyperplane, and the earlier creases cut the newest one along flat sets one dimension lower, just as creases would cut ℝ 𝑛−1; each piece of the newest crease splits one piece of ℝ 𝑛 in two. So the most pieces that 𝑚 creases can make in ℝ 𝑛 is the most that 𝑚 − 1 creases make there, plus the most that 𝑚 − 1 creases make in ℝ 𝑛−1. That is the rule that builds Pascal’s triangle, each entry the sum of the two above it. Add up the first 𝑛 + 1 entries of row 𝑚 and the same rule holds, entry by entry, with a single piece to start from, so that 𝑚 creases in ℝ 𝑛 make at most

图13.4. 三条折痕形成七块。第四条（有记号）被切成四段，形成十一块。同样的计数在ℝ 𝑛中成立，无论𝑛是多少。在那里折痕是超平面，早先的折痕沿低一维的平坦集合切割最新的折痕，正如折痕切割ℝ 𝑛−1一样；最新折痕的每一块把ℝ 𝑛的一块切成两块。于是𝑚条折痕在ℝ 𝑛中最多能形成的块数，等于𝑚 − 1条折痕在那里形成的最多块数，加上𝑚 − 1条折痕在ℝ 𝑛−1中形成的最多块数。这正是构造帕斯卡三角形的规则，每一项都是它上面两项之和。把第𝑚行的前𝑛 + 1项相加，同样的规则逐项成立，从单独一块开始，所以𝑚条折痕在ℝ 𝑛中至多形成

( 𝑚 0 ) + ( 𝑚 1 ) + ⋯ + ( 𝑚 𝑛 )

pieces. On the line, where 𝑛 = 1, this is the 𝑚 + 1 pieces of the broken line, and in the plane it is the count above. For the eight ReLU neurons of the digit network, in ℝ 784 , 𝑛 is larger than 𝑚 and the sum takes in the whole row: 2 8 = 256 pieces, one for each way of turning the eight on and off. Counted over the whole input space, a wide layer makes a great many pieces, but along any straight path through that space each crease is crossed at most once, and the path meets at most 𝑚 + 1 of the pieces, however many there are in all, exactly as on the line.

块。在直线上，即𝑛 = 1时，这就是折线的𝑚 + 1块，在平面中就是上面的计数。对数字网络那八个在ℝ 784中的ReLU神经元，𝑛大于𝑚，求和取了整行：2 8 = 256块，八个开关每一开合组合对应一块。在整个输入空间上数，一个宽层形成极多块，但沿穿过该空间的任何直线路径，每条折痕至多被穿过一次，路径遇到的块至多𝑚 + 1个，无论总共有多少块，正如在直线上一样。

doubl ing
倍增

Why stack layers, when one is enough in principle? Because one is enough only in principle. Two ReLU neurons make a tent on the stretch from 0 to 1:

既然一层原则上就够了，为什么要叠多层？因为一层只是原则上够。两个ReLU神经元在从0到1的区间上做出一顶帐篷：

𝑇(𝑥) = 2 ReLU(𝑥) − 4 ReLU(𝑥 − 1 2 )

86


<!-- Page 95 -->
![page 95](images/image-093.png)
![page 95](images/image-094.png)

depth

0 1 one layer

0 1 two layers

0 1 three layers 1

figure 13.5. The tent, iterated: 2, 4 and 8 pieces from 2, 4 and 6 ReLU neurons.

图13.5. 帐篷的迭代：由2、4和6个ReLU神经元形成2、4和8块。

climbs from 0 to 1 as 𝑥 runs to 1 2 and falls back to 0 as 𝑥 runs on to 1. The tent carries each half of the stretch onto the whole stretch, the first half rising and the second falling.

随𝑥走到1 2从0爬到1，再随𝑥走到1落回0。这顶帐篷把区间的每一半映到整个区间，前半上升，后半下降。

figure 13.6. Sixteen pieces from four layers of two ReLU neurons (above), or from one layer of fifteen. A second layer of two ReLU neurons, whose pre-activations read the output of the first, feeds the tent its own output and computes 𝑇(𝑇(𝑥)). As 𝑥 runs across the first half, 𝑇(𝑥)runs across the whole stretch, and the second tent rises and falls once; across the second half it does so again, which makes four straight pieces from four neurons. A third layer makes eight, and 𝐾 layers of two ReLU neurons each make 2 𝛫 pieces from 2𝐾 neurons. A single hidden layer, which draws at most one more piece than it has neurons, would need at least 2 𝛫 −1 of them to draw as many. With twenty layers the difference is between 40 neurons and more than a million. Matus Telgarsky made this argument sharp in 2016. It holds in any number of dimensions, since along a straight path through ℝ 𝑛 a single layer still makes only one more piece than it has neurons, and so there are functions that a deep network computes with a handful of neurons and that a shallow one can match only with enormously many. A strip of paper shows the same arithmetic. Fold it in half and there is one crease, fold the folded strip in half and there are three, and after ten folds, if the paper allowed them, it would unfold to carry more than a thousand creases. A layer of ReLU neurons adds corners to what it is given, and the next layer adds its own corners inside every straight piece that came before, so that the counts multiply. Depth multiplies folds; width adds them. Trained networks show a related pattern in what their layers find. In networks trained on photographs, the neurons of the first hidden layer are found to respond to edges and spots of color, those of later layers to textures and to parts of objects, feathers or wheels or eyes, and those of the last layers to whole objects. Each layer builds its features out of the features of the layer before. This is an observation, made again and again since networks grew deep, and not a theorem, and it is the usual account of why depth pays in practice as well as in the tent.

图13.6. 四层、每层两个ReLU神经元形成十六块（上图），或一层十五个神经元形成。第二层两个ReLU神经元（其预激活读取第一层的输出）把帐篷喂给自己的输出，计算𝑇(𝑇(𝑥))。当𝑥走过前半时，𝑇(𝑥)走遍整个区间，第二顶帐篷升降一次；走过后半时再来一次，于是由四个神经元形成四段直线。第三层形成八段，𝐾层每层两个ReLU神经元各由2𝐾个神经元形成2 𝐾段。单个隐藏层至多比神经元数多画一段，要画同样多段至少需要2 𝐾 −1个。有二十层时，差别是40个神经元与一百多万个。Matus Telgarsky在2016年使这个论证变得锋利。它在任何维数下都成立，因为沿穿过ℝ 𝑛的直线路径，单层仍至多比其神经元数多形成一段，于是有些函数深网络用少数神经元就能计算，而浅网络只能靠极多的神经元才能匹配。一条纸带显示同样的算术。把它对折，有一道折痕；把折过的纸带再对折，有三道；折十次后，如果纸允许的话，展开会有超过一千道折痕。一层ReLU神经元给它所接收的东西添加拐角，下一层在先前每一段直线内部添加自己的拐角，于是数目相乘。深度使折痕倍增；宽度只是相加。受过训练的网络在其各层发现的东西上也显示出类似的模式。在用照片训练的网络中，人们发现第一个隐藏层的神经元对边缘和色斑响应，后面各层的对纹理和物体的部分响应，羽毛、轮子或眼睛，最后几层的对整个物体响应。每一层都用它前一层的特征构造自己的特征。这是一个观察，自网络变深以来一次又一次地被做出，而不是定理，它也是实践中深度为何有利、以及帐篷为何有利的通常说法。

87


<!-- Page 96 -->
![page 96](images/image-095.png)
![page 96](images/image-096.png)
![page 96](images/image-097.png)
![page 96](images/image-098.png)

chapter 13

the stack
堆叠

The whole machine can now be written down at once. The input is the vector 𝐱, and it is the zeroth layer, 𝐚0 = 𝐱. Layer ℓ reads the vector 𝐚ℓ−1 that the layer before it produced: each of its neurons forms a pre-activation from all the entries of 𝐚ℓ−1, with its own weights and its own bias, and applies the activation function to it, and the activations, stacked into a column, are 𝐚ℓ . The work of layer ℓ, all its pre-activations and activations together, is written 𝐹ℓ , so that 𝐚ℓ = 𝐹ℓ (𝐚ℓ−1). A network of 𝐾 layers is then

现在可以一次写出整台机器。输入是向量𝐱，它是第零层，𝐚0 = 𝐱。第ℓ层读取前一层产生的向量𝐚ℓ−1：它的每个神经元用自己权重和偏置从𝐚ℓ−1的所有项构成一个预激活，并对它施加激活函数，这些激活叠成一列就是𝐚ℓ 。第ℓ层的工作，即它所有的预激活和激活合在一起，写作𝐹ℓ ，于是𝐚ℓ = 𝐹ℓ (𝐚ℓ−1)。一个𝐾层的网络于是为

̂𝐲 = 𝐹𝛫(⋯ 𝐹2 (𝐹1 (𝐱)) ⋯)

a composition, each stage feeding the next, and its output ̂𝐲 is the network’s guess. Written out neuron by neuron, the single entry 𝑖 of layer ℓ needs a weight for every entry 𝑗 of the layer below, and so a weight with three subscripts, ℓ, 𝑖 and 𝑗. The compact line above hides a great many numbers.

一个复合，每一级喂给下一级，其输出̂𝐲是网络的猜测。逐个神经元写出来，第ℓ层的第𝑖项需要下面一层每个项𝑗的权重，于是需要一个带三个下标的权重：ℓ、𝑖和𝑗。上面那行紧凑的式子隐藏了大量数字。

𝐹1 𝐹2 ⋯ 𝐹𝛫

𝐱 𝐚1 𝐚2 ̂𝐲

figure 13.7. The stack. Each layer 𝐹ℓ hands one column to the next, and the last gives the guess ̂𝐲. How many? A modest network for reading digits, with a hidden layer of a hundred neurons and an output for each of the ten digits, has tens of thousands of knobs. Networks that read photographs have millions, and the largest net works now in use, the ones that write sentences, have trillions. A knob of this kind, a weight or a bias whose value is set by training rather than by hand, is properly called a parameter, and the count of its parameters is the figure by which the size of a network is reported. Rosenblatt’s rule set the weights of a single layer, and was sure to succeed only when a separating hyperplane exists. For a stack of layers there is, so far, nothing better than the blind trial of one parameter at a time, and the theorem that guarantees a good setting of the parameters gives no way to find one.

图13.7. 堆叠。每层𝐹ℓ把一列交给下一层，最后一层给出猜测̂𝐲。多少个？一个适度的读数字网络，隐藏层有一百个神经元，十个数字各有一个输出，就有数万个旋钮。读照片的网络有数百万个，而现用最大的网络——写句子的那些——有数万亿个。这种旋钮，即其值由训练而非手工设定的权重或偏置，恰当地称为参数，其数目就是报告网络规模所用的数字。罗森布拉特的规则设定单层的权重，且只在存在分离超平面时才保证成功。对一叠层而言，目前还没有比逐个参数盲目试验更好的办法，而保证参数有良好设置的定理也没有给出找到它的方法。

88


<!-- Page 97 -->

part iv

# T R A N S F O RM AT I O N
变换

Many neurons act on their input as one matrix, and matrices turn out to be a new kind of number.

许多神经元把它们的输入作为一个矩阵来作用，而矩阵原来是一类新的数。


<!-- Page 98 -->


<!-- Page 99 -->
![page 99](images/image-099.png)

14
