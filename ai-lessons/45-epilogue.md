# Seasons of Change
变迁的季节

The reader of these pages can now follow what happens when a language model operates on an input sequence of text. The passage is first cut into tokens, words and pieces thereof, each token transformed to a vector learned from the company that token keeps. The geometry of these vectors carries meaning: tokens used in similar ways point in similar directions. In each block, attention scores how the vectors of the passage bear on one another. Every token makes a query, a key and a value; each query is scored by the dot product against the keys of the tokens at or before its place, softmax turns the scores into attention weights, and each token’s vector takes in the values of the others under those weights. A small network then acts on each vector by itself. Each part adds what it computes to the vector it read, so that the vectors stay in one space from the first block to the last. After the last block, the vector of the last token is scored against every token of the vocabulary by the dot product again, softmax turns the scores into a distribution over the token that comes next, and a token drawn from it is set at the end, where it sends the whole passage through again. Before it could write a word, the machine was trained, running the same steps forward over training text, then propagating backward. At every place in a stretch of text, the distribution predicted from the tokens up to that place was compared with the token that came next, and the loss was the surprise of that token. The chain rule carried the rate of that loss backward through every block to every parameter, and descent nudged each parameter a little downhill, one mini-batch of text after another, over trillions of tokens. The machine was schooled further on examples of the answers people want and on judgments of the answers it gives: descent on a loss.

读过这些页面的读者现在可以跟随语言模型对文本输入序列进行操作时发生的一切。这段文字首先被切分成词元——词以及词的各个部分，每个词元依据它所保持的相伴关系被转换为一个学习得到的向量。这些向量的几何承载着意义：用法相近的词元指向相近的方向。在每个块中，注意力衡量这段文字中各向量彼此之间的关联程度。每个词元生成一个查询、一个键和一个值；每个查询通过与它所在位置及其之前的词元的键做点积来打分，softmax 把这些分数转化为注意力权重，而每个词元的向量则在这些权重下吸收其他词元的值。随后一个小型网络单独作用于每个向量。每一部分都把它计算出的结果加回到它所读取的向量上，使这些向量从第一个块到最后一个块始终处于同一个空间。在最后一个块之后，最后一个词元的向量再次通过点积与词表中的每个词元打分，softmax 把这些分数转化为关于下一个词元的分布，从中抽取一个词元置于末尾，于是它又把整段文字重新送过一遍。在它能写出一个词之前，这台机器经过了训练：先在训练文本上把同样的步骤正向运行，再反向传播。在一段文本的每个位置上，根据到该位置为止的词元所预测出的分布，都会与下一个出现的词元相比较，而损失就是那个词元所带来的惊讶度。链式法则把该损失的变化率反向穿过每个块，传到每个参数，下降则把这些参数一点点向低处推，一个又一个小批量文本，历经数万亿个词元。这台机器还进一步接受了人们想要的答案的示例以及对其所给出答案的评判方面的训练：即在损失上做下降。

step built from chapters 1 text to vectors merging pairs; vectors learned from company 7, 8, 36, 40 2 attention queries and keys, softmax, an average 31, 39 3 blocks a network on each column, normalizing, adding, turning 15, 27, 29, 40 4 the next word the dot product, softmax, a draw at a temperature 30, 31, 40 5 how wrong surprise, cross-entropy, the seed 32, 33 6 learning the derivative, the chain rule run backward, descent 24, 25, 27, 28

步骤 由各章构建 1 文本到向量 成对合并；从相伴关系学习向量 7, 8, 36, 40 2 注意力 查询与键、softmax、一个平均 31, 39 3 块 每列一个网络、归一化、相加、轮转 15, 27, 29, 40 4 下一个词 点积、softmax、按温度抽取 30, 31, 40 5 错得有多厉害 惊讶度、交叉熵、种子 32, 33 6 学习 导数、反向运行的链式法则、下降 24, 25, 27, 28

Each row of the table was reached on these pages from the algebra of high school,

表中的每一行都是在这些页面上从高中代数推导出来的，

309 xv · 165


<!-- Page 318 -->
![page 318](images/image-347.png)

ep ilogue

embed normalize, attention normalize, network on each word + + normalize, attention normalize, network on each word ⋯ + +

tokens first block last block

normalize score softmax draw

scores distribution token The whole machine. Tokens become vectors and pass through the blocks in one space, each part reading a normalized copy and adding to it. The last token’s vector (dark) is scored against the vocabulary, and softmax gives the distribution a token is drawn from.

分数 分布 词元 整台机器。词元变成向量，并在同一个空间中穿过各个块，每一部分读取一个归一化的副本并把结果加回去。最后一个词元的向量（深色）与词表进行打分，softmax 给出抽取词元所依据的分布。

with a few theorems of analysis taken on trust along the way. Most of this mathematics was in place long before the first computers were constructed.

并在这一过程中不加证明地接受了分析学的几个定理。这些数学中的大部分早在第一台计算机被制造出来之前就已就位。

full c ircle

Mathematics is the science of patterns. Machine intelligence carries a pattern to cases it has not encountered, and it does so by learning. Why does this work? For most rows of the table the chapters have answered it: why layers without activation functions collapse into one, why descent goes downhill and how fast, why one run backward delivers every rate, why no distribution is less surprised on average than the true probabilities. One question left open remains the largest: why a network with more parameters than examples should carry its pattern to cases it has not encountered. A mathematician names a pattern and proves that it must hold; a learning machine approximates a pattern and is judged answer by answer, with no proof that the next one will be right. Machines of the kind this book describes now write proofs, settling the greatest problems that mathematicians had devised, and those proofs arrive written in a formal language in which another program checks every step. Until recently, mathematicians scrutinized the proofs generated by machines; the reverse is now more common.

数学是关于模式的科学。机器智能把一种模式推广到它未曾遇到的情形，而它是通过学习做到这一点的。为什么这行得通？对于表中的大多数行，各章已经给出了答案：为什么没有激活函数的层会坍缩成一层，为什么下降会走下坡以及有多快，为什么一次反向运行就能给出所有变化率，为什么没有任何分布在平均意义上比真实概率更不令人惊讶。仍悬而未决的一个问题却是最大的一个：为什么一个参数多于样本的网络竟能把它的模式推广到未曾遇到的情形。数学家命名一种模式并证明它必然成立；学习机器则逼近一种模式，并被逐个答案地评判，却无法证明下一个答案一定正确。本书所描述的这类机器如今写出了证明，解决了数学家们构思出的最重大的问题，而这些证明是以一种形式语言写就的，另一个程序会检查其中的每一步。直到不久前，还是数学家在仔细审查机器生成的证明；如今反过来更常见了。

beyond

Beyond the mathematics of this book – past vector geometry, linear algebra, calculus and probability – lie vast and deep fields, no less relevant to the machines that learn.

在本书的数学之外——越过向量几何、线性代数、微积分和概率——还存在着广阔而深邃的领域，它们与那些会学习的机器同样息息相关。

310


<!-- Page 319 -->
![page 319](images/image-348.png)
![page 319](images/image-349.png)
![page 319](images/image-350.png)

seasons of change

Dynamical systems. Descent applies one function to its own output, step after step, and a network for streams applies one function to its own state, word after word. The study of iterated self-transformations is the province of dynamical systems, and its abiding themes – stability, periodicity, bifurcation, convergence, flow – all bear upon training. Differential geometry. Calculus joined to geometry is differential geometry, the study of curved spaces of every kind, geometries that are not Euclidean: elliptic, hyperbolic, and stranger still. The loss of a network curves more sharply in some directions of its parameter space than in others, as the ravines of descent showed, and the distributions a network can express form a curved space of their own, in which the most natural downhill step is not the plain gradient. Information itself is curved and carries a geometry. Algebraic topology. The study of abstract space – components, loops, holes – is called topology. Paired with algebra, topology counts and categorizes subtle features using the kernels and images of matrices. These tools have been turned on data, on systems, and, most recently, on neural networks. Category theory. A network is built by composing functions, and the chain rule says that

动力系统。下降把同一个函数反复作用于自身的输出，一步一步地进行；而用于处理流的网络则把同一个函数作用于自身的状态，一词一词地进行。对迭代自变换的研究属于动力系统的领域，其恒久的主题——稳定性、周期性、分岔、收敛、流——都与训练息息相关。微分几何。微积分与几何相结合便是微分几何，它研究各种弯曲的空间，即非欧几里得的几何：椭圆的、双曲的，乃至更为奇异的。正如下降的沟壑所显示的，网络的损失在其参数空间的某些方向上比其他方向弯曲得更厉害；而网络所能表达的分布自身构成一个弯曲的空间，在其中最自然的下坡一步并不是普通的梯度。信息本身也是弯曲的，并带有一种几何。代数拓扑。对抽象空间——连通分量、回路、孔洞——的研究称为拓扑学。与代数结合后，拓扑学利用矩阵的核与像来计数和分类那些精微的特征。这些工具已被用于数据、用于系统，而最近又被用于神经网络。范畴论。网络是通过复合函数而构建的，而链式法则表明，

311


<!-- Page 320 -->

ep ilogue

the derivative of a composition is the composition of the derivatives. Category theory is the mathematics of composition itself, of structure carried entirely by the arrows between objects, and in its language the chain rule says that taking derivatives is a functor, an assignment that respects composition. The formal languages in which machines now write proofs for a program to check grow from a logic of types, close kin to category theory.

一个复合的导数等于各导数的复合。范畴论就是关于复合本身的数学，是关于完全由对象之间的箭头所承载的结构的数学；用它的语言来说，链式法则表明求导是一个函子，即一种保持复合的指派。机器如今为供程序检查而书写证明所用的那些形式语言，源自类型逻辑，而类型逻辑与范畴论是近亲。

seasons

The field of machine learning has had warm years and cold ones for eight decades, and the warm years have often run on expectations larger than their results. In the 1950s we dreamed of or dreaded machines that would walk, talk, see, write, reproduce themselves, be conscious of their existence; that dream dissipated with an XOR gate and pessimism. In the 1980s, the dream was the knowledge of experts written down as rules, to be run on a new generation of computers that a ten-year national project in Japan (begun in 1982) set out to build. The results fell short of expectations, money and students went elsewhere, and the cold set in again. Through the cold years the backward pass was found again and again and hardly read, and the counting of words, dismissed for a generation, came back when engineers needed something that worked. The longest wait in these pages is as old as Napier’s bones: his promptuary and his board of counters were put away in the mid-1600s, and three hundred years passed before switches and transistors took up the same work. This book was written in a period of rapid and exhilarating warming, with machines learning much faster than their users. The reader of this text who has wrestled with the whys has been transformed as well. The metamorphosis will continue, for both reader and writer. The mathematics inside both was true before either came to be, and will remain true.

八十年来，机器学习这一领域经历过温暖的年月，也经历过寒冷的年月，而温暖的年月往往靠着超出其成果的期待维系。在 1950 年代，我们梦想或畏惧能行走、说话、看见、书写、自我繁殖、意识到自身存在的机器；这个梦想随着一个异或门和悲观情绪而消散。在 1980 年代，梦想是把专家的知识写成规则，运行在日本一项始于 1982 年、为期十年的国家项目着手打造的新一代计算机上。结果未达预期，资金和学生流向别处，寒冬再度降临。在那些寒冷的岁月里，反向传播被一次又一次地重新发现，却几乎无人问津；而被搁置了一代人之久的词元计数，在工程师们需要某种管用的东西时又回来了。这些页面中最漫长的等待和纳皮尔算筹一样古老：他的快速计算器与计数板在 1600 年代中期被束之高阁，三百年之后开关与晶体管才重新接过同样的工作。本书写于一个迅速而令人振奋的回暖时期，机器学习的速度远快于其使用者。与书中种种缘由苦苦角力的读者，也已被改变。这种蜕变还将继续，无论对读者还是作者。二者内心的数学在他们出现之前就已为真，并将继续为真。

312


<!-- Page 321 -->
