// Catálogo curado de investigações. Cada afirmação factual vem de um trecho com referência do NTRS.
// "status" e "dados" distinguem o que foi verificado do que ainda precisa ser conferido.

export const FASES = { solido: 'Sólido', liquido: 'Líquido (gotículas)', gasoso: 'Gasoso', fumaca: 'Fumaça e aerossóis' };
export const TEMAS = {
  inflamabilidade: 'Inflamabilidade e propagação',
  extincao: 'Extinção e supressão',
  deteccao: 'Detecção de incêndio',
  fuligem: 'Fuligem e radiação',
  gravidade: 'Gravidade parcial',
};
export const STATUS = {
  concluido: 'Concluído (resultados publicados)',
  verificar: 'Detalhes a verificar',
  planejado: 'Planejado na época da fonte',
};

export const EXPERIMENTOS = [
  {
    id: 'bass', sigla: 'BASS', nome: 'Burning and Suppression of Solids', nomePt: 'Queima e supressão de sólidos',
    fases: ['solido'], temas: ['inflamabilidade', 'extincao'], plataforma: 'ISS – Microgravity Science Glovebox (MSG)', status: 'concluido',
    resumo: 'Pequeno túnel de vento dentro do MSG da ISS para queimar amostras sólidas finas e espessas, esferas de acrílico e velas, em fluxo oposto e concorrente.',
    variaveis: ['Velocidade do fluxo de ar (até 40 cm/s)', 'Espessura do combustível', 'Pré-aquecimento', 'Diluição com nitrogênio', 'Taxa de propagação'],
    aplicacao: 'Seleção de materiais e entendimento de como a ventilação da cabine altera a chama.',
    dados: 'Resultados em apresentações do NTRS. Disponibilidade de dados brutos no PSI: não verificada.',
    refs: ['20140011099'],
    trechos: [
      { ref: '20140011099', tags: ['fluxo', 'solido', 'propagacao'], texto: 'No BASS, as chamas em microgravidade mostraram-se especialmente sensíveis à velocidade do fluxo de ar entre 0 e 5 cm/s; a fase gasosa responde quase sem atraso quando o fluxo muda.' },
      { ref: '20140011099', tags: ['fluxo', 'solido', 'extincao'], texto: 'Nas velocidades mais baixas do BASS (menos de 1 cm/s), as chamas ficaram azuis, fracas e muito estáveis; como a perda de calor é pequena, podem queimar por muito tempo.' },
      { ref: '20140011099', tags: ['solido', 'extincao', 'supressao'], texto: 'Em alguns testes do BASS, um jato de nitrogênio foi usado para tentar extinguir a chama; foram medidos efeitos de espessura, pré-aquecimento e diluição com nitrogênio sobre aparência, crescimento e taxa de propagação.' },
    ],
  },
  {
    id: 'bass2', sigla: 'BASS-II', nome: 'Burning and Suppression of Solids – II', nomePt: 'Queima e supressão de sólidos II',
    fases: ['solido'], temas: ['inflamabilidade', 'extincao'], plataforma: 'ISS – Microgravity Science Glovebox (MSG)', status: 'concluido',
    resumo: 'Continuação do BASS com fluxo de até 53 cm/s e, pela primeira vez na ISS, diluição do volume de trabalho do MSG com nitrogênio para reduzir o oxigênio.',
    variaveis: ['Concentração de O₂ ambiente', 'Velocidade de ventilação (até 53 cm/s)', 'Tipo, espessura e geometria do combustível', 'O₂, CO e CO₂ antes e depois dos testes', 'Taxa de liberação de calor'],
    aplicacao: 'Limites de inflamabilidade (sopro e extinção por baixo fluxo) em função de O₂ e ventilação.',
    dados: 'Relatório-resumo de 2021 no NTRS. Disponibilidade de dados brutos no PSI: não verificada.',
    refs: ['20210011385', '20160000593', '20150008962', '20150008961', '20150019858'],
    trechos: [
      { ref: '20210011385', tags: ['oxigenio', 'fluxo', 'solido', 'variaveis'], texto: 'As principais variáveis testadas no BASS-II foram a concentração de oxigênio ambiente, a velocidade do fluxo de ventilação e o tipo, a espessura e a geometria do combustível.' },
      { ref: '20210011385', tags: ['oxigenio', 'metodo'], texto: 'O BASS-II usou pela primeira vez na ISS a diluição do volume de trabalho do MSG com nitrogênio gasoso; um modelo de reator perfeitamente agitado definiu o tempo e a vazão de N₂ para atingir o O₂ desejado.' },
      { ref: '20160000593', tags: ['solido', 'fluxo', 'geometria'], texto: 'O BASS-II queimou amostras planas finas e espessas, placas de acrílico, esferas e cilindros, em um pequeno túnel de vento com fluxo de até 53 cm/s, em configuração oposta e concorrente.' },
      { ref: '20160000593', tags: ['fluxo', 'risco', 'seguranca'], texto: 'Chamas sustentadas abaixo de 1 cm/s ficam azuis e estáveis e não são particularmente perigosas, mas podem se intensificar rapidamente com um aumento súbito do fluxo de ar. Somando o BASS-I, foram bem mais de cem testes.' },
      { ref: '20150008962', tags: ['oxigenio', 'fluxo', 'extincao', 'solido', 'tecido'], texto: 'Com o tecido SIBAL (algodão e fibra de vidro), o O₂ variou de 21% a 16% e o fluxo de 40 a 1 cm/s; as velocidades de extinção por baixo fluxo ficaram entre 1 e 5 cm/s, maiores em atmosfera com menos oxigênio.' },
      { ref: '20150008961', tags: ['oxigenio', 'fluxo', 'extincao', 'pmma'], texto: 'Vinte e quatro testes com bastões de PMMA em fluxo concorrente buscaram limites de inflamabilidade em função do oxigênio e do fluxo, obtendo limites de sopro (blowoff) e de extinção por baixo fluxo (quenching).' },
      { ref: '20150019858', tags: ['sensores', 'calor', 'gases'], texto: 'Sensores a bordo (CSA-CP para O₂ e CO; CDM para CO₂) foram lidos antes e depois de cada teste; a maioria dos testes do BASS-II teve taxa de liberação de calor bem abaixo de 100 W.' },
    ],
  },
  {
    id: 'saffire', sigla: 'Saffire', nome: 'Spacecraft Fire Experiment (Saffire I a VI)', nomePt: 'Experimento de incêndio em espaçonave',
    fases: ['solido', 'fumaca'], temas: ['inflamabilidade', 'deteccao'], plataforma: 'Veículo de carga Cygnus, após desacoplar da ISS', status: 'concluido',
    resumo: 'Testes de inflamabilidade em escala realista de um incêndio em espaçonave, automatizados e realizados no Cygnus depois de sair da ISS; os dados são transmitidos antes da reentrada.',
    variaveis: ['Crescimento do fogo em grande escala', 'Limites de inflamabilidade em baixa gravidade', 'Material e tamanho da amostra', 'Gases de combustão (CO, HCl, HCN, HF, CO₂, O₂ – instrumento CPM)'],
    aplicacao: 'Reduzir a incerteza no projeto de sistemas de segurança contra incêndio de missões de exploração.',
    dados: 'Resultados em artigos do NTRS (incluindo resultados preliminares do Saffire VI). Dados brutos públicos: não verificados.',
    refs: ['20170000230', '20170001636', '20240007488', '20210012108'],
    trechos: [
      { ref: '20170000230', tags: ['escala', 'objetivo', 'seguranca'], texto: 'Os objetivos do Saffire I, II e III são (1) determinar com que rapidez um incêndio de grande escala cresce em baixa gravidade e (2) comparar os limites de inflamabilidade em baixa gravidade com os do teste de triagem de materiais da NASA em gravidade normal.' },
      { ref: '20170001636', tags: ['plataforma', 'metodo'], texto: 'Os experimentos Saffire são conduzidos no veículo Cygnus depois que ele se desacopla da ISS; são totalmente automatizados e os dados são transmitidos antes da reentrada na atmosfera.' },
      { ref: '20240007488', tags: ['solido', 'pmma', 'tecido', 'escala'], texto: 'O voo final (Saffire VI) estudou propagação concorrente sobre amostras de 41 cm de largura: tecido fino de algodão e fibra de vidro, PMMA de 1 cm com queima nos dois lados, PMMA de 0,5 cm e tecido Nomex.' },
      { ref: '20240007488', tags: ['lacuna', 'seguranca', '1g'], texto: 'Segundo a equipe do Saffire, a falta de dados nessa escala obrigou projetistas a basear projetos e precauções no entendimento em 1 g de propagação de chama, autoextinção, detecção e supressão.' },
      { ref: '20210012108', tags: ['gases', 'deteccao', 'sensores'], texto: 'O Combustion Product Monitor (CPM) é um espectrômetro de absorção a laser de seis canais que mede CO, HCl, HCN, HF, CO₂ e O₂ e foi desenvolvido para o projeto Saffire, ajudando na detecção precoce e na limpeza pós-incêndio.' },
    ],
  },
  {
    id: 'same', sigla: 'SAME', nome: 'Smoke Aerosol Measurement Experiment', nomePt: 'Medição de aerossóis de fumaça',
    fases: ['fumaca'], temas: ['deteccao'], plataforma: 'ISS', status: 'concluido',
    resumo: 'Mediu a distribuição de tamanho das partículas de fumaça de materiais típicos de espaçonaves para gerar dados de projeto de detectores. Voo original na Expedição 15.',
    variaveis: ['Distribuição de tamanho de partículas', 'Material aquecido', 'Tempo de envelhecimento da fumaça'],
    aplicacao: 'Projeto de detectores de fumaça para baixa gravidade.',
    dados: 'Resultados em artigos do NTRS. Disponibilidade de dados brutos: não verificada.',
    refs: ['20070031686', '20170007283'],
    trechos: [
      { ref: '20070031686', tags: ['deteccao', 'fumaca', '1g'], texto: 'Por falta de dados de fumaça em microgravidade, os detectores de fumaça de espaçonaves foram projetados com base em condições de gravidade normal.' },
      { ref: '20070031686', tags: ['fumaca', 'particulas', 'empuxo'], texto: 'Sem empuxo, a fumaça permanece mais tempo nas regiões quentes da chama, o que dá mais tempo para as partículas crescerem; experimentos no ônibus espacial observaram, em alguns casos, partículas maiores em baixa gravidade.' },
      { ref: '20170007283', tags: ['deteccao', 'pirolise', 'seguranca'], texto: 'Como o volume de ar de uma espaçonave é fixo, é crucial detectar o incêndio na fase inicial, antes de a chama se estabelecer; por isso o alvo principal da detecção são produtos de pirólise, e não fuligem.' },
      { ref: '20170007283', tags: ['fumaca', 'transporte', 'deteccao'], texto: 'Em baixa gravidade o escoamento por empuxo é desprezível, as partículas se concentram perto da fonte e o tempo de transporte até os detectores aumenta.' },
    ],
  },
  {
    id: 'samer', sigla: 'SAME-R', nome: 'Smoke Aerosol Measurement Experiment – Reflight (SAME-2)', nomePt: 'Medição de aerossóis de fumaça – novo voo',
    fases: ['fumaca'], temas: ['deteccao'], plataforma: 'ISS – Expedição 24 (jul.–set. 2010)', status: 'concluido',
    resumo: 'Novo voo do SAME com mais diagnósticos e matriz de testes ampliada; cinco materiais de espaçonave aquecidos abaixo do ponto de ignição.',
    variaveis: ['Material (Teflon, Kapton, algodão, borracha de silicone, Pyrell)', 'Fluxo de ar (repouso a 8 cm/s)', 'Tempo de envelhecimento (11 a 1800 s)', 'Morfologia e tamanho das partículas (TEM)'],
    aplicacao: 'Critérios para detectores de fumaça de próxima geração.',
    dados: 'Resultados em artigos do NTRS. Disponibilidade de dados brutos: não verificada.',
    refs: ['20130000422', '20150010172'],
    trechos: [
      { ref: '20130000422', tags: ['fumaca', 'materiais', 'pirolise'], texto: 'No SAME-2 (novo voo, Expedição 24, julho a setembro de 2010), Teflon, Kapton, algodão, borracha de silicone e Pyrell foram aquecidos abaixo do ponto de ignição com temperatura de superfície e fluxo de ar controlados.' },
      { ref: '20130000422', tags: ['fumaca', 'fluxo', 'transporte', 'particulas'], texto: 'O fluxo de ar durante o aquecimento variou do repouso a 8 cm/s e a fumaça foi mantida em câmara de envelhecimento de 11 a 1800 s para simular o tempo de transporte até o detector; partículas foram coletadas em grades de microscopia eletrônica (TEM).' },
      { ref: '20130000422', tags: ['deteccao', 'sensores'], texto: 'Os diagnósticos do SAME-2 incluíram um protótipo de detector de fumaça de dois momentos e três medidas diferentes de momentos da distribuição de tamanho das partículas.' },
    ],
  },
  {
    id: 'daft', sigla: 'DAFT', nome: 'Dust and Aerosol measurement Feasibility Test', nomePt: 'Teste de viabilidade de medição de poeira e aerossol',
    fases: ['fumaca'], temas: ['deteccao'], plataforma: 'ISS', status: 'concluido',
    resumo: 'Experimento precursor do SAME que fez a primeira medição dos níveis de partículas de fundo na ISS. (DAFT-2: detalhes não verificados nesta versão.)',
    variaveis: ['Concentração de partículas de fundo na cabine'],
    aplicacao: 'Conhecer o “ruído de fundo” para evitar alarmes falsos.',
    dados: 'Citado em apresentação do NTRS. Dados brutos e DAFT-2: não verificados.',
    refs: ['20070031686', '20220004425'],
    trechos: [
      { ref: '20070031686', tags: ['deteccao', 'particulas', 'fundo'], texto: 'O DAFT, precursor do SAME, forneceu a primeira medição dos níveis de partículas de fundo na ISS; a cabine se mostrou um ambiente muito limpo, com níveis bem abaixo do ônibus espacial e de ambientes terrestres típicos.' },
      { ref: '20070031686', tags: ['deteccao', 'alarme'], texto: 'A detecção rápida de incêndio exige diferenciar a assinatura do fogo das condições de fundo e de fontes incômodas (alarmes falsos); por isso os níveis de fundo são críticos para novos detectores.' },
      { ref: '20220004425', tags: ['sensores', 'particulas', 'custo'], texto: 'Sensores comerciais de baixo custo (COTS) que medem luz espalhada por partículas são estudados para monitorar partículas na cabine, principalmente para proteger a saúde dos astronautas.' },
    ],
  },
  {
    id: 'flex', sigla: 'FLEX', nome: 'Flame Extinguishment Experiment', nomePt: 'Experimento de extinção de chamas',
    fases: ['liquido'], temas: ['extincao'], plataforma: 'ISS – Combustion Integrated Rack (CIR), aparelho MDCA, módulo Destiny', status: 'concluido',
    resumo: 'Combustão de gotículas de combustível em ambiente sem convecção para avaliar supressores e o efeito de atmosferas de exploração; relatório com os 284 primeiros testes (março de 2009 a dezembro de 2011).',
    variaveis: ['Concentração de O₂ (30% a 12% no estudo com metanol)', 'Diluentes inertes (CO₂, He; 0 a 70%)', 'Pressão (0,7 e 1 atm)', 'Diâmetro inicial da gotícula (≈1,5 a 4 mm)', 'Índice limite de oxigênio (LOI)'],
    aplicacao: 'Escolha de agentes supressores e de atmosferas para veículos de exploração.',
    dados: 'Relatório técnico com resultados de 284 testes disponibilizado à comunidade (NTRS). Presença no PSI: não verificada.',
    refs: ['20150023456', '20090014812', '20130014061'],
    trechos: [
      { ref: '20150023456', tags: ['goticula', 'dados', 'metodo'], texto: 'O relatório do FLEX descreve hardware, diagnósticos, procedimentos e métodos de análise e apresenta os resultados dos primeiros 284 testes, para disponibilizá-los a toda a comunidade científica.' },
      { ref: '20090014812', tags: ['extincao', 'supressao', 'atmosfera'], texto: 'O MDCA-FLEX avalia a eficácia de supressores de incêndio em microgravidade e quantifica o efeito de diferentes atmosferas possíveis para tripulações de exploração sobre a supressão.' },
      { ref: '20130014061', tags: ['oxigenio', 'goticula', 'extincao', 'diluente', 'pressao'], texto: 'Gotículas de metanol queimaram em misturas O₂-N₂-CO₂ e O₂-N₂-He a 0,7 e 1 atm, com O₂ de 30% até 12% e diluição de 0% a 70%, para determinar o índice limite de oxigênio (LOI).' },
      { ref: '20130014061', tags: ['extincao', 'radiacao', 'goticula'], texto: 'Gotículas entre cerca de 1,5 e 4 mm permitiram observar extinção difusiva (tempo de residência insuficiente) e extinção radiativa (perda excessiva de calor da chama).' },
    ],
  },
  {
    id: 'flex2', sigla: 'FLEX-2 / CFI', nome: 'Flame Extinguishment Experiment-2 e Cool Flames Investigation', nomePt: 'Continuação do FLEX e chamas frias',
    fases: ['liquido'], temas: ['extincao'], plataforma: 'ISS – Combustion Integrated Rack (CIR)', status: 'verificar',
    resumo: 'Experimentos de gotículas no CIR observaram combustão quase estacionária a baixa temperatura (“chamas frias”), sem chama visível, com alcanos normais. A atribuição exata a FLEX-2 e CFI precisa ser conferida.',
    variaveis: ['Combustível (n-decano, n-heptano, n-octano)', 'Diluição com CO₂ e hélio', 'Pressão', 'Diâmetro inicial e de extinção da gotícula'],
    aplicacao: 'Chamas invisíveis podem continuar consumindo combustível: relevante para detecção e supressão.',
    dados: 'Resultados em apresentações do NTRS. Nomes das campanhas e dados brutos: a verificar.',
    refs: ['20160000344'],
    trechos: [
      { ref: '20160000344', tags: ['chamafria', 'goticula', 'deteccao'], texto: 'Experimentos de gotículas na ISS mostraram que alcanos normais podem sustentar combustão quase estacionária a baixa temperatura sem nenhuma chama visível (chamas frias), com n-decano, n-heptano e n-octano em ambientes diluídos com CO₂ e hélio.' },
    ],
  },
  {
    id: 'acme', sigla: 'ACME', nome: 'Advanced Combustion via Microgravity Experiments', nomePt: 'Combustão avançada via experimentos em microgravidade',
    fases: ['gasoso'], temas: ['inflamabilidade', 'fuligem', 'extincao'], plataforma: 'ISS – Combustion Integrated Rack (CIR)', status: 'concluido',
    resumo: 'Seis investigações independentes de chamas laminares não pré-misturadas de combustíveis gasosos, de nov. 2017 a fev. 2022. Inclui BRE, E-FIELD Flames e estudos com queimadores esféricos porosos.',
    variaveis: ['Estabilidade e limites de extinção', 'Fuligem', 'Combustão enriquecida com oxigênio', 'Campo elétrico (até 10 kV)', 'Fluxo de calor (BRE)'],
    aplicacao: 'Foco principal em combustão terrestre; segurança contra incêndio em espaçonaves é objetivo secundário.',
    dados: 'Pôsteres e artigos no NTRS. Disponibilidade no PSI: não verificada.',
    refs: ['20220015583', '20210015913', '20140009169'],
    trechos: [
      { ref: '20220015583', tags: ['gasoso', 'periodo', 'metodo'], texto: 'De novembro de 2017 a fevereiro de 2022, as seis investigações independentes do ACME sobre chamas laminares não pré-misturadas de combustíveis gasosos foram realizadas no CIR da ISS.' },
      { ref: '20220015583', tags: ['campoeletrico', 'gasoso'], texto: 'A investigação de efeitos de campo elétrico (E-FIELD Flames) usou um queimador coaxial e um queimador de jato simples com eletrodo em malha, a tensões de até 10 kV de qualquer polaridade.' },
      { ref: '20220015583', tags: ['inflamabilidade', 'emulador', 'solido'], texto: 'Um estudo de inflamabilidade de materiais em atmosfera em repouso (BRE) emulou a queima de combustíveis condensados com queimadores cilíndricos instrumentados para medir o fluxo de calor.' },
      { ref: '20210015913', tags: ['objetivo', 'seguranca', 'terra'], texto: 'A pesquisa do ACME foca principalmente em melhorar a combustão prática na Terra; a segurança contra incêndio em espaçonaves é um objetivo secundário.' },
      { ref: '20210015913', tags: ['empuxo', 'modelos'], texto: 'A microgravidade elimina a oscilação induzida pelo empuxo e permite chamas esféricas, com tempos de residência maiores e escalas maiores, o que simplifica a análise de comportamentos-limite.' },
    ],
  },
  {
    id: 'bre', sigla: 'BRE', nome: 'Burning Rate Emulator', nomePt: 'Emulador de taxa de queima',
    fases: ['gasoso', 'solido'], temas: ['inflamabilidade'], plataforma: 'Torre de queda livre de 5,2 s (solo) e ISS (dentro do ACME)', status: 'concluido',
    resumo: 'Queimador a gás que emula chamas de combustíveis condensados, medindo fluxo de calor e vazão de combustível.',
    variaveis: ['Vazão de combustível', 'O₂ da câmara', 'Pressão inicial', 'Diâmetro do queimador (25 e 50 mm)', 'Fluxo de calor'],
    aplicacao: 'Estimar inflamabilidade de materiais sem queimar o material real.',
    dados: 'Apresentações no NTRS. Dados brutos: não verificados.',
    refs: ['20160010073'],
    trechos: [
      { ref: '20160010073', tags: ['emulador', 'propriedades', 'inflamabilidade'], texto: 'O BRE considera quatro propriedades suficientes para definir a taxa de queima estacionária de um combustível condensado: calor de combustão, calor de gaseificação, temperatura de superfície e ponto de fumaça laminar.' },
      { ref: '20160010073', tags: ['quedalivre', 'oxigenio', 'pressao'], texto: 'Testes do BRE na torre de queda livre de 5,2 s da NASA queimaram metano e etileno com queimadores de 25 e 50 mm, variando vazão, oxigênio da câmara e pressão inicial.' },
    ],
  },
  {
    id: 'spice', sigla: 'SPICE', nome: 'Smoke Point In Co-flow Experiment', nomePt: 'Ponto de fumaça em coescoamento',
    fases: ['gasoso'], temas: ['fuligem'], plataforma: 'ISS', status: 'concluido',
    resumo: 'Determina o ponto em que chamas de jato de gás (como a de um isqueiro) começam a emitir fuligem em microgravidade.',
    variaveis: ['Química do combustível', 'Condições de fluxo', 'Início de emissão de fuligem'],
    aplicacao: 'A fuligem domina o calor emitido por chamas; controlar essa emissão ajuda a prever a propagação do fogo.',
    dados: 'Descrição no NTRS. Dados brutos: não verificados.',
    refs: ['20090014827'],
    trechos: [
      { ref: '20090014827', tags: ['fuligem', 'radiacao', 'propagacao'], texto: 'Experimentos anteriores mostram que a fuligem domina o calor emitido pelas chamas tanto em gravidade normal quanto em microgravidade; controlar essa emissão é crítico para impedir a propagação de incêndios.' },
      { ref: '20090014827', tags: ['fuligem', 'gasoso', 'dados'], texto: 'O SPICE estuda o início da emissão de fuligem em pequenas chamas de jato de gás para criar uma base de dados sobre a interação entre química do combustível e condições de fluxo.' },
    ],
  },
  {
    id: 'slice', sigla: 'SLICE', nome: 'Structure and Liftoff In Combustion Experiment', nomePt: 'Estrutura e descolamento da chama',
    fases: ['gasoso'], temas: ['fuligem', 'extincao'], plataforma: 'ISS – Microgravity Science Glovebox (MSG)', status: 'concluido',
    resumo: 'Chamas de difusão em coescoamento, de chamas fracas perto da extinção a chamas com muita fuligem; concluído em março de 2012, com cópia do hardware em solo (Yale).',
    variaveis: ['Fração molar de CH₄ (0,4 a 1,0)', 'Velocidade de entrada (23 a 90 cm/s)', 'Altura de descolamento', 'Temperatura e fração de volume de fuligem'],
    aplicacao: 'Casos de teste para validar modelos computacionais de chama.',
    dados: 'Artigos no NTRS comparando microgravidade e 1 g. Dados brutos: não verificados.',
    refs: ['20140017780', '20150002322'],
    trechos: [
      { ref: '20140017780', tags: ['gasoso', 'fuligem', '1g', 'modelos'], texto: 'O SLICE, concluído em março de 2012 no MSG, gerou um conjunto de dados de chamas em coescoamento em microgravidade, de chamas fracas perto da extinção a chamas com muita fuligem; o experimento em 1 g usou uma cópia do hardware em Yale.' },
      { ref: '20150002322', tags: ['gasoso', 'fluxo', 'diluente'], texto: 'As chamas do SLICE analisadas tinham fração molar de CH₄ de 0,4 a 1,0 e velocidade média de entrada de 23 a 90 cm/s.' },
    ],
  },
  {
    id: 'sofie', sigla: 'SoFIE', nome: 'Solid Fuel Ignition and Extinction', nomePt: 'Ignição e extinção de combustíveis sólidos',
    fases: ['solido'], temas: ['inflamabilidade', 'extincao'], plataforma: 'ISS – Combustion Integrated Rack (CIR)', status: 'planejado',
    resumo: 'Inserto para estudar ignição e inflamabilidade de materiais de espaçonaves em geometrias práticas e em atmosferas de exploração (O₂ e pressão variáveis). A fonte de 2020 previa início em julho de 2021.',
    variaveis: ['Concentração de O₂', 'Pressão', 'Fluxo', 'Aquecimento radiante externo', 'Ignição'],
    aplicacao: 'Validar a seleção de materiais feita com protocolos em 1 g e técnicas de supressão por diluentes, redução de fluxo e ventilação.',
    dados: 'Status de operação e dados: verificar em fontes mais recentes.',
    refs: ['20200000361'],
    trechos: [
      { ref: '20200000361', tags: ['solido', 'atmosfera', 'oxigenio', 'pressao'], texto: 'A câmara do CIR permite ao SoFIE testar concentrações de oxigênio e pressões representativas das atmosferas atuais e planejadas para exploração espacial da NASA.' },
      { ref: '20200000361', tags: ['supressao', 'materiais', '1g'], texto: 'Aplicações previstas do SoFIE incluem validar a seleção de materiais feita com protocolos em 1 g e determinar técnicas ideais de supressão por diluentes, redução do fluxo e ventilação.' },
    ],
  },
  {
    id: 'parcial', sigla: 'Gravidade parcial', nome: 'Flame spread in lunar and Martian simulations (aeronave)', nomePt: 'Propagação de chama em simulações lunares e marcianas',
    fases: ['solido'], temas: ['gravidade', 'inflamabilidade'], plataforma: 'Aeronave de pesquisa da NASA (voos parabólicos)', status: 'concluido',
    resumo: 'Propagação descendente de chama sobre combustível celulósico fino em gravidade efetiva de 0,05 a 0,6 g, com O₂ de 21% ou menos.',
    variaveis: ['Nível de gravidade (0,05 a 0,6 g)', 'Concentração de O₂ (≤ 21%)', 'Taxa de propagação', 'Limite de inflamabilidade'],
    aplicacao: 'Uma das poucas bases experimentais para pensar em bases lunares e marcianas.',
    dados: 'Artigo no NTRS. Não é dado de microgravidade da ISS.',
    refs: ['19930040901'],
    trechos: [
      { ref: '19930040901', tags: ['gravidade', 'lunar', 'marte', 'propagacao'], texto: 'Em voos de aeronave com gravidade efetiva de 0,05 a 0,6 g, a inflamabilidade e a taxa de propagação descendente de um combustível celulósico fino aumentaram com a redução da gravidade; os autores apontam implicações para bases lunares e marcianas.' },
    ],
  },
];

// Trechos gerais (não ligados a um único experimento).
export const TRECHOS_GERAIS = [
  { ref: '20210023584', tags: ['psi', 'dados', 'fontes'], texto: 'O banco Physical Sciences Informatics (PSI) é o arquivo da NASA para pesquisas de ciências físicas em microgravidade, público desde o fim de 2014, com seis disciplinas, entre elas ciência da combustão; em 2020 somava 72 investigações.' },
  { ref: '20205000063', tags: ['lunar', 'marte', 'oxigenio', 'poeira', 'lacuna'], texto: 'Missões além da órbita baixa ampliam as condições de segurança contra incêndio: longas durações, períodos de dormência, oxigênio mais alto, gravidade parcial e poeira de superfície podem afetar o projeto e a operação dos sistemas.' },
  { ref: '20210022403', tags: ['lunar', 'marte', 'gravidade', 'oxigenio', 'lacuna'], texto: 'A gravidade parcial após o pouso na Lua ou em Marte e a alta concentração de oxigênio proposta para o habitat lunar trazem desafios adicionais; há necessidade urgente de conhecer o comportamento do fogo em micro e gravidade parcial.' },
  { ref: '20010074098', tags: ['supressao', 'lunar', 'marte', 'lacuna', 'materiais'], texto: 'O programa de segurança contra incêndio de voos tripulados da NASA se baseia sobretudo em controlar a inflamabilidade dos materiais e eliminar fontes de ignição; por isso houve pouca pesquisa sobre supressão em micro e gravidade reduzida.' },
];

export const todosTrechos = () => [
  ...EXPERIMENTOS.flatMap((e) => e.trechos.map((t, i) => ({ ...t, id: `${e.id}-${i}`, experimento: e.id, sigla: e.sigla }))),
  ...TRECHOS_GERAIS.map((t, i) => ({ ...t, id: `geral-${i}`, experimento: null, sigla: 'Visão geral' })),
];
