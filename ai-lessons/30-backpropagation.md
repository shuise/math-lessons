# Backpropagation
反向传播

C hanging a parameter a little and watching the loss is the most direct way to learn how the loss responds to that parameter, and it needs no mathematics beyond division: the network is run on the examples and the loss recorded, one parameter is nudged by a small 𝜀, the network is run again, and the change in the loss is divided by 𝜀. That yields one entry of the gradient, approximately, at the cost of one more pass of the examples through the network, and the whole gradient takes one pass per parameter, plus the first. For the digit network that is 79,511 passes for a single step of descent, and training wants thousands of steps; for the largest networks it is trillions of passes per step, thousands of times over. The approximation brings a second difficulty: the quotient is the rate plus 𝑂(𝜀), so that with too large an 𝜀 the leftover of the expansion spoils it, and with too small an 𝜀 the rounding of the computer’s arithmetic, divided by 𝜀, does.1 When Minsky and Papert doubted, in 1969, that networks with several layers would repay the effort of training them, hardly anyone working on networks had a better way to compute this gradient, and the doubt was reasonable. There is a better way, and the clue to it is the chain rule: every entry of the gradient can be computed exactly, with no 𝜀anywhere, at a cost that does not grow with the number of parameters beyond the cost of running the network itself. It is called backpropagation, and descent takes its gradients from it.

把某个参数稍微改动一点，观察损失如何变化，是了解损失对该参数如何响应的最直接方法，而且它所需的数学知识不过除法而已：在样本上运行网络并记录损失，把其中一个参数推动一个很小的 𝜀，再次运行网络，把损失的变化除以 𝜀。这样便近似得到梯度的某一项，代价是把样本再通过网络一遍；整个梯度则需要每个参数各一遍，再加上最初那一遍。对数字网络来说，单是下降的一步就要 79,511 遍，而训练需要成千上万步；对最大的网络而言，每一步需要数万亿遍，而且还要重复上千次。这种近似还带来第二个困难：商是变化率加上 𝑂(𝜀)，所以当 𝜀 太大时，展开式的余项会破坏它，而当 𝜀 太小时，计算机算术的舍入误差除以 𝜀 后也会破坏它。1 1969 年，当 Minsky 和 Papert 怀疑具有若干层的网络是否值得投入训练之力时，几乎没有任何从事网络研究的人有更好的方法来计算这个梯度，这种怀疑是合理的。有更好的方法，而它的线索就是链式法则：梯度的每一项都能精确计算，处处都不出现 𝜀，其代价除了运行网络本身之外，并不随参数数目增长。它叫作反向传播，而下降法正是从中取得它的梯度。

s ingle f ile
单列

A neuron with one input computes the pre-activation 𝑧 = 𝑤𝑥 + 𝑏, whose three partial derivatives are as simple as partial derivatives can be:

只有一个输入的神经元计算预激活 𝑧 = 𝑤𝑥 + 𝑏，它的三个偏导数简单得不能再简单：

𝜕𝑧 𝜕𝑤 = 𝑥, 𝜕𝑧 𝜕𝑥 = 𝑤, 𝜕𝑧 𝜕𝑏 = 1.

1Nudging the parameter both ways and dividing the difference of the two losses by 2𝜀 gives the rate plus 𝛰(𝜀2 ), since the terms in 𝜀 2 of the two expansions cancel. Programs that check a computed gradient use this quotient.

1把参数向两个方向各推动一次，并将两个损失之差除以 2𝜀，得到的是变化率加上 𝛰(𝜀2 )，因为两次展开中含 𝜀 2 的项相互抵消。检验某个计算所得梯度的程序正是使用这个商。

203 viii · 173

<!-- Page 212 -->
![page 212](images/image-240.png)

chapter 28

The rate for the weight is the input it multiplies, the rate for the input is the weight that multiplies it, and the rate for the bias is 1, since the bias is added as it stands. The activation 𝑎 = 𝜍(𝑧) that follows has the rate 𝜕𝑎/𝜕𝑧 = 𝜍′ (𝑧), the slope of the activation function at the pre-activation received, and for ReLU that slope is 1 on the rising side and 0 on the flat side. With the rate of the loss at the end, these are all the rates of single stages that the gradient of a network requires, and the rest is the chain rule. The one-ReLU model is four such stages in single file,

权重的变化率是它所乘的输入，输入的变化率是乘它的权重，而偏置的变化率是 1，因为偏置是按原样加上去的。随后的激活 𝑎 = 𝜍(𝑧) 的变化率为 𝜕𝑎/𝜕𝑧 = 𝜍′ (𝑧)，即激活函数在所接收的预激活处的斜率；对 ReLU 而言，这个斜率在上升的一侧是 1，在平坦的一侧是 0。再加上末端损失的变化率，这些就是网络梯度所需的各个单一阶段的变化率，其余的便是链式法则。单 ReLU 模型就是这样的四个阶段排成单列，

𝑧1 = 𝑤1 𝑥 + 𝑏1 , 𝑎1 = ReLU(𝑧1 ), ̂𝑦 = 𝑤2 𝑎1 + 𝑏2 , 𝐿 = 1 2 ( ̂𝑦 − 𝑦)2 ,

the output ̂𝑦 being the pre-activation of the second neuron, which has no activation function, and 𝐿 the loss of a single example, half its squared miss. The weight 𝑤1 reaches the loss through 𝑧1 , then 𝑎1 , then ̂𝑦, and the chain rule in one variable, applied three times, multiplies the rates of the stages it passes:

输出 ̂𝑦 是第二个神经元的预激活，它没有激活函数；而 𝐿 是单个样本的损失，即其误差平方的一半。权重 𝑤1 依次经过 𝑧1 、𝑎1 、̂𝑦 到达损失，而一元链式法则应用三次，把它所经过的各阶段的变化率相乘：

𝜕𝐿 𝜕𝑤1 = 𝜕𝐿 𝜕 ̂𝑦 𝜕 ̂𝑦 𝜕𝑎1 𝜕𝑎1 𝜕𝑧1 𝜕𝑧1 𝜕𝑤1 = ( ̂𝑦 − 𝑦) ⋅ 𝑤2 ⋅ ReLU′ (𝑧1 ) ⋅ 𝑥.

Leibniz’s notation makes the rule look like simple cancellation, each variable below a bar canceling the same variable above the next bar, and the look does not mislead: the variables that cancel are the stages passed through, in order, and what survives is the loss above and the weight below. The partial sign records what stands still, for 𝜕𝐿/𝜕 ̂𝑦 is the rate of the loss as a function of ̂𝑦 alone, as though the model began at ̂𝑦. The other three parameters reach the loss along chains of their own, and the four rates are 𝜕𝐿 𝜕𝑤2 = ( ̂𝑦 − 𝑦) ⋅ 𝑎1 , 𝜕𝐿 𝜕𝑏2 = ( ̂𝑦 − 𝑦) ⋅ 1,

Leibniz 的记号使这条法则看起来像是简单的约分：每个在横线下面的变量与下一条横线上面的同一个变量相消，而这种外观并不误导人：相消的变量正是依次经过的各个阶段，留下的是上面的损失和下面的权重。偏导符号记录了什么是保持不变的，因为 𝜕𝐿/𝜕 ̂𝑦 是把损失仅仅看作 ̂𝑦 的函数时的变化率，仿佛模型从 ̂𝑦 开始。其余三个参数沿着各自的链到达损失，四个变化率是 𝜕𝐿 𝜕𝑤2 = ( ̂𝑦 − 𝑦) ⋅ 𝑎1 , 𝜕𝐿 𝜕𝑏2 = ( ̂𝑦 − 𝑦) ⋅ 1,

𝜕𝐿 𝜕𝑤1 = ( ̂𝑦 − 𝑦) 𝑤2 ReLU′ (𝑧1 ) ⋅ 𝑥, 𝜕𝐿 𝜕𝑏1 = ( ̂𝑦 − 𝑦) 𝑤2 ReLU′ (𝑧1 ) ⋅ 1.

The last factor of each is one of the three rates of 𝑧 = 𝑤𝑥 + 𝑏, and everything before it is shared with the parameter beside it. The two parameters of the output neuron share 𝜕𝐿/𝜕 ̂𝑦 = ̂𝑦 − 𝑦, the rate for its pre-activation, and the two of the first neuron share the rate for theirs, 𝜕𝐿 𝜕𝑧1 = 𝜕𝐿 𝜕 ̂𝑦 𝜕 ̂𝑦 𝜕𝑎1 𝜕𝑎1 𝜕𝑧1 = ( ̂𝑦 − 𝑦) 𝑤2 ReLU′ (𝑧1 ).

每一项中最后一个因子都是 𝑧 = 𝑤𝑥 + 𝑏 的三个变化率之一，而它之前的一切都与旁边的参数共享。输出神经元的两个参数共享 𝜕𝐿/𝜕 ̂𝑦 = ̂𝑦 − 𝑦，即其预激活的变化率；第一个神经元的两个参数则共享它们预激活的变化率，𝜕𝐿 𝜕𝑧1 = 𝜕𝐿 𝜕 ̂𝑦 𝜕 ̂𝑦 𝜕𝑎1 𝜕𝑎1 𝜕𝑧1 = ( ̂𝑦 − 𝑦) 𝑤2 ReLU′ (𝑧1 )。

The rate for a neuron’s pre-activation is its sensitivity. Here the two are \[𝐬2 \] = ̂𝑦 − 𝑦 and \[𝐬1 \] = \[𝐬2 \] 𝑤2 ReLU′ (𝑧1 ), the second made from the first, so that, taken from the loss end, each sensitivity after the first costs one multiplication by a weight and one by a slope, each parameter’s rate costs one more, by its input or by 1, and nothing is computed twice.

一个神经元预激活的变化率就是它的灵敏度。这里两者分别是 \[𝐬2 \] = ̂𝑦 − 𝑦 和 \[𝐬1 \] = \[𝐬2 \] 𝑤2 ReLU′ (𝑧1 )，后者由前者构成，于是从损失这一端看，第一个之后的每个灵敏度都要付出一次乘以权重和一次乘以斜率的代价，每个参数的变化率还要再多一次，乘以它的输入或乘以 1，而且没有任何东西被计算两次。

204

<!-- Page 213 -->

backpropagat ion

5 6 7 8 9 0 0 0 0 0 0 6 0 0 0 0 0 6 1 0 0 0 0 6 1 0 0 0 0 1 6 0 0 0 0 6 1 0 0 0 0 0 6 0 0 0 0 0 6 1 0 0 0 0 6 1 0 0 0 0 1 6 0 0 0 0 6 0 0 0 0 0 0 6 0 0 0 0 0 6 1 0 0 0 0 6 1 0 0 0 0 1 6 0 0 0 0 6 0 0 0 0 0 0 6 0 0 0 0 0 6 1 0 0 0 0 6 1 0 0 0 0 1 6 0 0 0 0 3 6 0 0 0 0 0 6 0 0 0 0 0 6 1 0 0 0 0 6 1 0 0 0 0 1 6 0 0 0 0 6 𝑥 \[𝐬2 \] ReLU′ (𝑧1 ) \[𝐬1 \]

⋅ 2 ⋅ =

figure 28.1. The five students by first score. \[𝐬2 \], times 𝑤2 = 2 and the slope of ReLU, gives \[𝐬1 \]; the second student’s miss meets a slope of 0 and goes no farther. Five students. Chapter 25 found the gradient of this model at the setting 𝑤1 = 1, 𝑏1 = −6.5, 𝑤2 = 2, 𝑏2 = 6 by writing out its whole derivative. There the five first scores 5, 6, 7, 8, 9 give the predictions 6, 6, 7, 9, 11 against the second scores 6, 5, 7, 9, 8, and the output sen sitivities \[𝐬2 \] = ̂𝑦 − 𝑦 are the misses 0, 1, 0, 0, 3. The first two students have pre-activations −1.5 and −0.5, on the flat side of ReLU, so for them ReLU′ (𝑧1 ) = 0, and \[𝐬1 \] = 2 \[𝐬2 \] ReLU′ (𝑧1 ) is 0, 0, 0, 0, 6: the second stu dent’s miss of 1 reaches 𝑏2 and dies at the first step back. Each rate is a sensitivity times 𝑥, 1, 𝑎1 or 1, added over the students and divided by five for the average, and in the order 𝑤1 , 𝑏1 , 𝑤2 , 𝑏2 ,

图 28.1. 五名学生按第一次成绩排列。\[𝐬2 \] 乘以 𝑤2 = 2 和 ReLU 的斜率，得到 \[𝐬1 \]；第二名学生的误差遇到斜率 0，便不再向前传递。五名学生。第 25 章通过写出整个导数，求出了该模型在 𝑤1 = 1, 𝑏1 = −6.5, 𝑤2 = 2, 𝑏2 = 6 这一设定下的梯度。在那里，五次第一次成绩 5, 6, 7, 8, 9 给出预测 6, 6, 7, 9, 11，对照第二次成绩 6, 5, 7, 9, 8，输出的灵敏度 \[𝐬2 \] = ̂𝑦 − 𝑦 便是误差 0, 1, 0, 0, 3。前两名学生的预激活为 −1.5 和 −0.5，处于 ReLU 的平坦一侧，所以对他们 ReLU′ (𝑧1 ) = 0，而 \[𝐬1 \] = 2 \[𝐬2 \] ReLU′ (𝑧1 ) 为 0, 0, 0, 0, 6：第二名学生的误差 1 到达 𝑏2 后，在回溯的第一步就消失了。每个变化率都是灵敏度乘以 𝑥、1、𝑎1 或 1，在所有学生上相加再除以五取平均，按 𝑤1 , 𝑏1 , 𝑤2 , 𝑏2 的顺序，

∇𝐿 = 1 5 ( 6 ⋅ 9 6 3 ⋅ 2.5 1 + 3 ) = ( 10.8 1.2 1.5 0.8 ) .

The gradient found there was (108, 12, 15, 8)T , for the loss ‖𝐲 − ̂𝐲‖2 , which has no half and adds where this one averages: the two conventions differ by a factor of 2 × 5. That derivative held twenty rates, one for each student and parameter, where the sensitivities needed two numbers a student.

那里求得的梯度是 (108, 12, 15, 8)T ，针对的是损失 ‖𝐲 − ̂𝐲‖2 ，它没有二分之一因子，并且在取平均的地方改为求和：两种约定相差一个 2 × 5 的因子。那个导数包含二十个变化率，每名学生每个参数各一个，而灵敏度每名学生只需要两个数。

along & across
纵向与横向

A network passes an input 𝐱 = 𝐚0 through 𝐾 layers,

网络把输入 𝐱 = 𝐚0 穿过 𝐾 层，

𝐳ℓ = 𝐖ℓ 𝐚ℓ−1 + 𝐛ℓ , 𝐚ℓ = 𝜍(𝐳ℓ ) (ℓ = 1, … , 𝐾 − 1),

and the output ̂𝐲 = 𝐳𝛫 = 𝐖𝛫𝐚𝛫−1 + 𝐛𝛫 carries no activation function. For one example with target 𝐲, the loss is 𝐿 = 1 2 ‖ ̂𝐲−𝐲‖2 ; the loss of a network averages this over the examples, so its gradient is the average of the gradients for single examples, and it is enough to handle one. Every stage of the single file has widened, and its rates have widened with it into matrices of partial derivatives, \[𝜕𝐹/𝜕𝐱\] with a row for each entry of 𝐹 and a column for each entry of 𝐱. For an affine stage 𝐳 = 𝐖𝐚 + 𝐛 the three rates of 𝑧 = 𝑤𝑥 + 𝑏 become \[ 𝜕𝐳 𝜕𝐚 \] = 𝐖, \[ 𝜕𝐳 𝜕𝐛 \] = 𝐈, 𝜕𝑧𝑖 𝜕𝑊𝑖𝑘 = 𝑎𝑘 ,

输出 ̂𝐲 = 𝐳𝛫 = 𝐖𝛫𝐚𝛫−1 + 𝐛𝛫 不携带激活函数。对带目标 𝐲 的一个样本，损失为 𝐿 = 1 2 ‖ ̂𝐲−𝐲‖2 ；网络的损失在所有样本上对此取平均，所以其梯度是单样本梯度的平均，只需处理一个样本就够了。单列中的每一阶段都变宽了，其变化率也随之变宽为偏导数矩阵，\[𝜕𝐹/𝜕𝐱\] 对 𝐹 的每一项有一行，对 𝐱 的每一项有一列。对于仿射阶段 𝐳 = 𝐖𝐚 + 𝐛，𝑧 = 𝑤𝑥 + 𝑏 的三个变化率变为 \[ 𝜕𝐳 𝜕𝐚 \] = 𝐖, \[ 𝜕𝐳 𝜕𝐛 \] = 𝐈, 𝜕𝑧𝑖 𝜕𝑊𝑖𝑘 = 𝑎𝑘 ,

the last because the weight 𝑊𝑖𝑘 in row 𝑖 and column 𝑘 multiplies entry 𝑘 of the input and enters pre-activation 𝑖 alone. For the activation function, applied entry by entry, the rate is the diagonal matrix of its slopes at the pre-activations the example produced,

最后一个之所以如此，是因为第 𝑖 行第 𝑘 列的权重 𝑊𝑖𝑘 乘以输入的第 𝑘 项，并且只进入预激活 𝑖。对于逐项施加的激活函数，其变化率是由该样本所产生的各预激活处斜率构成的对角矩阵，

𝐃ℓ = \[ 𝜕𝐚ℓ 𝜕𝐳ℓ \] = diag(𝜍′ (𝐳ℓ )).

205

<!-- Page 214 -->
![page 214](images/image-241.png)
![page 214](images/image-242.png)

chapter 28

The rate that the parameters of layer ℓ share, as the two of the first neuron shared 𝜕𝐿/𝜕𝑧1 , is \[𝜕𝐿/𝜕𝐳ℓ \], the derivative of the loss as a function of the pre-activations 𝐳ℓ alone, as though the network began at layer ℓ, with the parameters of the later layers fixed: a row, with one entry for each neuron of the layer. The pre-activations of layer ℓ reach the loss only through those of layer ℓ + 1, by way of the activation function and then the affine stage, so the chain rule, which for derivatives that are matrices is a product, gives

第 ℓ 层的各参数所共享的变化率——正如第一个神经元的两个参数共享 𝜕𝐿/𝜕𝑧1 ——是 \[𝜕𝐿/𝜕𝐳ℓ \]，即把损失仅仅看作预激活 𝐳ℓ 的函数时的导数，仿佛网络从层 ℓ 开始，而后各层的参数固定不变：这是一个行，该层每个神经元对应一项。层 ℓ 的预激活只通过层 ℓ + 1 的预激活到达损失，途经激活函数然后是仿射阶段，所以链式法则——对于作为矩阵的导数它就是一个乘积——给出

\[ 𝜕𝐿 𝜕𝐳ℓ \] = \[ 𝜕𝐿 𝜕𝐳ℓ+1 \] \[ 𝜕𝐳ℓ+1 𝜕𝐚ℓ \] \[ 𝜕𝐚ℓ 𝜕𝐳ℓ \] = \[ 𝜕𝐿 𝜕𝐳ℓ+1 \] 𝐖ℓ+1 𝐃ℓ .

The cancellation survives the widening and now says more, since a product of matrices is defined only when the inner sizes agree. The variable that cancels between two brackets counts the columns of the first and the rows of the second, so wherever the notation cancels, the sizes match.

约分在变宽之后依然存在，而且现在说得更多，因为矩阵乘积只有在内尺寸相符时才有定义。在两个括号之间相消的变量，数出的是第一个的列数和第二个的行数，所以凡是记号中能够相消的地方，尺寸就匹配。

\[𝜕𝐿/𝜕𝐳\] \[𝜕𝐿/𝜕𝐚\] 𝐖

figure 28.2. Entry 𝑘 of \[𝜕𝐿/𝜕𝐚\]: the row \[𝜕𝐿/𝜕𝐳\] against column 𝑘 of 𝐖, one product for each neuron of the next layer, added. Along and across. Entry by entry, the product hides a sum. With 𝐚 = 𝐚ℓ and 𝐳 = 𝐳ℓ+1, entry 𝑘 of \[𝜕𝐿/𝜕𝐚ℓ \] is a row of rates against a column,

图 28.2. \[𝜕𝐿/𝜕𝐚\] 的第 𝑘 项：行 \[𝜕𝐿/𝜕𝐳\] 与 𝐖 的第 𝑘 列相对，下一层每个神经元各有一个乘积，然后相加。纵向与横向。逐项来看，乘积背后隐藏着一个求和。取 𝐚 = 𝐚ℓ、𝐳 = 𝐳ℓ+1，\[𝜕𝐿/𝜕𝐚ℓ \] 的第 𝑘 项是一行变化率与一列相对，

𝜕𝐿 𝜕𝑎𝑘 = ∑ 𝑖 𝜕𝐿 𝜕𝑧𝑖 𝜕𝑧𝑖 𝜕𝑎𝑘 = ∑ 𝑖 𝜕𝐿 𝜕𝑧𝑖 𝑊𝑖𝑘,

and the variable that cancels is summed over. The activation of neuron 𝑘 feeds every neuron of the next layer and reaches the loss through each; along any one route the rates multiply, as in the single file, and the contributions of the routes add. Followed through a whole network, a route from a parameter to the loss is a path, one neuron at each later layer, and the chain rule in every dimension comes to this: rates multiply along a path and add across paths. The product rule was the smallest case, for 𝑥 reaches 𝑢𝑣 by two paths, one through 𝑢 and one through 𝑣, and (𝑢𝑣)′ = 𝑢 ′ 𝑣 + 𝑢𝑣′ adds their two products.

而相消的变量被求和遍历。神经元 𝑘 的激活馈入下一层的每一个神经元，并通过每一个到达损失；沿任何一条路线，变化率相乘，如同在单列中那样，而各路线的贡献相加。贯穿整个网络来看，从一个参数到损失的一条路线就是一条路径，其后每一层取一个神经元，而任意维度下的链式法则归结为：变化率沿路径相乘，跨路径相加。乘积法则就是最小的情形，因为 𝑥 通过两条路径到达 𝑢𝑣，一条经过 𝑢，一条经过 𝑣，而 (𝑢𝑣)′ = 𝑢 ′ 𝑣 + 𝑢𝑣′ 把它们的两个乘积相加。

cred it & blame
功与过

The row \[𝜕𝐿/𝜕𝐳ℓ \] is the sensitivity of layer ℓ, 2 written

行 \[𝜕𝐿/𝜕𝐳ℓ \] 是第 ℓ 层的灵敏度，2 写作

\[𝐬ℓ \] = \[ 𝜕𝐿 𝜕𝐳ℓ \]

with one entry for each neuron of the layer, as in the single file it was one number for each neuron. Entry 𝑖 is the rate at which the loss responds when the pre-activation of neuron 𝑖 is nudged upward. Where it is positive, the loss would fall if the neuron’s pre-activation

该层每个神经元对应一项，正如在单列中它是每个神经元一个数。第 𝑖 项是当神经元 𝑖 的预激活被向上推动时损失的响应变化率。在它为正的地方，若该神经元的预激活

2Other books often call it the error of the layer and write it 𝛿ℓ .

2其他书常把它称为该层的误差，记作 𝛿ℓ 。

206

<!-- Page 215 -->
![page 215](images/image-243.png)

backpropagat ion

= \[𝐬ℓ \] \[𝐬ℓ+1\] 𝐖ℓ+1 𝐃ℓ

figure 28.3. The backward step, four neurons feeding three. Sensitivities are rows; 𝐃ℓ is diagonal.

图 28.3. 反向步骤，四个神经元馈入三个。灵敏度是行；𝐃ℓ 是对角矩阵。

fell; where it is negative, the loss would fall if the pre-activation rose; where it is near zero, the loss does not care, for the moment, what the neuron does. Loosely, it is the blame the loss assigns to each neuron, and at a hidden layer it is the message that the perceptron’s rule of correction could not supply, telling each neuron in the middle which way its pre-activation should have moved and how much that matters, which is credit assignment, answered one row at a time. The seed. At the output the pre-activations are the predictions, 𝐳𝛫 = ̂𝐲, and the loss is 1 2 ‖ ̂𝐲 − 𝐲‖2 , so \[𝐬𝛫\] = ( ̂𝐲 − 𝐲)T , the miss laid on its side, guess minus target, with no factor of 2, since the loss carried a half. This is the only layer at which a sensitivity is a difference of anything, for at a hidden layer there is no target for a pre-activation to miss, and the sensitivity is a rate and nothing else. The step. Written with sensitivities, the chain rule through one layer reads

下降；在它为负的地方，若预激活上升损失就会下降；在它接近零的地方，损失暂时并不关心该神经元做什么。粗略地说，它就是损失指派给每个神经元的责任，而在隐藏层，它就是感知机的修正规则所无法提供的那条消息，告诉中间的每一个神经元：它的预激活本该朝哪个方向移动，以及这有多重要；这就是功劳分配，一次回答一行。种子。在输出处，预激活就是预测，𝐳𝛫 = ̂𝐲，而损失为 1 2 ‖ ̂𝐲 − 𝐲‖2 ，所以 \[𝐬𝛫\] = ( ̂𝐲 − 𝐲)T ，即把误差横放过来，猜测减去目标，没有因子 2，因为损失带了一个二分之一。这是唯一一层其灵敏度是某种差值，因为在隐藏层，预激活没有可错的目标，灵敏度只是一个变化率而别无其他。步骤。用灵敏度写下来，穿过一层的链式法则读作

\[𝐬ℓ \] = \[ 𝜕𝐿 𝜕𝐳ℓ+1 \] \[ 𝜕𝐳ℓ+1 𝜕𝐚ℓ \] \[ 𝜕𝐚ℓ 𝜕𝐳ℓ \],

in which the first factor is the sensitivity of the layer above, the second is the weight matrix 𝐖ℓ+1, and the third is 𝐃ℓ , the slopes; this is the backward step,

其中第一个因子是上面一层的灵敏度，第二个是权重矩阵 𝐖ℓ+1，第三个是 𝐃ℓ ，即各斜率；这就是反向步骤，

\[𝐬ℓ \] = \[𝐬ℓ+1\]𝐖ℓ+1 𝐃ℓ

and the seed and the step together determine every sensitivity by recursion: the seed gives the sensitivity of the last layer, the step gives each layer’s from the layer above, and once a layer’s sensitivity is known, the next one down costs a row times a matrix and a row times a diagonal matrix. Entry by entry, neuron 𝑘 of layer ℓ gathers the sensitivities of the neurons it feeds, each weighted by the connection that joins them, and scales the total by its own slope, \[𝐬ℓ \]𝑘 = 𝜍 ′ ((𝐳ℓ )𝑘 )∑ 𝑖 \[𝐬ℓ+1\]𝑖 (𝐖ℓ+1)𝑖𝑘,

种子与步骤一起通过递推确定每一个灵敏度：种子给出最后一层的灵敏度，步骤由上一层给出每一层的灵敏度，而一旦某层的灵敏度已知，再往下一层只需一次行乘矩阵和一次行乘对角矩阵。逐项来看，第 ℓ 层的神经元 𝑘 收集它所馈入的那些神经元的灵敏度，每一个都由连接它们的连线加权，再用自己的斜率缩放总和，\[𝐬ℓ \]𝑘 = 𝜍 ′ ((𝐳ℓ )𝑘 )∑ 𝑖 \[𝐬ℓ+1\]𝑖 (𝐖ℓ+1)𝑖𝑘,

so that a neuron whose activation function is flat at the pre-activation it received passes nothing back, however much the layer above cares. The column form. Most books write the backward step for columns, and taking the transpose of both sides, which reverses the order of the factors, gives

于是，一个激活函数在其所接收的预激活处平坦的神经元，无论上一层多么在意，都不会向后传递任何东西。列形式。大多数书把反向步骤写成列的形式，对两边取转置——这会颠倒因子的次序——得到

\[𝐬ℓ \] T = 𝐃ℓ 𝐖T ℓ+1 \[𝐬ℓ+1\] T ,

207

<!-- Page 216 -->
![page 216](images/image-244.png)

chapter 28

since a diagonal matrix is its own transpose. The column \[𝐬ℓ \] T is the gradient of the loss as a function of 𝐳ℓ , carried back through each stage by the transpose of that stage’s derivative, the last stage first. The two forms compute the same numbers, and this book keeps the rows, whose backward step needs no transposes.

因为对角矩阵的转置就是它自己。列 \[𝐬ℓ \] T 是把损失看作 𝐳ℓ 的函数时的梯度，由每个阶段的导数的转置逐阶段向后搬运，最后的阶段最先。两种形式算出的数相同，而本书保留行的形式，因为它的反向步骤不需要转置。

spec ial del ivery
专门投递

The parameters of layer ℓ reach the loss only through 𝐳ℓ , so the chain for each ends, as in the single file, with one of the rates of 𝐳 = 𝐖𝐚 + 𝐛, and everything before that last link is the sensitivity of the layer. Biases. By the chain rule,

第 ℓ 层的参数只有通过 𝐳ℓ 才能到达损失，所以每条链都像在单列中那样，以 𝐳 = 𝐖𝐚 + 𝐛 的某个变化率结尾，而在这最后一环之前的一切都是该层的灵敏度。偏置。由链式法则，

\[ 𝜕𝐿 𝜕𝐛ℓ \] = \[ 𝜕𝐿 𝜕𝐳ℓ \] \[ 𝜕𝐳ℓ 𝜕𝐛ℓ \] = \[𝐬ℓ \] 𝐈 = \[𝐬ℓ \],

so the gradient of the loss with respect to the biases of layer ℓ is \[𝐬ℓ \] T : the sensitivity itself, stood upright.

所以损失关于第 ℓ 层各偏置的梯度是 \[𝐬ℓ \] T ：灵敏度本身被竖了起来。

= \[𝐬ℓ \] T 𝐚 T ℓ−1

figure 28.4. The gradient for the weights of three neurons with five inputs: a column of sensitivities times the row of values entering the layer. Weights. The weight 𝑊𝑖𝑘 in row 𝑖 and column 𝑘 of 𝐖ℓ enters pre-activation 𝑖alone, so of the sum over the neurons of the layer a single term survives,

图 28.4. 三个具有五个输入的神经元的权重梯度：一列灵敏度乘以进入该层的一行数值。权重。𝐖ℓ 中第 𝑖 行第 𝑘 列的权重 𝑊𝑖𝑘 只进入预激活 𝑖，所以对该层各神经元求和时只剩下一项，

𝜕𝐿 𝜕𝑊𝑖𝑘 = ∑ 𝑗 𝜕𝐿 𝜕𝑧𝑗 𝜕𝑧𝑗 𝜕𝑊𝑖𝑘 = \[𝐬ℓ \]𝑖 (𝐚ℓ−1)𝑘 ,

with 𝐳 = 𝐳ℓ . Arranged in the shape of 𝐖ℓ , these rates form the matrix

其中 𝐳 = 𝐳ℓ 。按 𝐖ℓ 的形状排列，这些变化率构成矩阵

\[𝐬ℓ \] T 𝐚 T ℓ−1

a column times a row: an outer product. The rate for the weight connecting input 𝑘 to neuron 𝑖 is the sensitivity of neuron 𝑖 times the activity of input 𝑘, so that a connection matters to the loss in proportion to how much its neuron matters and how strongly its input was firing, and a connection from a silent input matters not at all.

一列乘以一行：外积。连接输入 𝑘 与神经元 𝑖 的权重的变化率，是神经元 𝑖 的灵敏度乘以输入 𝑘 的活动度，于是一条连接对损失的重要性，与其神经元的重要程度及其输入放电的强弱成正比，而来自沉默输入的连接则完全无关紧要。

Rank one. The outer products of nonzero vectors are exactly the matrices of rank one, so for a single example the gradient of every weight matrix has rank at most one, however large the matrix. For a mini-batch of 𝐵 examples the gradients are averaged, and an average of 𝐵 matrices of rank at most one has rank at most 𝐵. Each step of plain descent therefore changes each weight matrix by a matrix of rank at most 𝐵, and a trained weight matrix is its starting value plus a long sum of such corrections. That is the shape of the expansion 𝜎1𝐮1 𝐯 T 1 + 𝜎2𝐮2 𝐯 T 2 + ⋯ from the singular value decomposition, a sum of outer products, though the corrections are not that decomposition: their columns are not perpendicular, and there are far more of them than the rank.

秩一。非零向量的外积恰好就是秩为 1 的矩阵，所以对于单个样本，每个权重矩阵的梯度秩至多为 1，无论矩阵多大。对于含 𝐵 个样本的小批量，梯度被取平均，而 𝐵 个秩至多为 1 的矩阵的平均秩至多为 𝐵。因此普通下降的每一步都以一个秩至多为 𝐵 的矩阵改变每个权重矩阵，而训练好的权重矩阵就是它的初始值加上一长串这样的修正。这正是奇异值分解中展开式 𝜎1𝐮1 𝐯 T 1 + 𝜎2𝐮2 𝐯 T 2 + ⋯ 的形状，即外积之和，尽管这些修正并不是那个分解：它们的列并不垂直，而且其数目远多于秩。

208

<!-- Page 217 -->
![page 217](images/image-245.png)

backpropagat ion

𝐱 = 𝐚0 layer 1 𝐳1 , 𝐚1 layer 2 𝐳2 , 𝐚2 layer 3 𝐳3 = ̂𝐲 𝐿 = 1 2 ‖ ̂𝐲 − 𝐲‖2 forward, keeping the record

\[𝐬3 \] = ( ̂𝐲 − 𝐲)T \[𝐬2 \[𝐬 \] 1 \] ⋅𝐖3𝐃2 ⋅𝐖2𝐃1 backward, rewinding it

\[𝐬1 \] T 𝐚 T 0 , \[𝐬1 \] T \[𝐬2 \] T 𝐚 T 1 , \[𝐬2 \] T \[𝐬3 \] T 𝐚 T 2 , \[𝐬3 \] T

figure 28.5. Backpropagation through three layers. The forward pass (above) keeps its record; the backward pass steps back from the miss, delivering each layer’s gradients.

图 28.5. 穿过三层的反向传播。前向通道（上图）保留其记录；反向通道从误差处逐步回退，投递每一层的梯度。

𝐱 𝐳1 𝐚1 𝐳2 𝐚2 ̂𝐲

\[𝐬1 \] \[𝐬2 \] \[𝐬3 \]

figure 28.6. The record, laid down a column at a time and taken up in reverse. Each sensitivity, a row, is formed where its layer’s pre-activations were left.

图 28.6. 记录被一次一列地铺下，再按相反次序取回。每个灵敏度作为一行，形成于其所在层的预激活被留下的地方。

rew ind
回卷

The pieces assemble into one procedure. For each example of a mini-batch:

这些碎片组装成一个流程。对小批量中的每一个样本：

1. Forward. Run the network on 𝐱, and keep the record: the input, every pre activation 𝐳ℓ , and every activation 𝐚ℓ . 2. Seed. Set \[𝐬𝛫\] = ( ̂𝐲 − 𝐲)T . 3. Backward. For ℓ = 𝐾, 𝐾 − 1, … , 1: deliver the gradients \[𝐬ℓ \] T for the biases and \[𝐬ℓ \] T 𝐚 T ℓ−1 for the weights of layer ℓ, and then, unless ℓ = 1, take the step to the sensitivity of the layer below.

1. 前向。在 𝐱 上运行网络，并保留记录：输入、每个预激活 𝐳ℓ 和每个激活 𝐚ℓ 。2. 种子。令 \[𝐬𝛫\] = ( ̂𝐲 − 𝐲)T 。3. 反向。对 ℓ = 𝐾, 𝐾 − 1, … , 1：投递偏置的梯度 \[𝐬ℓ \] T 和第 ℓ 层权重的梯度 \[𝐬ℓ \] T 𝐚 T ℓ−1，然后，除非 ℓ = 1，再走一步得到下面一层的灵敏度。

The delivered gradients are then averaged over the mini-batch, one step of descent is taken, the record is discarded, and the next mini-batch begins. The record is what makes the backward pass possible, and the chain rule is what requires it, since the derivative of each stage is taken where the stage before it delivered: each backward step needs the slopes 𝐃ℓ , which depend on the pre-activations the forward pass produced, and each delivery needs the activations 𝐚ℓ−1 that entered the layer. The backward pass visits the layers in the reverse of the order in which the forward pass laid them down, picking up at each the values left there, the way a thread is rewound: the last stretch laid is the first taken up. Backpropagation is nothing beyond the chain rule, multiplied in the right order, with a written record.

随后，投递出的梯度在小批量上取平均，走一步下降，丢弃记录，下一个小批量开始。记录是使反向通道成为可能的东西，而链式法则正是要求它的东西，因为每个阶段的导数都是在前一阶段交付它的地方求取的：每个反向步骤都需要斜率 𝐃ℓ ，它取决于前向通道产生的预激活；每次投递都需要进入该层的激活 𝐚ℓ−1。反向通道以与前向通道铺下各层相反的次序访问各层，在每一层取回留在那里的值，就像线被回卷一样：最后铺下的一段最先被取起。反向传播不过是链式法则按正确次序相乘，外加一份写下的记录。

209

<!-- Page 218 -->
![page 218](images/image-246.png)

chapter 28

= 𝛰(𝑛3 ) = 𝛰(𝑛2 )

figure 28.7. Two orders. From the loss end a row stays a row, at 𝛰(𝑛2 ) a layer; from the other end every product is a full matrix, at 𝛰(𝑛3 ).

图 28.7. 两种次序。从损失这一端看，行始终是行，每层为 𝛰(𝑛2 )；从另一端看，每个乘积都是完整的矩阵，为 𝛰(𝑛3 )。

back to front
从后往前

Unwound, the recursion is one long product. The sensitivity of the first layer is

展开之后，这个递推就是一个长长的乘积。第一层的灵敏度是

\[𝐬1 \] = ( ̂𝐲 − 𝐲)T 𝐖𝛫 𝐃𝛫−1 𝐖𝛫−1 ⋯𝐖2 𝐃1 ,

the derivative of the loss with respect to 𝐳1 , and every other sensitivity is one of its partial products read from the left: stopped once it has taken in 𝐃ℓ , the multiplication holds \[𝐬ℓ \]. The left end of the product is the loss end, and the backward pass multiplies from the left.

即损失关于 𝐳1 的导数，而每个其他灵敏度都是从左边读取它的某个部分积：一旦乘到包含 𝐃ℓ 为止，乘积便保持为 \[𝐬ℓ \]。乘积的左端就是损失那一端，反向通道从左向右相乘。

Two orders. Matrix multiplication is associative, so that this product can be multiplied out in any grouping with the same answer, though not with the same arithmetic. Suppose every layer has width 𝑛. Begun at the right, the multiplication makes every partial product an 𝑛 × 𝑛 matrix, and multiplying an 𝑛 × 𝑛 matrix by another takes 𝑛 3 multiplications, since

两种次序。矩阵乘法满足结合律，所以这个乘积可以按任意分组相乘而得到相同答案，只是所用算术量不同。假设每层宽度都是 𝑛。从右端开始相乘，会使每个部分积都成为 𝑛 × 𝑛 矩阵，而两个 𝑛 × 𝑛 矩阵相乘需要 𝑛 3 次乘法，因为

each of the 𝑛 2 entries of the product is a dot product of length 𝑛. Begun at the left, it starts from a row, and a row times a matrix is a row, costing only 𝑛 2 multiplications, while a row

乘积的每个 𝑛 2 项都是一次长度为 𝑛 的点积。从左端开始，则从一个行向量出发，行乘矩阵仍是行，只需 𝑛 2 次乘法，而一行

times a diagonal matrix costs 𝑛. The running product stays a row the whole way, each layer costing 𝑂(𝑛2 ) instead of 𝑂(𝑛3 ) as the width 𝑛 grows, and for a width of a thousand the left order is a thousand times cheaper. Backpropagation is the associativity of matrix multiplication, exploited. Against the parameters. The saving is larger than a factor of the width, because descent wants the rates for the parameters, and the two orders treat them very differently. Carried from the input end, the derivative must say how the values of each layer move when each parameter beneath it moves, a matrix with a column for every such parameter. Column 𝑗 records exactly what nudging parameter 𝑗 would have found approximately, and since every layer multiplies the whole matrix by its weights, the cost is about one forward pass for every parameter, 𝑂(𝑁) passes for 𝑁 parameters, as the nudging was. Carried from the loss end, the derivative is a row at every layer, one entry for each neuron however many parameters there are, and each parameter’s rate is read off the row of its own layer with one multiplication more. Paths. Written out entry by entry, the product is a sum over paths. A weight in the first layer of a network ten layers deep and a hundred neurons wide reaches each output by 1008 = 1016 paths, one neuron at each of the eight layers between, and its rate is a sum with one term for each of them, the product of the rates along its path. The left order

乘以对角矩阵只需 𝑛。运行中的乘积一路保持为行，随着宽度 𝑛 增长，每层只花 𝑂(𝑛2 ) 而不是 𝑂(𝑛3 )；宽度为 1000 时，从左的次序便宜一千倍。反向传播就是利用了矩阵乘法的结合律。针对参数。节省的还不止一个宽度因子，因为下降法要的是各参数的变化率，而两种次序对它们的处理截然不同。从输入端携带时，导数必须说明当它下方每个参数变动时各层的值如何变动，这是一个对每个这样的参数都有一列的矩阵。第 𝑗 列恰好记录了扰动参数 𝑗 本会近似求出的结果，而由于每层都用其权重乘整个矩阵，代价约为每个参数一次前向通道，即 𝑁 个参数需 𝑂(𝑁) 遍，和逐个扰动一样。从损失端携带时，导数在每一层都是一个行，无论有多少参数，每个神经元只对应一项，而每个参数的变化率只需在其所在层的行上再乘一次便读出。路径。逐项写出时，这个乘积是对各路径的求和。在一个十层深、每层一百个神经元的网络中，第一层的一个权重通过 1008 = 1016 条路径到达每个输出，中间八层每层取一个神经元，其变化率是一个求和，每条路径贡献一项，即沿该路径各变化率之积。从左的次序

210

<!-- Page 219 -->
![page 219](images/image-247.png)

backpropagat ion

adds them all at about 𝑛 2 = 104 multiplications a layer, for the sensitivity of a neuron is the sum over every path from that neuron to the loss, computed once and shared by every path that arrives at the neuron from below. The cost. The multiplications can be counted for the digit network, with the activation functions set aside. The forward pass multiplies a 100 × 784 matrix by a column and a 10 × 100 matrix by a column, 78,400 + 1,000 = 79,400 multiplications in all. The backward pass computes \[𝐬1 \] = \[𝐬2 \]𝐖2𝐃1 , which takes 1,000 + 100, and delivers two outer products, of sizes 10 × 100 and 100 × 784, which take 1,000 + 78,400: in all 80,500. The loss and its entire gradient, all 79,510 numbers, cost about two forward passes, where nudging one parameter at a time cost 79,511. In a deep network each layer’s backward step and delivery together cost about twice its forward step, so that the loss and the gradient together cost about three forward passes, whatever the number of parameters. The first layer needs no step back, since \[𝐬0 \] is never computed, and in the digit network that layer holds nearly all the weights, which is why it came to about two. The saving grows with the number of parameters, to a factor in the trillions for the largest networks. Nearly every network trained since the 1980s has been trained this way, and none of the large ones could have been trained the other way. What backpropagation spends instead is memory: the record of every pre-activation of every layer must be held until the backward pass has used it.

把它们全部相加，每层约需 𝑛 2 = 104 次乘法，因为一个神经元的灵敏度是从该神经元到损失的所有路径之和，只计算一次，便被每条从下方到达该神经元的路径共享。代价。把激活函数搁置一旁，可以为数字网络数出乘法次数。前向通道把一个 100 × 784 矩阵乘以一列，再把一个 10 × 100 矩阵乘以一列，共 78,400 + 1,000 = 79,400 次乘法。反向通道计算 \[𝐬1 \] = \[𝐬2 \]𝐖2𝐃1 ，需 1,000 + 100 次，并投递两个外积，尺寸分别为 10 × 100 和 100 × 784，需 1,000 + 78,400 次：共 80,500 次。损失及其整个梯度，共 79,510 个数，约耗两次前向通道，而逐个扰动参数要花 79,511 次。在深度网络中，每层的反向步骤与投递合计约耗其前向步骤的两倍，所以无论参数数目多少，损失与梯度合计约耗三次前向通道。第一层不需要往回走一步，因为 \[𝐬0 \] 从不计算，而在数字网络中那一层几乎握有全部权重，这就是结果约为两次的原因。节省随参数数目增长，对最大的网络可达数万亿倍。自 1980 年代以来，几乎每一个受训练的网络都是这样训练的，而任何一个大型网络都不可能用另一种方法训练出来。反向传播所付出的代价是内存：每一层的每一个预激活的记录都必须保留到反向通道用过它之后。

longhand
逐笔演算

The smallest network with a hidden layer worth the name has two inputs, two sigmoid neurons, and one output without an activation function, and its parameters start at

最小的、拥有一个名副其实的隐藏层的网络，有两个输入、两个 sigmoid 神经元和一个不带激活函数的输出，其参数初始为

𝐖1 = \[ 1 −1 −1 1 \], 𝐛1 = ( 0 0 ) , 𝐖2 = \[1 1\], 𝑏2 = 0,

and it is trained on the single example 𝐱 = (1, 1)T with target 𝑦 = 0.

并在单个样本 𝐱 = (1, 1)T 上训练，目标为 𝑦 = 0。

𝑥1

𝑥2 𝜍

𝜍 ̂𝑦 1 −1

−1 1 1

1

figure 28.8. The worked example: two inputs, two sigmoid neurons, one output. Weights are on the connections; biases start at zero. Forward. The pre-activations are 𝐳1 = 𝐖1𝐱 = (0, 0)T , since each neuron receives 1−1. The sigmoid has𝜍(0) = 1 2 , so 𝐚1 = ( 1 2 , 1 2 ) T , the prediction is ̂𝑦 = 1 2 + 1 2 = 1, and the loss is 1 2 (1 − 0)2 = 1 2 . The record holds 𝐱, 𝐳1 , and 𝐚1 . Backward. The seed is \[𝐬2 \] = \[ 1 \], the miss. The slope of the sigmoid at 0 is 𝜍(0)(1 − 𝜍(0)) = 1 4 , so 𝐃1 = diag( 1 4 , 1 4 ) and

图 28.8. 演算示例：两个输入、两个 sigmoid 神经元、一个输出。权重标在连线上；偏置从零开始。前向。预激活为 𝐳1 = 𝐖1𝐱 = (0, 0)T ，因为每个神经元接收 1−1。sigmoid 满足𝜍(0) = 1 2 ，所以 𝐚1 = ( 1 2 , 1 2 ) T ，预测为 ̂𝑦 = 1 2 + 1 2 = 1，损失为 1 2 (1 − 0)2 = 1 2 。记录保存 𝐱、𝐳1 和 𝐚1 。反向。种子是 \[𝐬2 \] = \[ 1 \]，即误差。sigmoid 在 0 处的斜率为 𝜍(0)(1 − 𝜍(0)) = 1 4 ，所以 𝐃1 = diag( 1 4 , 1 4 )，并且

\[𝐬1 \] = \[𝐬2 \]𝐖2 𝐃1 = \[1\] \[1 1\] \[ 1 4 0 0 1 4 \] = \[ 1 4 1 4 \].

211

<!-- Page 220 -->

chapter 28

Delivery. The gradients are

投递。梯度为

\[𝐬2 \] T 𝐚 T 1 = \[ 1 2 1 2 \], \[𝐬2 \] T = 1, \[𝐬1 \] T 𝐱 T = \[ 1 4 1 4 1 4 1 4 \], \[𝐬1 \] T = ( 1 4 1 4 ) ,

for 𝐖2 , 𝑏2 , 𝐖1 , and 𝐛1 , in that order. The gradient for 𝐖1 has rank one, as it must. One path. The weight in the first row and column of 𝐖1 reaches the loss by a single path, through the first hidden neuron and the output, and its rate is the product of four rates read along that path from the loss back: the miss 1, the outgoing weight 1, the slope 1 4 and the input 1, which is the 1 4 in the corner of the gradient for 𝐖1 . The sensitivity itself can be checked by the method of the opening. Raising the first hidden pre-activation from 0 to 0.01 raises its activation to 𝜍(0.01) ≈ 0.502500, the prediction to 1.002500, and the loss to 0.502503, and the change in the loss divided by 0.01 is 0.2503, close to the 1 4 of the backward pass. Programs that compute gradients are tested this way, on a few parameters at a time, since the nudging costs a pass for each. One step. Descent with 𝜂 = 1 2 subtracts half of each gradient from its parameters, leaving

依次对应 𝐖2 、𝑏2 、𝐖1 和 𝐛1 。𝐖1 的梯度秩为 1，理应如此。一条路径。𝐖1 第一行第一列的权重通过一条路径到达损失：经过第一个隐藏神经元和输出，其变化率是沿该路径从损失往回读取的四个变化率之积：误差 1、出射权重 1、斜率 1 4 和输入 1，也就是 𝐖1 梯度角上的那个 1 4 。灵敏度本身可以用开头的方法检验。把第一个隐藏预激活从 0 提高到 0.01，使其激活升到 𝜍(0.01) ≈ 0.502500，预测升到 1.002500，损失升到 0.502503，损失的变化除以 0.01 得 0.2503，接近反向通道的 1 4 。计算梯度的程序就是用这种方式、每次对少数几个参数进行测试的，因为扰动每个参数都要花一遍。一步。取 𝜂 = 1 2 的下降法从各参数中减去各梯度的一半，得到

𝐖1 = \[ 0.875 −1.125 −1.125 0.875 \], 𝐛1 = ( −0.125 −0.125 ) , 𝐖2 = \[0.75 0.75\], 𝑏2 = −0.5.

On a second forward pass each pre-activation is 0.875 − 1.125 − 0.125 = −0.375, the sigmoid gives about 0.407, the prediction is about 0.75 × 0.815 − 0.5 = 0.111, and the loss about 0.006. One step has taken the loss from 0.5 to 0.006 and the prediction from 1 most of the way to its target. A single example makes the landscape easy, and real training is thousands of steps of more modest progress, but every number in this step came from the chain rule and none was guessed. Twins. The two hidden neurons received the same sensitivity, 1 4 each, because they had the same pre-activation and the same outgoing weight, and so their weights changed by the same amounts. Their incoming weights differed, and still differ by exactly what they differed by at the start; they respond differently to other inputs. Suppose, though, that two neurons of a layer start with identical incoming weights, identical biases, and identical outgoing weights. On every example they compute the same pre-activation, receive the same sensitivity, and are given the same gradients, so after every step they are identical again. They stay twins forever, and the layer has one fewer neuron than it appears to. Starting all the weights at zero makes every neuron of a layer a twin of every other, and this is why training programs start the weights at small random values, a random start making it all but certain that no two neurons begin alike.

第二次前向通道中，每个预激活为 0.875 − 1.125 − 0.125 = −0.375，sigmoid 给出约 0.407，预测约为 0.75 × 0.815 − 0.5 = 0.111，损失约为 0.006。一步就把损失从 0.5 降到 0.006，把预测从 1 几乎推到了它的目标。单个样本使地形变得容易，真实的训练则是成千上万步较为温和的进展，但这一步中的每个数都来自链式法则，没有一个是猜出来的。双胞胎。两个隐藏神经元接收到相同的灵敏度，各为 1 4 ，因为它们的预激活相同、出射权重也相同，所以它们的权重改变量相同。它们的入射权重不同，而且至今仍精确保持着起初的差异；它们对其他输入的响应不同。不过，假设某层的两个神经元以相同的入射权重、相同的偏置和相同的出射权重开始。在每个样本上它们都计算出相同的预激活、接收到相同的灵敏度、被给予相同的梯度，所以每一步之后它们又变得相同。它们永远是双胞胎，而这一层也就比看上去少了一个神经元。把所有权重都初始化为零，会使一层的每个神经元都成为其他神经元的双胞胎，这就是为什么训练程序把权重初始化为小的随机值：随机的起点几乎必然保证没有两个神经元起初是相同的。

212

<!-- Page 221 -->

29
