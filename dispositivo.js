/* =============================================================
   DISPOSITIVO: o site reconhece se é celular, tablet ou computador
   (a detecção roda no <head>, em html[data-disp]) e se adapta:
   - celular: cabeçalho em uma linha só, busca abre num botão,
     cabeçalho some ao rolar para baixo e volta ao rolar para cima
   - celular e tablet: sem efeitos pesados (mais leve, sem travar)
   - textos certos para cada um: "toque" no celular/tablet,
     "clique" no computador
   ============================================================= */
(()=>{
"use strict";
const R=document.documentElement;
const disp=()=>R.dataset.disp||"pc";
const toque=()=>R.dataset.toque==="1";

/* ---------- botão de busca (celular) ---------- */
const hr=document.querySelector(".top .hr"),hs=document.querySelector(".hsearch"),inp=document.getElementById("hq");
if(hr&&hs&&!document.getElementById("busca-b")){
  const b=document.createElement("button");b.id="busca-b";b.type="button";b.className="tema-b busca-b";b.setAttribute("aria-label","Abrir busca");b.setAttribute("aria-expanded","false");
  b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
  hr.insertBefore(b,hr.querySelector(".tema-b"));
  const abre=v=>{R.classList.toggle("busca-on",v);b.setAttribute("aria-expanded",v);b.setAttribute("aria-label",v?"Fechar busca":"Abrir busca");if(v)setTimeout(()=>inp&&inp.focus(),60);else if(inp){inp.blur()}};
  b.onclick=()=>abre(!R.classList.contains("busca-on"));
  inp&&inp.addEventListener("keydown",e=>{if(e.key==="Escape")abre(false)});
  addEventListener("hashchange",()=>abre(false));
}

/* ---------- cabeçalho some ao rolar para baixo (celular) ---------- */
let ultY=scrollY,pedido=false;
addEventListener("scroll",()=>{
  if(pedido)return;pedido=true;
  requestAnimationFrame(()=>{pedido=false;
    const y=scrollY,d=y-ultY;
    if(disp()==="celular"&&!R.classList.contains("busca-on")){
      if(y<60||d<-6)R.classList.remove("top-some");
      else if(d>8)R.classList.add("top-some");
    }else R.classList.remove("top-some");
    ultY=y});
},{passive:true});

/* ---------- textos para cada dispositivo ---------- */
const PC=[[/\bNo celular, toque em dois itens da bancada\.\s?/g,""],[/\bNo celular, toque na pergunta e depois na resposta\./g,"Ou clique na pergunta e depois na resposta."],
  [/\bArraste para o lado no celular\./g,"Use a rodinha do mouse para passar."],[/Arraste para o lado/g,"Use as setas ou arraste para o lado"],
  [/\bToque (?=(nos?|nas?|num|numa|em|para|duas|uma|no cartão)\b)/g,"Clique "],[/\btoque (?=(nos?|nas?|num|numa|em|para|duas|uma)\b)/g,"clique "],[/\bToque para\b/g,"Clique para"]];
const TOQUE=[[/\bArraste cada pergunta até a resposta certa\. No celular, toque na pergunta e depois na resposta\./g,"Toque numa pergunta e depois na resposta certa. Se preferir, arraste com o dedo."],
  [/\bArraste um item sobre o outro para misturar\. No celular, toque em dois itens da bancada\./g,"Toque em dois itens da bancada para misturar."],
  [/\bArraste para o lado no celular\./g,"Deslize para o lado."],[/\bClique (?=(nos?|nas?|num|numa|em|para|duas|uma)\b)/g,"Toque "],[/\bclique (?=(nos?|nas?|num|numa|em|para|duas|uma)\b)/g,"toque "],[/\bpasse o mouse\b/gi,"toque"]];
const TAB=[[/\bNo celular, /g,"No tablet, "],[/\bno celular\b/g,"no tablet"]];
function adapta(raiz){
  const regras=toque()?(disp()==="tablet"?TOQUE.concat(TAB):TOQUE):PC;
  const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.nodeName)?2:1});
  let n;while(n=w.nextNode()){let t=n.nodeValue;if(t.length<5)continue;const o=t;for(const[r,s]of regras)t=t.replace(r,s);if(t!==o)n.nodeValue=t}
  raiz.querySelectorAll&&raiz.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>{for(const a of["placeholder","aria-label","title"]){let v=el.getAttribute(a);if(!v)continue;const o=v;for(const[r,s]of regras)v=v.replace(r,s);if(v!==o)el.setAttribute(a,v)}});
}
window.adaptaTexto=adapta;
let fila=new Set(),agendado=false;
const mo=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)fila.add(n);else if(n.nodeType===3&&n.parentNode)fila.add(n.parentNode);
  if(!agendado&&fila.size){agendado=true;requestAnimationFrame(()=>{agendado=false;const l=[...fila];fila.clear();for(const el of l)if(el.isConnected)adapta(el)})}});
mo.observe(document.body,{childList:true,subtree:true});
adapta(document.body);

/* placeholder da busca menor no celular */
const ph=()=>{if(inp)inp.placeholder=disp()==="celular"?"Buscar no site...":disp()==="tablet"?"Buscar: néfron, diluição...":"Buscar: néfron, diluição, SUS..."};ph();
/* quando gira o tablet/celular ou muda o tamanho da janela, recalcula */
addEventListener("disp",()=>{ph();adapta(document.body)});
})();
