function buildItem(spec){const r=rng(hash(spec.seed));const it=G[spec.gen](r,spec.o||{});it.id=spec.id;it.label=spec.label;return it}
function mainSpecs(){return[]}

// ===== enVision Algebra 1 (2018) · class "7th Algebra Yellow" =====
const COURSE=[
 {t:1,name:"Solving Equations and Inequalities",done:true,link:"https://claude.ai/artifact/CiusYKYHg9dJgzkdqCCDFQ",linkName:"Inequality Check (1-5 to 1-7)",
  lessons:[["1-1","Operations on Real Numbers"],["1-2","Solving Linear Equations"],["1-3","Solving Equations With a Variable on Both Sides"],["1-4","Literal Equations and Formulas"],["1-5","Solving Inequalities in One Variable"],["1-6","Compound Inequalities"],["1-7","Absolute Value Equations and Inequalities"]]},
 {t:2,name:"Linear Equations",done:true,link:"https://claude.ai/artifact/DCj1iGBPPWgYazBVaDgdPT",linkName:"Topic 2 Test Series",
  lessons:[["2-1","Slope-Intercept Form"],["2-2","Point-Slope Form"],["2-3","Standard Form"],["2-4","Parallel and Perpendicular Lines"]]},
 {t:3,name:"Linear Functions",
  lessons:[["3-1","Relations and Functions"],["3-2","Linear Functions"],["3-3","Transforming Linear Functions"],["3-4","Arithmetic Sequences"],["3-5","Scatter Plots and Lines of Fit"],["3-6","Analyzing Lines of Fit"]]},
 {t:4,name:"Systems of Linear Equations and Inequalities",lessons:[["4-1","Solving Systems of Equations by Graphing"],["4-2","Solving Systems of Equations by Substitution"],["4-3","Solving Systems of Equations by Elimination"],["4-4","Linear Inequalities in Two Variables"],["4-5","Systems of Linear Inequalities"]]},
 {t:5,name:"Piecewise Functions",lessons:[["5-1","The Absolute Value Function"],["5-2","Piecewise-Defined Functions"],["5-3","Step Functions"],["5-4","Transformations of Piecewise-Defined Functions"]]},
 {t:6,name:"Exponents and Exponential Functions",lessons:[["6-1","Rational Exponents and Properties of Exponents"],["6-2","Exponential Functions"],["6-3","Exponential Growth and Decay"],["6-4","Geometric Sequences"],["6-5","Transformations of Exponential Functions"]]},
 {t:7,name:"Polynomials and Factoring",lessons:[["7-1","Adding and Subtracting Polynomials"],["7-2","Multiplying Polynomials"],["7-3","Multiplying Special Cases"],["7-4","Factoring Polynomials"],["7-5","Factoring x² + bx + c"],["7-6","Factoring ax² + bx + c"],["7-7","Factoring Special Cases"]]},
 {t:8,name:"Quadratic Functions",lessons:[["8-1","Key Features of a Quadratic Function"],["8-2","Quadratic Functions in Vertex Form"],["8-3","Quadratic Functions in Standard Form"],["8-4","Modeling With Quadratic Functions"],["8-5","Linear, Exponential, and Quadratic Models"]]},
 {t:9,name:"Solving Quadratic Equations",lessons:[["9-1","Solving Quadratic Equations Using Graphs and Tables"],["9-2","Solving Quadratic Equations by Factoring"],["9-3","Rewriting Radical Expressions"],["9-4","Solving Quadratic Equations Using Square Roots"],["9-5","Completing the Square"],["9-6","The Quadratic Formula and the Discriminant"],["9-7","Solving Systems of Linear and Quadratic Equations"]]},
 {t:10,name:"Working With Functions",lessons:[["10-1","The Square Root Function"],["10-2","The Cube Root Function"],["10-3","Analyzing Functions Graphically"],["10-4","Translations of Functions"],["10-5","Compressions and Stretches of Functions"],["10-6","Operations With Functions"],["10-7","Inverse Functions"]]},
 {t:11,name:"Statistics",lessons:[["11-1","Analyzing Data Displays"],["11-2","Comparing Data Sets"],["11-3","Interpreting the Shapes of Data Displays"],["11-4","Standard Deviation"],["11-5","Two-Way Frequency Tables"]]}
];

// ---------- Topic 3 quiz (3-1, 3-2, 3-4, 3-5, 3-6; no 3-3), week of Nov 16 2026 ----------
// Assessment test: every skill, most variants.
const T3Q_FIRST=[["a1_func","pairs"],["a1_func","table"],["a1_func","graph"],["a1_domran","pairs"],["a1_domran","graph"],["a1_domran","context"],["a1_dc","kind"],
 ["a2_eval","eval"],["a2_eval","solve"],["a2_write","points"],["a2_write","table"],["a2_write","graph"],["a2_word","model"],["a2_word","interpret"],
 ["a4_seq","diff"],["a4_explicit","formula"],["a4_explicit","term"],["a4_recursive","write"],["a4_recursive","toexplicit"],["a4_word","two"],
 ["a5_corr","plot"],["a5_fit","eq"],["a5_fit","predict"],["a5_fit","interpret"],
 ["a6_resid","one"],["a6_rplot","judge"],["a6_r","meaning"],["a6_inter","cause"]];
// Practice test: laid out like a unit quiz, in book order (new numbers every time).
const T3Q_TEST=[["1","a1_func","notpairs"],["2","a1_func","graph"],["3","a1_func","map"],["4","a1_domran","range"],["5","a1_domran","graph"],["6","a1_domran","context"],["7","a1_dc","graph"],
 ["8","a2_eval","eval"],["9","a2_eval","two"],["10","a2_write","points"],["11","a2_write","graph"],["12","a2_word","use"],["13","a2_word","domain"],
 ["14","a4_seq","isarith"],["15","a4_explicit","formula"],["16","a4_explicit","which"],["17","a4_recursive","torecursive"],["18","a4_word","nth"],
 ["19","a5_corr","strength"],["20","a5_fit","eq"],["21","a5_fit","when"],
 ["22","a6_resid","most"],["23","a6_rplot","pick"],["24","a6_r","value"],["25","a6_inter","which"]];

// ---------- Topic 4 Quiz 1 (4-1, 4-2, 4-3), Wednesday Dec 9 2026 ----------
const T4Q_FIRST=[["y4_graph","read"],["y4_graph","count"],["g41_check","check"],["g41_check","which"],["g41_types","graph"],["g41_types","eqs"],["g41_types","classify"],["g41_word","when"],["g41_word","cost"],["g41_word","meaning"],
 ["y4_sub","solve"],["y4_sub","word"],["g42_isolate","first"],["g42_isolate","solve"],["g42_special","solve"],["g42_special","meaning"],["g42_word","age"],["g42_word","numbers"],["g42_word","rect"],
 ["y4_elim","add"],["y4_elim","multiply"],["g43_mult","subtract"],["g43_mult","factor"],["g43_mult","both"],["g43_special","solve"],["g43_special","result"],["g43_word","price"],["g43_word","setup"],["g43_method","best"]];
const T4Q_TEST=[["1","y4_graph","read"],["2","g41_check","which"],["3","g41_types","graph"],["4","g41_types","eqs"],["5","g41_word","when"],["6","g41_word","meaning"],["7","g41_types","classify"],
 ["8","y4_sub","solve"],["9","g42_isolate","solve"],["10","g42_isolate","first"],["11","g42_special","solve"],["12","g42_word","numbers"],["13","y4_sub","word"],["14","g42_word","rect"],
 ["15","y4_elim","add"],["16","g43_mult","subtract"],["17","g43_mult","factor"],["18","y4_elim","multiply"],["19","g43_mult","both"],["20","g43_special","solve"],["21","g43_special","result"],["22","g43_word","price"],["23","g43_word","setup"],["24","g43_method","best"],["25","g41_word","cost"]];
// ---------- Topic 4 Quiz 2 / rest of the chapter (4-4, 4-5), chapter quiz the week of Dec 14 (ready by Wed Dec 16) ----------
const T4Q2_FIRST=[["y4_ineq2","point"],["y4_ineq2","graph"],["g44_fromgraph","write"],["g44_fromgraph","write"],["g44_toY","solve"],["g44_toY","solve"],["g44_toY","shade"],["g44_word","setup"],["g44_word","check"],["g44_word","setup"],
 ["y4_sysineq","point"],["y4_sysineq","word"],["g45_fromgraph","which"],["g45_fromgraph","point"],["g45_fromgraph","which"],["g45_word","setup"],["g45_word","check"],["g45_word","setup"],["y4_sysineq","point"],["g45_word","check"]];
const T4Q2_TEST=[["1","y4_ineq2","graph"],["2","y4_ineq2","point"],["3","g44_fromgraph","write"],["4","g44_toY","solve"],["5","g44_toY","shade"],["6","g44_toY","solve"],["7","g44_word","setup"],["8","g44_word","check"],["9","g44_fromgraph","write"],
 ["10","y4_sysineq","point"],["11","g45_fromgraph","point"],["12","g45_fromgraph","which"],["13","g45_word","setup"],["14","y4_sysineq","word"],["15","g45_word","check"],["16","g45_fromgraph","which"],["17","g45_word","setup"],["18","g44_word","setup"],["19","y4_sysineq","point"],["20","g45_word","check"]];
// ---------- Topic 4 Test (4-1 to 4-5), early the week of Dec 14 ----------
const T4T_FIRST=[["y4_graph","read"],["g41_check","which"],["g41_types","eqs"],["g41_types","classify"],["g41_word","when"],
 ["y4_sub","solve"],["g42_isolate","solve"],["g42_special","solve"],["g42_word","age"],["y4_sub","word"],
 ["y4_elim","add"],["g43_mult","both"],["g43_mult","factor"],["g43_special","result"],["g43_word","price"],["g43_method","best"],
 ["y4_ineq2","point"],["y4_ineq2","graph"],["g44_fromgraph","write"],["g44_toY","solve"],["g44_toY","shade"],["g44_word","setup"],["g44_word","check"],
 ["y4_sysineq","point"],["y4_sysineq","word"],["g45_fromgraph","which"],["g45_fromgraph","point"],["g45_word","setup"],["g45_word","check"]];
const T4T_TEST=[["1","y4_graph","read"],["2","g41_types","graph"],["3","g41_check","check"],["4","g41_word","cost"],
 ["5","y4_sub","solve"],["6","g42_isolate","first"],["7","g42_special","meaning"],["8","g42_word","numbers"],["9","y4_sub","word"],
 ["10","y4_elim","multiply"],["11","g43_mult","subtract"],["12","g43_special","solve"],["13","g43_word","setup"],["14","g43_word","price"],["15","g43_method","best"],
 ["16","y4_ineq2","graph"],["17","g44_fromgraph","write"],["18","g44_toY","solve"],["19","g44_toY","shade"],["20","g44_word","setup"],["21","y4_ineq2","point"],
 ["22","y4_sysineq","point"],["23","g45_fromgraph","which"],["24","g45_fromgraph","point"],["25","g45_word","setup"],["26","y4_sysineq","word"],["27","g45_word","check"],["28","g44_word","check"]];
function midFirstSpecs(id){const L=(AM(id)||{}).firstL;return L.map(([g,v],i)=>({id:`r0-${i+1}`,label:String(i+1),gen:g,o:{v},seed:`${id}-first-${i}-${Date.now()%100000}`}))}
function midTestSpecs(id,no){const L=(AM(id)||{}).testL;return L.map(([lab,g,v])=>({id:`r${no}-${lab}`,label:lab,gen:g,o:{v},seed:`${id}-r${no}-t-${lab}`}))}

// ===== app =====
const NEED_STREAK=2,LEGACY={};
const ASSESS=[];
// Whole-year layout (same idea as Araaya's lab): each topic gets Quiz 1 / Quiz 2 / Topic test once its questions are built.
// Questions for a topic are built (and refined) the week before she starts it.
// Quiz 1 / Quiz 2 split at the middle of each topic (change a split here when her teacher's quizzes differ).
const QSPLIT={1:4,2:2,3:3,4:3,5:2,6:3,7:3,8:3,9:4,10:3,11:3};
for(const T of COURSE){const L=T.lessons.map(l=>l[0]),k=QSPLIT[T.t]||Math.ceil(L.length/2),q1=L.slice(0,k),q2=L.slice(k);const sp=a=>a.length>1?a[0]+" to "+a[a.length-1]:a[0];
  ASSESS.push({id:`T${T.t}-QA`,topic:T.t,kind:"quiz",card:"Quiz 1",name:`Topic ${T.t} Quiz 1`,span:sp(q1),lessons:q1,n:20,min:30});
  ASSESS.push({id:`T${T.t}-QB`,topic:T.t,kind:"quiz",card:"Quiz 2",name:`Topic ${T.t} Quiz 2`,span:sp(q2),lessons:q2,n:20,min:30});
  ASSESS.push({id:`T${T.t}-CH`,topic:T.t,kind:"chapter",card:"Topic test",name:`Topic ${T.t} Test`,span:"All lessons",lessons:L,n:25,min:40});}
// cumulative tests: Topics 1 through N
for(const T of COURSE){if(T.t<2)continue;ASSESS.push({id:`CUM-1-${T.t}`,topic:null,kind:"cumulative",card:`Topics 1–${T.t}`,name:`Cumulative review: Topics 1–${T.t}`,lessons:COURSE.filter(x=>x.t<=T.t).flatMap(x=>x.lessons.map(l=>l[0])),n:30,min:45,retests:6})}
ASSESS.push({id:"T3-QZ",topic:3,kind:"mid",card:"Quiz (week of Nov 16)",name:"Topic 3 Quiz",lessons:["3-1","3-2","3-4","3-5","3-6"],span:"3-1 to 3-6 (not 3-3)",teacher:"the Topic 3 quiz (3-1, 3-2, 3-4, 3-5, 3-6)",firstL:T3Q_FIRST,testL:T3Q_TEST,n:T3Q_TEST.length,first:T3Q_FIRST.length,min:40,need:2,strNeed:2,retests:0,timeRef:true,date:null});
ASSESS.push({id:"T4-QZ",topic:4,kind:"mid",prep:true,what:"quiz",card:"Quiz 1 prep (Wed Dec 9)",name:"Topic 4 Quiz 1",lessons:["4-1","4-2","4-3"],span:"4-1 to 4-3",teacher:"the Topic 4 Quiz 1 (4-1 graphing, 4-2 substitution, 4-3 elimination)",firstL:T4Q_FIRST,testL:T4Q_TEST,n:T4Q_TEST.length,first:T4Q_FIRST.length,min:40,need:2,strNeed:2,retests:0,timeRef:true,date:"2026-12-09"});
ASSESS.push({id:"T4-Q2",topic:4,kind:"mid",prep:true,what:"chapter quiz",card:"Lessons 4-4 & 4-5 prep (part 1)",name:"Topic 4 Lessons 4-4 & 4-5",lessons:["4-4","4-5"],span:"4-4 to 4-5",teacher:"the rest of Topic 4 (4-4 linear inequalities in two variables, 4-5 systems of linear inequalities)",firstL:T4Q2_FIRST,testL:T4Q2_TEST,n:T4Q2_TEST.length,first:T4Q2_FIRST.length,min:35,need:2,strNeed:2,retests:0,timeRef:true,date:"2026-12-16",dateLabel:"ready by",nextNote:"Part 1 of 2. When this shows Ready, the Topic 4 chapter test prep (all of 4-1 to 4-5) opens here next."});
ASSESS.push({id:"T4-TP",topic:4,kind:"mid",prep:true,what:"chapter quiz",card:"Chapter test prep (part 2)",name:"Topic 4 Test",lessons:["4-1","4-2","4-3","4-4","4-5"],span:"4-1 to 4-5",teacher:"the Topic 4 Test (all of Topic 4)",firstL:T4T_FIRST,testL:T4T_TEST,n:T4T_TEST.length,first:T4T_FIRST.length,min:45,need:2,strNeed:2,retests:0,timeRef:true,date:"2026-12-16",dateLabel:"ready by",nextNote:"Part 2 of 2: the whole chapter, 4-1 to 4-5. Second 100% practice test in a row = ready for the chapter quiz."});
