/* ==================================================================
   É só editar este arquivo.

   FOTOS    a faixa de fotos: arquivo, o que aparece na foto, título
            (o piloto; sem ele, o carro), carro e evento. Sem carro, deixe ''.
            Foto deitada leva no fim largura/altura.
            A foto precisa estar na pasta fotos/.
   PILOTOS  a lista "Já fotografei", em ordem alfabética: nome, carro, foto que
            abre no clique (nome do arquivo na pasta fotos/, sem .webp) e o
            que aparece nela. Com outro piloto na foto, diga no fim o lado.
   EVENTOS  nome, local, fotos pequenas e o link da pasta do Google Drive
            (compartilhar → "Qualquer pessoa com o link" → Leitor).
            Com drive: '' o evento aparece como "Fotos em breve".
   ================================================================== */
window.IMNOTKIQ_FOTOS = [
  ['fotos/pedro-sombra-bmw-e36.webp', 'Carro verde de lado na pista', 'Pedro Sombra', 'BMW E36', 'Ultimate Drift'],
  ['fotos/juninho-truck-caminhao-noite.webp', 'Caminhão verde de faróis acesos no meio da fumaça, à noite', 'Juninho Truck', 'Caminhão', 'Ultimate Drift'],
  ['fotos/joao-barion-mustang-traseira.webp', 'Traseira do Mustang soltando fumaça, com luz roxa na mureta', 'João Barion', 'Ford Mustang', 'Ultimate Drift'],
  ['fotos/kawasaki-ninja-h2-race-100-200.webp', 'Moto preta acelerando, piloto de macacão vermelho', 'Kawasaki Ninja H2', '', 'Race 100-200'],
  ['fotos/lucas-hanazono-silvia-s15.webp', 'Dois carros lado a lado na curva', 'Lucas Hanazono', 'Nissan Silvia S15', 'Ultimate Drift'],
  ['fotos/chevrolet-corvette-ultimate-drift.webp', 'Corvette branco, preto e amarelo entrando na pista', 'Marcelo Zaupa', 'Chevrolet Corvette', 'Ultimate Drift'],
  ['fotos/porsche-718-boxster-race-100-200.webp', 'Porsche amarelo conversível visto de frente', 'Porsche 718 Boxster', '', 'Race 100-200'],
  ['fotos/valentina-piaz-nissan-370z-aceno.webp', 'Aceno pela janela do carro roxo', 'Valentina Piaz', 'Nissan 370Z', 'Ultimate Drift'],
  ['fotos/bmw-e36-ultimate-drift.webp', 'Carro azul de rodas amarelas contra o sol', 'Clerisson Souza', 'BMW Compact', 'Ultimate Drift'],
  ['fotos/honda-cb1000r-race-100-200.webp', 'Moto branca, azul e vermelha largando', 'Honda CB1000R', '', 'Race 100-200'],
  ['fotos/juninho-truck-por-do-sol.webp', 'Caminhão verde fazendo drift no pôr do sol', 'Juninho Truck', 'Caminhão', 'Ultimate Drift', 724/490],
  ['fotos/gui-castagna-bmw-m2-desfile.webp', 'Carro azul puxando a fila na pista', 'Gui Castagna', 'BMW M2', 'Ultimate Drift'],
  ['fotos/bmw-s1000rr-race-100-200.webp', 'Moto em alta velocidade ao lado dos carros', 'BMW S1000RR', '', 'Race 100-200'],
  ['fotos/subaru-impreza-ultimate-drift.webp', 'Subaru vinho no fim da tarde', 'Carol Veigat', 'Subaru Impreza', 'Ultimate Drift'],
  ['fotos/pedro-sombra-bmw-e36-noite.webp', 'Carro verde iluminado por laser verde, à noite', 'Pedro Sombra', 'BMW E36', 'Ultimate Drift']
];
window.IMNOTKIQ_PILOTOS = [
  ['Carol Veigat', 'Subaru Impreza', 'subaru-impreza-ultimate-drift', 'Subaru vinho no fim da tarde'],
  ['Clerisson Souza', 'BMW Compact', 'bmw-e36-ultimate-drift', 'Carro azul de rodas amarelas contra o sol'],
  ['Doug Santana', 'BMW E46 M3', 'doug-santana-bmw-e46-m3', 'BMW azul e amarelo à frente na curva, com o Silvia de Lucas Hanazono atrás', 'à direita'],
  ['Eder Hara', 'Nissan Skyline R34', 'eder-hara-skyline-r34', 'Skyline rosa e roxo na fila de carros'],
  ['Facca', 'Subaru WRX', 'drift-fumaca-larga', 'Subaru branco saindo da curva no meio da fumaça'],
  ['Gabriel Pacheco', 'BMW E36', 'bmw-e36-preto-e-branco', 'BMW de faróis acesos na fumaça, em preto e branco'],
  ['Gui Castagna', 'BMW M2', 'gui-castagna-bmw-m2-desfile', 'Carro azul puxando a fila na pista'],
  ['João Barion', 'Ford Mustang', 'joao-barion-mustang-traseira', 'Traseira do Mustang soltando fumaça, com luz roxa na mureta'],
  ['Juninho', 'Nissan Silvia S15', 'abertura/mustang-s15', 'Silvia branco colado no Mustang de João Barion', 'à esquerda'],
  ['Juninho Truck', 'Caminhão', 'juninho-truck-caminhao-noite', 'Caminhão verde de faróis acesos no meio da fumaça, à noite'],
  ['Lucas Hanazono', 'Nissan Silvia S15', 'lucas-hanazono-silvia-s15', 'Dois carros lado a lado na curva', 'à direita'],
  ['Marcelo Zaupa', 'Chevrolet Corvette', 'chevrolet-corvette-ultimate-drift', 'Corvette branco, preto e amarelo entrando na pista'],
  ['Marcio Kabeça', 'BMW E36', 'abertura/e36-dupla', 'BMW branco e roxo ao lado do BMW verde de Pedro Sombra', 'à direita'],
  ['Matheus Sartor', 'BMW M2', 'abertura/bmw-vermelha', 'BMW vermelho de frente, com laser verde na mureta'],
  ['Murilo Sobral', 'Subaru BRZ', 'murilo-sobral-subaru-brz', 'Subaru azul-escuro à frente do BMW de Gui Castagna', 'à direita'],
  ['Pedro Sombra', 'BMW E36', 'pedro-sombra-bmw-e36', 'Carro verde de lado na pista'],
  ['Valentina Piaz', 'Nissan 370Z', 'valentina-piaz-nissan-370z-aceno', 'Aceno pela janela do carro roxo'],
  ['Vitor Jatoba', 'Toyota Chaser', 'vitor-jatoba-toyota-chaser', 'Toyota vermelho atrás do BMW de Gabriel Pacheco', 'à esquerda']
];
window.IMNOTKIQ_EVENTOS = [
  { nome: 'Race 100-200', local: 'Franca, SP', drive: '',
    fotos: ['moto-burnout-race-100-200', 'porsche-911-race-100-200', 'hayabusa-bmw-m3-race-100-200', 'bmw-m3-race-100-200'] },
  { nome: 'Ultimate Drift', local: 'Ribeirão Preto, SP', drive: '',
    fotos: ['joao-barion-mustang-fumaca', 'lucas-hanazono-silvia-s15-traseira', 'valentina-piaz-nissan-370z-pista', 'joao-barion-mustang-de-dia'] }
];
