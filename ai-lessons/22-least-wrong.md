# Least Wrong
错得最少

T wo points fix a line, and drawing it is arithmetic. Five points almost never lie on one, however tantalizingly near they come, and yet the line most often wanted is a line meant for more points than it can pass through. The five students of the last chapter make the smallest case worth having, with their scores on two quizzes,

两点确定一条直线，画出来只是算术。五点几乎从不会共线，无论它们看起来多么接近；然而最常用的直线，恰恰是为比它能穿过的更多的点而设的。上一章的五名学生构成了最小却值得一做的例子：他们在两次测验中的得分是

( 5 6 ) , ( 6 5 ) , ( 7 7 ) , ( 8 9 ) , ( 9 8 ) ,

and a sixth student who has taken only the first quiz. What should she expect on the second? The natural thing is to draw a line through the five points and read the prediction off it: a line 𝑦 = 𝑎 + 𝑐 𝑥, with 𝑥 the first score and 𝑦 the second. If the line passed through all five points, each student would supply one equation,

还有第六名学生，她只参加了第一次测验。她第二次该期望得多少？自然的做法是穿过这五点画一条直线，再从线上读出预测：直线 𝑦 = 𝑎 + 𝑐 𝑥，其中 𝑥 是第一次得分，𝑦 是第二次。若这条直线穿过全部五点，每名学生就提供一个方程，

𝑎 + 5𝑐 = 6, 𝑎 + 6𝑐 = 5, 𝑎 + 7𝑐 = 7, 𝑎 + 8𝑐 = 9, 𝑎 + 9𝑐 = 8,

five equations in two unknowns. The first two already force 𝑐 = −1 and 𝑎 = 11, where upon the third says 4 = 7, and no line passes through all five points. With more equations than unknowns this is the usual state of affairs, and real data, which arrive by the thousand and never lie exactly on anything, make it the only state of affairs worth discussing. So the question changes: if no line is right, which line is least wrong? The answer needs a measure of wrongness, and for a line 𝑦 = 𝑎 + 𝑐 𝑥 the error at student 𝑗 is the gap 𝑦𝑗 − (𝑎 + 𝑐 𝑥𝑗 ) between what the student scored and what the line predicts, a vertical distance, since the first score is given and only the second is in doubt, and the obvious measure of the whole line’s failure is

两个未知数却有五个方程。前两个就已迫使 𝑐 = −1、𝑎 = 11，于是第三个说 4 = 7，没有任何直线能穿过全部五点。方程多于未知数时，这是常态；而真实数据成千上万地涌来，从不恰好落在任何东西上，这就使它成为唯一值得讨论的情形。于是问题变了：若没有一条直线是对的，哪条直线错得最少？答案需要一种错误程度的度量。对直线 𝑦 = 𝑎 + 𝑐 𝑥，学生 𝑗 处的误差是 𝑦𝑗 − (𝑎 + 𝑐 𝑥𝑗)，即学生实际得分与直线预测之间的差；这是一个竖直距离，因为第一次得分已知，只有第二次存疑。而整条直线失败程度的一个显然度量是

𝐿(𝑎, 𝑐) = 5 ∑ 𝑗=1 (𝑦𝑗 − 𝑎 − 𝑐 𝑥𝑗 ) 2 ,

the sum of the squared errors. Squaring makes every error count against the line whichever way it points, and counts large errors more heavily than small ones. The function 𝐿 takes a setting of the two parameters 𝑎 and 𝑐 and returns one number, how badly that setting

即误差平方之和。平方使每个误差无论朝哪边都算作对直线的惩罚，并且对大误差的惩罚重于小误差。函数 𝐿 接受两个参数 𝑎 和 𝑐 的一组设定，返回一个数，即这组设定

147 iv · 458


<!-- Page 156 -->
![page 156](images/image-181.png)

chapter 21

fits the data. A function of this kind is a loss function, and this is the first one in the book: a number that measures how wrong a choice is, so that best can mean smallest. Two candidates make a start. The line 𝑦 = 𝑥, which fit the cloud best when distance was measured straight across, misses the five points by 1, −1, 0, 1, −1, for a loss of 4. The horizontal line 𝑦 = 7, which predicts the class average for everyone and ignores the first quiz altogether, misses by −1, −2, 0, 2, 1, for a loss of 10. Using the first quiz helps, as it should. Whether 𝑦 = 𝑥 is the best that can be done is another matter, and it is not.

对数据的拟合有多差。这类函数称为损失函数，这是本书中的第一个：一个数，度量某个选择错得有多厉害，于是“最好”就可以指“最小”。先看两个候选者。直线 𝑦 = 𝑥 在按横向直线距离度量时最贴合那团点云，它对五点的偏差为 1、−1、0、1、−1，损失为 4。水平直线 𝑦 = 7 给每个人都预测全班平均分，完全无视第一次测验，偏差为 −1、−2、0、2、1，损失为 10。利用第一次测验确有帮助，理应如此。至于 𝑦 = 𝑥 是否已是最好，那是另一回事，而它并不是。

foothold
立足点

image of 𝚨 𝐲

𝚨𝚽̂ 𝐫

figure 21.1. The five scores 𝐲, one point of ℝ 5 , off the plane of possible predictions. The best is the foot of the perpendicular. The five equations become one when the two pa rameters are collected into a column 𝚽, the Greek capital phi, and the five second scores into a column 𝐲: with

图 21.1. 五个得分 𝐲，即 ℝ 5 中的一个点，落在所有可能预测构成的平面之外。最佳者就是垂足。把两个参数收进一个列向量 𝚽（希腊大写字母 phi），把五个第二次得分收进一个列向量 𝐲，五个方程就合而为一：设

𝐀 = \[ 1 5 1 6 1 7 1 8 1 9 \] , 𝚽 = (

𝑎 𝑐 ) , 𝐲 = ( 6 5 7 9 8 ) ,

the line’s five predictions are the entries of 𝐀𝚽, and the demand that it pass through every point is 𝐀𝚽 = 𝐲. By the column reading, 𝐀𝚽 = 𝑎 𝟏 + 𝑐 𝐬, where 𝟏 is the column of ones and 𝐬 the column of first scores. As the two parameters vary, the vector of predictions ranges over the image of 𝐀, a plane through the origin of ℝ 5 . The vector 𝐲 of actual second scores is a point of ℝ 5 off that plane, which is why the equations have no solution, and the loss is the squared distance between them,

这条直线的五个预测就是 𝐀𝚽 的各个元素，而要求它穿过每一点就是 𝐀𝚽 = 𝐲。按列的读法，𝐀𝚽 = 𝑎 𝟏 + 𝑐 𝐬，其中 𝟏 是全 1 列，𝐬 是第一次得分列。随着两个参数变化，预测向量在 𝐀 的像中变动，那是 ℝ 5 中过原点的一个平面。实际第二次得分向量 𝐲 是 ℝ 5 中位于该平面之外的一点，这正是方程无解的原因；而损失就是二者之间的距离平方，

𝐿 = ‖𝐲 − 𝐀𝚽‖2 .

Making the loss smallest is finding the point of the plane nearest to 𝐲, and that point has already been found: the foot of the perpendicular (Figure 21.1). Five dimensions cannot be drawn, and they do not need to be.

使损失最小，就是在平面上找到最靠近 𝐲 的点，而这个点早已找到：垂足（图 21.1）。五维画不出来，也无需画出来。

The normal equations. A setting 𝚽̂ makes the loss as small as it can be exactly when the error 𝐫 = 𝐲 − 𝐀𝚽̂ is perpendicular to every column of 𝐀, which is to say when

正规方程。一组设定 𝚽̂ 使损失达到可能的最小值，当且仅当误差 𝐫 = 𝐲 − 𝐀𝚽̂ 垂直于 𝐀 的每一列，也就是说当

𝐀 T𝐀 𝚽 = 𝐀 ̂ T 𝐲

The two statements are one, since the entries of 𝐀 T 𝐫 are the dot products of the columns with 𝐫, and 𝐀 T 𝐫 = 𝟎 says 𝐀 T𝐀𝚽 = 𝐀 ̂ T 𝐲. In the language of the four subspaces,

两种说法是一回事，因为 𝐀 T 𝐫 的元素就是各列与 𝐫 的点积，而 𝐀 T 𝐫 = 𝟎 说的就是 𝐀 T𝐀𝚽 = 𝐀 ̂ T 𝐲。用四个子空间的语言来说，

148


<!-- Page 157 -->
![page 157](images/image-182.png)
![page 157](images/image-183.png)

least wrong

the error lies in the kernel of 𝐀 T , and the best fit is the split of the output space made concrete: 𝐲 = 𝐀𝚽 + 𝐫 ̂ , one piece in the image of 𝐀 and the other in the kernel of 𝐀 T , at right angles. That such an 𝚽̂ wins is Pythagoras again: for any other setting 𝚽,

误差落在 𝐀 T 的核中，而最佳拟合就是把输出空间的分解具体化：𝐲 = 𝐀𝚽 + 𝐫 ̂ ，一部分在 𝐀 的像中，另一部分在 𝐀 T 的核中，两者成直角。这样的 𝚽̂ 之所以胜出，仍是毕达哥拉斯定理：对任何其他设定 𝚽，

𝐲 − 𝐀𝚽 = (𝐲 − 𝐀𝚽) + 𝐀( ̂ 𝚽 − 𝚽), ̂

and the second piece is a vector of the plane, perpendicular to the first, so that

而第二部分是这个平面中的一个向量，垂直于第一部分，于是

‖𝐲 − 𝐀𝚽‖2 = ‖𝐫‖2 + ‖𝐀(𝚽 − 𝚽)‖ ̂ 2 ≥ ‖𝐫‖2 ,

with equality only when 𝐀(𝚽 − 𝚽) = 𝟎 ̂ . The word normal, from the Latin norma, the carpenter’s square, is the old word for perpendicular, and these are the normal equations. When the columns of 𝐀 are independent, the normal equations have exactly one solution, because the square matrix 𝐀 T𝐀 then crushes nothing: if 𝐀 T𝐀𝐡 = 𝟎, then ‖𝐀𝐡‖2 = 𝐡 ⋅ (𝐀T𝐀𝐡) = 0, so 𝐀𝐡 = 𝟎, so 𝐡 = 𝟎, and by the conservation law a square matrix whose kernel is the origin alone has an inverse. For the five students,

且仅当 𝐀(𝚽 − 𝚽) = 𝟎 ̂ 时取等号。“正规”（normal）一词源自拉丁语 norma，即木匠的角尺，是“垂直”的旧称，而这些就是正规方程。当 𝐀 的各列线性无关时，正规方程恰有一个解，因为此时方阵 𝐀 T𝐀 什么都不压碎：若 𝐀 T𝐀𝐡 = 𝟎，则 ‖𝐀𝐡‖2 = 𝐡 ⋅ (𝐀T𝐀𝐡) = 0，故 𝐀𝐡 = 𝟎，故 𝐡 = 𝟎；而由守恒律，核仅为原点的方阵有逆。对这五名学生，

𝐀 T𝐀 = \[ 5 35 35 255 \], 𝐀T 𝐲 = ( 35 253 ) ,

the entries being the number of students, the sum of the first scores, the sum of their squares, the sum of the second scores, and the sum of the products. Each entry of 𝐀 T𝐀 is

各元素依次为：学生人数、第一次得分之和、其平方和、第二次得分之和，以及乘积之和。𝐀 T𝐀 的每个元素都是

the dot product of two columns of 𝐀, so that the matrix is a table of all such dot products at once.1 The normal equations read 5𝑎 + 35𝑐 = 35 and 35𝑎 + 255𝑐 = 253. The first gives 𝑎 = 7 − 7𝑐, which substituted into the second gives 10𝑐 = 8, so 𝑐 = 4/5 and 𝑎 = 7/5, and the best line is 𝑦 = 1.4 + 0.8 𝑥. Its predictions are 5.4, 6.2, 7, 7.8, 8.6, and its errors 0.6, −1.2, 0, 1.2, −0.6, which add to zero and, as the normal equations require, are perpendicular to the column of first scores as well. Its loss is 3.6, less than the 4 of the line 𝑦 = 𝑥. The best line passes through only one of the five points, the average student at (7, 7)T , and comes close to the other four (Figure 21.2). The line that fit the cloud had slope 1 and this one has slope 4/5, both best, at different contests. The earlier line measured each point’s distance straight across, at right angles to the line, treating the two quizzes alike, while this one measures only up and down, because the first score is known and only the second is in doubt. The shallower slope has a meaning: a student who beat the class average by two points on the first quiz is predicted to beat it by 1.6 on the second, closer to the average than before. Francis Galton saw the

𝐀 的两列的点积，因此这个矩阵就是一张一次性列出所有这类点积的表。1 正规方程为 5𝑎 + 35𝑐 = 35 和 35𝑎 + 255𝑐 = 253。由第一个方程得 𝑎 = 7 − 7𝑐，代入第二个方程得 10𝑐 = 8，所以 𝑐 = 4/5，𝑎 = 7/5，最佳直线为 𝑦 = 1.4 + 0.8 𝑥。它的预测值是 5.4、6.2、7、7.8、8.6，误差是 0.6、−1.2、0、1.2、−0.6；这些误差之和为零，并且正如正规方程所要求的，它们也与第一次成绩那一列垂直。它的损失是 3.6，小于直线 𝑦 = 𝑥 的 4。最佳直线只经过五个点中的一个，即平均学生 (7, 7)T，并靠近其余四个点（图 21.2）。拟合那团点云的直线斜率为 1，而这条直线的斜率为 4/5；在不同的评判标准下，两者都是最优的。较早的那条直线测量每个点到直线的垂直距离，对两次测验一视同仁；而这条直线只测量上下方向的偏差，因为第一次成绩已知，只有第二次成绩存疑。较平缓的斜率有其含义：第一次测验比全班平均分高两分的学生，预测第二次也比平均分高 1.6 分，比之前更接近平均分。Francis Galton 看到

1By the singular value decomposition, 𝚨 T𝚨𝐯𝑗 = 𝚨T (𝜎𝑗𝐮𝑗 ) = 𝜎2 𝑗 𝐯𝑗 . A nonzero vector that a square matrix sends to a multiple of itself, 𝚳𝐱 = 𝜆𝐱, is called an eigenvector of the matrix, and 𝜆 its eigenvalue, from the German eigen, own, and the 𝐯𝑗 are eigenvectors of 𝚨 T𝚨 with eigenvalues 𝜎 2 𝑗 . Other books build much of linear algebra on them.

1 由奇异值分解，𝚨 T𝚨𝐯𝑗 = 𝚨T (𝜎𝑗𝐮𝑗 ) = 𝜎2 𝑗 𝐯𝑗。一个被方阵送到自身某个倍数上的非零向量，即 𝚳𝐱 = 𝜆𝐱，称为该矩阵的特征向量，𝜆 称为特征值，源自德语 eigen（自身的）；而 𝐯𝑗 就是 𝚨 T𝚨 的特征向量，特征值为 𝜎 2 𝑗。其他书把线性代数的大部分内容建立在这些之上。

149


<!-- Page 158 -->
![page 158](images/image-184.png)
![page 158](images/image-185.png)
![page 158](images/image-186.png)
![page 158](images/image-187.png)

chapter 21

5 5 6 6

7 7

8 8

9 9

quiz 1

figure 21.2. The best line, its vertical errors (dashed), and 𝑦 = 𝑥 (dotted).

图 21.2. 最佳直线、它的竖直误差（虚线），以及 𝑦 = 𝑥（点线）。

same thing in 1886 in the heights of parents and their grown children, called it regression toward mediocrity, and the word stuck to the method: fitting a line by least squares is still called regression, though nothing in it regresses but the predictions. The method itself is older: Adrien-Marie Legendre published it in 1805 and Gauss in 1809, remarking that he had used it since 1795, and at the end of 1801 his methods had told astronomers where to look for Ceres, first seen that January and lost again in the glare of the Sun.

1886 年，弗朗西斯·高尔顿在父母与其成年子女身高上也看到了同样的现象，称之为“向平庸回归”，这个词便沿用到了这个方法上：用最小二乘法拟合直线至今仍叫回归，尽管其中除了预测之外并没有什么在“回归”。方法本身更古老：阿德里安-马里·勒让德于 1805 年发表，高斯于 1809 年发表并提到他从 1795 年起就在使用；1801 年末，他的方法已告诉天文学家到哪里去寻找谷神星——那年一月首次看到它，随后又消失在太阳的强光中。

factor in
分解因子

𝐕 𝚺 † 𝐔 T

figure 21.3. The way back through the factors, for rank three from ℝ 5 to ℝ 4 . Channel 𝑗 measures 𝐲 along 𝐮𝑗 , divides by 𝜎𝑗 and emits along 𝐯𝑗 ; the part along 𝐮4 is ignored. The best setting can be described with no equations to solve. By the fundamental theorem of linear algebra, 𝐀 carries the image of 𝐀 T onto the image of 𝐀, one to one, and a passage that is one to one can be reversed: every vector in the im age of 𝐀 comes from exactly one vector in the image of 𝐀 T . That is enough to define a linear transformation from the output space back to the input space: any 𝐲 is split into its two perpendicular pieces, one in the image of 𝐀 and one in the kernel of 𝐀 T , the first is sent back to the one vector of the image of 𝐀 T that 𝐀 carries to it, and the second to 𝟎 (Figure 19.5, read from right to left). The transformation so defined is the pseudoinverse of 𝐀, written 𝐀 † , which E. H. Moore described in 1920 and Roger Penrose found again in 1955. Nothing in the definition asks that 𝐀 be square or that its columns be independent, so that every matrix has a pseudoinverse, including the ones with no inverse at all, and for a matrix that has an inverse the two are the same. The pseudoinverse solves the teacher’s problem: the first piece of 𝐲 is the foot 𝐩 of the perpendicular, the best prediction, and 𝐀 † 𝐲 is a setting that 𝐀 carries to 𝐩, so that

图 21.3. 穿过各因子返回的路径，以从 ℝ 5 到 ℝ 4 的秩三映射为例。通道 𝑗 沿 𝐮𝑗 度量 𝐲，除以 𝜎𝑗，再沿 𝐯𝑗 放出；沿 𝐮4 的部分被忽略。最佳设定可以不用解任何方程来描述。由线性代数基本定理，𝐀 把 𝐀 T 的像一一对应地映到 𝐀 的像上，而一一对应的通路可以逆转：𝐀 的像中每个向量都恰好来自 𝐀 T 的像中的一个向量。这就足以定义一个从输出空间返回输入空间的线性变换：把任意 𝐲 分成两个互相垂直的部分，一部分在 𝐀 的像中，一部分在 𝐀 T 的核中；第一部分被送回 𝐀 的像中那个由 𝐀 映到它的唯一向量，第二部分送到 𝟎（图 19.5，从右往左读）。如此定义的变换就是 𝐀 的伪逆，记作 𝐀 †，由 E. H. 穆尔于 1920 年描述，罗杰·彭罗斯于 1955 年重新发现。定义中并不要求 𝐀 是方阵或各列线性无关，因此每个矩阵都有伪逆，包括那些根本没有逆的矩阵；而对有逆的矩阵，两者相同。伪逆解决了老师的问题：𝐲 的第一部分就是垂足 𝐩，即最佳预测，而 𝐀 † 𝐲 就是被 𝐀 映到 𝐩 的一组设定，于是

𝚽 = 𝐀 ̂ † 𝐲

150


<!-- Page 159 -->
![page 159](images/image-188.png)

least wrong

𝚨 † 𝐩 𝐲 𝚨 † 𝐲 kernel of 𝚨 kernel of 𝚨 T

image of 𝚨 T image ℝ of 𝚨 𝑛 ℝ 𝑚

figure 21.4. The pseudoinverse on the four subspaces. 𝐲 slides along the kernel of 𝚨 T to its foot 𝐩, and the way back carries 𝐩 to 𝚨 † 𝐲. The settings on the dashed line also reach 𝐩, and each is longer.

图 21.4. 四个子空间上的伪逆。𝐲 沿 𝚨 T 的核滑到其垂足 𝐩，返回的路径把 𝐩 带到 𝚨 † 𝐲。虚线上的设定也都到达 𝐩，且每一个都更长。

is a best setting. When the columns of 𝐀 are independent it is the one solution of the normal equations, and 𝐀 † = (𝐀T𝐀)−1𝐀 T . When they are not, many settings tie for best, since adding any vector of the kernel changes nothing that 𝐀 can see, and 𝐀 † 𝐲 is the shortest of them, by Pythagoras, having no part in the kernel at all. The singular value decomposition turns the definition into a formula. Since 𝐀𝐯𝑖 = 𝜎𝑖𝐮𝑖 for each of the 𝑟 positive singular values, the way back sends 𝐮𝑖 to 𝐯𝑖 /𝜎𝑖 , and

就是一组最佳设定。当 𝐀 的各列线性无关时，它是正规方程的唯一解，且 𝐀 † = (𝐀T𝐀)−1𝐀 T。当各列相关时，许多设定并列最佳，因为加上核中的任何向量都不会改变 𝐀 所能看到的东西；而 𝐀 † 𝐲 是其中最短的，由毕达哥拉斯定理，因为它在核中完全没有分量。奇异值分解把这个定义变成一个公式。由于对每个正的奇异值都有 𝐀𝐯𝑖 = 𝜎𝑖𝐮𝑖，返回路径把 𝐮𝑖 送到 𝐯𝑖 /𝜎𝑖，于是

𝐀 † 𝐲 = 𝐮1 ⋅ 𝐲 𝜎1 𝐯1 + ⋯ + 𝐮𝑟 ⋅ 𝐲 𝜎𝑟 𝐯𝑟 .

Each channel of 𝐀 is run backward, measuring 𝐲 along the output direction 𝐮𝑖 , dividing by the singular value 𝜎𝑖 , and emitting along the input direction 𝐯𝑖 . A channel whose singular value is zero has nothing to divide by and is left out. As a product, 𝐀 † = 𝐕𝚺†𝐔 T , where 𝚺 † has 1/𝜎𝑖 in place of each positive 𝜎𝑖 , turned on its side. The transpose, 𝐀 T = 𝐕𝚺T𝐔 T , travels the same road channel by channel, and multiplies by each 𝜎𝑖 where the pseudoinverse divides.

𝐀 的每个通道都被倒着运行：沿输出方向 𝐮𝑖 度量 𝐲，除以奇异值 𝜎𝑖，再沿输入方向 𝐯𝑖 放出。奇异值为零的通道无物可除，便被略去。作为乘积，𝐀 † = 𝐕𝚺†𝐔 T，其中 𝚺 † 把每个正的 𝜎𝑖 换成 1/𝜎𝑖，并侧放过来。转置 𝐀 T = 𝐕𝚺T𝐔 T 逐通道走同一条路，在伪逆做除法的地方做乘法。

bent out of shape
走形

The teacher’s problem was solved completely, with no approximation and no search, because the predictions of a line form a subspace: the sum of two of them, or a multiple of one, is again the prediction of some line. That is what the geometry needs: a flat set has a foot of the perpendicular, the foot is unique, and the factors find it. The model may bend instead, as a network with one hidden ReLU neuron does, predicting ̂𝑦 = 𝑤2 ReLU(𝑤1 𝑥 + 𝑏1 ) + 𝑏2 , with four parameters instead of two. The function ReLU(𝑤1 𝑥 + 𝑏1 ) never changes direction, rising or falling as 𝑥 grows but never both, and so, for any setting of the four parameters, the five predictions are either nondecreasing or nonincreasing in the first score. The setting 𝑤1 = 1, 𝑏1 = −6, 𝑤2 = 1, 𝑏2 = 0 predicts (0, 0, 1, 2, 3)T , and the setting 𝑤1 = −1, 𝑏1 = 8, 𝑤2 = 1, 𝑏2 = 0 predicts (3, 2, 1, 0, 0)T . Their sum, (3, 2, 2, 2, 3)T , falls and then rises, and no setting of the four parameters predicts it. The predictions of this

老师的问题被彻底解决了，没有近似，也没有搜索，因为直线的预测构成一个子空间：其中两个之和，或一个的倍数，仍是某条直线的预测。这正是几何所需要的：一个平坦的集合有垂足，垂足唯一，而各因子能找到它。模型却可能弯曲，比如带一个隐藏 ReLU 神经元的网络，它预测 ̂𝑦 = 𝑤2 ReLU(𝑤1 𝑥 + 𝑏1 ) + 𝑏2，有四个参数而不是两个。函数 ReLU(𝑤1 𝑥 + 𝑏1 ) 从不改变方向：随 𝑥 增大而上升或下降，但绝不同时两者，因此对四个参数的任何设定，五个预测对第一次得分要么不减、要么不增。设定 𝑤1 = 1, 𝑏1 = −6, 𝑤2 = 1, 𝑏2 = 0 预测 (0, 0, 1, 2, 3)T；设定 𝑤1 = −1, 𝑏1 = 8, 𝑤2 = 1, 𝑏2 = 0 预测 (3, 2, 1, 0, 0)T。它们的和 (3, 2, 2, 2, 3)T 先降后升，而四个参数的任何设定都预测不出它。这个模型的预测

151


<!-- Page 160 -->
![page 160](images/image-189.png)
![page 160](images/image-190.png)
![page 160](images/image-191.png)

chapter 21

model are not closed under addition: they form no subspace, there is no plane to drop a perpendicular to, and the loss, now a function of four parameters, has nothing like the normal equations to give its smallest value.

对加法不封闭：它们不构成子空间，没有可以作垂线的平面，而损失（现在是四参数的函数）也没有类似正规方程的东西来给出最小值。

+ = 0 0 1 2 3 3 2 1 0 0 3 2 2 2 3 figure 21.5. Two predictions of the one-ReLU model, darker for larger, and their sum, which no setting predicts. One more activation function has taken away the per pendicular, the normal equations, and the factors at a stroke, and a network has millions of neurons, each with its activa tion function.

+ = 0 0 1 2 3 3 2 1 0 0 3 2 2 2 3 图 21.5. 单 ReLU 模型的两个预测（数值越大颜色越深），以及它们的和——没有任何设定能预测出它。多一个激活函数，就一举夺走了垂足、正规方程和各因子；而一个网络有数百万个神经元，每个都带着自己的激活函数。

152


<!-- Page 161 -->

interlude
