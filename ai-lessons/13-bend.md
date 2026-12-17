# Bend
弯曲

T here is a way to set a knob without knowing where it belongs: turn it a little and watch the network’s mistakes, turning it further if they fall and back if they rise, and stopping when neither way helps. The method never asks what any one neuron should have said, only how often the whole network was wrong, and so it could set every knob in every layer, the middle included. It asks only that a small turn of a knob make a small change in the mistakes. With switches for neurons, a small turn changes nothing at all, or changes the mistakes by a jump.

有一种办法可以在不知道旋钮该在哪里的情况下设定它：把它转一点，观察网络的错误，错了就继续转，多了就转回来，直到两个方向都无济于事才停下。这个方法从不问任何单个神经元本应说什么，只问整个网络出错有多频繁，因此它可以设定每一层的每个旋钮，包括中间层。它只要求旋钮的小转动引起错误的小变化。若用开关代替神经元，小转动要么什么都不改变，要么让错误跳变。

flat steps
平坦的台阶

Suppose every weight of the three neurons that compute XOR, with OR and AND in the middle, is held fixed except the bias 𝑏 of the OR neuron, which was −0.5. As 𝑏 varies, the network makes two mistakes for 𝑏 ≤ −1, none for −1 < 𝑏 ≤ 0, and one for 𝑏 > 0. Drawn against 𝑏, the count of mistakes is a staircase, on whose every tread a small turn of 𝑏 changes nothing, while at each edge the count jumps by a whole mistake.

假设计算异或的三个神经元（中间是或和与）的每个权重都固定，只留或神经元的偏置𝑏可变，它原是−0.5。随𝑏变化，网络在𝑏 ≤ −1时犯两个错误，在−1 < 𝑏 ≤ 0时没有错误，在𝑏 > 0时犯一个错误。对着𝑏画出来，错误数是一道阶梯，在每一级台阶面上，𝑏的小转动什么都不改变，而在每条边缘处，错误数整跳一个。

𝑏 −2 −1 0 1 1 2

figure 12.1. Mistakes against one bias, with switches (black), and the squared miss with every switch relaxed. The switch is to blame, for a neuron of the kind built so far passes its tally through the step function, which puts out 0 for a negative tally and 1 for a positive one. The step is discontin uous: its graph breaks at 0. A small turn of a knob moves a tally a little, and a little movement almost never carries a tally across 0, so almost every small turn changes nothing, and the rare turn that does changes the output from 0 to 1 all at once. Dis continuous neurons need a nicer response. The function that a neuron applies to its tally is called its activation function. The word comes from a nerve cell, which is said to be activated when it fires, and the first artificial neurons, built in its image, borrowed the word along with the idea. The tally itself is the neuron’s pre-activation, and the number that the activation function makes of it is the neuron’s activation. The step was the first, discontinuous, activation function.

图12.1. 对单个偏置的错误数（开关为黑色），以及每个开关被松弛后的平方偏差。开关应受责备，因为迄今构造的这类神经元把它的总计通过一个阶跃函数，负总计输出0，正总计输出1。这个阶跃是不连续的：它的图像在0处断开。旋钮的小转动把总计移动一点点，而一点点移动几乎不会把总计带过0，所以几乎每个小转动都什么都不改变，而偶尔改变的那个会一下子把输出从0变成1。不连续的神经元需要更温和的响应。神经元施加于其总计的函数称为它的激活函数。这个词来自神经细胞，据说它在发放时被激活，最早按它的形象造出的人造神经元把这个词连同想法一起借了过来。总计本身是神经元的预激活，激活函数由它制成的数是神经元的激活。阶跃是第一个激活函数，它是不连续的。

77 xiv · 278


<!-- Page 86 -->
![page 86](images/image-079.png)

chapter 12

relaxat ion
松弛

The repair is to keep the step’s shape, near 0 far to the left and near 1 far to the right, and to let the jump give way to a climb, steep but unbroken. Trading a rigid rule for one that gives a little is called arelaxation, and the curve for this one is already at hand. The hyperbolic tangent squeezes the whole real line into the band between −1 and 1, near −1 far to the left and near 1 far to the right, climbing smoothly in between: the shape of a relaxed step, set in the wrong band. Lifted by 1 and halved, so that it runs from 0 to 1, with its input halved as well so that the formula comes out clean, it becomes

修补的办法是保留阶跃的形状——远处左侧接近0，远处右侧接近1——而让跳跃让位给一段陡峭但连续的攀升。用一条略让步的规则替换死板的规则，称为松弛，而这一条的曲线已近在手边。双曲正切把整条实线挤压进−1与1之间的带，远处左侧接近−1，远处右侧接近1，中间平滑攀升：正是一个松弛阶跃的形状，只是放错了带。把它上移1再减半，使它从0走到1，输入也减半以使公式干净，就变成

1 2 (1 + tanh 𝑥 2 ) = 1 2 (1 + 1 − 𝑒−𝑥 1 + 𝑒−𝑥 ) = 1 1 + 𝑒−𝑥 .

This function is thesigmoid, named for the letter S that its graph traces, and it needs a symbol. The book gives it an unusual one, 𝜍, the form that the Greek letter sigma takes at the end of a word. The ordinary 𝜎 has other work to do later in the book, where its claim is older, and books that write it for the sigmoid as well leave their readers to untangle the two. The terminal sigma keeps them apart, and suits the function that a neuron applies last. The same letter will stand for whatever activation function a network uses, and for the sigmoid it is

这个函数就是sigmoid，因其图像描出的字母S而得名，它需要一个记号。本书给它一个不寻常的记号：𝜍，希腊字母sigma在词尾时所取的形态。普通的𝜎在本书后面另有工作，那里的资格更老；而那些也用𝜎表示sigmoid的书，则让读者自己去理清这两者。末端sigma使二者分开，也适合神经元最后施加的函数。同一个字母将代表网络使用的任何激活函数，对sigmoid而言它是

𝜍(𝑥) = 1 1 + 𝑒−𝑥

For a large positive 𝑥 the term 𝑒 −𝑥 is tiny and 𝜍(𝑥) is close to 1; for a large negative 𝑥 the term 𝑒 −𝑥 is huge and 𝜍(𝑥) is close to 0; and 𝜍(0) = 1 2 . In between it climbs smoothly, passing 𝜍(−2) = 0.119 and 𝜍(2) = 0.881 on its way to 𝜍(5) = 0.993. Multiplying the top and bottom of 𝜍(−𝑥) = 1/(1 + 𝑒𝑥 ) by 𝑒 −𝑥 gives 𝑒 −𝑥/(𝑒−𝑥 + 1), which is 1 − 𝜍(𝑥), so the curve is symmetric about its middle point, lying as far below 1 2 at −𝑥 as it lies above 1 2 at 𝑥.

对很大的正𝑥，项𝑒 −𝑥极小，𝜍(𝑥)接近1；对很大的负𝑥，项𝑒 −𝑥极大，𝜍(𝑥)接近0；而𝜍(0) = 1 2 。其间它平滑攀升，途中经过𝜍(−2) = 0.119和𝜍(2) = 0.881，走向𝜍(5) = 0.993。把𝜍(−𝑥) = 1/(1 + 𝑒𝑥 )的分子分母同乘𝑒 −𝑥，得到𝑒 −𝑥/(𝑒−𝑥 + 1)，即1 − 𝜍(𝑥)，所以曲线关于其中点对称：在−𝑥处低于1 2 多少，就在𝑥处高于1 2 多少。

𝑥 1 1 2

figure 12.2. The step (black), the sigmoid, and the steeper sigmoid of 4𝑥. A relaxation can be loose or tight. The sigmoid of 4𝑥 climbs four times as steeply, and as the mul tiplier grows, the sigmoid of 𝑘𝑥 at every positive 𝑥 presses toward 1 and at every negative 𝑥 toward 0. The step is the sigmoid made infinitely steep. As a decision, relaxation changes nothing: 𝜍(𝑡) exceeds 1 2 exactly when 𝑡 is positive, so a neuron that fires when its relaxed output passes 1 2 fires exactly where the switch did. What changes is everything near the boundary. A pre-activation just short of 0 no longer gives a flat 0 but a number a little below 1 2 , and one just past it a number a little above, so that the output says not only which side an input lies on but how close to the line it came. To relax the staircase, every switch in the three-neuron network is replaced by the sigmoid of six times its pre-activation, steep enough to resemble a step closely. The

图12.2. 阶跃（黑色）、sigmoid，以及更陡的4𝑥的sigmoid。松弛可松可紧。4𝑥的sigmoid攀升快四倍，随着倍数增大，𝑘𝑥的sigmoid在每个正𝑥处向1逼近，在每个负𝑥处向0逼近。阶跃就是无限陡的sigmoid。作为决策，松弛什么都不改变：𝜍(𝑡)恰好在𝑡为正时超过1 2 ，所以一个在其松弛输出超过1 2 时发放的神经元，恰好在开关发放之处发放。改变的是边界附近的一切。略小于0的预激活不再给出平的0，而是略低于1 2 的数，略大于它的则略高于1 2 ，于是输出不仅说明输入在哪一侧，还说明它离直线有多近。要松弛那道阶梯，三神经元网络中每个开关都被替换为它的预激活六倍处的sigmoid，陡得足以近似阶跃。网络的

78


<!-- Page 87 -->
![page 87](images/image-080.png)

bend

network’s output at each vertex is now a number between 0 and 1, and its miss can be measured instead of counted: the square of the difference between the output and the right answer, added over the four vertices. Drawn against 𝑏, the miss is a valley, smooth everywhere, lowest near 𝑏 = −0.45 in the middle of the stretch where the switches made no mistakes. At every 𝑏 a small turn makes a small change in the miss, and the direction of the change says which way to turn. Far from the valley the curve flattens again, since a sigmoid far from its middle is nearly as flat as a step: relaxation softens the switch without abolishing its ends. How fast the miss changes for a small turn of a knob is a rate, and measuring such rates for every knob of a large network takes a good deal of mathematics, but with switches in the network there was no rate to measure at all.

输出在每个顶点处现在是0与1之间的一个数，它的偏差可以度量而不是计数：输出与正确答案之差的平方，在四个顶点上求和。对着𝑏画出来，偏差是一道处处光滑的谷，在开关不出错那段的中部、靠近𝑏 = −0.45处最低。在每个𝑏处，小转动引起偏差的小变化，而变化的方向说明该往哪边转。远离谷时曲线再度变平，因为远离中点的sigmoid几乎和阶跃一样平：松弛软化了开关却没有废除它的两端。旋钮小转动时偏差变化多快是一个变化率，为大型网络每个旋钮测量这种变化率需要大量数学，但网络里有开关时根本没有变化率可测。

s ign language
符号语言

The switch can be built the other way, as the sign function, putting out −1 for a negative pre-activation and +1 for a positive one. Its relaxation is the hyperbolic tangent itself, and the identity that built the sigmoid, read the other way, says that the two are one curve:

开关也可以反过来构造，作为符号函数，负预激活输出−1，正预激活输出+1。它的松弛就是双曲正切本身，而构造sigmoid的那个恒等式反过来看，说明二者是同一条曲线：

tanh 𝑥 = 2 𝜍(2𝑥) − 1.

For decades networks applied tanh or the sigmoid, and the choice between them was a choice of band: tanh is the sigmoid drawn twice as tall and twice as steep, and lowered by 1.

几十年来网络使用tanh或sigmoid，二者之间的选择是带的选择：tanh是画得高两倍、陡两倍并下移1的sigmoid。

𝑥 1 𝑒 𝑥

𝜍(𝑥)

figure 12.3. Verhulst’s curve, the sigmoid, against 𝑒 𝑥 (dashed): close at first, then bent toward its ceiling (dotted). That leaves the question the hyperbolic tangent raised: why should a machine want to squash the whole real line into the stretch between −1 and 1? The curve itself is older than any machine, and its first squash had a reason. In 1838 the Belgian math ematician Pierre-François Verhulst, studying the growth of populations, proposed that a population grows in proportion to its size only while it is small, and ever more slowly as it nears the largest number its surroundings can support. The curve he found is a sigmoid, stretched and shifted, and in 1845 he named it logistic. Its left end shows where it came from. Written as 𝜍(𝑥) = 𝑒𝑥 /(𝑒𝑥 + 1), it is close to 𝑒 𝑥 wherever 𝑒 𝑥 is small: at the start the population grows like the exponential, at a rate equal to its size, and only later feels the ceiling. A neuron has no such reason: the first neurons were switches, a switch has two settings, and a switch relaxed must stay between them. The squash came with the relaxation and was never the point. What an activation function does is easiest to see by asking what it cannot do. On a single neuron it changes no decision at all, since 𝜍(𝑡) > 1 2 exactly when 𝑡 > 0; a neuron

图12.3. 韦吕尔的曲线、sigmoid，对着𝑒𝑥（虚线）：起初接近，随后向其天花板（点线）弯曲。这留下了双曲正切提出的问题：一台机器为什么要把整条实线挤压进−1与1之间？这条曲线本身比任何机器都古老，它最初的挤压有它的理由。1838年，比利时数学家皮埃尔-弗朗索瓦·韦吕尔在研究人口增长时提出，人口只在小时按其规模成比例增长，越接近环境所能承载的最大数就越慢。他找到的曲线是一个sigmoid，经过拉伸和平移，1845年他命名为logistic。它的左端显示了它的来历。写成𝜍(𝑥) = 𝑒𝑥 /(𝑒𝑥 + 1)，在𝑒𝑥很小时它接近𝑒 𝑥：起初人口像指数一样增长，增长率等于其规模，直到后来才感到天花板。神经元没有这样的理由：最早的神经元是开关，开关有两个设置，松弛后的开关必须停留在两者之间。挤压是随松弛而来的，从来不是要点。看一个激活函数做什么，最容易的办法是问它不能做什么。在单个神经元上它根本不改变任何决策，因为𝜍(𝑡) > 1 2 恰好当𝑡 > 0；一个带sigmoid的神经元

79


<!-- Page 88 -->
![page 88](images/image-081.png)

chapter 12

𝑥 3𝑥 + 1 𝑦 2𝑦 + 5 𝑧 = 𝑥 6𝑥 + 7 𝑧

𝑥 3𝑥 + 1 𝜍 2𝑦 + 5 𝑧 figure 12.4. 3𝑥 + 1 and then 2𝑦 + 5 make one line, 6𝑥 + 7. An activation function between them keeps them apart.

图12.4. 先3𝑥 + 1再2𝑦 + 5合成一条直线6𝑥 + 7。它们之间的激活函数使二者不合并。

with a sigmoid draws the same hyperplane as one with a step. For the decisions a network can make, an activation function matters only when its output is fed to other neurons, and there it matters completely, because without it layers collapse. A line fed into a line is a line, as 𝑦 = 3𝑥 + 1 put into 𝑧 = 2𝑦 + 5 gives 𝑧 = 6𝑥 + 7, and the same happens with many inputs: the pre-activations of several neurons, fed with no activation function into the pre-activation of another and multiplied out, give again a weighted sum of the original inputs plus a constant, the pre-activation of a single neuron, so that a stack of such layers, however tall, computes nothing one layer could not. The activation function stands between layers to keep them from merging, and a layer of neurons applies it to each neuron’s pre-activation separately, entry by entry. The squash costs something besides: far from its middle the sigmoid is nearly flat, and a neuron pushed out there answers small changes almost as faintly as a switch.

画出的超平面与带阶跃的神经元相同。对网络能作出的决策而言，激活函数只有当其输出被喂给其他神经元时才有意义，而那里它意义重大，因为没有它各层会合并。一条直线输入另一条直线还是直线，如𝑦 = 3𝑥 + 1代入𝑧 = 2𝑦 + 5给出𝑧 = 6𝑥 + 7，多输入时同样：几个神经元的预激活，不经激活函数喂入另一个的预激活并展开，又得到原输入的一个加权和加常数，即单个神经元的预激活，所以这样一叠层无论多高，算出的东西不比一层多。激活函数立在各层之间防止它们合并，一层神经元逐项地把函数施加于每个神经元的预激活。挤压还要付出别的代价：远离中点处sigmoid几乎平，被推到那里的神经元对微小变化的响应几乎和开关一样微弱。

on-ramp
上坡道

𝑥 1

figure 12.5. ReLU (black) and softplus, ReLU with its corner relaxed. An activation function need not squash at all. The rectified linear unit is

图12.5. ReLU（黑色）与softplus，即把拐角松弛后的ReLU。激活函数根本不必挤压。修正线性单元是

ReLU(𝑥) = max(0, 𝑥) = 1 2 (𝑥 + |𝑥|)

which is 0 for every negative input and equal to its input for every positive one, the sum of an odd half, 𝑥/2, and an even half, |𝑥|/2. Its graph is a ramp, two straight pieces with a corner at 0, the only place where it bends; its slope is 0 on the left and 1 on the right, and it climbs without limit. Between layers it does everything an activation function is for, and it is cheaper to compute than any curve built from exponentials. ReLU is old: Alston Householder used it in 1941 in a mathematical model of neurons, and Kunihiko Fukushima in 1969 in networks that extracted features from images. For decades it stood beside the sigmoid as a curiosity. Its corner can be relaxed too. The function

对一切负输入为0，对一切正输入等于其输入，是一个奇半部𝑥/2与一个偶半部|𝑥|/2之和。它的图像是一道斜坡，两段直线在0处形成一个拐角，那是它唯一弯曲之处；左侧斜率为0，右侧为1，它无界攀升。在各层之间，它做了一个激活函数该做的一切，而且比任何由指数构成的曲线都更省计算。ReLU很古老：奥尔斯顿·豪斯霍尔德1941年在神经元的数学模型中使用它，福岛邦彦1969年在从图像提取特征的网络中使用它。几十年来它作为奇物与sigmoid并立。它的拐角也能被松弛。函数

softplus(𝑥) = ln(1 + 𝑒𝑥 ),

called softplus, is close to 0 far to the left, where it is close to 𝑒 𝑥 , and close to 𝑥 far to the right, since ln(1 + 𝑒𝑥 ) = 𝑥 + ln(1 + 𝑒−𝑥) and the second term vanishes. At 0 it is

称为softplus，在远处左侧接近0，那里它接近𝑒 𝑥，在远处右侧接近𝑥，因为ln(1 + 𝑒𝑥 ) = 𝑥 + ln(1 + 𝑒−𝑥)且第二项消失。在0处它是

80


<!-- Page 89 -->
![page 89](images/image-082.png)
![page 89](images/image-083.png)
![page 89](images/image-084.png)

bend

𝑥1 , 𝑥2 ℎ1 , ℎ2 figure 12.6. The square folded onto two axes, its crease (dashed) onto the origin. The silent vertices land together, the firing ones at the far ends, and ℎ1 + ℎ2 = 1 2 splits them: in the square, two lines.

图12.6. 正方形折到两条轴上，其折痕（虚线）落到原点。沉默的顶点落在一起，发放的落在远端，而ℎ1 + ℎ2 = 1 2 把它们分开：在正方形中是两条直线。

ln 2 = 0.693, a little above the corner it replaces; at 3 it is 3.049 and at −3 it is 0.049. The two share an identity as well: ReLU(𝑥) − ReLU(−𝑥) = 𝑥, and by the law of logarithms ln(1 + 𝑒𝑥 ) − ln(1 + 𝑒−𝑥) = ln 𝑒 𝑥 = 𝑥. The sigmoid is the step relaxed, the hyperbolic tangent is the sign relaxed, and softplus is ReLU relaxed.

ln 2 = 0.693，略高于它所替代的拐角；在3处是3.049，在−3处是0.049。二者还共享一个恒等式：ReLU(𝑥) − ReLU(−𝑥) = 𝑥，而对数律给出ln(1 + 𝑒𝑥 ) − ln(1 + 𝑒−𝑥) = ln 𝑒 𝑥 = 𝑥。sigmoid是松弛后的阶跃，双曲正切是松弛后的符号，softplus是松弛后的ReLU。

or igam i
折纸

𝑥1

𝑥2 ℎ1

ℎ2 1 −1

−1 1 1

1

− 1 2

figure 12.7. XOR from two ReLU neurons. Two ReLU neurons also compute XOR, and they show what a middle layer does to the whole square, not only to its vertices. On the four vertices of the square, XOR is the distance between the two in puts, |𝑥1 − 𝑥2 |, which is 0 where they agree and 1 where they differ. Distance is a sum of two ReLUs, since |𝑡| = ReLU(𝑡) + ReLU(−𝑡). So two ReLU neurons suffice, one with pre-activation 𝑥1 − 𝑥2 and the other with pre-activation 𝑥2 −𝑥1 , and an output neuron that adds their outputs and fires when the sum exceeds 1 2 . Write the two outputs of the ReLU neurons as ℎ1 = ReLU(𝑥1 − 𝑥2 ) and ℎ2 = ReLU(𝑥2 − 𝑥1 ). Both pre-activations are zero on the diagonal 𝑥1 = 𝑥2 ; ℎ1 is positive only below it and ℎ2 only above it, so at most one of them is nonzero at any point. The pair (ℎ1 , ℎ2 ) is a point of a plane of its own, and the whole square lands in that plane on two segments joined at one end: the half below the diagonal is pressed flat onto the ℎ1 axis, the half above onto the ℎ2 axis, and the diagonal itself onto the origin, where the two segments meet. The silent vertices, (0, 0) and (1, 1), both lie on the diagonal and land together at the origin, while the firing vertices land at the far ends, (1, 0) and (0, 1). Four points that no line could split have become three, and the line ℎ1 + ℎ2 = 1 2 splits them. The two ReLU neurons did not draw a curve through the square: they creased it along the diagonal and flattened each half, so that a straight line could finish the job. Carried back to the square, the one line becomes two: the network fires where |𝑥1 − 𝑥2 | > 1 2 , on the far side of either of two parallel lines, a region no single neuron can draw. The output reads only the sum ℎ1 + ℎ2 = |𝑥1 − 𝑥2 |, which does not change when 𝑥1 and 𝑥2 trade

图12.7. 由两个ReLU神经元得到的异或。两个ReLU神经元也能计算异或，它们展示了中间层对整个正方形（不只是对其顶点）做了什么。在正方形的四个顶点上，异或是两个输入之间的距离|𝑥1 − 𝑥2 |，一致处为0，不同处为1。距离是两个ReLU之和，因为|𝑡| = ReLU(𝑡) + ReLU(−𝑡)。所以两个ReLU神经元就够了，一个预激活为𝑥1 − 𝑥2，另一个为𝑥2 −𝑥1，再加一个输出神经元把它们的输出相加，和超过1 2 时发放。把两个ReLU神经元的输出写成ℎ1 = ReLU(𝑥1 − 𝑥2 )和ℎ2 = ReLU(𝑥2 − 𝑥1 )。两个预激活在对角线𝑥1 = 𝑥2上都为0；ℎ1只在其下方为正，ℎ2只在其上方为正，所以任一点处至多一个非零。对(ℎ1 , ℎ2)是它自己那个平面上的一点，整个正方形落到该平面上两段在一端相接的线段：对角线下方那半压平到ℎ1轴上，上方那半压到ℎ2轴上，对角线本身落到原点，两段在那里相接。沉默的顶点(0, 0)和(1, 1)都在对角线上，落在一起于原点，而发放的顶点落在远端(1, 0)和(0, 1)。没有直线能分开的四点变成了三点，而直线ℎ1 + ℎ2 = 1 2 把它们分开。两个ReLU神经元并没有在正方形里画一条曲线：它们沿对角线把它折出褶痕并把每半压平，好让一条直线完成工作。带回正方形时，那一条线变成两条：网络在|𝑥1 − 𝑥2 | > 1 2 处发放，即在两条平行线任一条的远侧，那是单个神经元画不出的区域。输出只读和ℎ1 + ℎ2 = |𝑥1 − 𝑥2 |，当𝑥1与𝑥2交换时它不变，

81


<!-- Page 90 -->

chapter 12

places, so as far as the output can tell, the square has been folded along its diagonal, its upper half laid onto its lower half. Two ReLU neurons creased the square once, along a single line, and that was all XOR required. A layer of many ReLU neurons creases its input space along many hyperplanes at once, and a layer after it creases the creased result again.

所以就输出所能分辨的而言，正方形已沿其对角线折叠，上半放到了下半之上。两个ReLU神经元沿单独一条线把正方形折了一次，那正是异或所需要的全部。许多ReLU神经元组成的一层沿许多超平面同时给输入空间折出褶痕，其后一层又在先前每段直线上再折出自己的褶痕。

82


<!-- Page 91 -->
![page 91](images/image-085.png)
![page 91](images/image-086.png)

13
