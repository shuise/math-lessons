# Twenty Thousand Letters
两万个字母

“My uncle, a man of the most honest principles” is the first line of Eugene Onegin, Pushkin’s novel in verse, and the start of a count. In January 1913 Andrei Markov reported to the Imperial Academy of Sciences in St Petersburg on the first twenty thousand letters of the poem, which take in the whole of its first chapter and sixteen stanzas of its second. He had struck out the spaces, the punctuation and the two signs of the Russian alphabet that stand for no sound of their own, and written the letters that remained into two hundred squares of ten rows and ten columns; then he sorted every letter as vowel or consonant and counted, by hand, how often each kind followed each. The poem was among the best loved in the language, and he did not read it as a poem, for he was using it to press an argument about free will. Free will. The argument was with Pavel Nekrasov, who came, like Markov, from the province of Ryazan, had studied at the seminary there before he studied mathematics, and had been rector of the University of Moscow. The law of large numbers says that with enough trials the average is, with probability as close to one as one likes, as close to the mean as one likes, and the proofs of it then known assumed, as Bernoulli’s had, that the trials are independent of one another. The statistics of a society behave in just this way, the numbers of marriages and of crimes holding steady from year to year, and in 1902 Nekrasov argued that the acts behind them must therefore be independent too, which for him meant that they were free. To Markov, in St Petersburg, this was an abuse of mathematics, and he said so. In 1912, a decade after the Church had cast out Tolstoy, he asked the Holy Synod to cast him out as well, and the Synod declared that he had fallen away from the Church of God. The flaw Markov found lay in Nekrasov’s first step, for independence is enough for the law and more than the law needs: in 1906 Markov proved it for a sequence of trials with two outcomes in which each trial depends on the one before it, provided the dependence keeps the same form from one step to the next and never makes the next outcome certain. He called such a sequence a chain, and it now bears his name. Having shown that dependence does the law no harm, he went looking for dependence in the world, and found it in the alphabet.

“我的叔叔，一位有着最诚实准则的人”是普希金的诗体小说《叶甫盖尼·奥涅金》的第一行，也是一次计数的开端。1913 年 1 月，安德烈·马尔科夫向圣彼得堡帝国科学院报告了这首诗的前两万个字母，它们涵盖了第一章的全部和第二章的十六节。他划掉了空格、标点符号以及俄语字母表中两个不单独表音的符号，把剩下的字母写进两百个十行十列的方格；然后他把每个字母归为元音或辅音，并手工统计每一类后面跟着另一类的频次。这首诗是该语言中最受喜爱的作品之一，而他并不是把它当诗来读，因为他正借它来推进一场关于自由意志的论证。自由意志。这场争论的对象是帕维尔·涅克拉索夫，他和马尔科夫一样来自梁赞省，先在那里上神学院，后来才学数学，并曾任莫斯科大学校长。大数定律说，只要试验次数足够多，平均值就能以任意接近 1 的概率任意接近均值；而当时已知的证明，正如伯努利的证明一样，都假定各次试验彼此独立。一个社会的统计量正是这样表现的：结婚数和犯罪数年复一年保持稳定；1902 年涅克拉索夫论证说，这些数字背后的行为因此也必定独立——对他而言，这意味着它们是自由的。在圣彼得堡的马尔科夫看来，这是对数学的滥用，他直言不讳。1912 年，在教会驱逐托尔斯泰十年之后，他请求圣议会也把自己逐出教会，议会宣布他已背离上帝的教会。马尔科夫找到的破绽在涅克拉索夫的第一步：独立性足以推出这条定律，但比定律本身所需要的更强；1906 年，马尔科夫对具有两种结果的试验序列证明了它——其中每次试验都依赖于前一次，只要这种依赖从一步到下一步保持同样的形式，且从不使下一次的结果成为必然。他把这样的序列称为链，如今它以他的名字命名。在表明依赖并不损害这条定律之后，他便去寻找现实世界中的依赖，并在字母表中找到了它。

Onegin. Of the twenty thousand letters, 8,638 were vowels and 11,362 consonants. Had each letter been chosen without regard to the one before, a vowel would have followed a vowel in about 0.43 × 0.43 of the pairs, some 3,700 times; Markov found it 1,104 times. After a vowel came another vowel 128 times in a thousand, and after a consonant a vowel came 663 times in a thousand, so that the whole of his count fits in a matrix,

《奥涅金》。在这两万个字母中，8,638 个是元音，11,362 个是辅音。假如每个字母的选取都不顾及前一个，那么元音后面跟元音应约占所有配对的 0.43 × 0.43，约 3,700 次；马尔科夫发现只有 1,104 次。元音之后另一个元音出现的频率是千分之 128，而辅音之后出现元音是千分之 663，于是他的全部统计可以放进一个矩阵，

\[ 0.128 0.872 0.663 0.337 \],

269


<!-- Page 278 -->

interlude

vowel consonant 0.872

0.663 0.128 0.337

Markov’s chain for the letters of Eugene Onegin. Each arrow carries the probability of the next letter’s kind, given the last; the two leaving each kind add up to one.

马尔科夫为《叶甫盖尼·奥涅金》中的字母建立的链。每一支箭头携带的是在已知前一个字母种类的条件下，下一个字母种类的概率；从每一类出发的两支箭头之和为一。

whose first row is the distribution of the next letter when the last was a vowel, and whose second is its distribution when the last was a consonant. Each row sums to one, and which row applies depends on the letter just written and on nothing written before it. Russian prefers to alternate. Then Markov put the chain to a test it could fail. Each of his two hundred squares held a hundred letters, on average 43.2 of them vowels, and if the letters were independent, each a vowel or not like the toss of a loaded coin, the count in a square would vary about that average with variance 100 × 0.432 × 0.568, about 24.5, since the variances of independent random variables add. The counts varied far less, with variance about 5.1, a fifth as much, for a vowel makes a consonant likely next and a consonant a vowel, so that long runs of either are rare and every square is held close to the average. Worked out from the two rows of the matrix alone, the chain predicts a variance about three tenths of that for independent letters, and when Markov let each letter depend on the two before it, counting the runs of three vowels and of three consonants, the prediction came to 0.195 of it, against the 0.208 he observed; one could hardly ask, Markov judged, for closer agreement. Averages over these letters stray from the mean less than averages over coins would, though the letters are plainly not independent. He later counted a hundred thousand letters of a novel by Sergei Aksakov and found the same preference, a vowel after a vowel 147 times in a thousand and after a consonant 695, so that it belonged to the language and not to the verse. His twenty thousand letters of Onegin stop well short of the third chapter, where its heroine, Tatiana, writes Onegin a letter declaring her love. Bell Laboratories. Thirty-five years later Shannon, who as a student of twenty-one had shown that circuits of switches could carry out logic and arithmetic in base two, and who was by then a mathematician at Bell Telephone Laboratories, wanted to measure how much a message must carry, and the answer turned on how much of it could be expected before it arrived. In the paper of 1948 in which he measured information in bits, he treated English as a source of letters of Markov’s kind, a “Markoff process” in his spelling, and built a ladder of imitations of it. On the lowest rung the letters are drawn at random from twenty-seven symbols, the alphabet and the space. On the next they are drawn as often as they occur in English, with frequencies taken from a book on codes and ciphers. On the next each letter is drawn according to the one before it, and on the next according to the two before it; then whole words are drawn, first by their frequencies and then each according to the word before. Shannon climbed the upper rungs with nothing but a book: for the rung on which each letter follows the one before, he opened it at random and picked a letter, then opened it elsewhere and read on until that letter turned up, and wrote down the letter that came after it. The same ladder can be climbed by machine on the thirty-five chapters before this page. With each letter drawn according to the two before it, the book becomes

它的第一行是前一个为元音时下一个字母的分布，第二行是前一个为辅音时它的分布。每一行之和为一，而适用哪一行只取决于刚写下的那个字母，与更早写下的任何字母无关。俄语偏爱交替。接着，马尔科夫让这条链接受一个它有可能通不过的检验。他的两百个方格中，每个平均含有一百个字母，其中 43.2 个是元音；如果这些字母是独立的，每个是否为元音就像抛一枚偏重硬币，那么一个方格中的计数会围绕该平均值波动，方差为 100 × 0.432 × 0.568，约 24.5，因为独立随机变量的方差相加。而实际计数的波动小得多，方差约为 5.1，只有五分之一：因为元音使下一个更可能是辅音，辅音使下一个更可能是元音，于是两者各自的长串都很罕见，每个方格都被拉向平均值。仅从矩阵的两行推算，这条链预测的方差约为独立字母情形的十分之三；而当马尔科夫让每个字母依赖于它前面的两个，统计三个元音连续和三个辅音连续的串，预测值降到了独立情形的 0.195，而他观察到的是 0.208；马尔科夫判断，几乎不能指望比这更吻合了。对这些字母求平均，比对硬币求平均更少偏离均值，尽管这些字母显然并不独立。后来他统计了谢尔盖·阿克萨科夫一部小说中的十万个字母，发现了同样的偏好：元音之后跟元音是千分之 147，辅音之后则是千分之 695，可见这属于语言而非诗体。他的两万个《奥涅金》字母远远停在第三章之前，那里女主人公塔蒂亚娜给奥涅金写了一封信表白爱意。贝尔实验室。三十五年后，香农——他二十一岁时作为学生已证明开关电路可以执行二进制的逻辑与算术，此时已是贝尔电话实验室的数学家——想度量一条消息必须携带多少信息，而答案取决于在它到来之前有多少可以被预期。在他 1948 年以比特度量信息的论文中，他把英语看作马尔科夫那一类的字母源——按他的拼写作“Markoff process”——并造了一架由若干层模仿构成的梯子。最低一级是从 27 个符号（字母表加空格）中随机抽取字母。再上一级按字母在英语中出现的频率抽取，频率取自一本关于密码与暗码的书。再上一级每个字母按前一个字母抽取，再上一级按前两个字母抽取；然后抽取整个词，先按词频，再按前一个词。香农只凭一本书就能爬上较高的几级：对“每个字母跟在前一个字母之后”那一级，他随手翻开书挑一个字母，再在别处翻开往后读，直到那个字母出现，记下紧跟其后的字母。同一架梯子也可以由机器爬上这页之前的三十五章。当每个字母按前两个字母抽取时，这本书就变成

270


<!-- Page 279 -->

twenty thousand letters

wer rult and thm ther is ouration by trix has the ford nordire an of a losings poine

and with each word drawn according to the word before it,

而如果每个词都根据它前面的那个词来抽取，

the square matrix since has at most pieces from the line passes through many start with blank computes in figure every student who studied in which every two neighboring words stand side by side somewhere in the book, and the whole stands nowhere and says nothing. The guessing game. In 1951 Shannon turned the ladder around and put a person on it. He showed a reader a passage of English up to some point and asked for the next letter, then for another guess if the first was wrong, and so on until the right letter came, recording how many guesses each letter took. His samples were a hundred stretches of fifteen letters from a biography of Jefferson, with more or less of the text before each one shown, and the paper thanks his wife, Betty Shannon, for her help with the experiments. Most letters came at the first guess; in a passage he printed to show the game, 79 of 102 symbols did. From the counts Shannon estimated that English, read with a hundred letters of what came before, carries about one bit for each letter, somewhere between 0.6 and 1.3, where twenty-seven symbols chosen at random would carry log2 27 ≈ 4.75. Roughly three quarters of English is redundant, and what is left over is the surprise. Georgetown. Shannon’s collaborator Warren Weaver had suggested by then that a text in Russian might be read as English written in a strange code, and decoded by methods like those that had broken ciphers in the war, yet the first public demonstration of translation by machine worked from rules instead. On 7 January 1954 an IBM 701 at the company’s offices in New York, programmed with a team from Georgetown University, turned several dozen sentences of Russian, the language of Markov’s letters, into English, more than sixty of them by IBM’s count, with 250 words and endings and six rules of grammar, and the newspapers reported that working systems might be three to five years away. Money followed, for Soviet science was published in Russian and few American scientists could read it.

方阵自那以后至多只有来自那条线的碎片，穿过许多以空白开头、在图里计算的情形，每一个学习过的学生，在其中每两个相邻的词都在书中某处并肩出现，而整体却无处立足、什么也不说。猜字游戏。1951 年，香农把梯子调了个头，把一个人放了上去。他向读者展示一段英语到某处为止，请他猜下一个字母，若猜错就再猜一次，如此直到猜对，并记录每个字母用了几次猜测。他的样本是从杰斐逊的一本传记中取出的 100 段、每段 15 个字母，每段之前显示的原文有多有少；论文感谢他的妻子贝蒂·香农对实验的帮助。大多数字母一次就猜中；在他为展示这个游戏而印出的一段文字中，102 个符号里有 79 个如此。根据计数，香农估计英语在读到前面 100 个字母的情况下，每个字母携带约一比特信息，介于 0.6 与 1.3 之间，而随机选取 27 个符号则携带 log2 27 ≈ 4.75 比特。英语大约四分之三是冗余的，剩下的是惊讶。乔治城。香农的合作者沃伦·韦弗当时已提出，一篇俄语文本也许可以读作用奇怪密码写成的英语，并用战时破译密码的方法来解码；然而机器翻译的首次公开演示用的却是规则。1954 年 1 月 7 日，纽约 IBM 公司办公室里的一台 IBM 701，由乔治城大学的一个团队编程，把几十句俄语——也就是马尔科夫那些字母的语言——译成了英语，按 IBM 的说法超过六十句，用了 250 个词和词尾以及六条语法规则；报纸报道说，可用的系统也许还要三到五年。资金随之而来，因为苏联的科学以俄语发表，而美国科学家很少有人能读。

Colorless green. In 1957 Noam Chomsky, a young linguist at the Massachusetts Institute of Technology, set two strings of words against each other in Syntactic Structures: Colorless green ideas sleep furiously, and the same five words in reverse, Furiously sleep ideas green colorless. Neither, he supposed, nor any part of either, had ever been written before, and so a model built from counts of what had been written, he argued, must treat the two alike, as equally remote from English. Yet a speaker of English hears the first as a sentence, absurd and grammatical, and the second as a heap of words. Whatever makes a sentence a sentence, he concluded, is not a matter of how often its words have been heard together, and for a generation the study of language turned from counting to rules, the rules which, he held, every speaker knows untaught. The argument leaned on counting of the plainest kind, in which a pair of words never seen together was given probability zero, so that a model meeting it would be infinitely surprised. The money for translation lasted nearly a decade longer, until in 1966 a committee of the National Academy of Sciences, chaired by John Pierce of Bell Laboratories, who had named the transistor and worked with Shannon, reported that useful translation by machine was nowhere in sight, and for some twenty years little money went to it in the United States. Pierce turned next on the recognition of speech, dismissing it in 1969 as a field with more glamour than results. Language had its winter.

“无色绿的”。1957 年，麻省理工学院年轻的语言学家诺姆·乔姆斯基在《句法结构》中把两串词放在一起对照：Colorless green ideas sleep furiously（无色绿的想法愤怒地睡觉），以及同样五个词倒过来：Furiously sleep ideas green colorless（愤怒地睡觉想法绿色无色绿的）。他设想，这两串以及它们的任何部分以前都从未被写过，因此他论证说，一个建立在“已写下的东西”的计数之上的模型，必须把两者同等对待，都同样远离英语。然而英语母语者听到第一串时，会把它当作一个句子——荒唐却合乎语法；而把第二串当作一堆词。他得出结论：使一个句子成为句子的东西，并不在于它的词被听到一起出现的频率；于是整整一代人的语言研究从计数转向了规则——而他认为，每个说话者天生就知道这些规则。这个论证所依赖的是最朴素的计数：一对从未一起出现过的词被赋予零概率，于是遇到它的模型会无限惊讶。翻译的资金又维持了近十年，直到 1966 年，美国国家科学院一个由贝尔实验室的约翰·皮尔斯担任主席的委员会报告说，有用的机器翻译仍遥遥无期；皮尔斯曾命名晶体管并与香农共事。此后约二十年，美国在这一领域投入的资金寥寥无几。皮尔斯接着又把矛头转向语音识别，1969 年斥之为一个徒有魅力而缺少成果的领域。语言迎来了它的冬天。

271


<!-- Page 280 -->

interlude

Yorktown Heights. The counting came back through engineers who needed something that worked. In 1972 IBM set up a group at its laboratory at Yorktown Heights, led by Frederick Jelinek, to recognize spoken English, and by the end of the decade it was weighing each candidate word by how often it had followed the two words before it in a large body of text, which is Markov’s chain with words for letters and two steps for one. The same group turned to translation and in 1990 rendered French into English with no rules of grammar at all, by counting through the debates of the Canadian parliament, which the law requires to be kept in both languages, and it named Weaver’s suggestion as its starting point. In 2000 Fernando Pereira, at the AT&T laboratory named for Shannon, trained on newspaper text a model that sorted words into sixteen classes of its own finding, so that a pair of words never seen together could draw on pairs of similar words that had been, and it found Colorless green ideas sleep furiously about two hundred thousand times as probable as its reversal. Chomsky’s argument had stood on the zero, and the zero had been a defect of the counting. In 2003 Bengio and three colleagues gave each word a vector, learned along with the rest of a network, and trained the network to guess the next word from the vectors of the words before it, so that a word could be expected in a place where it had never been seen if its vector stood near the vectors of words that had. Today’s language models count that network among their ancestors: never given a rule of grammar, they learned theirs from what had been written, and they find Chomsky’s sentence far likelier than its reversal. Before each word it writes, such a machine computes one row of Markov’s matrix, a distribution of what comes next, with tens or hundreds of thousands of entries where his had two. Markov chose his row by the letter just written; the machine chooses its row by the whole passage before it.

约克敦高地。计数借由需要可用之物的工程师们回来了。1972 年，IBM 在其约克敦高地实验室成立了一个小组，由弗雷德里克·耶利内克领导，识别口说英语；到这个十年结束时，它已能按每个候选词在大量文本中紧跟前两个词出现的频率来给它加权，这就是马尔科夫的链，只不过用词代替字母、用两步代替一步。同一小组转向翻译，1990 年在完全没有语法规则的情况下把法语译成了英语，方法是对加拿大议会的辩论进行计数——法律要求这些辩论以两种语言保存——并把韦弗的设想称为起点。2000 年，在以香农命名的 AT&T 实验室，费尔南多·佩雷拉用报纸文本训练了一个模型，把词归入它自己发现的十六个类别，于是一对从未一起出现过的词，可以借助出现过的相似词对；它发现 Colorless green ideas sleep furiously 的概率约为其倒序的二十万倍。乔姆斯基的论证曾立足于那个零，而这个零正是计数的一个缺陷。2003 年，本吉奥和三位同事给每个词一个向量，与网络的其余部分一起学习，并训练网络根据前面那些词的向量猜下一个词，于是一个词可以出现在它从未被见过的地方，只要它的向量靠近出现过的那些词的向量。今天的语言模型把这个网络算作自己的祖先：它们从未被给予语法规则，却从写下的东西中学到了自己的规则，并且发现乔姆斯基的那个句子远比它的倒序更可能。在写出每个词之前，这样的机器都会计算马尔科夫矩阵的一行，即下一个词的分布，只是它有几十万甚至几十万个条目，而马尔科夫的只有两个。马尔科夫按刚写下的那个字母选行；机器则按它前面的整段文字选行。

272


<!-- Page 281 -->

part ix
第九部分

# L A N G U AG E
语言

Nearly every question the book left open is answered; the most significant is not.

本书留下的几乎所有问题都得到了回答；最重要的那个没有。


<!-- Page 282 -->


<!-- Page 283 -->

36
