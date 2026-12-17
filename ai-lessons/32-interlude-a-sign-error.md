# A Sign Error
一个符号错误

Henry Kelley, an engineer at the Grumman Aircraft company on Long Island, worked out in 1960 how to sail to Mars. His ship was driven by a sail against which sunlight pressed, and its only control was the angle at which the sail was set, so that the problem was to choose that angle, moment by moment, to carry the ship from the orbit of the Earth to the orbit of Mars in the least possible time. A path like this is computed forward, one short step after another, the position and speed at each instant, together with the angle of the sail, deciding the position and speed an instant later, so that a path computed in a thousand steps is a composition of a thousand stages. The one number to be made small, the time of arrival, comes only at the end, and the question is how it answers to the angle chosen at each of the thousand instants before it. To find out by trial, turning the sail a little at one instant and computing the whole voyage again, costs a voyage for every instant, and the answer must be sought afresh whenever the angles change. Kelley found every rate at once: he carried a few numbers backward along the path from its end, a step at a time, read off from them the rate for each earlier angle as he passed, turned every angle a little against its rate, and computed the voyage again. The machine that did the arithmetic was an IBM 704, the model the Navy had used two years before to show off a perceptron. The rule beneath Kelley’s method was Leibniz’s. The Hague. In November 1676, at The Hague, on his way to a post at Hanover, Leibniz differen tiated the square root of a quadratic, √𝑎 + 𝑏𝑧 + 𝑐𝑧2 , by treating it as one function applied after another, the square root after the quadratic, and multiplying their rates: 𝑑 𝑑𝑧 √𝑎 + 𝑏𝑧 + 𝑐𝑧2 = 1 2√𝑎 + 𝑏𝑧 + 𝑐𝑧2 (𝑏 + 2𝑐𝑧).

Henry Kelley 是长岛格鲁曼飞机公司的一名工程师，1960 年他计算出了如何扬帆飞往火星。他的飞船由一张受阳光推动的帆驱动，唯一的控制手段是帆的设定角度，于是问题就是逐时刻选择这个角度，使飞船以尽可能短的时间从地球轨道到达火星轨道。这样的轨迹是向前计算的，一小步接着一小步，每一时刻的位置和速度连同帆的角度，决定了下一时刻的位置和速度，所以用一千步算出的轨迹就是一千个阶段的复合。那个要使其变小的唯一数字——到达时间——只在末端才出现，而问题就是它如何响应此前那一千个时刻中每一刻所选择的角度。要靠试验来查明，需在某个时刻把帆略微转动，再重新计算整个航程，这样每个时刻就要花一次航程，而且角度一变，答案又得重新寻找。Kelley 一次性找出了所有变化率：他沿着轨迹从其末端向后携带几个数，一步一步地，经过时从中读出每个较早角度的变化率，把每个角度都按其变化率略微反转，然后重新计算航程。做算术的机器是一台 IBM 704，正是海军两年前用来展示感知机的那个型号。Kelley 方法背后的规则是 Leibniz 的。海牙。1676 年 11 月，在海牙，Leibniz 在前往汉诺威任职的途中，对一个二次式的平方根 √𝑎 + 𝑏𝑧 + 𝑐𝑧2 求导，把它看作一个函数接在另一个函数之后——平方根接在二次式之后——并把它们的变化率相乘：𝑑 𝑑𝑧 √𝑎 + 𝑏𝑧 + 𝑐𝑧2 = 1 2√𝑎 + 𝑏𝑧 + 𝑐𝑧2 (𝑏 + 2𝑐𝑧)。

It is Leibniz’s first known use of the chain rule, and his answer came out with the wrong sign, carried forward from a slip in his derivative of the square root earlier in the same manuscript. His notation, in which the rule is still taught, made it look like the canceling of fractions, 𝑑𝑦 𝑑𝑥 = 𝑑𝑦 𝑑𝑢 𝑑𝑢 𝑑𝑥 ,

这是 Leibniz 已知最早使用链式法则的例子，而他的答案符号错了，这是从他同一手稿中早些时候对平方根求导的一处失误沿袭下来的。他的记号——这条法则至今仍用它来教授——使它看起来像是分数的约分，𝑑𝑦 𝑑𝑥 = 𝑑𝑦 𝑑𝑢 𝑑𝑢 𝑑𝑥 ，

and in that form, the one-dimensional shadow of a product of matrices, it passed into the textbooks of the calculus, to be stated in something like its modern form by Lagrange in 1797. Until the middle of the twentieth century it remained a rule for differentiating formulas by hand, one of a dozen, though Leibniz had called his calculus an algorithm. Few had cause to ask in which order a long product of derivatives should be multiplied, for few had a long product of derivatives, and the engineers who computed flight paths were among the first to have one, and the machines to multiply it on.

而以这种形式——矩阵乘积的一维影子——它进入了微积分教科书，并由 Lagrange 在 1797 年以近似其现代形式的表述写下来。直到二十世纪中叶，它仍是手工对公式求导的一条规则，十几条规则中的一条，尽管 Leibniz 曾把他的微积分称为一种算法。很少有人有理由去追问一长串导数的乘积应按什么次序相乘，因为很少有人拥有这样一长串导数，而计算飞行轨迹的工程师是最早拥有它的人之一，也是最早拥有可将其相乘的机器的人之一。

219

<!-- Page 228 -->
![page 228](images/image-254.png)

interlude

1676 Leibniz

1797 Lagrange 1960 Kelley

1962 Dreyfus 1969 Bryson & Ho; Perceptrons

1970 Linnainmaa 1974 Werbos

1980 Speelpenning 1985 Parker, LeCun

1986 Rumelhart, Hinton, Williams

From the chain rule to backpropagation, the years before 1800 at a thirteenth of the scale after 1958. The unmarked dots are Bryson (1961) and Werbos on networks (1981).

从链式法则到反向传播：1800 年以前的年份按 1958 年以后尺度的十三分之一绘制。未加标注的点是 Bryson（1961）和 Werbos 关于网络的工作（1981）。

The adjoint. Arthur Bryson, at Harvard, found the same method for problems of allocation in stages in 1961, and in 1962 Stuart Dreyfus, at the RAND Corporation, derived it from the chain rule alone. The engineers called the numbers carried backward the adjoint, or the costate, and a network calls them its sensitivities, for the path is a deep network with one layer for each instant, the angles of the sail are its parameters, and Kelley’s procedure is descent with backpropagation. In 1969 Bryson and Yu-Chi Ho published Applied Optimal Control, a textbook in which the method stands complete. It appeared in the same year as Minsky and Papert’s Perceptrons, and there is little sign that either community read the other’s book. Rounding errors. The next discovery came from a problem that has nothing to do with learning. A computer keeps every number to a fixed count of digits, so that each addition and multiplication it performs commits a tiny rounding error, and a long calculation commits millions of them. How far does each one move the final answer? The idea came to Seppo Linnainmaa, he later recalled, on a sunny afternoon in a park in Copenhagen. In his master’s thesis at the University of Helsinki in 1970, written in Finnish, he expanded the final answer in the local rounding errors by Taylor’s method and saw that the first-order coefficients, the sensitivities of the answer to every intermediate value of the calculation, could all be found together in one sweep backward through it, at a cost comparable to doing the calculation once. A small case shows how: a computer finds (𝑎 + 𝑏)𝑐𝑑 by adding, multiplying by 𝑐and multi plying by 𝑑, and it rounds after each step, so that what it delivers is

伴随量。Arthur Bryson 在哈佛于 1961 年为分阶段分配问题发现了同样的方法，1962 年 Stuart Dreyfus 在兰德公司仅从链式法则推导出了它。工程师们把向后携带的数称为伴随量或协态，而网络则称其为灵敏度，因为这条路径就是一个深度网络，每个时刻对应一层，帆的角度就是它的参数，而 Kelley 的流程就是带反向传播的下降法。1969 年，Bryson 和 Yu-Chi Ho 出版了《应用最优控制》，这本教科书完整地呈现了该方法。它与 Minsky 和 Papert 的《感知机》同年问世，而几乎没有迹象表明哪个群体读过对方的书。舍入误差。下一个发现来自一个与学习毫无关系的问题。计算机把每个数保留固定的位数，所以它所做的每次加法和乘法都会犯一个微小的舍入误差，而一次漫长的计算会犯下数百万次这样的误差。每一次会把最终答案移动多远？Seppo Linnainmaa 后来回忆说，这个想法产生于哥本哈根一个公园里阳光明媚的下午。在他 1970 年于赫尔辛基大学用芬兰语写成的硕士论文中，他用泰勒方法把最终答案按局部舍入误差展开，发现一阶系数——即答案对计算中每一个中间值的灵敏度——都可以在一次向后扫掠中一并求出，其代价与做一次计算相当。一个小例子说明了这一点：计算机通过加法、乘以 𝑐 再乘以 𝑑 来求 (𝑎 + 𝑏)𝑐𝑑，它在每一步之后都进行舍入，所以它所给出的是

((𝑎 + 𝑏 + 𝜀1 ) 𝑐 + 𝜀2 ) 𝑑 + 𝜀3 = (𝑎 + 𝑏)𝑐𝑑 + 𝑐𝑑 𝜀1 + 𝑑 𝜀2 + 𝜀3 ,

where 𝜀1 , 𝜀2 and 𝜀3 are the three rounding errors. The coefficient of each error is the rate at which the answer responds to the value where that error was committed, and it is the product of the rates of all the steps that come after it, 1 for the last, 𝑑 for the one before, 𝑑𝑐 for the first. Taken from the end they cost one multiplication apiece, each found from the one after it; taken from the front, each is a product of its own, and a calculation of a million steps would need some half a million million multiplications to find them all, where from the end it needs about a million. A million rates cost one run backward. Linnainmaa wrote the method out for any program built from elementary operations, gave FORTRAN code for it, and published part of it in English in 1976, and in 1980 Bert Speelpenning’s doctoral thesis at Illinois described a program that reads another program and writes out the code for its backward pass. On this work the field that came to be called automatic differentiation has built ever since, and for years almost nobody working on networks knew that it existed.

其中 𝜀1 、𝜀2 和 𝜀3 是三个舍入误差。每个误差的系数，就是答案对犯下该误差的那个值的响应变化率，它是其后所有步骤变化率之积：最后一步为 1，前一步为 𝑑，第一步为 𝑑𝑐。从末端取，它们各需一次乘法，每一个都由它后面的那个求出；从前端取，每一个都是自己的一个乘积，一百万步的计算需要约五十万亿次乘法才能全部求出，而从末端取只需约一百万次。一百万个变化率只需一次向后运行。Linnainmaa 为任何由基本运算构成的程序写出了这个方法，给出了它的 FORTRAN 代码，并于 1976 年用英文发表了其中一部分；1980 年，Bert Speelpenning 在伊利诺伊大学的博士论文描述了一个程序，它读取另一个程序并写出其反向通道的代码。后来被称为自动微分的领域，正是建立在这项工作之上，此后一直在发展，而多年来从事网络研究的人几乎无人知道它的存在。

Beyond Regression. At Harvard, Paul Werbos was seeking ways to fit models with many parameters to social and political data, and one of his advisers was Ho, Bryson’s co-author. His thesis of 1974,

超越回归。在哈佛，Paul Werbos 正在寻找把具有许多参数的模型拟合到社会和政治数据的方法，他的导师之一就是 Bryson 的合作者 Ho。他 1974 年的论文

220

<!-- Page 229 -->

a s ign error

Beyond Regression, set out the backward computation of gradients for general systems built in stages and touched on its use for networks of neuron-like units. Members of his committee, he recalled, thought the backward computation too simple to deserve a doctorate, and the thesis, written in the coldest years of the winter that followed Perceptrons, was hardly read. Werbos presented the application to networks explicitly in 1981, and that was hardly read either. In the 1980s the method was found again, independently, by David Parker and by LeCun. Nature. In September 1985 Rumelhart, Hinton and Williams circulated a technical report from San Diego, Learning Internal Representations by Error Propagation, and in October 1986 a short paper in Nature, Learning representations by back-propagating errors. The longer version became a chapter of Parallel Distributed Processing, two volumes read across psychology, linguistics and computer science, and its first simulation was XOR, whose vertices no line can separate: a network with a hidden layer, trained by descent with gradients from the backward pass, learned to separate them. The Nature paper taught a network two family trees, one English and one Italian, and its hidden neurons, told nothing about families, came to stand for nationality, for generation, and for the branch of the family to which a person belonged. The chapter cited Parker and LeCun, though not Werbos, and none of them claimed to have invented the chain rule. What set their work apart was the reach of its demonstration: a hidden layer inventing features that nobody had designed, in two volumes that reached the psychologists and computer scientists who for a decade had wanted a way to train such layers. The name backpropagation stuck, though it had served before, for a different procedure. The first reference in the Nature paper was Rosenblatt’s Principles of Neurodynamics, which in 1962 had a section titled “Back-Propagating Error Correction Procedures”, in a chapter on machines whose connections into the middle layer could change, and the section before it argued that such corrections must involve chance; the method of 1986 confined its chance to the start, in small random weights. Rosenblatt had drowned three years before Werbos finished his thesis, and fifteen before his phrase came back. Leibniz had carried an error forward, from his square root into his first chain rule. Three hundred and ten years later the same rule, run backward, carried the errors of networks to their weights.

《超越回归》阐述了对由阶段构成的一般系统进行梯度反向计算的方法，并触及了它在由类神经元单元组成的网络中的应用。他回忆说，他的答辩委员会成员认为这种反向计算太简单，不配得一个博士学位，而这篇写于《感知机》之后那个寒冬最冷年份的论文，几乎无人问津。Werbos 在 1981 年明确提出了它在网络上的应用，那也几乎无人问津。1980 年代，David Parker 和 LeCun 又各自独立地重新发现了这个方法。《自然》。1985 年 9 月，Rumelhart、Hinton 和 Williams 从圣迭戈散发了一份技术报告《通过误差传播学习内部表征》，1986 年 10 月又在《自然》上发表了一篇短文《通过反向传播误差学习表征》。较长的版本成为《并行分布式处理》中的一章，这两卷书被心理学、语言学和计算机科学广泛阅读；它的第一个模拟是异或，其顶点没有任何直线能分开：一个带隐藏层的网络，用来自反向通道的梯度经下降法训练，学会了把它们分开。《自然》那篇论文教会一个网络两棵家谱，一棵英语的、一棵意大利语的，它的隐藏神经元虽然对家庭一无所知，却逐渐代表国籍、代际以及一个人所属的家族分支。那一章引用了 Parker 和 LeCun，却没有引用 Werbos，而且他们谁也没有声称发明了链式法则。使他们的著作脱颖而出的是其论证的覆盖面：一个隐藏层发明出无人设计过的特征，载于两卷触及心理学家和计算机科学家的书中，而这些人十年来一直想要一种训练这种层的方法。反向传播这个名字沿用下来，尽管它此前曾被用于另一个不同的流程。《自然》论文的第一篇参考文献是 Rosenblatt 的《神经动力学原理》，该书在 1962 年有一节题为“反向传播误差修正程序”，位于一个关于通向中间层的连接可以变化的机器的章节中，而前一节论证了这种修正必须涉及偶然性；1986 年的方法把它的偶然性局限于起点，即小的随机权重。Rosenblatt 在 Werbos 完成论文三年前溺亡，距他的短语重新出现还有十五年。Leibniz 曾把一处错误向前传递，从他的平方根传进了他的第一条链式法则。三百一十年后，同一条法则反向运行，把网络的误差传给了它们的权重。

221

<!-- Page 230 -->

<!-- Page 231 -->

part v i i i
第八部分

# C H A N C E
机遇

One by one, the functions of Part I return and take a job.

一个接一个地，第一部分的那些函数回来了，并承担起一份工作。

<!-- Page 232 -->

<!-- Page 233 -->

30
