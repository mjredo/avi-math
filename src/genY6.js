// ===== Topic 4 test refinement: 4-4 inequalities in two variables, 4-5 systems of inequalities (built 12/6) =====
const LT=s=>s==null?s:String(s).replace(/<(?![a-zA-Z\/!])/g,"&lt;");
const stp6=(r,o)=>stp(r,{...o,p:LT(o.p),good:LT(o.good),bad:o.bad.map(([a,b])=>[LT(a),LT(b)]),a:LT(o.a)||null,t:LT(o.t)});
const item6=(sk,l,q,good,bad,steps,r)=>item(sk,l,LT(q),LT(good),bad.map(([a,b])=>[LT(a),LT(b)]),steps,r);
const OPS=["<",">","≤","≥"],FLIP={"<":">",">":"<","≤":"≥","≥":"≤"};
const IQ=(op,m,b)=>`y ${op} ${SI(m,b).slice(4)}`;
const isAbove=op=>op===">"||op==="≥",isSolid=op=>op==="≤"||op==="≥";
// clip polygon by half-plane g(x,y) >= 0 (g linear)
function hclip(poly,g){const out=[];for(let i=0;i<poly.length;i++){const P=poly[i],Q=poly[(i+1)%poly.length],gp=g(...P),gq=g(...Q);
  if(gp>=0)out.push(P);if((gp>=0)!==(gq>=0)){const t=gp/(gp-gq);out.push([P[0]+t*(Q[0]-P[0]),P[1]+t*(Q[1]-P[1])])}}return out}
// graph of one or more inequalities y op mx+b: shaded half-planes, solid or dashed boundaries
function ineqPlane(L,o={}){const R=6,w=230,S=w/(2*R+1.4),C=w/2,X=x=>RD(C+x*S),Y=y=>RD(C-y*S);let extra="";
  for(const q of L){const poly=hclip([[-R,-R],[R,-R],[R,R],[-R,R]],(x,y)=>(isAbove(q.op)?1:-1)*(y-q.m*x-q.b));
    if(poly.length>2)extra+=`<path d="M${poly.map(p=>X(p[0])+" "+Y(p[1])).join("L")}Z" fill="currentColor" opacity="${o.op||.13}"/>`}
  for(const q of L){const c=clip(q.m,q.b,R);if(c)extra+=`<path d="M${X(c[0][0])} ${Y(c[0][1])}L${X(c[1][0])} ${Y(c[1][1])}" stroke="currentColor" stroke-width="2.4"${isSolid(q.op)?"":' stroke-dasharray="7 5"'}/>`}
  return plane([],{label:"graph of an inequality"}).replace(/<\/svg>$/,extra+"</svg>")}

// ---------- 4-4: write the inequality from its graph ----------
reg("g44_fromgraph","Inequality from a graph","4-4",["write"],(r,o)=>{const m=nz(r,-3,3),b=int(r,-4,4),op=pick(r,OPS);
  const good=IQ(op,m,b),opp=FLIP[op],sw={"<":"≤","≤":"<",">":"≥","≥":">"}[op];
  return item6("g44_fromgraph","Basic",`Which inequality is graphed?${ineqPlane([{m,b,op}])}`,good,[[IQ(sw,m,b),isSolid(op)?"The line is solid, so points on it count: use ≤ or ≥.":"The line is dashed, so points on it don't count: use < or >."],[IQ(opp,m,b),isAbove(op)?"The shading is above the line: y > or y ≥.":"The shading is below the line: y < or y ≤."],[IQ(op,-m,b),"Check the slope's sign: does the line go up or down from left to right?"],[IQ(op,m,-b||1),"Read the y-intercept where the line crosses the y-axis."]],
    [stp6(r,{p:"First find the boundary line. What's its equation?",good:"Use the y-intercept and the slope (rise over run)",bad:[["Use the x-intercept as b","b is where the line crosses the y-axis."],["Slope is always positive","A line going down to the right has a negative slope."]],a:"Slope m = ?",ans:m}),
     stp6(r,{p:"Solid or dashed?",good:isSolid(op)?"Solid → ≤ or ≥":"Dashed → < or >",bad:[[isSolid(op)?"Solid → < or >":"Dashed → ≤ or ≥","Solid means the line is included (or equal to)."],["It doesn't matter","It decides if = is included."]]}),
     stp6(r,{p:"Which side is shaded?",good:isAbove(op)?"Above → y > or y ≥":"Below → y < or y ≤",bad:[[isAbove(op)?"Above → y <":"Below → y >","Above the line means bigger y-values."],["Test (0, 0) is not needed","Testing a point is a great way to check."]],a:b!==0?`Test (0, 0): is 0 ${op} ${fmt(b)}? Type 1 for yes, 0 for no`:null,ans:b!==0?(({"<":0<b,">":0>b,"≤":0<=b,"≥":0>=b})[op]?1:0):undefined})],r)});

// ---------- 4-4: rewrite in y = form (flip rule) ----------
reg("g44_toY","Solving an inequality for y","4-4",["solve","shade"],(r,o)=>{const v=o.v||pick(r,VARS.g44_toY);
  let a,bb,m,b;do{bb=pick(r,[-4,-3,-2,-1,2,3,4]);m=nz(r,-3,3);b=int(r,-4,4);a=-m*bb}while(Math.abs(a)>9);const c=bb*b,op=pick(r,OPS);
  // a x + bb y op c  →  y (op or flipped) m x + b
  const neg=bb<0,fop=neg?FLIP[op]:op,good=IQ(fop,m,b),txt=`${stdEq(a,bb,c).replace(" = "," "+op+" ")}`;
  const steps=[stp6(r,{p:"What do you do first?",good:`Move the x-term: ${ty(bb)} ${op} ${tx(-a)} ${c<0?"−":"+"} ${Math.abs(c)}`,bad:[["Divide everything by x","Get y alone: move the x-term, then divide."],["Flip the sign now","Flip only when you multiply or divide by a negative."]]}),
    stp6(r,{p:`Now divide by ${fmt(bb)}. What happens to ${op}?`,good:neg?`It flips to ${fop}, because ${fmt(bb)} is negative`:`It stays ${op}, because ${fmt(bb)} is positive`,bad:[[neg?`It stays ${op}`:`It flips to ${FLIP[op]}`,neg?"Dividing by a negative flips the inequality.":"Only a negative divisor flips it."],["It becomes =","Inequalities stay inequalities."]],a:"Slope after dividing = ?",ans:m})];
  if(v==="shade")return item6("g44_toY","Challenge",`How is ${txt} graphed?`,`${isSolid(op)?"Solid":"Dashed"} line y = ${SI(m,b).slice(4)}, shaded ${isAbove(fop)?"above":"below"}`,[[`${isSolid(op)?"Solid":"Dashed"} line y = ${SI(m,b).slice(4)}, shaded ${isAbove(fop)?"below":"above"}`,neg?`Solve for y first. Dividing by ${fmt(bb)} flips the sign, which flips the side.`:"Solve for y first, then y > means above, y < means below."],[`${isSolid(op)?"Dashed":"Solid"} line y = ${SI(m,b).slice(4)}, shaded ${isAbove(fop)?"above":"below"}`,"≤ and ≥ use a solid line; < and > use dashed."],[`${isSolid(op)?"Solid":"Dashed"} line y = ${SI(-m,b).slice(4)}, shaded ${isAbove(fop)?"above":"below"}`,"Check the slope's sign when you move the x-term."]],steps,r);
  return item6("g44_toY","Basic",`Solve for y: ${txt}`,good,[[IQ(neg?op:FLIP[op],m,b),neg?`You divided by ${fmt(bb)}, a negative, so flip the sign.`:`You divided by ${fmt(bb)}, a positive: don't flip.`],[IQ(fop,-m,b),"Moving the x-term to the other side changes its sign."],[IQ(fop,m,-b||-1),"Divide the constant by "+fmt(bb)+" too, keeping track of the sign."]],steps,r)});

// ---------- 4-4: word problems ----------
reg("g44_word","Inequality word problems (two variables)","4-4",["setup","check"],(r,o)=>{const v=o.v||pick(r,VARS.g44_word);
  const C=pick(r,[["adult tickets","student tickets","spend at most","≤"],["hours babysitting","hours tutoring","earn at least","≥"],["large bags","small bags","spend at most","≤"],["songs","movies","spend at most","≤"]]);
  const p=int(r,3,12),q=int(r,2,9),M=int(r,4,12)*10,op=C[3],earn=op==="≥";
  const st=earn?`Ana earns $${p} per hour babysitting (x) and $${q} per hour tutoring (y). She wants to ${C[2]} $${M}.`:`${C[0][0].toUpperCase()+C[0].slice(1)} (x) cost $${p} each and ${C[1]} (y) cost $${q} each. Sam can ${C[2]} $${M}.`;
  if(v==="setup")return item6("g44_word","Word",`${st} Which inequality models this?`,`${p}x + ${q}y ${op} ${M}`,[[`${p}x + ${q}y ${FLIP[op]} ${M}`,earn?"“At least” means ≥.":"“At most” means ≤."],[`${q}x + ${p}y ${op} ${M}`,"Match each price or rate to its own variable."],[`x + y ${op} ${M}`,"Multiply each amount by its price or rate."],[`${p}x + ${q}y ${op==="≤"?"<":">"} ${M}`,earn?"“At least” includes exactly "+M+": use ≥.":"“At most” includes exactly "+M+": use ≤."]],
    [stp6(r,{p:"What expression gives the total?",good:`${p}x + ${q}y`,bad:[[`${q}x + ${p}y`,"x goes with $"+p+"."],["x + y","That's the count, not the money."]]}),
     stp6(r,{p:`Which symbol means “${C[2].split(" ").slice(1).join(" ")}”?`,good:op,bad:[[FLIP[op],earn?"At least: the total can be "+M+" or more.":"At most: the total can be "+M+" or less."],[op==="≤"?"<":">","“At most/at least” includes the number itself."]]})],r);
  let x,y,ok;const tryp=()=>{x=int(r,0,Math.floor(M/p));y=int(r,0,Math.floor(M/q)+2);ok=earn?p*x+q*y>=M:p*x+q*y<=M};tryp();
  return item6("g44_word","Word",`${st} Can ${earn?"she":"he"} ${earn?"work":"buy"} ${x} ${C[0]} and ${y} ${C[1]}?`,ok?`Yes: ${p}(${x}) + ${q}(${y}) = ${p*x+q*y}, which is ${earn?"at least":"at most"} ${M}`:`No: ${p}(${x}) + ${q}(${y}) = ${p*x+q*y}, which is ${earn?"less":"more"} than ${M}`,
    [[ok?`No: ${p}(${x}) + ${q}(${y}) = ${p*x+q*y}, which is ${earn?"less":"more"} than ${M}`:`Yes: ${p}(${x}) + ${q}(${y}) = ${p*x+q*y}, which is ${earn?"at least":"at most"} ${M}`,`Compare ${p*x+q*y} with ${M} carefully.`],[`${ok?"No":"Yes"}: ${x} + ${y} = ${x+y}`,"Multiply by the prices or rates first."],[`Yes: ${q}(${x}) + ${p}(${y}) = ${q*x+p*y}`,"Match each price or rate to its own item."]],
    [stp6(r,{p:"How do you check?",good:"Substitute x and y into the inequality",bad:[["Add x and y","Use the prices or rates."],["Graph it first","Substituting is quicker."]],a:`${p}(${x}) + ${q}(${y}) = ?`,ans:p*x+q*y})],r)});

// ---------- 4-5: which system is graphed ----------
reg("g45_fromgraph","System of inequalities from a graph","4-5",["which","point"],(r,o)=>{const v=o.v||pick(r,VARS.g45_fromgraph);
  let m1,m2,b1,b2;do{m1=nz(r,-3,3);m2=nz(r,-3,3);b1=int(r,-4,4);b2=int(r,-4,4)}while(m1===m2);const o1=pick(r,OPS),o2=pick(r,OPS);
  const pic=ineqPlane([{m:m1,b:b1,op:o1},{m:m2,b:b2,op:o2}],{op:.14});
  const t=(op,y,e)=>({"<":y<e,">":y>e,"≤":y<=e,"≥":y>=e})[op],in1=(x,y)=>t(o1,y,m1*x+b1),in2=(x,y)=>t(o2,y,m2*x+b2);
  if(v==="point"){const pts=[];for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)if(y!==m1*x+b1&&y!==m2*x+b2)pts.push([x,y]);const sh=shuffle(r,pts);const g=sh.find(p=>in1(...p)&&in2(...p));const b1s=sh.find(p=>in1(...p)&&!in2(...p)),b2s=sh.find(p=>!in1(...p)&&in2(...p)),bn=sh.find(p=>!in1(...p)&&!in2(...p));
    if(!g||!b1s||!b2s||!bn)return G.g45_fromgraph(r,{v:"point"});
    return item6("g45_fromgraph","Basic",`Which point is a solution of the system graphed below?<br>${IQ(o1,m1,b1)}<br>${IQ(o2,m2,b2)}${pic}`,PT(...g),[[PT(...b1s),"It's only in the first region. A solution must be where both shadings overlap."],[PT(...b2s),"It's only in the second region."],[PT(...bn),"It's outside both shaded regions."]],
      [stp6(r,{p:"Where are the solutions of a system of inequalities?",good:"In the region where both shadings overlap",bad:[["Anywhere that's shaded","It has to satisfy both."],["On the lines only","Lines are boundaries; dashed ones aren't included."]],a:`Check ${PT(...g)} in the first: is ${fmt(g[1])} ${o1} ${fmt(m1*g[0]+b1)}? (1 = yes, 0 = no)`,ans:1})],r)}
  const good=`${IQ(o1,m1,b1)} and ${IQ(o2,m2,b2)}`;
  return item6("g45_fromgraph","Challenge",`Which system of inequalities is graphed? (The solution is where the shadings overlap.)${pic}`,good,[[`${IQ(FLIP[o1],m1,b1)} and ${IQ(o2,m2,b2)}`,"Check which side of the first line is shaded."],[`${IQ(o1,m1,b1)} and ${IQ(FLIP[o2],m2,b2)}`,"Check which side of the second line is shaded."],[`${IQ({"<":"≤","≤":"<",">":"≥","≥":">"}[o1],m1,b1)} and ${IQ(o2,m2,b2)}`,"Solid line → ≤ or ≥. Dashed → < or >."]],
    [stp6(r,{p:"How do you handle two boundary lines?",good:"Do each line on its own: equation, solid/dashed, shaded side",bad:[["Only look at the overlap","Each inequality comes from one line."],["Use one equation for both","Each line has its own slope and intercept."]],a:"Slope of the first line (y = "+SI(m1,b1).slice(4)+") = ?",ans:m1})],r)});

// ---------- 4-5: word problems (setup) ----------
reg("g45_word","Systems of inequalities word problems","4-5",["setup","check"],(r,o)=>{const v=o.v||pick(r,VARS.g45_word);
  const H=int(r,8,20),p=int(r,8,15),q=int(r,10,20),B=int(r,6,15)*10;
  const st=`Kai works at most ${H} hours a week at two jobs. He earns $${p} per hour at the café (x hours) and $${q} per hour at the library (y hours). He wants to earn at least $${B}.`;
  const good=`x + y ≤ ${H} and ${p}x + ${q}y ≥ ${B}`;
  if(v==="setup")return item6("g45_word","Word",`${st} Which system models this?`,good,[[`x + y ≥ ${H} and ${p}x + ${q}y ≤ ${B}`,"At most → ≤ for hours; at least → ≥ for money."],[`x + y ≤ ${B} and ${p}x + ${q}y ≥ ${H}`,"Hours go with x + y; money goes with the pay rates."],[`${p}x + ${q}y ≤ ${H} and x + y ≥ ${B}`,"Multiply hours by pay to get money."]],
    [stp6(r,{p:"What does the hours limit look like?",good:`x + y ≤ ${H}`,bad:[[`x + y ≥ ${H}`,"At most means ≤."],[`${p}x + ${q}y ≤ ${H}`,"Hours are just x + y."]]}),
     stp6(r,{p:"And the money goal?",good:`${p}x + ${q}y ≥ ${B}`,bad:[[`${p}x + ${q}y ≤ ${B}`,"At least means ≥."],[`x + y ≥ ${B}`,"Multiply hours by pay."]]})],r);
  let x,y,ok1,ok2,n=0;do{x=int(r,0,H);y=int(r,0,H);ok1=x+y<=H;ok2=p*x+q*y>=B;n++}while(n<20&&!(r()<.4?ok1&&ok2:true));
  const ans=ok1&&ok2?"Yes: it meets both limits":!ok1?"No: it's too many hours":"No: it doesn't earn enough";
  const L=["Yes: it meets both limits","No: it's too many hours","No: it doesn't earn enough","No: it breaks both limits"];const truth=!ok1&&!ok2?L[3]:ans;
  return item6("g45_word","Word",`${st} Does working ${x} hours at the café and ${y} hours at the library work?`,truth,L.filter(z=>z!==truth).map(z=>[z,`Hours: ${x} + ${y} = ${x+y} (limit ${H}). Pay: ${p}(${x}) + ${q}(${y}) = ${p*x+q*y} (goal ${B}).`]),
    [stp6(r,{p:"What do you check?",good:"Both conditions: hours and pay",bad:[["Only pay","He also has an hours limit."],["Only hours","He also has a pay goal."]],a:`Total hours = ?`,ans:x+y}),
     stp6(r,{p:"And pay?",good:`${p}x + ${q}y`,bad:[["x + y","That's hours."],[`${q}x + ${p}y`,"Café pay goes with x."]],a:`${p}(${x}) + ${q}(${y}) = ?`,ans:p*x+q*y})],r)});
