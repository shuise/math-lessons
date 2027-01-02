# Being Wrong
出错

A machine learns by changing its parameters until it makes fewer mistakes, and each part of that sentence must become a number before a computer can act upon it. The parameters must be gathered into one point of one space, the mistakes measured by one number, the loss, and each change made a step in a direction that lowers the loss. The derivative of the loss already answers the last of these at any setting, telling which parameters to change, in which direction, and at what rate the loss responds. Before any parameter moves, three things must be settled: what the loss is a function of, what it measures, and against what, for a network can be made right about the examples it is shown and remain wrong about everything else.

机器通过学习来改变其参数，直到犯错更少，而这句话的每一部分都必须先变成一个数，计算机才能据此行动。参数必须被收集为某个空间中的一个点，错误由一个数（即损失）来度量，每一次改变都成为沿降低损失的方向迈出的一步。损失的导数在任何设定下都已经回答了最后这个问题，告诉该改变哪些参数、朝哪个方向，以及损失响应的速率。在任何参数移动之前，必须先确定三件事：损失是谁的函数，它度量什么，以及相对于什么来度量；因为网络完全可能对给它看的样本是对的，而对其他一切都是错的。

control panel
控制面板

𝐖1 78,400

𝐛1 100

𝐖2 1,000

𝐛2 10

𝚽

figure 26.1. The digit network’s parameters as one column 𝚽 of 79,510 entries, each weight matrix and bias vector filling a stretch. The digit layer takes the 784 grey levels of a hand written digit to the responses of a hundred neurons. Followed by an activation function and a second layer of ten neurons, one for each digit, it becomes a net work that can be trained to read handwriting. Its parameters are the entries of its two weight matrices and its two bias vectors, and there are

图 26.1. 数字网络的参数作为一列 𝚽，共 79,510 项，每个权重矩阵和偏置向量各占一段。数字层把手写数字的 784 个灰度值映射为一百个神经元的响应。其后接一个激活函数和第二层十个神经元（每个数字一个），它就成为一个可以训练来读手写体的网络。它的参数是两个权重矩阵和两个偏置向量的各项，共有

100 ⋅ 784 + 100 + 10 ⋅ 100 + 10 = 79,510

of them. Written in some fixed order as one long column 𝚽, they make up the parameter vector, which for this network lies in ℝ 79,510 and in general in ℝ 𝛮,

个。按某种固定顺序写成一长列 𝚽，它们构成参数向量；对这个网络来说它位于 ℝ 79,510 中，一般地位于 ℝ 𝛮 中，

where 𝑁 is the number of parameters. Each point of that space is one complete setting of the network, and to change parameters is to move the point. Networks in wide use have millions of parameters, and the largest trillions.

其中 𝑁 是参数个数。该空间的每个点都是网络的一个完整设定，改变参数就是移动这个点。广泛使用的网络有数百万个参数，最大的则有数万亿个。

189 vi · 385


<!-- Page 198 -->
![page 198](images/image-225.png)

chapter 26

report card
成绩单

Training begins with examples of what the network should do: inputs 𝐱1 , … , 𝐱𝛭, each paired with the output 𝐲𝑗 it should produce. For the digits, 𝐱𝑗 is an image and 𝐲𝑗 is a column of ten numbers, with a 1 in the position of the correct digit and 0 everywhere else. At the setting 𝚽 the network turns 𝐱𝑗 into a prediction ̂𝐲𝑗 , and the miss on example 𝑗 is the vector ̂𝐲𝑗 − 𝐲𝑗 , guess minus target. The loss is half the average of the squared lengths of the misses:

训练从网络应该做什么的例子开始：输入 𝐱1 , … , 𝐱𝛭，每一个都配上它应当产生的输出 𝐲𝑗。对于数字，𝐱𝑗 是一幅图像，𝐲𝑗 是十个数的列，在正确数字的位置上是 1，其余位置都是 0。在设定 𝚽 处，网络把 𝐱𝑗 变成预测 ̂𝐲𝑗，而样本 𝑗 上的失误就是向量 ̂𝐲𝑗 − 𝐲𝑗，即猜测减目标。损失是各失误的平方长度平均值的一半：

𝐿(𝚽) = 1 𝑀 𝛭 ∑ 𝑗=1 1 2 ‖ ̂𝐲𝑗 − 𝐲𝑗 ‖ 2

Squared length is not the best loss for choosing among a list of answers, though it serves here. The teacher’s line was first measured by the sum of the squares of target minus guess, without the half and without the average, and the differences change nothing that matters, since a number and its negative have the same square, and a loss multiplied by a positive constant changes its values without moving the place where they are smallest. The best line for the teacher is still 𝑦 = 1.4 + 0.8𝑥, where the loss in the new form is 0.36 instead of 3.6. The half is there because the derivative of 1 2 𝑢 2 is 𝑢, with no stray factor of 2 to carry through later formulas, and the average makes losses on collections of different sizes comparable.

平方长度并不是从一列答案中做选择的最佳损失，尽管在这里它够用。老师的直线最初是用“目标减猜测”的平方和来度量的，既没有那一半，也没有取平均；这些差别无关紧要，因为一个数与其相反数平方相同，而损失乘以正常数只改变其数值，并不改变最小值所在的位置。老师的最佳直线仍然是 𝑦 = 1.4 + 0.8𝑥，在新形式下损失是 0.36 而不是 3.6。取那一半是因为 1 2 𝑢 2 的导数是 𝑢，后续公式里就不必带着一个多余的因子 2；取平均则使不同规模样本集上的损失可以比较。

𝐿 𝐿(𝚽) 𝐱1 , … , 𝐱𝛭

𝐲1 , … , 𝐲𝛭

𝚽

figure 26.2. The loss as a machine. The examples, input above target, are fixed; only the parameters 𝚽 vary, and one number comes out. What is fixed and what varies. Once collected, the examples do not change: the inputs 𝐱𝑗 and the targets 𝐲𝑗 are constants, and the loss depends on the setting 𝚽 alone. Thus 𝐿 is a scalar field on ℝ 𝛮, as the teacher’s loss was a scalar field on the plane of settings, and ev erything known about scalar fields holds for it, level sets, gradient and flat points alike. What is new is the scale, the domain having tens of thousands of dimensions, or trillions, and 𝐿 being a long composi tion, of the kind the chain rule was made for: for each example the input passes through every layer of the network, meeting the parameters of each, the miss is taken, its squared length halved, and the results averaged.

图 26.2. 作为一台机器的损失。例子（输入在上、目标在下）是固定的；只有参数 𝚽 变化，然后输出一个数。什么固定、什么变化。例子一旦收集就不再改变：输入 𝐱𝑗 和目标 𝐲𝑗 是常数，损失只依赖于设定 𝚽。因此 𝐿 是 ℝ 𝛮 上的标量场，正如老师的损失是设定平面上的标量场，凡关于标量场已知的一切都适用于它——等值集、梯度和平坦点莫不如此。新的是尺度：定义域有数万个维度，甚至数万亿，而 𝐿 是一个很长的复合，正是链式法则为之而生的那种：对每个例子，输入穿过网络的每一层，遇到各层的参数，取失误，将其平方长度减半，再对结果取平均。

improv ise
即兴发挥

The best setting for a line was written down outright, but a network admits no such formula, and for two separate reasons. The first is the activation function, since the predic tions of a model with a single ReLU form no subspace, and so there is no perpendicular

直线的最佳设定可以直接写出来，但网络不容许这样的公式，原因有两个。第一个是激活函数，因为带单个 ReLU 的模型的预测不构成子空间，因此没有可作的垂线，

190


<!-- Page 199 -->
![page 199](images/image-226.png)

be ing wrong

to drop and there are no normal equations to solve.

也没有可解的正规方程。

𝑤1 𝑤2

figure 26.3. The loss 1 2 (𝑤1𝑤2 − 1)2 , smallest on the whole hyperbola 𝑤1𝑤2 = 1, with a pass at the origin. The second is depth, which stands in the way even without activation functions. The smallest network with two layers and no activation function at all has one input, one hidden neuron and one output, and with no biases it computes ̂𝑦 = 𝑤2 (𝑤1 𝑥) = 𝑤1𝑤2 𝑥. Trained on the single example 𝑥 = 1, 𝑦 = 1, it has the loss

图 26.3. 损失 1 2 (𝑤1𝑤2 − 1)2，在整个双曲线 𝑤1𝑤2 = 1 上最小，原点处是一个鞍点。第二个原因是深度，即使没有激活函数它也会挡路。最小的两层且完全没有激活函数的网络，有一个输入、一个隐藏神经元和一个输出；不带偏置时它计算 ̂𝑦 = 𝑤2 (𝑤1 𝑥) = 𝑤1𝑤2 𝑥。用唯一的例子 𝑥 = 1、𝑦 = 1 训练时，它的损失为

𝐿(𝑤1 , 𝑤2 ) = 1 2 (𝑤1𝑤2 − 1)2 ,

which depends on the two parameters only through their product, so that its level sets are made of the curves 𝑤1𝑤2 = 𝑐, the hyperbolas of the field 𝑥𝑦, and it vanishes, as small as it can be, along the whole hyperbola 𝑤1𝑤2 = 1. There is no single best setting but a curve of them, since doubling 𝑤1 and halving 𝑤2 changes nothing the network computes. At the origin the gradient,

它只通过两个参数的乘积依赖于它们，因此它的等值集由曲线 𝑤1𝑤2 = 𝑐 构成，即场 𝑥𝑦 的双曲线；它沿着整条双曲线 𝑤1𝑤2 = 1 取零，达到最小可能值。不存在唯一的最佳设定，而是一整条曲线，因为把 𝑤1 加倍、𝑤2 减半不会改变网络的计算。在原点处，梯度

∇𝐿(𝑤1 , 𝑤2 ) = (𝑤1𝑤2 − 1) ( 𝑤2 𝑤1 ) ,

is zero, and the origin is a pass, the loss falling from 1 2 toward the hyperbola along the line 𝑤2 = 𝑤1 and rising along 𝑤2 = −𝑤1 . Larger networks have the same freedom on a larger scale. Where no activation function stands between two layers, the pair of weight matrices 𝐖1 , 𝐖2 and the pair 𝐐𝐖1 , 𝐖2𝐐 −1 compute the same product for any invertible matrix 𝐐, since (𝐖2𝐐 −1)(𝐐𝐖1 ) = 𝐖2𝐖1 , while with a ReLU between them the freedom shrinks to reordering the neurons and rescaling them by positive numbers. Best settings come in whole families, flat points appear that are not minima, and the loss of a network is no single bowl with a single bottom.

为零，原点是一个鞍点：损失沿直线 𝑤2 = 𝑤1 从 1 2 向双曲线下降，而沿 𝑤2 = −𝑤1 上升。更大的网络在更大尺度上有同样的自由度。在两层之间没有激活函数的地方，成对的权重矩阵 𝐖1、𝐖2 与 𝐐𝐖1、𝐖2𝐐 −1 对任意可逆矩阵 𝐐 都计算相同的乘积，因为 (𝐖2𝐐 −1)(𝐐𝐖1 ) = 𝐖2𝐖1；而若两层之间有 ReLU，自由度就缩小为重新排列神经元并用正数重新缩放它们。最佳设定成整个族出现，会出现并非极小值的平坦点，网络的损失也不是只有一个底的单个碗。

teacher’s pet
老师的宠儿

Five parameters for five students. The teacher’s five students scored (5, 6), (6, 5), (7, 7), (8, 9), and (9, 8), first quiz and then second. Suppose the teacher has a model with more parameters, the polynomial

五个参数对应五名学生。老师的五名学生得分是 (5, 6)、(6, 5)、(7, 7)、(8, 9) 和 (9, 8)，先第一次测验后第二次。假设老师有一个参数更多的模型，即多项式

𝑦 = 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 + 𝑐3 𝑥 3 + 𝑐4 𝑥 4 .

Its predictions depend linearly on the five parameters, as the line’s did on two, so the teacher’s problem is again the system 𝐀𝐜 = 𝐲, now with a 5 × 5 matrix whose columns hold the five first scores raised to the powers 0 through 4. This time there are as many parameters as equations, and the matrix has an inverse, so that the system has an exact

它的预测对五个参数线性依赖，正如直线对两个参数那样，所以老师的问题又是方程组 𝐀𝐜 = 𝐲，现在是一个 5 × 5 矩阵，其各列存放五个第一次分数的 0 到 4 次幂。这一次参数与方程一样多，而且矩阵可逆，因此该方程组有精确的

191


<!-- Page 200 -->
![page 200](images/image-227.png)
![page 200](images/image-228.png)

chapter 26

4 6 8 10 0 5 10

quiz 1

figure 26.4. The five students, the line 𝑦 = 1.4 + 0.8𝑥, and the cubic through all five, which predicts 13 for a first score of 4 and 1 for a first score of 10.

图 26.4. 五名学生、直线 𝑦 = 1.4 + 0.8𝑥，以及穿过全部五点的三次曲线：对第一次分数 4 它预测 13，对第一次分数 10 预测 1。

solution, a polynomial passing through all five students with loss zero. Written in terms of 𝑡 = 𝑥 − 7, the amount by which a first score exceeds the class average, it is

解，即一条穿过全部五名学生、损失为零的多项式。用 𝑡 = 𝑥 − 7（第一次分数超出班级平均值的量）来写，它是

𝑦 = 7 + 5 2 𝑡 − 1 2 𝑡 3 ,

a cubic, its fifth parameter having come out zero. What it predicts. By the measure of the loss the cubic is perfect, and the line, which misses four of the five, is worse. The two part ways on students who were not among the five. For a first score of 4, three below the average, the cubic predicts 7 − 7.5 + 13.5 = 13, three more than a quiz out of ten allows, while the line predicts 4.6. For a first score of 10 the cubic predicts 1 and the line 9.4, and between the students the cubic swings as well. It has spent its parameters on reproducing the five examples exactly, including whatever in them was an accident of who happened to be in the class, and what it has learned cannot be transported to a sixth student. This is called overfitting, and memorizing is the plain word for it.

一个三次式，它的第五个参数恰好为零。它预测什么。以损失来衡量，这个三次式是完美的，而漏掉五人中四人的直线更差。两者在不属于这五人的学生身上分道扬镳。对第一次分数 4（低于平均值三分），三次式预测 7 − 7.5 + 13.5 = 13，比十分制的测验所允许的多了三分，而直线预测 4.6。对第一次分数 10，三次式预测 1，直线预测 9.4；在学生之间三次式同样大幅摆动。它把参数都花在了精确复现这五个例子上，包括其中任何纯属“恰好是这个班上的这些人”的偶然因素，而它学到的东西无法迁移到第六名学生身上。这称为过拟合，而“死记硬背”就是它的通俗说法。

pop qu iz
突击测验

5 6 7 8 9 1 2 3 4 5 first score

figure 26.5. Cross-validation. Each round fits the four grey students and predicts the other. The loss that made the cubic perfect was com puted on the same examples that set its pa rameters, and on those examples a model with enough parameters can always be right, whereas the real test of a model lies in examples it has not encountered. The teacher had one such exam ple in waiting, a sixth student who had taken only the first quiz, and once she takes the sec ond, the line and the cubic can be judged on a score that neither was fitted to.

图 26.5. 交叉验证。每一轮用四位灰色学生拟合，预测另一位。那个使三次式完美的损失，是在设定其参数的同一批例子上算出来的；在这些例子上，一个有足够参数的模型总能正确，而对模型的真正检验在于它没有遇到过的例子。老师预备了这样一个例子：一名只参加过第一次测验的第六名学生；等她参加第二次测验后，直线和三次式就可以在一个两者都未曾拟合过的分数上接受评判。

192


<!-- Page 201 -->
![page 201](images/image-229.png)
![page 201](images/image-230.png)

be ing wrong

Holding out one at a time. The teacher need not wait, for one student can be set aside, a model fitted to the other four, and the one set aside predicted, each of the five in turn, with half the squared misses averaged at the end. Every prediction is then made about a student the model never saw. The procedure is called cross-validation, and for three models with one, two and three parameters it gives

逐一留出。老师不必等待，因为可以把一名学生搁置一边，用其余四人拟合模型，再预测被搁置的那一个；五人中依次各来一次，最后把平方失误的一半取平均。于是每次预测都是针对模型从未见过的一名学生。这个步骤称为交叉验证；对于分别有一、二、三个参数的三个模型，它给出

model parameters training loss held-out loss flat line 𝑦 = 𝑐0 1 1.00 1.56 line 𝑦 = 𝑐0 + 𝑐1 𝑥 2 0.36 1.04 parabola 𝑦 = 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 3 0.36 6.24

模型 参数个数 训练损失 留出损失 平线 𝑦 = 𝑐0 1 1.00 1.56 直线 𝑦 = 𝑐0 + 𝑐1 𝑥 2 0.36 1.04 抛物线 𝑦 = 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 3 0.36 6.24

5 10

5 7 9 5 10

5 7 9

figure 26.6. Two rounds of cross-validation. Fitted to four students (grey), the parabola misses the one set aside (dashed) far worse than the line: it predicts 0.75 for a 6 and 13.25 for an 8. The training loss can never rise as parame ters are added, since a model with more param eters can always set the extra ones to zero, but the held-out loss falls from one parameter to two and then leaps. Fitted to all five students, the best parabola is the line itself, its third pa rameter coming out zero, and so the two share a training loss. Fitted to four, the parabola bends to follow them and misses the students at the two ends badly, predicting 0.75 for the first stu dent, who scored 6, and 13.25 for the last, who scored 8, so that by this test the line is the best of the three. The test cannot catch the cubic, whose held-out loss, with one student held out at a time, is exactly 0, the best of all, by an accident of these particular numbers: four points fix a cubic, and the five students happen to lie on one, so that the cubic, fitted with its four parameters to any four of them, passes through the fifth as well. Every student held out lies within the range of the class, and so the test never asks about first scores beyond it, where students with first scores of 4 or 10 would expose the cubic. The sixth student is one of them, with a first score of 4, lower than anyone in the class, and when she takes the second quiz she scores 5, which the line misses by 0.4 and the cubic by 8. Practice makes this systematic, splitting the available examples in two: a training set, on which the loss is computed and the parameters set, and atest set, put aside and used only to measure how well the trained model does. Choosing among models by their success on held-out examples, as the teacher just did, makes those examples part of the fitting, and so the choosing is done on a third set carved from the training examples, a validation set, while the test set is kept back until every choice has been made. The standard collection of handwritten digits, assembled in the 1990s, holds 60,000 training images and 10,000 test images. The number that matters is the loss, or the rate of mistakes, on the test set,

图 26.6. 两轮交叉验证。用四名学生拟合（灰色）时，抛物线对留出的那一个（虚线）的误差远大于直线：它对 6 预测 0.75，对 8 预测 13.25。随着参数增加，训练损失绝不会上升，因为参数更多的模型总可以把多出的参数置零；但留出损失从一参数到二参数下降，然后猛增。对全部五名学生拟合时，最佳抛物线就是直线本身，它的第三个参数恰好为零，因此两者共享训练损失。只用四人拟合时，抛物线弯折着去跟随他们，把两端的学生错得很厉害：对得 6 的第一名学生预测 0.75，对得 8 的最后一名预测 13.25，因此按这个检验，直线是三者中最好的。这个检验抓不住三次式：逐一留出一名学生时，它的留出损失恰为 0，是全部中最好的，这是这些特定数字的一个巧合：四个点确定一条三次曲线，而五名学生恰好落在同一条三次曲线上，所以用其中任意四人拟合（四个参数）的三次式也会穿过第五人。每个被留出的学生都在班级范围之内，因此检验从不询问范围之外的第一次分数，而第一次分数为 4 或 10 的学生正会暴露三次式的问题。第六名学生就是这样一人，第一次分数为 4，低于班上任何人；她第二次测验得 5 分，直线误差为 0.4，三次式误差为 8。把这种做法系统化，就是把可用例子一分为二：一个训练集，用来计算损失并设定参数；一个测试集，搁置一旁，只用来衡量训练好的模型表现如何。就像老师刚才所做的那样，按模型在留出例子上的成功来挑选模型，会使那些例子成为拟合的一部分，于是挑选工作要在从训练例子中再切出的第三组上进行，即验证集；而测试集一直保留到所有选择都做完之后才启用。20 世纪 90 年代汇编的标准手写数字集，含 60,000 张训练图像和 10,000 张测试图像。真正重要的数，是测试集上的损失，或者说错误率，

193


<!-- Page 202 -->

chapter 26

and the training loss, the number that can be computed and driven down, only stands in for it. When the training loss keeps falling while the validation loss rises, the model has begun to memorize. The cubic had as many parameters as there were examples, enough to fit them exactly. Networks in use often have more parameters than training examples, enough in principle to memorize the whole training set, and yet trained networks commonly do well on their test sets. Why the settings found by training generalize as well as they do is not fully understood, and of the questions this book leaves open it is the most significant.

而训练损失这个可以计算并压低的数，只不过是它的替身。当训练损失持续下降而验证损失上升时，模型就开始死记硬背了。三次式的参数数目与例子数目一样多，足以精确拟合它们。实际使用的网络往往参数多于训练例子，原则上足以记住整个训练集，然而训练出来的网络通常在测试集上表现良好。为什么训练找到的设定能如此好地泛化，人们尚未完全理解；在本书留下的未解问题中，这是最重要的一个。

194


<!-- Page 203 -->
![page 203](images/image-231.png)

27
