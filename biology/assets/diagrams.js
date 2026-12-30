/* 离线矢量图。每幅图附阅读提示，切换视图不影响掌握记录。 */
(function () {
  'use strict';
  const ink='#193b38', teal='#11665b', blue='#275c99', red='#994020',
    mint='#d9f0e6', sky='#dfebfb', sand='#fce7ce', white='#fff', gray='#506967';
  const all={}, byCard={};
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const box=(x,y,w,h,fill,stroke='none',r=9)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
  const oval=(x,y,a,b,fill,stroke='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const dot=(x,y,r,c)=>oval(x,y,r,r,c);
  const path=(d,c=ink,w=2,fill='none',dash='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'"/>';
  const line=(x,y,a,b,c=gray,w=1.5,dash)=>path('M'+x+' '+y+'L'+a+' '+b,c,w,'none',dash);
  const txt=(x,y,s,c=ink,size=15,bold=500,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+bold+'" fill="'+c+'">'+s+'</text>';
  const label=(x,y,s,c)=>txt(x,y,s,c,15,700);
  function arrow(x,y,a,b,c=teal,dash='') {
    const angle=Math.atan2(b-y,a-x);
    return line(x,y,a,b,c,2,dash)+[.54,-.54].map(d=>line(a,b,a-7*Math.cos(angle+d),b-7*Math.sin(angle+d),c,2)).join('');
  }
  function fig(key,title,height,drawing,note) {
    all[key]={title,body:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 '+height+'" role="img" aria-label="'+title+'"><title>'+title+'</title>'+box(0,0,336,height,'#f7faf8')+drawing+'</svg><figcaption>'+note+'</figcaption>'};
  }
  function bind(ids,...keys) {
    ids.forEach(id=>{byCard[id]=keys;});
  }
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
  const chip=(x,y,w,s,bg=mint,c=teal)=>box(x,y,w,34,bg)+label(x+w/2,y+22,s,c);
  // 细胞器采用结构特征图，不暗示相对大小。
  const mito=(x,y)=>'<g transform="translate('+x+' '+y+')">'+oval(0,0,58,31,sand,red,2)+
    path('M-50 0 C-49 -19 -28 -21 -28 -21 L-26 6 Q-21 14 -18 5 L-16 -24 L-6 -25 L-4 3 Q0 13 5 2 L6 -25 L17 -24 L19 6 Q23 14 27 5 L28 -21 C65 -9 54 26 0 25 C-34 25 -50 16 -50 0Z',red,2,'#fff8ec')+'</g>';
  const plastid=(x,y)=>oval(x,y,60,32,mint,teal,2)+oval(x,y,55,27,'none',teal)+line(x-38,y,x+38,y,teal,3)+many(3,i=>many(5,j=>box(x-41+31*i,y-15+j*6,20,5,teal,'none',2)));
  const golgi=(x,y)=>many(4,i=>path('M'+(x-36+i*3)+' '+(y+i*11)+' q32 -14 '+(72-i*5)+' 0',blue,6))+dot(x+47,y+16,5,blue)+dot(x-44,y+27,4,blue);
  const er=(x,y)=>many(3,i=>path('M'+x+' '+(y+i*14)+' q20 -9 40 0 t40 0',teal,6)+many(5,j=>dot(x+j*16+6,y+14*i+(j<2?-11:j===2?-8:-3),2.6,ink)));
  const rib=(x,y)=>oval(x,y-6,21,14,sky,blue,2)+oval(x,y+9,16,8,sky,blue,2);
  fig('double','双层膜',268,mito(76,66)+label(236,30,'线粒体',red)+txt(239,61,'内膜向内折叠成嵴')+txt(230,86,'内部为基质')+line(77,70,136,54,red)+line(136,54,162,54,red)+line(15,127,321,127,'#c9dcd5')+plastid(76,192)+label(236,157,'叶绿体',teal)+txt(236,188,'类囊体堆叠成基粒')+txt(230,214,'周围为基质')+line(77,188,164,183,teal)+txt(168,250,'外被膜均为两层，内部结构不同',gray,14),'看内部的膜。线粒体的嵴与内膜连续；叶绿体的类囊体是包膜内另一套膜结构。');
  fig('single','单层膜',264,er(36,45)+golgi(249,39)+label(79,104,'粗面内质网')+label(249,104,'高尔基体')+txt(79,125,'附着核糖体',gray,14)+txt(249,125,'扁平囊与囊泡',gray,14)+oval(79,179,33,33,sand,red,2)+many(7,i=>dot(79+19*Math.cos(i),179+18*Math.sin(i),3,red))+box(191,146,110,66,sky,blue,26)+txt(246,184,'细胞液',blue)+label(79,238,'溶酶体')+label(245,238,'液泡'),'图中各细胞器均由一层生物膜围成。内质网表面的深色颗粒是核糖体，不是额外的一层膜。');
  fig('bare','无膜结构',160,rib(82,61)+line(36,61,127,61,red,2)+many(5,i=>line(203+i*5,30,203+i*5,77,teal,3)+line(241,60+i*5,287,60+i*5,teal,3))+label(82,114,'核糖体')+label(244,114,'中心体')+txt(82,139,'大小两个亚基',gray,14)+txt(244,139,'示意一对中心粒',gray,14),'核糖体合成多肽。典型动物细胞的中心体含一对近乎垂直排列的中心粒及其周围物质，与微管组织有关。');
  bind([76],'double','single','bare');bind([77,147],'double','light');bind([78,79,80,83,184,195],'single','double','bare');bind([81,82,84],'bare','single','double');
  fig('secrete','分泌路线',318,box(8,12,320,247,mint)+er(36,56)+label(230,43,'① 粗面内质网')+txt(231,68,'合成与初加工',gray)+arrow(81,100,81,121)+oval(81,136,13,13,white,teal,2)+dot(81,136,5,red)+arrow(100,137,181,137)+golgi(242,126)+label(242,182,'② 高尔基体')+txt(82,167,'运输囊泡',teal)+arrow(242,190,242,209)+oval(242,228,16,16,white,teal,2)+dot(242,228,6,red)+arrow(222,228,170,228)+path('M10 258 H113 C130 258 104 222 140 222 S150 258 167 258 H326',teal,5)+dot(140,238,5,red)+arrow(140,249,140,279,red)+dot(140,290,5,red)+label(246,288,'③ 胞吐',red)+txt(60,289,'细胞外',gray)+txt(57,210,'细胞质',teal),'从黑色核糖体开始，沿箭头追踪橙色分泌蛋白。囊泡膜与细胞膜融合，囊泡腔与细胞外相通。');
  bind([85,86,111,112,193,194,196],'secrete','single');
  const bilayer=y=>many(20,i=>[1,-1].map(d=>{
    const x=16+16*i,t=y-25*d;
    return line(x-2,t,x-3,y-d*2,teal,2)+line(x+2,t,x+4,y-d*2,teal,2)+dot(x,t,6,teal);
  }).join(''));
  fig('membrane','膜的结构',228,box(7,74,322,72,mint)+bilayer(110)+box(65,68,39,82,sky,blue,17)+box(207,69,24,81,sand,red,11)+box(240,69,24,81,sand,red,11)+path('M82 68 V52 L66 36 M82 52 L97 36',blue,3)+dot(66,36,5,blue)+dot(97,36,5,blue)+txt(167,29,'糖链',blue)+line(110,36,145,26,blue)+txt(276,29,'细胞外',teal)+txt(267,205,'细胞质',teal)+line(28,137,28,164)+txt(47,182,'亲水头部')+line(139,112,139,164)+txt(143,182,'疏水尾部')+line(235,147,248,164)+txt(259,182,'通道蛋白',red)+txt(86,205,'跨膜糖蛋白',blue)+line(82,150,91,189,blue),'由糖链判断膜的外侧。两排绿色圆点代表亲水头部，尾部相对排列。跨膜蛋白的方向和功能具有特异性。');
  fig('transport','运输方向',240,bilayer(117)+box(140,75,22,84,sky,blue)+box(174,75,22,84,sky,blue)+box(257,75,45,84,sand,red,20)+many(3,i=>many(4,j=>dot(31+111*i+j*14,50+j%2*10,4,ink))+dot(38+111*i,180,4,ink))+arrow(56,68,56,169)+arrow(168,68,168,169,blue)+arrow(279,168,279,68,red)+label(56,24,'自由扩散',teal)+label(168,24,'协助扩散',blue)+label(279,24,'主动运输',red)+txt(57,208,'穿过脂双层')+txt(168,208,'经通道示例')+txt(279,208,'需要能量',red)+txt(168,231,'上方浓度高 · 下方浓度低',gray,14),'以不带电的溶质为例。前两种顺浓度梯度净移动，右侧逆浓度梯度。离子还要考虑膜电位，主动运输可间接利用能量。');
  bind([44,67,68,69,70,71,72,73,74,75],'membrane','transport');bind([...range(104,110),...range(113,117)],'transport','membrane');
  fig('osm','质壁分离',213,many(2,i=>{
    const x=12+174*i,p=i?21:6;
    return box(x,38,138,123,'#e4eddf',teal,13)+box(x+p,38+p,138-2*p,123-2*p,mint,red,14)+box(x+p+11,51+p,116-2*p,97-2*p,sky,blue,16)+txt(x+69,105,'液泡',blue);
  })+label(81,24,'吸水状态')+label(255,24,'失水状态')+arrow(144,105,195,105,red)+txt(82,187,'外框为细胞壁',teal)+txt(249,187,'内侧橙线为细胞膜',red),'由左到右表示状态变化。外液可进入细胞壁与原生质层之间的间隙。蓝色液泡缩小，细胞壁形状变化较小。');
  bind([99,100,101,102,103],'osm','transport');
  fig('nucleus','细胞核',232,oval(139,115,98,86,sky,blue,3)+oval(139,115,90,78,'none',blue,2)+box(219,98,25,28,sky,'none',0)+oval(108,119,29,24,blue)+txt(108,124,'核仁',white)+path('M94 67 q18 30 39 5 t46 9 t-10 35 t-4 38 t-35 11',teal,4)+txt(278,53,'双层核膜',blue)+line(206,54,240,48,blue)+arrow(196,112,272,112,red)+txt(285,93,'核孔',red)+txt(278,138,'mRNA',red)+line(160,149,224,179,teal)+txt(258,185,'染色质',teal)+txt(123,222,'核内',gray),'核孔是选择性通道。箭头示意成熟mRNA出核，某些核蛋白则向相反方向运输。核仁没有包膜。');
  bind([89,90,91,92,93,95,192],'nucleus','membrane');
  fig('light','光合作用',319,box(9,43,318,234,mint,teal,39)+box(15,49,306,222,'none',teal,34)+plastidStack()+txt(66,24,'光能',red)+arrow(65,29,68,80,red)+txt(150,24,'H₂O',blue)+arrow(141,31,102,81,blue)+arrow(93,144,105,195,blue)+txt(106,217,'O₂',blue)+txt(70,168,'光反应',teal)+txt(80,247,'类囊体膜',teal)+oval(258,137,42,48,white,teal,2)+label(258,134,'碳固定')+txt(258,156,'与还原')+txt(263,24,'CO₂',blue)+arrow(261,28,260,87,blue)+arrow(111,116,212,116,red)+txt(162,91,'ATP',red,14)+txt(162,107,'NADPH',red,14)+arrow(213,145,111,145,teal)+txt(168,166,'ADP＋Pi',teal,14)+txt(168,183,'NADP⁺',teal,14)+arrow(259,186,259,218)+txt(258,239,'有机物')+txt(168,303,'绿色区域为叶绿体基质',teal,14),'先看水和二氧化碳各自进入哪里，再看两阶段之间的双向物质交换。Pi 表示无机磷酸。暗反应并非只能在黑暗中发生。');
  function plastidStack(){return many(5,i=>box(39,85+i*12,68,10,teal,'none',5));}
  fig('resp','有氧呼吸',312,chip(14,17,85,'葡萄糖')+arrow(103,34,143,34)+chip(149,17,92,'丙酮酸')+txt(285,39,'少量ATP',red,13)+txt(101,75,'① 细胞质基质',teal)+arrow(195,52,195,131)+box(12,92,312,206,sand,red,44)+path('M33 144 Q33 108 75 108 H269 Q306 108 306 146 V223 H279 V193 Q268 172 258 193 V252 H210 V203 Q201 183 192 203 V252 H141 V203 Q131 183 121 203 V252 H70 Q33 252 33 217 Z',red,2,white)+label(111,151,'② 线粒体基质')+txt(230,151,'CO₂＋少量ATP',red,13)+txt(154,177,'还原型辅酶',blue)+arrow(158,185,159,222,blue)+txt(82,207,'O₂',blue)+arrow(84,214,84,240,blue)+txt(168,278,'③ 内膜上产生水和大量ATP',red,15,700),'真核细胞以葡萄糖为底物。第一、二阶段生成的还原当量参与第三阶段。CO₂在第二阶段产生，O₂在第三阶段消耗。图中省略中间反应。');
  fig('net','净光合速率',256,arrow(42,214,42,22,ink)+arrow(38,165,316,165,ink)+txt(74,17,'净吸收 CO₂',ink,14)+txt(283,190,'光照强度',ink,13)+path('M42 208 Q62 188 79 165 C147 75 178 51 299 51',teal,3)+line(238,55,238,165,gray,1,'4 4')+dot(79,165,4,red)+dot(42,208,4,red)+txt(119,187,'补偿点',red)+txt(238,36,'趋于饱和',teal)+txt(125,228,'黑暗中净释放 CO₂',red,14)+txt(23,170,'0')+txt(20,110,'＋')+txt(20,207,'−'),'纵轴是净吸收量。曲线与横轴相交时总光合速率等于呼吸速率。若假定呼吸速率不变，黑暗中释放量的绝对值可用于估算总光合速率。');
  bind([136,137,138,141,142,145],'resp','net');bind([151,152,153,154,197],'light','net');bind([155,156,157],'net','light','resp');
  fig('pigment','色素层析',226,box(28,13,103,194,white,'#c1d1c8',3)+line(33,26,126,26,gray,1,'3 3')+line(33,186,126,186,gray,1,'4 3')+many(4,i=>{
    let y=[48,83,124,158][i];return box(38,y-5,82,[6,9,17,11][i],['#ed8920','#f6cd36','#087461','#91b835'][i],'none',1)+line(121,y,167,y,gray,1)+txt(177,y+5,['胡萝卜素','叶黄素','叶绿素 a','叶绿素 b'][i],ink,15,600,'start');
  })+txt(194,25,'溶剂前沿',gray,13)+txt(184,193,'点样线',gray,13)+arrow(297,184,297,36),'从下往上读，离点样线最远的是胡萝卜素。色带宽度仅示意，不代表所有叶片的色素含量比例。');
  bind([146,148,149,198],'pigment','light');
  const chrom=(x,y,c,dual=true)=>path('M'+(x-7)+' '+(y-15)+' l14 30'+(dual?' m0 -30 l-14 30':''),c,5)+dot(x,y,3.4,ink);
  fig('cycle','有丝分裂计数',310,label(168,24,'以 2n＝2 的细胞为例')+many(4,i=>{
    const x=48+80*i;
    let drawing=i<2?chrom(x-13,85,teal,i===1)+chrom(x+13,85,red,i===1):
      i===2?many(2,j=>chrom(x-12,65+39*j,teal,false)+chrom(x+12,65+39*j,red,false)):
      chrom(x-13,85,teal,false)+chrom(x+13,85,red,false);
    return oval(x,85,35,47,white,'#a3c4b8',2)+drawing+txt(x,156,['复制前','中期','后期','每个子细胞'][i],ink,13,600);
  })+many(3,i=>box(8,170+44*i,320,39,i===1?sky:mint)+txt(78,195+44*i,['染色体数','核DNA分子数','姐妹染色单体数'][i],ink,13,600)+txt(238,195+44*i,['2 → 2 → 4 → 2','2 → 4 → 4 → 2','0 → 4 → 0 → 0'][i],i===1?blue:teal,16,700)),'深色点示意着丝粒，颜色区分两条同源染色体。后期按一个尚未分开的细胞计数，最后一列只计一个子细胞。图中仅示意计数，不表示纺锤体方向。');
  fig('dnaQty','核DNA含量',242,arrow(38,201,38,20,ink)+arrow(36,201,322,201,ink)+txt(120,20,'每个细胞的核 DNA 量',ink,14)+txt(19,65,'4C')+txt(19,136,'2C')+line(38,60,308,60,gray,1,'3 5')+line(38,131,308,131,gray,1,'3 5')+path('M38 131 H99 L162 60 H270 V131 H309',blue,3)+many(3,i=>line([99,162,211][i],45,[99,162,211][i],201,gray,1,'3 5'))+txt(68,223,'G₁')+txt(131,223,'S')+txt(186,223,'G₂')+txt(239,223,'M')+txt(293,223,'G₁')+txt(132,157,'DNA复制',blue)+txt(255,39,'胞质分裂结束',red,13)+arrow(273,43,273,58,red),'以二倍体为例，C 表示一套未复制染色体的DNA含量。S期逐渐加倍，后期着丝粒分开时不下降，形成两个子细胞后每个回到2C。');
  bind([162,163,164,165,167,169,170],'cycle','dnaQty');
  fig('meiosis','减数分裂',296,oval(168,46,51,35,white,teal,2)+chrom(153,46,teal)+chrom(183,46,red)+txt(56,51,'复制后',ink)+txt(272,51,'2n，4C',ink)+many(2,i=>{
    const x=84+168*i,c=i?red:teal;
    return arrow(151+i*34,82,x,114,c)+oval(x,143,36,26,white,c,2)+chrom(x,143,c)+many(2,j=>arrow(x,172,x-39+78*j,213,c)+oval(x-39+78*j,238,25,22,white,c,2)+chrom(x-39+78*j,238,c,false));
  })+txt(168,143,'减Ⅰ',ink,14,700)+txt(168,162,'n，2C',ink,13)+txt(168,227,'减Ⅱ',ink,14,700)+txt(168,246,'n，C',ink,13)+txt(168,283,'以精细胞形成、2n＝2 为例',gray,14),'减Ⅰ分开红绿两条同源染色体，减Ⅱ分开姐妹染色单体。每一行的数值均按单个细胞计，忽略互换。形成卵细胞时细胞质分配不同。');
  bind([208,209,210,211,212,226],'meiosis','cycle','dnaQty');
  fig('cross','遗传棋盘',261,label(168,25,'Aa × Aa　完全显性')+txt(183,53,'亲本一的配子',gray,14)+txt(159,78,'A  ½',teal)+txt(257,78,'a  ½',red)+txt(52,122,'A  ½',teal)+txt(52,182,'a  ½',red)+many(4,i=>{
    const x=115+i%2*98,y=89+Math.floor(i/2)*60;
    return box(x,y,90,55,[sky,mint,mint,sand][i])+label(x+45,y+23,['AA','Aa','Aa','aa'][i])+txt(x+45,y+44,'¼',gray,14);
  })+txt(54,151,'亲本二',gray,13)+txt(168,234,'显性中杂合子占 2/3',teal,17,700),'每个格子的概率为 ½ × ½。限定显性后去掉右下角的 aa，保留三个等可能的格子，其中两个为 Aa。');
  bind([200,201,202,203,206],'cross','meiosis');
  fig('pairs','碱基配对',253,txt(60,27,'5′',blue)+txt(276,27,'3′',red)+line(60,42,60,207,blue,4)+line(276,42,276,207,red,4)+many(4,i=>{
    let y=56+45*i;
    return dot(60,y,7,blue)+dot(276,y,7,red)+line(67,y,93,y,blue)+line(243,y,269,y,red)+chip(93,y-17,48,'AGCT'[i],sky,blue)+chip(195,y-17,48,'TCGA'[i],sand,red)+many(i===1||i===2?3:2,j=>line(146,y-4+j*5,190,y-4+j*5,gray,1.5,'4 3'));
  })+txt(60,231,'3′',blue)+txt(276,231,'5′',red)+txt(168,232,'虚线表示氢键',gray,14),'这是展开的局部示意。两侧骨架反向平行，A与T间有两个氢键，G与C间有三个。单链相邻核苷酸通过磷酸二酯键连接。');
  bind([57,58,59,60,62,217,218,219,293],'pairs');
  fig('levels','生命系统层次',295,label(168,24,'以人体和一片林地为例')+chip(10,42,64,'细胞')+arrow(77,59,89,59)+chip(91,42,64,'组织')+arrow(158,59,170,59)+chip(173,42,64,'器官')+arrow(241,59,254,59)+chip(258,42,66,'系统')+arrow(291,80,291,97)+chip(258,101,66,'个体')+txt(125,123,'植物通常没有系统层次',gray,14)+box(10,153,316,130,sky,blue,20)+box(21,187,294,85,mint,teal,15)+box(31,221,274,40,white,teal,12)+txt(168,176,'生态系统　群落＋非生物环境',blue)+txt(168,210,'群落　林地中的所有生物',teal)+label(168,247,'种群　林地中同种的全部个体'),'上图表示人体的组成层次。下图固定同一时间和地点，逐层扩大考察范围。地球上所有生态系统构成生物圈。');
  bind([3,4,5,6,8,262,270,272],'levels');
  fig('lens','视野与倍数',219,oval(81,93,67,67,sky,blue,2)+oval(255,93,67,67,mint,teal,2)+many(16,i=>oval(42+26*(i%4),54+26*Math.floor(i/4),10,10,white,blue,1.5))+box(55,67,52,52,'none',red,2)+many(4,i=>oval(229+52*(i%2),67+52*Math.floor(i/2),20,20,white,teal,2))+arrow(154,94,181,94)+label(81,188,'低倍 · 16 个',blue)+label(255,188,'增至 2 倍 · 4 个',teal),'示例忽略视野边缘和细胞间隙。物像直径扩大两倍，视野实际直径减半，面积减至四分之一。沿同一直径数细胞时只用一次倍率比。');
  bind([15,16,17,18,19,191],'lens');
  fig('enzyme','酶促反应',247,arrow(30,212,30,17,ink)+arrow(30,212,319,212,ink)+txt(71,24,'初始速率',ink,14)+path('M30 212 C71 75 117 52 303 50',teal,3)+path('M30 212 C71 144 117 132 303 131',blue,3)+txt(252,40,'酶量加倍',teal)+txt(252,119,'原酶量',blue)+txt(271,235,'底物浓度',gray,14)+line(192,57,192,212,gray,1,'3 5'),'在其他条件相同、底物足够时，增加酶量可提高最大初始速率。沿同一条曲线向右读才是在研究底物浓度的影响。');
  bind([119,121,124,125,128,160],'enzyme');
  fig('reflex','反射弧',265,chip(15,17,111,'感受器')+chip(209,17,111,'效应器')+arrow(70,57,70,100)+arrow(265,100,265,57,blue)+chip(15,106,111,'传入神经')+chip(209,106,111,'传出神经',sky,blue)+arrow(70,146,70,192)+arrow(265,192,265,146,blue)+box(14,196,307,52,sky,blue)+dot(70,221,8,teal)+dot(265,221,8,blue)+arrow(86,221,121,221)+arrow(211,221,246,221,blue)+label(166,226,'神经中枢',blue)+txt(168,84,'传入　传出',gray,14),'从左上开始沿箭头阅读。效应器包括传出神经末梢及其支配的肌肉或腺体等，不能把直接刺激肌肉产生的收缩当作完整反射。');
  bind([238,242,243,245],'reflex');
  fig('feedback','负反馈调节',285,chip(31,16,154,'下丘脑')+arrow(107,55,107,95)+txt(121,80,'促甲状腺激素释放激素',ink,13,500,'start')+chip(31,101,154,'垂体')+arrow(107,140,107,180)+txt(120,164,'促甲状腺激素',ink,13,500,'start')+chip(31,186,154,'甲状腺')+arrow(107,224,107,243)+chip(31,247,154,'甲状腺激素',sand,red)+path('M188 264 H298 V32 H196 M298 117 H196 M196 23 V41 M196 108 V126',red,2)+txt(250,211,'反馈抑制',red,14)+txt(221,25,'−',red,18)+txt(221,109,'−',red,18),'绿色箭头为促进，橙色平头线为抑制。末端激素增多时，上游两级分泌受到反馈抑制。');
  bind([236,237,246,248],'feedback');
  fig('growth','种群数量',242,arrow(35,203,35,22,ink)+arrow(35,203,317,203,ink)+txt(73,20,'数量 N',ink,14)+line(35,50,310,50,teal,1,'4 4')+line(35,120,157,120,gray,1,'3 4')+txt(18,54,'K',teal)+txt(17,125,'K/2',gray,13)+path('M35 190 C105 190 122 162 157 120 S202 50 306 50',teal,3)+path('M35 190 C92 190 119 159 135 47',red,3)+dot(157,120,5,teal)+txt(105,37,'J 形',red)+txt(272,78,'S 形',teal)+txt(239,139,'斜率最大',teal)+line(161,123,199,135,teal)+txt(290,229,'时间',gray),'S形曲线在K/2附近最陡，对应种群增长速率最大。纵坐标为个体数，不能直接把曲线高度当作增长速率。');
  bind([265,266,267,268],'growth');
  fig('energy','能量收支',278,chip(94,11,148,'摄入量 100')+arrow(167,48,167,91)+arrow(169,66,230,66,red)+txt(277,71,'粪便 20',red)+chip(94,95,148,'同化量 80')+arrow(167,134,167,179)+arrow(169,153,230,153,red)+txt(281,158,'呼吸 50',red)+chip(64,184,207,'生长、发育和繁殖 30',sky,blue)+txt(168,244,'100 − 20 ＝ 80',teal,15,700)+txt(168,266,'80 − 50 ＝ 30',blue,15,700),'同一消费者在一段时间内的示例，单位相同。30 是生产量，其中只有一部分可流向下一营养级，不能直接当作下一营养级同化量。');
  bind([274,275,276,298],'energy');
  fig('peptide','肽键计数',235,label(168,26,'7 个氨基酸残基 · 2 条直链')+many(2,j=>{
    const n=4-j,y=74+j*78;
    return many(n-1,i=>line(57+72*i,y,129+72*i,y,red,5))+many(n,i=>oval(57+72*i,y,21,21,mint,teal,1.7)+label(57+72*i,y+5,String(1+4*j+i),teal))+txt(168,y+40,n+' 个残基，'+(n-1)+' 个肽键',red,14);
  })+txt(168,222,'肽键总数＝7 − 2＝5',ink,16,700),'每个圆代表一个残基，每条橙线代表一个肽键。只计算肽键形成的脱水时，共失去5分子水。环肽不能直接套用直链公式。');
  bind([48,50,51,52,56],'peptide');
  fig('expression','从模板链到多肽',233,
    label(168,21,'DNA 模板链',blue)+box(28,30,280,33,sky)+
    txt(168,52,'3′ — TAC　CGA　ATT — 5′',blue,17)+
    arrow(168,65,168,94)+txt(202,85,'转录')+
    box(28,97,280,34,mint)+txt(168,120,'5′ — AUG　GCU　UAA — 3′',teal,17)+
    txt(168,151,'mRNA 的三个密码子',teal)+
    arrow(119,160,119,188)+txt(151,180,'翻译')+
    line(84,209,167,209)+oval(76,209,42,19,sand)+oval(166,209,40,19,sand)+
    txt(76,214,'甲硫氨酸',red)+txt(166,214,'丙氨酸',red)+
    path('M232 132L278 161V187',gray,1.5)+txt(276,213,'终止信号'),
    '按 3′→5′ 读取模板链，按 5′→3′ 写出 mRNA。以 AUG 为起点，每三个碱基一组。UAA 是终止密码子，不计入氨基酸数。');
  bind([220],'expression','pairs','nucleus');
  bind([221,222,294,295],'expression','pairs');
  fig('fluid','内环境与组织细胞',222,
    box(15,18,115,52,sky,blue)+label(72,49,'血浆',blue)+
    box(206,18,115,52,mint,teal)+label(263,49,'组织液',teal)+
    arrow(132,36,203,36,blue)+arrow(203,53,132,53)+
    oval(264,165,56,39,sand,red)+label(264,171,'组织细胞',red)+
    arrow(254,72,254,123)+arrow(273,123,273,72,red)+
    box(15,139,115,52,mint,teal)+label(72,170,'淋巴液')+
    arrow(208,69,129,139)+arrow(72,137,72,73,blue)+txt(42,110,'回流',blue,13),
    '箭头表示物质移动的方向。多数组织细胞直接与组织液交换物质。部分组织液进入毛细淋巴管成为淋巴液，最终经淋巴循环回到血液。');
  bind([233,234,235],'fluid');
  fig('potential','动作电位与离子移动',227,
    arrow(47,195,47,16,ink)+arrow(47,104,322,104,ink)+
    txt(112,19,'膜电位 / mV')+txt(302,125,'时间')+
    txt(25,109,'0')+txt(23,170,'−70')+txt(24,49,'+30')+
    line(48,165,319,165,gray,1,'4 4')+
    path('M48 165H87C111 165 114 44 150 44S183 183 228 183Q243 183 256 171T312 165',blue,3)+
    label(84,79,'Na⁺ 内流',teal)+arrow(90,84,111,110)+
    label(252,60,'K⁺ 外流',red)+arrow(228,66,189,91,red)+
    txt(85,199,'静息期')+txt(227,213,'短暂超极化'),
    '纵轴取膜内电位减膜外电位，数值仅为示例。上升段主要与 Na⁺ 内流有关，下降段主要与 K⁺ 外流有关。横轴表示同一位置的记录时间。');
  bind([239,240,241],'potential','reflex');
  fig('atp','ATP 的组成与水解',220,
    chip(9,28,70,'腺嘌呤')+line(79,45,91,45)+chip(91,28,55,'核糖')+
    line(146,45,164,45)+many(3,i=>oval(182+60*i,45,18,18,sky,blue)+label(182+60*i,50,'P',blue))+
    txt(212,50,'～')+txt(272,50,'～',red)+path('M12 69v8h131v-8',teal)+label(77,97,'腺苷 A')+
    line(272,18,272,73,red,2,'3 3')+txt(260,96,'末端磷酸基团',red,14)+
    chip(14,120,115,'ATP + H₂O')+arrow(134,137,194,137)+txt(164,125,'酶',gray,13)+chip(201,120,121,'ADP + Pi',sky,blue)+
    txt(168,190,'水解反应释放的能量可用于细胞做功'),
    '从左往右数，腺苷连接三个磷酸基团。常见水解反应移去末端磷酸基团，生成 ADP 和无机磷酸（Pi）。断键本身需要能量。');
  bind(range(129,135),'atp');
  fig('synapse','化学突触',244,
    path('M105 12V34 Q23 52 49 110 H287 Q313 52 231 34 V12',teal,2,mint)+
    label(168,30,'突触前末梢')+many(2,i=>oval(94+65*i,70,19,19,white,teal)+
      many(3,j=>dot(86+65*i+8*j,66+7*(j%2),3,red)))+
    txt(239,76,'突触小泡')+path('M196 110q20 -38 40 0',teal,2,white)+
    many(6,i=>dot(206+i%3*10,112+Math.floor(i/3)*19+i*2,3,red))+
    txt(94,142,'突触间隙')+arrow(248,117,248,158,red)+
    box(30,174,276,55,sky,blue)+many(3,i=>path('M'+(138+i*36)+' 164v15h14v-15',blue,4))+
    txt(84,199,'突触后膜',blue)+txt(248,204,'受体',blue)+line(235,192,223,180,blue),
    '红点代表神经递质。沿箭头读图，递质从前膜释放，扩散至后膜并与受体结合。突触后细胞可能兴奋，也可能受到抑制。');
  bind([242],'synapse','reflex','potential');
  fig('variation','染色体结构变异',252,
    ['ABCDE','ABDE','ABCCDE','ADCBE','ABXYZ','VWCDE'].map((seq,i)=>
      txt(45,32+37*i,['原序列','缺失','重复','倒位','易位后①','易位后②'][i],ink,14)+
      [...seq].map((c,j)=>chip(92+39*j,10+37*i,35,c,c<'V'?mint:sky,c<'V'?teal:blue)).join('')
    ).join(''),
    '字母代表片段。先比较 C 的份数，再看 BCD 的顺序。最后两行放在一起看，原来的 ABCDE 和 VWXYZ 两条非同源染色体交换了末端片段。');
  bind([225],'variation','meiosis');
  fig('copy','DNA 半保留复制',202,
    label(168,24,'亲代 DNA')+many(2,j=>line(102,42+j*13,234,42+j*13,blue,5))+
    arrow(142,68,83,111)+arrow(194,68,253,111)+
    many(2,i=>many(2,j=>line(19+168*i,127+j*13,149+168*i,127+j*13,i===j?blue:teal,5)))+
    label(84,173,'蓝色为亲代链',blue)+label(252,173,'绿色为新链',teal),
    '每一对横线代表一个双链 DNA 分子。两条蓝色亲代链分开，各自作为模板，所以两个子代分子中都各有一蓝一绿。');
  bind([219],'copy','pairs');
  fig('stomata','保卫细胞与气孔',207,
    many(2,i=>{
      const x=84+i*168;
      return oval(x,85,70,64,white,'#b6daca')+[-1,1].map(d=>
        path('M'+(x+d*(i?4:12))+' 40q'+(d*(i?22:74))+' 45 0 90',teal,24)+
        path('M'+(x+d*(i?4:12))+' 40q'+(d*(i?22:74))+' 45 0 90',mint,20)).join('')+
        oval(x,85,i?2:21,36,sky,blue)+label(x,172,i?'失水 · 趋于关闭':'吸水 · 趋于开放');
    }), '蓝色表示气孔开口，两侧为保卫细胞。以典型双子叶植物为例，保卫细胞吸水膨胀时因壁厚和纤维排列的差异而弯曲。气孔关闭会限制 CO₂ 进入叶片。');
  bind([155,157],'net','stomata','light','resp');
  bind([116],'transport','osm','stomata');
  window.BioApp.figureList=function(cards) {
    const seen=new Set();
    cards.forEach(c=>(byCard[c.no]||[]).forEach(k=>seen.add(k)));
    return Array.from(seen,key=>({key,title:all[key].title}));
  };
  window.BioApp.figurePane=key=>all[key] ? pane(key) : '';
  function pane(key) {
    const f=all[key];
    return '<figure><h5>'+f.title+'</h5>'+f.body+'</figure>';
  }
  window.BioApp.diagramSVG=function (card) {
    const keys=byCard[card.no];
    if (!keys) return '';
    const tabs=keys.length===1?'':'<div class="figure-tabs" role="group" aria-label="切换示意图">'+keys.map((key,i)=>
      '<button type="button" data-figure="'+key+'" aria-pressed="'+(i===0)+'">'+all[key].title+'</button>').join('')+'</div>';
    return '<div class="bio-figure">'+tabs+'<div class="figure-view" aria-live="polite">'+pane(keys[0])+'</div></div>';
  };
  document.addEventListener('click',function (event) {
    const btn=event.target.closest('.figure-tabs button[data-figure]');
    if(!btn) return;
    const parent=btn.closest('.bio-figure');
    parent.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    parent.querySelector('.figure-view').innerHTML=pane(btn.dataset.figure);
  });
})();
