# Rulers & Powers
标尺与幂

T he smooth activation functions of a network are built from the exponential and its relatives, which are defined by series rather than by finite formulas and so cannot be multiplied out. Their derivatives must be drawn from the series themselves, and as those series run in a single variable, the work is done on a line. A function 𝑓 ∶ ℝ → ℝ is a scalar field on ℝ, and the whole of the last chapter holds for it. Its level sets dwindle to points, or to nothing: for 𝑓(𝑥) = 𝑥2 the level set at 4 is the pair −2 and 2, at 0 the single point 0, and at −1 nothing at all. A displacement ℎ is a single number, and the expansion that defined the differential reads

网络的平滑激活函数由指数函数及其同类构成，它们是用级数而非有限公式定义的，因此无法展开相乘。它们的导数必须从级数本身导出，而这些级数只涉及单个变量，所以工作是在一条直线上完成的。函数 𝑓 ∶ ℝ → ℝ 是 ℝ 上的标量场，上一章的全部结论都适用于它。它的等值集缩减为点，或干脆为空：对于 𝑓(𝑥) = 𝑥2，在 4 处的等值集是 −2 和 2 这一对数，在 0 处是单点 0，而在 −1 处则空无一物。位移 ℎ 是一个单独的数，定义微分的展开式写作

𝑓(𝑎 + ℎ) = 𝑓(𝑎) + 𝐶 ℎ + 𝑂(ℎ2 ),

where the vector of that expansion has become a single number 𝐶, and the leftover stays below a fixed multiple of ℎ 2 once ℎ is small enough. For 𝑓(𝑥) = 𝑥2 , multiplying out (𝑎 + ℎ)2 = 𝑎2 + 2𝑎 ℎ + ℎ2 gives 𝐶 = 2𝑎, with leftover exactly ℎ 2 .

其中该展开式中的向量变成了一个单独的数 𝐶，并且当 ℎ 足够小时，余项始终低于 ℎ 2 的某个固定倍数。对于 𝑓(𝑥) = 𝑥2，将 (𝑎 + ℎ)2 = 𝑎2 + 2𝑎 ℎ + ℎ2 展开可得 𝐶 = 2𝑎，余项恰为 ℎ 2。

−2 −1 0 1 2

figure 23.1. 𝑥 2 on a line: its level sets at 4 and at 1 are pairs of points, and its gradient 2𝑎, drawn just above, points away from 0. The number 𝐶 is written 𝑓 ′ (𝑎)and called the derivative of 𝑓 at 𝑎. In one dimension it does two jobs at once: the differential is multiplication by it, 𝑑𝑓𝑎 (ℎ) = 𝑓′ (𝑎) ℎ, and the gradient, a vector in ℝ 1 and so a single number, is 𝑓 ′ (𝑎) again, its sign saying which way along the line 𝑓 increases, toward larger numbers when 𝑓 ′ (𝑎) is positive and toward smaller ones when it is negative, and its size the rate (Figure 23.1). A school course in calculus can treat these as one object because in one dimension they are one number. In more dimensions they part ways, a vector and a linear transformation, and the derivative becomes a matrix that holds both.

图 23.1. 直线上的 𝑥 2：它在 4 和 1 处的等值集都是成对的点，其梯度 2𝑎 画在上方，指向远离 0 的方向。数 𝐶 记作 𝑓 ′ (𝑎)，称为 𝑓 在 𝑎 处的导数。在一维中它同时承担两项职责：微分就是乘以它，𝑑𝑓𝑎 (ℎ) = 𝑓′ (𝑎) ℎ；而梯度是 ℝ 1 中的向量，因而也是一个数，同样是 𝑓 ′ (𝑎)，其符号说明沿直线 𝑓 朝哪个方向增大——当 𝑓 ′ (𝑎) 为正时朝较大的数，为负时朝较小的数——其大小就是变化率（图 23.1）。学校里的微积分课程可以把这些当作一个对象，因为在一维中它们就是同一个数。在更高维度中它们分道扬镳，一个是向量，一个是线性变换，而导数变成了一个同时包容二者的矩阵。

off on a tangent
切线之外

167 ii · 5


<!-- Page 176 -->
![page 176](images/image-202.png)

chapter 23

𝑎 𝑎 + ℎ tangent

figure 23.2. Secants through 𝑎 and 𝑎 + ℎ, darker as ℎ shrinks, turning toward the tangent. The definition taught in school looks different: it draws the graph of 𝑓, the curve 𝑦 = 𝑓(𝑥), and the line through the two points of the graph above 𝑎 and 𝑎 + ℎ, whose slope is

图 23.2. 经过 𝑎 与 𝑎 + ℎ 的割线，随着 ℎ 缩小而变深，逐渐转向切线。学校里讲授的定义看起来不同：它画出 𝑓 的图像，即曲线 𝑦 = 𝑓(𝑥)，以及经过图像上 𝑎 和 𝑎 + ℎ 上方两点的直线，其斜率为

𝑓(𝑎 + ℎ) − 𝑓(𝑎) ℎ .

As ℎ shrinks, this line, thesecant, named in Latin for cutting, turns toward a limiting position, the tan gent line at 𝑎, named for touching, and the deriva tive is defined as the limit of the slopes,

随着 ℎ 缩小，这条直线（即割线，其名源自拉丁语“切割”）转向一个极限位置，即 𝑎 处的切线（其名源自“相切”），而导数就被定义为这些斜率的极限，

𝑓 ′ (𝑎) = lim ℎ→0 𝑓(𝑎 + ℎ) − 𝑓(𝑎) ℎ .

The expansion divided by ℎ gives the slope of the secant as 𝑓 ′ (𝑎) + 𝑂(ℎ), which goes to 𝑓 ′ (𝑎), so wherever the expansion holds the two definitions agree. The tangent line 𝑦 = 𝑓(𝑎) + 𝑓′ (𝑎)(𝑥 − 𝑎) is the graph of the expansion with the leftover dropped. The school definition divides by ℎ, which works only on a line, while the expansion makes sense in every dimension, and so this book keeps the expansion and draws no more tangents. One earlier statement leaned on a tangent: the number 𝑒 was described as the base whose exponential has, at every point, a tangent slope equal to its height. In the language of this chapter that says (𝑒𝑥 ) ′ = 𝑒 𝑥 , which is proved below without a picture.

将展开式除以 ℎ，得到割线的斜率为 𝑓 ′ (𝑎) + 𝑂(ℎ)，它趋于 𝑓 ′ (𝑎)，因此凡展开式成立之处，两种定义都一致。切线 𝑦 = 𝑓(𝑎) + 𝑓′ (𝑎)(𝑥 − 𝑎) 就是去掉余项后的展开式的图像。学校里的定义要除以 ℎ，这只适用于直线，而展开式在每个维度都有意义，因此本书保留展开式，不再画切线。早先有一个说法依赖于切线：数 𝑒 被描述为这样的底，其指数函数在每一点的切线斜率都等于该点的高度。用本章的语言来说，就是 (𝑒𝑥 ) ′ = 𝑒 𝑥 ，下面不用图形即可证明。

power rules
幂法则

The power rule. Let 𝑓(𝑥) = 𝑥𝑛 for a whole number 𝑛. The binomial theorem gives

幂法则。设 𝑓(𝑥) = 𝑥𝑛，其中 𝑛 为整数。二项式定理给出

(𝑎 + ℎ)𝑛 = 𝑎𝑛 + 𝑛 𝑎𝑛−1ℎ + 𝑂(ℎ2 ),

since every term after the second contains at least ℎ 2 : the whiskers of whiskers gathered under one sign when the disk grew by its ring. The coefficient of ℎ is the second entry in row 𝑛 of Pascal’s triangle, times 𝑎 𝑛−1, and so

因为第二项之后的每一项都至少含有 ℎ 2：当圆盘通过它的环变大时，细丝的细丝被归拢到一个符号之下。ℎ 的系数是帕斯卡三角形第 𝑛 行的第二项乘以 𝑎 𝑛−1，因此

(𝑥𝑛 ) ′ = 𝑛 𝑥 𝑛−1

For 𝑛 = 2 this gives 2𝑥, as found above; for 𝑛 = 0 it gives 0, since a constant does not change. The power rule turns the volume of a ball into the size of the sphere around it. The disk of radius 𝑅 has area 𝜋𝑅2 , whose rate of change in 𝑅 is 2𝜋𝑅, the circumference, and the ball in space has volume 4 3 𝜋𝑅3 , whose rate is 4𝜋𝑅2 , the area of the sphere. In each

当 𝑛 = 2 时这给出 2𝑥，与上面求得的一致；当 𝑛 = 0 时给出 0，因为常数不变。幂法则把球的体积变成其周围球面的大小。半径为 𝑅 的圆盘面积为 𝜋𝑅2，它关于 𝑅 的变化率是 2𝜋𝑅，即圆周长；而空间中的球体体积为 4 3 𝜋𝑅3，其变化率为 4𝜋𝑅2，即球面面积。在每一种

168


<!-- Page 177 -->

rulers & powers

even dimension 2𝑚 the ball of radius 𝑅 has volume 𝜋 𝑚𝑅 2𝑚/𝑚!, and the power rule gives its rate of change in 𝑅 as

偶数维 2𝑚 中，半径为 𝑅 的球体积为 𝜋 𝑚𝑅 2𝑚/𝑚!，幂法则给出它关于 𝑅 的变化率为

𝜋 𝑚 𝑚! ⋅ 2𝑚 𝑅2𝑚−1 = 2𝜋𝑚 (𝑚 − 1)! 𝑅 2𝑚−1 ,

which is 2𝜋𝑅 again for 𝑚 = 1 and 2𝜋2𝑅 3 in dimension four.

当 𝑚 = 1 时这又是 2𝜋𝑅，在四维中则是 2𝜋2𝑅 3。

Sums and multiples. If 𝑢 and 𝑣 have derivatives at 𝑎, the sum of their expansions is

和与倍乘。如果 𝑢 和 𝑣 在 𝑎 处有导数，它们展开式之和为

𝑢(𝑎 + ℎ) + 𝑣(𝑎 + ℎ) = 𝑢(𝑎) + 𝑣(𝑎) + (𝑢′ (𝑎) + 𝑣′ (𝑎))ℎ + 𝑂(ℎ2 ),

since two leftovers, each below a fixed multiple of ℎ 2 , add up to less than the sum of the two multiples times ℎ 2 . Multiplying 𝑢 by a number 𝑐 multiplies its whole expansion by 𝑐. So (𝑢 + 𝑣)′ = 𝑢 ′ + 𝑣′ , (𝑐 𝑢)′ = 𝑐 𝑢 ′ , and differentiation is linear. Together with the power rule, this differentiates any polyno mial one term at a time: (5𝑥3 − 2𝑥 + 7)′ = 15𝑥2 − 2. Series. The exponential and its relatives were defined by series, and a power series is a polynomial that does not stop, to which the rule of one term at a time extends: a power series 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 + 𝑐3 𝑥 3 + ⋯ that converges for every 𝑥 can be differentiated one term

因为两个余项各自都低于 ℎ 2 的某个固定倍数，其和小于这两个倍数之和乘以 ℎ 2。把 𝑢 乘以数 𝑐，就是将其整个展开式乘以 𝑐。因此 (𝑢 + 𝑣)′ = 𝑢 ′ + 𝑣′ ，(𝑐 𝑢)′ = 𝑐 𝑢 ′ ，求导是线性的。与幂法则结合，这就能逐项求任意多项式的导数：(5𝑥3 − 2𝑥 + 7)′ = 15𝑥2 − 2。级数。指数函数及其同类是用级数定义的，而幂级数就是不会终止的多项式，逐项法则也适用于它：对每个 𝑥 都收敛的幂级数 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 + 𝑐3 𝑥 3 + ⋯ 可以逐项求导

at a time, and its derivative 𝑐1 + 2𝑐2 𝑥 + 3𝑐3 𝑥 2 + ⋯ also converges for every 𝑥. This is a theorem of analysis, taken here on trust, as the extreme value theorem was. Every series in this chapter converges for every 𝑥.

，其导数 𝑐1 + 2𝑐2 𝑥 + 3𝑐3 𝑥 2 + ⋯ 也对每个 𝑥 收敛。这是分析学中的一个定理，这里不加证明地采信，正如当初采信极值定理一样。本章中每个级数都对每个 𝑥 收敛。

f ixed po int
不动点

The series of the exponential, differentiated one term at a time, gives itself back. The derivative of 𝑥 𝑘 /𝑘! is 𝑘 𝑥𝑘−1/𝑘! = 𝑥𝑘−1/(𝑘 − 1)!, which is the term before it, and the constant term 1 has derivative 0. Every term of

指数函数的级数逐项求导后会回到自身。𝑥 𝑘 /𝑘! 的导数是 𝑘 𝑥𝑘−1/𝑘! = 𝑥𝑘−1/(𝑘 − 1)!，正是它前面那一项，而常数项 1 的导数为 0。

𝑒 𝑥 = 1 + 𝑥 + 𝑥 2 2! + 𝑥 3 3! + ⋯

moves one place to the left, and the series is unchanged. A second derivation does without the theorem taken on trust. By the exponent law, 𝑒 𝑎+ℎ = 𝑒 𝑎 𝑒 ℎ , and 𝑒 ℎ = 1 + ℎ + 𝑂(ℎ2 ),

都向左移动一位，而级数保持不变。第二种推导则不需要那个采信的定理。由指数律，𝑒 𝑎+ℎ = 𝑒 𝑎 𝑒 ℎ ，且 𝑒 ℎ = 1 + ℎ + 𝑂(ℎ2 )，

since for |ℎ| ≤ 1 the terms after ℎ come to at most ℎ 2 ( 1 2! + 1 3! + ⋯) = (𝑒 − 2) ℎ2 . So 𝑒 𝑎+ℎ = 𝑒 𝑎 + 𝑒𝑎 ℎ + 𝑂(ℎ2 ), the number 𝑒 𝑎 being fixed, and

因为当 |ℎ| ≤ 1 时，ℎ 之后的各项之和至多为 ℎ 2 ( 1 2! + 1 3! + ⋯) = (𝑒 − 2) ℎ2 。于是 𝑒 𝑎+ℎ = 𝑒 𝑎 + 𝑒𝑎 ℎ + 𝑂(ℎ2 )，其中数 𝑒 𝑎 是固定的，并且

(𝑒𝑥 ) ′ = 𝑒 𝑥

169


<!-- Page 178 -->
![page 178](images/image-203.png)

chapter 23

The exponential is its own derivative: at every point its rate of growth equals its value, which is the earlier description by tangent slopes made exact. The same argument with 𝑘 ℎ in place of ℎ differentiates 𝑒 𝑘𝑥 for any number 𝑘. Since

指数函数是它自己的导数：在每一点，它的增长率都等于它的值，这正是先前用切线斜率所作的描述的精确化。把 ℎ 换成 𝑘 ℎ，同样的论证可对任意数 𝑘 求 𝑒 𝑘𝑥 的导数。由于

𝑒 𝑘(𝑎+ℎ) = 𝑒 𝑘𝑎 𝑒 𝑘ℎ = 𝑒 𝑘𝑎(1+𝑘 ℎ+𝑂(ℎ2 )), the terms after 𝑘 ℎ coming to at most(𝑒−2) |𝑘|2 ℎ 2

𝑒 𝑘(𝑎+ℎ) = 𝑒 𝑘𝑎 𝑒 𝑘ℎ = 𝑒 𝑘𝑎(1+𝑘 ℎ+𝑂(ℎ2 ))，其中 𝑘 ℎ 之后的各项之和至多为(𝑒−2) |𝑘|2 ℎ 2

once |𝑘 ℎ| ≤ 1, (𝑒𝑘𝑥) ′ = 𝑘 𝑒𝑘𝑥 , and the argument used only the exponent law and the size of the leftover, both of which hold when 𝑘 is a complex number, 𝑖 among them.

一旦 |𝑘 ℎ| ≤ 1，就有 (𝑒𝑘𝑥) ′ = 𝑘 𝑒𝑘𝑥；该论证只用到了指数律和余项的大小，而当 𝑘 是复数（包括 𝑖）时，这两者都成立。

round tr ip
往返

𝜃 𝑒 𝑖𝜃 𝑖 𝑒𝑖𝜃

figure 23.3. 𝑒 𝑖𝜃 on the unit circle. Its velocity 𝑖 𝑒𝑖𝜃 is its position turned a quarter turn. For a function of a real number that takes complex values, such as 𝜃 ↦ 𝑒𝑖𝜃, the derivative is defined by the same expansion, with 𝐶 a complex number and the leftover 𝑂(ℎ2 ) in size. With 𝑘 = 𝑖,

图 23.3. 单位圆上的 𝑒 𝑖𝜃。它的速度 𝑖 𝑒𝑖𝜃 是其位置转过四分之一圈所得。对于取复数值的实变量函数，如 𝜃 ↦ 𝑒𝑖𝜃，导数由同一个展开式定义，其中 𝐶 是复数，余项 𝑂(ℎ2 ) 指其大小。取 𝑘 = 𝑖，

𝑒 𝑖(𝜃+ℎ) = 𝑒 𝑖𝜃 + 𝑖 𝑒𝑖𝜃 ℎ + 𝑂(ℎ2 ),

since |𝑒𝑖𝜃| = 1 and |𝑖 ℎ| = |ℎ|, so that the leftover is at most (𝑒 − 2) ℎ2 in size for |ℎ| ≤ 1, and

因为 |𝑒𝑖𝜃| = 1 且 |𝑖 ℎ| = |ℎ|，所以当 |ℎ| ≤ 1 时余项的大小至多为 (𝑒 − 2) ℎ2，并且

(𝑒𝑖𝜃) ′ = 𝑖 𝑒𝑖𝜃

As 𝜃 grows, the point 𝑒 𝑖𝜃 moves around the unit circle,

随着 𝜃 增大，点 𝑒 𝑖𝜃 绕单位圆运动，

and if 𝜃 is read as time, (𝑒𝑖𝜃) ′ is its velocity. Multiplying by 𝑖 turns a complex number a quarter turn, and so the velocity is the position turned through a right angle, perpendicular to the radius and of length 1 (Figure 23.3), which is motion around the circle at constant speed. Sine and cosine. The derivatives of the cosine and the sine lie in that expansion, one in its real part and one in its imaginary part. Since𝑒 𝑖𝜃 = cos 𝜃+𝑖sin 𝜃 and 𝑖 𝑒𝑖𝜃 = − sin 𝜃+𝑖 cos 𝜃, the expansion above reads

若把 𝜃 读作时间，(𝑒𝑖𝜃) ′ 就是它的速度。乘以 𝑖 使复数转过四分之一圈，因此速度就是位置转过直角所得，垂直于半径且长度为 1（图 23.3），这正是沿圆周的匀速运动。正弦与余弦。余弦和正弦的导数就藏在那个展开式中，一个在实部，一个在虚部。由于𝑒 𝑖𝜃 = cos 𝜃+𝑖sin 𝜃 且 𝑖 𝑒𝑖𝜃 = − sin 𝜃+𝑖 cos 𝜃，上面的展开式读作

cos(𝜃 + ℎ) + 𝑖sin(𝜃 + ℎ) = cos 𝜃 + 𝑖sin 𝜃 + (− sin 𝜃 + 𝑖 cos 𝜃)ℎ + 𝑂(ℎ2 ).

The real and imaginary parts of the leftover are no larger than the leftover itself, so each is 𝑂(ℎ2 ), the two sides can be matched part by part, and

余项的实部和虚部都不大于余项本身，因此各自都是 𝑂(ℎ2 )，两边可以逐部分对应，于是

(cos 𝜃)′ = − sin 𝜃, (sin 𝜃)′ = cos 𝜃.

The series of sine and cosine, differentiated one term at a time, agree: the derivative of 𝜃 − 𝜃3 /3! + 𝜃5 /5! − ⋯ is 1 − 𝜃2 /2! + 𝜃4 /4! − ⋯.

正弦和余弦的级数逐项求导后结果一致：𝜃 − 𝜃3 /3! + 𝜃5 /5! − ⋯ 的导数是 1 − 𝜃2 /2! + 𝜃4 /4! − ⋯。

170


<!-- Page 179 -->
![page 179](images/image-204.png)
![page 179](images/image-205.png)
![page 179](images/image-206.png)

rulers & powers

Four differentiations bring the functions back:

求导四次后函数回到自身：

sin ⟶ cos ⟶ − sin ⟶ − cos ⟶ sin .

The cycle has length four because each differentiation multiplies 𝑒 𝑖𝜃 by 𝑖, so that the 𝑛-th derivative is 𝑖 𝑛 𝑒 𝑖𝜃, and the powers of 𝑖 return to 1 after four steps.

这个循环长度为四，因为每次求导都把 𝑒 𝑖𝜃 乘以 𝑖，于是第 𝑛 阶导数是 𝑖 𝑛 𝑒 𝑖𝜃，而 𝑖 的幂经过四步就回到 1。

The hyperbolic pair. The hyperbolic cosine and sine,

双曲函数对。双曲余弦和双曲正弦，

cosh 𝑥 = 𝑒 𝑥 + 𝑒−𝑥 2 , sinh 𝑥 = 𝑒 𝑥 − 𝑒 −𝑥 2 ,

are made from 𝑒 𝑘𝑥 with 𝑘 = 1 and 𝑘 = −1, and so

由 𝑘 = 1 和 𝑘 = −1 的 𝑒 𝑘𝑥 构成，因此

(cosh 𝑥)′ = 𝑒 𝑥 − 𝑒 −𝑥 2 = sinh 𝑥, (sinh 𝑥)′ = 𝑒 𝑥 + 𝑒−𝑥 2 = cosh 𝑥.

Here differentiation multiplies the two exponentials by 1 and by −1, whose powers return to 1 after two steps, and the cycle has length two.

这里求导把两个指数函数分别乘以 1 和 −1，它们的幂经过两步就回到 1，因此循环长度为二。

sin cos

− sin

− cos cosh sinh

figure 23.4. Differentiation: a quarter turn on 𝑎 sin 𝑥 + 𝑏 cos 𝑥 (left), four to return, and a reflection across the dashed line on 𝑎 cosh 𝑥 + 𝑏 sinh 𝑥 (right), two to return. The two cycles have a picture, since differenti ation is linear, and a linear transformation is a ma trix as soon as its inputs and outputs are recorded as lists of numbers. Recorded as (𝑎, 𝑏)T , the func tion 𝑎 sin 𝑥 + 𝑏 cos 𝑥 is sent by differentiation to 𝑎 cos 𝑥 − 𝑏 sin 𝑥, recorded as (−𝑏, 𝑎)T , and the ma trix that does this is \[ 0 −1 1 0 \] = 𝐉,

图 23.4. 求导：对 𝑎 sin 𝑥 + 𝑏 cos 𝑥 是转过四分之一圈（左图），四次才回到原处；对 𝑎 cosh 𝑥 + 𝑏 sinh 𝑥 是沿虚线作反射（右图），两次就回到原处。这两个循环之所以有图像，是因为求导是线性的，而一旦输入和输出被记录为数的列表，线性变换就是矩阵。记录为 (𝑎, 𝑏)T 时，函数 𝑎 sin 𝑥 + 𝑏 cos 𝑥 经求导被映为 𝑎 cos 𝑥 − 𝑏 sin 𝑥，记录为 (−𝑏, 𝑎)T，实现这一变换的矩阵是 \[ 0 −1 1 0 \] = 𝐉，

the quarter turn of the plane, whose fourth power is 𝐈, while on 𝑎 cosh 𝑥 + 𝑏 sinh 𝑥 differentiation swaps the two coordinates, a reflection, whose square is 𝐈. The cycle of four is the powers of 𝑖 and of 𝐉 over again, worked by a matrix that acts on whole functions and not on the small displacements about a single point.

即平面的四分之一旋转，其四次方为 𝐈；而在 𝑎 cosh 𝑥 + 𝑏 sinh 𝑥 上，求导交换两个坐标，是一个反射，其平方为 𝐈。这个四循环不过是 𝑖 和 𝐉 的幂的重演，只是由一个作用于整个函数而非单点附近微小位移的矩阵来实现。

ta ilored
泰勒展开

A function given by a power series, 𝑓(𝑥) = 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 + 𝑐3 𝑥 3 + ⋯, has 𝑓(0) = 𝑐0 and, one term at a time, 𝑓 ′ (0) = 𝑐1 . The derivative of 𝑓 ′ is written 𝑓 ″ and called the second derivative, and so on. One term at a time, 𝑓 ″ (𝑥) = 2𝑐2 + 6𝑐3 𝑥 + ⋯, so that 𝑓 ″ (0) = 2𝑐2 , and in general the 𝑘-th derivative at 0 is 𝑘! 𝑐𝑘 , so that

由幂级数给出的函数 𝑓(𝑥) = 𝑐0 + 𝑐1 𝑥 + 𝑐2 𝑥 2 + 𝑐3 𝑥 3 + ⋯ 满足 𝑓(0) = 𝑐0，并且逐项求导有 𝑓 ′ (0) = 𝑐1。𝑓 ′ 的导数记作 𝑓 ″，称为二阶导数，依此类推。逐项求导得 𝑓 ″ (𝑥) = 2𝑐2 + 6𝑐3 𝑥 + ⋯，所以 𝑓 ″ (0) = 2𝑐2；一般地，在 0 处的第 𝑘 阶导数是 𝑘! 𝑐𝑘，于是

𝑓(ℎ) = 𝑓(0) + 𝑓′ (0) ℎ + 𝑓 ″ (0) 2! ℎ 2 + 𝑓 ‴ (0) 3! ℎ 3 + ⋯ .

171


<!-- Page 180 -->
![page 180](images/image-207.png)

chapter 23

This is the Taylor series of 𝑓 at 0, after Brook Taylor, who published it in 1715. A power series is fixed, coefficient by coefficient, by the derivatives of its function at a single point. The series of the exponential and the sine are instances: every derivative of 𝑒 𝑥 at 0 equals 1, which gives the coefficients 1/𝑘!, and the derivatives of sin at 0 run 0, 1, 0, −1, 0, 1, …, which gives ℎ − ℎ3 /3! + ℎ5 /5! − ⋯. For the exponential, sine, cosine, and their hyperbolic relatives, the same expansion holds about any point 𝑎,

这就是 𝑓 在 0 处的泰勒级数，以 1715 年发表它的布鲁克·泰勒命名。一个幂级数由其次函数在单点处的导数逐系数确定。指数函数和正弦的级数就是例子：𝑒 𝑥 在 0 处的每阶导数都等于 1，由此得到系数 1/𝑘!；而 sin 在 0 处的导数依次为 0、1、0、−1、0、1、……，由此得到 ℎ − ℎ3 /3! + ℎ5 /5! − ⋯。对于指数、正弦、余弦及其双曲同类，同样的展开式在任意点 𝑎 附近都成立，

𝑓(𝑎 + ℎ) = 𝑓(𝑎) + 𝑓′ (𝑎) ℎ + 𝑓 ″ (𝑎) 2! ℎ 2 + ⋯ ,

which this book uses without proof.

本书不加证明地使用这一结论。

𝑥

2 4

6 8

figure 23.5. The cosine and its Taylor series cut at degree 2, 4, 6 and 8, darker for higher degree, each following farther before it peels away. The first two terms are the expansion that defined the derivative. The third measures how 𝑓 departs from its linear part,

图 23.5. 余弦及其泰勒级数在 2、4、6、8 次处截断，次数越高颜色越深，每一条都在更远处才分离出去。前两项正是定义导数所用的展开式。第三项衡量 𝑓 偏离其线性部分的程度，

𝑓(𝑎 + ℎ) = 𝑓(𝑎) + 𝑓′ (𝑎) ℎ + 1 2 𝑓 ″ (𝑎) ℎ2 + 𝑂(ℎ3 ) ∶

when 𝑓 ″ (𝑎) is positive, 𝑓 lies above its linear part near 𝑎, by 1 2 𝑓 ″ (𝑎) ℎ2 up to an amount of order ℎ 3 , and when it is negative, below. At a flat point, where 𝑓 ′ (𝑎) = 0, this term decides what kind of flat point it is whenever 𝑓 ″ (𝑎) is not zero: a minimum when it is positive, a maximum when it is negative. Since cos ℎ = 1 − ℎ2 /2 + 𝑂(ℎ4 ), the cosine has a maximum at 0, and since (0 + ℎ)2 = ℎ2 the square has a minimum there.

当 𝑓 ″ (𝑎) 为正时，在 𝑎 附近 𝑓 位于其线性部分之上，高出 1 2 𝑓 ″ (𝑎) ℎ2，误差为 ℎ 3 量级；为负时则位于其下。在平坦点处，即 𝑓 ′ (𝑎) = 0 处，只要 𝑓 ″ (𝑎) 不为零，这一项就决定它是哪种平坦点：为正时是极小值，为负时是极大值。由于 cos ℎ = 1 − ℎ2 /2 + 𝑂(ℎ4 )，余弦在 0 处取极大值；而由于 (0 + ℎ)2 = ℎ2，平方函数在 0 处取极小值。

vacancy
空缺

The rules found so far:

迄今得到的法则：

𝑓(𝑥) 𝑓′ (𝑥) 𝑓(𝑥) 𝑓′ (𝑥)

𝑐 𝑥 + 𝑑 𝑐 sin 𝑥 cos 𝑥 𝑥 𝑛 𝑛 𝑥 𝑛−1 cos 𝑥 − sin 𝑥 𝑒 𝑥 𝑒 𝑥 sinh 𝑥 cosh 𝑥 𝑒 𝑘𝑥 𝑘 𝑒𝑘𝑥 cosh 𝑥 sinh 𝑥

ln 𝑥 ?

Every entry but the last came from multiplying out or from a series. The logarithm was defined differently, ln 𝑦 being, for positive 𝑦, the number 𝑥 with 𝑒 𝑥 = 𝑦, so that 𝑒 ln 𝑦 = 𝑦, and undoing is a kind of composition: the logarithm followed by the exponential leaves every positive number where it was. The slot cannot stay empty, since a network that chooses among answers is judged by a loss built from logarithms, and filling it needs a rule for the derivative of a composite.

除最后一项外，每一项都来自展开相乘或来自级数。对数的定义方式不同：对正的 𝑦，ln 𝑦 是满足 𝑒 𝑥 = 𝑦 的数 𝑥，因此 𝑒 ln 𝑦 = 𝑦；而撤销是一种复合：先取对数再取指数，会使每个正数原封不动。这一空格不能一直空着，因为在若干答案之间做选择的网络是用由对数构成的损失来评判的，而填补它需要一条关于复合函数求导的法则。

172


<!-- Page 181 -->

24
