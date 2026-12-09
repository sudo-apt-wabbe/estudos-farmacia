/* =========================================================
   TELA DE LOGIN (entrar / criar conta)
   Inspirada na tela do Mercado Negro. O site não tem servidor,
   então as contas ficam salvas só neste navegador (localStorage),
   com a senha guardada como hash SHA-256, nunca em texto.
   ========================================================= */
window.CONTA = (() => {
  const K_CONTAS = "estudos-yaya-contas", K_SESSAO = "estudos-yaya-sessao";
  const ler = (k, padrao) => { try { return JSON.parse(localStorage.getItem(k)) ?? padrao; } catch (e) { return padrao; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let contas = ler(K_CONTAS, {}), sessao = ler(K_SESSAO, null);
  if (sessao && !contas[sessao]) sessao = null;

  /* Progresso separado por conta: os dados da conta ativa ficam nas chaves normais
     (o app.js lê elas). Ao trocar de conta, guarda uma cópia da conta anterior em
     "estudos-yaya-conta:<usuário>" e traz a cópia da nova. A primeira conta a entrar
     herda o progresso que já existia. */
  const K_DONO = "estudos-yaya-dono", PRE = "estudos-yaya-";
  const fixa = k => /^estudos-yaya-(contas|sessao|tema|dono|conta:.*)$/.test(k);
  const chavesDados = () => { const l = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PRE) && !fixa(k)) l.push(k); } return l; };
  function trocarDono(novo) {
    try {
      const dono = localStorage.getItem(K_DONO);
      if (dono === novo) return false;
      localStorage.setItem(K_DONO, novo);
      if (!dono) return false;
      const copia = {}; for (const k of chavesDados()) { copia[k] = localStorage.getItem(k); localStorage.removeItem(k); }
      localStorage.setItem(PRE + "conta:" + dono, JSON.stringify(copia));
      const dela = JSON.parse(localStorage.getItem(PRE + "conta:" + novo) || "{}");
      for (const [k, v] of Object.entries(dela)) if (k.startsWith(PRE) && !fixa(k)) localStorage.setItem(k, v);
      return true;
    } catch (e) { return false; }
  }
  if (sessao) trocarDono(sessao);

  async function hash(texto) {
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
    }
    let h = 5381; for (const c of texto) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return "x" + h.toString(16);
  }
  const chave = u => u.trim().toLowerCase();
  const escH = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const LOGO = `<svg viewBox="0 0 72 58" aria-hidden="true"><defs><linearGradient id="en-lq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0df"/><stop offset="1" stop-color="#e8789f"/></linearGradient><clipPath id="en-in"><path d="M27.6 7.5v14.6L14.4 46.4a3.2 3.2 0 0 0 2.8 4.8h25.6a3.2 3.2 0 0 0 2.8-4.8L32.4 22.1V7.5Z"/></clipPath></defs>
    <g clip-path="url(#en-in)"><rect x="0" y="32" width="60" height="30" fill="url(#en-lq)"/></g>
    <path d="M25.5 6.5h9M27.6 6.5v15.6L14.4 46.4a3.2 3.2 0 0 0 2.8 4.8h25.6a3.2 3.2 0 0 0 2.8-4.8L32.4 22.1V6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="54.6" y="12" width="7.8" height="30" rx="3.9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M53.2 12h10.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

  function tela(modo = "login", aviso = "") {
    let el = document.getElementById("entrar");
    if (!el) { el = document.createElement("div"); el.id = "entrar"; document.body.appendChild(el); }
    const cad = modo === "cadastro", nContas = Object.keys(contas).length;
    el.innerHTML = `<div class="en-fundo" aria-hidden="true"></div>
    <main class="en-cartao" role="dialog" aria-labelledby="en-t">
      <div class="en-marca">${LOGO}<span><small>Estudos de</small><b>Farmácia</b></span></div>
      <h1 id="en-t">${cad ? "Crie sua conta de estudos" : "Entre na sua conta"}</h1>
      ${aviso ? `<div class="en-alerta en-info">${escH(aviso)}</div>` : ""}
      <div class="en-alerta en-erro hide" role="alert"></div>
      <form novalidate>
        <div class="en-campo"><label for="en-u">Usuário</label><input id="en-u" type="text" autocomplete="username" maxlength="40" required></div>
        ${cad ? `<div class="en-campo"><label for="en-e">E-mail <small>(opcional)</small></label><input id="en-e" type="email" autocomplete="email"></div>` : ""}
        <div class="en-campo"><label for="en-s">Senha</label><div class="en-senha"><input id="en-s" type="password" autocomplete="${cad ? "new-password" : "current-password"}" required><button type="button" class="en-olho" aria-label="Mostrar senha">Mostrar</button></div></div>
        ${cad ? `<div class="en-campo"><label for="en-c">Confirme a senha</label><input id="en-c" type="password" autocomplete="new-password" required><span class="en-dica">Use pelo menos 8 caracteres, misturando letras e números.</span></div>` : ""}
        <button class="en-botao en-destaque" type="submit">${cad ? "Criar conta" : "Entrar"}</button>
      </form>
      <button type="button" class="en-botao en-contorno en-trocar">${cad ? "Já tenho conta" : "Criar conta"}</button>
      <p class="en-nota">A conta e o seu progresso ficam salvos só neste navegador. Cada conta tem o próprio progresso.${!cad && !nContas ? " Primeira vez aqui? Toque em <b>Criar conta</b>." : ""}</p>
    </main>`;
    document.documentElement.classList.add("sem-login");
    const f = el.querySelector("form"), erro = el.querySelector(".en-erro");
    const mostraErro = t => { erro.textContent = t; erro.classList.remove("hide"); erro.animate([{ transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 260 }); };
    el.querySelector(".en-trocar").onclick = () => tela(cad ? "login" : "cadastro");
    el.querySelector(".en-olho").onclick = e => { const i = el.querySelector("#en-s"), v = i.type === "password"; i.type = v ? "text" : "password"; e.target.textContent = v ? "Ocultar" : "Mostrar"; e.target.setAttribute("aria-label", v ? "Ocultar senha" : "Mostrar senha"); };
    f.onsubmit = async ev => {
      ev.preventDefault(); erro.classList.add("hide");
      const u = el.querySelector("#en-u").value.trim(), s = el.querySelector("#en-s").value, k = chave(u);
      if (u.length < 3) return mostraErro("O usuário precisa ter pelo menos 3 letras.");
      const bt = f.querySelector(".en-destaque"); bt.disabled = true; bt.textContent = "Aguarde...";
      const volta = () => { bt.disabled = false; bt.textContent = cad ? "Criar conta" : "Entrar"; };
      if (cad) {
        const c = el.querySelector("#en-c").value;
        if (contas[k]) { volta(); return mostraErro("Já existe uma conta com esse usuário."); }
        if (s.length < 8 || !/[a-zA-Z]/.test(s) || !/\d/.test(s)) { volta(); return mostraErro("A senha precisa ter 8 caracteres ou mais, com letras e números."); }
        if (s !== c) { volta(); return mostraErro("As senhas não são iguais."); }
        contas[k] = { nome: u, email: (el.querySelector("#en-e").value || "").trim(), h: await hash(k + ":" + s), criado: Date.now() };
        gravar(K_CONTAS, contas);
      } else {
        if (!contas[k] || contas[k].h !== await hash(k + ":" + s)) { volta(); return mostraErro("Usuário ou senha incorretos."); }
      }
      sessao = k; gravar(K_SESSAO, k);
      if (trocarDono(k)) { location.reload(); return; }
      el.classList.add("saindo");
      setTimeout(() => { el.remove(); document.documentElement.classList.remove("sem-login"); dispatchEvent(new HashChangeEvent("hashchange")); }, 420);
    };
    setTimeout(() => el.querySelector("#en-u")?.focus(), 60);
  }

  function iniciar() { if (!sessao) tela(Object.keys(contas).length ? "login" : "cadastro"); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();

  return {
    nome: () => sessao && contas[sessao] ? contas[sessao].nome : "",
    sair: () => { sessao = null; try { localStorage.removeItem(K_SESSAO); } catch (e) {} tela("login", "Você saiu da sua conta."); },
  };
})();
