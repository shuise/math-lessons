# The Statue
雕像


A ttention gives back what it takes in, in the same shape. A passage enters as a matrix, a column of 𝑑 numbers for each of its 𝑛 words, and leaves as a matrix of the same size, a new column of 𝑑 numbers for each word, so that what comes out can go in again. Language models are built on that fact, sending a passage through a stage made of attention and a few other parts, the result through a second stage of the same design with parameters of its own, and so on through dozens of stages, each of which takes a 𝑑 × 𝑛 matrix to another. A stage of this kind is called a block, and a stack of such blocks is the design that the paper of 2017 named the transformer. When the passage leaves the last block, the column of each word is read as a guess at the word that comes after it.

注意力原样归还它摄入的东西。一段文字以矩阵的形式进入：它的 𝑛 个词每个对应一列 𝑑 个数；又以同样大小的矩阵离开：每个词对应一列新的 𝑑 个数，于是输出可以再次作为输入。语言模型就建立在这个事实上：让一段文字经过一个由注意力和其他几个部件构成的阶段，再让结果经过一个设计相同但自有参数的第二阶段，如此经过几十个阶段，每个阶段都把一个 𝑑 × 𝑛 矩阵变成另一个。这样的阶段称为一个块（block），而这样一叠块就是 2017 年那篇论文命名为 transformer 的设计。当文字离开最后一个块时，每个词的列被读作对它后面那个词的猜测。


bu ild ing block

构建模块


A block has two parts: attention, and after it a small network of two layers, applied to the column of each word by itself:

一个块有两部分：注意力，以及其后一个两层的小网络，单独施加于每个词的列：


𝐱 ↦ 𝐖2 𝜍(𝐖1𝐱 + 𝐛1 ) + 𝐛2 , in which 𝐖1 is 4𝑑 × 𝑑 and 𝐖2 is 𝑑 × 4𝑑. The column is widened to 4𝑑 numbers, passed entry by entry through a ReLU or a relaxation of one,1 and narrowed to 𝑑 numbers again. The same two matrices serve every word of the passage. In the terms of the bestiary this part is a row of its own: its zeros are everything outside a word’s own column, its equality is one network at every word, and like attention it commutes with renumberings. The two parts divide the work, and the division can be read off from the side on which each matrix multiplies. With the words as the columns of 𝐗, a matrix multiplied on the left acts on each column separately: column 𝑖 of 𝐖𝐗 is 𝐖𝐱𝑖 , made from word 𝑖alone. A matrix multiplied on the right combines columns: column 𝑖 of 𝐗𝐌 is 𝑚1𝑖𝐱1 +𝑚2𝑖𝐱2 +⋯+ 𝑚𝑛𝑖𝐱𝑛 , a combination of all the words. Attention does both, its three matrices acting on the left, the same on every word, and its table of attention weights on the right, while the network acts only on the left. Only attention carries anything from one word to another. 1A relaxation in wide use, GELU, after Hendrycks and Gimpel (2016), multiplies 𝑥 by the area under the normal density to the left of 𝑥, an area with no formula in finite terms.

𝐱 ↦ 𝐖2 𝜍(𝐖1𝐱 + 𝐛1 ) + 𝐛2 ，其中 𝐖1 是 4𝑑 × 𝑑，𝐖2 是 𝑑 × 4𝑑。这一列被加宽到 4𝑑 个数，逐条目经过一个 ReLU 或它的一种松弛形式 1，再收窄回 𝑑 个数。同样的两个矩阵服务于段落中的每个词。用《动物志》的术语说，这一部分自成一行：它的 0 是一个词自己那一列之外的一切，它的相等关系是每个词都用同一个网络，而且像注意力一样，它与重新编号可交换。两部分分了工，而这种分工可以从每个矩阵从哪一侧相乘看出来。把词作为 𝐗 的各列时，左乘的矩阵分别作用于每一列：𝐖𝐗 的第 𝑖 列是 𝐖𝐱𝑖 ，仅由词 𝑖 构成。右乘的矩阵则组合各列：𝐗𝐌 的第 𝑖 列是 𝑚1𝑖𝐱1 +𝑚2𝑖𝐱2 +⋯+ 𝑚𝑛𝑖𝐱𝑛 ，是所有词的组合。注意力两者都做：它的三个矩阵左乘，在每个词上都相同；它的注意力权重表右乘；而那个网络只左乘。只有注意力会把东西从一个词带到另一个词。 1 一种广泛使用的松弛形式是 GELU，由 Hendrycks 和 Gimpel（2016）提出，它把 𝑥 乘以正态密度在 𝑥 左侧的面积——这个面积没有有限形式的公式。


301 x · 289


<!-- Page 310 -->
![page 310](images/image-336.png)
![page 310](images/image-337.png)
![page 310](images/image-338.png)
![page 310](images/image-339.png)
![page 310](images/image-340.png)
![page 310](images/image-341.png)

chapter 40

𝐗

𝐖 𝐖𝐗 𝐌

𝐗 𝐗𝐌

figure 40.1. On the left, 𝐖 acts on each column alone: column 𝑖 of 𝐖𝚾 comes from column 𝑖 of 𝚾. On the right, 𝚳 mixes them: column 𝑖 of 𝚾𝚳 weighs every column of 𝚾 by column 𝑖 of 𝚳.

图 40.1. 左：𝐖 单独作用于每一列：𝐖𝚾 的第 𝑖 列来自 𝚾 的第 𝑖 列。右：𝚳 把它们混合：𝚾𝚳 的第 𝑖 列用 𝚳 的第 𝑖 列给 𝚾 的每一列加权。


Before each part, the column of each word is normalized.2 Its 𝑑 entries are centered, by subtracting their average from each, and scaled, by dividing what remains by the square root of its average square, and then each entry is multiplied by one number and shifted by another, a pair of parameters of its own, 2𝑑 parameters in all. This is the standardizing of a network’s inputs, done across the entries of one column instead of across the examples, and done inside the network, at every pass. Whatever the size of the column that arrives, what the part reads has entries that average 0 and squares that average 1 before the pairs of parameters act, so that the parts read numbers of the same size at every depth of the stack. The trade calls this layer normalization.

在每个部分之前，每个词的列都要被归一化。2 它的 𝑑 个条目先中心化：每个减去它们的平均值；再缩放：把所得结果除以它们的均方根；然后每个条目乘以一个数、再加上另一个数——这是它自己特有的一对参数，共 2𝑑 个参数。这就是网络输入的标准化，只不过是在一列的各个条目之间、而不是在各样本之间做，而且是在网络内部、每一次通过时都做。无论到来的列有多大，在成对参数起作用之前，该部分读到的条目平均值都是 0、平方的平均值都是 1，于是各层在堆叠的每个深度读到的数都是同样的量级。业界称这个为层归一化（layer normalization）。


𝐖𝛰

heads

多头


figure 40.2. Four heads each hand a word 𝑑/4 numbers. Stacked into 𝑑, they are mixed by 𝐖𝛰 . Several heads. The attention weights of a word over the passage give it one average of the values. A verb may need two things from two places, its subject and its object, and an average of two values lies between them and is neither, and so the attention of a block is divided among ℎ heads. Each has its own three matri

图 40.2. 四个头各交给一个词 𝑑/4 个数。堆叠成 𝑑 之后，由 𝐖𝛰 混合。多个头。一个词对整段文字的注意力权重，只给它一个各值的平均。一个动词可能需要从两个地方取两样东西——它的主语和它的宾语——而两个值的平均值落在两者之间，两者都不是；因此一个块的注意力被分给 ℎ 个头。每个头有自己的三个矩


ces, now (𝑑/ℎ) × 𝑑, its own scores, divided by √𝑑/ℎ, and its own attention weights, and each hands every word a column of 𝑑/ℎ numbers. The ℎ columns are stacked into one column of 𝑑 numbers and multi plied by one more 𝑑 × 𝑑 matrix of parameters, 𝐖𝛰, which mixes what the heads found. In the study of 2019 that found a pronoun’s attention going to its noun, the matrices that did it were one of BERT’s 144 heads, and other heads sent an object’s attention to its verb and an article’s to its noun.

阵，现在是 (𝑑/ℎ) × 𝑑，有自己的分数（除以 √𝑑/ℎ）、自己的注意力权重，每个头交给每个词一列 𝑑/ℎ 个数。这 ℎ 列被堆叠成一列 𝑑 个数，再乘以又一个 𝑑 × 𝑑 的参数矩阵 𝐖𝛰，由它混合各个头找到的东西。在 2019 年那项发现代词的注意力投向名词的研究中，做到这一点的是 BERT 的 144 个头之一；其他头则把宾语的注意力送向它的动词，把一个冠词的注意力送向它的名词。


ma instream

主流


The two parts are not simply applied one after the other, for each one’s output is added to its input. If 𝐹 stands for normalizing and attending, and 𝐺 for normalizing and applying

这两部分并不是简单地依次施加，因为每一部分的输出都会被加到它的输入上。若 𝐹 表示归一化并注意，𝐺 表示归一化并施加


2The design of 2017 normalized after each part; most machines since normalize before, as here.

2 2017 年的设计是在每部分之后归一化；此后多数机器改为之前归一化，如这里所示。


302


<!-- Page 311 -->
![page 311](images/image-342.png)

the statue

the network to each word, a block computes

网络于每个词，一个块计算


𝐘 = 𝐗 + 𝐹(𝐗), 𝐗′ = 𝐘 + 𝐺(𝐘).

What attention computes, which in its plainest form was the new vector itself, is now added to the old one. Followed down the stack, one word’s column enters the first block as the vector of its word, and at every part of every block something is added to it, nothing replaced. The column stays in one space, ℝ 𝑑 , from the first block to the last, every part reading it and writing into it, and what it holds at the end is the vector it started as plus the sum of everything the parts have added. The vector carved for a word is not carved again in the stack but moved at each part by addition. The adding is called a residual connection, and the column it carries down the stack, read and written by every part, is called the residual stream.

注意力算出的东西——在最朴素的形式里它就是新向量本身——现在被加到旧向量上。沿着堆叠往下看，一个词的列以它那个词的向量进入第一个块，在每一个块的每一部分都有东西加到它上面，没有任何东西被替换。这一列从第一个块到最后一个块都待在同一个空间 ℝ 𝑑 里，每个部分都读它、往里写；它最终持有的，是最初的向量加上各部分所加的一切之和。为一个词雕刻出的向量在堆叠中不再被雕刻，而是在每一部分通过加法被移动。这种加法称为残差连接（residual connection），而它沿堆叠携带、被每个部分读写的一列，称为残差流（residual stream）。


𝐗

+

+

𝐗 ′ normalize, attention

normalize, network on each word

figure 40.3. One block. The columns run straight down; each part reads a normalized copy and adds what it computes. The adding is also what lets so deep a stack be trained. With the passage read as a single long column, its columns stacked one under another, the derivative of a part, 𝐗 ↦ 𝐗 + 𝐹(𝐗) with 𝐹 now standing for ei ther kind, is 𝐈 + \[𝐷𝐹\], so a backward step through it sends the row of sensitivities \[𝐬\] to

图 40.3. 一个块。各列径直向下；每个部分读取一份归一化副本，并加上它算出的东西。这种加法也是让如此深的堆叠可被训练的原因。把整段文字读作一个长长的列——它的各列一个叠在一个下面——某部分的导数 𝐗 ↦ 𝐗 + 𝐹(𝐗)（这里 𝐹 代表两种中的任意一种）是 𝐈 + \[𝐷𝐹\]，于是反向穿过它的一步把敏感度行 \[𝐬\] 送到


\[𝐬\](𝐈 + \[𝐷𝐹\]) = \[𝐬\] + \[𝐬\]\[𝐷𝐹\].

The sensitivity passes through unchanged, and the part adds a correction. It is the device of the long short-term memory, whose cell was carried from step to step by addition, turned from time to depth. Through a stack of 𝑆 parts, the chain rule multiplies their derivatives, the last part’s first:

敏感度原封不动地穿过，而该部分加上一个修正项。这正是长短期记忆的手法——它的细胞靠加法一步步传递——只不过从时间转向了深度。穿过 𝑆 个部分的堆叠，链式法则把它们按从最后一部分到第一部分的顺序相乘：


(𝐈 + \[𝐷𝐹𝑆 \])(𝐈 + \[𝐷𝐹𝑆−1\]) ⋯ (𝐈 + \[𝐷𝐹1 \]).

Multiplied out as(1 + 𝑥)𝑆 is, taking from each factor either𝐈 or the derivative and keeping the factors in order, it has 2 𝑆 terms, one for each way of choosing, and each is a path through the stack that passes through the parts whose derivative was chosen and skips the others, the paths through exactly 𝑟 parts being as many as the ways of choosing 𝑟 of the 𝑆. One term takes 𝐈 every time, the path through no part at all, along which the sensitivity at the last part reaches the first exactly as it left. A plain stack of layers has only one path, through every layer, and any factor along it can shrink what passes, whereas here the full path is one of 2 𝑆 , and the empty path is always among them. The other terms can still add up to too much, or cancel what the empty path carries, and the normalizations help keep them in hand. In 2015 Kaiming He and three colleagues built connections of this kind into networks that sort photographs into a thousand kinds, the deepest with 152 layers. Given five guesses

像 (1 + 𝑥)𝑆 那样展开：从每个因子中要么取 𝐈、要么取导数，并保持因子的顺序，共有 2 𝑆 项，每一种选择对应一项；每一项都是穿过堆叠的一条路径，它经过那些选了导数的部分，跳过其他部分；恰好经过 𝑟 个部分的路径，数目等于从 𝑆 中选出 𝑟 的方式数。其中一项每次都取 𝐈，即完全不经过任何部分的路径——沿这条路径，最后一部分的敏感度原样到达第一部分。普通的一叠层只有一条路径，穿过每一层，沿途任何因子都可能缩小通过的东西；而这里完整路径只是 2 𝑆 条中的一条，空路径总在其中。其他项仍可能加起来过大，或抵消空路径携带的东西，而归一化有助于把它们控制住。2015 年，何恺明（Kaiming He）和三位同事把这类连接植入把照片分成一千类的网络中，最深的有 152 层。每张照片给五次猜测


303


<!-- Page 312 -->

chapter 40

for each photograph, an average of several of their networks missed the right kind on 3.57 percent, against 15.3 for the winner of 2012, and on smaller pictures they trained a network of 1,202 layers to fewer than one error in a thousand on its training pictures.

时，他们几个网络的平均在 3.57% 上错过了正确类别，而 2012 年的获胜者是 15.3%；在更小的图片上，他们训练了一个 1202 层的网络，在其训练图片上每千张的错误少于一次。


tak ing turns

轮流


When the words of a passage are renumbered by a permutation matrix 𝐏, the passage 𝐗 becomes 𝐗𝐏, and since the three matrices multiply on the left, the queries, keys and values become 𝐐𝐏, 𝐊𝐏 and 𝐕𝐏. The table of scores becomes

当一段文字中的词被一个置换矩阵 𝐏 重新编号时，这段文字 𝐗 变成 𝐗𝐏；由于三个矩阵都左乘，查询、键和值变成 𝐐𝐏、𝐊𝐏 和 𝐕𝐏。分数表变成


(𝐊𝐏)T𝐐𝐏 = 𝐏T (𝐊T𝐐)𝐏,

the same table with its rows and its columns renumbered in the same way. Reordering the entries of a column reorders its softmax in the same way, so the attention weights are renumbered as the scores were: if 𝐌 is the old table of attention weights, the scores divided and turned into weights column by column, the new one is 𝐏 T𝐌𝐏, and since 𝐏𝐏T = 𝐈, Attn(𝐐𝐏, 𝐊𝐏, 𝐕𝐏) = 𝐕𝐏 𝐏T𝐌𝐏 = Attn(𝐐, 𝐊, 𝐕) 𝐏.

同一张表，只是它的行和列以同样的方式重新编号。重排一列中的条目，会以同样的方式重排它的 softmax，因此注意力权重也像分数那样重新编号：若 𝐌 是旧的注意力权重表，分数逐列相除并转化为权重，则新表为 𝐏 T𝐌𝐏；又因为 𝐏𝐏T = 𝐈，所以 Attn(𝐐𝐏, 𝐊𝐏, 𝐕𝐏) = 𝐕𝐏 𝐏T𝐌𝐏 = Attn(𝐐, 𝐊, 𝐕) 𝐏。

The network on each word and the normalizations treat every column alike, the adding does too, and so a whole stack of blocks, as built so far, with every word free to see every other, commutes with renumberings. Renumbered, each word of a passage ends with the column it would have had anyway. Hunter chases stag and stag chases hunter are renumberings of each other.

作用于每个词的网络和归一化同等对待每一列，加法也是如此；因此到目前为止构建的整叠块——每个词都可以自由看到其他每个词——与重新编号可交换。重新编号后，一段文字中每个词最终得到的列，与它本来会得到的一样。Hunter chases stag 和 stag chases hunter 互为重新编号。

𝐤 𝐪

key at place 3 query at place 7 𝐤

𝐪

key at place 10 query at place 14

figure 40.4. A pair of entries of a key and a query, turned 10∘ a place. At places 3 and 7, and at 10 and 14, the directions differ and the angle between them is the same. Many machines of this kind put order back by turning. The entries of a query or a key are taken in pairs, the first with the second, the third with the fourth, and so on, and 𝐑 is the matrix that turns the first pair through an angle 𝜃1 , the second through 𝜃2 , and so on, each pair turned in its own plane by the 𝑒 𝐉𝜃 of its own angle. The powers of 𝐑 turn each pair further: 𝐑 2 turns it through twice its angle, and 𝐑 𝑖

图 40.4. 一个键和查询中的一对条目，每个位置转 10∘ 。在位置 3 和 7，以及 10 和 14 处，方向不同，但两者之间的夹角相同。许多这类机器用旋转把顺序放回去。查询或键的条目两两配对：第一个与第二个、第三个与第四个，如此等等；𝐑 是把第一对转过角度 𝜃1、第二对转过 𝜃2 等等的矩阵，每一对都在自己的平面里由它那个角度的 𝑒 𝐉𝜃 旋转。𝐑 的各次幂把每一对转得更远：𝐑 2 把它转过两倍的角度，𝐑 𝑖


through 𝑖 times. If, before the scores are made, the query of the word at place 𝑖 is turned by 𝐑 𝑖 and the key of the word at place 𝑗 by 𝐑 𝑗 , the score becomes

把它转过 𝑖 倍。如果在算分数之前，把位置 𝑖 处那个词的查询用 𝐑 𝑖 旋转，把位置 𝑗 处那个词的键用 𝐑 𝑗 旋转，分数就变成


(𝐑𝑗 𝐤𝑗 ) ⋅ (𝐑𝑖 𝐪𝑖 ) = 𝐤T 𝑗 (𝐑𝑗 ) T 𝐑 𝑖 𝐪𝑖 = 𝐤T 𝑗 𝐑 −𝑗𝐑 𝑖 𝐪𝑖 = 𝐤T 𝑗 𝐑 𝑖−𝑗𝐪𝑖 . The first step takes the transpose of a product, which reverses its order; the second holds because 𝐑 𝑗 is a rotation, which its transpose undoes; the third is the law of exponents.

（𝐑𝑗 𝐤𝑗 ）⋅（𝐑𝑖 𝐪𝑖 ）= 𝐤T 𝑗 （𝐑𝑗 ）T 𝐑 𝑖 𝐪𝑖 = 𝐤T 𝑗 𝐑 −𝑗𝐑 𝑖 𝐪𝑖 = 𝐤T 𝑗 𝐑 𝑖−𝑗𝐪𝑖 。第一步对乘积取转置，这会颠倒其次序；第二步成立是因为 𝐑 𝑗 是旋转，其转置正好撤销它；第三步是指数运算法则。


304


<!-- Page 313 -->

the statue

The places enter only through 𝑖 − 𝑗, the number of places from word 𝑗 to word 𝑖, so two words at places 3 and 7 score each other exactly as they would at places 10 and 14. The values are not turned, so what a word hands over is the same wherever it stands, and the places change only how much attention passes between the two. The stack can now tell hunter chases stag from stag chases hunter, and it does not care where the numbering of places begins, since moving every word along by the same number of places changes no score. The angles fall from pair to pair by a constant factor. In the scheme that Jianlin Su and his colleagues published in 2021, the first pair of a head of 128 entries turns through one radian, about 57 degrees, at each place, and the last pair so slowly that it comes around once in about 54,000 places. The fast pairs, like the second hand of a clock, tell neighbors apart and come around again within a few places; the slow pairs, like the hour hand, tell apart words that stand thousands of places apart. The design of 2017 added to each word a column of sines and cosines of its place, fixed in advance, whose pairs also turn as the place advances, and the machines of 2019 and 2020 learned a column of parameters for each place instead.

位置只通过 𝑖 − 𝑗 进入——从词 𝑗 到词 𝑖 的位置数——所以在位置 3 和 7 的两个词互相打分，与它们在位置 10 和 14 时完全一样。值没有被旋转，所以一个词交出的东西无论它站在哪里都相同；位置改变的只是两者之间传递多少注意力。现在这叠块能区分 hunter chases stag 和 stag chases hunter，而且它不在意位置编号从哪里开始，因为把所有词沿序列移动相同的位置数不会改变任何分数。各对的角度按一个常数因子逐对递减。在苏剑林（Jianlin Su）及其同事 2021 年公布的方案中，一个 128 个条目的头的第一对，每走一个位置转过一弧度，约 57 度；最后一对则慢到约每 54,000 个位置才绕一圈。快的那些对像钟表的秒针，能区分近邻并在几个位置内重新绕回；慢的那些对像时针，能区分相隔数千个位置的词。2017 年的设计给每个词加上一列由它的位置决定的正弦和余弦，事先固定，这些对也随位置前进而旋转；而 2019 年和 2020 年的机器改为给每个位置学习一列参数。


b its & p ieces

零碎片段


The words of a passage have so far been words, though in these machines they are pieces of words, chosen by a method that began as a way to compress files. Philip Gage published it in 1994: find the pair of adjacent symbols that occurs most often in the data, replace it everywhere by a single new symbol, and repeat. In 2015 Sennrich, Haddow and Birch applied it to the words of a language, for translation, starting from the letters and stopping after a number of merges chosen in advance. Run on the text of this book, with every letter in lower case and a mark at the end of each word so that a piece can know it ends one, the first merges make single symbols of an e that ends a word, then of an s that ends a word, then of t and h, and soon of th and e. Stopped at two thousand symbols, the method has made whole symbols of the words the book uses often and leaves in pieces the words it uses rarely or never:

到目前为止，一段文字中的词一直就是词，不过在这些机器里它们是词的碎片，由一种起初用于压缩文件的方法选出。Philip Gage 在 1994 年发表了它：找出数据中出现最频繁的一对相邻符号，把所有出现处都替换成一个新符号，然后重复。2015 年，Sennrich、Haddow 和 Birch 把它用于一种语言的词以做翻译，从字母开始，在预先选定的合并次数后停止。把它运行在这本书的文本上——所有字母小写，每个词末尾加一个标记，使一个碎片能知道自己结束了一个词——最初的合并把词尾的 e 变成单个符号，然后是词尾的 s，然后是 t 和 h，很快又有 th 和 e。在两千个符号处停下时，这个方法已把本书常用的词做成完整的符号，而把很少用或从不用的词留成碎片：


backpropagation backpropagation napier napier surprisingly surpri ⋅ sing ⋅ ly carving car ⋅ ving softening so ⋅ f ⋅ ten ⋅ ing eigenvalue ei ⋅ gen ⋅ value

Nothing but use makes the vocabulary: a pair becomes a symbol because it is common. Any word can be spelled in the pieces, since the letters are among them, and the common words cost one piece each, so that the 92,980words of the book before this chapter become 109,942 pieces. The pieces are this fine only because the vocabulary is small and the text it was made from is short.

只有使用才会造就词汇表：一对符号之所以成为一个符号，是因为它常见。任何词都能用这些碎片拼写出来，因为字母就在其中；常用词各只花一个碎片，于是本章之前本书的 92,980 个词变成了 109,942 个碎片。碎片之所以能这么细，仅仅因为词汇表小、用来生成它的文本也短。


305


<!-- Page 314 -->
![page 314](images/image-343.png)
![page 314](images/image-344.png)

chapter 40

A 32 machine 4572 that 326 writes 6797 sentences 13439 must 1276 first 717 hold 1745 words 2456 . 13 The 464 chees 27384 este 29872 ak 461 was 373 invented 15646 in 287 Philadelphia 8857 . 13 figure 40.5. Two sentences in the 50,257 tokens of the machines of 2019 and 2020, each token with its number; a word’s first token carries the space before it, drawn as a gap. Only the sandwich is cut.

A 32 machine 4572 that 326 writes 6797 sentences 13439 must 1276 first 717 hold 1745 words 2456 . 13 The 464 chees 27384 este 29872 ak 461 was 373 invented 15646 in 287 Philadelphia 8857 . 13 图 40.5. 2019 年和 2020 年机器的 50,257 个 token 中的两个句子，每个 token 都带着自己的编号；一个词的第一个 token 携带它前面的空格，画成一道空隙。只有那个三明治被切开了。


The pieces are called tokens. The machines of 2019 and 2020 began from the 256 values of a byte, which spell every alphabet and every symbol that a computer stores, made 50,000 merges, and added one token to mark the end of a text, 50,257 in all, so the fifty thousand words of a language model were tokens all along. A vocabulary that large keeps the common words whole, each with the space before it, and cuts only the rarer ones. Vocabularies have grown since, to hundreds of thousands of tokens in many machines, and they differ from one machine to the next in size and in where they cut; some designs do without a fixed vocabulary and read the bytes themselves. Every one of them hands the machine a sequence of numbers, each standing for a piece of text.

这些碎片称为 token。2019 年和 2020 年的机器从一个字节的 256 个值出发——它们能拼写计算机存储的每一种字母和符号——做了 50,000 次合并，又加了一个 token 来标记文本结束，总共 50,257 个；所以一个语言模型的五万个“词”一直都是 token。这么大的词汇表把常用词保持完整，每个都带着它前面的空格，只切开较稀有的词。此后词汇表继续增长，在许多机器中达到数十万个 token；不同机器在规模和切分位置上都不同；有些设计干脆不用固定词汇表，直接读取字节。它们每一个都交给机器一列数字，每个数字代表一段文本碎片。


up next

下一步


softmax 𝐱

𝐄 T 𝐳 ̂𝐲

figure 40.6. The scores. Row 𝑡 of 𝚬 T meets 𝐱 in entry 𝑡 of 𝐳, and softmax turns 𝐳 into ̂𝐲. Each token has a column of 𝑑 numbers, its embed ding, kept in a table 𝐄 that has 𝑑 rows and a col umn for every token of the vocabulary. The table is learned with the rest of the parameters, carved, as the vectors made by counting were, from the whole of the text, and a passage enters the first block as the columns of 𝐄 for its tokens, set side by side. When the passage leaves the last block, the column of each token is normalized once more, and the result, 𝐱, is scored against every token of the vocabulary by the dot product: the scores are 𝐳 = 𝐄T 𝐱, whose entry 𝑡 is the dot product of 𝐱 with column 𝑡 of 𝐄. In the design of 2017, and in many machines since, 𝐄 is the very table that supplied the columns at the start, which comes naturally, since the column has stayed in the space of the embeddings all along. Softmax turns the scores, one for each token, into a distribution ̂𝐲 about the token that comes next, one row of a matrix like Markov’s, chosen by the passage itself. Because the scores are dot products, the rate of the loss in that last column has a plain reading. If the token that came next was 𝑐, the loss is the surpriseln 1 ̂𝑦𝑐 , its rate in the scores is the seed ( ̂𝐲 − 𝐞𝑐 ) T , and since 𝐳 = 𝐄T 𝐱, its rate in 𝐱 is the row

图 40.6. 分数。𝚬 T 的第 𝑡 行与 𝐱 在 𝐳 的第 𝑡 个条目相遇，softmax 把 𝐳 变成 ̂𝐲。每个 token 都有一列 𝑑 个数，即它的嵌入（embedding），保存在一张表 𝐄 中——这张表有 𝑑 行，词汇表中每个 token 一列。这张表与其余参数一起被学习，像统计做出的向量一样，是从整篇文本中雕刻出来的；一段文字进入第一个块时，就是它的各个 token 在 𝐄 中的列并排在一起。当文字离开最后一个块时，每个 token 的列再归一化一次，所得结果 𝐱 用点积与词汇表中的每个 token 打分：分数是 𝐳 = 𝐄T 𝐱，其第 𝑡 个条目是 𝐱 与 𝐄 第 𝑡 列的点积。在 2017 年的设计中，以及此后许多机器中，𝐄 正是最初提供那些列的那张表——这很自然，因为那一列一直待在嵌入空间里。softmax 把这些分数（每个 token 一个）变成关于下一个 token 的分布 ̂𝐲——类似马尔可夫矩阵的一行，由这段文字自己选出。由于分数是点积，损失对最后那一列的变化率有一个直白的解释。若下一个出现的 token 是 𝑐，损失就是惊讶度 ln 1 ̂𝑦𝑐 ，它对分数的变化率是种子 ( ̂𝐲 − 𝐞𝑐 ) T ；又因为 𝐳 = 𝐄T 𝐱，它对 𝐱 的变化率就是行


( ̂𝐲 − 𝐞𝑐 ) T𝐄 T = (𝐄 ̂𝐲 − 𝐄𝐞𝑐 ) T .

306


<!-- Page 315 -->
![page 315](images/image-345.png)

the statue

Here 𝐄𝐞𝑐 is the vector of the token that actually came, and 𝐄 ̂𝐲 is the average of all the token vectors, weighted by the distribution. The sensitivity that starts back through the stack asks for the column to move toward the first and away from the second. Training sets the parameters of every block so that the column of each token, carried down the residual stream and added to at every part, leaves the last block aligned with the vector of the token after it.

这里 𝐄𝐞𝑐 是实际出现的那个 token 的向量，而 𝐄 ̂𝐲 是按该分布加权的所有 token 向量的平均。往回穿过堆叠的敏感度要求这一列朝第一个移动、远离第二个。训练设定每个块的参数，使每个 token 的列沿残差流下行、在每一部分被加上一些东西后，离开最后一个块时与它后面那个 token 的向量对齐。


figure 40.7. Attention weights under the mask, for five tokens. Column 𝑖 is the attention token 𝑖 pays. The mask. The column of the token at place 𝑖 is read for the token at place 𝑖 + 1, so it must not have seen that token, or the task would be copying. Before softmax, the score of every later token is set to −∞, which softmax turns into a weight of 0, since 𝑒 𝑧 falls to 0 as 𝑧 falls without bound. With the tokens as columns, the entry in row 𝑗 and column 𝑖 of the table of attention weights is the attention that token 𝑖 pays to token 𝑗, and it is now zero whenever 𝑗 > 𝑖: the table is upper triangular. A block computes the new column of token 𝑖 from the old columns of tokens 1 to 𝑖, which were computed from tokens 1 to 𝑖 in their turn, so after any number of blocks the column at place 𝑖 depends on the first 𝑖 tokens alone. Under the mask, the sentence about the bank passed on a walk along the river is read differently: the column at bank is never turned by river or closed, which come after it, and the turning is done instead at the later tokens, each of which looks back at bank and at everything before it. The mask also breaks the symmetry of renumbering, since a token’s place now decides which others it may see, though it gives the scores no measure of how far apart two tokens stand, which is what the turns supply. With the mask, a stretch of 𝑛 tokens cut from a longer text is 𝑛 examples at once. The column of each token, leaving the last block, is scored against the token that follows it in the text, the loss is the average surprise over all of them, the seed is formed at every place, and the chain rule, run backward, carries it through every block to every parameter. Where the table 𝐄 serves at both ends of the stack, it receives rates from both, and they add. Descent takes its steps on mini-batches of such stretches. Nothing is drawn in training and no one labels anything: each distribution is compared with the token that the text actually holds, the text supplying its own targets, and training of this kind is called self-supervised.

图 40.7. 掩码下的注意力权重，对五个 token。第 𝑖 列是 token 𝑖 付出的注意力。掩码。位置 𝑖 处 token 的列被读给位置 𝑖 + 1 处的 token，所以它一定不能看见那个 token，否则任务就成了抄袭。在 softmax 之前，每个更靠后的 token 的分数都被设为 −∞，softmax 把它变成权重 0，因为 𝑧 无界下降时 𝑒 𝑧 趋于 0。以 token 为列时，注意力权重表第 𝑗 行第 𝑖 列的条目，是 token 𝑖 投向 token 𝑗 的注意力；现在只要 𝑗 > 𝑖 它就是 0：这张表是上三角的。一个块由 token 1 到 𝑖 的旧列算出 token 𝑖 的新列，而那些旧列又依次由 token 1 到 𝑖 算出，所以经过任意数量的块之后，位置 𝑖 的列只依赖前 𝑖 个 token。在掩码下，关于沿河散步时经过银行的那句话被以不同方式读取：bank 处的列不会被排在它后面的 river 或 closed 转动，转动改由那些更靠后的 token 完成，它们每一个都回头看 bank 以及它之前的一切。掩码也打破了重新编号的对称性，因为一个 token 的位置现在决定它可以看见哪些其他 token；不过它并没有给分数提供两个 token 相距多远的度量——那正是旋转所提供的。有了掩码，从较长文本中截出的一段 𝑛 个 token，一下子就是 𝑛 个样本。每个 token 离开最后一个块时的列，与文本中紧跟它的 token 打分，损失是所有这些 token 的平均惊讶度，种子在每个位置形成，链式法则反向运行，把它穿过每个块送到每个参数。在表 𝐄 同时服务于堆叠两端之处，它从两端接收梯度，两者相加。下降法在这种片段的小批量上迈步。训练中什么都不抽样，也没人标注任何东西：每个分布都与文本实际持有的 token 比较，文本自己提供目标；这类训练称为自监督（self-supervised）。


f irst words

最初的词


A trained machine writes by running on its own output. Give it a passage, take the distribution that its last column yields about the token that comes next, draw a token from that distribution at the chosen temperature, set the token at the end of the passage, and run again. The mask makes running again cheap. The columns of the tokens already in the passage were computed from those tokens alone, and a token set down after them changes none of them. The machine therefore keeps, at every block, the keys and values of every

训练好的机器靠在自己的输出上运行来写作。给它一段文字，取它最后一列给出的关于下一个 token 的分布，在选定温度下从该分布抽一个 token，把它放在这段文字末尾，再运行一次。掩码让再次运行很便宜。段落中已有 token 的列只由那些 token 算出，之后放下的 token 不会改变其中任何一个。因此机器在每个块都保留着到目前为止每个 token 的键和值，而


307


<!-- Page 316 -->
![page 316](images/image-346.png)

chapter 40

token so far, and a new token costs a single column carried down the stack, its query scored at each block against the keys that are kept: 𝑂(𝑛) scores at a block for a passage of 𝑛 tokens, where filling the whole table afresh would take 𝑂(𝑛2 ). The systems that people talk with are machines of this kind trained further, by meth ods this book leaves aside: on conversations written out by people as examples, on people’s judgments of which of their answers were better, and on problems whose answers can be checked, such as proofs and programs.

一个新 token 只花一列穿过堆叠，它的查询在每个块与保留的键打分：对 𝑛 个 token 的段落，一个块需要 𝑂(𝑛) 次打分，而重新填满整张表要花 𝑂(𝑛2)。人们与之交谈的那些系统，是这样的机器经过进一步训练而成的，方法本书略去不谈：用人们写出的对话作为样本，用人们对哪些回答更好的判断，以及答案可以检验的问题，比如证明和程序。


the cat sat

ran

is on

down the

0.3 0.2 0.3 0.4 0.6 0.8

⋯

⋯ ⋯ ⋯

figure 40.8. A passage and some continuations, with chances made up. The chance of sat on the is the product along its path, 0.4 × 0.6 × 0.8 = 0.192; its surprise is the sum of the three. Each token is drawn from a distribution com puted from the passage as it stands, so the chance that the machine writes a given continuation is a product: the chance it gave the first token, times the chance it gave the second once the first was set down, and so on, since 𝑃(𝐴 and 𝐵) = 𝑃(𝐴) 𝑃(𝐵 ∣ 𝐴)at every step. The surprise of the whole continuation is the sum of the surprises of its tokens, which is the quantity that training low ered, token by token, on text that people wrote. Only at the temperature of training, 1, are the to kens drawn with the chances that training shaped, and any other temperature changes every factor of the product. The product is the chance that a continuation is written, shaped by what people wrote; it is not the chance that what the continuation says is true.

图 40.8. 一段文字和几种续写，概率是编造的。sat 接在 the 后面的概率是沿它那条路径的乘积 0.4 × 0.6 × 0.8 = 0.192；它的惊讶度是三者之和。每个 token 都是从按当前这段文字算出的分布中抽出的，所以机器写出某个给定续写的概率是一个乘积：它给第一个 token 的概率，乘以第一个放下后给第二个的概率，如此等等，因为每一步都有 𝑃(𝐴 and 𝐵) = 𝑃(𝐴) 𝑃(𝐵 ∣ 𝐴)。整段续写的惊讶度是它各个 token 惊讶度之和——这正是训练在人们写下的文本上逐 token 降低的量。只有在训练温度 1 下，token 才按训练所塑造的概率被抽出；任何别的温度都会改变乘积中的每一个因子。这个乘积是一个续写被写出的概率，由人们写过的东西塑造；它并不是续写所说内容为真的概率。


308


<!-- Page 317 -->

ep ilogue
