# Principals
主成分

N othing distinguishes a grey photograph from a matrix but the way it is shown, for it is a grid of brightness values and can be factored like any other. The picture of a marble head in Figure 20.1 is 400 rows by 300 columns of values between 0 and 1, which is 120,000 numbers, and the singular value decomposition writes it, as it writes every matrix, as a sum of channels,

一张灰色照片与一个矩阵的区别只在于呈现方式，因为它就是一张亮度值的网格，可以像任何其他矩阵一样分解。图 20.1 中那幅大理石头像有 400 行乘 300 列、介于 0 与 1 之间的数值，也就是 120,000 个数；奇异值分解把它写成通道之和，正如它把每个矩阵都这样写：

𝐀 = 𝜎1 𝐮1 𝐯 T 1 + 𝜎2 𝐮2 𝐯 T 2 + ⋯ + 𝜎𝑟 𝐮𝑟 𝐯 T 𝑟 ,

strongest first. Each channel is a column of 400 numbers times a row of 300, scaled by one more number, so that it takes 701 numbers to record. The first channel alone is a plaid of horizontal and vertical bands with no face in it. With five, a head has begun to come out of the grey, rough and unfinished; with twenty, which take 14,020 numbers, a little under an eighth of the original, the face is there, down to the waves of the hair; and with fifty, a little over a quarter, only a careful eye can tell the copy from the original. The pictures raise two questions. The first is how to measure what was lost, sinceonly a careful eye can tell is not a measurement. The second is whether keeping the strongest channels is the best that can be done, or merely the easiest. Perhaps some cleverer matrix, built from twenty channels of some other kind, would make a better likeness; it would not, and the reasoning that shows it serves just as well when the matrix is not a picture but a table of measurements.

最强的排在最前。每个通道是一列 400 个数乘以一行 300 个数，再乘上一个数作缩放，因此记录它需要 701 个数。单看第一个通道，只是一片横竖条带构成的格子花纹，里面并没有脸。有了五个通道，一颗头便开始从灰色中浮现，粗糙而未完成；有了二十个通道（占用 14,020 个数，略少于原数的八分之一），脸就有了，连头发的波纹都在；而有了五十个通道（略多于四分之一），只有细致的眼睛才能把复制品与原作区分开。这些图画提出两个问题。第一是如何度量丢失了什么，因为“只有细致的眼睛才能分辨”并不是度量。第二是保留最强的通道究竟是能做到的最好办法，还是只不过最容易的办法。也许某个更聪明的矩阵，用二十个别的种类的通道构造出来，会给出更好的摹本；并不会，而证明这一点的推理，当矩阵不是图画而是一张测量数据表时同样适用。

s iz ing up
估量大小

A vector has a length, and a matrix can be given one in the same way, by treating its entries as one long list: the size of 𝐀 is

向量有长度，矩阵也可以用同样的办法赋予长度：把它的元素看作一张长长的列表。𝐀 的大小为

‖𝐀‖ = (∑ 𝑖,𝑗 𝑎 2 𝑖𝑗) 1/2 ,

the square root of the sum of the squares of all its entries. Grouped by columns, the entries show that ‖𝐀‖2 is the sum of the squared lengths of the columns. The distance

即所有元素平方之和的平方根。把元素按列分组，可以看出 ‖𝐀‖2 等于各列长度平方之和。距离

139 viii · 699


<!-- Page 148 -->
![page 148](images/image-169.png)
![page 148](images/image-170.png)
![page 148](images/image-171.png)
![page 148](images/image-172.png)

chapter 20

figure 20.1. The photograph from its first 1, 5, 20 and 50 of 300 channels.

图 20.1. 这张照片分别取 300 个通道中的前 1、5、20 和 50 个所得的图像。

between two matrices of the same shape is the size of their difference, so that ‖𝐀 − 𝐁‖ measures how far 𝐁 is from being 𝐀, entry by entry. Orthogonal matrices leave this size unchanged. Multiplying 𝐀 on the left by an orthogonal 𝐐 applies 𝐐 to each column, and 𝐐 preserves the length of every column, so ‖𝐐𝐀‖ = ‖𝐀‖. Transposing leaves the list of entries as it was, only rearranged, so ‖𝐀T ‖ = ‖𝐀‖, and then multiplying on the right is handled by the reversal of transposes: ‖𝐀𝐐‖ = ‖(𝐀𝐐)T ‖ = ‖𝐐T𝐀 T ‖ = ‖𝐀T ‖ = ‖𝐀‖, since 𝐐 T is orthogonal too. Applied to 𝐀 = 𝐔𝚺𝐕T , the two facts say that the orthogonal factors change nothing, and what remains is the size of 𝚺, whose only nonzero entries are the singular values:

两个形状相同的矩阵之间的距离就是它们之差的大小，因此 ‖𝐀 − 𝐁‖ 逐元素地度量 𝐁 离 𝐀 有多远。正交矩阵不改变这个大小。用正交矩阵 𝐐 左乘 𝐀，等于对每一列施加 𝐐，而 𝐐 保持每一列的长度，所以 ‖𝐐𝐀‖ = ‖𝐀‖。转置只是把元素列表重新排列，并未改变它，所以 ‖𝐀T ‖ = ‖𝐀‖；于是右乘可由转置的颠倒次序来处理：‖𝐀𝐐‖ = ‖(𝐀𝐐)T ‖ = ‖𝐐T𝐀 T ‖ = ‖𝐀T ‖ = ‖𝐀‖，因为 𝐐 T 也是正交的。把这两条事实用于 𝐀 = 𝐔𝚺𝐕T，便是说正交因子什么也不改变，剩下的是 𝚺 的大小，而 𝚺 仅有的非零元素就是各个奇异值：

‖𝐀‖2 = 𝜎2 1 + 𝜎2 2 + ⋯ + 𝜎2 𝑟

The squared size of a matrix is shared out among its channels, and channel 𝑗 holds 𝜎 2 𝑗 of it.

矩阵的平方大小在各通道之间分摊，第 𝑗 个通道占有其中的 𝜎 2 𝑗。

=

𝐀2 𝐔 𝚺2 𝐕 T

figure 20.2. 𝚨2 keeps the two strongest channels and drops the rest (grey), losing 𝜎 2 3 + 𝜎2 4 of the squared size. With 𝐀𝑘 the sum of the first 𝑘 channels, what is discarded, 𝐀 − 𝐀𝑘 , is the sum of the remaining channels, which is itself a singular value decom position with the first 𝑘 singular values set to zero, and so

图 20.2. 𝚨2 保留最强的两个通道而丢弃其余（灰色），损失了平方大小中的 𝜎 2 3 + 𝜎2 4。令 𝐀𝑘 为前 𝑘 个通道之和，则被丢弃的 𝐀 − 𝐀𝑘 就是其余通道之和；它本身也是一个奇异值分解，只不过前 𝑘 个奇异值被置为零，因此

‖𝐀 − 𝐀𝑘 ‖ 2 = 𝜎2 𝑘+1 + ⋯ + 𝜎2 𝑟 . The loss from truncation is the squared size of the channels left out, and the fraction of the squared size that survives is (𝜎2 1 + ⋯ + 𝜎2 𝑘 )/(𝜎2 1 + ⋯ + 𝜎2 𝑟 ). For the head, the first channel alone holds 92 percent of the squared size, and it contains no face. The arithmetic is right and the picture is right; they are measuring different things. Nearly all of the squared size of a photograph is its broad brightness, here a pale mass on a dark ground, and the first channel records that fact, row by row and column by column, as a plaid. The face lives in the departures from the average, which are small numbers, and small numbers squared are smaller still, which is worth remembering when the matrix is a table of data, where the cure is to subtract the average first.

‖𝐀 − 𝐀𝑘 ‖ 2 = 𝜎2 𝑘+1 + ⋯ + 𝜎2 𝑟。截断造成的损失就是被略去的通道的平方大小，而平方大小中保留下来的比例是 (𝜎2 1 + ⋯ + 𝜎2 𝑘 )/(𝜎2 1 + ⋯ + 𝜎2 𝑟)。对那颗头像而言，单是第一个通道就占平方大小的 92%，而其中并没有脸。算术是对的，图画也是对的；它们在度量的不是同一件事。一张照片的平方大小几乎全是它大片的亮度——这里是暗底上的一团浅色——而第一个通道逐行逐列地把这一事实记成格子花纹。脸则存在于对平均值的偏离之中，那些都是小数，而小数平方后更小；当矩阵是一张数据表时，这一点值得记住：办法是先减去平均值。

140

<!-- Image omitted -->


<!-- Page 149 -->
![page 149](images/image-173.png)
![page 149](images/image-174.png)

pr inc ipals

1

1 2

1 5 10 channel as photographed 1

1 2

1 5 10 channel average brightness taken away

figure 20.3. The squared size of the head over its first ten channels, as photographed (left) and with its average brightness removed (right). The first channel holds 92 and 56 percent.

图 20.3. 头像在前十个通道上的平方大小：原样拍摄（左）与去除平均亮度后（右）。第一个通道分别占 92% 和 56%。

best in show
全场最佳

The question can now be put exactly, since a matrix built from 𝑘 channels of any kind has rank at most 𝑘: among all matrices 𝐁 of rank at most 𝑘, which is closest to 𝐀? The best approximation. For every matrix 𝐁 of rank at most 𝑘,

现在可以精确地提出这个问题了，因为由任意种类的 𝑘 个通道构造出的矩阵秩至多为 𝑘：在所有秩至多为 𝑘 的矩阵 𝐁 中，哪一个最接近 𝐀？这就是最佳逼近。对每个秩至多为 𝑘 的矩阵 𝐁，

‖𝐀 − 𝐁‖ ≥ ‖𝐀 − 𝐀𝑘 ‖

Keeping the 𝑘 strongest channels is the best that any matrix of rank 𝑘 can do. Erhard Schmidt proved the theorem in 1907, in the theory of integral equations, and Eckart and Young found it again in 1936 and published it in a journal of psychology, where the people measuring minds had tables of data too large to look at. The proof needs three steps: the columns of a matrix of rank 𝑘 all lie in some subspace of dimension 𝑘; the nearest such a matrix can come to 𝐀 is the matrix of shadows of the columns of 𝐀 on that subspace; and no subspace of dimension 𝑘 catches more of 𝐀 than the span of 𝐮1 , … , 𝐮𝑘 . The first step is a piece of geometry older than any of this.

保留最强的 𝑘 个通道，就是任何秩为 𝑘 的矩阵所能做到的最好结果。埃哈德·施密特于 1907 年在积分方程理论中证明了这一定理，埃卡特和杨于 1936 年重新发现它，并发表在一本心理学杂志上——那些测量心智的人手里的表太大，没法直接看。证明需要三步：秩为 𝑘 的矩阵的各列都落在某个 𝑘 维子空间中；这样的矩阵能最接近 𝐀 时，就是 𝐀 的各列在该子空间上的影子所组成的矩阵；而没有任何 𝑘 维子空间能比 𝐮1 , … , 𝐮𝑘 的张成空间捕捉到更多的 𝐀。第一步是一段比这一切都更古老的几何。

The nearest point. Let 𝑆 be a subspace of ℝ 𝑚 with a basis of perpendicular unit vectors 𝐪1 , … , 𝐪𝑘 ; every subspace has such a basis, since any basis can be straightened into one by the completion step. For a vector 𝐚, let

最近的点。设 𝑆 是 ℝ 𝑚 的一个子空间，具有由互相垂直的单位向量 𝐪1 , … , 𝐪𝑘 组成的基；每个子空间都有这样的基，因为任何基都能通过补全步骤被“扶正”。对向量 𝐚，令

𝐩 = (𝐪1 ⋅ 𝐚) 𝐪1 + ⋯ + (𝐪𝑘 ⋅ 𝐚) 𝐪𝑘 . Then 𝐩 lies in 𝑆, and 𝐚 − 𝐩 is perpendicular to every 𝐪𝑖 , by the computation behind the completion step, and so to every vector of 𝑆. For any 𝐬 in 𝑆, the vector 𝐚 − 𝐬 is the sum of 𝐚 − 𝐩 and 𝐩 − 𝐬, which are perpendicular, and the theorem of Pythagoras gives

𝐩 = (𝐪1 ⋅ 𝐚) 𝐪1 + ⋯ + (𝐪𝑘 ⋅ 𝐚) 𝐪𝑘。于是 𝐩 落在 𝑆 中，而由补全步骤背后的计算，𝐚 − 𝐩 垂直于每一个 𝐪𝑖，从而垂直于 𝑆 中的每个向量。对 𝑆 中任意 𝐬，向量 𝐚 − 𝐬 是 𝐚 − 𝐩 与 𝐩 − 𝐬 之和，二者互相垂直，毕达哥拉斯定理给出

‖𝐚 − 𝐬‖2 = ‖𝐚 − 𝐩‖2 + ‖𝐩 − 𝐬‖2 ≥ ‖𝐚 − 𝐩‖2 .

So 𝐩 is the point of 𝑆 nearest to 𝐚, the foot of the perpendicular, its shadow under a sun shining straight down onto 𝑆. The same theorem gives ‖𝐚‖2 = ‖𝐩‖2 + ‖𝐚 − 𝐩‖2 , and since

所以 𝐩 是 𝑆 中最接近 𝐚 的点，即垂足，也就是阳光直射到 𝑆 上时投下的影子。同一定理给出 ‖𝐚‖2 = ‖𝐩‖2 + ‖𝐚 − 𝐩‖2，而由于

141


<!-- Page 150 -->

chapter 20

the 𝐪𝑖 are perpendicular unit vectors, ‖𝐩‖2 = ∑𝑖 (𝐪𝑖 ⋅ 𝐚)2 . The squared distance from 𝐚 to 𝑆 is therefore ‖𝐚‖2 − 𝑘 ∑ 𝑖=1 (𝐪𝑖 ⋅ 𝐚)2 .

𝐪𝑖 是互相垂直的单位向量，‖𝐩‖2 = ∑𝑖 (𝐪𝑖 ⋅ 𝐚)2。因此 𝐚 到 𝑆 的距离平方为 ‖𝐚‖2 − 𝑘 ∑ 𝑖=1 (𝐪𝑖 ⋅ 𝐚)2。

A matrix of rank 𝑘. Now let 𝐁 have rank at most 𝑘, and suppose 𝑘 is less than the rank of 𝐀, since otherwise 𝐀𝑘 = 𝐀 and there is nothing to prove. The image of 𝐁 has dimension at most 𝑘 and can be enlarged if necessary to a subspace 𝑆 of dimension exactly 𝑘, with perpendicular unit basis 𝐪1 , … , 𝐪𝑘 . Every column 𝐛𝑗 of 𝐁 lies in 𝑆, so by the first step it is no nearer to the column 𝐚𝑗 of 𝐀 than the shadow of 𝐚𝑗 on 𝑆:

秩为 𝑘 的矩阵。现在设 𝐁 的秩至多为 𝑘，并设 𝑘 小于 𝐀 的秩，否则 𝐀𝑘 = 𝐀，便无可证。𝐁 的像维数至多为 𝑘，必要时可扩充为维数恰为 𝑘 的子空间 𝑆，其垂直单位基为 𝐪1 , … , 𝐪𝑘。𝐁 的每一列 𝐛𝑗 都落在 𝑆 中，于是由第一步，它到 𝐀 的列 𝐚𝑗 的距离不会比 𝐚𝑗 在 𝑆 上的影子更近：

‖𝐚𝑗 − 𝐛𝑗 ‖ 2 ≥ ‖𝐚𝑗 ‖ 2 − ∑ 𝑖 (𝐪𝑖 ⋅ 𝐚𝑗 ) 2 .

Added over all the columns, the left side becomes ‖𝐀 − 𝐁‖2 and the right side ‖𝐀‖2 minus the sum of all the (𝐪𝑖 ⋅ 𝐚𝑗 ) 2 . For a fixed 𝑖, the numbers 𝐪𝑖 ⋅ 𝐚𝑗 are the entries of 𝐀 T 𝐪𝑖 , by the row reading, so

对所有列相加，左边成为 ‖𝐀 − 𝐁‖2，右边成为 ‖𝐀‖2 减去所有 (𝐪𝑖 ⋅ 𝐚𝑗 ) 2 之和。对固定的 𝑖，由行的读法，这些数 𝐪𝑖 ⋅ 𝐚𝑗 正是 𝐀 T 𝐪𝑖 的元素，所以

‖𝐀 − 𝐁‖2 ≥ ‖𝐀‖2 − 𝑘 ∑ 𝑖=1 ‖𝐀T 𝐪𝑖 ‖ 2 .

‖𝐀 − 𝐁‖2 ≥ ‖𝐀‖2 − 𝑘 ∑ 𝑖=1 ‖𝐀T 𝐪𝑖 ‖ 2。

What remains is to show that the subtracted sum can never exceed 𝜎 2 1 + ⋯ + 𝜎2 𝑘 . Weights. Transposing the singular value decomposition gives 𝐀 T = 𝐕𝚺T𝐔 T , so that 𝐀 T 𝐪 = ∑ 𝑟 𝑗=1 𝜎𝑗 (𝐮𝑗 ⋅ 𝐪) 𝐯𝑗 , and since the 𝐯𝑗 are perpendicular unit vectors, ‖𝐀T 𝐪‖2 = ∑ 𝑟 𝑗=1 𝜎 2 𝑗 (𝐮𝑗 ⋅ 𝐪)2 . With 𝜎𝑗 = 0 for 𝑗 > 𝑟, this last sum may run over all 𝑚 vectors of the output basis, and below it does. Adding over the 𝐪𝑖 , 𝑘 ∑ 𝑖=1 ‖𝐀T 𝐪𝑖 ‖ 2 = 𝑚 ∑ 𝑗=1 𝜎 2 𝑗 𝑤𝑗 , 𝑤𝑗 = 𝑘 ∑ 𝑖=1 (𝐮𝑗 ⋅ 𝐪𝑖 ) 2 .

剩下要证明的是：被减去的那个和绝不会超过 𝜎 2 1 + ⋯ + 𝜎2 𝑘。权重。把奇异值分解转置得 𝐀 T = 𝐕𝚺T𝐔 T，于是 𝐀 T 𝐪 = ∑ 𝑟 𝑗=1 𝜎𝑗 (𝐮𝑗 ⋅ 𝐪) 𝐯𝑗；由于 𝐯𝑗 是互相垂直的单位向量，‖𝐀T 𝐪‖2 = ∑ 𝑟 𝑗=1 𝜎 2 𝑗 (𝐮𝑗 ⋅ 𝐪)2。因 𝑗 > 𝑟 时 𝜎𝑗 = 0，最后这个和可以对输出基的全部 𝑚 个向量来求，下面正是如此。对 𝐪𝑖 求和：𝑘 ∑ 𝑖=1 ‖𝐀T 𝐪𝑖 ‖ 2 = 𝑚 ∑ 𝑗=1 𝜎 2 𝑗 𝑤𝑗，其中 𝑤𝑗 = 𝑘 ∑ 𝑖=1 (𝐮𝑗 ⋅ 𝐪𝑖 ) 2。

Each weight 𝑤𝑗 is the squared length of the shadow of the unit vector 𝐮𝑗 on 𝑆, by the first step, so 0 ≤ 𝑤𝑗 ≤ 1. The weights add up to exactly 𝑘: since the 𝐮𝑗 form an orthonormal basis of ℝ 𝑚 , the coordinates of each 𝐪𝑖 in that basis are the dot products 𝐮𝑗 ⋅ 𝐪𝑖 , and their squares add up to ‖𝐪𝑖 ‖ 2 = 1; adding over the 𝑘 vectors 𝐪𝑖 gives 𝑘. So the question is how large a sum ∑𝑗 𝜎 2 𝑗 𝑤𝑗 can be when each weight lies between 0 and 1 and the weights total 𝑘. The answer is what anyone handing out 𝑘 units of weight among prizes of decreasing value would guess: a full unit on each of the 𝑘 largest. The check is a subtraction,

由第一步，每个权重 𝑤𝑗 都是单位向量 𝐮𝑗 在 𝑆 上影子的长度平方，所以 0 ≤ 𝑤𝑗 ≤ 1。这些权重之和恰为 𝑘：因为 𝐮𝑗 构成 ℝ 𝑚 的标准正交基，每个 𝐪𝑖 在这组基下的坐标就是点积 𝐮𝑗 ⋅ 𝐪𝑖，而它们的平方和为 ‖𝐪𝑖 ‖ 2 = 1；对 𝑘 个 𝐪𝑖 求和即得 𝑘。于是问题变成：当每个权重都在 0 与 1 之间、且权重总和为 𝑘 时，和 ∑𝑗 𝜎 2 𝑗 𝑤𝑗 能有多大。答案就是任何把 𝑘 个单位权重分给价值递减的奖品的人都会猜到的那样：给最大的 𝑘 个各分整整一个单位。验证就是一个减法，

∑ 𝑗 𝜎 2 𝑗 𝑤𝑗 − ∑ 𝑗≤𝑘 𝜎 2 𝑗 = ∑ 𝑗≤𝑘 𝜎 2 𝑗 (𝑤𝑗 − 1) + ∑ 𝑗>𝑘 𝜎 2 𝑗 𝑤𝑗 ,

∑ 𝑗 𝜎 2 𝑗 𝑤𝑗 − ∑ 𝑗≤𝑘 𝜎 2 𝑗 = ∑ 𝑗≤𝑘 𝜎 2 𝑗 (𝑤𝑗 − 1) + ∑ 𝑗>𝑘 𝜎 2 𝑗 𝑤𝑗，

with each term compared against 𝜎 2 𝑘 . In the first sum 𝑤𝑗 − 1 is not positive and 𝜎 2 𝑗 ≥ 𝜎2 𝑘 , so each term is at most 𝜎 2 𝑘 (𝑤𝑗 − 1); in the second, 𝑤𝑗 is not negative and 𝜎 2 𝑗 ≤ 𝜎2 𝑘 , so each

把每一项都与 𝜎 2 𝑘 比较。在第一个和中，𝑤𝑗 − 1 不为正且 𝜎 2 𝑗 ≥ 𝜎2 𝑘，所以每一项至多为 𝜎 2 𝑘 (𝑤𝑗 − 1)；在第二个和中，𝑤𝑗 不为负且 𝜎 2 𝑗 ≤ 𝜎2 𝑘，所以每一项

142


<!-- Page 151 -->
![page 151](images/image-175.png)
![page 151](images/image-176.png)

pr inc ipals

0.7 0.5 0.4 0.3 0.1 0 1 1 0 0 0 0

a plane 𝑆: total 11.8 the plane of 𝐮1 and 𝐮2 : total 15 figure 20.4. The prizes for 𝑘 = 2 (outlined, values for illustration). A plane claims the fraction 𝑤𝑗 of each, written below; the plane of 𝐮1 and 𝐮2 claims the two largest whole, and no plane claims more.

一个平面 𝑆：总计 11.8；𝐮1 和 𝐮2 所在平面：总计 15。图 20.4. 𝑘 = 2 时的奖品（勾出，数值仅为示例）。一个平面占有每一份的 𝑤𝑗 比例，写在下方；𝐮1 和 𝐮2 的平面把最大的两份整个占有，而没有任何平面能占得更多。

term is at most 𝜎 2 𝑘 𝑤𝑗 . The whole difference is therefore at most 𝜎 2 𝑘 (∑𝑗 𝑤𝑗 − 𝑘), which is zero. The steps together give

至多为 𝜎 2 𝑘 𝑤𝑗。因此整个差值至多为 𝜎 2 𝑘 (∑𝑗 𝑤𝑗 − 𝑘)，即为零。各步合起来给出

‖𝐀 − 𝐁‖2 ≥ ‖𝐀‖2 − (𝜎2 1 + ⋯ + 𝜎2 𝑘 ) = 𝜎2 𝑘+1 + ⋯ + 𝜎2 𝑟 = ‖𝐀 − 𝐀𝑘 ‖ 2 .

‖𝐀 − 𝐁‖2 ≥ ‖𝐀‖2 − (𝜎2 1 + ⋯ + 𝜎2 𝑘 ) = 𝜎2 𝑘+1 + ⋯ + 𝜎2 𝑟 = ‖𝐀 − 𝐀𝑘 ‖ 2。

No matrix of rank 𝑘, however it is built, comes nearer to 𝐀 than its first 𝑘 channels.

无论怎样构造，任何秩为 𝑘 的矩阵都不会比 𝐀 的前 𝑘 个通道更接近 𝐀。

class p icture
课堂图景

Five students take two quizzes, each out of ten, and score

五名学生参加两次测验，每次满分十分，得分如下

( 5 6 ) , ( 6 5 ) , ( 7 7 ) , ( 8 9 ) , ( 9 8 ) .

Each student is a point in the plane, and the class a small cloud (Figure 20.5), not round: it reaches farther along the diagonal, where students do well or badly on both quizzes alike, than across it, where they do better on one than the other. The question is how to find such a shape in a cloud of thousands of points in hundreds of dimensions, where nothing can be drawn. The first move is to find the cloud’s center. For points 𝐱1 , … , 𝐱𝛮 with average 𝐦, and any point 𝐜, 𝛮 ∑ 𝑗=1 ‖𝐱𝑗 − 𝐜‖2 = 𝛮 ∑ 𝑗=1 ‖𝐱𝑗 − 𝐦‖2 + 𝑁 ‖𝐦 − 𝐜‖2 ,

每名学生是平面上的一个点，全班则是一小团点云（图 20.5），并不浑圆：它沿对角线方向延伸得更远——在那里学生两次测验都考得好或都考得差——而横跨对角线的方向则较短，在那里他们一次比另一次好。问题是：在数百维空间中由成千上万点组成的点云里，什么都画不出来，如何找出这样的形状。第一步是找出点云的中心。对平均值为 𝐦 的点 𝐱1 , … , 𝐱𝛮 以及任意点 𝐜，有 𝛮 ∑ 𝑗=1 ‖𝐱𝑗 − 𝐜‖2 = 𝛮 ∑ 𝑗=1 ‖𝐱𝑗 − 𝐦‖2 + 𝑁 ‖𝐦 − 𝐜‖2，

as one sees by writing 𝐱𝑗 − 𝐜 = (𝐱𝑗 − 𝐦) + (𝐦 − 𝐜)and expanding: the cross terms add up to 2(∑𝑗 (𝐱𝑗 − 𝐦)) ⋅ (𝐦 − 𝐜), and the deviations from an average add up to zero. So the single point nearest to the whole cloud, in total squared distance, is its average, and the same argument applied across a line or a plane shows that the best-fitting line or plane passes through the average too. With the average, here (7, 7)T , subtracted from every point, the cloud is centered: its center sits at the origin, through which every subspace passes. The total squared distance of the points from their average is the cloud’s spread.

只要写出 𝐱𝑗 − 𝐜 = (𝐱𝑗 − 𝐦) + (𝐦 − 𝐜) 并展开便可看出：交叉项加起来是 2(∑𝑗 (𝐱𝑗 − 𝐦)) ⋅ (𝐦 − 𝐜)，而对平均值的偏离之和为零。所以在总平方距离意义下，离整团点云最近的单点就是它的平均值；同样的论证用于直线或平面，可知最佳拟合的直线或平面也经过平均值。把平均值（此处为 (7, 7)T）从每个点中减去后，点云就居中了：它的中心位于原点，而每个子空间都经过原点。各点到其平均值的总平方距离就是点云的展布。

143


<!-- Page 152 -->
![page 152](images/image-177.png)

chapter 20

5 5 6 6

7 7

8 8

9 9

quiz 1 𝐮1 𝐮2

figure 20.5. Five students, two quizzes: the best line through the average, and what it leaves out (dashed). The centered points stand as the columns of a matrix, one column per student, as the digit images once stood side by side:

图 20.5. 五名学生，两次测验：经过平均值的最佳直线，以及它所遗漏的部分（虚线）。居中的点作为矩阵的列，一名学生一列，正如先前数字图像并排而立：

𝐀 = \[ −2 −1 0 1 2 −1 −2 0 2 1 \].

The best-fitting line through the center is the sub space of dimension one nearest to all the columns at once, and the proof of the last section found it: the total squared distance from the columns to a line through a unit vector 𝐮 is ‖𝐀‖2 − ‖𝐀T 𝐮‖2 , smallest when ‖𝐀T 𝐮‖ is largest, and that happens at 𝐮 = 𝐮1 . Finding it for this cloud is a computa tion like the one that turned the circle into an ellipse. For 𝐮 = (cos𝑡, sin 𝑡)T the entries of 𝐀 T 𝐮 are the dot products of 𝐮 with the five columns, and the sum of their squares is

经过中心的最佳拟合直线，就是同时最接近所有列的那个一维子空间，上一节的证明已经找到了它：各列到一条经过单位向量 𝐮 的直线的总平方距离为 ‖𝐀‖2 − ‖𝐀T 𝐮‖2，当 ‖𝐀T 𝐮‖ 最大时它最小，而这发生在 𝐮 = 𝐮1 处。对这团点云找出它，是一次与把圆变成椭圆那样的计算。对 𝐮 = (cos𝑡, sin 𝑡)T，𝐀 T 𝐮 的元素就是 𝐮 与五列的点积，其平方和为

10 cos 2 𝑡 + 16 cos𝑡sin 𝑡 + 10 sin2 𝑡 = 10 + 8 sin 2𝑡,

largest, at 18, when 𝑡 = 45∘ , and smallest, at 2, when 𝑡 = 135∘ , so that 𝜎 2 1 = 18 and 𝜎 2 2 = 2, with 𝐮1 = 1 √2 ( 1 1 ) , 𝐮2 = 1 √2 ( −1 1 ) .

在 𝑡 = 45∘ 时最大，为 18；在 𝑡 = 135∘ 时最小，为 2，于是 𝜎 2 1 = 18，𝜎 2 2 = 2，且 𝐮1 = 1 √2 ( 1 1 ) , 𝐮2 = 1 √2 ( −1 1 ) 。

The total spread is 18 + 2 = 20, which is ‖𝐀‖2 , the sum of the squares of the ten entries. The line through the average along 𝐮1 keeps 18 of it, nine tenths, and the perpendicular drops in Figure 20.5 are the tenth it leaves out. The best matrix of rank one, 𝐀1 = 𝜎1𝐮1 𝐯 T 1 , is that line’s record of the class, whose columns are the five shadows, (−1.5, −1.5)T twice, 𝟎, and (1.5, 1.5)T twice, so that the first two students, who split their scores differently, become one point, and so do the last two. It is the truncation that rebuilt the marble head, applied to a table of scores. The directions read plainly. A student’s coordinate along 𝐮1 is (𝑥 + 𝑦)/√2, measured from the average, which is the total score in disguise: the direction of greatest spread is the one a teacher would have chosen by instinct. The coordinate along 𝐮2 is (𝑦 − 𝑥)/√2, which records whether a student did better on the second quiz than on the first, and that carries only a tenth of the spread. Principal components. For any cloud of points in ℝ 𝑑 , centered and set as the columns of a 𝑑 × 𝑁 matrix 𝐀, the left singular vectors 𝐮1 , 𝐮2 , … of 𝐀 are the principal directions of the cloud, and the coordinates of a point along them are its principal components. The best-fitting flat of dimension 𝑘 through the average is the one spanned by 𝐮1 , … , 𝐮𝑘 , and it keeps 𝜎 2 1 + ⋯ + 𝜎2 𝑘 of the spread. This is principal component analysis, whose question, of the lines and planes of closest fit to a cloud of points, Karl Pearson asked in 1901, and whose components Harold Hotelling named in 1933.

总展布为 18 + 2 = 20，即 ‖𝐀‖2，十个元素的平方和。经过平均值、沿 𝐮1 的直线保留了其中 18，即十分之九；图 20.5 中垂直的落差正是它遗漏的十分之一。最佳秩一矩阵 𝐀1 = 𝜎1𝐮1 𝐯 T 1 就是那条直线对全班的记录，其各列是五个影子：(−1.5, −1.5)T 两次、𝟎、(1.5, 1.5)T 两次；于是前两名学生虽然分数分配不同，却变成一个点，最后两名也是如此。这正是重建大理石头像的那种截断，用到了一张分数表上。各个方向一目了然。一名学生沿 𝐮1 的坐标是 (𝑥 + 𝑦)/√2（从平均值量起），这是总分换了个模样：展布最大的方向，正是老师凭直觉就会选择的方向。沿 𝐮2 的坐标是 (𝑦 − 𝑥)/√2，它记录学生第二次测验是否比第一次好，而这只携带十分之一的展布。主成分。对 ℝ 𝑑 中任意一团点云，居中后作为 𝑑 × 𝑁 矩阵 𝐀 的各列，𝐀 的左奇异向量 𝐮1 , 𝐮2 , … 就是点云的主方向，一个点沿它们的坐标就是它的主成分。经过平均值的最佳拟合 𝑘 维平面就是由 𝐮1 , … , 𝐮𝑘 张成的那个，它保留展布中的 𝜎 2 1 + ⋯ + 𝜎2 𝑘。这就是主成分分析：卡尔·皮尔逊于 1901 年提出了关于与点云最接近拟合的直线和平面这一问题，而哈罗德·霍特林于 1933 年为其分量命名。

144


<!-- Page 153 -->
![page 153](images/image-178.png)
![page 153](images/image-179.png)
![page 153](images/image-180.png)

pr inc ipals

𝐔 T 𝑘 𝐔𝑘

784 150 784

figure 20.6. A centered digit, read along the first 150 principal directions, the columns of 𝐔𝑘 , gives 150 latent coordinates, from which 𝐔𝑘 rebuilds its shadow on the best flat.

图 20.6. 一个居中的数字，沿前 150 个主方向（即 𝐔𝑘 的各列）读取，得到 150 个潜在坐标，𝐔𝑘 再由它们在最佳平面上重建其影子。

shorthand
简写

The principal components of a point are a small set of numbers that say almost everything about where it is. For a point 𝐱𝑗 of the cloud they are the dot products 𝐮𝑖 ⋅ (𝐱𝑗 − 𝐦) for 𝑖 = 1, … , 𝑘, and from them the point is rebuilt as

一个点的主成分是一小组数，几乎说尽了它在哪里。对点云中的点 𝐱𝑗，它们是 𝑖 = 1, … , 𝑘 时的点积 𝐮𝑖 ⋅ (𝐱𝑗 − 𝐦)，由它们可把该点重建为

𝐦 + 𝑘 ∑ 𝑖=1 (𝐮𝑖 ⋅ (𝐱𝑗 − 𝐦)) 𝐮𝑖 ,

the shadow of 𝐱𝑗 on the best flat, wrong only by the perpendicular drop that the flat leaves out. These coordinates are not measurements anyone took: nobody graded the five students on total score along the diagonal; the cloud supplied that quantity on its own. Coordinates of this kind are called latent, from the Latin for lying hidden, and the space of them, the flat with its own orthonormal basis, is the cloud’s latent space. The handwritten digits make a cloud in ℝ 784, one point per image. In a commonly

即 𝐱𝑗 在最佳平面上的影子，误差仅在于平面所忽略的垂直落差。这些坐标并不是谁测量出来的：没有人按对角线方向的总分给五名学生打分；是点云自己提供了这个量。这类坐标称为潜在的（latent），源自拉丁语“隐藏着的”，而它们的空间——带有自身标准正交基的那个平面——就是点云的潜在空间。手写数字在 ℝ 784 中构成一团点云，每幅图像一个点。在一种常用的

used collection of such images, about 150 principal directions keep 95 percent of the spread. The remaining six hundred or so dimensions hold the last twentieth, made of smudges, slight differences in pen pressure, and the fine grain of each writer’s hand. A digit is described, nearly in full, by 150 numbers: given a mansion of 784 dimensions, the digits live in a cottage. Word vectors are latent coordinates too: nobody measured them, and a few hundred numbers stand for a word whose counted vector needed a direction for every word of the vocabulary. Compression is a decision about what may go. Truncating to 𝑘 channels discards the directions along which the data barely moves, and keeps those along which it moves most. The decision is often a good one for a second reason as well: noise, the random error in every measurement, tends to spread itself evenly over all the directions there are, while structure concentrates in a few. Truncating to the strongest channels therefore removes much more noise than signal, and a photograph or a table rebuilt from its first channels can be cleaner than the original. The decision can also go wrong, and the marble head showed one way: its first channel, the strongest of all, was a plaid of bands with no face in it, strong because it measured something large and dull. The directions along which a cloud moves most need not be the directions that matter for a given purpose, and the arithmetic cannot tell which are,

这类图像集合中，约 150 个主方向保留了 95% 的展布。其余六百来个维度容纳最后二十分之一，由污迹、笔压的细微差别以及每位书写者笔迹的细密纹理构成。一个数字几乎可以完整地由 150 个数描述：给了 784 维的宅邸，数字却住在小屋里。词向量也是潜在坐标：没有人测量它们，几百个数就代表一个词，而其计数向量曾需要为词表中每个词都留一个方向。压缩就是决定什么可以舍去。截断到 𝑘 个通道，会丢弃数据几乎不动的那些方向，保留它动得最多的那些。这个决定往往还有第二个理由也是好的：噪声，即每次测量中的随机误差，倾向于均匀散布在所有方向上，而结构则集中在少数方向。因此截断到最强的通道所去除的噪声远多于信号，由前几个通道重建的照片或表格可能比原件更干净。这个决定也可能出错，大理石头像就展示了一种情形：它的第一个通道，虽是最强的，却是一片没有脸的条带格子花纹；它之所以强，是因为它测量的是大而钝的东西。点云移动最多的方向，未必就是对某个特定目的重要的方向，而算术无法分辨哪些是，

145


<!-- Page 154 -->

chapter 20

because it is never told the purpose. A network trained to find latent coordinates of its own, with nothing to go on but the data, finds in the simplest case this same flat.

因为它从未被告知目的。一个被训练去寻找自身潜在坐标的网络，除了数据别无所凭，在最简单的情形下找到的正是同一个平面。

146


<!-- Page 155 -->

21
