/* =============================================================
   MATERIAL DA PROFESSORA (o que a Yasmin acha que vai cair)
   Baseado nos PDFs que ela mandou: Aula 1 e 2 de Histologia,
   AV1 de Embriologia e Histologia, lista de Cálculos (doses),
   lista de Química Geral (estequiometria e ligações) e o
   relatório do Estágio Supervisionado I.
   Acrescenta resumos, flashcards e questões nas disciplinas
   que já existem. Toda questão daqui tem prof:1, para o botão
   "Treinar o material da professora" do simulado.
   ============================================================= */
(()=>{
const add=(id,topicos,cards)=>{const d=D.find(x=>x.id===id);if(!d)return;d.topicos.push(...topicos);d.cards.push(...cards)};
const Q=(nome,lista)=>{BANCO[nome]=(BANCO[nome]||[]).concat(lista.map(q=>({...q,prof:1})))};

/* ---------------- EMBRIOLOGIA E HISTOLOGIA ---------------- */
add('embriologia',[
{t:'Técnicas histológicas: da biópsia à lâmina',r:'Para ver um tecido no microscópio, a amostra passa por uma sequência fixa de etapas até virar uma lâmina corada.',p:[
 'Coleta (biópsia): cirúrgica (incisão), endoscópica (órgãos ocos como estômago e intestino), por agulha (punção de fígado ou pulmão), cirurgia ampla (peças grandes, como mama e útero) ou necrópsia (após a morte). A amostra se chama espécime e vai em cassetes.',
 'Fixação e clivagem: a clivagem reduz o tamanho da peça para o fixador entrar rápido e evitar a autólise. O tipo de corte (sagital, transversal, oblíquo) define como o tecido entra no bloco.',
 'Desidratação: tira a água, porque a parafina não se mistura com água. Usa álcool em concentração CRESCENTE: 70%, 80%, 90% e absoluto (100%), 1 h cada banho.',
 'Diafanização ou clarificação: o XILOL tira o álcool (álcool e parafina não se misturam). O tecido fica quase transparente, por isso o nome clarificação.',
 'Impregnação: a parafina líquida entra no tecido em estufa a 60 °C (parafina I e II), dando rigidez para cortes finos.',
 'Inclusão: forma o bloco de parafina. Depois vem a microtomia (corte no micrótomo) e a coloração.'],
 dica:'Ordem para decorar: Coleta → Fixação/Clivagem → Desidratação (álcool) → Diafanização (xilol) → Impregnação (parafina) → Inclusão (bloco) → Microtomia → Coloração → Montagem.'},
{t:'Coloração e montagem da lâmina',r:'Os corantes são solúveis em água, então antes de corar é preciso tirar a parafina e reidratar o corte.',p:[
 'Desparafinização: xilol I e II (10 min cada) tiram a parafina.',
 'Hidratação: álcool em concentração DECRESCENTE (absoluto, 90%, 80%, 70%) e água destilada.',
 'Coloração com o corante escolhido. Depois, desidratação de novo (álcool crescente) e clarificação com xilol.',
 'Montagem ou selagem: lamínula de vidro com meio de montagem (bálsamo do Canadá, Entellan). Cuidado com bolhas, que atrapalham a análise.',
 'HE (hematoxilina e eosina): coloração de rotina, mostra a estrutura geral do tecido.',
 'May-Grünwald-Giemsa: cora células, principalmente do sangue e tecido hematopoiético.',
 'Alcian Blue: cora mucinas ácidas de azul (ajuda a diferenciar tumores que produzem muco).',
 'PAS (ácido periódico-Schiff): identifica glicogênio, cor púrpura-magenta.',
 'Picrosirius: cora seletivamente as fibras colágenas do tecido conjuntivo.'],
 dica:'Na hora de corar é o contrário do processamento: tira parafina (xilol) e HIDRATA com álcool decrescente. Depois de corar, desidrata de novo para montar.'},
{t:'Tecido epitelial: características e classificação',r:'O epitélio tem células justapostas (bem juntinhas), pouca matriz extracelular e não tem vasos sanguíneos (avascular). Ele se nutre pelo tecido conjuntivo, através da lâmina basal.',p:[
 'Funções: proteção (revestimento), absorção (intestino) e secreção (glândulas).',
 'Junções: de oclusão (controla a passagem de água e solutos entre as células), de adesão, desmossomos e hemidesmossomos (prendem as células).',
 'Pelo número de camadas: simples (uma), estratificado (várias) e pseudoestratificado (uma só, mas parece várias porque os núcleos ficam em alturas diferentes).',
 'Pela forma: pavimentoso (achatado), cúbico (altura = largura) e prismático, colunar ou cilíndrico (mais alto que largo).',
 'De transição: só na bexiga, ureter e começo da uretra. Muda de forma conforme o órgão estica: globosas com a bexiga vazia e achatadas com ela cheia.'],
 dica:'Exemplos que caem: simples pavimentoso = alvéolos e endotélio dos vasos; simples cúbico = túbulos renais; simples prismático = estômago e intestino; pseudoestratificado ciliado = traqueia e brônquios; estratificado pavimentoso = pele (queratinizado), boca e esôfago (não queratinizado); transição = bexiga.'},
{t:'Especializações da superfície do epitélio',r:'A face livre (apical) das células epiteliais pode ter estruturas que aumentam a absorção ou movem substâncias.',p:[
 'Microvilos (borda em escova ou estriada): dedinhos de 1 a 3 µm que aumentam a área de absorção. Intestino delgado e túbulo proximal do rim.',
 'Estereocílios: microvilos longos e IMÓVEIS (até 120 µm). Epidídimo e ducto deferente; na orelha interna funcionam como mecanorreceptores.',
 'Cílios: MÓVEIS (5 a 10 µm), com 9 pares de microtúbulos ao redor de 2 centrais (9+2). Na traqueia, empurram o muco.',
 'Flagelos: parecidos com cílios, porém mais longos (cerca de 55 µm) e geralmente únicos. Ex.: espermatozoide.',
 'Lâmina basal: camada de glicoproteínas e proteoglicanas feita pelo epitélio, que liga o epitélio ao conjuntivo e filtra o que passa entre eles.'],
 dica:'Microvilo = absorve. Estereocílio = longo e parado. Cílio = mexe (vaivém). Flagelo = um só, longo, locomoção.'},
{t:'Epitélio glandular',r:'Glândulas são células epiteliais especializadas em secretar (muco, enzimas, hormônios). Nascem do epitélio de revestimento que prolifera e entra no conjuntivo.',p:[
 'Unicelular: a célula caliciforme do intestino e da traqueia (produz muco). Multicelular: a maioria das glândulas.',
 'Exócrina: tem ducto e lança a secreção para fora ou numa cavidade (sudoríparas, lacrimais, mamárias, sebáceas, salivares). Mantém contato com a superfície.',
 'Endócrina: sem ducto, lança hormônios direto no sangue (hipófise, tireoide, paratireoides, adrenais). Perde o contato com a superfície; pode ser cordonal ou folicular (tireoide).',
 'Mista: parte exócrina e parte endócrina. Ex.: pâncreas.',
 'Jeito de secretar: merócrina (a célula fica intacta, libera por exocitose), apócrina (perde a parte de cima da célula, ex.: mamária) e holócrina (a célula inteira vira secreção, ex.: sebácea).',
 'Tipo de secreção: mucosa (espessa, com muco), serosa (aquosa e rica em proteínas, ex.: pâncreas) e mista (ex.: glândulas salivares).'],
 dica:'Holócrina = a célula toda vai embora (sebácea). Apócrina = vai só a ponta. Merócrina = nada da célula se perde.'},
{t:'Segmentação, blastocisto e gastrulação',r:'Depois da fecundação, o zigoto (diploide, 46 cromossomos) se divide por mitoses rápidas: é a segmentação ou clivagem.',p:[
 'Zigoto → blastômeros (2, 4, 8 células) → mórula (cerca de 16 células, 3º dia) → blastocisto (blástula, 4º e 5º dia).',
 'Na espécie humana a segmentação é holoblástica (o zigoto todo se divide), porque o óvulo tem pouco vitelo.',
 'Blastocisto: tem a blastocele (cavidade com líquido), o trofoblasto (forma a parte fetal da placenta) e o embrioblasto ou massa celular interna (forma o embrião).',
 'Implantação ou nidação: é o BLASTOCISTO que se implanta no endométrio, por volta do 6º ou 7º dia (fim da 1ª semana).',
 'Gastrulação: na 3ª semana. Forma os 3 folhetos: ectoderma, mesoderma e endoderma. Não é na segmentação que surgem os folhetos.',
 'Ectoderma: sistema nervoso e epiderme. Mesoderma: músculos, ossos, sangue, coração, rins. Endoderma: revestimento interno dos sistemas digestório e respiratório.'],
 dica:'Pegadinha da AV1: "na segmentação os blastômeros se diferenciam em folhetos" é ERRADO. Os folhetos aparecem na gastrulação (3ª semana).'},
{t:'Gêmeos, teratógenos e síndrome de Down',r:'Temas discursivos da AV1 de embriologia.',p:[
 'Gêmeos univitelinos (idênticos): UM óvulo fecundado por UM espermatozoide, que se divide em dois embriões. Mesmo material genético.',
 'Gêmeos bivitelinos (fraternos): DOIS óvulos fecundados por DOIS espermatozoides. São como irmãos comuns.',
 'Agentes teratogênicos: fatores externos que causam malformação no embrião ou feto. Ex.: álcool (síndrome alcoólica fetal), tabaco (baixo peso), talidomida (focomelia, membros curtos), isotretinoína, varfarina, radiação, infecções como rubéola, Zika (microcefalia) e toxoplasmose.',
 'O período mais perigoso é o embrionário (3ª à 8ª semana), quando os órgãos estão se formando.',
 'Síndrome de Down: trissomia do cromossomo 21 (três cópias, e não ausência). Na maioria das vezes vem de não disjunção na meiose, geralmente no óvulo, e o risco aumenta com a idade materna.',
 'Características: deficiência intelectual de grau variável, hipotonia muscular, olhos amendoados com fenda palpebral oblíqua, prega única na palma, face achatada e cardiopatias congênitas.'],
 dica:'Na AV1, a resposta "ausência do cromossomo 21" foi corrigida como errada. É EXCESSO: trissomia do 21 (47 cromossomos).'},
{t:'Inseminação artificial x FIV',r:'As duas são técnicas de reprodução assistida, mas a diferença principal é ONDE acontece a fecundação.',p:[
 'Inseminação artificial (intrauterina): os espermatozoides preparados são colocados dentro do útero no período fértil. A fecundação acontece DENTRO do corpo, na tuba uterina.',
 'FIV (fertilização in vitro): a mulher recebe hormônios para estimular a ovulação, os óvulos são retirados (punção) e fecundados no laboratório. Depois os embriões são transferidos para o útero. A fecundação acontece FORA do corpo.',
 'Na FIV pode-se usar a ICSI (injeção de um espermatozoide direto no óvulo).'],
 dica:'Resposta curta para a prova: na inseminação a fecundação é dentro do corpo; na FIV é no laboratório e o embrião é transferido depois.'}
],[
 ['Primeira etapa da preparação de uma lâmina','Coleta da amostra (biópsia).'],
 ['Para que serve a desidratação no processamento?','Tirar a água do tecido com álcool crescente (70% → 100%), porque a parafina não se mistura com água.'],
 ['Reagente da diafanização (clarificação)','Xilol. Ele tira o álcool e deixa o tecido quase transparente.'],
 ['Temperatura da estufa na impregnação','60 °C, com parafina líquida.'],
 ['Coloração de rotina para ver a estrutura geral do tecido','HE: hematoxilina e eosina.'],
 ['Coloração que identifica glicogênio','PAS (ácido periódico-Schiff), cor magenta.'],
 ['Coloração para fibras colágenas','Picrosirius.'],
 ['Coloração para mucinas ácidas','Alcian Blue (azul).'],
 ['Três características do tecido epitelial','Células justapostas, pouca matriz extracelular e avascular.'],
 ['Epitélio da traqueia','Pseudoestratificado cilíndrico ciliado, com células caliciformes.'],
 ['Epitélio da bexiga','Epitélio de transição.'],
 ['Diferença entre microvilo e estereocílio','Microvilo é curto e absorve (intestino). Estereocílio é longo e imóvel (epidídimo).'],
 ['Glândula exócrina x endócrina','Exócrina tem ducto e lança para fora ou numa cavidade. Endócrina não tem ducto e lança hormônio no sangue.'],
 ['Glândula holócrina','A célula inteira vira secreção. Ex.: glândula sebácea.'],
 ['Fase em que o embrião se implanta no endométrio','Blastocisto.'],
 ['Folheto que forma o revestimento interno do digestório e respiratório','Endoderma.'],
 ['Em que semana ocorre a gastrulação?','Na 3ª semana. Forma ectoderma, mesoderma e endoderma.'],
 ['Origem dos gêmeos univitelinos','Um óvulo fecundado por um espermatozoide que depois se divide.'],
 ['Síndrome de Down','Trissomia do cromossomo 21 (três cópias).'],
 ['Diferença entre inseminação artificial e FIV','Na inseminação a fecundação ocorre no corpo; na FIV ocorre no laboratório.']
]);
Q("Embriologia e histologia",[
 {n:2,p:"Durante a 3ª semana ocorre a gastrulação, que forma ectoderma, mesoderma e endoderma. Qual folheto origina o revestimento interno dos sistemas digestório e respiratório?",alt:["Endoderma","Mesoderma","Celoma","Ectoderma","Hipoblasto"],certa:0,exp:"Questão da AV1 (IBFC adaptada). O endoderma forma o epitélio que reveste por dentro o tubo digestório e as vias respiratórias."},
 {n:2,p:"A implantação ou nidação do embrião no endométrio ocorre na fase de:",alt:["Mórula","Gástrula","Blastocisto","Zigoto","Embrioblasto"],certa:2,exp:"Questão da AV1 (FUNDATEC adaptada). Quem se implanta é o blastocisto, no fim da 1ª semana. A gastrulação só acontece na 3ª semana."},
 {n:3,p:"Analise: I. Na fase de blástula o embrião se chama blastocisto e a cavidade cheia de líquido é a blastocele. II. No estágio de gástrula ocorre a nidação. III. No ser humano a segmentação é holoblástica desigual. IV. O saco amniótico acumula líquido amniótico, que protege o embrião de impactos. Estão corretas:",alt:["I e IV","Apenas a III","I, II e IV","III e IV","Todas estão incorretas"],certa:0,exp:"Questão da AV1 (GUALIMP adaptada). II é falsa porque a nidação acontece na fase de blastocisto. III é falsa porque no ser humano a segmentação é holoblástica praticamente igual (o óvulo tem pouco vitelo)."},
 {n:2,p:"Os gêmeos univitelinos (idênticos) e os bivitelinos (fraternos) se originam, respectivamente, de:",alt:["Um óvulo fecundado por um espermatozoide e de dois óvulos fecundados por dois espermatozoides","Um óvulo fecundado por um espermatozoide e de um óvulo fecundado por dois espermatozoides","Um óvulo fecundado por dois espermatozoides e de dois óvulos fecundados por dois espermatozoides","Da fusão de dois óvulos com dois corpúsculos polares e de dois óvulos fecundados por dois espermatozoides"],certa:0,exp:"Questão da AV1 (IBADE adaptada). Idênticos vêm de um único zigoto que se divide. Fraternos vêm de dois zigotos diferentes."},
 {n:3,p:"Sobre a embriogênese: I. Em cada divisão do zigoto é feita uma cópia dos 23 cromossomos, pois o zigoto é haploide. II. A blastocele passa por mitoses e origina o vitelo. III. Da fusão dos gametas forma-se a primeira célula do novo ser, o zigoto. Está correto o que se afirma em:",alt:["I, II e III","III, apenas","I e III, apenas","II e III, apenas","Todas as anteriores"],certa:1,exp:"Questão da AV1 (CONSULPLAN adaptada). I é falsa: o zigoto é DIPLOIDE (46 cromossomos). II é falsa: a blastocele é só uma cavidade com líquido. Só a III está certa."},
 {n:2,p:"(Certo ou errado) Na segmentação ocorre a diferenciação dos blastômeros em folhetos germinativos (ectoderma, mesoderma e endoderma).",alt:["Certo","Errado"],certa:1,exp:"Questão da AV1 (CESPE adaptada). Errado: na segmentação as células só se multiplicam. Os folhetos se formam na gastrulação, na 3ª semana."},
 {n:2,p:"Qual é a principal diferença entre inseminação artificial e fertilização in vitro (FIV)?",alt:["Na inseminação a fecundação ocorre dentro do corpo; na FIV ocorre no laboratório e o embrião é transferido ao útero","Na inseminação o óvulo é retirado e fecundado no laboratório","Na FIV o sêmen é colocado direto no útero sem retirar óvulos","As duas são iguais, só muda o nome"],certa:0,exp:"Discursiva da AV1. O ponto principal é o local da fecundação: no corpo (inseminação) ou fora dele (FIV)."},
 {n:2,p:"A síndrome de Down é causada por:",alt:["Ausência do cromossomo 21","Trissomia do cromossomo 21","Monossomia do cromossomo X","Trissomia do cromossomo 18"],certa:1,exp:"Discursiva da AV1. São três cópias do cromossomo 21 (47 cromossomos), geralmente por não disjunção na meiose. Trissomia do 18 é a síndrome de Edwards."},
 {n:2,p:"Qual dos agentes abaixo é um teratógeno clássico, que causa encurtamento dos membros (focomelia)?",alt:["Ácido fólico","Talidomida","Paracetamol em dose usual","Vitamina C"],certa:1,exp:"Discursiva da AV1 sobre teratógenos. A talidomida causou milhares de casos de focomelia. Álcool, tabaco, isotretinoína, rubéola e Zika também são teratogênicos."},
 {n:1,p:"No processamento histológico, qual é o objetivo da desidratação?",alt:["Colorir o tecido","Retirar a água do tecido, porque a parafina não se mistura com água","Retirar a parafina","Endurecer o tecido com xilol"],certa:1,exp:"Aula 1. Usa álcool em concentração crescente (70%, 80%, 90%, 100%)."},
 {n:2,p:"Na diafanização (clarificação), o reagente usado para retirar o álcool do tecido é:",alt:["Formol","Xilol","Parafina","Eosina"],certa:1,exp:"Aula 1. O xilol se mistura com o álcool e com a parafina, e deixa o tecido quase transparente."},
 {n:2,p:"Qual é a ordem correta do processamento histológico?",alt:["Desidratação → diafanização → impregnação → inclusão","Impregnação → desidratação → inclusão → diafanização","Diafanização → desidratação → inclusão → impregnação","Inclusão → impregnação → diafanização → desidratação"],certa:0,exp:"Aula 1. Álcool (tira água) → xilol (tira álcool) → parafina em estufa a 60 °C → bloco."},
 {n:2,p:"Para identificar glicogênio em um tecido, a coloração indicada é:",alt:["HE","Picrosirius","PAS","Alcian Blue"],certa:2,exp:"Aula 1. O PAS oxida a glicose, forma aldeídos que reagem com o reagente de Schiff e dá cor púrpura-magenta."},
 {n:3,p:"Antes de corar uma lâmina com HE, o corte precisa passar por:",alt:["Desidratação com álcool crescente","Desparafinização com xilol e hidratação com álcool decrescente","Impregnação em parafina a 60 °C","Montagem com bálsamo do Canadá"],certa:1,exp:"Aula 1. Os corantes são solúveis em água, então é preciso tirar a parafina e reidratar o tecido antes de corar."},
 {n:1,p:"Qual destas NÃO é uma característica do tecido epitelial?",alt:["Células justapostas","Pouca matriz extracelular","Muitos vasos sanguíneos","Apoio sobre a lâmina basal"],certa:2,exp:"Aula 2. O epitélio é avascular. Ele recebe nutrientes do conjuntivo por difusão através da lâmina basal."},
 {n:2,p:"O epitélio que reveste a traqueia é classificado como:",alt:["Simples pavimentoso","Estratificado pavimentoso queratinizado","Pseudoestratificado cilíndrico ciliado","De transição"],certa:2,exp:"Aula 2. Tem uma só camada, mas os núcleos em alturas diferentes dão a falsa impressão de várias. Tem cílios e células caliciformes."},
 {n:2,p:"O epitélio de transição é encontrado em:",alt:["Pele","Bexiga urinária","Intestino delgado","Alvéolos pulmonares"],certa:1,exp:"Aula 2. Fica na bexiga, ureter e começo da uretra. As células mudam de forma conforme a bexiga enche ou esvazia."},
 {n:2,p:"Os alvéolos pulmonares e o endotélio dos vasos são revestidos por epitélio:",alt:["Simples pavimentoso","Simples cúbico","Simples prismático","Estratificado pavimentoso"],certa:0,exp:"Aula 2. Células achatadas facilitam a troca de gases e a passagem de substâncias."},
 {n:3,p:"Estruturas longas e imóveis da superfície das células do epidídimo, que aumentam a área de superfície, são:",alt:["Cílios","Flagelos","Estereocílios","Microvilosidades curtas"],certa:2,exp:"Aula 2. Estereocílios são microvilos longos e imóveis. Cílios são móveis (traqueia) e flagelos são únicos e longos (espermatozoide)."},
 {n:2,p:"A borda em escova das células do intestino delgado e do túbulo proximal do rim é formada por:",alt:["Cílios","Microvilos","Estereocílios","Desmossomos"],certa:1,exp:"Aula 2. Os microvilos aumentam muito a área de absorção."},
 {n:3,p:"Na glândula holócrina:",alt:["A célula libera a secreção por exocitose e fica intacta","A célula perde só a porção apical","A célula inteira se desintegra e vira secreção","A secreção vai direto para o sangue"],certa:2,exp:"Aula 2. Exemplo: glândula sebácea. Merócrina fica intacta; apócrina perde a parte de cima."},
 {n:2,p:"O pâncreas é um exemplo de glândula:",alt:["Exócrina apenas","Endócrina apenas","Mista","Unicelular"],certa:2,exp:"Aula 2. Produz suco pancreático com ducto (exócrina) e insulina e glucagon no sangue (endócrina)."}
]);

/* ---------------- CÁLCULOS FARMACÊUTICOS ---------------- */
add('calculos',[
{t:'Doses: conta-gotas, medidas caseiras e número de doses',r:'Aula 4. Muitas questões pedem para transformar gotas ou colheres em mL e depois descobrir quanto do fármaco há em cada dose.',p:[
 'Medidas caseiras: 1 colher de chá = 5 mL; 1 colher de sobremesa = 10 mL; 1 colher de sopa = 15 mL.',
 'Gotas: o padrão é 20 gotas = 1 mL, a não ser que o conta-gotas seja calibrado diferente. Calibração = número de gotas ÷ volume.',
 'Número de doses no frasco = volume total ÷ volume de cada dose.',
 'Massa por dose = volume da dose × concentração (mg/mL).',
 'Exemplo: 75 gotas = 3 mL → 25 gotas/mL. Frasco de 20 mL = 500 gotas. Com 10 gotas por dose, são 50 doses.'],
 dica:'Sempre deixe tudo na mesma unidade (mg com mg, mL com mL) antes de dividir.'},
{t:'Dose por peso, por dia e por tratamento',r:'Aula 5. Dose em mg/kg/dia: multiplique pelo peso para achar a dose do dia, e pelos dias para achar o tratamento todo.',p:[
 'Dose diária = dose (mg/kg/dia) × peso (kg).',
 'Dose por tomada = dose diária ÷ número de tomadas (12/12 h = 2 tomadas; 8/8 h = 3; 6/6 h = 4).',
 'Total do tratamento = dose diária × número de dias. Número de comprimidos ou cápsulas = total ÷ mg de cada um.',
 'Exemplo: claritromicina 50 mg/kg/dia, 85 kg, 10 dias → 4.250 mg/dia → 42.500 mg → ÷ 250 mg = 170 cápsulas.',
 'Pediatria pela faixa: lactente de 10,4 kg com 25 a 35 mg/kg/dia → 260 a 364 mg/dia.',
 'Superfície corporal (Mosteller): SC (m²) = √(altura em cm × peso em kg ÷ 3600). Dose da criança = (SC ÷ 1,73) × dose adulta.'],
 dica:'Leia se a dose é "por dia" ou "por tomada". Esse é o erro mais comum.'},
{t:'Seringas, ampolas e ajuste renal',r:'Questões difíceis da lista: aproveitar seringas prontas, completar soro com ampolas e reduzir a dose em idosos com rim fraco.',p:[
 'Enoxaparina 1,5 mg/kg em 84 kg = 126 mg/dia. Na seringa de 80 mg/0,8 mL (100 mg/mL) = 1,26 mL. Precisa de 2 seringas por dia; em 21 dias são 42 seringas e sobram 0,34 mL por dia.',
 'Ajuste renal: dose de ataque de 500 mg no dia 1 e depois 50% (250 mg/dia) nos dias 2 a 10 = 2.750 mg no total (contra 5.000 mg com rim normal).',
 'Soro glicosado: 250 mL a 10% tem 25 g de glicose. O de 5% tem 12,5 g. Faltam 12,5 g; cada ampola de 10 mL a 50% tem 5 g → 2,5 ampolas (25 mL).',
 'Gotejamento: gotas/min = volume ÷ (tempo em horas × 3). 275 mL em 8 h → cerca de 11 gotas/min.',
 'Comprimido não sulcado partido errado: se os pedaços somam 50 mg e diferem 6,4 mg, eles têm 28,2 mg e 21,8 mg. Os dois ficam fora da faixa de ±10% de 25 mg (22,5 a 27,5 mg).'],
 dica:'Fármacos de índice terapêutico estreito (levotiroxina, digoxina, varfarina) não devem ser partidos sem sulco.'},
{t:'Diluição de pó: penicilina em UI',r:'Quando a dose está em Unidades Internacionais (UI), monte a regra de três igual a mg.',p:[
 'Frasco de 5.000.000 UI (5 × 10⁶) e dose de 500.000 UI (5 × 10⁵) em 1 mL.',
 '5 × 10⁵ UI —— 1 mL; 5 × 10⁶ UI —— x → x = 10 mL.',
 'Ou seja, diluir o frasco para um volume final de 10 mL faz cada 1 mL ter 500.000 UI.'],
 dica:'Notação científica: divida os números e subtraia os expoentes. 10⁶ ÷ 10⁵ = 10¹ = 10.'}
],[
 ['1 colher de chá, sobremesa e sopa','5 mL, 10 mL e 15 mL.'],
 ['Gotas padrão por mL','20 gotas = 1 mL.'],
 ['Calibração do conta-gotas: 75 gotas em 3 mL','25 gotas/mL.'],
 ['Fórmula do gotejamento (gotas/min)','Volume (mL) ÷ (tempo em horas × 3).'],
 ['Fórmula de Mosteller','SC (m²) = √(altura cm × peso kg ÷ 3600).'],
 ['Dose pediátrica pela superfície corporal','(SC da criança ÷ 1,73) × dose adulta.'],
 ['Glicose em 250 mL de soro a 10%','25 g.'],
 ['Glicose em uma ampola de 10 mL a 50%','5 g.'],
 ['60 gotas equivalem a quantos mL?','3 mL (20 gotas = 1 mL).']
]);
Q("Cálculos farmacêuticos",[
 {n:2,p:"Quantas cápsulas de 250 mg de claritromicina são necessárias para dar 50 mg/kg/dia durante 10 dias a uma pessoa de 85 kg?",alt:["160","170","42.500","15","17"],certa:1,exp:"Lista de doses, questão 3. 50 × 85 = 4.250 mg/dia; × 10 dias = 42.500 mg; ÷ 250 = 170 cápsulas."},
 {n:1,p:"Um paciente precisa receber 6 mg do medicamento, equivalente a 60 gotas, mas não há conta-gotas. Quanto administrar em mL?",alt:["3 mL","6 mL","9 mL","30 mL","12 mL"],certa:0,exp:"Lista de doses, questão 9. 20 gotas = 1 mL, então 60 gotas = 3 mL."},
 {n:2,p:"Um conta-gotas libera 75 gotas em 3,0 mL. Um frasco de 20 mL, usado em doses de 10 gotas, rende quantas doses completas?",alt:["40","50","60","25"],certa:1,exp:"Lista de doses, questão 1. 75 ÷ 3 = 25 gotas/mL; 20 mL × 25 = 500 gotas; 500 ÷ 10 = 50 doses."},
 {n:2,p:"Solução com 2,5 mg/mL e conta-gotas de 25 gotas/mL. Quanto fármaco há em uma dose de 10 gotas?",alt:["0,4 mg","1,0 mg","2,5 mg","25 mg"],certa:1,exp:"Lista de doses, questão 1c. 10 gotas ÷ 25 = 0,4 mL; 0,4 × 2,5 = 1,0 mg."},
 {n:3,p:"Xarope com 0,36 g de fosfato de codeína em 150 mL. Tomando 10 mL de 8 em 8 horas, quanto de codeína o paciente toma por dia?",alt:["24 mg","36 mg","72 mg","360 mg"],certa:2,exp:"Lista de doses, questão 2a. 150 ÷ 10 = 15 doses; 360 mg ÷ 15 = 24 mg por dose; 3 doses por dia = 72 mg."},
 {n:2,p:"São necessários 3,5 g de creme por aplicação, 3 vezes ao dia por 10 dias. Qual bisnaga dispensar sem faltar produto?",alt:["30 g","60 g","120 g","Duas de 30 g"],certa:2,exp:"Lista de doses, questão 2b. 3,5 × 3 × 10 = 105 g. Só a de 120 g cobre o tratamento."},
 {n:3,p:"Lactente de 10,4 kg, cefadroxila na dose máxima de 35 mg/kg/dia, suspensão de 250 mg/5 mL, dividida de 12/12 h. Volume por tomada:",alt:["1,8 mL","3,64 mL","7,28 mL","5 mL"],certa:1,exp:"Lista de doses, questão 5. 35 × 10,4 = 364 mg/dia; ÷ 2 = 182 mg; a suspensão tem 50 mg/mL; 182 ÷ 50 = 3,64 mL."},
 {n:3,p:"Enoxaparina 1,5 mg/kg/dia para 84 kg, em seringas de 80 mg/0,8 mL. Qual o volume diário?",alt:["0,8 mL","1,26 mL","1,5 mL","2,0 mL"],certa:1,exp:"Lista de doses, questão 6. 1,5 × 84 = 126 mg; a seringa tem 100 mg/mL; 126 ÷ 100 = 1,26 mL."},
 {n:4,p:"Idoso com depuração de creatinina de 28 mL/min: levofloxacino 500 mg no dia 1 e depois 50% da dose usual (500 mg/dia) do dia 2 ao 10. Dose total em 10 dias:",alt:["5.000 mg","2.500 mg","2.750 mg","2.250 mg"],certa:2,exp:"Lista de doses, questão 7. 500 + (250 × 9) = 500 + 2.250 = 2.750 mg."},
 {n:4,p:"Prescrição: soro glicosado 250 mL a 10% em 8 h. Disponível: soro 250 mL a 5% e ampolas de glicose 50% com 10 mL. Quantas ampolas usar?",alt:["1 ampola","2,5 ampolas","5 ampolas","12,5 ampolas"],certa:1,exp:"Lista de doses, questão 8. Precisa de 25 g e o soro tem 12,5 g. Faltam 12,5 g; cada ampola tem 5 g; 12,5 ÷ 5 = 2,5 ampolas (25 mL)."},
 {n:3,p:"Depois de acrescentar 25 mL de ampolas ao soro de 250 mL, o volume de 275 mL deve correr em 8 horas. Gotejamento aproximado:",alt:["11 gotas/min","34 gotas/min","23 gotas/min","6 gotas/min"],certa:0,exp:"Lista de doses, questão 8. 275 ÷ (8 × 3) = 275 ÷ 24 ≈ 11 gotas/min."},
 {n:3,p:"Frasco de penicilina cristalina com 5.000.000 UI. Em quantos mL diluir para que 1 mL tenha 500.000 UI?",alt:["5 mL","10 mL","50 mL","100 mL"],certa:1,exp:"Lista de doses, questão 10. 5 × 10⁶ ÷ 5 × 10⁵ = 10. Volume final de 10 mL."},
 {n:4,p:"Um comprimido de 50 mg de levotiroxina partido errado gerou pedaços com diferença de 6,4 mg entre eles. Quanto tem cada pedaço?",alt:["25 mg e 25 mg","28,2 mg e 21,8 mg","31,4 mg e 18,6 mg","26,4 mg e 23,6 mg"],certa:1,exp:"Lista de doses, questão 4. M + m = 50 e M − m = 6,4 → M = 28,2 mg e m = 21,8 mg. Os dois ficam fora de ±10% de 25 mg."}
]);

/* ---------------- QUÍMICA GERAL ---------------- */
add('quimica',[
{t:'Estequiometria: mol, massa molar e balanceamento',r:'Aula 4. Estequiometria é a conta das quantidades numa reação, usando a proporção dos coeficientes da equação balanceada.',p:[
 'Massa molar: some as massas atômicas. Al₂(SO₄)₃ = 2 × 26,98 + 3 × (32,07 + 4 × 16,00) = 342,17 g/mol.',
 'Número de mols: n = massa ÷ massa molar. 85,54 g ÷ 342,17 = 0,250 mol.',
 'Partículas: n × 6,02 × 10²³. Cada Al₂(SO₄)₃ tem 12 átomos de O → 0,25 × 12 × 6,02 × 10²³ = 1,806 × 10²⁴ átomos de O.',
 'Balanceamento: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O; Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂; 2 H₃PO₄ + 3 Ca(OH)₂ → Ca₃(PO₄)₂ + 6 H₂O.',
 'Massa-massa: transforme em mol, use a proporção e volte para gramas. 2 NaN₃ → 2 Na + 3 N₂: 42,03 g de N₂ = 1,5 mol → 1 mol de NaN₃ = 65,02 g.'],
 dica:'Caminho de sempre: gramas → mol → proporção da equação → mol → gramas.'},
{t:'Reagente limitante e rendimento',r:'O reagente limitante acaba primeiro e define quanto produto se forma. O outro sobra (excesso).',p:[
 'Calcule os mols de cada reagente e compare com a proporção da equação.',
 '2 AgNO₃ + CaCl₂ → 2 AgCl + Ca(NO₃)₂: 0,300 mol de AgNO₃ só precisa de 0,150 mol de CaCl₂. Como há 0,200 mol, o AgNO₃ é o limitante e sobram 0,050 mol (5,55 g) de CaCl₂. Forma-se 0,300 mol de AgCl = 43,00 g.',
 'Rendimento percentual = (massa real ÷ massa teórica) × 100.',
 'Aspirina: 1,5 mol de ácido salicílico (limitante) → 270,24 g teóricos. Obtidos 216,2 g → 80% de rendimento.'],
 dica:'Divida os mols de cada reagente pelo seu coeficiente: o menor resultado é o limitante.'},
{t:'Ligações químicas e eletronegatividade',r:'Aula 6. A diferença de eletronegatividade (ΔEN) entre os átomos diz o tipo de ligação.',p:[
 'ΔEN ≥ 2,0: iônica (transfere elétrons). Ex.: CsBr (2,8 − 0,7 = 2,1).',
 'ΔEN entre 0 e 2,0: covalente polar (compartilha de forma desigual). Ex.: H₂S (0,4) e AlCl₃ (1,5).',
 'ΔEN = 0: covalente apolar. Ex.: Cl₂.',
 'Quanto mais ligações entre dois átomos (simples, dupla, tripla), mais curta e forte a ligação: C≡N < C=N < C−N em comprimento.',
 'Ressonância: quando uma estrutura de Lewis não basta. No NO₃⁻ as três ligações N−O são iguais (124 pm), intermediárias entre simples e dupla, porque os elétrons ficam espalhados (híbrido de ressonância, ordem de ligação 1,33).'],
 dica:'Eletronegatividade de Pauling que cai: F 4,0 > O 3,5 > N e Cl 3,0 > Br 2,8 > C e S 2,5 > H e P 2,1.'},
{t:'Estruturas de Lewis e exceções ao octeto',r:'Na estrutura de Lewis, conte os elétrons de valência, ligue os átomos e complete os octetos com pares isolados.',p:[
 'PCl₃: 26 elétrons. P no centro com 3 ligações simples e 1 par isolado.',
 'H₃O⁺: 8 elétrons. O no centro com 3 H e 1 par isolado, carga +1.',
 'HCN: 10 elétrons. H−C≡N com 1 par isolado no N.',
 'Octeto incompleto: BeCl₂ (Be com só 4 elétrons) e compostos de boro.',
 'Número ímpar de elétrons: NO₂ (17 elétrons, radical livre).',
 'Octeto expandido: elementos do 3º período em diante, como SCl₄ (S com 10 elétrons) e I₃⁻ (I central com 10 elétrons), PCl₅ e SF₆.'],
 dica:'Só átomos do 3º período para baixo podem passar de 8 elétrons, porque têm orbitais d disponíveis.'}
],[
 ['Constante de Avogadro','6,02 × 10²³ partículas por mol.'],
 ['Fórmula do número de mols','n = massa ÷ massa molar.'],
 ['Reagente limitante','O que acaba primeiro e define a quantidade de produto.'],
 ['Rendimento percentual','(Massa real ÷ massa teórica) × 100.'],
 ['ΔEN para ligação iônica','2,0 ou mais.'],
 ['Tipo de ligação no Cl₂','Covalente apolar (ΔEN = 0).'],
 ['Ligação mais curta: C−N, C=N ou C≡N?','C≡N (tripla).'],
 ['Exemplo de octeto expandido','SCl₄, PCl₅, SF₆ ou I₃⁻.'],
 ['Exemplo de molécula com número ímpar de elétrons','NO₂.']
]);
Q("Química geral",[
 {n:2,p:"Qual é a massa molar do Al₂(SO₄)₃? (Al = 26,98; S = 32,07; O = 16,00)",alt:["150,05 g/mol","294,19 g/mol","342,17 g/mol","278,03 g/mol"],certa:2,exp:"Lista de química, questão 1. 2 × 26,98 + 3 × (32,07 + 64,00) = 53,96 + 288,21 = 342,17 g/mol."},
 {n:2,p:"Quantos mols há em 85,54 g de Al₂(SO₄)₃ (342,17 g/mol)?",alt:["0,125 mol","0,250 mol","0,500 mol","4,0 mol"],certa:1,exp:"Lista de química, questão 1b. 85,54 ÷ 342,17 = 0,250 mol."},
 {n:2,p:"Qual é o coeficiente do O₂ na combustão completa balanceada do butano: C₄H₁₀ + O₂ → CO₂ + H₂O?",alt:["6,5","8","13","10"],certa:2,exp:"Lista de química, questão 2a. 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O (menores inteiros)."},
 {n:2,p:"Na neutralização balanceada 2 H₃PO₄ + 3 Ca(OH)₂ → Ca₃(PO₄)₂ + x H₂O, quanto vale x?",alt:["3","4","6","2"],certa:2,exp:"Lista de química, questão 2c. 6 OH⁻ com 6 H⁺ formam 6 H₂O."},
 {n:3,p:"Na reação 2 NaN₃ → 2 Na + 3 N₂, qual massa de NaN₃ (65,02 g/mol) gera 42,03 g de N₂ (28,02 g/mol)?",alt:["32,51 g","65,02 g","97,53 g","130,04 g"],certa:1,exp:"Lista de química, questão 3. 42,03 ÷ 28,02 = 1,5 mol de N₂; pela proporção 2:3, 1,0 mol de NaN₃ = 65,02 g."},
 {n:4,p:"Misturam-se 0,300 mol de AgNO₃ e 0,200 mol de CaCl₂ (2 AgNO₃ + CaCl₂ → 2 AgCl + Ca(NO₃)₂). Qual é o reagente limitante?",alt:["CaCl₂","AgNO₃","Os dois acabam juntos","Ca(NO₃)₂"],certa:1,exp:"Lista de química, questão 4. 0,300 mol de AgNO₃ só precisa de 0,150 mol de CaCl₂. Sobra CaCl₂, então o AgNO₃ é o limitante."},
 {n:4,p:"Na mesma reação, quanto CaCl₂ (110,98 g/mol) sobra sem reagir?",alt:["0,050 mol (5,55 g)","0,100 mol (11,10 g)","0,150 mol (16,65 g)","Nada sobra"],certa:0,exp:"Lista de química, questão 4c. 0,200 − 0,150 = 0,050 mol × 110,98 = 5,55 g."},
 {n:3,p:"Síntese da aspirina: o rendimento teórico era 270,24 g e foram obtidos 216,2 g. Qual o rendimento percentual?",alt:["70%","75%","80%","125%"],certa:2,exp:"Lista de química, questão 5. 216,2 ÷ 270,24 × 100 = 80,0%."},
 {n:2,p:"Pela escala de Pauling, como se classifica a ligação no CsBr (Cs = 0,7; Br = 2,8)?",alt:["Covalente apolar","Covalente polar","Iônica","Metálica"],certa:2,exp:"Lista de química, questão 6. ΔEN = 2,1, que é maior ou igual a 2,0: iônica."},
 {n:3,p:"No AlCl₃ (Al = 1,5; Cl = 3,0), a ligação é classificada como:",alt:["Iônica","Covalente polar","Covalente apolar","Metálica"],certa:1,exp:"Lista de química, questão 6. ΔEN = 1,5, menor que 2,0: covalente polar."},
 {n:2,p:"Ordem CRESCENTE de comprimento da ligação carbono-nitrogênio:",alt:["C−N < C=N < C≡N","C≡N < C=N < C−N","C=N < C≡N < C−N","Todas têm o mesmo comprimento"],certa:1,exp:"Lista de química, questão 8. Mais elétrons entre os núcleos puxam os átomos para perto: a tripla é a mais curta."},
 {n:3,p:"Por que as três ligações N−O no íon nitrato (NO₃⁻) têm o mesmo comprimento?",alt:["Porque são todas duplas","Porque a molécula oscila rápido entre as estruturas","Porque é um híbrido de ressonância, com os elétrons distribuídos igualmente nas três ligações","Porque são todas iônicas"],certa:2,exp:"Lista de química, questão 9. A molécula real é uma só (híbrido). Cada ligação tem ordem 1,33, entre simples e dupla."},
 {n:3,p:"O SCl₄ é um exemplo de exceção ao octeto do tipo:",alt:["Octeto incompleto","Número ímpar de elétrons","Octeto expandido","Não é exceção"],certa:2,exp:"Lista de química, questão 10. O S fica com 10 elétrons (4 ligações e 1 par isolado). Só é possível do 3º período em diante."},
 {n:3,p:"O BeCl₂ gasoso é exemplo de:",alt:["Octeto incompleto","Octeto expandido","Número ímpar de elétrons","Ligação iônica pura"],certa:0,exp:"Lista de química, questão 10. O berílio fica estável com só 4 elétrons na camada de valência."}
]);

/* ---------------- ESTÁGIO ---------------- */
add('atencao',[
{t:'Estágio observacional: campos e normas',r:'O Estágio Supervisionado I passa por vários lugares onde o farmacêutico trabalha. Cada um tem uma norma que costuma ser cobrada.',p:[
 'Laboratório de manipulação e farmácia magistral: boas práticas de manipulação, RDC Anvisa nº 67/2007. Uso de EPI (jaleco, touca, máscara), limpeza da bancada, pesagem, mistura, envase e rotulagem.',
 'Farmácias e drogarias: RDC Anvisa nº 44/2009 (boas práticas farmacêuticas, inclui serviços como aferição de pressão e glicemia capilar).',
 'Farmácia hospitalar: Portaria MS nº 4.283/2010. Organização, reposição e controle de medicamentos e comunicação com os setores.',
 'Medicamentos controlados: Portaria SVS/MS nº 344/1998.',
 'Atribuições clínicas do farmacêutico: Resolução CFF nº 585/2013.',
 'Lei nº 13.021/2014: farmácia é estabelecimento de saúde e exige farmacêutico presente.'],
 dica:'Decore os números: RDC 67 = manipulação; RDC 44 = drogaria; Portaria 4.283 = hospital; Portaria 344 = controlados; CFF 585 = atribuições clínicas.'},
{t:'Serviços farmacêuticos e uso racional em idosos',r:'Na aula prática, glicemia capilar e pressão arterial. Na educação em saúde, o uso racional de medicamentos por pessoas acima de 60 anos.',p:[
 'Glicemia capilar: higiene das mãos, lanceta descartável, tira reagente e uma gota de sangue da ponta do dedo. Descartar perfurocortante em local próprio.',
 'Pressão arterial: paciente sentado e em repouso, braço apoiado na altura do coração, braçadeira do tamanho certo, sem falar durante a medida.',
 'Polifarmácia: uso de 5 ou mais medicamentos ao mesmo tempo. Aumenta o risco de interações e reações adversas.',
 'Medicamentos potencialmente inapropriados para idosos (critérios de Beers): ex.: benzodiazepínicos e anti-histamínicos de 1ª geração (risco de queda e confusão).',
 'Orientações: não se automedicar, ter uma lista atualizada dos remédios e falar com o farmacêutico antes de começar qualquer tratamento novo.'],
 dica:'Uso racional = remédio certo, na dose certa, pelo tempo certo e pelo menor custo para a pessoa e a comunidade (definição da OMS).'}
],[
 ['Norma das boas práticas de manipulação','RDC Anvisa nº 67/2007.'],
 ['Norma das boas práticas em farmácias e drogarias','RDC Anvisa nº 44/2009.'],
 ['Norma da farmácia hospitalar','Portaria MS nº 4.283/2010.'],
 ['Norma dos medicamentos controlados','Portaria SVS/MS nº 344/1998.'],
 ['Polifarmácia','Uso de 5 ou mais medicamentos ao mesmo tempo.']
]);
Q("Estágio em Atenção Básica",[
 {n:2,p:"A norma que trata das boas práticas de manipulação em farmácias magistrais é:",alt:["RDC nº 44/2009","RDC nº 67/2007","Portaria nº 344/1998","Portaria nº 4.283/2010"],certa:1,exp:"Relatório de estágio. RDC 67/2007 = manipulação; RDC 44/2009 = drogarias e serviços; 344/1998 = controlados; 4.283/2010 = farmácia hospitalar."},
 {n:2,p:"As diretrizes para os serviços de farmácia no âmbito dos hospitais estão na:",alt:["Portaria MS nº 4.283/2010","RDC nº 67/2007","Lei nº 13.021/2014","Resolução CFF nº 585/2013"],certa:0,exp:"Relatório de estágio, visita à farmácia hospitalar."},
 {n:2,p:"O que é polifarmácia?",alt:["Ter várias farmácias no mesmo bairro","Uso simultâneo de 5 ou mais medicamentos","Manipular vários fármacos numa só fórmula","Comprar remédio sem receita"],certa:1,exp:"Cartilha de uso racional em idosos. A polifarmácia aumenta o risco de interações e reações adversas."},
 {n:1,p:"Qual orientação faz parte do uso racional de medicamentos para idosos?",alt:["Tomar remédios do vizinho se os sintomas forem iguais","Manter uma lista atualizada de todos os medicamentos usados","Dobrar a dose quando esquecer","Parar o remédio assim que melhorar"],certa:1,exp:"Cartilha do estágio: não se automedicar, manter lista dos medicamentos e procurar orientação antes de começar algo novo."},
 {n:2,p:"Na aferição da pressão arterial, o braço do paciente deve ficar:",alt:["Pendurado ao lado do corpo","Apoiado na altura do coração","Levantado acima da cabeça","Cruzado sobre o peito"],certa:1,exp:"Aula prática de serviços farmacêuticos. Paciente sentado, em repouso, braço apoiado na altura do coração."},
 {n:2,p:"A regulamentação das atribuições clínicas do farmacêutico está na:",alt:["Resolução CFF nº 585/2013","RDC nº 67/2007","Portaria nº 344/1998","RDC nº 44/2009"],certa:0,exp:"Referência do relatório de estágio."}
]);
})();
