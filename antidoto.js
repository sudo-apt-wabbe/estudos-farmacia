/* Jogo secreto 2: "Esquadrão Antídoto".
   Só abre com o código no teclado: ↑ ↑ ↓ ↓ ← → ← → B A Enter.
   Jogo de tiro de plataforma (corre e atira) com tema de farmácia:
   os inimigos são elementos químicos e as armas são itens de farmácia. */
(()=>{
"use strict";
const W=320,H=176,T=16,ROWS=11,COLS=250,BOSSX=242*T,CAMMAX=COLS*T-W;
const SEQ=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a","enter"];
const NOMES={N:"Seringa",M:"Metralhadora de Comprimidos",S:"Spray Antisséptico",L:"Laser UV",F:"Chama de Bunsen",R:"Dose Dupla",V:"Vacina"};
const KM={arrowleft:"l",arrowright:"r",arrowup:"u",arrowdown:"d",a:"l",d:"r",w:"u",s:"d"," ":"j",x:"j",k:"j",z:"f",j:"f"};
const COR={Na:"#e8a23a",K:"#b55de0",Li:"#e05d5d",Cs:"#d9b84a",Rb:"#c0549a",Fr:"#4fb6d8",Hg:"#8e9ab0",Pb:"#5b6476",As:"#6f9a52",Cd:"#c08a3a",Tl:"#6a7fb8",Po:"#d24f8a",U:"#58c27a",Ra:"#a0d94f",OH:"#e5484d",NO:"#e5484d"};
const K={l:0,r:0,u:0,d:0,j:0,f:0},KP={j:0,f:0,st:0};
const pick=a=>a[Math.random()*a.length|0];
const bate=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
let pos=0,on=false,ov,cv,c,raf=0,last=0,acc=0,ac=null,mudo=false;
let est="titulo",frame=0,M,ENT,ei,cam=0,P,inim,bp,bi,itens,fx,boss,vidas,pontos,proxVida,spawnT,ban=0,banTxt="",recorde=0;
try{recorde=+localStorage.getItem("estudos-yaya-antidoto")||0}catch(e){}

/* ---------- teclado e código secreto ---------- */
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
  if(b||k==="enter"||k==="escape"||k==="m")e.preventDefault();
  if(e.repeat&&(k==="enter"||k==="escape"||k==="m"))return;
  if(k==="escape"){if(est==="jogo")est="pausa";else fechar();return}
  if(k==="enter"){KP.st=1;return}
  if(k==="m"){mudo=!mudo;return}
  if(b){if(!K[b])KP[b]=1;K[b]=1}
},true);
addEventListener("keyup",e=>{if(!on)return;e.stopImmediatePropagation();const b=KM[(e.key||"").toLowerCase()];if(b)K[b]=0},true);
addEventListener("blur",()=>{for(const k in K)K[k]=0});

/* ---------- som (bipes simples) ---------- */
function som(tipo){
  if(mudo)return;
  try{
    ac=ac||new(window.AudioContext||window.webkitAudioContext)();
    const s={tiro:[900,450,.05,"square",.02],boom:[180,40,.28,"sawtooth",.05],item:[523,1046,.22,"triangle",.07],pulo:[280,560,.09,"square",.025],morte:[420,60,.6,"sawtooth",.06],chefe:[110,55,.7,"square",.06],tim:[1400,1200,.04,"square",.02]}[tipo];
    const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
    o.type=s[3];o.frequency.setValueAtTime(s[0],t);o.frequency.exponentialRampToValueAtTime(s[1],t+s[2]);
    g.gain.setValueAtTime(s[4],t);g.gain.exponentialRampToValueAtTime(.0001,t+s[2]);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+s[2]+.03);
  }catch(e){}
}

/* ---------- tela ---------- */
function abrir(){
  if(!ov){
    const st=document.createElement("style");
    st.textContent=`#cg{position:fixed;inset:0;z-index:2147483000;background:#07060c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}#cg[hidden]{display:none}#cg,#cg *{cursor:default}#cg canvas{image-rendering:pixelated;image-rendering:crisp-edges;border-radius:6px;box-shadow:0 0 0 1px #ffffff14,0 24px 70px #000}#cg .cg-x{position:absolute;top:14px;right:14px;font:600 13px system-ui,sans-serif;color:#fff;background:#ffffff14;border:1px solid #ffffff30;border-radius:999px;padding:8px 14px;cursor:pointer}#cg .cg-x:hover{background:#f4a6c033}#cg p{margin:0;font:500 12.5px system-ui,sans-serif;color:#ffffff99;text-align:center;padding:0 16px}`;
    document.head.appendChild(st);
    ov=document.createElement("div");ov.id="cg";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Jogo secreto Esquadrão Antídoto");
    ov.innerHTML=`<canvas width="${W}" height="${H}"></canvas><button class="cg-x" type="button">✕ Sair (Esc)</button><p>Setas: andar e mirar · Z: atirar · X: pular · ↓ + X: descer da bancada · Enter: pausar · M: som</p>`;
    document.body.appendChild(ov);
    cv=ov.querySelector("canvas");c=cv.getContext("2d");
    ov.querySelector(".cg-x").onclick=fechar;
    addEventListener("resize",ajustar);
  }
  on=true;ov.hidden=false;document.documentElement.style.overflow="hidden";
  est="titulo";frame=0;last=0;acc=0;ajustar();
  cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
}
function fechar(){
  on=false;cancelAnimationFrame(raf);if(ov)ov.hidden=true;
  document.documentElement.style.overflow="";for(const k in K)K[k]=0;
}
function ajustar(){
  if(!cv)return;
  let s=Math.min(innerWidth*.96/W,(innerHeight-90)/H);
  if(s>=2)s=Math.floor(s);
  cv.style.width=Math.round(W*s)+"px";cv.style.height=Math.round(H*s)+"px";
}
function loop(t){
  if(!on)return;
  raf=requestAnimationFrame(loop);
  if(!last)last=t;acc+=Math.min(100,t-last);last=t;
  while(acc>=1000/60){passo();acc-=1000/60}
  desenhar();
}
function passo(){
  frame++;
  if(est==="titulo"){if(KP.st)novoJogo()}
  else if(est==="jogo"){if(KP.st)est="pausa";else atualizar()}
  else if(est==="pausa"){if(KP.st)est="jogo"}
  else if(est==="fim"){if(KP.st)continuar()}
  else if(est==="vitoria"){fxUp();if(KP.st)est="titulo"}
  KP.j=KP.f=KP.st=0;
}

/* ---------- fase (desenho original: Laboratório Contaminado) ---------- */
function montar(){
  M=Array.from({length:ROWS},()=>Array(COLS).fill(" "));ENT=[];
  const ch=(a,b,h)=>{for(let x=a;x<=b;x++)for(let y=ROWS-h;y<ROWS;y++)M[y][x]="#"};
  const bn=(a,b,y)=>{for(let x=a;x<=b;x++)M[y][x]="="};
  const ad=(a,b)=>{for(let x=a;x<=b;x++)M[ROWS-1][x]="~"};
  const e=(t,cx,cy,o)=>ENT.push(Object.assign({t,cx,cy},o||{}));
  ch(0,22,2);bn(7,11,6);e("s",10,6);e("w",19,9);
  ad(23,25);
  ch(26,47,2);ch(35,38,4);bn(41,45,5);e("s",37,7);e("w",44,9);e("c",30,3,{item:"M"});
  ch(48,52,3);ad(53,58);bn(54,56,6);e("f",56,4);
  ch(59,84,2);ch(65,68,4);e("t",66,7);bn(71,75,6);bn(77,81,4);e("s",79,4);e("w",74,9);e("w",82,9);
  ad(85,93);bn(86,88,7);bn(90,92,6);e("c",86,3,{item:"S"});e("f",92,3);
  ch(94,124,3);ch(102,106,5);e("t",104,6);bn(108,111,4);e("s",110,4);e("w",115,8);e("s",119,8);e("w",122,8);
  ad(125,146);bn(126,131,7);bn(133,138,6);bn(140,145,7);e("f",132,3);e("s",135,6);e("f",137,4);e("c",138,2,{item:"L"});
  ch(147,172,2);ch(152,154,4);ch(155,157,5);e("t",156,6);bn(160,163,5);e("s",162,5);e("w",160,9);ch(165,167,4);e("t",166,7);bn(169,172,7);e("w",170,9);
  ch(173,190,5);e("c",176,1,{item:"F"});e("s",180,6);e("w",186,6);
  ch(191,COLS-1,2);e("f",195,3);e("c",198,2,{item:"R"});e("f",200,5);e("w",205,9);e("f",207,4);
  ch(212,213,3);e("t",212,8);e("c",216,2,{item:"V"});e("w",222,9);e("s",226,9);
  ENT.sort((a,b)=>a.cx-b.cx);
}
function tile(x,y){if(y<0||y>=ROWS)return" ";if(x<0||x>=COLS)return"#";return M[y][x]}
function chaoCol(col){for(let y=0;y<ROWS;y++){const t=tile(col,y);if(t==="#"||t==="=")return y;if(t==="~")return-1}return-1}
function moverX(b){
  b.x+=b.vx;if(!b.vx)return false;
  const col=Math.floor((b.vx>0?b.x+b.w-.01:b.x)/T);
  for(const py of[b.y+1,b.y+b.h/2,b.y+b.h-1])if(tile(col,Math.floor(py/T))==="#"){b.x=b.vx>0?col*T-b.w:(col+1)*T;return true}
  return false;
}
function moverY(b,drop){
  const pe=b.y+b.h;b.y+=b.vy;b.chao=false;
  const xs=[b.x+1,b.x+b.w-1];
  if(b.vy>=0){
    const ny=Math.floor((b.y+b.h)/T);
    for(const px of xs){const t=tile(Math.floor(px/T),ny);
      if(t==="#"||(t==="="&&!drop&&pe<=ny*T+.01)){b.y=ny*T-b.h;b.vy=0;b.chao=true;return}}
  }else{
    const ny=Math.floor(b.y/T);
    for(const px of xs)if(tile(Math.floor(px/T),ny)==="#"){b.y=(ny+1)*T;b.vy=0;return}
  }
}

/* ---------- partida ---------- */
function novoJogo(){
  montar();ei=0;cam=0;inim=[];bp=[];bi=[];itens=[];fx=[];boss=null;
  vidas=3;pontos=0;proxVida=20000;spawnT=240;
  P={x:40,y:100,w:10,h:22,vx:0,vy:0,face:1,chao:false,agach:false,cd:0,arma:"N",rap:false,inv:60,esc:0,morto:0,mt:0,drop:0,anim:0};
  ban=160;banTxt="FASE 1 · LABORATÓRIO CONTAMINADO";est="jogo";
}
function posicionar(off){
  let col=Math.floor((cam+off)/T);while(col<COLS-1&&chaoCol(col)<0)col++;
  Object.assign(P,{x:col*T+3,y:-24,vx:0,vy:0,morto:0,mt:0,inv:150,arma:"N",rap:false,chao:false,drop:0,cd:0});
}
function continuar(){vidas=3;pontos=0;proxVida=20000;posicionar(30);est="jogo"}
function salvarRecorde(){if(pontos>recorde){recorde=pontos;try{localStorage.setItem("estudos-yaya-antidoto",recorde)}catch(e){}}}
function novoWalker(x,yb,sim){return{k:"w",x,y:yb-14,w:12,h:14,vx:-.8,vy:0,hp:1,t:0,fl:0,sim:sim||pick(["Na","K","Li","Cs","Rb","Fr"])}}
function criar(e){
  const x=e.cx*T,y=e.cy*T;
  if(e.t==="w")inim.push(novoWalker(x,y));
  else if(e.t==="s")inim.push({k:"s",x:x+2,y:y-16,w:12,h:16,vx:0,vy:0,hp:2,cd:90,t:0,fl:0,sim:pick(["Hg","Pb","As","Cd"])});
  else if(e.t==="t")inim.push({k:"t",x,y:y-16,w:16,h:16,hp:8,cd:60,t:0,fl:0,sim:pick(["Hg","Tl"])});
  else if(e.t==="f")inim.push({k:"f",x:cam+W+8,y0:y,y,w:12,h:12,hp:1,t:0,fl:0,sim:pick(["OH","NO"])});
  else if(e.t==="c")inim.push({k:"c",x:cam-18,y0:y,y,w:18,h:8,hp:1,t:0,fl:0,item:e.item});
}
function atualizar(){
  if(ban>0)ban--;
  while(ei<ENT.length&&ENT[ei].cx*T<cam+W+8)criar(ENT[ei++]);
  if(cam<BOSSX-W-60&&--spawnT<=0){
    spawnT=170+(Math.random()*120|0);
    const col=Math.floor((cam+W+2)/T),r=chaoCol(col);
    if(r>=0)inim.push(novoWalker(cam+W+2,r*T));
  }
  jogador();inimigos();balas();chefe();itensUp();fxUp();
  if(!P.morto){const alvo=P.x-130;if(alvo>cam)cam=Math.min(alvo,CAMMAX)}
  if(pontos>=proxVida){vidas++;proxVida+=20000;som("item")}
}
function mira(){
  const h=K.l||K.r;let dx=P.face,dy=0;
  if(K.u){dy=-1;dx=h?P.face:0}
  else if(K.d&&!P.chao){dy=1;dx=h?P.face:0}
  return[dx,dy];
}
function hb(){
  if(P.agach)return{x:P.x-1,y:P.y+15,w:12,h:7};
  if(!P.chao)return{x:P.x+1,y:P.y+6,w:8,h:12};
  return{x:P.x+2,y:P.y+4,w:6,h:18};
}
function jogador(){
  if(P.morto){P.mt++;P.vy=Math.min(5,P.vy+.2);P.x+=P.vx;P.y+=P.vy;if(P.mt>90)renascer();return}
  const h=(K.r?1:0)-(K.l?1:0);if(h)P.face=h;
  P.agach=K.d&&P.chao;
  P.vx=P.agach?0:h*1.5;
  if(KP.j&&P.chao){
    const pe=Math.floor((P.y+P.h+1)/T),pl=[P.x+1,P.x+P.w-1].every(px=>tile(Math.floor(px/T),pe)!=="#")&&[P.x+1,P.x+P.w-1].some(px=>tile(Math.floor(px/T),pe)==="=");
    if(K.d&&pl){P.drop=12}else{P.vy=-5.6;som("pulo")}
    P.agach=false;
  }
  if(P.drop>0)P.drop--;
  P.vy=Math.min(5,P.vy+.26);
  moverX(P);
  if(P.x<cam)P.x=cam;
  if(P.x>BOSSX-14)P.x=BOSSX-14;
  moverY(P,P.drop>0);
  if(P.y+P.h>(ROWS-1)*T+6){morrer(true);return}
  if(P.cd>0)P.cd--;
  if(K.f&&P.cd<=0)atirar();
  if(P.inv>0)P.inv--;if(P.esc>0)P.esc--;
  if(h&&P.chao)P.anim++;
}
function renascer(){
  vidas--;
  if(vidas<=0){est="fim";salvarRecorde();return}
  posicionar(30);
}
function morrer(forca){
  if(P.morto||(!forca&&(P.inv>0||P.esc>0)))return;
  P.morto=1;P.mt=forca?60:0;P.vy=forca?0:-3.5;P.vx=forca?0:-P.face;P.arma="N";P.rap=false;P.esc=0;
  if(!forca)explodir(P.x+5,P.y+11);
  som("morte");
}
const conta=k=>bp.filter(b=>b.k===k).length;
function atirar(){
  const[dx,dy]=mira(),n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,f=P.face,r=P.rap?1.3:1;
  let ox,oy;
  if(P.agach){ox=P.x+(f>0?21:-11);oy=P.y+19}
  else if(!P.chao){ox=P.x+5+ux*8;oy=P.y+12+uy*8}
  else{ox=P.x+5+ux*9;oy=P.y+10+uy*9}
  const bala=(vx,vy,d,k)=>({x:ox,y:oy,vx,vy,d,k});
  switch(P.arma){
    case"M":if(conta("M")>=8)return;bp.push(bala(ux*4.5*r,uy*4.5*r,1,"M"));P.cd=P.rap?5:6;break;
    case"S":if(conta("S")>=15)return;
      for(const da of[-.3,-.15,0,.15,.3]){const a=Math.atan2(uy,ux)+da;bp.push(bala(Math.cos(a)*3.6*r,Math.sin(a)*3.6*r,1,"S"))}
      P.cd=P.rap?11:16;break;
    case"L":bp=bp.filter(b=>b.k!=="L");bp.push(Object.assign(bala(ux*6,uy*6,2,"L"),{pierce:1,hit:new Set(),ux,uy}));P.cd=P.rap?14:20;break;
    case"F":{if(conta("F")>=4)return;const b=bala(ux*2.8*r,uy*2.8*r,2,"F");Object.assign(b,{bx:ox,by:oy,ph:0,px:-uy,py:ux});bp.push(b);P.cd=P.rap?11:16;break}
    default:if(conta("N")>=4)return;bp.push(bala(ux*4*r,uy*4*r,1,"N"));P.cd=P.rap?8:12;
  }
  som("tiro");
}
const naTela=e=>e.x+e.w>cam&&e.x<cam+W;
function ang8(e,ox=6,oy=7){const a=Math.atan2(P.y+11-(e.y+oy),P.x+5-(e.x+ox));return Math.round(a/(Math.PI/4))*(Math.PI/4)}
function tiroInim(e,ox,oy,v){
  if(P.morto)return;const a=ang8(e,ox,oy);
  bi.push({x:e.x+ox,y:e.y+oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:0,r:2});
}
function inimigos(){
  for(const e of inim){
    if(e.morto)continue;e.t++;if(e.fl>0)e.fl--;
    if(e.k==="w"){e.vy=Math.min(5,e.vy+.26);if(moverX(e))e.vx*=-1;moverY(e,false);if(e.y>H)e.morto=1}
    else if(e.k==="s"){e.vy=Math.min(5,e.vy+.26);moverY(e,false);if(naTela(e)&&--e.cd<=0){e.cd=110+(Math.random()*50|0);tiroInim(e,6,7,1.7)}if(e.y>H)e.morto=1}
    else if(e.k==="t"){if(naTela(e)&&--e.cd<=0){e.cd=90;tiroInim(e,8,8,1.5)}}
    else if(e.k==="f"){e.x-=1.1;e.y=e.y0+Math.sin(e.t*.06)*18}
    else if(e.k==="c"){e.x+=1.3;e.y=e.y0+Math.sin(e.t*.05)*14;if(e.x>cam+W+24)e.morto=1}
    if(e.k!=="c"&&(e.x+e.w<cam-30||e.x>cam+W+80))e.morto=1;
    if(e.k!=="c"&&!e.morto&&!P.morto&&bate(e,hb()))morrer();
  }
  inim=inim.filter(e=>!e.morto);
}
function matar(e){
  e.morto=1;explodir(e.x+e.w/2,e.y+e.h/2,e.k==="t");
  pontos+={w:100,s:200,t:500,f:150,c:100}[e.k]||100;
  if(e.k==="c")itens.push({x:e.x,y:e.y,w:18,h:8,vx:.6,vy:-3,l:e.item});
}
function balas(){
  for(const b of bp){
    if(b.k==="F"){b.bx+=b.vx;b.by+=b.vy;b.ph+=.3;b.x=b.bx+b.px*Math.sin(b.ph)*7;b.y=b.by+b.py*Math.sin(b.ph)*7}
    else{b.x+=b.vx;b.y+=b.vy}
    if(b.x<cam-12||b.x>cam+W+12||b.y<-12||b.y>H+12){b.morto=1;continue}
    const L=b.k==="L",bx={x:b.x-(L?5:2),y:b.y-(L?5:2),w:L?10:4,h:L?10:4};
    for(const e of inim){
      if(e.morto||!bate(bx,e))continue;
      if(b.hit){if(b.hit.has(e))continue;b.hit.add(e)}
      e.hp-=b.d;e.fl=4;if(e.hp<=0)matar(e);
      if(!b.pierce){b.morto=1;break}
    }
    if(!b.morto&&boss&&boss.ativo&&!boss.morto){
      const aberto=boss.parts[0].hp<=0&&boss.parts[1].hp<=0;
      for(const p of boss.parts){
        if(p.hp<=0||!bate(bx,p))continue;
        if(b.hit){if(b.hit.has(p))continue;b.hit.add(p)}
        if(p.n==="n"&&!aberto){b.morto=1;faisca(b.x,b.y,"#cfd3dd");som("tim");break}
        p.hp-=b.d;p.fl=4;
        if(p.hp<=0){
          explodir(p.x+p.w/2,p.y+p.h/2,1);pontos+=p.n==="n"?10000:2000;
          if(p.n==="n"){boss.morto=1;inim.forEach(e=>e.morto=1);bi.length=0}
        }
        if(!b.pierce){b.morto=1;break}
      }
    }
  }
  bp=bp.filter(b=>!b.morto);
  for(const b of bi){
    b.vy+=b.g;b.x+=b.vx;b.y+=b.vy;
    if(b.x<cam-10||b.x>cam+W+10||b.y>H+10||b.y<-30)b.morto=1;
    else if(b.g&&tile(Math.floor(b.x/T),Math.floor(b.y/T))==="#"){b.morto=1;faisca(b.x,b.y,"#7cf08f")}
    else if(!P.morto&&bate({x:b.x-b.r+1,y:b.y-b.r+1,w:b.r*2-2,h:b.r*2-2},hb())){b.morto=1;morrer()}
  }
  bi=bi.filter(b=>!b.morto);
}
function chefe(){
  if(!boss){
    if(BOSSX<cam+W+8)boss={ativo:0,morto:0,mt:0,parts:[
      {n:"a",x:BOSSX+6,y:40,w:22,h:14,hp:20,cd:40,fl:0},
      {n:"b",x:BOSSX+6,y:84,w:22,h:14,hp:20,cd:100,fl:0},
      {n:"n",x:BOSSX+44,y:106,w:30,h:30,hp:50,cd:80,sp:160,fl:0}]};
    return;
  }
  for(const p of boss.parts)if(p.fl>0)p.fl--;
  if(!boss.ativo){if(cam>=CAMMAX-.5){boss.ativo=1;som("chefe");ban=130;banTxt="ALERTA: REATOR TÓXICO"}return}
  if(boss.morto){
    boss.mt++;
    if(boss.mt%7===0)explodir(BOSSX+10+Math.random()*110,10+Math.random()*130,1);
    if(boss.mt>160){est="vitoria";salvarRecorde()}
    return;
  }
  const[a,b,n]=boss.parts,aberto=a.hp<=0&&b.hp<=0;
  for(const p of[a,b])if(p.hp>0&&--p.cd<=0){
    p.cd=70+(Math.random()*50|0);
    bi.push({x:p.x-8,y:p.y+7,vx:-(.8+Math.random()*1.8),vy:-1.8-Math.random()*1.2,g:.07,r:3,verde:1});
  }
  if(n.hp>0&&!P.morto){
    if(--n.cd<=0){
      n.cd=aberto?70:130;
      for(const da of[-.25,0,.25]){const ang=Math.atan2(P.y+11-(n.y+15),P.x+5-n.x)+da;bi.push({x:n.x,y:n.y+15,vx:Math.cos(ang)*1.6,vy:Math.sin(ang)*1.6,g:0,r:2})}
    }
    if(--n.sp<=0){n.sp=aberto?140:220;inim.push(novoWalker(BOSSX-14,9*T,pick(["Po","U","Ra"])))}
  }
}
function itensUp(){
  for(const it of itens){
    it.vy=Math.min(4,it.vy+.18);if(!it.chao)it.x+=it.vx;moverY(it,false);
    if(it.y>H||it.x<cam-24)it.morto=1;
    else if(!P.morto&&bate(it,P)){it.morto=1;pegar(it.l)}
  }
  itens=itens.filter(i=>!i.morto);
}
function pegar(l){
  som("item");pontos+=500;
  if(l==="R")P.rap=true;else if(l==="V")P.esc=600;else P.arma=l;
  ban=80;banTxt=NOMES[l]+"!";
}
function explodir(x,y,g){
  const n=g?14:8;
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=.4+Math.random()*(g?2.2:1.5);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,max:16+(Math.random()*14|0),r:g?4.5:3,c:pick(["#fff3b0","#ffb057","#f472a6","#ff6b3d"])})}
  som("boom");
}
function faisca(x,y,cor){for(let i=0;i<4;i++){const a=Math.random()*6.28;fx.push({x,y,vx:Math.cos(a)*1.4,vy:Math.sin(a)*1.4,t:0,max:10,r:1.5,c:cor})}}
function fxUp(){for(const p of fx){p.t++;p.x+=p.vx;p.y+=p.vy;p.vx*=.94;p.vy*=.94}fx=fx.filter(p=>p.t<p.max)}

/* ---------- desenho ---------- */
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function txt(s,x,y,cor,tam,al){
  c.font=`bold ${tam}px ui-monospace,Menlo,Consolas,monospace`;c.textAlign=al||"left";
  c.fillStyle="rgba(0,0,0,.6)";c.fillText(s,x+1,y+1);c.fillStyle=cor;c.fillText(s,x,y);
}
function circ(x,y,r,cor){c.fillStyle=cor;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function fundo(cx){
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#151226");g.addColorStop(1,"#251e38");c.fillStyle=g;c.fillRect(0,0,W,H);
  const p1=cx*.25,s1=70;
  for(let i=Math.floor(p1/s1)-1;i<=Math.floor((p1+W)/s1)+1;i++){
    const x=Math.round(i*s1-p1),r=rnd(i),h=50+r*70|0,w=26+(rnd(i+9)*16|0),y=H-28-h;
    c.fillStyle="#1d1930";c.fillRect(x,y,w,h);c.fillRect(x+(w>>1)-3,y-10,6,10);
    const lv=(.3+rnd(i+3)*.5)*(h-12)|0;
    c.fillStyle=r<.5?"rgba(244,166,192,.2)":"rgba(110,231,160,.16)";c.fillRect(x+4,y+h-6-lv,w-8,lv);
    c.fillStyle="rgba(255,255,255,.06)";c.fillRect(x+5,y+6,2,h-12);
    if(rnd(i+5)<.5&&(frame>>5)%2){c.fillStyle="#f472a6";c.fillRect(x+w-6,y+4,2,2)}
  }
  c.fillStyle="#2a2440";c.fillRect(0,26,W,4);c.fillStyle="#352d50";c.fillRect(0,26,W,1);
  const p2=cx*.5,s2=96;
  for(let i=Math.floor(p2/s2)-1;i<=Math.floor((p2+W)/s2)+1;i++){
    const x=Math.round(i*s2-p2);
    for(const sy of[70,100]){
      c.fillStyle="#2f2944";c.fillRect(x,sy,72,3);
      for(let b=0;b<6;b++){
        const rr=rnd(i*13+b+sy);if(rr<.3)continue;
        const bh=6+rr*10|0,bx=x+4+b*11;
        c.fillStyle=["#5b4a7a","#7a3b5c","#3b6a5c","#6a5a3b"][b%4];c.fillRect(bx,sy-bh,6,bh);
        c.fillStyle="rgba(255,255,255,.18)";c.fillRect(bx+1,sy-bh+1,1,bh-2);
        c.fillStyle="#bdb6d6";c.fillRect(bx+1,sy-bh-2,4,2);
      }
    }
  }
}
function tiles(cx){
  const c0=Math.floor(cx/T),c1=Math.min(COLS-1,c0+Math.ceil(W/T)+1);
  for(let x=c0;x<=c1;x++)for(let y=0;y<ROWS;y++){
    const t=M[y][x];if(t===" ")continue;
    const px=x*T-cx,py=y*T;
    if(t==="#"){
      c.fillStyle="#2b2f3f";c.fillRect(px,py,T,T);
      c.fillStyle="#232634";c.fillRect(px,py+T-1,T,1);c.fillRect(px+((y&1)?8:0),py,1,T);
      if(y===0||M[y-1][x]!=="#"){c.fillStyle="#d7dae4";c.fillRect(px,py,T,3);c.fillStyle="#9aa0b4";c.fillRect(px,py+3,T,1);c.fillStyle="#f4a6c0";c.fillRect(px,py+5,T,1)}
      if(x>0&&M[y][x-1]!=="#"){c.fillStyle="#3c4157";c.fillRect(px,py,1,T)}
    }else if(t==="="){
      c.fillStyle="#8d96ab";c.fillRect(px,py,T,4);c.fillStyle="#e6e9f1";c.fillRect(px,py,T,1);c.fillStyle="#4d5468";c.fillRect(px,py+4,T,1);
      if(M[y][x-1]!=="=")c.fillRect(px+2,py+5,2,8);
      if(M[y][x+1]!=="=")c.fillRect(px+T-4,py+5,2,8);
    }else{
      const w=Math.round(Math.sin((x*T+frame*2)*.08)*1.5);
      c.fillStyle="rgba(124,240,143,.08)";c.fillRect(px,py-12,T,15);
      c.fillStyle="#2f9e4a";c.fillRect(px,py+4,T,T-4);
      c.fillStyle="#7cf08f";c.fillRect(px,py+3+w,T,2);
      if(rnd(x+Math.floor(frame/24))<.35){c.fillStyle="#b6ffc2";c.fillRect(px+(rnd(x*7)*12|0),py+12-((frame%24)/3|0),2,2)}
    }
  }
}
function atomo(x,y,r,cor,sim,fl,t){
  circ(x,y,r,fl?"#fff":cor);
  circ(x-r*.35,y-r*.35,r*.35,"rgba(255,255,255,.35)");
  c.strokeStyle="rgba(255,255,255,.45)";c.lineWidth=1;c.beginPath();c.ellipse(x,y,r+3,r*.45,t*.05,0,7);c.stroke();
  const a=t*.15;c.fillStyle="#fff";c.fillRect(Math.round(x+Math.cos(a)*(r+3))-1,Math.round(y+Math.sin(a)*r*.45)-1,2,2);
  txt(sim,x,y+2.5,fl?"#333":"#fff",sim.length>1?6:7,"center");
}
function capsula(x,y,l){
  c.fillStyle="#f472a6";c.beginPath();c.arc(x+4,y+4,4,Math.PI/2,Math.PI*1.5);c.fill();c.fillRect(x+4,y,6,8);
  c.fillStyle="#fff";c.fillRect(x+10,y,4,8);c.beginPath();c.arc(x+14,y+4,4,-Math.PI/2,Math.PI/2);c.fill();
  if(l)txt(l,x+9,y+7,"#3a1228",7,"center");
}
function pilula(x,y){
  c.fillStyle="#f472a6";c.beginPath();c.arc(x+3,y+3,3,Math.PI/2,Math.PI*1.5);c.fill();c.fillRect(x+3,y,2,6);
  c.fillStyle="#fff";c.fillRect(x+5,y,2,6);c.beginPath();c.arc(x+7,y+3,3,-Math.PI/2,Math.PI/2);c.fill();
}
function desInim(e,cx){
  const x=Math.round(e.x-cx),y=Math.round(e.y),fl=e.fl>0;
  if(e.k==="w"){
    const p=(e.t>>3)&1;c.fillStyle="#15131f";c.fillRect(x+2,y+11+(p?0:1),3,3);c.fillRect(x+7,y+11+(p?1:0),3,3);
    atomo(x+6,y+6,6,COR[e.sim]||"#888",e.sim,fl,e.t);
  }else if(e.k==="s"){
    const a=ang8(e);c.strokeStyle="#cfd3dd";c.lineWidth=3;c.beginPath();c.moveTo(x+6,y+7);c.lineTo(x+6+Math.cos(a)*9,y+7+Math.sin(a)*9);c.stroke();
    c.fillStyle="#15131f";c.fillRect(x+2,y+13,8,3);
    atomo(x+6,y+7,6,COR[e.sim]||"#888",e.sim,fl,e.t);
  }else if(e.k==="t"){
    const a=ang8(e,8,8);
    c.fillStyle="#3a3f53";c.fillRect(x,y+12,16,4);c.fillStyle="#cfd3dd";c.fillRect(x+6,y-3,4,6);
    c.strokeStyle="#cfd3dd";c.lineWidth=3;c.beginPath();c.moveTo(x+8,y+8);c.lineTo(x+8+Math.cos(a)*11,y+8+Math.sin(a)*11);c.stroke();
    circ(x+8,y+7,7,fl?"#fff":"rgba(190,220,255,.55)");
    c.fillStyle=fl?"#fff":"#c04a7a";c.beginPath();c.arc(x+8,y+7,7,.15,Math.PI-.15);c.fill();
    txt(e.sim,x+8,y+9,"#fff",6,"center");
  }else if(e.k==="f"){
    circ(x+6,y+6,9+Math.sin(e.t*.3),"rgba(255,107,107,.22)");
    atomo(x+6,y+6,6,COR[e.sim],e.sim,fl,e.t);c.fillStyle="#fff";c.fillRect(x+12,y,2,2);
  }else if(e.k==="c"){
    const w=(e.t>>2)&1;c.strokeStyle="#cfd3dd";c.lineWidth=1;c.beginPath();
    c.moveTo(x+4,y+2);c.lineTo(x-1,y-(w?4:0));c.moveTo(x+14,y+2);c.lineTo(x+19,y-(w?4:0));c.stroke();
    capsula(x,y,"?");
  }
}
function corpo(x,y,f,an){
  const fr=Math.floor(an/6)%4,l1=[0,2,0,-2][fr],l2=-l1;
  c.fillStyle="#2b3550";c.fillRect(x+2+l1,y+17,3,5);c.fillRect(x+5+l2,y+17,3,5);
  c.fillStyle="#15131f";c.fillRect(x+2+l1,y+21,3,1);c.fillRect(x+5+l2,y+21,3,1);
  c.fillStyle="#f2f2f2";c.fillRect(x+1,y+8,8,10);c.fillStyle="#d4d6df";c.fillRect(x+1,y+16,8,2);
  c.fillStyle="#f472a6";c.fillRect(x+(f>0?6:2),y+10,2,2);
  c.fillStyle="#f1c7a5";c.fillRect(x+2,y+1,6,7);
  c.fillStyle="#3a2418";c.fillRect(x+2,y,6,2);c.fillRect(f>0?x+1:x+7,y+1,2,7);
  c.fillStyle="#f472a6";c.fillRect(x+2,y+2,6,1);
  c.fillStyle="#8fd3ff";c.fillRect(f>0?x+5:x+2,y+3,3,2);
}
function arma(sx,sy,dx,dy){
  const n=Math.hypot(dx,dy)||1,ux=dx/n,uy=dy/n;
  c.strokeStyle="#c4c9d4";c.lineWidth=3;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+ux*9,sy+uy*9);c.stroke();
  c.fillStyle="#f472a6";c.fillRect(Math.round(sx+ux*9)-1,Math.round(sy+uy*9)-1,2,2);
}
function desJog(cx){
  if(P.morto&&P.mt>70)return;
  if(P.inv>0&&!P.morto&&(frame>>2)%2)return;
  const x=Math.round(P.x-cx),y=Math.round(P.y),f=P.face;
  if(P.esc>0)circ(x+5,y+11,15,`hsla(${frame*8%360},90%,70%,.3)`);
  if(P.morto){c.save();c.translate(x+5,y+11);c.rotate(P.mt*.25);corpo(-5,-11,f,0);c.restore();return}
  if(!P.chao){
    c.save();c.translate(x+5,y+12);c.rotate(frame*.4*f);
    circ(0,0,7,"#f2f2f2");c.fillStyle="#f472a6";c.fillRect(-7,-1,14,2);
    c.fillStyle="#f1c7a5";c.fillRect(2,-6,4,4);c.fillStyle="#2b3550";c.fillRect(-6,2,4,4);
    c.restore();
    if(K.f){const[dx,dy]=mira();arma(x+5,y+12,dx,dy)}
    return;
  }
  if(P.agach){
    const yy=y+14,hx=f>0?x+10:x-6;
    c.fillStyle="#2b3550";c.fillRect(f>0?x-6:x+8,yy+4,8,4);
    c.fillStyle="#f2f2f2";c.fillRect(x-2,yy+2,14,6);
    c.fillStyle="#f1c7a5";c.fillRect(hx,yy+1,6,6);c.fillStyle="#3a2418";c.fillRect(hx,yy,6,2);c.fillStyle="#f472a6";c.fillRect(hx,yy+2,6,1);
    arma(f>0?x+12:x-2,yy+5,f,0);return;
  }
  corpo(x,y,f,P.anim);
  const[dx,dy]=mira();arma(x+5,y+10,dx,dy);
}
function desBala(b,cx){
  const x=b.x-cx,y=b.y;
  if(b.k==="L"){c.strokeStyle="#7fe3ff";c.lineWidth=3;c.beginPath();c.moveTo(x-b.ux*14,y-b.uy*14);c.lineTo(x,y);c.stroke();c.strokeStyle="#fff";c.lineWidth=1;c.stroke()}
  else if(b.k==="F"){circ(x,y,3.5,"#ff9a3c");circ(x,y,1.8,"#ffe08a")}
  else if(b.k==="S"){circ(x,y,2.5,"#f472a6");c.fillStyle="#fff";c.fillRect(Math.round(x)-1,Math.round(y)-1,2,2)}
  else if(b.k==="M"){c.fillStyle="#ffe08a";c.fillRect(Math.round(x-1.5),Math.round(y-1.5),3,3)}
  else{c.fillStyle="#fff";c.fillRect(Math.round(x-1.5),Math.round(y-1.5),3,3);c.fillStyle="#f472a6";c.fillRect(Math.round(x)-1,Math.round(y)-1,1,1)}
}
function desChefe(cx){
  const x=BOSSX-cx;if(x>W)return;
  c.fillStyle="#262a38";c.fillRect(x,0,W,H);
  c.fillStyle="#323748";for(let yy=8;yy<H;yy+=24)c.fillRect(x,yy,W,1);for(let xx=0;xx<W;xx+=32)c.fillRect(x+xx,0,1,H);
  c.fillStyle="#3c4157";c.fillRect(x,0,3,H);
  for(let i=0;i<14;i++){c.fillStyle=i%2?"#f472a6":"#15131f";c.fillRect(x+i*10,136,10,6)}
  circ(x+50,30,11,"#f4d35e");c.fillStyle="#15131f";
  for(let k=0;k<3;k++){const a=-Math.PI/2+k*2.094-.52;c.beginPath();c.moveTo(x+50,30);c.arc(x+50,30,10,a,a+1.047);c.fill()}
  circ(x+50,30,2.5,"#f4d35e");circ(x+50,30,1.5,"#15131f");
  if(!boss)return;
  const aberto=boss.parts[0].hp<=0&&boss.parts[1].hp<=0;
  for(const p of boss.parts){
    const px=Math.round(p.x-cx),fl=p.fl>0;
    if(p.n==="n"){
      c.fillStyle="#1b1e29";c.fillRect(px-4,p.y-4,p.w+8,p.h+8);
      if(p.hp>0){
        const pul=aberto?Math.sin(frame*.2)*2:0;
        circ(px+15,p.y+15,15+pul,aberto?"rgba(110,231,160,.25)":"rgba(110,231,160,.08)");
        circ(px+15,p.y+15,11+pul*.5,fl?"#fff":aberto?"#6ee7a0":"#2f6b4a");
        txt("U",px+15,p.y+19,"#0d3a22",10,"center");
        if(!aberto){c.fillStyle="#596078";for(let i=0;i<4;i++)c.fillRect(px,p.y+2+i*7,p.w,4)}
      }else{circ(px+15,p.y+15,11,"#15131f");c.strokeStyle="#3c4157";c.lineWidth=1;c.beginPath();c.moveTo(px+6,p.y+8);c.lineTo(px+24,p.y+22);c.stroke()}
    }else{
      if(p.hp>0){
        c.fillStyle=fl?"#fff":"#4a5066";c.fillRect(px,p.y,p.w,p.h);
        c.fillStyle="#15131f";c.fillRect(px-8,p.y+4,10,6);c.fillStyle="#f472a6";c.fillRect(px-2,p.y+3,2,8);
        c.fillStyle="#7cf08f";c.fillRect(px+p.w-6,p.y+4,3,6);
      }else{
        c.fillStyle="#15131f";c.fillRect(px,p.y+2,p.w,p.h-4);
        if(frame%9===0)fx.push({x:p.x+6,y:p.y,vx:-.2,vy:-.6,t:0,max:30,r:3,c:"rgba(120,120,140,.6)"});
      }
    }
  }
}
function hud(){
  for(let i=0;i<Math.min(vidas,8);i++)pilula(6+i*12,6);
  txt("PONTOS "+String(pontos).padStart(6,"0"),W-6,12,"#fff",8,"right");
  txt(NOMES[P.arma]+(P.rap?" + Dose Dupla":""),6,24,"#f4a6c0",7);
}
function painel(l){
  c.fillStyle="rgba(7,6,12,.72)";c.fillRect(0,0,W,H);
  l.forEach((s,i)=>txt(s,W/2,H/2-14+i*18,i?"#cfc8e6":"#f4a6c0",i?8:13,"center"));
}
function titulo(){
  fundo(frame*.6);
  c.fillStyle="rgba(7,6,12,.55)";c.fillRect(0,0,W,H);
  for(let i=0;i<5;i++){const s=["Na","Hg","K","Pb","U"][i];atomo(30+i*65,150+Math.sin(frame*.04+i)*4,6,COR[s],s,false,frame+i*20)}
  txt("ESQUADRÃO",W/2,52,"#f4a6c0",22,"center");
  txt("ANTÍDOTO",W/2,76,"#fff",22,"center");
  txt("Missão secreta: descontaminar o laboratório",W/2,94,"#cfc8e6",7,"center");
  if((frame>>5)%2===0)txt("PRESSIONE ENTER",W/2,116,"#fff",9,"center");
  txt("Recorde "+String(recorde).padStart(6,"0"),W/2,132,"#f4a6c0",7,"center");
}
function desenhar(){
  c.imageSmoothingEnabled=false;
  if(est==="titulo"){titulo();return}
  const cx=Math.floor(cam);
  fundo(cx);desChefe(cx);tiles(cx);
  for(const it of itens)if(it.y>0)capsula(Math.round(it.x-cx),Math.round(it.y),it.l);
  for(const e of inim)desInim(e,cx);
  desJog(cx);
  for(const b of bp)desBala(b,cx);
  for(const b of bi){circ(b.x-cx,b.y,b.r,b.verde?"#7cf08f":"#ffd1e0");c.strokeStyle=b.verde?"#2f9e4a":"#e5484d";c.lineWidth=1;c.stroke()}
  for(const p of fx){c.globalAlpha=Math.max(0,1-p.t/p.max);circ(p.x-cx,p.y,Math.max(.5,p.r*(1.2-p.t/p.max)),p.c)}
  c.globalAlpha=1;
  hud();
  if(ban>0){c.fillStyle="rgba(7,6,12,.6)";c.fillRect(0,36,W,18);txt(banTxt,W/2,48,"#fff",8,"center")}
  if(est==="pausa")painel(["PAUSA","Enter: continuar   Esc: sair"]);
  if(est==="fim")painel(["FIM DE JOGO","Pontos "+pontos,"Enter: continuar   Esc: sair"]);
  if(est==="vitoria")painel(["LABORATÓRIO DESCONTAMINADO!","Pontos "+pontos+"   Recorde "+recorde,"Enter: jogar de novo   Esc: sair"]);
}
})();
