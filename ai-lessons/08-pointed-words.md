# Pointed Words
指向的词

A machine that writes sentences must manage words. Any word held by a machine keeps neither of the forms by which people know it intact: it makes no sound, and its spelling survives only as a row of numbers, one for each letter (according to a code agreed on in 1963 and still in use), which records the letters and nothing else. In it tune and dune differ in a single number, though they have nothing to do with each other, while tune and song, which nearly share a meaning, share a single letter. Spelling is the wrong address for a word.

一台写句子的机器必须处理词。机器持有的任何一个词，都不完整地保留人们认识它的两种形式：它不发出声音，其拼写只是一行数字（每个字母对应一个数，依据 1963 年约定并沿用至今的编码）残留下来，而这行数字只记录字母，别无其他。在其中，tune 与 dune 只差一个数，尽管二者毫无关系；而 tune 与 song 意义几乎相同，却只共享一个字母。对于词而言，拼写是错误的地址。

tune 116 117 110 101 dune 100 117 110 101 song 115 111 110 103 100

figure 8.1. Three words as letter codes. One number tells tune from dune. A machine that is to read and write needs a third form for a word, one in which likeness of meaning can be mea sured, and for vectors the measuring is already done. Co sine similarity, the dot product divided by two lengths, is 1 for two vectors pointing the same way and 0 for two at right angles, in any number of dimensions. Give every word a vector, then, and arrange matters so that words of like meaning point in like directions, and similarity of direction will measure similarity of meaning. Everything depends on the arranging, and the first attempt is the obvious one: to count.

图 8.1. 三个词作为字母编码。一个数就把 tune 与 dune 区分开。一台要读要写的机器，需要词的第三种形式，一种其中意义相近可以被度量的形式；而对向量来说，度量早已完成。余弦相似度即点积除以两个长度，在任意维度中，对同向的两个向量为 1，对成直角的两个向量为 0。那么，给每个词一个向量，并设法让意义相近的词指向相近的方向，方向的相似就会度量意义的相似。一切取决于这种安排，而第一次尝试是显而易见的：数数。

word count
词频计数

The words that occur in a handful of short documents, listed once each, make up their vocabulary, and each word is given a direction of its own, in a space with one dimension for every word of the vocabulary. A document then becomes the column that records how many times each word occurs in it. Here are four documents, each a single sentence:

出现在少量短文档中的词，每个只列一次，构成这些文档的词汇表；在一个为每个词汇词设一维的空间里，每个词被赋予自己的方向。于是一篇文档就变成一列，记录每个词在其中出现的次数。这里有四篇文档，各是一句话：

A a dolphin swam beside the boat B a whale swam beside the boat C a cheesesteak swam beside the boat D the boat sank

Nine different words occur in them, and so each document is a vector of ℝ 9 , a column

其中出现了九个不同的词，因此每篇文档都是 ℝ 9 中的一个向量，即一列

45 vi · 574


<!-- Page 54 -->

chapter 8

with one row for each word: A B C D a 1 1 1 0 beside 1 1 1 0 boat 1 1 1 1 cheesesteak 0 0 1 0 dolphin 1 0 0 0 sank 0 0 0 1 swam 1 1 1 0 the 1 1 1 1 whale 0 1 0 0 Each of the first three columns has six entries equal to 1, and so length √6, and the fourth has length √3. Where every count is 0 or 1, the dot product of two columns counts the words their documents share: A and D share the and boat, so their cosine similarity is 2/(√6 √3) ≈ 0.47, while my car would not start, which shares no word with any of the four, would score exactly 0 against each, once its own words were given rows. Documents that use mostly the same words point nearly the same way, documents with no word in common stand at right angles, and between these extremes the similarity behaves sensibly. Counting of this kind has been used to search collections of documents since the work of Gerard Salton and others in the 1960s, refined so that small words such as the and a, which turn up everywhere and so say nothing about anything, count for less. A dolphin and a whale are close relations, and a cheesesteak is a sandwich (and so much more), yet cosine similarity puts A beside B exactly where it puts A beside C: each pair of sentences shares five words and differs in one, and each scores 5/6 ≈ 0.83, the whale no nearer to the dolphin than the cheesesteak is.

每个词占一行：A B C D a 1 1 1 0 beside 1 1 1 0 boat 1 1 1 1 cheesesteak 0 0 1 0 dolphin 1 0 0 0 sank 0 0 0 1 swam 1 1 1 0 the 1 1 1 1 whale 0 1 0 0 前三列各有六项等于 1，故长度为 √6，第四列长度为 √3。在每项计数都为 0 或 1 时，两列点积就是它们文档共有的词数：A 与 D 共有 the 和 boat，故其余弦相似度为 2/(√6 √3) ≈ 0.47；而 my car would not start 与这四篇都不共词，一旦给它自己的词也安排了行，它对每一篇的得分都恰为 0。用词大致相同的文档指向几乎相同的方向，没有共同词的文档则成直角，而在这两个极端之间，相似度表现合理。自 20 世纪 60 年代杰拉德·萨尔顿等人的工作以来，这类计数已被用于检索文档集合，并经过改进，使 the、a 这类到处出现、因而不传达任何信息的小词权重降低。海豚与鲸是近亲，而 cheesesteak 是一种三明治（还不止如此），然而余弦相似度把 A 与 B 的接近程度排得和 A 与 C 完全一样：每对句子共有五个词、只差一个，得分都是 5/6 ≈ 0.83，鲸并不比 cheesesteak 更接近海豚。

( 0 1 0 0 ) + ( 0 0 0 1 ) + ( 0 1 0 0 ) = ( 0 2 0 1 )

figure 8.2. A word is a column with one 1; a document, the sum of its words. The fault lies in the axes, for before it joins a document a single word is a column of its own, with a 1 in its own row and 0 in every other, and a docu ment is the sum of the columns of its words, so that a word used twice is counted twice. Write 𝐞dolphin for the column of dolphin, and so on. The columns of two different words have their 1s in different rows, every term of their dot product contains a 0, and

图 8.2. 一个词是只含一个 1 的列；一篇文档是其各词之和。毛病出在坐标轴上，因为在加入文档之前，单个词自有其列，在自己的行上是 1，其余各行都是 0；而文档是其各词所列之和，于是一个用了两次的词就被数两次。把 dolphin 的列记作 𝐞dolphin，诸如此类。两个不同词的列，其 1 位于不同的行，点积的每一项都含一个 0，且

𝐞dolphin ⋅ 𝐞whale = 0. Any two different words are perpendicular: car and automobile, two names for one thing, stand at a right angle exactly as car and cheesesteak do, and the only likeness that counting can register between two documents is the use of the very same word. The dimension is enormous besides: one for every word of the vocabulary, tens of thousands for a modest collection of documents and hundreds of thousands for a large one, and nearly all of those dimensions are spent recording, over and over, that one word is not another.

𝐞dolphin ⋅ 𝐞whale = 0。任意两个不同的词都互相垂直：car 与 automobile 是同一事物的两个名称，它们成直角，正如 car 与 cheesesteak 一样；而计数所能记录的两篇文档之间的相似，只有使用完全相同的词这一点。此外，维数大得惊人：词汇表中每个词占一维，中等规模的文档集合有数万维，大型的有数十万维，而几乎所有这些维度都一遍遍地用于记录“一个词不是另一个词”。

46


<!-- Page 55 -->
![page 55](images/image-049.png)
![page 55](images/image-050.png)

po inted words

dolph in

𝐞dolphin dolphin

400,000 300

figure 8.3. Dolphin counted, one 1 in 400,000, and learned, 300 numbers. What is wanted is the reverse on both counts: far fewer di mensions, and words that share directions. In 2014 Pen nington, Socher, and Manning published a collection of word vectors that they called GloVe, for global vec tors, made from six billion words of English drawn from Wikipedia and newswire, which gives each of 400,000 words a column of 300 numbers. The column for dog begins

图 8.3. 被计数的 dolphin：在 400,000 中有一个 1；被学习的 dolphin：300 个数。人们想要的恰好在两方面相反：维度少得多，而意义相近的词共享方向。2014 年，Pennington、Socher 和 Manning 发布了一组词向量，称之为 GloVe（全局向量），由取自维基百科和新闻电讯的六十亿英文单词制成，它给 400,000 个词中的每一个都配上一列 300 个数。dog 的那一列开头是

dog = ( −0.1104 0.8122 0.0737 0.1902 ⋮ )

and runs on for three hundred entries, none with a meaning that can be read off alone. Here and henceforth, a word set in a formula stands for its vector. What meaning the vectors hold lies in relations among them, and such are what cosine similarity measures:

并延续三百项，其中没有哪一项的意义可以单独读出。这里以及此后，置于公式中的词代表它的向量。这些向量所承载的意义存在于它们彼此的关系之中，而余弦相似度所度量的正是这类关系：

cosine angle dog, cat 0.68 47∘ dolphin, whale 0.63 51∘ car, automobile 0.60 53∘ song, tune 0.60 53∘ puppy, dog 0.59 54∘ cheesesteak, hoagie 0.49 61∘ tune, dune 0.03 88∘ dolphin, cheesesteak −0.04 92∘

Car and automobile, perpendicular when counted, now stand 53 degrees apart. Ranked by cosine similarity, the nearest neighbors of dolphin are whale, bottlenose, dolphins and shark, and the nearest neighbors of cheesesteak are cheesesteaks, philly, hoagie and sandwich. The pair that spelling set side by side has come apart, tune and dune now nearly perpendicular, while tune and song lean together. The vectors were made from written text alone. Nothing that went into their making ever heard a word spoken, and nothing in them records how a word is spelled, for to the process that made them each word was one indivisible symbol, and tune no more resembled dune than whale. A word in this space is known only by where it stands.

car 与 automobile 在计数时互相垂直，如今却相距 53 度。按余弦相似度排序，dolphin 的最近邻是 whale、bottlenose、dolphins 和 shark，而 cheesesteak 的最近邻是 cheesesteaks、philly、hoagie 和 sandwich。拼写曾把它们并排放在一起的那一对已经分开：tune 与 dune 如今几乎垂直，而 tune 与 song 则相互靠拢。这些向量仅由书面文本制成。制作过程中没有任何东西听过一个词被说出来，其中也没有任何东西记录一个词如何拼写，因为对制作它们的过程而言，每个词都是一个不可分割的符号，tune 与 dune 的相似程度并不高于 whale。在这个空间中，一个词只由它所处的位置为人所知。

dog years
狗的岁月

Positions can be subtracted, and the difference dog − puppy is the arrow from the head of the vector for puppy to the head of the vector for dog, the arrow of growing up. Where the

位置可以相减，差 dog − puppy 就是从 puppy 向量的头部指向 dog 向量头部的箭，即成长之箭。那条

47


<!-- Page 56 -->

chapter 8

same arrow leads, laid down at kitten, is a fair question. Tomas Mikolov and his colleagues put questions of this kind to word vectors in 2013, and in GloVe

同样的箭放在 kitten 上会指向何处，是个合理的问题。托马斯·米科洛夫及其同事在 2013 年用这类问题去考问词向量，而在 GloVe 中

dog − puppy + kitten

lies nearer to cat than to any word other than the three used to make it. That qualification carries weight, for the vector nearest to dog − puppy + kitten is dog itself, at a cosine of 0.68; kitten comes next, at 0.66, and cat only third, at 0.59, ahead of dogs, pet and cats. Adding the arrow turns the vector away from kitten and toward cat, raising its cosine with cat from 0.43 to 0.59, without turning it far enough to reach cat first. The standard test of such analogies therefore sets the three words aside, and the answer is then cat. The arrow runs the other way as well, cat − kitten + puppy ending nearest to dog once its three words are set aside.

比除用来构成它的那三个词以外的任何词都更靠近 cat。这个限定很重要，因为最靠近 dog − puppy + kitten 的向量其实是 dog 本身，余弦为 0.68；其次是 kitten，为 0.66，cat 只排第三，为 0.59，领先于 dogs、pet 和 cats。加上这支箭使向量从 kitten 转向 cat，把它与 cat 的余弦从 0.43 提高到 0.59，但转得还不够远，未能让 cat 排到第一。因此，这类类比的标准测试把那三个词搁置一旁，于是答案就是 cat。这支箭也能反着走：cat − kitten + puppy 在搁置其三个词后，最终最靠近 dog。

puppy dog

kitten cat

figure 8.4. A cartoon. The arrow from puppy to dog, laid down at kitten, ends near cat. Other arrows carry other relations. The arrow from france to paris, laid down at italy, ends near est to rome, at 0.73, so that paris − france + italy answers a question about capitals, while the arrow from walk to walked, laid down at swim, ends nearest to swim itself and next to swam, answer ing a question about grammar once the inputs are set aside. Nobody told the vectors that Rome is a capital or that swam is a past tense. None of this is exact. The arrow from puppy to dog and the arrow from kitten to cat, which a perfect analogy would make equal, stand 62 degrees apart, and in three hundred dimen sions the four words lie in no one plane. Some arrows go astray altogether: laid down at cat, the arrow from dog to bark ends nearest to twigs, twig and trunks, and meow is the 743rd word in line, the vectors knowing bark mostly as the covering of a tree. The parallelogram that the arithmetic suggests is a cartoon of something looser, a neighborhood, in which the right word is the nearest one not already on the page.

图 8.4. 一幅漫画。从 puppy 指向 dog 的箭，放在 kitten 上，终止于 cat 附近。别的箭承载别的关系。从 france 指向 paris 的箭，放在 italy 上，终止于 rome 附近（0.73），于是 paris − france + italy 回答了一个关于首都的问题；而从 walk 指向 walked 的箭，放在 swim 上，终止处最靠近 swim 本身，其次是 swam，在搁置输入词后回答了一个关于语法的问题。没有人告诉这些向量罗马是首都，也没有人告诉它们 swam 是过去式。这一切都不精确。完美的类比本会使从 puppy 到 dog 的箭与从 kitten 到 cat 的箭相等，但二者相距 62 度，而且在三百个维度中，这四个词并不共面。有些箭完全走偏：把从 dog 到 bark 的箭放在 cat 上，终止处最靠近 twigs、twig 和 trunks，而 meow 排在第 743 位——在向量看来，bark 主要是树皮。算术所暗示的那个平行四边形，只是对某种更松散之物的漫画：一个邻域，其中正确的词就是尚未出现在纸面上的最近者。

pennsylvania

massachusetts illinois michigan ohio

philadelphia

boston chicago detroit

cleveland

figure 8.5. Five states and their chief cities, projected to the plane in which they spread most. The five arrows run nearly parallel, and the one from pennsylvania to philadelphia, laid down at another state, ends nearest its city.

图 8.5. 五个州及其主要城市，投影到它们展开得最开的平面上。五支箭几乎平行，从 pennsylvania 指向 philadelphia 的那支，放在另一个州上，终止处最靠近该州的城市。

48


<!-- Page 57 -->
![page 57](images/image-051.png)

po inted words

dolphin whale dolphins

shark

whales turtle tuna

fish

cheesesteak theological

30°

60°

90°

figure 8.6. The 20,000 commonest words, each placed at its angle from dolphin, in a random direction, with cheesesteak added.

图 8.6. 两万个最常见词，每个都按它与 dolphin 的夹角放置在一个随机方向上，另加上 cheesesteak。

strangers
陌生人

Cosine similarity puts dolphin and cheesesteak at −0.04, an angle of 92 degrees, and the pair is in no way special. Set dolphin at the center of a dial, and place each of the 20,000 commonest words at a distance from the center equal to its angle from dolphin, in a direction around the center chosen at random, so that only the distance means anything. Four words come within 60 degrees: whale, dolphins, shark and whales. A few dozen more, turtle and tuna and fish among them, lie somewhat farther out, and beyond them the dial stands nearly empty out to a crowded ring, where almost ninety-eight words in every hundred lie between 80 and 100 degrees from dolphin. Cheesesteak sits in that ring with almost everything else, and the farthest word of all, theological, is only 103 degrees away. Centered on cat or on car, the dial shows the same picture: a handful of close relations and a crowded ring, a little wider around car. Pairs drawn at random from the 50,000 commonest words, a million of them, average 89.4 degrees apart, and about one pair in two thousand comes closer than 60 degrees. Almost no two words in a language have anything to do with each other, and the vectors bear it out. Counting made every pair of words perpendicular by construction, and that was its defect, since it left related words no way to lean together. The learned vectors leave them free to lean, and those that are related do. The rest stand close to right angles, as counting

余弦相似度把 dolphin 与 cheesesteak 放在 −0.04，即 92 度，而这一对毫无特别之处。把 dolphin 放在一个表盘的中心，把两万个最常见词中的每一个都放在距中心等于它与 dolphin 夹角的位置，方向则绕中心随机选取，于是只有距离有意义。有四个词落在 60 度以内：whale、dolphins、shark 和 whales。再多几十个，其中包括 turtle、tuna 和 fish，位置稍远一些；再往外，表盘几乎空着，直到一个拥挤的圆环，其中几乎每百个词里有九十八个与 dolphin 的夹角在 80 到 100 度之间。cheesesteak 与几乎所有其他词一起待在那个圆环里，而最远的词 theological 也只相距 103 度。以 cat 或 car 为中心，表盘呈现同样的图景：少数近亲和一个拥挤的圆环，绕 car 的圆环略宽一些。从五万个最常见词中随机抽取词对，抽一百万对，平均相距 89.4 度，约每两千对中有一对近于 60 度。一种语言中几乎没有哪两个词彼此有关，向量证实了这一点。计数从构造上使每一对词都垂直，这正是它的缺陷，因为它让相关的词无从相互靠拢。学得的向量则让它们自由倾斜，而相关的词确实倾斜了。其余的词则接近直角，正如计数

49

<!-- Image omitted -->


<!-- Page 58 -->

chapter 8

forced them to, though here nothing forced them. Yet a mystery remains: how have six billion words of text become meaningful columns of numbers?

强迫它们那样，尽管在这里没有任何东西强迫它们。然而仍有一个谜：六十亿词的文本是怎么变成有意义的一列列数字的？

50


<!-- Page 59 -->

9
