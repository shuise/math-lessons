# Level Sets
等值集

T he teacher predicted each of five students’ scores on a second quiz from the score on the first by a line 𝑦 = 𝑎 + 𝑐 𝑥, and judged each line by its loss,

老师用一条直线 𝑦 = 𝑎 + 𝑐 𝑥，根据五名学生第一次测验的分数预测他们第二次测验的分数，并用损失来评判每条直线，

𝐿(𝑎, 𝑐) = 5 ∑ 𝑗=1 (𝑦𝑗 − 𝑎 − 𝑐 𝑥𝑗 ) 2 ,

the sum of the squares of its misses, where student 𝑗 scored 𝑥𝑗 on the first quiz and 𝑦𝑗 on the second. Every setting of the two parameters is a line with a loss of its own: the line 𝑦 = 𝑥, at the setting (0, 1), has loss 4; the horizontal line 𝑦 = 7, at (7, 0), has loss 10; and the best line, 𝑦 = 1.4 + 0.8 𝑥, at(1.4, 0.8), has loss 3.6, the least of all. That line was found with no search, by solving two equations, the normal equations, and the equations came from geometry: as the parameters vary, the five predictions of the line, read together as one vector of ℝ 5 , range over a plane, and the best line is the one whose predictions are the point of that plane nearest to the vector of actual scores. The one-ReLU model, a network with one hidden ReLU neuron, predicts ̂𝑦 = 𝑤2 ReLU(𝑤1 𝑥+𝑏1 )+𝑏2 instead, and its loss, again the sum of the squares of its five misses, has a value at each setting of its four parameters, at each point of ℝ 4 . The bend undoes the geometry: the five predictions of one setting, added to those of another, need not be the predictions of any setting, so that the model’s predictions range over no plane, and nothing like the normal equations gives the best setting. What remains is to begin at some setting and improve it a little at a time, and each improvement needs the answer to one question: whether a small change in the parameters, in one alone or in several together, raises the loss or lowers it, and how fast. A network with millions of parameters learns by asking that question at every step, and it is a question about how a number changes as a point moves through a space of many dimensions. Each of these losses has a value at every point of a space, the plane of settings (𝑎, 𝑐) for the line and ℝ 4 for the one-ReLU model, as a metal plate warmed from beneath has a temperature at each of its points and a landscape an elevation at each point of a map, and in each case the value changes as the point moves, gently in some directions and steeply in others. A function 𝑓 ∶ ℝ𝑛 → ℝ, which attaches a single number to every point of a

即它的误差平方之和；其中学生 𝑗 第一次测验得 𝑥𝑗，第二次得 𝑦𝑗。两个参数的每一组设定都是一条直线，各有其损失：直线 𝑦 = 𝑥 在设定 (0, 1) 处损失为 4；水平直线 𝑦 = 7 在 (7, 0) 处损失为 10；最佳直线 𝑦 = 1.4 + 0.8 𝑥 在 (1.4, 0.8) 处损失为 3.6，为所有之中最小。那条直线无需搜索便被找到，只要解两个方程——正规方程；而方程来自几何：随着参数变化，直线的五个预测合起来作为 ℝ 5 中的一个向量，在一个平面上变动；最佳直线就是其预测恰为平面上离实际分数向量最近那一点的直线。而单 ReLU 模型——带一个隐藏 ReLU 神经元的网络——则预测 ̂𝑦 = 𝑤2 ReLU(𝑤1 𝑥+𝑏1 )+𝑏2；它的损失同样是五个误差的平方和，在其四个参数的每组设定处、即 ℝ 4 的每个点上都有一个值。这个弯折破坏了几何：一组设定的五个预测加上另一组的预测，未必是任何设定的预测，因此模型的预测并不在某个平面上变动，也没有类似正规方程的东西给出最佳设定。剩下的办法是从某个设定出发，一点一点地改进它；而每次改进都需要回答一个问题：参数的一个小变化——单独一个或几个一起——究竟使损失升高还是降低，变化有多快。一个有数百万参数的网络，正是在每一步询问这个问题中学习；而这个问题问的是：当一个点在多维空间中移动时，一个数如何变化。这些损失中的每一个，在空间的每一点上都有一个值：对直线而言是设定平面 (𝑎, 𝑐)，对单 ReLU 模型而言是 ℝ 4；就像一块从下方加热的金属板在其每一点上都有温度，一片风景在地图的每一点上都有海拔；在每种情形下，这个值都随点的移动而变化，某些方向平缓，某些方向陡峭。一个函数 𝑓 ∶ ℝ𝑛 → ℝ，它给空间的每一点附上一个数，

159 viii · 731


<!-- Page 168 -->
![page 168](images/image-193.png)

chapter 22

space, is called a scalar field, and protean as such fields are, the mathematics of change is the same for all of them. It is easiest to see on the plate, where everything can be drawn, and none of it will depend on the drawing.

称为标量场；这类场虽然变化多端，但关于变化的数学对它们全都一样。在金属板上最容易看清，因为那里什么都能画出来，而所有结论都不依赖于画法。

isotherms
等温线

The plate has its warm spot at the origin, and its temperature, in degrees, at the point (𝑥, 𝑦) is 𝑇(𝑥, 𝑦) = 70 − 𝑥2 − 4𝑦2 . It is hottest at the origin, at 70 degrees, and cools in every direction away from it, though not equally: at a given distance from the center, the drop to the north is four times the drop to the east.

金属板的最热点在原点，它在点 (𝑥, 𝑦) 处的温度（以度计）为 𝑇(𝑥, 𝑦) = 70 − 𝑥2 − 4𝑦2。原点最热，为 70 度；离开原点向每个方向都变冷，但程度不同：距中心同样远时，向北的降幅是向东的四倍。

Level sets. The points at which a field 𝑓 takes one particular value 𝑐 form the level set of 𝑓 at 𝑐, 𝑓 −1(𝑐) = { 𝐱 ∈ ℝ𝑛 ∶ 𝑓(𝐱) = 𝑐 }. The notation claims no inverse function, and none exists, since many points share each value. On the plate, 𝑇(𝑥, 𝑦) = 𝑐 says 𝑥 2 + 4𝑦2 = 70 − 𝑐, which for 𝑐 below 70 is an ellipse twice as wide as it is tall, for 𝑐 = 70 the single point at the origin, and for 𝑐 above 70 nothing at all. Every point lies on exactly one level set, the one labeled by its own value, so that the level sets fill the plane without overlapping, and drawn together they make a contour map. On a hiking map the level sets of elevation are the contour lines, and on the plate they are the curves of equal temperature, the isotherms.

等值集。一个场 𝑓 取某个特定值 𝑐 的那些点，构成 𝑓 在 𝑐 处的等值集，𝑓 −1(𝑐) = { 𝐱 ∈ ℝ𝑛 ∶ 𝑓(𝐱) = 𝑐 }。这个记号并不声称存在反函数，事实上也没有，因为许多点共用一个值。在金属板上，𝑇(𝑥, 𝑦) = 𝑐 即 𝑥 2 + 4𝑦2 = 70 − 𝑐；当 𝑐 小于 70 时，这是一条宽为高两倍的椭圆；当 𝑐 = 70 时，只是原点一个点；当 𝑐 大于 70 时，则什么也没有。每个点恰好落在一个等值集上，也就是以它自身的值标记的那一个，因此各等值集不重叠地铺满平面，画在一起便构成等高线图。在徒步地图上，海拔的等值集就是等高线；而在金属板上，它们是温度相等的曲线，即等温线。

(1, 1)T

figure 22.1. The plate’s level sets, two degrees apart, and its gradient on a lattice. At (1, 1)T the gradient is perpendicular to the level set (darker) and misses the center (dotted). Reading a contour map. Drawn at evenly spaced values, as in Figure 22.1, the level sets show rates of change at a glance. Where the curves crowd together, a short step crosses many of them and the field changes fast; where they spread apart, it changes slowly; and a walk along one of them does not change it at all. The plate’s ellipses crowd toward the rim, where the metal cools fastest, and they crowd more along the short axis than along the long one. Contours, not graphs. A field of two variables can also be drawn as a surface, raised above each point of the plane to the height of the field there, and the plate’s surface is a dome, though this book draws contour maps instead, for two reasons. The surface needs one more dimension than the field has inputs, so that the temperature in a room, a field on ℝ 3 , would need ℝ 4 , and the loss of the one-ReLU model, with its four parameters, would need ℝ 5 , while a contour map lies in the space of inputs itself, whatever its dimension.

图 22.1. 金属板的等值集（每相邻两条相差两度），以及格点上的梯度。在 (1, 1)T 处，梯度垂直于等值集（较深），并未指向中心（虚线）。读等高线图。当按等间隔的值绘制时，如图 22.1，等值集让人一眼看出变化率。曲线密集之处，小小一步就跨过许多条，场变化很快；曲线稀疏之处，变化很慢；而沿着其中一条走，场完全不变。金属板的椭圆在边缘处变密，那里金属冷却最快；而且沿短轴比沿长轴更密。画等值线，而非画图形。二元场也可以画成一个曲面：在平面上每一点上方抬高到该点场值的高度；金属板的曲面是个穹顶。但本书改画等高线图，有两个理由。曲面需要的维数比场的输入多一维：房间里的温度是 ℝ 3 上的场，就要用 ℝ 4；单 ReLU 模型有四个参数，其损失要用 ℝ 5；而等高线图无论多少维，都躺在输入空间本身之中。

160


<!-- Page 169 -->
![page 169](images/image-194.png)
![page 169](images/image-195.png)

level sets

And the space of inputs is where a step is taken. A step is a change in the parameters, so that an arrow drawn on a contour map is a possible step, while on the surface the steepness is shown along an axis that is not a parameter at all.

而输入空间正是迈出一步的地方。一步就是参数的变化，因此在等高线图上画出的箭头就是一个可能的步长；而在曲面上，陡峭程度是沿着一个根本不是参数的轴来显示的。

f irst order
一阶

At a point 𝐩 of the plate two questions can be asked, and their answers are of different kinds. The first concerns a point already moving, which passes through 𝐩 with velocity 𝐯 and feels the temperature change at some rate: what is that rate? Its answer is a function that takes in a velocity and returns a number. The second asks in which direction to move from 𝐩 for the temperature to rise fastest, and how fast it rises then. Its answer is a direction with a rate attached, which is a vector. Both depend on what happens near 𝐩, and one computation settles both. For 𝐩 = (𝑥, 𝑦)T and a small displacement 𝐡 = (ℎ1 , ℎ2 ) T , multiplying out gives 𝑇(𝐩 + 𝐡) = 70 − (𝑥 + ℎ1 ) 2 − 4(𝑦 + ℎ2 ) 2 = 𝑇(𝐩) + (−2𝑥 ℎ1 − 8𝑦 ℎ2 ) − (ℎ2 1 + 4ℎ2 2 ).

在金属板的点 𝐩 处，可以提出两个问题，而它们的答案属于不同种类。第一个涉及一个已经在运动的点：它以速度 𝐯 经过 𝐩，感到温度以某个速率变化：这个速率是多少？它的答案是一个函数，接受一个速度，返回一个数。第二个问：从 𝐩 出发朝哪个方向移动，温度上升最快，那时上升有多快？它的答案是一个带有速率的方向，也就是一个向量。两者都取决于 𝐩 附近发生的事，而一次计算就能同时解决。对 𝐩 = (𝑥, 𝑦)T 和一个小位移 𝐡 = (ℎ1 , ℎ2 ) T，展开得 𝑇(𝐩 + 𝐡) = 70 − (𝑥 + ℎ1 ) 2 − 4(𝑦 + ℎ2 ) 2 = 𝑇(𝐩) + (−2𝑥 ℎ1 − 8𝑦 ℎ2 ) − (ℎ2 1 + 4ℎ2 2 )。

The change has split into two parts of different sizes. The middle part is in proportion to the displacement, so that halving 𝐡 halves it, while the last part is quadratic, so that halving 𝐡 cuts it to a quarter. At (1, 1), for a displacement of length one hundredth, the middle part can be as large as about eight hundredths of a degree and the last part is at most four ten-thousandths, and the smaller the displacement, the more completely the middle part dominates. The middle part is a dot product,

这个变化分裂成大小不同的两部分。中间那部分与位移成正比，所以 𝐡 减半它就减半；而最后那部分是二次的，所以 𝐡 减半它就降到四分之一。在 (1, 1) 处，对长度为百分之一的位移，中间部分最大可约为百分之八度，而最后部分至多万分之四；位移越小，中间部分就越占绝对主导。中间部分是一个点积，

−2𝑥 ℎ1 − 8𝑦 ℎ2 = ( −2𝑥 −8𝑦 ) ⋅ 𝐡,

of the displacement with a vector that depends on the point and on nothing else. Under magnification, the level sets near a point are nearly straight, nearly parallel, and nearly evenly spaced, as the level sets of a dot product are exactly.

即位移与一个只依赖于该点、别无其他的向量的点积。放大来看，一点附近的等值集近乎笔直、近乎平行、近乎等距，正如点积的等值集恰好是那样。

figure 22.2. The plate near (1, 1), magnified ten times: level sets nearly straight, parallel and evenly spaced, and (−2, −8)T perpendicular to the one through the point. The differential. Let 𝑓 be a scalar field on ℝ 𝑛 and 𝐩 a point, and suppose there is a vector 𝐠 for which

图 22.2. (1, 1) 附近的金属板，放大十倍：等值集近乎笔直、平行且等距，(−2, −8)T 垂直于经过该点的那一条。微分。设 𝑓 是 ℝ 𝑛 上的标量场，𝐩 是一点，并设存在一个向量 𝐠 使得

𝑓(𝐩 + 𝐡) = 𝑓(𝐩) + 𝐠 ⋅ 𝐡 + 𝑂(‖𝐡‖2 ),

so that the leftover stays below some fixed multiple of ‖𝐡‖2 once 𝐡 is small enough, and shrinks faster than 𝐡 does.1 Then the linear transformation

使得当 𝐡 足够小时，余项始终低于 ‖𝐡‖2 的某个固定倍数，并且比 𝐡 收缩得更快。1 于是线性变换

𝑑𝑓𝐩 (𝐡) = 𝐠 ⋅ 𝐡

1A differential asks only that the leftover shrink faster than 𝐡: that it be ‖𝐡‖ times an amount that goes to zero with 𝐡. Every function in this book that has a differential does better, with a leftover that is 𝛰(‖𝐡‖2 ), and that form is far easier to work with.

1 微分只要求余项比 𝐡 收缩得更快：即它是 ‖𝐡‖ 乘以一个随 𝐡 趋于零的量。本书中每个有微分的函数都做得更好，其余项为 𝛰(‖𝐡‖2)，而这种形式要容易处理得多。

161


<!-- Page 170 -->
![page 170](images/image-196.png)
![page 170](images/image-197.png)

chapter 22

figure 22.3. A longer plate, warmed in three places, chilled in two, and cooling toward its rim; level sets a degree apart, gradients at one scale. The gradient vanishes at the warm spots (filled), the cold spots (open), and the passes (crossed), where the level set (darker) crosses itself.

图 22.3. 一块更长的金属板，三处加热、两处冷却，并向边缘散热；等值集每相差一度一条，梯度按同一尺度绘制。梯度在热点（实心）、冷点（空心）和鞍点（叉号）处消失；在鞍点处，等值集（较深）自身相交。

is the differential of 𝑓 at 𝐩, and only one vector can play the part of 𝐠. 2 Asking for a dot product asks for nothing more than a linear part, since every linear transformation from ℝ 𝑛 to ℝ is a matrix with a single row. For the plate the leftover is −(ℎ2 1 + 4ℎ2 2 ), never more than 4‖𝐡‖2 in size, which makes it 𝑂(‖𝐡‖2 ) with the fixed multiple 4, and so

就是 𝑓 在 𝐩 处的微分，而能扮演 𝐠 这一角色的向量只有一个。2 要求一个点积，所求不过是线性部分，因为从 ℝ 𝑛 到 ℝ 的每个线性变换都是只有一行的矩阵。对金属板，余项为 −(ℎ2 1 + 4ℎ2 2 )，其大小绝不超过 4‖𝐡‖2，这使它成为 𝑂(‖𝐡‖2)，固定倍数为 4，于是

𝑑𝑇𝐩 (𝐡) = ( −2𝑥 −8𝑦 ) ⋅ 𝐡.

Not every field has a differential everywhere: a field with a crease, as ReLU has at its corner, has none along the crease, though the fields of this chapter have one at every point.

并非每个场处处都有微分：带折痕的场，如 ReLU 在其拐角处，沿折痕就没有微分；不过本章的场在每一点都有微分。

Rates. The differential answers the first question. A point passing through 𝐩 with velocity 𝐯 is at 𝐩 + 𝑡𝐯 after 𝑡 seconds, and the expansion with 𝐡 = 𝑡𝐯 gives

变化率。微分回答了第一个问题。以速度 𝐯 经过 𝐩 的点，在 𝑡 秒后位于 𝐩 + 𝑡𝐯，取 𝐡 = 𝑡𝐯 展开得

𝑓(𝐩 + 𝑡𝐯) = 𝑓(𝐩) + 𝑡 𝐠 ⋅ 𝐯 + 𝑂(𝑡2 ),

since ‖𝐡‖2 = 𝑡2 ‖𝐯‖2 and 𝐯 is fixed. The average rate of change over those 𝑡 seconds is the change divided by 𝑡, which is 𝐠 ⋅ 𝐯 + 𝑂(𝑡), for an amount held below a fixed multiple of 𝑡 2 , divided by 𝑡, is held below the same multiple of 𝑡; and that second term goes to zero with 𝑡. The rate felt in passing through 𝐩 is therefore 𝑑𝑓𝐩 (𝐯) = 𝐠 ⋅ 𝐯, which for the plate is (−2𝑥, −8𝑦)T ⋅ 𝐯. Dividing by 𝑡 was allowed because 𝑡 is a number; no one can divide by the vector 𝐡, and the definition of the differential never asks to. Since the differential is linear, rates behave as they should: doubling the speed doubles the rate, and a velocity that is the sum of two velocities produces the sum of their two rates.

因为 ‖𝐡‖2 = 𝑡2 ‖𝐯‖2 且 𝐯 固定。这 𝑡 秒内的平均变化率是变化量除以 𝑡，即 𝐠 ⋅ 𝐯 + 𝑂(𝑡)：一个保持在 𝑡 2 的某个固定倍数之下的量，除以 𝑡 后便保持在 𝑡 的同一倍数之下；而第二项随 𝑡 趋于零。因此经过 𝐩 时感受到的变化率就是 𝑑𝑓𝐩 (𝐯) = 𝐠 ⋅ 𝐯，对金属板而言即 (−2𝑥, −8𝑦)T ⋅ 𝐯。除以 𝑡 是允许的，因为 𝑡 是数；没有人能除以向量 𝐡，微分的定义也从不要求这样做。由于微分是线性的，变化率的表现合乎预期：速度加倍，变化率也加倍；一个等于两个速度之和的速度，产生的是那两个变化率之和。

steepest
最陡

The second question asks for the direction of fastest increase, and the differential, which gives the rate along every velocity, already holds the answer.

第二个问题问的是上升最快的方向，而微分给出了沿每个速度的变化率，答案已经在其中了。

2 If 𝐠 ′ also served, then (𝐠 − 𝐠′ ) ⋅ 𝐡 would be 𝛰(‖𝐡‖2 ). The choice 𝐡 = 𝑡(𝐠 − 𝐠′ ) makes it 𝑡‖𝐠 − 𝐠′ ‖ 2 , which for small positive 𝑡 cannot stay below a fixed multiple of ‖𝐡‖2 = 𝑡2 ‖𝐠 − 𝐠′ ‖ 2 unless 𝐠 = 𝐠′ .

2 若 𝐠 ′ 也能充当此角，则 (𝐠 − 𝐠′ ) ⋅ 𝐡 应为 𝛰(‖𝐡‖2)。取 𝐡 = 𝑡(𝐠 − 𝐠′ ) 使它变成 𝑡‖𝐠 − 𝐠′ ‖ 2；对小的正 𝑡，除非 𝐠 = 𝐠′，否则它不可能保持在 ‖𝐡‖2 = 𝑡2 ‖𝐠 − 𝐠′ ‖ 2 的某个固定倍数之下。

162


<!-- Page 171 -->

level sets

Along a level set. A point moving along the level set through 𝐩 keeps the value of the field fixed, so the rate it feels is zero, and 𝐠 ⋅ 𝐯 = 0 for every velocity 𝐯 along the level set, so that 𝐠 is perpendicular to the level set through 𝐩.

沿等值集。一个沿经过 𝐩 的等值集移动的点，保持场的值不变，所以它感受到的变化率为零；对沿该等值集的每个速度 𝐯 都有 𝐠 ⋅ 𝐯 = 0，因此 𝐠 垂直于经过 𝐩 的等值集。

𝑑𝑇𝐩 ∇𝑇(𝐩) 𝐯 𝑑𝑇𝐩 (𝐯)

figure 22.4. At a point 𝐩 of the plate, the gradient ∇𝛵(𝐩), a vector, and the differential 𝑑𝛵𝐩 , which turns a velocity 𝐯 into a rate. In every direction. Along a unit vector 𝐮 the rate is 𝐠 ⋅ 𝐮 = ‖𝐠‖ cos 𝜃, where 𝜃 is the angle between 𝐮 and 𝐠. The cosine is largest, equal to 1, when 𝜃 = 0, so the fastest increase lies in the direction of 𝐠 itself, at the rate ‖𝐠‖. At right angles to 𝐠 the rate is zero, which is the level set again, and directly against 𝐠 the field falls fastest, at the rate −‖𝐠‖. When 𝐠is not zero, then, it points in the direction of fastest increase, and its length is that fastest rate. It is the gradient of 𝑓 at 𝐩, written ∇𝑓(𝐩) and read “grad 𝑓,” and the answers to the two questions are joined by one formula,

图 22.4. 在金属板的点 𝐩 处，梯度 ∇𝛵(𝐩)（一个向量）与微分 𝑑𝛵𝐩（它把速度 𝐯 变成变化率）。沿任意方向。沿单位向量 𝐮 的变化率是 𝐠 ⋅ 𝐮 = ‖𝐠‖ cos 𝜃，其中 𝜃 是 𝐮 与 𝐠 的夹角。余弦在 𝜃 = 0 时最大，等于 1，所以上升最快就在 𝐠 自身的方向上，速率为 ‖𝐠‖。与 𝐠 成直角处变化率为零，这又是等值集；正对着 𝐠 的方向，场下降最快，速率为 −‖𝐠‖。因此当 𝐠 不为零时，它指向上升最快的方向，其长度就是那个最快速率。它就是 𝑓 在 𝐩 处的梯度，记作 ∇𝑓(𝐩)，读作“grad 𝑓”；两个问题的答案由一个公式连在一起，

𝑑𝑓𝐩 (𝐯) = ∇𝑓(𝐩) ⋅ 𝐯

Computed at every point, the gradient becomes a field of arrows, long where the contours crowd and short where they spread, and its negative, −∇𝑓(𝐩), points in the direction of fastest decrease.

在每一点计算梯度，它就变成一个箭头场：等值线密集处箭头长，稀疏处箭头短；而它的相反数 −∇𝑓(𝐩) 指向下降最快的方向。

The plate at one point. At (1, 1) the gradient of the plate is (−2, −8)T , and its length √68, a little over 8, is the fastest rate of warming there, in degrees per unit of distance. The level set through the point is the ellipse 𝑥 2 +4𝑦2 = 5, at 65 degrees, and the direction (4, −1)T is tangent to it there, since at the points(1 + 4𝑡, 1 − 𝑡)the quantity 𝑥 2 + 4𝑦2 equals 5 + 20𝑡2 and so leaves 5 only at second order. As it must be, (−2, −8)T ⋅ (4, −1)T = 0. The gradient points toward warmer metal, though not at the warm center, which lies in the direction (−1, −1)T , about 31∘ away. It points mostly south because at (1, 1) the temperature changes four times as fast from north to south as from east to west, so that a path that always follows the gradient heads first for the long axis of the ellipses and only then along it. The direction of fastest increase need not point at the maximum.

单点处的金属板。在 (1, 1) 处，金属板的梯度是 (−2, −8)T，其长度 √68 略大于 8，就是那里最快的升温速率，以度每单位距离计。经过该点的等值集是椭圆 𝑥 2 +4𝑦2 = 5，对应 65 度；方向 (4, −1)T 在该点与它相切，因为在点 (1 + 4𝑡, 1 − 𝑡) 处，量 𝑥 2 + 4𝑦2 等于 5 + 20𝑡2，因而只在二阶上偏离 5。理应如此，(−2, −8)T ⋅ (4, −1)T = 0。梯度指向更热的金属，但并不指向热中心——中心位于 (−1, −1)T 方向，相差约 31∘。它大致朝南，因为在 (1, 1) 处，温度从北到南的变化速度是从东到西的四倍；于是一条始终沿梯度走的路径，会先朝着椭圆的长轴前进，然后才沿着它走。上升最快的方向未必指向最大值。

f ieldwork
实地工作

A neuron. The pre-activation of a neuron is the field 𝑓(𝐱) = 𝐰 ⋅ 𝐱 + 𝑏 on ℝ 𝑛 . Its expansion 𝑓(𝐩 + 𝐡) = 𝑓(𝐩) + 𝐰 ⋅ 𝐡 is exact, with nothing left over, so that ∇𝑓 = 𝐰 at every point, the same arrow everywhere (Figure 22.5, left). The level sets 𝐰 ⋅ 𝐱 + 𝑏 = 𝑐 are hyperplanes perpendicular to 𝐰, and each time 𝑐 grows by 1 the hyperplane moves a distance 1/‖𝐰‖, so that they are parallel and evenly spaced, and crowded together when 𝐰 is long. The neuron’s dividing hyperplane is the level set at 𝑐 = 0. The pre-activation rises fastest, at the rate ‖𝐰‖, when the input moves along the pattern the neuron stores, and does not change at all when the input moves at right angles to it.

一个神经元。神经元的预激活是 ℝ 𝑛 上的场 𝑓(𝐱) = 𝐰 ⋅ 𝐱 + 𝑏。它的展开式 𝑓(𝐩 + 𝐡) = 𝑓(𝐩) + 𝐰 ⋅ 𝐡 是精确的，毫无余项，因此在每一点 ∇𝑓 = 𝐰，处处是同一个箭头（图 22.5 左）。等值集 𝐰 ⋅ 𝐱 + 𝑏 = 𝑐 是垂直于 𝐰 的超平面；每当 𝑐 增加 1，超平面就移动距离 1/‖𝐰‖，因此它们平行且等距，当 𝐰 很长时便密集。神经元的分界超平面就是 𝑐 = 0 的等值集。当输入沿神经元所储存的模式移动时，预激活上升最快，速率为 ‖𝐰‖；当输入与它成直角移动时，则完全不变。

163


<!-- Page 172 -->
![page 172](images/image-198.png)

chapter 22

figure 22.5. Left, the pre-activation 2𝑥 + 𝑦: parallel, evenly spaced level sets, and the gradient 𝐰 = (2, 1)T everywhere. Right, 𝑥𝑦, whose level set at 0 is the two axes, crossing at a pass.

图 22.5. 左：预激活 2𝑥 + 𝑦，平行且等距的等值集，梯度处处为 𝐰 = (2, 1)T。右：𝑥𝑦，它在 0 处的等值集是两条坐标轴，在一个鞍点处相交。

Squared length. The field 𝑓(𝐱) = ‖𝐱‖2 = 𝐱 ⋅ 𝐱 makes sense on ℝ 𝑛 for every 𝑛, and

长度平方。场 𝑓(𝐱) = ‖𝐱‖2 = 𝐱 ⋅ 𝐱 对任意 𝑛 在 ℝ 𝑛 上都有意义，且

(𝐩 + 𝐡) ⋅ (𝐩 + 𝐡) = 𝐩 ⋅ 𝐩 + 2 𝐩 ⋅ 𝐡 + 𝐡 ⋅ 𝐡,

so that ∇𝑓(𝐩) = 2𝐩 and the leftover is ‖𝐡‖2 . The level sets are the spheres centered at the origin, and the gradient at each point aims straight outward, perpendicular to the sphere through that point, with length twice the radius. A pass. The field 𝑓(𝑥, 𝑦) = 𝑥𝑦 expands as

于是 ∇𝑓(𝐩) = 2𝐩，余项为 ‖𝐡‖2。等值集是以原点为中心的球面，每一点的梯度笔直朝外，垂直于经过该点的球面，长度为半径的两倍。一个鞍点。场 𝑓(𝑥, 𝑦) = 𝑥𝑦 展开为

(𝑥 + ℎ1 )(𝑦 + ℎ2 ) = 𝑥𝑦 + 𝑦 ℎ1 + 𝑥 ℎ2 + ℎ1ℎ2 ,

so that ∇𝑓(𝑥, 𝑦) = (𝑦, 𝑥)T and the leftover is ℎ1ℎ2 . The level sets 𝑥𝑦 = 𝑐 are hyperbolas, in the first and third quadrants when 𝑐 is positive and in the second and fourth when it is negative, and at 𝑐 = 0 the level set is the pair of axes, a single level set that crosses itself (Figure 22.5, right). At the crossing the gradient is 𝟎. Along the diagonal 𝑦 = 𝑥 the field equals 𝑥 2 and rises away from the origin, and along 𝑦 = −𝑥 it equals −𝑥 2 and falls. The origin is a mountain pass: the lowest point of the ridge and the highest point of the road that crosses it.

于是 ∇𝑓(𝑥, 𝑦) = (𝑦, 𝑥)T，余项为 ℎ1ℎ2。等值集 𝑥𝑦 = 𝑐 是双曲线：𝑐 为正时在第一和第三象限，为负时在第二和第四象限；而 𝑐 = 0 时等值集是两条坐标轴，即一条自身相交的等值集（图 22.5 右）。在交叉处梯度为 𝟎。沿对角线 𝑦 = 𝑥，场等于 𝑥 2，离开原点而上升；沿 𝑦 = −𝑥，它等于 −𝑥 2 而下降。原点是山口：山脊的最低点，也是穿山道路的最高点。

level ground
平坦处

A point where the gradient is zero is flat. 3 Every rate there is zero, and no small step changes the field to first order. The warm center of the plate is flat, and so is the pass of 𝑥𝑦, and the difference between them lies in the leftover. At the center of the plate the leftover −(ℎ2 1 + 4ℎ2 2 ) is negative in every direction, so that every small step lowers the temperature, while at the pass the leftover ℎ1ℎ2 takes both signs. Flat points come in several kinds, among them maxima, minima, and passes, and the plate of Figure 22.3 has seven of them: three maxima, two minima, and two passes.

梯度为零的点是平坦的。3 那里每个变化率都为零，任何小步都不会在一阶上改变场。金属板的热中心是平坦的，𝑥𝑦 的鞍点也是平坦的，二者的差别在于余项。在金属板中心，余项 −(ℎ2 1 + 4ℎ2 2 ) 在每个方向上都为负，所以任何小步都使温度降低；而在鞍点处，余项 ℎ1ℎ2 取两种符号。平坦点有若干种类，其中包括极大值、极小值和鞍点；图 22.3 的金属板上有七个：三个极大值、两个极小值和两个鞍点。

3Other books say critical.

3 其他书称之为临界点。

164


<!-- Page 173 -->
![page 173](images/image-199.png)
![page 173](images/image-200.png)
![page 173](images/image-201.png)

level sets

𝑎 𝑐

𝑦 = 𝑥

𝑦 = 7

figure 22.6. The teacher’s loss over intercept 𝑎 (across) and slope 𝑐 (up), with level sets 3.7, 4, 6 and 10 about the best line. The line 𝑦 = 𝑥 is on the level set 4, the line 𝑦 = 7 on 10. The axes are at different scales. Flat points have appeared in this book before, without the name. The direction 𝐯1 of largest singu lar value of a matrix 𝐀 was found by showing that no small tilt of 𝐯1 along the sphere changed ‖𝐀𝐯‖ to first order, which is the same argument with the moving point confined to the sphere. The normal equations say that the teacher’s loss 𝐿(𝑎, 𝑐), a scalar field on the plane of settings, is flat at the best set ting. The level sets of that loss, in Figure 22.6, are ellipses about the best line 𝑦 = 1.4 + 0.8𝑥, where the loss is 3.6, and they are extraordinarily long and thin, the long axis of each about 37 times the short. The data explain the thinness: raising the intercept by one unit while lowering the slope by about a seventh pivots the line about its point above 𝑥 ≈ 7.3, near the middle of the five first scores, and so hardly moves the five predictions or the loss. A step of the same length in the perpendicular direction steepens the line instead, and shifts the five predictions by between five and nine points.

图 22.6. 老师的损失关于截距 𝑎（横向）和斜率 𝑐（纵向）的图，围绕最佳直线有 3.7、4、6 和 10 几条等值集。直线 𝑦 = 𝑥 落在等值集 4 上，直线 𝑦 = 7 落在 10 上。两轴尺度不同。平坦点此前在本书中出现过，只是没有这个名字。矩阵 𝐀 具有最大奇异值的方向 𝐯1，是通过证明 𝐯1 沿球面作任何小倾斜都不会在一阶上改变 ‖𝐀𝐯‖ 而找到的；这与这里的论证相同，只是把动点限制在球面上。正规方程说明，老师的损失 𝐿(𝑎, 𝑐) 作为设定平面上的标量场，在最佳设定处是平坦的。该损失的等值集（图 22.6）是围绕最佳直线 𝑦 = 1.4 + 0.8𝑥 的椭圆，那里损失为 3.6；这些椭圆格外狭长，每条的长轴约为短轴的 37 倍。数据解释了这种细长：把截距提高一个单位，同时把斜率降低约七分之一，直线便绕它在 𝑥 ≈ 7.3 上方的点转动——那正接近五个第一次得分的中间——因而五个预测和损失几乎不动。而在垂直方向上迈出同样长度的一步，反而使直线变陡，并把五个预测移动五到九分。

upsta irs
更上层楼

Nothing in this chapter needed the plane. The expansion, the definition of the differential, and the argument from the dot product all run unchanged in ℝ 𝑛 , where the level sets of a field are no longer curves. The loss of a network with a million parameters is a field on ℝ 1,000,000, and away from flat points its level sets are surfaces of one dimension fewer,

本章没有什么用到了平面。展开式、微分的定义以及基于点积的论证，在 ℝ 𝑛 中全都原样成立，在那里场的等值集不再是曲线。一个有百万参数的网络，其损失是 ℝ 1,000,000 上的场；在平坦点之外，它的等值集是少一维的超曲面，

which cannot be drawn. The gradient is still perpendicular to them and still points in the direction of fastest increase, since no step of the argument used a picture.

这无法画出来。梯度仍垂直于它们，仍指向上升最快的方向，因为论证中没有一步用到图形。

figure 22.7. The ellipsoids of 𝑥 2 /1.52 + 𝑦2 /1.12 + 𝑧2 /0.92 , the near corner cut away. On the cut faces the curves darken as the field grows, and the gradient crosses them at right angles, lengthening away from the center.

图 22.7. 𝑥 2 /1.52 + 𝑦2 /1.12 + 𝑧2 /0.92 的椭球面，切去了近处一角。在切面上，曲线随场增大而变深，梯度以直角穿过它们，并随远离中心而变长。

165

<!-- Image omitted -->


<!-- Page 174 -->


<!-- Page 175 -->

23
