# SpaceFire Analytics – Segurança contra incêndios no espaço

Site estático para o NASA Space Apps Challenge 2026 (“Chama em Queda Livre”). Combina:

1. **Assistente científico (SpaceFire AI)** – respostas em português montadas só com trechos de documentos da NASA, cada um com link para o NTRS.
2. **Laboratório de dados (Microgravity Fire Analytics)** – filtros, gráficos Plotly, correlação, regressão, ausentes e atípicos; aceita CSV próprio.
3. **Lua e Marte (Lunar Fire Safety Explorer)** – cenários com evidências, riscos potenciais e lacunas, sem previsões.

O diferencial é a **rastreabilidade**: cada afirmação mostra a fonte que a sustenta.

## Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Problema, visão geral e legenda dos tipos de informação |
| `explorador.html` | 14 investigações (BASS, BASS-II, Saffire, SAME, SAME-R, DAFT, FLEX, FLEX-2/CFI, ACME, BRE, SPICE, SLICE, SoFIE, gravidade parcial), busca, filtros e comparação |
| `assistente.html` | Perguntas com fatos citados, inferências, limites e transparência da busca |
| `dados.html` | Painel de análise exploratória (Plotly) |
| `habitats.html` | Cenários lunares e marcianos, matriz de cobertura e lacunas |
| `solucoes.html`, `ranking.html` | 10 propostas, ranking com pesos ajustáveis e as 3 melhores |
| `plano.html` | Arquitetura, IA/ML, 5 dashboards, MVP de 48 h, cronograma, roteiro de 5 min, riscos |
| `fontes.html` | Fontes oficiais, método, variáveis, situação dos dados e 32 referências |

## Origem dos dados – leia antes de usar

- **Fatos citados:** resumos em português feitos a partir dos resumos públicos de 32 documentos do [NASA NTRS](https://ntrs.nasa.gov/), conferidos pela API de citações.
- **Inferências:** textos da equipe, sempre rotulados; não são resultados da NASA.
- **Dados do painel:** `dados/ensaios_simulados.csv` é **simulado** (gerado por `analise/gerar_dados_simulados.py`). Não é medição da NASA.
- **NASA PSI:** ainda não integrado (exige cadastro). A disponibilidade de dados brutos por experimento está marcada como “não verificada”.
- Microgravidade (ISS, Cygnus) **não** é gravidade parcial (Lua ≈ 0,17 g; Marte ≈ 0,38 g).
- Nada aqui é recomendação de segurança certificada pela NASA.

## Como abrir no computador

1. Instale o Python 3.
2. Na pasta do projeto, rode `python3 -m http.server 8000`.
3. Abra http://localhost:8000 no navegador.

(É preciso um servidor local porque o site usa módulos JavaScript; os gráficos carregam o Plotly pela internet.)

## Testes

```bash
npm test          # Node 20 ou mais recente
```

Para regerar os dados simulados: `pip install numpy pandas` e `python3 analise/gerar_dados_simulados.py`.

## Estrutura

- `js/referencias.js` – referências NTRS
- `js/experimentos.js` – catálogo e trechos citáveis
- `js/busca.js` – busca BM25 com sinônimos em português
- `js/assistente.js` – RAG extrativo (sem modelo de linguagem)
- `js/estatistica.js` – CSV e estatística
- `js/solucoes.js`, `js/motor.js` – propostas e ranking
- `tests/` – testes automáticos (`node --test`)

Licença MIT.
