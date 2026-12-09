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
    const i=(y*w+x)*4;d[i]=128+nx*k*127;d[i+1]=128+ny*k*127;d[i+2]=128;d[i+3]=255;
  }
  g.putImageData(img,0,0);return c.toDataURL();
}
let nId=0;
function refratar(el,{raio,faixa=22,forca=-46}={}){
  if(!el)return;
  const id="lgf"+(++nId);
  const f=document.createElementNS(NS,"filter");f.id=id;f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width","100%");f.setAttribute("height","100%");f.setAttribute("color-interpolation-filters","sRGB");
  f.innerHTML=`<feImage result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${forca}" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="5" result="b"/><feColorMatrix in="b" type="saturate" values="1.7"/>`;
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
  if(ok&&!nId){refratar(document.querySelector(".top nav"));refratar(document.querySelector("#xt-fpb"),{faixa:14,forca:-34})}
}

/* ---------- brilho especular que segue o mouse ---------- */
const brilhos=[];
function especular(el){if(!el||el._lg)return;el._lg=1;el.classList.add("lg-spec");brilhos.push(el)}
let pend=false,mx=0,my=0;
addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;mx=e.clientX;my=e.clientY;if(pend)return;pend=true;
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

/* ---------- liga tudo ---------- */
function iniciar(){
  ["#xt-fpb",".top nav",".tabbar","#more-m","#tmore-m"].forEach(s=>especular(document.querySelector(s)));
  montaIndicadores();atualizaInd();ligaRefracao();
  R.classList.toggle("lg-solido",reduzT.matches);
}
reduzT.addEventListener?.("change",()=>{R.classList.toggle("lg-solido",reduzT.matches);ligaRefracao()});
if(document.readyState==="complete")iniciar();else addEventListener("load",iniciar);
document.fonts&&document.fonts.ready.then(atualizaInd);
})();
