/* =========================================================
   LABORATÓRIO DE MISTURAS
   Jogo de combinar: junte dois itens e descubra o que se forma.
   O "motor" soma os átomos dos dois itens e procura o composto
   com essa fórmula no banco (BANCO_LAB), que é montado aqui
   automaticamente: elementos, moléculas, orgânicos, sais, ácidos,
   bases, óxidos e fármacos.
   ========================================================= */
window.LAB = (() => {

/* ---------- 1. fórmulas: ler, somar, chave e visual ---------- */
function lerFormula(s) {            // "Ca(OH)2" -> {Ca:1,O:2,H:2}
  let i = 0;
  function grupo() {
    const c = {};
    while (i < s.length && s[i] !== ")") {
      let parte;
      if (s[i] === "(") { i++; parte = grupo(); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(s.slice(i)); if (!m) { i++; continue; } i += m[0].length; parte = { [m[0]]: 1 }; }
      const n = /^\d+/.exec(s.slice(i)); let k = 1; if (n) { k = +n[0]; i += n[0].length; }
      for (const e in parte) c[e] = (c[e] || 0) + parte[e] * k;
    }
    return c;
  }
  return grupo();
}
const soma = (a, b, ka = 1, kb = 1) => { const c = {}; for (const e in a) c[e] = (c[e] || 0) + a[e] * ka; for (const e in b) c[e] = (c[e] || 0) + b[e] * kb; return c; };
function chave(c) {                 // ordem de Hill: C, H, depois alfabética
  const ks = Object.keys(c).filter(k => c[k] > 0);
  const ord = c.C ? ["C", ...(c.H ? ["H"] : []), ...ks.filter(k => k !== "C" && k !== "H").sort()] : ks.sort();
  return ord.map(k => k + (c[k] > 1 ? c[k] : "")).join("");
}
const SUB = "₀₁₂₃₄₅₆₇₈₉";
const bonita = s => s.replace(/\d/g, d => SUB[d]);

/* ---------- 2. elementos ---------- */
const EL = ELEMENTOS.split(";").map((t, i) => { const p = t.split(","); return { z: i + 1, s: p[0], n: p[1], m: parseFloat(p.slice(2).join(".")) }; });
const MASSA = Object.fromEntries(EL.map(e => [e.s, e.m]));
const PORZ = Object.fromEntries(EL.map(e => [e.z, e]));
const fam = z => {
  if ([3, 11, 19, 37, 55, 87].includes(z)) return "um metal alcalino: muito reativo, perde 1 elétron e forma cátions +1";
  if ([4, 12, 20, 38, 56, 88].includes(z)) return "um metal alcalinoterroso: forma cátions +2";
  if ([9, 17, 35, 53, 85, 117].includes(z)) return "um halogênio: ganha 1 elétron e forma ânions −1 e sais";
  if ([2, 10, 18, 36, 54, 86, 118].includes(z)) return "um gás nobre: quase não reage, porque a camada de valência já está completa";
  if (z >= 57 && z <= 71) return "um lantanídeo (terra rara)";
  if (z >= 89 && z <= 103) return "um actinídeo, radioativo";
  if ([1, 6, 7, 8, 15, 16, 34].includes(z)) return "um ametal: tende a compartilhar elétrons em ligações covalentes";
  if ([5, 14, 32, 33, 51, 52].includes(z)) return "um semimetal, com propriedades entre metal e ametal";
  if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(z)) return "um metal representativo";
  return "um metal de transição: costuma ter mais de um número de oxidação e formar compostos coloridos";
};

/* ---------- 3. banco ---------- */
const BANCO = new Map();
function add(o) { // {f: fórmula para ler, p: fórmula bonita, n: nome, c: categoria, d: descrição}
  const cnt = o.cnt || lerFormula(o.f), k = chave(cnt);
  if (BANCO.has(k)) return;
  BANCO.set(k, { k, cnt, p: o.p || bonita(o.f || k), n: o.n, c: o.c, d: o.d, z: o.z });
}
const CAT = {
  especial: ["Especial", "#f6c35b"], elemento: ["Elemento", "#f4a6c0"], molecula: ["Molécula", "#7fb8f0"],
  radical: ["Radical", "#a3a3a0"], organico: ["Orgânico", "#6fcf97"], acido: ["Ácido", "#f39a5b"],
  base: ["Base", "#5fc4c4"], oxido: ["Óxido", "#c9a27a"], sal: ["Sal", "#b48cf2"], farmaco: ["Fármaco e biomolécula", "#f2708f"]
};

// Energia: item especial
BANCO.set("⚡", { k: "⚡", cnt: {}, p: "⚡", n: "Energia", c: "especial", d: "Misture a Energia com um elemento para acrescentar um próton ao núcleo: ele vira o próximo elemento da tabela periódica. É assim que se chega a todos os 118." });

// elementos
for (const e of EL) {
  const f = (typeof NA_FARMACIA !== "undefined" && NA_FARMACIA[e.s]) ? " Na farmácia: " + NA_FARMACIA[e.s] : "";
  add({ cnt: { [e.s]: 1 }, p: e.s, n: e.n, c: "elemento", z: e.z, d: `Elemento nº ${e.z}, massa atômica ${String(e.m).replace(".", ",")} u. É ${fam(e.z)}.${f}` });
}

// moléculas, fármacos e biomoléculas escritas à mão (vêm antes, então ganham das geradas)
const M = (f, p, n, c, d) => add({ f, p, n, c, d });
[
 ["H2", "H₂", "Gás hidrogênio", "molecula", "Dois átomos de hidrogênio ligados. O gás mais leve que existe; queima com o oxigênio formando água."],
 ["N2", "N₂", "Gás nitrogênio", "molecula", "78% do ar. Na forma líquida (−196 °C) é usado para conservar vacinas, sangue e células."],
 ["O2", "O₂", "Gás oxigênio", "molecula", "21% do ar e essencial à respiração. Na farmácia hospitalar é um gás medicinal controlado."],
 ["O3", "O₃", "Ozônio", "molecula", "Forma triatômica do oxigênio. Na estratosfera filtra a radiação UV; é usado como desinfetante."],
 ["F2", "F₂", "Gás flúor", "molecula", "O elemento mais eletronegativo; gás amarelado extremamente reativo."],
 ["Cl2", "Cl₂", "Gás cloro", "molecula", "Gás esverdeado e tóxico; é a base dos desinfetantes clorados usados no tratamento da água."],
 ["Br2", "Br₂", "Bromo", "molecula", "Único ametal líquido à temperatura ambiente, de cor castanho-avermelhada."],
 ["I2", "I₂", "Iodo", "molecula", "Sólido violeta que sublima. Dissolvido em álcool forma a tintura de iodo, um antisséptico."],
 ["H2O", "H₂O", "Água", "molecula", "Molécula polar, o solvente universal. Na farmácia, a água purificada é o veículo de soluções, xaropes e injetáveis."],
 ["H2O2", "H₂O₂", "Peróxido de hidrogênio", "molecula", "A água oxigenada. A 3% (10 volumes) é antisséptico: a catalase dos tecidos a decompõe em O₂, fazendo espuma."],
 ["CO", "CO", "Monóxido de carbono", "oxido", "Gás tóxico, sem cor e sem cheiro: liga-se à hemoglobina 200 vezes mais que o O₂ e impede o transporte de oxigênio."],
 ["CO2", "CO₂", "Dióxido de carbono", "oxido", "Produto da respiração celular, eliminado nos pulmões. No sangue vira bicarbonato e ajuda a controlar o pH."],
 ["NO", "NO", "Óxido nítrico", "oxido", "Mensageiro do corpo que dilata os vasos. A nitroglicerina para angina age liberando NO."],
 ["NO2", "NO₂", "Dióxido de nitrogênio", "oxido", "Gás castanho e poluente, irritante para as vias respiratórias."],
 ["N2O", "N₂O", "Óxido nitroso", "oxido", "O gás hilariante, usado como anestésico e analgésico leve em odontologia."],
 ["SO2", "SO₂", "Dióxido de enxofre", "oxido", "Gás irritante da chuva ácida; seus sais (sulfitos) são conservantes de alimentos e medicamentos."],
 ["SO3", "SO₃", "Trióxido de enxofre", "oxido", "Com água forma o ácido sulfúrico."],
 ["NH3", "NH₃", "Amônia", "molecula", "Gás de cheiro forte e básico. O fígado transforma a amônia, que é tóxica, em ureia."],
 ["CH4", "CH₄", "Metano", "organico", "O hidrocarboneto mais simples: 1 carbono e 4 hidrogênios, em forma de tetraedro. Principal componente do gás natural."],
 ["H2S", "H₂S", "Sulfeto de hidrogênio", "acido", "Gás com cheiro de ovo podre, tóxico. Em solução é o ácido sulfídrico."],
 ["HCN", "HCN", "Ácido cianídrico", "acido", "Muito tóxico: o cianeto bloqueia a respiração celular na mitocôndria."],
 ["CH2O", "HCHO", "Formaldeído", "organico", "O formol: conserva peças anatômicas e já foi usado em alisantes, hoje proibidos por ser cancerígeno."],
 ["CH4O", "CH₃OH", "Metanol", "organico", "Álcool tóxico: o fígado o transforma em ácido fórmico, que pode causar cegueira."],
 ["C2H6O", "C₂H₅OH", "Etanol", "organico", "O álcool comum. A 70% é o melhor antisséptico para a pele e superfícies, porque a água ajuda a desnaturar as proteínas dos micróbios."],
 ["C2H4O2", "CH₃COOH", "Ácido acético", "acido", "O ácido do vinagre (4 a 6%). É um ácido fraco."],
 ["CH2O2", "HCOOH", "Ácido fórmico", "acido", "O ácido da picada de formiga; também é o produto tóxico do metanol no corpo."],
 ["C3H6O", "CH₃COCH₃", "Acetona", "organico", "Solvente volátil do removedor de esmalte. Também é um corpo cetônico produzido no jejum e no diabetes descompensado."],
 ["C4H10O", "C₂H₅OC₂H₅", "Éter etílico", "organico", "Foi um dos primeiros anestésicos gerais (1846). Muito inflamável."],
 ["CHCl3", "CHCl₃", "Clorofórmio", "organico", "Antigo anestésico, abandonado pela toxicidade no fígado e no coração. Hoje é solvente de laboratório."],
 ["C6H6", "C₆H₆", "Benzeno", "organico", "Anel aromático de 6 carbonos com elétrons deslocalizados. É a base de muitos fármacos, mas sozinho é cancerígeno."],
 ["C7H8", "C₆H₅CH₃", "Tolueno", "organico", "Benzeno com um grupo metil; solvente de tintas e colas."],
 ["C6H7NO", "HOC₆H₄NH₂", "4-Aminofenol", "organico", "Fenol com um grupo amino. Acetilado, vira paracetamol."],
 ["C6H6O", "C₆H₅OH", "Fenol", "organico", "O ácido fênico, usado por Lister como o primeiro antisséptico cirúrgico (1867)."],
 ["C6H12O6", "C₆H₁₂O₆", "Glicose", "farmaco", "O principal combustível das células. O soro glicosado a 5% repõe energia e água. Frutose e galactose têm a mesma fórmula: são isômeros."],
 ["C12H22O11", "C₁₂H₂₂O₁₁", "Sacarose", "farmaco", "O açúcar comum: glicose + frutose. Usado em xaropes para dar sabor e conservar."],
 ["C3H8O3", "C₃H₅(OH)₃", "Glicerol", "farmaco", "A glicerina: umectante de cremes e base de supositórios e xaropes."],
 ["C3H6O3", "C₃H₆O₃", "Ácido lático", "farmaco", "Produzido no músculo em exercício intenso, sem oxigênio suficiente (fermentação lática)."],
 ["C6H8O7", "C₆H₈O₇", "Ácido cítrico", "farmaco", "O ácido do limão. Nos efervescentes, reage com bicarbonato e libera CO₂."],
 ["C6H8O6", "C₆H₈O₆", "Ácido ascórbico", "farmaco", "A vitamina C: antioxidante, necessária para formar colágeno. A falta causa escorbuto."],
 ["CH4N2O", "CO(NH₂)₂", "Ureia", "farmaco", "Forma como o corpo elimina o nitrogênio pela urina. Em cremes (10%) hidrata a pele."],
 ["C9H8O4", "C₉H₈O₄", "Ácido acetilsalicílico", "farmaco", "A Aspirina: analgésico, antitérmico, anti-inflamatório e, em dose baixa, antiagregante plaquetário."],
 ["C7H6O3", "C₇H₆O₃", "Ácido salicílico", "farmaco", "Vem da casca do salgueiro. Uso tópico como queratolítico em acne e verrugas."],
 ["C8H9NO2", "C₈H₉NO₂", "Paracetamol", "farmaco", "Analgésico e antitérmico. Em excesso esgota a glutationa do fígado e causa hepatite grave; o antídoto é a acetilcisteína."],
 ["C13H18O2", "C₁₃H₁₈O₂", "Ibuprofeno", "farmaco", "Anti-inflamatório não esteroide (AINE): inibe as enzimas COX. Tomar após as refeições protege o estômago."],
 ["C14H14O3", "C₁₄H₁₄O₃", "Naproxeno", "farmaco", "AINE de ação longa, usado em dores musculares e cólica menstrual."],
 ["C8H10N4O2", "C₈H₁₀N₄O₂", "Cafeína", "farmaco", "Estimulante do sistema nervoso central; bloqueia os receptores de adenosina. Potencializa analgésicos."],
 ["C10H14N2", "C₁₀H₁₄N₂", "Nicotina", "farmaco", "Alcaloide do tabaco que causa dependência; age nos receptores nicotínicos de acetilcolina."],
 ["C17H19NO3", "C₁₇H₁₉NO₃", "Morfina", "farmaco", "Analgésico opioide extraído da papoula. Medicamento controlado (receita amarela A1)."],
 ["C9H11NO2", "C₉H₁₁NO₂", "Benzocaína", "farmaco", "Anestésico local de uso tópico, presente em pomadas e pastilhas para garganta."],
 ["C14H22N2O", "C₁₄H₂₂N₂O", "Lidocaína", "farmaco", "Anestésico local e antiarrítmico: bloqueia os canais de sódio dos neurônios."],
 ["C13H17N3O4S", "C₁₃H₁₇N₃O₄S", "Dipirona", "farmaco", "Metamizol: analgésico e antitérmico muito usado no Brasil."],
 ["C16H19N3O5S", "C₁₆H₁₉N₃O₅S", "Amoxicilina", "farmaco", "Antibiótico betalactâmico: impede a bactéria de montar a parede celular."],
 ["C16H18N2O4S", "C₁₆H₁₈N₂O₄S", "Penicilina G", "farmaco", "O primeiro antibiótico, descoberto por Fleming em 1928 no fungo Penicillium."],
 ["C17H19N3O3S", "C₁₇H₁₉N₃O₃S", "Omeprazol", "farmaco", "Inibidor da bomba de prótons: reduz a produção de ácido no estômago. Tomar em jejum."],
 ["C4H11N5", "C₄H₁₁N₅", "Metformina", "farmaco", "Primeira escolha no diabetes tipo 2: reduz a produção de glicose pelo fígado."],
 ["C16H13ClN2O", "C₁₆H₁₃ClN₂O", "Diazepam", "farmaco", "Benzodiazepínico ansiolítico: potencializa o GABA. Controlado (receita azul B1)."],
 ["C9H15NO3S", "C₉H₁₅NO₃S", "Captopril", "farmaco", "Anti-hipertensivo que inibe a ECA. Efeito colateral clássico: tosse seca."],
 ["C21H30O2", "C₂₁H₃₀O₂", "Progesterona", "farmaco", "Hormônio que prepara o útero para a gestação."],
 ["C19H28O2", "C₁₉H₂₈O₂", "Testosterona", "farmaco", "Principal hormônio sexual masculino, produzido nos testículos."],
 ["C18H24O2", "C₁₈H₂₄O₂", "Estradiol", "farmaco", "O estrogênio mais potente; usado em anticoncepcionais e reposição hormonal."],
 ["C21H30O5", "C₂₁H₃₀O₅", "Cortisol", "farmaco", "O hormônio do estresse, produzido na suprarrenal; base dos corticoides anti-inflamatórios."],
 ["C27H46O", "C₂₇H₄₆O", "Colesterol", "farmaco", "Lipídio das membranas celulares e matéria-prima dos hormônios esteroides e da vitamina D."],
 ["C8H11NO2", "C₈H₁₁NO₂", "Dopamina", "farmaco", "Neurotransmissor do prazer e do movimento; falta dela no Parkinson."],
 ["C9H13NO3", "C₉H₁₃NO₃", "Adrenalina", "farmaco", "Epinefrina: hormônio de luta ou fuga; é o tratamento de emergência da anafilaxia."],
 ["C10H12N2O", "C₁₀H₁₂N₂O", "Serotonina", "farmaco", "Neurotransmissor do humor e do sono; os antidepressivos ISRS aumentam sua ação."],
 ["C7H16NO2", "C₇H₁₆NO₂", "Acetilcolina", "farmaco", "Neurotransmissor da junção neuromuscular e do sistema parassimpático."],
 ["C5H9N3", "C₅H₉N₃", "Histamina", "farmaco", "Liberada nas alergias: causa coceira, vermelhidão e inchaço. Os anti-histamínicos a bloqueiam."],
 ["C13H16N2O2", "C₁₃H₁₆N₂O₂", "Melatonina", "farmaco", "Hormônio do sono, produzido pela glândula pineal no escuro."],
 ["C2H5NO2", "C₂H₅NO₂", "Glicina", "farmaco", "O aminoácido mais simples; também é neurotransmissor inibitório."],
 ["C3H7NO2", "C₃H₇NO₂", "Alanina", "farmaco", "Aminoácido não essencial, importante no transporte de nitrogênio do músculo ao fígado."],
 ["C5H9NO4", "C₅H₉NO₄", "Ácido glutâmico", "farmaco", "Aminoácido; o glutamato é o principal neurotransmissor excitatório."],
 ["C11H12N2O2", "C₁₁H₁₂N₂O₂", "Triptofano", "farmaco", "Aminoácido essencial, precursor da serotonina e da melatonina."],
 ["C9H11NO3", "C₉H₁₁NO₃", "Tirosina", "farmaco", "Aminoácido precursor da dopamina, da adrenalina e dos hormônios da tireoide."],
 ["C3H7NO2S", "C₃H₇NO₂S", "Cisteína", "farmaco", "Aminoácido com enxofre que forma pontes dissulfeto nas proteínas. A acetilcisteína deriva dela."],
 ["C5H11NO2S", "C₅H₁₁NO₂S", "Metionina", "farmaco", "Aminoácido essencial com enxofre; é o primeiro aminoácido de toda proteína."],
 ["C4H7N3O", "C₄H₇N₃O", "Creatinina", "farmaco", "Resíduo do músculo eliminado pelos rins; seu nível no sangue avalia a função renal."],
 ["C5H4N4O3", "C₅H₄N₄O₃", "Ácido úrico", "farmaco", "Produto final das purinas. Em excesso forma cristais nas articulações: a gota."],
 ["C10H16N5O13P3", "C₁₀H₁₆N₅O₁₃P₃", "ATP", "farmaco", "Adenosina trifosfato: a moeda de energia da célula, produzida principalmente na mitocôndria."],
 ["C6H5NO2", "C₆H₅NO₂", "Niacina", "farmaco", "Vitamina B3; a deficiência causa a pelagra."],
 ["C19H19N7O6", "C₁₉H₁₉N₇O₆", "Ácido fólico", "farmaco", "Vitamina B9: essencial na gestação para prevenir defeitos do tubo neural."],
 ["C20H30O", "C₂₀H₃₀O", "Retinol", "farmaco", "Vitamina A: essencial para a visão no escuro e para a pele."],
 ["C29H50O2", "C₂₉H₅₀O₂", "Tocoferol", "farmaco", "Vitamina E: antioxidante que protege as membranas das células."],
 ["C12H17N4OS", "C₁₂H₁₇N₄OS", "Tiamina", "farmaco", "Vitamina B1; sua falta causa o beribéri e problemas neurológicos no alcoolismo."],
 ["C5H5N5", "C₅H₅N₅", "Adenina", "farmaco", "Base nitrogenada do DNA e do RNA, que pareia com a timina (ou a uracila)."],
 ["C5H6N2O2", "C₅H₆N₂O₂", "Timina", "farmaco", "Base nitrogenada exclusiva do DNA."],
 ["C4H4N2O2", "C₄H₄N₂O₂", "Uracila", "farmaco", "Base nitrogenada exclusiva do RNA."],
 ["C2H3NaO2", "CH₃COONa", "Acetato de sódio", "sal", "Sal de ácido fraco usado como tampão e em soluções de hemodiálise."],
 ["C4H6O3", "(CH₃CO)₂O", "Anidrido acético", "organico", "Reagente que acetila o ácido salicílico para produzir a Aspirina."],
 ["C2H4", "C₂H₄", "Eteno", "organico", "O etileno: hormônio vegetal que amadurece as frutas e matéria-prima do polietileno."],
 ["C2H2", "C₂H₂", "Etino", "organico", "O acetileno: queima com chama muito quente, usado em maçaricos de solda."],
 ["C10H8", "C₁₀H₈", "Naftaleno", "organico", "Dois anéis de benzeno unidos; é a naftalina, repelente de traças."],
 ["C2H3Cl", "C₂H₃Cl", "Cloreto de vinila", "organico", "Monômero do PVC, o plástico de bolsas de soro e tubos."],
 ["CCl4", "CCl₄", "Tetracloreto de carbono", "organico", "Solvente tóxico para o fígado, hoje proibido em muitos usos."],
].forEach(r => M(...r));

// radicais (pedaços instáveis que ajudam a montar moléculas maiores)
[["OH", "OH", "Hidroxila", "O grupo −OH que caracteriza os álcoois; como radical livre é muito reativo e oxidante."],
 ["CH", "CH", "Metilidino", "Fragmento de 1 carbono e 1 hidrogênio, encontrado em chamas e no espaço."],
 ["CH2", "CH₂", "Metileno", "Fragmento −CH₂− que se repete nas cadeias de carbono."],
 ["NH", "NH", "Imidogênio", "Fragmento −NH− presente nas ligações peptídicas das proteínas."],
 ["NH2", "NH₂", "Amino", "O grupo −NH₂ das aminas e dos aminoácidos."],
 ["CN", "CN", "Ciano", "Grupo −C≡N das nitrilas; como íon é o cianeto."],
 ["CO2H", "COOH", "Carboxila", "O grupo −COOH que define os ácidos carboxílicos."],
 ["C6H5", "C₆H₅", "Fenil", "Anel de benzeno sem um hidrogênio, pronto para se ligar a outro grupo."],
 ["HO2", "HO₂", "Hidroperoxila", "Radical livre de oxigênio; os antioxidantes protegem as células contra ele."],
 ["NO3", "NO₃", "Nitrato (radical)", "Grupo de 1 nitrogênio e 3 oxigênios; como íon NO₃⁻ forma os nitratos."],
 ["SO4", "SO₄", "Sulfato (radical)", "Grupo de 1 enxofre e 4 oxigênios; como íon SO₄²⁻ forma os sulfatos."],
 ["PO4", "PO₄", "Fosfato (radical)", "Grupo de 1 fósforo e 4 oxigênios, presente no ATP, no DNA e nos ossos."],
 ["CO3", "CO₃", "Carbonato (radical)", "Grupo de 1 carbono e 3 oxigênios; como íon CO₃²⁻ forma calcário e antiácidos."],
].forEach(([f, p, n, d]) => M(f, p, n, "radical", d));

/* ---------- 4. orgânicos gerados por família ---------- */
const PREF = ["Met", "Et", "Prop", "But", "Pent", "Hex", "Hept", "Oct", "Non", "Dec", "Undec", "Dodec", "Tridec", "Tetradec", "Pentadec", "Hexadec", "Heptadec", "Octadec", "Nonadec", "Icos", "Henicos", "Docos", "Tricos", "Tetracos", "Pentacos", "Hexacos", "Heptacos", "Octacos", "Nonacos", "Triacont"];
const fase = n => n <= 4 ? "É um gás em temperatura ambiente." : n <= 16 ? "É um líquido em temperatura ambiente." : "É um sólido ceroso em temperatura ambiente.";
const O = (C, H, extra, nome, d, c = "organico") => add({ cnt: Object.assign({ C, H }, extra), n: nome, c, d });
for (let n = 1; n <= 30; n++) {
  const pr = PREF[n - 1], low = pr.toLowerCase();
  O(n, 2 * n + 2, {}, pr + "ano", `Alcano de ${n} carbono${n > 1 ? "s" : ""}: hidrocarboneto saturado, só com ligações simples (C${n}H${2 * n + 2}). ${fase(n)}${n >= 18 ? " Alcanos longos formam a vaselina e a parafina usadas em pomadas." : ""}`);
  if (n >= 2) O(n, 2 * n, {}, pr + "eno", `Alceno de ${n} carbonos: tem uma ligação dupla C=C, por isso é mais reativo que o alcano. ${fase(n)}`);
  if (n >= 2) O(n, 2 * n - 2, {}, pr + "ino", `Alcino de ${n} carbonos: tem uma ligação tripla C≡C. ${fase(n)}`);
  if (n <= 16) O(n, 2 * n + 1, {}, pr + "il", `Radical alquila de ${n} carbono${n > 1 ? "s" : ""}: um alcano que perdeu um hidrogênio e ficou com uma ligação livre.`, "radical");
  if (n <= 20) O(n, 2 * n + 2, { O: 1 }, pr + "anol", `Álcool de ${n} carbono${n > 1 ? "s" : ""}, com o grupo −OH. ${n <= 3 ? "Mistura-se bem com água." : n >= 12 ? "Álcoois graxos assim são emolientes em cremes." : "Quanto maior a cadeia, menos se mistura com água."}`);
  if (n <= 20) O(n, 2 * n, { O: 1 }, pr + "anal", `Aldeído de ${n} carbono${n > 1 ? "s" : ""}, com o grupo −CHO na ponta da cadeia.${n >= 3 ? ` Tem a mesma fórmula da ${low}anona (uma cetona): são isômeros.` : ""}`);
  if (n <= 20) O(n, 2 * n, { O: 2 }, "Ácido " + low + "anoico", `Ácido carboxílico de ${n} carbono${n > 1 ? "s" : ""}, com o grupo −COOH. ${n >= 12 ? "É um ácido graxo, componente das gorduras e dos sabões." : "É um ácido fraco."}`, "acido");
  if (n <= 14) O(n, 2 * n + 3, { N: 1 }, pr + "ilamina", `Amina primária de ${n} carbono${n > 1 ? "s" : ""}, com o grupo −NH₂. Aminas são bases fracas e muitas são fármacos.`);
  if (n <= 14) O(n, 2 * n + 1, { Cl: 1 }, "Cloro" + low + "ano", `Haleto orgânico: ${low}ano com um cloro no lugar de um hidrogênio.`);
  if (n <= 12) O(n, 2 * n + 1, { N: 1, O: 1 }, pr + "anamida", `Amida de ${n} carbono${n > 1 ? "s" : ""}: a mesma ligação que une os aminoácidos nas proteínas.`);
  if (n <= 12) O(n, 2 * n + 2, { O: 2 }, pr + "anodiol", `Diol (dois grupos −OH) de ${n} carbonos.${n === 2 ? " O etilenoglicol é tóxico; o propilenoglicol (3 C) é seguro e muito usado como solvente de medicamentos." : ""}`);
}
// derivados do benzeno
[["Cl", "Clorobenzeno"], ["Br", "Bromobenzeno"], ["F", "Fluorobenzeno"], ["I", "Iodobenzeno"], ["NH2", "Anilina"], ["NO2", "Nitrobenzeno"], ["CHO", "Benzaldeído"], ["COOH", "Ácido benzoico"], ["CH2OH", "Álcool benzílico"], ["CN", "Benzonitrila"], ["OCH3", "Anisol"], ["C2H5", "Etilbenzeno"], ["CHCH2", "Estireno"]]
  .forEach(([g, n]) => add({ cnt: soma({ C: 6, H: 5 }, lerFormula(g)), p: "C₆H₅" + bonita(g), n, c: "organico", d: `Derivado do benzeno com o grupo ${bonita(g)} no anel.${n === "Ácido benzoico" ? " Conservante de alimentos e medicamentos." : n === "Anilina" ? " Base de corantes e do paracetamol." : n === "Álcool benzílico" ? " Conservante de injetáveis." : ""}` }));

/* ---------- 5. ácidos, bases, sais e óxidos gerados ---------- */
const CAT_ = [ // [fórmula, nome, carga, curiosidade]
 ["H", "hidrogênio", 1, ""], ["Li", "lítio", 1, "O lítio estabiliza o humor no transtorno bipolar."], ["Na", "sódio", 1, "O sódio é o principal cátion do líquido extracelular."],
 ["K", "potássio", 1, "O potássio é o principal cátion de dentro das células; controla o ritmo do coração."], ["Rb", "rubídio", 1, ""], ["Cs", "césio", 1, ""],
 ["Ag", "prata", 1, "A prata tem ação antimicrobiana (sulfadiazina de prata em queimaduras)."], ["NH4", "amônio", 1, "O amônio é o cátion formado pela amônia com um H⁺."],
 ["Mg", "magnésio", 2, "O magnésio age como laxante e antiácido."], ["Ca", "cálcio", 2, "O cálcio forma ossos e dentes e participa da contração muscular e da coagulação."],
 ["Sr", "estrôncio", 2, ""], ["Ba", "bário", 2, "Íons de bário são tóxicos, mas o sulfato de bário é insolúvel e serve de contraste em raio-X."],
 ["Zn", "zinco", 2, "O zinco ajuda na cicatrização e na imunidade."], ["Fe", "ferro(II)", 2, "O ferro(II) é a forma absorvida no intestino e usada contra anemia."],
 ["Cu", "cobre(II)", 2, "Sais de cobre(II) costumam ser azuis."], ["Mn", "manganês(II)", 2, ""], ["Ni", "níquel(II)", 2, "O níquel é uma causa comum de alergia de contato."],
 ["Co", "cobalto(II)", 2, "O cobalto está no centro da vitamina B12."], ["Pb", "chumbo(II)", 2, "O chumbo é tóxico e se acumula no corpo (saturnismo)."],
 ["Sn", "estanho(II)", 2, "O fluoreto de estanho é usado em cremes dentais."], ["Hg", "mercúrio(II)", 2, "O mercúrio é muito tóxico para rins e nervos."],
 ["Cd", "cádmio", 2, "O cádmio é tóxico e se acumula nos rins."], ["Al", "alumínio", 3, "O alumínio é usado em antiácidos e antitranspirantes."],
 ["Fe", "ferro(III)", 3, "O ferro(III) é a forma transportada no sangue pela transferrina."], ["Cr", "cromo(III)", 3, ""], ["Au", "ouro(III)", 3, "Sais de ouro já foram usados contra artrite reumatoide."],
 ["Bi", "bismuto", 3, "O bismuto é usado contra a bactéria H. pylori no estômago."],
 ["Cu", "cobre(I)", 1, ""], ["Tl", "tálio(I)", 1, "O tálio é muito tóxico."], ["Au", "ouro(I)", 1, ""],
 ["Be", "berílio", 2, ""], ["Ra", "rádio", 2, "O rádio é radioativo; foi estudado por Marie Curie."], ["Pt", "platina(II)", 2, "A cisplatina, um composto de platina, é um quimioterápico."],
 ["Pd", "paládio(II)", 2, ""], ["Mn", "manganês(III)", 3, ""], ["Co", "cobalto(III)", 3, ""], ["V", "vanádio(III)", 3, ""],
 ["Ga", "gálio", 3, "O gálio-67 é usado em exames de imagem."], ["In", "índio", 3, ""], ["Sb", "antimônio(III)", 3, "Compostos de antimônio tratam a leishmaniose."],
 ["La", "lantânio", 3, "O carbonato de lantânio reduz o fósforo do sangue em pacientes renais."], ["Gd", "gadolínio", 3, "O gadolínio é o contraste da ressonância magnética."],
 ["Ce", "cério(III)", 3, ""], ["Sn", "estanho(IV)", 4, ""], ["Pb", "chumbo(IV)", 4, ""], ["Ti", "titânio(IV)", 4, "O titânio é usado em próteses e implantes por ser biocompatível."],
];
const AN = [ // [fórmula, nome do sal, carga, nome do ácido ("" = não forma ácido novo), curiosidade]
 ["F", "Fluoreto", 1, "fluorídrico", "O fluoreto fortalece o esmalte dos dentes."], ["Cl", "Cloreto", 1, "clorídrico", "Cloretos costumam ser solúveis em água."],
 ["Br", "Brometo", 1, "bromídrico", "Brometos já foram usados como sedativos."], ["I", "Iodeto", 1, "iodídrico", "O iodeto é usado pela tireoide para produzir seus hormônios."],
 ["OH", "Hidróxido", 1, "", "Hidróxidos são bases: liberam OH⁻ e neutralizam ácidos."], ["NO3", "Nitrato", 1, "nítrico", "Quase todos os nitratos são solúveis em água."],
 ["NO2", "Nitrito", 1, "nitroso", "Nitritos conservam carnes; em excesso oxidam a hemoglobina."], ["CN", "Cianeto", 1, "cianídrico", "Cianetos são venenos potentes."],
 ["HCO3", "Bicarbonato", 1, "", "O bicarbonato é o principal tampão do sangue."], ["ClO", "Hipoclorito", 1, "hipocloroso", "O hipoclorito é o princípio ativo da água sanitária."],
 ["ClO3", "Clorato", 1, "clórico", "Cloratos são oxidantes fortes."], ["ClO4", "Perclorato", 1, "perclórico", "Percloratos são oxidantes muito fortes."],
 ["MnO4", "Permanganato", 1, "permangânico", "O permanganato é oxidante e antisséptico, de cor violeta."], ["H2PO4", "Di-hidrogenofosfato", 1, "", "Fosfatos atuam como tampão na urina e nas células."],
 ["HSO4", "Hidrogenossulfato", 1, "", "É um sal ácido, intermediário do ácido sulfúrico."], ["C2H3O2", "Acetato", 1, "", "O acetato vem do ácido acético, o do vinagre."],
 ["SCN", "Tiocianato", 1, "tiociânico", "O tiocianato forma um complexo vermelho-sangue com o ferro(III), um teste clássico."], ["IO3", "Iodato", 1, "iódico", "O iodato de potássio é adicionado ao sal de cozinha para prevenir o bócio."],
 ["BrO3", "Bromato", 1, "brômico", ""], ["O", "Óxido", 2, "", "Óxidos de metais com água formam bases."],
 ["O2", "Peróxido", 2, "", "Peróxidos liberam oxigênio e são oxidantes."], ["S", "Sulfeto", 2, "", "Muitos sulfetos metálicos são insolúveis e coloridos."],
 ["SO4", "Sulfato", 2, "sulfúrico", "A maioria dos sulfatos é solúvel, exceto os de bário, cálcio e chumbo."], ["SO3", "Sulfito", 2, "sulfuroso", "Sulfitos são conservantes e antioxidantes."],
 ["CO3", "Carbonato", 2, "carbônico", "Carbonatos reagem com ácidos liberando CO₂ (efervescência)."], ["CrO4", "Cromato", 2, "crômico", "Cromatos são amarelos e tóxicos."],
 ["Cr2O7", "Dicromato", 2, "dicrômico", "O dicromato é alaranjado e era usado no bafômetro antigo."], ["HPO4", "Hidrogenofosfato", 2, "", "Componente de soluções tampão."],
 ["C2O4", "Oxalato", 2, "oxálico", "O oxalato de cálcio forma a maioria dos cálculos renais."], ["SiO3", "Silicato", 2, "silícico", "Silicatos formam vidro, areia e argila."],
 ["S2O3", "Tiossulfato", 2, "tiossulfúrico", "O tiossulfato de sódio é antídoto do cianeto."], ["PO4", "Fosfato", 3, "fosfórico", "O fosfato de cálcio forma a parte mineral de ossos e dentes."],
 ["N", "Nitreto", 3, "", "Nitretos são compostos duros e cerâmicos."],
 ["HCOO", "Formiato", 1, "", "Vem do ácido fórmico."], ["C3H5O3", "Lactato", 1, "", "O lactato de sódio faz parte do soro Ringer com lactato."],
 ["C6H11O7", "Gluconato", 1, "glucônico", "Gluconatos são sais bem tolerados: o gluconato de cálcio é usado na emergência e o de zinco em suplementos."],
 ["C7H5O2", "Benzoato", 1, "", "O benzoato de sódio é conservante de xaropes e alimentos."], ["C7H5O3", "Salicilato", 1, "", "Salicilatos são parentes da Aspirina; o salicilato de metila é a pomada de cheiro de menta."],
 ["C3H5O2", "Propionato", 1, "", "Propionatos são conservantes contra fungos."], ["C18H35O2", "Estearato", 1, "", "O estearato de magnésio é o lubrificante mais usado na fabricação de comprimidos."],
 ["C12H23O2", "Laurato", 1, "", "Sais de ácidos graxos são sabões."], ["C4H4O6", "Tartarato", 2, "tartárico", "Tartaratos aparecem em sais efervescentes e no vinho."],
 ["C4H4O5", "Malato", 2, "málico", "O malato é o ácido da maçã e participa do ciclo de Krebs."], ["C4H2O4", "Fumarato", 2, "fumárico", "Vários fármacos são vendidos como fumarato, como o fumarato ferroso contra anemia."],
 ["C4H4O4", "Succinato", 2, "succínico", "O succinato participa do ciclo de Krebs; o succinato de metoprolol é um anti-hipertensivo."],
 ["C6H5O7", "Citrato", 3, "", "Citratos são anticoagulantes em bolsas de sangue e o citrato de potássio previne cálculos renais."], ["AsO4", "Arseniato", 3, "arsênico", "Compostos de arsênio são tóxicos."], ["BO3", "Borato", 3, "bórico", "O ácido bórico é um antisséptico fraco."],
];
const FAMOSOS = { // descrições especiais para os sais mais importantes na farmácia
 ClNa: "O sal de cozinha. Dissolvido a 0,9% é o soro fisiológico, isotônico com o sangue.", CHNaO3: "O bicarbonato de sódio: antiácido e alcalinizante; nos efervescentes reage com ácido cítrico liberando CO₂.",
 CCaO3: "O carbonato de cálcio: calcário, casca de ovo e suplemento de cálcio; também é antiácido.", HMgO2: "", H2MgO2: "O leite de magnésia: antiácido e laxante.",
 AlH3O3: "Antiácido que neutraliza o HCl do estômago; pode prender o intestino.", KMnO4: "Permanganato de potássio: em solução bem diluída é usado em banhos antissépticos de feridas.",
 AgNO3: "Nitrato de prata: cauteriza verrugas e já foi usado nos olhos de recém-nascidos.", MgO4S: "O sal amargo (sal de Epsom): laxante e usado para prevenir convulsão na eclâmpsia.",
 OZn: "Óxido de zinco: protetor da pele em pomadas para assaduras e protetor solar físico.", ClK: "Cloreto de potássio: repõe potássio. Injetado puro e rápido pode parar o coração.",
 CaCl2: "Cloreto de cálcio: repõe cálcio na emergência e absorve umidade.", FeO4S: "Sulfato ferroso: o suplemento clássico contra anemia ferropriva.",
 BaO4S: "Sulfato de bário: insolúvel, serve de contraste no raio-X do sistema digestório.", CLi2O3: "Carbonato de lítio: estabilizador de humor no transtorno bipolar; precisa de controle da dose no sangue.",
 ClNaO: "Hipoclorito de sódio: a água sanitária; diluído (líquido de Dakin) limpa feridas.", HNaO: "Hidróxido de sódio: a soda cáustica, muito corrosiva.",
 CaH2O2: "Hidróxido de cálcio: a cal hidratada; usado em odontologia no tratamento de canal.", ClH: "O ácido do estômago (suco gástrico, pH 1 a 2).",
 H2O4S: "Ácido sulfúrico: o ácido mais produzido no mundo; muito corrosivo e desidratante.", HNO3: "Ácido nítrico: oxidante forte, usado para fabricar fertilizantes e explosivos.",
 H3O4P: "Ácido fosfórico: presente nos refrigerantes de cola e em produtos odontológicos.", CH2O3: "Ácido carbônico: forma-se quando o CO₂ se dissolve na água; dá o gás do refrigerante.",
 BH3O3: "Ácido bórico: antisséptico fraco usado em água boricada para os olhos.", INa: "", IK: "Iodeto de potássio: protege a tireoide em acidentes nucleares.",
 FNa: "Fluoreto de sódio: adicionado à água e aos cremes dentais contra a cárie.", Na2O3S2: "Tiossulfato de sódio: antídoto do cianeto.",
};
const mdc = (a, b) => b ? mdc(b, a % b) : a;
const parte = (f, k) => k === 1 ? bonita(f) : (/^[A-Z][a-z]?$/.test(f) ? bonita(f) + SUB[k] : "(" + bonita(f) + ")" + bonita(String(k)));
for (const [cf, cn, cq, cfact] of CAT_) for (const [af, an, aq, acido, afact] of AN) {
  const l = cq * aq / mdc(cq, aq), kc = l / cq, ka = l / aq;
  const cnt = soma(lerFormula(cf), lerFormula(af), kc, ka), k = chave(cnt);
  if (cf === "H") {
    if (!acido) continue;
    const anFormula = af === "C2H3O2" ? "" : af;
    add({ cnt, p: (kc > 1 ? "H" + SUB[kc] : "H") + bonita(anFormula), n: "Ácido " + acido, c: "acido", d: (FAMOSOS[k] ? FAMOSOS[k] + " " : "") + `Ácido formado pelo H⁺ e pelo ânion ${an.toLowerCase()}. Em água libera H⁺ e deixa o pH abaixo de 7. ${afact}` });
    continue;
  }
  const tipo = af === "OH" ? "base" : (af === "O" || af === "O2") ? "oxido" : "sal";
  const tipoN = tipo === "base" ? "Base" : tipo === "oxido" ? "Óxido" : "Sal";
  add({ cnt, p: parte(cf, kc) + parte(af === "C2H3O2" ? "CH3COO" : af, ka).replace(/^(?=C)/, ""), n: `${an} de ${cn}`, c: tipo,
    d: (FAMOSOS[k] ? FAMOSOS[k] + " " : "") + `${tipoN} formado pelo cátion ${cn} (carga ${cq}+) e pelo ânion ${an.toLowerCase()} (carga ${aq}−). ${afact} ${cfact}`.trim() });
}
// óxidos de ametais e semimetais
[["B2O3", "Óxido de boro"], ["SiO2", "Dióxido de silício", "A sílica: areia, quartzo e vidro; também é excipiente em comprimidos."], ["P4O10", "Pentóxido de fósforo"], ["P2O5", "Pentóxido de difósforo", "Desidratante poderoso de laboratório."],
 ["Cl2O", "Monóxido de dicloro"], ["ClO2", "Dióxido de cloro", "Desinfetante de água."], ["N2O3", "Trióxido de dinitrogênio"], ["N2O4", "Tetróxido de dinitrogênio"], ["N2O5", "Pentóxido de dinitrogênio"],
 ["SeO2", "Dióxido de selênio"], ["TiO2", "Dióxido de titânio", "Pigmento branco de comprimidos, pastas de dente e protetor solar."], ["Fe3O4", "Magnetita", "Óxido de ferro magnético."], ["XeF2", "Difluoreto de xenônio", "Prova de que até gás nobre pode reagir."]]
  .forEach(([f, n, d]) => add({ f, n, c: "oxido", d: d || "Óxido molecular: formado por um ametal ligado ao oxigênio. Com água costuma formar ácido." }));

/* ---------- 6. regras de mistura ---------- */
const SOBRA = [
  [{ H: 2, O: 1 }, "Reação com liberação de água (como na neutralização: ácido + base → sal + água)."],
  [{ H: 4, O: 2 }, "Reação com liberação de 2 moléculas de água."],
  [{ H: 6, O: 3 }, "Reação com liberação de 3 moléculas de água."],
  [{ H: 1 }, "Reação com liberação de hidrogênio (como metal + ácido → sal + H₂)."],
  [{ H: 2 }, "Reação com liberação de gás hidrogênio (H₂)."],
  [{ C: 1, O: 3, H: 2 }, "Efervescência: liberou gás carbônico e água (como bicarbonato + ácido)."],
  [{ C: 1, O: 2 }, "Reação com liberação de gás carbônico (CO₂)."],
  [{ C: 2, H: 4, O: 2 }, "Acetilação: liberou ácido acético (é assim que se fabrica a Aspirina)."],
  [{ H: 1, Cl: 1 }, "Reação com liberação de ácido clorídrico (HCl)."],
];
function misturar(a, b) {
  const A = BANCO.get(a), B = BANCO.get(b);
  if (!A || !B) return null;
  if (a === "⚡" || b === "⚡") {
    const o = a === "⚡" ? B : A;
    if (a === "⚡" && b === "⚡") return { msg: "Energia com energia só esquenta a bancada. Tente com um elemento!" };
    if (o.c !== "elemento") return { msg: "A Energia só funciona com elementos: ela adiciona um próton e cria o próximo elemento." };
    if (o.z >= 118) return { msg: "Oganessônio (118) é o último elemento conhecido!" };
    return { k: PORZ[o.z + 1].s, nota: "Captura de próton: o núcleo ganhou mais um próton." };
  }
  const tot = soma(A.cnt, B.cnt), k = chave(tot);
  if (BANCO.has(k)) return { k };
  if (A.c === "elemento" && B.c === "elemento") return A.z + B.z <= 118 ? { k: PORZ[A.z + B.z].s, nota: "Fusão nuclear: os núcleos se juntaram e somaram os prótons." } : null;
  for (const [tira, nota] of SOBRA) {               // reações que soltam um subproduto
    const r = soma(tot, tira, 1, -1);
    if (Object.values(r).some(v => v < 0)) continue;
    const kr = chave(r), it = BANCO.get(kr);
    if (it && kr !== a && kr !== b && it.c !== "elemento") return { k: kr, nota };
  }
  return null;
}
const massaMolar = c => Object.entries(c).reduce((t, [e, n]) => t + (MASSA[e] || 0) * n, 0);

/* ---------- 7. progresso salvo ---------- */
const KEY = "estudos-yaya-lab";
const INICIO = ["H", "O", "C", "N", "⚡"];
let D = { d: {}, o: [] };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.d) D = s; } catch (e) {}
for (const k of INICIO) if (!D.d[k]) { D.d[k] = 1; D.o.push(k); }
const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
const TOTAL = BANCO.size;
const totCat = {}; for (const it of BANCO.values()) totCat[it.c] = (totCat[it.c] || 0) + 1;

/* ---------- 8. interface ---------- */
let esc = s => String(s), ico = () => "";
const tag = c => `<span class="lb-tag" style="--cc:${CAT[c][1]}">${CAT[c][0]}</span>`;
const fsz = p => p.length <= 2 ? 22 : p.length <= 4 ? 18 : p.length <= 7 ? 14 : 11;

function render(view, h) {
  esc = h.esc; ico = h.ico;
  try { localStorage.setItem("estudos-yaya-lab-on", "1"); } catch (e) {}
  view.innerHTML = `${h.embutido ? "" : `<div class="head"><h1>Laboratório de Misturas</h1><p>Arraste um item da lista para a bancada e solte um em cima do outro para misturar. No celular, toque em dois itens da bancada. Cada descoberta vai para o livro.</p></div>`}
  <div class="lab">
    <section class="lab-mesa glass" id="mesa" aria-label="Bancada">
      <div class="lab-ferr"><button class="btn sm g" id="lb-limpa">Limpar bancada</button><button class="btn sm g" id="lb-dica">Me dá uma pista</button><button class="btn sm a" id="lb-livro">${ico("livro")} Livro <b id="lb-nlivro"></b></button></div>
      <div class="lab-vazio" id="lb-vazio"><b>Bancada vazia</b><span>Comece levando o <b>Hidrogênio</b> e o <b>Oxigênio</b> para cá e solte um sobre o outro.</span></div>
      <div class="lab-info hide" id="lb-info"></div>
    </section>
    <aside class="lab-lado glass" aria-label="Itens descobertos">
      <div class="lab-prog"><div><b id="lb-cont"></b><small>descobertas de ${TOTAL.toLocaleString("pt-BR")}</small></div><div class="lab-barra"><i id="lb-barra"></i></div></div>
      <label class="lab-busca">${ico("busca")}<input id="lb-q" type="search" placeholder="Procurar item" autocomplete="off"></label>
      <div class="lab-ord" role="group" aria-label="Ordem"><button class="chip" aria-pressed="true" data-o="r">Recentes</button><button class="chip" aria-pressed="false" data-o="a">A–Z</button><button class="chip" aria-pressed="false" data-o="e">Elementos</button></div>
      <div class="lab-lista" id="lb-lista"></div>
    </aside>
  </div>
  <div id="lb-toast" class="lab-toast" aria-live="polite"></div>`;

  const mesa = view.querySelector("#mesa"), lista = view.querySelector("#lb-lista"), info = view.querySelector("#lb-info");
  let ordem = "r", sel = null, zTop = 5;

  function atualizaCont() {
    const n = D.o.length;
    view.querySelector("#lb-cont").textContent = n.toLocaleString("pt-BR");
    view.querySelector("#lb-nlivro").textContent = n;
    view.querySelector("#lb-barra").style.width = Math.max(1, n / TOTAL * 100) + "%";
  }
  function chip(k, novo) {
    const it = BANCO.get(k);
    return `<button class="lab-chip${novo ? " novo" : ""}" data-k="${esc(k)}" style="--cc:${CAT[it.c][1]}"><span class="lab-f">${esc(it.p)}</span><span class="lab-n">${esc(it.n)}</span></button>`;
  }
  function desenhaLista(destaque) {
    const q = (view.querySelector("#lb-q").value || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    let ks = D.o.slice();
    if (ordem === "r") ks.reverse();
    if (ordem === "a") ks.sort((a, b) => BANCO.get(a).n.localeCompare(BANCO.get(b).n, "pt"));
    if (ordem === "e") ks = ks.filter(k => BANCO.get(k).c === "elemento").sort((a, b) => BANCO.get(a).z - BANCO.get(b).z);
    if (q) ks = ks.filter(k => { const it = BANCO.get(k); return (it.n + " " + it.p + " " + k).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q); });
    lista.innerHTML = ks.length ? ks.map(k => chip(k, k === destaque)).join("") : `<p class="soft" style="padding:8px">Nada com esse nome ainda.</p>`;
  }
  view.querySelectorAll(".lab-ord .chip").forEach(b => b.onclick = () => { ordem = b.dataset.o; view.querySelectorAll(".lab-ord .chip").forEach(x => x.setAttribute("aria-pressed", x === b)); desenhaLista(); });
  view.querySelector("#lb-q").oninput = () => desenhaLista();

  /* itens na bancada */
  const vazio = () => view.querySelector("#lb-vazio").classList.toggle("hide", !!mesa.querySelector(".lab-it"));
  function poe(k, x, y, anima) {
    const it = BANCO.get(k), el = document.createElement("div");
    el.className = "lab-it" + (anima ? " surge" : ""); el.dataset.k = k; el.tabIndex = 0;
    el.style.setProperty("--cc", CAT[it.c][1]);
    el.innerHTML = `<b style="font-size:${fsz(it.p)}px">${esc(it.p)}</b><small>${esc(it.n)}</small>`;
    const r = mesa.getBoundingClientRect();
    x = Math.max(44, Math.min(r.width - 44, x)); y = Math.max(70, Math.min(r.height - 44, y));
    el.style.left = x + "px"; el.style.top = y + "px"; el.style.zIndex = ++zTop;
    mesa.appendChild(el); vazio(); return el;
  }
  const centro = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  function alvoEm(x, y, menos) {
    for (const o of [...mesa.querySelectorAll(".lab-it")].reverse()) {
      if (o === menos) continue; const r = o.getBoundingClientRect();
      if (x > r.left - 8 && x < r.right + 8 && y > r.top - 8 && y < r.bottom + 8) return o;
    }
    return null;
  }
  function lugarLivre() {
    const r = mesa.getBoundingClientRect();
    for (let t = 0; t < 30; t++) {
      const x = 60 + Math.random() * (r.width - 120), y = 90 + Math.random() * (r.height - 150);
      if (!alvoEm(r.left + x, r.top + y)) return [x, y];
    }
    return [r.width / 2 + (Math.random() - .5) * 60, r.height / 2 + (Math.random() - .5) * 60];
  }

  /* efeitos */
  function faiscas(x, y, cor, n = 16) {
    const r = mesa.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i"); p.className = "lab-p"; p.style.left = (x - r.left) + "px"; p.style.top = (y - r.top) + "px"; p.style.background = Math.random() < .3 ? "#fff" : cor;
      mesa.appendChild(p);
      const a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 70;
      p.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * v}px),calc(-50% + ${Math.sin(a) * v + 20}px)) scale(.2)`, opacity: 0 }], { duration: 500 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }
  let tT;
  function toast(html, cor) {
    const t = view.querySelector("#lb-toast"); t.innerHTML = html; t.style.setProperty("--cc", cor || "#f6a8c2");
    t.classList.remove("vis"); void t.offsetWidth; t.classList.add("vis"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("vis"), 4200);
  }
  function mostraInfo(k) {
    const it = BANCO.get(k);
    info.innerHTML = `<div class="lab-info-f" style="--cc:${CAT[it.c][1]}">${esc(it.p)}</div><div><div class="lab-info-t"><b>${esc(it.n)}</b>${tag(it.c)}</div><p>${esc(it.d)}</p></div><button class="lab-x" aria-label="Fechar">${ico("x")}</button>`;
    info.classList.remove("hide"); info.querySelector(".lab-x").onclick = () => info.classList.add("hide");
  }

  /* mistura */
  function junta(e1, e2) {
    const a = e1.dataset.k, b = e2.dataset.k, res = misturar(a, b);
    const [x1, y1] = centro(e1), [x2, y2] = centro(e2), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, r = mesa.getBoundingClientRect();
    if (!res || !res.k) {
      [e1, e2].forEach(el => { el.classList.remove("nao"); void el.offsetWidth; el.classList.add("nao"); });
      e1.style.left = (parseFloat(e1.style.left) + (x1 < x2 ? -34 : 34)) + "px";
      toast(`<b>Nada se formou</b><span>${esc(res && res.msg ? res.msg : `${BANCO.get(a).n} + ${BANCO.get(b).n} não forma um composto estável conhecido. Tente outra combinação!`)}</span>`, "#a3a3a0");
      return;
    }
    [e1, e2].forEach(el => { el.style.transition = "left .22s, top .22s, transform .22s, opacity .22s"; el.style.left = (mx - r.left) + "px"; el.style.top = (my - r.top) + "px"; el.style.transform = "translate(-50%,-50%) scale(.6)"; el.style.opacity = "0"; });
    setTimeout(() => {
      e1.remove(); e2.remove();
      const novo = !D.d[res.k], it = BANCO.get(res.k), cor = CAT[it.c][1];
      const el = poe(res.k, mx - r.left, my - r.top, true);
      faiscas(mx, my, cor, novo ? 30 : 12);
      if (novo) {
        D.d[res.k] = [a, b]; D.o.push(res.k); salvar(); atualizaCont(); desenhaLista(res.k);
        el.classList.add("brilha");
        toast(`<b>✦ Nova descoberta: ${esc(it.n)} <span class="lab-tf">${esc(it.p)}</span></b><span>${res.nota ? "<i>" + esc(res.nota) + "</i> " : ""}${esc(it.d)}</span>`, cor);
      } else mostraInfo(res.k);
      sel = null;
    }, 230);
  }

  /* arrastar (mouse e dedo) */
  let arr = null;
  function começa(e, origem, k) {
    if (e.button > 0) return;
    const [cx, cy] = [e.clientX, e.clientY];
    arr = { origem, k, x0: cx, y0: cy, mov: false, toqueLista: !origem.classList.contains("lab-it") && e.pointerType !== "mouse", el: origem.classList.contains("lab-it") ? origem : null, fant: null, id: e.pointerId };
    if (arr.el) { const r = arr.el.getBoundingClientRect(); arr.dx = cx - (r.left + r.width / 2); arr.dy = cy - (r.top + r.height / 2); }
  }
  function move(e) {
    if (!mesa.isConnected) { removeEventListener("pointermove", move); removeEventListener("pointerup", solta); return; }
    if (!arr || e.pointerId !== arr.id) return;
    const dx = e.clientX - arr.x0, dy = e.clientY - arr.y0;
    if (!arr.mov && Math.hypot(dx, dy) < 6) return;
    if (arr.toqueLista) { arr = null; return; } // no celular, arrastar a lista é rolar
    if (!arr.mov) {
      arr.mov = true;
      if (!arr.el) { // arrastando da lista: cria um fantasma
        const it = BANCO.get(arr.k); arr.fant = document.createElement("div"); arr.fant.className = "lab-it lab-fant"; arr.fant.style.setProperty("--cc", CAT[it.c][1]);
        arr.fant.innerHTML = `<b style="font-size:${fsz(it.p)}px">${esc(it.p)}</b><small>${esc(it.n)}</small>`; document.body.appendChild(arr.fant);
      } else { arr.el.classList.add("pega"); arr.el.style.zIndex = ++zTop; }
    }
    e.preventDefault();
    const r = mesa.getBoundingClientRect();
    if (arr.fant) { arr.fant.style.left = e.clientX + "px"; arr.fant.style.top = e.clientY + "px"; }
    else { arr.el.style.left = (e.clientX - arr.dx - r.left) + "px"; arr.el.style.top = (e.clientY - arr.dy - r.top) + "px"; }
    mesa.querySelectorAll(".lab-it.mira").forEach(o => o.classList.remove("mira"));
    const alvo = alvoEm(e.clientX, e.clientY, arr.el); if (alvo) alvo.classList.add("mira");
  }
  function solta(e) {
    if (!arr || e.pointerId !== arr.id) return;
    const a = arr; arr = null;
    mesa.querySelectorAll(".lab-it.mira").forEach(o => o.classList.remove("mira"));
    const r = mesa.getBoundingClientRect(), dentro = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    if (!a.mov) { // foi um toque/clique
      if (!a.el) { const [x, y] = lugarLivre(); const el = poe(a.k, x, y, true); if (sel) { sel.classList.remove("sel"); junta(sel, el); sel = null; } return; }
      if (sel && sel !== a.el && sel.isConnected) { sel.classList.remove("sel"); const s = sel; sel = null; junta(s, a.el); return; }
      if (sel === a.el) { sel.classList.remove("sel"); sel = null; return; }
      if (sel) sel.classList.remove("sel");
      sel = a.el; sel.classList.add("sel"); mostraInfo(a.k); return;
    }
    if (a.fant) {
      a.fant.remove();
      if (!dentro) return;
      const alvo = alvoEm(e.clientX, e.clientY);
      const el = poe(a.k, e.clientX - r.left, e.clientY - r.top, true);
      if (alvo) junta(alvo, el);
      return;
    }
    a.el.classList.remove("pega");
    if (!dentro) { a.el.classList.add("sai"); setTimeout(() => { a.el.remove(); vazio(); }, 200); if (sel === a.el) sel = null; return; }
    const alvo = alvoEm(e.clientX, e.clientY, a.el);
    if (alvo) junta(alvo, a.el);
  }
  lista.addEventListener("pointerdown", e => { const c = e.target.closest(".lab-chip"); if (c) começa(e, c, c.dataset.k); });
  mesa.addEventListener("pointerdown", e => { const it = e.target.closest(".lab-it"); if (it) { começa(e, it, it.dataset.k); it.setPointerCapture?.(e.pointerId); } });
  mesa.addEventListener("dblclick", e => { const it = e.target.closest(".lab-it"); if (it) { const r = mesa.getBoundingClientRect(), [x, y] = centro(it); poe(it.dataset.k, x - r.left + 30, y - r.top + 24, true); } });
  addEventListener("pointermove", move, { passive: false });
  addEventListener("pointerup", solta); addEventListener("pointercancel", e => { if (arr && arr.fant) arr.fant.remove(); arr = null; });
  // limpa os ouvintes globais quando a página trocar
  const vigia = new MutationObserver(() => { if (!mesa.isConnected) { removeEventListener("pointermove", move); removeEventListener("pointerup", solta); vigia.disconnect(); } });
  vigia.observe(view, { childList: true });
  // teclado: Enter na lista põe na bancada
  lista.addEventListener("keydown", e => { const c = e.target.closest(".lab-chip"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const [x, y] = lugarLivre(); poe(c.dataset.k, x, y, true); } });

  view.querySelector("#lb-limpa").onclick = () => { mesa.querySelectorAll(".lab-it").forEach(x => x.remove()); sel = null; info.classList.add("hide"); vazio(); };
  view.querySelector("#lb-livro").onclick = () => livro();
  view.querySelector("#lb-dica").onclick = () => {
    const ks = D.o; let achou = null;
    for (let t = 0; t < 6000 && !achou; t++) {
      const a = ks[Math.random() * ks.length | 0], b = ks[Math.random() * ks.length | 0], r = misturar(a, b);
      if (r && r.k && !D.d[r.k]) achou = [a, b];
    }
    if (!achou) { toast("<b>Sem pista agora</b><span>Tente misturar a Energia com alguns elementos para liberar novos.</span>"); return; }
    const [a, b] = achou, A = BANCO.get(a);
    toast(`<b>Pista</b><span>Experimente misturar <b>${esc(A.n)} (${esc(A.p)})</b> com outro item que você já tem...${Math.random() < .5 ? ` Talvez algo com ${Object.keys(BANCO.get(b).cnt).join(", ") || "Energia"}.` : ""}</span>`, "#f6c35b");
  };

  /* livro de descobertas */
  function livro(abrir) {
    const ov = document.createElement("div"); ov.className = "lab-livro"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Livro de descobertas");
    let filtro = "todos";
    ov.innerHTML = `<div class="lb-box"><div class="lb-top"><div><h2>Livro de descobertas</h2><p class="soft">${D.o.length.toLocaleString("pt-BR")} de ${TOTAL.toLocaleString("pt-BR")} itens descobertos</p></div><button class="lab-x lb-fecha" aria-label="Fechar">${ico("x")}</button></div>
      <div class="lb-cats">${["todos", ...Object.keys(CAT)].map(c => { const n = c === "todos" ? D.o.length : D.o.filter(k => BANCO.get(k).c === c).length, t = c === "todos" ? TOTAL : totCat[c] || 0; return `<button class="lb-cat" data-c="${c}" aria-pressed="${c === "todos"}" style="--cc:${c === "todos" ? "#ededeb" : CAT[c][1]}"><b>${c === "todos" ? "Todos" : CAT[c][0]}</b><small>${n} / ${t}</small><i style="width:${t ? n / t * 100 : 0}%"></i></button>`; }).join("")}</div>
      <label class="lab-busca">${ico("busca")}<input type="search" placeholder="Procurar no livro" class="lb-q"></label>
      <div class="lb-corpo"><div class="lb-grade"></div><div class="lb-det hide"></div></div></div>`;
    document.body.appendChild(ov); document.body.classList.add("egg-on");
    const grade = ov.querySelector(".lb-grade"), det = ov.querySelector(".lb-det");
    const fechar = () => { ov.remove(); document.body.classList.remove("egg-on"); removeEventListener("keydown", tecla); };
    const tecla = e => { if (e.key === "Escape") fechar(); };
    addEventListener("keydown", tecla);
    ov.querySelector(".lb-fecha").onclick = fechar; ov.addEventListener("click", e => { if (e.target === ov) fechar(); });
    function pinta() {
      const q = ov.querySelector(".lb-q").value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      let ks = D.o.slice().reverse().filter(k => filtro === "todos" || BANCO.get(k).c === filtro);
      if (q) ks = ks.filter(k => { const it = BANCO.get(k); return (it.n + " " + it.p).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q); });
      const falta = (filtro === "todos" ? TOTAL : totCat[filtro]) - D.o.filter(k => filtro === "todos" || BANCO.get(k).c === filtro).length;
      grade.innerHTML = ks.map(k => { const it = BANCO.get(k); return `<button class="lb-card" data-k="${esc(k)}" style="--cc:${CAT[it.c][1]}"><b style="font-size:${fsz(it.p) + 2}px">${esc(it.p)}</b><span>${esc(it.n)}</span></button>`; }).join("")
        + (q ? "" : Array.from({ length: Math.min(falta, 6) }, () => `<div class="lb-card lb-oculto"><b>?</b><span>Não descoberto</span></div>`).join(""))
        + (!q && falta > 6 ? `<div class="lb-card lb-oculto lb-mais"><b>+${(falta - 6).toLocaleString("pt-BR")}</b><span>esperando você</span></div>` : "");
    }
    function abre(k) {
      const it = BANCO.get(k), rec = D.d[k], cm = it.cnt;
      const comp = Object.entries(cm).map(([e, n]) => `<span class="lb-at"><b>${esc(e)}</b>×${n}</span>`).join("");
      const mm = massaMolar(cm);
      det.innerHTML = `<button class="btn sm g lb-volta">${ico("seta")} Voltar</button>
        <div class="lb-det-top" style="--cc:${CAT[it.c][1]}"><div class="lb-big">${esc(it.p)}</div><div><h3>${esc(it.n)}</h3>${tag(it.c)}</div></div>
        <p>${esc(it.d)}</p>
        <dl class="lb-dados">${mm ? `<div><dt>Massa molar</dt><dd>${mm.toFixed(2).replace(".", ",")} g/mol</dd></div>` : ""}${comp ? `<div><dt>Composição</dt><dd>${comp}</dd></div>` : ""}
        <div><dt>Como você descobriu</dt><dd>${Array.isArray(rec) ? `${esc(BANCO.get(rec[0]).n)} + ${esc(BANCO.get(rec[1]).n)}` : "Item inicial"}</dd></div></dl>
        <button class="btn a lb-poe">Levar para a bancada</button>`;
      det.classList.remove("hide"); grade.classList.add("hide"); det.scrollTop = 0;
      det.querySelector(".lb-volta").onclick = () => { det.classList.add("hide"); grade.classList.remove("hide"); };
      det.querySelector(".lb-poe").onclick = () => { fechar(); const [x, y] = lugarLivre(); poe(k, x, y, true); mostraInfo(k); };
    }
    ov.querySelectorAll(".lb-cat").forEach(b => b.onclick = () => { filtro = b.dataset.c; ov.querySelectorAll(".lb-cat").forEach(x => x.setAttribute("aria-pressed", x === b)); det.classList.add("hide"); grade.classList.remove("hide"); pinta(); });
    ov.querySelector(".lb-q").oninput = () => { det.classList.add("hide"); grade.classList.remove("hide"); pinta(); };
    grade.addEventListener("click", e => { const c = e.target.closest(".lb-card[data-k]"); if (c) abre(c.dataset.k); });
    pinta(); if (abrir) abre(abrir); ov.querySelector(".lb-fecha").focus();
  }

  atualizaCont(); desenhaLista();
  // começa com os itens iniciais na bancada quando o jogador ainda não descobriu nada
  if (D.o.length <= INICIO.length) { const r = mesa.getBoundingClientRect(); poe("H", r.width * .32, r.height * .45); poe("O", r.width * .62, r.height * .45); }
}

const liberado = () => { try { return localStorage.getItem("estudos-yaya-lab-on") === "1"; } catch (e) { return false; } };
return { render, liberado, total: TOTAL, misturar, BANCO };
})();
