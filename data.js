// Peças: turbinas, intercoolers, bicos e bombas vieram da pesquisa; "es" marca o que é estimado.
window.PECAS=[
{ "c": "turbina", "m": "Auto Avionics", "n": "A1000 .25M", "pr": 1950.0, "ok": [ "Uno Turbo", "Gol"
], "up": "Enche muito rápido em baixa rotação", "dn": "Satura cedo em alta rotação", "mx": 140, "rl": 0, "i": 1},
{ "c": "turbina", "m": "Auto Avionics", "n": "A1001 .35M", "pr": 2137.0, "ok": [ "Uno Turbo", "Gol"
], "up": "Boa resposta para motores pequenos de rua", "dn": "Restringe o fluxo em giros altos", "mx": 190, "rl": 0, "i": 2},
{ "c": "turbina", "m": "Auto Avionics", "n": "A240 .48 Pulsativa", "pr": 1852.0, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo"
], "up": "Enchimento progressivo com caixa pulsativa", "dn": "Aquece mais em alta pressão contínua", "mx": 250, "rl": 0, "es": "potência", "i": 3},
{ "c": "turbina", "m": "Auto Avionics", "n": "A240 .63 Pulsativa", "pr": 1852.0, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Opala"
], "up": "Segura bem o fôlego em rotações médias e altas", "dn": "Demora um pouco mais a encher em baixa", "mx": 295, "rl": 0, "i": 4},
{ "c": "turbina", "m": "Master Power", "n": "R4449 .42/.48", "pr": 2600, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Marea Turbo"
], "up": "Refrigeração a água e óleo aumenta a durabilidade", "dn": "Exige adaptação das linhas de água", "mx": 360, "rl": 0, "es": "preço", "i": 5},
{ "c": "turbina", "m": "Master Power", "n": "RB4449-2 Roletada", "pr": 5200, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Uno Turbo"
], "up": "Enche muito mais rápido por ser roletada", "dn": "Preço bem mais alto que a versão mancalizada", "mx": 360, "rl": 1, "es": "preço", "i": 6},
{ "c": "turbina", "m": "Master Power", "n": "R474-3 Performance .50/.63", "pr": 3168.93, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Opala", "Civic Si"
], "up": "Boa estabilidade térmica em alta carga", "dn": "Mais lag em motores 1.6 ou 1.8 originais", "mx": 420, "rl": 0, "es": "potência", "i": 7},
{ "c": "turbina", "m": "Master Power", "n": "R595-9 Performance .58/.70", "pr": 4349.8, "ok": [ "Opala", "Maverick", "Marea Turbo", "Supra Mk4", "Skyline R34"
], "up": "Suporta até 650 hp com estabilidade", "dn": "Demora a encher em motores de baixa cilindrada", "mx": 650, "rl": 0, "i": 8},
{ "c": "turbina", "m": "BorgWarner", "n": "AirWerks S300SX-R SuperCore", "pr": 5582.69, "ok": [ "Opala", "Maverick", "Supra Mk4", "Skyline R34"
], "up": "Potencial de até 950 hp com rotor billet", "dn": "Vem sem a carcaça quente (comprada à parte)", "mx": 950, "rl": 0, "i": 9},
{ "c": "turbina", "m": "Garrett", "n": "GTX3071R Gen II", "pr": 14377.98, "ok": [ "Golf 1.8T", "Civic Si", "Marea Turbo", "Supra Mk4", "Skyline R34"
], "up": "Enchimento muito rápido com rolamentos cerâmicos", "dn": "Custo de aquisição muito elevado", "mx": 650, "rl": 1, "i": 10},
{ "c": "turbina", "m": "Garrett", "n": "GTX3076R Gen II", "pr": 19394.98, "ok": [ "Golf 1.8T", "Civic Si", "Marea Turbo", "Supra Mk4", "Skyline R34"
], "up": "Entrega até 750 hp com ótima estabilidade", "dn": "Caixa quente 1.06 aumenta o lag em baixa", "mx": 750, "rl": 1, "i": 11},
{ "c": "intercooler", "m": "Universal", "n": "Frontal Bar & Plate 550x180x65mm", "pr": 285.99, "ok": [ "Gol", "Uno Turbo", "Golf 1.8T"
], "up": "Muito barato e fácil de adaptar na dianteira", "dn": "Eficiência térmica inferior a marcas nacionais", "ef": 0.56, "mx": 370, "kg": 3.9, "d": "550x180x65", "es": "potência", "i": 12},
{ "c": "intercooler", "m": "Metal Horse", "n": "Street 2-1/2\" Pequeno (MHIC-1)", "pr": 1199.99, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Uno Turbo"
], "up": "Suporta picos de pressão sem estufar", "dn": "Peso razoável na dianteira (5,9 kg)", "ef": 0.72, "mx": 450, "kg": 5.9, "d": "710x190x63.5", "i": 13},
{ "c": "intercooler", "m": "Metal Horse", "n": "Racing 3\" Grande Core 4\" (MHIC-5)", "pr": 2799.99, "ok": [ "Opala", "Maverick", "Supra Mk4", "Skyline R34"
], "up": "Vazão de até 1300 CFM para alta potência", "dn": "Muito grande, exige cortes no para-choque", "ef": 0.91, "mx": 1360, "kg": 14.0, "d": "780x300x100", "es": "potência", "i": 14},
{ "c": "intercooler", "m": "SPA Turbo", "n": "Ar/Ar 610x160x52mm", "pr": 1450, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Civic Si"
], "up": "Muito leve (3 kg seco) e não pesa a frente", "dn": "Exige adaptação na pressurização", "ef": 0.61, "mx": 600, "kg": 3.0, "d": "610x160x52", "es": "preço", "i": 15},
{ "c": "intercooler", "m": "SPA Turbo", "n": "Ar/Ar 460x154x90mm Bar & Plate", "pr": 1550, "ok": [ "Gol", "Uno Turbo", "Golf 1.8T"
], "up": "Espessura de 90 mm cabe em frentes mais estreitas", "dn": "Mais pesado que a versão Tube & Fin", "ef": 0.65, "mx": 600, "kg": 4.8, "d": "460x154x90", "es": "preço", "i": 16},
{ "c": "intercooler", "m": "SPA Turbo", "n": "Universal 510x235x50mm Tube & Fin", "pr": 1900, "ok": [ "Opala", "Maverick", "Supra Mk4", "Skyline R34", "Marea Turbo"
], "up": "Suporta de 600 a 800 hp com baixo peso", "dn": "Aletas mais finas e sensíveis a pedras", "ef": 0.64, "mx": 800, "kg": 4.3, "d": "510x235x50", "es": "preço", "i": 17},
{ "c": "intercooler", "m": "Super Cooler", "n": "Frontal Audi A3 / Golf 1.8 20V Turbo", "pr": 1821.6, "ok": [ "Golf 1.8T"
], "up": "Instalação direta no Golf 1.8T sem cortes pesados", "dn": "Específico para plataforma A3/Golf MK4", "ef": 0.66, "mx": 380, "kg": 3.9, "d": "600x170x64", "es": "potência", "i": 18},
{ "c": "bicos", "m": "Siemens Deka", "n": "60 lbs/h Alta Impedância", "pr": 290, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Uno Turbo"
], "up": "Liga direto na ECU sem driver Peak and Hold", "dn": "Vazão limitada para projetos fortes no etanol", "cc": 630, "es": "preço", "i": 19},
{ "c": "bicos", "m": "Bosch", "n": "80 lbs/h EV14 (0280158209)", "pr": 370.0, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Civic Si"
], "up": "Funciona em gasolina, etanol e metanol", "dn": "Exige limpeza com gasolina após uso de metanol", "cc": 840, "i": 20},
{ "c": "bicos", "m": "Bosch", "n": "158 lbs/h Alta Impedância EV14", "pr": 739.0, "ok": [ "Gol", "Golf 1.8T", "Opala", "Maverick", "Supra Mk4", "Skyline R34"
], "up": "Altíssima vazão sem exigir módulo externo", "dn": "Risco de calço hidráulico se mal acertado", "cc": 1660, "i": 21},
{ "c": "bicos", "m": "Bosch", "n": "160 lbs/h EV14 Long (0280158827)", "pr": 664.05, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Opala", "Supra Mk4", "Skyline R34"
], "up": "Entrega 1700 cc/min @ 3 bar em alta impedância", "dn": "Projeto original para GNV exige acerto fino", "cc": 1700, "i": 22},
{ "c": "bicos", "m": "FuelTech", "n": "FT Injector 125 lb/h GEN3", "pr": 999.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Marea Turbo", "Supra Mk4", "Skyline R34"
], "up": "Dead-time curto e marcha lenta muito precisa", "dn": "Preço elevado por unidade", "cc": 1312, "i": 23},
{ "c": "bicos", "m": "FuelTech", "n": "FT Injector 170 lb/h Curto EV6", "pr": 1099.0, "ok": [ "Civic Si", "Golf 1.8T", "Supra Mk4", "Skyline R34"
], "up": "Alta precisão em grandes volumes de combustível", "dn": "Custo muito alto para jogo completo (4, 6 ou 8 un.)", "cc": 1785, "i": 24},
{ "c": "bicos", "m": "FuelTech", "n": "FT Injector 240 lb/h Alta Impedância", "pr": 1139.05, "ok": [ "Gol", "Opala", "Maverick", "Supra Mk4", "Skyline R34"
], "up": "Vazão de pista sem precisar de módulo Peak and Hold", "dn": "Muito caro para projetos de rua", "cc": 2520, "i": 25},
{ "c": "bomba", "m": "Dinâmica Bombas", "n": "GTI 8 Bar Externa", "pr": 375.0, "ok": [ "Gol", "Uno Turbo", "Opala", "Maverick"
], "up": "Barata e fácil de instalar em linha externa", "dn": "Fica fraca em altas pressões de turbo acima de 1,5 bar", "lh": 180, "i": 26},
{ "c": "bomba", "m": "Dinâmica Bombas", "n": "GTI 12 Bar Externa 220 L/h", "pr": 350.0, "ok": [ "Gol", "Uno Turbo", "Opala", "Maverick"
], "up": "Bom fluxo de entrada para turbo ou nitro", "dn": "Conexões por mangueira limitam acabamento racing", "lh": 220, "i": 27},
{ "c": "bomba", "m": "Dinâmica Bombas", "n": "GTI 12 Bar Externa Niples AN", "pr": 589.0, "ok": [ "Gol", "Opala", "Maverick", "Marea Turbo"
], "up": "Já vem com niples AN para linha de combustível segura", "dn": "Vazão de 230 l/h exige dupla de bombas em alta potência", "lh": 230, "i": 28},
{ "c": "bomba", "m": "Dinâmica Bombas", "n": "Refil 535 L/h E85 Interna", "pr": 850.0, "ok": [ "Golf 1.8T", "Civic Si", "Marea Turbo", "Supra Mk4", "Skyline R34"
], "up": "Altíssima vazão por preço acessível", "dn": "Exige adaptação elétrica e no copo do tanque", "lh": 535, "i": 29},
{ "c": "bomba", "m": "Bosch", "n": "Performance In-Tank 5 Bar (0580454128)", "pr": 520.0, "ok": [ "Gol", "Golf 1.8T", "Marea Turbo", "Civic Si"
], "up": "Qualidade OEM silenciosa dentro do tanque", "dn": "Vazão cai para 187 l/h a 5 bar", "lh": 220, "i": 30},
{ "c": "bomba", "m": "Bosch", "n": "FP 38 EVO 360 L/h", "pr": 655.0, "ok": [ "Golf 1.8T", "Civic Si", "Marea Turbo", "Gol"
], "up": "Corpo de 38 mm facilita encaixe em copos originais", "dn": "Pode sobrecarregar o retorno original do tanque", "lh": 360, "i": 31},
{ "c": "bomba", "m": "Campeão Racing", "n": "Black Cat 420 L/h Externa", "pr": 890.0, "ok": [ "Gol", "Opala", "Maverick", "Marea Turbo"
], "up": "Empurra mais de 500 cv no etanol sem corroer", "dn": "Alta amperagem exige reforço na fiação elétrica", "lh": 420, "i": 32},
{ "c": "bomba", "m": "AEM", "n": "340 L/h E85 In-Tank", "pr": 1234.05, "ok": [ "Civic Si", "Golf 1.8T", "Supra Mk4", "Skyline R34"
], "up": "Encaixe direto no Civic Si com alta durabilidade", "dn": "Preço mais alto que concorrentes nacionais de mesma vazão", "lh": 340, "i": 33},
{ "c": "bomba", "m": "Walbro", "n": "F90000267 450 L/h E85 In-Tank", "pr": 1359.9, "ok": [ "Golf 1.8T", "Civic Si", "Supra Mk4", "Skyline R34"
], "up": "Referência em durabilidade com etanol/E85", "dn": "Corpo inferior largo pode exigir modificação no copo", "lh": 450, "i": 34},
{ "c": "bomba", "m": "Walbro", "n": "F90000295 535 L/h E85 In-Tank", "pr": 1389.9, "ok": [ "Golf 1.8T", "Civic Si", "Supra Mk4", "Skyline R34"
], "up": "Suporta mais de 900 cv com baixo consumo de corrente", "dn": "Não possui válvula de retenção integrada", "lh": 535, "i": 35},
{ "c": "escape", "m": "", "n": "Escape 2,5\" com abafador", "pr": 1400, "ok": [], "up": "Respira melhor em alta", "dn": "Mais barulho", "es": "tudo", "ex": 1, "i": 36},
{ "c": "escape", "m": "", "n": "Escape 3\" direto, coletor tubular", "pr": 3600, "ok": [], "up": "Maior ganho em alta", "dn": "Muito barulho, só pista", "es": "tudo", "ex": 2, "i": 37},
{ "c": "comando", "m": "", "n": "Comando esportivo", "pr": 1300, "ok": [], "up": "Mais giro e força em alta", "dn": "Perde força em baixa", "es": "tudo", "cam": 1, "i": 38},
{ "c": "comando", "m": "", "n": "Comando de pista", "pr": 2600, "ok": [], "up": "Muito mais giro", "dn": "Marcha lenta ruim e fraco em baixa", "es": "tudo", "cam": 2, "i": 39},
{ "c": "internos", "m": "", "n": "Bielas forjadas", "pr": 2800, "ok": [], "up": "Segura mais torque", "dn": "Ainda com pistão original", "es": "tudo", "fm": 1.45, "i": 40},
{ "c": "internos", "m": "", "n": "Pistões e bielas forjados", "pr": 6500, "ok": [], "up": "Aguenta turbo forte", "dn": "Exige abrir o motor", "es": "tudo", "fm": 2.3, "i": 41},
{ "c": "internos", "m": "", "n": "Conjunto de pista completo", "pr": 14500, "ok": [], "up": "Feito para arrancada", "dn": "Caro e exige revisão", "es": "tudo", "fm": 3.6, "i": 42},
{ "c": "embreagem", "m": "", "n": "Disco orgânico reforçado", "pr": 900, "ok": [], "up": "Conforto de original", "dn": "Limite de torque modesto", "es": "tudo", "tq": 1.5, "i": 43},
{ "c": "embreagem", "m": "", "n": "Cerâmica 6 pastilhas", "pr": 1700, "ok": [], "up": "Segura motor turbo", "dn": "Pedal duro e engate seco", "es": "tudo", "tq": 2.4, "i": 44},
{ "c": "embreagem", "m": "", "n": "Multidisco", "pr": 6800, "ok": [], "up": "Torque de competição", "dn": "Difícil no uso de rua", "es": "tudo", "tq": 5, "i": 45},
{ "c": "pneus", "m": "", "n": "Pneu esportivo de rua", "pr": 1900, "ok": [], "up": "Aderência melhor no dia a dia", "dn": "Ainda patina com turbo", "es": "tudo", "mu": 1.15, "i": 46},
{ "c": "pneus", "m": "", "n": "Semi-slick", "pr": 3400, "ok": [], "up": "Ótima aderência a quente", "dn": "Desgasta rápido", "es": "tudo", "mu": 1.3, "i": 47},
{ "c": "pneus", "m": "", "n": "Drag radial", "pr": 5200, "ok": [], "up": "Largada muito mais forte", "dn": "Ruim na chuva", "es": "tudo", "mu": 1.5, "i": 48},
{ "c": "pneus", "m": "", "n": "Slick de arrancada", "pr": 7900, "ok": [], "up": "Aderência máxima", "dn": "Proibido na rua", "es": "tudo", "mu": 1.75, "i": 49},
{ "c": "suspensao", "m": "", "n": "Molas esportivas", "pr": 900, "ok": [], "up": "Carro mais baixo e firme", "dn": "Sem regulagem", "es": "tudo", "tw": 1.06, "al": -35, "ty": "molas", "i": 50},
{ "c": "suspensao", "m": "", "n": "Suspensão de rosca", "pr": 2400, "ok": [], "up": "Altura regulável", "dn": "Dura em piso ruim", "es": "tudo", "tw": 1.12, "al": -90, "ty": "rosca", "i": 51},
{ "c": "suspensao", "m": "", "n": "Coilover com ajuste de carga", "pr": 7200, "ok": [], "up": "Acerta a largada no detalhe", "dn": "Exige acerto", "es": "tudo", "tw": 1.22, "al": -90, "ty": "coilover", "i": 52},
{ "c": "suspensao", "m": "", "n": "Suspensão a ar", "pr": 6300, "ok": [], "up": "Muda a altura na hora", "dn": "Pesada", "es": "tudo", "tw": 1.02, "al": -120, "kg": 18, "ty": "ar", "i": 53},
{ "c": "rodas", "m": "", "n": "Aro 15 liga leve", "pr": 1900, "ok": [], "up": "Menos peso na roda", "dn": "Visual discreto", "es": "tudo", "kg": -8, "i": 54},
{ "c": "rodas", "m": "", "n": "Aro 17 esportiva", "pr": 3600, "ok": [], "up": "Visual e pneu mais baixo", "dn": "Um pouco mais pesada", "es": "tudo", "kg": 5, "i": 55},
{ "c": "rodas", "m": "", "n": "Aro 15 forjada de arrancada", "pr": 8900, "ok": [], "up": "Muito leve", "dn": "Cara", "es": "tudo", "kg": -18, "i": 56},
{ "c": "alivio", "m": "", "n": "Bancos concha", "pr": 1800, "ok": [], "up": "Menos peso, melhor apoio", "dn": "Menos conforto", "es": "tudo", "kg": -28, "i": 57},
{ "c": "alivio", "m": "", "n": "Interior aliviado", "pr": 900, "ok": [], "up": "Barato e eficiente", "dn": "Barulho e calor", "es": "tudo", "kg": -60, "i": 58},
{ "c": "alivio", "m": "", "n": "Interior aliviado e peças em fibra", "pr": 9500, "ok": [], "up": "Tira muito peso", "dn": "Perde o acabamento", "es": "tudo", "kg": -140, "i": 59},
{ "c": "diferencial", "m": "", "n": "Relação curta e regulável", "pr": 2900, "ok": [], "up": "Escolhe a relação para cada pista", "dn": "Perde velocidade final", "es": "tudo", "rg": 1, "i": 60},
{ "c": "injecao", "m": "FuelTech", "n": "FT300", "pr": 1990.0, "ok": [ "Gol", "Uno Turbo", "Opala", "Maverick"
], "up": "Excelente custo-benefício para carros turbo de entrada", "dn": "Poucas saídas de injeção e entradas para sensores extras", "nv": 2, "tl": 0, "cn": 19, "sb": 2, "si": 5, "i": 61},
{ "c": "injecao", "m": "Injepro", "n": "S3000 V2", "pr": 2590.0, "ok": [ "Gol", "Opala", "Maverick", "Uno Turbo", "Marea Turbo"
], "up": "Controla ignição sequencial até 6 cilindros com bom preço", "dn": "Visor simples limita visualização como painel de instrumentos", "nv": 2, "tl": 0, "cn": 34, "sb": 3, "si": 8, "i": 62},
{ "c": "injecao", "m": "Injepro", "n": "T3000", "pr": 2773.0, "ok": [ "Gol", "Opala", "Maverick", "Uno Turbo", "Marea Turbo"
], "up": "Funciona como painel digital exibindo RPM, marcha e velocidade", "dn": "Número reduzido de entradas e saídas (7 entradas / 11 saídas)", "nv": 2, "tl": 0, "cn": 0, "sb": 0, "si": 6, "i": 63},
{ "c": "injecao", "m": "Pandoo", "n": "ProInject", "pr": 2632.0, "ok": [ "Gol", "Opala", "Maverick", "Uno Turbo", "Marea Turbo"
], "up": "Inclui PowerShift e 3-step para arrancada", "dn": "Recursos avançados de pista mais limitados que linhas topo", "nv": 1, "tl": 0, "cn": 0, "sb": 0, "si": 0, "i": 64},
{ "c": "injecao", "m": "Octtane", "n": "T1S G3", "pr": 4240.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si"
], "up": "Controla borboleta eletrônica (Drive-by-Wire) e motor de passo", "dn": "Voltada para rua, sem controles avançados de tração de pista", "nv": 1, "tl": 0, "cn": 0, "sb": 0, "si": 0, "i": 65},
{ "c": "injecao", "m": "FuelTech", "n": "FT450 SFI", "pr": 4390.0, "ok": [ "Gol", "Opala", "Maverick", "Uno Turbo", "Marea Turbo"
], "up": "Super leve (270 g) com BoostController e controle de tração integrados", "dn": "Não controla borboleta eletrônica", "nv": 2, "tl": 4.3, "cn": 0, "sb": 10, "si": 5, "i": 66},
{ "c": "injecao", "m": "Injepro", "n": "T4K", "pr": 4990.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Marea Turbo"
], "up": "Condicionador de sonda banda larga já integrado na ECU", "dn": "Injeção sequencial limitada a até 4 cilindros", "nv": 2, "tl": 5.0, "cn": 0, "sb": 0, "si": 0, "i": 67},
{ "c": "injecao", "m": "Injepro", "n": "T5K", "pr": 5390.0, "ok": [ "Golf 1.8T", "Civic Si", "Marea Turbo", "Supra Mk4", "Skyline R34"
], "up": "Injeção e ignição sequenciais para até 8 cilindros", "dn": "Chicote vendido separadamente eleva o custo final", "nv": 2, "tl": 5.0, "cn": 0, "sb": 0, "si": 0, "i": 68},
{ "c": "injecao", "m": "FuelTech", "n": "FT550 SFI", "pr": 8350.0, "ok": [ "Golf 1.8T", "Civic Si", "Marea Turbo", "Supra Mk4", "Skyline R34", "Opala", "Maverick"
], "up": "Acelerômetro, giroscópio e GearController integrados", "dn": "Não possui LEDs físicos de shift light na carcaça", "nv": 2, "tl": 4.3, "cn": 0, "sb": 24, "si": 12, "i": 69},
{ "c": "injecao", "m": "Injepro", "n": "T10000", "pr": 8596.0, "ok": [ "Supra Mk4", "Skyline R34", "Civic Si", "Golf 1.8T", "Opala", "Maverick"
], "up": "Shift-lights progressivos integrados e leitor de sonda banda larga interno", "dn": "Instalação elétrica complexa com 68 vias", "nv": 2, "tl": 5.0, "cn": 80, "sb": 16, "si": 9, "i": 70},
{ "c": "injecao", "m": "FuelTech", "n": "FT600 SFI", "pr": 13190.0, "ok": [ "Supra Mk4", "Skyline R34", "Civic Si", "Golf 1.8T", "Opala", "Maverick"
], "up": "Carcaça em alumínio blindada com barra de 10 LEDs de shift light", "dn": "Preço elevado para projetos amadores", "nv": 2, "tl": 4.3, "cn": 0, "sb": 32, "si": 16, "i": 71},
{ "c": "injecao", "m": "FuelTech", "n": "FT700 PLUS", "pr": 29900.0, "ok": [ "Supra Mk4", "Skyline R34", "Civic Si", "Golf 1.8T", "Opala", "Maverick"
], "up": "Substitui todo o painel original com tela de 12,3\", GPS e 64 GB de memória", "dn": "Custo altíssimo voltado a equipes de competição", "nv": 2, "tl": 12.3, "cn": 1024, "sb": 32, "si": 34, "i": 72},
{ "c": "comando", "m": "Kuir Performance", "n": "VW AP 276° Hidráulico", "pr": 1119.0, "ok": [ "Gol"
], "up": "Aumenta potência em médias e altas sem exigir troca de tuchos", "dn": "Perde um pouco de força abaixo de 1.500 rpm", "fx": 1, "du": 276, "lv": 0, "cam": 0.84, "nt": "Feito para o AP 8 válvulas: neste GTI 16V exige trocar o cabeçote.", "i": 73},
{ "c": "comando", "m": "Kuir Performance", "n": "VW AP 288° Mecânico Turbo", "pr": 1339.0, "ok": [ "Gol"
], "up": "Empurra forte até 8.000 rpm em motores AP turbo", "dn": "Marcha lenta bastante irregular no trânsito", "fx": 1, "du": 288, "lv": 0, "cam": 1.23, "tb": 1, "nt": "Feito para o AP 8 válvulas: neste GTI 16V exige trocar o cabeçote.", "i": 74},
{ "c": "comando", "m": "SamCams", "n": "027 312° Tucho Mecânico VW AP", "pr": 1900, "ok": [ "Gol"
], "up": "Levante de 14 mm maximiza o enchimento em alta rotação", "dn": "Praticamente inutilizável em baixa rotação na rua", "fx": 1, "du": 312, "lv": 14.0, "cam": 2.0, "nt": "Feito para o AP 8 válvulas: neste GTI 16V exige trocar o cabeçote.", "es": "preço", "i": 75},
{ "c": "comando", "m": "Kuir Performance", "n": "Opala 4cc/6cc 298° Simétrico", "pr": 2124.28, "ok": [ "Opala"
], "up": "Levante de 15 mm entrega forte potência em pista", "dn": "Marcha lenta muito embaralhada e vácuo baixo", "fx": 1, "du": 298, "lv": 15.0, "cam": 1.55, "lb": 6, "i": 76},
{ "c": "comando", "m": "Comp Cams", "n": "SS-2 273°x286° Opala 6cc", "pr": 3996.27, "ok": [ "Opala"
], "up": "Perfil clássico americano para 6 cilindros aspirado forte", "dn": "Custo elevado por ser importado", "fx": 1, "du": 286, "lv": 0, "cam": 1.16, "lb": 6, "i": 77},
{ "c": "comando", "m": "Crower", "n": "Turbo TCS7 280°x268° Opala 6cc", "pr": 5500.0, "ok": [ "Opala"
], "up": "Lob center de 114° evita perda de pressão de turbo pelo escape", "dn": "Preço alto", "fx": 1, "du": 280, "lv": 14.35, "cam": 0.97, "tb": 1, "lb": 6, "i": 78},
{ "c": "comando", "m": "Bullet Cams", "n": "Turbo TCS7 278°x261° Opala 6cc", "pr": 5800.0, "ok": [ "Opala"
], "up": "Desloca a faixa útil até 7.500 rpm sob pressão de turbo", "dn": "Motor fica vazio abaixo de 3.500 rpm", "fx": 1, "du": 278, "lv": 14.35, "cam": 0.9, "tb": 1, "lb": 6, "i": 79},
{ "c": "comando", "m": "Carlini Competizione", "n": "Fiat Marea Fivetech 2.0/2.4 20V", "pr": 7482.0, "ok": [ "Marea Turbo"
], "up": "Desenvolvido sob medida para o 5 cilindros 20V", "dn": "Custo muito elevado", "fx": 1, "du": 0, "lv": 0, "cam": 1.1, "sh": 2, "es": "efeito no motor", "i": 80},
{ "c": "comando", "m": "Carlini Competizione", "n": "VW/Audi 1.8 20V Billet", "pr": 8227.0, "ok": [ "Golf 1.8T"
], "up": "Aumenta drasticamente a eficiência volumétrica do 20V turbo", "dn": "Preço muito alto", "fx": 1, "du": 0, "lv": 0, "cam": 1.1, "sh": 2, "es": "efeito no motor", "i": 81},
{ "c": "embreagem", "m": "Volkmann", "n": "Kit 980 lbs (350 cv)", "pr": 699.75, "ok": [ "Gol"
], "up": "Preço acessível para preparações turbo leves de rua", "dn": "Patina acima de 350 cv em arrancadas fortes", "fx": 1, "tk": 44, "ps": 6, "es": "torque", "i": 82},
{ "c": "embreagem", "m": "Displatec", "n": "HD Street Light", "pr": 859.0, "ok": [ "Gol"
], "up": "Saída macia sem trepidação como embreagem original", "dn": "Não aguenta largadas agressivas com pneu aderente", "fx": 1, "tk": 35, "ps": 0, "es": "torque", "i": 83},
{ "c": "embreagem", "m": "Displatô", "n": "Cerâmica Platô 980 lbs 4 Pastilhas", "pr": 900.0, "ok": [ "Gol"
], "up": "Acoplamento rápido nas trocas de marcha", "dn": "Trepida em saídas lentas de rampa ou garagem", "fx": 1, "tk": 43, "ps": 4, "es": "torque", "i": 84},
{ "c": "embreagem", "m": "Ceramic Power", "n": "Cerâmica Platô 980 lbs 6 Pastilhas", "pr": 1090.0, "ok": [ "Gol"
], "up": "Segura até 350 cv com pedal relativamente confortável", "dn": "Limita projetos acima de 350 cv", "fx": 1, "tk": 46, "ps": 6, "es": "torque", "i": 85},
{ "c": "embreagem", "m": "Displatec", "n": "Cerâmica 2.0 8V até 350 cv", "pr": 1190.0, "ok": [ "Gol"
], "up": "Evita patinação nas puxadas fortes em segunda e terceira marcha", "dn": "Exige maior esforço no pedal esquerdo", "fx": 1, "tk": 45, "ps": 6, "es": "torque", "i": 86},
{ "c": "embreagem", "m": "Ceramic Power", "n": "Cerâmica Pedal Leve", "pr": 1590.0, "ok": [ "Opala"
], "up": "Geometria de platô mantém o pedal leve mesmo com alta carga", "dn": "Saídas bruscas exigem cuidado com o diferencial original", "fx": 1, "tk": 80, "ps": 6, "es": "torque", "i": 87},
{ "c": "suspensao", "m": "Tebão", "n": "Suspensão a Rosca Sport Pro", "pr": 1585.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Uno Turbo"
], "up": "Permite baixar o centro de gravidade com ajuste manual de altura", "dn": "Sem regulagem de carga hidráulica dos amortecedores", "fx": 1, "es": "efeito", "ty": "rosca", "tw": 1.12, "al": -90, "i": 88},
{ "c": "suspensao", "m": "Tebão", "n": "Suspensão a Rosca Slim Pro", "pr": 1685.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Uno Turbo"
], "up": "Molas mais finas aumentam o espaço interno para rodas e pneus largos", "dn": "Curso de trabalho reduzido em altura muito baixa", "fx": 1, "es": "efeito", "ty": "rosca", "tw": 1.1, "al": -115, "i": 89},
{ "c": "suspensao", "m": "Strange", "n": "Amortecedor Coilover 19\" Chevette / Gol / Opala", "pr": 3241.0, "ok": [ "Gol", "Opala"
], "up": "Permite controlar a transferência de peso na largada ajustando a carga", "dn": "Vendido sem molas e exige suporte adaptado", "fx": 1, "es": "efeito", "ty": "coilover", "tw": 1.21, "al": -70, "i": 90},
{ "c": "suspensao", "m": "Tebão", "n": "Kit Suspensão a Ar Pro", "pr": 3685.0, "ok": [ "Gol", "Golf 1.8T", "Opala", "Civic Si"
], "up": "Ajusta a altura instantaneamente para subir rampas ou baixar na pista", "dn": "Adiciona peso extra de compressor, cilindro e mangueiras", "fx": 1, "es": "efeito", "ty": "ar", "tw": 1.02, "al": -120, "kg": 18, "i": 91},
{ "c": "suspensao", "m": "Impacto Suspensões", "n": "Coil Over Completo Gol G1 / G2 Track-Day", "pr": 5122.0, "ok": [ "Gol"
], "up": "Calibragem específica para controle de rolagem e transferência de peso", "dn": "Suspensão firme transmite imperfeições do piso", "fx": 1, "es": "efeito", "ty": "coilover", "tw": 1.26, "al": -85, "i": 92},
{ "c": "cambio", "m": "Poke Parts", "n": "Alavanca + Trambulador Engate Rápido", "pr": 259.0, "ok": [ "Gol"
], "up": "Reduz o curso da alavanca para trocas mais ágeis na arrancada", "dn": "Não aumenta a resistência das engrenagens originais", "fx": 1, "es": "limite de torque e troca", "gs": 0.82, "cx": 1, "im": "alavanca", "i": 93},
{ "c": "cambio", "m": "BF Câmbios", "n": "Conjunto 3ª Marcha Forjada 1.20 Sincronizada", "pr": 1090.0, "ok": [ "Gol"
], "up": "Reforça a marcha que mais quebra nos carros AP turbo de rua", "dn": "Deixa 1ª, 2ª e 4ª marchas originais vulneráveis", "fx": 1, "es": "limite de torque e troca", "gv": { "3": 1.2}, "cx": 1.15, "im": "par", "i": 94},
{ "c": "cambio", "m": "BF Câmbios", "n": "Conjunto 4ª Marcha Forjada 0.89 Engate Rápido", "pr": 1490.0, "ok": [ "Gol"
], "up": "Permite passar a 4ª marcha sem tirar o pé em alta rotação", "dn": "Dá tranco seco no engate por não ter sincronizador", "fx": 1, "es": "limite de torque e troca", "gv": { "4": 0.89}, "gs": 0.9, "cx": 1.1, "im": "par", "i": 95},
{ "c": "cambio", "m": "Prize", "n": "Eixo Piloto Forjado Caixa Dodge", "pr": 1499.0, "ok": [ "Opala"
], "up": "Elimina a quebra do eixo piloto em Opalas preparados", "dn": "Requer adaptação de capa seca e embreagem", "fx": 1, "es": "limite de torque e troca", "cx": 1.6, "im": "eixo", "i": 96},
{ "c": "cambio", "m": "BF Câmbios", "n": "Eixo Primário Forjado 1ª e 2ª 16V 2.77-1.69", "pr": 3399.0, "ok": [ "Gol"
], "up": "Aguenta largadas violentas com pneu slick sem torcer o eixo", "dn": "Alongamento da 1ª dificulta manobras lentas e rampas", "fx": 1, "es": "limite de torque e troca", "gv": { "1": 2.77, "2": 1.69}, "gs": 0.8, "cx": 1.5, "im": "eixo", "i": 97},
{ "c": "cambio", "m": "BF Câmbios", "n": "Câmbio Forjado 1ª a 4ª Estria 16V Engate Rápido", "pr": 6590.0, "ok": [ "Gol"
], "up": "Escalonamento curto mantém o motor sempre cheio nas trocas", "dn": "Zumbido constante das engrenagens na cabine", "fx": 1, "es": "limite de torque e troca", "gv": { "1": 2.77, "2": 1.69, "3": 1.2, "4": 0.89}, "gs": 0.55, "cx": 2.1, "im": "jogo", "i": 98},
{ "c": "cambio", "m": "Sapinho Câmbios", "n": "Câmbio Forjado 1ª a 4ª Engate Rápido", "pr": 8390.0, "ok": [ "Gol"
], "up": "Referência nacional de durabilidade em carros AP de arrancada", "dn": "Preço elevado", "fx": 1, "es": "limite de torque e troca", "gv": { "1": 2.77, "2": 1.69, "3": 1.2, "4": 0.89}, "gs": 0.5, "cx": 2.6, "im": "jogo", "i": 99},
{ "c": "cambio", "m": "Tremec", "n": "T5 5 Marchas", "pr": 28490.0, "ok": [ "Maverick"
], "up": "Adiciona 5ª marcha overdrive e reduz peso frente ao câmbio de ferro", "dn": "Exige adaptação de capa seca, travessa e cardan", "fx": 1, "es": "relações, limite e troca", "gv": { "1": 2.95, "2": 1.94, "3": 1.34, "4": 1, "5": 0.63}, "gs": 0.88, "im": "caixa", "cx": 0.85, "kg": -15, "i": 100},
{ "c": "cambio", "m": "Tremec", "n": "T5 5 Marchas", "pr": 39950.0, "ok": [ "Opala"
], "up": "Moderniza completamente a dirigibilidade e escalonamento do Opala", "dn": "Custo muito elevado no Brasil", "fx": 1, "es": "relações, limite e troca", "gv": { "1": 2.95, "2": 1.94, "3": 1.34, "4": 1, "5": 0.63}, "gs": 0.88, "im": "caixa", "cx": 1.2, "i": 101},
{ "c": "blocante", "m": "Poke Parts", "n": "Blocante de Porca Diferencial Aço Forjado", "pr": 128.7, "ok": [ "Gol"
], "up": "Solução barata para evitar que a porca do diferencial solte ou quebre", "dn": "Não é um blocante real sob alta potência", "fx": 1, "df": 1.012, "bt": "placa", "es": "efeito", "i": 102},
{ "c": "blocante", "m": "Allforge", "n": "Blocante 80% Câmbio 8V (até 500 cv)", "pr": 759.76, "ok": [ "Gol"
], "up": "Custo muito baixo para melhorar a tração nas duas rodas dianteiras", "dn": "Puxa o volante nas acelerações e esterçamentos", "fx": 1, "df": 1.05, "bt": "placa", "es": "efeito", "i": 103},
{ "c": "blocante", "m": "BF Câmbios", "n": "Blocante Torsen Estria 8V/16V", "pr": 3646.0, "ok": [ "Gol"
], "up": "Transfere torque progressivamente para a roda com mais aderência", "dn": "Perde ação se uma das rodas sair completamente do chão", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 104},
{ "c": "blocante", "m": "BF Câmbios", "n": "Blocante Torsen Fiat Marea Turbo / Tempra Turbo", "pr": 4099.0, "ok": [ "Marea Turbo"
], "up": "Elimina o destracionamento excessivo da roda interna no Marea Turbo", "dn": "Exige mão de obra especializada para ajuste de folga de coroa", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 105},
{ "c": "blocante", "m": "BF Câmbios", "n": "Blocante Torsen", "pr": 4099.0, "ok": [ "Golf 1.8T"
], "up": "Substitui os frágeis rebites do diferencial original do Golf", "dn": "Aumenta o esforço de direção sob aceleração plena", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 106},
{ "c": "blocante", "m": "BF Câmbios", "n": "Blocante Torsen 16V Forjado (1.000 cv)", "pr": 4535.0, "ok": [ "Gol"
], "up": "Suporta até 1.000 cv com tulipas estriadas 16V reforçadas", "dn": "Obriga trocar tulipas e semieixos para padrão 16V", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 107},
{ "c": "blocante", "m": "BF Câmbios", "n": "Blocante Torsen", "pr": 4680.0, "ok": [ "Civic Si"
], "up": "Suporta torque muito superior ao LSD helicoidal original do Civic Si", "dn": "Custo elevado", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 108},
{ "c": "blocante", "m": "BF Câmbios", "n": "Blocante Torsen Dana 44", "pr": 5727.0, "ok": [ "Opala", "Maverick"
], "up": "Traciona as duas rodas traseiras por igual sem discos de desgaste", "dn": "Exige adaptação de eixo Dana 44 no Opala", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 109},
{ "c": "blocante", "m": "HD4x4", "n": "Bloqueio de Diferencial Dana 44 30 Estrias", "pr": 5446.41, "ok": [ "Opala", "Maverick"
], "up": "Travamento positivo firme sob alta carga de torque", "dn": "Estalos e arraste de pneu em curvas fechadas de baixa velocidade", "fx": 1, "df": 1.1, "bt": "trava", "es": "efeito", "i": 110},
{ "c": "blocante", "m": "Performance V8", "n": "Blocante Torsen Dana 44 (800 hp)", "pr": 11641.0, "ok": [ "Maverick", "Opala"
], "up": "Forjado para suportar até 800 hp de torque bruto V8", "dn": "Peso elevado de 12 kg na massa não suspensa traseira", "fx": 1, "df": 1.08, "bt": "Torsen", "es": "efeito", "i": 111},
{ "c": "cambio", "m": "", "n": "Alavanca de curso curto", "pr": 450, "ok": [], "up": "Troca mais rápida", "dn": "Engate mais seco", "es": "tudo", "gs": 0.85, "cx": 1, "im": "alavanca", "i": 112},
{ "c": "cambio", "m": "", "n": "Engrenagens forjadas de engate rápido", "pr": 18000, "ok": [], "up": "Troca muito rápida e aguenta turbo forte", "dn": "Barulho e tranco no uso de rua", "es": "tudo", "gs": 0.55, "cx": 2.2, "im": "jogo", "i": 113},
{ "c": "blocante", "m": "", "n": "Blocante de discos", "pr": 5200, "ok": [], "up": "Traciona as duas rodas na largada", "dn": "Desgasta e pede manutenção", "es": "tudo", "df": 1.07, "bt": "placa", "i": 114},
{ "c": "nitro", "m": "Powertech", "n": "Kit 1 Fogger Seco (com garrafa)", "pr": 4820.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Uno Turbo"
], "up": "Kit nacional completo pronto para instalar em carros com ECU programável", "dn": "Garrafa de 10 lbs acaba rápido em puxadas seguidas", "fx": 1, "nx": 75, "nb": 1, "gk": 4.53, "sc": 1, "pt": 0, "kg": 12, "es": "ganho", "i": 115},
{ "c": "nitro", "m": "Powertech", "n": "Kit 05001 Power Shot 8 Cilindros com Plate", "pr": 5995.0, "ok": [ "Maverick"
], "up": "Flange (plate) instala-se facilmente sob o carburador ou TBI do V8", "dn": "Eleva a altura do conjunto de admissão sob o capô", "fx": 1, "nx": 200, "nb": 1, "gk": 4.53, "sc": 0, "pt": 1, "kg": 12, "es": "ganho", "i": 116},
{ "c": "nitro", "m": "Powertech", "n": "Kit Sportsman Fogger 4 Injetores", "pr": 6575.0, "ok": [ "Gol", "Civic Si", "Golf 1.8T", "Uno Turbo"
], "up": "Distribuição igual de nitro e combustível em cada cilindro", "dn": "Instalação complexa exigindo furação no coletor de admissão", "fx": 1, "nx": 200, "nb": 4, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "es": "ganho", "i": 117},
{ "c": "nitro", "m": "Powertech", "n": "Kit Sportsman Fogger 6 Injetores", "pr": 7970.0, "ok": [ "Opala", "Supra Mk4", "Skyline R34"
], "up": "Injeção direta individual ideal para motores 6 cilindros em linha", "dn": "Montagem trabalhosa nos 6 dutos do coletor", "fx": 1, "nx": 250, "nb": 6, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "es": "ganho", "i": 118},
{ "c": "nitro", "m": "Powertech", "n": "Kit Sportsman Fogger 8 Injetores", "pr": 8475.0, "ok": [ "Maverick"
], "up": "Máxima segurança e igualdade de mistura nos 8 cilindros do V8", "dn": "Tubulação extensa exige atenção redobrada contra vazamentos", "fx": 1, "nx": 300, "nb": 8, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "es": "ganho", "i": 119},
{ "c": "nitro", "m": "NOS", "n": "Kit Sniper 07005 1 Fogger até 150 HP", "pr": 8500.0, "ok": [ "Gol", "Golf 1.8T", "Civic Si", "Opala", "Maverick"
], "up": "Qualidade e confiabilidade padrão NOS com giclês intercambiáveis", "dn": "Custo alto por ser importado", "fx": 1, "nx": 150, "nb": 1, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "i": 120},
{ "c": "nitro", "m": "NOS", "n": "Kit Sneeky Pete 05029", "pr": 4100.0, "ok": [ "Gol", "Uno Turbo", "Golf 1.8T", "Civic Si"
], "up": "Fácil de esconder no interior do carro pelo tamanho reduzido da garrafa", "dn": "Autonomia curtíssima de gás para poucas puxadas", "fx": 1, "nx": 50, "nb": 1, "gk": 0.28, "sc": 1, "pt": 0, "kg": 4, "es": "ganho, garrafa", "i": 121},
{ "c": "nitro", "m": "Powertech", "n": "Kit Sportsman Fogger 3 Injetores", "pr": 5610.0, "ok": [ "Opala", "Supra Mk4", "Skyline R34"
], "up": "Permite alimentar cada par de cilindros nos motores 6 cilindros", "dn": "Distribuição menos precisa que 1 bico por cilindro", "fx": 1, "nx": 150, "nb": 3, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "es": "ganho", "i": 122},
{ "c": "nitro", "m": "Powertech", "n": "Kit 4 Fogger Nitro Seco", "pr": 6460.0, "ok": [ "Gol", "Uno Turbo", "Golf 1.8T", "Civic Si"
], "up": "Injeção uniforme nos 4 cilindros controlada pela injeção eletrônica", "dn": "Obriga ter ECU programável capaz de compensar o combustível no mapa", "fx": 1, "nx": 150, "nb": 4, "gk": 4.53, "sc": 1, "pt": 0, "kg": 12, "es": "ganho", "i": 123},
{ "c": "nitro", "m": "NOS", "n": "Kit 05130 1 Bico Molhado 50-150 HP", "pr": 7900, "ok": [ "Gol", "Uno Turbo", "Marea Turbo", "Golf 1.8T", "Civic Si", "Opala", "Supra Mk4", "Skyline R34"
], "up": "Excelente para ajudar a encher turbinas grandes na largada", "dn": "Garrafa vem vazia e exige estação de recarga", "fx": 1, "nx": 150, "nb": 1, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "vz": 1, "es": "preço", "i": 124},
{ "c": "nitro", "m": "NOS", "n": "Kit 4 Bicos 05030 50-150 HP", "pr": 11500, "ok": [ "Gol", "Uno Turbo", "Golf 1.8T", "Civic Si"
], "up": "Ajuste individual por cilindro garante queima segura em alta potência", "dn": "Montagem trabalhosa exigindo perfuração dos 4 dutos de admissão", "fx": 1, "nx": 150, "nb": 4, "gk": 4.53, "sc": 0, "pt": 0, "kg": 12, "es": "preço", "i": 125},
{ "c": "nitro", "m": "NOS", "n": "Kit 07001 Sniper para Carburador 100-150 HP", "pr": 8900, "ok": [ "Opala", "Maverick"
], "up": "Instalação direta sob carburador quadrijet sem furar o coletor", "dn": "Não serve em motores com injeção eletrônica multiponto", "fx": 1, "nx": 150, "nb": 1, "gk": 4.53, "sc": 0, "pt": 1, "kg": 12, "es": "preço", "i": 126},
{ "c": "nitro", "m": "NOS", "n": "Kit para Quadrijet", "pr": 9300.0, "ok": [ "Opala", "Maverick"
], "up": "Projetado para alto fluxo em coletores de admissão quadrijet V8/6 cil.", "dn": "Custo muito elevado", "fx": 1, "nx": 200, "nb": 1, "gk": 4.53, "sc": 0, "pt": 1, "kg": 12, "es": "ganho", "i": 127}
];
