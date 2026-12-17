# Notation
记号

The symbols of the book in the order they appear, each with the page where it first does.

本书中的符号按出现顺序排列，每个符号都附有它首次出现的页码。

𝑖 the imaginary unit, with 𝑖 2 = −1 5 ℝ the real numbers 6 ( 𝑛 𝑘 ) 𝑛 choose 𝑘, a binomial coefficient 12

𝑖 虚数单位，满足 𝑖 2 = −1 5 ℝ 实数 6 ( 𝑛 𝑘 ) 𝑛 选 𝑘，二项式系数 12

𝑛! 𝑛 factorial, 1 ⋅ 2 ⋯ 𝑛 12 ∑ summation 13 𝛰(ℎ2 ), 𝛰(𝑛3 ) big-O: at most a fixed multiple of ℎ 2 once ℎ is small enough, or of 𝑛 3

𝑛! 𝑛 的阶乘，1 ⋅ 2 ⋯ 𝑛 12 ∑ 求和 13 𝛰(ℎ2 ), 𝛰(𝑛3 ) 大 O：当 ℎ 足够小时至多为 ℎ 2 的固定倍数，或当

once 𝑛 is large enough 15

𝑛 足够大时至多为 𝑛 3 的固定倍数 15

ln 𝑥 the natural logarithm 20

ln 𝑥 自然对数 20

cosh 𝑥, sinh 𝑥 the hyperbolic cosine and sine 30 ℝ 𝑛 the space of columns of 𝑛 real numbers 35 𝐯 T , 𝚨T the transpose 36 𝐯 a vector (a column), set bold 36 ‖𝐯‖ the length of a vector 40

cosh 𝑥, sinh 𝑥 双曲余弦与双曲正弦 30 ℝ 𝑛 由 𝑛 个实数组成的列向量的空间 35 𝐯 T , 𝚨T 转置 36 𝐯 一个向量（一列），以粗体表示 36 ‖𝐯‖ 向量的长度 40

𝐮 ⋅ 𝐯 the dot product 40 𝜍 an activation function (the sigmoid, unless said otherwise) 78 ReLU the rectified linear unit, max(0, 𝑥) 80 𝛫 the number of layers 87

𝐮 ⋅ 𝐯 点积 40 𝜍 激活函数（除非另有说明，指 sigmoid）78 ReLU 修正线性单元，max(0, 𝑥) 80 𝛫 层数 87

𝐚ℓ the activations after layer ℓ; 𝐚0 is the input 88 ̂𝐲 a network’s output, its guess at the target 𝐲 88 𝚨 a matrix, set bold 91 𝚰 the identity matrix 97 𝚨 −1 the inverse of a matrix 97 rank 𝚨 rank, the dimension of the image 123 𝐔𝚺𝐕T , 𝜎𝑗 the singular value decomposition; the singular values 132 𝚽 the vector of all the parameters of a network 148 𝟏 the column of ones 148 𝚨 † the pseudoinverse 150 ∇𝑓 the gradient, a vector 163 𝜕𝑓/𝜕𝑥 a partial derivative 173 \[𝐷𝐹\] the derivative, a matrix (other books’ Jacobian) 174 \[𝜕𝐹/𝜕𝐱\] the derivative of 𝐹 with respect to 𝐱, a matrix of partial derivatives 174 𝛮 the number of parameters 189 𝛭 the number of training examples 190

𝐚ℓ 第 ℓ 层之后的激活；𝐚0 是输入 88 ̂𝐲 网络的输出，它对目标 𝐲 的猜测 88 𝚨 一个矩阵，以粗体表示 91 𝚰 单位矩阵 97 𝚨 −1 矩阵的逆 97 rank 𝚨 秩，即像的维数 123 𝐔𝚺𝐕T , 𝜎𝑗 奇异值分解；奇异值 132 𝚽 网络所有参数组成的向量 148 𝟏 全为 1 的列 148 𝚨 † 伪逆 150 ∇𝑓 梯度，一个向量 163 𝜕𝑓/𝜕𝑥 偏导数 173 \[𝐷𝐹\] 导数，一个矩阵（其他书中称为雅可比矩阵）174 \[𝜕𝐹/𝜕𝐱\] 𝐹 关于 𝐱 的导数，一个偏导数矩阵 174 𝛮 参数数目 189 𝛭 训练样本数目 190

𝜂 the learning rate 195 𝛽 the momentum coefficient 200

𝜂 学习率 195 𝛽 动量系数 200

317


<!-- Page 326 -->

### notat ion

𝛣 the size of a mini-batch 202 \[𝐬ℓ \] the sensitivity of layer ℓ, a row 204 Δ 𝑛−1 the probability simplex in ℝ 𝑛 225 𝔼\[𝑓\], 𝕍(𝑓) expectation and variance 226 𝛲(𝛢), 𝛲(𝛣 ∣ 𝛢) probability; conditional probability 228 softmax softmax, scores to a distribution 235 𝑠(𝑝) = ln 1 𝑝 surprise, in nats 240 𝛨(𝐩), 𝛨(𝐩, 𝐪) entropy and cross-entropy 240 ∫ 𝑏 𝑎 𝑓(𝑥) 𝑑𝑥 the integral 252

𝛣 小批量的大小 202 \[𝐬ℓ \] 第 ℓ 层的灵敏度，一个行向量 204 Δ 𝑛−1 ℝ 𝑛 中的概率单纯形 225 𝔼\[𝑓\], 𝕍(𝑓) 期望与方差 226 𝛲(𝛢), 𝛲(𝛣 ∣ 𝛢) 概率；条件概率 228 softmax softmax，把分数变为分布 235 𝑠(𝑝) = ln 1 𝑝 惊讶度，以纳特计 240 𝛨(𝐩), 𝛨(𝐩, 𝐪) 熵与交叉熵 240 ∫ 𝑏 𝑎 𝑓(𝑥) 𝑑𝑥 积分 252

cov, corr covariance and correlation 266 PMI pointwise mutual information 279 𝐖𝑄, 𝐖𝛫, 𝐖𝑉 the matrices that make queries, keys and values 297 𝐐, 𝚱, 𝐕 queries, keys and values, one column per token 298

cov, corr 协方差与相关性 266 PMI 逐点互信息 279 𝐖𝑄, 𝐖𝛫, 𝐖𝑉 生成查询、键和值的矩阵 297 𝐐, 𝚱, 𝐕 查询、键和值，每个词元一列 298

318


<!-- Page 327 -->
