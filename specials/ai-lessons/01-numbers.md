# Numbers
数字

T his is a book about forms transforming: images into numbers, numbers into judgments, judgments into words. Machines can carry out such computations at rates beyond count, but the Mathematics that animates it all is largely ancient. The algebraic and geometric patterns were in place long before the first computers were constructed. Two questions stand at the start of the path.

这是一本关于形式变换的书：图像变成数字，数字变成判断，判断变成文字。机器能以不可胜数的速度执行这类计算，但驱动这一切的数学却大多古老。早在第一台计算机被造出来之前，代数与几何的模式就已就位。道路的起点矗立着两个问题。

What is mathematics? What is machine intelligence?

什么是数学？什么是机器智能？

For the first there is a working answer: Mathematics is the science of patterns.1 Arithmetic studies the patterns of number, geometry the patterns of shape, algebra the patterns of operation, calculus the patterns of change, dynamics the patterns of behavior, and probability the patterns of chance. The branches of the subject are less the accidents of history and more the facets of a diamond, each reflecting all the others internally and eternally. Some patterns lie in plain view and some – like primes – are subtle and show themselves only to those who have learned to look with discipline. The second question is more opaque, as intelligence has resisted definition so long as the word has been used. Asked of a machine, though, it narrows to something that can be attempted: what is a machine doing when it displays intelligent behavior? One working answer is this: when a machine transports a pattern to cases it has not encountered, it does so by learning. A machine intelligence extracts patterns from facts, rather than reading off rules. Consider a handwritten digit: there is no sure rule that splits a scribbled four from nine, as the loop may close, the stem may lean, and each hand is its own. Scanned at modest resolution, each digit transforms to a grid of 28 × 28 grey levels, which is to say a list of 784 numbers, and a stack of sixty thousand such lists, inspected by eye, is chaos. Yet a machine shown those lists, each tagged with the digit it depicts, can learn to read, nearly error-free. The intelligence evolved, a product of learning.

对于第一个问题，有一个可用的答案：数学是模式的科学。1 算术研究数的模式，几何研究形状的模式，代数研究运算的模式，微积分研究变化的模式，动力学研究行为的模式，概率研究机会的模式。这门学科的分支与其说是历史的偶然，不如说是一颗钻石的各个切面，每一个都在内部永恒地映照着其他所有切面。有些模式一目了然，有些——比如素数——则很微妙，只向那些学会以纪律的眼光去看的人显现。第二个问题更加晦暗，因为自从“智能”这个词被使用以来，它就一直抗拒定义。不过，一旦向机器提出这个问题，它就收窄为某种可以尝试的东西：当一台机器表现出智能行为时，它到底在做什么？一个可用的答案是：当机器把一种模式迁移到它未曾遇到的情形时，它是靠学习做到的。机器智能从事实中提取模式，而不是照搬规则。考虑一个手写数字：并没有确定的规则能把潦草写就的 4 和 9 区分开，因为圈可能闭合，竖可能倾斜，而且每个人的笔迹都自成一家。在以适中的分辨率扫描后，每个数字变成 28 × 28 的灰度网格，也就是一张含 784 个数的列表；而六万张这样的列表堆在一起，用肉眼看去便是一团混沌。然而，给机器看这些列表（每一张都标注了它所描绘的数字），它就能学会识别，几乎不出错。这种智能是演化出来的，是学习的产物。

1G. H. Hardy (1940): “A mathematician, like a painter or a poet, is a maker of patterns”.

1G. H. 哈代（1940）：“数学家如同画家或诗人，是模式的创造者”。

3 i · 7


<!-- Page 12 -->
![page 12](images/image-003.png)
![page 12](images/image-004.png)

chapter 1

28 × 28 784

figure 1.1. A digit read row by row into 784 numbers, one grey level to an entry. Taken together, the two answers describe one activity from antipodes. Mathematics supplies the structures, number and space and change and chance; while a learning machine senses those structures at work in data unadorned. A mathematician names a pattern and proves that it must hold; a learning machine approximates a pattern and is judged answer by answer, with no proof that the next one will be right. Mathematics supplies the patterns, and learning evolves to etch them. This book stands where the two meet, and it puts to the machines a mathematician’s question: why does this work? Answering this takes the entire text, which ends at the machines that now write messages, poems, and books. Every machine in this book learns by adjusting numbers, and so the place to begin is the numbers themselves, which are stranger than grade school suggests.

图 1.1. 一个数字被逐行读取为 784 个数，每个灰度对应一项。把两个答案合在一起，它们从截然相反的两端描述了同一种活动。数学提供结构——数、空间、变化与机会；而学习机器则在未经修饰的数据中感知这些结构在起作用。数学家命名一种模式并证明它必然成立；学习机器则逼近一种模式，并被逐个答案地评判，却无法证明下一个答案一定正确。数学提供模式，而学习通过演化把它们铭刻下来。本书正站在二者相遇之处，并向机器提出一个数学家的问题：这为什么行得通？回答这个问题需要整本书，而本书最终抵达那些如今会写消息、诗歌和书籍的机器。本书中的每一台机器都靠调整数字来学习，因此起点正是数字本身——它们比小学所暗示的要奇怪得多。

stumbl ing blocks
绊脚石

Every number on the keys of a calculator was once a novelty, and not infrequently called absurd by the very people who were using it. Zero began as a mark for an empty place, the way of telling 25 from 205, and only later became a number in its own right. In the year 628 the astronomer Brahmagupta defined it as what remains when a number is taken from itself, and he wrote down rules for calculating with it, alongside rules for two kinds of quantity that he called fortunes and debts:

计算器按键上的每一个数都曾是新奇之物，而且常常被使用它的人称为荒谬。零最初只是空位的记号，用来区分 25 和 205，后来才成为一个独立的数。公元 628 年，天文学家婆罗门笈多把它定义为一个数从自身中减去后所剩下的东西，并写下了用它计算的规则，同时还写下了他称为“财产”和“债务”的两种量的规则：

A debt minus zero is a debt. A fortune minus zero is a fortune. Zero minus zero is a zero. … The product or quotient of two debts is one fortune.

债务减零仍是债务。财产减零仍是财产。零减零是零。……两个债务的乘积或商是一份财产。

His fortunes and debts are the positive and negative numbers, and his last rule is the one every student meets as minus times minus is plus, stated centuries ago. He got one rule wrong, declaring zero divided by zero to be zero, when in fact every number would serve equally well as that quotient, so that none is chosen and the quotient is left undefined. Europe was slower to accept the debts. Cardano, in 1545, called the negative solutions of his equations fictitious, and Descartes, in 1637, still called them false. The diagonal of a square was worse. The Pythagoreans of the sixth and fifth centuries BC held that whole numbers and their ratios account for everything, and the diagonal of a square of side 1 refuses to be accounted for. By the theorem that bears their name, its length 𝑑 satisfies 𝑑 2 = 12 + 12 = 2, so that 𝑑 = √2, and √2 is no ratio of whole numbers. Suppose it were, with √2 = 𝑝/𝑞 and the fraction in lowest terms, so that 𝑝 and 𝑞 are not both even. Squaring gives 𝑝 2 = 2𝑞2 , so 𝑝 2 is even. The square of an odd number is odd,

他所说的财产和债务就是正数和负数，而他最后一条规则正是每个学生都遇到的“负负得正”，只不过早在几百年前就已陈述。他弄错了一条规则，宣称零除以零等于零；而事实上，任何数都可以同样充当这个商，于是不作选择，商便保持未定义。欧洲接受“债务”要慢一些。卡尔达诺在 1545 年把他方程的负解称为虚构的，笛卡尔在 1637 年仍称它们为虚假的。正方形的对角线更糟。公元前六世纪和五世纪的毕达哥拉斯学派认为，整数及其比值可以解释一切，而边长为 1 的正方形的对角线却拒绝被解释。根据以他们命名的定理，其长度 𝑑 满足 𝑑 2 = 12 + 12 = 2，于是 𝑑 = √2，而 √2 并不是整数的比值。假设它是，设 √2 = 𝑝/𝑞 且分数已约至最简，于是 𝑝 和 𝑞 不同时为偶数。平方得 𝑝 2 = 2𝑞2，所以 𝑝 2 是偶数。奇数的平方是奇数，

4


<!-- Page 13 -->

numbers

so 𝑝 itself is even, 𝑝 = 2𝑟. Then 4𝑟2 = 2𝑞2 , so 𝑞 2 = 2𝑟2 is even, and 𝑞 is even as well. Both are even, which the lowest terms forbade, and no such fraction exists.

所以 𝑝 本身是偶数，𝑝 = 2𝑟。于是 4𝑟2 = 2𝑞2，故 𝑞 2 = 2𝑟2 是偶数，𝑞 也是偶数。两者皆为偶数，这被最简分数所禁止，因此这样的分数并不存在。

1 1 √2

figure 1.2. The diagonal of the unit square. A number that is not a ratio is called irrational, which means nothing worse than that, though the other sense of the word has been hard to shake. Ancient writers, centuries after the fact and in versions that do not agree, tell of a Pythagorean drowned at sea for revealing such numbers to outsiders. The story is probably untrue; the numbers are not. The square root of a negative number was perhaps the most resisted of all. The square of every real number is posi tive or zero, so 𝑥 2 + 1 = 0 has no real solution, and for most of history the right response to such an equation was to give up. The sixteenth century witnessed a different approach. Applied to 𝑥 3 = 15𝑥 + 4, the formula for the cubic that Cardano published in 1545 gives

图 1.2. 单位正方形的对角线。不是比值的数称为无理数，这个名称的含义仅此而已，并无更坏的意思，尽管这个词另一种含义一直难以摆脱。古代作者在事发数百年之后、以彼此不一致的版本讲述说，有位毕达哥拉斯学派成员因向外人泄露这类数而溺死于海上。这个故事大概不真；这些数却是真的。负数的平方根也许是最受抵制的。每个实数的平方都是正数或零，所以 𝑥 2 + 1 = 0 没有实数解，而在大部分历史中，对付这类方程的正确做法就是放弃。十六世纪出现了另一种做法。把卡尔达诺 1545 年发表的三次方程公式用于 𝑥 3 = 15𝑥 + 4，得到

𝑥 = 3√2 + √−121 + 3√2 − √−121,

although the equation has the plain solution 𝑥 = 4, as 4 3 = 64 = 15 ⋅ 4 + 4 confirms. In 1572 Rafael Bombelli showed how the two answers agree. Treat √−1 as a number that obeys the usual rules, with (√−1)2 = −1, and expand:

尽管该方程有明显的解 𝑥 = 4，因为 4 3 = 64 = 15 ⋅ 4 + 4 可以验证。1572 年，拉斐尔·邦贝利展示了这两个答案如何一致。把 √−1 当作一个遵守通常规则、且 (√−1)2 = −1 的数，然后展开：

(2 + √−1 ) 3 = 8 + 12√−1 − 6 − √−1 = 2 + 11√−1 = 2 + √−121.

The first cube root is therefore 2 + √−1, the second is 2 − √−1 in the same way, and their sum is 4. The road to a real answer ran through the square roots of negative numbers and came out the other side. Bombelli confessed that the idea had seemed to him at first “based more on sophism than on truth.” Descartes named such quantities imaginary, and the name was not a compliment. The modern resolution is a decree. Let 𝑖 be a number whose square is −1,

因此第一个立方根是 2 + √−1，同理第二个是 2 − √−1，它们的和是 4。通往实数答案的道路穿过了负数的平方根，并从另一侧走了出来。邦贝利承认，这个想法起初在他看来“与其说基于真理，不如说基于诡辩”。笛卡尔把这类量命名为“虚数”，这名字并非赞美。现代的解决办法是一道法令：令 𝑖 为一个平方等于 −1 的数，

𝑖 2 = −1,

and let it obey every rule of arithmetic that it can. Then 𝑥 2 + 1 = (𝑥 + 𝑖)(𝑥 − 𝑖), and the

并让它尽可能遵守每一条算术规则。于是 𝑥 2 + 1 = (𝑥 + 𝑖)(𝑥 − 𝑖)，而那个

equation that had no solution has two, 𝑖and −𝑖. Nothing in arithmetic breaks. The name imaginary survives, though 𝑖 is no more make-believe than −1, which also once stood for a quantity that nobody could hold.

原本无解的方程有了两个解，𝑖 和 −𝑖。算术中没有任何东西被破坏。“虚数”这个名字留存了下来，尽管 𝑖 并不比 −1 更虚妄——后者也曾代表一种无人能握在手中的量。

rungs
梯级

The stumbling blocks line up. Begin with the natural numbers,

这些绊脚石排成一列。从自然数开始，

ℕ = {0, 1, 2, 3, … },

5


<!-- Page 14 -->

chapter 1

the counting numbers together with zero, among which any two can be added or mul tiplied and the answer is again a natural number.2 Subtraction is another matter, since 3 − 5 has no answer among the natural numbers. Insist on subtraction anyway, and the answers force the negative numbers, 3 − 5 and its kind, which together with the natural numbers make the integers ℤ. Among the integers, addition, subtraction, and multipli cation cohabit, but division splits, since 2 ÷ 3 has no answer in ℤ. Insisting on division yields fractions, the rational numbers ℚ. Among the fractions square roots fail, since no integer ratio squares to 2, and insisting on such gives an irrational. Square roots alone do not complete the line. The number 𝜋, the ratio of a circle’s circumference to its diameter, is a root of no polynomial equation with integer coefficients, as Ferdinand von Lindemann proved in 1882, so that no amount of insisting on roots will ever reach it. The real numbers ℝ are therefore taken all at once: every infinite decimal is a real number, and the reals fill the number line with no gaps at all. Among the reals, finally, the square roots of negative numbers fail, and insisting on them gives 𝑖 and, with it, the complex numbers, all the 𝑎 + 𝑏𝑖 with 𝑎 and 𝑏 real:

即用来计数的数连同零，其中任意两个都可以相加或相乘，结果仍是自然数。2 减法则是另一回事，因为 3 − 5 在自然数中没有答案。倘若坚持要做减法，答案就会逼出负数，如 3 − 5 之类，它们与自然数一起构成整数 ℤ。在整数中，加、减、乘可以共存，但除法却行不通，因为 2 ÷ 3 在 ℤ 中没有答案。坚持除法就产生分数，即有理数 ℚ。在分数中平方根失效了，因为没有哪个整数比值的平方等于 2，坚持开方就得到一个无理数。仅有平方根还不足以补全这条数轴。数 𝜋，即圆周长与直径之比，不是任何整系数多项式方程的根，正如费迪南德·冯·林德曼在 1882 年所证明的，因此无论怎样坚持开方都永远无法达到它。于是实数 ℝ 被一次性地全盘引入：每一个无限小数都是实数，实数毫无空隙地填满了整条数轴。最后，在实数中负数的平方根失效了，坚持开方就得到 𝑖，并随之得到复数——所有 𝑎 + 𝑏𝑖，其中 𝑎 和 𝑏 为实数：

ℂ = { 𝑎 + 𝑏𝑖 ∶ 𝑎, 𝑏 ∈ ℝ }.

Each rung contains the one below it,

每一级都包含它下面那一级，

ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ,

and each was reached identically, insisting on an operation previously forbidden.

而抵达每一级的方式都如出一辙：坚持做一种先前被禁止的运算。

−2 −1 0 1 2 𝑖

figure 1.3. The number 𝑖, set apart from the real line. Something was kept at every step. The new num bers add and multiply by the old laws, 𝑎 + 𝑏 = 𝑏 + 𝑎 and 𝑎𝑏 = 𝑏𝑎,(𝑎𝑏)𝑐 = 𝑎(𝑏𝑐), 𝑎(𝑏 + 𝑐) = 𝑎𝑏 + 𝑎𝑐, with 0 and 1 playing their old parts, and that is what made the newcomers acceptable in the end, since a system that broke the laws of arithmetic would hardly deserve to be called a number system. The complex numbers are the first rung to give something up: they cannot be put in order. Among the reals one number either exceeds another or does not, and the order respects arithmetic, in that a positive number times a positive number is positive; the square of any nonzero real is therefore positive. If the complex numbers could be ordered in the same way, then whichever of 𝑖 and −𝑖 counted as positive would have a positive square. That square is −1, while 1 = 12 is positive too, and two positive numbers cannot add to 0. No complex number is larger than another. What the complex numbers gain is space. Where on the number line does 𝑖 lie? Nowhere. Every point of the line is positive, negative, or zero, and the square of each is

图 1.3. 数 𝑖，被安置在实数轴之外。每一步都保留了某些东西。新数按照旧法则做加法和乘法，𝑎 + 𝑏 = 𝑏 + 𝑎 以及 𝑎𝑏 = 𝑏𝑎、(𝑎𝑏)𝑐 = 𝑎(𝑏𝑐)、𝑎(𝑏 + 𝑐) = 𝑎𝑏 + 𝑎𝑐，0 和 1 扮演它们旧有的角色；正是这一点最终使新来者被接受，因为一个破坏算术法则的系统很难配称为数系。复数是第一级有所放弃的台阶：它们无法被排序。在实数中，一个数要么大于另一个，要么不大于，而且这种次序尊重算术——正数乘正数仍为正数；因此任何非零实数的平方都是正的。如果复数也能以同样方式排序，那么 𝑖 和 −𝑖 中无论哪个算作正数，其平方都应为正。而那个平方是 −1，同时 1 = 12 也是正的，两个正数不可能相加得 0。所以没有一个复数比另一个大。复数所获得的是空间。在数轴上 𝑖 位于何处？哪里也不在。数轴上的每一点或为正、或为负、或为零，而每一点的平方都是

2Not every book agrees on the first of them: many start ℕ at 1 and leave zero out, so a reader who meets ℕ elsewhere should check which convention is in force. Here zero is in, as the answer to how many? when there is nothing to count.

2并非每本书都同意其中第一条：许多书把 ℕ 从 1 开始而把零排除在外，因此在别处遇到 ℕ 的读者应当查明采用的是哪种约定。这里零包含在内，因为当没有东西可数时，它是“有多少？”这个问题的答案。

6


<!-- Page 15 -->
![page 15](images/image-005.png)
![page 15](images/image-006.png)

numbers

positive or zero, never −1. So 𝑖 is placed off the line altogether, as a point of its own, set one unit above 0. It does not come alone, since its multiples 2𝑖, −7𝑖, and 𝑖/3 are numbers as well, and none of them lies on the real line either. The numbers 𝑏𝑖, with 𝑏 real, are the imaginary numbers, and they make up a second line, which would be utterly separate from the first but for a single point: 0 ⋅ 𝑖 = 0, so the imaginary line must pass through the zero of the real line, and there the two lines cross.

正数或零，绝不是 −1。于是 𝑖 被完全放在数轴之外，作为一个独立的点，位于 0 上方一个单位处。它并非独自而来，因为它的倍数 2𝑖、−7𝑖 和 𝑖/3 也都是数，而且它们同样不在实数轴上。形如 𝑏𝑖（𝑏 为实数）的数是虚数，它们构成第二条数轴；若不是因为一个点，这第二条轴会与第一条完全分离：0 ⋅ 𝑖 = 0，所以虚轴必须经过实数轴的零点，两条轴就在那里相交。

−1 1 𝑖

−𝑖 2 2 + 𝑖

figure 1.4. The complex number 𝑎 + 𝑏𝑖 as the point (𝑎, 𝑏). Two lines crossing at zero suggest the axes of a plane. Draw the imaginary line upright through 0, and the complex number 𝑎+𝑏𝑖 becomes the point(𝑎, 𝑏), which lies 𝑎 units along the real axis and 𝑏 units up. The real numbers are the horizontal axis, 𝑖 sits one unit above 0, and −𝑖 one unit below. Caspar Wessel published this picture in 1799 and Jean-Robert Argand in 1806, and Gauss, who seems to have known it for decades, published it in 1831 with the remark that the obscurity surrounding these numbers lay in their names and not in their substance.

图 1.4. 复数 𝑎 + 𝑏𝑖 即点 (𝑎, 𝑏)。两条在零点相交的直线提示了一个平面的坐标轴。把虚轴竖直地画过 0，复数 𝑎+𝑏𝑖 就成为点 (𝑎, 𝑏)，它沿实轴方向距原点 𝑎 个单位、向上 𝑏 个单位。实数是水平轴，𝑖 位于 0 上方一个单位，−𝑖 位于下方一个单位。卡斯帕·韦塞尔在 1799 年发表了这幅图，让-罗贝尔·阿尔冈在 1806 年发表，而高斯似乎早已知道它几十年，于 1831 年发表，并评论说这些数周围的晦暗来自它们的名称，而非其实质。

al iases
别名

Gauss’s point, that a name can obscure the object it wraps, applies to numbers far tamer than 𝑖.

高斯的观点——一个名称会遮蔽它所包裹的对象——适用于比 𝑖 温顺得多的数。

0 1 2 3 4 6 6 9 218 327

0.666 …

figure 1.5. Five names for one point. The fraction 2 3 has many names: 4 6 , 6 9 , 218 327 , and endlessly more. Two fractions 𝑎 𝑏 and 𝑐 𝑑 name the same number exactly when 𝑎𝑑 = 𝑏𝑐, so that 2 3 and 6 9 agree because 2 ⋅ 9 = 3 ⋅ 6. A pair of integers is a name, and the number is what all of its names have in common. Decimals are names of another kind. The deci mal 0.666 … is shorthand for an infinite sum,

图 1.5. 同一个点的五个名称。分数 2 3 有许多名称：4 6、6 9、218 327，而且还有无穷多个。两个分数 𝑎 𝑏 和 𝑐 𝑑 恰好命名同一个数，当且仅当 𝑎𝑑 = 𝑏𝑐，因此 2 3 和 6 9 相等，因为 2 ⋅ 9 = 3 ⋅ 6。一对整数就是一个名称，而数是它所有名称的共同之处。小数是另一种名称。小数 0.666 … 是一个无穷和的简写，

0.666 … = 6 10 + 6 100 + 6 1000 + ⋯ ,

and the sum means the number that its partial sums 0.6, 0.66, 0.666, … close in on. They converge to 2 3 : after 𝑛 sixes the gap is exactly 2 3 ⋅ 10−𝑛, which shrinks tenfold with each new digit and eventually falls below any positive number one cares to name. In the same way 1 9 = 0.111 …, and then, in three lines, 1 9 = 0.111 … 9 ⋅ 1 9 = 9 × 0.111 … 1 = 0.999 …

而这个和指的是其部分和 0.6、0.66、0.666、… 逐渐逼近的那个数。它们收敛于 2 3：经过 𝑛 个 6 之后，差距恰为 2 3 ⋅ 10−𝑛，它每添一位数字就缩小十倍，最终低于人们愿意说出的任何正数。同样地，1 9 = 0.111 …，于是，三行之内，1 9 = 0.111 … 9 ⋅ 1 9 = 9 × 0.111 … 1 = 0.999 …

The usual protest is that 0.999 … falls just short of 1: but short by how much? After 𝑛 nines the gap is 10−𝑛, and the infinite decimal stops at no 𝑛, so that no positive gap remains;

通常的抗议是 0.999 … 恰好差一点到 1：但差多少呢？经过 𝑛 个 9 之后，差距是 10−𝑛，而这个无限小数不停在任何 𝑛 上，所以并不留下任何正的差距；

7


<!-- Page 16 -->

chapter 1

two numbers whose difference is smaller than every positive number are the same number. Every decimal that ends has such a twin, as 0.5 = 0.4999 … and 2.37 = 2.36999 …, and this is the only way a number can have two decimal names. Nothing in all this depends upon ten. Numbers can be named in any base, and the base that matters most for machines is two, whose only digits are 0 and 1. In base two the places after the point are worth halves, quarters, eighths and so on, each half the one before, so that

两个之差小于任何正数的数就是同一个数。每一个有限小数都有这样一个孪生兄弟，比如 0.5 = 0.4999 … 和 2.37 = 2.36999 …，而这是一个数拥有两个小数名称的唯一方式。这一切都不依赖于十。数可以用任何进制来命名，而对机器最重要的进制是二进制，它只有 0 和 1 两个数字。在二进制中，小数点后的各位依次表示二分之一、四分之一、八分之一等等，每一位都是前一位的一半，于是

(0.1)2 = 1 2 , (0.11)2 = 1 2 + 1 4 = 3 4 , (0.101)2 = 1 2 + 1 8 = 5 8 ,

where the subscript says which base is meant. A string of ones that never ends is the binary twin of 0.999 …: (0.111 …)2 = 1 2 + 1 4 + 1 8 + ⋯ = 1,

其中下标表明所指的是哪种进制。一串永不终止的 1 是 0.999 … 的二进制孪生兄弟：(0.111 …)2 = 1 2 + 1 4 + 1 8 + ⋯ = 1，

since after 𝑛 ones the gap to 1 is exactly 2 −𝑛, which halves with each new digit and falls below any positive number one cares to name. Base two has its twins as well, (0.1)2 = (0.0111 …)2 among them. A number is not its name.

因为经过 𝑛 个 1 之后，与 1 的差距恰为 2 −𝑛，它每添一位数字就减半，并低于人们愿意说出的任何正数。二进制也有它的孪生兄弟，其中包括 (0.1)2 = (0.0111 …)2。数不等于它的名称。

unspeakable
不可言说

1 3

2 6 4 5 1

4

8 2 5 7

0

figure 1.6. Dividing 1 by 7. Each arrow takes a remainder 𝑟 to 10𝑟 and removes as many sevens as its digit. The remainders cycle, and 142857 repeats. Long division tells which decimals belong to fractions. Di viding by 𝑞 leaves, at each step, one of only 𝑞 possible re mainders, so some remainder must eventually recur, and from then on the digits repeat: 1 7 = 0.142857 142857 …, with the block 142857 forever. The reverse holds too, and every decimal that settles into a repeating block names a frac tion. The rational numbers are the decimals that repeat. The irrationals are the rest, the decimals that never settle, and √2 = 1.41421356 … is one of them. Which kind is more common? The fractions seem to be everywhere, since between any two different real numbers, however close, there lies a fraction: cut off the decimal of the smaller one far enough out, raise its last digit by one, and it lands in between. Yet the rationals take up no room at all. List the fractions from 0 to 1 by the size of their denominators,

图 1.6. 用 1 除以 7。每个箭头把余数 𝑟 变为 10𝑟，并减去与其位数相应个数的 7。余数循环出现，142857 不断重复。长除法告诉我们哪些小数属于分数。除以 𝑞 时，每一步只留下 𝑞 个可能余数中的一个，所以某个余数最终必然重现，从那以后数字便开始循环：1 7 = 0.142857 142857 …，其中 142857 这一块永远重复。反过来也成立，每一个最终进入循环块的小数都命名一个分数。有理数就是循环小数。无理数是其余的那些，即永不进入循环的小数，√2 = 1.41421356 … 就是其中之一。哪一种更常见？分数似乎无处不在，因为在任意两个不同的实数之间，无论多么接近，都有一个分数：把较小数的小数展开在足够远处截断，将其末位加一，它就落在两者之间。然而有理数却不占任何空间。按分母大小把 0 到 1 之间的分数列出来，

0, 1, 1 2 , 1 3 , 2 3 , 1 4 , 3 4 , 1 5 , … ,

skipping any already listed under another name, so that each appears once in the list. Fix a small length 𝜀 > 0, as tiny as one wants. Cover the first fraction by an interval of length 𝜀/2, the second by an interval of length 𝜀/4, the third by 𝜀/8, and so on, each interval half as long as the one before (Figure 1.7). Every fraction is covered, and the intervals have a

跳过任何已用另一名称列出过的分数，使每个分数在列表中只出现一次。固定一个很小的长度 𝜀 > 0，想多小就多小。用长度为 𝜀/2 的区间覆盖第一个分数，用长度为 𝜀/4 的区间覆盖第二个，用 𝜀/8 覆盖第三个，依此类推，每个区间都是前一个的一半（图 1.7）。每个分数都被覆盖，而这些区间的

8


<!-- Page 17 -->

numbers

0 1 1 2 1 3 2 3 1 4 3 4 figure 1.7. The listed fractions under halving intervals, whose total is less than twice the first.

0 1 1 2 1 3 2 3 1 4 3 4 图 1.7. 列出的分数位于逐次减半的区间之下，其总长度小于第一个区间的两倍。

total length of at most

总长度至多为

𝜀 2 + 𝜀 4 + 𝜀 8 + ⋯ = 𝜀 ( 1 2 + 1 4 + 1 8 + ⋯) = 𝜀,

since the sum in parentheses is (0.111 …)2 = 1. All the fractions from 0 to 1 fit inside a tiny total length. A point chosen at random from the interval has no chance of being rational: almost every real number is irrational. The argument used only one fact about the fractions: that they can be listed. Names can be listed too. Any name for a number, whether “√2” or “the ratio of a circle’s cir cumference to its diameter” or a description a page long, is a finite string of symbols drawn from a finite stock, and such strings can be listed, the shorter before the longer and strings of equal length in alphabetical order. Strike from the list every string that names no number between 0 and 1, cover what remains as before, and every number between 0 and 1 that anyone could ever name, in any written language, lies inside intervals of total length as small as one likes. Almost every point of the line has no name.

因为括号中的和是 (0.111 …)2 = 1。0 到 1 之间的所有分数都能塞进一个极小的总长度里。从这个区间中随机取一点，它为有理数的机会为零：几乎每个实数都是无理数。这个论证只用到了分数的一个事实：它们可以被列出。名称也可以被列出。一个数的任何名称，无论是“√2”、还是“圆周长与直径之比”，或者长达一页的描述，都是从有限库存中取出的有限符号串，而这样的符号串可以列出：短的在前，长的在后，等长的按字母顺序排列。从列表中删去所有不命名 0 到 1 之间任何数的符号串，像前面那样覆盖剩下的部分，那么任何人用任何书面语言所能命名的 0 到 1 之间的每一个数，都落在总长度可以任意小的区间之内。数轴上几乎每一点都没有名称。

law & order
法则与秩序

The ladder was built by insisting that operations keep working, and the same insistence can be turned on laws. Powers begin as repeated multiplication: for a counting number 𝑛, the power 𝑥 𝑛 is 𝑥 multiplied by itself 𝑛 times, so that 𝑥 3 = 𝑥 ⋅ 𝑥 ⋅ 𝑥. Counting factors gives the law 𝑥 𝑎 𝑥 𝑏 = 𝑥 𝑎+𝑏 , since 𝑎 factors of 𝑥 followed by 𝑏 more make 𝑎 + 𝑏. As it stands the law speaks only of counting numbers, and it says nothing about 𝑥 0 or 𝑥 −1 or 𝑥 1/2, which as repeated

这架梯子是靠坚持运算继续有效而建成的，同样的坚持也可以转向法则。幂始于重复乘法：对计数数 𝑛，幂 𝑥 𝑛 就是 𝑥 自乘 𝑛 次，所以 𝑥 3 = 𝑥 ⋅ 𝑥 ⋅ 𝑥。数因子个数给出法则 𝑥 𝑎 𝑥 𝑏 = 𝑥 𝑎+𝑏，因为 𝑎 个 𝑥 因子后面再接 𝑏 个，共 𝑎 + 𝑏 个。就目前而言，这条法则只谈论计数数，对 𝑥 0、𝑥 −1 或 𝑥 1/2 什么也没说，而它们作为重复

multiplications mean nothing at all. Insist that the law hold for them as well, and their meanings are decided. With 𝑏 = 0 it says 𝑥 𝑎 𝑥 0 = 𝑥 𝑎 , so 𝑥 0 = 1 for every 𝑥 ≠ 0. With 𝑏 = −𝑎 it says 𝑥 𝑎 𝑥 −𝑎 = 𝑥 0 = 1, so 𝑥 −𝑎 = 1/𝑥𝑎 . With 𝑎 = 𝑏 = 1 2 it says 𝑥 1/2 𝑥 1/2 = 𝑥, so 𝑥 1/2 is a square root of 𝑥, and for positive 𝑥 it is taken to be the positive one, √𝑥, which keeps every power of a positive number positive. Apart from that sign, nobody chose these meanings: the law reigns. This is the method of the book. Each piece of mathematics in it arrives as the answer to a question that the pieces before it could not answer, and each answer, once found, raises a question of its own. Here is the first. Powers of a single number obey one clean law, and powers of a sum look messier:

乘法根本没有意义。坚持这条法则对它们也成立，它们的含义就被确定了。取 𝑏 = 0，它说 𝑥 𝑎 𝑥 0 = 𝑥 𝑎，所以对每个 𝑥 ≠ 0 都有 𝑥 0 = 1。取 𝑏 = −𝑎，它说 𝑥 𝑎 𝑥 −𝑎 = 𝑥 0 = 1，所以 𝑥 −𝑎 = 1/𝑥𝑎。取 𝑎 = 𝑏 = 1 2，它说 𝑥 1/2 𝑥 1/2 = 𝑥，所以 𝑥 1/2 是 𝑥 的一个平方根，而对正数 𝑥 取正的那个，即 √𝑥，这使得正数的每一次幂都为正。除了那个符号之外，这些含义并非谁选定的：是法则在主宰。这就是本书的方法。书中每一块数学都是作为前一块数学无法回答的问题的答案而出现的，而每个答案一旦找到，又会引出它自己的问题。下面是第一个。单个数的幂遵守一条干净的法则，而和的幂看起来则凌乱些：

(𝑎 + 𝑏)2 = 𝑎2 + 2𝑎𝑏 + 𝑏2 , (𝑎 + 𝑏)3 = 𝑎3 + 3𝑎2 𝑏 + 3𝑎𝑏2 + 𝑏3 .

9


<!-- Page 18 -->
![page 18](images/image-007.png)
![page 18](images/image-008.png)

### chapter 1

×2 ×2 ×2 ×2 ×2

1 4 −2 1 2 −1

1 0

2 1

4 2

8 3

√2 1 2 exponent

power

figure 1.8. The powers of 2, spaced by exponent: each step right doubles, and √2 = 21/2 sits halfway from 1 to 2.

图 1.8. 2 的各次幂，按指数间隔排列：每向右一步就翻倍，而 √2 = 21/2 位于从 1 到 2 的正中间。

### The letters follow a form that is plain to see, alongside the numbers in front. These too

### adhere to patterns.
字母遵循一种一目了然的形式，与前面的数字并列。这些字母同样也遵循模式。

10


<!-- Page 19 -->

2
