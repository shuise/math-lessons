---
title: "Maths in a minute: the Fibonacci sequence"
source: "https://plus.maths.org/maths-minute-fibonacci-sequence"
date: "2020-05-01"
reading: "reading-08.html"
---

# Maths in a minute: the Fibonacci sequence

![Leonardo Fibonacci c1175-1250.](https://plus.maths.org/issue3/fibonacci/fibonacci.jpg)

Leonardo Fibonacci c1175-1250.

The Fibonacci sequence

$$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, ...$$ is one of the most famous number sequences of them all. We've given you the first few numbers here, but what's the next one in line? It turns out that the answer is simple. Every number in the Fibonacci sequence (starting from $2$) is the sum of the two numbers preceding it: \begin{eqnarray\*} 2 & = & 1 &+& 1 \\\\ 3 & = & 1 &+& 2 \\\\ 5 & = & 2 &+& 3\\\\ 8 & = & 3 &+& 5, \end{eqnarray\*} and so on. So it's pretty easy to figure out that the next number in the sequence above is $55+89 = 144,$ and (in theory at least) to work out all numbers that follow from here to infinity.

  

Hear the music of the Fibonacci sequence in our [podcast](https://plus.maths.org/content/tour-through-maths-and-music)!

### Where does it come from?

The Fibonacci is named after the mathematician [Leonardo Fibonacci](https://plus.maths.org/content/life-and-numbers-fibonacci) who stumbled across it in the 12th century while contemplating a curious problem. Fibonacci started with a pair of fictional and slightly unbelievable baby rabbits, a baby boy rabbit and a baby girl rabbit.

![rabbits](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2014/Fibonnaci2/fib1.jpg)

They were fully grown after one month

![rabbits](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2014/Fibonnaci2/fib2.png)

and did what rabbits do best, so that the next month two more baby rabbits (again a boy and a girl) were born.

![rabbits](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2014/Fibonnaci2/fib2.jpg)

The next month these babies were fully grown and the first pair had two more baby rabbits (again, handily a boy and a girl).

![rabbits](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2014/Fibonnaci2/fib4.jpg)

Ignoring problems of in-breeding, the next month the two adult pairs each have a pair of baby rabbits and the babies from last month mature.

![rabbits](https://plus.maths.org/content/sites/plus.maths.org/files/articles/2014/Fibonnaci2/fib5.jpg)

Fibonacci asked how many rabbits a single pair can produce after a year with this highly unbelievable breeding process (rabbits never die, every month each adult pair produces a mixed pair of baby rabbits who mature the next month). He realised that the number of adult pairs in a given month is the total number of rabbits (both adults and babies) in the previous month. Writing $A_n$ for the number of adult pairs in the $nth$ month and $R_n$ for the total number of pairs in the $nth$ month, this gives $$A_n = R\_{n-1}.$$ Fibonacci also realised that the number of baby pairs in a given month is the number of adult pairs in the previous month. Writing $B_n$ for the number of baby pairs in the $nth$ month, this gives $$B_n = A\_{n-1} = R\_{n-2}.$$ Therefore, the total number of pairs of rabbits (adult+baby) in a particular month is the sum of the total pairs of rabbits in the previous two months: $$R_n = A_n + B_n = R\_{n-1}+R\_{n-2}.$$ Starting with one pair, the sequence we generate is exactly the sequence at the start of this article. And from that we can see that after twelve months there will be $144$ pairs of rabbits.

### Where does it go?

Real rabbits don't breed as Fibonacci hypothesised, but his sequence still appears frequently in nature, as it seems to capture some aspect of growth. You can find it, for example, in the turns of natural spirals, in plants, and in the family tree of bees. The sequence is also closely related to a famous number called the *golden ratio*. To find out more visit our *[collection of articles about Fibonacci and his mathematics](https://plus.maths.org/content/fantastic-fibonacci)*. And if you'd like to hear how the Fibonacci sequence sounds you should listen to our [podcast](https://plus.maths.org/content/tour-through-maths-and-music)!

------------------------------------------------------------------------

### About the author

[Rachel Thomas](https://plus.maths.org/content/people/index.html#rachel) is Editor of *Plus*.
