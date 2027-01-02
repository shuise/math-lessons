# Carving Words
雕刻词语


C ar and automobile seldom share a sentence, since a writer who has chosen one word rarely reaches for the other a few words later. They keep the same company all the same. Both are driven and parked, both have engines and tires, both go down roads, and a reader who met either for the first time could learn most of what it means from the words around it. The linguist Zellig Harris made a method of the observation in 1954, proposing that words which differ in meaning differ in the company they keep, and three years later J. R. Firth put it in a line that the subject has quoted ever since: You shall know a word by the company it keeps. Counting the words of documents had made every word a stranger to every other, because a word was its own axis and two words could meet only by being the same. The company of a word is a different thing to count, a list of other words, and two words with no letter or sentence in common can have nearly the same list.

car（汽车）和 automobile（机动车）很少出现在同一个句子里，因为作者选定了其中一个词之后，几个词之后很少再去用另一个。尽管如此，它们结交的是同一类伙伴。两者都被驾驶和停放，都有发动机和轮胎，都沿着道路行驶；一个初次遇到其中任何一个词的读者，都能从它周围的词里学到它大部分的含义。语言学家泽利格·哈里斯（Zellig Harris）在 1954 年把这一观察变成了一种方法，提出意义不同的词所结交的伙伴也不同；三年后 J. R. 弗斯（J. R. Firth）把它写成一句话，此后该领域一直引用：观其伴，知其词（You shall know a word by the company it keeps）。统计文档中的词曾使每个词对其他词都是陌生的，因为每个词自成一条坐标轴，两个词只有完全相同才能相遇。而一个词的“伙伴”是另一种可统计的东西——一张其他词的清单；两个没有任何字母或句子相同的词，却可能拥有几乎相同的清单。


company

相伴


Here are twelve short sentences:

这里有十二个短句：


the dolphin swam through the water the river flooded the bank a whale swam beside the boat they fished from the bank of the river the whale chased fish through the water the bank raised the rate on the loan the dolphin followed the boat she paid the loan with money from the bank fish swam in the river the rate on the loan rose the boat drifted down the river money earns a low rate

海豚游过水面　河水淹没了河岸　一头鲸在船边游过　他们从河岸钓鱼　鲸在水里追逐鱼　银行提高了贷款利率　海豚跟着船　她用银行里的钱还清了贷款　鱼在河里游　贷款的利率上升了　船沿河漂流　钱赚得很低的利率


Eleven words are kept, water, river, fish, swam, boat, dolphin, whale, bank, loan, money and rate, and the rest struck out, fished included, since only the exact word counts. Two of the kept words keep company when they stand in the same sentence. A table with a row and a column for each word records how often each pair does: bank and river share two sentences, so the entry in the row of bank and the column of river is 2, and so is the entry in the row of river and the column of bank, since company is mutual. The table, 𝐂, is 11 × 11 and symmetric, its diagonal is left at 0, and most of its entries are 0: of the 110 entries off the diagonal, 68 record a pair that never meets. In practice the sentence

保留下来的是十一个词：water、river、fish、swam、boat、dolphin、whale、bank、loan、money 和 rate，其余的都被划掉，fished 也在内，因为只有完全一致的词才算数。两个保留下来的词若出现在同一个句子里，就算结伴。一张为每个词设一行一列的表格记录了每一对词结伴的频次：bank 和 river 共用两个句子，所以 bank 行、river 列的条目是 2；由于结伴是相互的，river 行、bank 列的条目也是 2。这张表 𝐂 是 11 × 11 的对称矩阵，对角线留作 0，大多数条目都是 0：对角线之外的 110 个条目中，有 68 个记录的是从未相遇的一对。在实践中，这个句子


275 x · 248


<!-- Page 284 -->
![page 284](images/image-302.png)

chapter 36

𝐂 dolphin whale

figure 36.1. The toy’s table of counts, darker for 2 than for 1, blank for 0. The rows of dolphin and whale, stood upright, share three companions.

图 36.1. 这个玩具示例的计数表：2 比 1 颜色更深，0 则留白。dolphin 和 whale 两行竖起来后，共有三个伙伴。


is replaced by a window of a few words on either side, and the twelve sentences by a few billion words of text, and nothing else changes. Markov’s count of which letter followed which in Eugene Onegin was a table of the same kind, with vowels and consonants for words and a window of one, though his was not symmetric, since it recorded which letter came first. Dolphin and whale never share a sentence, and the entry for the pair is 0, though their rows say more. The row of dolphin has a 1 under water, swam and boat; the row of whale has a 1 under each of the same three and under fish besides. As vectors of ℝ 11 the two

被替换为两侧各几个词的窗口，那十二个句子被替换为数十亿词的文本，其他一切不变。马尔可夫（Markov）统计《叶甫盖尼·奥涅金》（Eugene Onegin）中哪个字母跟在哪个字母后面，用的是同一类表：以元音和辅音代替词，窗口为一个；只是他的表并不对称，因为它记录的是哪个字母在前。dolphin 和 whale 从不共用一个句子，这一对的条目是 0，尽管它们的行透露的更多。dolphin 行在 water、swam 和 boat 下各有一个 1；whale 行在这同样的三个词下各有一个 1，此外在 fish 下还有一个。作为 ℝ 11 中的向量，这两


rows have dot product 3 and lengths √3 and 2, so the cosine similarity is 3/(2√3) ≈ 0.87, an angle of 30 degrees. Two words that never meet already lean together, because they meet the same third parties.

行的点积为 3，长度为 √3 和 2，因此余弦相似度为 3/(2√3) ≈ 0.87，夹角为 30 度。两个从未相遇的词已经彼此倾斜，因为它们遇见的是相同的第三方。


co inc idence

巧合


Raw counts mislead in one obvious way, for a common word keeps company with every thing, and a large count may say only that both words are common. The remedy is to ask how often a pair would meet if words were scattered without regard to one another, and to compare. Divided by the sum of all its entries, 48 in the toy, the table 𝐂 becomes a table of probabilities 𝐏, whose entry 𝑝𝑖𝑗 is the chance that a pair drawn at random from all the recorded pairs is the pair (𝑖, 𝑗). Its row sums form the vector 𝐩 = 𝐏𝟏, whose entry 𝑝𝑖 is the share of all the company that word 𝑖 takes part in. Bank appears in 6 of the 48, so 𝑝bank = 1/8, and loan in 5, so 𝑝loan = 5/48. If the words were independent, the table would be the outer product of its own margins,

原始计数会以一 种显而易见的方式误导人：一个常见词与一切都结伴，而很大的计数可能只说明两个词都很常见。补救办法是问：如果词的分布彼此无关，一对词会相遇多少次，然后加以比较。把表 𝐂 除以它所有条目之和（在玩具示例中是 48），就得到概率表 𝐏，其条目 𝑝𝑖𝑗 是从所有记录过的配对中随机抽出一对恰好是 (𝑖, 𝑗) 的概率。它的各行之和构成向量 𝐩 = 𝐏𝟏，其条目 𝑝𝑖 是词 𝑖 参与的全部结伴关系中所占的份额。bank 在 48 次中出现 6 次，所以 𝑝bank = 1/8；loan 出现 5 次，所以 𝑝loan = 5/48。如果这些词彼此独立，这张表就会是它自身边缘分布的外积，


𝐏 = 𝐩 𝐩T , since for independent words each entry would be the product 𝑝𝑖𝑝𝑗 of the two shares, so that every row is a multiple of 𝐩 T and the table has rank one. The real table is nothing of the kind, and the departures from independence, entry by entry, are what the counting is for. Bank and loan share 2 of the 48 pairs, a probability of 1/24, where independence predicts 1 8 ⋅ 5 48 = 5/384. They meet 3.2 times as often as chance would have them meet.

𝐏 = 𝐩 𝐩T，因为对于独立的词，每个条目都会是两份份额的乘积 𝑝𝑖𝑝𝑗，于是每一行都是 𝐩 T 的倍数，这张表的秩为 1。真实的表完全不是这样，而逐条目地偏离独立性，正是统计的意义所在。bank 和 loan 在 48 对中共有 2 对，概率为 1/24，而独立性预测的是 1 8 ⋅ 5 48 = 5/384。它们相遇的频次是偶然情况下的 3.2 倍。


276


<!-- Page 285 -->
![page 285](images/image-303.png)
![page 285](images/image-304.png)
![page 285](images/image-305.png)
![page 285](images/image-306.png)

carv ing words

water river fish swam boat dolphin whale bank loan money rate figure 36.2. The toy table’s positive PMI, darker for larger, blank where a pair never meets. Lines part the six words of the water from the five of the bank. The logarithm of that ratio is the point wise mutual information of the pair, and it is a difference of surprises:

water river fish swam boat dolphin whale bank loan money rate　图 36.2. 玩具表的正 PMI：数值越大颜色越深，一对词从未相遇处留白。几条线把水的六个词与银行的五个词分开。该比值的对数就是这一对词的点互信息（pointwise mutual information），它是两个“惊讶度”之差：


PMI(𝑖, 𝑗) = ln 𝑝𝑖𝑗 𝑝𝑖 𝑝𝑗 = ln 1 𝑝𝑖 𝑝𝑗 − ln 1 𝑝𝑖𝑗

It is the surprise that a believer in indepen dence would feel at seeing the pair, less the surprise of a believer who knew the table. For bank and loan the two surprises are ln(384/5) ≈ 4.34 and ln 24 ≈ 3.18, and the information is their difference, ln 3.2 ≈ 1.16. A pair that meets exactly as often as chance has information 0; a pair that meets more often has positive information, and one that meets less often, negative. Church and Hanks brought the quantity to the study of words in 1990, ranking the companions of a word by it, and found that it picked out the pairs a lexicographer would want to list, doctor with nurse among them. A pair that never meets has 𝑝𝑖𝑗 = 0, and its information is the logarithm of zero, minus infinity: a believer in the table would be infinitely surprised to see it. Negative values are untrustworthy in any case, since a pair can fail to meet in a few billion words for no reason but the size of the language. The usual repair replaces every negative value, and every minus infinity, by 0, giving the positive PMI, and the rule that produces it, max(0, 𝑥) applied entry by entry, is the ReLU. In the toy no pair that meets does so less often than chance, so the ReLU acts only on the 68 zeros, and the repaired table is 𝐌. Bank and river also meet twice, and their entry in 𝐌 is 1.16, the same as for bank and loan: the table holds bank evenly between the water and the money.

它是相信独立性的人看到这一对词时会感到的惊讶，减去知晓这张表的人所感到的惊讶。对 bank 和 loan 而言，两种惊讶分别是 ln(384/5) ≈ 4.34 和 ln 24 ≈ 3.18，而信息量就是它们的差，ln 3.2 ≈ 1.16。恰好按偶然频次相遇的一对，其信息量为 0；相遇更频繁的一对信息量为正，更稀少的则为负。丘奇（Church）和汉克斯（Hanks）在 1990 年把这个量引入词语研究，用它给一个词的伙伴排序，发现它能挑出词典编纂者想要收录的搭配，doctor 与 nurse 就在其中。从未相遇的一对有 𝑝𝑖𝑗 = 0，其信息量是零的对数，即负无穷：相信这张表的人看到它会无限惊讶。负值无论如何都不可靠，因为一对词在数十亿词中从未相遇，可能仅因语言规模所致，别无理由。通常的修补办法是把每个负值、每个负无穷都替换为 0，得到正 PMI；产生它的规则是逐条目施加的 max(0, 𝑥)，也就是 ReLU。在玩具示例中，凡是相遇过的配对，其频次都不低于偶然值，所以 ReLU 只作用于那 68 个 0，修补后的表是 𝐌。bank 和 river 也相遇两次，它们在 𝐌 中的条目是 1.16，与 bank 和 loan 相同：这张表把 bank 均匀地放在水的那一类和钱的那一类之间。


rough cut

粗切割


≈

figure 36.3. The table of company, factored and cut to 𝑘 directions: 𝑘 numbers for each word, and 𝑘 for each word as company. The table 𝐌 is 11 × 11, whereas a table of company drawn from real text has a row and a column for each of hundreds of thousands of words, and nearly all of its entries are zeros. Such a table has a singular value decomposition like every matrix, 𝐌 = 𝐔𝚺𝐕T , and the best approximation of rank 𝑘 keeps the 𝑘 largest sin gular values and discards the rest, exactly as the photo graph of the marble head was rebuilt from its strongest channels. Kept to 𝑘, the approximation splits evenly into two factors, 𝐌 ≈ (𝐔𝑘𝚺 1/2 𝑘 )(𝚺1/2 𝑘 𝐕 T 𝑘 ),

图 36.3. 这张结伴关系表经分解并截取到 𝑘 个方向：每个词对应 𝑘 个数，每个词作为“伙伴”又对应 𝑘 个数。表 𝐌 是 11 × 11 的，而从真实文本中得出的结伴关系表，每个词都占一行和一列，词有数十万个，并且其中几乎所有条目都是零。这样的表像每个矩阵一样都有奇异值分解，𝐌 = 𝐔𝚺𝐕T，而秩为 𝑘 的最佳近似保留 𝑘 个最大的奇异值并舍弃其余部分，这正像大理石头部的照片是由其最强的通道重建出来的一样。截取到 𝑘 后，该近似均匀地分成两个因子，𝐌 ≈ (𝐔𝑘𝚺 1/2 𝑘 )(𝚺1/2 𝑘 𝐕 T 𝑘 )，


277


<!-- Page 286 -->
![page 286](images/image-307.png)

chapter 36

where 𝐔𝑘 holds the first 𝑘 columns of 𝐔, 𝐕𝑘 the first 𝑘 columns of 𝐕, and 𝚺 1/2 𝑘 is diagonal with the square roots of the first 𝑘 singular values. Each row of the left factor, stood upright, is a column of 𝑘 numbers for one word, and each column of the right factor is a column of 𝑘 numbers for one word in its role as company. Every entry of the approximation is the dot product of a word’s vector with a companion’s. The rows of 𝐔𝑘𝚺 1/2 𝑘 are the word vectors.

其中 𝐔𝑘 持有 𝐔 的前 𝑘 列，𝐕𝑘 持有 𝐕 的前 𝑘 列，而 𝚺 1/2 𝑘 是对角阵，其对角元是前 𝑘 个奇异值的平方根。左因子的每一行竖起来，就是一个词的 𝑘 个数组成的一列；右因子的每一列则是一个词作为“伙伴”时的 𝑘 个数组成的一列。近似的每个条目都是一个词的向量与一个伙伴向量的点积。𝐔𝑘𝚺 1/2 𝑘 的各行就是词向量。


water, swam, fish, boat, dolphin, whale

river

bank loan, money, rate

figure 36.4. The toy’s eleven words in the plane kept: the words of the water on one ray, loan, money and rate on another, and bank nearly on the second. For the toy, with 𝑘 = 2, each word becomes a point of the plane, and two directions come out of the arithmetic. Along one lie the six words of the water, water, swam, fish, boat, dol phin and whale, all within 5 degrees of one an other; along the other, nearly at right angles to it, lie loan, money and rate. The table was given sentences and nothing else, and it has sorted their words into two topics. Dolphin and whale, which never met, stand at a cosine of 0.9999. The factoring does something to the zeros as well. The table gave the pair dolphin and whale a 0; its approximation of rank two gives them 0.62, close to what it gives swam and boat, a pair that actually meets. Each entry is a dot product of two vectors in the plane, and two words whose vectors point the same way receive a large entry whether or not the text ever put them together. The pair dolphin and money, which share neither a sentence nor a companion, receives −0.04, nearly nothing, as it should. In the hundreds of dimensions of a real vocabulary most pairs share as little, and stand near a right angle, where random directions stand. In a factored table no pair is held at zero for never having been seen together. Bank met river and loan equally often, and the table held it evenly between them, but the factored plane does not, for bank lies 7 degrees from money and 52 from river. Two directions must serve eleven words, and loan, money and rate keep company with bank and with one another and with nothing else, so the direction that serves them must serve bank too, while river shares its company with fish and boats. A word with two lives is carved into one. Factoring a table of words was first done on documents. In 1990 Deerwester, Dumais and three colleagues, most of them at Bell Communications Research, factored the table of counts of words in documents, the table of the counting that keeps words strangers, and called the method latent semantic analysis: a search for car could now find a document that said only automobile, because both words had been carried by the factoring into the same few directions. In 1997 Landauer and Dumais gave its vectors the synonym questions of the test of English that American colleges require of applicants from abroad, choosing for each word the offered answer nearest by cosine similarity. The vectors answered about

图 36.4. 玩具示例中十一个词在保留下来的平面里：水的几个词在一条射线上，loan、money 和 rate 在另一条上，bank 几乎就在第二条上。对这个玩具取 𝑘 = 2，每个词变成平面上的一个点，两种方向从运算中浮现出来。其中一条上排列着水的六个词——water、swam、fish、boat、dolphin 和 whale，彼此相差都在 5 度以内；另一条几乎与它垂直，排列着 loan、money 和 rate。这张表得到的只有句子，别无其他，而它已把这些词分成了两个主题。dolphin 和 whale 从未相遇，却站在 0.9999 的余弦上。分解对那些 0 也做了处理：表给 dolphin 和 whale 这一对记为 0，而秩为二的近似给它们 0.62，接近它给 swam 和 boat 的值——后者是一对真正相遇过的词。每个条目都是平面中两个向量的点积，两个向量指向同一方向的词，无论文本是否把它们放在一起，都会得到一个很大的条目。dolphin 和 money 这一对既不共句也不共伙伴，得到的是 −0.04，几乎为零，这本是理所当然。在真实词汇的数百个维度里，大多数配对也只共享这么少，彼此接近直角——随机方向所站的位置。在一张分解过的表里，没有哪一对会因为从未同时出现而被固定在 0。bank 与 river 和 loan 相遇的次数相同，表把它均匀地放在两者之间，但分解后的平面并非如此：bank 离 money 7 度，离 river 52 度。两个方向要服务十一个词，而 loan、money 和 rate 只与 bank 及彼此结伴，别无其他，所以服务它们的方向也必须服务 bank，而 river 则与 fish 和 boats 共享它的伙伴。一个有两种生活的词被雕成了一种。对词表的分解最早是在文档上做的。1990 年，Deerwester、Dumais 和三位同事（多数在贝尔通信研究公司）分解了文档中词的计数表——那张让词彼此陌生的计数表——并把这种方法称为潜在语义分析（latent semantic analysis）：检索 car 现在能找到一篇只写了 automobile 的文档，因为两个词都已被分解带入了同样的少数几个方向。1997 年，Landauer 和 Dumais 用美国大学要求外国申请者参加的英语考试中的同义词题来检验它的向量，为每个词选余弦相似度最高的候选项。这些向量答对了约


278


<!-- Page 287 -->

carv ing words

64 percent correctly, close to the average of the applicants themselves.

64%，接近申请者本身的平均水平。


f ine cut

精细切割


The vectors of GloVe, which put car and automobile 53 degrees apart, came from a table of company. Pennington, Socher and Manning counted, over six billion words of text, how often each pair of words stood within ten places of each other, the nearer pairs counting more. Instead of taking a singular value decomposition, they gave each word 𝑖 a vector 𝐰𝑖 and a single number 𝑏𝑖 , gave it a second vector ̃𝐰𝑖 and number ̃𝑏𝑖 for its role as company, and asked that 𝐰𝑖 ⋅ ̃𝐰𝑗 + 𝑏𝑖 + ̃𝑏𝑗 ≈ ln𝐶𝑖𝑗 for every pair that ever met, in the sense of least squares: the sum of the squared misses, each weighted by a number that grows with the count up to a limit, was made as small as descent could make it. The two single numbers are there to absorb how common each word is. Since 𝐶𝑖𝑗 is the total of the table times 𝑝𝑖𝑗,

GloVe 的向量把 car 和 automobile 分置 53 度，它们来自一张结伴关系表。Pennington、Socher 和 Manning 在六十亿词的文本上统计每一对词彼此相距十个位置之内的频次，距离越近的配对权重越高。他们没有做奇异值分解，而是给每个词 𝑖 一个向量 𝐰𝑖 和一个单独的数 𝑏𝑖，再给它第二个向量 ̃𝐰𝑖 和数 ̃𝑏𝑖 作为它扮演“伙伴”时的表示，并要求对每一个相遇过的配对都有 𝐰𝑖 ⋅ ̃𝐰𝑗 + 𝑏𝑖 + ̃𝑏𝑗 ≈ ln𝐶𝑖𝑗，按最小二乘的意义：误差平方之和——每一项都用一个随计数增长但有上限的数加权——被下降法压到尽可能小。那两个单独的数是为了吸收每个词有多常见。由于 𝐶𝑖𝑗 是表的总和乘以 𝑝𝑖𝑗，


ln𝐶𝑖𝑗 = ln 𝑝𝑖𝑗 + const = PMI(𝑖, 𝑗) + ln 𝑝𝑖 + ln 𝑝𝑗 + const,

and the number 𝑏𝑖 can take up ln 𝑝𝑖 , the number ̃𝑏𝑗 can take up ln 𝑝𝑗 , and the constant can be shared between them. What is left for the dot product to match is the pointwise mutual information. GloVe is a factoring of the same table, done by descent instead of by the singular value decomposition, with more care for the frequent pairs, whose counts can be trusted, than for the rare. The vectors of Mikolov and his colleagues, published a year earlier as word2vec, were made differently again: a small network read text and was trained to tell the words that really stood near a given word from words drawn at random. No table was ever written down, yet in 2014 Levy and Goldberg showed that, given enough dimensions and trained to the end, such a network is factoring a table all the same, the table of pointwise mutual information shifted by a constant. The learned vectors and the factored ones are one family. The difference vectors of the analogies come from the same place. Suppose the dot product of a word’s vector with a companion’s vector were exactly their pointwise mutual information. The information of a word 𝑤 with a companion 𝑐 is ln(𝑃(𝑐 ∣ 𝑤)/𝑃(𝑐)), the logarithm of how much more often 𝑐 turns up near 𝑤 than in general, so that for two words (dog − puppy) ⋅ ̃𝐰𝑐 = ln 𝑃(𝑐 ∣ dog) 𝑃(𝑐 ∣ puppy) .

于是数 𝑏𝑖 可以承担 ln 𝑝𝑖，数 ̃𝑏𝑗 可以承担 ln 𝑝𝑗，常数可以由两者分担。留给点积去匹配的，就是点互信息。GloVe 是对同一张表的分解，只不过用下降法而非奇异值分解来完成，并且对计数可信的高频配对比稀有配对更为用心。Mikolov 及其同事早一年以 word2vec 之名发表的向量又是另一种做法：一个小网络读取文本，被训练来分辨哪些词真正站在某个给定词附近，哪些是随机抽来的词。从来没有写出任何表，然而 2014 年 Levy 和 Goldberg 证明，只要维度足够且训练到底，这样的网络同样是在分解一张表——一张平移了一个常数的点互信息表。学出来的向量和分解出来的向量属于同一家族。类比关系中的差向量也来自同一处。假设一个词的向量与伙伴向量的点积恰好等于它们的点互信息。词 𝑤 与伙伴 𝑐 的信息量是 ln(𝑃(𝑐 ∣ 𝑤)/𝑃(𝑐))，即 𝑐 在 𝑤 附近出现的频率比一般情况高出多少的对数，于是对两个词有 (dog − puppy) ⋅ ̃𝐰𝑐 = ln 𝑃(𝑐 ∣ dog) 𝑃(𝑐 ∣ puppy) 。


A difference of vectors thus drives a ratio of probabilities, as a difference of scores did in softmax. The authors of GloVe gave a table of exactly these ratios for ice and steam. Solid turns up near ice 8.9 times as often as near steam, and gas only 0.085 times as often; water,

于是一个向量之差驱动了一个概率之比，正如 softmax 中分数之差所做的那样。GloVe 的作者给出了一张表，列出的正是 ice 和 steam 的这些比值。solid 出现在 ice 附近的频次是出现在 steam 附近的 8.9 倍，而 gas 只有 0.085 倍；water、


279


<!-- Page 288 -->
![page 288](images/image-308.png)

chapter 36

which goes with both, and fashion, which goes with neither, have ratios near 1, at 1.36 and 0.96. The difference vector from steam to ice points toward solid, away from gas, and across water and fashion. Where the ratios for puppy and dog match those for kitten and cat, the difference vectors agree, and since they match only roughly, the parallelogram is a cartoon. The method needs nothing but text, and any text will do. The prose of this book, from its first chapter to the page before this one, comes to about 81,000 words. Count the company of the 868 words that occur at least eight times, within five places on either side, compare with chance, clip at zero, and keep sixty directions:

与两者都相伴，fashion 与两者都不相伴，它们的比值都接近 1，分别是 1.36 和 0.96。从 steam 指向 ice 的差向量朝着 solid、背离 gas，并穿过 water 和 fashion。在 puppy 与 dog 的比值匹配 kitten 与 cat 的比值之处，差向量也一致；由于它们只是大致匹配，那个平行四边形只是一幅漫画。这个方法只需要文本，任何文本都行。本书从第一章到本页前一页的正文约有 81,000 词。统计出现至少八次的 868 个词的结伴关系，窗口为两侧各五个位置，与偶然值比较，在零处截断，保留六十个方向：


matrix columns, triangular, transpose, factorization surprise believer, entropy, truth, outcome napier john, counters, tables, published layer hidden, neurons, neuron, output rotation undone, turn, axes, shear

Each word is followed by its four nearest neighbors. Napier stands with his tables, and a rotation with undone and with shear, another transformation that can be undone.

每个词后面跟着它最近的四个邻居。Napier 与他的 tables 站在一起，rotation 与 undone 和 shear 站在一起——后者是另一种可以撤销的变换。


half-turned

半转


In GloVe, the nearest neighbor of bank is banks, at a cosine of 0.70. After it come banking, central, credit, bankers, financial, investment, lending, and a long procession of other words of money. River is the 580th, at a cosine of 0.27, an angle of 74 degrees, against 0.42 for loan and 0.44 for money, 65 and 64 degrees.

在 GloVe 中，bank 最近的邻居是 banks，余弦为 0.70。其后依次是 banking、central、credit、bankers、financial、investment、lending，以及一长串其他与钱有关的词。river 排在第 580 位，余弦为 0.27，夹角 74 度；相比之下 loan 是 0.42，money 是 0.44，夹角分别为 65 度和 64 度。


the river flooded the bank

she paid the loan with money from the bank bank

figure 36.5. Bank in a sentence about a flood and in a sentence about a loan. Both receive the same column. Nothing in this is a mistake: the word bank has a single column in the table, and so receives a single vector, and the text it was counted from speaks of the vault far more often than of the river. The vector is a compromise weighted by use, and the vault outvotes the river. Other words with two lives fare the same. Mouse stands as close to keyboard, at 0.52, as to rat, at 0.53, and closer than to cat, at 0.45. Figure keeps the company of reported numbers, and statue is its 272nd neighbor. Each of these vectors was fixed when the counting ended, the same in every sentence that uses the word. The counting also lost something before any factoring began, since inside a window order is gone. Hunter chases stag and stag chases hunter contribute the same three pairs to the table, and nothing made from the table can tell a headline from a commonplace. Every word of the language has been carved once, from the whole of the text, and bank stands nearer the money than the water even in a sentence about a flood.

图 36.5. bank 出现在一个关于洪水的句子里，也出现在一个关于贷款的句子里；两者得到的是同一列。这里没有什么错误：bank 这个词在表里只有一列，因而只有一个向量，而统计所依据的文本谈到金库的次数远多于谈到河岸。这个向量是按使用加权折中出来的，金库压过了河岸。其他有两种生活的词也是同样下场。mouse 与 keyboard 的接近程度（0.52）和与 rat 的（0.53）相当，且都高于与 cat 的 0.45。figure 总是与报告的数字相伴，statue 是它的第 272 个邻居。这些向量在统计结束时就被固定下来，在使用该词的每个句子里都一样。在任何分解开始之前，统计就已经丢失了一些东西，因为窗口内的顺序消失了。Hunter chases stag 和 stag chases hunter 给表贡献了同样的三个配对，而任何基于这张表做出来的东西都无法区分标题与平常话语。语言中的每个词都被整体文本雕刻过一次，即使在关于洪水的句子里，bank 也更靠近钱而不是水。


280


<!-- Page 289 -->
![page 289](images/image-309.png)
![page 289](images/image-310.png)
![page 289](images/image-311.png)

37
