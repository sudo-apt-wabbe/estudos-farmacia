/* =============================================================
   APP: navegação, páginas e simulado.
   O conteúdo (resumos, questões, glossário...) fica em conteudo.js
   ============================================================= */
/* (sem bloco externo: extras.js usa estas funções) */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const view=$("#view");

/* ícones */
const IC={sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',lua:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',inicio:'<path d="M4 11 12 4l8 7v9H4Z"/><path d="M10 20v-5h4v5"/>',livro:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',prova:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="m9 12 2 2 4-4"/>',agenda:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',mais:'<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>',busca:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',gloss:'<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>',corpo:'<circle cx="12" cy="5" r="2.5"/><path d="M12 8v7M8 10h8M12 15l-3 6M12 15l3 6"/>',atomo:'<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',nota:'<path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',coracao:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',celula:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',frasco:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',mente:'<path d="M9 21v-3a6 6 0 1 1 8-5.7V15h-2v3h-3v3"/>',casa:'<path d="M4 11 12 4l8 7v9H4Z"/><path d="M12 12v5M9.5 14.5h5"/>',folha:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',ok:'<path d="m5 12 5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chev:'<path d="m6 9 6 6 6-6"/>',seta:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const ico=(k,c="i")=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||""}</svg>`;
document.querySelectorAll("[data-ico]").forEach(e=>e.insertAdjacentHTML("afterbegin",ico(e.dataset.ico)));

/* dados salvos no navegador */
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const KF="estudos-yaya-v1",KD="estudos-yaya-dados";
let feito=load(KF,{});
const dados=Object.assign({notas:{},cards:{},res:{},ev:[],xq:{},hist:[],last:null,sel:null,dif:2},load(KD,{}));
const salvar=()=>{try{localStorage.setItem(KF,JSON.stringify(feito));localStorage.setItem(KD,JSON.stringify(dados))}catch(e){}};

/* ajudantes de conteúdo */
const byId=id=>D.find(d=>d.id===id);
const topicos=d=>[...d.topicos.map((t,i)=>({...t,k:d.id+":"+i})),...(dados.res[d.id]||[]).map(t=>({t:t.t,r:t.r,p:[],dica:"",k:d.id+":"+t.id,meu:t.id}))];
const pct=d=>{const t=topicos(d);return t.length?Math.round(t.filter(x=>feito[x.k]).length/t.length*100):0};
const cartoes=d=>[...d.cards.map(c=>({q:c[0],a:c[1]})),...(dados.cards[d.id]||[]).map(c=>({q:c.q,a:c.a,meu:c.id}))];
const QS={},GEN={};for(const n in BANCO)QS[NOME2ID[n]||n]=BANCO[n];for(const n in GERADORES)GEN[NOME2ID[n]||n]=GERADORES[n];
const nomeMat=k=>byId(k)?.nome||k;
const fixas=k=>[...(QS[k]||[]),...(dados.xq[k]||[])].map(q=>({...q,m:k}));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pdate=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const hoje=()=>ymd(new Date());
const dias=s=>Math.round((pdate(s)-pdate(hoje()))/864e5);
const MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const emDias=n=>n===0?"hoje":n===1?"amanhã":n<0?"passou":`em ${n} dias`;
const proximos=()=>dados.ev.filter(e=>dias(e.d)>=0).sort((a,b)=>a.d.localeCompare(b.d));
function animar(){requestAnimationFrame(()=>requestAnimationFrame(()=>{$$("[data-w]").forEach(i=>i.style.width=i.dataset.w+"%");$$("[data-off]").forEach(c=>c.style.strokeDashoffset=c.dataset.off)}))}
const ring=(p,r=40)=>{const L=2*Math.PI*r;return `<svg viewBox="0 0 ${2*r+12} ${2*r+12}"><circle class="t" cx="${r+6}" cy="${r+6}" r="${r}"/><circle class="v" cx="${r+6}" cy="${r+6}" r="${r}" stroke-dasharray="${L}" stroke-dashoffset="${L}" data-off="${L*(1-p/100)}"/></svg>`};

/* =================== figuras interativas =================== */
function montarFig(box,key,compacto){
  const f=FIG[key];if(!f){box.innerHTML="";return}
  box.innerHTML=`${compacto?'<div class="note">Imagem interativa: toque nas partes</div>':""}${f.svg}<div class="parts">${Object.entries(f.p).map(([k,v])=>`<button data-k="${k}">${v[0]}</button>`).join("")}</div><p class="cap"><b>${f.t}</b><span class="soft">Toque numa parte para ver o nome e a função.</span></p>`;
  const svg=box.querySelector("svg");
  const on=k=>{svg.classList.add("dim");svg.querySelectorAll(".part").forEach(p=>p.classList.toggle("on",p.dataset.p===k));box.querySelectorAll(".parts button").forEach(b=>b.classList.toggle("on",b.dataset.k===k));const c=box.querySelector(".cap");c.innerHTML=`<b>${f.p[k][0]}</b><span class="soft">${f.p[k][1]}</span>`;c.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:300,easing:"ease-out"})};
  svg.addEventListener("click",e=>{const p=e.target.closest(".part");if(p)on(p.dataset.p)});
  svg.addEventListener("pointerover",e=>{const p=e.target.closest(".part");if(p&&e.pointerType==="mouse")on(p.dataset.p)});
  box.querySelector(".parts").addEventListener("click",e=>{const b=e.target.closest("button");if(b)on(b.dataset.k)});
}

/* =================== busca =================== */
let abrir=null,glq="";
function indice(){
  const out=[];
  for(const d of D){topicos(d).forEach((t,i)=>out.push({t:t.t,s:"Resumo · "+d.nome,k:norm(t.t+" "+t.r+" "+t.p.join(" ")),go:{r:d.id,tab:"res",i}}));
    cartoes(d).forEach(c=>out.push({t:c.q,s:"Flashcard · "+d.nome,k:norm(c.q+" "+c.a),go:{r:d.id,tab:"flash"}}))}
  for(const g of GLOSSARIO)out.push({t:g[0],s:"Glossário · "+(byId(g[1])?.nome||""),k:norm(g[0]+" "+g[2]),go:{r:"glossario",q:g[0]}});
  for(const k in FIG)out.push({t:FIG[k].t,s:["agua","co2","benzeno"].includes(k)?"Moléculas":"Corpo humano",k:norm(FIG[k].t+" "+Object.values(FIG[k].p).flat().join(" ")),go:{r:["agua","co2","benzeno"].includes(k)?"moleculas":"corpo",fig:k}});
  return out;
}
function ir(go){abrir=go;if(go.q)glq=go.q;if(location.hash.slice(1)===go.r)rota();else location.hash=go.r}

/* =================== páginas =================== */
const P={};
P.inicio=()=>{
  const h=new Date().getHours(),saud=h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  const tot=D.reduce((a,d)=>a+topicos(d).length,0),ok=D.reduce((a,d)=>a+topicos(d).filter(t=>feito[t.k]).length,0),p=tot?Math.round(ok/tot*100):0;
  const last=dados.last,menor=[...D].sort((a,b)=>pct(a)-pct(b))[0],prx=proximos()[0],ult=dados.hist[0];
  const nCards=D.reduce((a,d)=>a+cartoes(d).length,0),nQ=D.reduce((a,d)=>a+fixas(d.id).length,0);
  view.innerHTML=`<div class="ola"><h1>${saud}, ${esc((window.CONTA&&CONTA.nome())||"Yaya")}.</h1><p>Escolha por onde começar. Tudo de Farmácia está aqui.</p></div>
  <div class="banners">
   <a class="banner banner-p glass" href="#${esc(last?last.r:menor.id)}" id="cont"><div><span class="etq">${last?"Continuar de onde parei":"Sugestão para começar"}</span><h1>${esc(last?last.l:menor.nome)}</h1><p>${esc(last?last.s:"É a disciplina com menos assuntos revisados.")}</p>
    <div class="bprog"><span>Progresso geral</span><span class="bar"><i data-w="${p}"></i></span><b style="color:#fff">${p}%</b></div><span class="bbtn">Continuar ${ico("seta")}</span></div><span class="bnum" aria-hidden="true">${p}%</span></a>
   <section class="banner glass fb" id="fb" aria-label="Enviar sugestão"></section>
   <div class="banners-lado">
    <a class="banner glass" href="#agenda"><div><span class="etq">Próxima prova</span><h2>${prx?esc(prx.t):"Nenhuma prova marcada"}</h2><p>${prx?`${pdate(prx.d).getDate()} de ${MES[pdate(prx.d).getMonth()]} · <b style="color:var(--ink)">${emDias(dias(prx.d))}</b>`:"Marque na agenda para ver a contagem aqui."}</p></div><span class="bic">${ico("agenda")}</span></a>
    <a class="banner glass" href="#simulado"><div><span class="etq">Simulado</span><h2>${ult?`Última nota: ${nf(ult.nota,1)}`:"Teste o que você sabe"}</h2><p>${ult?"Faça outro e tente bater sua nota.":"Questões com cronômetro e gabarito comentado."}</p></div><span class="bic">${ico("prova")}</span></a>
   </div></div>
  <div class="benef glass">
   <div>${ico("ok")}<span><b>${ok} de ${tot}</b><span>assuntos revisados</span></span></div>
   <div>${ico("livro")}<span><b>${D.length}</b><span>disciplinas</span></span></div>
   <div>${ico("nota")}<span><b>${nCards}</b><span>flashcards</span></span></div>
   <div>${ico("prova")}<span><b>${nQ}+</b><span>questões no simulado</span></span></div></div>
  <div class="circulos">${[["simulado","prova","Simulado"],["agenda","agenda","Agenda"],["glossario","gloss","Glossário"],["corpo","corpo","Corpo humano"],["moleculas","atomo","Moléculas"],["anotacoes","nota","Anotações"]].map(t=>`<a class="circ glass" href="#${t[0]}">${ico(t[1])}${t[2]}</a>`).join("")}</div>
  <div class="sec"><h2>Disciplinas</h2><a class="btn g sm" href="#disciplinas">Ver todas</a></div>
  <div class="grid st">${D.map(cardDisc).join("")}</div>
  ${window.LAB&&LAB.liberado()?`<section class="lab-home" id="lab-home"><div class="sec"><h2>${ico("frasco")} Laboratório de Misturas</h2><span class="lab-segredo">Segredo desbloqueado</span></div><p class="soft" style="margin:-6px 0 14px">Arraste um item sobre o outro para misturar. No celular, toque em dois itens da bancada.</p><div id="lab-box"></div></section>`:""}`;
  if($("#lab-box"))LAB.render($("#lab-box"),{esc,ico,embutido:true});
  if(last)$("#cont").onclick=e=>{if(last.go){e.preventDefault();ir(last.go)}};
  feedback();
  animar();
};
/* painel de sugestões: abre uma issue já preenchida no repositório do GitHub (ou manda pelo WhatsApp) */
const REPO="https://github.com/sudo-apt-wabbe/yaya-simulado";
function feedback(){
  const box=$("#fb");if(!box)return;
  const TIPOS=["Nova função","Conteúdo ou questão","Encontrei um erro","Visual"];let tipo=TIPOS[0];
  box.innerHTML=`<div class="fb-top"><span class="etq">Sugestões</span>${ico("nota","i fb-ic")}</div>
   <h2>O que podemos melhorar no site?</h2>
   <div class="fb-tipos" role="group" aria-label="Tipo de sugestão">${TIPOS.map((t,k)=>`<button class="chip" aria-pressed="${k===0}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>
   <label class="fb-campo"><span class="sr">Sua sugestão</span><textarea id="fb-txt" rows="4" maxlength="1500" placeholder="Ex.: queria flashcards de farmacologia, ou a questão 3 de química está com a resposta errada..."></textarea></label>
   <div class="fb-bts"><button class="btn" id="fb-gh">${ico("seta")} Enviar pelo GitHub</button><button class="btn g" id="fb-wa">Enviar pelo WhatsApp</button></div>
   <p class="fb-nota">No GitHub a sugestão vira um pedido no repositório do site (precisa de uma conta gratuita lá). Pelo WhatsApp, você escolhe para quem mandar.</p>`;
  box.querySelectorAll(".fb-tipos .chip").forEach(b=>b.onclick=()=>{tipo=b.dataset.t;box.querySelectorAll(".fb-tipos .chip").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  const txt=box.querySelector("#fb-txt");
  const pronto=()=>{const t=txt.value.trim();if(t.length<5){txt.focus();txt.classList.remove("fb-err");void txt.offsetWidth;txt.classList.add("fb-err");return null}return t};
  const quem=()=>(window.CONTA&&CONTA.nome())||"";
  box.querySelector("#fb-gh").onclick=()=>{const t=pronto();if(!t)return;
    const titulo=`[${tipo}] ${t.replace(/\s+/g," ").slice(0,60)}${t.length>60?"…":""}`;
    const corpo=`**Tipo:** ${tipo}\n\n**Sugestão:**\n${t}\n\n---\n${quem()?`Enviado por: ${quem()}\n`:""}Enviado pelo site em ${new Date().toLocaleDateString("pt-BR")}`;
    window.open(`${REPO}/issues/new?title=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}`,"_blank","noopener");obrigado()};
  box.querySelector("#fb-wa").onclick=()=>{const t=pronto();if(!t)return;
    window.open(`https://wa.me/?text=${encodeURIComponent(`Sugestão para o site Estudos de Farmácia (${tipo}):\n${t}`)}`,"_blank","noopener");obrigado()};
  function obrigado(){const n=document.createElement("p");n.className="fb-obg";n.textContent="Obrigado! Se a janela não abriu, verifique se o navegador bloqueou pop-ups.";box.querySelector(".fb-obg")?.remove();box.querySelector(".fb-bts").after(n);txt.value=""}
}
/* busca no cabeçalho, em todas as páginas */
{const q=$("#hq"),res=$("#hres");let idx=null;
 q.addEventListener("focus",()=>idx=indice());
 q.addEventListener("input",()=>{idx=idx||indice();const n=norm(q.value.trim());if(n.length<2){res.classList.add("hide");return}
   const hits=idx.filter(x=>x.k.includes(n)||norm(x.t).includes(n)).slice(0,8);
   res.classList.remove("hide");res.innerHTML=hits.length?hits.map(x=>`<a href="#" data-i="${idx.indexOf(x)}">${esc(x.t)}<small>${esc(x.s)}</small></a>`).join(""):'<p class="soft" style="padding:10px;margin:0">Nada encontrado. Tente outra palavra.</p>'});
 res.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();res.classList.add("hide");q.value="";q.blur();ir(idx[+a.dataset.i].go)});
 q.addEventListener("keydown",e=>{if(e.key==="Escape"){res.classList.add("hide");q.blur()}if(e.key==="Enter"){res.querySelector("a")?.click()}});
 document.addEventListener("click",e=>{if(!e.target.closest(".hsearch"))res.classList.add("hide")});}
const evHTML=e=>{const d=pdate(e.d),n=dias(e.d);return `<div class="ev"><span class="d">${d.getDate()}<small>${MES[d.getMonth()].slice(0,3)}</small></span><span><b>${esc(e.t)}</b><span>${esc(e.tipo)}${e.disc?" · "+esc(nomeMat(e.disc)):""}</span></span><span class="cnt">${emDias(n)}</span></div>`};
const cardDisc=(d,i)=>`<a class="card glass" style="--i:${i}" href="#${d.id}"><span class="ic">${ico(d.ic)}</span><h3>${esc(d.nome)}</h3><p>${esc(d.desc)}</p><span class="meta">${topicos(d).length} assuntos · ${cartoes(d).length} flashcards · ${fixas(d.id).length+(GEN[d.id]?" +":"")} questões</span><span class="bar"><i data-w="${pct(d)}"></i></span></a>`;

P.disciplinas=()=>{view.innerHTML=`<div class="head"><h1>Disciplinas</h1><p>Escolha uma para ver resumos, esquema, flashcards, questões e suas anotações.</p></div><div class="grid st">${D.map(cardDisc).join("")}</div>`;animar()};

/* ----- página de uma disciplina ----- */
function pDisc(d){
  const tabs=[["res","Resumos"],["mapa","Esquema"],["flash","Flashcards"],["q","Questões"],["nota","Anotações"]].concat(d.calc?[["calc","Calculadoras"]]:[]);
  let tab=abrir?.tab||"res";const ia=abrir?.i;abrir=null;
  view.innerHTML=`<div class="dh"><span class="ic">${ico(d.ic)}</span><div style="flex:1"><h1 style="font-size:clamp(28px,4vw,40px)">${esc(d.nome)}</h1><p>${esc(d.desc)} <b id="dp" style="color:var(--ink)">${pct(d)}%</b> revisado.</p></div><a class="btn g sm" href="#disciplinas">Todas</a></div>
  <div class="tabs" role="tablist">${tabs.map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="${t[0]===tab}">${t[1]}</button>`).join("")}</div><div id="tp"></div>`;
  const show=t=>{tab=t;$$(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t));const box=$("#tp");box.className="panel";void box.offsetWidth;T[t](d,box,ia);
    dados.last={r:d.id,l:d.nome,s:tabs.find(x=>x[0]===t)[1],go:{r:d.id,tab:t}};salvar()};
  $(".tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)show(b.dataset.t)});
  show(tab);
}
const T={};
T.res=(d,box,ia)=>{
  const ts=topicos(d);
  box.innerHTML=ts.map((t,i)=>`<details class="topic glass st" style="--i:${i}" ${i===ia?"open":""} data-i="${i}"><summary><span class="ck${feito[t.k]?" on":""}">${feito[t.k]?ico("ok"):""}</span><h3>${esc(t.t)} ${t.meu?'<span class="mine">seu</span>':""}</h3>${ico("chev","i chev")}</summary>
   <div class="body"><p style="white-space:pre-wrap">${t.meu?esc(t.r):t.r}</p>${t.p.length?`<ul>${t.p.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${t.dica?`<p class="tip"><b>Dica:</b> ${t.dica}</p>`:""}
   <div class="row"><label class="done"><input type="checkbox" data-k="${t.k}"${feito[t.k]?" checked":""}> Já revisei este assunto</label>${t.meu?`<button class="btn g sm" data-del="${t.meu}">Apagar</button>`:""}</div></div></details>`).join("")+
  `<details class="glass pad imp" style="margin-top:14px"><summary>Adicionar um resumo seu</summary><label class="f" for="nt">Título</label><input id="nt"><label class="f" for="nr">Texto</label><textarea id="nr" rows="5"></textarea><div class="row" style="margin-top:10px"><button class="btn" id="addr">Salvar resumo</button></div></details>`;
  if(ia!=null)setTimeout(()=>box.querySelector(`[data-i="${ia}"]`)?.scrollIntoView({behavior:"smooth",block:"center"}),300);
  box.onchange=e=>{const c=e.target.closest("input[data-k]");if(!c)return;if(c.checked)feito[c.dataset.k]=1;else delete feito[c.dataset.k];salvar();
    const ck=c.closest("details").querySelector(".ck");ck.classList.toggle("on",c.checked);ck.innerHTML=c.checked?ico("ok"):"";$("#dp").textContent=pct(d)+"%"};
  box.onclick=e=>{const b=e.target.closest("[data-del]");if(b){dados.res[d.id]=(dados.res[d.id]||[]).filter(x=>x.id!==b.dataset.del);salvar();T.res(d,box)}
    if(e.target.id==="addr"){const t=$("#nt").value.trim(),r=$("#nr").value.trim();if(!t||!r)return;(dados.res[d.id]=dados.res[d.id]||[]).push({id:uid(),t,r});salvar();T.res(d,box)}};
};
T.mapa=(d,box)=>{const m=MAPAS[d.id]||[];box.innerHTML=`<div class="mm"><div class="mmc">${esc(d.nome)}</div>${m.map((b,i)=>`<div class="br glass" style="--i:${i}"><h4>${esc(b[0])}</h4><ul>${b[1].map((x,j)=>`<li style="--j:${j}">${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div><p class="note" style="margin-top:12px">Esquema para revisar a disciplina de uma vez. Os detalhes estão em Resumos.</p>`};
T.flash=(d,box)=>{
  const cs=cartoes(d);
  box.innerHTML=`<p class="note">Toque no cartão para ver a resposta. Arraste para o lado ou use os botões.</p>
  <div class="deck" id="deck" tabindex="0">${cs.map(c=>`<div class="flip" role="button" tabindex="0" aria-label="Flashcard: ${esc(c.q)}"><span class="in"><span class="f"><small>Pergunta ${c.meu?'· <span class="mine">seu</span>':""}</small><strong>${esc(c.q)}</strong></span><span class="f b"><small>Resposta</small><strong>${esc(c.a)}</strong>${c.meu?`<button class="btn g sm" data-del="${c.meu}" style="align-self:flex-start;margin-top:auto">Apagar</button>`:""}</span></span></div>`).join("")}</div>
  <div class="row"><button class="btn g sm" id="fp">Anterior</button><button class="btn g sm" id="fn">Próximo</button><button class="btn g sm" id="fm">Embaralhar</button></div>
  <div class="glass pad" style="margin-top:16px"><h3>Criar flashcard</h3><div class="form2"><div><label class="f" for="cq">Pergunta</label><input id="cq"></div><div><label class="f" for="ca">Resposta</label><input id="ca"></div><button class="btn" id="cadd">Adicionar</button></div></div>`;
  const deck=$("#deck"),passo=s=>deck.scrollBy({left:s*(deck.firstElementChild?.offsetWidth+14||300),behavior:"smooth"});
  deck.onclick=e=>{const del=e.target.closest("[data-del]");if(del){e.stopPropagation();dados.cards[d.id]=(dados.cards[d.id]||[]).filter(x=>x.id!==del.dataset.del);salvar();T.flash(d,box);return}const f=e.target.closest(".flip");if(f)f.classList.toggle("on")};
  deck.onkeydown=e=>{if(e.key==="ArrowRight")passo(1);if(e.key==="ArrowLeft")passo(-1);if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("flip")){e.preventDefault();e.target.classList.toggle("on")}};
  $("#fp").onclick=()=>passo(-1);$("#fn").onclick=()=>passo(1);
  $("#fm").onclick=()=>{[...deck.children].sort(()=>Math.random()-.5).forEach(c=>{c.classList.remove("on");deck.appendChild(c)});deck.scrollTo({left:0,behavior:"smooth"})};
  $("#cadd").onclick=()=>{const q=$("#cq").value.trim(),a=$("#ca").value.trim();if(!q||!a)return;(dados.cards[d.id]=dados.cards[d.id]||[]).push({id:uid(),q,a});salvar();T.flash(d,box)};
};
T.q=(d,box)=>{const n=fixas(d.id).length;box.innerHTML=`<div class="glass pad"><h3>Treinar ${esc(d.nome)}</h3><p class="soft" style="margin-top:6px">${n} questões fixas${GEN[d.id]?" e questões com números sorteados a cada prova":""}. Usa a dificuldade escolhida no simulado (agora: <b style="color:var(--ink)">${NV[dados.dif]}</b>).</p><div class="row"><button class="btn a" id="go10">Fazer 10 questões</button><a class="btn g" href="#simulado">Abrir o simulado completo</a></div></div>`;
  $("#go10").onclick=()=>{location.hash="simulado";setTimeout(()=>iniciar(montar([d.id],dados.dif,10),dados.dif),30)}};
T.nota=(d,box)=>notaBox(box,d.id,`Anotações de ${d.nome}`);
function notaBox(box,k,titulo,append){
  const html=`<div class="glass pad"><div class="row" style="justify-content:space-between"><h3>${esc(titulo)}</h3><span class="saved" data-s="${esc(k)}">Salvo</span></div><textarea rows="8" data-n="${esc(k)}" style="margin-top:10px" placeholder="Escreva aqui. Salva sozinho.">${esc(dados.notas[k]||"")}</textarea></div>`;
  if(append)box.insertAdjacentHTML("beforeend",html);else box.innerHTML=html;
  let t;box.oninput=e=>{const a=e.target.closest("[data-n]");if(!a)return;dados.notas[a.dataset.n]=a.value;clearTimeout(t);t=setTimeout(()=>{salvar();const s=box.querySelector(`[data-s="${CSS.escape(a.dataset.n)}"]`);s.classList.add("on");setTimeout(()=>s.classList.remove("on"),1200)},400)};
}
T.calc=(d,box)=>{
  box.innerHTML=`<div class="calcs">
  <div class="calc glass pad"><h3>Regra de três (dose → volume)</h3><label class="f" for="r1">mg no frasco</label><input id="r1" type="number" inputmode="decimal" value="250"><label class="f" for="r2">em quantos mL</label><input id="r2" type="number" inputmode="decimal" value="5"><label class="f" for="r3">Dose prescrita (mg)</label><input id="r3" type="number" inputmode="decimal" value="400"><div class="out" id="ro"></div></div>
  <div class="calc glass pad"><h3>Diluição (C1·V1 = C2·V2)</h3><label class="f" for="c1">C1: concentração inicial</label><input id="c1" type="number" inputmode="decimal" value="10"><label class="f" for="c2">C2: concentração desejada</label><input id="c2" type="number" inputmode="decimal" value="2"><label class="f" for="v2">V2: volume final (mL)</label><input id="v2" type="number" inputmode="decimal" value="100"><div class="out" id="co"></div></div>
  <div class="calc glass pad"><h3>Gotejamento de soro</h3><label class="f" for="gv">Volume (mL)</label><input id="gv" type="number" inputmode="decimal" value="500"><label class="f" for="gt">Tempo (horas)</label><input id="gt" type="number" inputmode="decimal" value="8"><div class="out" id="go"></div></div>
  <div class="calc glass pad"><h3>Dose por peso</h3><label class="f" for="pm">Dose (mg/kg/dia)</label><input id="pm" type="number" inputmode="decimal" value="50"><label class="f" for="pp">Peso (kg)</label><input id="pp" type="number" inputmode="decimal" value="20"><label class="f" for="pn">Tomadas por dia</label><select id="pn"><option>1</option><option>2</option><option selected>3</option><option>4</option></select><div class="out" id="po"></div></div>
  </div><p class="note" style="margin-top:12px">Ferramenta de estudo para conferir exercícios. Não use para decidir doses reais.</p>`;
  const v=id=>parseFloat($("#"+id).value),f=x=>isFinite(x)?nf(x,2):"—";
  const up=()=>{$("#ro").innerHTML=`${f(v("r3")*v("r2")/v("r1"))} mL<small>${f(v("r3"))} × ${f(v("r2"))} ÷ ${f(v("r1"))}</small>`;
    const v1=v("c2")*v("v2")/v("c1");$("#co").innerHTML=`V1 = ${f(v1)} mL<small>Pegue ${f(v1)} mL da solução inicial e complete com ${f(v("v2")-v1)} mL de diluente.</small>`;
    const g=v("gv")/(v("gt")*3);$("#go").innerHTML=`${f(Math.round(g))} gotas/min<small>${f(g)} exatas · ${f(Math.round(v("gv")/v("gt")))} microgotas/min</small>`;
    const dia=v("pm")*v("pp");$("#po").innerHTML=`${f(dia/v("pn"))} mg por tomada<small>${f(dia)} mg por dia, divididos em ${v("pn")} vezes</small>`};
  box.oninput=up;up();
};

/* ----- agenda ----- */
let calM=null,calSel=null;
P.agenda=()=>{
  if(!calM){const n=new Date();calM=new Date(n.getFullYear(),n.getMonth(),1)}calSel=calSel||hoje();
  view.innerHTML=`<div class="head"><h1>Agenda</h1><p>Marque provas, trabalhos e dias de estudo. As próximas aparecem na página inicial.</p></div>
  <div class="calw"><div class="glass pad"><div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn g sm" id="mp" aria-label="Mês anterior">‹</button><h3 id="mt"></h3><button class="btn g sm" id="mn" aria-label="Próximo mês">›</button></div><div id="cal"></div></div>
  <div style="display:grid;gap:16px"><div class="glass pad"><h3 id="dt"></h3><div id="dl" style="margin-top:6px"></div>
   <label class="f" for="et">Título</label><input id="et" placeholder="Ex.: Prova de Fisiologia">
   <div class="form2" style="grid-template-columns:1fr 1fr;margin-top:0"><div><label class="f" for="ety">Tipo</label><select id="ety"><option>Prova</option><option>Trabalho</option><option>Estudo</option><option>Outro</option></select></div><div><label class="f" for="ed">Disciplina</label><select id="ed"><option value="">Nenhuma</option>${D.map(d=>`<option value="${d.id}">${esc(d.nome)}</option>`).join("")}</select></div></div>
   <div class="row" style="margin-top:12px"><button class="btn" id="eadd">Adicionar neste dia</button></div></div>
  <div class="glass pad"><h3>Próximos</h3><div id="up" style="margin-top:6px"></div></div></div></div>`;
  const draw=dir=>{
    const y=calM.getFullYear(),m=calM.getMonth(),ini=new Date(y,m,1).getDay(),nd=new Date(y,m+1,0).getDate(),prev=new Date(y,m,0).getDate();
    $("#mt").textContent=MES[m][0].toUpperCase()+MES[m].slice(1)+" de "+y;
    let cells=["D","S","T","Q","Q","S","S"].map(w=>`<div class="wd">${w}</div>`).join("");
    const tot=Math.ceil((ini+nd)/7)*7;for(let i=0;i<tot;i++){const dt=new Date(y,m,i-ini+1),k=ymd(dt),evs=dados.ev.filter(e=>e.d===k);
      cells+=`<button data-d="${k}" class="${dt.getMonth()!==m?"o ":""}${k===hoje()?"hj ":""}${k===calSel?"sel":""}" aria-label="${dt.getDate()} de ${MES[dt.getMonth()]}${evs.length?", "+evs.length+" evento(s)":""}">${dt.getDate()}${evs.length?`<span class="dots">${evs.slice(0,3).map(e=>`<i class="${e.tipo==="Prova"?"p":""}"></i>`).join("")}</span>`:""}</button>`}
    const c=$("#cal");c.className="cal slide";c.style.setProperty("--dir",dir||1);void c.offsetWidth;c.innerHTML=cells;
    const sd=pdate(calSel),evs=dados.ev.filter(e=>e.d===calSel);
    $("#dt").textContent=`${sd.getDate()} de ${MES[sd.getMonth()]}`;
    $("#dl").innerHTML=evs.length?evs.map(e=>`<div class="ev"><span><b>${esc(e.t)}</b><span>${esc(e.tipo)}${e.disc?" · "+esc(nomeMat(e.disc)):""}</span></span><button class="del" data-x="${e.id}" aria-label="Apagar">${ico("x")}</button></div>`).join(""):'<p class="soft" style="margin:0">Nada neste dia.</p>';
    const up=proximos();$("#up").innerHTML=up.length?up.slice(0,8).map(evHTML).join(""):'<p class="soft" style="margin:0">Nenhum evento futuro.</p>';
  };
  $("#mp").onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()-1,1);draw(-1)};
  $("#mn").onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()+1,1);draw(1)};
  $("#cal").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;calSel=b.dataset.d;const d=pdate(calSel);if(d.getMonth()!==calM.getMonth()){calM=new Date(d.getFullYear(),d.getMonth(),1)}draw(0)};
  $("#dl").addEventListener("click",e=>{const x=e.target.closest("[data-x]");if(!x)return;dados.ev=dados.ev.filter(v=>v.id!==x.dataset.x);salvar();draw(0)});
  $("#eadd").onclick=()=>{const t=$("#et").value.trim();if(!t){$("#et").focus();return}dados.ev.push({id:uid(),d:calSel,t,tipo:$("#ety").value,disc:$("#ed").value});salvar();$("#et").value="";draw(0)};
  draw(0);
};

/* ----- glossário ----- */
let glf="";
P.glossario=()=>{
  view.innerHTML=`<div class="head"><h1>Glossário</h1><p>${GLOSSARIO.length} termos das disciplinas, em ordem alfabética.</p>
  <label class="search glass">${ico("busca")}<input id="gq" type="search" placeholder="Buscar termo" aria-label="Buscar termo"></label></div>
  <div class="chips" id="gf" style="margin-bottom:16px"><button class="chip" data-f="" aria-pressed="${!glf}">Todas</button>${D.map(d=>`<button class="chip" data-f="${d.id}" aria-pressed="${glf===d.id}">${esc(d.nome)}</button>`).join("")}</div><div id="gl" class="gl"></div>`;
  const q=$("#gq");q.value=glq;glq="";
  const draw=()=>{const n=norm(q.value.trim()),l=GLOSSARIO.filter(g=>(!glf||g[1]===glf)&&(!n||norm(g[0]+" "+g[2]).includes(n))).sort((a,b)=>a[0].localeCompare(b[0],"pt"));
    $("#gl").innerHTML=l.length?l.map((g,i)=>`<div class="glass st" style="--i:${Math.min(i,14)}"><b>${esc(g[0])}</b><p>${esc(g[2])}</p><a class="note" href="#${g[1]}">${esc(byId(g[1])?.nome||"")}</a></div>`).join(""):'<p class="soft">Nenhum termo encontrado.</p>'};
  q.oninput=draw;$("#gf").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;glf=b.dataset.f;$$("#gf .chip").forEach(c=>c.setAttribute("aria-pressed",c===b));draw()};draw();
};

/* ----- corpo humano e moléculas ----- */
function atlas(titulo,sub,keys,extra){
  let cur=abrir?.fig&&keys.includes(abrir.fig)?abrir.fig:keys[0];abrir=null;
  view.innerHTML=`<div class="head"><h1>${titulo}</h1><p>${sub}</p></div><div class="tabs" id="at">${keys.map(k=>`<button data-k="${k}" aria-selected="${k===cur}">${esc(extra&&k===extra.k?extra.n:FIG[k].t.split(" (")[0])}</button>`).join("")}</div><div id="ab"></div>`;
  const draw=k=>{cur=k;$$("#at button").forEach(b=>b.setAttribute("aria-selected",b.dataset.k===k));const ab=$("#ab");ab.className="panel";void ab.offsetWidth;
    if(extra&&k===extra.k){extra.f(ab);return}
    ab.innerHTML=`<div class="atlas"><div class="glass pad fig" id="fg"></div><div class="glass pad"><h3>${esc(FIG[k].t)}</h3><p class="soft" style="margin-top:6px">Toque nas partes do desenho ou nos nomes. O desenho é simplificado para estudo.</p><div id="rel"></div></div></div>`;
    montarFig($("#fg"),k);
    const rel=D.flatMap(d=>fixas(d.id).filter(q=>q.img===k).map(q=>q.p)).slice(0,4);
    $("#rel").innerHTML=rel.length?`<p style="margin:14px 0 6px;font-weight:600">Cai em questões como</p><ul style="margin:0;padding-left:18px">${rel.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`:"";
    dados.last={r:location.hash.slice(1),l:FIG[k].t,s:titulo,go:{r:location.hash.slice(1),fig:k}};salvar()};
  $("#at").onclick=e=>{const b=e.target.closest("button");if(b)draw(b.dataset.k)};draw(cur);
}
P.corpo=()=>atlas("Corpo humano","Órgãos e células para explorar. Toque para ver o nome e a função de cada parte.",["coracao","pulmao","rim","neuronio","celula"]);
P.moleculas=()=>atlas("Moléculas e tabela periódica","Moléculas que mais aparecem nas provas e a tabela periódica completa.",["tabela","agua","co2","benzeno"],{k:"tabela",n:"Tabela periódica",f:tabela});
const ELS=ELEMENTOS.split(";").map((s,i)=>{const p=s.split(",");return {z:i+1,s:p[0],n:p[1],m:p.slice(2).join(",")}});
function posEl(z){if(z===1)return[1,1];if(z===2)return[1,18];if(z<=18){const p=z<=10?2:3,o=z-(p===2?2:10);return[p,o<=2?o:o+10]}if(z<=36)return[4,z-18];if(z<=54)return[5,z-36];
  if(z<=56)return[6,z-54];if(z<=71)return[9,z-57+3];if(z<=86)return[6,z-68];if(z<=88)return[7,z-86];if(z<=103)return[10,z-89+3];return[7,z-100]}
const FAM={1:"Metais alcalinos",2:"Metais alcalinoterrosos",13:"Família do boro",14:"Família do carbono",15:"Família do nitrogênio",16:"Calcogênios",17:"Halogênios",18:"Gases nobres"};
function catEl(z){const[p,g]=posEl(z);if(z===1)return"Ametal";if(p===9)return"Lantanídeo";if(p===10)return"Actinídeo";if([2,10,18,36,54,86,118].includes(z))return"Gás nobre";if([9,17,35,53,85,117].includes(z))return"Halogênio";if([5,14,32,33,51,52].includes(z))return"Semimetal";if([6,7,8,15,16,34].includes(z))return"Ametal";if(g===1)return"Metal alcalino";if(g===2)return"Metal alcalinoterroso";if(g>=3&&g<=12)return"Metal de transição";return"Outro metal"}
function tabela(box){
  const grid=[];ELS.forEach(e=>{const[p,g]=posEl(e.z);grid.push({...e,p,g})});
  box.innerHTML=`<div class="glass pad"><div id="eld" style="min-height:110px"></div></div><div class="glass pad" style="margin-top:14px"><div class="scroll"><div class="pt" id="pt">${grid.map(e=>`<button data-z="${e.z}" class="${NA_FARMACIA[e.s]?"m":""}" style="grid-row:${e.p>=9?e.p+1:e.p};grid-column:${e.g}" aria-label="${esc(e.n)}"><small>${e.z}</small>${e.s}</button>`).join("")}<div class="gap" style="grid-row:8"></div></div></div><p class="note" style="margin-top:8px">Elementos com sublinhado azul têm uso conhecido na farmácia. Arraste para o lado no celular.</p></div>`;
  const sel=z=>{const e=ELS[z-1],[p,g]=posEl(z);$$("#pt button").forEach(b=>b.classList.toggle("on",+b.dataset.z===z));
    $("#eld").innerHTML=`<div class="el"><div class="sy" style="animation:none" key="${z}"><small>${z}</small>${e.s}</div><div><h3 style="font-size:22px">${esc(e.n)}</h3><p class="soft" style="margin:4px 0">${catEl(z)} · massa ${e.m} u · ${p>=9?"período "+(p===9?6:7):"período "+p}${p<9?" · grupo "+g:""}${FAM[g]&&z!==1&&p<9?" ("+FAM[g]+")":""}</p>${NA_FARMACIA[e.s]?`<p style="margin:0"><b>Na farmácia:</b> ${esc(NA_FARMACIA[e.s])}</p>`:""}</div></div>`;
    $("#eld .sy").animate([{transform:"scale(.85)",opacity:0},{transform:"none",opacity:1}],{duration:300,easing:"cubic-bezier(.2,.8,.2,1)"})};
  $("#pt").onclick=e=>{const b=e.target.closest("[data-z]");if(b)sel(+b.dataset.z)};sel(11);
}

/* ----- anotações ----- */
P.laboratorio=()=>LAB.render(view,{esc,ico});
P.anotacoes=()=>{view.innerHTML=`<div class="head"><h1>Anotações</h1><p>Um bloco para cada disciplina e um geral. Salva sozinho neste navegador.</p></div><div id="nb" style="display:grid;gap:14px"></div>`;
  const nb=$("#nb");notaBox(nb,"geral","Geral");D.forEach(d=>notaBox(nb,d.id,d.nome,true))};

/* =================== SIMULADO =================== */
const S={fase:"setup",prova:[],resp:[],marc:[],atual:0,fim:0,inicio:0,tick:null,erradas:[],dif:2};
const DIF=[null,{niveis:[1],min:3,d:"Conceitos básicos e definições. 3 minutos por questão."},{niveis:[1,2],min:2,d:"Básico e intermediário, com cálculos simples. 2 minutos por questão."},{niveis:[2,3],min:1.5,d:"Aplicação de conceitos e cálculos com várias etapas. 1 min 30 s por questão."},{niveis:[3,4],min:1,d:"Casos da prática farmacêutica e cálculos de rotina. 1 minuto por questão."}];
const NV=["","Fácil","Médio","Difícil","Profissional"],L="ABCDE";
const mats=()=>[...new Set([...D.map(d=>d.id),...Object.keys(dados.xq)])];
if(!dados.sel)dados.sel=D.map(d=>d.id);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mix=q=>{const o=shuffle(q.alt.map((_,i)=>i));return {...q,alt:o.map(i=>q.alt[i]),certa:o.indexOf(q.certa)}};
const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return (h?h+":"+pad(m):m)+":"+pad(s%60)};
function montar(sel,dif,N){
  const nv=DIF[dif].niveis,listas=sel.map(m=>{const l=fixas(m).filter(q=>nv.includes(q.n||2));
    for(const g of GEN[m]||[]){const ok=g.niveis.filter(x=>nv.includes(x));if(ok.length)for(let k=0;k<4;k++)l.push({...g.f(),n:Math.max(...ok),m,gen:1})}return shuffle(l)});
  const out=[];let i=0;while(out.length<N&&listas.some(l=>l.length)){const l=listas[i++%listas.length];if(l.length)out.push(l.pop())}
  if(out.length<N){const r=shuffle(sel.flatMap(fixas).filter(q=>!out.some(o=>o.p===q.p)));while(out.length<N&&r.length)out.push(r.pop())}
  return shuffle(out).map(mix);
}
function iniciar(lista,dif){
  if(!lista.length)return;clearInterval(S.tick);
  Object.assign(S,{fase:"prova",prova:lista,resp:lista.map(()=>null),marc:lista.map(()=>false),atual:0,inicio:Date.now(),dif});
  S.fim=dados.crono===false?0:Date.now()+DIF[dif].min*60000*lista.length;
  if(S.fim)S.tick=setInterval(updT,500);
  dados.last={r:"simulado",l:"Simulado",s:"Prova em andamento"};salvar();
  if(location.hash.slice(1)==="simulado")P.simulado();
}
function updT(){const left=S.fim-Date.now(),t=$("#timer");if(t){t.textContent=fmt(left);t.classList.toggle("low",left<60000)}if(left<=0){clearInterval(S.tick);const c=$("#confirm");if(c.open)c.close();terminar(true)}}
P.simulado=()=>{document.body.classList.toggle("inexam",S.fase==="prova");if(S.fase==="prova")return simProva(true);if(S.fase==="res")return simRes();simSetup()};
function simSetup(){
  view.innerHTML=`<div class="head"><h1>Simulado</h1><p>Escolha as disciplinas, a dificuldade e quantas questões. Cálculos e química sorteiam números novos a cada prova.</p></div>
  <div class="simset"><div style="display:grid;gap:16px"><div class="glass pad"><h3>Disciplinas</h3><div class="chips" id="sm" style="margin-top:10px"></div><div class="row" style="margin-top:10px"><button class="btn g sm" id="sa">Todas</button><button class="btn g sm" id="sn">Limpar</button></div></div>
   <a class="glass pad ia-cta" href="#criar-ia"><span class="ia-cta-ic">${ico("frasco")}</span><span><b>Criar matéria com IA</b><small>O ChatGPT cria as questões e o gabarito chega escondido.</small></span>${ico("seta")}</a>
   <details class="glass pad imp"><summary>Importar questões suas</summary>
    <p class="soft" style="margin:6px 0">Cole as questões ou abra um arquivo .txt. A linha com * é a certa. Nível e Imagem são opcionais. Separe as questões com uma linha em branco.</p>
<pre>Matéria: Fisiologia humana
Nível: 2
P: Qual hormônio aumenta a glicemia?
A) Insulina
*B) Glucagon
C) Ocitocina
Explicação: O glucagon libera glicose do fígado.</pre>
    <p class="note">Nível: 1 fácil, 2 médio, 3 difícil, 4 profissional. Imagem: coracao, pulmao, rim, neuronio, celula, agua, co2 ou benzeno. Se o nome da matéria for igual ao de uma disciplina, as questões entram nela.</p>
    <textarea id="paste" rows="7" aria-label="Questões para importar"></textarea>
    <div class="row" style="margin-top:10px"><button class="btn" id="imp">Importar</button><label class="btn g">Abrir .txt<input type="file" id="file" accept=".txt,text/plain" class="hide"></label></div>
    <p class="note" id="pm" aria-live="polite" style="margin-top:8px"></p><div class="chips" id="mine"></div></details></div>
  <div class="glass pad"><h3>Dificuldade</h3><div class="seg" id="seg" style="margin-top:10px"><span class="pl" id="pl"></span>${[1,2,3,4].map(i=>`<button data-d="${i}">${NV[i]}</button>`).join("")}</div><p class="soft" id="dd" style="margin:10px 0 0;min-height:3em;font-size:15px"></p>
   <h3 style="margin-top:16px">Questões</h3><div class="row" style="flex-wrap:nowrap"><input type="range" id="qn" min="5" max="30" value="${dados.qn||10}" style="border:0;background:none;padding:0" aria-label="Número de questões"><b id="qv" style="font:700 26px 'Inter Tight';min-width:2ch;text-align:right"></b></div>
   <label class="done"><input type="checkbox" id="cr" ${dados.crono===false?"":"checked"}> Cronômetro <span class="note" id="ti"></span></label>
   <div class="row" style="margin-top:12px"><button class="btn a" id="go" style="padding:12px 26px">Começar simulado</button></div><p class="note" id="wn"></p><div id="hi" style="margin-top:10px"></div></div></div>`;
  const draw=()=>{
    $("#sm").innerHTML=mats().map(m=>`<button class="sch" data-m="${esc(m)}" aria-pressed="${dados.sel.includes(m)}">${esc(nomeMat(m))}<small>${fixas(m).length} questões${GEN[m]?" + sorteadas":""}${byId(m)?"":" · importada"}</small></button>`).join("");
    $$("#seg button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.d===dados.dif));$("#pl").style.transform=`translateX(calc(${dados.dif-1} * (100% + 4px)))`;
    $("#dd").textContent=DIF[dados.dif].d;$("#qv").textContent=$("#qn").value;
    $("#ti").textContent=$("#cr").checked?`(${fmt(DIF[dados.dif].min*60000*+$("#qn").value)} no total)`:"";
    $("#go").disabled=!dados.sel.length;$("#wn").textContent=dados.sel.length?"":"Escolha pelo menos uma disciplina.";
    $("#mine").innerHTML=Object.keys(dados.xq).map(k=>`<span class="chip" style="display:inline-flex;align-items:center;gap:4px">${esc(nomeMat(k))}: ${dados.xq[k].length} suas<button class="del" style="width:28px;height:28px" data-dx="${esc(k)}" aria-label="Apagar">${ico("x")}</button></span>`).join("");
    $("#hi").innerHTML=dados.hist.length?`<p class="note" style="margin:8px 0 4px">Últimos simulados</p>`+dados.hist.slice(0,5).map(x=>`<div class="ev"><span><b>${nf(x.nota,1)}</b><span>${esc(x.d)} · ${esc(NV[x.l]||"")} · ${+x.q} questões</span></span></div>`).join(""):"";
  };
  $("#sm").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;const m=b.dataset.m;dados.sel=dados.sel.includes(m)?dados.sel.filter(x=>x!==m):[...dados.sel,m];salvar();draw()};
  $("#sa").onclick=()=>{dados.sel=mats();salvar();draw()};$("#sn").onclick=()=>{dados.sel=[];salvar();draw()};
  $("#seg").onclick=e=>{const b=e.target.closest("button");if(b){dados.dif=+b.dataset.d;salvar();draw()}};
  $("#qn").oninput=()=>{dados.qn=+$("#qn").value;salvar();draw()};$("#cr").onchange=()=>{dados.crono=$("#cr").checked;salvar();draw()};
  $("#go").onclick=()=>iniciar(montar(dados.sel,dados.dif,+$("#qn").value),dados.dif);
  $("#imp").onclick=()=>{const{out,erros}=parse($("#paste").value);let n=0;for(const k in out){dados.xq[k]=[...(dados.xq[k]||[]),...out[k]];n+=out[k].length;if(!dados.sel.includes(k))dados.sel.push(k)}salvar();
    $("#pm").textContent=n?`${n} questão(ões) importada(s).`+(erros?` ${erros} não entraram: confira P:, as alternativas e o * na certa.`:""):"Nenhuma questão encontrada. Confira o formato do exemplo.";if(n)$("#paste").value="";draw()};
  $("#file").onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{$("#paste").value=String(rd.result);$("#pm").textContent=`Arquivo ${f.name} carregado. Confira e toque em Importar.`};rd.readAsText(f)};
  $("#mine").onclick=e=>{const b=e.target.closest("[data-dx]");if(!b)return;delete dados.xq[b.dataset.dx];dados.sel=dados.sel.filter(x=>mats().includes(x));salvar();draw()};
  draw();
}
/* ===== Criar matéria com IA =====
   O site monta um prompt para o ChatGPT (ou outra IA) com uma tabela de
   palavras-código sorteada na hora: a IA escreve a resposta certa como
   uma palavra (ex.: "cravo"), e só o site sabe qual letra ela representa. */
const K_IA="estudos-yaya-ia";
const PALAVRAS="alecrim arruda babosa boldo calendula camomila canela cravo gengibre guaco hortela jasmim lavanda lirio malva manjericao melissa orquidea papoula rosa salvia tulipa violeta girassol acafrao anis cidreira louro menta tomilho urtiga valeriana verbena begonia dalia gerbera hibisco azaleia magnolia lotus".split(" ");
const iaLer=()=>{try{return JSON.parse(localStorage.getItem(K_IA))||[]}catch(e){return[]}};
const iaGravar=l=>{try{localStorage.setItem(K_IA,JSON.stringify(l.slice(0,12)))}catch(e){}};
function iaPrompt(m,assuntos,n,nivel){
  const id=Math.random().toString(36).slice(2,6).toUpperCase();
  const cod=Array.from({length:n},()=>shuffle(PALAVRAS.slice()).slice(0,4));
  const niv=nivel?`todas no nível ${nivel} (${NV[nivel]})`:"misture os níveis 1 (fácil), 2 (médio), 3 (difícil) e 4 (profissional)";
  const tabela=cod.map((w,i)=>`#${i+1}: A=${w[0]} B=${w[1]} C=${w[2]} D=${w[3]}`).join("\n");
  const txt=`Você vai criar ${n} questões de múltipla escolha para um simulado de faculdade de Farmácia, em português do Brasil.

Matéria: ${m}
${assuntos?`Assuntos e conteúdo de base:\n${assuntos}\n`:""}
Regras:
- Cada questão tem exatamente 4 alternativas (A, B, C, D) e só uma correta.
- Conteúdo correto e atual, no nível de graduação; ${niv}.
- Varie a posição da resposta certa entre A, B, C e D.
- A resposta certa NÃO pode ser escrita como letra. Use a TABELA DE CÓDIGOS abaixo: na linha "R:" escreva só a palavra que corresponde à letra certa daquela questão.
- Não marque a alternativa certa de nenhum outro jeito (sem negrito, sem asterisco, sem comentários).
- As explicações vão todas no final, depois da linha === EXPLICAÇÕES ===, sem citar a letra.
- Responda SOMENTE com um único bloco de código no formato abaixo, sem nenhum texto antes ou depois.

TABELA DE CÓDIGOS (use só para escrever as linhas R:)
${tabela}

FORMATO:
\`\`\`
PEDIDO: ${id}
MATÉRIA: ${m}
#1
N: (nível de 1 a 4)
P: (pergunta)
A) ...
B) ...
C) ...
D) ...
R: (palavra da tabela)
#2
...
=== EXPLICAÇÕES ===
#1 E: (explicação curta)
#2 E: ...
\`\`\``;
  const l=iaLer();l.unshift({id,m,cod,n,t:Date.now()});iaGravar(l);
  return {id,txt};
}
function iaLerResposta(txt){
  const linhas=txt.replace(/```[a-z]*/gi,"").split(/\r?\n/).map(s=>s.trim());
  const pend=iaLer();let id=(txt.match(/PEDIDO\s*:\s*([A-Z0-9]{3,8})/i)||[])[1];
  const ped=pend.find(p=>id&&p.id===id.toUpperCase())||(!id&&pend[0]);
  if(!ped)return{erro:id?`Não achei o pedido ${id} neste navegador. Gere o prompt de novo aqui no site.`:"Não encontrei o código do pedido. Cole o bloco inteiro que a IA devolveu."};
  const m=((txt.match(/MAT[ÉE]RIA\s*:\s*(.+)/i)||[])[1]||ped.m).trim().slice(0,80);
  const qs={},exp={};let cur=null,emExp=false;
  for(const l of linhas){let x;
    if(/^=+\s*EXPLICA/i.test(l)){emExp=true;continue}
    if(emExp){if(x=l.match(/^#\s*(\d+)\s*(?:E\s*:|:|-|\))?\s*(.+)/i))exp[+x[1]]=x[2].replace(/^E\s*:\s*/i,"");continue}
    if(x=l.match(/^#\s*(\d+)\s*$/)){cur=qs[+x[1]]={alt:[]};continue}
    if(!cur)continue;
    if(x=l.match(/^N\s*:\s*(\d)/i))cur.n=Math.min(4,Math.max(1,+x[1]));
    else if(x=l.match(/^P\s*:\s*(.+)/i))cur.p=x[1];
    else if(x=l.match(/^([A-D])\s*[\)\.\-:]\s*(.+)/))cur.alt["ABCD".indexOf(x[1])]=x[2];
    else if(x=l.match(/^R\s*:\s*(.+)/i))cur.r=norm(x[1]).replace(/[^a-z]/g,"");
    else if(cur.p&&!cur.alt.length)cur.p+=" "+l;
  }
  const out=[];let ruins=0;
  for(const k of Object.keys(qs)){const q=qs[k],w=ped.cod[+k-1];
    let certa=w?w.indexOf(q.r):-1;
    if(certa<0&&/^[a-d]$/.test(q.r||""))certa="abcd".indexOf(q.r);
    if(!q.p||q.alt.filter(Boolean).length!==4||certa<0){ruins++;continue}
    out.push({n:q.n||2,p:q.p,alt:q.alt,certa,exp:exp[+k]||"",ia:1});
  }
  return{m,out,ruins,id:ped.id};
}
P["criar-ia"]=()=>{
  const minhas=Object.keys(dados.xq);
  view.innerHTML=`<div class="head"><h1>Criar matéria com IA</h1><p>O site prepara um pedido para o ChatGPT (ou Gemini, Copilot...). A IA cria as questões e você cola de volta aqui. O gabarito vem em código: só o site sabe ler, então ninguém vê as respostas antes.</p></div>
  <div class="ia">
   <section class="glass pad ia-passo"><span class="ia-n">1</span><div><h3>O que você quer estudar?</h3>
    <label class="ia-l">Matéria<input id="ia-m" list="ia-ml" maxlength="80" placeholder="Ex.: Farmacologia, Microbiologia, Bioquímica..."><datalist id="ia-ml">${D.map(d=>`<option value="${esc(d.nome)}">`).join("")}${minhas.map(k=>`<option value="${esc(nomeMat(k))}">`).join("")}</datalist></label>
    <label class="ia-l">Assuntos ou resumo da aula <small>(opcional, mas deixa as questões mais certeiras)</small><textarea id="ia-a" rows="4" maxlength="6000" placeholder="Ex.: antibióticos betalactâmicos, mecanismo de ação, resistência bacteriana..."></textarea></label>
    <div class="ia-linha"><label class="ia-l">Quantas questões<select id="ia-q">${[5,10,15,20,25,30].map(n=>`<option ${n===10?"selected":""}>${n}</option>`).join("")}</select></label>
     <label class="ia-l">Nível<select id="ia-nv"><option value="0">Misturado</option>${[1,2,3,4].map(i=>`<option value="${i}">${NV[i]}</option>`).join("")}</select></label></div>
    <button class="btn a" id="ia-gera">Gerar pedido para a IA</button><p class="note" id="ia-e1"></p></div></section>
   <section class="glass pad ia-passo" id="ia-p2" aria-disabled="true"><span class="ia-n">2</span><div><h3>Cole o pedido na IA</h3>
    <p class="soft">Copie o pedido, abra a IA que preferir, cole e envie. Ela vai devolver um bloco de código. <b>Copie o bloco sem ler</b> (use o botão de copiar do próprio bloco).</p>
    <pre class="ia-prompt" id="ia-pr">O pedido aparece aqui depois do passo 1.</pre>
    <div class="row"><button class="btn" id="ia-cp" disabled>Copiar pedido</button><a class="btn g" href="https://chatgpt.com/" target="_blank" rel="noopener">Abrir ChatGPT</a><a class="btn g" href="https://gemini.google.com/" target="_blank" rel="noopener">Abrir Gemini</a><a class="btn g" href="https://copilot.microsoft.com/" target="_blank" rel="noopener">Abrir Copilot</a></div></div></section>
   <section class="glass pad ia-passo"><span class="ia-n">3</span><div><h3>Cole aqui o que a IA respondeu</h3>
    <textarea id="ia-r" rows="6" aria-label="Resposta da IA" placeholder="Cole aqui o bloco inteiro, começando em PEDIDO:"></textarea>
    <div class="row"><button class="btn a" id="ia-add">Adicionar ao site</button></div><div id="ia-ok" aria-live="polite"></div></div></section>
   <section class="glass pad"><h3>Suas matérias e questões</h3><div id="ia-minhas"></div></section>
  </div>`;
  const minhasHTML=()=>{const ks=Object.keys(dados.xq);$("#ia-minhas").innerHTML=ks.length?`<div class="ia-lista">${ks.map(k=>`<div class="ia-mat"><span><b>${esc(nomeMat(k))}</b><small>${dados.xq[k].length} questões${byId(k)?" · junto da disciplina":""}</small></span><button class="btn sm g" data-tr="${esc(k)}">Treinar</button><button class="del" data-ap="${esc(k)}" aria-label="Apagar ${esc(nomeMat(k))}">${ico("x")}</button></div>`).join("")}</div>`:`<p class="soft">Ainda nenhuma. As matérias que você criar com a IA aparecem aqui e no simulado.</p>`};
  minhasHTML();
  let prompt="";
  $("#ia-gera").onclick=()=>{const m=$("#ia-m").value.trim();if(m.length<2){$("#ia-e1").textContent="Escreva o nome da matéria.";$("#ia-m").focus();return}$("#ia-e1").textContent="";
    const r=iaPrompt(m,$("#ia-a").value.trim(),+$("#ia-q").value,+$("#ia-nv").value);prompt=r.txt;
    $("#ia-pr").textContent=prompt;$("#ia-cp").disabled=false;$("#ia-p2").setAttribute("aria-disabled","false");$("#ia-p2").scrollIntoView({behavior:"smooth",block:"start"})};
  $("#ia-cp").onclick=async()=>{try{await navigator.clipboard.writeText(prompt);$("#ia-cp").textContent="Copiado!"}catch(e){const s=getSelection(),rg=document.createRange();rg.selectNodeContents($("#ia-pr"));s.removeAllRanges();s.addRange(rg);$("#ia-cp").textContent="Selecionado: use Ctrl+C"}setTimeout(()=>$("#ia-cp").textContent="Copiar pedido",2200)};
  $("#ia-add").onclick=()=>{const t=$("#ia-r").value;const ok=$("#ia-ok");if(t.trim().length<20){ok.innerHTML=`<p class="ia-msg ia-ruim">Cole a resposta da IA primeiro.</p>`;return}
    const r=iaLerResposta(t);if(r.erro){ok.innerHTML=`<p class="ia-msg ia-ruim">${esc(r.erro)}</p>`;return}
    if(!r.out.length){ok.innerHTML=`<p class="ia-msg ia-ruim">Não consegui ler nenhuma questão. Confira se colou o bloco inteiro, do PEDIDO até as explicações.</p>`;return}
    const d=D.find(x=>norm(x.nome)===norm(r.m)),k=d?d.id:r.m;
    dados.xq[k]=[...(dados.xq[k]||[]),...r.out];if(!dados.sel.includes(k))dados.sel.push(k);salvar();
    iaGravar(iaLer().filter(p=>p.id!==r.id));$("#ia-r").value="";minhasHTML();
    ok.innerHTML=`<div class="ia-msg ia-bom"><b>${r.out.length} questões de ${esc(nomeMat(k))} adicionadas!</b>${r.ruins?`<span>${r.ruins} vieram incompletas e ficaram de fora.</span>`:""}<button class="btn a sm" id="ia-jogar">Responder agora</button></div>`;
    $("#ia-jogar").onclick=()=>{location.hash="simulado";iniciar(shuffle(r.out.map(q=>({...q,m:k}))).map(mix),dados.dif)}};
  $("#ia-minhas").onclick=e=>{const tr=e.target.closest("[data-tr]"),ap=e.target.closest("[data-ap]");
    if(tr){const k=tr.dataset.tr;location.hash="simulado";iniciar(shuffle(fixas(k).filter(q=>dados.xq[k].some(x=>x.p===q.p))).slice(0,20).map(mix),dados.dif)}
    if(ap){const k=ap.dataset.ap;delete dados.xq[k];dados.sel=dados.sel.filter(x=>x!==k);salvar();minhasHTML()}};
};

function parse(txt){
  const out={},achar=s=>{const n=norm(s.trim());const d=D.find(d=>norm(d.nome)===n||d.id===n)||D.find(d=>Object.entries(NOME2ID).some(([k,v])=>v===d.id&&norm(k)===n));return d?d.id:s.trim().slice(0,80)};
  let m="Minhas questões",nv=2,img,q=null,erros=0;
  const fecha=()=>{if(!q)return;if(q.p&&q.alt.length>=2&&q.certa!=null)(out[m]=out[m]||[]).push(q);else erros++;q=null};
  const nivel=s=>{s=norm(s.trim());const d=parseInt(s);if(d>=1&&d<=4)return d;return s.startsWith("f")?1:s.startsWith("m")?2:s.startsWith("d")?3:s.startsWith("p")?4:2};
  const fig=s=>{s=norm(s.trim()).replace("₂","2");return FIG[s]?s:undefined};
  for(const raw of txt.split(/\r?\n/)){const l=raw.trim();let x;
    if(!l){fecha();continue}
    if(x=l.match(/^mat[ée]ria\s*:\s*(.+)/i)){fecha();m=achar(x[1]);nv=2;img=undefined}
    else if(x=l.match(/^n[íi]vel\s*:\s*(.+)/i)){nv=nivel(x[1]);if(q)q.n=nv}
    else if(x=l.match(/^imagem\s*:\s*(.+)/i)){if(q)q.img=fig(x[1]);else img=fig(x[1])}
    else if(x=l.match(/^(p|pergunta)\s*:\s*(.+)/i)){fecha();q={n:nv,p:x[2],alt:[],certa:null,exp:"",img}}
    else if(q&&(x=l.match(/^(\*?)\s*([A-Ea-e])\)\s*(.+)/))){if(q.alt.length<5){if(x[1])q.certa=q.alt.length;q.alt.push(x[3])}}
    else if(q&&(x=l.match(/^explica[çc][ãa]o\s*:\s*(.+)/i)))q.exp=x[1];
    else if(q&&!q.alt.length)q.p+="\n"+l}
  fecha();return{out,erros};
}
function simProva(anim){
  const q=S.prova[S.atual];
  if(!$("#qc")){view.innerHTML=`<div class="exam"><div class="glass pad qcard" id="qc"><div id="qw"></div><div class="qnav"><button class="btn g" id="pv">Anterior</button><button class="btn g" id="mark">Revisar depois</button><button class="btn r" id="nx">Próxima</button></div></div>
    <aside class="glass sheet"><h3 style="margin-bottom:8px">Cartão-resposta</h3><div id="sheet"></div><button class="btn a fin" id="fin" style="width:100%;margin-top:12px">Entregar prova</button></aside></div>`;
    $("#pv").onclick=()=>go(S.atual-1);$("#nx").onclick=()=>S.atual<S.prova.length-1?go(S.atual+1):pedir();
    $("#mark").onclick=()=>{S.marc[S.atual]=!S.marc[S.atual];simProva(false)};$("#fin").onclick=pedir;
    $("#sheet").onclick=e=>{const s=e.target.closest(".srow");if(s)go(+s.dataset.n)};
    $("#qw").onclick=e=>{const o=e.target.closest(".opt");if(!o)return;const i=+o.dataset.i;S.resp[S.atual]=S.resp[S.atual]===i?null:i;simProva(false)};anim=true}
  if(anim){const w=$("#qw");w.innerHTML=`<div class="qm"><span class="tag">Questão ${S.atual+1} de ${S.prova.length}</span><span class="tag">${esc(nomeMat(q.m))}${q.gen?" · números sorteados":""}</span><span class="tag a">${NV[q.n||2]}</span>${S.fim?`<span class="timer" id="timer">${fmt(S.fim-Date.now())}</span>`:""}</div>
    <div class="bar" style="margin-bottom:16px"><i id="pb"></i></div><div class="qb${FIG[q.img]?" wf":""}"><div><p class="qt">${esc(q.p)}</p><div class="opts" id="opts" role="radiogroup"></div></div>${FIG[q.img]?'<div class="fig glass pad" id="qf" style="align-self:start"></div>':""}</div>`;
    w.classList.remove("swap");void w.offsetWidth;w.classList.add("swap");if(FIG[q.img])montarFig($("#qf"),q.img,true)}
  $("#opts").innerHTML=q.alt.map((a,i)=>`<button class="opt" role="radio" style="--i:${i};${anim?"":"animation:none"}" aria-checked="${S.resp[S.atual]===i}" data-i="${i}"><span class="b">${L[i]}</span><span>${esc(a)}</span></button>`).join("");
  $("#pb").style.width=(S.resp.filter(x=>x!==null).length/S.prova.length*100)+"%";
  $("#pv").disabled=S.atual===0;$("#nx").textContent=S.atual===S.prova.length-1?"Entregar":"Próxima";$("#mark").textContent=S.marc[S.atual]?"Desmarcar":"Revisar depois";
  $("#sheet").innerHTML=S.prova.map((p,n)=>`<button class="srow${n===S.atual?" cur":""}${S.resp[n]!==null?" dn":""}" data-n="${n}" aria-label="Questão ${n+1}"><span class="n">${n+1}</span>${p.alt.map((_,i)=>`<span class="dot${S.resp[n]===i?" on":""}">${L[i]}</span>`).join("")}${S.marc[n]?'<span class="flag"></span>':""}</button>`).join("");
  if(anim)$("#sheet .cur")?.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});
}
const go=n=>{if(n>=0&&n<S.prova.length&&n!==S.atual){S.atual=n;simProva(true)}};
function pedir(){const v=S.resp.filter(x=>x===null).length,m=S.marc.filter(Boolean).length;$("#ct").textContent=(v?`Você deixou ${v} em branco. `:"Todas respondidas. ")+(m?`${m} marcada(s) para revisar.`:"");try{$("#confirm").showModal()}catch(e){terminar(false)}}
$("#cn").onclick=()=>$("#confirm").close();$("#cy").onclick=()=>{$("#confirm").close();terminar(false)};
document.addEventListener("keydown",e=>{if(S.fase!=="prova"||location.hash.slice(1)!=="simulado"||$("#confirm").open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  const k=e.key.toUpperCase(),i=L.indexOf(k);if(k.length===1&&i>=0&&i<S.prova[S.atual].alt.length){S.resp[S.atual]=i;simProva(false)}else if(e.key==="ArrowRight")$("#nx")?.click();else if(e.key==="ArrowLeft")$("#pv")?.click()});
function terminar(tempo){
  clearInterval(S.tick);S.fase="res";S.tempo=tempo;S.usado=Date.now()-S.inicio;
  S.ok=S.prova.map((q,i)=>S.resp[i]===q.certa);const ac=S.ok.filter(Boolean).length;S.nota=ac/S.prova.length*10;
  dados.hist.unshift({d:new Date().toLocaleDateString("pt-BR"),l:S.dif,q:S.prova.length,nota:S.nota});dados.hist=dados.hist.slice(0,20);
  dados.last={r:"simulado",l:"Simulado",s:`Última nota: ${nf(S.nota,1)}. Revise o gabarito ou faça outro.`};salvar();
  S.erradas=S.prova.filter((q,i)=>!S.ok[i]);
  if(location.hash.slice(1)==="simulado"){document.body.classList.remove("inexam");simRes()}
}
function simRes(){
  const ac=S.ok.filter(Boolean).length,ms=[...new Set(S.prova.map(q=>q.m))];
  view.innerHTML=`<div class="head" style="padding-bottom:12px"><h1>Resultado</h1></div>
  <div class="glass score"><div class="ring">${ring(S.nota*10,56)}<b id="nt">0</b></div><div><h2>${S.nota>=9?"Excelente, pronta para a prova.":S.nota>=7?"Mandou bem!":S.nota>=5?"Quase lá, continue treinando.":"Bora revisar o gabarito."}</h2>
   <p class="soft" style="margin-top:8px">${ac} de ${S.prova.length} certas · ${NV[S.dif]} · tempo usado ${fmt(S.usado)}${S.tempo?" · o tempo acabou":""}</p>
   <div class="row" style="margin-top:12px"><button class="btn a" id="ag">Nova prova</button>${S.erradas.length?'<button class="btn g" id="ae">Refazer as que errei</button>':""}<button class="btn g" id="ac">Mudar disciplinas</button></div></div></div>
  <div class="glass pad" style="margin-top:16px"><h3>Por disciplina</h3>${ms.map(m=>{const ix=S.prova.map((q,i)=>q.m===m?i:-1).filter(i=>i>=0),c=ix.filter(i=>S.ok[i]).length;return `<div class="byrow"><span>${esc(nomeMat(m))}</span><span class="bar" style="margin:0"><i data-w="${c/ix.length*100}"></i></span><span>${c}/${ix.length}</span></div>`}).join("")}</div>
  <div class="sec"><h2>Gabarito comentado</h2></div>
  <div>${S.prova.map((q,i)=>{const sua=S.resp[i]===null?"em branco":`${L[S.resp[i]]}) ${esc(q.alt[S.resp[i]])}`;return `<div class="glass rev" style="--i:${Math.min(i,12)}"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><h4>${i+1}. ${esc(q.p)}</h4><span class="tag ${S.ok[i]?"ok":"bad"}">${S.ok[i]?"Certa":"Errada"}</span></div><p class="note">${esc(nomeMat(q.m))} · ${NV[q.n||2]}</p><p>Sua resposta: <b>${sua}</b>${S.ok[i]?"":` · Certa: <b>${L[q.certa]}) ${esc(q.alt[q.certa])}</b>`}</p>${q.exp?`<p class="exp">${esc(q.exp)}</p>`:""}</div>`}).join("")}</div>`;
  const t0=performance.now(),el=$("#nt");(function st(t){const k=Math.min(1,Math.max(0,(t-t0)/1200)),e=1-Math.pow(1-k,3);el.textContent=nf(S.nota*e,1);if(k<1)requestAnimationFrame(st)})(t0);
  $("#ag").onclick=()=>iniciar(montar(dados.sel.length?dados.sel:[...new Set(S.prova.map(q=>q.m))],S.dif,S.prova.length),S.dif);
  if($("#ae"))$("#ae").onclick=()=>iniciar(shuffle(S.erradas.map(mix)),S.dif);
  $("#ac").onclick=()=>{S.fase="setup";P.simulado()};
  animar();
}

/* =================== rotas =================== */
function rota(){
  const h=location.hash.slice(1)||"inicio",d=byId(h);
  document.body.classList.remove("inexam");$("#more-m")?.classList.add("hide");$("#tmore-m")?.classList.add("hide");
  const grupo=d?"disciplinas":["glossario","corpo","moleculas","anotacoes","criar-ia"].includes(h)?"mais":h;
  $$("[data-r]").forEach(a=>{if(a.dataset.r===grupo)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  view.replaceChildren();
  if(d)pDisc(d);else (P[h]||P.inicio)();
  if(window.__irLab&&$("#lab-home")){window.__irLab=0;requestAnimationFrame(()=>$("#lab-home").scrollIntoView({block:"start"}))}else window.scrollTo({top:0});
}
const menu=(btn,m)=>{$(btn).onclick=e=>{e.stopPropagation();$(m).classList.toggle("hide")}};
menu("#more-b","#more-m");
/* tema claro / escuro */
{const R=document.documentElement,b=document.getElementById("tema-b"),mq=matchMedia("(prefers-color-scheme: dark)");
 const atual=()=>R.dataset.tema||(mq.matches?"dark":"light");
 const pinta=()=>{const e=atual()==="dark";b.innerHTML=ico(e?"sol":"lua");b.setAttribute("aria-label",e?"Mudar para tema claro":"Mudar para tema escuro");b.title=e?"Tema claro":"Tema escuro"};
 b.addEventListener("click",()=>{const n=atual()==="dark"?"light":"dark";R.classList.add("trocando");R.dataset.tema=n;aplica();try{localStorage.setItem("estudos-yaya-tema",n)}catch(e){}pinta();b.animate([{transform:"rotate(-90deg) scale(.6)",opacity:0},{transform:"none",opacity:1}],{duration:450,easing:"cubic-bezier(.3,1.5,.5,1)"});setTimeout(()=>R.classList.remove("trocando"),500)});
 function aplica(){const t=R.dataset.tema;if(t&&R.style.getPropertyValue("color-scheme")!==t)R.style.setProperty("color-scheme",t,"important")}
 const vigia=new MutationObserver(()=>{aplica();pinta()});vigia.observe(R,{attributes:true,attributeFilter:["style","data-theme","class"]});
 mq.addEventListener("change",pinta);aplica();pinta();}
menu("#tmore-b","#tmore-m");
document.addEventListener("click",e=>{if(!e.target.closest(".more"))$$(".menu").forEach(m=>m.classList.add("hide"))});
/* título letra por letra */
function revelar(el){if(!el||el.dataset.rv)return;el.dataset.rv=1;let i=0;
  el.innerHTML=el.textContent.split(" ").map(w=>`<span class="tr-p">${[...w].map(c=>`<span class="tr-l"><span style="--i:${i++}">${esc(c)}</span></span>`).join("")}</span>`).join(" ");
  el.classList.add("tr-prep");requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("vis")))}
new MutationObserver(()=>$$("#view h1").forEach(revelar)).observe(view,{childList:true});
/* brilho do vidro, cursor (ponto + anel) e botões magnéticos: só com mouse */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
  const ponto=document.createElement("div"),anel=document.createElement("div");ponto.className="c-ponto";anel.className="c-anel";
  [ponto,anel].forEach(x=>{x.setAttribute("aria-hidden","true");document.body.appendChild(x)});
  const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;let x=-100,y=-100,ax=-100,ay=-100,mag=null;
  addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;document.body.classList.add("c-on");
    const t=e.target;anel.dataset.m=t.closest("input[type=search],input[type=text],input:not([type]),textarea")?"texto":t.closest("a,button,summary,label,select,.flip,.part,[role=button]")?"link":"";
    const g=t.closest(".glass");if(g){const r=g.getBoundingClientRect();g.style.setProperty("--mx",(x-r.left)+"px");g.style.setProperty("--my",(y-r.top)+"px")}
    const m=calmo?null:t.closest(".btn.a,.btn:not(.g):not(.sm),.bbtn");if(mag&&mag!==m){mag.style.translate="";mag.classList.remove("mag")}mag=m;
    if(m){const r=m.getBoundingClientRect();m.classList.add("mag");m.style.translate=`${(x-r.left-r.width/2)*.22}px ${(y-r.top-r.height/2)*.32}px`}},{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>document.body.classList.remove("c-on"));
  addEventListener("pointerdown",()=>anel.classList.add("ap"));addEventListener("pointerup",()=>anel.classList.remove("ap"));
  let corre=false;const loop=()=>{ax+=(x-ax)*(calmo?1:.18);ay+=(y-ay)*(calmo?1:.18);ponto.style.transform=`translate3d(${x}px,${y}px,0)`;anel.style.transform=`translate3d(${ax}px,${ay}px,0)`;if(Math.abs(x-ax)+Math.abs(y-ay)>.3)requestAnimationFrame(loop);else corre=false};
  addEventListener("pointermove",()=>{if(!corre){corre=true;requestAnimationFrame(loop)}},{passive:true});
}

/* logo interativa: faíscas, gotas, bolhas e fórmulas */
{const L=document.getElementById("logo"),fx=document.getElementById("fx");
 const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const ems=[...L.querySelectorAll(".em")],pt=k=>{const e=ems.find(x=>x.dataset.em===k)||ems[0],r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const R=(a,b)=>a+Math.random()*(b-a),F=["H₂O","NaCl","OH⁻","pH 7","CO₂","mg/mL","C₆H₆","H⁺","O₂","mEq","Na⁺","K⁺"],CORES=["#fff","#ffd0df","#f6a8c2","#f29bb8"];
 let vivos=0;
 const solta=(cls,x,y,frames,ms,txt)=>{if(vivos>90)return;const d=document.createElement("i");d.className="p "+cls;if(txt)d.textContent=txt;d.style.left=x+"px";d.style.top=y+"px";
  if(cls!=="formula")d.style.setProperty("--c",CORES[Math.random()*CORES.length|0]);fx.appendChild(d);vivos++;
  const an=d.animate(frames,{duration:ms,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});an.onfinish=()=>{d.remove();vivos--}};
 const faisca=(x,y,forca=1)=>{const a=R(-Math.PI*.95,-Math.PI*.05),v=R(28,70)*forca,dx=Math.cos(a)*v,dy=Math.sin(a)*v,g=R(18,40),rot=a*180/Math.PI+90;
  solta("faisca",x,y,[{transform:`translate(-50%,-50%) rotate(${rot}deg) scale(1)`,opacity:1},{transform:`translate(calc(-50% + ${dx*.7}px),calc(-50% + ${dy*.7}px)) rotate(${rot}deg) scale(.9)`,opacity:1,offset:.55},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+g}px)) rotate(${rot+40}deg) scale(.2)`,opacity:0}],R(550,900))};
 const estrela=(x,y)=>{const dx=R(-40,40),dy=R(-38,-8);solta("estrela",x,y,[{transform:"translate(-50%,-50%) scale(0) rotate(0)",opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(90deg)`,opacity:1,offset:.5},{transform:`translate(calc(-50% + ${dx*1.2}px),calc(-50% + ${dy*1.2}px)) scale(0) rotate(180deg)`,opacity:0}],R(700,1000))};
 const gota=(x,y,lado=1)=>{const dx=R(8,26)*lado,dy=R(40,70);solta("gota",x,y,[{transform:"translate(-50%,-50%) scale(.3)",opacity:0},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% - 8px)) scale(1)`,opacity:1,offset:.25},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.8,1.2)`,opacity:0}],R(800,1100))};
 const bolha=(x,y)=>{const dx=R(-14,14),dy=R(-50,-90),s=R(.5,1.3);solta("bolha",x+R(-6,6),y,[{transform:`translate(-50%,-50%) scale(${s*.3})`,opacity:0},{transform:`translate(calc(-50% + ${-dx}px),calc(-50% + ${dy*.5}px)) scale(${s})`,opacity:.9,offset:.4},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${s*1.25})`,opacity:0}],R(1000,1500))};
 const formula=(x,y)=>{const dx=R(-50,50),dy=R(-30,-60);solta("formula",x,y,[{transform:"translate(-50%,-50%) scale(.6)",opacity:0},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% + ${dy*.5}px)) scale(1)`,opacity:1,offset:.35},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.9)`,opacity:0}],R(1300,1800),F[Math.random()*F.length|0])};
 let tAtivo;const ativa=(ms=1800)=>{L.classList.add("ativo");clearTimeout(tAtivo);tAtivo=setTimeout(()=>L.classList.remove("ativo"),ms)};
 const reinicia=c=>{L.classList.remove(c);void L.offsetWidth;L.classList.add(c)};
 const entrada=()=>{ativa();if(calmo)return;const[fxx,fy]=pt("frasco");for(let i=0;i<10;i++)faisca(fxx,fy);for(let i=0;i<3;i++)bolha(fxx,fy+6);formula(fxx,fy);estrela(fxx,fy)};
 const explosao=()=>{ativa(2400);reinicia("chacoalha");reinicia("despeja");if(calmo)return;const[fxx,fy]=pt("frasco"),[tx,ty]=pt("tubo");
  for(let i=0;i<20;i++)setTimeout(()=>faisca(fxx,fy,1.3),i*18);for(let i=0;i<7;i++)setTimeout(()=>gota(tx,ty,1),180+i*70);
  for(let i=0;i<6;i++)setTimeout(()=>bolha(fxx,fy+6),i*90);for(let i=0;i<3;i++)setTimeout(()=>formula(fxx,fy),i*160);for(let i=0;i<4;i++)setTimeout(()=>estrela(R(fxx-20,tx+10),fy+R(0,10)),i*110)};
 let ult=0;
 L.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")entrada()});
 L.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||calmo)return;const n=performance.now();if(n-ult<85)return;ult=n;ativa();
  const k=Math.random()<.65?"frasco":"tubo",[x,y]=pt(k);faisca(x,y,.8);if(Math.random()<.35)bolha(x,y+6);if(k==="tubo"&&Math.random()<.4)gota(x,y,1);if(Math.random()<.12)formula(x,y)});
 L.addEventListener("pointerdown",explosao);
 L.addEventListener("focus",()=>ativa(1200));}

/* segredo: 5 toques/cliques seguidos na logo abrem o Laboratório de Misturas */
{const L=document.getElementById("logo");let n=0,t0=0,dica=null;
 const aviso=txt=>{if(!dica){dica=document.createElement("div");dica.className="egg-dica";document.body.appendChild(dica)}const r=L.getBoundingClientRect();dica.textContent=txt;dica.style.left=(r.left+r.width/2)+"px";dica.style.top=(r.bottom+8)+"px";dica.classList.remove("vis");void dica.offsetWidth;dica.classList.add("vis")};
 L.addEventListener("click",e=>{const agora=performance.now();if(agora-t0>1200)n=0;t0=agora;n++;
  if(n===3)aviso("Hmm... mais 2!");if(n===4)aviso("Quase... mais 1!");
  if(n>=5){n=0;e.preventDefault();try{localStorage.setItem("estudos-yaya-lab-on","1")}catch(x){}window.__irLab=1;if(location.hash.slice(1)==="inicio"||!location.hash)rota();else location.hash="inicio"}});}
/* sair da conta */
document.addEventListener("click",e=>{const s=e.target.closest("[data-sair]");if(s){e.preventDefault();$("#more-m")?.classList.add("hide");$("#tmore-m")?.classList.add("hide");window.CONTA&&CONTA.sair()}});
/* rodinha do mouse rola na horizontal as áreas que só rolam para o lado */
addEventListener("wheel",e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 let el=e.target instanceof Element?e.target:null;
 while(el&&el!==document.body){const cs=getComputedStyle(el);
  if(/(auto|scroll)/.test(cs.overflowX)&&el.scrollWidth>el.clientWidth+1){
   const vert=/(auto|scroll)/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+1;if(vert)return;
   const d=e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*el.clientWidth:e.deltaY;
   const max=el.scrollWidth-el.clientWidth;
   if((d<0&&el.scrollLeft<=0)||(d>0&&el.scrollLeft>=max-1))return; // chegou no fim: deixa a página rolar
   e.preventDefault();
   if(cs.scrollSnapType&&cs.scrollSnapType!=="none"){const ag=performance.now();if(ag-(el._roda||0)>320){el._roda=ag;const f=el.firstElementChild;el.scrollBy({left:Math.sign(d)*((f?f.getBoundingClientRect().width:el.clientWidth*.8)+12),behavior:"smooth"})}}
   else el.scrollLeft+=d;return}
  el=el.parentElement}},{passive:false});
addEventListener("hashchange",rota);rota();

