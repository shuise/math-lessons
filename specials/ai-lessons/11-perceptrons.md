# Perceptrons
感知机

I n July 1958 the United States Navy called a press conference to show off a computer that had taught itself to tell left from right. Frank Rosenblatt, a research psychologist at the Cornell Aeronautical Laboratory in Buffalo, had set an IBM 704, a computer that filled a room and weighed five tons, to imitate a small network of neurons, and fed it punch cards marked on the left or on the right. After fifty trials it could sort them, though no one had written that rule into it: the machine had been shown examples, told when it was wrong, and left to adjust itself. The New York Times ran the story under the headline “New Navy Device Learns by Doing,” and reported that the Navy expected the device to grow into a computer that would “walk, talk, see, write, reproduce itself and be conscious of its existence.” What the 704 imitated was about the simplest machine there is, one that held a vector, scored each card by a dot product with it, and answered left or right as the score fell above or below a threshold. Little of what the Navy expected happened then, but what did happen lasted longer: a rule by which such a machine improves itself from its own mistakes, and, within four years, a proof that the rule succeeds whenever success is possible, both made of dot products. Given the oldest question in this book, the rule that splits a scrawled four from a scrawled nine, so easily seen and so hard to say, such a machine finds a rule of its own.

1958年7月，美国海军召开新闻发布会，展示一台学会了区分左右的计算机。弗兰克·罗森布拉特是布法罗康奈尔航空实验室的研究心理学家，他让一台IBM 704——一台占满整个房间、重达五吨的计算机——模仿一个小型神经元网络，并喂给它标有左侧或右侧的穿孔卡片。试验五十次后它就能把它们分类，尽管没有人把那条规则写进它里面：这台机器被给过一些例子，被告知何时出错，然后被留下来自行调整。《纽约时报》以“新海军装置通过实践学习”为标题报道此事，并称海军预期该装置将成长为一台能“行走、说话、看见、书写、自我繁殖并意识到自身存在”的计算机。704所模仿的东西差不多是最简单的机器：它持有一个向量，用与它的点积给每张卡片打分，并依分数高于或低于阈值而回答左或右。海军当时预期的情形几乎都没有发生，但确实发生的事持续得更久：一条让这种机器从自身错误中改进的规则，以及四年之内的一项证明——只要成功是可能的，这条规则就会成功，两者都由点积构成。面对本书最古老的问题，即那条把潦草的4与潦草的9分开、看起来那么容易却那么难言说的规则，这样一台机器找到了属于它自己的规则。

gatekeepers
守门人

The neuron of the machines began as a cartoon of the neuron of the brain. In 1943 the neurophysiologist Warren McCulloch and the logician Walter Pitts reduced a nerve cell to arithmetic. Their neuron receives inputs that are each 0 or 1, multiplies each input by a weight, adds the results, and fires, putting out 1, when the total exceeds a threshold, and otherwise puts out 0. Take a neuron with two inputs, give each input the weight 1, and set the threshold at 1.5. The total is then simply the number of inputs equal to 1, and it exceeds 1.5 only when both inputs are 1, which makes the neuron an AND gate. Lower the threshold to 0.5 and it fires when either input is 1, an OR gate. A neuron with a single input, weight −1 and threshold −0.5 fires exactly when that input is 0, which is

机器中的神经元最初是大脑神经元的一幅漫画。1943年，神经生理学家沃伦·麦卡洛克和逻辑学家沃尔特·皮茨把一个神经细胞化简为算术。他们的神经元接收各自为0或1的输入，把每个输入乘以一个权重，把结果相加，当总和超过阈值时便发放，输出1，否则输出0。取一个有两个输入的神经元，给每个输入赋予权重1，阈值设为1.5。总和于是就等于等于1的输入个数，只有当两个输入都是1时才超过1.5，这使该神经元成为一个与门。把阈值降到0.5，只要任一输入为1它就发放，即或门。一个单输入、权重为−1、阈值为−0.5的神经元恰好在该输入为0时发放，这就是

63 viii · 159


<!-- Page 72 -->
![page 72](images/image-064.png)
![page 72](images/image-065.png)
![page 72](images/image-066.png)
![page 72](images/image-067.png)

chapter 10

NOT. From these three every function that takes in zeros and ones and gives back a zero or a one can be built, and so networks of such neurons, as McCulloch and Pitts showed, can compute every function of that kind. In those networks the weights and thresholds were set by whoever drew the network; fifteen years later Rosenblatt asked how a network might set them for itself.

非门。由这三种门可以构造出任何接受0和1并返回一个0或1的函数，因此如麦卡洛克和皮茨所展示的，这类神经元的网络可以计算任何这种函数。在那些网络中，权重和阈值由画网络的人设定；十五年后罗森布拉特问，网络如何能为自己设定它们。

and or figure 10.1. The four inputs of a gate as the vertices of a square. Marked vertices fire. The two inputs of a gate make a vector 𝐱 = (𝑥1 , 𝑥2 ) T , and its four possible values are the four vertices of the unit square, (0, 0), (1, 0), (0, 1) and (1, 1). The AND neuron fires when 𝑥1 +𝑥2 > 1.5. The line 𝑥1 +𝑥2 = 1.5 crosses the square diag onally, with the vertex (1, 1) alone on its far side, and the neuron fires on that side and not on the other. The OR neuron’s line, 𝑥1 + 𝑥2 = 0.5, cuts off the vertex (0, 0) instead, and the neuron fires everywhere except there. A neuron with two inputs is a line drawn across the square, and what it computes is the side of the line on which its input lies.

与 或 图10.1. 一个门的四个输入作为正方形的顶点。做了记号的顶点发放。一个门的两个输入构成一个向量𝐱 = (𝑥1 , 𝑥2 ) T，其四个可能取值就是单位正方形的四个顶点：(0, 0)、(1, 0)、(0, 1)和(1, 1)。与神经元在𝑥1 +𝑥2 > 1.5时发放。直线𝑥1 +𝑥2 = 1.5斜穿正方形，只有顶点(1, 1)在它远侧，神经元在该侧发放而在另一侧不发放。或神经元的直线𝑥1 + 𝑥2 = 0.5则切掉顶点(0, 0)，神经元除该处外处处发放。一个双输入神经元就是画在正方形上的一条直线，它计算的是其输入落在直线的哪一侧。

the tally
总计

𝑤1

𝑤𝑛 𝐱 𝑏 𝐰 ⋅ 𝐱 + 𝑏

figure 10.2. A neuron fires when its tally 𝐰 ⋅ 𝐱 + 𝑏 is positive. A neuron with 𝑛 inputs holds a vector of weights 𝐰 in ℝ 𝑛 and a number 𝑏, its bias, which is the threshold with its sign changed. Shown an input 𝐱, it computes its tally,

图10.2. 当神经元的总计𝐰 ⋅ 𝐱 + 𝑏为正时它发放。一个有𝑛个输入的神经元在ℝ 𝑛中持有一个权重向量𝐰和一个数𝑏，即它的偏置，也就是改了符号的阈值。给定一个输入𝐱，它计算自己的总计，

𝐰 ⋅ 𝐱 + 𝑏

and fires when the tally is positive. The dot product mea sures how closely the input matches the pattern stored in the weights, and the bias says how close a match must be before the neuron fires. The AND gate has 𝐰 = (1, 1)T and 𝑏 = −1.5.

并在总计为正时发放。点积度量输入与权重中储存的模式有多匹配，偏置则说明在神经元发放之前匹配必须有多近。与门有𝐰 = (1, 1)T和𝑏 = −1.5。

𝐰

𝟎 𝐰 ⋅ 𝐱 + 𝑏 = 0

+

−

figure 10.3. The hyperplane where the tally is zero, at right angles to 𝐰. The tally is positive on the shaded side. With 𝑏 = 0, the tally 𝐰 ⋅ 𝐱 is zero exactly when 𝐱 is at right angles to 𝐰, and those vectors make up a line through the origin in the plane, a flat plane through the origin in ℝ 3 , and in ℝ 𝑛 a flat space of 𝑛 − 1 dimensions. Such a set is called a hyperplane, flat and one dimension short of the space it lives in, and it divides that space in two. On the side to which 𝐰 points the tally is positive, and on the other side it is negative, since moving an input along 𝐰 raises the tally and moving it against 𝐰 lowers it. A bias slides the hyperplane without turning it. The tally 𝐰 ⋅ 𝐱 + 𝑏 is zero where 𝐰 ⋅ 𝐱 = −𝑏, and one point of that set is 𝐩 = −(𝑏/‖𝐰‖2 ) 𝐰, a multiple of

图10.3. 总计为零的超平面，与𝐰成直角。总计在阴影一侧为正。当𝑏 = 0时，总计𝐰 ⋅ 𝐱恰好在𝐱与𝐰成直角时为零，这些向量在平面中构成一条过原点的直线，在ℝ 3中是一个过原点的平面，在ℝ 𝑛中是一个𝑛 − 1维的平坦空间。这样的集合称为超平面，平坦且比它所在的空间少一维，它把该空间分为两半。在𝐰所指的一侧总计为正，在另一侧为负，因为沿𝐰移动输入会提高总计，逆𝐰移动则降低它。偏置平移超平面而不转动它。总计𝐰 ⋅ 𝐱 + 𝑏在𝐰 ⋅ 𝐱 = −𝑏处为零，该集合的一点为𝐩 = −(𝑏/‖𝐰‖2 ) 𝐰，是

64


<!-- Page 73 -->

perceptrons

average four average nine four minus nine after one pass

figure 10.4. The average four, the average nine, and their difference, darker than the grey of zero where fours carry more ink. Last, the weights after one pass of the rule of correction.

图10.4. 平均的4、平均的9及其差，在4的墨迹更多的地方比零的灰色更暗。最后是校正规则一遍之后权重。

𝐰 at distance |𝑏|/‖𝐰‖ from the origin. Any other point 𝐪 of the set has 𝐰 ⋅ (𝐪 − 𝐩) = −𝑏 − (−𝑏) = 0, so the arrow from 𝐩 to 𝐪 is at right angles to 𝐰, and therefore to 𝐩. By the theorem of Pythagoras, which holds for perpendicular vectors in every dimension, ‖𝐪‖2 = ‖𝐩‖2 + ‖𝐪 − 𝐩‖2 . Every other point of the set lies farther from the origin than 𝐩 does, and the set is the hyperplane through the origin perpendicular to 𝐰, carried a distance |𝑏|/‖𝐰‖ along 𝐰 or against it. Scaling 𝐰 and 𝑏 by the same positive number changes the tally everywhere and changes no decision anywhere, so that a neuron is a direction and an offset and nothing else: it draws a hyperplane and takes a side.

𝐰的一个倍数，距原点|𝑏|/‖𝐰‖。该集合中任另一点𝐪满足𝐰 ⋅ (𝐪 − 𝐩) = −𝑏 − (−𝑏) = 0，所以从𝐩指向𝐪的箭头与𝐰成直角，因而也与𝐩成直角。由毕达哥拉斯定理——它对每个维度中的垂直向量都成立——‖𝐪‖2 = ‖𝐩‖2 + ‖𝐪 − 𝐩‖2 。集合中每个其他点都比𝐩离原点更远，该集合就是过原点且垂直于𝐰的超平面，沿𝐰或逆𝐰平移了距离|𝑏|/‖𝐰‖。把𝐰和𝑏同乘一个正数会处处改变总计却不改变任何决策，因此一个神经元就是一个方向和一个偏移，别无他物：它画出一条超平面并选取一侧。

fours & n ines
四与九

The fours and nines come from a standard collection of handwritten digits, which sets aside 60,000 for learning, among them 5,842 fours and 5,949 nines, each a vector of 784 grey levels running from 0 for white to 1 for black. Averaged, the fours give a blurred four and the nines a blurred nine, written 𝐦4 and 𝐦9 , and the cosine similarity of these two averages is 0.93, an angle of 22 degrees, since a four and a nine share most of their ink and differ chiefly near the top, where a nine closes its loop and a four leaves a gap. The averages already make a machine, one that calls a new digit 𝐱 a four if it lies nearer to 𝐦4 than to 𝐦9 , that is, if ‖𝐱 − 𝐦4 ‖ 2 < ‖𝐱 − 𝐦9 ‖ 2 . Expanded by the rules of the dot product, both sides carry the term ‖𝐱‖2 , which cancels, and what remains rearranges to (𝐦4 − 𝐦9 ) ⋅ 𝐱 − 1 2 (‖𝐦4 ‖ 2 − ‖𝐦9 ‖ 2 ) > 0.

这些4和9来自一个标准的手写数字数据集，它留出60,000个用于学习，其中有5,842个4和5,949个9，每一个都是从0（白）到1（黑）的784个灰度组成的向量。平均之后，4给出一个模糊的4，9给出一个模糊的9，记作𝐦4和𝐦9，这两个平均值的余弦相似度为0.93，夹角22度，因为4和9共享大部分墨迹，主要在顶部不同：9在那里合上它的圈，而4留下一个缺口。这两个平均值本身就已经构成一台机器，它把新数字𝐱称为4，只要它离𝐦4比离𝐦9更近，即‖𝐱 − 𝐦4 ‖ 2 < ‖𝐱 − 𝐦9 ‖ 2 。按点积的法则展开，两边都带有项‖𝐱‖2，它抵消掉，剩下的重排为(𝐦4 − 𝐦9 ) ⋅ 𝐱 − 1 2 (‖𝐦4 ‖ 2 − ‖𝐦9 ‖ 2 ) > 0。

This is a tally, whose weights are 𝐰 = 𝐦4 − 𝐦9 , the difference of the two averages, and whose bias is 𝑏 = −1 2 (‖𝐦4 ‖ 2 − ‖𝐦9 ‖ 2 ). The hyperplane it draws is perpendicular to the segment from 𝐦9 to 𝐦4 and passes through the midpoint of that segment, so that every digit is judged by the side of this perpendicular bisector on which it falls. The weights are a picture: laid out on the 28 × 28 grid they form the third image of the figure, and ink on the darker pixels pushes a digit’s tally toward four, while ink on the lighter pixels pushes it toward nine. The machine is tested on digits it has never seen, and the collection holds back 10,000 more for exactly this purpose, among them 982 fours and 1,009 nines. The rule of the two averages misjudges 239 of these 1,991, twelve in every hundred. For a rule found by

这是一个总计，其权重为𝐰 = 𝐦4 − 𝐦9，即两个平均值之差，偏置为𝑏 = −1 2 (‖𝐦4 ‖ 2 − ‖𝐦9 ‖ 2 )。它画出的超平面垂直于从𝐦9到𝐦4的线段，并通过该线段的中点，于是每个数字都依据它落在这条垂直平分线的哪一侧来判断。权重是一幅图：铺在28 × 28网格上，它们形成图中的第三幅图像，较暗像素上的墨迹把数字的总计推向4，较亮像素上的墨迹则推向9。这台机器在未见过的数字上测试，数据集另外留出10,000个正为此用，其中有982个4和1,009个9。两个平均值的规则在这1,991个中误判239个，每一百个中十二个。对于一条靠

65


<!-- Page 74 -->
![page 74](images/image-068.png)
![page 74](images/image-069.png)

chapter 10

adding and dividing that is respectable, and it is also the best this rule will ever do, since nothing in it can improve. It knows where each crowd of digits is centered and nothing about the shape of either crowd.

加减乘除找到的规则，这算不错，而且这也是该规则所能达到的最好结果，因为它里面没有任何东西可以改进。它知道每一群数字的中心在哪里，却对任一群的形状一无所知。

tr ial & error
试错

⋅ + = ⋅ 𝑏 1 𝐰 𝐱 𝑏 𝐰 𝐱

figure 10.5. The bias folded in: an extra 1 in the input, 𝑏 in the weights. Rosenblatt’s machine learns by correcting itself, and its rule is cleanest with the bias folded into the weights: every input is given one extra entry, always equal to 1, and the weights are given 𝑏 as their extra entry. The tally becomes the single dot product 𝐰 ⋅ 𝐱, and the hy perplane passes through the origin of a space with one more dimension. The right answer for each example is recorded as a number 𝑦, with 𝑦 = 1 for a four and 𝑦 = −1 for a nine. The machine is right when its tally has the sign of 𝑦, and so it has made a mistake exactly when

图10.5. 偏置被折进权重：输入中多出一个恒为1的项，权重中多出𝑏。罗森布拉特的机器靠自我校正来学习，而把偏置折进权重时它的规则最简洁：每个输入多加一项，始终等于1，权重则增加𝑏作为额外的一项。总计于是变成单一的点积𝐰 ⋅ 𝐱，超平面通过维数多一维的空间的原点。每个例子的正确答案记为一个数𝑦，4对应𝑦 = 1，9对应𝑦 = −1。当机器的总计与𝑦同号时它就是对的，因此恰好在下面情形中它犯了错：

𝑦 (𝐰 ⋅ 𝐱) ≤ 0,

where a tally of 0, which takes no side, counts as a mistake.

其中总计为0（不选取任何一侧）也算作错误。

𝐰 𝐱 𝐰 + 𝐱

figure 10.6. One correction. 𝐱 should score positive, and adding it to 𝐰 turns the line toward it. Show the machine the examples one at a time. When it is right, change nothing. When it is wrong, add the example to the weights if it should have said four, and subtract it if it should have said nine:

图10.6. 一次校正。𝐱应当得正分，把它加到𝐰上就把直线转向它。把例子一个个展示给机器。对的时候什么都不改。错的时候，若它本应说4就把该例子加到权重上，若本应说9就减去它：

𝐰 ← 𝐰 + 𝑦 𝐱

After the correction, the tally of the same example, mul tiplied by its 𝑦, is

校正之后，同一个例子的总计乘以它的𝑦，为

𝑦 (𝐰 + 𝑦 𝐱) ⋅ 𝐱 = 𝑦 (𝐰 ⋅ 𝐱) + ‖𝐱‖2 ,

since 𝑦 2 = 1. The tally has moved toward the right sign by ‖𝐱‖2 , which is at least 1 because of the extra entry. One correction need not repair the mistake, and it may disturb examples that were already right, but it always turns the hyperplane toward the example misjudged. Started from weights of zero and shown each of the 11,791 training fours and nines once, in random order, the machine makes about eight hundred mistakes along the way, one for every fifteen digits or so. Tested on the 1,991 digits it has never seen, it misjudges four or five in every hundred, fewer than half the mistakes of the two averages, the exact figure depending on the order in which the examples happened to come. Laid out on the grid, as in the last image of Figure 10.4, its weights look like a noisy cousin of the difference of averages, and the loop at the top of the nine is there, found by the corrections and named by no one.

因为𝑦 2 = 1。总计已朝正确的符号移动了‖𝐱‖2，由于那额外的一项，它至少为1。一次校正未必弥补该错误，还可能扰动本来正确的例子，但它总把超平面转向被误判的例子。从零权重开始，把11,791个训练用的4和9各随机展示一次，机器一路会犯约八百次错误，约每十五个数字一次。在从未见过的1,991个数字上测试，它每一百个误判四五个，不到两个平均值规则错误数的一半，确切数字取决于例子出现的顺序。铺在网格上，如图10.4最后一幅，它的权重看起来像两个平均值之差的噪杂亲戚，9顶部的圈也在那里，那是靠校正找到而无人命名的。

66


<!-- Page 75 -->

perceptrons

reformed
改造

Will the corrections ever stop? Each one helps the example that caused it and may hurt others, and the machine could, for all that has been said so far, chase its own tail forever. Several proofs that it does not appeared within four years of the press conference, and the shortest, given by Albert Novikoff in 1962, needs nothing beyond the dot product and the fact that a cosine cannot exceed 1. Suppose the world is kind: some hyperplane through the origin has every four on its positive side and every nine on its negative side, with room to spare. Precisely, suppose there is a unit vector 𝐮 and a number 𝛾 > 0 with

校正会停下来吗？每一次都帮助引发它的那个例子，却可能伤害别的例子；就目前所说的而言，机器完全可能永远追逐自己的尾巴。新闻发布会后四年内出现了几种证明表明它不会，其中最短的是阿尔伯特·诺维科夫1962年给出的，只需点积以及余弦不超过1这一事实。假设世界是友善的：某个过原点的超平面把所有4放在正侧、所有9放在负侧，还有余量。确切地说，假设存在单位向量𝐮和数𝛾 > 0，使得

𝑦 (𝐮 ⋅ 𝐱) ≥ 𝛾 for every example 𝐱,

so that every example clears the hyperplane perpendicular to 𝐮 by a margin of at least 𝛾. Since 𝐮 has length 1, the size of 𝐮 ⋅ 𝐱 is the distance from 𝐱 to that hyperplane, as the argument that measured how far a bias slides a hyperplane shows once 𝐱 stands where the origin stood, and so the margin is a distance. Suppose also that no example is longer than 𝑅, and count the mistakes as they come, starting the weights at 𝟎. Each mistake adds 𝑦 𝐱 to the weights, and so it raises 𝐮 ⋅ 𝐰 by 𝑦 (𝐮 ⋅ 𝐱), which is at least 𝛾. After 𝑘 mistakes, 𝐮 ⋅ 𝐰 ≥ 𝑘𝛾. The length of the weights grows more slowly. Expanding by the rules of the dot product,

于是每个例子都以至少𝛾的间隔越过垂直于𝐮的超平面。由于𝐮长度为1，𝐮 ⋅ 𝐱的大小就是𝐱到该超平面的距离，正如前面度量偏置使超平面平移多远的论证在𝐱站在原点位置时所示，因此这个间隔就是一段距离。再假设没有例子长于𝑅，并从𝟎权重开始，随错误出现而计数。每次错误把𝑦 𝐱加到权重上，因此它把𝐮 ⋅ 𝐰提高𝑦 (𝐮 ⋅ 𝐱)，后者至少为𝛾。𝑘次错误后，𝐮 ⋅ 𝐰 ≥ 𝑘𝛾。权重的长度增长得更慢。按点积法则展开，

‖𝐰 + 𝑦 𝐱‖2 = ‖𝐰‖2 + 2𝑦 (𝐰 ⋅ 𝐱) + ‖𝐱‖2 ,

and at a mistake the middle term is at most 0, which is what being a mistake means, while the last term is at most 𝑅 2 . Each mistake adds at most 𝑅 2 to the squared length, and after 𝑘 mistakes ‖𝐰‖2 ≤ 𝑘𝑅2 . Put the two together in the cosine of the angle between 𝐰 and 𝐮:

而在出错时，中间项至多为0，这正是“出错”的含义，末项至多为𝑅 2 。每次错误至多为平方长度增加𝑅 2 ，𝑘次错误后‖𝐰‖2 ≤ 𝑘𝑅2 。把两者合进𝐰与𝐮夹角的余弦：

𝐮 ⋅ 𝐰 ‖𝐮‖ ‖𝐰‖ ≥ 𝑘𝛾 √𝑘 𝑅 = √𝑘 𝛾 𝑅 .

The left side is a cosine and can never exceed 1, so √𝑘 𝛾/𝑅 ≤ 1, which is to say

左边是一个余弦，永不超过1，所以√𝑘 𝛾/𝑅 ≤ 1，也就是说

𝑘 ≤ ( 𝑅 𝛾 ) 2

The mistakes stop after at most (𝑅/𝛾)2 of them, and once they stop the weights put every four on one side and every nine on the other. A cosine cannot exceed one, and so the mistakes run out.

错误在至多(𝑅/𝛾)2次后停止，一旦停止，权重就把所有4放在一侧、所有9放在另一侧。余弦不能超过一，于是错误终会耗尽。

67


<!-- Page 76 -->
![page 76](images/image-070.png)
![page 76](images/image-071.png)

chapter 10

2 (1, 1, 0) 5 (1, 2, −1) 8 (1, 2, −2) 12 (2, 3, −2) 15 (2, 3, −3) 18 (2, 3, −4)

figure 10.7. The rule on the AND gate, from zero weights, after each count of mistakes. Shaded: positive tally; marked: the vertex that should fire; rings: vertices still misjudged. After 18 mistakes none is left.

图10.7. 与门上的规则，从零权重开始，每次错误计数之后。阴影：总计为正；记号：应当发放的顶点；圈：仍被误判的顶点。18次错误后一个也不剩。

𝑘 18 51 5 10 √𝑘 𝑅

𝑘𝛾

figure 10.8. The proof as a race, on the AND gate: the line 𝑘𝛾 cannot pass the curve √𝑘 𝑅, and they meet at 𝑘 = 51. Dots and rings: the actual run, which stops at 18. The bound is remarkable for what it leaves out. It does not depend on the number of inputs, since the argument never needed a picture, and so 784 pixels are no harder than 2; it does not de pend on the number of examples; and it does not depend on the order in which they are shown. It depends only on how wide the gap is compared with how long the examples are. With every mis take the weights gain on 𝐮 in proportion to the number of mistakes, while their length grows only as its square root, and so the lower bound on the cosine climbs, mistake by mistake, toward a ceil ing it cannot pass. The AND gate makes a small test. With the extra entry, its four inputs are (0, 0, 1)T , (1, 0, 1)T , (0, 1, 1)T and (1, 1, 1)T , the longest of length 𝑅 = √3, and the best separating direction, along (1, 1, −1.5)T , clears them all by 𝛾 ≈ 0.243. The theorem allows at most (𝑅/𝛾)2 = 51 mistakes. Shown the four vertices over and over in order, starting from zero, the rule makes 18 and settles on 𝐰 = (2, 3, −4)T , the line 2𝑥1 + 3𝑥2 = 4. That is a different line from 𝑥1 + 𝑥2 = 1.5, and it does the same job: of the four vertices, only (1, 1) gives 2𝑥1 + 3𝑥2 > 4. The theorem guarantees a separating line, not any particular one, and the line it finds depends on the order of the lessons.

图10.8. 证明如一场赛跑，在与门上：直线𝑘𝛾不能超过曲线√𝑘 𝑅，它们在𝑘 = 51处相遇。点和圈：实际运行，在18处停止。这个界的非凡之处在于它略去了什么。它不依赖输入的数目，因为论证从不需要图形，所以784个像素并不比2个更难；它不依赖例子的数目；也不依赖它们被展示的顺序。它只依赖间隙相对于例子长度有多宽。每犯一次错误，权重对𝐮的领先就按错误数成比例增长，而其长度只按平方根增长，于是余弦的下界随着一次次错误向上攀爬，趋向一个它无法越过的天花板。与门提供一个小检验。加上额外的一项后，它的四个输入是(0, 0, 1)T、(1, 0, 1)T、(0, 1, 1)T和(1, 1, 1)T，最长者长度为𝑅 = √3，最佳分离方向沿(1, 1, −1.5)T，以𝛾 ≈ 0.243的间隔把它们全部越过。定理允许至多(𝑅/𝛾)2 = 51次错误。从零开始，按次序一遍遍展示四个顶点，规则犯18次错误并稳定在𝐰 = (2, 3, −4)T，即直线2𝑥1 + 3𝑥2 = 4。那条直线不同于𝑥1 + 𝑥2 = 1.5，但它做同样的事：四个顶点中只有(1, 1)使2𝑥1 + 3𝑥2 > 4。定理保证的是一条分离直线，而非某条特定的直线，它找到哪条取决于示例呈现的顺序。

clean break
干净的分界

Everything rests on the supposition that a separating hyperplane exists. That is a fact about the examples and not about the machine, and the examples are under no obligation. A world in which some hyperplane puts every example on its correct side is called linearly separable, and the theorem says that the perceptron learns every linearly separable world, in a number of mistakes that the width of the gap controls. The fours and nines are not such a world. Whether a separating hyperplane exists is a question a computer can settle exactly, by a method called linear programming, and for the training digits the answer is no: every hyperplane whatever leaves some fours or some nines on the wrong side. Among nearly twelve thousand of them there are fours

一切都建立在存在一条分离超平面的假设之上。那是关于例子的一个事实，而非关于机器的，而例子并没有义务满足它。若某个超平面把每个例子放在正确的一侧，这样的世界称为线性可分的；定理说感知机学会每个线性可分的世界，所需错误数由间隙的宽度控制。4和9并不是这样的世界。是否存在分离超平面，是计算机可以用称为线性规划的方法精确判定的问题；对训练数字而言答案是否定的：无论哪条超平面，总会留下一些4或一些9在错误的一侧。在近一万两千个数字中，有

68


<!-- Page 77 -->

perceptrons

that close at the top and nines that do not, and a few digits that a person would hesitate over. Shown the training digits again and again, the rule keeps finding mistakes, between 400 and 600 on every pass for as long as it is run, and the hyperplane lurches back and forth with no place to rest. Even so, it lurches among good hyperplanes, and stopped at the end of almost any pass it judges more than nine digits in ten correctly. The theorem’s guarantee is lost, but not the machine’s usefulness.

顶部合拢的4和没有合拢的9，还有少数人也会犹豫的数字。反复展示训练数字，规则不断发现错误，只要运行下去，每一遍都在400到600次之间，超平面来回蹒跚而无处安歇。即便如此，它是在好的超平面之间蹒跚，几乎在任一遍结束时停下，它都能正确判断十分之九以上的数字。定理的保证虽然失去，机器的用处却没有失去。

20 × 20 512 8

figure 10.9. The Mark I. Its 400 photocells are wired at random, for good, to 512 units, which feed 8 outputs through the knobs, the only connections that learn. In 1959 Rosenblatt’s group built the rule into hard ware, and the Mark I Perceptron, now in the Smithso nian, was first shown to the public in June 1960. Its eye was a grid of 20 × 20 photocells. These were wired, at random and through a plugboard, to 512 interme diate units, and those connections were fixed once and never changed. The intermediate units fed eight output units, and the weights of those last connections were potentiometers, the dials that set the volume of a radio, each turned by an electric motor whenever the machine made a mistake. A weight was, literally, a knob, and every weight of every network since has been a knob in the same sense, though no motor turns it. The optimism of 1958 was earned. A machine had learned a rule that no one gave it, a theorem had shown that whenever such a rule exists the machine will find it, and nothing in the theorem cared how many inputs there were. The Navy went on paying for the work into the 1960s, and it seemed only a matter of building larger retinas and wiring more units behind them. The theorem had one condition, that a separating hyperplane exist, and in those warm years it was easy to skim with quick eye.

图10.9. Mark I。它的400个光电池被随机而永久地连到512个单元上，这些单元通过旋钮馈入8个输出，旋钮是唯一会学习的连接。1959年罗森布拉特的团队把该规则做进硬件，现藏于史密森尼学会的Mark I感知机于1960年6月首次公开展示。它的“眼睛”是20 × 20的光电池网格。这些光电池通过一块插板随机连到512个中间单元，那些连接一旦固定便永不改变。中间单元馈入八个输出单元，最后那些连接的权重是电位器，也就是调节收音机音量的旋钮，每当机器出错便由电动机转动其中之一。权重字面上就是一个旋钮，此后每个网络的每个权重在同一意义上都是旋钮，尽管不再有电动机去转它。1958年的乐观是有根据的。一台机器学会了一条无人给它的规则，一条定理表明只要这种规则存在机器就会找到它，而定理并不关心有多少输入。海军继续资助这项工作直到1960年代，似乎只需造更大的视网膜并在其后连接更多单元。定理有一个条件，即存在分离超平面，而在那些温暖年月里，人们很容易用匆匆一瞥带过它。

69


<!-- Page 78 -->


<!-- Page 79 -->

11
