# SpaceFire Analytics – Segurança contra incêndios no espaço

**Site publicado:** https://monica1602.github.io/Seguranca-Espacial/

**Apresentação em slides:** [PowerPoint (.pptx)](apresentacao/SpaceFire-Analytics.pptx) · [PDF](apresentacao/SpaceFire-Analytics.pdf)

**Vídeo de demonstração (2 min):** [SpaceFire-Analytics-video.mp4](apresentacao/SpaceFire-Analytics-video.mp4)

Projeto para o NASA Space Apps Challenge 2026 (desafio “Chama em Queda Livre”). O site ajuda a encontrar pesquisas da NASA sobre combustão em microgravidade, a fazer perguntas sobre elas e a explorar dados. Além disso, mostra **quais evidências sustentam cada conclusão**.

> **Aviso:** este é um projeto educacional e exploratório. Nenhuma informação aqui é recomendação de segurança certificada pela NASA. Os gráficos usam **dados simulados**, sempre identificados como tal.

---

## Sumário

1. [Problema](#problema)
2. [O que o site faz](#o-que-o-site-faz)
3. [Rastreabilidade: os quatro tipos de informação](#rastreabilidade-os-quatro-tipos-de-informação)
4. [Guia das páginas](#guia-das-páginas)
5. [Origem dos dados](#origem-dos-dados)
6. [Como funciona por dentro](#como-funciona-por-dentro)
7. [Como abrir no computador](#como-abrir-no-computador)
8. [Como usar seus próprios dados (CSV)](#como-usar-seus-próprios-dados-csv)
9. [Testes](#testes)
10. [Estrutura de arquivos](#estrutura-de-arquivos)
11. [Como contribuir](#como-contribuir)
12. [Limitações conhecidas](#limitações-conhecidas)
13. [Próximos passos](#próximos-passos)
14. [Licença](#licença)

---

## Problema

Na Terra, o ar quente sobe e “puxa” oxigênio para a chama (empuxo). Em microgravidade isso não acontece. A chama depende do fluxo de ventilação, pode ficar esférica, mais fria e invisível. Também pode se espalhar de modo diferente do esperado. Os resultados dos experimentos da NASA estão espalhados em dezenas de artigos técnicos em inglês. Isso dificulta comparar estudos e saber o que já está comprovado.

O SpaceFire Analytics junta três propostas em um só site:

| Proposta | Módulo no site |
|---|---|
| 1. **SpaceFire AI** – assistente científico | Explorador de experimentos + assistente com fontes |
| 2. **Microgravity Fire Analytics** – laboratório de dados | Painel com filtros, gráficos e estatística |
| 3. **Lunar Fire Safety Explorer** – segurança lunar | Cenários de Lua e Marte com evidências e lacunas |

## O que o site faz

- **Pesquisa** 14 investigações de combustão da NASA, com filtros por tipo de combustível, tema e situação.
- **Compara** dois experimentos lado a lado e avisa quando a comparação é arriscada (plataformas, escalas ou gravidades diferentes).
- **Responde perguntas** em português usando apenas trechos de documentos da NASA, com link para cada fonte.
- **Analisa dados**: gráficos interativos, correlação, regressão, comparação de grupos, valores ausentes e atípicos.
- **Relaciona** os resultados com cenários hipotéticos na ISS, na Cygnus, na Lua e em Marte, sem tratar hipóteses como fatos.
- **Apresenta** 10 propostas tecnológicas com ranking ajustável, além do plano do MVP (arquitetura, cronograma e roteiro de demonstração).

## Rastreabilidade: os quatro tipos de informação

Todo o site usa a mesma legenda de cores:

| Rótulo | Significado | Exemplo |
|---|---|---|
| **Fato citado** | Resumo de um documento da NASA, com link para o NTRS | Trecho sobre o BASS-II com link para o documento no NTRS |
| **Inferência** | Interpretação da equipe; **não** é resultado da NASA | “Isso sugere atenção à ventilação em habitats.” |
| **Lacuna** | O que ainda não foi estudado ou não pôde ser verificado | Disponibilidade de dados brutos no PSI marcada como “não verificada” |
| **Dado simulado** | Número inventado para demonstrar a ferramenta | Arquivo `dados/ensaios_simulados.csv` |

O assistente também mostra um **nível de evidência**, calculado pelo número de documentos diferentes que sustentam a resposta:

| Nível | Critério |
|---|---|
| Moderada | 3 ou mais fontes |
| Limitada | 2 fontes |
| Fraca | 1 fonte |
| Insuficiente | Nenhuma fonte; o assistente se recusa a responder |

## Guia das páginas

### Início (`index.html`)
Explica o problema, mostra números da base (experimentos, trechos e referências) e dá acesso rápido aos módulos.

### Experimentos (`explorador.html`)
- Catálogo de 14 investigações: BASS, BASS-II, Saffire I–VI, SAME, SAME-R/SAME-2, DAFT, FLEX, FLEX-2/CFI, ACME, BRE, SPICE, SLICE, SoFIE e ensaios de gravidade parcial em aeronave.
- Busca por palavra (com e sem acento, em português ou inglês) e filtros por **fase do combustível** (sólido, líquido, gás), **tema** e **situação**.
- Clique em um card para ver as evidências, as variáveis medidas, a aplicação, a situação dos dados e as referências.
- Na seção **Comparar dois experimentos**, escolha dois experimentos nas listas para vê-los lado a lado.

Situações possíveis: *Concluído (resultados publicados)*, *Detalhes a verificar* e *Planejado na época da fonte*.

### Assistente (`assistente.html`)
Digite uma pergunta ou clique em um exemplo, como:
- “Quais experimentos investigaram a combustão de materiais sólidos?”
- “Como o fluxo de ar influencia as chamas em microgravidade?”
- “Quais diferenças existem entre FLEX e Saffire?”
- “Quais limitações impedem aplicar diretamente esses resultados em Marte?”

Cada resposta tem as seções: **O que as fontes dizem** (fatos com link), **Inferências da equipe**, **Limites e lacunas** e **Por que estes trechos?** (pontuação da busca). Em perguntas sobre Lua ou Marte, aparece sempre o aviso de que microgravidade não é gravidade parcial.

### Dados (`dados.html`)
- Gráfico de dispersão com linha de tendência, R² e correlação de Pearson.
- Mapa **fluxo de ar × oxigênio** por resultado (chama sustentada, extinção por baixo fluxo, extinção por sopro).
- Box plots por grupo (material, configuração, pressão…).
- Tabelas de estatística por grupo, diferença de médias com intervalo de confiança de 95% (aproximado), valores ausentes e atípicos.
- Botão para carregar um CSV próprio (veja [abaixo](#como-usar-seus-próprios-dados-csv)).

### Lua e Marte (`habitats.html`)
Cinco cenários (ISS, Cygnus, habitat lunar, veículo pressurizado lunar e habitat marciano). Cada um tem um semáforo de evidência, riscos potenciais e lacunas. Há também uma matriz **gravidade × fase do combustível** que mostra onde há estudos e onde não há.

### 10 propostas e Ranking (`solucoes.html`, `ranking.html`)
Dez ideias de solução, com problema, funcionalidades, uso de IA, tecnologias, MVP, riscos e notas. No ranking, você pode mudar os pesos dos critérios e ver a classificação mudar na hora.

| Critério | Peso padrão |
|---|---|
| Aderência ao desafio | 20 |
| Viabilidade em 48 horas | 20 |
| Utilidade científica | 15 |
| Criatividade | 15 |
| Qualidade da demonstração | 10 |
| Aplicação relevante de IA | 10 |
| Potencial de evolução | 10 |

Com os pesos padrão, as três primeiras são SpaceFire AI (91), Microgravity Fire Analytics (85) e Lunar Fire Safety Explorer (83).

### Plano e MVP (`plano.html`)
Arquitetura, técnicas de IA/ML e seus limites, cinco modelos de dashboard, MVP de 48 horas, cronograma, roteiro de demonstração de 5 minutos, impacto e riscos.

### Fontes e método (`fontes.html`)
Fontes oficiais usadas, como os documentos foram escolhidos e conferidos, variáveis de combustão e a lista completa das 32 referências.

## Origem dos dados

| Conteúdo | Origem | Situação |
|---|---|---|
| Referências (32) | [NASA Technical Reports Server (NTRS)](https://ntrs.nasa.gov/) | ID, título e autores conferidos na API `ntrs.nasa.gov/api/citations/{id}` |
| Trechos citáveis | Resumos em português feitos pela equipe a partir dos resumos públicos do NTRS | Cada trecho aponta para uma referência (verificado nos testes) |
| Situação dos experimentos | Documentos do NTRS e páginas da NASA | FLEX-2/CFI marcado “a verificar”; SoFIE “planejado na época da fonte” |
| Dados brutos do [NASA PSI](https://www.nasa.gov/PSI) | Não integrados (o acesso exige cadastro) | Disponibilidade por experimento marcada como **não verificada** |
| Painel de dados | `dados/ensaios_simulados.csv` (360 ensaios) | **Simulado**; coluna `dado = SIMULADO` em todas as linhas |

Sobre os dados simulados: as tendências gerais se inspiram em resumos do BASS-II (por exemplo, chamas que se apagam em fluxos de ar muito baixos), mas **todos os números são inventados**. O arquivo tem, de propósito, alguns valores ausentes e atípicos para demonstrar o tratamento de qualidade de dados.

Cuidados científicos adotados:
- Microgravidade (ISS, Cygnus) **não** é gravidade parcial: na Lua a gravidade é de cerca de 0,17 g e em Marte, de cerca de 0,38 g.
- Experimentos com plataformas, escalas, combustíveis ou geometrias diferentes (por exemplo, Saffire × BASS) não são comparáveis diretamente.
- Correlação não é causa. A análise do painel é exploratória e não é um modelo de previsão validado.

## Como funciona por dentro

```
Pergunta ──► normalização (acentos, sinônimos pt-BR/inglês)
         ──► busca BM25 nos trechos da NASA (k1 = 1,4; b = 0,7)
         ──► filtros: experimento citado, fase do combustível, relevância mínima
         ──► resposta = trechos recuperados + link NTRS
                      + inferências rotuladas + limites + nível de evidência
```

- **Site 100% estático:** HTML, CSS e JavaScript puro (módulos ES), sem servidor nem banco de dados. Tudo roda no navegador.
- **Busca:** BM25 implementado em `js/busca.js`, com 22 grupos de sinônimos (por exemplo, “ventilação”, “vento” e “flow” → *fluxo*).
- **Assistente:** é um **RAG extrativo**, ou seja, só recorta trechos existentes. **Não usa modelo de linguagem** (como ChatGPT), por isso não inventa texto, não tem custo e funciona sem chave de API.
- **Gráficos:** [Plotly.js 2.35.2](https://plotly.com/javascript/) carregado por CDN com verificação de integridade (SRI).
- **Estatística:** feita em `js/estatistica.js` (média, desvio-padrão, Pearson, regressão linear, intervalo de confiança, z-score).
- **Dados simulados:** gerados em Python (NumPy e Pandas) por `analise/gerar_dados_simulados.py`, com semente fixa (resultado reproduzível).

## Como abrir no computador

O site usa módulos JavaScript, então precisa de um servidor local (abrir o arquivo com dois cliques não funciona).

1. Instale o [Python 3](https://www.python.org/downloads/).
2. Baixe o projeto: botão verde **Code → Download ZIP** no GitHub, depois descompacte.
3. Abra um terminal na pasta do projeto e rode:
   ```bash
   python3 -m http.server 8000
   ```
4. Abra http://localhost:8000 no navegador.

Os gráficos precisam de internet para carregar o Plotly. As outras páginas funcionam sem internet.

## Como usar seus próprios dados (CSV)

Na página **Dados**, clique em **Carregar CSV**. O arquivo é lido **só no seu navegador** e não é enviado para nenhum lugar.

- Separador: vírgula (`,`) ou ponto e vírgula (`;`). Com `;`, decimais com vírgula (`1,5`) também são aceitos.
- A primeira linha deve ter os nomes das colunas.
- São necessárias pelo menos **duas colunas numéricas**.
- Para o mapa fluxo × O₂, use as colunas `fluxo_cm_s`, `o2_pct` e `resultado`. Ensaios com fluxo zero ou vazio são omitidos do mapa, porque o eixo é logarítmico, e o título informa quantos foram omitidos.
- Células vazias são contadas como ausentes; textos entre aspas podem ter vírgulas e quebras de linha.

Colunas do arquivo de exemplo:

| Coluna | Descrição |
|---|---|
| `ensaio` | Identificador (SIM-001…) |
| `dado` | Sempre `SIMULADO` |
| `inspirado_em` | Experimento que inspirou a tendência |
| `material`, `espessura_mm` | Combustível e espessura |
| `configuracao` | Chama `concorrente` ou `oposto` ao fluxo |
| `o2_pct`, `pressao_kpa`, `fluxo_cm_s` | Condições do ensaio |
| `taxa_propagacao_mm_s`, `tempo_ignicao_s`, `indice_fumaca` | Respostas medidas (simuladas) |
| `resultado` | `chama sustentada`, `extinção por baixo fluxo` ou `extinção por sopro` |

Para gerar o arquivo de novo:
```bash
pip install numpy pandas
python3 analise/gerar_dados_simulados.py
```

## Testes

Requer [Node.js](https://nodejs.org/) 20 ou mais recente:

```bash
npm test
```

Os 20 testes automáticos verificam:
- se toda referência tem ID e link NTRS válidos e se todo trecho aponta para uma referência existente;
- se os links internos entre páginas, scripts e estilos existem;
- se as perguntas de exemplo retornam fatos citados e se perguntas fora do tema são recusadas;
- se fatos e inferências ficam separados e se o aviso de gravidade parcial aparece;
- se o leitor de CSV e as funções estatísticas calculam certo;
- se o ranking das 10 propostas está correto.

## Estrutura de arquivos

```
├── index.html, explorador.html, assistente.html, dados.html, habitats.html,
│   solucoes.html, ranking.html, plano.html, fontes.html   # páginas
├── css/estilo.css            # visual (tema escuro, responsivo)
├── js/
│   ├── referencias.js        # 32 referências NTRS
│   ├── experimentos.js       # catálogo de experimentos e trechos citáveis
│   ├── busca.js              # normalização, sinônimos e BM25
│   ├── assistente.js         # RAG extrativo (monta as respostas)
│   ├── estatistica.js        # leitor de CSV e estatística
│   ├── solucoes.js, motor.js # 10 propostas, critérios e ranking
│   ├── layout.js, util.js    # menu, rodapé e funções auxiliares
│   └── pagina-*.js           # lógica de cada página
├── dados/ensaios_simulados.csv
├── analise/gerar_dados_simulados.py
└── tests/                    # testes automáticos (node --test)
```

## Como contribuir

**Adicionar uma referência da NASA**
1. Encontre o documento no [NTRS](https://ntrs.nasa.gov/) e anote o ID (o número no endereço).
2. Confira título e autores em `https://ntrs.nasa.gov/api/citations/<ID>`.
3. Adicione a referência em `js/referencias.js`.

**Adicionar um trecho ou experimento**
1. Em `js/experimentos.js`, adicione o trecho no experimento certo, com `ref` apontando para o ID da referência.
2. Escreva só o que o resumo do documento diz. Interpretações entram como inferência, não como trecho.
3. Rode `npm test` para confirmar que tudo continua válido.

## Limitações conhecidas

- A base é **curada à mão** e tem 32 documentos; não cobre toda a literatura da NASA.
- A busca é por palavras (BM25), não por significado. Perguntas com palavras muito diferentes das usadas nos trechos podem não encontrar resposta.
- O assistente não calcula nem deduz nada: só mostra trechos. Se a pergunta pede um detalhe que não está nos resumos (por exemplo, a massa de um equipamento), ele mostra o que as fontes dizem sobre o experimento, mas não responde ao detalhe.
- Os dados do NASA PSI ainda não foram integrados.
- As informações sobre a situação de alguns experimentos (FLEX-2/CFI, SoFIE) vêm de fontes antigas e precisam ser confirmadas.

## Próximos passos

- Integrar conjuntos de dados reais do NASA PSI e do [NASA OSDR](https://osdr.nasa.gov/bio/), quando o acesso for confirmado.
- Busca por significado (embeddings) e, opcionalmente, um modelo de linguagem restrito aos trechos recuperados.
- Ampliar a base com mais documentos do NTRS e revisão por especialistas.

## Licença

[MIT](LICENSE) © 2026 Monica Prupst.
