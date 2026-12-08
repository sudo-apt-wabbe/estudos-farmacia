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
- **Segredo 2 — Esquadrão Antídoto** (só no teclado do computador: ↑ ↑ ↓ ↓ ← → ← → B A Enter): jogo de tiro de plataforma com tema de farmácia. Os inimigos são elementos químicos (Na, K, Hg, Pb, radicais livres), as armas são itens de farmácia (seringa, spray antisséptico, laser UV, chama de Bunsen, vacina) e no fim tem o chefe Reator Tóxico. O jogo fica em `antidoto.js`.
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
| `antidoto.js` | Esquadrão Antídoto: jogo secreto do código de setas |
| `lab.js` | Laboratório de Misturas: banco de compostos gerado e o jogo |

Para mudar o conteúdo (resumos, questões, termos), edite o `conteudo.js`.

## Como abrir

Baixe os arquivos e abra o `index.html` no navegador. Não precisa instalar nada.

Progresso, anotações e agenda ficam salvos no navegador de quem usa (localStorage), não no servidor.

> Material de revisão. Confira sempre com as aulas e o material dos professores.
