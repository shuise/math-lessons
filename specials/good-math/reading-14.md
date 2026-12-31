---
title: "Maths in a minute: Euler's identity"
source: "https://plus.maths.org/maths-minute-eulers-identity"
date: "2017-09-15"
reading: "reading-14.html"
---

# Maths in a minute: Euler's identity

Euler's identity is often hailed as the most beautiful formula in mathematics. People wear it on T-shirts and get it tattooed on their bodies. Why?

The identity reads $$e^{i\pi}+1=0,$$

![Leonhard Euler, 1707-1783. Portrait by Johann Georg Brucker.](https://plus.maths.org/issue45/features/sangwin/Euler_portraitcolour.jpg)

Leonhard Euler, 1707-1783. Portrait by Johann Georg Brucker.

where $e= 2.7182818284... $ is the base of the natural logarithm, $\pi=3.1415926535...$ is the ratio between a circle's circumference and diameter, and $i =\sqrt{-1}$. These three constants are extremely important in maths — and since the identity also involves $0$ and $1$, we have a formula that connects five of the most important numbers in mathematics using four of the most important mathematical operations and relations – addition, multiplication, exponentiation and equality. That's why mathematicians love Euler's identity so much.

But where does it come from and what does it mean? As we mentioned above, $i =\sqrt{-1}$. This might seem shocking because negative numbers are not supposed to have square roots. However, if we simply decree that $-1$ does have a square root and call it $i$, then we can build a whole new class of numbers, called the *complex numbers*. Complex numbers have the form $x+iy,$ where $x$ and $y$ are ordinary real numbers (for the complex number $i$ we have $x=0$ and $y=1$). See [here](https://plus.maths.org/content/maths-minute-complex-numbers) for a quick introduction to complex numbers and how to calculate with them. Note that a real number can also be viewed as a complex number. The number $-1$, for example, is a complex number with $x=-1$ and $y=0$.

Just like a real number is represented by a point on a number line, a complex number $z$ is represented by a point on the plane. To the complex number $z=x+iy$ we associate the point with coordinates $(x,y)$.

![Cartesian coordinates](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2017/Euler/cartesian.png)

In this description we used Cartesian coordinates: they describe the location of a point by telling you how far to walk along the horizontal direction and how far to walk along the vertical direction. Sometimes, however, it's more convenient to describe the location of a point in terms of the arrow starting at the crossing point of the two axes as shown below.

![Polar coordinates](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2017/Euler/polar.png)

To define that arrow you need its length $r$ and the angle $\theta$ it makes with the positive $x$-axis (measured anti-clockwise). These are the *polar coordinates* of our point. Basic trigonometry (see the diagram below) tells us that if a point has Cartesian coordinates $(x,y)$ and polar coordinates $(r,\theta)$, then $$x=r \cos{(\theta)}$$ and $$y=r \sin{(\theta)}.$$

![trigonometry](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2017/Euler/trig.png)

Therefore the complex number $z$ represented by our point, $x+iy$, can also be written as $$z= r (\cos{(\theta)}+i\sin{(\theta)}).$$ Here comes the crucial point. It just so happens that for real numbers $r$ and $\theta$ $$ r(\cos{(\theta)} + i \sin{(\theta)}) = re^{i\theta}.$$

You can prove this using *power series*, see [here](https://plus.maths.org/content/beauty-mathematics) to find out more. It's a beautiful fact that the exponential function and the two trigonometric functions sine and cosine are linked in this way. And it means that any complex number $z$ can be written as $re^{i\theta}$ where $r$ is the length of the line connecting the point on the plane that is associated to $z$ to the crossing point of the axes, and $\theta$ is the angle that line makes with the positive $x$-axis (measured anti-clockwise).

This now makes Euler's identity crystal clear. The complex number $e^{i\pi} = 1 \times e^{i\pi}$ represents the point on the plane at distance $1$ from the crossing point of the axes with an associated angle of $\pi$. That's the point with Cartesian coordinates $(-1,0)$ which represents the complex number $-1$.

![Euler's identity](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2017/Euler/Euler.png)

Putting all this together, we see that $$e^{i\pi} = -1,$$ which means that $$e^{i\pi}+1 = 0.$$ And that's Euler's identity.
