# Descent
下降

U phill is where a gradient points, along the direction in which a scalar field rises fastest, and its length says how fast. The loss of a network is such a field, on a space with one dimension for every parameter, and to train a network is to find a setting at which the loss is small. For a network with activation functions no formula hands over that setting, and nobody can survey a landscape of a trillion dimensions to find its low ground. What can be computed, at any one setting, is the gradient there, and that suffices for the plainest of strategies: step a short distance the other way from uphill, compute the gradient again, and keep going. The strategy is nearly two centuries old, and networks are trained to this day by its refinements.

上坡是梯度所指的方向，即标量场上升最快的方向，其长度说明有多快。网络的损失就是这样一个场，定义在一个每个参数占一维的空间上；训练网络就是寻找一个使损失很小的设定。对于带激活函数的网络，没有任何公式交出这个设定，而且没人能俯瞰一个万亿维的地形去找到它的低处。在任何给定的设定处，可以算出的只有那里的梯度，而这就足以支撑最朴素的策略：朝上坡的反方向迈一小步，再算一次梯度，然后继续。这个策略已有近两个世纪的历史，时至今日网络仍是靠它的各种改进版来训练的。

downh ill
下坡

= − 𝜂 𝚽𝑘+1 𝚽𝑘 ∇𝐿(𝚽𝑘 )

figure 27.1. A step of descent moves the whole column of parameters at once, against the gradient. Descent begins from some starting setting𝚽0 , and at each step it computes the gradient of the loss at the current setting and moves a short distance against it:

图 27.1. 下降的一步同时移动整列参数，逆着梯度而行。下降从某个起始设定 𝚽0 出发，每一步都计算当前设定处损失的梯度，并逆着它移动一小段：

𝚽𝑘+1 = 𝚽𝑘 − 𝜂 ∇𝐿(𝚽𝑘 )

The positive number 𝜂, which fixes the length of the stride in units of the gradient, is called the learning rate, the one number that descent does not set for itself, and the method as a whole is called gradient descent. Cauchy proposed it in 1847, in a short note on solving the large systems of equations that arise in computing the orbits of heavenly bodies, the same kind of problem that had brought Gauss to least squares. Why a step helps. The expansion of a scalar field says that for a small displacement 𝐡,

正数 𝜂 以梯度为单位确定步长的长度，称为学习率；它是下降唯一不自行设定的数，而整个方法称为梯度下降。柯西于 1847 年提出它，写在一篇关于求解计算天体轨道时出现的大型方程组的短札记中，正是那个曾把高斯引向最小二乘法的问题。为什么一步会有用。标量场的展开式说，对于小的位移 𝐡，

𝐿(𝚽 + 𝐡) = 𝐿(𝚽) + ∇𝐿(𝚽) ⋅ 𝐡 + 𝑂(‖𝐡‖2 ),

and with 𝐡 = −𝜂 ∇𝐿(𝚽), whose length is 𝜂 times a fixed number, it reads 𝐿(𝚽 − 𝜂 ∇𝐿(𝚽)) = 𝐿(𝚽) − 𝜂 ‖∇𝐿(𝚽)‖2 + 𝑂(𝜂2 ).

取 𝐡 = −𝜂 ∇𝐿(𝚽)，其长度是 𝜂 乘以一个定数，于是有 𝐿(𝚽 − 𝜂 ∇𝐿(𝚽)) = 𝐿(𝚽) − 𝜂 ‖∇𝐿(𝚽)‖2 + 𝑂(𝜂2 )。

195 iv · 460


<!-- Page 204 -->
![page 204](images/image-232.png)

chapter 27

Whenever the gradient is not zero, the middle term is negative and proportional to 𝜂, while the leftover stays below a fixed multiple of 𝜂 2 , so that for every small enough learning rate the step lowers the loss. Among all steps of a given small length it lowers the loss the most, to first order, since the dot product ∇𝐿 ⋅ 𝐡 over vectors 𝐡 of fixed length is most negative when 𝐡 points directly against ∇𝐿. Descent never looks inside the loss: at each step it asks for the gradient at the current setting and for nothing else, and it runs the same way on the teacher’s two parameters as on a network’s trillions, stopping when the gradient is nearly zero or when the time set aside for it runs out.

只要梯度不为零，中间项就是负的且与 𝜂 成正比，而余项保持在 𝜂 2 的固定倍数之下，因此对每个足够小的学习率，这一步都会降低损失。在所有给定小长度的步中，它在一阶近似下把损失降得最多，因为在长度固定的向量 𝐡 上，点积 ∇𝐿 ⋅ 𝐡 在 𝐡 正对着 ∇𝐿 时最负。下降从不窥视损失内部：每一步它只要求给出当前设定处的梯度，别无他求；对老师的两个参数和对网络的亿万参数，它都同样运行，当梯度接近零或留给它的时间用完时停下。

g iant step
大步

The teacher’s best line was not found by creeping toward it but solved for, and the same idea can be tried on a network one step at a time.

老师的最佳直线不是靠一步步爬过去找到的，而是解出来的；同样的思路可以每次一步地试用于网络。

1 𝛭 ̂𝐲 − 𝐲

\[𝐷 ̂𝐲\] T ∇𝐿

figure 27.2. The gradient, an entry per parameter: the transpose of the derivative of the predictions, times the misses, an entry per prediction, over 𝛭. With the network’s predictions on all 𝑀 exam ples stacked into one long column ̂𝐲(𝚽), and the targets into a column 𝐲 of the same size, the loss is 1 2𝛭‖ ̂𝐲(𝚽) − 𝐲‖2 . Near the current setting the predictions are nearly linear in the parameters,

图 27.2. 梯度：每个参数一项，即预测的导数的转置乘以失误（每项预测一项），再除以 𝛭。把网络在所有 𝑀 个例子上的预测堆成一长列 ̂𝐲(𝚽)，把目标堆成同样大小的列 𝐲，损失就是 1 2𝛭‖ ̂𝐲(𝚽) − 𝐲‖2。在当前设定附近，预测对参数几乎是线性的，

̂𝐲(𝚽 + 𝐡) = ̂𝐲(𝚽) + \[𝐷 ̂𝐲\] 𝐡 + 𝑂(‖𝐡‖2 ),

where\[𝐷 ̂𝐲\] is the derivative of the predictions with respect to the parameters, with a row for every pre diction and a column for every parameter. Once the predictions are replaced by this linear approxima tion, the leftover dropped, finding the displacement 𝐡 that makes the approximate misses as small as pos sible is the teacher’s problem again, with \[𝐷 ̂𝐲\] in place of 𝐀 and 𝐲 − ̂𝐲, the misses with their sign reversed, in place of the second scores, and the pseudoinverse supplies it: 𝐡 = \[𝐷 ̂𝐲\] † (𝐲 − ̂𝐲). That step, taken again and again from a fresh linearization at each new setting, is the Gauss–Newton method. For the teacher’s line the predictions are exactly linear in the parameters, so a single step lands on the best line from any setting at all. For a network the approximation holds only near the setting where it was made, and a step that solves it exactly can overshoot into higher loss; in practice such steps are shortened. Beside it stands the gradient, for the loss is the function from parameters to predictions followed by the scalar field 1 2𝛭‖ ̂𝐲 − 𝐲‖2 , whose gradient is 1 𝛭( ̂𝐲 − 𝐲), and by the chain rule, with the row stood upright,

其中\[𝐷 ̂𝐲\] 是预测关于参数的导数，每条预测对应一行，每个参数对应一列。一旦用这个线性近似代替预测、丢掉余项，寻找使近似失误尽可能小的位移 𝐡，就又成了老师的问题，只是用 \[𝐷 ̂𝐲\] 代替 𝐀，用 𝐲 − ̂𝐲（即符号反过来的失误）代替第二次分数，而伪逆给出了答案：𝐡 = \[𝐷 ̂𝐲\] † (𝐲 − ̂𝐲)。这一步在每个新设定处重新线性化后反复采用，就是高斯–牛顿法。对老师的直线，预测对参数恰是线性的，因此从任何设定出发，一步就落到最佳直线上。对网络来说，近似只在作出它的设定附近成立，而精确求解该近似的步长可能冲过头，进入更高的损失；实践中这类步长会被缩短。与它并列的是梯度：因为损失是从参数到预测的函数后面接上标量场 1 2𝛭‖ ̂𝐲 − 𝐲‖2，后者的梯度是 1 𝛭( ̂𝐲 − 𝐲)，由链式法则，把那一行竖直立起，

∇𝐿(𝚽) = 1 𝑀 \[𝐷 ̂𝐲\] T ( ̂𝐲 − 𝐲).

196


<!-- Page 205 -->
![page 205](images/image-233.png)

descent

Both steps are made of the same two ingredients, the derivative of the predictions and the misses. The ideal step applies the pseudoinverse of \[𝐷 ̂𝐲\] to the misses; descent applies its transpose and a single number 𝜂. The difference is one of size: for the digit network, trained on 60,000 images with ten outputs each, \[𝐷 ̂𝐲\] has 600,000 rows and 79,510 columns, nearly 48 billion numbers, all of which the ideal step, taken as written, would compute, store, and hand to a pseu doinverse each time. The gradient is a single column of 79,510 numbers, and it can be computed without ever forming \[𝐷 ̂𝐲\]. The pseudoinverse names the ideal step; the gradient names the affordable one. What the transpose gives up is speed, for on the teacher’s line the ideal step reaches the best line in a single stride, where descent can need thousands.

两种步都由同样的两种成分构成：预测的导数和失误。理想步把 \[𝐷 ̂𝐲\] 的伪逆作用于失误；下降则应用它的转置和一个单独的数 𝜂。差别在于规模：对数字网络，用 60,000 幅图像、每幅十个输出训练，\[𝐷 ̂𝐲\] 有 600,000 行和 79,510 列，将近 480 亿个数，而照字面执行的理想步每次都要把所有这些数计算、存储并交给伪逆。梯度只是 79,510 个数构成的一列，而且无需形成 \[𝐷 ̂𝐲\] 就能算出。伪逆命名的是理想的步；梯度命名的是负担得起的步。转置所牺牲的是速度，因为在老师的直线上，理想步一步就到达最佳直线，而下降可能需要几千步。

z igzag
之字形

On the teacher’s loss descent can be watched step by step. In the convention of half the average squared miss, with the setting 𝚽 = (𝑎, 𝑐)T made of the intercept and the slope,

在老师的损失上，下降可以一步一步地观察。按“平方失误平均值的一半”的约定，令设定 𝚽 = (𝑎, 𝑐)T 由截距和斜率组成，

𝐿(𝚽) = 1 10 ‖𝐀𝚽 − 𝐲‖2 ,

where 𝐀 is the 5 × 2 matrix whose columns are the ones and the first scores, and 𝐲 holds the second scores. This is the teacher’s original loss divided by ten, so every gradient computed for it earlier is a tenth as long: at the line 𝑦 = 𝑥, the setting (0, 1)T , the gradient is(0, 0.4)T , and the best setting 𝚽 = (1.4, 0.8) ̂ T lies far off to the side (Figure 24.5).

其中 𝐀 是 5 × 2 矩阵，其两列是全 1 列和第一次分数列，𝐲 存放第二次分数。这是老师最初的损失除以十，因此先前为它算出的每个梯度都只有原来的十分之一长：在直线 𝑦 = 𝑥 处，设定为 (0, 1)T 时，梯度是(0, 0.4)T，而最佳设定 𝚽 = (1.4, 0.8) ̂ T 远远偏在一旁（图 24.5）。

The second-order term. For this loss the expansion has no small print. Dividing the expansion of the original loss by ten,

二阶项。对这个损失，展开式没有附注。把原损失的展开式除以十，

𝐿(𝚽 + 𝐡) = 𝐿(𝚽) + ∇𝐿(𝚽) ⋅ 𝐡 + 1 10 ‖𝐀𝐡‖2

exactly. The second-order term decides how long a step can safely be, and here nothing lies beyond it. By the singular value decomposition, ‖𝐀𝐡‖ lies between 𝜎2 ‖𝐡‖ and 𝜎1 ‖𝐡‖, where 𝜎1 ≈ 16.12 and 𝜎2 ≈ 0.439 are the singular values of 𝐀, and so the loss bends upward away from its linear part in every direction, steeply in some and hardly at all in others, and the steepest bending exceeds the gentlest by the factor 𝜎 2 1 /𝜎2 2 ≈ 259.8/0.192 ≈ 1,350, the square of the 37 found earlier as the ratio of the long axis of the contours to the short.

恰为精确等式。二阶项决定一步可以安全地迈多长，而这里没有比它更远的东西。由奇异值分解，‖𝐀𝐡‖ 介于 𝜎2 ‖𝐡‖ 与 𝜎1 ‖𝐡‖ 之间，其中 𝜎1 ≈ 16.12、𝜎2 ≈ 0.439 是 𝐀 的奇异值，因此损失在每个方向都从线性部分向上弯曲，有些方向陡，有些几乎不弯，而最陡的弯曲超过最缓的弯曲达 𝜎 2 1 /𝜎2 2 ≈ 259.8/0.192 ≈ 1,350 倍，即前面求得的 37（等高线长轴与短轴之比）的平方。

One step, exactly. At the best setting the gradient is zero, so 𝐀 T (𝐀𝚽 − 𝐲) = 𝟎 ̂ , and subtracting this from the gradient at 𝚽 gives

精确的一步。在最佳设定处梯度为零，所以 𝐀 T (𝐀𝚽 − 𝐲) = 𝟎 ̂；把它从 𝚽 处的梯度中减去，得到

∇𝐿(𝚽) = 1 5 𝐀 T𝐀 𝐞, 𝐞 = 𝚽 − 𝚽, ̂

the gradient in terms of the gap 𝐞 between the current setting and the best one. The singular value decomposition gives 𝐀𝐯𝑗 = 𝜎𝑗𝐮𝑗 and 𝐀 T = 𝐕𝚺T𝐔 T , so that 𝐀 T 𝐮𝑗 = 𝜎𝑗 𝐯𝑗 and therefore𝐀 T𝐀𝐯𝑗 = 𝜎2 𝑗 𝐯𝑗 . Written along the two input directions of𝐀as 𝐞 = 𝑒1 𝐯1+𝑒2 𝐯2 ,

即用当前设定与最佳设定之间的差距 𝐞 表示的梯度。奇异值分解给出 𝐀𝐯𝑗 = 𝜎𝑗𝐮𝑗 和 𝐀 T = 𝐕𝚺T𝐔 T，于是 𝐀 T 𝐮𝑗 = 𝜎𝑗 𝐯𝑗，从而𝐀 T𝐀𝐯𝑗 = 𝜎2 𝑗 𝐯𝑗。沿 𝐀 的两个输入方向把 𝐞 写作 𝐞 = 𝑒1 𝐯1+𝑒2 𝐯2，

197


<!-- Page 206 -->
![page 206](images/image-234.png)

chapter 27

the gap is replaced at each step of descent by 𝐞 − 𝜂 5𝐀 T𝐀𝐞, which is to say

在下降的每一步中，差距被替换为 𝐞 − 𝜂 5𝐀 T𝐀𝐞，也就是说

𝑒𝑗 ⟼ (1 − 𝜂 𝜎2 𝑗 𝑀 ) 𝑒𝑗

with 𝑀 = 5. Each part of the gap is multiplied at every step by a number of its own, the same number every time, and it shrinks if that number lies between −1 and 1, which happens exactly when 𝜂 < 2𝑀/𝜎2 𝑗 , and grows if it lies beyond them. Walls and floor. The two directions bear plain readings. The first, 𝐯1 ≈ (0.136, 0.991)T , is almost pure slope, and tilting the line moves all five predictions, by between five and nine points per unit, so that the loss climbs steeply. The second, 𝐯2 ≈ (0.991, −0.136)T , raises the intercept by one and lowers the slope by about a seventh, pivoting the line about a point near the middle of the first scores, which barely moves the predictions at all. In the contour map 𝐯1 runs across a long narrow ravine, from wall to wall, and 𝐯2 along its floor. The steep direction sets the limit. If 𝜂 exceeds 10/𝜎2 1 ≈ 0.0385, the factor for 𝐯1 is less than −1, and every step throws the setting across the ravine to a point higher on the opposite wall than the one it left, so that descent climbs out of the ravine instead of down it, however gentle the floor. Below that limit the gentle direction sets the pace, its factor 1 − 𝜂𝜎2 2 /5 exceeding 1 − 2𝜎2 2 /𝜎2 1 ≈ 1 − 1 675 for any 𝜂 below the limit, so that each step removes less than one part in 675 of the distance along the floor.

其中 𝑀 = 5。差距的每一部分在每一步都乘以一个数，这个数每次都相同；若该数落在 −1 与 1 之间，它就收缩，这恰好发生在 𝜂 < 2𝑀/𝜎2 𝑗 时；若超出这个范围，它就增长。墙与底。这两个方向有直白的读法。第一个 𝐯1 ≈ (0.136, 0.991)T 几乎是纯粹的斜率：倾斜直线会移动全部五个预测，每单位移动五到九分，因此损失陡峭上升。第二个 𝐯2 ≈ (0.991, −0.136)T 把截距提高一、把斜率降低约七分之一，使直线绕第一次分数中部附近的一点转动，几乎不动预测。在等高线图上，𝐯1 横跨一条又长又窄的峡谷，从一堵墙到另一堵墙；𝐯2 则沿着谷底。陡的方向设定了限制。若 𝜂 超过 10/𝜎2 1 ≈ 0.0385，𝐯1 的因子小于 −1，于是每一步都把设定抛过峡谷，落到对岸比出发点更高的一点，下降便爬出峡谷而不是沿峡谷下行，无论谷底多么平缓。低于该限制时，平缓的方向定下步调：对任何低于限制的 𝜂，其因子 1 − 𝜂𝜎2 2 /5 都大于 1 − 2𝜎2 2 /𝜎2 1 ≈ 1 − 1 675，因此每一步沿谷底消除的距离不到 675 分之一。

𝑎 𝑐

0 0.5 1 1.5 0.8 0.9 1

steps 0–8 100 250 500

1,000 2,000 𝑦 = 𝑥

figure 27.3. Descent from 𝑦 = 𝑥 with 𝜂 = 0.035, the slope axis drawn about six times the intercept axis. The inset shows the first eight steps zigzagging across the floor; dots mark 100, 250, 500, 1,000 and 2,000 steps. Down the ravine. The line 𝑦 = 𝑥 lies almost on the floor already, its gap 𝐞 ≈ 0.008 𝐯1 − 1.414 𝐯2 putting it √2 from the bottom, nearly all of it along the floor. Yet its gradient,

图 27.3. 从 𝑦 = 𝑥 出发、取 𝜂 = 0.035 的下降；斜率轴画得约为截距轴的六倍。插图显示前八步在谷底间之字形来回；圆点标出 100、250、500、1,000 和 2,000 步。顺着峡谷而下。直线 𝑦 = 𝑥 几乎已经落在谷底上，其差距 𝐞 ≈ 0.008 𝐯1 − 1.414 𝐯2 使它距离底部 √2，几乎全部沿谷底。然而它的梯度

∇𝐿(0, 1) = ( 0 0.4 ) ≈ 0.396 𝐯1 − 0.054 𝐯2 ,

points almost straight across, because the tiny part of the gap across the ravine is multiplied by the large 𝜎 2 1 and the large part along it by the small 𝜎 2 2 . With 𝜂 = 0.035, safely below the limit, the factors are about −0.82 across and 0.9987 along, and the slope runs 1, 0.986, 0.997, 0.988, 0.995, lowered too far, raised, lowered again, while the intercept creeps upward by thousandths. After 100 steps the line is 𝑦 = 0.18 + 0.97𝑥 and after 1,000 it is 𝑦 = 1.04 + 0.85𝑥; it comes within 0.01 of the best line in both parameters only at step 3,667, and no learning rate below the limit does it in fewer than about 3,300. Over all those steps the loss falls only from 0.40 to 0.36, for the floor of a ravine is nearly level, and a setting can be far from the best one while its loss is nearly the best.

几乎笔直地横穿过去，因为差距中跨峡谷的那一小部分被大的 𝜎 2 1 相乘，而沿峡谷的那一大部分被小的 𝜎 2 2 相乘。取 𝜂 = 0.035（安全地低于限制），横向因子约为 −0.82，纵向约为 0.9987，于是斜率依次为 1、0.986、0.997、0.988、0.995——降得过低、又抬起、再降；而截距只以千分之几缓慢上升。100 步后直线为 𝑦 = 0.18 + 0.97𝑥，1,000 步后为 𝑦 = 1.04 + 0.85𝑥；直到第 3,667 步，它的两个参数才都进入最佳直线的 0.01 之内，而任何低于限制的学习率都至少需要约 3,300 步才做到。在所有这些步中，损失只从 0.40 降到 0.36，因为峡谷的谷底几乎水平，一个设定可以离最佳设定很远，而它的损失却几乎最佳。

198


<!-- Page 207 -->
![page 207](images/image-235.png)

descent

For a network the second-order term is no exact square, and it changes from place to place, though near a minimum it behaves like one, and the same story is told with thousands of directions in place of two, by the matrix of second derivatives.1 In large networks the steepest directions are typically far steeper than most of the others, and the same limit and the same slow pace appear.

对网络来说，二阶项不是一个精确的平方，而且随地点变化，尽管在极小值附近它的行为像一个平方；同样的故事用成千上万个方向代替两个方向来讲，靠的是二阶导数矩阵。1 在大网络中，最陡的方向通常远陡于其他大多数方向，于是同样的限制和同样缓慢的步调再次出现。

rebrand ing
改名换姓

Every line can be written 𝑦 = 𝑎 + 𝑐𝑥, or, measuring first scores from the class average, as 𝑦 = 𝑐0 + 𝑐1 𝑡 with 𝑡 = 𝑥 − 7. The lines are the same lines; only their names have changed, by 𝑐0 = 𝑎 + 7𝑐and 𝑐1 = 𝑐. The linear transformation (𝑎, 𝑐)T ↦ (𝑎 + 7𝑐, 𝑐)T is a shear of the plane of settings, and it is the whole of the change.

每条直线都可以写成 𝑦 = 𝑎 + 𝑐𝑥，或者以班级平均值为基准度量第一次分数，写成 𝑦 = 𝑐0 + 𝑐1 𝑡，其中 𝑡 = 𝑥 − 7。这些直线还是那些直线；变的只是它们的名字，通过 𝑐0 = 𝑎 + 7𝑐 和 𝑐1 = 𝑐。线性变换 (𝑎, 𝑐)T ↦ (𝑎 + 7𝑐, 𝑐)T 是设定平面的一个剪切，而这就是全部的变化。

𝑐0 𝑑

6 7 8 0 1 2 𝑦 = 𝑥

𝑦 = 7

figure 27.4. The same loss for 𝑦 = 𝑐0 + 𝑑 𝑠, with 𝑠 the standardized first score, at equal scales. The level sets are circles, and the step against the gradient from 𝑦 = 𝑥 ends at the center. In the new parameters the matrix 𝐀 has the col umn of ones and the column of the five values of 𝑡, (−2, −1, 0, 1, 2)T , which are perpendicular, and

图 27.4. 同一个损失，写成 𝑦 = 𝑐0 + 𝑑 𝑠，其中 𝑠 是标准化后的第一次分数，刻度相等。等值集是圆，从 𝑦 = 𝑥 逆梯度走出的步停在圆心。在新参数下，矩阵 𝐀 有全 1 列和五个 𝑡 值的列 (−2, −1, 0, 1, 2)T，二者垂直，且

𝐀 T𝐀 = \[ 5 0 0 10 \].

The squared singular values are 10 and 5, and their ratio is 2 instead of 1,350. The loss is 0.36+ 1 2 (𝑐0−7)2+(𝑐1− 0.8)2 , and descent multiplies the gap in the intercept by 1 − 𝜂 and the gap in the slope by 1 − 2𝜂 at every step, so that any 𝜂 below 1 is safe. At 𝜂 = 2 3 both gaps shrink by a factor of three at every step, and from the setting with every parameter zero, descent comes within 0.01 of the best line in six steps. From 𝑦 = 𝑥, which in the new parameters is 𝑦 = 7 + 𝑡, the gradient is again (0, 0.4)T , the same arrow as before, and now the bottom lies directly along it, since 𝑦 = 𝑥 and the best line both pass through the class average (7, 7)T and differ only in slope. One step with 𝜂 = 1 2 lands exactly on the best line.

平方后的奇异值是 10 和 5，它们的比是 2 而不是 1,350。损失是 0.36+ 1 2 (𝑐0−7)2+(𝑐1− 0.8)2，下降在每一步把截距方向的差距乘以 1 − 𝜂，把斜率方向的差距乘以 1 − 2𝜂，因此任何低于 1 的 𝜂 都是安全的。当 𝜂 = 2 3 时，两个差距每步都缩小到三分之一；从所有参数为零的设定出发，下降六步就进入最佳直线的 0.01 之内。从 𝑦 = 𝑥 出发（在新参数下即 𝑦 = 7 + 𝑡），梯度又是 (0, 0.4)T，与先前是同一支箭，而现在底部就沿着它：因为 𝑦 = 𝑥 和最佳直线都经过班级平均值 (7, 7)T，只在斜率上不同。取 𝜂 = 1 2，一步就恰好落在最佳直线上。

Standardizing. One step further, 𝑡 is divided by √2, the square root of the average of the five values 𝑡 2 , and the standardized score 𝑠 = (𝑥 − 7)/√2 has average 0, with squares that add up to 5, the squared length of the column of ones. For lines 𝑦 = 𝑐0 + 𝑑 𝑠 the matrix 𝐀 T𝐀 is 5 𝐈, and

标准化。再进一步，把 𝑡 除以 √2，即五个 𝑡 2 值的平均值的平方根；标准化后的分数 𝑠 = (𝑥 − 7)/√2 平均值为 0，其平方之和为 5，即全 1 列的平方长度。对于直线 𝑦 = 𝑐0 + 𝑑 𝑠，矩阵 𝐀 T𝐀 就是 5 𝐈，并且

𝐿(𝚽) = 0.36 + 1 2 ‖𝚽 − 𝚽‖̂ 2 , ∇𝐿(𝚽) = 𝚽 − 𝚽. ̂ The contours are circles, and at every setting the gradient points straight away from the bottom, so that one step with 𝜂 = 1 lands on the best line from anywhere. Here the affordable step and the ideal step are the same step, because the pseudoinverse(𝐀T𝐀)−1𝐀 T

𝐿(𝚽) = 0.36 + 1 2 ‖𝚽 − 𝚽‖̂ 2，∇𝐿(𝚽) = 𝚽 − 𝚽。̂ 等高线是圆，并且在每个设定下梯度都径直指向远离底部的位置，因此取 𝜂 = 1 走一步，从任何地方出发都会落在最佳直线上。在这里，可负担的步长与理想的步长是同一步，因为伪逆 (𝐀T𝐀)−1𝐀 T

1Other books call it the Hessian.

1其他书称之为海森矩阵。

199


<!-- Page 208 -->

chapter 27

is 1 5𝐀 T , the transpose times a number. Descent depends on the coordinates; the best line does not. Before training, practitioners standardize every input, subtracting its average over the training examples and dividing what remains by the square root of its average square. Large networks go further, carrying normalization layers, which center and rescale the values passing from one layer to the next while training runs. The ravine is one reason they help, though not the only one proposed.

即 1 5𝐀 T，也就是转置乘以一个数。下降依赖坐标；最佳直线不依赖。训练之前，实践者会把每个输入标准化：减去它在训练例子上的平均值，再把剩下的除以它的平均平方的平方根。大网络走得更远，它们带有归一化层，在训练进行时把层与层之间传递的值居中并重新缩放。峡谷是它们有用的一个原因，尽管这不是唯一被提出的原因。

inert ia
惯性

When no change of coordinates is at hand, ravines yield to another remedy, in which each step remembers the step before it: with 𝐡0 = 𝟎 and a number 𝛽 between 0 and 1,

当手头没有坐标变换可用时，峡谷可以向另一种办法低头：每一步都记住前一步。取 𝐡0 = 𝟎 以及一个介于 0 与 1 之间的数 𝛽，

𝐡𝑘 = 𝛽 𝐡𝑘−1 − 𝜂 ∇𝐿(𝚽𝑘−1), 𝚽𝑘 = 𝚽𝑘−1 + 𝐡𝑘 ,

which for 𝛽 = 0 is plain descent. Along the floor of a ravine the gradient points the same way step after step, and the remembered steps add up: if the gradient stayed fixed, the steps would grow toward −𝜂 ∇𝐿 (1 + 𝛽 + 𝛽2 + ⋯) = −𝜂 ∇𝐿/(1 − 𝛽), ten times the plain step when 𝛽 = 0.9. Across the ravine the gradient changes sign at every step, and the remembered steps cancel instead of adding. On the teacher’s loss from 𝑦 = 𝑥, with 𝜂 = 0.035 and 𝛽 = 0.9, the settings come within 0.01 of the best line in 324 steps instead of 3,667. The method, called momentum, was introduced by Boris Polyak in 1964 and is also known as the heavy-ball method, after the picture of a heavy ball rolling down the loss, which keeps its speed where the ground is nearly level. It has many descendants, among them methods that give every parameter a learning rate of its own and adjust it as training runs. Each is a refinement of the boxed update at the start of the chapter, and none changes what the update consumes. The most widely used of them, which Diederik Kingma and Jimmy Ba published in 2014 as Adam, keeps for every parameter a running average of its rates, as momentum does, and one of their squares, and moves the parameter by the first divided by the square root of the second. The division rescales each parameter by itself, which evens out a loss that is steep along some parameters and gentle along others, but it leaves a ravine in which two parameters move the predictions in nearly the same way, as the teacher’s intercept and slope did until the first scores were centered.

当 𝛽 = 0 时这就是普通的下降。沿着峡谷底部，梯度一步步指向同一方向，被记住的步就累加起来：如果梯度保持不变，步长会趋向 −𝜂 ∇𝐿 (1 + 𝛽 + 𝛽2 + ⋯) = −𝜂 ∇𝐿/(1 − 𝛽)，当 𝛽 = 0.9 时是普通步长的十倍。横跨峡谷时，梯度每步都变号，被记住的步便相互抵消而非累加。在老师从 𝑦 = 𝑥 出发的损失上，取 𝜂 = 0.035、𝛽 = 0.9，只需 324 步就进入最佳直线的 0.01 之内，而原来是 3,667 步。这个方法称为动量，由鲍里斯·波利亚克于 1964 年引入，也称重球法，得名于一个重球沿损失滚下的图像——在地面几乎平坦的地方它仍保持速度。它有许多后代，其中一些给每个参数各自的学习率并在训练中加以调整。每一种都是本章开头那个框中更新的改进，而没有一种改变更新所消耗的东西。其中使用最广的，是迪德里克·金玛和吉米·巴于 2014 年以 Adam 之名发表的：它像动量一样为每个参数保留其变化率的滑动平均，还保留这些率平方的滑动平均，并用前者除以后者的平方根来移动参数。这种除法按每个参数自身重新缩放它，从而抹平在某些参数上陡、在另一些参数上缓的损失；但它仍会留下一类峡谷，其中两个参数几乎以相同方式移动预测，正如老师的截距和斜率在第一次分数居中之前那样。

impasse
僵局

Descent stops moving only where the gradient is zero, at the flat points. The leftover sorts them, and the test in one dimension works along every line through a flat point 𝐩: the function 𝑡 ↦ 𝐿(𝐩 + 𝑡𝐮) has derivative zero at 𝑡 = 0, and its second-order term says whether it curves up or down there. If the loss curves up along every line through 𝐩, the

下降只有在梯度为零处才停止移动，也就是在平坦点处。余项对它们加以区分，一维中的检验适用于穿过平坦点 𝐩 的每一条直线：函数 𝑡 ↦ 𝐿(𝐩 + 𝑡𝐮) 在 𝑡 = 0 处导数为零，它的二阶项说明在那里是向上弯还是向下弯。如果损失沿穿过 𝐩 的每条直线都向上弯，

200


<!-- Page 209 -->
![page 209](images/image-236.png)

descent

point is a minimum; if down along every line, a maximum; if up along some and down along others, a pass. Descent moves away from a maximum and comes to rest on one only if a step lands there exactly. For the teacher, the second-order term 1 10 ‖𝐀𝐡‖2 is positive for every 𝐡 ≠ 𝟎, since 𝜎2 is not zero, so the best line is a minimum and the only flat point, and descent with a safe learning rate reaches it from every start.

该点就是极小值；若沿每条直线都向下弯，则是极大值；若有些向上、有些向下，则是鞍点。下降会离开极大值，只有一步恰好落在极大值上才会停在那里。对老师来说，二阶项 1 10 ‖𝐀𝐡‖2 对每个 𝐡 ≠ 𝟎 都是正的，因为 𝜎2 不为零，所以最佳直线是极小值，也是唯一的平坦点，取安全学习率的下降从任何起点都能到达它。

𝑤1 𝑤2

figure 27.5. Descent with 𝜂 = 0.1 on 1 2 (𝑤1𝑤2 − 1)2 . Starts (large dots) end at different points of the hyperbola; from the line 𝑤2 = −𝑤1 descent stops in the pass, and a hair off it, it leaves along the diagonal (dashed). A pass. The two-parameter network, with loss 1 2 (𝑤1𝑤2 − 1)2 , has every kind of flat point but a maxi mum. At a point of the hyperbola 𝑤1𝑤2 = 1 the loss is zero and stays zero along the hyperbola, so the second order test is silent in that direction: the minima form a whole curve, none lower than another. With 𝜂 = 0.1, descent from (1.8, 0.15)T reaches the hyperbola near (1.86, 0.54)T in about ten steps, and from (−1.2, 0.6)T it reaches the other branch, near (−1.26, −0.79)T , so that where descent ends depends on where it began. From (1.5, −1.5)T , on the line 𝑤2 = −𝑤1 , the gradient points along that line toward the origin, and descent slides into the pass and stays there forever, with loss 1 2 . Moved to (1.5, −1.4999)T , the start slides the same way for thirty steps, then idles near the pass, leaves along the diagonal, and comes to rest near (1, 1)T , with loss below 10−4 by step 118. A pass holds descent only when the start is exactly wrong, though it slows any descent that comes near it, and this is one reason that training programs choose the starting values of the parameters at random. Many dimensions. Descent finds the bottom of whatever valley lies downhill of its start, and deeper valleys may lie elsewhere. In a space of 𝑁 parameters, a flat point is a minimum only if the loss curves up along every one of a great many independent directions at once, and a pass needs only one exception. Experiments on large networks report that the flat points descent meets on its way down are mostly passes, which slow it without holding it, and that the minima it reaches tend to perform about equally well. These are observations about practice, not theorems.

图 27.5. 对 1 2 (𝑤1𝑤2 − 1)2 取 𝜂 = 0.1 的下降。起点（大圆点）停在双曲线的不同点上；从直线 𝑤2 = −𝑤1 出发，下降停在鞍点，稍微偏离一点，它就沿对角线（虚线）离开。鞍点。这个双参数网络，损失为 1 2 (𝑤1𝑤2 − 1)2，拥有除极大值外的各种平坦点。在双曲线 𝑤1𝑤2 = 1 上的点处，损失为零并沿双曲线保持为零，所以二阶检验在那个方向上沉默：极小值构成一整条曲线，没有谁比谁更低。取 𝜂 = 0.1，从 (1.8, 0.15)T 出发的下降约十步后在 (1.86, 0.54)T 附近到达双曲线，从 (−1.2, 0.6)T 出发则到达另一支，在 (−1.26, −0.79)T 附近，所以下降停在哪里取决于它从哪里出发。从 (1.5, −1.5)T（在直线 𝑤2 = −𝑤1 上）出发，梯度沿该直线指向原点，下降滑入鞍点并永远停在那里，损失为 1 2。若把起点移到 (1.5, −1.4999)T，它先同样滑行三十步，然后在鞍点附近徘徊，再沿对角线离开，最后停在 (1, 1)T 附近，到第 118 步损失低于 10−4。鞍点只有在起点恰好错得离谱时才会困住下降，尽管它会拖慢任何靠近它的下降；这也是训练程序随机选取参数初始值的原因之一。多个维度。下降会找到其起点下坡方向上的任何山谷的底部，而更深的山谷可能在别处。在 𝑁 个参数的空间中，一个平坦点只有在损失同时沿大量独立方向中的每一个都向上弯时才是极小值，而鞍点只需要一个例外。对大网络的实验报告说，下降途中遇到的平坦点大多是鞍点，它们拖慢它却困不住它，而它到达的极小值往往表现大致相当。这些是关于实践的观察，不是定理。

taste test
尝尝味道

The loss of a network is an average over the training examples,

网络的损失是对训练例子的平均，

𝐿(𝚽) = 1 𝑀 𝛭 ∑ 𝑗=1 𝐿𝑗 (𝚽), 𝐿𝑗 (𝚽) = 1 2 ‖ ̂𝐲𝑗 − 𝐲𝑗 ‖ 2 ,

and since the gradient of a sum is the sum of the gradients, its gradient is the average of the gradients ∇𝐿𝑗 of the individual examples. Computing it exactly means running every example through the network at every step: 60,000 images per step for the digits, and for the largest networks a number of examples in the trillions.

而由于和的梯度等于梯度之和，它的梯度就是各个例子的梯度 ∇𝐿𝑗 的平均值。要精确计算它，意味着每一步都要让每个例子通过网络：对数字来说每步 60,000 幅图像，而对最大的网络则是数以万亿计的例子。

201


<!-- Page 210 -->
![page 210](images/image-237.png)
![page 210](images/image-238.png)
![page 210](images/image-239.png)

chapter 27

So it is estimated instead, from 𝐵 examples chosen at random at each step, a mini batch, with the gradients averaged over those alone, and descent driven by such estimates is called stochastic gradient descent. 2 Robbins and Monro laid its foundations in 1951, and in one variant or another it is how nearly every network in use was trained. Five estimates. For the teacher at 𝑦 = 𝑥, the gradient of student 𝑗’s term is( ̂𝑦𝑗−𝑦𝑗 )(1, 𝑥𝑗 ) T , and the five are ( −1 −5 ) , ( 1 6 ) , ( 0 0 ) , ( −1 −8 ) , ( 1 9 ) ,

于是改为估计它：每一步随机抽取 𝐵 个例子，即一个小批次，只在这些例子上平均梯度；由这种估计驱动的下降称为随机梯度下降。2 罗宾斯和门罗于 1951 年奠定了它的基础，而现今几乎每一个在用网络，都是以这样或那样的变体训练出来的。五个估计。对老师取 𝑦 = 𝑥 时，学生 𝑗 那一项的梯度是( ̂𝑦𝑗−𝑦𝑗 )(1, 𝑥𝑗 ) T，五个分别是 ( −1 −5 ) 、( 1 6 ) 、( 0 0 ) 、( −1 −8 ) 、( 1 9 ) ，

whose average is the true gradient (0, 0.4)T . Each single estimate is far longer than the av erage, and they point in nearly opposite directions. A step against the first one, (−1, −5)T , raises the intercept and the slope together, which is uphill for the loss of the whole class.

它们的平均值就是真正的梯度 (0, 0.4)T。每一个单独的估计都比平均值长得多，而且它们指向几乎相反的方向。逆着第一个估计 (−1, −5)T 迈一步，会同时抬高截距和斜率，而这对全班的损失来说是上坡。

∇𝐿1 ⋯ ∇𝐿𝛭

1 𝛣 ∑ ≈ ∇𝐿

figure 27.6. A mini-batch: 𝛣 of the examples’ gradients, drawn at random and averaged to estimate ∇𝐿. Two facts. The mathematics of chance proves two properties of the estimate. If the 𝐵 examples are drawn independently at random, the estimate is right on average, and its average squared distance from the true gradient is 1/𝐵 times that of the es timate from a single example. For the five students at 𝑦 = 𝑥, a single student’s estimate lies at an av erage squared distance of about 42 from the true gradient, whose own squared length is 0.16. Near a minimum the gradient shrinks, while the scatter of the estimates need not, and for this reason practitioners lower the learning rate as training goes on. Epochs. Training works through the examples in mini-batches, and one full pass through the training set is an epoch. With mini-batches of 100, an epoch of the digit set is 600 steps, and a training run lasts tens of epochs or more. Each step goes downhill on the loss of its own mini-batch, which is a slightly different field from the loss of the one before, so that the ground shifts beneath the setting at every step. Practitioners observe that this noise steers descent away from narrow minima and toward broad ones, where the loss stays low over a wide neighborhood of settings, and that broad minima tend to generalize better, to examples not seen in training. This too is an observation, not a theorem. Descent asks a network for one thing, and asks for it at every step: the rate at which the loss responds to each parameter. For the teacher that is two numbers; for the digit network it is 79,510, and for the largest networks trillions, computed afresh after every step, since the gradient changes whenever the parameters move.

图 27.6. 一个小批次：随机抽取 𝐵 个例子的梯度并取平均，以估计 ∇𝐿。两个事实。概率的数学证明了该估计的两个性质。若 𝐵 个例子是独立随机抽取的，则估计平均而言是正确的，它与真实梯度的平均平方距离是单个例子估计的 1/𝐵。对 𝑦 = 𝑥 处的五名学生，单个学生的估计与真实梯度的平均平方距离约为 42，而真实梯度自身的平方长度为 0.16。在极小值附近梯度会缩小，而估计的离散度未必缩小，因此实践者会随着训练的进行降低学习率。周期。训练以小批次遍历例子，对训练集完整过一遍就是一个周期。小批次为 100 时，数字集的一个周期是 600 步，一次训练要持续几十个周期或更多。每一步都在本批次自身的损失上下坡，而这个场与上一批次的损失略有不同，于是地面在每一步都在设定脚下移动。实践者观察到，这种噪声会把下降从狭窄的极小值引向宽阔的极小值——在后者那里，损失在一大片设定邻域内都保持很低——而宽阔的极小值往往泛化得更好，即对训练中未见过的例子表现更好。这同样是一个观察，不是定理。下降向网络索要一样东西，并且在每一步都索要：损失对每个参数的响应速率。对老师那是两个数；对数字网络是 79,510 个；对最大的网络是数以万亿计，每一步之后重新计算，因为参数一动梯度就变。

2 From the Greek στόχος, a target: to guess is to aim.

2 来自希腊语 στόχος，意为靶子：猜测就是瞄准。

202


<!-- Page 211 -->

28
