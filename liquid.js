/* =============================================================
   LIQUID GLASS (seguindo as diretrizes da Apple)
   - Vidro só na camada de navegação e controles (cabeçalho, barra
     de baixo, menus, botão Foco, avisos). O conteúdo usa material
     comum, sem vidro, para não confundir a hierarquia.
   - Refração de verdade nas bordas (lente) com filtro SVG de
     deslocamento, onde o navegador suporta (Chrome/Edge no PC).
     Nos outros, vidro com desfoque e brilho nas bordas.
   - Brilho especular que acompanha o mouse.
   - Indicador em cápsula que "escorre" até a aba escolhida.
   - Respeita "reduzir transparência" e "reduzir movimento".
   ============================================================= */
(()=>{
"use strict";
const R=document.documentElement,NS="http://www.w3.org/2000/svg";
const reduzT=matchMedia("(prefers-reduced-transparency: reduce)");
const chromium=/Chrome\/\d+/.test(navigator.userAgent)&&!/Firefox|FxiOS|CriOS/.test(navigator.userAgent);

/* ---------- refração: mapa de deslocamento em forma de lente ---------- */
const svg=document.createElementNS(NS,"svg");svg.setAttribute("aria-hidden","true");svg.setAttribute("width","0");svg.setAttribute("height","0");
svg.style.cssText="position:absolute;width:0;height:0;overflow:hidden";document.body.appendChild(svg);
const defs=document.createElementNS(NS,"defs");svg.appendChild(defs);

function mapa(w,h,raio,faixa){
  /* cada pixel diz para onde "puxar" a imagem de trás: perto da borda puxa para dentro,
     como a borda grossa de uma lente; no meio não mexe */
  const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d"),img=g.createImageData(w,h),d=img.data;
  const hw=w/2,hh=h/2,r=Math.min(raio,hw,hh);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const px=x+.5-hw,py=y+.5-hh,qx=Math.abs(px)-(hw-r),qy=Math.abs(py)-(hh-r);
    let dist,nx,ny;
    if(qx>0&&qy>0){const l=Math.hypot(qx,qy)||1;dist=r-l;nx=qx/l*Math.sign(px);ny=qy/l*Math.sign(py)}
    else if(qx>qy){dist=r-qx;nx=Math.sign(px);ny=0}else{dist=r-qy;nx=0;ny=Math.sign(py)}
    let k=0;if(dist<faixa&&dist>=0){const t=1-dist/faixa;k=t*t*(3-2*t)}
    const i=(y*w+x)*4;d[i]=128+nx*k*127;d[i+1]=128+ny*k*127;d[i+2]=Math.min(255,k*340);d[i+3]=255;
  }
  g.putImageData(img,0,0);return c.toDataURL();
}
let nId=0;
function refratar(el,{raio,faixa=28,forca=-64}={}){
  if(!el)return;
  const id="lgf"+(++nId);
  const f=document.createElementNS(NS,"filter");f.id=id;f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width","100%");f.setAttribute("height","100%");f.setAttribute("color-interpolation-filters","sRGB");
  f.innerHTML=`<feImage result="m" preserveAspectRatio="none"/>
   <feDisplacementMap in="SourceGraphic" in2="m" scale="${forca}" xChannelSelector="R" yChannelSelector="G" result="dr"/>
   <feDisplacementMap in="SourceGraphic" in2="m" scale="${forca*1.09}" xChannelSelector="R" yChannelSelector="G" result="dg"/>
   <feDisplacementMap in="SourceGraphic" in2="m" scale="${forca*1.18}" xChannelSelector="R" yChannelSelector="G" result="db"/>
   <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>
   <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>
   <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/>
   <feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen" result="rgb"/>
   <feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="aro"/>
   <feGaussianBlur in="rgb" stdDeviation=".6" result="nitido"/>
   <feComposite in="nitido" in2="aro" operator="in" result="borda"/>
   <feGaussianBlur in="rgb" stdDeviation="7" result="fosco"/>
   <feMerge result="j"><feMergeNode in="fosco"/><feMergeNode in="borda"/></feMerge>
   <feColorMatrix in="j" type="saturate" values="1.8"/>`;
  defs.appendChild(f);
  const im=f.querySelector("feImage");
  let ultimo="";
  const atualiza=()=>{
    const r=el.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return;
    const rr=raio??(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0),chave=w+"x"+h+"x"+rr;if(chave===ultimo)return;ultimo=chave;
    im.setAttribute("width",w);im.setAttribute("height",h);im.setAttribute("href",mapa(w,h,rr,faixa));
    el.style.setProperty("--lg-refr",`url(#${id})`);el.classList.add("lg-refr");
  };
  atualiza();new ResizeObserver(atualiza).observe(el);
}
function ligaRefracao(){
  const ok=chromium&&R.dataset.disp==="pc"&&!reduzT.matches;
  R.classList.toggle("lg-lente",ok);
  if(ok&&!nId){refratar(document.querySelector(".top nav"));refratar(document.querySelector("#xt-fpb"),{faixa:16,forca:-40});refratar(document.querySelector("#more-m"),{faixa:20,forca:-50})}
}

/* ---------- brilho especular que segue o mouse ---------- */
const brilhos=[];
function especular(el){if(!el||el._lg)return;el._lg=1;el.classList.add("lg-spec");brilhos.push(el)}
let pend=false,mx=0,my=0;
addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"&&!e.pressure)return;mx=e.clientX;my=e.clientY;if(pend)return;pend=true;
  requestAnimationFrame(()=>{pend=false;for(const el of brilhos){if(!el.isConnected)continue;const r=el.getBoundingClientRect();
    el.style.setProperty("--lx",((mx-r.left)/r.width*100).toFixed(1)+"%");el.style.setProperty("--ly",((my-r.top)/r.height*100).toFixed(1)+"%")}})},{passive:true});

/* ---------- indicador em cápsula que escorre entre as abas ---------- */
function indicador(barra,sel){
  if(!barra)return;let ind=barra.querySelector(":scope>.lg-ind");
  if(!ind){ind=document.createElement("span");ind.className="lg-ind";ind.setAttribute("aria-hidden","true");barra.prepend(ind);if(getComputedStyle(barra).position==="static")barra.style.position="relative"}
  const move=()=>{const a=barra.querySelector(sel);if(!a||!a.offsetWidth){ind.style.opacity=0;return}
    const rb=barra.getBoundingClientRect(),ra=a.getBoundingClientRect(),x=ra.left-rb.left,y=ra.top-rb.top;
    const antes=parseFloat(ind.dataset.x||x),dx=Math.abs(x-antes);
    ind.style.opacity=1;ind.style.width=ra.width+"px";ind.style.height=ra.height+"px";ind.style.transform=`translate(${x}px,${y}px)`;ind.dataset.x=x;
    /* enquanto viaja, estica um pouco (efeito líquido) */
    if(dx>4&&!matchMedia("(prefers-reduced-motion: reduce)").matches)ind.animate([{scale:"1 1"},{scale:"1.12 .86",offset:.35},{scale:"1 1"}],{duration:520,easing:"ease-out"})};
  return move;
}
const movers=[];
function montaIndicadores(){
  movers.length=0;
  const hl=document.querySelector(".top .hl"),tb=document.querySelector(".tabbar");
  if(hl)movers.push(indicador(hl,".nl[aria-current=page]"));
  if(tb)movers.push(indicador(tb,":scope>[aria-current=page],:scope>.more>[aria-current=page]"));
}
const atualizaInd=()=>requestAnimationFrame(()=>movers.forEach(m=>m&&m()));
addEventListener("hashchange",()=>setTimeout(atualizaInd,30));
addEventListener("resize",atualizaInd);addEventListener("disp",()=>{ligaRefracao();atualizaInd()});

/* ---------- gotinha: arraste o dedo/mouse pela barra e a cápsula vai junto,
   esticando conforme a velocidade; ao soltar, abre a aba mais perto ---------- */
const calmo=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function gotinha(barra,itens){
  if(!barra||barra._gota)return;barra._gota=1;
  let ativo=false,ini=0,ultX=0,ultT=0,vel=0,arrastou=false,alvo=null;
  const ind=()=>barra.querySelector(":scope>.lg-ind");
  const perto=x=>{let m=null,d=1e9;for(const a of barra.querySelectorAll(itens)){if(!a.offsetWidth)continue;const r=a.getBoundingClientRect(),c=Math.abs(r.left+r.width/2-x);if(c<d){d=c;m=a}}return m};
  barra.addEventListener("pointerdown",e=>{if(e.button>0||calmo())return;ativo=true;arrastou=false;ini=ultX=e.clientX;ultT=e.timeStamp;vel=0});
  addEventListener("pointermove",e=>{if(!ativo)return;
    if(!arrastou&&Math.abs(e.clientX-ini)<8)return;
    const g=ind();if(!g)return;
    if(!arrastou){arrastou=true;g.classList.add("lg-arrasta");try{barra.setPointerCapture(e.pointerId)}catch(_){}}
    const dt=Math.max(1,e.timeStamp-ultT);vel=vel*.6+((e.clientX-ultX)/dt)*.4;ultX=e.clientX;ultT=e.timeStamp;
    const rb=barra.getBoundingClientRect(),w=g.offsetWidth,x=Math.min(rb.width-w,Math.max(0,e.clientX-rb.left-w/2));
    const est=Math.min(.45,Math.abs(vel)*.35);
    g.style.transition="width .5s var(--mola-suave),height .5s var(--mola-suave),opacity .3s";
    g.style.transform=`translate(${x}px,${parseFloat(g.style.transform.split(",")[1])||0}px)`;
    g.style.scale=`${1.14+est} ${1.14-est*.55}`;
    alvo=perto(e.clientX);barra.querySelectorAll(itens).forEach(a=>a.classList.toggle("lg-sob",a===alvo))},{passive:true});
  const fim=()=>{if(!ativo)return;ativo=false;const g=ind();
    barra.querySelectorAll(".lg-sob").forEach(a=>a.classList.remove("lg-sob"));
    if(!arrastou||!g)return;
    g.classList.remove("lg-arrasta");g.style.transition="";g.style.scale="";
    if(alvo&&alvo.getAttribute("aria-current")!=="page"){alvo.click()}else atualizaInd();
    /* o clique "de verdade" que o navegador manda depois de soltar é ignorado */
    const quiet=e=>{e.preventDefault();e.stopPropagation()};barra.addEventListener("click",quiet,{capture:true,once:true});setTimeout(()=>barra.removeEventListener("click",quiet,{capture:true}),60)};
  addEventListener("pointerup",fim);addEventListener("pointercancel",fim);
}

/* ---------- elasticidade: controles "afundam" ao tocar, esticam para o lado
   em que o dedo puxa e voltam com efeito de mola ---------- */
const CTRL="button,.btn,.nl,.tabbar>a,.menu a,.pill,.chip,.circ,.tema-b,.busca-b,[role=tab],.seg button";
let preso=null,px0=0,py0=0;
addEventListener("pointerdown",e=>{if(calmo()||e.button>0)return;const el=e.target.closest(CTRL);if(!el||el.closest("#cg,canvas"))return;
  preso=el;px0=e.clientX;py0=e.clientY;el._lgA?.cancel();
  el._lgA=el.animate([{scale:getComputedStyle(el).scale==="none"?"1":getComputedStyle(el).scale},{scale:".93"}],{duration:160,easing:"cubic-bezier(.2,.8,.2,1)",fill:"forwards"})},{passive:true});
addEventListener("pointermove",e=>{if(!preso)return;const dx=e.clientX-px0,dy=e.clientY-py0,r=preso.getBoundingClientRect();
  const sx=Math.max(-.12,Math.min(.12,dx/Math.max(80,r.width)*.5)),sy=Math.max(-.12,Math.min(.12,dy/Math.max(60,r.height)*.5));
  preso._lgA?.cancel();preso.style.scale=`${(.93+Math.abs(sx)-Math.abs(sy)*.4).toFixed(3)} ${(.93+Math.abs(sy)-Math.abs(sx)*.4).toFixed(3)}`;
  preso.style.transformOrigin=`${dx<0?"100%":dx>0?"0%":"50%"} ${dy<0?"100%":dy>0?"0%":"50%"}`},{passive:true});
const solta=()=>{const el=preso;if(!el)return;preso=null;const de=el.style.scale||getComputedStyle(el).scale;el.style.scale="";el._lgA?.cancel();
  el._lgA=el.animate([{scale:de==="none"?".93":de},{scale:"1.05 .97",offset:.35},{scale:".985 1.01",offset:.65},{scale:"1"}],{duration:520,easing:"ease-out"});
  el._lgA.onfinish=()=>{el.style.transformOrigin=""}};
addEventListener("pointerup",solta);addEventListener("pointercancel",solta);

/* ---------- liga tudo ---------- */
function iniciar(){
  ["#xt-fpb",".top nav",".tabbar","#more-m","#tmore-m"].forEach(s=>especular(document.querySelector(s)));
  montaIndicadores();atualizaInd();ligaRefracao();
  gotinha(document.querySelector(".top .hl"),".nl");gotinha(document.querySelector(".tabbar"),":scope>a,:scope>.more>button");
  R.classList.toggle("lg-solido",reduzT.matches);
}
reduzT.addEventListener?.("change",()=>{R.classList.toggle("lg-solido",reduzT.matches);ligaRefracao()});
if(document.readyState==="complete")iniciar();else addEventListener("load",iniciar);
document.fonts&&document.fonts.ready.then(atualizaInd);
})();
