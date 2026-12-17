# Strange Numbers
奇异的数

E very rung of the ladder of numbers was reached the same way, by insisting on an operation that the rung below forbade. Subtraction demanded the negatives, division the rationals, and square roots first the irrationals and then 𝑖, which had to be appointed by decree and was called imaginary for centuries before it was accepted as a number in full standing. Each new system kept the laws of arithmetic, though the complex numbers were the first to give something up: they cannot be put in order, since no notion of one complex number exceeding another is compatible with their multiplication. The ladder has many rungs more, and the next is matrices, though not every collection of matrices will do. In a number system any two members can be multiplied, and the product is again a member. By the shape rule, an 𝑚 × 𝑛 matrix times an 𝑚 × 𝑛 matrix is defined only when 𝑚 = 𝑛, and then the product is again 𝑛 × 𝑛. The numbers of the new rung are therefore the square matrices of a fixed size 𝑛 × 𝑛. Rectangular matrices remain in use, but they do not form a number system on their own. The square matrices of size 𝑛 × 𝑛 can be added and subtracted entry by entry, and multiplied by the rule derived from layers acting in sequence. Multiplication is associative, (𝐀𝐁)𝐂 = 𝐀(𝐁𝐂), since both sides apply𝐂, then𝐁, then𝐀to any vector, and it distributes over addition, since a dot product does. The identity matrix 𝐈, with ones on its diagonal and zeros elsewhere, satisfies 𝐈𝐀 = 𝐀 = 𝐀𝐈 for every 𝐀, and so plays the part of 1. The zero matrix 𝐙, all of whose entries are zero, satisfies 𝐀 + 𝐙 = 𝐀 and 𝐀𝐙 = 𝐙 = 𝐙𝐀, and so plays the part of 0. The real numbers appear among the matrices as the multiples 𝑐𝐈, which add and multiply as the numbers 𝑐 do. Because a square matrix can be multiplied by itself, it has powers, 𝐀 2 = 𝐀𝐀, 𝐀 3 = 𝐀𝐀𝐀, and so on, with 𝐀 0 = 𝐈, and associativity gives the exponent law 𝐀 𝑗𝐀 𝑘 = 𝐀𝑗+𝑘 just as for numbers. A negative power requires more: a matrix 𝐀 −1 with 𝐀𝐀−1 = 𝐈 = 𝐀−1𝐀, the analogue of a reciprocal. Every nonzero number has a reciprocal, and it is natural to expect the same of every nonzero matrix. Commutativity is another matter, and a product already computed in full puts it to the test: \[ 1 2 3 4 \] \[ 5 6 7 8 \] = \[ 19 22 43 50 \].

数字之梯的每一级横档都是以同一种方式到达的：坚持一种下一级所禁止的运算。减法要求出负数，除法要求出有理数，平方根先要求出无理数，随后要求出 𝑖——它只能靠法令任命，在被称为“虚数”数百年之后，才被接纳为具有完整身份的数。每一个新体系都保留了算术定律，尽管复数是最先有所舍弃的：它们无法排成顺序，因为没有任何“一个复数大于另一个”的观念能与它们的乘法相容。这架梯子还有许多横档，下一档是矩阵，不过并非任何矩阵集合都行。在一个数系中，任意两个成员都可以相乘，且乘积仍是成员。按形状规则，一个 𝑚 × 𝑛 矩阵乘一个 𝑚 × 𝑛 矩阵只有在 𝑚 = 𝑛 时才有定义，此时乘积仍是 𝑛 × 𝑛。因此新一档的数就是固定大小 𝑛 × 𝑛 的方阵。矩形矩阵仍在使用，但它们自身并不构成数系。大小为 𝑛 × 𝑛 的方阵可以逐元素相加相减，并按从各层依次作用推导出的规则相乘。乘法满足结合律，(𝐀𝐁)𝐂 = 𝐀(𝐁𝐂)，因为两边对任意向量都是先施 𝐂，再施 𝐁，最后施 𝐀；它也满足对加法的分配律，因为点积满足。单位矩阵 𝐈 对角线上为一、其余处为零，对每个 𝐀 满足 𝐈𝐀 = 𝐀 = 𝐀𝐈，因此扮演 1 的角色。零矩阵 𝐙 所有元素皆为零，满足 𝐀 + 𝐙 = 𝐀 以及 𝐀𝐙 = 𝐙 = 𝐙𝐀，因此扮演 0 的角色。实数作为倍数 𝑐𝐈 出现在矩阵之中，其加减乘与数 𝑐 的加减乘一样。由于方阵可以自乘，它有幂：𝐀 2 = 𝐀𝐀，𝐀 3 = 𝐀𝐀𝐀，如此等等，且 𝐀 0 = 𝐈；结合律给出指数律 𝐀 𝑗𝐀 𝑘 = 𝐀𝑗+𝑘，与数的情形一样。负幂需要更多东西：一个矩阵 𝐀 −1 满足 𝐀𝐀−1 = 𝐈 = 𝐀−1𝐀，即倒数的对应物。每个非零数都有倒数，于是自然期待每个非零矩阵也有。交换律则是另一回事，一个已经完整算出的乘积正好检验它：\[ 1 2 3 4 \] \[ 5 6 7 8 \] = \[ 19 22 43 50 \]。

97 xiv · 685


<!-- Page 106 -->

chapter 15

In the other order the same two matrices give

换一种顺序，同样这两个矩阵给出

\[ 5 6 7 8 \] \[ 1 2 3 4 \] = \[ 5 + 18 10 + 24 7 + 24 14 + 32 \] = \[ 23 34 31 46 \].

The answers differ: for matrices, 𝐀𝐁 ≠ 𝐁𝐀 in general, and the rule that 3 ⋅ 5 = 5 ⋅ 3, used so constantly that it goes unnoticed, no longer holds. The matrices give up commutativity, as the complex numbers gave up order.

答案不同：对矩阵而言，一般有 𝐀𝐁 ≠ 𝐁𝐀，而那条 3 ⋅ 5 = 5 ⋅ 3 的规则——用得太频繁以至于无人留意——不再成立。矩阵放弃了交换律，正如复数放弃了顺序。

the zoo
动物园

Some square matrices are known by where their zeros sit.

有些方阵因其零元素所在的位置而知名。

diagonal upper lower

figure 15.1. Diagonal, upper triangular, lower triangular. White cells are zeros; grey cells may hold anything. Diagonal. A square matrix is diagonal if every entry off the main diagonal is zero:

图 15.1. 对角、上三角、下三角。白色格子是零；灰色格子可以放任何东西。对角。若一个方阵主对角线之外的每个元素都是零，它就是对角的：

𝐃 = \[ 𝑑1 ⋱ 𝑑𝑛 \],

with the blank entries understood to be zero. The iden tity 𝐈is diagonal, with every 𝑑𝑖 = 1. Applied to a vector, 𝐃 multiplies each coordinate by its own factor, (𝐃𝐱)𝑖 = 𝑑𝑖 𝑥𝑖 , with no mixing between coordinates. The product of two diagonal matrices is the diagonal matrix of the products of their diagonal entries, so diagonal matrices commute with one another. If no 𝑑𝑖 is zero, the diagonal matrix with entries 1/𝑑1 , … , 1/𝑑𝑛 multiplies 𝐃, in either order, to give𝐈, and so it is 𝐃 −1. A diagonal matrix is in effect a list of 𝑛 ordinary numbers, each acting on its own coordinate, and much of what follows, the singular value decomposition above all, is an effort to reduce other matrices to this form. Triangular. A square matrix is upper triangular if every entry below the diagonal is zero, and lower triangular if every entry above the diagonal is zero:

空白处理解为零。单位矩阵 𝐈 是对角的，每个 𝑑𝑖 = 1。作用于向量时，𝐃 把每个坐标乘以它自己的因子，(𝐃𝐱)𝑖 = 𝑑𝑖 𝑥𝑖 ，坐标之间毫不混合。两个对角矩阵的乘积是对角元素分别相乘所得的对角矩阵，所以对角矩阵彼此可交换。若没有 𝑑𝑖 为零，则元素为 1/𝑑1 , … , 1/𝑑𝑛 的对角矩阵无论从左还是从右乘 𝐃 都得到 𝐈，因此它就是 𝐃 −1。对角矩阵实质上是 𝑛 个普通数的列表，每个只作用于自己的坐标，而下文许多内容——尤其是奇异值分解——都是把其他矩阵化归为这种形式的努力。三角。若一个方阵对角线下方每个元素都是零，它就是上三角的；若对角线上方每个元素都是零，它就是下三角的：

\[ 2 7 1 0 3 8 0 0 5 \] \[ 2 0 0 7 3 0 1 8 5 \].

The product of two upper triangular matrices is upper triangular. For an entry (𝑖, 𝑗) below the diagonal, so that 𝑖 > 𝑗, the row 𝑖 of the left factor is zero in its first 𝑖 − 1 places and the column 𝑗 of the right factor is zero after its first 𝑗 places; since 𝑗 < 𝑖, every term of their dot product contains a zero. The same argument serves for lower triangular matrices, and a diagonal matrix is both upper and lower triangular.

两个上三角矩阵的乘积仍是上三角的。对于对角线下方的一个元素 (𝑖, 𝑗)，即 𝑖 > 𝑗，左因子的第 𝑖 行在其前 𝑖 − 1 个位置为零，右因子的第 𝑗 列在其前 𝑗 个位置之后为零；由于 𝑗 < 𝑖，它们点积的每一项都含有一个零。同样的论证适用于下三角矩阵，而对角矩阵既是上三角也是下三角。

fl ip s ide
翻转

98


<!-- Page 107 -->
![page 107](images/image-112.png)

strange numbers

𝐀 𝐀 T symmetric

figure 15.2. Transposing reflects the array across its main diagonal; the greys track the entries 1, … , 6. The transpose of an 𝑚 × 𝑛 matrix 𝐀 is the 𝑛 × 𝑚 matrix 𝐀 T whose rows are the columns of 𝐀:

图 15.2. 转置把阵列沿主对角线作反射；灰色追踪元素 1, … , 6。𝑚 × 𝑛 矩阵 𝐀 的转置是 𝑛 × 𝑚 矩阵 𝐀 T，其各行是 𝐀 的各列：

(𝐀T )𝑖𝑗 = 𝑎𝑗𝑖, \[ 1 2 3 4 5 6 \] T = \[ 1 4 2 5 3 6 \].

Transposing reflects the array across its main diagonal: each diagonal entry 𝑎𝑖𝑖 stays in place, and each other entry exchanges places with its mirror image. Transposing twice returns the original matrix, (𝐀T ) T = 𝐀. A square matrix equal to its own transpose is symmetric. The transpose finds its first use with vectors. A vector 𝐮 with 𝑛 entries is a single column, an 𝑛 × 1 matrix, and its transpose 𝐮 T is the same entries written as a row, a 1 × 𝑛 matrix: this is what the small T on a sideways column has meant all along. Two vectors can now be multiplied as matrices, in two orders.

转置把阵列沿主对角线反射：每个对角元素 𝑎𝑖𝑖 留在原位，其余每个元素都与它的镜像交换位置。转置两次回到原矩阵，(𝐀T ) T = 𝐀。等于自身转置的方阵是对称的。转置最先在向量上派上用场。一个含 𝑛 个分量的向量 𝐮 是单独一列，即 𝑛 × 1 矩阵，而它的转置 𝐮 T 是同样分量写成一行，即 1 × 𝑛 矩阵：我一直以来写在横躺的列旁边那个小小的 T，意思就是这个。现在两个向量可以作为矩阵相乘，有两种顺序。

= 𝐮 T 𝐯

= 𝐮𝐯T

figure 15.3. Row times column is one number; column times row, a full matrix. Inner product. Row times column. For 𝐮 and 𝐯 with 𝑛 entries each, the shape rule gives(1 × 𝑛)(𝑛 × 1) = (1 × 1), a single number:

图 15.3. 行乘列是一个数；列乘行是一个完整的矩阵。内积。行乘列。对于各有 𝑛 个分量的 𝐮 和 𝐯，形状规则给出 (1 × 𝑛)(𝑛 × 1) = (1 × 1)，即一个数：

𝐮 T 𝐯 = 𝑢1 𝑣1 + 𝑢2 𝑣2 + ⋯ + 𝑢𝑛 𝑣𝑛 = 𝐮 ⋅ 𝐯.

The dot product is a matrix product, often called the inner product when written this way, and each entry of a matrix product 𝐀𝐁 is one: row 𝑖 of 𝐀 against column 𝑗 of 𝐁.

点积就是一种矩阵乘积，这样写时常称为内积，而矩阵乘积 𝐀𝐁 的每个元素都是一次点积：𝐀 的第 𝑖 行对 𝐁 的第 𝑗 列。

Outer product. Column times row. Now 𝐮 may have 𝑚 entries and 𝐯 may have 𝑛, and the shape rule gives (𝑚 × 1)(1 × 𝑛) = (𝑚 × 𝑛), a matrix whose entry in row 𝑖 and column 𝑗 is the single product 𝑢𝑖 𝑣𝑗 :

外积。列乘行。现在 𝐮 可以有 𝑚 个分量，𝐯 可以有 𝑛 个，形状规则给出 (𝑚 × 1)(1 × 𝑛) = (𝑚 × 𝑛)，即一个矩阵，其第 𝑖 行第 𝑗 列的元素是单独的乘积 𝑢𝑖 𝑣𝑗 ：

( 1 2 3 ) \[4 5\] = \[ 4 5 8 10 12 15 \].

This is theouter product 𝐮𝐯T . Each row of it is a multiple of the row𝐯 T , and each column a multiple of the column 𝐮, so that its 𝑚𝑛 entries are determined by 𝑚 + 𝑛 numbers. Outer products are the thinnest nonzero matrices, and the blame that backpropagation assigns to the weights of a layer turns out to be an outer product. When 𝐮 and 𝐯 have the same size, both products are defined. Row times column is a number; column times row is a matrix. Long multiplication fills in an outer product too: the products of each digit of one number with each digit of the other make up the outer product of their two lists of digits, which the method then adds up place by place along its diagonals, and in base two, where every entry is a 0 or a 1, Napier laid that outer product out with counters on a chessboard.

这就是外积 𝐮𝐯T 。它的每一行都是行 𝐯 T 的倍数，每一列都是列 𝐮 的倍数，于是它的 𝑚𝑛 个元素由 𝑚 + 𝑛 个数决定。外积是最“薄”的非零矩阵，而反向传播归咎于一层权重的那个东西，结果正是一个外积。当 𝐮 和 𝐯 大小相同时，两种乘积都有定义。行乘列是一个数；列乘行是一个矩阵。竖式乘法也填出一个外积：一个数每位数字与另一个数每位数字的乘积，构成它们两串数字的外积，该方法随后沿对角线按位相加；在二进制中每个元素非 0 即 1，纳皮尔用棋盘上的筹码把那个外积铺开摆好。

99


<!-- Page 108 -->
![page 108](images/image-113.png)
![page 108](images/image-114.png)
![page 108](images/image-115.png)
![page 108](images/image-116.png)

chapter 15

𝐁

𝐀 𝐀𝐁 𝐀 T

𝐁 T (𝐀𝐁)T

figure 15.4. (𝚨𝚩)T = 𝚩T𝚨 T in shapes. One dot product is entry (2, 3) of 𝚨𝚩 and entry (3, 2) of 𝚩 T𝚨 T .

图 15.4. (𝚨𝚩)T = 𝚩T𝚨 T 在形状上成立。一个点积同时是 𝚨𝚩 的第 (2, 3) 个元素和 𝚩 T𝚨 T 的第 (3, 2) 个元素。

A reversal. The transpose of a product reverses the order of the factors. For any matrices 𝐀 and 𝐁 whose product is defined,

反转。乘积的转置把因子的顺序颠倒过来。对于乘积有定义的任意矩阵 𝐀 和 𝐁，

(𝐀𝐁)T = 𝐁T𝐀 T . On the matrices from the start of the chapter,

(𝐀𝐁)T = 𝐁T𝐀 T 。对于本章开头那两个矩阵，

(𝐀𝐁)T = \[ 19 43 22 50 \], 𝐁T𝐀 T = \[ 5 7 6 8 \] \[ 1 3 2 4 \] = \[ 19 43 22 50 \],

while 𝐀 T𝐁 T is the transpose of 𝐁𝐀 instead. The shape rule shows that no other order could work in general: if 𝐀 is 𝑚 × 𝑛 and 𝐁 is 𝑛 × 𝑝, then (𝐀𝐁)T is 𝑝 × 𝑚; the product 𝐁 T𝐀 T is(𝑝 × 𝑛)(𝑛 × 𝑚), which is defined and has that shape; and 𝐀 T𝐁 T is(𝑛 × 𝑚)(𝑝 × 𝑛), which is not defined unless 𝑚 = 𝑝. The rule itself can be checked entry by entry in a few lines, a check that confirms the reversal without explaining it.

而 𝐀 T𝐁 T 则是 𝐁𝐀 的转置。形状规则表明，一般而言不可能有别的顺序：若 𝐀 是 𝑚 × 𝑛，𝐁 是 𝑛 × 𝑝，则 (𝐀𝐁)T 是 𝑝 × 𝑚；乘积 𝐁 T𝐀 T 是 (𝑝 × 𝑛)(𝑛 × 𝑚)，有定义且具有该形状；而 𝐀 T𝐁 T 是 (𝑛 × 𝑚)(𝑝 × 𝑛)，除非 𝑚 = 𝑝 否则无定义。这条规则本身可以用几行逐元素检验，这种检验确认了反转，却没有解释它。

i spy
我看见

Consider the 2 × 2 matrix 𝐉 = \[ 0 −1 1 0 \].

考虑 2 × 2 矩阵 𝐉 = \[ 0 −1 1 0 \]。

Squared with care, entry by entry, it yields four dot products: row one against column one gives 0 ⋅ 0 + (−1) ⋅ 1 = −1; row one against column two gives 0 ⋅ (−1) + (−1) ⋅ 0 = 0; row two against column one gives 1 ⋅ 0 + 0 ⋅ 1 = 0; and row two against column two gives 1 ⋅ (−1) + 0 ⋅ 0 = −1. Assembled,

小心地逐元素平方，它给出四个点积：第一行对第一列给出 0 ⋅ 0 + (−1) ⋅ 1 = −1；第一行对第二列给出 0 ⋅ (−1) + (−1) ⋅ 0 = 0；第二行对第一列给出 1 ⋅ 0 + 0 ⋅ 1 = 0；第二行对第二列给出 1 ⋅ (−1) + 0 ⋅ 0 = −1。组装起来，

𝐉 2 = \[ −1 0 0 −1 \] = −𝐈,

and −𝐈 plays the part of −1 among matrices. On the ladder the number 𝑖 with 𝑖 2 = −1 had to be appointed by decree, since no real number squares to a negative. Among the 2 × 2 matrices no decree is needed: 𝐉 squares to −𝐈, and its entries are the ordinary integers 0, 1, and −1.

而 −𝐈 在矩阵中扮演 −1 的角色。在这架梯子上，满足 𝑖 2 = −1 的数 𝑖 曾不得不靠法令任命，因为没有实数的平方为负。在 2 × 2 矩阵中无需法令：𝐉 的平方是 −𝐈，而它的元素只是普通的整数 0、1 和 −1。

The cycle. The powers of 𝐉 repeat with period four,

循环。𝐉 的各次幂以四为周期重复，

𝐉 0 = 𝐈, 𝐉1 = 𝐉, 𝐉2 = −𝐈, 𝐉3 = −𝐉, 𝐉4 = 𝐈,

100


<!-- Page 109 -->

strange numbers

𝚰 1 𝐉 𝑖

−𝚰 −1 −𝐉 −𝑖 figure 15.5. The powers of 𝐉 turn a unit square and its winking face (grey, dashed) a quarter at a time, as 𝑖, −1 and −𝑖 turn the number 1.

−𝚰 −1 −𝐉 −𝑖 图 15.5. 𝐉 的各次幂每次把单位正方形及其眨眼的表情（灰色虚线）转过四分之一圈，正如 𝑖、−1 和 −𝑖 转动数 1。

matching the powers 1, 𝑖, −1, −𝑖 of 𝑖. The power 𝐉 𝑘 depends only on the remainder when 𝑘 is divided by four, so that 𝐉 17 = 𝐉 for the same reason that 𝑖 17 = 𝑖.

与 𝑖 的各次幂 1、𝑖、−1、−𝑖 一一对应。幂 𝐉 𝑘 只取决于 𝑘 除以四的余数，所以 𝐉 17 = 𝐉，其理由与 𝑖 17 = 𝑖 相同。

The complex numbers, found. The agreement extends beyond powers, once each complex number 𝑎 + 𝑏𝑖 is assigned the matrix

找到了复数。一旦给每个复数 𝑎 + 𝑏𝑖 指派矩阵，这种一致便超出幂的范围：

𝑎𝐈 + 𝑏𝐉 = \[ 𝑎 −𝑏 𝑏 𝑎 \].

Sums correspond to sums, since matrices add entry by entry. Products correspond to products: expanding with the distributive law, and using 𝐈𝐉 = 𝐉𝐈 = 𝐉 and 𝐉 2 = −𝐈,

和对应于和，因为矩阵逐元素相加。积对应于积：用分配律展开，并利用 𝐈𝐉 = 𝐉𝐈 = 𝐉 和 𝐉 2 = −𝐈，

(𝑎𝐈 + 𝑏𝐉)(𝑐𝐈 + 𝑑𝐉) = 𝑎𝑐𝐈 + 𝑎𝑑𝐉 + 𝑏𝑐𝐉 + 𝑏𝑑𝐉2 = (𝑎𝑐 − 𝑏𝑑) 𝐈 + (𝑎𝑑 + 𝑏𝑐) 𝐉,

while for complex numbers

而对于复数，

(𝑎 + 𝑏𝑖)(𝑐 + 𝑑𝑖) = (𝑎𝑐 − 𝑏𝑑) + (𝑎𝑑 + 𝑏𝑐) 𝑖.

The two computations agree line for line, and the matrices 𝑎𝐈 + 𝑏𝐉 form an exact copy of the complex numbers, sum for sum and product for product, a two-parameter family inside the four-parameter family of all 2 × 2 matrices. Any two matrices in the copy commute, as 𝐈 and 𝐉 commute with each other, and so commutativity, which fails for matrices in general, holds within it. The complex numbers, until now the top rung of the ladder, sit inside the 2 × 2 matrices; multiplying by 𝑖 turns the plane a quarter turn, and the exponential shows 𝐉 doing the same to vectors in the plane.

两种计算逐行吻合，而矩阵 𝑎𝐈 + 𝑏𝐉 构成复数的一份精确副本，和对应和、积对应积，它是全部 2 × 2 矩阵这个四参数族中的一个双参数族。这个副本中任意两个矩阵都可交换，因为 𝐈 与 𝐉 彼此可交换，于是对一般矩阵失效的交换律在这里成立。复数——迄今为止梯子的最高一档——坐在 2 × 2 矩阵之中；乘以 𝑖 把平面转过四分之一圈，而指数函数显示 𝐉 对平面中的向量做同样的事。

second help ing
第二份

The exponential was built from a series,

指数函数是由一个级数构造出来的，

𝑒 𝑥 = 1 + 𝑥 + 𝑥 2 2! + 𝑥 3 3! + ⋯ ,

101


<!-- Page 110 -->
![page 110](images/image-118.png)

chapter 15

and nothing in it asked that the input be a real number; fed 𝑖𝑥, it gave Euler’s formula. The series uses only addition, multiplication by numbers, and powers, and square matrices have all three.

其中没有任何东西要求输入必须是实数；喂给它 𝑖𝑥，它就给出了欧拉公式。这个级数只用到加法、乘以数和乘幂，而方阵三者俱全。

The matrix exponential. For a square matrix 𝐀, the matrix exponential is

矩阵指数。对于方阵 𝐀，矩阵指数是

𝑒 𝚨 = 𝐈 + 𝐀 + 𝐀 2 2! + 𝐀 3 3! + ⋯ = ∞ ∑ 𝑘=0 𝐀 𝑘 𝑘! ,

with the identity 𝐈 in place of 1. Each entry of 𝑒 𝚨 is an infinite sum of numbers, and that sum converges for every square matrix 𝐀. For 𝐀 of size 𝑛 × 𝑛, with 𝑐 the largest absolute value among its entries, an entry of 𝐀 2 is a dot product of 𝑛 terms, each at most 𝑐 2 in absolute value, so the entry is at most 𝑛𝑐 2 in absolute value, and by the same argument, repeated, every entry of 𝐀 𝑘 is at most 𝑛 𝑘−1 𝑐 𝑘 ≤ (𝑛𝑐)𝑘 in absolute value. The 𝑘-th term of each entry’s sum is therefore no larger in absolute value than (𝑛𝑐)𝑘 /𝑘!, the 𝑘-th term of the series for the ordinary number 𝑒 𝑛𝑐, and a series whose terms are bounded in this way by those of a convergent series of positive terms converges. The factorials in the denominators overwhelm the powers in the numerators, for matrices as for numbers. Two cases are easy: every power of the zero matrix beyond the zeroth is 𝐙, so 𝑒 𝚭 = 𝐈, as 𝑒 0 = 1. The powers of a diagonal matrix 𝐃 are diagonal, with entries 𝑑 𝑘 𝑖 , so 𝑒 𝐃 is the diagonal matrix with entries 𝑒 𝑑1 , … , 𝑒 𝑑𝑛 . One familiar law requires care: for numbers 𝑒 𝑎+𝑏 = 𝑒 𝑎 𝑒 𝑏 , and for matrices the same law holds when 𝐀𝐁 = 𝐁𝐀 but fails in general, since already the expansion (𝐀+𝐁)2 = 𝐀2+𝐀𝐁+𝐁𝐀+𝐁2 cannot be written as 𝐀 2+2𝐀𝐁+𝐁2

其中用单位矩阵 𝐈 代替 1。𝑒 𝚨 的每个元素都是数的无穷和，且对任意方阵 𝐀 该和都收敛。对于大小为 𝑛 × 𝑛 的 𝐀，设 𝑐 是其元素中绝对值最大者，则 𝐀 2 的一个元素是 𝑛 项的点积，每项绝对值至多 𝑐 2 ，故该元素绝对值至多 𝑛𝑐 2 ；同样的论证反复使用，𝐀 𝑘 的每个元素绝对值至多 𝑛 𝑘−1 𝑐 𝑘 ≤ (𝑛𝑐)𝑘 。因此每个元素的和式中第 𝑘 项的绝对值不超过 (𝑛𝑐)𝑘 /𝑘!，即普通数 𝑒 𝑛𝑐 的级数的第 𝑘 项；而一个级数的各项若以这种方式被某个正项收敛级数的各项所界定，它就收敛。分母中的阶乘压倒分子中的幂，矩阵与数皆然。两种情形很平凡：零矩阵除零次幂外的每次幂都是 𝐙，所以 𝑒 𝚭 = 𝐈，正如 𝑒 0 = 1。对角矩阵 𝐃 的各次幂仍是对角的，元素为 𝑑 𝑘 𝑖 ，故 𝑒 𝐃 是元素为 𝑒 𝑑1 , … , 𝑒 𝑑𝑛 的对角矩阵。一条熟悉的定律需谨慎对待：对数有 𝑒 𝑎+𝑏 = 𝑒 𝑎 𝑒 𝑏 ，对矩阵当 𝐀𝐁 = 𝐁𝐀 时同一定律成立，但一般不成立，因为连展开式 (𝐀+𝐁)2 = 𝐀2+𝐀𝐁+𝐁𝐀+𝐁2 都不能写成 𝐀 2+2𝐀𝐁+𝐁2

unless 𝐀𝐁 and 𝐁𝐀 agree. Euler’s formula, for matrices. Fed 𝐉𝜃, for a real number 𝜃, the series sorts itself: since (𝐉𝜃)𝑘 = 𝜃𝑘 𝐉 𝑘 and the powers of 𝐉 cycle through 𝐈, 𝐉, −𝐈, −𝐉, the even powers contribute multiples of 𝐈 and the odd powers multiples of 𝐉:

除非 𝐀𝐁 与 𝐁𝐀 相等。矩阵的欧拉公式。喂给 𝐉𝜃（𝜃 为实数）时，级数自行归类：由于 (𝐉𝜃)𝑘 = 𝜃𝑘 𝐉 𝑘 ，而 𝐉 的各次幂在 𝐈、𝐉、−𝐈、−𝐉 间循环，偶次幂贡献 𝐈 的倍数，奇次幂贡献 𝐉 的倍数：

𝑒 𝐉𝜃 = (1 − 𝜃 2 2! + 𝜃 4 4! − ⋯)𝐈 + (𝜃 − 𝜃 3 3! + 𝜃 5 5! − ⋯)𝐉.

The two series in parentheses are those for cosine and sine, and so

括号里的两个级数正是余弦和正弦的级数，于是

𝑒 𝐉𝜃 = (cos 𝜃) 𝐈 + (sin 𝜃) 𝐉 = \[ cos 𝜃 − sin 𝜃 sin 𝜃 cos 𝜃 \]

This is 𝑒 𝑖𝜃 = cos 𝜃 + 𝑖sin 𝜃 written in the matrix copy of the complex numbers: the same equation, in a new number system. What this matrix does to the plane can be read from its columns. With 𝐞1 = (1, 0)T and 𝐞2 = (0, 1)T , the first column of 𝑒 𝐉𝜃 is the image of 𝐞1 , the point (cos 𝜃, sin 𝜃)T on the unit circle at angle 𝜃, and the second column is the image of 𝐞2 , the point (− sin 𝜃, cos 𝜃)T , which is 𝐞2 turned by the same angle (Figure 15.6). Every vector 𝐱 = 𝑥1 𝐞1 + 𝑥2 𝐞2 is sent to

这就是写在复数的矩阵副本中的 𝑒 𝑖𝜃 = cos 𝜃 + 𝑖sin 𝜃：同一个等式，换了一个数系。这个矩阵对平面做了什么，可以从它的各列读出来。取 𝐞1 = (1, 0)T 和 𝐞2 = (0, 1)T ，𝑒 𝐉𝜃 的第一列是 𝐞1 的像，即单位圆上角度为 𝜃 的点 (cos 𝜃, sin 𝜃)T；第二列是 𝐞2 的像，即点 (− sin 𝜃, cos 𝜃)T ，也就是 𝐞2 转过同一角度所得（图 15.6）。每个向量 𝐱 = 𝑥1 𝐞1 + 𝑥2 𝐞2 都被送到

102


<!-- Page 111 -->
![page 111](images/image-119.png)

strange numbers

𝑥1 times the first column plus 𝑥2 times the second, which is 𝐱 turned by 𝜃 as well, since turning the two directions 𝐞1 and 𝐞2 together turns every combination of them. The matrix 𝑒 𝐉𝜃 rotates the plane counterclockwise about the origin by the angle 𝜃.

第一列的 𝑥1 倍加上第二列的 𝑥2 倍，这同样是把 𝐱 转过 𝜃，因为把 𝐞1 和 𝐞2 两个方向一起转动，也就转动了它们的一切组合。矩阵 𝑒 𝐉𝜃 把平面绕原点逆时针转过角度 𝜃。

𝐞1 𝐞2

𝑒 𝐉𝜃𝐞1 𝑒 𝐉𝜃𝐞2

𝜃 𝜃

figure 15.6. The columns of 𝑒 𝐉𝜃 : 𝐞1 and 𝐞2 turned by 𝜃. At 𝜃 = 𝜋/2 the cosine is 0 and the sine is 1, so 𝑒 𝐉𝜋/2 = 𝐉. The matrix 𝐉 is the quarter turn, and this is why 𝐉 2 = −𝐈: two quarter turns make a half turn, which sends every vector 𝐱 to −𝐱. The matrices 𝐉𝛼 and 𝐉𝛽 commute, so 𝑒 𝐉𝛼 𝑒 𝐉𝛽 = 𝑒 𝐉(𝛼+𝛽): rotating by 𝛽 and then by 𝛼 is rotating by

图 15.6. 𝑒 𝐉𝜃 的各列：𝐞1 和 𝐞2 转过 𝜃。当 𝜃 = 𝜋/2 时余弦为 0、正弦为 1，故 𝑒 𝐉𝜋/2 = 𝐉。矩阵 𝐉 就是四分之一转，这也解释了为何 𝐉 2 = −𝐈：两个四分之一转构成半转，把每个向量 𝐱 送到 −𝐱。矩阵 𝐉𝛼 与 𝐉𝛽 可交换，所以 𝑒 𝐉𝛼 𝑒 𝐉𝛽 = 𝑒 𝐉(𝛼+𝛽)：先转 𝛽 再转 𝛼，等于转过

𝛼 + 𝛽. Multiplying the two rotation matrices and comparing entries with those of 𝑒 𝐉(𝛼+𝛽) gives

𝛼 + 𝛽。把两个旋转矩阵相乘，再与 𝑒 𝐉(𝛼+𝛽) 的元素比较，得到

cos(𝛼 + 𝛽) = cos 𝛼 cos 𝛽 − sin 𝛼 sin 𝛽, sin(𝛼 + 𝛽) = sin 𝛼 cos 𝛽 + cos 𝛼 sin 𝛽,

the angle-addition formulas of trigonometry, obtained from one matrix product.

三角函数的角加法公式，由一次矩阵乘积得出。

van ish ing act
消失的戏法

The expectation that every nonzero matrix has a reciprocal fails on a matrix with a single nonzero entry. Consider 𝐍 = \[ 0 1 0 0 \].

期望每个非零矩阵都有倒数，在一个只有一个非零元素的矩阵上落空。考虑 𝐍 = \[ 0 1 0 0 \]。

It is not the zero matrix, though its square is: row one against either column gives 0 ⋅ 0 + 1 ⋅ 0 = 0 or 0 ⋅ 1 + 1 ⋅ 0 = 0, and row two is zero, so

它不是零矩阵，尽管它的平方是：第一行对任一列给出 0 ⋅ 0 + 1 ⋅ 0 = 0 或 0 ⋅ 1 + 1 ⋅ 0 = 0，而第二行为零，所以

𝐍 2 = \[ 0 0 0 0 \] = 𝐙.

No ordinary number behaves this way, for if 𝑥 ≠ 0 and 𝑥 2 = 0, multiplying both sides by 1/𝑥 gives 𝑥 = 0, a contradiction. The same argument applied to 𝐍 shows what has gone wrong: if 𝐍 had an inverse 𝐍 −1, then by associativity

没有普通数会这样，因为若 𝑥 ≠ 0 且 𝑥 2 = 0，两边乘以 1/𝑥 就得到 𝑥 = 0，矛盾。把同样的论证用于 𝐍，可以看出哪里出了问题：若 𝐍 有逆 𝐍 −1，则由结合律

𝐍 = 𝐈𝐍 = (𝐍−1𝐍)𝐍 = 𝐍−1(𝐍𝐍) = 𝐍−1𝐙 = 𝐙,

which is false, and so 𝐍 has no inverse. A square matrix some power of which is the zero matrix is called nilpotent, a word that Benjamin Peirce of Harvard coined in 1870 from the Latin nil, nothing, and potens, able or having power. Some nonzero matrices cannot be undone. The columns of 𝐍 show why: its first column, the image of 𝐞1 , is the zero vector, and its second, the image of 𝐞2 , is 𝐞1 . A vector (𝑥, 𝑦)T is therefore sent to (𝑦, 0)T : the plane is flattened onto the horizontal axis, and the horizontal axis is then sent to the origin (Figure 15.7). Two applications of 𝐍 send every vector to 𝟎, which is the statement 𝐍 2 = 𝐙. The failure of the inverse can be seen directly as well, for 𝐍 sends the two

这是假的，所以 𝐍 没有逆。某个幂为零矩阵的方阵称为幂零的，这个词是哈佛的本杰明·皮尔斯于 1870 年据拉丁语 nil（无）和 potens（能够、有力量）造出的。有些非零矩阵无法撤销。𝐍 的各列说明了原因：它的第一列即 𝐞1 的像是零向量，第二列即 𝐞2 的像是 𝐞1 。因此向量 (𝑥, 𝑦)T 被送到 (𝑦, 0)T ：平面被压平到水平轴上，随后水平轴又被送到原点（图 15.7）。两次施加 𝐍 把每个向量送到 𝟎，这就是 𝐍 2 = 𝐙 的含义。逆的不存在也可以直接看出，因为 𝐍 把两个

103


<!-- Page 112 -->
![page 112](images/image-120.png)

chapter 15

different vectors 𝐞1 and 𝟎 both to 𝟎, and a matrix that undid 𝐍 would have to send 𝟎 back to two different places. A matrix that sends two different vectors to the same vector has discarded the information needed to tell them apart, and nothing afterwards can recover it.

不同的向量 𝐞1 和 𝟎 都送到 𝟎，而一个能撤销 𝐍 的矩阵就得把 𝟎 送回两个不同的地方。把两个不同向量送到同一向量的矩阵，已经丢掉了区分它们所需的信息，此后的任何东西都无法把它找回。

𝐞1 𝐞2 𝚴 𝚴𝐞2 = 𝐞1

𝚴𝐞1 = 𝟎

figure 15.7. 𝚴 flattens the unit square onto a segment, and sends 𝐞1 to 𝟎. The exponential series behaves well here: every power of 𝐍 beyond the first vanishes, and the ex ponential of 𝑡𝐍, for a real number 𝑡, has only two terms:

图 15.7. 𝚴 把单位正方形压平为一条线段，并把 𝐞1 送到 𝟎。指数级数在这里表现良好：𝐍 除一次幂外的每次幂都消失，而对实数 𝑡，𝑡𝐍 的指数只有两项：

𝑒 𝑡𝚴 = 𝐈 + 𝑡𝐍 = \[ 1 𝑡 0 1 \].

This matrix slides each point (𝑥, 𝑦)T horizontally by 𝑡𝑦, to (𝑥 + 𝑡𝑦, 𝑦)T , an action called a shear, and unlike 𝐍 it can be undone: 𝑒 −𝑡𝚴 slides each point back. The exponential of a matrix that cannot be undone is a matrix that can.

这个矩阵把每个点 (𝑥, 𝑦)T 水平滑动 𝑡𝑦，送到 (𝑥 + 𝑡𝑦, 𝑦)T ，这种作用称为剪切；与 𝐍 不同，它可以撤销：𝑒 −𝑡𝚴 把每个点滑回原处。一个不可撤销矩阵的指数，却是一个可撤销的矩阵。

104


<!-- Page 113 -->
![page 113](images/image-121.png)
![page 113](images/image-122.png)

16
