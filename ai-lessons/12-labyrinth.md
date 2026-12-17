# Labyrinth
迷宫

A gate called exclusive or, XOR for short, fires only when its two inputs differ, so that on the vertices of the square it fires at(1, 0)and at(0, 1)and keeps silent at(0, 0) and at (1, 1). The light of a long corridor, with a switch at either end, can be wired this way, so that a flip of either switch changes the light. The rule could hardly be simpler, and no neuron can follow it. Suppose one could, with weights 𝑤1 and 𝑤2 and bias 𝑏. Silent at the two vertices where the inputs agree, its tally there is at most 0:

一种叫做异或的门，简称XOR，只有当它的两个输入不同时才发放，因此在正方形的顶点上，它在(1, 0)和(0, 1)处发放，在(0, 0)和(1, 1)处保持沉默。一条长廊的灯，两端各有一个开关，可以这样接线，使任一开关的翻转都改变灯的状态。这条规则再简单不过，却没有哪个神经元能遵循它。假设有的话，其权重为𝑤1和𝑤2，偏置为𝑏。在两个输入一致的顶点处沉默，说明那里的总计至多为0：

𝑏 ≤ 0, 𝑤1 + 𝑤2 + 𝑏 ≤ 0.

Firing at the two vertices where they differ, its tally there is positive:

在两个输入不同的顶点处发放，说明那里的总计为正：

𝑤1 + 𝑏 > 0, 𝑤2 + 𝑏 > 0.

The first pair, added, gives 𝑤1 + 𝑤2 + 2𝑏 ≤ 0, and the second gives 𝑤1 + 𝑤2 + 2𝑏 > 0. The same number cannot be both, and no such neuron exists.

第一对相加给出𝑤1 + 𝑤2 + 2𝑏 ≤ 0，第二对给出𝑤1 + 𝑤2 + 2𝑏 > 0。同一个数不可能既如此又如彼，所以这样的神经元不存在。

(0, 0) (1, 1)

(1, 0) (0, 1)

( 1 2 , 1 2 )

figure 11.1. The vertices where XOR fires (marked) and where it is silent share an average. The two sums have a picture, for each is twice the tally at the center of the square, since the average of (1, 0)and (0, 1) is ( 1 2 , 1 2 ), and so is the average of (0, 0) and (1, 1). The tally of an average is the average of the tallies, because the tally is a dot product plus a constant. If the neuron fired at both marked vertices, its tally at their average would be positive; if it stayed silent at both of the other vertices, its tally at their average would be at most zero; it is the same point. Averaging now proves a negative, since two points on one side of a line have their average on that side too. No hyperplane separates two crowds that share an average, and so every line leaves at least one of the four vertices on the wrong side, a quarter of the world at the least, and since no setting of the weights puts all four right, no amount of correction can find one.

图11.1. 异或发放的顶点（有记号）与沉默的顶点共享一个平均值。这两个和有它们的图像，因为每一个都是正方形中心处总计的两倍：由于(1, 0)和(0, 1)的平均值是( 1 2 , 1 2 )，(0, 0)和(1, 1)的平均值也是它。平均值的总计就是总计的平均值，因为总计是点积加一个常数。如果神经元在两个有记号的顶点处发放，它在它们平均值处的总计就为正；如果它在另两个顶点处都沉默，它在它们平均值处的总计就至多为零；而那是同一个点。取平均现在证明了一个否定命题，因为直线同一侧的两点，其平均值也在那一侧。没有超平面能分开共享一个平均值的两群点，因此每条直线都至少把四个顶点中的一个留在错误的一侧，至少是世界四分之一；既然没有任何权重设置能把四个全放对，再多的校正也找不到这样的设置。

71 viii · 169


<!-- Page 80 -->
![page 80](images/image-072.png)

chapter 11

comm ittee
委员会

None of this says that networks cannot compute XOR, for they can, and easily. XOR is or, and not and, firing when at least one input is on and not both, so that one neuron computes OR, another AND, and a third, reading those two, fires when the first fires and the second does not, a network McCulloch and Pitts could have drawn in a minute. The middle neurons see the four vertices of the square as only three situations, nothing on, one on, both on, and those three a single line can separate.

这一切并不是说网络不能计算异或，它们能，而且很容易。异或是“或”而非“与”：当至少一个输入接通而非两者都接通时发放，于是一个神经元计算或，另一个计算与，第三个读取前两者，在第一个发放而第二个不发放时发放——这是麦卡洛克和皮茨一分钟就能画出的网络。中间的神经元把正方形的四个顶点只看成三种情形：全无、一个接通、两个都接通，而一条直线就能把这三种分开。

𝑥1

𝑥2 −0.5

−1.5 −0.5 or

and 1 1

1 1 1

−1

figure 11.2. Three threshold neurons computing XOR: biases in the circles, weights on the arrows. So networks with neurons in the middle can do what one neuron cannot, and that was known from the start; the wall was elsewhere. Rosen blatt’s rule corrects a neuron by comparing what it said with what it should have said, and the exam ples supply what the network as a whole should have said, which is to say what the output neuron should have said, and nothing about the neurons in the middle. Suppose the three neurons begin with weights set at random, and the network fires at (1, 1) when it should not. Which neuron was wrong? The output, for trusting its inputs? The neuron in the middle that fired, or the one that did not? And in which direction should each be turned? The example does not say, and no one tells a neuron in the middle what it should have said, so the rule of correction has nothing to correct it toward. Rosenblatt’s way around the difficulty shows in the Mark I, whose intermediate units were wired at random and never trained, and only the last connections learned, in the hope that random units would divide the retina finely enough for a single vote to finish the job.

图11.2. 三个阈值神经元计算异或：圆圈内是偏置，箭头上标权重。所以有中间层的网络能做单个神经元做不到的事，这一点从一开始就已知；墙在别处。罗森布拉特的规则通过把一个神经元所说与它本应所说相比较来校正它，而例子提供的是整个网络本应所说，也就是输出神经元本应所说，对中间层的神经元一字未提。假设三个神经元以随机权重开始，网络在(1, 1)处发放而它本不该发放。哪个神经元错了？是相信输入的那个输出？是中间那个发放了的神经元，还是那个没发放的？每一个该朝哪个方向转？例子没有说，也没人告诉中间神经元它本应说什么，因此校正规则无从校正它。罗森布拉特绕过这个难点的办法显示在Mark I中：它的中间单元随机接线且从不训练，只有最后的连接学习，寄望随机单元把视网膜分割得足够细，好让单独一票完成工作。

small w indows
小窗口

That one neuron cannot compute XOR, and that three can, were no secrets: anyone who drew the square could see both. What changed in 1969 was that two men at the Massachusetts Institute of Technology, both trained as mathematicians, showed XOR to be the least of a large family of tasks that machines like the Mark I can master only if their units see ever more of the grid as the grid grows. Marvin Minsky knew learning machines from the inside. In the summer of 1951, as a graduate student in mathematics, he and Dean Edmonds had built one of the first, a network of forty artificial neurons whose weights were potentiometers cranked by a chain whenever the network was rewarded, and which learned its way through a maze. In 1961 he gave the central difficulty of such machines its name, the problem of credit assignment: when a long chain of decisions ends in success or failure, how much of the credit or the blame belongs to each link? By then his own answer lay elsewhere. In 1959

一个神经元不能计算异或、三个能，这都不是秘密：凡是画出正方形的人都能看出两者。1969年发生变化的是，麻省理工学院两个都受过数学训练的人指出，异或只是一大族任务中最简单的一个，像Mark I这样的机器要想掌握这些任务，中间单元看到的网格必须随网格增大而越来越多。马文·明斯基从内部了解学习机器。1951年夏，作为数学研究生，他和迪安·埃德蒙兹造出了最早的学习机器之一：一个有四十个人造神经元的网络，权重是由链条带动的电位器，每当网络受到奖励便转动，它靠学习穿过一座迷宫。1961年他给这类机器的核心困难起了名字：信用分配问题——当一长串决定以成功或失败告终时，功劳或过失有多少属于每一环？那时他自己的答案已在别处。1959年

72


<!-- Page 81 -->
![page 81](images/image-073.png)
![page 81](images/image-074.png)

labyr inth

he and John McCarthy had founded the artificial intelligence project at MIT, and the work there mostly answered the question of how a machine should be built to think the other way: write the rules into it. Intelligence, on that view, was the manipulation of symbols by explicit procedures, programs that prove theorems and search through moves and plans, and a network adjusting its numbers from examples was a detour. Minsky and Rosenblatt had both gone to the Bronx High School of Science, and by the 1960s they stood for opposite answers.

他和约翰·麦卡锡在麻省理工学院创立了人工智能项目，那里的工作大多回答的是这样一台机器应如何构造才能反向思考的问题：把规则写进它里面。在这种观点下，智能就是用显式程序操纵符号，即证明定理、搜索走法和计划的程序，而一个靠例子调整数字的网络则是一条弯路。明斯基和罗森布拉特都上过布朗克斯科学高中，到1960年代，他们代表着相反的答案。

figure 11.3. A machine of order three: fixed units, each reading at most three pixels (grey) by any rule. Only the output neuron learns. Minsky’s collaborator, Seymour Papert, had taken two doctorates in mathematics before he came to MIT from Jean Piaget’s institute in Geneva, where the thinking of children was studied. Their book, Per ceptrons: An Introductionto Computational Geometry, treated Rosenblatt’s machine as a piece of mathemat ics, admired its learning theorem, and asked exactly what it could and could not compute. The machines they studied were of the Mark I’s kind: a grid of pixels, each 0 or 1, is read by a layer of intermediate units, each looking at some of the pixels and answering yes or no by any rule whatever, and never learning, while one output neuron takes a weighted vote of their answers, with a bias, fires when the tally is positive, and alone learns, by the rule of correction. The order of such a machine is the largest number of pixels that any one of its units looks at. A machine of small order sees the grid only through small windows, a few pixels to each, and the pixels of a window need not lie side by side, any more than the photocells wired at random to one of the Mark I’s units did.

图11.3. 一台三阶机器：固定的单元，每个至多读取三个像素（灰色）。只有输出神经元学习。明斯基的合作者西摩尔·帕珀特在从日内瓦让·皮亚杰研究所（研究儿童思维的地方）来到麻省理工学院之前，已取得两个数学博士学位。他们的著作《感知机：计算几何导论》把罗森布拉特的机器当作一件数学对象来对待，赞赏它的学习定理，并精确追问它能计算什么、不能计算什么。他们研究的机器属于Mark I那一类：一个由像素（各为0或1）组成的网格，被一层中间单元读取，每个单元看某些像素，用任意规则回答是或否，且不学习，而一个输出神经元对它们的答案作加权投票，带一个偏置，总计为正时发放，并且独自按校正规则学习。这种机器的阶，是它任一单元所看像素数中的最大者。低阶的机器只透过小窗口看网格，每个窗口几个像素，而且一个窗口里的像素不必相邻，正如随机接到Mark I某个单元上的光电池不必相邻一样。

odds
奇偶

Whether the number of inked pixels on the grid is odd is the question of parity, and XOR is parity on a grid of two pixels. Minsky and Papert proved that on a grid of 𝑛 pixels no machine of order less than 𝑛 computes parity: some unit must look at every pixel at once. The proof needs Pascal’s triangle and the fact that a polynomial has no more roots than its degree, and it goes in four steps.

网格上有着墨像素的数目是奇数还是偶数，这是奇偶性问题，而异或就是两个像素网格上的奇偶性。明斯基和帕珀特证明，在𝑛个像素的网格上，阶小于𝑛的机器都无法计算奇偶性：必有某个单元要同时看每个像素。证明需要帕斯卡三角形以及“多项式的根不超过其次数”这一事实，分四步进行。

Every unit is a polynomial. Write 𝑥1 , 𝑥2 , … , 𝑥𝑛 for the pixels. A unit that says yes exactly when pixel 1 is inked and pixel 2 is blank computes 𝑥1 (1 − 𝑥2 ) = 𝑥1 − 𝑥1 𝑥2 , which is 1 on the inputs it accepts and 0 on all others. Any rule about 𝑘 pixels, however elaborate, is a sum of such products, one for each pattern of those pixels that it accepts, and multiplied out it becomes a sum of terms, each a number times a product of at most 𝑘 different pixels. The output’s tally, a weighted sum of the units’ answers plus a bias, is then a polynomial in the pixels of the same kind: a number, plus numbers times single pixels, plus numbers times products of two pixels, and so on up to products of 𝑘. Shuffle. Parity does not care which pixels are inked, only how many. Shuffle the pixels

每个单元都是一个多项式。把像素写作𝑥1 , 𝑥2 , … , 𝑥𝑛。一个恰在像素1有着墨而像素2空白时说“是”的单元，计算的是𝑥1 (1 − 𝑥2 ) = 𝑥1 − 𝑥1 𝑥2 ，在它接受的输入上为1，其他输入上为0。任何关于𝑘个像素的规则，无论多复杂，都是这种乘积之和，它接受的每种像素模式对应一项，展开后成为若干项之和，每一项是一个数乘以至多𝑘个不同像素的乘积。输出的总计是各单元答案的加权和加一个偏置，于是同样是同类像素上的多项式：一个数，加上数乘单个像素，加上数乘两个像素的乘积，如此直到𝑘个像素的乘积。洗牌。奇偶性不关心哪些像素有着墨，只关心有多少。把像素洗牌

73


<!-- Page 82 -->
![page 82](images/image-075.png)

chapter 11

before they reach the grid and a machine that computes parity still computes it, with a different tally, and with no unit looking at more pixels than before. First lower the bias by a hair, too little to change any decision since the inputs are finitely many, so that the tally is strictly negative wherever the count is even. Now average the tally over every possible shuffle. On an input with an odd count, every shuffled tally is positive, and so is their average; on an input with an even count, every one is negative, and so is their average. The averaged tally still computes parity, and it treats all pixels alike: every single pixel carries the same number in front of it, say 𝑐1 , every product of two pixels the same number 𝑐2 , and so on up to 𝑐𝑘 . Count. Feed the averaged tally an input with 𝑚 inked pixels. The sum of all the single pixels is 𝑚. The sum of all products of two pixels counts the inked pairs, of which there are ( 𝑚 2 ), and the sum of all products of 𝑗 pixels counts the inked sets of 𝑗, of which there

在它们到达网格之前，一台计算奇偶性的机器仍在计算它，只是总计不同，且没有哪个单元比之前看更多像素。先把偏置略降一点，由于输入有限，这不足以改变任何决策，于是凡计数为偶处总计严格为负。现在对所有可能的洗牌取总计的平均值。在计数为奇的输入上，每个洗牌后的总计都为正，其平均值也为正；在计数为偶的输入上，每一个都为负，其平均值也为负。平均后的总计仍计算奇偶性，并且它一视同仁地对待所有像素：每个单像素前带同一个数，设为𝑐1 ，每两个像素的乘积带同一个数𝑐2 ，如此直到𝑐𝑘 。计数。给平均总计馈入一个有𝑚个着墨像素的输入。所有单像素之和为𝑚。所有两像素乘积之和统计着墨的对，共有( 𝑚 2 )；所有𝑗像素乘积之和统计着墨的𝑗元组，共有

are ( 𝑚 𝑗 ). The averaged tally is therefore

（ 𝑚 𝑗 ）个。因此平均后的总计为

𝑃(𝑚) = 𝑐0 + 𝑐1 𝑚 + 𝑐2 ( 𝑚 2 ) + ⋯ + 𝑐𝑘 ( 𝑚 𝑘 ),

and since ( 𝑚 𝑗 ) = 𝑚(𝑚 − 1) ⋯ (𝑚 − 𝑗 + 1)/𝑗! is a polynomial in 𝑚 of degree 𝑗, the whole is

而由于( 𝑚 𝑗 ) = 𝑚(𝑚 − 1) ⋯ (𝑚 − 𝑗 + 1)/𝑗!是𝑚的𝑗次多项式，整体是

a polynomial in 𝑚 of degree at most 𝑘.

𝑚的一个次数至多为𝑘的多项式。

𝑚 0 2 4 1 3 5 +

− figure 11.4. The averaged tally for 𝑛 = 5 alternates in sign, so it crosses zero five times. Signs. As 𝑚 runs through 0, 1, 2, … , 𝑛, the par ity of 𝑚 alternates, and so must the sign of 𝑃(𝑚): negative, then positive, then negative, and so on. Between each count and the next, 𝑃 goes from one side of zero to the other, so it has a root strictly be tween 𝑚 and 𝑚 + 1. That is 𝑛 roots, one in each of 𝑛 separate stretches. The polynomial is not zero everywhere, since 𝑃(1) > 0, and a polynomial with 𝑛 roots has degree at least 𝑛. So 𝑘 ≥ 𝑛. On a picture of a digit, 28 pixels on a side, a perceptron that tells an odd count of inked pixels from an even one must have a unit that looks at all 784 of them. A unit that reads every pixel could compute parity by itself, and then the neuron that learns would have nothing to add.

− 图11.4. 𝑛 = 5时平均后的总计符号交替，因此五次穿过零。符号。当𝑚取遍0, 1, 2, … , 𝑛时，𝑚的奇偶性交替，因此𝑃(𝑚)的符号也必交替：负、正、负，如此下去。在每一个计数与下一个之间，𝑃从零的一侧走到另一侧，因此在𝑚与𝑚 + 1之间严格地有一个根。那就是𝑛个根，在𝑛个互不相交的区间中各一个。该多项式不处处为零，因为𝑃(1) > 0，而有𝑛个根的多项式次数至少为𝑛。所以𝑘 ≥ 𝑛。在一幅数字图像上，边长28个像素，一个能把着墨像素数为奇与为偶区分开的感知机，必有一个单元查看全部784个像素。一个读取每个像素的单元自己就能计算奇偶性，那样待学习的神经元便无事可做了。

in one p iece
连成一体

Parity might be dismissed as a puzzle that nobody needs solved. The second great negative result of Perceptrons concerned a question that matters to anything that looks at pictures: is the figure on the grid all in one piece? This is connectedness. Minsky and Papert proved that the order a perceptron needs to decide it grows without limit as the grid grows. Fix any number of pixels per unit, a hundred or a million, and some grid is too large for a machine of that order to tell figures in one piece from figures in several. The question

奇偶性也许会被当作一个无人需要解决的谜题而打发掉。感知机的第二个重大否定结果，涉及一个对任何看图像的东西都重要的问题：网格上的图形是否连成一片？这就是连通性。明斯基和帕珀特证明，感知机判定它所需的阶随网格增大而无界增长。固定每个单元的像素数，无论是一百还是一百万，总有某个网格大到该阶的机器无法把连成一片的图形与分成几片的图形区分开。这个问题

74


<!-- Page 83 -->
![page 83](images/image-076.png)
![page 83](images/image-077.png)

labyr inth

figure 11.5. One closed curve, and two. A perceptron of bounded order cannot tell such figures apart on a large enough grid.

图11.5. 一条闭合曲线，以及两条。有界阶的感知机在足够大的网格上无法区分这样的图形。

is not whether the answer can be found, since a person can trace the figure and a short program can follow it pixel by pixel, but whether any choice of weights lets a single vote over fixed units give it. The cover of Perceptrons shows two figures side by side, each a spiral meandering inward like a labyrinth, one in a single piece and the other in two. The heart of the matter shows in a plainer figure, a band of two parallel strands closed up on itself, with two switches far apart. A switch left alone lets both strands run straight through. A switch thrown cuts both strands and joins each to the other on either side of the cut. With neither switch thrown the figure is two loops, one inside the other; with one thrown it is a single loop; with both thrown it is two again, an upper and a lower. The figure is in one piece exactly when one switch is thrown, which is XOR, on two switches instead of two inputs.

不在于答案能否找到，因为人可以描摹图形，一段短程序也能逐像素跟随它；而在于是否存在某种权重选择，让对固定单元的一次投票就能给出答案。《感知机》的封面上并排着两幅图形，各自像迷宫一样向内蜿蜒的螺旋，一幅连成一片，另一幅分成两片。问题的核心在一个更朴素的图形中显现：一条由两股平行线首尾相接构成的带，上面有两个相距很远的开关。一个开关不动时，两股线都直通。扳动一个开关会切断两股线，并在切口两侧把每一股接到另一股上。两个开关都不扳时，图形是两个环，一个套在另一个里面；扳一个时是一个环；两个都扳时又是两个，一上一下。图形恰好在扳动一个开关时连成一片，这就是异或，只不过把两个输入换成了两个开关。

figure 11.6. One band, its two switches set four ways, at the vertices of the square. The two with one switch thrown are in one piece. The idea shows most plainly when every unit looks at a small patch of the grid, smaller than the distance between the switches, so that no unit sees both. Counting ends will not help, since a loop has none. A unit that sees neither switch gives the same answer for all four figures, and a unit that sees one an swers according to that switch alone. The tally is then a constant, plus an amount for the first switch, plus an amount for the sec ond, and the four figures are the four ver tices of the square once more: the two in one piece share an average with the two in two pieces, and no such tally can tell them apart. A unit of order two could look at one pixel at each switch, and for units that may look anywhere the argument runs deeper. There is one count about the shape of a figure that a vote of small units can make, a number that topology calls the Euler characteristic. Minsky and Papert showed that a machine of bounded order can answer a question about

图11.6. 一条带，它的两个开关以四种方式设置，位于正方形的四个顶点。扳动一个开关的那两个是连成一片的。当每个单元只看网格的一小块、比两个开关之间的距离还小，从而没有单元能看到两个开关时，这个想法表现得最清楚。数端点无济于事，因为环没有端点。看不到开关的单元对四种图形给出相同答案，看到一个开关的单元只依据那个开关作答。于是总计就是一个常数，加上第一开关对应的一份，再加上第二开关对应的一份，四种图形又成了正方形的四个顶点：连成一片的两个与分成两片的两个共享一个平均值，没有这样的总计能区分它们。二阶单元可以在每个开关处看一个像素，而对可以任意看的单元，论证更深一层。有一种关于图形形状的量，小单元的投票能够计算，那就是拓扑学所谓的欧拉示性数。明斯基和帕珀特证明，有界阶的机器能回答一个关于

75


<!-- Page 84 -->

chapter 11

shape, one whose answer survives any bending or stretching of the figure without tearing, only when the answer depends on that number alone, and on whether there is any figure at all. One loop and two loops have the same Euler characteristic, and no such machine can tell them apart. Here the way around the middle ends: no number of units, whether wired at random or chosen with care, each looking at a few pixels, makes parity separable for the output neuron, nor connectedness, once the grid has grown large enough.

形状的问题——其答案在图形任意弯曲或拉伸而不撕裂的情况下保持不变——仅当答案只取决于那个数以及是否存在图形。一个环和两个环有相同的欧拉示性数，没有这样的机器能区分它们。绕开中间层之路到此终止：无论多少单元，不管随机接线还是精心挑选，每个只看几个像素，都不能使奇偶性对输出神经元变得可分，连通性也一样，只要网格长得足够大。

w inter
寒冬

What of networks in which the middle learns too? Here Perceptrons offered no theorem, only a judgment, and stated it as such:

至于中间层也学习的网络呢？这里《感知机》没有提供定理，只有一个判断，并明言如此：

The perceptron has shown itself worthy of study despite (and even because of!) its severe limitations. … There is no reason to suppose that any of these virtues carry over to the many-layered version. Nevertheless, we consider it to be an important research problem to elucidate (or reject) our intuitive judgment that the extension is sterile.

感知机虽有其严重的局限，却证明值得研究——甚至正因为这些局限！……没有理由假定这些优点中的任何一个能延续到多层版本。尽管如此，我们认为，阐明（或否定）我们关于这种扩展贫瘠的直觉判断，是一个重要的研究问题。

For a network with neurons in the middle there was no practical rule of correction; Rosen blatt’s, which relied on chance, had not caught on, and the judgment was a reasonable one.

对于有中间神经元的网络，没有实用的校正规则；罗森布拉特的规则靠碰运气，没有流行开来，而那个判断是合理的。

𝑦

𝐱

figure 11.7. An example tells the output neuron what it should have said, and the two in the middle nothing. The book was cited far more widely than it was read, and what was remembered of it was less careful than what it said. In memory its theorems and its judgment became a single verdict, that networks were a dead end, and money for research on networks, never large, mostly stopped. How much of this the book caused is still disputed; its au thors held that perceptrons had faded through their own limitations. Within a few years, in any case, money grew scarce for artificial intelligence of every kind, on both sides of the Atlantic, after a decade of claims larger than the re sults, and the cold that followed was later named the AI winter. The name was new; the season was not. Napier’s promptuary and his board of counters had been put away in the seventeenth century, more trouble to a person than they saved, and they lay unused for three hundred years. Rosenblatt did not see the end of it. On his forty-third birthday, in July 1971, he drowned while sailing on the Chesapeake Bay. Later printings of Perceptrons are dedicated to his memory. Nothing in the mathematics had been refuted: a network with neurons in the middle could compute XOR, though no one knew how to teach it well, and for years the middle of almost every network stayed as the Mark I had left it, fixed and untaught.

图11.7. 一个例子告诉输出神经元它本应说什么，而对中间两个什么也没说。这本书被引用的广度远超被阅读的广度，人们记住它的东西不如它所说的严谨。在记忆中，它的定理和它的判断合成了一条判决：网络是一条死路，研究网络的经费——从来就不多——大多停了下来。这本书在其中造成了多大影响仍有争议；其作者坚持认为感知机是因其自身局限而淡出的。无论如何，几年之内，大西洋两岸各种人工智能的经费都变得稀缺，此前十年里宣称的远大于取得的成果，随之而来的寒潮后来被命名为AI寒冬。这名字是新的，季节却不是。纳皮尔的速算匣和计数器棋盘早在17世纪就被收了起来，对人而言麻烦多于省事，它们闲置了三百年。罗森布拉特没有看到结局。1971年7月，在他四十三岁生日那天，他在切萨皮克湾航行时溺水身亡。后来各版《感知机》都献给他的记忆。数学中没有任何东西被驳倒：有中间神经元的网络能计算异或，尽管无人知道如何好好教它，而多年来几乎所有网络的中间层都像Mark I留下的那样，固定而未经训练。

76


<!-- Page 85 -->
![page 85](images/image-078.png)

12
