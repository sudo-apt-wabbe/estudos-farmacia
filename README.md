# Estudos de Farmácia

Site de estudos de Farmácia: revisão das disciplinas, simulados e ferramentas de apoio, em um lugar só.

## O que tem no site

- **Início:** sugestão do que estudar, progresso geral, próxima prova e atalhos.
- **Disciplinas:** cada uma com resumos, esquema, flashcards, questões, anotações e (em Cálculos farmacêuticos) calculadoras.
  - Estágio em Atenção Básica
  - Psicologia aplicada à saúde
  - Projeto Integrador: Práticas Integrativas em Saúde
  - Cálculos farmacêuticos
  - Química geral
  - Embriologia e histologia
  - Fisiologia humana
- **Simulado:** questões com 4 níveis (Fácil ao Profissional), cronômetro, gabarito comentado e questões com números sorteados. Dá para importar questões próprias.
- **Agenda:** calendário de provas com contagem regressiva.
- **Glossário**, **Corpo humano** e **Moléculas e tabela periódica** interativos.
- **Anotações** livres.
- Logo animada no cabeçalho (faíscas, gotas, bolhas e fórmulas ao passar o mouse ou tocar).
- **Segredo — Laboratório de Misturas** (clique 5 vezes seguidas na logo): jogo de combinar química com mais de 2.600 itens (elementos, moléculas, orgânicos, sais, ácidos, bases, óxidos e fármacos), reações com subprodutos (neutralização, efervescência, acetilação), fusão nuclear e um livro de descobertas. Depois de desbloqueado, o laboratório fica aberto no fim da tela inicial. O motor fica em `lab.js`.
- **Segredo 2 — Dr. Fúria: Plantão Tóxico** (só no teclado do computador: ↑ ↑ ↓ ↓ ← → ← → B A Enter): jogo de tiro em primeira pessoa no estilo dos anos 90, todo desenhado por código. Os inimigos são elementos químicos (Na, Hg, Pb, Cl e o chefe U), as armas são itens de farmácia (bisturi, pistola de seringas, escopeta de comprimidos, metralhadora de cápsulas, desfibrilador de plasma e Megadose) e o painel mostra um médico bravo que reage ao jogo. O jogo fica em `antidoto.js`.
- Tela de login (entrar / criar conta) no estilo do Mercado Negro. As contas ficam só no navegador, com a senha guardada como hash.
- Rodinha do mouse rola as áreas horizontais.
- Painel de sugestões na tela inicial: abre um pedido (issue) já preenchido neste repositório ou envia pelo WhatsApp.
- **Criar matéria com IA** (Mais → Criar matéria com IA): o site gera um pedido para o ChatGPT/Gemini com uma tabela de palavras-código sorteada; a IA escreve o gabarito como palavras e só o site sabe ler.
- Tema claro e escuro, busca em todo o site, versão para celular.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura da página (cabeçalho, menu, barra do celular) |
| `estilo.css` | Visual: cores, vidro, animações, temas |
| `conteudo.js` | Conteúdo: disciplinas, questões, glossário, figuras, tabela periódica |
| `app.js` | Funcionamento: páginas, simulado, busca, agenda, tema |
| `entrar.js` | Tela de login e contas (salvas no navegador) |
| `antidoto.js` | Dr. Fúria: jogo secreto do código de setas |
| `lab.js` | Laboratório de Misturas: banco de compostos gerado e o jogo |

Para mudar o conteúdo (resumos, questões, termos), edite o `conteudo.js`.

## Como abrir

Baixe os arquivos e abra o `index.html` no navegador. Não precisa instalar nada.

Progresso, anotações e agenda ficam salvos no navegador de quem usa (localStorage), não no servidor.

> Material de revisão. Confira sempre com as aulas e o material dos professores.

## Novidades

- **Revisar hoje** (`#revisar`): flashcards com repetição espaçada (Errei / Difícil / Fácil).
- **Caderno de erros** (`#erros`): guarda as questões erradas no simulado; sai quando você acerta.
- **Modo prova**: no Simulado, 20 questões difíceis, cronômetro, tela cheia e sem sair até entregar.
- **Ligar conceitos** (`#ligar`): arrastar a pergunta até a resposta.
- **Calculadora de doses** (`#doses`): dose por peso, regra de três, gotejamento, diluição e porcentagem, passo a passo.
- **Conquistas e metas** (`#conquistas`): sequência de dias, meta semanal e medalhas.
- **Modo foco**: botão "Foco" no canto (Pomodoro 25/5).
- Desenhar por cima das figuras, esquemas que abrem e fecham, resumo de 1 minuto, contagem para a prova e gráfico das notas.
- Matérias novas: Farmacologia, Bioquímica e Microbiologia (`conteudo2.js`). Figuras detalhadas em `figs.js`.
- Cada conta tem o próprio progresso. **Backup e app** (`#backup`): exportar/importar e instalar como aplicativo (funciona sem internet).

- O site reconhece celular, tablet e computador (`dispositivo.js`): cabeçalho compacto no celular, menos efeitos pesados no celular e tablet, textos com "toque" ou "clique" conforme o aparelho.

- Liquid Glass (`liquid.js`), seguindo as regras da Apple: vidro só no cabeçalho, barra de baixo, menus e botões flutuantes; refração nas bordas no Chrome/Edge do PC; cápsula que desliza até a aba atual; respeita "reduzir transparência".

Arquivos novos: `liquid.js`, `dispositivo.js`, `extras.js` (todas as funções acima), `manifest.json`, `sw.js`, `icones/`.
