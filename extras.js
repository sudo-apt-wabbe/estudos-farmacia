/* =============================================================
   EXTRAS (carregado depois do app.js)
   Revisão espaçada, caderno de erros, conquistas e sequência,
   modo foco (Pomodoro), ligar conceitos, calculadora de doses,
   desenhar nos esquemas, mapas que abrem e fecham, resumo de
   1 minuto, modo prova, backup e app instalável.
   Usa as funções e dados globais do app.js (P, T, dados, salvar...).
   ============================================================= */
(()=>{
"use strict";
dados.srs=dados.srs||{};dados.erros=dados.erros||[];dados.atv=dados.atv||{};dados.qd=dados.qd||{};
dados.conq=dados.conq||{};dados.meta=dados.meta||50;dados.pomo=dados.pomo||0;dados.revN=dados.revN||0;dados.ligN=dados.ligN||0;

/* ---------- utilidades ---------- */
const hs=s=>{let h=5381;for(const c of String(s))h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const addDias=(s,n)=>{const d=pdate(s);d.setDate(d.getDate()+n);return ymd(d)};
const segunda=()=>{const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)};
const reduz=matchMedia("(prefers-reduced-motion: reduce)").matches;
function toast(t,ic){
  let box=$("#xt-toasts");if(!box){box=document.createElement("div");box.id="xt-toasts";document.body.appendChild(box)}
  const el=document.createElement("div");el.className="xt-toast glass";el.innerHTML=`${ic?ico(ic):""}<span>${t}</span>`;box.appendChild(el);
  setTimeout(()=>{el.classList.add("sai");setTimeout(()=>el.remove(),400)},3600);
}
function confete(n=140){
  if(reduz)return;
  const c=document.createElement("canvas");c.className="xt-confete";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
  const g=c.getContext("2d"),cores=["#f472a6","#f4a6c0","#ffd84d","#7fe3ff","#6ee7a0","#c9b6ff","#ffffff"];
  const ps=Array.from({length:n},()=>({x:innerWidth/2+(Math.random()-.5)*innerWidth*.3,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6.28,vr:(Math.random()-.5)*.3,w:6+Math.random()*6,h:4+Math.random()*4,c:cores[Math.random()*cores.length|0]}));
  const t0=performance.now();
  (function f(t){g.clearRect(0,0,c.width,c.height);const k=(t-t0)/2600;
    for(const p of ps){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.globalAlpha=Math.max(0,1-k);g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()}
    if(k<1)requestAnimationFrame(f);else c.remove()})(t0);
}
window.confete=confete;
function bip(f=880,d=.18){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),v=a.createGain();o.frequency.value=f;o.type="triangle";v.gain.setValueAtTime(.08,a.currentTime);v.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(v).connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}}

/* ---------- atividade, sequência e conquistas ---------- */
function atividade(n=1,questoes=0){
  const h=hoje();dados.atv[h]=(dados.atv[h]||0)+n;if(questoes)dados.qd[h]=(dados.qd[h]||0)+questoes;
  salvar();conquistas();
}
function sequencia(){
  let d=hoje(),n=0;if(!dados.atv[d])d=addDias(d,-1);
  while(dados.atv[d]){n++;d=addDias(d,-1)}return n;
}
function questoesSemana(){const s=segunda();return Object.entries(dados.qd).filter(([d])=>d>=s).reduce((a,[,v])=>a+v,0)}
const CONQ=[
  ["prim","Primeiro passo","Fez o primeiro simulado.",()=>dados.hist.length>=1,"prova"],
  ["dez","Nota máxima","Tirou 10 em um simulado.",()=>dados.hist.some(h=>h.nota>=10),"ok"],
  ["cem","Cem questões","Respondeu 100 questões.",()=>Object.values(dados.qd).reduce((a,b)=>a+b,0)>=100,"prova"],
  ["quin","Maratonista","Respondeu 500 questões.",()=>Object.values(dados.qd).reduce((a,b)=>a+b,0)>=500,"prova"],
  ["seq3","Pegando o ritmo","Estudou 3 dias seguidos.",()=>sequencia()>=3,"agenda"],
  ["seq7","Semana perfeita","Estudou 7 dias seguidos.",()=>sequencia()>=7,"agenda"],
  ["seq30","Imparável","Estudou 30 dias seguidos.",()=>sequencia()>=30,"agenda"],
  ["meta","Meta batida","Cumpriu a meta de questões da semana.",()=>questoesSemana()>=dados.meta,"ok"],
  ["rev50","Memória de elefante","Revisou 50 flashcards com repetição espaçada.",()=>dados.revN>=50,"nota"],
  ["disc","Disciplina fechada","Marcou todos os assuntos de uma disciplina como revisados.",()=>D.some(d=>pct(d)===100),"livro"],
  ["erros","Sem pendências","Zerou o caderno de erros depois de usá-lo.",()=>dados.erroUsado&&!dados.erros.length,"ok"],
  ["foco","Foco total","Completou 5 sessões de foco.",()=>dados.pomo>=5,"mente"],
  ["ligar","Conectada","Completou 5 rodadas de Ligar conceitos.",()=>dados.ligN>=5,"atomo"],
  ["lab","Cientista","Descobriu 50 itens no Laboratório secreto.",()=>{try{return(JSON.parse(localStorage.getItem("estudos-yaya-lab"))?.d||[]).length>=50}catch(e){return false}},"frasco"]
];
function conquistas(){
  let novas=0;
  for(const[k,n,,f,ic]of CONQ)if(!dados.conq[k]&&f()){dados.conq[k]=hoje();novas++;toast(`<b>Conquista:</b> ${esc(n)}`,ic)}
  if(novas){salvar();confete(90)}
}
document.addEventListener("change",e=>{if(e.target.matches("input[data-k]")&&e.target.checked)atividade(1)});

/* ---------- revisão espaçada (flashcards) ---------- */
const INT=[0,1,3,7,14,30,60];
const todosCartoes=f=>D.filter(d=>!f||d.id===f).flatMap(d=>cartoes(d).map(c=>({...c,d,k:d.id+":"+hs(c.q)})));
const devido=c=>{const s=dados.srs[c.k];return!s||s.d<=hoje()};
const paraHoje=f=>todosCartoes(f).filter(devido);
let revFiltro=null;
P.revisar=()=>{
  let fila=shuffle(paraHoje(revFiltro)),i=0,feitos=0;
  view.innerHTML=`<div class="head"><h1>Revisar hoje</h1><p>Repetição espaçada: o cartão que você erra volta logo; o que você acerta volta em 1, 3, 7, 14 dias e depois em intervalos maiores.</p></div>
  <div class="tabs" id="rf"><button data-f="" aria-selected="${!revFiltro}">Todas</button>${D.map(d=>`<button data-f="${d.id}" aria-selected="${revFiltro===d.id}">${esc(d.nome)}</button>`).join("")}</div>
  <div id="rb"></div>`;
  $("#rf").onclick=e=>{const b=e.target.closest("button");if(!b)return;revFiltro=b.dataset.f||null;P.revisar()};
  const prox=s=>{const st=dados.srs[fila[i]?.k];return INT[Math.min(INT.length-1,(st?.b||0)+s)]};
  const desenha=()=>{
    const rb=$("#rb");
    if(i>=fila.length){rb.innerHTML=`<div class="glass pad xt-vazio">${ico("ok")}<h2>${feitos?"Revisão de hoje concluída!":"Nada para revisar agora."}</h2><p class="soft">${feitos?`Você revisou ${feitos} cartões. Volte amanhã para os próximos.`:"Os cartões voltam aqui no dia certo. Que tal um simulado?"}</p><div class="row" style="justify-content:center"><a class="btn a" href="#simulado">Fazer simulado</a><a class="btn g" href="#inicio">Início</a></div></div>`;if(feitos)confete();return}
    const c=fila[i];
    rb.innerHTML=`<div class="xt-prog"><span>${i+1} de ${fila.length}</span><span class="bar"><i style="width:${i/fila.length*100}%"></i></span></div>
    <div class="glass xt-rev" id="rc"><span class="tag" style="--dc:${c.d.cor}">${esc(c.d.nome)}</span><p class="xt-q">${esc(c.q)}</p><div class="xt-a hide" id="ra"><p>${esc(c.a)}</p></div>
    <div class="row" id="rbt"><button class="btn a" id="mostra">Mostrar resposta</button></div></div>`;
    $("#mostra").onclick=()=>{$("#ra").classList.remove("hide");$("#rbt").innerHTML=`<button class="btn xt-err" data-s="-1">Errei<small>de novo hoje</small></button><button class="btn g" data-s="0">Difícil<small>${prox(0)||1} dia${(prox(0)||1)>1?"s":""}</small></button><button class="btn xt-ok" data-s="1">Fácil<small>${prox(1)} dia${prox(1)>1?"s":""}</small></button>`;
      $("#rbt").onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;const s=+b.dataset.s,st=dados.srs[c.k]||{b:0};
        if(s<0){st.b=0;st.d=hoje();fila.push(c)}else{st.b=Math.min(INT.length-1,st.b+s);st.d=addDias(hoje(),Math.max(1,INT[st.b]))}
        dados.srs[c.k]=st;dados.revN++;feitos++;atividade(1);i++;desenha()}};
  };
  desenha();
};
const flashOrig=T.flash;
T.flash=(d,box)=>{flashOrig(d,box);const n=paraHoje(d.id).length;
  box.insertAdjacentHTML("afterbegin",`<div class="glass xt-faixa"><div>${ico("nota")}<span><b>${n} cartões para revisar hoje</b><small>Com repetição espaçada o site lembra o que você errou.</small></span></div><button class="btn a sm" id="xt-rv">Revisar agora</button></div>`);
  $("#xt-rv").onclick=()=>{revFiltro=d.id;location.hash="revisar"}};

/* ---------- caderno de erros + modo prova (ganchos no fim do simulado) ---------- */
const termOrig=terminar;
terminar=function(tempo){
  const modo=S.modoProva;
  termOrig(tempo);
  S.prova.forEach((q,i)=>{const j=dados.erros.findIndex(e=>e.p===q.p);
    if(!S.ok[i]){if(j<0)dados.erros.unshift({p:q.p,alt:q.alt,certa:q.certa,exp:q.exp,m:q.m,n:q.n,img:q.img,d:hoje()})}
    else if(j>=0){dados.erros.splice(j,1);dados.erroUsado=1}});
  dados.erros=dados.erros.slice(0,300);
  if(modo){S.modoProva=false;document.body.classList.remove("modo-prova");if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});dados.hist[0].prova=1}
  atividade(1,S.prova.length);
  if(S.nota>=9)setTimeout(()=>confete(),400);
};
P.erros=()=>{
  const l=dados.erros;
  view.innerHTML=`<div class="head"><h1>Caderno de erros</h1><p>Toda questão que você erra no simulado vem para cá. Quando acertar de novo, ela sai sozinha.</p></div>
  ${l.length?`<div class="glass pad row" style="justify-content:space-between"><b>${l.length} questão(ões) para refazer</b><div class="row" style="margin:0"><button class="btn a" id="xe-all">Refazer todas</button><button class="btn g" id="xe-10">Refazer 10</button></div></div>
  <div style="margin-top:14px">${l.map((q,i)=>`<div class="glass rev" style="--i:${Math.min(i,12)}"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><h4>${esc(q.p)}</h4><button class="btn g sm" data-x="${i}" aria-label="Tirar do caderno">${ico("x")}</button></div><p class="note">${esc(nomeMat(q.m))} · ${NV[q.n||2]} · errou em ${pdate(q.d).toLocaleDateString("pt-BR")}</p><details><summary>Ver resposta</summary><p>Certa: <b>${esc(q.alt[q.certa])}</b></p>${q.exp?`<p class="exp">${esc(q.exp)}</p>`:""}</details></div>`).join("")}</div>`
  :`<div class="glass pad xt-vazio">${ico("ok")}<h2>Nenhum erro guardado</h2><p class="soft">Faça um simulado. As questões que você errar aparecem aqui para treinar.</p><a class="btn a" href="#simulado">Fazer simulado</a></div>`}`;
  const go=n=>{dados.erroUsado=1;salvar();location.hash="simulado";setTimeout(()=>iniciar(shuffle(dados.erros.slice()).slice(0,n).map(mix),dados.dif),40)};
  if($("#xe-all")){$("#xe-all").onclick=()=>go(999);$("#xe-10").onclick=()=>go(10)}
  view.onclick=e=>{const b=e.target.closest("[data-x]");if(b){dados.erros.splice(+b.dataset.x,1);salvar();P.erros()}};
};
const setupOrig=simSetup;
simSetup=function(){
  setupOrig();
  const alvo=view.querySelector(".ia-cta")||view.lastElementChild;
  const el=document.createElement("div");el.className="glass pad xt-prova";
  el.innerHTML=`<div>${ico("prova")}<span><b>Modo prova</b><small>20 questões no nível Difícil, cronômetro ligado, tela cheia e sem sair da página até entregar. Igual dia de prova.</small></span></div><button class="btn a" id="xt-mp">Começar modo prova</button>`;
  alvo.after(el);
  $("#xt-mp").onclick=()=>{
    const sel=dados.sel&&dados.sel.length?dados.sel:D.map(d=>d.id);
    const crono=dados.crono;dados.crono=true;
    S.modoProva=true;document.body.classList.add("modo-prova");
    try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch(e){}
    iniciar(montar(sel,3,20),3);dados.crono=crono;salvar();
  };
  const prof=mats().flatMap(fixas).filter(q=>q.prof);
  if(prof.length){
    const pe=document.createElement("div");pe.className="glass pad xt-prova";
    pe.innerHTML=`<div>${ico("livro")}<span><b>Material da professora</b><small>${prof.length} questões tiradas das aulas, listas e da AV1 que a Yasmin mandou. É o que ela acha que vai cair.</small></span></div><button class="btn a" id="xt-prof">Treinar 20 questões</button>`;
    el.after(pe);
    $("#xt-prof").onclick=()=>iniciar(shuffle(prof.slice()).slice(0,20).map(mix),dados.dif);
  }
};
addEventListener("hashchange",()=>{if(S.modoProva&&S.fase==="prova"&&location.hash!=="#simulado"){location.hash="simulado";toast("Modo prova: entregue a prova antes de sair.","prova")}});

/* ---------- ligar conceitos (arrastar) ---------- */
let ligDisc=null;
P.ligar=()=>{
  const ds=D.filter(d=>cartoes(d).length>=5);
  if(!ligDisc||!byId(ligDisc))ligDisc=ds[0].id;
  const d=byId(ligDisc),pool=shuffle(cartoes(d).filter(c=>c.a.length<=90)).slice(0,5);
  const res=shuffle(pool.map((c,i)=>({a:c.a,i})));
  let certos=0,erros=0,sel=null;
  view.innerHTML=`<div class="head"><h1>Ligar conceitos</h1><p>Arraste cada pergunta até a resposta certa. No celular, toque na pergunta e depois na resposta.</p></div>
  <div class="tabs" id="lf">${ds.map(x=>`<button data-f="${x.id}" aria-selected="${x.id===ligDisc}">${esc(x.nome)}</button>`).join("")}</div>
  <div class="xt-lig"><div class="xt-lq">${pool.map((c,i)=>`<button class="xt-chip glass" data-i="${i}" style="--i:${i}">${esc(c.q)}</button>`).join("")}</div>
  <div class="xt-lr">${res.map(r=>`<div class="xt-alvo glass" data-i="${r.i}" style="--i:${r.i}"><span>${esc(r.a)}</span></div>`).join("")}</div></div>
  <p class="soft" id="lstat" style="margin-top:12px">0 de 5 ligadas · 0 erros</p>`;
  $("#lf").onclick=e=>{const b=e.target.closest("button");if(b){ligDisc=b.dataset.f;P.ligar()}};
  const stat=()=>$("#lstat").textContent=`${certos} de 5 ligadas · ${erros} erro${erros===1?"":"s"}`;
  const tenta=(chip,alvo)=>{
    if(!chip||!alvo||alvo.classList.contains("ok"))return;
    if(chip.dataset.i===alvo.dataset.i){alvo.classList.add("ok");alvo.insertAdjacentHTML("afterbegin",`<b>${chip.textContent}</b>`);chip.classList.add("usado");chip.disabled=true;certos++;bip(990,.12)}
    else{erros++;alvo.animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],{duration:260});alvo.classList.add("bad");setTimeout(()=>alvo.classList.remove("bad"),500);bip(220,.15)}
    stat();
    if(certos===5){dados.ligN++;atividade(1,5);confete();setTimeout(()=>{$("#lstat").insertAdjacentHTML("afterend",`<div class="glass pad xt-vazio" style="margin-top:12px"><h2>${erros?`Feito, com ${erros} erro${erros>1?"s":""}.`:"Perfeito, sem nenhum erro!"}</h2><button class="btn a" id="lnov">Nova rodada</button></div>`);$("#lnov").onclick=P.ligar},300)}
  };
  view.querySelector(".xt-lq").addEventListener("pointerdown",e=>{
    const chip=e.target.closest(".xt-chip");if(!chip||chip.disabled)return;
    e.preventDefault();$$(".xt-chip.sel").forEach(x=>x.classList.remove("sel"));chip.classList.add("sel");sel=chip;
    const r=chip.getBoundingClientRect(),gh=chip.cloneNode(true);gh.className="xt-chip glass xt-fant";gh.style.width=r.width+"px";document.body.appendChild(gh);
    const ox=e.clientX-r.left,oy=e.clientY-r.top,sx=e.clientX,sy=e.clientY;let mov=false;
    const mv=ev=>{if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>6)mov=true;gh.style.transform=`translate(${ev.clientX-ox}px,${ev.clientY-oy}px) rotate(-2deg)`;gh.style.opacity=mov?1:0;
      $$(".xt-alvo.hover").forEach(x=>x.classList.remove("hover"));if(mov){gh.style.display="none";document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".xt-alvo")?.classList.add("hover");gh.style.display=""}};
    const up=ev=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);gh.style.display="none";const al=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".xt-alvo");gh.remove();$$(".xt-alvo.hover").forEach(x=>x.classList.remove("hover"));if(mov&&al){tenta(chip,al);chip.classList.remove("sel");sel=null}};
    mv(e);addEventListener("pointermove",mv);addEventListener("pointerup",up);
  });
  view.querySelector(".xt-lr").addEventListener("click",e=>{const al=e.target.closest(".xt-alvo");if(al&&sel){tenta(sel,al);sel.classList.remove("sel");sel=null}});
};

/* ---------- calculadora de doses passo a passo ---------- */
const num=v=>{const x=parseFloat(String(v).replace(",","."));return isFinite(x)?x:NaN};
const CALC=[
 {k:"peso",n:"Dose por peso",c:[["peso","Peso do paciente (kg)","20"],["dose","Dose prescrita (mg/kg)","15"],["conc","Concentração do remédio (mg/mL)","40"]],
  f:v=>{const mg=v.peso*v.dose,ml=mg/v.conc;return[[`Dose total = peso × dose por kg`,`${nf(v.peso)} kg × ${nf(v.dose)} mg/kg = <b>${nf(mg)} mg</b>`],[`Volume = dose total ÷ concentração`,`${nf(mg)} mg ÷ ${nf(v.conc)} mg/mL = <b>${nf(ml)} mL</b>`],[`Resposta`,`Dar <b>${nf(ml)} mL</b> por dose (${nf(mg)} mg).`]]}},
 {k:"tres",n:"Regra de três (apresentação)",c:[["tem","O frasco tem (mg)","500"],["em","em quantos mL","5"],["pres","Prescrição (mg)","300"]],
  f:v=>{const x=v.pres*v.em/v.tem;return[[`Monte a regra de três`,`${nf(v.tem)} mg —— ${nf(v.em)} mL<br>${nf(v.pres)} mg —— x mL`],[`Multiplique cruzado`,`${nf(v.tem)} · x = ${nf(v.pres)} · ${nf(v.em)}`],[`Isole o x`,`x = ${nf(v.pres*v.em)} ÷ ${nf(v.tem)} = <b>${nf(x)} mL</b>`]]}},
 {k:"gota",n:"Gotejamento de soro",c:[["vol","Volume (mL)","500"],["h","Tempo (horas)","6"]],
  f:v=>{const g=v.vol/(v.h*3),m=v.vol/v.h;return[[`Gotas por minuto = V ÷ (T × 3)`,`${nf(v.vol)} ÷ (${nf(v.h)} × 3) = ${nf(v.vol)} ÷ ${nf(v.h*3)} = <b>${nf(g,1)} gotas/min</b>`],[`Por que × 3?`,`1 mL = 20 gotas e 1 h = 60 min, então 20 ÷ 60 = 1/3.`],[`Microgotas por minuto = V ÷ T`,`${nf(v.vol)} ÷ ${nf(v.h)} = <b>${nf(m,1)} microgotas/min</b>`],[`Arredonde`,`Na prática: <b>${Math.round(g)} gotas/min</b> ou <b>${Math.round(m)} microgotas/min</b>.`]]}},
 {k:"dil",n:"Diluição (C1 × V1 = C2 × V2)",c:[["c1","C1: concentração inicial","10"],["v1","V1: volume inicial (deixe vazio para calcular)",""],["c2","C2: concentração final","2"],["v2","V2: volume final","100"]],livre:true,
  f:v=>{const ks=["c1","v1","c2","v2"],falta=ks.filter(k=>isNaN(v[k]));if(falta.length!==1)return[[`Atenção`,`Deixe <b>exatamente um</b> campo vazio para o site calcular.`]];
    const k=falta[0],r=k==="c1"?v.c2*v.v2/v.v1:k==="v1"?v.c2*v.v2/v.c1:k==="c2"?v.c1*v.v1/v.v2:v.c1*v.v1/v.c2,N={c1:"C1",v1:"V1",c2:"C2",v2:"V2"};
    const f=k==="c1"?`C1 = (C2 × V2) ÷ V1 = (${nf(v.c2)} × ${nf(v.v2)}) ÷ ${nf(v.v1)}`:k==="v1"?`V1 = (C2 × V2) ÷ C1 = (${nf(v.c2)} × ${nf(v.v2)}) ÷ ${nf(v.c1)}`:k==="c2"?`C2 = (C1 × V1) ÷ V2 = (${nf(v.c1)} × ${nf(v.v1)}) ÷ ${nf(v.v2)}`:`V2 = (C1 × V1) ÷ C2 = (${nf(v.c1)} × ${nf(v.v1)}) ÷ ${nf(v.c2)}`;
    const out=[[`Fórmula`,`C1 × V1 = C2 × V2`],[`Isole ${N[k]}`,`${f} = <b>${nf(r)}</b>`]];
    if(k==="v1")out.push([`Na prática`,`Pegue <b>${nf(r)}</b> da solução concentrada e complete com diluente até <b>${nf(v.v2)}</b> (acrescentar ${nf(v.v2-r)}).`]);return out}},
 {k:"pct",n:"Porcentagem para mg/mL",c:[["p","Concentração em % (p/v)","0,9"],["vol","Volume (mL) para saber a massa","500"]],
  f:v=>{const mgml=v.p*10,g=v.p*v.vol/100;return[[`% p/v = gramas em 100 mL`,`${nf(v.p)}% = ${nf(v.p)} g em 100 mL`],[`Para mg/mL, multiplique por 10`,`${nf(v.p)} × 10 = <b>${nf(mgml)} mg/mL</b>`],[`Massa em ${nf(v.vol)} mL`,`${nf(v.p)} g × ${nf(v.vol)} ÷ 100 = <b>${nf(g)} g</b> (${nf(g*1000)} mg)`]]}}
];
let calcAtual="peso";
P.doses=()=>{
  const C=CALC.find(c=>c.k===calcAtual);
  view.innerHTML=`<div class="head"><h1>Calculadora de doses</h1><p>Preencha os campos e veja a conta montada passo a passo, como na prova. Confira sempre com o professor ou farmacêutico responsável.</p></div>
  <div class="tabs" id="cf">${CALC.map(c=>`<button data-k="${c.k}" aria-selected="${c.k===calcAtual}">${c.n}</button>`).join("")}</div>
  <div class="xt-calc"><form class="glass pad" id="cfm">${C.c.map(([k,l,v])=>`<label class="f" for="c-${k}">${l}</label><input id="c-${k}" data-k="${k}" inputmode="decimal" value="${v}">`).join("")}<button class="btn a" style="margin-top:14px;width:100%">Calcular</button></form><div class="glass pad" id="cpassos"></div></div>`;
  $("#cf").onclick=e=>{const b=e.target.closest("button");if(b){calcAtual=b.dataset.k;P.doses()}};
  const roda=()=>{const v={};$$("#cfm input").forEach(i=>v[i.dataset.k]=num(i.value));
    if(!C.livre&&Object.values(v).some(x=>isNaN(x)||x<=0)){$("#cpassos").innerHTML=`<p class="soft">Preencha todos os campos com números maiores que zero.</p>`;return}
    $("#cpassos").innerHTML=`<h3>Passo a passo</h3>${C.f(v).map((s,i)=>`<div class="xt-passo" style="--i:${i}"><span>${i+1}</span><div><small>${s[0]}</small><p>${s[1]}</p></div></div>`).join("")}`};
  $("#cfm").onsubmit=e=>{e.preventDefault();roda();atividade(1)};$("#cfm").oninput=roda;roda();
};

/* ---------- conquistas, metas e sequência ---------- */
P.conquistas=()=>{
  const seq=sequencia(),sem=questoesSemana(),tot=Object.values(dados.qd).reduce((a,b)=>a+b,0);
  const d7=[...Array(7)].map((_,i)=>addDias(hoje(),i-6));
  view.innerHTML=`<div class="head"><h1>Conquistas e metas</h1><p>Estude um pouco todo dia para manter a sequência. Toda atividade conta: simulado, flashcard, resumo revisado, foco.</p></div>
  <div class="xt-stats"><div class="glass pad"><small>Sequência</small><b>${seq} dia${seq===1?"":"s"}</b><div class="xt-dias">${d7.map(d=>`<span class="${dados.atv[d]?"on":""}" title="${pdate(d).toLocaleDateString("pt-BR")}">${"DSTQQSS"[pdate(d).getDay()]}</span>`).join("")}</div></div>
   <div class="glass pad"><small>Meta da semana</small><b>${sem} / ${dados.meta} questões</b><span class="bar"><i data-w="${Math.min(100,sem/dados.meta*100)}"></i></span><label class="f" for="xmeta" style="margin-top:8px">Mudar meta</label><input id="xmeta" type="number" min="5" max="1000" step="5" value="${dados.meta}"></div>
   <div class="glass pad"><small>Total</small><b>${tot} questões</b><p class="soft">${dados.revN} flashcard${dados.revN===1?"":"s"} revisado${dados.revN===1?"":"s"} · ${dados.pomo} sessões de foco</p></div></div>
  <div class="sec"><h2>Medalhas</h2><span class="soft">${Object.keys(dados.conq).length} de ${CONQ.length}</span></div>
  <div class="xt-med">${CONQ.map(([k,n,dsc,,ic],i)=>`<div class="glass xt-m${dados.conq[k]?" on":""}" style="--i:${i}"><span class="xt-mi">${ico(ic)}</span><b>${esc(n)}</b><small>${esc(dsc)}</small>${dados.conq[k]?`<em>${pdate(dados.conq[k]).toLocaleDateString("pt-BR")}</em>`:"<em>Bloqueada</em>"}</div>`).join("")}</div>`;
  $("#xmeta").onchange=e=>{dados.meta=Math.max(5,+e.target.value||50);salvar();P.conquistas()};
  animar();
};

/* ---------- modo foco (Pomodoro) ---------- */
const KFOCO="estudos-yaya-foco";
const MODOS={foco:[25,"Foco"],pausa:[5,"Pausa"],longa:[15,"Pausa longa"]};
let foco=(()=>{try{return JSON.parse(localStorage.getItem(KFOCO))}catch(e){return null}})()||{modo:"foco",rodando:false,resto:25*60000,fim:0,ciclo:0};
const fgrava=()=>{try{localStorage.setItem(KFOCO,JSON.stringify(foco))}catch(e){}};
const restante=()=>foco.rodando?Math.max(0,foco.fim-Date.now()):foco.resto;
const mmss=ms=>{const s=Math.ceil(ms/1000);return pad(Math.floor(s/60))+":"+pad(s%60)};
function focoUI(){
  let b=$("#xt-foco");
  if(!b){b=document.createElement("div");b.id="xt-foco";b.innerHTML=`<button class="xt-fp glass" id="xt-fpb" aria-expanded="false">${ico("mente")}<span id="xt-ft"></span></button><div class="xt-fpanel glass hide" id="xt-fpan" role="dialog" aria-label="Modo foco"></div>`;document.body.appendChild(b);
    $("#xt-fpb").onclick=()=>{const p=$("#xt-fpan");p.classList.toggle("hide");$("#xt-fpb").setAttribute("aria-expanded",!p.classList.contains("hide"));painel()}}
  $("#xt-ft").textContent=foco.rodando||foco.resto!==MODOS[foco.modo][0]*60000?`${MODOS[foco.modo][1]} ${mmss(restante())}`:"Foco";
  b.classList.toggle("ativo",foco.rodando);b.dataset.modo=foco.modo;
}
function anel(){const p=$("#xt-fpan .xt-fring");if(p&&!$("#xt-fpan").classList.contains("hide")){const f=1-restante()/(MODOS[foco.modo][0]*60000);p.innerHTML=`${ring(f*100,54)}<b>${mmss(restante())}</b>`}}
function painel(){
  const p=$("#xt-fpan");if(!p||p.classList.contains("hide"))return;
  const tot=MODOS[foco.modo][0]*60000,f=1-restante()/tot;
  p.innerHTML=`<div class="tabs" style="margin:0 0 12px">${Object.entries(MODOS).map(([k,[,n]])=>`<button data-m="${k}" aria-selected="${k===foco.modo}">${n}</button>`).join("")}</div>
  <div class="xt-fring ring">${ring(f*100,54)}<b>${mmss(restante())}</b></div>
  <div class="row" style="justify-content:center"><button class="btn a" id="xf-go">${foco.rodando?"Pausar":"Começar"}</button><button class="btn g" id="xf-rs">Zerar</button></div>
  <p class="soft" style="text-align:center;margin-top:8px;font-size:13px">${dados.pomo} sessões de foco concluídas · a cada 4, uma pausa longa.</p>`;
  p.onclick=e=>{const m=e.target.closest("[data-m]");
    if(m){foco={modo:m.dataset.m,rodando:false,resto:MODOS[m.dataset.m][0]*60000,fim:0,ciclo:foco.ciclo};fgrava();focoUI();painel();return}
    if(e.target.closest("#xf-go")){if(foco.rodando){foco.resto=restante();foco.rodando=false}else{foco.fim=Date.now()+foco.resto;foco.rodando=true;if(window.Notification&&Notification.permission==="default")Notification.requestPermission().catch(()=>{})}fgrava();focoUI();painel()}
    if(e.target.closest("#xf-rs")){foco.rodando=false;foco.resto=MODOS[foco.modo][0]*60000;fgrava();focoUI();painel()}};
}
setInterval(()=>{
  if(foco.rodando&&Date.now()>=foco.fim){
    const era=foco.modo;bip(880,.25);setTimeout(()=>bip(1175,.3),280);
    if(era==="foco"){dados.pomo++;foco.ciclo++;atividade(1);confete(70)}
    const nx=era==="foco"?(foco.ciclo%4===0?"longa":"pausa"):"foco";
    const t=era==="foco"?"Sessão de foco concluída! Hora da pausa.":"Pausa acabou. Bora voltar a estudar!";
    toast(t,"mente");try{if(window.Notification&&Notification.permission==="granted")new Notification("Estudos de Farmácia",{body:t})}catch(e){}
    foco={modo:nx,rodando:true,resto:MODOS[nx][0]*60000,fim:Date.now()+MODOS[nx][0]*60000,ciclo:foco.ciclo};fgrava();
  }
  focoUI();anel();
},1000);
focoUI();
document.addEventListener("click",e=>{const p=$("#xt-fpan");if(p&&!p.classList.contains("hide")&&!e.composedPath().some(n=>n.id==="xt-foco")){p.classList.add("hide");$("#xt-fpb").setAttribute("aria-expanded","false")}});

/* ---------- esquema: mapa mental que abre e fecha ---------- */
T.mapa=(d,box)=>{
  const m=MAPAS[d.id]||[];
  box.innerHTML=`<div class="row" style="margin:0 0 12px"><button class="btn g sm" id="mm-a">Abrir tudo</button><button class="btn g sm" id="mm-f">Fechar tudo</button></div>
  <div class="xt-mm" style="--dc:${d.cor}"><div class="xt-mmc">${esc(d.nome)}</div><div class="xt-mmb">${m.map((b,i)=>`<details class="xt-mmr glass" style="--i:${i}"><summary><span class="xt-mmn">${i+1}</span>${esc(b[0])}<em>${b[1].length}</em></summary><ul>${b[1].map((x,j)=>`<li style="--j:${j}">${esc(x)}</li>`).join("")}</ul></details>`).join("")}</div></div>
  <p class="note" style="margin-top:12px">Toque num ramo para abrir. Tente lembrar o que tem dentro antes de abrir.</p>`;
  $("#mm-a").onclick=()=>$$(".xt-mmr").forEach(x=>x.open=true);$("#mm-f").onclick=()=>$$(".xt-mmr").forEach(x=>x.open=false);
};

/* ---------- resumo de 1 minuto ---------- */
const resOrig=T.res;
T.res=(d,box,ia)=>{
  resOrig(d,box,ia);
  box.insertAdjacentHTML("afterbegin",`<div class="glass xt-faixa"><div>${ico("mente")}<span><b>Resumo de 1 minuto</b><small>O essencial de cada assunto, para a véspera da prova.</small></span></div><button class="btn a sm" id="xt-1m">Ver em 1 minuto</button></div>`);
  $("#xt-1m").onclick=()=>{
    const ts=topicos(d),frase=t=>{const s=String(t.r).replace(/<[^>]+>/g,"");return(s.match(/^.*?[.!?](\s|$)/)||[s])[0]};
    const dlg=document.createElement("dialog");dlg.className="xt-1min";
    dlg.innerHTML=`<div class="xt-1h"><h2>${esc(d.nome)} em 1 minuto</h2><button class="btn g sm" id="x1f" aria-label="Fechar">${ico("x")}</button></div><div class="xt-1bar"><i></i></div>
    <ol>${ts.map(t=>`<li><b>${esc(t.t)}</b><span>${esc(frase(t))}</span>${t.dica?`<em>${String(t.dica).replace(/<[^>]+>/g,"")}</em>`:""}</li>`).join("")}</ol>`;
    document.body.appendChild(dlg);dlg.showModal();atividade(1);
    const close=()=>{dlg.close();dlg.remove()};$("#x1f").onclick=close;dlg.addEventListener("cancel",close);
  };
};

/* ---------- desenhar por cima das figuras ---------- */
const figOrig=montarFig;
montarFig=function(box,key,compacto){
  figOrig(box,key,compacto);
  if(compacto)return;
  const svg=box.querySelector("svg");if(!svg)return;
  const wrap=document.createElement("div");wrap.className="xt-dw";svg.before(wrap);wrap.appendChild(svg);
  const cv=document.createElement("canvas");cv.className="xt-dc";wrap.appendChild(cv);
  const bar=document.createElement("div");bar.className="xt-dbar";
  bar.innerHTML=`<button class="btn g sm" data-a="on">${ico("nota")} Desenhar</button><span class="xt-dcol">${["#f472a6","#2f6fe0","#111","#16a34a"].map((c,i)=>`<button data-c="${c}" style="--c:${c}" aria-label="Cor ${i+1}"${i?"":" class=on"}></button>`).join("")}</span><button class="btn g sm" data-a="lim">Limpar</button>`;
  wrap.after(bar);
  let on=false,cor="#f472a6",g=null,desenhando=false;
  const ajusta=()=>{const r=wrap.getBoundingClientRect(),dpr=devicePixelRatio||1;if(!r.width)return;if(g&&Math.abs(cv.width-r.width*dpr)<2)return;cv.width=r.width*dpr;cv.height=r.height*dpr;g=cv.getContext("2d");g.scale(dpr,dpr);g.lineCap="round";g.lineJoin="round";g.lineWidth=4};
  ajusta();
  bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.a==="on"){on=!on;wrap.classList.toggle("on",on);b.classList.toggle("a",on);b.innerHTML=`${ico("nota")} ${on?"Parar de desenhar":"Desenhar"}`;ajusta()}
    if(b.dataset.a==="lim")g.clearRect(0,0,cv.width,cv.height);
    if(b.dataset.c){cor=b.dataset.c;bar.querySelectorAll("[data-c]").forEach(x=>x.classList.toggle("on",x===b))}};
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener("pointerdown",e=>{if(!on)return;desenhando=true;cv.setPointerCapture(e.pointerId);g.strokeStyle=cor;g.beginPath();g.moveTo(...pt(e))});
  cv.addEventListener("pointermove",e=>{if(!desenhando)return;g.lineTo(...pt(e));g.stroke()});
  const fim=()=>desenhando=false;cv.addEventListener("pointerup",fim);cv.addEventListener("pointercancel",fim);
};

/* ---------- backup (exportar / importar) e app ---------- */
let pedidoInstalar=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();pedidoInstalar=e});
P.backup=()=>{
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  view.innerHTML=`<div class="head"><h1>Backup e app</h1><p>Guarde seu progresso num arquivo e instale o site como aplicativo.</p></div>
  <div class="xt-stats"><div class="glass pad"><h3>Exportar progresso</h3><p class="soft">Baixa um arquivo com revisões, notas, flashcards, agenda, caderno de erros e conquistas desta conta.</p><button class="btn a" id="bx">Baixar backup</button></div>
  <div class="glass pad"><h3>Importar progresso</h3><p class="soft">Use num celular ou computador novo. Substitui o progresso atual desta conta.</p><label class="btn g" style="cursor:pointer">Escolher arquivo<input type="file" id="bi" accept=".json,application/json" hidden></label></div>
  <div class="glass pad"><h3>Instalar como app</h3><p class="soft">${ios?"No iPhone: toque em Compartilhar e depois em <b>Adicionar à Tela de Início</b>.":"Ganha um ícone na tela inicial e abre mesmo sem internet depois da primeira visita."}</p>${ios?"":`<button class="btn a" id="bapp">Instalar app</button>`}</div></div>`;
  $("#bx").onclick=()=>{
    const o={app:"estudos-de-farmacia",versao:1,data:new Date().toISOString(),chaves:{}};
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith("estudos-yaya-")&&!/contas|sessao|conta:|dono/.test(k))o.chaves[k]=localStorage.getItem(k)}
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"}));a.download=`estudos-farmacia-backup-${hoje()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Backup baixado.","ok");
  };
  $("#bi").onchange=async e=>{const f=e.target.files[0];if(!f)return;
    try{const o=JSON.parse(await f.text());if(o.app!=="estudos-de-farmacia"||!o.chaves)throw 0;
      if(!confirm("Substituir o progresso atual pelo do arquivo?"))return;
      for(const[k,v]of Object.entries(o.chaves))if(k.startsWith("estudos-yaya-"))localStorage.setItem(k,v);
      toast("Progresso importado. Recarregando...","ok");setTimeout(()=>location.reload(),900)}
    catch(x){toast("Esse arquivo não é um backup válido.","x")}};
  if($("#bapp"))$("#bapp").onclick=async()=>{
    if(pedidoInstalar){pedidoInstalar.prompt();await pedidoInstalar.userChoice.catch(()=>{});pedidoInstalar=null}
    else toast("Use o menu do navegador (⋮) e escolha \"Instalar app\" ou \"Adicionar à tela inicial\".","casa")};
};
if("serviceWorker"in navigator&&location.protocol==="https:"&&/github\.io$/.test(location.hostname))
  addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* ---------- tela inicial: contagem da prova, evolução, metas e atalhos ---------- */
function grafico(){
  const h=dados.hist.slice(0,12).reverse();if(!h.length)return"";
  const W=520,H=150,px=i=>h.length<2?W/2:24+i*(W-48)/(h.length-1),py=n=>H-22-(n/10)*(H-44);
  const pts=h.map((x,i)=>`${px(i)},${py(x.nota)}`).join(" ");
  return`<svg viewBox="0 0 ${W} ${H}" class="xt-graf" role="img" aria-label="Notas dos últimos simulados"><defs><linearGradient id="xg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f472a6" stop-opacity=".35"/><stop offset="1" stop-color="#f472a6" stop-opacity="0"/></linearGradient></defs>
   ${[0,5,10].map(n=>`<line x1="16" x2="${W-8}" y1="${py(n)}" y2="${py(n)}" class="xt-gl"/><text x="4" y="${py(n)+4}" class="xt-gt">${n}</text>`).join("")}
   ${h.length>1?`<polygon points="${px(0)},${py(0)} ${pts} ${px(h.length-1)},${py(0)}" fill="url(#xg)"/><polyline points="${pts}" class="xt-gp"/>`:""}
   ${h.map((x,i)=>`<circle cx="${px(i)}" cy="${py(x.nota)}" r="5" class="xt-gc${x.prova?" pv":""}"><title>${x.d}: ${nf(x.nota,1)}</title></circle><text x="${px(i)}" y="${py(x.nota)-10}" text-anchor="middle" class="xt-gv">${nf(x.nota,1)}</text>`).join("")}</svg>`;
}
function contagem(){
  const p=proximos()[0];if(!p)return"";const n=dias(p.d);if(n>30)return"";
  return`<a class="glass xt-cont${n<=3?" perto":""}" href="#agenda" id="xt-cont" data-d="${p.d}"><span class="etq">Contagem para a prova</span><h2>${esc(p.t)}</h2><div class="xt-cn" id="xt-cn"></div><small>${pdate(p.d).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}</small></a>`;
}
function tickCont(){
  const el=$("#xt-cn");if(!el)return;const alvo=pdate($("#xt-cont").dataset.d);alvo.setHours(8);
  let ms=Math.max(0,alvo-Date.now());const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);
  el.innerHTML=ms?[[d,"dias"],[h,"horas"],[m,"min"]].map(([v,l])=>`<span><b>${v}</b><small>${l}</small></span>`).join(""):"<span><b>É hoje!</b><small>Boa prova!</small></span>";
}
setInterval(tickCont,30000);
/* Tela inicial calma: poucas seções, bem separadas, que aparecem suavemente ao rolar */
P.inicio=()=>{
  const h=new Date().getHours(),saud=h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  const tot=D.reduce((a,d)=>a+topicos(d).length,0),ok=D.reduce((a,d)=>a+topicos(d).filter(t=>feito[t.k]).length,0),p=tot?Math.round(ok/tot*100):0;
  const last=dados.last,menor=[...D].sort((a,b)=>pct(a)-pct(b))[0],prx=proximos()[0],ult=dados.hist[0];
  const seq=sequencia(),sem=questoesSemana(),rev=paraHoje().length,er=dados.erros.length;
  const n=prx?dias(prx.d):null;
  const sub=prx&&n>=0&&n<=30?"Um passo de cada vez até a prova.":"Escolha por onde começar.";
  view.innerHTML=`<div class="hm">
  <section class="hm-s hm-ola"><h1>${saud}, ${esc((window.CONTA&&CONTA.nome())||"Yaya")}.</h1><p>${sub}${seq?` Você está há <b>${seq} dia${seq>1?"s":""}</b> estudando seguido.`:""}</p></section>

  <section class="hm-s hm-topo">
   <a class="banner banner-p glass" href="#${esc(last?last.r:menor.id)}" id="cont"><div><span class="etq">${last?"Continuar de onde parei":"Sugestão para começar"}</span><h1>${esc(last?last.l:menor.nome)}</h1><p>${esc(last?last.s:"É a disciplina com menos assuntos revisados.")}</p>
    <div class="bprog"><span>Progresso geral</span><span class="bar"><i data-w="${p}"></i></span><b style="color:#fff">${p}%</b></div><span class="bbtn">Continuar ${ico("seta")}</span></div><span class="bnum" aria-hidden="true">${p}%</span></a>
   ${prx&&n>=0&&n<=30?contagem():`<a class="glass hm-prova" href="#agenda"><span class="etq">Próxima prova</span><h2>${prx&&n>=0?esc(prx.t):"Nenhuma prova marcada"}</h2><p class="soft">${prx&&n>=0?`${pdate(prx.d).toLocaleDateString("pt-BR",{day:"numeric",month:"long"})} · ${emDias(n)}`:"Marque a data na agenda e a contagem aparece aqui."}</p><span class="hm-link">Abrir agenda ${ico("seta")}</span></a>`}
  </section>

  <section class="hm-s"><h2 class="hm-t">Para hoje</h2>
   <div class="hm-3">
    <a class="glass hm-c" href="#revisar"><span class="hm-ic">${ico("nota")}</span><b>${rev}</b><span>cartões para revisar</span></a>
    <a class="glass hm-c" href="#simulado"><span class="hm-ic">${ico("prova")}</span><b>${ult?nf(ult.nota,1):"—"}</b><span>${ult?"última nota no simulado":"faça seu primeiro simulado"}</span></a>
    <a class="glass hm-c" href="#erros"><span class="hm-ic">${ico("x")}</span><b>${er}</b><span>${er===1?"questão":"questões"} no caderno de erros</span></a>
   </div></section>

  <section class="hm-s"><div class="hm-th"><h2 class="hm-t">Disciplinas</h2><a class="hm-link" href="#disciplinas">Ver todas ${ico("seta")}</a></div>
   <div class="grid st">${D.map(cardDisc).join("")}</div></section>

  <section class="hm-s"><h2 class="hm-t">Seu progresso</h2>
   <div class="hm-prog"><div class="glass pad">${grafico()||`<p class="soft">Faça um simulado e suas notas aparecem aqui num gráfico.</p>`}</div>
    <a class="glass pad hm-meta" href="#conquistas"><span class="etq">Meta da semana</span><b>${sem} de ${dados.meta} questões</b><span class="bar"><i data-w="${Math.min(100,sem/dados.meta*100)}"></i></span><small>${Object.keys(dados.conq).length} de ${CONQ.length} medalhas · ver conquistas</small></a></div></section>

  <section class="hm-s"><h2 class="hm-t">Ferramentas</h2>
   <div class="hm-tools">${[["agenda","agenda","Agenda"],["ligar","atomo","Ligar conceitos"],["doses","calc","Calculadora de doses"],["glossario","gloss","Glossário"],["corpo","corpo","Corpo humano"],["moleculas","atomo","Moléculas"],["anotacoes","nota","Anotações"],["backup","casa","Backup e app"]].map(t=>`<a class="hm-tool" href="#${t[0]}">${ico(t[1])}${t[2]}</a>`).join("")}</div></section>

  <section class="hm-s"><details class="glass hm-fbw"><summary><span class="hm-ic">${ico("mente")}</span><span><b>Tem uma ideia para o site?</b><small>Mande uma sugestão ou avise de um erro.</small></span>${ico("chev")}</summary><section class="banner fb" id="fb" aria-label="Enviar sugestão"></section></details></section>

  ${window.LAB&&LAB.liberado()?`<section class="hm-s lab-home" id="lab-home"><div class="sec"><h2>${ico("frasco")} Laboratório de Misturas</h2><span class="lab-segredo">Segredo desbloqueado</span></div><p class="soft" style="margin:-6px 0 14px">Arraste um item sobre o outro para misturar. No celular, toque em dois itens da bancada.</p><div id="lab-box"></div></section>`:""}
  </div>`;
  if($("#lab-box"))LAB.render($("#lab-box"),{esc,ico,embutido:true});
  if(last)$("#cont").onclick=e=>{if(last.go){e.preventDefault();ir(last.go)}};
  feedback();tickCont();revelar();
};
/* seções aparecem devagar quando entram na tela */
function revelar(){
  const els=$$(".hm-s");
  if(reduz||!("IntersectionObserver"in window)){els.forEach(e=>e.classList.add("vis"));animar();return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vis");io.unobserve(e.target);animar()}}),{rootMargin:"0px 0px -8% 0px",threshold:.05});
  els.forEach(e=>io.observe(e));
}

/* ---------- cor de cada disciplina e menu ---------- */
function colorir(){
  $$("a.card[href^='#']").forEach(a=>{const d=byId(a.getAttribute("href").slice(1));if(d){a.style.setProperty("--dc",d.cor);a.classList.add("xt-cor")}});
  const h=location.hash.slice(1),d=byId(h);if(d){const dh=$(".dh");if(dh){dh.style.setProperty("--dc",d.cor);dh.classList.add("xt-cor")}}
}
addEventListener("hashchange",()=>requestAnimationFrame(colorir));
requestAnimationFrame(colorir);
const NOVOS=[["revisar","nota","Revisar hoje"],["erros","x","Caderno de erros"],["ligar","atomo","Ligar conceitos"],["doses","calc","Calculadora de doses"],["conquistas","ok","Conquistas e metas"],["backup","casa","Backup e app"]];
for(const id of["more-m","tmore-m"]){const m=document.getElementById(id);if(!m)continue;const sair=m.querySelector("[data-sair]");
  for(const[r,ic,n]of NOVOS){const a=document.createElement("a");a.href="#"+r;a.innerHTML=id==="more-m"?`${ico(ic)}${n}`:n;m.insertBefore(a,sair)}}
/* o app.js já desenhou a página antes deste arquivo carregar: redesenha com os extras */
if(!(S.fase==="prova"))rota();
conquistas();
})();
