# Bottleneck
瓶颈


W ord vectors were made by counting: a table gave every word a row as long as the vocabulary, recording how often each other word turned up near it, and factoring the table gave every word a column of a few hundred numbers from which, with one multiplication by the other factor, its long row is nearly rebuilt. A word vector is a code, a short message from which a long one can be recovered, and nothing in the method depended on the messages being words. A network can learn codes of its own. Told only to return its input, it would have nothing to learn, since the matrix with 1s down its diagonal and 0s everywhere else does the job exactly; a narrow middle makes the task a real one. A picture of a digit, 28 pixels on a side, is 784 numbers, and a network that must pass them through a layer of thirty and give all 784 back has to decide which thirty to keep and how to rebuild a digit from them.

词向量是用统计做出来的：一张表给每个词一行，长度等于词汇量，记录其他每个词在它附近出现的频次；分解这张表则给每个词一列几百个数，用它乘以另一个因子，就能几乎重建那条长长的一行。词向量是一种码，一条简短的消息，从中可以恢复出长消息；而这个方法丝毫不依赖这些消息是词。网络也能学会自己的码。如果只要求它把输入原样返回，它便无甚可学，因为对角线上全是 1、其余全是 0 的矩阵就能精确完成任务；一个狭窄的中间层才让这件事成为真正的任务。一幅数字图片，边长 28 个像素，就是 784 个数；一个必须把它们经过一个有三十个单元的层再全部还原出 784 个数的网络，得决定保留哪三十个数，以及如何用它们重建一个数字。


hourglass

沙漏


encode decode

编码　解码


figure 37.1. The hourglass on its side: a picture, a code of a few numbers, and a picture again. The network has two halves. The encoder takes a picture 𝐱 in ℝ 784 to a column 𝐳 of 𝑘 numbers, the code, a point

图 37.1. 侧放的沙漏：一幅图、几个数组成的码，又变回一幅图。网络有两半。编码器把 ℝ 784 中的一幅图 𝐱 变成 𝑘 个数组成的一列 𝐳，也就是码，即


of the network’s latent space ℝ 𝑘 , and the decoder takes the code to a picture ̂𝐱 in ℝ 784. Together they form an

网络潜在空间 ℝ 𝑘 中的一个点；解码器则把这个码变成 ℝ 784 中的一幅图 ̂𝐱。两者合起来构成一个


autoencoder, and its loss is half the average, over the train ing pictures, of ‖ ̂𝐱 − 𝐱‖2 . The squared miss of a picture, ‖ ̂𝐱 − 𝐱‖2 , is the sum, over its 784 pixels, of the squared error in each, with every pixel running from 0 for blank paper to 1 for full ink. The code can be far smaller than the picture when the pictures are few in kind. Eight pictures, each a single 1 among eight places, can pass through a code of three numbers, since three switches have 2 3 = 8 settings, and when Rumelhart, Hinton and Williams trained a network on this in 1986 its three middle units settled on nearly a binary numbering of the eight. Counting sets the limit: pictures that each have 𝑗 inked places among 𝑛 number ( 𝑛 𝑗 ),

自编码器，它的损失是训练图片上 ‖ ̂𝐱 − 𝐱‖2 平均值的一半。一幅图的误差平方 ‖ ̂𝐱 − 𝐱‖2 是在它的 784 个像素上对每一个误差求平方再求和，每个像素从 0（空白纸）到 1（完全着墨）。当图片种类很少时，码可以远小于图片。八幅图，每幅是八个位置中的一个 1，可以用三个数组成的码通过，因为三个开关有 2 3 = 8 种设置；1986 年 Rumelhart、Hinton 和 Williams 用这个训练网络时，它的三个中间单元稳定在几乎就是这八种情况的二进制编号上。计数给出了界限：每张在 𝑛 个位置中有 𝑗 个着色位置的图片共有 ( 𝑛 𝑗 ) 张，


281 i · 552


<!-- Page 290 -->

chapter 37

and a code of 𝑏 switches has 2 𝑏 settings, so the code can tell them all apart only if 2 𝑏 ≥ (𝑛 𝑗 ),

而由 𝑏 个开关组成的码有 2 𝑏 种设置，所以只有当 2 𝑏 ≥ (𝑛 𝑗) 时，码才能把它们全部区分开，


that is, with at least log2 ( 𝑛 𝑗 )switches. For eight places with one inked that is three, and for

也就是说，至少需要 log2 ( 𝑛 𝑗 ) 个开关。对于有一个着色位置的八个位置，这就是三个；而对于


a thousand places with a hundred inked it is 465, far fewer than the thousand switches it takes to record every place one at a time, and close to the 469 that a thousand tosses of a coin loaded nine to one carry in entropy, in bits. Pictures can be compressed when pictures of their kind are few, and how few is counted by Pascal’s triangle. No label is needed, for each picture is its own target, and so an autoencoder can learn from every picture there is, named or not, and the same holds for any data that can be asked to reproduce itself, text included. An autoencoder can also clean: trained to restore pictures with some of their pixels blanked, this denoising autoencoder learns to pass the digit through its narrow middle and drop the damage, and the same demand made of sentences, with fifteen words in every hundred hidden, trained the language system called BERT in 2018.

一千个位置中有一百个着色的情况，它是 465，远少于逐个记录每个位置所需的 1000 个开关，也接近一千次抛一枚九比一偏倚硬币所携带的熵 469（以比特计）。当同类图片为数不多时，图片就可以被压缩，而“多不多”由帕斯卡三角来计数。不需要标签，因为每张图片就是自己的目标；因此自编码器能从所有存在的图片中学习，无论是否有名字，对任何可以被要求复制自身的数据都一样，文本也不例外。自编码器还能清洁：训练它恢复部分像素被抹白的图片，这种去噪自编码器学会让数字通过狭窄的中间层并丢弃损伤；对句子提出同样的要求——每一百个词中隐藏十五个——在 2018 年训练出了名为 BERT 的语言系统。


old fr iend

老朋友


The simplest decoder has no activation functions. On digits from which the average digit has been subtracted, it is a 784 × 𝑘 matrix 𝐁, and the picture it makes from a code 𝐳 is 𝐁𝐳, a combination of its 𝑘 columns. If no column is a combination of the others, the columns span a flat 𝑆 of dimension 𝑘 through the origin. Every picture the decoder can make lies in 𝑆. Which code is best for a given digit 𝐱? The one that makes 𝐁𝐳 as close to 𝐱 as possible, which is a problem of least squares whose answer is already known: the best 𝐁𝐳 is the foot of the perpendicular from 𝐱 to 𝑆, the shadow of 𝐱 on the flat, and the code that produces it solves the normal equations 𝐁 T𝐁 𝐳 = 𝐁T 𝐱. Two consequences follow. The best encoder for this decoder is linear, the matrix 𝐀 = (𝐁T𝐁)−1𝐁 T , so activation functions in the encoder are wasted while the decoder has none. And the loss no longer depends on 𝐁 except through its flat 𝑆, since every digit is replaced by its shadow there. Pythagoras finishes the argument, for a digit, its shadow on 𝑆 and the miss form a right triangle, so that ‖𝐱‖2 = ‖shadow‖ 2 + ‖miss‖ 2 , and summed over all the training digits, the total spread of the cloud is the spread kept by the flat plus the total squared miss. Since the total spread is fixed, making the miss as small as possible is the same as making the spread kept as large as possible, and the flat of dimension 𝑘 that keeps the most spread is the principal flat, spanned by the first 𝑘 principal directions. A decoder without activation functions can do no better than principal components. Descent finds the flat and not the axes. For any invertible 𝑘 × 𝑘 matrix 𝐐, the de coder 𝐁𝐐−1 has the same column space as 𝐁, since its columns are combinations of the

最简单的解码器没有激活函数。对减去了平均数字的数字而言，它是一个 784 × 𝑘 的矩阵 𝐁，由码 𝐳 生成的图是 𝐁𝐳，即它的 𝑘 列的组合。若没有哪一列是其他列的组合，这些列就张成一个过原点的 𝑘 维平面 𝑆。解码器能生成的每一幅图都在 𝑆 中。对给定的数字 𝐱，哪个码最好？就是使 𝐁𝐳 尽可能接近 𝐱 的那个；这是一个最小二乘问题，答案早已知道：最好的 𝐁𝐳 是从 𝐱 向 𝑆 所作垂线的垂足，即 𝐱 在这个平面上的影子，而产生它的码解正规方程 𝐁 T𝐁 𝐳 = 𝐁T 𝐱。由此有两个推论。对这个解码器而言最好的编码器是线性的，即矩阵 𝐀 = (𝐁T𝐁)−1𝐁 T ，所以当解码器没有激活函数时，编码器里的激活函数是浪费的。而且损失不再依赖于 𝐁，只通过它的平面 𝑆 起作用，因为每个数字都被替换为它在该平面上的影子。毕达哥拉斯完成了论证：一个数字、它在 𝑆 上的影子以及误差构成直角三角形，于是 ‖𝐱‖2 = ‖shadow‖ 2 + ‖miss‖ 2 ；对所有训练数字求和，点云的总离散度等于平面保留的离散度加上总误差平方。由于总离散度固定，使误差尽可能小就是使保留的离散度尽可能大，而保留离散度最多的 𝑘 维平面就是主平面，由前 𝑘 个主方向张成。没有激活函数的解码器不可能比主成分做得更好。下降法找到的是平面而不是坐标轴。对任意可逆的 𝑘 × 𝑘 矩阵 𝐐，解码器 𝐁𝐐−1 与 𝐁 有相同的列空间，因为它的列是 𝐁 的列的组合，而


282


<!-- Page 291 -->
![page 291](images/image-312.png)
![page 291](images/image-313.png)
![page 291](images/image-314.png)
![page 291](images/image-315.png)

bottleneck

𝐀 𝐁

𝐐𝐀 𝐁𝐐−1 𝐱 𝐳 ̂𝐱

𝐱 𝐐𝐳 ̂𝐱

figure 37.2. Encoder 𝚨 and decoder 𝚩 (above), and 𝐐𝚨 and 𝚩𝐐−1 (below): different codes, the same pictures back.

图 37.2. 编码器 𝚨 与解码器 𝚩（上），以及 𝐐𝚨 与 𝚩𝐐−1（下）：码不同，还原出的图相同。


columns of 𝐁 and the combinations can be undone, and with the encoder 𝐐𝐀 it makes the same pictures. A network that learns 𝐀 and 𝐁 by descent has no reason to prefer the orthonormal basis of the principal directions over any other basis on the same flat. Baldi and Hornik proved in 1989 that descent has nothing else to find: every minimum of this loss is the principal flat under some basis, and every other point where the gradient vanishes is a pass. The digits bear all of this out. With 𝑘 = 30 the principal flat keeps 73 percent of the spread of the training digits, and a test digit replaced by its shadow has a squared miss of 13.87 on average, against 52.90 for replacing every digit by the average digit. A linear autoencoder trained by descent from a random start reached 13.87 too, its flat lying within a degree of the principal flat in every direction, though none of the thirty axes of its basis comes within 50 degrees of a principal direction. The factoring of the table of counts was a computation of this kind. With the rows of the table as the pictures, and no average subtracted, the same argument makes the best flat of dimension 𝑘 through the origin the one spanned by the table’s 𝑘 strongest directions. Splitting each singular value evenly between the two factors chose one basis on that flat out of all those an invertible 𝐐 allows, and the word vectors are the codes in that basis.

这些组合可以撤销，配上编码器 𝐐𝐀 后，它生成同样的图。一个用下降法学习 𝐀 和 𝐁 的网络，没有理由偏好主方向的标准正交基而不是同一平面上的其他基。Baldi 和 Hornik 在 1989 年证明，下降法没有别的东西可找：这个损失的每个极小值都是某个基下的主平面，而梯度消失的其他点都是鞍点。数字印证了这一切。取 𝑘 = 30 时，主平面保留了训练数字 73% 的离散度，测试数字被其影子替代后的平均误差平方为 13.87，而若把每个数字都换成平均数字，则是 52.90。从随机起点用下降法训练的线性自编码器也达到了 13.87，其平面在每个方向上都与主平面相差不到一度，尽管它的那三十个基轴没有一个能接近某个主方向到 50 度以内。对计数表的分解就是这类计算。把表的各行当作图片，且不减去平均值，同样的论证表明，过原点的最佳 𝑘 维平面就是由表中最强的 𝑘 个方向张成的那个。把每个奇异值在两个因子之间均分，等于在那个平面的所有可行基中（可逆 𝐐 所允许的那些）选定了其中一组，而词向量就是这个基下的码。


squar ing the c ircle

化圆为方


The digits have too many dimensions to draw, but a smaller cloud shows what activation functions can do here, and what they cannot: points spread evenly around the unit circle in the plane, to be passed through a code of one number. Without activation functions the code is a shadow on a line through the center, and by the symmetry of the circle every such line is as good as every other. On the horizontal one, the point(cos𝑡, sin 𝑡)lands on (cos𝑡, 0), and its squared miss is sin2 𝑡, which averages 1 2 around the circle, so that half the spread is lost. With activation functions an arc of the circle, anything short of the whole, has a

数字的维度太多，画不出来，但一个更小的点云能说明激活函数在这里能做什么、不能做什么：点均匀分布在平面中的单位圆上，要经过一个只有一个数的码。没有激活函数时，码就是点在一条过圆心直线上的影子；由于圆的对称性，每条这样的直线都同样好。在水平的那条上，点 (cos𝑡, sin 𝑡) 落在 (cos𝑡, 0)，其误差平方是 sin2 𝑡，绕圆一周平均为 1 2，于是一半的离散度丢失了。有了激活函数，圆上的一段弧——只要不是整圆——就有了一个


283


<!-- Page 292 -->
![page 292](images/image-316.png)

chapter 37

code

0 ∘ 90∘ 180∘ 270∘ 360∘

figure 37.3. A trained encoder’s code against the angle. It falls steeply near 295∘ , and the opposite points at 115∘ and 295∘ get codes within 0.02.

图 37.3. 训练好的编码器的码随角度的变化。它在 295∘ 附近陡降，而 115∘ 和 295∘ 这两个相对的点得到的码相差不到 0.02。


perfectly good code of one number, its angle 𝑡, and the decoder 𝑡 ↦ (cos𝑡, sin 𝑡) is a function of one variable that ReLU neurons can follow as closely as anyone likes. The whole circle is another matter.

完全够好的、只有一个数的码，也就是它的角度 𝑡；解码器 𝑡 ↦ (cos𝑡, sin 𝑡) 是一个单变量函数，ReLU 神经元可以任意逼近它。整圆则是另一回事。


𝐩

−𝐩 𝑐 𝑐(𝐩) = 𝑐(−𝐩)

figure 37.4. A one-number code 𝑐 that changes continuously around the circle gives some opposite pair, 𝐩 and −𝐩, the same number. Two opposite points. Let 𝑐 be any rule that gives each point 𝐩 of the circle a number 𝑐(𝐩) and changes continuously as 𝐩 moves. Then there are two opposite points, 𝐩 and −𝐩, with the same number. To see it, compare each point with its opposite through 𝑔(𝐩) = 𝑐(𝐩) − 𝑐(−𝐩). Mov ing to the opposite point swaps the two terms, so 𝑔(−𝐩) = −𝑔(𝐩). If 𝑔 vanishes at a chosen point, nothing more is needed, and otherwise 𝑔 has op posite signs there and at the opposite point, so that as 𝐩 travels half the circle between them, 𝑔 changes continuously from one sign to the other and passes through 0, where 𝑐(𝐩) = 𝑐(−𝐩). A network’s encoder is such a rule. Affine functions are continuous, ReLUs are continuous, and so is any composition of them. Some opposite pair 𝐩, −𝐩 therefore receives a single code, the decoder turns that code into a single point 𝐲, and since 𝐩 and −𝐩 are 2 apart, ‖𝐲 − 𝐩‖ + ‖𝐲 − (−𝐩)‖ ≥ ‖𝐩 − (−𝐩)‖ = 2,

图 37.4. 一个绕圆连续变化的、只有一个数的码 𝑐，会使某一对相对的点 𝐩 和 −𝐩 得到同一个数。两个相对的点。设 𝑐 是任意一条规则，它给圆上的每个点 𝐩 一个数 𝑐(𝐩)，并随 𝐩 移动而连续变化。那么必有两点 𝐩 和 −𝐩 相对且得到同一个数。要看出这一点，用 𝑔(𝐩) = 𝑐(𝐩) − 𝑐(−𝐩) 把每个点与它的相对点比较。移到相对点会交换两项，所以 𝑔(−𝐩) = −𝑔(𝐩)。若 𝑔 在某选定点为零，则无需多言；否则 𝑔 在该点与其相对点异号，于是当 𝐩 沿两者之间的半圆移动时，𝑔 连续地从一种符号变到另一种符号，并经过 0，此时 𝑐(𝐩) = 𝑐(−𝐩)。网络的编码器就是这样一条规则。仿射函数是连续的，ReLU 是连续的，它们的任何复合也连续。因此某对相对点 𝐩、−𝐩 会得到同一个码，解码器把这个码变成单个点 𝐲；由于 𝐩 与 −𝐩 相距 2，‖𝐲 − 𝐩‖ + ‖𝐲 − (−𝐩)‖ ≥ ‖𝐩 − (−𝐩)‖ = 2，


so 𝐲 misses one of the two by at least 1. However wide the other layers, and however long the training, a circle passed through a single number is missed by at least 1 somewhere. A trained network shows what this costs. One with two layers of 64 ReLU neurons on either side of a bottleneck of one number was trained on 2000 points of the circle. Its average squared miss is 0.003, and all but four points in a thousand come back within 0.1 of where they started. The failure is crowded into a single degree: between 294.4∘ and 295.4∘ the code falls from 0.40 to −0.35, and over that degree the reconstruction runs backward almost all the way around the circle, so that some points there are returned nearly to their opposites, and the circle is torn. Opposite the tear, at 115∘ , is a point whose

所以 𝐲 至少会把其中一个点错开 1。无论其他层多宽、训练多久，一个经过单个数的圆总在某处至少错开 1。训练好的网络显示了这要付出什么代价。一个在单个数瓶颈两侧各有两层 64 个 ReLU 神经元的网络，用圆上的 2000 个点训练。它的平均误差平方为 0.003，每千个点中只有四个不能回到起点 0.1 的范围之内。失败被挤在一个度里：在 294.4∘ 到 295.4∘ 之间，码从 0.40 降到 −0.35，在这一度上重建几乎沿圆反向绕了整整一圈，于是那里的一些点几乎被还原到它们的相对点，圆被撕裂。与裂口相对的位置，115∘ 处，有一个点，其


284


<!-- Page 293 -->
![page 293](images/image-317.png)
![page 293](images/image-318.png)

bottleneck

figure 37.5. Eight test digits (top), their shadows on the principal flat of thirty directions (middle), and their reconstructions through a trained autoencoder’s thirty numbers (bottom).

图 37.5. 八个测试数字（上）、它们在三十个方向的主平面上的影子（中），以及通过训练好的自编码器的三十个数得到的重建（下）。


784 1000 500 250 30 250 500 1000 784 encoder decoder

figure 37.6. The autoencoder of the digits: 784 pixels through 1000, 500 and 250 to a code of 30, and back.

图 37.6. 数字的自编码器：784 个像素经过 1000、500 和 250 到达由 30 个数组成的码，再返回。


code agrees with the code of its opposite to within 0.02, the pair that the argument says must exist. With the bottleneck widened to two numbers the tear disappears, every point coming back within a hundredth of where it started.

码与它相对点的码相差不到 0.02——正是论证所说必然存在的那一对。把瓶颈加宽到两个数，撕裂就消失了，每个点都能回到起点百分之一的范围内。


crumpled

褶皱


A network with activation functions on both sides of a bottleneck of thirty, with layers of 1000, 500 and 250 ReLU neurons in the encoder and the same in reverse in the decoder, about 2.8 million parameters in all, does far better. Trained in less than half an hour on an ordinary computer, it brings test digits back with an average squared miss of 3.54, against 13.87 for the principal flat. The shadows on the flat are smeared; the network’s reconstructions are nearly the originals. The decoder now carries the latent space onto a curved sheet that bends to follow the digits, where the flat could only cut straight through them, and the distribution of the digits keeps close to that sheet. That network has the shape of one that Hinton and Salakhutdinov reported in 2006,

一个在三十个数的瓶颈两侧都有激活函数的网络——编码器中有 1000、500 和 250 个 ReLU 神经元的层，解码器中按相反顺序同样设置，总共约 280 万个参数——做得好得多。它在普通计算机上用不到半小时训练完成，把测试数字还原的平均误差平方为 3.54，而主平面是 13.87。平面上的影子是模糊的，网络的重建却几乎就是原图。解码器现在把潜在空间带到一张弯曲的薄片上，它弯折着贴合这些数字，而平面只能径直穿过它们；数字的分布紧贴着那张薄片。这个网络的形状与 Hinton 和 Salakhutdinov 在 2006 年报告的那个相同，


285

<!-- Image omitted -->


<!-- Page 294 -->

chapter 37

figure 37.7. Rows one and two: a four becoming a nine, averaged pixel by pixel (above) and through the code (below). Rows three and four: random black-and-white pictures, and random codes decoded.

图 37.7. 第一、二行：一个 4 变成 9，逐像素平均（上）与通过码变换（下）。第三、四行：随机的黑白图片，以及随机码解码的结果。


which reached 3.00. 1 Deep stacks were then so hard to train that they built theirs one layer at a time, and the result was one of the first signs that deep networks could be trained at all. In the same paper they passed newswire stories through ten numbers, each story a column of the frequencies of 2000 word stems, and a story’s nearest neighbors in the latent space were more often on its own subject than under latent semantic analysis. The sheet can be seen by moving along it. Averaged pixel by pixel, a four and a nine give the segment from one picture to the other in ℝ 784, and halfway along the segment is

它达到了 3.00。1 当时深层堆叠极难训练，他们只好一次建一层，而结果是最早表明深度网络根本可以被训练的证据之一。在同一篇论文里，他们让新闻专线报道经过十个数，每篇报道是 2000 个词干频率组成的一列；在潜在空间中，一篇报道最近的邻居比在潜在语义分析下更常属于它自己的主题。沿着这张薄片移动，就能看到它。逐像素平均时，一个 4 和一个 9 给出 ℝ 784 中从一幅图到另一幅图的线段，而线段的中点是


a double exposure, a faint four on a faint nine, for the segment has left the digits. Averaged instead in the latent space, their codes decode to a curve on the sheet, every picture along the way close to a single digit, a four whose top closes into the loop of a nine. Random points tell the same story. A random vertex of the cube of black-and-white pictures, each pixel set by a coin, is static, since the digits occupy a vanishingly small part of a space that no sample could fill. A random code, thirty numbers drawn with the spread of the codes of real digits, decodes to ink in strokes and loops, sometimes a passable digit and more often a scrawl. The decoder only ever makes pictures on its sheet, and the sheet passes near the digits only near the codes it was trained on. Kingma and Welling showed in 2013 how to cure the scrawls with the variational autoencoder, trained with a little randomness added to every code and a penalty in the loss that pulls the codes toward the normal distribution, so that the latent space is filled without gaps. A random code then decodes to a passable digit, a draw, roughly, from the distribution of the digits themselves, and one that no hand ever wrote.

一张双重曝光的图：淡淡的 4 叠在淡淡的 9 上，因为这条线段已经离开了数字。若改在潜在空间中平均，它们的码解码成薄片上的一条曲线，沿途每一幅图都接近某个单一的数字：一个 4，它的顶端闭合成 9 的环。随机点也讲着同样的故事。黑白图片立方体的一个随机顶点——每个像素由一次抛硬币决定——是一片噪声，因为数字只占据空间中微乎其微的一部分，任何样本都填不满它。随机的码——按真实数字码的离散度抽出的三十个数——解码出笔画和环状的墨迹，有时是个还算像样的数字，更多时候是一团涂鸦。解码器只生成它薄片上的图，而薄片只在它训练过的码附近才靠近数字。Kingma 和 Welling 在 2013 年展示了如何用变分自编码器治好这些涂鸦：训练时给每个码加一点随机性，并在损失中加入一个把码拉向正态分布的惩罚项，使潜在空间被无空隙地填满。于是随机的码能解码出一个还算像样的数字，大致是从数字本身的分布中抽出的一次抽样，而且是一只手从未写过的。


1Hinton was made a Nobel laureate in 2024, sharing the prize in physics with John Hopfield for their work on neural networks.

1 辛顿（Hinton）于 2024 年成为诺贝尔奖得主，与 John Hopfield 因其在神经网络方面的工作共享物理学奖。


286

<!-- Image omitted -->

<!-- Image omitted -->


<!-- Page 295 -->

38
