# Attention
注意力


The bank, which we had passed on our walk along the river that morning, was closed. A reader settles what kind of bank this was only at the end of the sentence. The twelfth word, river, suggests the water, and the sixteenth, closed, suggests a building with a door. The vector that counting carved for bank knows neither word, for it is the vector of every sentence that has bank in it, and it leans toward the vault. To serve this sentence it would have to be set by river, ten words further on, and by closed, fourteen words further on, and by very little in between. No row of the bestiary’s table can do this. A filter three words wide joins each word to its neighbors, and ten layers of such filters pass before anything computed at bank depends on river, and which neighbors count, and by how much, is fixed by the filters’ parameters, the same in every sentence. A stream reading from the left has finished with bank before river arrives, and closed reaches back to bank only through fourteen updates of a single column. A web could join bank to river and to closed directly if someone supplied the edges, though the edges this sentence needs are not the edges of the next, and must be computed from the words.

那天早上我们沿河散步时经过的那家 bank（银行）关门了。读者要到句子末尾才能确定这是哪一种 bank。第十二个词 river 暗示的是水，第十六个词 closed 暗示的是一所有门的建筑。统计为 bank 雕刻出的向量既不知道 river 也不知道 closed，因为它是所有含 bank 句子的向量，而且偏向金库。要服务于这个句子，它就得由十个词之后的 river 和十四个词之后的 closed 来设定，而中间的词几乎不起作用。《动物志》表里的任何一行都做不到这一点。一个三个词宽的滤波器把每个词与它的邻居连接起来，要经过十层这样的滤波器，bank 处算出的东西才会依赖 river；而哪些邻居算数、占多大分量，是由滤波器的参数固定的，在每个句子里都一样。从左往右读的流在 river 到来之前就已经处理完 bank，而 closed 只能通过单列的十四次更新回溯到 bank。如果有谁提供边，一张网可以直接把 bank 连到 river 和 closed；只是这个句子需要的边和下一个句子需要的边不同，必须从词本身算出来。


self-regard

自顾


The plainest way to compute them sets the vectors of the 𝑛 words of a passage side by side as the columns of a matrix 𝐗, and lets word 𝑖 score every word of the passage, itself included, by the dot product: the score of word 𝑗 for word 𝑖 is 𝐱𝑗 ⋅ 𝐱𝑖 , and the scores together form the column 𝐗 T 𝐱𝑖 . Softmax turns that column into a distribution 𝐩𝑖 , a point of the simplex with one entry for each word of the passage. Its entries are the attention weights of word 𝑖, and the new vector of word 𝑖 is the expectation of the passage’s vectors under that distribution,

计算这些边最朴素的方法，是把一段文字中 𝑛 个词的向量并排设为矩阵 𝐗 的各列，让词 𝑖 用点积给这段文字中的每个词（包括它自己）打分：词 𝑗 对词 𝑖 的得分是 𝐱𝑗 ⋅ 𝐱𝑖 ，所有得分合起来构成 𝐗 T 𝐱𝑖 这一列。Softmax 把这一列变成一个分布 𝐩𝑖 ——单纯形上的一个点，这段文字中每个词对应一个条目。这些条目就是词 𝑖 的注意力权重，而词 𝑖 的新向量是这段文字各向量在该分布下的期望，


̂𝐱𝑖 = 𝐗𝐩𝑖 = 𝑝1𝑖 𝐱1 + 𝑝2𝑖 𝐱2 + ⋯ + 𝑝𝑛𝑖 𝐱𝑛 , 𝐩𝑖 = softmax(𝐗T 𝐱𝑖 ).

295 iii · 463


<!-- Page 304 -->
![page 304](images/image-326.png)
![page 304](images/image-327.png)
![page 304](images/image-328.png)
![page 304](images/image-329.png)
![page 304](images/image-330.png)

chapter 39

It is an average of the words of the passage in which the words that align with word 𝑖 count most. The share 𝑝𝑗𝑖 is the attention that word 𝑖 pays to word 𝑗.

它是这段文字中各词的一个平均，其中与词 𝑖 对齐的词权重最大。份额 𝑝𝑗𝑖 就是词 𝑖 投向词 𝑗 的注意力。


water

river

loan, money, rate bank the walk

figure 39.1. Bank (solid) in the toy’s plane, and its new vectors (dashed): turned toward river in the sentence about the walk, and toward the words of money in the sentence about the loan. In the plane where the toy’s eleven words were factored, bank lies 52 degrees from river and 7 from money, and when every word that is not one of the eleven is struck from the sentence about the walk, only bank and river remain, since the toy never met closed. Their scores against bank are 0.73 and 0.28, and the attention weights give 0.61 of the attention of bank to bank itself and 0.39 to river, and the new vector of bank has turned 14 degrees toward river, though it still lies nearer money, at 21 degrees, than river, at 38. In one of the toy’s own sentences, the bank raised the rate on the loan, three words remain, the attention weights divide the attention of bank nearly evenly among them, at 0.31, 0.34 and 0.35, and the new vector turns 5 degrees the other way, to within 2 degrees of money. Each sentence turns the same vector its own way.

图 39.1. 玩具平面中的 bank（实线）及其新向量（虚线）：在关于散步的句子中转向 river，在关于贷款的句子中转向与钱有关的词。在玩具的十一个词被分解的平面里，bank 离 river 52 度、离 money 7 度；当关于散步的句子中不属于这十一个词的词都被划掉后，只剩下 bank 和 river，因为这个玩具从未见过 closed。它们对 bank 的得分是 0.73 和 0.28，注意力权重把 bank 注意力的 0.61 分给 bank 自己、0.39 分给 river，bank 的新向量朝 river 转了 14 度，不过它离 money（21 度）仍比离 river（38 度）更近。在玩具自己的一个句子 the bank raised the rate on the loan 中，剩下三个词，注意力权重把 bank 的注意力几乎均分给它们：0.31、0.34 和 0.35，新向量朝相反方向转了 5 度，到了离 money 不到 2 度之处。每个句子都以自己的方式转动同一个向量。


lock & key

锁与钥匙


𝐱𝑖 𝐖𝑄

𝐖𝛫

𝐖𝑉 𝐪𝑖

𝐤𝑖

𝐯𝑖

figure 39.2. Three matrices take the column of word 𝑖 to its query, its key and its value, each 𝑑 numbers. The toy’s bank moved at all for a reason that does not survive in a real machine. In the sentence about the walk, bank paid the most attention to itself, and only the lengths of the vectors keep that from being a rule. A cosine cannot exceed one, so 𝐱𝑗 ⋅ 𝐱𝑖 ≤ ‖𝐱𝑗 ‖ ‖𝐱𝑖 ‖, and among words whose vectors have the same length none scores higher for word 𝑖 than word 𝑖 itself. In the sentence about the loan, rate and loan outscored bank only because their vectors are a little longer and point nearly the same way. The toy’s vectors are short and its scores small, and at that size softmax is warm enough to leaveriver a share. The vectors of GloVe are not short: there bank has length about 8, its score for itself in the sentence about the walk is 61, and the next highest, from river, is 17, so that bank leaves all the other words together a share of its attention of about 10−19, and its vector does not measurably move. Similarity is the wrong thing to measure in any case. In The ring would not go on the finger because it was too small, the word it has to find ring, and the company that it keeps is nothing like the company of ring. Change small to big, and it must find finger.

图 39.2. 三个矩阵把词 𝑖 的列变成它的查询、键和值，各有 𝑑 个数。玩具的 bank 之所以会动，是出于一个在真实机器中不复存在的理由。在关于散步的句子里，bank 把最多的注意力给了自己，只是由于向量长度的关系，这没有成为一条规律。余弦不可能超过 1，所以 𝐱𝑗 ⋅ 𝐱𝑖 ≤ ‖𝐱𝑗 ‖ ‖𝐱𝑖 ‖；在向量长度相同的词当中，没有谁能比词 𝑖 自己得分更高。在关于贷款的句子里，rate 和 loan 之所以胜过 bank，只因为它们的向量稍长且指向几乎相同的方向。玩具的向量很短、得分很小，在这样的量级上 softmax 足够“温暖”，能给 river 留一份。GloVe 的向量可不短：在那里 bank 的长度约为 8，它在关于散步的句子里对自己的得分是 61，次高的是 river 的 17，于是 bank 留给所有其他词合起来的注意力份额约为 10−19，它的向量几乎不动。无论如何，相似度都是错误的度量。在 The ring would not go on the finger because it was too small 中，it 要找到的词是 ring，而 it 的结伴关系与 ring 的结伴关系毫无相似之处。把 small 改成 big，它就必须找到 finger。


296


<!-- Page 305 -->
![page 305](images/image-331.png)
![page 305](images/image-332.png)
![page 305](images/image-333.png)

attent ion

softmax 𝐊 T 𝐕 𝐪 ̂𝐱

𝐳 𝐩

figure 39.3. One word’s attention: its query is scored against the keys, softmax makes the scores attention weights, and the weights mix the values. In the plainest version each word’s vector did three jobs at once. It was the word looking, as 𝐱𝑖 in the score 𝐱𝑗 ⋅ 𝐱𝑖 ; it was the word looked at, as 𝐱𝑗 ; and it was what the average was made of. The three jobs are now given to three vectors. Word 𝑖 receives a query 𝐪𝑖 = 𝐖𝑄𝐱𝑖 , for what it looks for. Every word 𝑗 receives a key 𝐤𝑗 = 𝐖𝛫𝐱𝑗 , for what it offers to a word that is looking, and a value 𝐯𝑗 = 𝐖𝑉𝐱𝑗 , which is what it hands over to a word that attends to it. With the words, the queries, the keys and the values all columns of 𝑑 numbers, the three matrices are 𝑑 × 𝑑. The score of word 𝑗 for word 𝑖 is 𝐤𝑗 ⋅ 𝐪𝑖 , the attention weights 𝐩𝑖 are the softmax of the column of these scores, and the new vector is the expectation of the values,

图 39.3. 一个词的注意力：它的查询与各个键打分，softmax 把分数变成注意力权重，权重再混合各个值。在最朴素的版本里，每个词的向量同时干三件事：它是“看的”那个词，即得分 𝐱𝑗 ⋅ 𝐱𝑖 中的 𝐱𝑖；它是“被看的”那个词，即 𝐱𝑗；它还是平均值所用的材料。现在这三件事分给三个向量。词 𝑖 得到一个查询 𝐪𝑖 = 𝐖𝑄𝐱𝑖 ，表示它要找什么。每个词 𝑗 得到一个键 𝐤𝑗 = 𝐖𝛫𝐱𝑗 ，表示它向正在寻找的词提供什么；还得到一个值 𝐯𝑗 = 𝐖𝑉𝐱𝑗 ，这是它交给注意到它的词的东西。词、查询、键和值都是 𝑑 个数组成的列，所以三个矩阵都是 𝑑 × 𝑑。词 𝑗 对词 𝑖 的得分是 𝐤𝑗 ⋅ 𝐪𝑖 ，注意力权重 𝐩𝑖 是这些分数那一列的 softmax，而新向量是各值的期望，


̂𝐱𝑖 = 𝑝1𝑖 𝐯1 + 𝑝2𝑖 𝐯2 + ⋯ + 𝑝𝑛𝑖 𝐯𝑛 . A word’s score for itself is now 𝐱 T 𝑖 𝐖T 𝛫 𝐖𝑄 𝐱𝑖 , which has no reason to be the largest. The entries of the three matrices are parameters, set the way every parameter in this book is set, by descent with the rates that backpropagation delivers, and what the queries come to look for and the keys to offer is whatever makes the loss smaller.

̂𝐱𝑖 = 𝑝1𝑖 𝐯1 + 𝑝2𝑖 𝐯2 + ⋯ + 𝑝𝑛𝑖 𝐯𝑛 。一个词对自己的得分现在是 𝐱 T 𝑖 𝐖T 𝛫 𝐖𝑄 𝐱𝑖 ，它没有理由成为最大值。三个矩阵的条目都是参数，设置方式与本书中每个参数一样：用反向传播送来的梯度做下降；查询最终要找什么、键最终要提供什么，完全取决于什么能让损失变小。


r is ing stars

新星


Backpropagation needs one new derivative here, the rate at which the new vector responds to the scores, and it comes out in a form that says what training does. For a single word, its subscript dropped, the scores are 𝑧1 , … , 𝑧𝑛 , the attention weights are 𝐩 = softmax(𝐳), and the new vector is ̂𝐱 = 𝑝1 𝐯1 + ⋯ + 𝑝𝑛 𝐯𝑛 . The derivative of softmax, diag(𝐩) − 𝐩 𝐩T , says that as 𝑧𝑚 grows, 𝑝𝑚 changes at the rate 𝑝𝑚(1 − 𝑝𝑚) and every other 𝑝𝑗 at the rate −𝑝𝑗𝑝𝑚, so that 𝜕 ̂𝐱 𝜕𝑧𝑚 = 𝑝𝑚(1 − 𝑝𝑚) 𝐯𝑚 − ∑ 𝑗≠𝑚 𝑝𝑗𝑝𝑚 𝐯𝑗 = 𝑝𝑚𝐯𝑚 − 𝑝𝑚(𝑝1 𝐯1 + ⋯ + 𝑝𝑛 𝐯𝑛 ) = 𝑝𝑚(𝐯𝑚 − ̂𝐱),

这里反向传播需要一个新的导数：新向量对分数的变化率，它的形式恰好说明了训练在做什么。对单个词（略去下标），分数是 𝑧1 , … , 𝑧𝑛 ，注意力权重是 𝐩 = softmax(𝐳)，新向量是 ̂𝐱 = 𝑝1 𝐯1 + ⋯ + 𝑝𝑛 𝐯𝑛 。softmax 的导数 diag(𝐩) − 𝐩 𝐩T 表明：随着 𝑧𝑚 增长，𝑝𝑚 以 𝑝𝑚(1 − 𝑝𝑚) 的速率变化，其他每个 𝑝𝑗 以 −𝑝𝑗𝑝𝑚 的速率变化，于是 𝜕 ̂𝐱 𝜕𝑧𝑚 = 𝑝𝑚(1 − 𝑝𝑚) 𝐯𝑚 − ∑ 𝑗≠𝑚 𝑝𝑗𝑝𝑚 𝐯𝑗 = 𝑝𝑚𝐯𝑚 − 𝑝𝑚(𝑝1 𝐯1 + ⋯ + 𝑝𝑛 𝐯𝑛 ) = 𝑝𝑚(𝐯𝑚 − ̂𝐱),


the term −𝑝2 𝑚𝐯𝑚 having joined the sum. Raising the score of word 𝑚 pulls the new vector from ̂𝐱 toward that word’s value, at a rate proportional to the attention the word already receives. If \[𝐬\] is the row of sensitivities that backpropagation brings back to ̂𝐱, the rate of the loss in 𝑧𝑚 is the number 𝑝𝑚 \[𝐬\](𝐯𝑚 − ̂𝐱). It is negative when moving the new vector from ̂𝐱 toward 𝐯𝑚 would lower the loss, and then 𝑧𝑚 should rise, and positive when that move would raise the loss, and then it should fall. The score is a dot product, 𝑧𝑚 = 𝐤𝑚 ⋅ 𝐪, in the query with the key for its weights, so its rate in the query is the row 𝐤 T 𝑚 and its rate in the key is the row 𝐪 T . A step of descent on 𝐖𝑄 and 𝐖𝛫, taken for this word alone,

其中 −𝑝2 𝑚𝐯𝑚 这一项已并入求和。提高词 𝑚 的分数，会把新向量从 ̂𝐱 拉向该词的值，拉动的速率正比于该词已经获得的注意力。若 \[𝐬\] 是反向传播带回到 ̂𝐱 的敏感度行向量，则损失对 𝑧𝑚 的变化率就是数 𝑝𝑚 \[𝐬\](𝐯𝑚 − ̂𝐱)。当把新向量从 ̂𝐱 移向 𝐯𝑚 会降低损失时它为负，此时 𝑧𝑚 应当上升；当这一移动会提高损失时它为正，此时 𝑧𝑚 应当下降。分数是点积 𝑧𝑚 = 𝐤𝑚 ⋅ 𝐪，查询中以键为权重，所以它对查询的变化率是行 𝐤 T 𝑚，对键的变化率是行 𝐪 T 。对 𝐖𝑄 和 𝐖𝛫 单独为这个词走的一步下降，


297


<!-- Page 306 -->

chapter 39

therefore adds to its query a multiple of the key of each word whose score should rise and subtracts a multiple of the key of each word whose score should fall, and it pushes those keys toward or away from the query in the same way, though one matrix makes all the keys and none moves alone. The query turns toward the keys of the words that the loss says it should have attended to. Trained machines are found to hold matrices of exactly the kind that it and ring need: in a study of BERT made in 2019, one set of these matrices sent the attention of a pronoun most heavily to the noun it stands for about two times in three.

因此会给它的查询加上每个分数应上升的词的键的某个倍数，减去每个分数应下降的词的键的某个倍数；并以同样的方式把这些键推向或推离查询，尽管所有键都由同一个矩阵生成，没有哪个单独移动。查询会转向损失认为它本应注意的那些词的键。人们发现，训练好的机器确实持有 it 和 ring 所需要的那类矩阵：在 2019 年对 BERT 的一项研究中，其中一组矩阵在大约三分之二的情况下，把一个代词的注意力最重地投向它所指代的那个名词。


speed dat ing

快速约会


For a whole passage the computation is two products of matrices. With the words as the columns of 𝐗, the queries, keys and values are the columns of 𝐐 = 𝐖𝑄𝐗, 𝐊 = 𝐖𝛫𝐗, 𝐕 = 𝐖𝑉𝐗.

对整段文字而言，计算是两次矩阵乘法。把词作为 𝐗 的各列，查询、键和值就是 𝐐 = 𝐖𝑄𝐗、𝐊 = 𝐖𝛫𝐗、𝐕 = 𝐖𝑉𝐗 的各列。


The product 𝐊 T𝐐 is 𝑛 × 𝑛, and its entry in row 𝑗 and column 𝑖 is 𝐤𝑗 ⋅ 𝐪𝑖 , the score of word 𝑗 for word 𝑖. It is a table of dot products of the kind that least squares made from a matrix and its transpose, every key against every query, filled in by one multiplication. Softmax applied to each column makes column 𝑖the attention weights 𝐩𝑖 , and the result multiplied on the left by 𝐕 has for column 𝑖 the product 𝐕𝐩𝑖 , the expectation of the values under that distribution, which is the new vector of word 𝑖. Most papers set the words down as rows rather than columns, and their formulas carry every matrix transposed, with softmax applied along the rows. The table is what the computation costs, and the cost grows as the square of the length of the passage: 𝑛 words need 𝑛 2 scores, each a dot product of 𝑑 numbers, 𝑂(𝑛2 𝑑) multiplications as the passage grows, so that a thousand words need a million scores and a million words need a million million. It is one reason a machine of this kind reads only so many words at a time, though the work is of the kind its chips do best, tables of products filled all at once.

乘积 𝐊 T𝐐 是 𝑛 × 𝑛 的，其第 𝑗 行第 𝑖 列的条目是 𝐤𝑗 ⋅ 𝐪𝑖 ，即词 𝑗 对词 𝑖 的得分。它是一张点积表，与最小二乘用一个矩阵及其转置造出的那类表相同：每个键对每个查询，一次乘法就全部填好。对每一列施加 softmax，第 𝑖 列就成为注意力权重 𝐩𝑖 ；再把结果左乘 𝐕，其第 𝑖 列就是 𝐕𝐩𝑖 ，即各值在该分布下的期望，也就是词 𝑖 的新向量。多数论文把词设为行而不是列，它们的公式里每个矩阵都取了转置，softmax 沿各行施加。这张表就是计算的成本，而成本按段落长度的平方增长：𝑛 个词需要 𝑛 2 个分数，每个是 𝑑 个数的点积，随段落增长需要 𝑂(𝑛2 𝑑) 次乘法，所以一千个词需要一百万个分数，一百万个词则需要一百万个一百万。这是这类机器一次只读这么多词的原因之一，尽管这种工作恰恰是它的芯片最擅长的——一次性填满整张乘积表。


born in translat ion

生于翻译


The idea came from the translating networks of 2014, which wrote the French for an English sentence from a single column. That year Bahdanau, Cho and Bengio wrote, “we conjecture that the use of a fixed-length vector is a bottleneck in improving the performance” of such a system, and they removed it. Their network still wrote the French one word at a time, and before each word it looked back at every word of the English, weighting each by a relevance that a small network of its own computed from that English word, read in its context, and from the French written so far, and that softmax turned into attention weights. Drawn as pictures, those weights showed each French word attending mostly to the English words it translated. Three years later eight researchers, most of them at Google, published a design under the title Attention Is All You Need, which dropped the stream altogether, no column being

这个想法来自 2014 年的翻译网络——它仅凭一列就为一个英语句子写出法语。那一年，Bahdanau、Cho 和 Bengio 写道：“我们推测，使用固定长度的向量是提升此类系统性能的一个瓶颈”，并把它去掉了。他们的网络仍然一次写一个法语词，但在写每个词之前，它会回看英语的每个词，用一个小网络根据该英语词（在其上下文中读取）以及已经写出的法语，算出每个词的相关度并加权，再由 softmax 变成注意力权重。画成图后，这些权重显示每个法语词主要注意它所翻译的那些英语词。三年后，八位研究者（多数在谷歌）以《Attention Is All You Need》为题发表了一种设计，彻底抛弃了流，不再有任何列


298


<!-- Page 307 -->
![page 307](images/image-334.png)
![page 307](images/image-335.png)

attent ion

carried from word to word. The words of the English computed their new vectors from one another all at once, scoring one another by the dot products of queries and keys, and the computation was repeated in layers, with a few other parts beside it. Within a few years nearly every machine that reads or writes language was built around it.

在词与词之间传递。英语的各个词一次性地根据彼此算出新向量，用查询与键的点积互相打分，这一计算按层重复，旁边还配有其他几个部件。几年之内，几乎每一台读写语言的机器都围绕它构建。


the thermostat

恒温器


Each of those scores is a sum of 𝑑 products, and the size of such a sum is known. If the entries of a query and a key behaved like independent random variables with mean 0 and variance 1, a rough model of the start of training, their dot product would have mean 0 and variance 𝑑, and so a typical size of √𝑑, the distance at which a random walk of 𝑑 steps ends from its start. The authors of 2017 made the same computation in a footnote: “assume that the components of 𝑞 and 𝑘 are independent random variables with mean 0 and variance 1.” Their queries and keys had 64 entries, and so their scores were of size about 8. Scores of that size run softmax cold. Three words with scores 8, 0 and −8 receive the attention weights (0.99966, 0.00034, 0.0000001)T , and the first takes everything. The derivative of softmax at those weights, diag(𝐩) − 𝐩 𝐩T , has no entry larger than 0.00034, so a sensitivity that reaches the weights passes almost nothing back to the scores, and through them to the queries, the keys and the matrices that made them. Divided by 8, the scores become 1, 0 and −1, the weights (0.67, 0.24, 0.09)T , and the largest entry of the derivative 0.22, more than six hundred times as large. The rate found for a score explains the difference: each carries the factor 𝑝𝑚, which for the cold weights is near 0 for every word but the first, and for the first the factor 𝐯𝑚 − ̂𝐱 is near zero, since the new vector is already almost that word’s value. Dividing every score by √𝑑 sets the temperature to √𝑑, a temperature raised on purpose by the amount that brings the scores of unrelated queries and keys to a size near 1, where softmax still responds, as starting weights of variance 1/𝑛 bring the first pre-activations of a neuron with 𝑛 inputs to the same size.

这些分数中的每一个都是 𝑑 个乘积之和，而这类和的大小是已知的。若查询和键的各个条目表现得像均值为 0、方差为 1 的独立随机变量——这是训练开始时的大致模型——它们的点积均值就是 0、方差为 𝑑，于是典型大小为 √𝑑，也就是 𝑑 步随机游走终点距起点的距离。2017 年的作者们在一个脚注里做了同样的计算：“假设 𝑞 和 𝑘 的分量是均值为 0、方差为 1 的独立随机变量。”他们的查询和键有 64 个条目，所以分数大小约为 8。这样大小的分数会让 softmax 变得“冰冷”。三个分数为 8、0 和 −8 的词得到注意力权重 (0.99966, 0.00034, 0.0000001)T ，第一个拿走了一切。在这些权重处 softmax 的导数 diag(𝐩) − 𝐩 𝐩T 没有任何条目大于 0.00034，所以到达权重的敏感度几乎传不回分数，更遑论通过它们传到查询、键以及生成它们的矩阵。除以 8 后，分数变成 1、0 和 −1，权重成为 (0.67, 0.24, 0.09)T ，导数的最大条目为 0.22，大了六百多倍。前面为分数求出的变化率解释了差别：每一项都带着因子 𝑝𝑚，在冰冷的权重下，除第一个词外它对每个词都接近 0，而对第一个词，因子 𝐯𝑚 − ̂𝐱 又接近零，因为新向量已经几乎就是该词的值。把每个分数除以 √𝑑，就把温度设为 √𝑑——有意提高的温度，其幅度恰好把不相关的查询和键的分数带到接近 1 的量级，在那里 softmax 仍有反应；正如方差为 1/𝑛 的初始权重，会把一个有 𝑛 个输入的神经元的初始激活前值也带到同样的量级。


one-l iner

一行代码


softmax ( )

figure 39.4. The shapes in the line, for four words and 𝑑 = 2: the values, and the keys on their sides against the queries. Each query’s column of the product holds its word’s scores. With the division the computation is a single line,

图 39.4. 这一行中的各个形状，对四个词、𝑑 = 2：值，以及旁边与查询相比的键。乘积中每个查询所在的列存放着它那个词的分数。有了这个除法，整个计算就是一行，


Attn(𝐐, 𝐊, 𝐕) = 𝐕 softmax( 𝐊 T𝐐 √𝑑 )

with softmax applied to each column. Read from the inside, the line begins with the dot products 𝐤𝑗 ⋅ 𝐪𝑖 and takes them all at once in one product of matrices. It divides them by the size of a random sum, turns each column of them into a distribution with the exponential that Boltzmann used to weigh the states of a gas,

其中 softmax 逐列施加。从里往外读，这一行从点积 𝐤𝑗 ⋅ 𝐪𝑖 开始，并通过一次矩阵乘积把它们全部算出来。它把这些点积除以一个随机和的大小，又把它们的每一列变成一个分布，所用的指数正是玻尔兹曼用来称量气体各状态权重的指数，


299


<!-- Page 308 -->

chapter 39

and takes an expectation by multiplying each distribution by 𝐕. The three matrices of parameters that made 𝐐, 𝐊 and 𝐕 are set by descent, with rates delivered by the chain rule that Leibniz wrote down in 1676, run backward. The line’s second half, an average of values with weights that are positive and sum to one, has the shape of an estimate that Nadaraya and Watson each proposed in 1964: to guess a quantity at a new point, average the values measured at the old points, with weights that sum to one and fall off with distance. A common choice is the bell, with the old point 𝐱𝑗 weighted at the new point 𝐱 in proportion to 𝑒 −‖𝐱−𝐱𝑗 ‖ 2 /2, and attention comes to the same thing whenever the keys have equal lengths. Since ‖𝐤𝑗 − 𝐪‖2 = ‖𝐤𝑗 ‖ 2 + ‖𝐪‖2 − 2 𝐤𝑗 ⋅ 𝐪, the exponential 𝑒 𝐤𝑗 ⋅𝐪

并通过把每个分布乘以 𝐕 来取期望。生成 𝐐、𝐊 和 𝐕 的三个参数矩阵由下降法设定，梯度由莱布尼茨（Leibniz）在 1676 年写下、反向运行的链式法则送来。这一行的后半部分——用正的、和为 1 的权重对值求平均——具有纳达拉亚（Nadaraya）和沃森（Watson）在 1964 年各自提出的估计的形式：要猜测新点处的某个量，就把旧点处测到的值平均起来，权重之和为 1 并随距离衰减。一个常见的选择是钟形：旧点 𝐱𝑗 在新点 𝐱 处的权重正比于 𝑒 −‖𝐱−𝐱𝑗 ‖ 2 /2；只要各键长度相等，注意力就归结为同一件事。由于 ‖𝐤𝑗 − 𝐪‖2 = ‖𝐤𝑗 ‖ 2 + ‖𝐪‖2 − 2 𝐤𝑗 ⋅ 𝐪，指数 𝑒 𝐤𝑗 ⋅𝐪

is 𝑒 −‖𝐤𝑗−𝐪‖2 /2 times factors that are the same for every 𝑗, and softmax divides them away,

等于 𝑒 −‖𝐤𝑗−𝐪‖2 /2 乘以对每个 𝑗 都相同的因子，而 softmax 会把这些因子除掉，


while the division by √𝑑 only widens the bell.

而除以 √𝑑 只是把这只钟加宽。


self-made

自制


𝐀̂ softmax(𝐊T𝐐/√𝑑)

figure 39.5. Weights for averaging, darker for larger: 𝚨̂ for the graph, white where there is no edge, and attention weights for six words, with no zeros. Written as 𝐖𝑉𝐗 softmax(𝐊T𝐐/√𝑑), the line is a round of message passing without the activa tion function. Message passing replaced 𝐇 by 𝜍(𝐖𝐇𝐀)̂ , every node averaging what its neighbors held through a column of 𝐀̂ , a set of weights that are not negative and sum to one, with zeros where there was no edge. The columns of the softmax are sets of weights of the same kind, standing where 𝐀̂ stood. What has changed is where they come from. The graph was supplied with the data and stayed the same whatever the nodes held, whereas the at tention weights are computed from the words, for every pair of words, fresh for every passage, and thrown away when the passage is done, so that every word is joined to every other and the words themselves decide how strongly. The three matrices are the same at every word and in every passage; the weights they produce are not. Since the queries, keys and values all come from one passage, the arrangement is called self-attention: a sentence attending to itself. The bestiary’s table gains a row.

图 39.5. 用于平均的权重，越大越深：图的 𝚨̂ ，没有边处为白色，以及六个词的注意力权重，没有 0。写成 𝐖𝑉𝐗 softmax(𝐊T𝐐/√𝑑)，这一行就是一轮没有激活函数的消息传递。消息传递把 𝐇 替换为 𝜍(𝐖𝐇𝐀)̂ ，每个节点通过 𝐀̂ 的一列平均它的邻居所持有的内容——这是一组非负且和为 1 的权重，没有边处为 0。softmax 的各列正是同一类权重，站在 𝐀̂ 原先的位置上。改变的是它们的来源。图是随数据一同提供的，无论节点持有什么都不变；而注意力权重是从词中算出来的，对每一对词、每一段文字都重新计算，段落结束后就丢弃，于是每个词都与每个其他词相连，强弱由词自己决定。三个矩阵在每个词、每段文字中都相同；它们产生的权重却不同。由于查询、键和值都来自同一段文字，这种安排称为自注意力：一个句子注意它自己。《动物志》的表增加了一行。


habitat zeros equalities commutes with

passage none the same three matrices at every word renumberings of the words

The statue has moved. The vector carved for bank from the whole of the text is the same in every sentence, and attention turns it, sentence by sentence, toward the words that are there. The last entry of the row says what has not changed. Swapping two words is a renumbering, and so in hunter chases stag and stag chases hunter each word receives the same new vector.

雕像移动了。从整篇文本为 bank 雕刻出的向量在每个句子里都相同，而注意力逐句把它转向句子中实际存在的那些词。这一行的最后一条说的是没有改变的东西。交换两个词就是一种重新编号，所以在 hunter chases stag 和 stag chases hunter 中，每个词得到的新向量都相同。


300


<!-- Page 309 -->

40
