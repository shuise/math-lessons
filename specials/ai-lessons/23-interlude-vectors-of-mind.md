# The Vectors of Mind
心智向量

In 1904 Charles Spearman, who had left the British Army to study psychology at Leipzig, pub lished a table of how the abilities of schoolboys went together. They were the thirty-three boys of a preparatory school, measured by their standing in Classics, in French, in English and in mathematics, by their skill at telling two musical pitches apart, and, for the twenty-two who were taking lessons in music, by their talent for it; it is on these twenty-two that the main figures of his table rest. For each pair of measures Spearman computed a correlation, the cosine of the angle between two columns of the boys’ standings once each column has had its average taken away:

1904 年，查尔斯·斯皮尔曼离开英国陆军去莱比锡学习心理学，发表了一张表，展示男学生各项能力如何共同变化。表中有三十三名预备学校的学生，衡量的指标包括他们在古典学、法语、英语和数学上的名次，辨别两个音高的能力；对其中二十二名上音乐课的学生，还衡量了他们的音乐天赋；他表中的主要数字正是基于这二十二名学生。对每一对测量，斯皮尔曼都计算了一个相关系数，即把学生名次的两列各自减去平均值之后，两列之间夹角的余弦：

Classics French English Math Pitch Music Classics – .83 .78 .70 .66 .63 French .83 – .67 .67 .65 .57 English .78 .67 – .64 .54 .51 Math .70 .67 .64 – .45 .51 Pitch .66 .65 .54 .45 – .40 Music .63 .57 .51 .51 .40 –

Every correlation is positive, and Spearman discerned an order among them. With the measures in this sequence each column is nearly a multiple of every other: down the four rows they share, the French column runs at between 0.86 and 0.98 of the Classics column, and so on across the table. He called the order “a perfectly constant Hierarchy” and concluded that “all branches of intellectual activity have in common one fundamental function (or group of functions)”, a general ability that came to be written 𝑔. A table whose columns are multiples of one another has rank one, and a matrix of rank one is an outer product. One column of six numbers,

每个相关系数都为正，斯皮尔曼从中辨认出一种次序。按这个顺序排列测量项时，每一列都几乎是其他各列的倍数：在它们共有的四行中，法语列的值介于古典学列的 0.86 到 0.98 倍之间，如此等等贯穿全表。他把这种次序称为“一个完全恒定的等级体系”，并得出结论：“智力活动的所有分支都有一个共同的基本功能（或一组功能）”，这种一般能力后来写作 𝑔。各列互为倍数的表秩为 1，而秩为 1 的矩阵是一个外积。一列六个数，

𝐠 = (0.958, 0.882, 0.803, 0.750, 0.673, 0.646)T ,

times itself laid on its side, reproduces the table: Classics against French comes out as 0.958 × 0.882 ≈ 0.845, against the 0.83 measured, and none of the fifteen correlations is missed by more than 0.06. With a 1 in each blank, since every measure agrees perfectly with itself, the first channel of the table holds 95 percent of its squared size, and of the spread of the boys’ standardized scores it holds 68 percent. What the general factor is, and what it has been made to argue, has been fought over ever since. The mathematics that measures a table’s channels takes no side in that quarrel. It was three decades older than the table, and it had been written for students. For students. In 1873 Beltrami published a short paper on bilinear functions, Sulle funzioni bilineari, in the Giornale di Matematiche, a journal for the students of the Italian universities, to

乘以自身横放过来，就重现了这张表：古典学与法语得出 0.958 × 0.882 ≈ 0.845，而实测为 0.83；十五个相关系数中，没有一个的误差超过 0.06。每个空白处填 1，因为每项测量与自身完全一致；这样表的第一个通道占其平方大小的 95%，占这些男生标准化分数展布的 68%。这个一般因素究竟是什么，以及它被用来论证什么，此后一直争论不休。而度量一张表各通道的数学，在这场争论中不偏袒任何一方。它比这张表早三十年，而且是为学生写的。为学生写的。1873 年，贝尔特拉米在《数学杂志》（Giornale di Matematiche）上发表了一篇关于双线性函数的短论文《论双线性函数》（Sulle funzioni bilineari），该杂志面向意大利各大学的学生，目的是

153


<!-- Page 162 -->
![page 162](images/image-192.png)

interlude

𝐠 T

𝐠𝐠T 𝐠 ≈

Spearman’s table, darker for larger, beside 𝐠 times itself on its side, worked in the corner.

斯皮尔曼的表（数值越大颜色越深），旁边是 𝐠 自乘后横放所得的结果，算在一角。

make its readers familiar with them. A bilinear function takes two columns 𝐱 and 𝐲 and returns the number 𝐱 T𝐀𝐲, and Beltrami asked whether new orthonormal bases could be chosen, one for 𝐱

使读者熟悉这些函数。双线性函数取两列 𝐱 和 𝐲，返回数 𝐱 T𝐀𝐲；贝尔特拉米问：能否选取新的标准正交基，一个用于 𝐱

and one for 𝐲, in which the function becomes a plain sum of products, one pair of coordinates at a time. They can: there are orthogonal 𝐔 and 𝐕 with 𝐔 T𝐀𝐕 diagonal, which is to say 𝐀 = 𝐔𝚺𝐕T . Beltrami found the numbers on the diagonal from 𝐀 T𝐀 and 𝐀𝐀T , and his argument covered a square matrix that crushes nothing and has no two singular values equal; he did not pause over the others. Jordan, in Paris, found the same decomposition the next year, seemingly unaware of Beltrami’s, by an argument that sought the pair of unit vectors on which 𝐱 T𝐀𝐲 is largest, split that pair off, and

一个用于 𝐲，使函数变成简单的乘积之和，一次只取一对坐标。答案是能：存在正交矩阵 𝐔 和 𝐕 使 𝐔 T𝐀𝐕 为对角阵，也就是说 𝐀 = 𝐔𝚺𝐕T。贝尔特拉米从 𝐀 T𝐀 和 𝐀𝐀T 中求出对角线上的数；他的论证覆盖的是不压碎任何东西、且没有两个奇异值相等的方阵；对其余情形他未作停留。第二年，在巴黎的若尔当也发现了同样的分解，似乎并不知道贝尔特拉米的工作；他的论证是寻找使 𝐱 T𝐀𝐲 最大的那一对单位向量，把这一对分离出来，然后

repeated the search among the vectors perpendicular to them, which is the argument by longest stretch in other clothes. James Sylvester found it a third time in 1889, and the rule he gave for computing the singular values, which he called canonical multipliers, proved to be Beltrami’s. In 1907 Schmidt, at work on integral equations, in which a matrix becomes a function of two variables and a sum becomes an integral, proved what the decomposition is for: keep the strongest channels, and no matrix of the same rank comes closer. The name that stayed came from the same subject, for by 1910 Émile Picard was writing of valeurs singulières, singular in the old sense of exceptional. Each of them could prove the decomposition, and none of them had a reason to compute it for a matrix larger than a page.

在与它们垂直的向量中重复搜寻，这正是“最长伸展”论证换了一身衣服。詹姆斯·西尔维斯特于 1889 年第三次发现它；他给出的计算奇异值的规则（他称之为典范乘子）后来证明就是贝尔特拉米的那一套。1907 年，施密特在研究积分方程时证明了这个分解究竟有何用途——在积分方程中，矩阵变成两个变量的函数，和变成积分：保留最强的通道，就没有同秩的矩阵能更接近。沿用下来的名字也来自同一领域，因为到 1910 年，埃米尔·皮卡德已在写 valeurs singulières（奇异值），“奇异”取的是“例外”的古义。他们每个人都能证明这个分解，却谁也没有理由去为一个比一页纸还大的矩阵计算它。

Chicago. The psychologists had the reason, since Spearman’s single column would not fit every table; L. L. Thurstone, an engineer who had worked briefly as an assistant in Edison’s laboratory before he turned to psychology, set out to find how many columns a table needs. In 1935 he published The Vectors of Mind, in which each test is a vector, the correlation of two tests is the dot product of their vectors, and the abilities behind the tests are a few directions that account for all the dot products at once, the best flat of a few dimensions through a cloud of tests. In the same year he and his colleagues founded the Psychometric Society, whose journal, Psychometrika, first appeared in 1936. He had already given fifty-six tests to 240 student volunteers at the University of Chicago, and the table that came back needed many columns, not one. Finding the flat was arithmetic, and the arithmetic was done by hand. Hotelling had shown in 1933 how to find the principal components of a table by iteration, multiplying a trial column by the table again and again until it ceased to turn, and for a large battery of tests, on the desk calculators of the day, the labor was too great. Thurstone used a shortcut, the centroid method, which finds the first column by adding up each column of the table, with a guess on the diagonal, and dividing each sum by the square root of the total of the whole table. On Spearman’s table, with each blank filled by the largest entry of its column, the shortcut gives

芝加哥。心理学家们有这个理由，因为斯皮尔曼的单独一列并不能拟合每一张表；L. L. 瑟斯顿是一名工程师，转向心理学前曾在爱迪生的实验室短暂做过助手，他着手弄清一张表究竟需要多少列。1935 年他出版了《心智的向量》（The Vectors of Mind），其中每项测验是一个向量，两项测验的相关系数就是它们向量的点积，而测验背后的能力则是少数几个方向，一举解释所有点积——即穿过一团测验点云的最佳低维平面。同年，他与同事创立了心理测量学会，其会刊《心理测量学》（Psychometrika）于 1936 年创刊。他已在芝加哥大学对 240 名志愿学生施测了五十六项测验，回收的表需要许多列，而不是一列。寻找那个平面只是算术，而算术是手工完成的。霍特林早在 1933 年就展示了如何用迭代法求一张表的主成分：把试验列一次次乘以表，直到它不再转动；而对大规模的测验组，用当时的台式计算器计算，工作量太大。瑟斯顿用了一个捷径——中心法：把表的每一列相加（对角线上先猜一个数），再把每个和除以全表总和的平方根，由此求出第一列。对斯皮尔曼的表，若每个空白处用其所在列的最大元素填入，这个捷径给出

(0.93, 0.88, 0.82, 0.77, 0.70, 0.68)T ,

154


<!-- Page 163 -->

the vectors of m ind

close to 𝐠, for a few additions and one square root, and later columns were found the same way, from what the first had left unexplained. The shortcut found a flat, and the flat did not choose its own axes, for an orthonormal basis of the flat, turned by any rotation within it, leaves every length and every angle as it was and fits every correlation exactly as well, so that two analysts who agree about the flat can disagree about the axes and say different things about the mind. Thurstone turned his axes until each test leaned on as few of them as possible, calling the result simple structure, and from the fifty-six tests he named seven primary abilities where Spearman had found one. Much of the quarrel between them, which lasted for decades, was a quarrel over where to set the axes in a flat that fitted the table equally well however they were set. In September 1936 the third issue of Psychometrika’s first volume carried a paper by Carl Eckart, a physicist at Chicago, and Gale Young, a young mathematician there. It began with 𝑁 people and 𝑛 tests: “it is a fundamental postulate of factor theory” that their table of scores is nearly of lower rank. Finding the nearest table of lower rank, they wrote, has a solution “relatively simple in a theoretical sense”, though “the amount of numerical work involved in applications may be prohibitive.” They set down that every real matrix, of any shape, is a rigid motion, a stretch along the axes, and a rigid motion, and from it proved that the nearest matrix of rank 𝑟 keeps the 𝑟 largest singular values and drops the rest, and they gave those values Sylvester’s name, canonical multipliers. Their references do not include Schmidt, and the theorem he had proved twenty-nine years before has carried their names ever since. Young went on to design nuclear reactors. Two diagonals. Proved again and again, the decomposition was still hard to compute both quickly and well. The direct way passes through 𝐀 T𝐀, whose singular values are the squares of those of 𝐀, and forming it squares every number in sight, so that a singular value of 10−4 beside one of 1 becomes 10−8 beside 1. A computer that keeps eight digits commits rounding errors of about 10−8 in forming 𝐀 T𝐀, as large as the small singular value itself, which is lost among them. The

与 𝐠 很接近，只用了几次加法和一次开方；后面的各列也如法炮制，从第一列未能解释的部分中求出。这个捷径找到了一个平面，但平面并不自行选定坐标轴，因为该平面的标准正交基在平面内作任意旋转，都不会改变任何长度和角度，拟合每个相关系数的效果也完全一样；于是两位分析师即便同意同一个平面，也可能在轴的取向上意见相左，从而对心智说出不同的话。瑟斯顿不断转动他的轴，直到每项测验尽可能少地倚靠在几条轴上，他称之为简单结构；从五十六项测验中，他命名了七种基本能力，而斯皮尔曼只找到一种。他们之间持续数十年的争论，很大程度上争的就是：在一个无论轴怎么放都同样贴合这张表的平面里，究竟该把轴放在哪里。1936 年 9 月，《心理测量学》第一卷第三期刊载了芝加哥的物理学家卡尔·埃卡特和那里的年轻数学家盖尔·杨的一篇论文。文章从 𝑁 个人和 𝑛 项测验谈起：“他们的分数表几乎总是降秩的，这是因子理论的一条基本公设。”他们写道，寻找最接近的低秩表，其解“在理论意义上相对简单”，尽管“应用中涉及的数值工作量可能大得令人望而却步”。他们指出，任意形状的实矩阵都是一次刚性运动、一次沿坐标轴的拉伸、再一次刚性运动，并由此证明：最接近的秩 𝑟 矩阵保留最大的 𝑟 个奇异值而丢弃其余；他们还用西尔维斯特的名字把这些值称为典范乘子。他们的参考文献中没有施密特，而他在二十九年前证明的定理从此一直挂着他们的名字。杨后来去设计了核反应堆。两条对角线。这个分解被一再证明，却仍然难以算得又快又好。直接途径要经过 𝐀 T𝐀，其奇异值是 𝐀 的奇异值的平方；构造它把所有数都平方了，于是一个 10−4 的奇异值与一个 1 并列时，就变成 10−8 与 1 并列。一台保留八位数字的计算机，在构造 𝐀 T𝐀 时会产生约 10−8 的舍入误差，与小奇异值本身一样大，于是小奇异值便淹没其中。那

small singular values, those that tell which directions a matrix nearly crushes, are the first to go. In the early 1960s, Cleve Moler later recalled, the decomposition was still a fairly obscure idea of theory, a way of describing a matrix rather than something to compute. In 1965 Gene Golub, born in Chicago in 1932, and William Kahan showed how to compute it from 𝐀 itself. Orthogonal matrices keep every length, and so rounding errors passed through them stay the size they were. Golub and Kahan multiplied 𝐀 on the left and on the right by a sequence of reflections until only two of its diagonals remained, the main diagonal and the one just above, and then drew the singular values from that slender matrix without ever forming 𝐀 T𝐀. The second step was made fast and sure by Christian Reinsch, who had found his own way to it, and the editor of the handbook in which the method was to appear arranged for it to carry both names; in 1970 Golub and Reinsch published the version on which programs relied for the next two decades and more. Golub, whose car bore the license plate PROF SVD, spent the rest of his career showing what the decomposition could do, and Kahan later led the design of the rules by which nearly every computer rounds its arithmetic.

些小奇异值——正是它们告诉人们矩阵几乎压碎了哪些方向——最先丢失。克莱夫·莫勒后来回忆，1960 年代初，这个分解仍是一个相当冷门的理论概念，是描述矩阵的一种方式，而非可计算的东西。1965 年，1932 年生于芝加哥的吉恩·戈卢布和威廉·卡汉展示了如何直接从 𝐀 本身计算它。正交矩阵保持一切长度，因此经过它们传递的舍入误差维持原有大小。戈卢布和卡汉用一连串反射从左右两侧乘 𝐀，直到它只剩下两条对角线——主对角线及其上一条——然后从那个细长矩阵中提取奇异值，始终不去构造 𝐀 T𝐀。第二步由克里斯蒂安·赖因施做得既快又稳，他自己找到了实现办法；该方法将收录其中的手册的编辑安排让它同时挂上两人的名字；1970 年，戈卢布和赖因施发表了此后二十多年里程序所依赖的版本。戈卢布的车牌上写着 PROF SVD，他用余下的职业生涯展示这个分解能做什么；卡汉后来主导设计了几乎每台计算机用以舍入其算术的规则。

155


<!-- Page 164 -->


<!-- Page 165 -->

part v i

# C H A N G E
变化

Learning requires knowing how a network’s loss responds to each of a million parameters: calculus rebuilt for a space with a million axes.

学习需要知道一个网络的损失如何对一百万个参数中的每一个作出响应：这是为一个具有一百万条坐标轴的空间重建的微积分。


<!-- Page 166 -->


<!-- Page 167 -->

22
