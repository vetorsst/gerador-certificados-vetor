// Biblioteca de modelos de NR — adicione novas NRs aqui.
//
// baseLegal contém SÓ o complemento (ex.: "item 18.14"); a NR já é citada
// pelo campo "nr". validadeMeses = periodicidade do treinamento periódico
// (use 0 para suprimir a linha "Validade" no verso).
//
// titulo (opcional) = manchete do certificado; default "CERTIFICADO DE CONCLUSÃO".
// A fonte encolhe sozinha para caber numa linha, então títulos longos são OK.
// sigla (opcional) = o que vai no nome do arquivo PDF no lugar de "nr"
// (ex.: "Certificado - Maria Silva - Integração.pdf").
//
// anuencia (opcional) = texto do bloco de anuência no rodapé da frente. Quando
// presente, o certificado ganha uma caixa com esse texto à esquerda e linhas em
// branco de "Assinatura:" e "Identificação:" à direita, para preenchimento manual
// após a impressão. Há um toggle em "Ajustar modelo" para ligar em qualquer modelo.
//
// cargaOpcoes (opcional) = lista de cargas selecionáveis na UI. Quando
// presente, aparece um seletor logo abaixo do modelo e o campo "carga" do
// template define a opção pré-selecionada. cargaLabel troca o texto do rótulo.
//   cargaOpcoes: [{h:4},{h:6,label:"06 horas — turma estendida"}]
//
// Bases legais e periodicidades atualizadas conforme texto vigente (jun/2026):
//   NR-18 — Portaria SEPRT 3.733/2020: capacitação no item 18.14 + Anexo I (18.12
//           é andaimes — citação corrigida em out/2026); inicial 4h; periódico BIENAL.
//   NR-18 Reciclagem — treinamento PERIÓDICO do básico em segurança do trabalho:
//           Anexo I, Quadro 1 fixa 4 horas a cada 2 anos (sem seletor de carga). Deve
//           ser PRESENCIAL (18.14.3) e, ao contrário do inicial, TEM avaliação
//           (18.14.5). Conteúdo do periódico é definido pelo empregador; aqui revisa
//           os cinco tópicos do inicial e atualiza a etapa de obra. O eventual
//           (carga a critério do empregador) não é este modelo.
//   NR-18 Operador de PEMT — Anexo I, Quadro 1: inicial 4h e periódico 4h/2 anos;
//           conteúdo "conforme norma técnica nacional vigente" e prática no modelo
//           que o operador vai usar (18.14.2.1). Fora da construção civil vale a NR-12.
//   NR-34 — trabalho a quente no item 34.5 (34.3 é a capacitação geral);
//           periódico ANUAL (12 meses), mín. 4h.
//   NR-35 — capacitação no item 35.3; periódico BIENAL (24 meses), 8h.
//   NR-35 Reciclagem — treinamento periódico BIENAL (item 35.3.3), exigido também
//           fora do prazo: mudança de procedimentos/condições/operações, evento que
//           indique necessidade, retorno de afastamento acima de 90 dias e mudança
//           de empresa. Conteúdo espelha os sete itens obrigatórios do 35.3.2 em
//           forma de revisão. cargaOpcoes começa em 8h — o piso do treinamento
//           inicial — e NÃO oferece menos: a carga do periódico não é fixada de
//           forma inequívoca pela norma, então 8h é a escolha conservadora.
//           Confirmar com o RT se a empresa pratica carga menor com respaldo.
//           ⚠ Trabalhador autorizado = capacitado (este certificado) + apto em
//           avaliação de saúde. O certificado sozinho não autoriza a subir.
//   NR-13 — treinamento de segurança na operação de CALDEIRAS (Anexo I, item 1).
//           Mín. 40h com currículo do item 1.9 e avaliação; pré-requisito ensino
//           médio; supervisão técnica de PLH (flag rtEngenheiro + rtAviso). ⚠ O
//           certificado NÃO qualifica sozinho: exige prática profissional
//           supervisionada na própria caldeira — 80h (cat. A) / 60h (cat. B),
//           item 1.5. Sem validade fixa (validadeMeses 0): atualização por evento
//           (modificação na caldeira, acidente/incidente de alto potencial ou
//           recorrência — item 1.7). Unidades de processo (Anexo I, item 2: 40h +
//           300h de prática) é outro curso e não tem modelo ainda.
//   NR-26 — sinalização e identificação de segurança (Portaria MTP 2.770/2022).
//           Treinamento no item 26.5.2: rotulagem preventiva + FDS e perigos, uso
//           seguro e emergência com os produtos químicos do local (GHS). A NR-26
//           NÃO fixa carga nem periodicidade: seletor 2/4/8h (default 4h), 24 meses
//           = prática da empresa. O conteúdo da parte 6 deve ser adaptado aos
//           produtos que o cliente realmente usa (FDS na mão).
//   NR-32 — serviços de saúde. Capacitação no item 32.2.4.9: antes do início das
//           atividades, de forma continuada e na mudança das condições de exposição,
//           ministrada por PROFISSIONAL DE SAÚDE. Sem carga nem periodicidade na
//           norma: seletor 4/8h, 12 meses = prática da empresa.
//   NR-33 Supervisor de Entrada — Anexo III, Quadro 1 (Portaria 1.690/2022): inicial
//           40h, periódico 8h ANUAL, ≥50% de prática (item 1.2). Sai com o bloco de
//           anuência ligado e uma linha em branco para o tipo de espaço confinado e
//           as atividades, porque o item 33.6.5 exige os dois no certificado.
//   NR-33 — espaços confinados; periódico ANUAL (12 meses).
//   NR-33 com Anuência — mesma formação de 16h do modelo "NR-33", acrescida do
//           bloco de anuência do RT no rodapé da frente (campo "anuencia"), com
//           linhas em branco para Assinatura e Identificação preenchidas à mão.
//           Use quando o contratante exigir o aceite formal do RT dele; caso
//           contrário o "NR-33" simples basta.
//   NR-33 Reciclagem — reciclagem ANUAL, carga mínima de 8h fixada pela própria
//           norma (diferente da NR-10, onde a carga é decisão do RT). cargaOpcoes
//           oferece 8h (mínimo legal) e 16h; NÃO inclua opção abaixo de 8h.
//           A reciclagem vale para as três funções — trabalhador autorizado, vigia
//           e supervisor de entrada. A formação inicial é que difere: 16h para
//           autorizado/vigia (modelo "NR-33") e 40h para supervisor de entrada,
//           que ainda não tem modelo próprio na biblioteca.
//           baseLegal fica vazia pelo mesmo motivo da NR-33 inicial (ver nota
//           abaixo); se o RT quiser citar o item, confirmar o subitem de 33.3.5.
//   NR-6  — EPI/EPC; validade 24 meses (prática da empresa; a NR-6 não fixa prazo).
//   NR-6 Reciclagem — a NR-6 NÃO fixa carga nem periodicidade (só obriga a orientar
//           e treinar sobre uso, guarda e conservação). 24 meses repete o NR-6
//           inicial. Carga é decisão da empresa: seletor 2/4/6h, default 4h; 6h =
//           refazer na carga do inicial. Antecipar na troca de EPI, mudança de
//           procedimento/condição, evento ou retorno de afastamento (NR-01, 1.7).
//   NR-11 Empilhadeira — operador de empilhadeira (sigla própria no nome do PDF
//           para não colidir com o modelo de movimentação). Treinamento específico dado pela empresa
//           (item 11.1.5) + cartão de identificação com nome e foto (11.1.6),
//           válido por 1 ano e revalidado mediante exame de saúde (11.1.6.1).
//           A NR-11 NÃO fixa carga nem periodicidade do treinamento: validade de
//           12 meses acompanha o ciclo do cartão; 16h (8T + 8P) é a prática de
//           mercado e o piso do seletor. Para ponte rolante, talha ou outro
//           equipamento motorizado, ajustar curso/título/conteúdo em "Ajustar
//           modelo" — a prática precisa ser no equipamento que o aluno vai operar.
//           O Anexo I (rochas ornamentais) tem capacitação própria e não é este.
//   NR-11 Movimentação de Materiais — curso GERAL (não-operador), veio do PDF da
//           Vetor. A NR-11 não fixa carga, periodicidade nem conteúdo para ele;
//           8h/24 meses = prática da empresa. baseLegal vazia de propósito (11.1.5
//           é só do operador). Conteúdo = os 21 itens do PDF agrupados em blocos,
//           + itens de 11.1, 11.2, 11.3 e NR-17 (bloco 8) incluídos a pedido. ⚠ A OBS final é obrigatória: NÃO habilita a operar
//           equipamento motorizado (11.1.5/11.1.6) — para isso, "NR-11 Empilhadeira".
//   NR-11 Ponte Rolante — mesmo enquadramento da empilhadeira (item 11.1.5 + cartão
//           anual do 11.1.6), com conteúdo da NR-12 (12.16 e Anexo II). Sem carga
//           fixada: 16h (8T+8P) como piso, validade 12 meses = ciclo do cartão.
//   NR-12 — máquinas e equipamentos; validade 24 meses (prática da empresa).
//   NR-12 Reciclagem — a NR-12 NÃO fixa periodicidade nem carga da reciclagem:
//           exige reciclagem por evento (modificação significativa nas instalações
//           ou na operação de máquinas, troca de métodos/processos/organização do
//           trabalho que implique novos riscos), com carga que garanta a execução
//           segura. Os 24 meses repetem a prática da empresa do modelo "NR-12".
//           cargaOpcoes começa em 4h — a carga do modelo inicial — e NÃO oferece
//           menos, mesmo critério conservador da NR-35. baseLegal fica vazia como
//           na NR-12 inicial; se o RT quiser citar o item, confirmar o subitem de
//           12.16 (numeração da Portaria SEPRT 916/2019).
//   NR-17 — ergonomia, 4h, veio do PDF da Vetor. A NR-17 não fixa carga nem
//           periodicidade para treinamento geral de ergonomia (só os Anexos I e II
//           têm capacitação própria); 24 meses = prática da empresa, baseLegal vazia.
//           curso = "TREINAMENTO DE ERGONOMIA" (o PDF dizia "TREINAMENTO DA NR-17:
//           ERGONOMIA", que repetiria a NR na frase "em conformidade com a NR-17").
//   NR-5  — CIPA (nome atualizado pela Lei 14.457/2022). Carga por grau de risco:
//           GR1 8h, GR2 12h, GR3 16h, GR4 20h (Portaria MTP 4.219/2022) — o seletor
//           de grau de risco vem de cargaOpcoes e preenche a carga (default GR1 = 8h).
//           O seletor tem também "GR1 — 6 horas" para turmas de 6h; atenção: 6h fica
//           ABAIXO do mínimo legal de 8h do GR1 — use só quando houver aproveitamento
//           de treinamento anterior (NR-01, item 1.7.7 / NR-5) que justifique a redução.
//           Os 24 meses NÃO são reciclagem fixa: renova-se a cada posse de mandato
//           (anual + 1 recondução) e aproveita-se treino anterior de até 2 anos.
//   NR-5 Designado — representante nomeado da NR-05 (item 5.4.13): estabelecimento
//           fora do Quadro I e sem SESMT. Mesmo treinamento dos cipeiros (5.7.1 e
//           5.7.2), carga por grau de risco 8/12/16/20h (5.7.4), EaD permitido
//           (5.7.4.3). Contratada usa o GR da contratante (5.8.4). Construção:
//           mínimo 8h (Anexo I, 3.5.1). Sem a opção de 6h do modelo NR-5. 24 meses
//           = aproveitamento de 2 anos (5.7.3); a nomeação é anual (5.4.14).
//   NR-10 — básico Segurança em Eletricidade, 40h; reciclagem BIENAL (24 meses).
//   NR-10 Reciclagem — reciclagem BIENAL do curso básico (item 10.8.8), exigida
//           também fora do prazo: troca de função/empresa, retorno de afastamento
//           acima de 3 meses e mudança significativa nas instalações ou métodos.
//           ⚠ A NR-10 NÃO fixa a carga da reciclagem — quem define é o RT. O
//           mercado pratica 8h (mais comum), 16h ou 24h em turmas com muita
//           mudança de instalação. Default 8h, com cargaOpcoes para o RT escolher.
//           Para refazer as 40h integrais use o modelo "NR-10", não este.
//           Esta é a reciclagem do BÁSICO; quem
//           atua em Sistema Elétrico de Potência precisa também do complementar SEP.
//   NR-20 — inflamáveis e combustíveis (texto consolidado 2025). Capacitação no item
//           20.12 + Anexo I. Curso depende da ATIVIDADE e da CLASSE da instalação
//           (Tabela 1): Iniciação 3h · Básico 4/6/8h (classe I/II/III) · Intermediário
//           12/14/16h · Avançado I 20h (operação, classe II) · Avançado II 32h
//           (operação, classe III) · Específico 14/16h (SST, classes II/III).
//           Atualização 4h (Tabela 2): Básico trienal · Intermediário trienal (cl. I)
//           ou bienal (cl. II/III) · Avançado I bienal · Avançado II anual. Iniciação e
//           Específico não têm atualização periódica (validadeMeses 0). Opção de carga
//           com "meses" ajusta a validade junto (Intermediário cl. I = 36m). A
//           "Atualização Intermediário" sai com 24m (cl. II/III); classe I → 36m em
//           "Ajustar modelo". Avançados e Específico exigem RT profissional habilitado
//           com registro em conselho (20.12.12) — flag rtEngenheiro + rtAviso.
//           Certificado só para quem teve aproveitamento satisfatório (20.12.13).
//   NR-10 SEP — curso complementar do Anexo III, item 2: mín. 40h, pré-requisito o
//           básico de 40h, tópicos (*) dirigidos ao ramo/nível de tensão. Reciclagem
//           bienal + eventos do 10.8.8.2. Base: item 10.7.2 e Anexo III.
//   NR-23 — proteção contra incêndios, 8h; validade 24 meses (prática da empresa;
//           treinamento de brigada segue NBR 14276/Corpo de Bombeiros, não a NR-23).
//   Brigada de Incêndio (Básico 1) — formação de brigadista pela RT CBMRS n.º 15
//           – Parte 01 (RS). A NR-23 só remete à legislação estadual. Nível BÁSICO 1
//           = o MÍNIMO da RT: 5 h/a (1 h/a = 50 min, ≈ 4h10 de relógio). Este modelo
//           cobre só o MÓDULO DE INCÊNDIO — 3 h/a (2T + 1P; módulos 01–10, 13, 26,
//           35). As 2 h/a de 1ºs socorros saem no certificado "Primeiros Socorros";
//           a formação só fica completa com os dois. ⚠ A RT prevê certificado único
//           (Anexo F): confirmar com o RT/CBMRS se aceitam os dois separados.
//           Validade 4 anos (item 5.6.4; avançado é 2). ⚠ O nível exigido vem do
//           Anexo A conforme ocupação/risco — confirmar no PPCI antes de emitir; e
//           o curso só vale com instrutor credenciado no CBMRS (item 5.6.1.1).
//           Texto conferido na minuta de 2023 da RT 15; conferir a versão publicada no DOE.
//   Primeiros Socorros — treinamento avulso, separado da brigada. Base: NR-07,
//           que manda guardar o material de primeiros socorros aos cuidados de
//           pessoa treinada (confirmar o subitem com o RT — 7.5.19.1 na redação
//           de 2020; baseLegal fica vazia até lá). Nenhuma norma fixa carga nem
//           periodicidade: 4h (2T + 2P) é o piso do seletor, 24 meses é prática da
//           empresa. Conteúdo segue os módulos 15–25 do Anexo D da RT CBMRS 15.
//           Também é o módulo de 1ºs socorros da brigada Básico 1 (4h ≥ 2 h/a exigidas).
//   NR-37 — plataformas de petróleo. 3 variantes: Básico (integração/1º embarque,
//           item 37.9.6.3, 8h) · Avançado (item 37.9.6.5, 8h + 1h prática) · Reciclagem (item 37.9.6.6,
//           4h). ⚠ No Avançado e na Reciclagem o RT DEVE ser ENGENHEIRO DE SEGURANÇA
//           (CREA), não Técnico — flag "rtEngenheiro" dispara aviso na UI. validade 24m
//           = ciclo da empresa; a reciclagem legal do avançado é a cada 5 anos.
// (NR-6/11 Movimentação/12/33 vieram dos PDFs da Vetor; baseLegal ficou vazio porque os
//  certificados citam só "em conformidade com a NR-X", sem item específico.)
//
//   Integração SST (+ Reciclagem) — NÃO é uma NR específica: é o treinamento de
//           informação sobre riscos + EPI da NR-01 (itens 1.4.1 e 1.7), com
//           NR-06 item 6.6.1 "d". A baseLegal cita as cinco normas da atividade,
//           mas com precisão diferente de propósito: NR-01 e NR-06 são a base
//           legal do treinamento; NR-20, NR-33 e NR-35 entram como "abordagem",
//           porque o conteúdo as trata em nível informativo — a capacitação
//           normativa de cada uma é separada (ver a OBS no fim do conteúdo).
//           Conteúdo montado a partir do inventário de
//           riscos do PGR do cliente (benzeno/tolueno/xileno, ruído, ergonômicos,
//           psicossocial, queda de mesmo nível, altura, espaço confinado) e do
//           conjunto de normas da atividade dele: NR-01, NR-06, NR-20, NR-33 e
//           NR-35 (SEM NR-18 — não é canteiro de obras; é instalação com
//           inflamáveis/combustíveis, o que também explica os aromáticos).
//           Carga selecionável (4/6/8h inicial; 2/4/6h reciclagem) — a NR-01 não
//           fixa carga nem periodicidade; os 24 meses são prática comercial,
//           igual a NR-6/12/23.
//           ⚠ A OBS final do conteúdo é obrigatória: o certificado NÃO habilita
//           trabalho em altura (NR-35) nem espaço confinado (NR-33), não substitui
//           a capacitação da NR-20 (que é graduada pela classe da instalação) e
//           não cobre o controle específico da exposição ao benzeno.
const TEMPLATES = {
  "NR-17": {
    "nr": "NR-17",
    "curso": "TREINAMENTO DE ERGONOMIA",
    "baseLegal": "",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Introdução à Ergonomia;\n2. Resumo histórico da Ergonomia;\n3. As NR – Normas Regulamentadoras que citam a Ergonomia em seu conteúdo;\n4. Aplicações da Ergonomia;\n5. Estudo dirigido da NR-17;\n6. Levantamento, transporte e descarga individual de materiais;\n7. Mobiliário dos postos de trabalho;\n8. Equipamentos dos postos de trabalho;\n9. Condições ambientais de trabalho;\n10. Organização do trabalho;\n11. Anexo I – Trabalho dos operadores de checkout;\n12. Anexo II – Trabalho em teleatendimento/telemarketing;\n13. Física aplicada: repetitividade, postura estática e rotação do tronco;\n14. Medidas de prevenção;\n15. Organização do trabalho e aspectos psicossociais do trabalho;\n16. Agravos à saúde mais encontrados;\n17. Alturas recomendadas para o trabalho manual sentado ou em pé, posturas corretas e adequação de equipamentos."
  },
  "NR-18": {
    "nr": "NR-18",
    "curso": "CURSO BÁSICO DE SEGURANÇA DO TRABALHO – ADMISSIONAL",
    "baseLegal": "item 18.14 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. As condições e meio ambiente de trabalho;\n2. Os riscos inerentes às atividades desenvolvidas;\n3. Os equipamentos e proteção coletiva existentes no canteiro de obras;\n4. O uso adequado dos equipamentos de proteção individual;\n5. O PGR do canteiro de obras."
  },  "NR-18 Reciclagem": {
    "nr": "NR-18",
    "titulo": "CERTIFICADO DE RECICLAGEM — NR-18",
    "sigla": "NR-18 Reciclagem",
    "curso": "CURSO BÁSICO DE SEGURANÇA DO TRABALHO – TREINAMENTO PERIÓDICO",
    "baseLegal": "item 18.14 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido rendimento satisfatório na avaliação",
    "conteudo": "1. ATUALIZAÇÃO DO PERÍODO: Alterações na NR-18 e nas normas aplicáveis desde o último treinamento; Etapa atual da obra e mudanças no canteiro; Acidentes e quase-acidentes ocorridos e lições aprendidas.\n\n2. CONDIÇÕES E MEIO AMBIENTE DE TRABALHO: Organização do canteiro; Áreas de vivência; Circulação de pessoas, veículos e materiais; Sinalização de segurança e vestimenta de alta visibilidade; Ordem e limpeza.\n\n3. RISCOS INERENTES ÀS ATIVIDADES DESENVOLVIDAS: Queda de altura e de materiais; Choque elétrico; Soterramento em escavações; Máquinas, equipamentos e ferramentas; Movimentação de cargas; Riscos físicos, químicos e ergonômicos da função.\n\n4. EQUIPAMENTOS E PROTEÇÃO COLETIVA DO CANTEIRO: Guarda-corpo, rodapé e fechamento de aberturas; Plataformas de proteção e redes; Linhas de vida e pontos de ancoragem; Andaimes e escadas; Cuidados para não remover ou inutilizar proteções coletivas.\n\n5. USO ADEQUADO DOS EQUIPAMENTOS DE PROTEÇÃO INDIVIDUAL: EPI da função; Uso, guarda, conservação e higienização; Inspeção antes do uso e substituição; Certificado de Aprovação (CA).\n\n6. PGR DO CANTEIRO DE OBRAS: Inventário de riscos e plano de ação da obra; Medidas de prevenção previstas para cada etapa; Responsabilidades do trabalhador; Procedimentos em situação de emergência; Direito de recusa diante de risco grave e iminente.\n\n7. AVALIAÇÃO: Verificação do conhecimento adquirido.\n\nOBS: Treinamento periódico do curso básico em segurança do trabalho, conforme a NR-18, item 18.14 e Anexo I, Quadro 1: carga horária de 4 horas a cada 2 anos, ministrado de forma presencial (item 18.14.3) e com avaliação do conhecimento adquirido (item 18.14.5). Pressupõe o treinamento inicial e não o substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },  "NR-18 Operador de PEMT": {
    "nr": "NR-18",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — OPERADOR DE PEMT",
    "sigla": "NR-18 Operador de PEMT",
    "curso": "CURSO DE OPERADOR DE PLATAFORMA ELEVATÓRIA MÓVEL DE TRABALHO (PEMT)",
    "baseLegal": "item 18.14 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido rendimento satisfatório nas avaliações teórica e prática",
    "conteudo": "1. PEMT – DEFINIÇÕES E TIPOS: Plataformas tipo tesoura, articulada e telescópica; Autopropelidas e rebocáveis; Componentes – cesto/plataforma, lança ou tesoura, estabilizadores, eixos expansíveis, controles de operação e de emergência.\n\n2. LEGISLAÇÃO E RESPONSABILIDADES: NR-18 e normas técnicas aplicáveis; Manual do fabricante – aplicação, operação, manutenção e inspeções periódicas; Responsabilidades do operador e do empregador.\n\n3. INSPEÇÃO DIÁRIA E TESTE FUNCIONAL: Inspeção do local de trabalho; Controles de operação e de emergência; Dispositivos de segurança; Proteção contra quedas; Sistemas de ar, hidráulico e de combustível; Painéis, cabos e chicotes elétricos; Pneus e rodas; Placas e sinais de aviso; Estabilizadores, eixos e estrutura.\n\n4. OPERAÇÃO SEGURA: Capacidade de carga e limites do fabricante – vento, inclinação e proximidade de redes elétricas; Visão clara do caminho; Distância de obstáculos, depressões, rampas e obstáculos aéreos; Velocidade de deslocamento; Uso obrigatório de SPIQ conectado ao ponto de ancoragem definido pelo fabricante.\n\n5. VEDAÇÕES: Uso de pranchas, escadas ou outros dispositivos para ganhar altura; Uso como guindaste; Trabalho sob condições climáticas de risco; Operação sobre caminhões, andaimes ou veículos não previstos pelo fabricante; Transporte de trabalhadores e materiais alheios ao serviço.\n\n6. EMERGÊNCIAS: Descida de emergência; Resgate do trabalhador na plataforma; Prensamento contra estruturas; Comunicação com a equipe de solo.\n\n7. PRÁTICA: Inspeção pré-uso; Teste funcional; Operação e posicionamento no equipamento em que o operador será autorizado; Descida de emergência.\n\nOBS: Capacitação de operador de PEMT conforme a NR-18, item 18.14 e Anexo I, Quadro 1 – treinamento inicial de 4 horas e periódico de 4 horas a cada 2 anos, com conteúdo conforme norma técnica nacional vigente. A capacitação deve ser compatível com o equipamento a ser utilizado; a prática foi realizada no modelo de PEMT indicado pelo empregador. A NR-18 se aplica à indústria da construção; em outros setores, observar a NR-12. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },


  "NR-26": {
    "nr": "NR-26",
    "titulo": "CERTIFICADO DE TREINAMENTO — NR-26",
    "sigla": "NR-26",
    "curso": "CURSO DE SINALIZAÇÃO DE SEGURANÇA E IDENTIFICAÇÃO DE PRODUTOS QUÍMICOS (GHS)",
    "baseLegal": "item 26.5.2",
    "carga": "04 horas",
    "cargaLabel": "Carga horária do treinamento",
    "cargaOpcoes": [
      {
        "h": 2,
        "label": "02 horas"
      },
      {
        "h": 4,
        "label": "04 horas — padrão"
      },
      {
        "h": 8,
        "label": "08 horas — muitos produtos químicos no local"
      }
    ],
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. NR-26 – OBJETIVO E CAMPO DE APLICAÇÃO: Sinalização e identificação de segurança nos locais de trabalho; Responsabilidades da organização e dos trabalhadores.\n\n2. SINALIZAÇÃO POR COR: Uso de cores para indicar e advertir sobre perigos e riscos; Identificação de equipamentos de segurança, delimitação de áreas e identificação de tubulações de líquidos e gases conforme as normas técnicas oficiais; A cor não dispensa outras formas de prevenção de acidentes.\n\n3. CLASSIFICAÇÃO DE PRODUTOS QUÍMICOS – GHS: O Sistema Globalmente Harmonizado de Classificação e Rotulagem de Produtos Químicos (ONU); Classes e categorias de perigo físico, à saúde e ao meio ambiente.\n\n4. ROTULAGEM PREVENTIVA: Identificação e composição do produto; Pictogramas de perigo; Palavra de advertência; Frases de perigo; Frases de precaução; Informações suplementares; Rotulagem simplificada de produto não classificado como perigoso.\n\n5. FICHA COM DADOS DE SEGURANÇA (FDS): Estrutura e leitura das seções da FDS; Identificação dos perigos; Composição de misturas e limites de exposição ocupacional; Onde a FDS fica disponível no local de trabalho.\n\n6. PRODUTOS QUÍMICOS DO LOCAL DE TRABALHO: Perigos e riscos dos produtos utilizados; Medidas preventivas para o uso seguro – manuseio, armazenamento, incompatibilidades e EPI; Procedimentos para atuação em situações de emergência – derramamento, vazamento, incêndio, exposição e primeiros socorros.\n\n7. PRÁTICA: Leitura e interpretação de rótulos e FDS dos produtos químicos utilizados no local de trabalho; Identificação da sinalização de segurança do estabelecimento.\n\nOBS: Treinamento conforme a NR-26, item 26.5.2, para compreender a rotulagem preventiva e a ficha com dados de segurança do produto químico e sobre os perigos, os riscos, as medidas preventivas para o uso seguro e os procedimentos para atuação em situações de emergência com o produto químico. A NR-26 não fixa carga horária nem periodicidade; a validade de 24 meses é a periodicidade adotada pela empresa. Recomenda-se novo treinamento na introdução de produto químico novo no local de trabalho. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-34": {
    "nr": "NR-34",
    "curso": "CURSO DE CONDIÇÕES E MEIO AMBIENTE DE TRABALHO NA INDÚSTRIA DA CONSTRUÇÃO E REPARAÇÃO NAVAL - TRABALHO A QUENTE",
    "baseLegal": "item 34.5",
    "carga": "08 horas",
    "validadeMeses": 12,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "• Introdução;\n• Os riscos inerentes à atividade;\n• As condições e meio ambiente de trabalho;\n• Os Equipamentos de Proteção Coletiva (EPC) existentes no estabelecimento;\n• O uso adequado dos Equipamentos de Proteção Individual (EPI)."
  },
  "NR-35": {
    "nr": "NR-35",
    "curso": "CURSO DE TRABALHO EM ALTURA",
    "baseLegal": "item 35.3",
    "carga": "08 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido rendimento satisfatório",
    "conteudo": "Noções de 1º Socorros e Resgate (Módulo 03): Conceitos de Emergência/Priorização de atendimento; Suporte básico à vida; Avaliação da Vítima; Ataque Cardíaco; Lesões; Queimaduras; Quedas; Técnica de Transporte; Tríplice manobra; Resgate.\n\nEquipamentos de Proteção (Módulo 08A): Tipos de equipamentos de segurança - EPI/EPC; Funcionamento dos Equipamentos de proteção coletivo e individual para proteção da Cabeça, Olhos, Face, Membros inferiores e superiores; Proteção coletiva e individual contra queda com diferença de nível; Inspeções diárias dos equipamentos e itens de segurança; Exigências e obrigatoriedade quanto ao uso, guarda, conservação e higienização dos EPI's e/ou EPC's; Obrigações do Empregador; Obrigações do empregado; Informações sobre as condições e meio ambiente de trabalho (NR-18, item 18.14); Uso adequado de EPI (NR-18, item 18.14); Informações sobre EPC (NR-18, item 18.14).\n\nTrabalho em Altura (Módulo 10A): Objetivo; Campo de Aplicação; Normas e Regulamentos aplicáveis ao trabalho em altura; Riscos potenciais inerentes ao trabalho em altura e medidas de prevenção e controle; Utilização de cordas; Sistemas, Equipamentos e Procedimentos de Proteção Coletiva; Equipamento de Proteção Individual para Trabalho em Altura; Acidentes Típicos em Trabalhos em Altura.\n\nTrabalho em Altura (Módulo 10B): Trabalho em Poste tipo Padrão, Poste de Madeira e Poste de Concreto; Trabalho em altura durante acesso em caixa subterrânea; Trabalho em Altura quando encontrado obstáculo (árvores, animais, insetos, etc.); Trabalho em Marquises; EPI para Trabalho em Altura: Seleção, Inspeção, Conservação e Limitação de Uso; LVM – Linha de Vida móvel: Objetivo, Campo de Aplicação, Componentes do kit, Orientação para Instalação, Guarda e Conservação; Obrigatoriedade, Montagem e Utilização da garra para cordoalha de aço (garra meio de vão); Resgate.\n\nAnálise de Risco e Permissão de Trabalho (Módulo 11B): Técnicas de Análise de Risco; Análise Preliminar de Risco (APR); Formalização da APR; Condições adversas e impeditivas; Riscos Adicionais; Riscos inerentes ao trabalho em altura; Riscos inerentes ao Espaço Confinado; Risco inerente ao trabalho em proximidade de redes elétricas; Riscos inerentes ao trabalho a quente; Colocação e remoção de postes; Permissão de Trabalho (PT); Risco inerente à sua função (NR-18, item 18.14); Travessia de via – Análise e meios de neutralizar o risco."
  },
  "NR-35 Reciclagem": {
    "nr": "NR-35",
    "titulo": "CERTIFICADO DE RECICLAGEM — NR-35",
    "sigla": "NR-35 Reciclagem",
    "curso": "CURSO DE RECICLAGEM EM TRABALHO EM ALTURA",
    "baseLegal": "item 35.3.3",
    "carga": "08 horas",
    "cargaLabel": "Carga horária da reciclagem",
    "cargaOpcoes": [
      { "h": 8, "label": "08 horas — reciclagem padrão" },
      { "h": 16, "label": "16 horas" }
    ],
    "validadeMeses": 24,
    "fecho": "tendo obtido rendimento satisfatório",
    "conteudo": "1. ATUALIZAÇÃO DO PERÍODO: Alterações na NR-35 e nas normas técnicas aplicáveis desde o último treinamento; Mudanças nos procedimentos, nas condições e nas operações de trabalho; Novos pontos de ancoragem, equipamentos e sistemas implantados; Eventos ocorridos que motivaram revisão de procedimento.\n\n2. NORMAS E REGULAMENTOS APLICÁVEIS AO TRABALHO EM ALTURA – REVISÃO: NR-35 e sua abrangência; Responsabilidades do empregador e do trabalhador; Trabalhador autorizado – capacitação somada à aptidão em avaliação de saúde; Direito de recusa diante de condição impeditiva.\n\n3. ANÁLISE DE RISCO E CONDIÇÕES IMPEDITIVAS: Elaboração e revisão da Análise de Risco da tarefa; Condições impeditivas – vento, chuva, descarga atmosférica, iluminação insuficiente, condição de saúde do trabalhador; Riscos adicionais na tarefa; Permissão de Trabalho – emissão, validade e encerramento.\n\n4. RISCOS POTENCIAIS E MEDIDAS DE PREVENÇÃO E CONTROLE: Queda com diferença de nível; Queda de materiais e ferramentas; Fator de queda, zona livre de queda e efeito pêndulo; Trauma por suspensão inerte e tempo máximo tolerável; Isolamento e sinalização da área abaixo.\n\n5. SISTEMAS, EQUIPAMENTOS E PROCEDIMENTOS DE PROTEÇÃO COLETIVA: Guarda-corpo, rodapé e fechamento de aberturas; Plataformas e andaimes; Redes de segurança; Prioridade da proteção coletiva sobre a individual; Escadas, rampas e passarelas.\n\n6. EPI PARA TRABALHO EM ALTURA – SELEÇÃO, INSPEÇÃO, CONSERVAÇÃO E LIMITAÇÃO DE USO: Cinturão tipo paraquedista; Talabarte com absorvedor de energia; Trava-quedas retrátil e de linha; Conectores e mosquetões; Linha de vida horizontal e vertical, fixa e móvel; Pontos de ancoragem – identificação, resistência e verificação; Inspeção antes de cada uso e critérios de descarte; Registro das inspeções.\n\n7. ACIDENTES TÍPICOS EM TRABALHOS EM ALTURA: Análise de casos reais; Discussão dos acidentes e quase-acidentes ocorridos no período e lições aprendidas.\n\n8. CONDUTAS EM SITUAÇÕES DE EMERGÊNCIA: Plano de emergência para trabalho em altura; Noções de técnicas de resgate; Resgate do trabalhador suspenso e a urgência do atendimento; Primeiros socorros – avaliação da vítima, ressuscitação cardiopulmonar e imobilização; Acionamento do socorro.\n\n9. PRÁTICA: Inspeção e vestimenta do cinturão paraquedista; Conexão e movimentação com talabarte duplo; Verificação de ponto de ancoragem; Simulado de resgate.\n\nOBS: Treinamento periódico bienal, conforme a NR-35, item 35.3.3, exigido também na mudança de procedimentos, condições ou operações de trabalho, em evento que indique a necessidade de novo treinamento, no retorno de afastamento superior a noventa dias e na mudança de empresa. Pressupõe treinamento inicial válido e não o substitui. A condição de trabalhador autorizado depende também de aptidão em avaliação de saúde — este certificado atesta apenas a capacitação. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-6": {
    "nr": "NR-6",
    "curso": "CURSO DE FORMAÇÃO DE EQUIPAMENTO DE PROTEÇÃO INDIVIDUAL (EPI) E EQUIPAMENTO DE PROTEÇÃO COLETIVA (EPC)",
    "baseLegal": "",
    "carga": "06 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Definições da Norma Regulamentadora;\n2. Tipos de E.P.I. e E.P.C. conforme atividade exercida;\n3. Uso adequado;\n4. Substituição e Devolução;\n5. Higienização de EPI's;\n6. Equipamento de uso Permanente (Pessoal);\n7. Equipamentos Reserva;\n8. Capacete de segurança, bota de segurança, óculos de segurança, protetor auricular, luvas;\n9. EPI Específico;\n10. EPIs exclusivos para funções ou atividades específicas: cinto de segurança, vestimenta para arco voltaico;\n11. Vestimenta química, máscara autônoma, luva de malha de aço, protetor facial, vestimenta de aproximação ao fogo;\n12. Circunstâncias para uso do E.P.I. e E.P.C;\n13. Responsabilidade do empregador, do empregado, do fabricante e do importador;\n14. Certificado de aprovação."
  },  "NR-6 Reciclagem": {
    "nr": "NR-6",
    "titulo": "CERTIFICADO DE RECICLAGEM — NR-6",
    "sigla": "NR-6 Reciclagem",
    "curso": "CURSO DE RECICLAGEM EM EQUIPAMENTO DE PROTEÇÃO INDIVIDUAL (EPI) E EQUIPAMENTO DE PROTEÇÃO COLETIVA (EPC)",
    "baseLegal": "",
    "carga": "04 horas",
    "cargaLabel": "Carga horária da reciclagem",
    "cargaOpcoes": [
      {
        "h": 2,
        "label": "02 horas"
      },
      {
        "h": 4,
        "label": "04 horas — reciclagem padrão"
      },
      {
        "h": 6,
        "label": "06 horas — mesma carga do curso inicial"
      }
    ],
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. ATUALIZAÇÃO DO PERÍODO: Alterações na NR-6 desde o último treinamento; EPI novos, substituídos ou com troca de modelo/fornecedor; Mudanças nos riscos, nos procedimentos e nas operações de trabalho; Ocorrências do período relacionadas ao uso de EPI.\n\n2. NR-6 – REVISÃO: Definição de EPI e de EPC; Hierarquia das medidas de prevenção – proteção coletiva e medidas administrativas antes do EPI; Certificado de Aprovação (CA) – como consultar número e validade.\n\n3. RESPONSABILIDADES: Obrigações do empregador – fornecer gratuitamente, exigir o uso, orientar e treinar, substituir quando danificado ou extraviado, registrar o fornecimento; Obrigações do empregado – usar para a finalidade a que se destina, guardar e conservar, comunicar alteração que o torne impróprio, cumprir as determinações sobre o uso.\n\n4. EPI DA ATIVIDADE: Seleção conforme os riscos da função; Proteção da cabeça, olhos e face, auditiva, respiratória, tronco, membros superiores e inferiores e contra quedas; EPI de uso específico da função.\n\n5. USO, GUARDA, CONSERVAÇÃO E HIGIENIZAÇÃO: Ajuste e colocação correta; Inspeção antes do uso; Limitações de uso e vida útil; Higienização e guarda; Critérios de substituição e devolução.\n\n6. PROTEÇÃO COLETIVA: Tipos de EPC presentes no local de trabalho; Cuidados para não remover ou inutilizar proteções coletivas.\n\n7. PRÁTICA: Colocação, ajuste e retirada dos EPI da função; Inspeção visual e identificação de EPI impróprio para uso; Verificação do CA.\n\nOBS: Treinamento periódico de reciclagem sobre uso adequado, guarda e conservação de EPI, conforme a NR-6. A NR-6 não fixa carga horária nem periodicidade; a validade de 24 meses é a periodicidade adotada pela empresa. Deve ser antecipado quando houver mudança de procedimentos, condições ou operações de trabalho, troca do EPI fornecido, evento que indique necessidade de novo treinamento ou retorno de afastamento prolongado. Pressupõe treinamento inicial e não o substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "NR-11 Empilhadeira": {
    "nr": "NR-11",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — OPERADOR DE EMPILHADEIRA",
    "sigla": "NR-11 Empilhadeira",
    "curso": "CURSO DE OPERADOR DE EMPILHADEIRA",
    "baseLegal": "item 11.1.5",
    "carga": "16 horas",
    "cargaLabel": "Carga horária do treinamento",
    "cargaOpcoes": [
      { "h": 16, "label": "16 horas — 8h teoria + 8h prática" },
      { "h": 24, "label": "24 horas" }
    ],
    "validadeMeses": 12,
    "fecho": "tendo obtido rendimento satisfatório nas avaliações teórica e prática",
    "conteudo": "1. LEGISLAÇÃO E RESPONSABILIDADES: NR-11 – transporte, movimentação, armazenagem e manuseio de materiais; Treinamento específico e habilitação do operador (item 11.1.5); Cartão de identificação com nome e fotografia (item 11.1.6) e sua revalidação anual mediante exame de saúde (item 11.1.6.1); Responsabilidades do empregador e do operador; Direito de recusa diante de condição insegura.\n\n2. A EMPILHADEIRA: Tipos – elétrica, a combustão (GLP, diesel), patolada, retrátil e trilateral; Componentes – chassi, torre, garfos, contrapeso, protetor do operador, cinto de segurança; Sistemas hidráulico, de tração, de direção e de freios; Painel, comandos e dispositivos de segurança; Sinalização sonora e luminosa de ré.\n\n3. CAPACIDADE E ESTABILIDADE: Placa de capacidade nominal; Centro de carga e triângulo de estabilidade; Efeito da altura de elevação, da inclinação da torre e dos implementos na capacidade; Causas de tombamento lateral e frontal; Conduta em caso de tombamento – permanecer na cabine, segurar firme e inclinar-se para o lado oposto.\n\n4. INSPEÇÃO E MANUTENÇÃO DO OPERADOR: Check-list diário antes do uso – garfos, correntes, mastro, pneus, freios, direção, buzina, luzes, vazamentos, cinto; Bloqueio e comunicação de equipamento com defeito; Abastecimento e troca de cilindro de GLP; Recarga de bateria – área ventilada, EPI e riscos do eletrólito e do hidrogênio.\n\n5. OPERAÇÃO SEGURA: Embarque e desembarque com três pontos de apoio; Uso obrigatório do cinto de segurança; Velocidade compatível com o local e a carga; Trânsito com garfos baixos e torre inclinada para trás; Trânsito em rampas – carregado com a carga voltada para o topo; Visibilidade – trafegar de ré quando a carga obstruir a visão; Cruzamentos, portas e áreas de pedestres; Proibição de transportar pessoas e de elevar pessoas nos garfos sem plataforma própria; Estacionamento – garfos no chão, freio acionado, chave retirada.\n\n6. MOVIMENTAÇÃO E ARMAZENAGEM DE MATERIAIS: Paletes e cargas – inspeção, amarração e centralização; Empilhamento e desempilhamento em porta-paletes e blocados; Altura e afastamento das pilhas, corredores e distância de paredes e estruturas; Carga e descarga de caminhões e uso de docas e niveladoras; Materiais perigosos e frágeis.\n\n7. RISCOS E MEDIDAS DE CONTROLE: Atropelamento, colisão, tombamento, queda de carga e prensamento; Monóxido de carbono em ambientes fechados; Ruído e vibração; Ergonomia na operação; EPI do operador; Sinalização e demarcação de áreas de circulação.\n\n8. EMERGÊNCIAS: Procedimento em caso de acidente; Princípio de incêndio e uso de extintor; Vazamento de GLP, de combustível e de eletrólito; Noções de primeiros socorros.\n\n9. PRÁTICA: Inspeção pré-uso com check-list; Manobras em circuito com cones; Elevação, transporte e empilhamento de paletes em diferentes alturas; Operação em rampa; Estacionamento correto; Avaliação prática individual no equipamento.\n\nOBS: Capacitação conforme a NR-11, item 11.1.5. O operador só está habilitado a operar após receber o cartão de identificação com nome e fotografia, em lugar visível, previsto no item 11.1.6, com validade de um ano e revalidação condicionada a exame de saúde completo (item 11.1.6.1). A habilitação vale para o empregador que ministrou o treinamento e para o tipo de equipamento em que o operador foi avaliado na prática. Não substitui a CNH quando o equipamento transitar em via pública. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },  "NR-11 Ponte Rolante": {
    "nr": "NR-11",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — OPERADOR DE PONTE ROLANTE",
    "sigla": "NR-11 Ponte Rolante",
    "curso": "CURSO DE OPERADOR DE PONTE ROLANTE E TALHA",
    "baseLegal": "item 11.1.5",
    "carga": "16 horas",
    "cargaLabel": "Carga horária do treinamento",
    "cargaOpcoes": [
      {
        "h": 16,
        "label": "16 horas — 8h teoria + 8h prática"
      },
      {
        "h": 24,
        "label": "24 horas"
      }
    ],
    "validadeMeses": 12,
    "fecho": "tendo obtido rendimento satisfatório nas avaliações teórica e prática",
    "conteudo": "1. LEGISLAÇÃO E RESPONSABILIDADES: NR-11 – treinamento específico do operador (item 11.1.5) e cartão de identificação com nome e fotografia (item 11.1.6), revalidado anualmente mediante exame de saúde (item 11.1.6.1); NR-12 – capacitação para operação de máquinas e equipamentos; Responsabilidades do empregador e do operador; Direito de recusa.\n\n2. O EQUIPAMENTO: Tipos – ponte rolante, pórtico, semipórtico e talha; Componentes – vigas, carro, trole, gancho, cabos de aço, tambor, freios, fins de curso e limitador de carga; Comandos – botoeira pendente, controle remoto e cabine; Parada de emergência.\n\n3. RISCOS E PROTEÇÕES: Descrição e identificação dos riscos associados ao equipamento e às proteções específicas contra cada um deles; Funcionamento das proteções, como e por que devem ser usadas; Como, em que circunstâncias e por quem uma proteção pode ser removida; O que fazer se uma proteção for danificada ou perder sua função.\n\n4. INSPEÇÃO E MANUTENÇÃO DO OPERADOR: Check-list antes do uso – gancho e trava, cabos, correntes, freios, fins de curso, botoeira e sinalização sonora; Critérios de descarte de cabos e acessórios; Bloqueio e etiquetagem em inspeção, limpeza e manutenção; Comunicação de defeitos.\n\n5. ACESSÓRIOS E AMARRAÇÃO: Cintas, lingas, correntes, manilhas e olhais; Capacidade de carga e fator de ângulo; Centro de gravidade da carga; Métodos de amarração.\n\n6. OPERAÇÃO SEGURA: Capacidade nominal e placa do equipamento; Içamento, translação e descida; Proibição de transitar com carga sobre pessoas; Isolamento e sinalização da área; Sinais manuais padronizados e comunicação com sinaleiro; Movimentos bruscos e balanço da carga.\n\n7. EMERGÊNCIAS: Falta de energia com carga suspensa; Falha de freio ou de comando; Procedimentos em situação de emergência; Noções de primeiros socorros.\n\n8. PRÁTICA: Inspeção pré-uso; Amarração de cargas; Içamento, translação e posicionamento de cargas em circuito; Avaliação prática individual no equipamento.\n\nOBS: Treinamento específico conforme a NR-11, item 11.1.5, com conteúdo da NR-12 (item 12.16 e Anexo II) aplicado à ponte rolante. A NR-11 não fixa carga nem periodicidade do treinamento; a validade de 12 meses acompanha o cartão de identificação do operador (item 11.1.6.1). O operador só está habilitado após receber o cartão com nome e fotografia (item 11.1.6). A habilitação vale para o empregador que ministrou o treinamento e para o tipo de equipamento em que o operador foi avaliado na prática. Reciclagem também quando houver modificação significativa nas instalações, na operação ou nos métodos de trabalho (NR-12, item 12.16.8). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "NR-11 Movimentação de Materiais": {
    "nr": "NR-11",
    "titulo": "CERTIFICADO DE TREINAMENTO — MOVIMENTAÇÃO DE MATERIAIS",
    "sigla": "NR-11 Movimentação de Materiais",
    "curso": "CURSO DE SEGURANÇA NO TRANSPORTE, MOVIMENTAÇÃO, ARMAZENAGEM E MANUSEIO DE MATERIAIS",
    "baseLegal": "",
    "carga": "08 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. FINALIDADE, LEGISLAÇÃO E NORMAS: Finalidade do treinamento; Legislação e NR-11 – transporte, movimentação, armazenagem e manuseio de materiais; Normas de segurança.\n\n2. CONCEITOS DE MOVIMENTAÇÃO DE CARGAS: Conceitos gerais de movimentação de carga; Tipos de movimentação.\n\n3. EQUIPAMENTOS E VEÍCULOS: Tipos de equipamento; Tipos de veículos utilizados.\n\n4. RISCOS E MEDIDAS DE CONTROLE: Riscos por equipamento; Riscos associados e seus controles; Tipos de controle por risco; Medidas de controle; Equipamentos motorizados em ambiente fechado – sinal sonoro e risco de monóxido de carbono.\n\n5. EQUIPAMENTOS DE SEGURANÇA: Conceitos e práticas sobre equipamentos de segurança; Tipos de equipamento de segurança – EPI e EPC; Funcionamento dos equipamentos de segurança.\n\n6. INSPEÇÃO E PRÉ-OPERAÇÃO: Inspeção dos equipamentos e itens de segurança; Checklist de pré-operação; Tipos de acessório e suas inspeções; Carga máxima de trabalho indicada em local visível; Inspeção de cabos de aço, cordas, correntes, roldanas e ganchos.\n\n7. CONDUÇÃO E CIRCULAÇÃO: Regras de condução, circulação e sinalização da unidade.\n\n8. MOVIMENTAÇÃO MANUAL E ARMAZENAGEM: Transporte manual de sacos – distância máxima, vãos com prancha e uso de meios mecânicos (NR-11, item 11.2); Levantamento, transporte e descarga manual de cargas – postura, limites e organização do trabalho (NR-17); Armazenagem de materiais – capacidade de carga do piso, afastamento das estruturas laterais, desobstrução de portas, saídas de emergência e equipamentos de combate a incêndio (NR-11, item 11.3).\n\n9. METODOLOGIA: Teoria e prática – exposição teórica e atividades práticas dos temas acima.\n\nOBS: Treinamento de caráter informativo sobre segurança no transporte, movimentação, armazenagem e manuseio de materiais, em conformidade com a NR-11. NÃO habilita o aluno a operar empilhadeira, ponte rolante, talha motorizada, guindaste ou qualquer equipamento de transporte com força motriz própria: essa habilitação exige treinamento específico (NR-11, item 11.1.5) e cartão de identificação com nome e fotografia, revalidado anualmente mediante exame de saúde (itens 11.1.6 e 11.1.6.1). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-12": {
    "nr": "NR-12",
    "curso": "CURSO DE SEGURANÇA NO TRABALHO EM MÁQUINAS E EQUIPAMENTOS",
    "baseLegal": "",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Introdução à NR-12;\n2. Instalações e dispositivos elétricos;\n3. Dispositivos de partida, acionamento e parada e parada de emergência;\n4. Sistemas de segurança;\n5. Descrição e identificação dos riscos associados com cada máquina e equipamento e as proteções específicas contra cada um deles;\n6. Funcionamento das proteções; como e porque devem ser usadas;\n7. Como, e em que circunstâncias e por quem uma proteção pode ser removida;\n8. O que fazer se uma proteção foi danificada ou se perdeu sua função;\n9. Princípios de segurança na utilização da máquina ou equipamento;\n10. Segurança para riscos mecânicos, elétricos e outros relevantes;\n11. Método de trabalho seguro;\n12. Permissão de trabalho;\n13. Sistema de bloqueio de funcionamento da máquina e equipamento durante operações de inspeção, limpeza, lubrificação e manutenção;\n14. Noções sobre legislação de trânsito e de legislação de segurança e saúde no trabalho;\n15. Medidas de controle dos riscos; EPC e EPI;\n16. Sinalização de segurança;\n17. Procedimentos em situação de emergência;\n18. Noções básicas de Primeiros Socorros;\n19. O colaborador foi treinado e capacitado para a utilização de ferramentas tais como: furadeiras, parafusadeira elétrica (a bateria) e esmerilhadeira."
  },  "NR-13": {
    "nr": "NR-13",
    "titulo": "CERTIFICADO DE TREINAMENTO DE SEGURANÇA NA OPERAÇÃO DE CALDEIRAS",
    "sigla": "NR-13 Caldeiras",
    "curso": "CURSO DE TREINAMENTO DE SEGURANÇA NA OPERAÇÃO DE CALDEIRAS",
    "baseLegal": "Anexo I, item 1",
    "carga": "40 horas",
    "validadeMeses": 0,
    "fecho": "tendo obtido rendimento satisfatório na avaliação de aprendizagem",
    "rtEngenheiro": true,
    "rtAviso": "⚠ <b>NR-13 (operação de caldeiras):</b> o treinamento deve ser <b>supervisionado tecnicamente por Profissional Legalmente Habilitado (PLH)</b> — engenheiro com atribuição no <b>CREA</b> para caldeiras —, exigência do Anexo I, item 1.3 \"a\". Ajuste o RT para este modelo antes de emitir.",
    "conteudo": "1. NOÇÕES DE FÍSICA APLICADA: Pressão – atmosférica, manométrica e absoluta; Pressão interna em caldeiras; Unidades de pressão; Transferência de calor – calor e temperatura, modos de transferência, calor específico e calor sensível, transferência de calor a temperatura constante; Termodinâmica – vapor saturado e vapor superaquecido; Mecânica dos fluidos – conceitos fundamentais, pressão em escoamento, escoamento de gases.\n\n2. NOÇÕES DE QUÍMICA APLICADA: Densidade; Solubilidade; Difusão de gases e vapores; Ácidos e bases (álcalis) – definição de pH; Fundamentos básicos sobre corrosão.\n\n3. CONSIDERAÇÕES GERAIS SOBRE CALDEIRAS: Tipos de caldeiras e suas utilizações; Caldeiras flamotubulares e aquatubulares; Caldeiras elétricas; Caldeiras a combustíveis sólidos, líquidos e a gás; Acessórios de caldeiras; Instrumentos e dispositivos de controle – dispositivo de alimentação, visor de nível, sistema de controle de nível, indicadores de pressão, dispositivos de segurança e auxiliares; Válvulas e tubulações; Tiragem de fumaça; Sistema instrumentado de segurança.\n\n4. OPERAÇÃO DE CALDEIRAS: Partida e parada; Regulagem e controle de temperatura, pressão, fornecimento de energia, nível de água, poluentes e combustão; Falhas de operação, causas e providências; Roteiro de vistoria diária; Operação de um sistema de várias caldeiras; Procedimentos para situações de emergência.\n\n5. TRATAMENTO DE ÁGUA DE CALDEIRAS: Impurezas da água e suas consequências; Tratamento de água de alimentação; Controle de água de caldeira.\n\n6. PREVENÇÃO CONTRA EXPLOSÕES E OUTROS RISCOS: Riscos gerais de acidentes e riscos à saúde; Riscos de explosão; Estudos de caso.\n\n7. LEGISLAÇÃO E NORMALIZAÇÃO: Norma Regulamentadora n.º 13 (NR-13); Categorias de caldeiras; Tópicos de inspeção e manutenção de equipamentos e registros.\n\n8. AVALIAÇÃO DE APRENDIZAGEM.\n\nOBS: Treinamento de segurança na operação de caldeiras conforme a NR-13, Anexo I, item 1 – currículo mínimo do item 1.9 e carga horária mínima de 40 horas, sob supervisão técnica de Profissional Legalmente Habilitado (PLH), com pré-requisito de conclusão do ensino médio. Este certificado, sozinho, não qualifica o operador: é obrigatória a prática profissional supervisionada na própria caldeira que irá operar, documentada e realizada após a conclusão deste conteúdo, com duração mínima de 80 horas para caldeiras de categoria A ou 60 horas para categoria B (item 1.5). A NR-13 não fixa validade para este treinamento; os conhecimentos devem ser atualizados quando houver modificação na caldeira, acidente ou incidente de alto potencial envolvendo sua operação, ou recorrência de incidentes (item 1.7). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "NR-12 Reciclagem": {
    "nr": "NR-12",
    "titulo": "CERTIFICADO DE RECICLAGEM — NR-12",
    "sigla": "NR-12 Reciclagem",
    "curso": "CURSO DE RECICLAGEM EM SEGURANÇA NO TRABALHO EM MÁQUINAS E EQUIPAMENTOS",
    "baseLegal": "",
    "carga": "04 horas",
    "cargaLabel": "Carga horária da reciclagem",
    "cargaOpcoes": [
      { "h": 4, "label": "04 horas — reciclagem padrão" },
      { "h": 8, "label": "08 horas" }
    ],
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. ATUALIZAÇÃO DO PERÍODO: Alterações na NR-12 e nas normas técnicas aplicáveis desde o último treinamento; Máquinas e equipamentos novos, modificados ou realocados; Mudanças em métodos, processos e organização do trabalho que impliquem novos riscos; Acidentes e quase-acidentes ocorridos que motivaram revisão de procedimento.\n\n2. NR-12 – REVISÃO: Objetivo e campo de aplicação; Responsabilidades do empregador e do trabalhador; Trabalhador capacitado, qualificado, habilitado e autorizado; Direito de recusa diante de risco grave e iminente.\n\n3. RISCOS DAS MÁQUINAS E EQUIPAMENTOS DO SETOR: Descrição e identificação dos riscos associados a cada máquina e equipamento e as proteções específicas contra cada um deles; Riscos mecânicos – zonas de prensagem, corte, arraste, esmagamento e projeção de partículas; Riscos elétricos e outros riscos relevantes.\n\n4. PROTEÇÕES E SISTEMAS DE SEGURANÇA: Proteções fixas e móveis; Dispositivos de intertravamento; Funcionamento das proteções – como e por que devem ser usadas; Como, em que circunstâncias e por quem uma proteção pode ser removida; O que fazer se uma proteção foi danificada ou perdeu sua função.\n\n5. DISPOSITIVOS DE PARTIDA, ACIONAMENTO E PARADA: Comandos de partida e parada; Parada de emergência – localização, teste e rearme; Instalações e dispositivos elétricos.\n\n6. MÉTODO DE TRABALHO SEGURO: Princípios de segurança na utilização da máquina ou equipamento; Inspeção antes do uso; Permissão de trabalho; Sistema de bloqueio e etiquetagem durante inspeção, limpeza, lubrificação e manutenção.\n\n7. MEDIDAS DE CONTROLE E SINALIZAÇÃO: Hierarquia das medidas de controle; EPC e EPI; Sinalização de segurança em máquinas e equipamentos.\n\n8. SITUAÇÕES DE EMERGÊNCIA: Procedimentos em situação de emergência; Noções básicas de primeiros socorros.\n\n9. PRÁTICA: Verificação das proteções e dos dispositivos de parada de emergência; Bloqueio e etiquetagem; Uso seguro de ferramentas como furadeira, parafusadeira elétrica (a bateria) e esmerilhadeira.\n\nOBS: A NR-12 exige capacitação para reciclagem sempre que ocorrerem modificações significativas nas instalações e na operação de máquinas ou troca de métodos, processos e organização do trabalho que impliquem novos riscos; a validade de 24 meses é a periodicidade adotada pela empresa. Pressupõe capacitação inicial válida e não a substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-32": {
    "nr": "NR-32",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-32",
    "sigla": "NR-32",
    "curso": "CURSO DE SEGURANÇA E SAÚDE NO TRABALHO EM SERVIÇOS DE SAÚDE",
    "baseLegal": "item 32.2.4.9",
    "carga": "04 horas",
    "cargaLabel": "Carga horária do treinamento",
    "cargaOpcoes": [
      {
        "h": 4,
        "label": "04 horas — padrão"
      },
      {
        "h": 8,
        "label": "08 horas"
      }
    ],
    "validadeMeses": 12,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. NR-32 – OBJETIVO E CAMPO DE APLICAÇÃO: Serviços de saúde; Responsabilidades do empregador e dos trabalhadores.\n\n2. RISCOS BIOLÓGICOS: Dados disponíveis sobre riscos potenciais para a saúde; Vias de transmissão; Classificação dos agentes biológicos; Vacinação dos trabalhadores.\n\n3. MEDIDAS DE CONTROLE E HIGIENE: Medidas de controle que minimizem a exposição aos agentes; Normas e procedimentos de higiene; Higienização das mãos; Proibição de adornos e de alimentação nos postos de trabalho.\n\n4. EQUIPAMENTOS DE PROTEÇÃO: Utilização de equipamentos de proteção coletiva, individual e vestimentas de trabalho; Colocação e retirada seguras.\n\n5. MATERIAIS PERFUROCORTANTES: Proibição do reencape e da desconexão manual de agulhas; Descarte em coletores; Dispositivos de segurança; Plano de prevenção de riscos de acidentes com materiais perfurocortantes.\n\n6. RISCOS QUÍMICOS: Rotulagem e ficha com dados de segurança; Gases medicinais; Medicamentos e drogas de risco.\n\n7. RESÍDUOS DE SERVIÇOS DE SAÚDE: Segregação, acondicionamento e transporte.\n\n8. ACIDENTES E INCIDENTES: Medidas para a prevenção de acidentes e incidentes; Conduta imediata após exposição a material biológico; Comunicação e registro do acidente.\n\nOBS: Capacitação conforme a NR-32, item 32.2.4.9, ministrada antes do início das atividades, de forma continuada e sempre que houver mudança das condições de exposição aos agentes biológicos, durante a jornada de trabalho e por profissional de saúde familiarizado com os riscos inerentes aos agentes biológicos. A NR-32 não fixa carga horária nem periodicidade; a validade de 12 meses é a periodicidade adotada pela empresa. O conteúdo deve ser adaptado aos riscos do serviço de saúde (item 32.2.4.9.1). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-33": {
    "nr": "NR-33",
    "curso": "CURSO DE SEGURANÇA EM ESPAÇOS CONFINADOS",
    "baseLegal": "",
    "carga": "16 horas",
    "validadeMeses": 12,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "Definições; Identificação dos espaços confinados; Legislação de segurança e saúde no trabalho; Reconhecimento, avaliação e controle de risco; Riscos em espaços confinados; Tipos de nós utilizados em espaços confinados; Sistema 4/1 com polias e cordas; Utilização do tripé; Funcionamento dos equipamentos utilizados; Noções de resgate em espaços confinados e primeiros socorros; Procedimento para utilização da permissão de entrada de trabalho.\n\nCapacitado para Trabalhos em: Caldeiras, Caixas d'água, Caminhão Tanque, Cisternas, Digestores, Dutos, Fornos, Forros, Galerias, Moinhos, Poços, Porões, Silos, Tanques, Tubulações, Valas e locais similares aos descritos, para as atividades de Construção, Manutenção, Inspeção, Limpeza, Medição e Arqueação.\n\nOBS: Este certificado não capacita o aluno como multiplicador/instrutor deste treinamento; não pode ser usado por outra empresa. Apenas o conteúdo programático e a carga horária podem ser aproveitados, nos termos da NR-01, item 1.7.7."
  },
  "NR-33 com Anuência": {
    "nr": "NR-33",
    "sigla": "NR-33 com Anuencia do RT",
    "curso": "CURSO DE SEGURANÇA EM ESPAÇOS CONFINADOS",
    "baseLegal": "",
    "carga": "16 horas",
    "validadeMeses": 12,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "anuencia": "Anuência do Responsável Técnico por trabalhos em Espaços Confinados conforme 33.6.5 da NR-33",
    "conteudo": "Definições; Identificação dos espaços confinados; Legislação de segurança e saúde no trabalho; Reconhecimento, avaliação e controle de risco; Riscos em espaços confinados; Tipos de nós utilizados em espaços confinados; Sistema 4/1 com polias e cordas; Utilização do tripé; Funcionamento dos equipamentos utilizados; Noções de resgate em espaços confinados e primeiros socorros; Procedimento para utilização da permissão de entrada de trabalho.\n\nCapacitado para Trabalhos em: Caldeiras, Caixas d'água, Caminhão Tanque, Cisternas, Digestores, Dutos, Fornos, Forros, Galerias, Moinhos, Poços, Porões, Silos, Tanques, Tubulações, Valas e locais similares aos descritos, para as atividades de Construção, Manutenção, Inspeção, Limpeza, Medição e Arqueação.\n\nOBS: Este certificado não capacita o aluno como multiplicador/instrutor deste treinamento; não pode ser usado por outra empresa. Apenas o conteúdo programático e a carga horária podem ser aproveitados, nos termos da NR-01, item 1.7.7.\n\nA anuência do Responsável Técnico, registrada no rodapé da frente deste certificado, deve ser assinada e identificada antes de o trabalhador ser designado para atividades em espaços confinados."
  },
  "NR-33 Reciclagem": {
    "nr": "NR-33",
    "titulo": "CERTIFICADO DE RECICLAGEM — NR-33",
    "sigla": "NR-33 Reciclagem",
    "curso": "CURSO DE RECICLAGEM EM SEGURANÇA EM ESPAÇOS CONFINADOS",
    "baseLegal": "",
    "carga": "08 horas",
    "cargaLabel": "Carga horária da reciclagem (mínimo legal: 8 horas)",
    "cargaOpcoes": [
      { "h": 8, "label": "08 horas — mínimo exigido pela norma" },
      { "h": 16, "label": "16 horas" }
    ],
    "validadeMeses": 12,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. ATUALIZAÇÃO DO PERÍODO: Alterações na legislação e nas normas técnicas aplicáveis; Mudanças nos espaços confinados do estabelecimento, nos equipamentos e nos procedimentos desde o último treinamento; Revisão do inventário e da sinalização dos espaços confinados.\n\n2. DEFINIÇÕES E IDENTIFICAÇÃO – REVISÃO: Conceito de espaço confinado; Identificação e sinalização; Espaços confinados existentes no estabelecimento e suas particularidades.\n\n3. RECONHECIMENTO, AVALIAÇÃO E CONTROLE DE RISCOS: Riscos atmosféricos – deficiência e enriquecimento de oxigênio, gases e vapores inflamáveis, agentes tóxicos e atmosfera IPVS; Riscos físicos, mecânicos, elétricos, químicos, biológicos e ergonômicos; Riscos de engolfamento e de soterramento.\n\n4. MONITORAMENTO E AVALIAÇÃO ATMOSFÉRICA: Sequência correta de medição; Uso, calibração e verificação do detector de gases; Interpretação das leituras e limites de entrada; Monitoramento contínuo durante a permanência.\n\n5. PERMISSÃO DE ENTRADA E TRABALHO (PET): Preenchimento, autorização, validade e encerramento; Condições impeditivas; Suspensão e cancelamento da PET; Arquivamento.\n\n6. FUNÇÕES E RESPONSABILIDADES: Supervisor de entrada, vigia e trabalhador autorizado – atribuições de cada um; Comunicação permanente entre vigia e trabalhador; Autoridade do vigia para determinar a saída imediata.\n\n7. MEDIDAS TÉCNICAS DE PREVENÇÃO: Bloqueio e etiquetagem de energias; Isolamento e purga; Ventilação e exaustão forçada; Iluminação e equipamentos elétricos adequados; Barreiras e sinalização do entorno.\n\n8. EQUIPAMENTOS DE PROTEÇÃO: EPI e EPC aplicáveis; Proteção respiratória – respirador de adução de ar, equipamento autônomo, limites de uso e teste de vedação; Cinturão tipo paraquedista, trava-quedas e talabarte; Inspeção antes do uso e conservação.\n\n9. EQUIPAMENTOS E TÉCNICAS DE RESGATE: Tripé, talha e sistema 4/1 com polias e cordas; Tipos de nós utilizados em espaços confinados; Montagem e verificação do sistema de resgate; Plano de resgate e acionamento.\n\n10. PRIMEIROS SOCORROS E EMERGÊNCIA: Avaliação da vítima; Ressuscitação cardiopulmonar – prática em manequim; Remoção e transporte do acidentado; Por que a tentativa de resgate improvisada é a principal causa de morte múltipla em espaço confinado.\n\n11. ANÁLISE DOS ACIDENTES E QUASE-ACIDENTES DO PERÍODO E LIÇÕES APRENDIDAS.\n\n12. EXERCÍCIO PRÁTICO: Simulado de entrada com preenchimento de PET, monitoramento atmosférico, comunicação vigia–trabalhador e resgate.\n\nCapacitado para Trabalhos em: Caldeiras, Caixas d'água, Caminhão Tanque, Cisternas, Digestores, Dutos, Fornos, Forros, Galerias, Moinhos, Poços, Porões, Silos, Tanques, Tubulações, Valas e locais similares aos descritos, para as atividades de Construção, Manutenção, Inspeção, Limpeza, Medição e Arqueação.\n\nOBS: Reciclagem anual do treinamento de espaços confinados, aplicável ao trabalhador autorizado, ao vigia e ao supervisor de entrada. Pressupõe treinamento inicial válido — não substitui a formação de 16 horas do trabalhador autorizado e do vigia, nem a de 40 horas do supervisor de entrada. Este certificado não capacita o aluno como multiplicador/instrutor deste treinamento; não pode ser usado por outra empresa. Apenas o conteúdo programático e a carga horária podem ser aproveitados, nos termos da NR-01, item 1.7.7."
  },  "NR-33 Supervisor de Entrada": {
    "nr": "NR-33",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-33 SUPERVISOR DE ENTRADA",
    "sigla": "NR-33 Supervisor de Entrada",
    "curso": "CURSO DE SUPERVISOR DE ENTRADA EM ESPAÇOS CONFINADOS",
    "baseLegal": "item 33.6 e Anexo III",
    "carga": "40 horas",
    "validadeMeses": 12,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "anuencia": "Anuência do Responsável Técnico por trabalhos em Espaços Confinados conforme 33.6.5 da NR-33",
    "conteudo": "TIPO DE ESPAÇO CONFINADO E ATIVIDADES DESENVOLVIDAS (item 33.6.5): ______________________________\n\nCONTEÚDO TEÓRICO E PRÁTICO (mínimo de 50% de prática – Anexo III, item 1.2):\nI. Definições;\nII. Identificação dos espaços confinados;\nIII. Reconhecimento, avaliação e controle de riscos;\nIV. Funcionamento de equipamentos utilizados;\nV. Procedimentos e utilização da Permissão de Entrada e Trabalho (PET);\nVI. Critérios de indicação e uso de equipamentos para controle de riscos;\nVII. Conhecimento sobre práticas seguras em espaços confinados;\nVIII. Legislação de segurança e saúde no trabalho;\nIX. Programa de Proteção Respiratória;\nX. Área classificada;\nXI. Noções de resgate e primeiros socorros;\nXII. Operações de salvamento.\n\nAVALIAÇÃO dos conhecimentos adquiridos (item 33.6.3).\n\nOBS: Capacitação inicial do supervisor de entrada conforme a NR-33, item 33.6 e Anexo III, Quadro 1 – 40 horas, com no mínimo 50% de parte prática. Treinamento periódico ANUAL de 8 horas; treinamento eventual conforme a NR-01 ou quando houver desvios na utilização de equipamentos ou nos procedimentos de entrada. O certificado deve indicar o tipo de espaço confinado e as atividades desenvolvidas e trazer a anuência do responsável técnico (item 33.6.5), registrada no rodapé da frente, assinada e identificada antes de o trabalhador ser designado. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "NR-5": {
    "nr": "NR-5",
    "curso": "CURSO DE FORMAÇÃO DA COMISSÃO INTERNA DE PREVENÇÃO DE ACIDENTES E DE ASSÉDIO (CIPA)",
    "baseLegal": "",
    "carga": "08 horas",
    "cargaLabel": "Grau de risco do estabelecimento (define a carga da CIPA)",
    "cargaOpcoes": [
      { "h": 6, "label": "GR1 — 6 horas" },
      { "h": 8, "label": "GR1 — 8 horas" },
      { "h": 12, "label": "GR2 — 12 horas" },
      { "h": 16, "label": "GR3 — 16 horas" },
      { "h": 20, "label": "GR4 — 20 horas" }
    ],
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "Introdução;\nA Semana Interna de Prevenção de Acidentes do Trabalho;\nEstudo do ambiente, das condições de trabalho, bem como dos riscos originados do processo produtivo;\nNoções sobre acidentes e doenças relacionadas ao trabalho decorrentes das condições de trabalho e da exposição aos riscos existentes no estabelecimento e suas medidas de prevenção;\nMetodologia de investigação e análise de acidentes e doenças relacionadas ao trabalho;\nPrincípios gerais de higiene do trabalho e de medidas de prevenção dos riscos;\nNoções sobre as legislações trabalhista e previdenciária relativas à segurança e saúde no trabalho;\nNoções sobre a inclusão de pessoas com deficiência e reabilitados nos processos de trabalho;\nOrganização da CIPA e outros assuntos necessários ao exercício das atribuições da Comissão;\nPrevenção e combate ao assédio sexual e a outras formas de violência no trabalho."
  },
  "NR-5 Designado": {
    "nr": "NR-5",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — DESIGNADO DA NR-05",
    "sigla": "NR-5 Designado",
    "curso": "CURSO PARA REPRESENTANTE NOMEADO DA NR-05 (DESIGNADO DA CIPA)",
    "baseLegal": "itens 5.4.13 e 5.7",
    "carga": "08 horas",
    "cargaLabel": "Grau de risco do estabelecimento (define a carga do designado)",
    "cargaOpcoes": [
      {
        "h": 8,
        "label": "GR1 ou canteiro/frente de obra (Anexo I) — 8 horas"
      },
      {
        "h": 12,
        "label": "GR2 — 12 horas"
      },
      {
        "h": 16,
        "label": "GR3 — 16 horas"
      },
      {
        "h": 20,
        "label": "GR4 — 20 horas"
      }
    ],
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Estudo do ambiente, das condições de trabalho, bem como dos riscos originados do processo produtivo;\n2. Noções sobre acidentes e doenças relacionadas ao trabalho decorrentes das condições de trabalho e da exposição aos riscos existentes no estabelecimento e suas medidas de prevenção;\n3. Metodologia de investigação e análise de acidentes e doenças relacionadas ao trabalho;\n4. Princípios gerais de higiene do trabalho e de medidas de prevenção dos riscos;\n5. Noções sobre as legislações trabalhista e previdenciária relativas à segurança e saúde no trabalho;\n6. Noções sobre a inclusão de pessoas com deficiência e reabilitados nos processos de trabalho;\n7. Organização da CIPA e outros assuntos necessários ao exercício das atribuições da Comissão, aplicados à atuação do representante nomeado da NR-05;\n8. Prevenção e combate ao assédio sexual e a outras formas de violência no trabalho.\n\nOBS: Treinamento do representante nomeado da NR-05 (designado), exigido do estabelecimento que não se enquadra no Quadro I da NR-05 e não é atendido por SESMT (item 5.4.13). Realizado antes da posse (item 5.7.1), com o conteúdo mínimo do item 5.7.2 e carga horária mínima conforme o grau de risco do estabelecimento (item 5.7.4), podendo ser integralmente a distância ou semipresencial (item 5.7.4.3). A nomeação é formalizada ANUALMENTE pela organização (item 5.4.14); o treinamento concluído há menos de 2 anos pode ser aproveitado na mesma organização (item 5.7.3). Em empresa contratada, a carga segue o grau de risco da CONTRATANTE (item 5.8.4). Na indústria da construção (Anexo I, item 3.5.1), carga mínima de 8 horas, com conteúdo de acordo com a etapa da obra."
  },
  "NR-10": {
    "nr": "NR-10",
    "curso": "CURSO DE FORMAÇÃO EM SEGURANÇA EM INSTALAÇÕES E SERVIÇOS EM ELETRICIDADE",
    "baseLegal": "",
    "carga": "40 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Introdução à segurança com eletricidade;\n2. Riscos em instalações e serviços com eletricidade: o choque elétrico, mecanismos e efeitos, arcos elétricos, queimaduras e quedas, campos eletromagnéticos;\n3. Técnicas de Análise de Risco;\n4. Medidas de Controle do Risco Elétrico: desenergização, aterramento funcional (TN/TT/IT), de proteção, temporário, equipotencialização, seccionamento automático da alimentação, dispositivos a corrente de fuga;\n5. Extra baixa tensão, barreiras e invólucros, bloqueios e impedimentos, obstáculos e anteparos, isolamento das partes vivas, isolação dupla ou reforçada, colocação fora de alcance, separação elétrica;\n6. Normas Técnicas Brasileiras - NBR da ABNT: NBR-5410, NBR 14039 e outras;\n7. Regulamentações do MTE: NRs; NR-10 (Segurança em Instalações e Serviços com Eletricidade), qualificação, habilitação, capacitação e autorização;\n8. Equipamentos de proteção coletiva;\n9. Equipamentos de proteção individual;\n10. Rotinas de trabalho – Procedimentos: instalações desenergizadas, liberação para serviços, sinalização, inspeções de áreas, serviços, ferramental e equipamento;\n11. Documentação de instalações elétricas;\n12. Riscos adicionais: altura, ambientes confinados, áreas classificadas, umidade, condições atmosféricas;\n13. Proteção e combate a incêndios: noções básicas, medidas preventivas, métodos de extinção, prática;\n14. Acidentes de origem elétrica: causas diretas e indiretas; discussão de casos;\n15. Primeiros socorros: noções sobre lesões, priorização do atendimento, aplicação de respiração artificial, massagem cardíaca, técnicas para remoção e transporte de acidentados e práticas;\n16. Responsabilidades: do empregador, dos trabalhadores e dos profissionais que projetam, executam e mantêm as instalações elétricas."
  },
  "NR-10 Reciclagem": {
    "nr": "NR-10",
    "titulo": "CERTIFICADO DE RECICLAGEM — NR-10",
    "sigla": "NR-10 Reciclagem",
    "curso": "CURSO DE RECICLAGEM EM SEGURANÇA EM INSTALAÇÕES E SERVIÇOS EM ELETRICIDADE",
    "baseLegal": "item 10.8.8",
    "carga": "08 horas",
    "cargaLabel": "Carga horária da reciclagem (definida pelo RT)",
    "cargaOpcoes": [
      { "h": 8, "label": "08 horas — reciclagem padrão" },
      { "h": 16, "label": "16 horas" },
      { "h": 24, "label": "24 horas" }
    ],
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. ATUALIZAÇÃO NORMATIVA E DAS INSTALAÇÕES: Alterações na NR-10 e nas normas técnicas aplicáveis desde o último treinamento; Modificações significativas nas instalações elétricas, nos métodos, processos e na organização do trabalho; Revisão do prontuário das instalações elétricas.\n\n2. RISCOS EM INSTALAÇÕES E SERVIÇOS COM ELETRICIDADE – REVISÃO: Choque elétrico, mecanismos e efeitos; Arco elétrico; Queimaduras e quedas; Campos eletromagnéticos.\n\n3. TÉCNICAS DE ANÁLISE DE RISCO: Revisão da Análise Preliminar de Risco; Identificação de riscos adicionais na tarefa; Permissão de Trabalho.\n\n4. MEDIDAS DE CONTROLE DO RISCO ELÉTRICO: Desenergização e as etapas da sequência; Aterramento funcional, de proteção e temporário; Equipotencialização; Seccionamento automático da alimentação; Dispositivos a corrente de fuga; Barreiras, invólucros, bloqueios e impedimentos; Isolamento das partes vivas; Colocação fora de alcance.\n\n5. NORMAS TÉCNICAS E REGULAMENTAÇÃO: NBR 5410, NBR 14039 e demais normas aplicáveis; NR-10 – qualificação, habilitação, capacitação e autorização; Manutenção da condição de trabalhador autorizado.\n\n6. ROTINAS DE TRABALHO E PROCEDIMENTOS: Trabalho em instalações desenergizadas; Liberação para serviços; Sinalização e delimitação de área; Inspeção de áreas, serviços, ferramental e equipamentos; Trabalho sob tensão – condições e restrições.\n\n7. EQUIPAMENTOS DE PROTEÇÃO COLETIVA E INDIVIDUAL: Seleção conforme o risco e a tensão de trabalho; Inspeção antes do uso e periodicidade de ensaio dos equipamentos isolantes; Vestimenta para proteção contra arco elétrico; Guarda, conservação e substituição.\n\n8. RISCOS ADICIONAIS: Trabalho em altura; Espaços confinados; Áreas classificadas; Umidade e condições atmosféricas; Trabalho em proximidade de redes energizadas.\n\n9. PROTEÇÃO E COMBATE A INCÊNDIO: Noções básicas; Medidas preventivas; Métodos de extinção aplicáveis a incêndio de origem elétrica.\n\n10. ACIDENTES DE ORIGEM ELÉTRICA: Causas diretas e indiretas; Discussão dos acidentes e quase-acidentes ocorridos no período e lições aprendidas.\n\n11. PRIMEIROS SOCORROS: Priorização do atendimento; Atendimento a vítima de choque elétrico; Ressuscitação cardiopulmonar – prática em manequim; Técnicas de remoção e transporte de acidentados.\n\n12. RESPONSABILIDADES: Do empregador, dos trabalhadores e dos profissionais que projetam, executam e mantêm as instalações elétricas.\n\nOBS: Reciclagem bienal do curso básico, conforme a NR-10, item 10.8.8, exigida também na troca de função ou de empresa, no retorno de afastamento superior a três meses e na modificação significativa das instalações, métodos, processos ou organização do trabalho. NÃO habilita a atuação em Sistema Elétrico de Potência (SEP) e suas proximidades, que exige o curso complementar específico."
  },  "NR-10 SEP": {
    "nr": "NR-10",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-10 SEP",
    "sigla": "NR-10 SEP",
    "curso": "CURSO COMPLEMENTAR – SEGURANÇA NO SISTEMA ELÉTRICO DE POTÊNCIA (SEP) E EM SUAS PROXIMIDADES",
    "baseLegal": "item 10.7.2 e Anexo III",
    "carga": "40 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "1. Organização do Sistema Elétrico de Potência – SEP.\n2. Organização do trabalho: programação e planejamento dos serviços; trabalho em equipe; prontuário e cadastro das instalações; métodos de trabalho; comunicação.\n3. Aspectos comportamentais.\n4. Condições impeditivas para serviços.\n5. Riscos típicos no SEP e sua prevenção: proximidade e contatos com partes energizadas; indução; descargas atmosféricas; estática; campos elétricos e magnéticos; comunicação e identificação; trabalhos em altura, máquinas e equipamentos.\n6. Técnicas de análise de risco no SEP.\n7. Procedimentos de trabalho – análise e discussão.\n8. Técnicas de trabalho sob tensão: em linha viva; ao potencial; em áreas internas; trabalho a distância; trabalhos noturnos; ambientes subterrâneos.\n9. Equipamentos e ferramentas de trabalho – escolha, uso, conservação, verificação e ensaios.\n10. Sistemas de proteção coletiva.\n11. Equipamentos de proteção individual.\n12. Posturas e vestuários de trabalho.\n13. Segurança com veículos e transporte de pessoas, materiais e equipamentos.\n14. Sinalização e isolamento de áreas de trabalho.\n15. Liberação de instalação para serviço e para operação e uso.\n16. Treinamento em técnicas de remoção, atendimento e transporte de acidentados.\n17. Acidentes típicos – análise, discussão e medidas de proteção.\n18. Responsabilidades.\n\nAVALIAÇÃO de aprendizagem.\n\nOBS: Curso complementar conforme a NR-10, item 10.7.2 e Anexo III, item 2 – carga horária mínima de 40 horas, com os tópicos desenvolvidos para as condições de trabalho do ramo, padrão de operação e nível de tensão do trabalhador. Pré-requisito: curso básico de segurança em instalações e serviços em eletricidade (40 horas) concluído com aproveitamento satisfatório. Reciclagem BIENAL e sempre que houver troca de função ou mudança de empresa, retorno de afastamento ou inatividade superior a três meses, ou modificação significativa nas instalações elétricas ou nos métodos, processos e organização do trabalho (item 10.8.8.2). A autorização para intervir no SEP é concedida pela empresa (item 10.8.8.1) e os serviços no SEP não podem ser realizados individualmente (item 10.7.3). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "NR-20 Iniciação": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-20 INICIAÇÃO",
    "sigla": "NR-20 Iniciação",
    "curso": "CURSO DE INICIAÇÃO SOBRE INFLAMÁVEIS E COMBUSTÍVEIS",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "03 horas",
    "validadeMeses": 0,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "CONTEÚDO TEÓRICO:\n1. Inflamáveis: características, propriedades, perigos e riscos;\n2. Controles coletivo e individual para trabalhos com inflamáveis;\n3. Fontes de ignição e seu controle;\n4. Procedimentos básicos em situações de emergência com inflamáveis.\n\nAVALIAÇÃO de aprendizagem (item 20.12.13).\n\nOBS: Curso de Iniciação sobre Inflamáveis e Combustíveis conforme a NR-20, item 20.12.5 e Anexo I – 3 horas, para trabalhadores de instalações classes I, II ou III que adentram na área de inflamáveis e líquidos combustíveis, mas não mantêm contato direto com o processo ou processamento. A Tabela 2 do Anexo I não prevê atualização periódica para este curso; refazer nas situações do item 20.12.9.1. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Básico": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-20 BÁSICO",
    "sigla": "NR-20 Básico",
    "curso": "CURSO BÁSICO DE SEGURANÇA E SAÚDE NO TRABALHO COM INFLAMÁVEIS E COMBUSTÍVEIS",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "04 horas",
    "cargaLabel": "Classe da instalação (Anexo I, Tabela 1)",
    "cargaOpcoes": [
      {
        "h": 4,
        "label": "Classe I — 04 horas"
      },
      {
        "h": 6,
        "label": "Classe II — 06 horas"
      },
      {
        "h": 8,
        "label": "Classe III — 08 horas"
      }
    ],
    "validadeMeses": 36,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "CONTEÚDO TEÓRICO:\n1. Inflamáveis: características, propriedades, perigos e riscos;\n2. Controles coletivo e individual para trabalhos com inflamáveis;\n3. Fontes de ignição e seu controle;\n4. Proteção contra incêndio com inflamáveis;\n5. Procedimentos básicos em situações de emergência com inflamáveis.\n\nCONTEÚDO PRÁTICO:\nConhecimentos e utilização dos sistemas de segurança contra incêndio com inflamáveis existentes na instalação.\n\nAVALIAÇÃO de aprendizagem (item 20.12.13).\n\nOBS: Curso Básico conforme a NR-20, item 20.12 e Anexo I, Tabela 1, para atividade específica, pontual e de curta duração – 4 horas (classe I), 6 horas (classe II) ou 8 horas (classe III). Atualização TRIENAL de 4 horas (Tabela 2), antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Intermediário": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-20 INTERMEDIÁRIO",
    "sigla": "NR-20 Intermediário",
    "curso": "CURSO INTERMEDIÁRIO DE SEGURANÇA E SAÚDE NO TRABALHO COM INFLAMÁVEIS E COMBUSTÍVEIS",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "12 horas",
    "cargaLabel": "Classe da instalação (Anexo I, Tabela 1)",
    "cargaOpcoes": [
      {
        "h": 12,
        "label": "Classe I — 12 horas (manutenção/inspeção ou operação/emergência)",
        "meses": 36
      },
      {
        "h": 14,
        "label": "Classe II — 14 horas (manutenção e inspeção)",
        "meses": 24
      },
      {
        "h": 16,
        "label": "Classe III — 16 horas (manutenção e inspeção)",
        "meses": 24
      }
    ],
    "validadeMeses": 36,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "CONTEÚDO TEÓRICO:\n1. Inflamáveis: características, propriedades, perigos e riscos;\n2. Controles coletivo e individual para trabalhos com inflamáveis;\n3. Fontes de ignição e seu controle;\n4. Proteção contra incêndio com inflamáveis;\n5. Procedimentos em situações de emergência com inflamáveis;\n6. Estudo da Norma Regulamentadora n.º 20;\n7. Análise Preliminar de Perigos/Riscos: conceitos e exercícios práticos;\n8. Permissão para Trabalho com Inflamáveis.\n\nCONTEÚDO PRÁTICO:\nConhecimentos e utilização dos sistemas de segurança contra incêndio com inflamáveis existentes na instalação.\n\nAVALIAÇÃO de aprendizagem (item 20.12.13).\n\nOBS: Curso Intermediário conforme a NR-20, item 20.12 e Anexo I, Tabela 1: manutenção e inspeção – 12 horas (classe I), 14 horas (classe II) ou 16 horas (classe III); operação e atendimento a emergências – 12 horas (classe I). Atualização de 4 horas TRIENAL na classe I e BIENAL nas classes II e III (Tabela 2), antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Avançado I": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-20 AVANÇADO I",
    "sigla": "NR-20 Avançado I",
    "curso": "CURSO AVANÇADO I DE SEGURANÇA E SAÚDE NO TRABALHO COM INFLAMÁVEIS E COMBUSTÍVEIS",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "20 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "rtEngenheiro": true,
    "rtAviso": "⚠ <b>NR-20 (cursos Avançados e Específico):</b> o curso deve ter <b>profissional habilitado como responsável técnico</b> — com atribuição legal e <b>registro em conselho de classe</b> (CREA, CRQ…), item 20.12.12. Ajuste o RT para este modelo antes de emitir.",
    "conteudo": "CONTEÚDO TEÓRICO:\n1. Inflamáveis: características, propriedades, perigos e riscos;\n2. Controles coletivo e individual para trabalhos com inflamáveis;\n3. Fontes de ignição e seu controle;\n4. Proteção contra incêndio com inflamáveis;\n5. Procedimentos em situações de emergência com inflamáveis;\n6. Estudo da Norma Regulamentadora n.º 20;\n7. Metodologias de Análise de Riscos: conceitos e exercícios práticos;\n8. Permissão para Trabalho com Inflamáveis;\n9. Acidentes com inflamáveis: análise de causas e medidas preventivas;\n10. Planejamento de Resposta a emergências com Inflamáveis.\n\nCONTEÚDO PRÁTICO:\nConhecimentos e utilização dos sistemas de segurança contra incêndio com inflamáveis existentes na instalação.\n\nAVALIAÇÃO de aprendizagem (item 20.12.13).\n\nOBS: Curso Avançado I conforme a NR-20, item 20.12 e Anexo I, Tabela 1 – 20 horas, para operação e atendimento a emergências em instalação classe II. Atualização BIENAL de 4 horas (Tabela 2), antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Responsável técnico: profissional habilitado (item 20.12.12). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Avançado II": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-20 AVANÇADO II",
    "sigla": "NR-20 Avançado II",
    "curso": "CURSO AVANÇADO II DE SEGURANÇA E SAÚDE NO TRABALHO COM INFLAMÁVEIS E COMBUSTÍVEIS",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "32 horas",
    "validadeMeses": 12,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "rtEngenheiro": true,
    "rtAviso": "⚠ <b>NR-20 (cursos Avançados e Específico):</b> o curso deve ter <b>profissional habilitado como responsável técnico</b> — com atribuição legal e <b>registro em conselho de classe</b> (CREA, CRQ…), item 20.12.12. Ajuste o RT para este modelo antes de emitir.",
    "conteudo": "CONTEÚDO TEÓRICO:\n1. Inflamáveis: características, propriedades, perigos e riscos;\n2. Controles coletivo e individual para trabalhos com inflamáveis;\n3. Fontes de ignição e seu controle;\n4. Proteção contra incêndio com inflamáveis;\n5. Procedimentos em situações de emergência com inflamáveis;\n6. Estudo da Norma Regulamentadora n.º 20;\n7. Metodologias de Análise de Riscos: conceitos e exercícios práticos;\n8. Permissão para Trabalho com Inflamáveis;\n9. Acidentes com inflamáveis: análise de causas e medidas preventivas;\n10. Planejamento de Resposta a emergências com Inflamáveis;\n11. Noções básicas de segurança de processo da instalação;\n12. Noções básicas de gestão de mudanças.\n\nCONTEÚDO PRÁTICO:\nConhecimentos e utilização dos sistemas de segurança contra incêndio com inflamáveis existentes na instalação.\n\nAVALIAÇÃO de aprendizagem (item 20.12.13).\n\nOBS: Curso Avançado II conforme a NR-20, item 20.12 e Anexo I, Tabela 1 – 32 horas, para operação e atendimento a emergências em instalação classe III. Atualização ANUAL de 4 horas (Tabela 2), antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Responsável técnico: profissional habilitado (item 20.12.12). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Específico": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE CAPACITAÇÃO — NR-20 ESPECÍFICO",
    "sigla": "NR-20 Específico",
    "curso": "CURSO ESPECÍFICO DE SEGURANÇA E SAÚDE NO TRABALHO COM INFLAMÁVEIS E COMBUSTÍVEIS",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "14 horas",
    "cargaLabel": "Classe da instalação (Anexo I, Tabela 1)",
    "cargaOpcoes": [
      {
        "h": 14,
        "label": "Classe II — 14 horas"
      },
      {
        "h": 16,
        "label": "Classe III — 16 horas"
      }
    ],
    "validadeMeses": 0,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "rtEngenheiro": true,
    "rtAviso": "⚠ <b>NR-20 (cursos Avançados e Específico):</b> o curso deve ter <b>profissional habilitado como responsável técnico</b> — com atribuição legal e <b>registro em conselho de classe</b> (CREA, CRQ…), item 20.12.12. Ajuste o RT para este modelo antes de emitir.",
    "conteudo": "CONTEÚDO TEÓRICO:\n1. Estudo da Norma Regulamentadora n.º 20;\n2. Metodologias de Análise de Riscos: conceitos e exercícios práticos;\n3. Permissão para Trabalho com Inflamáveis;\n4. Acidentes com inflamáveis: análise de causas e medidas preventivas;\n5. Planejamento de Resposta a emergências com Inflamáveis.\n\nAVALIAÇÃO de aprendizagem (item 20.12.13).\n\nOBS: Curso Específico conforme a NR-20, item 20.12 e Anexo I, Tabela 1, para profissionais de segurança e saúde no trabalho em instalações classe II (14 horas) ou classe III (16 horas). A Tabela 2 do Anexo I não prevê atualização periódica para este curso; refazer nas situações do item 20.12.9.1. Responsável técnico: profissional habilitado (item 20.12.12). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Atualização Básico": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE ATUALIZAÇÃO — NR-20 BÁSICO",
    "sigla": "NR-20 Atualização Básico",
    "curso": "CURSO DE ATUALIZAÇÃO — NR-20 BÁSICO",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 36,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "1. Revisão dos perigos e riscos dos inflamáveis e combustíveis da instalação;\n2. Alterações na NR-20, nos procedimentos e nas instalações desde a última capacitação;\n3. Acidentes, incidentes e quase-acidentes ocorridos e lições aprendidas;\n4. Revisão dos procedimentos de emergência e dos sistemas de segurança contra incêndio da instalação.\n\nAVALIAÇÃO de aprendizagem.\n\nOBS: Curso de Atualização do curso Básico conforme a NR-20, item 20.12.9 e Anexo I, Tabela 2 – 4 horas, periodicidade TRIENAL, com conteúdo estabelecido pelo empregador; antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Pressupõe o curso Básico e não o substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Atualização Intermediário": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE ATUALIZAÇÃO — NR-20 INTERMEDIÁRIO",
    "sigla": "NR-20 Atualização Intermediário",
    "curso": "CURSO DE ATUALIZAÇÃO — NR-20 INTERMEDIÁRIO",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "1. Revisão dos perigos e riscos dos inflamáveis e combustíveis da instalação;\n2. Alterações na NR-20, nos procedimentos e nas instalações desde a última capacitação;\n3. Acidentes, incidentes e quase-acidentes ocorridos e lições aprendidas;\n4. Revisão dos procedimentos de emergência e dos sistemas de segurança contra incêndio da instalação.\n\nAVALIAÇÃO de aprendizagem.\n\nOBS: Curso de Atualização do curso Intermediário conforme a NR-20, item 20.12.9 e Anexo I, Tabela 2 – 4 horas, periodicidade TRIENAL na classe I e BIENAL nas classes II e III, com conteúdo estabelecido pelo empregador; antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Pressupõe o curso Intermediário e não o substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Atualização Avançado I": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE ATUALIZAÇÃO — NR-20 AVANÇADO I",
    "sigla": "NR-20 Atualização Avançado I",
    "curso": "CURSO DE ATUALIZAÇÃO — NR-20 AVANÇADO I",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "1. Revisão dos perigos e riscos dos inflamáveis e combustíveis da instalação;\n2. Alterações na NR-20, nos procedimentos e nas instalações desde a última capacitação;\n3. Acidentes, incidentes e quase-acidentes ocorridos e lições aprendidas;\n4. Revisão dos procedimentos de emergência e dos sistemas de segurança contra incêndio da instalação.\n\nAVALIAÇÃO de aprendizagem.\n\nOBS: Curso de Atualização do curso Avançado I conforme a NR-20, item 20.12.9 e Anexo I, Tabela 2 – 4 horas, periodicidade BIENAL, com conteúdo estabelecido pelo empregador; antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Pressupõe o curso Avançado I e não o substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-20 Atualização Avançado II": {
    "nr": "NR-20",
    "titulo": "CERTIFICADO DE ATUALIZAÇÃO — NR-20 AVANÇADO II",
    "sigla": "NR-20 Atualização Avançado II",
    "curso": "CURSO DE ATUALIZAÇÃO — NR-20 AVANÇADO II",
    "baseLegal": "item 20.12 e Anexo I",
    "carga": "04 horas",
    "validadeMeses": 12,
    "fecho": "tendo obtido aproveitamento satisfatório na avaliação",
    "conteudo": "1. Revisão dos perigos e riscos dos inflamáveis e combustíveis da instalação;\n2. Alterações na NR-20, nos procedimentos e nas instalações desde a última capacitação;\n3. Acidentes, incidentes e quase-acidentes ocorridos e lições aprendidas;\n4. Revisão dos procedimentos de emergência e dos sistemas de segurança contra incêndio da instalação.\n\nAVALIAÇÃO de aprendizagem.\n\nOBS: Curso de Atualização do curso Avançado II conforme a NR-20, item 20.12.9 e Anexo I, Tabela 2 – 4 horas, periodicidade ANUAL, com conteúdo estabelecido pelo empregador; antecipada quando o histórico de acidentes/incidentes exigir, em até 30 dias após modificação significativa, em até 45 dias após ferimentos por explosão ou queimaduras de 2º ou 3º grau com internação e em até 90 dias após morte de trabalhador (item 20.12.9.1). Pressupõe o curso Avançado II e não o substitui. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },
  "NR-23": {
    "nr": "NR-23",
    "curso": "CURSO DE PROTEÇÃO CONTRA INCÊNDIOS",
    "baseLegal": "",
    "carga": "08 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "Introdução;\nLegislação pertinente;\nTeoria do fogo;\nMeios de propagação do fogo;\nClassificação do fogo;\nEquipamentos de combate ao fogo;\nTécnicas de combate ao fogo;\nAbandono de área;\nTécnicas de prevenção de incêndios;\nReconhecimento e utilização de extintores de incêndio e hidrantes;\nProcedimentos para evacuação dos locais de trabalho com segurança;\nAvaliação primária;\nManobras de reanimação;\nFerimentos e hemorragias;\nFraturas e imobilização;\nQueimaduras;\nEmergências clínicas;\nRealização de manobras de reanimação cardíaca em manequim de treinamento."
  },
  "Brigada de Incêndio (Básico 1)": {
    "nr": "NR-23",
    "titulo": "CERTIFICADO DE FORMAÇÃO DE BRIGADISTA DE INCÊNDIO — NÍVEL BÁSICO 1",
    "sigla": "Brigada de Incêndio Básico 1",
    "curso": "CURSO DE FORMAÇÃO DE BRIGADISTA DE INCÊNDIO – NÍVEL BÁSICO 1 (MÓDULO DE COMBATE A INCÊNDIO)",
    "baseLegal": "Resolução Técnica CBMRS n.º 15 – Parte 01",
    "carga": "03 horas-aula",
    "validadeMeses": 48,
    "fecho": "tendo obtido rendimento satisfatório nas avaliações teórica e prática",
    "conteudo": "PARTE TEÓRICA – COMBATE A INCÊNDIO (2 h/a)\n\n1. Introdução – objetivos do curso e o brigadista; 2. Aspectos legais – responsabilidade do brigadista; 3. Teoria do fogo – combustão, seus elementos, ponto de fulgor, ignição e combustão e reação em cadeia; 4. Propagação do fogo – condução, convecção e irradiação; 5. Classes de incêndio; 6. Prevenção de incêndio – técnicas de prevenção e avaliação dos riscos em potencial; 7. Métodos de extinção – isolamento, abafamento, resfriamento e extinção química; 8. Agentes extintores – água, PQS, CO2, espumas e outros; 9. EPI – proteção da cabeça, olhos, tronco, membros superiores e inferiores e corpo todo; 10. Equipamentos de combate a incêndio – extintores: aplicação, manuseio e inspeção; 13. Abandono de área – saída organizada, pontos de encontro, chamada e controle de pânico; 26. Riscos específicos da planta e plano de emergência contra incêndio; 35. Comunicação de emergência – serviços públicos e privados de emergência e meios de acionamento.\n\nPARTE PRÁTICA – COMBATE A INCÊNDIO (1 h/a)\n\n5. Reconhecimento das classes de incêndio; 7. Aplicação dos métodos de extinção; 8. Aplicação dos agentes extintores; 10. Operação de extintores de incêndio.\n\nOBS: Módulo de combate a incêndio do curso de formação de brigadista de incêndio de nível BÁSICO 1, com conteúdo programático e carga horária mínima conforme os Anexos D e E da Resolução Técnica CBMRS n.º 15 – Parte 01 (1 hora-aula = 50 minutos). A formação de brigadista só se completa com o módulo de primeiros socorros (mínimo de 1 h/a teórica e 1 h/a prática, módulos 15, 16, 17, 20 e 25), comprovado pelo certificado de Primeiros Socorros. Validade de 4 anos (item 5.6.4), renovada mediante curso de reciclagem. O nível de brigada exigido depende da ocupação e do risco da edificação (Anexo A) — não atende plantas que exijam nível Básico 2, Intermediário ou Avançado. Válido somente se ministrado por instrutor com credenciamento vigente no CBMRS na data do curso (item 5.6.1.1). Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "Primeiros Socorros": {
    "nr": "NR-07",
    "titulo": "CERTIFICADO DE TREINAMENTO EM PRIMEIROS SOCORROS",
    "sigla": "Primeiros Socorros",
    "curso": "CURSO DE PRIMEIROS SOCORROS",
    "baseLegal": "",
    "carga": "04 horas",
    "cargaLabel": "Carga horária do treinamento",
    "cargaOpcoes": [
      {
        "h": 4,
        "label": "04 horas — 2h teoria + 2h prática"
      },
      {
        "h": 8,
        "label": "08 horas"
      }
    ],
    "validadeMeses": 24,
    "fecho": "tendo obtido rendimento satisfatório nas avaliações teórica e prática",
    "conteudo": "PARTE TEÓRICA\n\n1. AVALIAÇÃO INICIAL: Segurança do cenário; Mecanismo de lesão; Número de vítimas; Exame físico da vítima; Acionamento do serviço de emergência (192/193).\n\n2. VIAS AÉREAS: Sinais de obstrução em adultos, crianças e bebês, conscientes e inconscientes; Manobras de desobstrução (OVACE).\n\n3. RCP – REANIMAÇÃO CARDIOPULMONAR: Reconhecimento da parada cardiorrespiratória; Compressão torácica e ventilação em adultos, crianças e bebês; Uso do DEA (desfibrilador externo automático).\n\n4. ESTADO DE CHOQUE: Sinais, sintomas, prevenção e tratamento.\n\n5. HEMORRAGIAS: Classificação; Técnicas de hemostasia – compressão direta, curativo compressivo e torniquete.\n\n6. FRATURAS E FERIMENTOS: Fraturas abertas e fechadas; Imobilização; Cuidados com ferimentos.\n\n7. QUEIMADURAS: Tipos (térmicas, químicas e elétricas) e graus; Condutas de socorro.\n\n8. EMERGÊNCIAS CLÍNICAS: Desmaio (síncope); Convulsão; AVC; Infarto; Crise hipertensiva e hipotensiva; Hipoglicemia.\n\n9. MOVIMENTAÇÃO E TRANSPORTE DE VÍTIMAS: Retirada rápida; Suspeita de lesão na coluna; Técnicas de transporte.\n\nPARTE PRÁTICA\n\n10. Avaliação da vítima; Desobstrução de vias aéreas em manequim; RCP em manequim e uso do DEA; Contenção de hemorragias; Imobilização de fraturas; Movimentação e transporte de vítimas.\n\nOBS: Treinamento de primeiros socorros para atender a NR-07, que exige o material de primeiros socorros sob os cuidados de pessoa treinada para esse fim. A NR-07 não fixa carga horária nem periodicidade; a validade de 24 meses é a periodicidade adotada pela empresa. Cobre o módulo de primeiros socorros exigido na formação de brigadista de incêndio nível Básico 1 (RT CBMRS n.º 15 – Parte 01, Anexo E); somado ao certificado do módulo de combate a incêndio, completa essa formação. Não habilita o aluno a realizar procedimentos privativos de profissionais de saúde. Não capacita o aluno como multiplicador/instrutor deste treinamento."
  },

  "NR-37 Básico": {
    "nr": "NR-37",
    "curso": "CURSO DE SEGURANÇA E SAÚDE EM PLATAFORMAS DE PETRÓLEO (BÁSICO)",
    "baseLegal": "item 37.9.6.3",
    "carga": "08 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Condições e meio ambiente de trabalho na plataforma marítima;\n2. Meios e procedimentos seguros de acesso e movimentação na plataforma;\n3. Riscos inerentes às atividades e as respectivas medidas preventivas e de controle;\n4. Substâncias inflamáveis, tóxicas e perigosas presentes a bordo;\n5. Uso correto, guarda e conservação de Equipamentos de Proteção Individual (EPI) e Coletiva (EPC);\n6. Procedimentos em situações de emergência e alarmes da unidade;\n7. Rotas de fuga, pontos de encontro e estações de abandono;\n8. Localização e noções de uso de equipamentos de salvatagem e de combate a incêndios;\n9. Procedimentos para relato de incidentes, acidentes e condições de risco."
  },
  "NR-37 Avançado": {
    "nr": "NR-37",
    "rtEngenheiro": true,
    "curso": "CURSO DE SEGURANÇA E SAÚDE EM PLATAFORMAS DE PETRÓLEO (TREINAMENTO AVANÇADO)",
    "baseLegal": "item 37.9.6.5",
    "carga": "08 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "1. Análise preliminar de riscos da tarefa (APR): conceitos e exercícios;\n2. Permissão para trabalho, a frio ou a quente, na presença de combustíveis e inflamáveis;\n3. Aditivos químicos e composição dos fluidos empregados nas operações de perfuração, completação, restauração e estimulação, quando aplicável;\n4. Noções dos sistemas de prevenção e combate a incêndio da plataforma;\n5. Acidentes com inflamáveis: suas causas e as medidas preventivas existentes na área operacional;\n6. Resposta a emergências com combustíveis e inflamáveis, segundo o Plano de Resposta a Emergências (PRE), descrito no capítulo 37.28 da NR-37;\n7. Noções de segurança de processo para plataformas;\n8. Segurança na operação das instalações elétricas em atmosferas explosivas;\n9. Atividade prática a bordo, de no mínimo uma hora, com a indicação in loco dos sistemas e equipamentos disponíveis para o combate a incêndio."
  },
  "NR-37 Reciclagem": {
    "nr": "NR-37",
    "rtEngenheiro": true,
    "curso": "CURSO DE SEGURANÇA E SAÚDE EM PLATAFORMAS DE PETRÓLEO (RECICLAGEM DO TREINAMENTO AVANÇADO)",
    "baseLegal": "item 37.9.6.6",
    "carga": "04 horas",
    "validadeMeses": 24,
    "fecho": "obtendo o grau de conclusão ao final do curso",
    "conteudo": "Reciclagem do treinamento avançado (mantida a parte prática obrigatória a bordo, item 37.9.6.6.1):\n\n1. Análise preliminar de riscos da tarefa (APR): revisão;\n2. Permissão para trabalho, a frio ou a quente, na presença de combustíveis e inflamáveis;\n3. Sistemas de prevenção e combate a incêndio da plataforma;\n4. Resposta a emergências com combustíveis e inflamáveis, segundo o Plano de Resposta a Emergências (PRE);\n5. Noções de segurança de processo e de instalações elétricas em atmosferas explosivas;\n6. Atividade prática a bordo, de no mínimo uma hora, com a indicação in loco dos sistemas e equipamentos de combate a incêndio."
  },
  "Integração SST": {
    "nr": "NR-01",
    "titulo": "CERTIFICADO DE TREINAMENTO DE INTEGRAÇÃO",
    "sigla": "Integração",
    "curso": "TREINAMENTO DE INTEGRAÇÃO EM SEGURANÇA DO TRABALHO – RISCOS OCUPACIONAIS E USO DE EPI",
    "baseLegal": "itens 1.4.1 e 1.7, e NR-06, item 6.6.1 'd', com abordagem das NR-20, NR-33 e NR-35 aplicáveis à atividade",
    "carga": "04 horas",
    "cargaLabel": "Carga horária da turma",
    "cargaOpcoes": [
      { "h": 4, "label": "04 horas — integração padrão" },
      { "h": 6, "label": "06 horas" },
      { "h": 8, "label": "08 horas" }
    ],
    "validadeMeses": 24,
    "fecho": "tendo sido informado dos riscos ocupacionais de suas atividades e capacitado quanto às medidas de prevenção e ao uso dos equipamentos de proteção",
    "conteudo": "1. NORMAS DE SEGURANÇA E RESPONSABILIDADES: Objetivo do treinamento; Normas Regulamentadoras aplicáveis à atividade – NR-01, NR-06, NR-20, NR-33 e NR-35; Obrigações do empregador e do trabalhador; Ordem de Serviço; Direito de recusa diante de risco grave e iminente; Comunicação de acidentes, incidentes e condições de risco.\n\n2. RISCOS QUÍMICOS – BENZENO, TOLUENO E XILENO: Identificação dos produtos, leitura da FISPQ e da rotulagem GHS; Vias de absorção (respiratória, cutânea e digestiva); Efeitos agudos e crônicos à saúde; BENZENO – agente cancerígeno reconhecido (LINACH, grupo 1): não existe limite seguro de exposição, toda exposição deve ser reduzida ao menor nível tecnicamente possível; Proibição do uso de solventes aromáticos para limpeza da pele, de ferramentas e de EPI; Ventilação, armazenagem e manuseio seguro; Proteção respiratória adequada ao agente; Higiene pessoal e ocupacional; Exames médicos do PCMSO.\n\n3. INFLAMÁVEIS E COMBUSTÍVEIS (NR-20): Propriedades dos inflamáveis e combustíveis presentes na instalação; Atmosfera explosiva e limites de inflamabilidade; Classificação de áreas e controle das fontes de ignição; Eletricidade estática, aterramento e equalização de potencial; Permissão de Trabalho a frio e a quente; Procedimentos operacionais e de bloqueio; Vazamentos e derramamentos – ações imediatas; Plano de Resposta a Emergências da instalação.\n\n4. RISCOS FÍSICOS – RUÍDO CONTÍNUO OU INTERMITENTE: Fontes de ruído na instalação; Perda Auditiva Induzida por Ruído (PAIR); Limites de tolerância e tempo de exposição; Protetor auditivo – seleção, atenuação, colocação correta, higienização e substituição; Programa de Conservação Auditiva e audiometrias.\n\n5. RISCOS ERGONÔMICOS: Levantamento, transporte e descarga individual de materiais; Movimentos com esforço físico e sobrecarga muscular; Movimentos repetitivos de membros superiores; Posições estáticas e posturas forçadas; Organização do posto de trabalho, pausas e revezamento; Alongamento e ginástica laboral; Sinais e sintomas precoces – a quem comunicar.\n\n6. FATORES DE RISCO PSICOSSOCIAIS: Organização do trabalho, ritmo e autonomia; Falta de autonomia na execução das tarefas e seus efeitos sobre a saúde; Canais de comunicação e participação do trabalhador; Prevenção e combate ao assédio e a outras formas de violência no trabalho.\n\n7. RISCOS DE ACIDENTES: Queda de mesmo nível – organização e limpeza da área, pisos, aberturas, cabos e mangueiras, sinalização e iluminação; Queda com diferença de nível (trabalho em altura) – reconhecimento do risco, proteção coletiva, Análise de Risco e Permissão de Trabalho; somente o trabalhador capacitado conforme a NR-35 executa trabalho em altura; Espaços confinados – identificação e sinalização, atmosfera IPVS, entrada PROIBIDA sem Permissão de Entrada e Trabalho e sem capacitação conforme a NR-33.\n\n8. EPI E EPC: Equipamentos de proteção coletiva existentes na instalação; EPI por risco – capacete, óculos, protetor auditivo, luvas, calçado, proteção respiratória, vestimenta antichama e cinturão tipo paraquedista; Certificado de Aprovação (CA) e prazo de validade; Uso adequado, guarda, conservação, higienização e substituição; Inspeção antes do uso e procedimento para EPI danificado; Obrigações do empregador e do empregado quanto ao EPI.\n\n9. EMERGÊNCIAS: Alarme, rotas de fuga e ponto de encontro; Prevenção e combate a princípio de incêndio; Noções de primeiros socorros; Acionamento do socorro e comunicação interna.\n\nOBS: Treinamento de integração e informação sobre riscos ocupacionais, dirigido aos riscos inventariados no PGR do estabelecimento. NÃO substitui as capacitações específicas exigidas para trabalho em altura (NR-35), espaços confinados (NR-33) e inflamáveis e combustíveis (NR-20, conforme a classe da instalação e a função do trabalhador), nem o controle específico da exposição ocupacional ao benzeno."
  },
  "Integração SST (Reciclagem)": {
    "nr": "NR-01",
    "titulo": "CERTIFICADO DE RECICLAGEM DA INTEGRAÇÃO",
    "sigla": "Integração (Reciclagem)",
    "curso": "TREINAMENTO DE RECICLAGEM DA INTEGRAÇÃO EM SEGURANÇA DO TRABALHO – RISCOS OCUPACIONAIS E USO DE EPI",
    "baseLegal": "itens 1.4.1 e 1.7, e NR-06, item 6.6.1 'd', com abordagem das NR-20, NR-33 e NR-35 aplicáveis à atividade",
    "carga": "04 horas",
    "cargaLabel": "Carga horária da turma",
    "cargaOpcoes": [
      { "h": 2, "label": "02 horas" },
      { "h": 4, "label": "04 horas — reciclagem padrão" },
      { "h": 6, "label": "06 horas" }
    ],
    "validadeMeses": 24,
    "fecho": "tendo revisado os riscos ocupacionais de suas atividades e as medidas de prevenção e de uso dos equipamentos de proteção",
    "conteudo": "Reciclagem do treinamento de integração – revisão dos riscos inventariados no PGR do estabelecimento e das medidas de prevenção, à luz da NR-01, NR-06, NR-20, NR-33 e NR-35:\n\n1. NORMAS DE SEGURANÇA E RESPONSABILIDADES: Revisão das obrigações do empregador e do trabalhador; Direito de recusa diante de risco grave e iminente; Comunicação de acidentes, incidentes e condições de risco; Mudanças no processo, nos produtos e nos procedimentos desde o último treinamento.\n\n2. RISCOS QUÍMICOS – BENZENO, TOLUENO E XILENO: Revisão da FISPQ e da rotulagem GHS; Vias de absorção e efeitos à saúde; BENZENO – agente cancerígeno (LINACH, grupo 1), sem limite seguro de exposição; Proibição do uso de solventes aromáticos para limpeza da pele e de ferramentas; Proteção respiratória, higiene ocupacional e exames do PCMSO.\n\n3. INFLAMÁVEIS E COMBUSTÍVEIS (NR-20): Revisão da classificação de áreas e do controle de fontes de ignição; Atmosfera explosiva; Eletricidade estática e aterramento; Permissão de Trabalho a frio e a quente; Vazamentos e derramamentos – ações imediatas; Plano de Resposta a Emergências da instalação.\n\n4. RISCOS FÍSICOS – RUÍDO: Revisão da PAIR, do uso correto e da conservação do protetor auditivo, do Programa de Conservação Auditiva e das audiometrias.\n\n5. RISCOS ERGONÔMICOS: Revisão de levantamento e transporte de cargas, esforço físico, movimentos repetitivos de membros superiores, posições estáticas, pausas e postura; Sinais e sintomas precoces – a quem comunicar.\n\n6. FATORES DE RISCO PSICOSSOCIAIS: Organização do trabalho e autonomia; Canais de comunicação e participação; Prevenção e combate ao assédio e a outras formas de violência no trabalho.\n\n7. RISCOS DE ACIDENTES: Queda de mesmo nível – organização, limpeza e sinalização; Trabalho em altura – reconhecimento do risco e restrição ao trabalhador capacitado conforme a NR-35; Espaços confinados – entrada PROIBIDA sem Permissão de Entrada e Trabalho e sem capacitação conforme a NR-33.\n\n8. EPI E EPC: Revisão da seleção por risco, do CA e da validade, do uso, guarda, conservação, higienização, inspeção e substituição dos equipamentos.\n\n9. EMERGÊNCIAS: Revisão do alarme, das rotas de fuga, do ponto de encontro, do combate a princípio de incêndio e do acionamento do socorro.\n\n10. ANÁLISE DOS ACIDENTES E QUASE-ACIDENTES OCORRIDOS NO PERÍODO E LIÇÕES APRENDIDAS.\n\nOBS: Treinamento de integração e informação sobre riscos ocupacionais, dirigido aos riscos inventariados no PGR do estabelecimento. NÃO substitui as capacitações específicas exigidas para trabalho em altura (NR-35), espaços confinados (NR-33) e inflamáveis e combustíveis (NR-20, conforme a classe da instalação e a função do trabalhador), nem o controle específico da exposição ocupacional ao benzeno."
  }
};
