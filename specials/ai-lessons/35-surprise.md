# Surprise
惊喜

A network that gave the smudged four 0.99 deserves credit, one that gave it 0.01 deserves blame, and the training of a classifier needs a number that says how much. A distribution cannot be right or wrong the way a number can, since it never said that the image was a four, only that it probably was, here with probability 0.50, giving the nine 0.30 and the seven 0.20. The tool to hand is the loss of the digit network: the target is the vertex 𝐞𝑐 of the simplex for the true digit𝑐, the distribution is a point 𝐪 of the simplex, and the miss is their squared distance. It rewards honesty, since on average it is smallest at the true frequencies, but it is nearly blind to small probabilities. With two outcomes, the first being the one that happens, a believer who gave it 0.01 and one who gave it 0.0001 are hardly told apart, for the second gave the right answer a hundredth as much, and yet the squared distances from the vertex are 1.9602 and 1.9996, almost the same. Squared distance never exceeds 2 on the simplex, however badly a distribution has failed, so it cannot tell the merely mistaken from the badly mistaken. The measure wanted here depends only on the probability that a distribution gave to what actually happened, and grows without bound as that probability goes to zero.

一个把模糊的 4 判为 0.99 的网络值得赞扬，一个只给它 0.01 的网络该受责备，而训练一个分类器需要一个数字来说明程度有多深。分布不能像数字那样分对错，因为它从未说这张图是 4，只说它可能是，这里概率为 0.50，给 9 的概率是 0.30，给 7 的是 0.20。手边可用的工具是数字网络的损失：目标是与真实数字 𝑐 对应的单纯形顶点 𝐞𝑐，分布是单纯形上的点 𝐪，误差就是它们之间的距离平方。它奖励诚实，因为平均而言它在真实频率处最小，但它对小概率几乎视而不见。在两种结果中，第一种是实际发生的那种，一个给它 0.01 的信徒和一个给它 0.0001 的信徒几乎无从区分，因为后者给出正确答案的概率只有前者的百分之一，然而它们到顶点的距离平方分别是 1.9602 和 1.9996，几乎一样。在单纯形上，无论一个分布错得多离谱，距离平方都不会超过 2，所以它分不清只是轻微出错和严重出错。这里所需的度量只依赖于分布赋予实际发生之事的概率，并且当该概率趋于零时无界增长。

shock value
冲击值

The surprise 𝑠(𝑝) of seeing an outcome to which one gave probability 𝑝 is fixed by three demands. An outcome that was certain is no surprise, so 𝑠(1) = 0. A less likely outcome is more surprising, so 𝑠 decreases as 𝑝 grows. And surprises at independent events add. If one event has probability 𝑝 and an independent one has probability 𝑞, then both occur with probability 𝑝𝑞, and seeing both should be as surprising as seeing one and then the other: 𝑠(𝑝𝑞) = 𝑠(𝑝) + 𝑠(𝑞). This is the equation behind softmax turned inside out. There a function had to turn sums into products, and the exponential was the only one that could; here one must turn products into sums. The function 𝑓(𝑥) = 𝑠(𝑒−𝑥), for 𝑥 ≥ 0, has 𝑓(𝑥 + 𝑦) =

看到某个自己曾赋予概率 𝑝 的结果时的惊讶度 𝑠(𝑝)，由三个要求确定。一个必然发生的结果毫无惊讶可言，所以 𝑠(1) = 0。一个不太可能的结果更令人惊讶，所以 𝑠 随 𝑝 增大而减小。而且独立事件上的惊讶可以相加。如果一个事件的概率是 𝑝，另一个独立事件的概率是 𝑞，那么两者同时发生的概率是 𝑝𝑞，而同时看到两者应该和先看到一个再看到另一个一样令人惊讶：𝑠(𝑝𝑞) = 𝑠(𝑝) + 𝑠(𝑞)。这就是把 softmax 背后的等式翻了个面。在那里，需要一个函数把和变成积，而指数函数是唯一能做到的；在这里，则必须把积变成和。函数 𝑓(𝑥) = 𝑠(𝑒−𝑥)（𝑥 ≥ 0）满足 𝑓(𝑥 + 𝑦) =

239 iii · 142


<!-- Page 248 -->
![page 248](images/image-266.png)

chapter 32

𝑠(𝑒−𝑥 𝑒 −𝑦) = 𝑓(𝑥) + 𝑓(𝑦), and so, by the same argument, 𝑓(𝑛) = 𝑛 𝑓(1) for positive integers, 𝑓(𝑟) = 𝑟 𝑓(1) for positive rationals, and 𝑓(𝑥) = 𝑘 𝑥 for every 𝑥, where 𝑘 = 𝑓(1) is positive because 𝑠 decreases. Since 𝑝 = 𝑒−𝑥 means 𝑥 = ln(1/𝑝),

𝑠(𝑒−𝑥 𝑒 −𝑦) = 𝑓(𝑥) + 𝑓(𝑦)，于是，用同样的论证，对正整数有 𝑓(𝑛) = 𝑛 𝑓(1)，对正有理数有 𝑓(𝑟) = 𝑟 𝑓(1)，并且对所有 𝑥 有 𝑓(𝑥) = 𝑘 𝑥，其中 𝑘 = 𝑓(1) 为正，因为 𝑠 递减。由于 𝑝 = 𝑒−𝑥 意味着 𝑥 = ln(1/𝑝)，

𝑠(𝑝) = ln 1 𝑝

with 𝑘 = 1. The surprise is the logarithm of one over the probability, and nothing else will do. The constant 𝑘 chooses the unit: with 𝑘 = 1 surprise is measured in nats, and with 𝑘 = 1/ ln 2 it is the logarithm to base 2, measured in bits, the unit Claude Shannon used in 1948, in the paper that founded the theory of information. A fair coin landing heads is a surprise of ln 2 ≈ 0.69 nats, which is exactly one bit. A given face of a fair die brings ln 6 ≈ 1.79. Something given a probability of one in a thousand is a surprise of ln 1000 ≈ 6.9, and a hundred times rarer adds ln 100 ≈ 4.6 more, whatever the starting point: equal ratios of probability are equal steps of surprise.

取 𝑘 = 1。惊讶度就是概率的倒数的对数，别无其他可能。常数 𝑘 决定单位：当 𝑘 = 1 时，惊讶度以纳特（nats）计量；当 𝑘 = 1/ ln 2 时，就是以 2 为底的对数，以比特计量，这是克劳德·香农 1948 年在创立信息论的那篇论文中所用的单位。一枚公平硬币掷出正面带来的惊讶度是 ln 2 ≈ 0.69 纳特，恰好等于一比特。一颗公平骰子掷出某个特定面带来 ln 6 ≈ 1.79。被赋予千分之一概率的事情带来 ln 1000 ≈ 6.9 的惊讶度，而再稀有百倍就再多出 ln 100 ≈ 4.6，无论起点如何：概率上相等的比例对应惊讶度上相等的步长。

0 0.5 1 1 2 3 4

probability given to what happened ln(1/𝑞𝑐 )

2(1 − 𝑞𝑐 ) 2

figure 32.1. Two penalties, against the probability 𝑞𝑐 given to what happened: the surprise ln(1/𝑞𝑐 ), without bound, and the squared distance from the vertex for two outcomes (dashed), at most 2. Measured this way, surprise is the logarithm in its oldest form. Napier, whose tables of 1614 were the first tables of logarithms, worked with lengths in a circle of radius ten million, and he reckoned every length from the whole: the radius itself had logarithm 0, and a length that was the fraction 𝑝 of the radius had logarithm 107 ln(1/𝑝), larger the smaller the fraction, and without limit. Napier’s logarithm of a fraction was ten million times its surprise in nats. The impossible. As 𝑝 goes to zero, ln(1/𝑝) grows without bound. An outcome given probability zero, if it happens, is infinitely surprising, and a distribu tion that ruled it out has no defense when it arrives. Softmax never gives any outcome probability zero, and so a network that ends in softmax is never infinitely surprised, however surprised it may be.

图 32.1. 两种惩罚，相对于赋予实际发生之事的概率 𝑞𝑐：惊讶度 ln(1/𝑞𝑐 ) 无界，而两种结果情形下到顶点的距离平方（虚线）至多为 2。这样度量时，惊讶度就是对数最古老的形式。纳皮尔的 1614 年表格是第一批对数表，他研究的是半径为千万的圆中的长度，并且从整体来推算每一段长度：半径本身的对数为 0，而占半径比例为 𝑝 的一段长度的对数为 107 ln(1/𝑝)，比例越小它就越大，并且没有上限。纳皮尔对一个分数的对数，等于该分数以纳特计的惊讶度的千万倍。不可能之事。当 𝑝 趋于零时，ln(1/𝑝) 无界增长。一个被赋予零概率的结果如果真的发生，将带来无限的惊讶，而一个排除了它的分布在它出现时无从辩解。softmax 从不给任何结果零概率，因此以 softmax 收尾的网络永不会无限惊讶，无论它可能多么惊讶。

no surpr ise
不再惊讶

Before the world chooses, a believer can ask how surprised to expect to be. Under the distribution 𝐩, outcome 𝑖 occurs with probability 𝑝𝑖 and brings the surprise ln(1/𝑝𝑖 ), so the expected surprise is a dot product:

在世界做出选择之前，一个信徒可以问：预计自己会有多惊讶。在分布 𝐩 下，结果 𝑖 以概率 𝑝𝑖 发生，并带来惊讶度 ln(1/𝑝𝑖 )，因此期望惊讶度是一个点积：

𝐻(𝐩) = 𝑛 ∑ 𝑖=1 𝑝𝑖 ln 1 𝑝𝑖 .

240


<!-- Page 249 -->
![page 249](images/image-267.png)

surpr ise

This is theentropy of 𝐩, the name and the formula both from Shannon. An outcome with 𝑝𝑖 = 0 never occurs and contributes nothing, and the term 0 ⋅ ln(1/0) is read as 0, which is the limit of 𝑝 ln(1/𝑝) as 𝑝 goes to zero.

这就是 𝐩 的熵，这个名字和公式都来自香农。满足 𝑝𝑖 = 0 的结果永不发生，贡献为零，而项 0 ⋅ ln(1/0) 被读作 0，这正是 𝑝 趋于零时 𝑝 ln(1/𝑝) 的极限。

𝛨 ∶ 0 0.325 0.693

figure 32.2. Three coins, heads above, with their entropies in nats: certain heads, loaded nine to one, and fair. The more evenly spread, the larger. Examples. A fair coin has entropy 1 2 ln 2 + 1 2 ln 2 = ln 2 ≈ 0.693, one bit. A coin loaded to land heads nine times in ten has entropy

图 32.2. 三枚硬币，正面朝上，以纳特计的熵分别为：必然正面、九比一偏重正面、以及公平硬币。分布越均匀，熵越大。例子。一枚公平硬币的熵为 1 2 ln 2 + 1 2 ln 2 = ln 2 ≈ 0.693，即一比特。一枚十次中有九次掷出正面的偏重硬币，其熵为

0.9 ln 1 0.9 + 0.1 ln 1 0.1 ≈ 0.095 + 0.230 = 0.325,

under half a bit: most of its tosses are dull, and the occasional tail, though surprising, is rare. A coin that always lands heads has entropy zero. The uniform distribution on 𝑛 outcomes has entropy ln 𝑛, so a fair die hasln 6 ≈ 1.79, and a uniform distribution on eight outcomes has ln 8, which is three bits. Three bits for eight outcomes is three yes-or-no questions, each halving what remains: is it among the first four, among the first two of those, the first of that pair. Shannon showed that entropy measured in bits is, in a precise sense, the average number of such questions needed to learn which outcome occurred, and so the average number of binary digits needed to transmit it. A message drawn from a distribution of low entropy can be compressed, and one drawn from the uniform distribution cannot.

不足半比特：它的大多数投掷都平淡无奇，偶尔出现的反面虽然令人惊讶却很罕见。一枚总是掷出正面的硬币熵为零。𝑛 个结果上的均匀分布熵为 ln 𝑛，所以一颗公平骰子的熵为 ln 6 ≈ 1.79，而八个结果上的均匀分布熵为 ln 8，即三比特。八个结果对应三比特，也就是三个“是或否”的问题，每个都把剩余部分一分为二：它是否在前四个之中，是否在这四个的前两个之中，是否是那一对中的第一个。香农证明，以比特计的熵在精确的意义上就是为获知哪个结果发生所需的这类问题的平均个数，因而也是传送该结果所需的二进制位数的平均值。来自低熵分布的消息可以被压缩，而来自均匀分布的消息则不能。

1/2 1/4 1/8 1/8 figure 32.3. Probabilities 1 2 , 1 4 , 1 8 , 1 8 , each given log 2 (1/𝑝) squares, no row the start of another. The average length, 1.75 squares, is the entropy in bits. Napier had a board for those binary digits. Three years after his logarithms, in 1617, he published an arithmetic in base two, each square of a row of a chessboard standing for a power of two and holding a counter or not, so that the binary digits are the squares of the board. A row of 𝑘 squares holds every integer from 0 to 2 𝑘 − 1, so a row that must hold any one of 𝑛 outcomes needs log2 𝑛 squares, rounded up to an integer: three for eight outcomes, one for a coin. A distribution that favors some outcomes can do better on average, by giving the likely outcomes short rows and the rare ones long, provided the rows are chosen so that a reader taking one after another can always tell where each ends, and in the best such scheme an outcome of probability 𝑝 gets about log2 (1/𝑝) squares, its surprise in bits, so that the average length of a row is about the entropy. The bit is Napier’s logarithm taken in the base of Napier’s board, and it counts the squares. Entropy also counts runs. A particular run of a thousand tosses of the fair coin has probability 2 −1000, one over the sum of row 1000 of Pascal’s triangle, and so its surprise is 1000 ln 2, a thousand times the coin’s entropy. The coin loaded nine to one gives almost every run of a thousand tosses about a hundred tails, and the runs with exactly a hundred number( 1000 100 ), an entry of the same row. Each of them has probability 0.9900 0.1100, whose surprise is exactly a thousand times the loaded coin’s entropy, 1000 × 0.3251 ≈ 325.1 nats,

1/2 1/4 1/8 1/8 图 32.3. 概率 1 2 、1 4 、1 8 、1 8 ，各自被赋予 log 2 (1/𝑝) 个方格，没有哪一行的开头是另一行的开头。平均长度 1.75 个方格就是熵的比特数。纳皮尔为这些二进制数字造过一块板。在他的对数发表三年后的 1617 年，他出版了一种以二为底的算术：棋盘上每行的一个方格代表一个二的幂，可放置或不放置一枚筹码，于是二进制数字就是棋盘上的方格。一行 𝑘 个方格容纳从 0 到 2 𝑘 − 1 的所有整数，因此要容纳 𝑛 个结果中任意一个的行需要 log2 𝑛 个方格，向上取整为整数：八个结果需要三个，一枚硬币需要一个。偏向某些结果的分布可以在平均意义上做得更好：给可能的结果短行，给罕见的结果长行，前提是这些行的选取要让逐个读取的读者总能分辨每一行在哪里结束；在最好的这类方案中，概率为 𝑝 的结果得到约 log2 (1/𝑝) 个方格，即它以比特计的惊讶度，于是行的平均长度约等于熵。比特就是纳皮尔的对数以纳皮尔棋盘的为底所取的值，它数的是方格个数。熵也计数连续投掷。公平硬币连续投掷一千次的某个特定序列的概率是 2 −1000，即帕斯卡三角形第 1000 行之和的倒数，所以它的惊讶度是 1000 ln 2，是该硬币熵的一千倍。九比一偏重的硬币使几乎每一个千次投掷的序列都约有100 次反面，而恰好一百次反面的序列共有( 1000 100 )个，即同一行中的一项。它们每一个的概率是 0.9900 0.1100，其惊讶度恰好是偏重硬币熵的一千倍，1000 × 0.3251 ≈ 325.1 纳特，

241


<!-- Page 250 -->

chapter 32

and their number nearly matches the reciprocal of that probability, for ln ( 1000 100 ) = 321.9. The two differ by a few nats in more than three hundred, and the difference per toss shrinks as the runs lengthen. For the fair coin the middle entry ( 1000 500 ) has logarithm 689.5, against 1000 ln 2 = 693.1. The logarithm of the number of runs a coin is likely to produce, divided by the number of tosses, approaches its entropy. Entropy is smallest at the vertices of the simplex, where it is zero, and largest at the center, where it is ln 𝑛. For softmax, the temperature dial runs between the two: as 𝑇 falls the entropy of the distribution falls toward zero, if one score is larger than the rest, and as 𝑇 rises it climbs toward ln 𝑛.

而它们的数目几乎等于该概率的倒数，因为 ln ( 1000 100 ) = 321.9。两者相差区区几个纳特，相对于三百多而言微不足道，而且随着序列变长，每次投掷的差异会缩小。对公平硬币，中间项 ( 1000 500 ) 的对数是 689.5，而 1000 ln 2 = 693.1。一枚硬币可能产生的结果序列数的对数，除以投掷次数，趋近于它的熵。熵在单纯形的顶点处最小，为零；在中心处最大，为 ln 𝑛。对于 softmax，温度旋钮就在这两者之间：若某个分数大于其余分数，当 𝑇 降低时分布的熵趋向零，当 𝑇 升高时则爬升至 ln 𝑛。

cross
交叉

The costliest surprises are the ones the world announced plainly and the believer would not accept. Entropy measured the surprise of a believer whose distribution was the truth. A believer whose distribution is wrong lives in the same world, with the same outcomes arriving at the same rates, and suffers different surprises. If the world produces outcome 𝑖 with probability 𝑝𝑖 and the believer holds the distribution 𝐪, outcome 𝑖 arrives with probability 𝑝𝑖 , which belongs to the world, and brings the surpriseln(1/𝑞𝑖 ), which belongs to the believer. The expected surprise is the cross-entropy

代价最高的惊讶，是那些世界明明白白地宣告、而信徒却不肯接受的。熵度量的是分布符合真相的信徒所感受到的惊讶。分布错误的信徒生活在同一个世界里，同样的结果以同样的比率到来，却承受着不同的惊讶。如果世界以概率 𝑝𝑖 产生结果 𝑖，而信徒持有分布 𝐪，那么结果 𝑖 以概率 𝑝𝑖 到来——这属于世界——并带来惊讶度 ln(1/𝑞𝑖 )——这属于信徒。期望惊讶度就是交叉熵

𝐻(𝐩, 𝐪) = 𝑛 ∑ 𝑖=1 𝑝𝑖 ln 1 𝑞𝑖

The two distributions play different parts, the world’s weighting the sum and the believer’s inside the logarithm, and exchanging them changes the answer. For a fair coin and a believer who expects heads nine times in ten,

两个分布扮演不同的角色：世界的分布给求和加权，信徒的分布位于对数之中，交换二者会改变答案。对于一枚公平硬币，和一个预期十次中有九次正面的信徒，

𝐻(𝐩, 𝐪) = 1 2 ln 1 0.9 + 1 2 ln 1 0.1 ≈ 0.053 + 1.151 = 1.204,

against the 0.693 that a believer in the fair coin would suffer. The excess, 0.511, arises almost entirely from the tails, which come half the time and were expected one time in ten. In the opposite case, a loaded world and a believer in the fair coin, the believer suffers ln 2 ≈ 0.693 on every toss against the world’s 0.325, an excess of 0.368.

相比之下，相信硬币公平的信徒承受的是 0.693。多出的 0.511 几乎全部来自反面：反面上演于一半的时候，却被预期为十次中的一次。在相反的情形里，世界是偏重的，而信徒相信硬币公平，信徒每次投掷承受 ln 2 ≈ 0.693，而世界的熵是 0.325，多出 0.368。

Truth is least surprising. In both cases the wrong distribution suffered more than the right one, and so it always is: for every distribution 𝐪,

真相最不令人惊讶。在两种情形下，错误的分布都比正确的分布承受更多惊讶，而且总是如此：对任意分布 𝐪，

𝐻(𝐩, 𝐪) ≥ 𝐻(𝐩),

with equality only when 𝐪 = 𝐩. No distribution, held in a world, suffers less surprise there on average than the world’s own probabilities do. The proof needs one inequality, 𝑒 −𝑡 ≥ 1 − 𝑡 for every 𝑡, with equality only at 𝑡 = 0. For 𝑡 ≥ 1 the right side is not positive and there is nothing to prove, and for 𝑡 ≤ 0 every

且仅当 𝐪 = 𝐩 时取等号。在一个世界中，任何分布所承受的平均惊讶都不会少于世界自身的概率。证明只需要一个不等式：对所有 𝑡 有 𝑒 −𝑡 ≥ 1 − 𝑡，且仅当 𝑡 = 0 时取等号。当 𝑡 ≥ 1 时右边不为正，无需证明；当 𝑡 ≤ 0 时，以下级数的每一项

242


<!-- Page 251 -->
![page 251](images/image-268.png)

surpr ise

term of the series 𝑒 −𝑡 = 1 + (−𝑡) + (−𝑡)2 /2! + ⋯ is at least zero, so the series is at least its first two terms, 1 − 𝑡. For 0 < 𝑡 < 1, the series compare term by term, since 𝑘! ≥ 1:

都至少为零，因此该级数至少等于它的前两项 1 − 𝑡。对于 0 < 𝑡 < 1，可以逐项比较两个级数，因为 𝑘! ≥ 1：

𝑒 𝑡 = 1 + 𝑡 + 𝑡 2 2! + 𝑡 3 3! + ⋯ < 1 + 𝑡 + 𝑡2 + 𝑡3 + ⋯ = 1 1 − 𝑡 ,

which, turned upside down, says 𝑒 −𝑡 > 1 − 𝑡. Taking logarithms, with 𝑥 = 𝑒 −𝑡, the inequality reads ln 𝑥 ≤ 𝑥 − 1 for every positive 𝑥, with equality only at 𝑥 = 1: the line 𝑦 = 𝑥 − 1, tangent to the logarithm at 1, lies above it everywhere else. The sum runs over the outcomes with 𝑝𝑖 > 0, the others contributing nothing to either side. If some 𝑞𝑖 is zero there, the cross-entropy is infinite and the claim holds. Otherwise

把它倒过来，就得到 𝑒 −𝑡 > 1 − 𝑡。令 𝑥 = 𝑒 −𝑡 取对数，该不等式变为：对所有正数 𝑥 有 ln 𝑥 ≤ 𝑥 − 1，且仅当 𝑥 = 1 时取等号：直线 𝑦 = 𝑥 − 1 在对数曲线的 1 处与之相切，在其他所有地方都位于其上方。求和遍历满足 𝑝𝑖 > 0 的结果，其余结果对两边都没有贡献。若其中某个 𝑞𝑖 为零，则交叉熵为无穷大，命题成立。否则

𝐻(𝐩, 𝐪) − 𝐻(𝐩) = ∑ 𝑖 𝑝𝑖 ln 𝑝𝑖 𝑞𝑖 = −∑ 𝑖 𝑝𝑖 ln 𝑞𝑖 𝑝𝑖 ≥ −∑ 𝑖 𝑝𝑖 ( 𝑞𝑖 𝑝𝑖 − 1) = 1 − ∑ 𝑖 𝑞𝑖 ≥ 0,

since the 𝑝𝑖 add up to 1 and the 𝑞𝑖 , over some of the outcomes, add up to at most 1. Equality needs 𝑞𝑖 = 𝑝𝑖 for every term. The excess 𝐻(𝐩, 𝐪) − 𝐻(𝐩) is called the Kullback– Leibler divergence of 𝐪 from 𝐩, after Kullback and Leibler, who studied it in 1951. It measures how far a distribution is from the truth in extra surprise, though it is not a distance in the ordinary sense, since it changes when the distributions exchange parts, as the two examples above show. The center. Held against the uniform distribution 𝐮, with every 𝑢𝑖 = 1/𝑛, any distribu tion 𝐩 has 𝐻(𝐩, 𝐮) = ln 𝑛, since each ln(1/𝑢𝑖 )is ln 𝑛, and the inequality says 𝐻(𝐩) ≤ ln 𝑛, with equality only when 𝐩 is uniform. The center of the simplex has the most entropy, and every other distribution has less.

因为 𝑝𝑖 之和为 1，而 𝑞𝑖 在部分结果上的和至多为 1。取等号要求每一项都有 𝑞𝑖 = 𝑝𝑖。超出量 𝐻(𝐩, 𝐪) − 𝐻(𝐩) 称为 𝐪 相对于 𝐩 的库尔贝克–莱布勒散度，以 1951 年研究它的库尔贝克和莱布勒命名。它用额外的惊讶度衡量一个分布离真相有多远，尽管它并不是通常意义上的距离，因为当两个分布交换角色时它会改变，正如上面两个例子所示。中心。与均匀分布 𝐮（每个 𝑢𝑖 = 1/𝑛）相对照，任意分布 𝐩 都有 𝐻(𝐩, 𝐮) = ln 𝑛，因为每个 ln(1/𝑢𝑖 ) 都是 ln 𝑛，而上述不等式给出 𝐻(𝐩) ≤ ln 𝑛，且仅当 𝐩 为均匀分布时取等号。单纯形的中心熵最大，其他一切分布的熵都更小。

the smudge
污迹

4 9 7 ln 1 0.50 = ln 2 𝐲 ̂𝐲

figure 32.4. The loss for the smudge. Only the entry of ̂𝐲 at the four counts, and the loss is ln 1 0.50 = ln 2 ≈ 0.69. For a single training example the answer is known: the image was a four, and the target is the vertex 𝐲 = 𝐞𝑐 , with 𝑐 the true digit. The network’s distribution, the softmax of its scores, is its prediction, and as before it is written ̂𝐲. Every term of the cross-entropy but one has a factor 𝑦𝑖 = 0, and

图 32.4. 污迹样本的损失。只有 ̂𝐲 中对应于 4 的那一项起作用，损失为 ln 1 0.50 = ln 2 ≈ 0.69。对单个训练样本，答案是已知的：这张图是 4，目标是顶点 𝐲 = 𝐞𝑐，其中 𝑐 是真实数字。网络的分布，即其分数的 softmax，就是它的预测，和之前一样记作 ̂𝐲。交叉熵中除一项之外，每一项都含有因子 𝑦𝑖 = 0，于是

𝐻(𝐲, ̂𝐲) = ln 1 ̂𝑦𝑐 ,

the surprise of the network at the right answer, and that is the loss. For the smudge, ̂𝑦𝑐 = 0.50 and the loss is ln 2 ≈ 0.69. The loss would be 0.001 for a network that had given the four 0.999, 1.61 for one that gave it 0.2, and 4.61 for one that gave it 0.01. The two believers of the opening, with 0.01 and 0.0001, are now told apart, at 4.61 and 9.21.

这就是网络对正确答案的惊讶度，也就是损失。对于污迹样本，̂𝑦𝑐 = 0.50，损失为 ln 2 ≈ 0.69。若一个网络给 4 的概率为 0.999，损失就是 0.001；给它 0.2 的网络损失为 1.61；给它 0.01 的网络损失为 4.61。开头那两个信徒，一个给 0.01，一个给 0.0001，现在可以区分开了，分别是 4.61 和 9.21。

243


<!-- Page 252 -->
![page 252](images/image-269.png)

chapter 32

Averaged over the training examples,

对所有训练样本取平均，

𝐿(𝚽) = 1 𝑀 𝛭 ∑ 𝑗=1 ln 1 ̂𝑦𝑗,𝑐𝑗 ,

where 𝑐𝑗 is the true answer for example 𝑗 and ̂𝑦𝑗,𝑐𝑗 the probability the network gave it. This loss, the cross-entropy loss, replaces the squared length for every network whose job is to choose among a list of answers. The average surprise is the logarithm of a product, since logarithms turn products into sums, 𝐿 = 1 𝑀 ln 1 ̂𝑦1,𝑐1 ̂𝑦2,𝑐2 ⋯ ̂𝑦𝛭,𝑐𝛭 ,

其中 𝑐𝑗 是样本 𝑗 的正确答案，̂𝑦𝑗,𝑐𝑗 是网络赋予它的概率。这种损失，即交叉熵损失，取代了所有任务是从答案列表中做选择的网络的平方长度。平均惊讶度是一个乘积的对数，因为对数把乘积变成和：𝐿 = 1 𝑀 ln 1 ̂𝑦1,𝑐1 ̂𝑦2,𝑐2 ⋯ ̂𝑦𝛭,𝑐𝛭 ，

and the product inside is the probability the network gives to the whole training set coming out exactly as it did, if the examples are independent, so that lowering the loss raises that probability. Statisticians had chosen models this way long before networks, by the method R. A. Fisher developed between 1912 and 1922 under the name maximum likelihood: prefer the model under which what was observed was least surprising. A language model is trained by exactly this loss, with fifty thousand words in place of ten digits and the next word of a text in place of the true digit, its training lowering, across a very large body of text, the average surprise at the word that actually came next. Its progress is reported as 𝑒 𝐿 , the perplexity, which counts the number of equally likely choices that would produce the same average surprise. The smudge, at a loss of ln 2, has perplexity 2: the network was as surprised by the right answer as a fair choice between two digits would have been.

而其中的乘积就是网络赋予整个训练集恰好以当前方式呈现的概率——前提是样本相互独立——因此降低损失就是提高这个概率。早在网络出现之前，统计学家就用这种方式选择模型，即 R. A. 费希尔在 1912 年至 1922 年间以“最大似然”为名发展出的方法：优先选择使所观察到的现象最不令人惊讶的模型。语言模型正是用这种损失训练的，只不过用五万个词代替十个数字，用文本中的下一个词代替真实数字；其训练在极其庞大的语料上降低对实际出现的下一个词的平均惊讶度。它的进展以 𝑒 𝐿 报告，即困惑度，它计算的是产生同样平均惊讶度所需的等可能选择的数目。污迹样本的损失是 ln 2，困惑度为 2：网络对正确答案的惊讶程度，与在两个数字之间公平选择时一样。

In the scores. The network does not output ̂𝑦𝑐 directly, but scores 𝐳, with ̂𝑦𝑐 = 𝑒 𝑧𝑐/(𝑒𝑧1 +

用分数表示。网络并不直接输出 ̂𝑦𝑐，而是输出分数 𝐳，其中 ̂𝑦𝑐 = 𝑒 𝑧𝑐/(𝑒𝑧1 +

⋯ + 𝑒𝑧𝑛 ). Taking the logarithm of one over this,

⋯ + 𝑒𝑧𝑛 )。取其倒数的对数，

𝐿 = ln(𝑒𝑧1 + 𝑒𝑧2 + ⋯ + 𝑒𝑧𝑛 ) − 𝑧𝑐 .

For the scores 4.1, 3.6, and 3.2 of the smudge, the sum of exponentials is about 121.5, its logarithm about 4.80, and the loss about 4.80 − 4.10 = 0.70, as it should be.

对于污迹样本的分数 4.1、3.6 和 3.2，指数之和约为 121.5，其对数约为 4.80，损失约为 4.80 − 4.10 = 0.70，理应如此。

244


<!-- Page 253 -->

33
