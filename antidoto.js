/* Jogo secreto 2: "DR. FÚRIA: Plantão Tóxico".
   Abre só com o código no teclado: ↑ ↑ ↓ ↓ ← → ← → B A Enter.
   Jogo de tiro em primeira pessoa no estilo dos anos 90, todo desenhado por código
   (nenhuma imagem de outro jogo): os inimigos são elementos químicos e as armas são
   itens de farmácia. O médico bravo do painel reage ao que acontece. */
(()=>{
"use strict";
const SEQ=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a","enter"];
const RW=400,RH=225,LW=800,LV=450,HUD=72,LH=LV+HUD;

/* ---------- mapa (desenho original) ----------
   # azulejo  S prateleira  T tóxico  D porta  K porta rosa (cartão)  X saída
   P início  n Sódio  h Mercúrio  p Chumbo  c Cloro  u Urânio (chefe)
   m kit médico  b atadura  a ampolas  s comprimidos  e bateria  r jaleco blindado  k cartão
   3 escopeta  4 metralhadora  5 desfibrilador  6 megadose */
const MAPA=[
"################################",
"#......#.........#.............#",
"#..P...#..n...n..#...h.....h...#",
"#......D.........D.............#",
"#..b...#....a....#.....SSS.....#",
"#......#.........#.....S.S..n..#",
"###D####..m...3..#.....SSS.....#",
"#......######D####.............#",
"#..a...#.........######D########",
"#...n..#..h...s..#.............#",
"#......D.........#..p.......h..#",
"#..s...#.........D......4......#",
"#......#..n...r..#.............#",
"####D###.........#....TTTTT....#",
"#......######D####....T...T..e.#",
"#..n...#.........#....T.k.T....#",
"#......#...T.T...#....TT.TT....#",
"#..e...D...T5T...D.............#",
"#......#...TTT...#..c.......c..#",
"#......#####D#############K#####",
"####D###....a....#.............#",
"#......#.........#.....u.......#",
"#..m...D....6....#.............X",
"#......#.....h...#....m....s...#",
"#......#..p......#..c.......e..#",
"################################"];
const PAREDES={"#":1,"S":2,"T":3,"D":4,"K":5,"X":6},PORTA=4,PORTAK=5,SAIDA=6;
const MAXM={amp:200,cmp:50,bat:300};
const ARMAS={
  1:{nome:"Bisturi",mun:null,cd:24,tipo:"melee",dano:[20,34]},
  2:{nome:"Pistola de Seringas",mun:"amp",gasto:1,cd:16,tipo:"hit",bal:1,esp:.012,dano:[10,16],som:"pist"},
  3:{nome:"Escopeta de Comprimidos",mun:"cmp",gasto:1,cd:48,tipo:"hit",bal:7,esp:.09,dano:[7,12],som:"esc"},
  4:{nome:"Metralhadora de Cápsulas",mun:"amp",gasto:1,cd:6,tipo:"hit",bal:1,esp:.035,dano:[9,14],som:"metr"},
  5:{nome:"Desfibrilador de Plasma",mun:"bat",gasto:1,cd:7,tipo:"proj",proj:"plasma",dano:[18,26],som:"plasma"},
  6:{nome:"Megadose",mun:"bat",gasto:40,cd:70,tipo:"proj",proj:"mega",dano:[260,330],som:"mega"}};
const INI={
  n:{nome:"Sódio",hp:30,vel:2.7,raio:.3,esc:.72,alc:1,cd:[0,0],dor:.8},
  h:{nome:"Mercúrio",hp:45,vel:1.4,raio:.3,esc:.8,alc:12,cd:[70,120],proj:"hg",dor:.6},
  p:{nome:"Chumbo",hp:150,vel:.9,raio:.35,esc:.95,alc:12,cd:[90,140],proj:"pb",dor:.3},
  c:{nome:"Cloro",hp:55,vel:1.2,raio:.3,esc:.8,alc:10,cd:[80,130],proj:"cl",dor:.5,z:.32},
  u:{nome:"Urânio",hp:1000,vel:.8,raio:.6,esc:1.7,alc:20,cd:[45,75],proj:"u",dor:.08}};
const PROJ={hg:{v:5,d:[6,10]},pb:{v:4,d:[12,18]},cl:{v:4.5,d:[8,12]},u:{v:5.5,d:[14,20]},plasma:{v:14},mega:{v:9}};
const ATC={n:["#ffc46b","#d9661a","Na"],h:["#f4f7fb","#7d8899","Hg"],p:["#a3acbb","#3c4352","Pb"],c:["#c8f78f","#4f9f2c","Cl"],u:["#9dffbf","#169a49","U"]};
const KM={w:"frente",arrowup:"frente",s:"tras",arrowdown:"tras",a:"sesq",d:"sdir",arrowleft:"esq",arrowright:"dir",shift:"correr",control:"fogo",e:"usar"," ":"usar",tab:"mapa"};

let pos=0,on=false,ov,cv,g,lc,lg,img,buf,zb,raf=0,last=0,acc=0,est="titulo",frame=0,mortoT=0;
let M,MW,MH,portas,portaList,P,ini,itens,proj,part,totIni,totIt,mortes,pegos,tempo,msgTxt="",msgT=0,barulho=0;
let TEX,PISO,TETO,SPR={},travado=false,mouseDown=false,mouseDX=0,mudo=false,ac=null,ruido=null,olhar=0,olharT=0,escala=1,recorde=0;
const K={},KP={};
try{recorde=+localStorage.getItem("estudos-yaya-furia")||0}catch(e){}
const rnd=a=>a[0]+Math.random()*(a[1]-a[0])|0;

/* ---------- teclado, mouse e código secreto ---------- */
addEventListener("keydown",e=>{
  const k=(e.key||"").toLowerCase();
  if(!on){
    const t=e.target;
    if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;
    if(k===SEQ[pos]){if(++pos===SEQ.length){pos=0;e.preventDefault();abrir()}}
    else pos=k==="arrowup"?(pos===2?2:1):0;
    return;
  }
  e.stopImmediatePropagation();
  const b=KM[k];
  if(b||k==="enter"||k==="escape"||/^[1-6m]$/.test(k))e.preventDefault();
  if(e.repeat&&!b)return;
  if(k==="escape"){if(est==="jogo")pausar();else fechar();return}
  if(k==="enter"){KP.st=1;return}
  if(k==="m"){mudo=!mudo;msg(mudo?"Som desligado":"Som ligado");return}
  if(/^[1-6]$/.test(k)){KP.n=+k;return}
  if(b){if(!K[b])KP[b]=1;K[b]=1}
},true);
addEventListener("keyup",e=>{if(!on)return;e.stopImmediatePropagation();const b=KM[(e.key||"").toLowerCase()];if(b)K[b]=0},true);
addEventListener("blur",()=>{for(const k in K)K[k]=0;mouseDown=false});
document.addEventListener("pointerlockchange",()=>{
  const antes=travado;travado=!!cv&&document.pointerLockElement===cv;
  if(antes&&!travado&&on&&est==="jogo")pausar();
});
document.addEventListener("mousemove",e=>{if(on&&travado)mouseDX+=e.movementX||0});
document.addEventListener("mouseup",e=>{if(e.button===0)mouseDown=false});
function travar(){try{const r=cv.requestPointerLock&&cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function pausar(){est="pausa";mouseDown=false;for(const k in K)K[k]=0}

/* ---------- som (sintetizado) ---------- */
function som(t){
  if(mudo)return;
  try{
    ac=ac||new(window.AudioContext||window.webkitAudioContext)();
    const now=ac.currentTime;
    const tom=(f0,f1,dur,tipo,vol)=>{const o=ac.createOscillator(),gn=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,now);o.frequency.exponentialRampToValueAtTime(f1,now+dur);gn.gain.setValueAtTime(vol,now);gn.gain.exponentialRampToValueAtTime(.0001,now+dur);o.connect(gn).connect(ac.destination);o.start(now);o.stop(now+dur+.02)};
    const rui=(dur,vol,fq)=>{
      if(!ruido){ruido=ac.createBuffer(1,ac.sampleRate*.8|0,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
      const s=ac.createBufferSource();s.buffer=ruido;const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=fq;
      const gn=ac.createGain();gn.gain.setValueAtTime(vol,now);gn.gain.exponentialRampToValueAtTime(.0001,now+dur);
      s.connect(f).connect(gn).connect(ac.destination);s.start(now);s.stop(now+dur+.02)};
    switch(t){
      case"pist":tom(700,180,.09,"square",.04);rui(.08,.12,3000);break;
      case"esc":rui(.35,.3,1600);tom(120,50,.2,"square",.07);break;
      case"metr":rui(.06,.13,2600);tom(500,200,.05,"square",.025);break;
      case"bist":rui(.07,.07,6000);break;
      case"plasma":tom(900,1700,.08,"sawtooth",.035);break;
      case"mega":tom(220,40,.9,"sawtooth",.09);rui(.8,.25,900);break;
      case"boom":rui(.5,.28,700);tom(90,40,.4,"square",.07);break;
      case"dorI":tom(320,180,.12,"square",.035);break;
      case"morteI":tom(420,60,.45,"sawtooth",.05);break;
      case"pega":tom(660,990,.12,"triangle",.07);break;
      case"arma":tom(330,660,.14,"triangle",.07);setTimeout(()=>som("pega"),120);break;
      case"porta":tom(90,60,.45,"sawtooth",.03);rui(.4,.05,400);break;
      case"dorP":tom(200,110,.22,"sawtooth",.06);break;
      case"tiroI":tom(420,240,.12,"triangle",.035);break;
      case"chefe":tom(80,40,1.2,"sawtooth",.09);break;
      case"nao":tom(160,120,.15,"square",.04);break;
    }
  }catch(e){}
}

/* ---------- janela ---------- */
function abrir(){
  if(!ov){
    const st=document.createElement("style");
    st.textContent=`#cg{position:fixed;inset:0;z-index:2147483000;background:#07060a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}#cg[hidden]{display:none}#cg,#cg *{cursor:default}#cg canvas{display:block;border-radius:8px;box-shadow:0 0 0 1px #ffffff14,0 24px 70px #000;cursor:crosshair}#cg .cg-x{position:absolute;top:14px;right:14px;font:600 13px system-ui,sans-serif;color:#fff;background:#ffffff14;border:1px solid #ffffff30;border-radius:999px;padding:8px 14px;cursor:pointer}#cg .cg-x:hover{background:#f4a6c033}html.cg-on body>*:not(#cg){visibility:hidden}#cg p{margin:0;font:500 12.5px system-ui,sans-serif;color:#ffffff99;text-align:center;padding:0 16px}`;
    document.head.appendChild(st);
    ov=document.createElement("div");ov.id="cg";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Jogo secreto Dr. Fúria");
    ov.innerHTML=`<canvas></canvas><button class="cg-x" type="button">✕ Sair (Esc)</button><p>W A S D: andar · Mouse ou ← →: virar · Clique ou Ctrl: atirar · E ou Espaço: abrir porta · Shift: correr · 1 a 6 ou rodinha: armas · Tab: mapa · M: som</p>`;
    document.body.appendChild(ov);
    cv=ov.querySelector("canvas");g=cv.getContext("2d");
    lc=document.createElement("canvas");lc.width=RW;lc.height=RH;lg=lc.getContext("2d");
    img=lg.createImageData(RW,RH);buf=new Uint32Array(img.data.buffer);zb=new Float32Array(RW);
    gerarTexturas();gerarSprites();
    ov.querySelector(".cg-x").onclick=fechar;
    cv.addEventListener("mousedown",e=>{
      e.preventDefault();
      if(est==="titulo"){comecar();return}
      if(est==="pausa"){est="jogo";travar();return}
      if((est==="morto"&&mortoT>40)||est==="fim"){comecar();return}
      if(est==="jogo"){if(!travado)travar();if(e.button===0)mouseDown=true}
    });
    ov.addEventListener("wheel",e=>{e.preventDefault();e.stopPropagation();if(est!=="jogo"||P.troca)return;
      const d=e.deltaY>0?1:-1;let n=P.arma;for(let i=0;i<6;i++){n=(n+d+5)%6+1;if(P.tem[n]){if(n!==P.arma){P.prox=n;P.troca=24}break}}},{passive:false});
    ov.addEventListener("contextmenu",e=>e.preventDefault());
    addEventListener("resize",ajustar);
  }
  on=true;ov.hidden=false;document.documentElement.style.overflow="hidden";document.documentElement.classList.add("cg-on");
  novoJogo();est="titulo";frame=0;last=0;acc=0;ajustar();
  cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
}
function fechar(){
  on=false;cancelAnimationFrame(raf);if(ov)ov.hidden=true;
  if(document.pointerLockElement)try{document.exitPointerLock()}catch(e){}
  document.documentElement.style.overflow="";document.documentElement.classList.remove("cg-on");for(const k in K)K[k]=0;mouseDown=false;
}
function ajustar(){
  if(!cv)return;
  escala=Math.min(innerWidth*.97/LW,(innerHeight-64)/LH);
  const dpr=Math.min(2,window.devicePixelRatio||1);
  cv.style.width=Math.round(LW*escala)+"px";cv.style.height=Math.round(LH*escala)+"px";
  cv.width=Math.round(LW*escala*dpr);cv.height=Math.round(LH*escala*dpr);
  g.setTransform(cv.width/LW,0,0,cv.height/LH,0,0);
}
function loop(t){
  if(!on)return;
  raf=requestAnimationFrame(loop);
  if(!last)last=t;acc+=Math.min(100,t-last);last=t;
  let n=0;while(acc>=1000/60&&n<6){passo();acc-=1000/60;n++}
  desenhar();
}
function comecar(){novoJogo();est="jogo";travar()}
function passo(){
  frame++;
  if(est==="titulo"){P.a+=.004;if(KP.st)comecar()}
  else if(est==="jogo")atualizar();
  else if(est==="pausa"){if(KP.st){est="jogo";travar()}}
  else if(est==="morto"){mortoT++;partUp();if(KP.st&&mortoT>40)comecar()}
  else if(est==="fim"){if(KP.st)comecar()}
  for(const k in KP)KP[k]=0;
}

/* ---------- texturas e figuras (desenhadas por código) ---------- */
function cvs(w,h,fn){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");fn(x,w,h);return c}
function u32(c){const d=c.getContext("2d").getImageData(0,0,c.width,c.height);return{w:c.width,h:c.height,px:new Uint32Array(d.data.buffer)}}
let seed=1;const sr=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
function ruidoTex(x,w,h,amt){const d=x.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const n=(sr()-.5)*amt;d.data[i]+=n;d.data[i+1]+=n;d.data[i+2]+=n}x.putImageData(d,0,0)}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function gerarTexturas(){
  seed=7;
  const az=cvs(64,64,x=>{
    x.fillStyle="#cfd5dc";x.fillRect(0,0,64,64);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){x.fillStyle=`hsl(205,12%,${80+sr()*8}%)`;x.fillRect(i*16+1,j*16+1,15,15)}
    x.fillStyle="#8c959f";for(let i=0;i<64;i+=16)x.fillRect(i,0,1,48);for(let j=0;j<=48;j+=16)x.fillRect(0,j,64,1);
    x.fillStyle="#3e6f68";x.fillRect(0,48,64,16);x.fillStyle="#f472a6";x.fillRect(0,46,64,2);x.fillStyle="#2f5650";x.fillRect(0,62,64,2);
    for(let k=0;k<5;k++){x.fillStyle="rgba(70,60,40,.15)";x.beginPath();x.arc(sr()*64,sr()*48,2+sr()*5,0,7);x.fill()}
    ruidoTex(x,64,64,14)});
  const pr=cvs(64,64,x=>{
    x.fillStyle="#3b2c22";x.fillRect(0,0,64,64);
    for(const sy of[19,40,61]){
      let bx=3;
      while(bx<58){const w=5+sr()*8|0,h=8+sr()*9|0;
        if(sr()<.5){x.fillStyle="#eef0f2";x.fillRect(bx,sy-h,w,h);x.fillStyle=["#f472a6","#4aa3df","#58c27a","#f2b134"][sr()*4|0];x.fillRect(bx,sy-h+2,w,2)}
        else{x.fillStyle=["#8a4b1c","#3f6f9e","#6a2f4f"][sr()*3|0];x.fillRect(bx+1,sy-h+2,w-2,h-2);x.fillStyle="#ddd";x.fillRect(bx+1,sy-h,w-2,2)}
        bx+=w+1}
      x.fillStyle="#6b5340";x.fillRect(0,sy,64,3);x.fillStyle="#2a1f18";x.fillRect(0,sy+3,64,1)}
    x.fillStyle="#2a1f18";x.fillRect(0,0,2,64);x.fillRect(62,0,2,64);ruidoTex(x,64,64,10)});
  const tx=cvs(64,64,x=>{
    x.fillStyle="#262a25";x.fillRect(0,0,64,64);
    for(const bx of[2,33]){const gr=x.createLinearGradient(bx,0,bx+29,0);gr.addColorStop(0,"#2d6b2a");gr.addColorStop(.45,"#59b04f");gr.addColorStop(1,"#1f4a1d");x.fillStyle=gr;x.fillRect(bx,14,29,48);
      x.fillStyle="#1a3a18";x.fillRect(bx,24,29,2);x.fillRect(bx,50,29,2);
      x.fillStyle="#f4d35e";x.beginPath();x.moveTo(bx+14.5,30);x.lineTo(bx+22,44);x.lineTo(bx+7,44);x.closePath();x.fill();
      x.fillStyle="#111";x.fillRect(bx+13.5,34,2,6);x.fillRect(bx+13.5,41,2,2)}
    x.fillStyle="#7cf08f";for(let i=0;i<6;i++)x.fillRect(sr()*64|0,0,2,4+sr()*12|0);
    ruidoTex(x,64,64,12)});
  const porta=rosa=>cvs(64,64,x=>{
    x.fillStyle="#6c7484";x.fillRect(0,0,64,64);x.fillStyle="#7d8697";x.fillRect(4,4,56,56);x.fillStyle="#596171";x.fillRect(31,4,2,56);
    x.fillStyle="#1d2633";x.fillRect(12,10,14,12);x.fillRect(38,10,14,12);x.fillStyle="rgba(140,200,255,.35)";x.fillRect(13,11,5,10);x.fillRect(39,11,5,10);
    x.fillStyle=rosa?"#f472a6":"#c9ced8";x.fillRect(4,30,56,rosa?8:4);
    if(rosa){x.fillStyle="#fff";x.fillRect(25,43,14,9);x.fillStyle="#f472a6";x.fillRect(27,45,6,2);x.fillStyle="#f4d35e";x.fillRect(34,46,3,3)}
    else{x.fillStyle="#2c323d";x.font="bold 9px monospace";x.textAlign="center";x.fillText("UTI",32,51)}
    ruidoTex(x,64,64,10)});
  const sd=cvs(64,64,x=>{
    x.fillStyle="#4a505c";x.fillRect(0,0,64,64);x.fillStyle="#0e3b1f";x.fillRect(6,8,52,16);
    x.fillStyle="#6ee7a0";x.font="bold 11px monospace";x.textAlign="center";x.fillText("SAÍDA",32,20);
    x.fillStyle="#2b3038";x.fillRect(22,32,20,26);x.fillStyle="#e5484d";x.beginPath();x.arc(32,45,6,0,7);x.fill();
    x.fillStyle="#ff9a9d";x.beginPath();x.arc(30,43,2,0,7);x.fill();ruidoTex(x,64,64,8)});
  TEX=[null,u32(az).px,u32(pr).px,u32(tx).px,u32(porta(0)).px,u32(porta(1)).px,u32(sd).px];
  PISO=u32(cvs(64,64,x=>{x.fillStyle="#3a3e47";x.fillRect(0,0,64,64);x.fillStyle="#454a55";x.fillRect(0,0,32,32);x.fillRect(32,32,32,32);x.fillStyle="#23262d";x.fillRect(0,0,64,1);x.fillRect(0,32,64,1);x.fillRect(0,0,1,64);x.fillRect(32,0,1,64);ruidoTex(x,64,64,10)})).px;
  TETO=u32(cvs(64,64,x=>{x.fillStyle="#2b2e36";x.fillRect(0,0,64,64);x.fillStyle="#1d1f25";x.fillRect(0,0,64,2);x.fillRect(0,0,2,64);x.fillStyle="#dfe8ff";x.fillRect(18,22,28,20);x.fillStyle="#b9c6e6";x.fillRect(18,31,28,2);ruidoTex(x,64,64,8)})).px;
}
function desAtomo(x,t,fr){
  const[c1,c2,sim]=ATC[t];
  if(fr[0]==="m"){
    const k=+fr[1];
    x.fillStyle=c2;x.globalAlpha=.85;x.beginPath();x.ellipse(32,60,8+k*6,2.5+k,0,0,7);x.fill();
    x.globalAlpha=1-k*.25;
    for(let i=0;i<10;i++){const a=i*.63+k*.4,d=5+k*7;x.fillStyle=i%2?c1:c2;x.beginPath();x.arc(32+Math.cos(a)*d,44+Math.sin(a)*d*.5+k*4,Math.max(1,6-k*1.5),0,7);x.fill()}
    x.globalAlpha=1;return;
  }
  const cx=32,cy=t==="c"?30:t==="p"?35:34,r=t==="p"?21:t==="u"?25:t==="n"?18:19;
  const ph=fr==="b"?1.3:fr==="atk"?2.4:0;
  if(t==="n"||t==="p"){x.fillStyle="#1c1c24";const o=fr==="b"?3:0;x.fillRect(cx-12,cy+r-3+o,9,7-o);x.fillRect(cx+3,cy+r-3+(3-o),9,7-(3-o))}
  if(t==="u"){const gg=x.createRadialGradient(cx,cy,r*.6,cx,cy,r+7);gg.addColorStop(0,"rgba(120,255,160,.55)");gg.addColorStop(1,"rgba(120,255,160,0)");x.fillStyle=gg;x.fillRect(0,0,64,64)}
  x.strokeStyle=t==="u"?"rgba(170,255,200,.8)":"rgba(255,255,255,.6)";x.lineWidth=2;
  const rots=[-.7+ph*.1,.7+ph*.1];
  for(const ro of rots){x.beginPath();x.ellipse(cx,cy,r+8,r*.38,ro,0,7);x.stroke()}
  const gr=x.createRadialGradient(cx-r*.4,cy-r*.45,r*.1,cx,cy,r*1.05);gr.addColorStop(0,"#fff");gr.addColorStop(.3,c1);gr.addColorStop(1,c2);
  x.fillStyle=gr;x.beginPath();
  if(t==="c"){for(const[ox,oy,q]of[[-10,3,12],[10,3,12],[0,-6,15],[-5,9,11],[6,9,11]]){x.moveTo(cx+ox+q,cy+oy);x.arc(cx+ox,cy+oy,q,0,7)}}
  else if(t==="h"){x.moveTo(cx,cy-r-9);x.quadraticCurveTo(cx+r,cy-r*.3,cx+r,cy+r*.15);x.arc(cx,cy+r*.15,r,0,Math.PI);x.quadraticCurveTo(cx-r,cy-r*.3,cx,cy-r-9)}
  else x.arc(cx,cy,r,0,7);
  x.fill();
  if(t==="p"){x.fillStyle="rgba(40,45,58,.55)";x.fillRect(cx-r+2,cy+r*.62,r*2-4,4);x.fillStyle="#d4d8e0";for(const k of[-13,-4,5,13])x.fillRect(cx+k-1,cy+r*.62+1,2,2)}
  if(fr==="dor"){x.globalCompositeOperation="source-atop";x.fillStyle="rgba(255,255,255,.55)";x.fillRect(0,0,64,64);x.globalCompositeOperation="source-over"}
  const ey=cy+r*.05,sep=r*.36;
  for(const s of[-1,1]){
    x.fillStyle="#fff";x.beginPath();x.ellipse(cx+s*sep,ey,r*.19,fr==="dor"?r*.2:r*.13,0,0,7);x.fill();
    x.fillStyle=fr==="atk"||t==="u"?"#e00":"#111";x.beginPath();x.arc(cx+s*sep-s,ey+1,Math.max(1.5,r*.08),0,7);x.fill();
  }
  x.strokeStyle="#1a1418";x.lineWidth=Math.max(3,r*.15);x.lineCap="round";
  for(const s of[-1,1]){x.beginPath();
    if(fr==="dor"){x.moveTo(cx+s*(sep+r*.22),ey-r*.25);x.lineTo(cx+s*sep*.3,ey-r*.38)}
    else{x.moveTo(cx+s*(sep+r*.24),ey-r*.36);x.lineTo(cx+s*sep*.25,ey-r*.14)}
    x.stroke()}
  const my=cy+r*.48;
  if(fr==="atk"||fr==="dor"){x.fillStyle="#3a0c12";x.beginPath();x.ellipse(cx,my,r*.3,r*.2,0,0,7);x.fill();x.fillStyle="#fff";x.fillRect(cx-r*.22,my-r*.17,r*.44,r*.07)}
  else{x.fillStyle="#fff";x.fillRect(cx-r*.3,my-r*.08,r*.6,r*.16);x.strokeStyle="#1a1418";x.lineWidth=1.3;x.strokeRect(cx-r*.3,my-r*.08,r*.6,r*.16);
    x.beginPath();for(let i=1;i<4;i++){x.moveTo(cx-r*.3+i*r*.15,my-r*.08);x.lineTo(cx-r*.3+i*r*.15,my+r*.08)}x.stroke()}
  x.font=`900 ${t==="u"?13:10}px system-ui,sans-serif`;x.textAlign="center";x.lineWidth=3;x.strokeStyle="rgba(0,0,0,.65)";
  x.strokeText(sim,cx,cy-r*.42);x.fillStyle="#fff";x.fillText(sim,cx,cy-r*.42);
  x.fillStyle=t==="u"?"#eafff1":"#fff";
  rots.forEach((ro,i)=>{const a=ph*1.7+i*3.1+1,A=r+8,B=r*.38;x.beginPath();x.arc(cx+A*Math.cos(a)*Math.cos(ro)-B*Math.sin(a)*Math.sin(ro),cy+A*Math.cos(a)*Math.sin(ro)+B*Math.sin(a)*Math.cos(ro),2.6,0,7);x.fill()});
}
function desItem(x,t){
  switch(t){
    case"m":x.fillStyle="#f2f4f7";x.fillRect(4,12,24,18);x.fillStyle="#cfd4db";x.fillRect(4,27,24,3);x.fillStyle="#2fae5b";x.fillRect(13,15,6,12);x.fillRect(10,18,12,6);x.fillStyle="#9aa1ab";x.fillRect(12,8,8,4);x.fillStyle="#f2f4f7";x.fillRect(14,10,4,2);break;
    case"b":x.fillStyle="#efe3c8";x.beginPath();x.ellipse(16,23,10,8,0,0,7);x.fill();x.fillStyle="#d1bf98";x.beginPath();x.ellipse(16,23,4,3,0,0,7);x.fill();x.fillStyle="#f472a6";x.fillRect(5,21,4,3);break;
    case"a":x.fillStyle="#2f6fb0";x.fillRect(4,17,24,13);x.fillStyle="#fff";x.fillRect(4,22,24,2);for(let i=0;i<5;i++){x.fillStyle="rgba(225,242,255,.95)";x.fillRect(6+i*5,7,3,11);x.fillStyle="#f472a6";x.fillRect(6+i*5,13,3,5)}break;
    case"s":x.fillStyle="#c9ced8";x.fillRect(5,13,22,16);x.fillStyle="#9aa1ab";x.fillRect(5,27,22,2);for(let i=0;i<3;i++)for(let j=0;j<2;j++){x.fillStyle="#f472a6";x.beginPath();x.ellipse(10+i*6,18+j*6,2.4,2,0,0,7);x.fill()}break;
    case"e":x.fillStyle="#1d1f24";x.fillRect(9,10,14,20);x.fillStyle="#f4d35e";x.fillRect(9,10,14,6);x.fillStyle="#9aa1ab";x.fillRect(13,7,6,3);x.fillStyle="#7fe3ff";x.beginPath();x.moveTo(17,17);x.lineTo(12,24);x.lineTo(16,24);x.lineTo(14,29);x.lineTo(20,21);x.lineTo(16,21);x.closePath();x.fill();break;
    case"r":x.fillStyle="#eef0f3";x.beginPath();x.moveTo(8,8);x.lineTo(24,8);x.lineTo(28,30);x.lineTo(4,30);x.closePath();x.fill();x.fillStyle="#3f6f9e";x.fillRect(10,13,12,12);x.fillStyle="#7fb2e0";x.fillRect(12,15,8,3);x.fillStyle="#cfd4db";x.fillRect(15,8,2,22);break;
    case"k":x.fillStyle="#f472a6";rr(x,6,13,20,14,2);x.fill();x.fillStyle="#fff";x.fillRect(9,16,8,2);x.fillRect(9,20,5,2);x.fillStyle="#f4d35e";x.fillRect(19,17,4,4);break;
    case"3":for(const s of[0,1]){x.fillStyle="#c9771f";x.fillRect(7+s*10,10,8,18);x.fillStyle="#fff";x.fillRect(7+s*10,7,8,4)}x.fillStyle="#333";x.fillRect(6,26,20,4);break;
    case"4":for(let i=0;i<4;i++){x.fillStyle="#f472a6";x.fillRect(6+i*5,8,4,9);x.fillStyle="#fff";x.fillRect(6+i*5,17,4,8)}x.fillStyle="#4a5066";x.fillRect(5,24,22,6);break;
    case"5":x.fillStyle="#c9ced8";x.beginPath();x.ellipse(10,14,6,4,0,0,7);x.ellipse(22,14,6,4,0,0,7);x.fill();x.fillStyle="#333";x.fillRect(8,16,4,12);x.fillRect(20,16,4,12);x.strokeStyle="#7fe3ff";x.beginPath();x.moveTo(12,12);x.lineTo(16,9);x.lineTo(18,13);x.lineTo(21,10);x.stroke();break;
    case"6":x.fillStyle="#6ee7a0";rr(x,9,4,14,14,4);x.fill();x.fillStyle="#333";x.fillRect(15,17,2,5);x.fillStyle="#4a5066";x.fillRect(6,21,20,9);break;
  }
}
function desProj(x,t){
  const C={hg:["#fff","#aab3c2"],pb:["#9aa3b3","#3c4352"],cl:["#e8ffd0","#5fbf3a"],u:["#f0fff5","#1fd16a"],plasma:["#ffffff","#38c8ff"],mega:["#f4fff8","#22e07a"]}[t];
  const gr=x.createRadialGradient(8,8,1,8,8,8);gr.addColorStop(0,C[0]);gr.addColorStop(.5,C[1]);gr.addColorStop(1,"rgba(0,0,0,0)");
  x.fillStyle=gr;x.fillRect(0,0,16,16);
}
function gerarSprites(){
  for(const t of"nhpcu")for(const fr of["a","b","atk","dor","m1","m2","m3"])SPR[t+fr]=u32(cvs(64,64,x=>desAtomo(x,t,fr)));
  for(const t of"mbaserk3456")SPR["i"+t]=u32(cvs(32,32,x=>desItem(x,t)));
  for(const t of["hg","pb","cl","u","plasma","mega"])SPR["p"+t]=u32(cvs(16,16,x=>desProj(x,t)));
}

/* ---------- partida ---------- */
function novoJogo(){
  MH=MAPA.length;MW=MAPA[0].length;M=new Uint8Array(MW*MH);portas={};ini=[];itens=[];proj=[];part=[];
  let sx=3.5,sy=2.5;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){
    const ch=MAPA[y][x],i=y*MW+x;
    if(PAREDES[ch]){M[i]=PAREDES[ch];if(ch==="D"||ch==="K")portas[i]={x,y,o:0,st:0,t:0,k:ch==="K"}}
    else if(ch==="P"){sx=x+.5;sy=y+.5}
    else if(INI[ch])ini.push({t:ch,x:x+.5,y:y+.5,hp:INI[ch].hp,est:"parado",fr:"a",cd:60,vt:0,anim:0,desv:0,mt:0,t2:0,ve:false});
    else if(ch!==".")itens.push({t:ch,x:x+.5,y:y+.5});
  }
  portaList=Object.values(portas);
  P={x:sx,y:sy,a:0,hp:100,ar:0,arma:2,prox:2,tem:{1:1,2:1},mun:{amp:50,cmp:0,bat:0},chave:0,cd:0,troca:0,fogoT:0,fogoLongo:0,bob:0,dorT:0,grinT:0,flashP:0,luz:0,morto:false};
  totIni=ini.length;totIt=itens.length;mortes=0;pegos=0;tempo=0;mortoT=0;
  msg("Plantão começou. Descontamine o hospital!");
}
function msg(t){msgTxt=t;msgT=200}
function passavel(cx,cy){
  if(cx<0||cy<0||cx>=MW||cy>=MH)return false;
  const i=cy*MW+cx,c=M[i];if(!c)return true;
  if(c===PORTA||c===PORTAK)return portas[i].o>.85;
  return false;
}
function livre(x,y,r){return passavel((x-r)|0,(y-r)|0)&&passavel((x+r)|0,(y-r)|0)&&passavel((x-r)|0,(y+r)|0)&&passavel((x+r)|0,(y+r)|0)}
function mover(o,dx,dy,r){let ok=false;if(livre(o.x+dx,o.y,r)){o.x+=dx;ok=true}if(livre(o.x,o.y+dy,r)){o.y+=dy;ok=true}return ok}
function abrirPorta(d){if(d.st===0||d.st===3){d.st=1;som("porta")}}
function ocupada(d){
  if(Math.abs(P.x-d.x-.5)<.8&&Math.abs(P.y-d.y-.5)<.8)return true;
  return ini.some(e=>!e.morto&&Math.abs(e.x-d.x-.5)<.9&&Math.abs(e.y-d.y-.5)<.9);
}
function visao(x0,y0,x1,y1){const dx=x1-x0,dy=y1-y0,n=Math.ceil(Math.hypot(dx,dy)/.25);for(let i=1;i<n;i++)if(!passavel((x0+dx*i/n)|0,(y0+dy*i/n)|0))return false;return true}
function distParede(x,y,dx,dy){
  let mx=x|0,my=y|0;const ddx=Math.abs(1/dx),ddy=Math.abs(1/dy);
  let sx,sy,stx,sty,side=0;
  if(dx<0){stx=-1;sx=(x-mx)*ddx}else{stx=1;sx=(mx+1-x)*ddx}
  if(dy<0){sty=-1;sy=(y-my)*ddy}else{sty=1;sy=(my+1-y)*ddy}
  for(let i=0;i<80;i++){
    if(sx<sy){sx+=ddx;mx+=stx;side=0}else{sy+=ddy;my+=sty;side=1}
    if(!passavel(mx,my))return side?sy-ddy:sx-ddx;
  }
  return 40;
}
const corCache={};
function hexU32(h){if(corCache[h])return corCache[h];const n=parseInt(h.slice(1),16);return corCache[h]=(0xff000000|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0}
function particulas(x,y,z,cor,n,f){
  const c=hexU32(cor);
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.5+Math.random())*(f||1)/60;part.push({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(Math.random()*.06+.01)*(f||1),t:30+Math.random()*25|0,c})}
}
function partUp(){for(const p of part){p.x+=p.vx;p.y+=p.vy;p.z+=p.vz;p.vz-=.004;if(p.z<0){p.z=0;p.vz=0;p.vx*=.6;p.vy*=.6}p.t--}part=part.filter(p=>p.t>0)}

function atualizar(){
  tempo++;barulho=0;
  if(msgT>0)msgT--;
  P.a+=((K.dir?1:0)-(K.esq?1:0))*2.6/60+mouseDX*.0022;mouseDX=0;
  const vel=(K.correr?5.2:3.3)/60,fw=(K.frente?1:0)-(K.tras?1:0),st=(K.sdir?1:0)-(K.sesq?1:0);
  const ca=Math.cos(P.a),sa=Math.sin(P.a);
  let mx=ca*fw-sa*st,my=sa*fw+ca*st;const n=Math.hypot(mx,my);
  if(n>0){mx/=n;my/=n;mover(P,mx*vel,my*vel,.22);P.bob+=K.correr?.24:.17}
  if(KP.usar){
    let feito=false;
    for(const d of[.6,1,1.4]){
      const cx=(P.x+ca*d)|0,cy=(P.y+sa*d)|0,c=M[cy*MW+cx];
      if(!c)continue;
      if(c===PORTA)abrirPorta(portas[cy*MW+cx]);
      else if(c===PORTAK){if(P.chave)abrirPorta(portas[cy*MW+cx]);else{msg("Esta porta precisa do cartão de acesso rosa.");som("nao")}}
      else if(c===SAIDA)vitoria();
      feito=true;break;
    }
    if(!feito)som("nao");
  }
  for(const d of portaList){
    if(d.st===1){d.o=Math.min(1,d.o+1.6/60);if(d.o>=1){d.st=2;d.t=240}}
    else if(d.st===2){if(--d.t<=0){if(ocupada(d))d.t=60;else{d.st=3;som("porta")}}}
    else if(d.st===3){if(ocupada(d))d.st=1;else{d.o=Math.max(0,d.o-1.6/60);if(d.o<=0)d.st=0}}
  }
  if(KP.n&&P.tem[KP.n]&&KP.n!==P.arma&&!P.troca){P.prox=KP.n;P.troca=24}
  if(P.troca>0){P.troca--;if(P.troca===12)P.arma=P.prox}
  if(P.cd>0)P.cd--;
  if(P.fogoT>0)P.fogoT--;
  const fogo=K.fogo||mouseDown;
  if(fogo&&P.cd<=0&&!P.troca)atirar();
  P.fogoLongo=fogo?P.fogoLongo+1:0;
  if(P.dorT>0)P.dorT--;if(P.grinT>0)P.grinT--;if(P.flashP>0)P.flashP--;if(P.luz>0)P.luz--;
  for(const it of itens)if(!it.pego&&Math.hypot(it.x-P.x,it.y-P.y)<.55)pegar(it);
  inimigos();projeteis();partUp();
}
function atirar(){
  const A=ARMAS[P.arma];
  if(A.mun&&P.mun[A.mun]<A.gasto){trocarMelhor();return}
  if(A.mun)P.mun[A.mun]-=A.gasto;
  P.cd=A.cd;P.fogoT=8;barulho=1;
  const ca=Math.cos(P.a),sa=Math.sin(P.a);
  if(A.tipo==="melee"){som("bist");const e=hitscan(P.a,1.25);if(e)dano(e,rnd(A.dano))}
  else if(A.tipo==="hit"){som(A.som);P.luz=4;for(let i=0;i<A.bal;i++){const e=hitscan(P.a+(Math.random()-.5)*2*A.esp,60);if(e)dano(e,rnd(A.dano))}}
  else{som(A.som);P.luz=4;proj.push({x:P.x+ca*.4,y:P.y+sa*.4,vx:ca*PROJ[A.proj].v,vy:sa*PROJ[A.proj].v,dono:"p",tipo:A.proj,d:A.dano})}
  for(const e of ini)if(!e.morto&&e.est==="parado"&&Math.hypot(e.x-P.x,e.y-P.y)<12)acordar(e);
}
function trocarMelhor(){
  for(const n of[4,3,2,5,6,1]){const A=ARMAS[n];if(P.tem[n]&&(!A.mun||P.mun[A.mun]>=A.gasto)){if(n!==P.arma){P.prox=n;P.troca=24;msg("Sem munição! Trocando de arma.")}return}}
}
function hitscan(ang,alc){
  const dx=Math.cos(ang),dy=Math.sin(ang),wd=Math.min(alc,distParede(P.x,P.y,dx,dy));
  let best=null,bd=wd;
  for(const e of ini){
    if(e.morto)continue;
    const rx=e.x-P.x,ry=e.y-P.y,al=rx*dx+ry*dy;
    if(al<=0||al>=bd)continue;
    if(Math.abs(rx*dy-ry*dx)<INI[e.t].raio*1.25){best=e;bd=al}
  }
  if(!best&&alc>2)particulas(P.x+dx*(wd-.06),P.y+dy*(wd-.06),.5,"#d7dde6",4,.6);
  return best;
}
function acordar(e){if(e.est==="parado"){e.est="caca";if(e.t==="u"){som("chefe");msg("O URÂNIO ACORDOU! Destrua o núcleo radioativo!")}}}
function dano(e,v){
  if(e.morto)return;
  e.hp-=v;particulas(e.x,e.y,.5,ATC[e.t][1],6,1);
  if(e.hp<=0){
    e.morto=1;e.mt=0;e.fr="m1";mortes++;som("morteI");particulas(e.x,e.y,.5,ATC[e.t][0],14,1.6);
    if(e.t==="u")msg("O Urânio decaiu! Vá até a SAÍDA no fim da sala.");
    return;
  }
  acordar(e);
  if(Math.random()<INI[e.t].dor){e.est="dor";e.t2=10;som("dorI")}
}
function ferir(v){
  if(P.morto)return;
  if(P.ar>0){const ab=Math.min(P.ar,Math.floor(v/3));P.ar-=ab;v-=ab}
  P.hp-=v;P.dorT=24;som("dorP");
  if(P.hp<=0){P.hp=0;P.morto=true;est="morto";mortoT=0;mouseDown=false;som("morteI");if(document.pointerLockElement)try{document.exitPointerLock()}catch(e){}}
}
function inimigos(){
  for(const e of ini){
    if(e.morto){if(e.mt<24){e.mt++;e.fr=e.mt<8?"m1":e.mt<16?"m2":"m3"}continue}
    const D=INI[e.t],dx=P.x-e.x,dy=P.y-e.y,dist=Math.hypot(dx,dy);
    if(--e.vt<=0){e.vt=6;e.ve=dist<D.alc+3&&visao(e.x,e.y,P.x,P.y)}
    if(e.est==="parado"){if(e.ve&&dist<14)acordar(e);e.fr="a";continue}
    if(e.est==="dor"){e.fr="dor";if(--e.t2<=0)e.est="caca";continue}
    if(e.est==="atk"){e.fr="atk";e.t2--;if(e.t2===8)atacar(e,dx,dy);if(e.t2<=0)e.est="caca";continue}
    e.cd--;
    if(e.t==="n"){if(dist<.85){explodeNa(e);continue}}
    else if(e.ve&&e.cd<=0&&dist<D.alc){e.est="atk";e.t2=18;e.cd=rnd(D.cd);continue}
    if((e.t==="n"||dist>2.2||!e.ve)&&dist>.6){
      const sp=D.vel/60;let ux=dx/dist,uy=dy/dist;
      if(e.desv>0){e.desv--;ux=e.dvx;uy=e.dvy}
      const ox=e.x,oy=e.y;
      const nx=(e.x+ux*.7)|0,ny=(e.y+uy*.7)|0,c=M[ny*MW+nx];
      if(c===PORTA)abrirPorta(portas[ny*MW+nx]);
      mover(e,ux*sp,uy*sp,D.raio*.75);
      if(Math.abs(e.x-ox)+Math.abs(e.y-oy)<sp*.3&&!e.desv){const s=Math.random()<.5?1:-1;e.dvx=-uy*s;e.dvy=ux*s;e.desv=30}
    }
    e.anim++;e.fr=(e.anim>>3)&1?"b":"a";
  }
}
function atacar(e,dx,dy){
  if(P.morto)return;
  const a=Math.atan2(dy,dx),T=PROJ[INI[e.t].proj];som("tiroI");
  const sai=ang=>proj.push({x:e.x+Math.cos(ang)*.4,y:e.y+Math.sin(ang)*.4,vx:Math.cos(ang)*T.v,vy:Math.sin(ang)*T.v,dono:"e",tipo:INI[e.t].proj,d:T.d});
  if(e.t==="u"){for(const k of[-.2,0,.2])sai(a+k);if(Math.random()<.3)for(let k=0;k<8;k++)sai(k*Math.PI/4)}
  else sai(a+(Math.random()-.5)*.08);
}
function explodeNa(e){
  e.morto=1;e.mt=24;e.fr="m3";mortes++;
  particulas(e.x,e.y,.4,"#ffc46b",24,2);particulas(e.x,e.y,.4,"#fff3b0",10,2.4);som("boom");
  if(Math.hypot(P.x-e.x,P.y-e.y)<1.4)ferir(rnd([16,26]));
}
function projeteis(){
  for(const p of proj){
    p.x+=p.vx/60;p.y+=p.vy/60;
    if(!passavel(p.x|0,p.y|0)){p.morto=1;if(p.tipo==="mega")megaBoom(p);else particulas(p.x-p.vx/60,p.y-p.vy/60,.5,p.dono==="e"?"#cfd3dd":"#7fe3ff",5,.8);continue}
    if(p.dono==="e"){if(!P.morto&&Math.hypot(P.x-p.x,P.y-p.y)<.35){p.morto=1;ferir(rnd(p.d))}}
    else for(const e of ini){
      if(e.morto||Math.hypot(e.x-p.x,e.y-p.y)>INI[e.t].raio+.2)continue;
      p.morto=1;if(p.tipo==="mega")megaBoom(p);else dano(e,rnd(p.d));break;
    }
  }
  proj=proj.filter(p=>!p.morto);
}
function megaBoom(p){
  som("boom");P.luz=12;particulas(p.x,p.y,.5,"#6ee7a0",40,3);particulas(p.x,p.y,.5,"#f4fff8",16,2);
  for(const e of ini){if(e.morto)continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<4&&visao(p.x,p.y,e.x,e.y))dano(e,rnd(p.d)*(1-d/5))}
}
function pegar(it){
  const t=it.t;let ok=true,m="";
  switch(t){
    case"m":if(P.hp>=100)ok=false;else{P.hp=Math.min(100,P.hp+25);m="Kit de primeiros socorros (+25 de saúde)"}break;
    case"b":if(P.hp>=100)ok=false;else{P.hp=Math.min(100,P.hp+10);m="Atadura (+10 de saúde)"}break;
    case"a":if(P.mun.amp>=MAXM.amp)ok=false;else{P.mun.amp=Math.min(MAXM.amp,P.mun.amp+20);m="Caixa de ampolas (+20)"}break;
    case"s":if(P.mun.cmp>=MAXM.cmp)ok=false;else{P.mun.cmp=Math.min(MAXM.cmp,P.mun.cmp+8);m="Cartela de comprimidos (+8)"}break;
    case"e":if(P.mun.bat>=MAXM.bat)ok=false;else{P.mun.bat=Math.min(MAXM.bat,P.mun.bat+40);m="Bateria de desfibrilador (+40)"}break;
    case"r":if(P.ar>=100)ok=false;else{P.ar=100;m="Jaleco blindado! Armadura 100%"}break;
    case"k":P.chave=1;m="Cartão de acesso rosa! Ele abre a porta rosa.";break;
    default:{const n=+t,A=ARMAS[n],nova=!P.tem[n];P.tem[n]=1;P.mun[A.mun]=Math.min(MAXM[A.mun],P.mun[A.mun]+{3:8,4:40,5:40,6:80}[n]);
      m=(nova?"Nova arma: ":"Munição: ")+A.nome+"!";if(nova){P.prox=n;P.troca=24;P.grinT=100}}
  }
  if(!ok)return;
  it.pego=1;pegos++;msg(m);P.flashP=12;som(+t?"arma":"pega");
}
function vitoria(){
  est="fim";mouseDown=false;
  const pts=mortes*100+pegos*50+Math.max(0,6000-Math.floor(tempo/60)*10);
  P.pts=pts;if(pts>recorde){recorde=pts;try{localStorage.setItem("estudos-yaya-furia",recorde)}catch(e){}}
  if(document.pointerLockElement)try{document.exitPointerLock()}catch(e){}
}

/* ---------- desenho 3D ---------- */
const luz=d=>Math.max(.16,Math.min(1,1.25-d*.085));
function render3D(){
  const dirX=Math.cos(P.a),dirY=Math.sin(P.a),plX=-dirY*.66,plY=dirX*.66,half=RH>>1;
  const rx0=dirX-plX,ry0=dirY-plY,rx1=dirX+plX,ry1=dirY+plY,boost=P.luz>0?1.3:1;
  for(let y=half+1;y<RH;y++){
    const rowD=half/(y-half),stX=rowD*(rx1-rx0)/RW,stY=rowD*(ry1-ry0)/RW;
    let fx=P.x+rowD*rx0,fy=P.y+rowD*ry0;
    const f=Math.min(1,luz(rowD)*boost),yo=y*RW,yc=(RH-1-y)*RW;
    for(let x=0;x<RW;x++){
      const t=(((fy*64)|0)&63)*64+(((fx*64)|0)&63);
      let c=PISO[t];buf[yo+x]=0xff000000|((((c>>16)&255)*f|0)<<16)|((((c>>8)&255)*f|0)<<8)|((c&255)*f|0);
      c=TETO[t];buf[yc+x]=0xff000000|((((c>>16)&255)*f|0)<<16)|((((c>>8)&255)*f|0)<<8)|((c&255)*f|0);
      fx+=stX;fy+=stY;
    }
  }
  for(let x=0;x<RW;x++)buf[half*RW+x]=0xff20181a;
  for(let x=0;x<RW;x++){
    const cam=2*x/RW-1,rdx=dirX+plX*cam,rdy=dirY+plY*cam;
    let mx=P.x|0,my=P.y|0;const ddx=Math.abs(1/rdx),ddy=Math.abs(1/rdy);
    let stx,sty,sdx,sdy,side=0,dist=30,wx=0,cel=1;
    if(rdx<0){stx=-1;sdx=(P.x-mx)*ddx}else{stx=1;sdx=(mx+1-P.x)*ddx}
    if(rdy<0){sty=-1;sdy=(P.y-my)*ddy}else{sty=1;sdy=(my+1-P.y)*ddy}
    for(let i=0;i<90;i++){
      if(sdx<sdy){sdx+=ddx;mx+=stx;side=0}else{sdy+=ddy;my+=sty;side=1}
      if(mx<0||my<0||mx>=MW||my>=MH)break;
      cel=M[my*MW+mx];if(!cel)continue;
      dist=side?sdy-ddy:sdx-ddx;
      wx=side?P.x+dist*rdx:P.y+dist*rdy;wx-=Math.floor(wx);
      if(cel===PORTA||cel===PORTAK){const o=portas[my*MW+mx].o;if(wx<o)continue;wx-=o}
      break;
    }
    if(dist<.05)dist=.05;
    zb[x]=dist;
    const h=RH/dist,y0=(RH-h)/2,tex=TEX[cel]||TEX[1];
    let tx=(wx*64)|0;if((side===0&&rdx<0)||(side===1&&rdy>0))tx=63-tx;tx&=63;
    const f=Math.min(1,luz(dist)*(side?.78:1)*boost),step=64/h,ya=Math.max(0,Math.ceil(y0)),yb=Math.min(RH,Math.ceil(y0+h));
    let tp=(ya-y0)*step;
    for(let y=ya;y<yb;y++){
      const c=tex[(((tp|0)&63)<<6)+tx];
      buf[y*RW+x]=0xff000000|((((c>>16)&255)*f|0)<<16)|((((c>>8)&255)*f|0)<<8)|((c&255)*f|0);
      tp+=step;
    }
  }
  const L=[];
  for(const e of ini)L.push({x:e.x,y:e.y,s:SPR[e.t+e.fr],esc:INI[e.t].esc,z:e.morto?0:(INI[e.t].z||0)});
  for(const it of itens)if(!it.pego)L.push({x:it.x,y:it.y,s:SPR["i"+it.t],esc:.36,z:0});
  for(const p of proj)L.push({x:p.x,y:p.y,s:SPR["p"+p.tipo],esc:p.tipo==="mega"?.5:.24,z:.38,cheio:1});
  for(const o of L)o.d=(o.x-P.x)**2+(o.y-P.y)**2;
  L.sort((a,b)=>b.d-a.d);
  const inv=1/(plX*dirY-dirX*plY);
  for(const o of L){
    const sx=o.x-P.x,sy=o.y-P.y,tx=inv*(dirY*sx-dirX*sy),ty=inv*(-plY*sx+plX*sy);
    if(ty<.15)continue;
    const scx=(RW/2)*(1+tx/ty),hw=RH/ty,hs=hw*o.esc,ws=hs*o.s.w/o.s.h;
    const bottom=RH/2+hw/2-o.z*hw,top=bottom-hs,x0=scx-ws/2;
    const xa=Math.max(0,Math.ceil(x0)),xb=Math.min(RW,Math.ceil(x0+ws)),ya=Math.max(0,Math.ceil(top)),yb=Math.min(RH,Math.ceil(bottom));
    const f=o.cheio?1:Math.min(1,luz(ty)*boost),W=o.s.w,Hh=o.s.h,px=o.s.px;
    for(let x=xa;x<xb;x++){
      if(ty>=zb[x])continue;
      const tcol=Math.min(W-1,((x-x0)*W/ws)|0);
      for(let y=ya;y<yb;y++){
        const c=px[Math.min(Hh-1,((y-top)*Hh/hs)|0)*W+tcol];
        if((c>>>24)<128)continue;
        buf[y*RW+x]=0xff000000|((((c>>16)&255)*f|0)<<16)|((((c>>8)&255)*f|0)<<8)|((c&255)*f|0);
      }
    }
  }
  for(const p of part){
    const sx=p.x-P.x,sy=p.y-P.y,tx=inv*(dirY*sx-dirX*sy),ty=inv*(-plY*sx+plX*sy);
    if(ty<.15)continue;
    const scx=(RW/2)*(1+tx/ty)|0,hw=RH/ty,yy=(RH/2+hw/2-p.z*hw)|0,s=Math.max(1,hw*.035|0);
    for(let x=scx;x<scx+s;x++){if(x<0||x>=RW||ty>=zb[x])continue;for(let y=yy-s;y<yy;y++)if(y>=0&&y<RH)buf[y*RW+x]=p.c}
  }
}

/* ---------- armas na mão (desenho vetorial) ---------- */
function luva(x,y,s,rot){
  g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);
  g.fillStyle="#eef0f3";g.fillRect(-26,10,52,80);g.fillStyle="#d3d7de";g.fillRect(-26,10,52,8);
  g.fillStyle="#86c3df";rr(g,-24,-26,48,40,14);g.fill();
  g.fillStyle="#6aa9c6";for(let i=0;i<3;i++)g.fillRect(-16+i*12,-24,2,12);
  g.fillStyle="rgba(255,255,255,.35)";g.fillRect(-18,-20,10,4);
  g.restore();
}
function clarao(x,y,r,cor){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,"#fff");gr.addColorStop(.35,cor);gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function desArma(){
  const A=P.arma,mov=K.frente||K.tras||K.sesq||K.sdir;
  let ox=0,oy=0;if(mov){ox=Math.sin(P.bob)*14;oy=Math.abs(Math.cos(P.bob))*10}
  if(P.troca>0)oy+=(P.troca>12?24-P.troca:P.troca)/12*260;
  const k=P.fogoT/8,f=P.fogoT>4;
  g.save();g.translate(400+ox,LV+oy+(A!==1?k*12:0));
  if(A===1){
    g.save();g.translate(150-k*120,-40-k*40);g.rotate(-.5-k*.7);
    g.fillStyle="#c9ced8";rr(g,-7,-150,14,110,5);g.fill();g.fillStyle="#9aa1ab";for(let i=0;i<6;i++)g.fillRect(-7,-130+i*14,14,2);
    g.fillStyle="#eef2f7";g.beginPath();g.moveTo(-6,-150);g.lineTo(8,-150);g.quadraticCurveTo(10,-205,-4,-232);g.quadraticCurveTo(-8,-190,-6,-150);g.fill();
    g.fillStyle="rgba(255,255,255,.9)";g.fillRect(-3,-200,2,40);
    g.restore();luva(150-k*120,-30-k*40,1.25,-.5-k*.7);
  }else if(A===2){
    g.fillStyle="rgba(225,238,248,.6)";rr(g,-30,-230,60,170,10);g.fill();g.strokeStyle="#9fb3c2";g.lineWidth=3;g.stroke();
    g.fillStyle="#f472a6";g.fillRect(-25,-215+k*30,50,140-k*30);
    g.fillStyle="#53606e";for(let i=0;i<8;i++)g.fillRect(-25,-210+i*18,i%2?8:14,2);
    g.fillStyle="#c9ced8";g.fillRect(-11,-250,22,20);g.fillStyle="#e6e9ef";g.fillRect(-2,-300,4,50);
    g.fillStyle="#b8c2cc";rr(g,-50,-72,100,12,5);g.fill();
    g.fillStyle="#d0d6dd";g.fillRect(-7,-62+k*20,14,44);g.fillStyle="#b8c2cc";rr(g,-24,-22+k*20,48,10,4);g.fill();
    luva(-70,-45,1.1,.2);luva(70,-20+k*14,1.1,-.25);
    if(f)clarao(0,-306,54,"rgba(244,114,166,.8)");
  }else if(A===3){
    for(const s of[-1,1]){
      const gr=g.createLinearGradient(s*36-26,0,s*36+26,0);gr.addColorStop(0,"#7a3e0c");gr.addColorStop(.45,"#e3923a");gr.addColorStop(1,"#6b330a");
      g.fillStyle=gr;rr(g,s*36-27,-250,54,200,12);g.fill();
      g.fillStyle="#f7f7f7";rr(g,s*36-30,-266,60,24,7);g.fill();g.fillStyle="#1b1b20";g.beginPath();g.ellipse(s*36,-262,13,6,0,0,7);g.fill();
      g.fillStyle="#fff";g.fillRect(s*36-27,-170,54,34);g.fillStyle="#2fae5b";g.fillRect(s*36-4,-166,8,26);g.fillRect(s*36-13,-157,26,8);
    }
    g.fillStyle="#3a3f4c";rr(g,-82,-78,164,46,10);g.fill();g.fillStyle="#4c5262";g.fillRect(-82,-72,164,6);
    luva(-92,-40,1.15,.25);luva(84,-25,1.15,-.3);
    if(f){clarao(-36,-270,62,"rgba(255,200,90,.85)");clarao(36,-270,62,"rgba(255,200,90,.85)")}
  }else if(A===4){
    const spin=frame*(P.fogoT>0||P.fogoLongo>0?.5:.03),cap=[];
    for(let i=0;i<6;i++){const an=spin+i*Math.PI/3;cap.push({x:Math.cos(an)*46,d:Math.sin(an)})}
    cap.sort((a,b)=>a.d-b.d);
    for(const c of cap){const w=24*(.75+.25*(c.d+1)/2),sh=.6+.4*(c.d+1)/2;
      g.fillStyle=`rgb(${244*sh|0},${114*sh|0},${166*sh|0})`;rr(g,c.x-w/2,-280,w,80,w/2);g.fill();g.fillRect(c.x-w/2,-240,w,40);
      g.fillStyle=`rgb(${245*sh|0},${245*sh|0},${248*sh|0})`;g.fillRect(c.x-w/2,-200,w,70)}
    g.strokeStyle="#2b2f3a";g.lineWidth=6;g.beginPath();g.ellipse(0,-262,64,14,0,0,7);g.stroke();
    g.fillStyle="#4a5066";rr(g,-90,-140,180,90,14);g.fill();g.fillStyle="#5d6580";g.fillRect(-90,-130,180,8);
    g.fillStyle="#f472a6";g.fillRect(-40,-108,80,6);
    luva(-100,-50,1.15,.3);luva(96,-40,1.15,-.3);
    if(f)clarao(Math.sin(frame)*20,-296,70,"rgba(255,220,120,.85)");
  }else if(A===5){
    for(const s of[-1,1]){
      g.fillStyle="#2b2f3a";rr(g,s*150-16,-170,32,130,10);g.fill();
      g.fillStyle="#cfd5de";g.beginPath();g.ellipse(s*150,-178,46,22,0,0,7);g.fill();g.fillStyle="#9aa3b3";g.beginPath();g.ellipse(s*150,-182,38,14,0,0,7);g.fill();
      g.fillStyle="#f472a6";g.fillRect(s*150-16,-120,32,6);
      luva(s*150,-50,1.15,s*-.2);
    }
    g.strokeStyle="#2b2f3a";g.lineWidth=5;g.beginPath();g.moveTo(-150,-40);g.bezierCurveTo(-60,20,60,20,150,-40);g.stroke();
    if(P.fogoT>0){
      g.strokeStyle="#bff4ff";g.lineWidth=3;g.shadowColor="#38c8ff";g.shadowBlur=14;
      for(let r=0;r<2;r++){g.beginPath();g.moveTo(-110,-182);for(let i=1;i<=8;i++)g.lineTo(-110+i*27.5,-182+(i<8?(Math.random()-.5)*40-Math.sin(i/8*Math.PI)*60:0));g.stroke()}
      g.shadowBlur=0;clarao(0,-250,60,"rgba(56,200,255,.8)");
    }
  }else if(A===6){
    const pul=Math.sin(frame*.1)*4;
    g.fillStyle="#4a5066";g.beginPath();g.moveTo(-130,0);g.lineTo(-80,-190);g.lineTo(80,-190);g.lineTo(130,0);g.fill();
    g.fillStyle="#2b2f3a";rr(g,-46,-240,92,60,12);g.fill();g.fillStyle="#111";g.beginPath();g.ellipse(0,-236,32,10,0,0,7);g.fill();
    g.fillStyle="#22e07a";g.globalAlpha=.25+Math.abs(pul)/20;g.beginPath();g.ellipse(0,-150,90,40,0,0,7);g.fill();g.globalAlpha=1;
    g.fillStyle="rgba(200,255,220,.75)";rr(g,-56,-170-pul,112,82,18);g.fill();
    g.fillStyle="#22e07a";rr(g,-50,-140-pul,100,48,14);g.fill();
    g.fillStyle="#0d3a22";g.font="900 18px system-ui";g.textAlign="center";g.fillText("MEGADOSE",0,-110-pul);
    luva(-120,-30,1.2,.35);luva(116,-26,1.2,-.35);
    if(f)clarao(0,-250,110,"rgba(34,224,122,.85)");
  }
  g.restore();
}

/* ---------- rosto do médico (painel) ---------- */
function rosto(x,y,tam,expr,ol,nivel){
  g.save();g.translate(x,y);g.scale(tam/64,tam/64);
  g.fillStyle="#2a2d36";g.fillRect(0,0,64,64);
  g.fillStyle="#eef0f3";g.beginPath();g.moveTo(2,64);g.lineTo(12,50);g.lineTo(52,50);g.lineTo(62,64);g.fill();
  g.fillStyle="#3f6f9e";g.beginPath();g.moveTo(24,50);g.lineTo(32,64);g.lineTo(40,50);g.fill();
  g.fillStyle="#c98b63";g.fillRect(25,43,14,9);
  g.strokeStyle="#3a3f4a";g.lineWidth=2.2;g.beginPath();g.moveTo(17,51);g.quadraticCurveTo(32,63,47,51);g.stroke();
  g.fillStyle="#c9ced8";g.beginPath();g.arc(45,58,3,0,7);g.fill();
  const pele=expr==="morto"?"#b9a596":"#dfa07a";
  g.fillStyle=pele;g.fillRect(13,24,4,9);g.fillRect(47,24,4,9);rr(g,16,9,32,39,10);g.fill();
  if(nivel>=4&&expr!=="morto"){g.fillStyle="rgba(200,40,40,.18)";rr(g,16,9,32,39,10);g.fill()}
  g.fillStyle="#2a1d16";g.beginPath();g.moveTo(16,22);g.quadraticCurveTo(15,5,32,5);g.quadraticCurveTo(49,5,48,22);g.lineTo(46,16);g.lineTo(18,16);g.closePath();g.fill();
  g.fillStyle="#4a4f5c";g.fillRect(16,14,32,3);
  g.fillStyle="#d7dde6";g.beginPath();g.arc(23,12,5.5,0,7);g.fill();g.fillStyle="#8a93a3";g.beginPath();g.arc(23,12,1.8,0,7);g.fill();g.fillStyle="#fff";g.fillRect(20,9,2,2);
  g.fillStyle="rgba(60,40,30,.32)";rr(g,18,34,28,14,6);g.fill();
  if(expr==="morto"){
    g.strokeStyle="#2a1d16";g.lineWidth=2;g.beginPath();for(const cx of[26,38]){g.moveTo(cx-3,24);g.lineTo(cx+3,30);g.moveTo(cx+3,24);g.lineTo(cx-3,30)}g.stroke();
  }else{
    for(const cx of[26,38]){g.fillStyle="#fff";g.beginPath();g.ellipse(cx,27,3.8,expr==="dor"?3.4:2.3,0,0,7);g.fill();g.fillStyle=expr==="grito"?"#b01818":"#1a1418";g.beginPath();g.arc(cx+ol*1.8,27.3,1.6,0,7);g.fill()}
  }
  g.strokeStyle="#2a1d16";g.lineWidth=3.2;g.lineCap="round";g.beginPath();
  if(expr==="dor"||expr==="morto"){g.moveTo(21,22);g.lineTo(29,19.5);g.moveTo(35,19.5);g.lineTo(43,22)}
  else{g.moveTo(20.5,20);g.lineTo(30,24.2);g.moveTo(43.5,20);g.lineTo(34,24.2)}
  g.stroke();
  if(expr!=="morto"){g.strokeStyle="rgba(90,50,30,.5)";g.lineWidth=1;g.beginPath();g.moveTo(31,21);g.lineTo(31,24);g.moveTo(33,21);g.lineTo(33,24);g.stroke()}
  g.fillStyle="#c98b63";g.beginPath();g.moveTo(32,28);g.lineTo(28.5,35);g.lineTo(35,35);g.fill();
  if(expr==="riso"){g.fillStyle="#3a0c12";g.beginPath();g.moveTo(23,37.5);g.quadraticCurveTo(32,47,41,37.5);g.closePath();g.fill();g.fillStyle="#fff";g.beginPath();g.moveTo(24,38);g.lineTo(40,38);g.lineTo(38,40.5);g.lineTo(26,40.5);g.closePath();g.fill()}
  else if(expr==="dor"){g.fillStyle="#3a0c12";g.beginPath();g.ellipse(32,41,3.6,4.6,0,0,7);g.fill()}
  else if(expr==="grito"){g.fillStyle="#3a0c12";rr(g,25,37,14,9,3);g.fill();g.fillStyle="#fff";g.fillRect(26,37,12,2);g.fillRect(26,44,12,1.6)}
  else if(expr==="morto"){g.strokeStyle="#5a2a22";g.lineWidth=1.6;g.beginPath();g.moveTo(27,41);g.lineTo(37,41);g.stroke();g.fillStyle="#d86a7a";g.fillRect(33,41,3,3)}
  else{g.fillStyle="#fff";g.fillRect(26,38.5,12,4.5);g.strokeStyle="#1a1418";g.lineWidth=1;g.strokeRect(26,38.5,12,4.5);g.beginPath();for(let i=1;i<4;i++){g.moveTo(26+i*3,38.5);g.lineTo(26+i*3,43)}g.moveTo(26,40.7);g.lineTo(38,40.7);g.stroke()}
  g.fillStyle="#9fd3e6";rr(g,21,45,22,7,3);g.fill();g.strokeStyle="#76b0c6";g.lineWidth=.8;g.beginPath();g.moveTo(22,47.3);g.lineTo(42,47.3);g.moveTo(22,49.6);g.lineTo(42,49.6);g.moveTo(21,46);g.lineTo(15,31);g.moveTo(43,46);g.lineTo(49,31);g.stroke();
  if(nivel>=1&&expr!=="morto"){g.fillStyle="#8fd3ff";g.beginPath();g.moveTo(46,17);g.quadraticCurveTo(49,22,46,23.5);g.quadraticCurveTo(43,22,46,17);g.fill()}
  if(nivel>=2){g.fillStyle="rgba(110,60,140,.55)";g.beginPath();g.ellipse(25,31.5,3.5,1.6,0,0,7);g.fill()}
  if(nivel>=3){g.save();g.translate(40,33);g.rotate(-.5);g.fillStyle="#f0d2a8";g.fillRect(-5,-2,10,4);g.fillStyle="#d9b88b";g.fillRect(-1.5,-2,3,4);g.restore();g.strokeStyle="#b02a2a";g.lineWidth=1.2;g.beginPath();g.moveTo(36,18);g.lineTo(42,21);g.stroke()}
  g.restore();
}
function exprAtual(){
  if(P.morto)return"morto";if(P.dorT>0)return"dor";if(P.grinT>0)return"riso";if(P.fogoLongo>45)return"grito";return"normal";
}

/* ---------- painel inferior ---------- */
function caixa(x,w,rot,val,cor){
  g.fillStyle="#24272f";rr(g,x+4,LV+6,w-8,HUD-12,8);g.fill();
  g.fillStyle="#8b90a0";g.font="700 10px system-ui,sans-serif";g.textAlign="center";g.fillText(rot,x+w/2,LV+HUD-12);
  g.font="900 32px system-ui,sans-serif";g.fillStyle="rgba(0,0,0,.5)";g.fillText(val,x+w/2+2,LV+44);g.fillStyle=cor;g.fillText(val,x+w/2,LV+42);
}
function desHUD(){
  const gr=g.createLinearGradient(0,LV,0,LH);gr.addColorStop(0,"#30333d");gr.addColorStop(1,"#17191f");
  g.fillStyle=gr;g.fillRect(0,LV,LW,HUD);g.fillStyle="#f472a6";g.fillRect(0,LV,LW,2);
  const A=ARMAS[P.arma];
  caixa(0,120,"MUNIÇÃO",A.mun?String(P.mun[A.mun]):"—","#f4a6c0");
  caixa(120,130,"SAÚDE",P.hp+"%",P.hp>25?"#f4a6c0":"#ff6b6b");
  g.fillStyle="#24272f";rr(g,254,LV+6,104,HUD-12,8);g.fill();
  g.font="800 15px system-ui,sans-serif";g.textAlign="center";
  for(let i=1;i<=6;i++){const cx=274+((i-1)%3)*32,cy=LV+26+Math.floor((i-1)/3)*20;g.fillStyle=i===P.arma?"#f472a6":P.tem[i]?"#f4f4f6":"#4a4f5c";g.fillText(i,cx,cy)}
  g.fillStyle="#8b90a0";g.font="700 10px system-ui,sans-serif";g.fillText("ARMAS",306,LV+HUD-12);
  g.fillStyle="#111318";g.fillRect(364,LV+3,72,HUD-6);
  if(--olharT<=0){olharT=70+Math.random()*90;olhar=[-1,0,0,1][Math.random()*4|0]}
  rosto(368,LV+5,64,exprAtual(),P.fogoLongo>0?0:olhar,P.hp>80?0:P.hp>60?1:P.hp>40?2:P.hp>20?3:4);
  caixa(440,130,"ARMADURA",P.ar+"%","#9fd3e6");
  g.fillStyle="#24272f";rr(g,574,LV+6,56,HUD-12,8);g.fill();
  if(P.chave){g.fillStyle="#f472a6";rr(g,588,LV+18,28,19,3);g.fill();g.fillStyle="#fff";g.fillRect(592,LV+22,11,2.5);g.fillStyle="#f4d35e";g.fillRect(606,LV+24,5,5)}
  else{g.strokeStyle="#4a4f5c";g.lineWidth=1.5;g.setLineDash([3,3]);rr(g,588,LV+18,28,19,3);g.stroke();g.setLineDash([])}
  g.fillStyle="#8b90a0";g.font="700 10px system-ui,sans-serif";g.textAlign="center";g.fillText("CARTÃO",602,LV+HUD-12);
  g.fillStyle="#24272f";rr(g,634,LV+6,162,HUD-12,8);g.fill();
  g.font="700 12px system-ui,sans-serif";
  [["Ampolas","amp"],["Comprimidos","cmp"],["Baterias","bat"]].forEach(([n,k],i)=>{
    const yy=LV+24+i*16;g.textAlign="left";g.fillStyle="#b9bdc8";g.fillText(n,646,yy);
    g.textAlign="right";g.fillStyle="#f4a6c0";g.fillText(P.mun[k]+" / "+MAXM[k],786,yy)});
}
function desMapa(){
  const cs=10,ox=400-P.x*cs,oy=225-P.y*cs;
  g.fillStyle="rgba(8,8,12,.78)";g.fillRect(0,0,LW,LV);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const c=M[y*MW+x];if(!c)continue;
    g.fillStyle=c===PORTA?"#9aa3b3":c===PORTAK?"#f472a6":c===SAIDA?"#6ee7a0":c===3?"#3f8f3a":"#5b6170";g.fillRect(ox+x*cs,oy+y*cs,cs-1,cs-1)}
  g.save();g.translate(400,225);g.rotate(P.a);g.fillStyle="#f4a6c0";g.beginPath();g.moveTo(8,0);g.lineTo(-6,-5);g.lineTo(-6,5);g.closePath();g.fill();g.restore();
  g.fillStyle="#fff";g.font="700 13px system-ui";g.textAlign="left";g.fillText("MAPA (solte o Tab para voltar)",14,22);
}
function painel(linhas,cor){
  g.fillStyle=cor||"rgba(7,6,10,.72)";g.fillRect(0,0,LW,LV);
  linhas.forEach((s,i)=>{g.textAlign="center";g.font=i?"600 17px system-ui,sans-serif":"900 40px system-ui,sans-serif";
    const yy=170+i*36+(i?20:0);g.fillStyle="rgba(0,0,0,.6)";g.fillText(s,402,yy+2);g.fillStyle=i?"#e9e6f2":"#f4a6c0";g.fillText(s,400,yy)});
}
function telaTitulo(){
  const gr=g.createLinearGradient(0,0,0,LH);gr.addColorStop(0,"rgba(7,6,10,.35)");gr.addColorStop(1,"rgba(7,6,10,.92)");
  g.fillStyle=gr;g.fillRect(0,0,LW,LH);
  const s=Math.sin(frame*.02);
  rosto(70,120,190,frame%240<40?"grito":"normal",s>.5?1:s<-.5?-1:0,0);
  g.textAlign="left";g.font="900 76px system-ui,sans-serif";g.fillStyle="rgba(0,0,0,.6)";g.fillText("DR. FÚRIA",303,193);
  g.fillStyle="#f4a6c0";g.fillText("DR. FÚRIA",300,190);
  g.font="800 26px system-ui,sans-serif";g.fillStyle="#fff";g.fillText("PLANTÃO TÓXICO",304,228);
  g.font="500 15px system-ui,sans-serif";g.fillStyle="#cfc8e6";
  g.fillText("Os elementos químicos tomaram o hospital.",304,262);
  g.fillText("Só um médico muito bravo pode descontaminar tudo.",304,284);
  if((frame>>5)%2===0){g.font="800 20px system-ui,sans-serif";g.fillStyle="#fff";g.fillText("Clique ou aperte Enter para começar",304,340)}
  g.font="600 13px system-ui,sans-serif";g.fillStyle="#f4a6c0";g.fillText("Recorde: "+recorde+" pontos",304,372);
}
function desenhar(){
  render3D();lg.putImageData(img,0,0);
  g.imageSmoothingEnabled=false;g.drawImage(lc,0,0,LW,LV);
  if(est==="titulo"){telaTitulo();return}
  if(!P.morto)desArma();
  if(est==="jogo"){g.fillStyle="rgba(244,166,192,.9)";g.fillRect(398,223,4,4)}
  if(P.luz>0){g.fillStyle=`rgba(255,240,200,${P.luz*.012})`;g.fillRect(0,0,LW,LV)}
  if(P.dorT>0){g.fillStyle=`rgba(200,20,40,${P.dorT/60})`;g.fillRect(0,0,LW,LV)}
  if(P.flashP>0){g.fillStyle=`rgba(244,166,192,${P.flashP/50})`;g.fillRect(0,0,LW,LV)}
  if(msgT>0){g.font="700 16px system-ui,sans-serif";g.textAlign="left";g.fillStyle="rgba(0,0,0,.7)";g.fillText(msgTxt,17,29);g.fillStyle="#fff";g.fillText(msgTxt,16,28)}
  if(K.mapa&&est==="jogo")desMapa();
  desHUD();
  if(est==="pausa")painel(["PAUSA","Clique ou Enter para voltar  ·  Esc para sair"]);
  if(est==="morto"){g.fillStyle=`rgba(120,0,10,${Math.min(.55,mortoT/80)})`;g.fillRect(0,0,LW,LV);if(mortoT>40)painel(["VOCÊ DESMAIOU NO PLANTÃO","Clique ou Enter para tentar de novo  ·  Esc para sair"],"rgba(0,0,0,.35)")}
  if(est==="fim"){const s=Math.floor(tempo/60);painel(["HOSPITAL DESCONTAMINADO!",`Inimigos ${mortes}/${totIni}  ·  Itens ${pegos}/${totIt}  ·  Tempo ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`,`Pontos ${P.pts}  ·  Recorde ${recorde}`,"Clique ou Enter para jogar de novo  ·  Esc para sair"])}
}
})();
