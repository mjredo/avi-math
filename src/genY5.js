// ===== Topic 4 Quiz 1 refinement: 4-1 graphing, 4-2 substitution, 4-3 elimination (built 12/6) =====
// Uses lin, stdEq, PT, tx, nz, fmt, P_ from earlier files.
const SI=(m,b)=>lin([m,1],[b,1]);                       // "y = 2x − 3"
const XI=(m,b)=>lin([m,1],[b,1],"x","y");               // "x = 2y − 3"
const SYS=(...e)=>`<br>${e.join("<br>")}`;
const ONE="One solution",NONE="No solution",INF="Infinitely many solutions";

// ---------- 4-1: is a point a solution? ----------
reg("g41_check","Checking a solution of a system","4-1",["check","which"],(r,o)=>{const v=o.v||pick(r,VARS.g41_check);
  let x,y,m,a,b;do{x=int(r,-5,5);y=int(r,-5,5);m=nz(r,-3,3);a=nz(r,-4,4);b=nz(r,-4,4)}while(a+b*m===0||a+b*m+b===0||Math.abs(y-m*x)>9);
  const b1=y-m*x,c=a*x+b*y,E1=SI(m,b1),E2=stdEq(a,b,c);
  const on1=(p,q)=>q===m*p+b1,on2=(p,q)=>a*p+b*q===c;
  const P1=[x+1,y+m],P2=[x+b,y-a],PN=[x+1,y+m+1];
  if(v==="which"){const bad=[[PT(...P1),"It works in the first equation but not the second. A solution must work in both."],[PT(...P2),"It works in the second equation but not the first."],[PT(...PN),"Plug it in: it doesn't work in either equation."]];
    if(x!==y&&!(on1(y,x)&&on2(y,x)))bad.unshift([PT(y,x),"Careful with order: (x, y) means x first."]);
    return item("g41_check","Basic",`Which point is the solution of the system?${SYS(E1,E2)}`,PT(x,y),bad,
      [stp(r,{p:"How can you test a point?",good:"Substitute it into both equations; it must make both true",bad:[["Substitute it into one equation","A solution has to work in both equations."],["Check that x and y are positive","Solutions can have negative coordinates."]],a:`Try ${PT(x,y)} in the first equation: ${fmt(m)}(${fmt(x)}) + ${P_(b1)} = ?`,ans:y}),
       stp(r,{p:"Now the second equation?",good:"Check that it also gives "+fmt(c),bad:[["Skip it, one is enough","Other points also work in one equation."],["Only check x","Use both x and y."]],a:`${fmt(a)}(${fmt(x)}) + ${P_(b)}(${fmt(y)}) = ?`,ans:c})],r)}
  const kind=pick(r,["both","first","second","neither"]),pt={both:[x,y],first:P1,second:P2,neither:PN}[kind];
  const lab={both:"Yes: it makes both equations true",first:"No: it works only in the first equation",second:"No: it works only in the second equation",neither:"No: it works in neither equation"};
  return item("g41_check","Basic",`Is ${PT(...pt)} a solution of the system?${SYS(E1,E2)}`,lab[kind],Object.keys(lab).filter(k=>k!==kind).map(k=>[lab[k],"Substitute the point into each equation and check each one."]),
    [stp(r,{p:"What makes a point a solution of a system?",good:"It makes both equations true",bad:[["It makes either equation true","It must work in both."],["It lies on the y-axis","Any point can be a solution."]],a:`First equation: ${fmt(m)}(${fmt(pt[0])}) + ${P_(b1)} = ? (is it ${fmt(pt[1])}?)`,ans:m*pt[0]+b1}),
     stp(r,{p:"Then?",good:"Check the second equation the same way",bad:[["Stop after one equation","Both must be true."],["Swap x and y","Keep (x, y) in order."]],a:`Second equation: ${fmt(a)}(${fmt(pt[0])}) + ${P_(b)}(${fmt(pt[1])}) = ? (is it ${fmt(c)}?)`,ans:a*pt[0]+b*pt[1]})],r)});

// ---------- 4-1: number of solutions / classify ----------
reg("g41_types","Number of solutions of a system","4-1",["graph","eqs","classify"],(r,o)=>{const v=o.v||pick(r,VARS.g41_types);
  const kind=pick(r,["one","none","inf"]),m=nz(r,-3,3),b=int(r,-4,4),k=pick(r,[1,2,3]);let E2,items;
  if(kind==="one"){let m2;do{m2=nz(r,-3,3)}while(m2===m);const b2=int(r,-4,4);E2=SI(m2,b2);items=[{line:[m,b]},{line:[m2,b2]}]}
  else if(kind==="none"){let b2;do{b2=int(r,-5,5)}while(b2===b);E2=stdEq(-m*k,k,k*b2);items=[{line:[m,b]},{line:[m,b2]}]}
  else{E2=stdEq(-m*k,k,k*b);items=[{line:[m,b]}]}
  const E1=SI(m,b),why={one:"The slopes are different, so the lines cross at exactly one point.",none:`Solve the second for y: the slope is also ${fmt(m)} but the y-intercept is different. Parallel lines never meet.`,inf:`Divide the second equation by ${k} and solve for y: it's the same line, so every point on it works.`};
  if(v==="classify"){const C={one:"Consistent and independent",inf:"Consistent and dependent",none:"Inconsistent"};const ans=C[kind];
    return item("g41_types","Challenge",`How do you classify this system?${SYS(E1,E2)}`,ans,[...Object.keys(C).filter(x=>x!==kind).map(x=>[C[x],why[kind]]),["Inconsistent and dependent","Not a type: inconsistent means no solution; dependent means the same line."]],
      [stp(r,{p:"First, how many solutions?",good:"Compare slopes and y-intercepts",bad:[["Compare x-intercepts","Slopes tell whether lines cross."],["Count the equations","Two lines can meet 0, 1, or infinitely many times."]],t:"Different slopes: 1 solution. Same slope, different b: 0. Same line: infinitely many."}),
       stp(r,{p:"Then the name?",good:"Consistent = at least one solution (independent: one, dependent: infinitely many). Inconsistent = none",bad:[["Inconsistent = one solution","Inconsistent means no solution."],["Dependent = no solution","Dependent means same line."]]})],r)}
  const lab={one:ONE,none:NONE,inf:INF};const pic=v==="graph"?plane(items):"";
  const q=v==="graph"?`The system below is graphed. How many solutions does it have?${SYS(E1,E2)}${pic}`:`Without graphing, how many solutions does the system have?${SYS(E1,E2)}`;
  return item("g41_types",v==="graph"?"Basic":"Challenge",q,lab[kind],[...Object.keys(lab).filter(x=>x!==kind).map(x=>[lab[x],why[kind]]),["Exactly two solutions","Two different lines cross at most once."]],
    [stp(r,{p:"What should you compare?",good:"Write both in slope-intercept form and compare m and b",bad:[["Compare the constants on the right","Put both in y = mx + b first."],["Look only at the x terms","You need slope and y-intercept."]],a:`Second equation in y = mx + b form: slope m = ?`,ans:kind==="one"?items[1].line[0]:m,t:"Different slopes: 1 solution. Same slope, different b: none. Same slope and same b: infinitely many."})],r)});

// ---------- 4-1: word problems (two plans) ----------
reg("g41_word","Systems word problems (when are they equal?)","4-1",["when","cost","meaning"],(r,o)=>{const v=o.v||pick(r,VARS.g41_word);
  const C=pick(r,[["gym","Gym A","Gym B","sign-up fee","per month","months","total cost ($)"],["phone plan","Plan A","Plan B","start-up fee","per month","months","total cost ($)"],["taxi","Taxi A","Taxi B","pick-up fee","per mile","miles","fare ($)"],["bowling alley","Lane A","Lane B","shoe rental","per game","games","total cost ($)"]]);
  let r1,r2,f1,f2,x0;do{r1=int(r,2,9);r2=int(r,r1+1,r1+8);x0=int(r,2,10);f2=int(r,0,6)*5;f1=f2+(r2-r1)*x0}while(f1>150);
  const y0=f1+r1*x0,u=C[5];
  const st=`${C[1]} charges a $${f1} ${C[3]} plus $${r1} ${C[4]}. ${C[2]} charges a $${f2} ${C[3]} plus $${r2} ${C[4]}.`;
  const steps=[stp(r,{p:"Which system models the cost y for x "+u+"?",good:`y = ${r1}x + ${f1} and y = ${r2}x + ${f2}`,bad:[[`y = ${f1}x + ${r1} and y = ${f2}x + ${r2}`,"The rate goes with x; the one-time fee is the y-intercept."],[`y = ${r1}x + ${f2} and y = ${r2}x + ${f1}`,"Keep each company's fee with its own rate."]]}),
    stp(r,{p:"How do you find when the costs are the same?",good:"Set the two expressions equal and solve for x",bad:[["Add the two equations","Set them equal: both are y."],["Subtract the fees only","The rates matter too."]],a:`${r1}x + ${f1} = ${r2}x + ${f2} → ${r2-r1}x = ?`,ans:f1-f2}),
    stp(r,{p:"Then?",good:"Divide to get x",bad:[["Multiply instead","Undo multiplication by dividing."],["Stop here","You still need x."]],a:"x = ?",ans:x0})];
  if(v==="when")return item("g41_word","Word",`${st} After how many ${u} do both cost the same?`,fmt(x0),[[fmt(x0+1),"Check: plug it into both equations; the costs should match."],[fmt(f1-f2),`That's the difference in fees. Divide by the difference in rates (${r2-r1}).`],[fmt(y0),"That's the cost, not the number of "+u+"."],[fmt(Math.max(1,x0-1)),"Check: plug it into both equations."]],steps,r);
  if(v==="cost")return item("g41_word","Word",`${st} When both cost the same, what is that cost?`,"$"+fmt(y0),[["$"+fmt(x0),"That's the number of "+u+". Plug it in to get the cost."],["$"+fmt(f1+r2*x0),"Use one company's own fee and rate."],["$"+fmt(y0+r1),"Check the number of "+u+" first."]],[...steps,stp(r,{p:"Now the cost?",good:"Plug x into either equation",bad:[["Add the two fees","Use the equation."],["The cost is x","x is the number of "+u+"."]],a:`y = ${r1}(${x0}) + ${f1} = ?`,ans:y0})],r);
  return item("g41_word","Word",`${st} The graphs of the two cost equations cross at (${x0}, ${y0}). What does that point mean?`,`For ${x0} ${u}, both cost $${y0}`,[[`For ${y0} ${u}, both cost $${x0}`,"In (x, y), x is the number of "+u+" and y is the cost."],[`${C[1]} is $${y0} cheaper after ${x0} ${u}`,"At the crossing point the costs are equal."],[`Both fees are $${y0}`,"The fees are the y-intercepts, not the crossing point."]],
    [stp(r,{p:"What do x and y stand for?",good:`x = number of ${u}, y = ${C[6]}`,bad:[[`x = cost, y = ${u}`,"The input (x) is "+u+"."],["x = fee, y = rate","x and y are the variables, not the constants."]]}),
     stp(r,{p:"What is true where two graphs cross?",good:"Both equations give the same y for that x",bad:[["One plan is cheaper","At the crossing they're equal."],["Both start there","That's the y-axis."]]})],r)});

// ---------- 4-2: substitution after isolating a variable ----------
reg("g42_isolate","Substitution: isolate a variable first","4-2",["solve","first"],(r,o)=>{const v=o.v||pick(r,VARS.g42_isolate);
  let x,y,b1,a2,b2,useX;do{x=nz(r,-6,6);y=nz(r,-6,6);useX=r()<.5;b1=nz(r,-4,4);a2=pick(r,[-5,-4,-3,-2,2,3,4,5]);b2=pick(r,[-5,-4,-3,-2,2,3,4,5])}while(Math.abs(b1)===1||(useX?a2*(-b1)+b2:a2+b2*(-b1))===0);
  // first equation: x + b1·y = c1 (useX) or b1·x + y = c1
  const c1=useX?x+b1*y:b1*x+y,c2=a2*x+b2*y,E1=useX?stdEq(1,b1,c1):stdEq(b1,1,c1),E2=stdEq(a2,b2,c2);
  const iso=useX?XI(-b1,c1):SI(-b1,c1),isoBad=useX?XI(b1,c1):SI(b1,c1),V=useX?"x":"y",W=useX?"y":"x";
  if(v==="first")return item("g42_isolate","Basic",`What is the best first step to solve this system by substitution?${SYS(E1,E2)}`,`Solve the first equation for ${V}: ${iso}`,[[`Solve the first equation for ${V}: ${isoBad}`,`Moving ${tx(b1).replace("x",W)} to the other side changes its sign.`],[`Solve the second equation for ${V}`,`That gives fractions. The first equation's ${V} has a coefficient of 1.`],["Add the two equations","That's elimination, and nothing cancels yet."]],
    [stp(r,{p:"Which variable is easiest to isolate?",good:`${V} in the first equation (its coefficient is 1)`,bad:[["Any variable in the second equation","Those coefficients aren't 1, so you'd get fractions."],["It doesn't matter","Pick the one with coefficient 1 to avoid fractions."]]}),
     stp(r,{p:"How do you isolate it?",good:`Subtract ${tx(b1).replace("x",W)} from both sides`,bad:[[`Add ${tx(b1).replace("x",W)} to both sides`,"Do the opposite operation to move the term."],[`Divide by ${fmt(b1)}`,`${V} already has coefficient 1.`]]})],r);
  const k=useX?a2*(-b1)+b2:a2+b2*(-b1),kc=useX?c2-a2*c1:c2-b2*c1;
  return item("g42_isolate","Challenge",`Solve by substitution:${SYS(E1,E2)}`,PT(x,y),[[PT(y,x),"Write the point as (x, y)."],[PT(-x,y),"Check x in both equations."],[PT(x,-y),"Check y in both equations."],[PT(x+1,y-1),"Check your answer in both equations."]],
    [stp(r,{p:"What do you do first?",good:`Solve the first equation for ${V}: ${iso}`,bad:[[`Solve the first equation for ${V}: ${isoBad}`,"Watch the sign when you move a term."],["Solve the second equation for y","That gives fractions."]]}),
     stp(r,{p:"Then?",good:`Substitute that expression for ${V} in the second equation`,bad:[["Substitute it back into the first equation","You'd just get a true statement. Use the other equation."],["Set the equations equal","Only one is solved for a variable."]],a:`After substituting and combining: ? ${W} = ${fmt(kc)}`,ans:k}),
     stp(r,{p:"Next?",good:`Solve for ${W}, then use ${iso} to find ${V}`,bad:[["Stop now","The solution is a point (x, y)."],["Guess the other value","Use the isolated equation."]],a:`${W} = ?`,ans:useX?y:x})],r)});

// ---------- 4-2: no solution / infinitely many with substitution ----------
reg("g42_special","Substitution: no solution or infinitely many","4-2",["solve","meaning"],(r,o)=>{const v=o.v||pick(r,VARS.g42_special);
  if(v==="meaning"){const same=r()<.5,n1=nz(r,-12,12);let n2=n1;if(!same)do{n2=nz(r,-12,12)}while(n2===n1);const s=`${fmt(n1)} = ${fmt(n2)}`;const ans=same?INF:NONE;
    return item("g42_special","Basic",`While solving a system by substitution, both variables cancel and you get <b>${s}</b>. What does this mean?`,ans,[[same?NONE:INF,same?"A true statement means every point on the line works.":"A false statement means no point works."],["One solution: x = "+fmt(n1),"The variables cancelled, so there's no single x."],["You made a mistake; start over","This can really happen: the lines are "+(same?"the same.":"parallel.")]],
      [stp(r,{p:"Is the statement true or false?",good:same?"True":"False",bad:[[same?"False":"True",`Is ${s} really true?`],["It depends on x","There's no x left."]]}),
       stp(r,{p:"So?",good:"True statement → infinitely many solutions (same line). False → no solution (parallel lines)",bad:[["False → infinitely many","It's the other way around."],["Either way, one solution","When variables cancel there's never exactly one."]]})],r)}
  const m=nz(r,-4,4),b=int(r,-6,6),k=pick(r,[1,2,3]),same=r()<.5;let b2=b;if(!same)do{b2=int(r,-6,6)}while(b2===b);
  const E1=SI(m,b),E2=stdEq(-m*k,k,k*b2),ans=same?INF:NONE;
  return item("g42_special","Challenge",`Solve by substitution:${SYS(E1,E2)}`,ans,[[same?NONE:INF,same?`You get ${fmt(k*b)} = ${fmt(k*b2)}, which is true.`:`You get ${fmt(k*b)} = ${fmt(k*b2)}, which is false.`],[PT(0,b),"That point is on the first line only. Substitute to see what happens."],["x = 0","The x-terms cancel, so x isn't a single number."]],
    [stp(r,{p:"What do you substitute?",good:`Replace y in the second equation with ${SI(m,b).slice(4)}`,bad:[["Replace x with y","y is the one already solved for."],["Add the equations","That's elimination."]],a:`${tx(-m*k)} + ${k}(${SI(m,b).slice(4)}) = ${fmt(k*b2)} → the x-terms cancel. Left side = ?`,ans:k*b}),
     stp(r,{p:`${fmt(k*b)} = ${fmt(k*b2)}. What does that mean?`,good:same?"True → infinitely many solutions":"False → no solution",bad:[[same?"False → no solution":"True → infinitely many","Check: is it true?"],["x = 0","x cancelled out."]]})],r)});

// ---------- 4-2: word problems ----------
reg("g42_word","Substitution word problems","4-2",["age","numbers","rect"],(r,o)=>{const v=o.v||pick(r,VARS.g42_word);
  if(v==="age"){const N=pick(r,[["Maya","her brother"],["Leo","his sister"],["Priya","her cousin"]]);const yb=int(r,4,15),d=int(r,2,9),xo=yb+d,S=xo+yb;
    return item("g42_word","Word",`${N[0]} is ${d} years older than ${N[1]}. The sum of their ages is ${S}. How old is ${N[0]}?`,fmt(xo),[[fmt(yb),"That's "+N[1]+"'s age."],[fmt(S/2),"They're not the same age: one is "+d+" years older."],[fmt(S-d),"Use both equations: x = y + "+d+" and x + y = "+S+"."]],
      [stp(r,{p:"Which system fits? (x = "+N[0]+", y = "+N[1]+")",good:`x = y + ${d} and x + y = ${S}`,bad:[[`y = x + ${d} and x + y = ${S}`,N[0]+" is the older one."],[`x = ${d}y and x + y = ${S}`,"“Older by” means add, not multiply."]]}),
       stp(r,{p:"Then?",good:`Substitute y + ${d} for x: (y + ${d}) + y = ${S}`,bad:[["Add the equations","Substitute: x is already solved."],["Divide the sum by 2","They're different ages."]],a:"y = ?",ans:yb}),
       stp(r,{p:"Last?",good:`x = y + ${d}`,bad:[["x = y","x is older."],["Stop at y","The question asks for "+N[0]+"."]],a:"x = ?",ans:xo})],r)}
  if(v==="numbers"){const x=int(r,2,15),k=pick(r,[2,3]),d=nz(r,-5,6),y=k*x+d,S=x+y;
    return item("g42_word","Word",`The sum of two numbers is ${S}. The larger number is ${d<0?Math.abs(d)+" less":d+" more"} than ${k===2?"twice":"three times"} the smaller number. What is the smaller number?`,fmt(x),[[fmt(y),"That's the larger number."],[fmt(Math.round((S-d)/k)),`Substitute y = ${k}x ${d<0?"−":"+"} ${Math.abs(d)} into x + y = ${S}.`],[fmt(x+1),"Check: do they add to "+S+"?"]],
      [stp(r,{p:"Which system fits? (x = smaller, y = larger)",good:`x + y = ${S} and y = ${k}x ${d<0?"−":"+"} ${Math.abs(d)}`,bad:[[`x + y = ${S} and x = ${k}y ${d<0?"−":"+"} ${Math.abs(d)}`,"The larger number (y) is built from the smaller."],[`x − y = ${S} and y = ${k}x ${d<0?"−":"+"} ${Math.abs(d)}`,"“Sum” means add."]]}),
       stp(r,{p:"Then?",good:`Substitute: x + (${k}x ${d<0?"−":"+"} ${Math.abs(d)}) = ${S}`,bad:[["Add the equations","y is already isolated, so substitute."],["Divide "+S+" by 2","The numbers aren't equal."]],a:`${k+1}x = ?`,ans:S-d}),
       stp(r,{p:"So x?",good:`Divide by ${k+1}`,bad:[["Subtract "+(k+1),"Undo multiplication by dividing."],["Multiply by "+(k+1),"Divide."]],a:"x = ?",ans:x})],r)}
  const w=int(r,3,14),d=int(r,2,9),L=w+d,P=2*L+2*w;
  return item("g42_word","Word",`A rectangle's length is ${d} cm more than its width. Its perimeter is ${P} cm. What is the length?`,`${L} cm`,[[`${w} cm`,"That's the width."],[`${P/4} cm`,"Only a square has 4 equal sides."],[`${P/2-d} cm`,"Perimeter = 2ℓ + 2w. Substitute ℓ = w + "+d+"."]],
    [stp(r,{p:"Which system fits? (ℓ = length, w = width)",good:`ℓ = w + ${d} and 2ℓ + 2w = ${P}`,bad:[[`ℓ = w + ${d} and ℓ + w = ${P}`,"Perimeter counts each side twice: 2ℓ + 2w."],[`w = ℓ + ${d} and 2ℓ + 2w = ${P}`,"The length is the longer side."]]}),
     stp(r,{p:"Then?",good:`Substitute: 2(w + ${d}) + 2w = ${P}`,bad:[["Divide "+P+" by 4","The sides aren't equal."],["Add the equations","Substitute: ℓ is isolated."]],a:`4w + ${2*d} = ${P} → w = ?`,ans:w}),
     stp(r,{p:"Last?",good:`ℓ = w + ${d}`,bad:[["ℓ = w","The length is longer."],["Stop at w","The question asks for the length."]],a:"ℓ = ?",ans:L})],r)});

// ---------- 4-3: elimination – subtract, multiply both, which factor ----------
reg("g43_mult","Elimination: subtract or multiply first","4-3",["subtract","both","factor"],(r,o)=>{const v=o.v||pick(r,VARS.g43_mult);
  const C=[2,3,4,5],S=r=>pick(r,[-1,1]);
  if(v==="factor"){let a1,b1,a2,b2,k;do{k=pick(r,[2,3,4]);b2=nz(r,-4,4);b1=-k*b2;a1=nz(r,-6,6);a2=nz(r,-6,6)}while(a1+k*a2===0||Math.abs(b2)===1&&r()<.4||a1*b2-a2*b1===0);
    const x=nz(r,-5,5),y=nz(r,-5,5),c1=a1*x+b1*y,c2=a2*x+b2*y;
    return item("g43_mult","Basic",`What number can you multiply the <b>second</b> equation by, so that adding the equations eliminates y?${SYS(stdEq(a1,b1,c1),stdEq(a2,b2,c2))}`,fmt(k),[[fmt(-k),`Then the y-terms would be ${fmt(-k*b2)}y and ${fmt(b1)}y, which don't cancel when added.`],[fmt(b1),"Multiply so the y-coefficients become opposites."],[fmt(Math.abs(b2)===1?k+1:b2),"Find the number that makes "+fmt(b2)+"y into "+fmt(-b1)+"y."]],
      [stp(r,{p:"What do the y-terms need to be?",good:"Opposites, so they add to 0",bad:[["The same","Equal terms cancel when you subtract, not add."],["Both positive","They need opposite signs."]],a:`${fmt(b2)} × ? = ${fmt(-b1)}`,ans:k})],r)}
  let a1,b1,a2,b2,x,y;
  if(v==="subtract"){do{x=nz(r,-6,6);y=nz(r,-6,6);b1=nz(r,-5,5);b2=b1;a1=nz(r,-5,5);a2=nz(r,-5,5)}while(a1===a2||a1===-a2)}
  else{do{x=nz(r,-5,5);y=nz(r,-5,5);a1=S(r)*pick(r,C);b1=S(r)*pick(r,C);a2=S(r)*pick(r,C);b2=S(r)*pick(r,C)}while(a1*b2-a2*b1===0||Math.abs(a1)===Math.abs(a2)||Math.abs(b1)===Math.abs(b2)||Math.abs(a1)%Math.abs(a2)===0||Math.abs(a2)%Math.abs(a1)===0||Math.abs(b1)%Math.abs(b2)===0||Math.abs(b2)%Math.abs(b1)===0)}
  const c1=a1*x+b1*y,c2=a2*x+b2*y;
  const steps=v==="subtract"?[stp(r,{p:"The y-terms are the same. What do you do?",good:"Subtract one equation from the other",bad:[["Add the equations","Adding equal terms doubles them; subtract to cancel."],["Multiply one equation by −1 and subtract","That turns them into opposites, and then you'd add."]],a:`First minus second: ?x = ${fmt(c1-c2)}`,ans:a1-a2}),
      stp(r,{p:"Then?",good:"Solve for x, then substitute to find y",bad:[["Stop at x","You need y too."],["Subtract again","Now substitute."]],a:"x = ?",ans:x}),
      stp(r,{p:"Find y.",good:"Plug x into either equation",bad:[["Use y = x","They're different values."],["Guess","Substitute."]],a:"y = ?",ans:y})]
    :[stp(r,{p:"No coefficients match. What do you do?",good:`Multiply both equations: the first by ${fmt(Math.abs(a2))} and the second by ${fmt(Math.abs(a1))} (to match the x-terms)`,bad:[["Add them as they are","Nothing cancels yet."],["Multiply only the first by 2","That doesn't make any terms match."]],a:`After multiplying, the x-terms are ±${Math.abs(a1*a2)}x. Eliminating x leaves ?y = …  What is y?`,ans:y}),
      stp(r,{p:"Then?",good:"Substitute y into an original equation to find x",bad:[["Stop at y","You need x too."],["Use x = y","They're different values."]],a:"x = ?",ans:x})];
  return item("g43_mult",v==="subtract"?"Basic":"Challenge",`Solve by elimination:${SYS(stdEq(a1,b1,c1),stdEq(a2,b2,c2))}`,PT(x,y),[[PT(y,x),"Write the point as (x, y)."],[PT(x,-y),"Check y in both equations."],[PT(-x,y),"Check x in both equations: watch signs when you subtract."],[PT(x+1,y),"Check your answer in both equations."]],steps,r)});

// ---------- 4-3: elimination gives 0 = c or 0 = 0 ----------
reg("g43_special","Elimination: no solution or infinitely many","4-3",["solve","result"],(r,o)=>{const v=o.v||pick(r,VARS.g43_special);
  let a,b,c,k;do{a=nz(r,-5,5);b=nz(r,-5,5);c=int(r,-12,12);k=pick(r,[2,3,-2,-1])}while(gcd(gcd(a,b),c||1)>1);const same=r()<.5;let c2=k*c;if(!same)do{c2=k*c+nz(r,-6,6)}while(c2===k*c);
  const E1=stdEq(a,b,c),E2=stdEq(k*a,k*b,c2),res=`0 = ${fmt(c2-k*c)}`,ans=same?INF:NONE;
  const s1=stp(r,{p:"How do you eliminate a variable?",good:`Multiply the first equation by ${fmt(k)}, then subtract`,bad:[["Add the equations as they are","The terms aren't opposites yet."],["Multiply the second equation by "+fmt(k),"Look at how the second compares to the first."]],a:`Second minus ${fmt(k)}·first: 0 = ?`,ans:c2-k*c});
  if(v==="result")return item("g43_special","Basic",`You multiply the first equation by ${fmt(k)} and subtract it from the second. What do you get, and what does it mean?${SYS(E1,E2)}`,`${res}, so ${same?"infinitely many solutions":"no solution"}`,[[`${res}, so ${same?"no solution":"infinitely many solutions"}`,same?"0 = 0 is always true: same line.":`0 = ${fmt(c2-k*c)} is false: parallel lines.`],[`${same?"0 = "+fmt(c||1):"0 = 0"}, so ${same?"no solution":"infinitely many solutions"}`,`Work it out: ${fmt(c2)} − ${fmt(k)}(${fmt(c)}).`],["x = 0, so one solution","Both variables cancel."]],[s1,stp(r,{p:"What does it mean?",good:"0 = 0 (true) → infinitely many; 0 = nonzero (false) → no solution",bad:[["0 = 0 → no solution","It's the other way around."],["Always one solution","Not when both variables cancel."]]})],r);
  return item("g43_special","Challenge",`Solve by elimination:${SYS(E1,E2)}`,ans,[[same?NONE:INF,same?"You end with 0 = 0, a true statement: same line.":`You end with ${res}, a false statement: parallel lines.`],[ONE+": "+PT(0,0),"Check (0, 0) in both. Both variables cancel here."],[ONE+": x = "+fmt(c2-k*c),"The x-terms cancel, so there's no single x."]],
    [s1,stp(r,{p:`${res}. So?`,good:same?"True → infinitely many solutions":"False → no solution",bad:[[same?"False → no solution":"True → infinitely many","Is it true?"],["One solution","Both variables cancelled."]]})],r)});

// ---------- 4-3: word problems ----------
reg("g43_word","Elimination word problems","4-3",["price","setup"],(r,o)=>{const v=o.v||pick(r,VARS.g43_word);
  const C=pick(r,[["muffin","juice","a muffin"],["notebook","pen","a notebook"],["taco","drink","a taco"],["bagel","smoothie","a bagel"]]);const pl=(n,w)=>n+" "+w+(n===1?"":"s");
  let p,q,a1,b1,a2,b2;do{p=int(r,2,9);q=int(r,1,7);a1=int(r,1,6);b1=int(r,1,6);a2=int(r,1,6);b2=int(r,1,6)}while(a1*b2-a2*b1===0||p===q||(a1===a2&&b1===b2));
  const t1=a1*p+b1*q,t2=a2*p+b2*q;
  const st=`On Monday, ${pl(a1,C[0])} and ${pl(b1,C[1])} cost $${t1}. On Tuesday, ${pl(a2,C[0])} and ${pl(b2,C[1])} cost $${t2}.`;
  const E=(a,b,t)=>`${tx(a)} + ${ty(b)} = ${t}`,good=`${E(a1,b1,t1)} and ${E(a2,b2,t2)}`;
  const sysStep=stp(r,{p:`Which system fits? (x = price of ${C[2]}, y = price of a ${C[1]})`,good,bad:[[`${E(a1,a2,t1)} and ${E(b1,b2,t2)}`,"Each day gets its own equation."],[`x + y = ${t1} and ${a2}x + ${b2}y = ${t2}`,"Use the counts from Monday too."]]});
  if(v==="setup")return item("g43_word","Word",`${st} Let x = price of ${C[2]} and y = price of a ${C[1]}. Which system models this?`,good,[[`${E(a1,a2,t1)} and ${E(b1,b2,t2)}`,"Each day's purchase is one equation: Monday's counts with Monday's total."],[`${E(a1,b1,t2)} and ${E(a2,b2,t1)}`,"Match each day's items with that day's total."],[`x + y = ${t1} and x + y = ${t2}`,"Use how many of each were bought."]],
    [stp(r,{p:"What does one equation stand for?",good:"One day's purchase: (number × price) + (number × price) = total",bad:[["One item's price","Each equation is a whole receipt."],["The number of items","Prices are the unknowns."]]})],r);
  return item("g43_word","Word",`${st} What is the price of ${C[2]}?`,"$"+p,[["$"+q,"That's the other item's price."],["$"+(p+1),"Check: does it give both totals?"],["$"+Math.round(t1/(a1+b1)),"Items have different prices; solve the system."]],
    [sysStep,stp(r,{p:"How do you eliminate y?",good:`Multiply so the y-terms match (×${b2} and ×${b1}), then subtract`,bad:[["Add the equations as they are","Nothing cancels yet."],["Divide each total by the number of items","Items have different prices."]],a:`Eliminating y: ?x = ${fmt(t1*b2-t2*b1)}`,ans:a1*b2-a2*b1}),
     stp(r,{p:"Then?",good:"Divide to get x",bad:[["Subtract","Undo multiplication by dividing."],["Stop","Find x."]],a:"x = ?",ans:p})],r)});

// ---------- 4-3: choosing a method ----------
reg("g43_method","Choosing a method for a system","4-3",["best"],(r,o)=>{
  const kind=pick(r,["sub","sub","elimAdd","elimSub","elimMult"]);const x=nz(r,-5,5),y=nz(r,-5,5);let E1,E2;
  const big=()=>pick(r,[-5,-4,-3,-2,2,3,4,5]);
  if(kind==="sub"){const m=nz(r,-4,4),b=y-m*x,a=big(),bb=big();E1=r()<.5?SI(m,b):XI(m,x-m*y);E2=stdEq(a,bb,a*x+bb*y)}
  else{const a1=big(),b1=big();let a2=big(),b2=kind==="elimAdd"?-b1:kind==="elimSub"?b1:big();if(kind==="elimMult")while(Math.abs(b2)===Math.abs(b1)||Math.abs(a2)===Math.abs(a1)||a1*b2-a2*b1===0){a2=big();b2=big()}if(a1*b2-a2*b1===0)return G.g43_method(r,o);E1=stdEq(a1,b1,a1*x+b1*y);E2=stdEq(a2,b2,a2*x+b2*y)}
  const ans=kind==="sub"?"Substitution":"Elimination";
  const why={sub:"One equation is already solved for a variable, so substitute it.",elimAdd:"The y-terms are opposites, so adding eliminates y right away.",elimSub:"The y-terms are the same, so subtracting eliminates y right away.",elimMult:"Both are in standard form with no coefficient of 1, so multiply and eliminate."}[kind];
  return item("g43_method","Basic",`Which method is most efficient for this system?${SYS(E1,E2)}`,ans,[[kind==="sub"?"Elimination":"Substitution",why],["Graphing","Graphing works, but it's slower and the point may be hard to read exactly."],["Guess and check","Use an algebra method so you know the answer is exact."]],
    [stp(r,{p:"What should you look for?",good:"A variable already isolated (substitution) or matching/opposite coefficients in standard form (elimination)",bad:[["Which equation is longer","Look at the form and coefficients."],["Whether the answer is positive","You can't tell yet."]],t:why})],r)});
