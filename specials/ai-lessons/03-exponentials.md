# Exponentials
指数函数

G rowth that feeds on itself turns up wherever people have counted things over time, in herds and harvests, in populations and epidemics, and in money, where lenders have reckoned it for as long as there have been lenders. A quantity that grows in proportion to its own size does not climb along a line but doubles, and doubles again, each doubling taking as long as the one before, so that wherever it starts is soon left far behind. The function that describes such growth is the exponential, and it returns in this book wherever a machine must squeeze the line into an interval, turn scores into chances, or measure surprise. It entered mathematics through a question about interest that sounds too simple to have a deep answer. Suppose a bank pays interest at one hundred percent a year on a single dollar. Paid once, at the end of the year, the interest doubles the dollar to 2. Paid twice, half at midyear and half at the end, the second payment earns interest on the first, and the dollar grows to (1 + 1 2 ) 2 = 2.25; paid 𝑛 times, a fraction 1/𝑛 of the rate each time, it grows to (1 + 1/𝑛)𝑛 :

自我助长的增长出现在人们随时间计数事物的一切地方：畜群与收成、人口与流行病，以及金钱——放贷者自从有放贷者以来就一直在计算它。一个与其自身大小成比例增长的量并不是沿直线攀升，而是翻倍，再翻倍，每次翻倍所花的时间都与前一次相同，于是无论它从哪里出发，很快就把起点远远甩在身后。描述这种增长的函数就是指数函数，本书中每当机器必须把直线压缩进一个区间、把分数变成机会、或度量惊讶时，它就会回来。它通过一个听起来太过简单、不像会有深刻答案的利息问题进入了数学。假设一家银行对一美元按每年百分之百付利息。付一次，在年末，利息使这一美元变成 2。付两次，一半在年中、一半在年末，第二笔利息会对第一笔计息，于是这一美元长到 (1 + 1 2 ) 2 = 2.25；付 𝑛 次，每次按利率的 1/𝑛，它长到 (1 + 1/𝑛)𝑛：

𝑛 (1 + 1/𝑛)𝑛 1 2 2 2.25 10 2.5937 … 100 2.7048 … 1000 2.7169 …

Each refinement pays more, though each adds less than the one before, since the sum 1 + 1/𝑛 shrinks toward 1 while the power 𝑛 grows, and the two pull in opposite directions. Jacob Bernoulli asked in 1683 where this leads, whether a bank that paid interest at every instant would owe a fortune without limit or some definite amount, and he answered with the binomial theorem.

每一次细分都付得更多，尽管每一次增加得都比前一次少，因为和 1 + 1/𝑛 趋向 1 而幂 𝑛 却在增长，两者朝相反方向拉扯。雅各布·伯努利在 1683 年追问这会导致什么：一家在每一瞬间都付利息的银行，到底是欠下无限多的财富，还是某个确定的数额？他用二项式定理回答了这个问题。

interest
利息

Expand by the binomial theorem: (1 + 1/𝑛)𝑛 is the sum of the terms ( 𝑛 𝑘 )/𝑛𝑘 for 𝑘 = 0, 1, … , 𝑛. Write the coefficient in its product form, 𝑛(𝑛 − 1) ⋯ (𝑛 − 𝑘 + 1)/𝑘!, and share

用二项式定理展开：(1 + 1/𝑛)𝑛 是各项 ( 𝑛 𝑘 )/𝑛𝑘 对 𝑘 = 0、1、… 、𝑛 的和。把系数写成乘积形式 𝑛(𝑛 − 1) ⋯ (𝑛 − 𝑘 + 1)/𝑘!，再把

17 viii · 834


<!-- Page 26 -->
![page 26](images/image-017.png)
![page 26](images/image-018.png)
![page 26](images/image-019.png)
![page 26](images/image-020.png)

chapter 3

the 𝑘 factors of 𝑛 𝑘 among the 𝑘 factors on top:

分子上的 𝑘 个因子分到上面的 𝑘 个因子之中：

( 𝑛 𝑘 ) 1 𝑛 𝑘 = 1 𝑘! (1 − 1 𝑛 )(1 − 2 𝑛 ) ⋯ (1 − 𝑘 − 1 𝑛 ).

For 𝑛 = 100 the first terms are 1, 1, 0.495, 0.1617, 0.0392, just short of 1, 1, 1 2 , 1 6 , 1 24 . As 𝑛 grows, every factor 1 − 𝑗/𝑛 creeps up toward 1, so every term creeps up toward 1/𝑘!, and more terms join the sum. The values of (1 + 1/𝑛)𝑛 therefore rise toward

对 𝑛 = 100，前几项是 1、1、0.495、0.1617、0.0392，略小于 1、1、1 2、1 6、1 24。随着 𝑛 增长，每个因子 1 − 𝑗/𝑛 都向 1 爬升，所以每一项都向 1/𝑘! 爬升，而且更多的项加入求和。因此 (1 + 1/𝑛)𝑛 的值向

1 + 1 + 1 2! + 1 3! + 1 4! + ⋯ .

0 1 2 𝑒 3

figure 3.1. The series for 𝑒 (below), block by block against 1 + 1 + 1 2 + 1 4 + ⋯ (above). It stops short of 3, at 𝑒. This sum does not run away, for the factorial 𝑘! is a product of 𝑘 − 1 factors from 2 up to 𝑘, each at least 2, so 𝑘! ≥ 2𝑘−1 and 1/𝑘! ≤ 1/2𝑘−1. Everything after the first term is therefore at most

图 3.1. 𝑒 的级数（下方），与 1 + 1 + 1 2 + 1 4 + ⋯（上方）逐块对照。它在 3 之前停下来，停在 𝑒。这个和不会跑掉，因为阶乘 𝑘! 是从 2 到 𝑘 的 𝑘 − 1 个因子之积，每个至少为 2，所以 𝑘! ≥ 2𝑘−1 且 1/𝑘! ≤ 1/2𝑘−1。因此第一项之后的一切至多为

1 + 1 2 + 1 4 + 1 8 + ⋯ = 2,

and the whole stays below 3. Bernoulli reached ex actly this verdict: more than 2 and less than 3. Since every term rises toward its limit and the whole stays beneath a sum that settles, the com pound interest settles too, on the number

而整体保持在 3 以下。伯努利正是得出这样的判定：大于 2 而小于 3。由于每一项都向其极限上升，而整体又保持在一个收敛的和之下，复利也安定下来，落在那个数上

𝑒 = 1 + 1 + 1 2! + 1 3! + 1 4! + ⋯ = 2.718281828 … .

The series settles far faster than the interest does. Its partial sums run 2, 2.5, 2.6667, 2.7083, 2.7167, 2.71806, 2.71825, and ten terms give six correct decimals, where compounding a thousand times a year gives two. Euler was writing the number as 𝑒 by 1731, in a letter to Christian Goldbach, and in 1748 gave its value to twenty-three decimal places.

这个级数安定的速度远快于利息。它的部分和依次为 2、2.5、2.6667、2.7083、2.7167、2.71806、2.71825，十项就给出六位正确小数，而一年复利一千次才给出两位。到 1731 年，欧拉在给克里斯蒂安·哥德巴赫的一封信中已把这个数写作 𝑒，1748 年又给出了它的二十三位小数。

snowball
雪球

Change the rate of interest from one hundred percent to 𝑥, and the same argument goes through with 𝑥/𝑛 in place of 1/𝑛. The 𝑘-th term of the expansion of (1 + 𝑥/𝑛)𝑛 is

把利率从百分之百改成 𝑥，同样的论证照旧通过，只是用 𝑥/𝑛 代替 1/𝑛。(1 + 𝑥/𝑛)𝑛 展开式的第 𝑘 项是

𝑥 𝑘 𝑘! (1 − 1 𝑛 )(1 − 2 𝑛 ) ⋯ (1 − 𝑘 − 1 𝑛 ),

which approaches 𝑥 𝑘 /𝑘!, and the compounded amount approaches

它趋向 𝑥 𝑘 /𝑘!，而复利后的总额趋向

𝑒 𝑥 = 1 + 𝑥 + 𝑥 2 2! + 𝑥 3 3! + 𝑥 4 4! + ⋯

18


<!-- Page 27 -->
![page 27](images/image-021.png)
![page 27](images/image-022.png)

exponent ials

0 1 2 3 4 0 1 2 3 4

𝑥 𝑦

figure 3.2. The series for 𝑒 𝑥 times the series for 𝑒 𝑦 : a cell for each pair of terms, by power of 𝑥 (down) and of 𝑦 (across). The cells whose powers add to 3 make (𝑥 + 𝑦)3 /3!.

图 3.2. 𝑒 𝑥 的级数乘以 𝑒 𝑦 的级数：每一对项对应一个格子，按 𝑥 的幂向下、𝑦 的幂向右排列。幂次相加为 3 的那些格子构成 (𝑥 + 𝑦)3 /3!。

The series settles for every 𝑥, however large. Once 𝑘 exceeds 2|𝑥|, each term is the one before it times 𝑥/(𝑘 + 1), which is at most half in size, so the tail of the series is smaller than a sum of halvings and cannot run away. The name 𝑒 𝑥 claims that this is the 𝑥-th power of 𝑒, and the claim needs the law of exponents, 𝑒 𝑥 𝑒 𝑦 = 𝑒 𝑥+𝑦. Multiply the two series and collect the terms whose powers of 𝑥 and 𝑦 add up to 𝑛. They are

对每个 𝑥，无论多大，这个级数都收敛。一旦 𝑘 超过 2|𝑥|，每一项都是前一项乘以 𝑥/(𝑘 + 1)，其大小至多为一半，所以级数的尾巴小于一串逐次减半之和，不可能跑掉。名称 𝑒 𝑥 声称这是 𝑒 的 𝑥 次幂，而这一声称需要指数法则 𝑒 𝑥 𝑒 𝑦 = 𝑒 𝑥+𝑦。把两个级数相乘，收集 𝑥 和 𝑦 的幂次相加为 𝑛 的项。它们是

𝑛 ∑ 𝑘=0 𝑥 𝑘 𝑘! 𝑦 𝑛−𝑘 (𝑛 − 𝑘)! = 1 𝑛! 𝑛 ∑ 𝑘=0 𝑛! 𝑘! (𝑛 − 𝑘)! 𝑥 𝑘 𝑦 𝑛−𝑘 = (𝑥 + 𝑦)𝑛 𝑛! ,

by the binomial theorem once more. These are exactly the terms of the series for 𝑒 𝑥+𝑦 , so

再次由二项式定理得到。这些正是 𝑒 𝑥+𝑦 级数中的项，所以

𝑒 𝑥 𝑒 𝑦 = 𝑒 𝑥+𝑦 . The series obeys the law, and so it agrees with the powers of 𝑒 wherever powers already had a meaning, 𝑒 2 = 𝑒 ⋅ 𝑒 among them. It also gives a meaning where powers had none, to 𝑒 √2 or 𝑒 𝜋 , which no amount of repeated multiplication can reach. Since 𝑒 𝑥 𝑒 −𝑥 = 𝑒 0 = 1, and the series has only positive terms when 𝑥 ≥ 0, the exponential is positive for every 𝑥. How fast does it grow? Step from 𝑥 to 𝑥 + ℎ and use the law:

𝑒 𝑥 𝑒 𝑦 = 𝑒 𝑥+𝑦。这个级数遵守该法则，因此在幂原本已有意义的地方，它与 𝑒 的幂一致，其中包括 𝑒 2 = 𝑒 ⋅ 𝑒。它还在幂原本没有意义的地方给出意义，例如 𝑒 √2 或 𝑒 𝜋，那是无论怎样重复相乘都无法达到的。由于 𝑒 𝑥 𝑒 −𝑥 = 𝑒 0 = 1，且当 𝑥 ≥ 0 时级数只有正项，所以指数函数对每个 𝑥 都为正。它增长得多快？从 𝑥 走到 𝑥 + ℎ，利用该法则：

𝑒 𝑥+ℎ − 𝑒 𝑥 = 𝑒 𝑥 (𝑒ℎ − 1) = 𝑒𝑥 (ℎ + 𝑂(ℎ2 )).

The terms of𝑒 ℎ − 1 after the first are whiskers of whiskers: once|ℎ| is at most 1 they come

𝑒 ℎ − 1 中首项之后的各项都是须眉之须眉：一旦 |ℎ| 不超过 1，它们总共

to no more than ℎ 2 ( 1 2! + 1 3! + ⋯) = (𝑒 − 2) ℎ2 . The leading piece of the growth is 𝑒 𝑥 ⋅ ℎ. Over a short step, the exponential grows by its own height times the length of the step. On its graph, the tangent line at a point, the line through it that rises at the leading rate of growth, has a slope equal to the height of the point. The larger the exponential is, the faster it grows, in exact proportion.

不超过 ℎ 2 ( 1 2! + 1 3! + ⋯) = (𝑒 − 2) ℎ2。增长的主导部分是 𝑒 𝑥 ⋅ ℎ。在一小步上，指数函数按其自身高度乘以步长而增长。在它的图像上，某点处的切线——穿过该点、以主导增长率上升的直线——其斜率等于该点的高度。指数函数越大，它增长得越快，且恰好成正比。

natural
自然

The exponential climbs: for 𝑦 > 𝑥 the law gives 𝑒 𝑦 = 𝑒 𝑥 𝑒 𝑦−𝑥, and 𝑒 𝑦−𝑥 > 1 because its series begins 1 + (𝑦 − 𝑥)and adds only positive terms after that. It climbs past every height

指数函数在攀升：对 𝑦 > 𝑥，法则给出 𝑒 𝑦 = 𝑒 𝑥 𝑒 𝑦−𝑥，而 𝑒 𝑦−𝑥 > 1，因为其级数以 1 + (𝑦 − 𝑥) 开头，此后只加正项。它越过一切高度

19


<!-- Page 28 -->
![page 28](images/image-023.png)

chapter 3

as 𝑥 grows, and it sinks toward 0, without reaching it, as 𝑥 falls. Every positive number 𝑦 is therefore 𝑒 𝑥 for exactly one 𝑥, and that 𝑥 is the natural logarithm of 𝑦, written ln 𝑦:

随着 𝑥 增长，而当 𝑥 下降时它向 0 下沉却永不触及。因此每个正数 𝑦 恰对应一个 𝑥 使 𝑦 = 𝑒 𝑥，而这个 𝑥 就是 𝑦 的自然对数，记作 ln 𝑦：

𝑒 ln 𝑦 = 𝑦 for every 𝑦 > 0.

The logarithm undoes the exponential. Its graph is the graph of 𝑒 𝑥 with the roles of the two axes exchanged, the mirror image across the diagonal line 𝑦 = 𝑥 (Figure 3.3). So ln 1 = 0 and ln 𝑒 = 1, the logarithm is negative between 0 and 1, and it climbs without limit, though ever more slowly.

对数撤销指数函数。它的图像是把 𝑒 𝑥 的图像中两条坐标轴的角色互换，即关于对角线 𝑦 = 𝑥 的镜像（图 3.3）。所以 ln 1 = 0、ln 𝑒 = 1，对数在 0 与 1 之间为负，并且无止境地攀升，尽管越来越慢。

𝑒 𝑥

ln 𝑥

figure 3.3. The logarithm is the exponential reflected across the diagonal. Every law of the logarithm is a law of exponents read backward. Since 𝑒 ln 𝑎+ln 𝑏 = 𝑒 ln 𝑎 𝑒 ln 𝑏 = 𝑎𝑏, the number ln 𝑎 + ln 𝑏 is the one whose exponential is 𝑎𝑏: ln(𝑎𝑏) = ln 𝑎 + ln 𝑏.

图 3.3. 对数是关于对角线反射的指数函数。对数的每一条法则都是倒过来读的指数法则。由于 𝑒 ln 𝑎+ln 𝑏 = 𝑒 ln 𝑎 𝑒 ln 𝑏 = 𝑎𝑏，数 ln 𝑎 + ln 𝑏 就是其指数为 𝑎𝑏 的那个数：ln(𝑎𝑏) = ln 𝑎 + ln 𝑏。

In the same way ln(1/𝑎) = − ln 𝑎 and ln(𝑎𝑟 ) = 𝑟 ln 𝑎. The exponential turns addition into multipli cation, and the logarithm turns multiplication back into addition. John Napier published the first ta bles of logarithms in 1614, in a form a little different from this one, and for three centuries astronomers, navigators and engineers multiplied large numbers by looking up their logarithms, adding, and looking the sum up again. The trade outlived the tables: a machine that weighs a sentence of a thousand words multiplies a thousand probabilities, most of them small, and their product is smaller than any number a computer ordinarily stores, so the machine adds their logarithms instead. Ask of the logarithm what was asked of the exponential, how fast it grows, and the method of expansion has nothing to grip. The exponential yielded because its series could be multiplied out, while the logarithm has been given no series and was defined by undoing, which is a kind of composing: the logarithm followed by the exponential returns every positive number to where it started. How growth behaves when one function is followed by another has not been worked out, and until it is, the rate at which the logarithm grows stays open.

同样地 ln(1/𝑎) = − ln 𝑎 且 ln(𝑎𝑟 ) = 𝑟 ln 𝑎。指数函数把加法变成乘法，对数把乘法变回加法。约翰·纳皮尔在 1614 年发表了最早的对数表，形式与这里稍有不同，此后三个世纪里，天文学家、航海家和工程师通过查对数、相加、再反查和数来做大数的乘法。这门行当比对数表活得更久：一台衡量一个千字句子的机器要乘一千个概率，其中大多数很小，它们的乘积比计算机通常存储的任何数都小，于是机器改为把它们的对数相加。若向对数提出曾向指数提出的问题——它增长得多快——展开的方法就无从下手。指数之所以让步，是因为它的级数可以展开相乘；而对数没有得到任何级数，它是靠"撤销"来定义的，那是一种复合：对数之后接指数，会把每个正数送回原处。当一个函数之后接另一个函数时，增长如何表现，还没有被算出来；在算出来之前，对数增长的速率仍然悬而未决。

base rates
基准率

The logarithm settles the matter of other bases. Every positive number 𝑏 is 𝑒 ln 𝑏 , so 𝑏 𝑥 = (𝑒ln 𝑏 ) 𝑥 = 𝑒 𝑥 ln 𝑏 ,

对数解决了其他底数的问题。每个正数 𝑏 都是 𝑒 ln 𝑏，所以 𝑏 𝑥 = (𝑒ln 𝑏 ) 𝑥 = 𝑒 𝑥 ln 𝑏，

and 𝑏 𝑥 is the exponential with its input scaled by ln 𝑏: base 2 runs it at speed 0.693, base 10 at 2.303, and base 𝑒 at exactly 1. Scaling the input scales the growth. Step from 𝑥 to

而 𝑏 𝑥 就是输入被 ln 𝑏 缩放后的指数函数：底 2 以速度 0.693 运行它，底 10 以 2.303，底 𝑒 则恰为 1。缩放输入就缩放了增长。再次从 𝑥 走到

20


<!-- Page 29 -->
![page 29](images/image-024.png)

exponent ials

𝑥 𝑦 = 𝑏𝑥

𝑃

𝑃 ′

𝑄 ′ 𝑄

figure 3.4. 𝑄𝛲 and 𝑄 ′𝛲 ′ are in the ratio 𝑒, for every base and every 𝑄.

图 3.4. 对任意底数和任意 𝑄，𝑄𝛲 与 𝑄 ′𝛲 ′ 之比皆为 𝑒。

𝑥 + ℎ once more, writing 𝑐 for ln 𝑏:

𝑥 + ℎ，记 𝑐 为 ln 𝑏：

𝑒 𝑐(𝑥+ℎ) − 𝑒 𝑐𝑥 = 𝑒 𝑐𝑥 (𝑒𝑐ℎ − 1) = 𝑒𝑐𝑥(𝑐 ℎ + 𝑂(ℎ2 )),

whose leading piece is 𝑒 𝑐𝑥 ⋅ 𝑐 ℎ. Over a short step, 𝑏 𝑥 grows by its height times ln 𝑏 times the length of the step. The factor can be measured without knowing that it is a logarithm: with ℎ = 0.001, the quotient (2ℎ − 1)/ℎ is 0.6934 and (3ℎ − 1)/ℎ is 1.0992, against ln 2 = 0.6931 and ln 3 = 1.0986. Every base grows in proportion to its height, and 𝑒 is the one base whose constant of proportion is 1, the one that needs no conversion factor; this is the sense in which it is natural. The number 𝜋 is a ratio: the circumference of a circle divided by its diameter, the same for every circle, however large or small. The number 𝑒 is a ratio too, and the figure that carries it is the graph of any exponential at all. Take the graph of 𝑦 = 𝑏𝑥 for any positive base 𝑏 other than 1 (Figure 3.4). Choose a point 𝑄 on the axis, at 𝑥 = 𝑞, and let 𝑃 be the point of the graph directly above it, at height 𝑏 𝑞 . Draw the tangent to the graph at 𝑃 and follow it down to the axis, where it lands at a point 𝑄 ′ , and let 𝑃 ′ be the point of the graph directly above 𝑄 ′ . Then

其主导部分是 𝑒 𝑐𝑥 ⋅ 𝑐 ℎ。在一小步上，𝑏 𝑥 按其高度乘以 ln 𝑏 再乘以步长而增长。这个因子可以不靠知道它是对数就测出来：取 ℎ = 0.001，商 (2ℎ − 1)/ℎ 是 0.6934，(3ℎ − 1)/ℎ 是 1.0992，而 ln 2 = 0.6931、ln 3 = 1.0986。每一个底都按其高度成比例增长，而 𝑒 是那个比例常数为 1 的底，是无需换算因子的那一个；这就是它"自然"的意义。数 𝜋 是一个比值：圆的周长除以直径，对任何圆都一样，无论大小。数 𝑒 也是一个比值，而承载它的图形是任意一个指数函数的图像。取任意正底 𝑏（不等于 1）时 𝑦 = 𝑏𝑥 的图像（图 3.4）。在轴上选一点 𝑄，位于 𝑥 = 𝑞，令 𝑃 为图像上正上方的点，高度为 𝑏 𝑞。在 𝑃 处作图像的切线，沿它向下直到轴，落在点 𝑄 ′ 处，再令 𝑃 ′ 为图像上正位于 𝑄 ′ 上方的点。于是

|𝑄𝑃| |𝑄′𝑃′ | = 𝑒

whatever the base, and wherever 𝑄 is chosen. The proof is short. The growth of 𝑏 𝑥 is its height times ln 𝑏, so the tangent at 𝑃 has slope 𝑏 𝑞 ln 𝑏, and a line with that slope, starting at height 𝑏 𝑞 , reaches the axis after a horizontal run of 𝑏 𝑞 /(𝑏𝑞 ln 𝑏) = 1/ ln 𝑏. The point 𝑄 ′ therefore sits at 𝑞 − 1/ ln 𝑏, the same distance from 𝑄 wherever 𝑄 is, and

无论底是什么、𝑄 选在哪里。证明很短。𝑏 𝑥 的增长是其高度乘以 ln 𝑏，所以 𝑃 处的切线斜率为 𝑏 𝑞 ln 𝑏，而一条具有该斜率、从高度 𝑏 𝑞 出发的直线，在水平走过 𝑏 𝑞 /(𝑏𝑞 ln 𝑏) = 1/ ln 𝑏 后到达轴。因此点 𝑄 ′ 位于 𝑞 − 1/ ln 𝑏 处，无论 𝑄 在哪里，它与 𝑄 的距离都相同，并且

|𝑄′𝑃 ′ | = 𝑏 𝑞−1/ ln 𝑏 = 𝑏𝑞 ⋅ 𝑒 −(ln 𝑏)/(ln 𝑏) = 𝑏 𝑞 𝑒 . For base𝑒the run is exactly 1. For a base less than 1 the graph falls, ln 𝑏 is negative, and the tangent reaches the axis ahead of 𝑄 rather than behind it, yet the ratio of the two heights is still 𝑒.

|𝑄′𝑃 ′ | = 𝑏 𝑞−1/ ln 𝑏 = 𝑏𝑞 ⋅ 𝑒 −(ln 𝑏)/(ln 𝑏) = 𝑏 𝑞 𝑒。对底 𝑒，这段水平距离恰为 1。对小于 1 的底，图像下降，ln 𝑏 为负，切线在 𝑄 前方而非后方到达轴，然而两个高度之比仍是 𝑒。

21


<!-- Page 30 -->

chapter 3

Neither ratio depends on size, which is why each is a number and not a measurement. The circle measured against its diameter gives 𝜋 at every size; the exponential measured against its own tangent gives 𝑒 at every base and every point.

两个比值都不依赖于大小，这正是每个都是数而非测量量的原因。圆相对于其直径给出 𝜋，在任何大小下都一样；指数函数相对于其自身的切线给出 𝑒，在任何底和任何点都一样。

omn ivore
杂食者

The series for 𝑒 𝑥 asks very little of 𝑥. It must be possible to multiply 𝑥 by itself, to divide the result by a whole number, and to add the results up. Feed it −1, and it returns

𝑒 𝑥 的级数对 𝑥 要求极少。只要求能把 𝑥 自乘、把结果除以一个整数、再把结果加起来。喂给它 −1，它返回

1 − 1 + 1 2 − 1 6 + 1 24 − ⋯ = 0.36787 … ,

which is 1/𝑒, though nothing in the series was told about negative exponents or reciprocals. Feed it 1 2 and it returns √𝑒 = 1.6487 …. Feed it 𝜋, and its terms 𝜋 𝑚 /𝑚! are, one by one, the volumes of the balls of radius 1 in dimensions 0, 2, 4, 6, …, so that 𝑒 𝜋 = 23.1406 … is the volume of all of them together, though nothing in the series knows about balls. The series cares nothing for where its input came from or what it means, only that it can be multiplied and added. Every input fed to it so far has been a real number, though nothing in the series mandates this tradition.

这就是 1/𝑒，尽管级数中没有任何地方被告知负指数或倒数。喂给它 1 2，它返回 √𝑒 = 1.6487 …。喂给它 𝜋，它的各项 𝜋 𝑚 /𝑚! 逐一就是维度 0、2、4、6、… 中半径为 1 的球的体积，于是 𝑒 𝜋 = 23.1406 … 就是它们全体的体积，尽管级数对球一无所知。这个级数根本不在乎输入来自哪里、意味着什么，只在乎它能否相乘和相加。迄今喂给它的每个输入都是实数，尽管级数中没有任何东西强制这一传统。

22


<!-- Page 31 -->

4
