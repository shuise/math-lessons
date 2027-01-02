prelude

In the course of an ordinary day, machines that learn now read handwriting, recognize faces, translate languages, draw, code, reason, and write. Most explanations of how they work are of two kinds. One describes what the machines do and leaves the mathematics out; the other is written for readers who already have the mathematics (linear algebra, multivariate calculus, and probability), subjects typically mastered at a university. This book is for the reader in between. It builds the mathematics from the ground up, and it does not stop until it reaches the machines that write. The reader of this text requires algebra, a bit of precalculus, and nerve. Algebra and precalculus supply the tools to start with: functions and their graphs, powers, and some trigonometry. Almost everything else is built here, the calculus and the linear algebra included, in shapes the machines use. Nerve is the other requirement, and the larger one. The book argues for what it claims, at a brisk pace, and a reader who has met some calculus will find a few stretches of the road familiar. Some of the ideas in this book are hard, and none of them is made easier by being made vague. A passage that resists a first reading will usually yield to a second, with a pencil in hand, and a proof that still resists can be left and returned to, since the chapters that follow lean on what it proves and not on how. A reader who finishes the book will be able to follow one of these machines from prompt to output, and from architecture to training, knowing what each step computes and why it is there. Along the way the reader will have learned a good part of the mathe matics that the rest of science and engineering also runs on: vectors and matrices, linear and nonlinear transformations, change and optimization, probability and statistics, and the measurement of information. The book is a simple story. A machine that learns is a long composition of simple functions with adjustable numbers inside it, trillions of them in the largest, and it learns by finding how its mistakes respond to a small change in each of those numbers. Nearly every chapter therefore works at one of two questions: what a composition of simple functions can do; and how a small change at one end of it is felt at the other. The tools for these questions are older and plainer than the machines themselves: the powers of a sum, the exponential, the dot product. The nine parts of the book, and what intelligent machines take from each, are these.

在平常一天的过程中，会学习的机器如今能读取手写文字、识别面孔、翻译语言、绘画、编写代码、推理和写作。关于它们如何工作的大多数解释分两类：一类描述机器做什么，却把数学排除在外；另一类是写给已经掌握数学的读者的（线性代数、多元微积分和概率），这些科目通常在大学里才掌握。本书是为介于两者之间的读者而写。它从零开始构建数学，直到抵达会写作的机器才停下。本书的读者需要具备代数、一点预备微积分，以及胆量。代数与预备微积分提供了起步的工具：函数及其图像、幂，以及一些三角学。其余几乎一切都在本书中构建起来，包括微积分和线性代数，且采用机器所使用的形式。胆量是另一项要求，而且是更重要的一项。本书以轻快的节奏为自己的主张辩护，而见过一些微积分的读者会发现旅途中有几段路颇为熟悉。本书中有些思想很难，但没有哪一个会因为被说得含糊而变得容易。一段初读时难以读懂的文字，通常在手握铅笔第二遍阅读时会松动；而仍然难以攻克的证明可以先搁下、日后再回来，因为后续章节依赖的是它所证明的结论，而不是它的证明方式。读完本书的读者将能够跟踪这样一台机器，从提示到输出、从架构到训练，知道每一步计算什么、以及它为何在那里。在此过程中，读者还将学到科学和工程其余领域也赖以运行的很大一部分数学：向量与矩阵、线性与非线性变换、变化与优化、概率与统计，以及信息的度量。本书讲的是一个单纯的故事。一台会学习的机器，是许多简单函数的长链条复合，其中含有可调的数字；最大的机器里有数以万亿计的这种数字，而它的学习，就是找出自己的误差如何对其中每一个数字的微小变化作出响应。因此，几乎每一章都致力于两个问题之一：简单函数的复合能做什么；以及其一端的微小变化如何在另一端被感知。解决这些问题的工具比机器本身更古老、更朴素：和的幂、指数、点积。本书的九个部分，以及智能机器从每一部分中汲取的东西，如下。

vii i · 1


<!-- Page 8 -->

prelude

part builds for the machines I Pattern number systems, binomials, exponentials, trigonometry the core language of layers and learning from data II Dimension vectors, the dot product, spaces of many dimensions pictures and words as vectors, dot products and similarity III Decision the neuron, activation functions, hidden layers core components of neural networks IV Transformation matrices and linear transformations layers of neurons and transfer to the next layer V Shape rank, the singular value decomposition, least squares what a layer keeps and what it discards; approximation VI Change the gradient, the derivative as a matrix, the chain rule how outputs adjust to changes in parameters through layers VII Learning loss functions, gradient descent, backpropagation training and efficient gradual improvement VIII Chance probability, softmax, entropy, the integral answers as distributions, and the measure of wrongness IX Language text embeddings, attention writing, reasoning, ...

部分为机器而构建 I 模式 数系、二项式、指数、三角函数——层与从数据中学习的核心语言 II 维度 向量、点积、多维空间——作为向量的图像与文字，点积与相似性 III 决策 神经元、激活函数、隐藏层——神经网络的核心部件 IV 变换 矩阵与线性变换——神经元层以及向下一层的传递 V 形状 秩、奇异值分解、最小二乘——一层保留什么、丢弃什么；逼近 VI 变化 梯度、作为矩阵的导数、链式法则——输出如何随参数经由各层的变化而调整 VII 学习 损失函数、梯度下降、反向传播——训练与高效的逐步改进 VIII 机会 概率、softmax、熵、积分——作为分布的答案，以及错误的度量 IX 语言 文本嵌入、注意力——写作、推理，……

The chapters are short and best read in order, since many of the examples recur, growing as they go. Four interludes tell some of the history, who found which ideas and when, and the rise and fall of optimism. This text grew out of courses taught by the author at the University of Pennsylvania to high-school students and students transitioning to college, in the Engineering Summer Academy at Penn, the Glassman Penn Scholars Program, and the Penn Pre-First Year Program. The author is grateful to these courageous and talented students.

各章篇幅简短，最好按顺序阅读，因为许多例子会反复出现，并随着推进而不断生长。四篇幕间插话讲述了一些历史：谁在何时发现了哪些思想，以及乐观情绪的起落。本书源自作者在宾夕法尼亚大学面向高中生和即将升入大学的学生所讲授的课程，包括宾大的工程暑期学院、Glassman 宾大学者项目，以及宾大预一年级项目。作者感谢这些勇敢而有才华的学生。

viii


<!-- Page 9 -->

part i

# PAT T E R N
模式

Patterns are what mathematics studies; every number is an invention someone had to be talked into.

模式是数学研究的对象；每一个数都是一项发明，总得有人被说服才会接受它。


<!-- Page 10 -->


<!-- Page 11 -->

1
