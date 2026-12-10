/* =============================================================
   CASOS E CÁLCULOS LONGOS
   Questões com enunciado detalhado (caso clínico ou situação de
   laboratório) e contas de várias etapas, com a resolução passo
   a passo na explicação. Os geradores sorteiam números novos a
   cada simulado. Usa r, pick, nf e mkNum do conteudo.js.
   ============================================================= */
(()=>{
const G=(nome,lista)=>{GERADORES[nome]=(GERADORES[nome]||[]).concat(lista)};
const Q=(nome,lista)=>{BANCO[nome]=(BANCO[nome]||[]).concat(lista.map(q=>({...q,caso:1})))};
const passos=a=>a.map((t,i)=>`Passo ${i+1}: ${t}`).join(" ");
const r2=x=>Math.round(x*100)/100;

/* ---------------- CÁLCULOS: contas sorteadas de várias etapas ---------------- */
G("Cálculos farmacêuticos",[
 /* 1. Antibiótico pediátrico: do mg/kg/dia até o número de frascos */
 {niveis:[3,4],f(){
  const kg=r(9,24),dose=pick([30,40,50]),vezes=pick([2,3]),conc=pick([250,400]),dias=pick([7,10]),fr=pick([60,80,100,150]);
  const dia=dose*kg,tomada=dia/vezes,ml=tomada*5/conc,total=ml*vezes*dias,n=Math.ceil(total/fr-1e-9);
  return mkNum(`Uma criança de ${kg} kg chega à farmácia com receita de amoxicilina ${dose} mg/kg/dia, dividida de ${24/vezes} em ${24/vezes} horas, por ${dias} dias. A farmácia tem amoxicilina suspensão ${conc} mg/5 mL em frascos de ${fr} mL. Quantos frascos a mãe precisa levar para fazer o tratamento completo, sem faltar remédio?`,
   n,[Math.floor(total/fr)||n+1,n+1,n+2,n+3],"frasco(s)",
   passos([`dose do dia = ${dose} × ${kg} = ${nf(dia)} mg/dia.`,`dose por tomada = ${nf(dia)} ÷ ${vezes} = ${nf(tomada)} mg.`,`volume por tomada = ${nf(tomada)} × 5 ÷ ${conc} = ${nf(ml)} mL.`,`volume do tratamento = ${nf(ml)} × ${vezes} tomadas × ${dias} dias = ${nf(total)} mL.`,`frascos = ${nf(total)} ÷ ${fr} = ${nf(total/fr)}. Arredonde sempre PARA CIMA: ${n} frasco${n>1?"s":""}.`]),0)}},
 /* 2. Superfície corporal (Mosteller) e dose pediátrica */
 {niveis:[3,4],f(){
  const h=r(85,145),kg=r(12,40),ad=pick([100,250,500,1000]),sc=r2(Math.sqrt(h*kg/3600)),d=sc/1.73*ad;
  return mkNum(`Uma criança tem ${h} cm de altura e pesa ${kg} kg. A dose usual do medicamento para um adulto é ${nf(ad)} mg. Usando a fórmula de Mosteller para a superfície corporal (SC) e a regra dose da criança = (SC ÷ 1,73) × dose adulta, qual é a dose indicada para a criança?`,
   d,[sc*ad,ad*kg/70,d*1.73],"mg",
   passos([`SC = √(${h} × ${kg} ÷ 3600) = √${nf(h*kg/3600,3)} = ${nf(sc)} m².`,`fração da dose adulta = ${nf(sc)} ÷ 1,73 = ${nf(sc/1.73,3)}.`,`dose = ${nf(sc/1.73,3)} × ${nf(ad)} mg = ${nf(d,1)} mg.`]),1)}},
 /* 3. Soro com ampolas e gotejamento */
 {niveis:[4],f(){
  const V=pick([250,500,1000]),alvo=pick([7.5,10]),t=pick([6,8,12]),falta=V*(alvo-5)/100,amp=falta/5,vf=V+amp*10,g=Math.round(vf/(t*3));
  return mkNum(`Prescrição: ${nf(V)} mL de soro glicosado a ${nf(alvo)}% para correr em ${t} horas. Na unidade só há soro glicosado a 5% de ${nf(V)} mL e ampolas de glicose a 50% com 10 mL cada. A enfermeira vai completar o soro com as ampolas e pergunta ao farmacêutico o gotejamento final (macrogotas). Quantas gotas por minuto, aproximadamente?`,
   g,[Math.round(V/(t*3)),Math.round(vf/t),g+4],"gotas/min",
   passos([`glicose que a prescrição pede = ${nf(alvo)} × ${nf(V)} ÷ 100 = ${nf(V*alvo/100)} g.`,`glicose que o soro a 5% já tem = 5 × ${nf(V)} ÷ 100 = ${nf(V*5/100)} g. Faltam ${nf(falta)} g.`,`cada ampola de 10 mL a 50% tem 5 g, então são ${nf(falta)} ÷ 5 = ${nf(amp)} ampolas (${nf(amp*10)} mL).`,`volume final = ${nf(V)} + ${nf(amp*10)} = ${nf(vf)} mL.`,`gotas/min = ${nf(vf)} ÷ (${t} × 3) = ${nf(vf/(t*3),1)} ≈ ${g} gotas/min.`]),0)}},
 /* 4. Dose de ataque + manutenção: número de comprimidos */
 {niveis:[3,4],f(){
  const comp=pick([100,200,250,500]),man=comp*pick([1,2]),at=man*2,vezes=pick([2,3]),dias=pick([5,7,10]),tot=at+man*(vezes*dias-1),n=tot/comp;
  return mkNum(`Um paciente vai começar o tratamento com uma dose de ataque de ${nf(at)} mg na primeira tomada. Depois, recebe ${nf(man)} mg de ${24/vezes} em ${24/vezes} horas até completar ${dias} dias (a dose de ataque conta como a primeira tomada). A farmácia só tem comprimidos de ${comp} mg. Quantos comprimidos são necessários para o tratamento inteiro?`,
   n,[(man*vezes*dias)/comp,(at+man*vezes*dias)/comp,n+vezes],"comprimidos",
   passos([`tomadas no tratamento = ${vezes} por dia × ${dias} dias = ${vezes*dias}.`,`a 1ª tomada é o ataque (${nf(at)} mg); sobram ${vezes*dias-1} tomadas de ${nf(man)} mg = ${nf(man*(vezes*dias-1))} mg.`,`total = ${nf(at)} + ${nf(man*(vezes*dias-1))} = ${nf(tot)} mg.`,`comprimidos = ${nf(tot)} ÷ ${comp} = ${nf(n)}.`]),0)}},
 /* 5. Manipulação com fator de correção (teor do insumo) */
 {niveis:[3,4],f(){
  const M=pick([30,50,60,100,120]),p=pick([0.5,1,2,5]),T=pick([80,85,90,95]),puro=M*p/100,fc=100/T,pesar=puro*fc;
  return mkNum(`A farmácia de manipulação vai preparar ${M} g de creme com ${nf(p)}% de um fármaco. O laudo do fornecedor diz que o insumo (pó) tem teor de ${T}%, ou seja, só ${T}% do pó é o fármaco ativo. Quantos gramas do pó devem ser pesados?`,
   pesar,[puro,puro*T/100,pesar*10],"g",
   passos([`fármaco puro necessário = ${nf(p)} × ${M} ÷ 100 = ${nf(puro,3)} g.`,`fator de correção = 100 ÷ ${T} = ${nf(fc,4)}.`,`massa a pesar = ${nf(puro,3)} × ${nf(fc,4)} = ${nf(pesar,3)} g.`,`o resto até ${M} g é a base do creme (q.s.p.).`]),3)}},
 /* 6. Heparina em bomba de infusão: UI/kg/h para mL/h */
 {niveis:[4],f(){
  const kg=r(50,100),ui=18,vol=pick([250,500]),tot=25000,c=tot/vol,h=ui*kg,mlh=h/c;
  return mkNum(`Paciente de ${kg} kg com trombose vai receber heparina em bomba de infusão na dose de ${ui} UI/kg/h. A solução foi preparada com ${nf(tot)} UI de heparina em ${vol} mL de soro fisiológico. Em quantos mL/h a bomba deve ser programada?`,
   mlh,[h/vol,mlh*vol/100,h/1000],"mL/h",
   passos([`dose por hora = ${ui} × ${kg} = ${nf(h)} UI/h.`,`concentração da solução = ${nf(tot)} ÷ ${vol} = ${nf(c)} UI/mL.`,`vazão = ${nf(h)} ÷ ${nf(c)} = ${nf(mlh,1)} mL/h. (Em microgotas, mL/h = microgotas/min.)`]),1)}},
 /* 7. Noradrenalina: mcg/kg/min para mL/h */
 {niveis:[4],f(){
  const kg=r(50,95),d=pick([0.05,0.1,0.15,0.2]),c=4000/250,mcgmin=d*kg,mlh=mcgmin*60/c;
  return mkNum(`Na UTI, um paciente de ${kg} kg precisa de noradrenalina a ${nf(d)} mcg/kg/min. A solução padrão é 4 mg de noradrenalina em 250 mL de soro glicosado 5%. Qual vazão programar na bomba, em mL/h?`,
   mlh,[mcgmin*60/4,mcgmin/c,mlh*60],"mL/h",
   passos([`dose por minuto = ${nf(d)} × ${kg} = ${nf(mcgmin,2)} mcg/min.`,`dose por hora = ${nf(mcgmin,2)} × 60 = ${nf(mcgmin*60,1)} mcg/h.`,`concentração = 4 mg = 4.000 mcg em 250 mL = 16 mcg/mL.`,`vazão = ${nf(mcgmin*60,1)} ÷ 16 = ${nf(mlh,1)} mL/h.`]),1)}},
 /* 8. Conta-gotas calibrado: quanto tempo dura o frasco */
 {niveis:[2,3],f(){
  const gotas=pick([40,50,60,75]),ml=pick([2,2.5,3]),gpm=gotas/ml,fr=pick([10,15,20,30]),dose=pick([5,10,15,20]),vezes=pick([2,3,4]),dias=Math.floor(fr*gpm/(dose*vezes));
  return mkNum(`Para conferir um conta-gotas, o farmacêutico contou ${gotas} gotas em ${nf(ml)} mL. O frasco tem ${fr} mL e o paciente toma ${dose} gotas, ${vezes} vezes ao dia. Por quantos dias COMPLETOS o frasco vai durar?`,
   dias,[Math.floor(fr*20/(dose*vezes)),Math.floor(fr*gpm/dose),dias+2],"dias",
   passos([`calibração = ${gotas} ÷ ${nf(ml)} = ${nf(gpm,2)} gotas/mL (não é 20!).`,`gotas no frasco = ${fr} × ${nf(gpm,2)} = ${nf(fr*gpm,1)} gotas.`,`gotas por dia = ${dose} × ${vezes} = ${dose*vezes}.`,`dias = ${nf(fr*gpm,1)} ÷ ${dose*vezes} = ${nf(fr*gpm/(dose*vezes),2)} → ${dias} dias completos.`]),0)}}
]);

/* ---------------- QUÍMICA: contas sorteadas de várias etapas ---------------- */
const COMP=[{f:"glicose (C₆H₁₂O₆)",mm:180.16,o:6},{f:"ácido acetilsalicílico (C₉H₈O₄)",mm:180.16,o:4},{f:"carbonato de cálcio (CaCO₃)",mm:100.09,o:3},{f:"ácido sulfúrico (H₂SO₄)",mm:98.08,o:4},{f:"sulfato de alumínio (Al₂(SO₄)₃)",mm:342.17,o:12},{f:"bicarbonato de sódio (NaHCO₃)",mm:84.01,o:3}];
const REA=[
 {eq:"N₂ + 3 H₂ → 2 NH₃",a:["N₂",28.02,1],b:["H₂",2.016,3],p:["NH₃",17.03,2]},
 {eq:"CH₄ + 2 O₂ → CO₂ + 2 H₂O",a:["CH₄",16.04,1],b:["O₂",32.00,2],p:["CO₂",44.01,1]},
 {eq:"2 Al + 3 Cl₂ → 2 AlCl₃",a:["Al",26.98,2],b:["Cl₂",70.90,3],p:["AlCl₃",133.33,2]},
 {eq:"2 AgNO₃ + CaCl₂ → 2 AgCl + Ca(NO₃)₂",a:["AgNO₃",169.87,2],b:["CaCl₂",110.98,1],p:["AgCl",143.32,2]}
];
G("Química geral",[
 /* 1. massa → mol → átomos de oxigênio */
 {niveis:[3,4],f(){
  const c=pick(COMP),m=r(20,300),n=m/c.mm,at=n*c.o*6.02;
  return mkNum(`Na farmácia se trabalha muito com ${c.f}, de massa molar ${nf(c.mm)} g/mol. Uma amostra tem ${m} g dessa substância. Quantos átomos de OXIGÊNIO existem na amostra? Responda em × 10²³ átomos.`,
   at,[n*6.02,at/c.o*2,n*c.o],"× 10²³ átomos",
   passos([`mols da substância = ${m} ÷ ${nf(c.mm)} = ${nf(n,4)} mol.`,`cada fórmula tem ${c.o} átomos de O, então há ${nf(n,4)} × ${c.o} = ${nf(n*c.o,4)} mol de O.`,`átomos = ${nf(n*c.o,4)} × 6,02 × 10²³ = ${nf(at,2)} × 10²³ átomos de O.`]),2)}},
 /* 2. reagente limitante a partir de massas */
 {niveis:[3,4],f(){
  const R=pick(REA),ma=r(10,120),mb=r(10,120),na=ma/R.a[1],nb=mb/R.b[1],ka=na/R.a[2],kb=nb/R.b[2],lim=ka<kb?R.a:R.b,k=Math.min(ka,kb),k2=Math.max(ka,kb),mp=k*R.p[2]*R.p[1];
  return mkNum(`Num experimento, foram misturados ${ma} g de ${R.a[0]} (${nf(R.a[1])} g/mol) com ${mb} g de ${R.b[0]} (${nf(R.b[1])} g/mol), segundo a reação ${R.eq}. Considerando rendimento de 100%, qual é a massa máxima de ${R.p[0]} (${nf(R.p[1])} g/mol) formada?`,
   mp,[k2*R.p[2]*R.p[1],(na+nb)*R.p[1],mp/R.p[2]],"g",
   passos([`mols de ${R.a[0]} = ${ma} ÷ ${nf(R.a[1])} = ${nf(na,4)} mol; mols de ${R.b[0]} = ${mb} ÷ ${nf(R.b[1])} = ${nf(nb,4)} mol.`,`divida pelos coeficientes: ${R.a[0]} → ${nf(ka,4)}; ${R.b[0]} → ${nf(kb,4)}. O menor é o limitante: ${lim[0]}.`,`mols de ${R.p[0]} = ${nf(k,4)} × ${R.p[2]} = ${nf(k*R.p[2],4)} mol.`,`massa = ${nf(k*R.p[2],4)} × ${nf(R.p[1])} = ${nf(mp,2)} g.`]),2)}},
 /* 3. limitante + rendimento real */
 {niveis:[4],f(){
  const R=pick(REA),ma=r(20,150),mb=r(20,150),rend=pick([65,70,75,80,85,90]),na=ma/R.a[1],nb=mb/R.b[1],k=Math.min(na/R.a[2],nb/R.b[2]),teo=k*R.p[2]*R.p[1],real=teo*rend/100;
  return mkNum(`Uma indústria faz a reação ${R.eq} usando ${ma} g de ${R.a[0]} (${nf(R.a[1])} g/mol) e ${mb} g de ${R.b[0]} (${nf(R.b[1])} g/mol). O processo tem rendimento de ${rend}%. Quantos gramas de ${R.p[0]} (${nf(R.p[1])} g/mol) são obtidos de verdade?`,
   real,[teo,teo*(100-rend)/100,real*R.p[2]],"g",
   passos([`mols: ${R.a[0]} = ${nf(na,4)}; ${R.b[0]} = ${nf(nb,4)}.`,`limitante: o menor entre ${nf(na/R.a[2],4)} e ${nf(nb/R.b[2],4)} (mols ÷ coeficiente).`,`massa teórica de ${R.p[0]} = ${nf(k,4)} × ${R.p[2]} × ${nf(R.p[1])} = ${nf(teo,2)} g.`,`massa real = ${nf(teo,2)} × ${rend} ÷ 100 = ${nf(real,2)} g.`]),2)}},
 /* 4. preparo de solução e diluição */
 {niveis:[3,4],f(){
  const m=pick([2,4,5,8,10,12,20]),V=pick([250,500,1000]),M1=m/40/(V/1000),a=pick([10,20,25,50]),b=pick([100,250,500]),M2=M1*a/b;
  return mkNum(`No laboratório, ${m} g de NaOH (40,00 g/mol) foram dissolvidos em água até completar ${V} mL de solução. Depois, ${a} mL dessa solução foram transferidos para um balão volumétrico e diluídos até ${b} mL. Qual é a concentração final, em mol/L?`,
   M2,[M1,m/40*a/b,M2*10],"mol/L",
   passos([`mols de NaOH = ${m} ÷ 40,00 = ${nf(m/40,4)} mol.`,`concentração inicial = ${nf(m/40,4)} ÷ ${nf(V/1000,3)} L = ${nf(M1,4)} mol/L.`,`diluição: M1 × V1 = M2 × V2 → M2 = ${nf(M1,4)} × ${a} ÷ ${b} = ${nf(M2,4)} mol/L.`]),4)}},
 /* 5. titulação ácido-base */
 {niveis:[3,4],f(){
  const ac=pick([{n:"HCl",h:1},{n:"H₂SO₄",h:2}]),Cb=pick([0.1,0.2,0.25,0.5]),Vb=r(10,40),Va=pick([10,20,25]),Ca=Cb*Vb/(ac.h*Va);
  return mkNum(`Na aula de titulação, ${Va} mL de uma solução de ${ac.n} de concentração desconhecida foram neutralizados por ${Vb} mL de NaOH ${nf(Cb)} mol/L. Qual é a concentração do ${ac.n}, em mol/L?`,
   Ca,[Cb*Vb/Va*(ac.h===1?2:1),Cb*Va/Vb,Ca*10],"mol/L",
   passos([`mols de NaOH = ${nf(Cb)} × ${nf(Vb/1000,3)} L = ${nf(Cb*Vb/1000,5)} mol de OH⁻.`,`cada ${ac.n} libera ${ac.h} H⁺, então mols de ${ac.n} = ${nf(Cb*Vb/1000,5)} ÷ ${ac.h} = ${nf(Cb*Vb/1000/ac.h,5)} mol.`,`concentração = ${nf(Cb*Vb/1000/ac.h,5)} ÷ ${nf(Va/1000,3)} L = ${nf(Ca,4)} mol/L.`]),4)}},
 /* 6. pH depois de diluir um ácido forte */
 {niveis:[3,4],f(){
  const e=pick([1,2,3]),c=Math.pow(10,-e),f=pick([10,100,1000]),ph=e+Math.log10(f);
  return mkNum(`Uma solução de HCl tem concentração ${nf(c,3)} mol/L. Um técnico pega 10 mL dela e completa com água até ${nf(10*f)} mL (diluição de ${f} vezes). Considerando que o HCl se ioniza totalmente, qual é o pH da solução final?`,
   ph,[e,e+1===ph?e+2:e+1,14-ph],"",
   passos([`pH inicial = −log ${nf(c,3)} = ${e}.`,`após diluir ${f} vezes, [H⁺] = ${nf(c,3)} ÷ ${f} = 10^−${ph} mol/L.`,`pH = −log 10^−${ph} = ${ph}. Cada diluição de 10 vezes sobe o pH em 1 unidade (enquanto ficar abaixo de 7).`]),0)}}
]);

/* ---------------- QUESTÕES DETALHADAS (casos) ---------------- */
Q("Cálculos farmacêuticos",[
 {n:4,p:"Dona Maria, 72 anos, 60 kg, recebeu prescrição de gentamicina 5 mg/kg/dia, dose única diária, por 7 dias. A farmácia hospitalar tem ampolas de 80 mg/2 mL. A enfermeira vai diluir cada dose em 100 mL de soro fisiológico e infundir em 30 minutos com equipo de macrogotas. Quantos mL da ampola são aspirados por dose e qual é o gotejamento?",alt:["7,5 mL e cerca de 72 gotas/min","3,75 mL e cerca de 36 gotas/min","7,5 mL e cerca de 36 gotas/min","300 mL e 200 gotas/min"],certa:0,exp:"Passo 1: dose = 5 × 60 = 300 mg. Passo 2: a ampola tem 40 mg/mL, então 300 ÷ 40 = 7,5 mL (quase 4 ampolas). Passo 3: volume total = 100 + 7,5 = 107,5 mL. Passo 4: 30 min = 0,5 h; gotas/min = 107,5 ÷ (0,5 × 3) ≈ 72 gotas/min."},
 {n:3,p:"Um paciente de 70 kg precisa de 15 mg/kg de vancomicina a cada 12 horas. O frasco tem 500 mg de pó, que deve ser reconstituído com 10 mL de água para injeção. Cada dose será diluída depois em 200 mL de soro. Quantos frascos são abertos por dia e quantos mL da solução reconstituída vão em cada dose?",alt:["5 frascos por dia e 21 mL por dose","3 frascos por dia e 10,5 mL por dose","4 frascos por dia e 21 mL por dose","2 frascos por dia e 1.050 mL por dose"],certa:0,exp:"Passo 1: dose = 15 × 70 = 1.050 mg por tomada. Passo 2: por dia = 1.050 × 2 = 2.100 mg. Passo 3: frascos = 2.100 ÷ 500 = 4,2, então se abrem 5 frascos. Passo 4: após reconstituir, a concentração é 500 mg/10 mL = 50 mg/mL; 1.050 ÷ 50 = 21 mL por dose."},
 {n:3,p:"Na farmácia magistral, a receita pede 60 cápsulas de 25 mg de hidroclorotiazida. O excipiente ocupa o restante e a cápsula nº 1 comporta 0,48 mL. A densidade aparente do pó da mistura é 0,6 g/mL. Qual é a massa total de mistura (fármaco + excipiente) para encher as 60 cápsulas?",alt:["17,28 g","28,8 g","1,5 g","48 g"],certa:0,exp:"Passo 1: volume total = 60 × 0,48 = 28,8 mL. Passo 2: massa = volume × densidade = 28,8 × 0,6 = 17,28 g. Passo 3 (conferindo): fármaco = 60 × 25 mg = 1,5 g; excipiente = 17,28 − 1,5 = 15,78 g."},
 {n:4,p:"Para um paciente pediátrico de 18 kg, o pediatra prescreveu paracetamol 15 mg/kg por dose, até de 6 em 6 horas. A família tem a solução oral de 200 mg/mL, cujo conta-gotas é calibrado para 1 mL = 20 gotas. Quantas gotas por dose e qual é a dose máxima do dia em mg?",alt:["27 gotas por dose e 1.080 mg/dia","13,5 gotas por dose e 270 mg/dia","27 gotas por dose e 270 mg/dia","54 gotas por dose e 1.080 mg/dia"],certa:0,exp:"Passo 1: dose = 15 × 18 = 270 mg. Passo 2: volume = 270 ÷ 200 = 1,35 mL. Passo 3: gotas = 1,35 × 20 = 27 gotas. Passo 4: de 6/6 h são até 4 doses: 270 × 4 = 1.080 mg/dia."}
]);
Q("Química geral",[
 {n:4,p:"O soro fisiológico é uma solução de NaCl a 0,9% (m/v). Um técnico precisa preparar 2,5 L desse soro e depois saber a concentração em mol/L para um relatório. Qual é a massa de NaCl (58,44 g/mol) a pesar e qual é a concentração molar aproximada?",alt:["22,5 g e 0,154 mol/L","2,25 g e 0,0154 mol/L","22,5 g e 0,9 mol/L","9 g e 0,154 mol/L"],certa:0,exp:"Passo 1: 0,9% m/v = 0,9 g em 100 mL = 9 g por litro. Passo 2: em 2,5 L, 9 × 2,5 = 22,5 g. Passo 3: mol/L = 9 g/L ÷ 58,44 g/mol ≈ 0,154 mol/L."},
 {n:4,p:"Um antiácido tem 500 mg de CaCO₃ (100,09 g/mol) por comprimido e reage com o ácido do estômago: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Quantos mols de HCl um comprimido neutraliza e qual volume de CO₂ é liberado nas CNTP (22,4 L/mol)?",alt:["0,0100 mol de HCl e 0,112 L de CO₂","0,0050 mol de HCl e 0,112 L de CO₂","0,0100 mol de HCl e 0,224 L de CO₂","0,0200 mol de HCl e 0,056 L de CO₂"],certa:0,exp:"Passo 1: mols de CaCO₃ = 0,500 g ÷ 100,09 ≈ 0,0050 mol. Passo 2: a proporção é 1 : 2, então HCl = 0,0100 mol. Passo 3: CO₂ = 0,0050 mol (proporção 1 : 1). Passo 4: volume = 0,0050 × 22,4 = 0,112 L (112 mL)."},
 {n:3,p:"A água oxigenada vendida na farmácia é de 10 volumes, o que equivale a cerca de 3% (m/v) de H₂O₂ (34,01 g/mol). Qual é a concentração em mol/L e quantos gramas de H₂O₂ há em um frasco de 100 mL?",alt:["≈ 0,88 mol/L e 3 g","≈ 3 mol/L e 30 g","≈ 0,088 mol/L e 0,3 g","≈ 0,88 mol/L e 30 g"],certa:0,exp:"Passo 1: 3% m/v = 3 g em 100 mL = 30 g/L. Passo 2: 30 ÷ 34,01 ≈ 0,88 mol/L. Passo 3: no frasco de 100 mL há 3 g de H₂O₂."}
]);
Q("Fisiologia humana",[
 {n:4,p:"Um homem de 55 anos, diabético tipo 2, chega à UBS com glicemia de jejum de 260 mg/dL, sede intensa, muita urina e emagrecimento. Explicando a fisiologia: por que ele urina tanto?",alt:["A glicose passa do limite de reabsorção dos túbulos renais (cerca de 180 mg/dL), sobra no túbulo e puxa água por osmose","O ADH está aumentado e faz o rim eliminar mais água","A insulina alta aumenta a filtração glomerular","O glucagon bloqueia a aldosterona e o sódio sai na urina"],certa:0,exp:"O túbulo proximal reabsorve glicose até um limite (limiar renal, cerca de 180 mg/dL). Acima disso, a glicose aparece na urina (glicosúria) e leva água junto por diurese osmótica. Isso causa poliúria, sede (polidipsia) e desidratação."},
 {n:3,p:"Durante uma corrida, a frequência cardíaca de uma atleta sobe de 70 para 150 bpm e o volume sistólico de 70 para 100 mL. Quanto aumentou o débito cardíaco dela, aproximadamente?",alt:["De 4,9 L/min para 15 L/min (cerca de 3 vezes)","De 4,9 L/min para 7 L/min","De 70 mL/min para 150 mL/min","Não muda, porque o volume sistólico compensa"],certa:0,exp:"DC = FC × VS. Em repouso: 70 × 70 = 4.900 mL/min = 4,9 L/min. Na corrida: 150 × 100 = 15.000 mL/min = 15 L/min. O simpático aumenta a frequência e a força de contração."}
]);
Q("Embriologia e histologia",[
 {n:4,p:"Uma estudante de farmácia recebe uma lâmina de traqueia corada em HE. Ela observa uma camada única de células, com núcleos em alturas diferentes, estruturas finas e móveis na superfície e células claras em forma de cálice entre elas. Qual a classificação do epitélio e qual a função das células em forma de cálice?",alt:["Pseudoestratificado cilíndrico ciliado; as células caliciformes produzem muco que prende partículas","Estratificado pavimentoso; as células em cálice produzem queratina","Simples cúbico; as células em cálice absorvem nutrientes","De transição; as células em cálice se esticam quando a traqueia enche"],certa:0,exp:"Uma camada só, com núcleos em alturas diferentes, é o pseudoestratificado. As estruturas móveis são cílios (9+2), que varrem o muco para cima. As caliciformes são glândulas unicelulares que produzem muco. Juntos formam a escada mucociliar."},
 {n:4,p:"Uma gestante de 6 semanas usa isotretinoína para acne, sem saber que estava grávida. Por que esse período é o mais crítico e qual o papel do farmacêutico na dispensação desse medicamento?",alt:["Da 3ª à 8ª semana os órgãos estão se formando (organogênese); o farmacêutico deve confirmar o uso de contracepção e orientar sobre o risco teratogênico","Só o último trimestre é crítico; o farmacêutico não tem papel","O risco é só de acne no bebê; basta orientar a tomar com comida","Antes da 12ª semana o embrião não absorve medicamentos"],certa:0,exp:"O período embrionário (3ª à 8ª semana) é quando os órgãos se formam, então um teratógeno causa malformações graves. A isotretinoína é altamente teratogênica e exige termo de consentimento, receita especial e uso de contracepção."}
]);
Q("Estágio em Atenção Básica",[
 {n:4,p:"Seu José, 78 anos, chega à farmácia da UBS com 9 medicamentos de receitas diferentes, entre eles diazepam para dormir, e conta que caiu no banheiro na semana passada. Na consulta farmacêutica, qual é a conduta mais adequada?",alt:["Fazer a revisão da farmacoterapia, identificar o diazepam como medicamento potencialmente inapropriado (risco de queda) e encaminhar ao médico com essa observação","Suspender o diazepam por conta própria na hora","Dispensar tudo normalmente, porque cada receita é de um médico diferente","Indicar outro calmante sem receita para trocar o diazepam"],certa:0,exp:"Ele tem polifarmácia (5 ou mais medicamentos). Os benzodiazepínicos, como o diazepam, estão nos critérios de Beers porque aumentam o risco de queda e confusão em idosos. O farmacêutico revisa, orienta e comunica o prescritor; quem troca ou suspende é o médico."},
 {n:3,p:"Durante o estágio, uma paciente pede para medir a pressão logo depois de subir a escada, tomar café e ainda conversando. A primeira medida deu 160/100 mmHg. O que fazer?",alt:["Pedir que ela descanse sentada de 3 a 5 minutos, sem falar, com o braço apoiado na altura do coração, e medir de novo","Dizer que ela é hipertensa e indicar um anti-hipertensivo","Medir no braço levantado acima da cabeça","Anotar 160/100 e encerrar o atendimento"],certa:0,exp:"Esforço, cafeína e fala aumentam a pressão. A técnica certa é repouso, bexiga vazia, sem café ou cigarro nos 30 minutos anteriores, braço apoiado na altura do coração e braçadeira do tamanho certo. Um valor alto isolado não fecha diagnóstico: encaminha-se para avaliação."}
]);
Q("Psicologia aplicada à saúde",[
 {n:3,p:"Uma paciente recém-diagnosticada com HIV chega à farmácia, fala pouco, evita olhar e diz que 'não adianta tomar remédio nenhum'. Segundo o que se estuda de luto e comunicação, qual é a melhor abordagem?",alt:["Acolher com escuta ativa e empatia, sem julgamento, explicar o tratamento em linguagem simples e combinar um retorno","Dizer que ela precisa ser forte e mudar de atitude","Entregar os remédios rápido para não constranger","Explicar o ciclo de replicação viral com todos os termos técnicos"],certa:0,exp:"Ela pode estar em negação ou desesperança, fases comuns após um diagnóstico difícil. A escuta ativa e o vínculo aumentam a adesão. Linguagem simples e um retorno combinado mostram que ela não está sozinha."}
]);
})();
