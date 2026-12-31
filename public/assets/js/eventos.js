/* ==================================================================
   É só editar este arquivo.

   FOTOS    a faixa de fotos: arquivo, o que aparece na foto, título
            (o piloto; sem ele, o carro), carro e evento. Sem carro, deixe ''.
            Foto deitada leva no fim largura/altura.
            A foto precisa estar na pasta fotos/. Se houver uma menor com o mesmo
            nome em fotos/p/, ela é usada nas miniaturas.
   PILOTOS  a lista "Já fotografei", em ordem alfabética: nome, carro, foto que
            abre no clique (nome do arquivo na pasta fotos/, sem .webp) e o
            que aparece nela. Com outro piloto na foto, diga no fim o lado.
            A foto é do ULTIMATE_2026; se for de outra edição, ponha-a no fim
            (com '' no lugar do lado, se não houver).
   MAQUINAS os carros e motos sem piloto confirmado, que vêm depois dos pilotos no
            "Já fotografei": o nome da faixa, o modelo (o mesmo título da galeria,
            pro filtro), a foto e o evento. Uma linha por veículo. Pra esconder as
            motos, troque MOTOS_NO_JA_FOTOGRAFEI para false.
   EVENTOS  uma entrada por edição, e cada uma ganha a sua página (montar.mjs):
            nome, ano, local, pagina (o endereço, sem espaço nem acento), tipo,
            fotos (as quatro pequenas da lista), posts (o código de cada post no
            endereço do Instagram) e galeria (as fotos da página, só dessa edição).
            Na galeria, foto que já está em FOTOS ou PILOTOS leva só o nome do
            arquivo; as outras levam arquivo, o que aparece, título e carro.
            capa: a foto do cartão na página inicial, a do computador e a do celular.
            drive: link da pasta, se quiser um botão pra ela na página do evento.
   ================================================================== */
/* Cada edição de um evento tem o seu nome com o ano, pra não misturar fotos de anos diferentes */
var RACE_2024 = 'Race 100-200, 2024', ULTIMATE_2026 = 'Ultimate Drift, 2026';
window.IMNOTKIQ_FOTOS = [
  ['fotos/pedro-sombra-bmw-e36.webp', 'Carro verde de lado na pista', 'Pedro Sombra', 'BMW E36', ULTIMATE_2026],
  ['fotos/juninho-truck-caminhao-noite.webp', 'Caminhão verde de faróis acesos no meio da fumaça, à noite', 'Juninho Truck', 'Caminhão', ULTIMATE_2026],
  ['fotos/joao-barion-mustang-traseira.webp', 'Traseira do Mustang soltando fumaça, com luz roxa na mureta', 'João Barion', 'Ford Mustang', ULTIMATE_2026],
  ['fotos/kawasaki-ninja-h2-race-100-200.webp', 'Moto preta acelerando, piloto de macacão vermelho', 'Kawasaki Ninja H2', '', RACE_2024],
  ['fotos/lucas-hanazono-silvia-s15.webp', 'Dois carros lado a lado na curva', 'Lucas Hanazono', 'Nissan Silvia S15', ULTIMATE_2026],
  ['fotos/chevrolet-corvette-ultimate-drift.webp', 'Corvette branco, preto e amarelo entrando na pista', 'Marcelo Zaupa', 'Chevrolet Corvette', ULTIMATE_2026],
  ['fotos/porsche-718-boxster-race-100-200.webp', 'Porsche amarelo conversível visto de frente', 'Porsche 718 Boxster', '', RACE_2024],
  ['fotos/valentina-piaz-nissan-370z-aceno.webp', 'Aceno pela janela do carro roxo', 'Valentina Piaz', 'Nissan 370Z', ULTIMATE_2026],
  ['fotos/bmw-e36-ultimate-drift.webp', 'Carro azul de rodas amarelas contra o sol', 'Clerisson Souza', 'BMW Compact', ULTIMATE_2026],
  ['fotos/honda-cb1000r-race-100-200.webp', 'Moto branca, azul e vermelha largando', 'Honda CB1000R', '', RACE_2024],
  ['fotos/gui-castagna-bmw-m2.webp', 'Carro azul de lado, soltando fumaça', 'Gui Castagna', 'BMW M2', ULTIMATE_2026],
  ['fotos/bmw-s1000rr-race-100-200.webp', 'Moto em alta velocidade ao lado dos carros', 'BMW S1000RR', '', RACE_2024],
  ['fotos/subaru-impreza-ultimate-drift.webp', 'Subaru vinho no fim da tarde', 'Carol Veigat', 'Subaru Impreza', ULTIMATE_2026],
  ['fotos/pedro-sombra-bmw-e36-noite.webp', 'Carro verde iluminado por laser verde, à noite', 'Pedro Sombra', 'BMW E36', ULTIMATE_2026]
];
window.IMNOTKIQ_PILOTOS = [
  ['Carol Veigat', 'Subaru Impreza', 'subaru-impreza-ultimate-drift', 'Subaru vinho no fim da tarde'],
  ['Clerisson Souza', 'BMW Compact', 'bmw-e36-ultimate-drift', 'Carro azul de rodas amarelas contra o sol'],
  ['Doug Santana', 'BMW E46 M3', 'doug-santana-bmw-e46-m3', 'BMW azul e amarelo à frente na curva, com o Silvia de Lucas Hanazono atrás', 'à direita'],
  ['Eder Hara', 'Nissan Skyline R34', 'eder-hara-skyline-r34', 'Skyline rosa e roxo na fila de carros'],
  ['Facca', 'Subaru WRX', 'drift-fumaca-larga', 'Subaru branco saindo da curva no meio da fumaça'],
  ['Gabriel Pacheco', 'BMW E36', 'gabriel-pacheco-bmw-e36', 'BMW branco de faróis acesos na fumaça, com laser verde atrás'],
  ['Gui Castagna', 'BMW M2', 'gui-castagna-bmw-m2', 'Carro azul de lado, soltando fumaça'],
  ['João Barion', 'Ford Mustang', 'joao-barion-mustang-curva', 'Mustang preto e bronze de lado na curva, com outro carro atrás na fumaça'],
  ['Juninho', 'Nissan Silvia S15', 'juninho-silvia-joao-barion-mustang', 'Silvia branco colado no Mustang de João Barion', 'à esquerda'],
  ['Juninho Truck', 'Caminhão', 'juninho-truck-caminhao-noite', 'Caminhão verde de faróis acesos no meio da fumaça, à noite'],
  ['Lucas Hanazono', 'Nissan Silvia S15', 'lucas-hanazono-silvia-s15', 'Dois carros lado a lado na curva', 'à direita'],
  ['Marcelo Zaupa', 'Chevrolet Corvette', 'chevrolet-corvette-ultimate-drift', 'Corvette branco, preto e amarelo entrando na pista'],
  ['Marcio Kabeça', 'BMW E36', 'marcio-kabeca-bmw-e36-noite', 'BMW branco e roxo na curva à noite, com fumaça roxa'],
  ['Matheus Sartor', 'BMW M2', 'matheus-sartor-bmw-m2', 'BMW vermelho de frente, com laser verde na mureta'],
  ['Murilo Sobral', 'Subaru BRZ', 'murilo-sobral-subaru-brz', 'Subaru roxo de lado na pista, com o fundo borrado'],
  ['Pedro Sombra', 'BMW E36', 'pedro-sombra-bmw-e36', 'Carro verde de lado na pista'],
  ['Valentina Piaz', 'Nissan 370Z', 'valentina-piaz-nissan-370z-aceno', 'Aceno pela janela do carro roxo'],
  ['Vitor Jatoba', 'Toyota Chaser', 'vitor-jatoba-toyota-chaser', 'Toyota vermelho atrás do BMW de Gabriel Pacheco', 'à esquerda']
];
/* Quando o piloto de um destes for confirmado, a linha sai daqui e entra em PILOTOS */
var MOTOS_NO_JA_FOTOGRAFEI = true;
window.IMNOTKIQ_MAQUINAS = [
  ['Audi TT RS', 'Audi TT RS', 'audi-tt-rs-race-100-200', RACE_2024],
  ['BMW M3', 'BMW M3', 'bmw-m3-race-100-200', RACE_2024],
  ['Chevrolet Corvette', 'Chevrolet Corvette', 'chevrolet-corvette-race-100-200', RACE_2024],
  ['Ford Mustang', 'Ford Mustang', 'ford-mustang-race-100-200', RACE_2024],
  ['Honda Civic', 'Honda Civic', 'honda-civic-race-100-200', RACE_2024],
  ['Mercedes-AMG CLA 45', 'Mercedes-AMG CLA 45', 'mercedes-cla-race-100-200', RACE_2024],
  ['Mitsubishi 3000GT', 'Mitsubishi 3000GT', 'mitsubishi-3000gt-race-100-200', RACE_2024],
  ['Mitsubishi Lancer', 'Mitsubishi Lancer', 'mitsubishi-lancer-race-100-200', RACE_2024],
  ['Porsche 718 Boxster', 'Porsche 718 Boxster', 'porsche-718-boxster-race-100-200', RACE_2024],
  ['Porsche 911 azul', 'Porsche 911', 'porsche-911-azul-race-100-200', RACE_2024],
  ['Porsche 911 cinza', 'Porsche 911', 'porsche-911-race-100-200', RACE_2024],
  ['Porsche 911 preto', 'Porsche 911', 'porsche-911-preto-race-100-200', RACE_2024],
  ['Porsche 911 Turbo S', 'Porsche 911 Turbo S', 'porsche-911-turbo-s-race-100-200', RACE_2024]
].concat(MOTOS_NO_JA_FOTOGRAFEI ? [
  ['BMW S1000RR', 'BMW S1000RR', 'bmw-s1000rr-race-100-200', RACE_2024],
  ['BMW S1000RR vermelha', 'BMW S1000RR', 'bmw-s1000rr-vermelha-race-100-200', RACE_2024],
  ['Honda CB1000R', 'Honda CB1000R', 'honda-cb1000r-race-100-200', RACE_2024],
  ['Kawasaki Ninja H2', 'Kawasaki Ninja H2', 'kawasaki-ninja-h2-race-100-200', RACE_2024],
  ['Suzuki Hayabusa', 'Suzuki Hayabusa', 'hayabusa-race-100-200', RACE_2024]
] : []);
/* Quem mais aparece na foto, além do título dela. Serve pro filtro: a foto entra na busca dos dois. Só com o que já foi confirmado; sem piloto, deixe '' */
window.IMNOTKIQ_JUNTO = {
  'juninho-silvia-joao-barion-mustang': [['João Barion', 'Ford Mustang']],
  'doug-santana-bmw-e46-m3': [['Lucas Hanazono', 'Nissan Silvia S15']],
  'vitor-jatoba-toyota-chaser': [['Gabriel Pacheco', 'BMW E36']],
  'hayabusa-bmw-m3-race-100-200': [['', 'BMW M3']]
};
window.IMNOTKIQ_EVENTOS = [
  /* Sem fotos ainda. Quando chegarem: tirar breve, criar RACE_2025 e preencher como o de 2024, só com fotos de 2025 */
  { nome: 'Race 100-200', ano: 2025, local: 'Franca, SP', tipo: 'Carros e motos', breve: true },
  { nome: 'Race 100-200', ano: 2024, local: 'Franca, SP', pagina: 'race-100-200-2024', tipo: 'Carros e motos', drive: '', capa: ['honda-civic-race-100-200', 'kawasaki-ninja-h2-race-100-200'],
    fotos: ['audi-tt-rs-race-100-200', 'kawasaki-ninja-h2-race-100-200', 'ford-mustang-lateral-race-100-200', 'moto-burnout-race-100-200'],
    posts: ['DfNNWdKierv', 'Df4kD2Xpcf_', 'DfIvfeWDn9x', 'Df6B3-IjhTj', 'DgofBAbjYes', 'DhjtssojijA'],
    galeria: [['ford-mustang-race-100-200', 'Mustang azul e preto na fumaça, com o céu aberto atrás', 'Ford Mustang', ''],
      'kawasaki-ninja-h2-race-100-200', 'porsche-718-boxster-race-100-200', 'bmw-s1000rr-race-100-200',
      ['audi-tt-rs-race-100-200', 'Audi cinza na largada, com o semáforo atrás', 'Audi TT RS', ''],
      ['hayabusa-race-100-200', 'Moto cinza de rodas verdes em alta velocidade', 'Suzuki Hayabusa', ''],
      ['ford-mustang-lateral-race-100-200', 'Mustang azul e amarelo visto de trás, com o público na grade', 'Ford Mustang', ''],
      'honda-cb1000r-race-100-200',
      ['mitsubishi-3000gt-race-100-200', 'Carro branco de faróis escamoteáveis levantados', 'Mitsubishi 3000GT', ''],
      ['porsche-911-race-100-200', 'Porsche 911 cinza visto de frente', 'Porsche 911', ''],
      ['ford-mustang-fumaca-race-100-200', 'Lateral do Mustang queimando pneu', 'Ford Mustang', ''],
      ['hayabusa-bmw-m3-race-100-200', 'Moto cinza de rodas verdes, com um BMW M3 branco atrás', 'Suzuki Hayabusa', ''],
      ['chevrolet-corvette-race-100-200', 'Corvette preto visto de frente', 'Chevrolet Corvette', ''],
      ['moto-burnout-race-100-200', 'Moto preta queimando pneu na largada', 'Burnout', 'Moto'],
      ['honda-civic-race-100-200', 'Civic vermelho queimando pneu na frente do público', 'Honda Civic', ''],
      ['bmw-m3-race-100-200', 'BMW M3 branco passando pelo arco da largada', 'BMW M3', ''],
      ['mercedes-cla-race-100-200', 'Mercedes branca na pista, vista de lado', 'Mercedes-AMG CLA 45', ''],
      ['porsche-911-azul-race-100-200', 'Porsche 911 azul entre o público e as bandeiras', 'Porsche 911', ''],
      ['porsche-911-preto-race-100-200', 'Porsche 911 preto de rodas douradas, com outro azul ao lado', 'Porsche 911', ''],
      ['mitsubishi-lancer-race-100-200', 'Traseira do Lancer vermelho entre os carros', 'Mitsubishi Lancer', ''],
      ['bmw-s1000rr-vermelha-race-100-200', 'Moto vermelha na fumaça da largada', 'BMW S1000RR', ''],
      ['porsche-911-turbo-s-race-100-200', 'Porsche 911 preto na fila de carros, visto de trás', 'Porsche 911 Turbo S', '']] },
  { nome: 'Ultimate Drift', ano: 2026, local: 'Ribeirão Preto, SP', pagina: 'ultimate-drift-2026', tipo: 'Drift', drive: '', capa: ['gabriel-pacheco-bmw-e36', 'chevrolet-corvette-ultimate-drift'],
    fotos: ['pedro-sombra-bmw-e36-noite', 'juninho-truck-caminhao-noite', 'gui-castagna-bmw-m2', 'chevrolet-corvette-ultimate-drift'],
    posts: ['De_ypjQG9iX', 'De_xMKVG3s3', 'De_uvYBEVDY', 'De98FOJH6RF', 'De95djhn6On', 'De95Dx6n0Bf', 'Dc-LSI7jrVJ', 'DcviQcDjlqH', 'DcsBF7VjlHK'],
    galeria: [['murilo-sobral-subaru-brz-por-do-sol', 'Subaru roxo à frente na curva, com o céu laranja e a arquibancada cheia', 'Murilo Sobral', 'Subaru BRZ'],
      'lucas-hanazono-silvia-s15', 'pedro-sombra-bmw-e36-noite', 'valentina-piaz-nissan-370z-aceno', 'joao-barion-mustang-curva', 'juninho-truck-caminhao-noite',
      ['lucas-hanazono-silvia-s15-noite', 'Traseira do Silvia à noite, iluminada de verde', 'Lucas Hanazono', 'Nissan Silvia S15'],
      ['murilo-sobral-subaru-brz-noite', 'Subaru roxo em velocidade, com luz roxa embaixo e laser verde atrás', 'Murilo Sobral', 'Subaru BRZ'],
      'gui-castagna-bmw-m2', 'marcio-kabeca-bmw-e36-noite', 'chevrolet-corvette-ultimate-drift', 'doug-santana-bmw-e46-m3', 'matheus-sartor-bmw-m2', 'drift-fumaca-larga',
      'pedro-sombra-bmw-e36', 'bmw-e36-ultimate-drift', 'eder-hara-skyline-r34',
      ['joao-barion-mustang-fumaca', 'Mustang preto à frente na fumaça, com um carro branco atrás', 'João Barion', 'Ford Mustang'],
      'gabriel-pacheco-bmw-e36',
      ['valentina-piaz-pista', 'Aceno pra arquibancada, de macacão branco e rosa', 'Valentina Piaz', ''],
      'murilo-sobral-subaru-brz', 'joao-barion-mustang-traseira', 'subaru-impreza-ultimate-drift', 'juninho-silvia-joao-barion-mustang',
      ['juninho-truck-fumaca', 'Caminhão verde na fumaça, com um carro preto e amarelo ao lado', 'Juninho Truck', 'Caminhão'],
      ['valentina-piaz-nissan-370z-pista', 'Carro roxo na pista no fim da tarde', 'Valentina Piaz', 'Nissan 370Z'],
      'vitor-jatoba-toyota-chaser',
      ['joao-barion-mustang-de-dia', 'Mustang preto e bronze visto de frente', 'João Barion', 'Ford Mustang'],
      ['balao-ultimate-drift', 'Balão colorido do Ultimate Drift no céu', 'Balão', '']] }
];
window.IMNOTKIQ_PILOTOS.forEach(function (p) { p[5] = p[5] || ULTIMATE_2026; });
