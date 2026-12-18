/* =========================================================================
1. DADOS DE EXERCÍCIOS & GRUPOS MUSCULARES
   ========================================================================= */
const GROUP_INFO = {
  'Peito': 'Peitoral maior e menor, com ajuda de ombro anterior e tríceps.',
  'Costas': 'Dorsais, trapézio, romboides e lombar, com ajuda de bíceps.',
  'Ombro': 'Deltoides anterior, lateral e posterior.',
  'Bíceps': 'Bíceps braquial, braquial e braquiorradial.',
  'Tríceps': 'Tríceps braquial (cabeças longa, lateral e medial).',
  'Perna': 'Quadríceps, posteriores de coxa, adutores e panturrilha.',
  'Glúteo': 'Glúteo máximo, médio e mínimo.',
  'Core': 'Reto abdominal, oblíquos e transverso.',
  'Hyrox': 'Corpo inteiro, com foco em condicionamento e resistência.'
};
const GROUPS = Object.keys(GROUP_INFO);

const RAW = [
  ['Peito','Supino reto com barra','Barra','Deite no banco com os olhos alinhados à barra, escápulas juntas e pés firmes no chão.|Desça a barra com controle até a parte média do peito, cotovelos a cerca de 45° do tronco.|Empurre até estender os braços, sem travar os cotovelos.','Mantenha as escápulas coladas no banco durante toda a série.',['Supino reto com halteres','Supino inclinado com barra','Supino inclinado com halteres','Supino declinado com barra','Supino declinado com halteres','Supino no Smith','Supino reto na máquina','Supino com pegada neutra','Supino com pausa no peito']],
  ['Peito','Crucifixo reto com halteres','Halteres','Deite com os halteres acima do peito, palmas frente a frente e cotovelos levemente flexionados.|Abra os braços em arco até sentir o peito alongar.|Feche o movimento em arco, como se abraçasse uma árvore.','Não desça além da linha dos ombros para proteger a articulação.',['Crucifixo inclinado com halteres','Crucifixo declinado com halteres','Crucifixo na máquina (peck deck)','Crucifixo unilateral no cabo']],
  ['Peito','Crossover na polia alta','Cabo','Fique entre as polias com um pé à frente e o tronco levemente inclinado.|Com os cotovelos semiflexionados, leve as mãos para baixo e à frente até se cruzarem.|Volte devagar até alongar o peito.','Pense em juntar os cotovelos, não as mãos.',['Crossover na polia média','Crossover na polia baixa','Crossover unilateral','Crucifixo no cabo deitado']],
  ['Peito','Flexão de braço','Peso corporal','Apoie as mãos um pouco além da largura dos ombros, corpo alinhado da cabeça aos calcanhares.|Desça o peito até quase tocar o chão, cotovelos a 45°.|Empurre o chão até estender os braços, mantendo o abdômen contraído.','Se o quadril cair, reduza a amplitude ou apoie os joelhos.',['Flexão com pés elevados','Flexão inclinada (mãos elevadas)','Flexão com carga nas costas','Flexão arqueiro','Flexão com palmas','Flexão em argolas','Flexão declinada com pausa']],
  ['Peito','Mergulho nas paralelas (foco peito)','Peso corporal','Segure as barras, incline o tronco à frente e cruze os pés atrás.|Desça até os ombros ficarem na altura dos cotovelos.|Empurre para subir mantendo o tronco inclinado.','Quanto mais inclinado o tronco, mais peito e menos tríceps.',['Mergulho com carga','Mergulho assistido na máquina']],
  ['Peito','Pullover com halter','Halter','Deite transversal no banco segurando um halter com as duas mãos acima do peito.|Leve o halter para trás da cabeça com os braços semiestendidos.|Retorne até acima do peito contraindo o peitoral.','Mantenha as costelas baixas para não arquear a lombar.',['Pullover na polia','Pullover na máquina']],
  ['Peito','Chest press na máquina','Máquina','Ajuste o banco para que as manoplas fiquem na altura do meio do peito.|Empurre até estender os braços.|Retorne devagar sem deixar os pesos encostarem.','Ótimo para treinar perto da falha com segurança.',['Chest press unilateral','Chest press inclinado na máquina']],
  ['Peito','Svend press','Anilha','Segure uma anilha entre as palmas na altura do peito.|Estenda os braços à frente apertando a anilha.|Volte ao peito mantendo a pressão entre as mãos.','Aperte a anilha o tempo todo para manter o peito ativo.',[]],

  ['Costas','Barra fixa','Peso corporal','Segure a barra com pegada pronada, um pouco mais larga que os ombros.|Puxe o peito em direção à barra levando os cotovelos para baixo e para trás.|Desça controlando até estender os braços.','Comece o movimento tirando as escápulas de perto das orelhas.',['Barra fixa supinada (chin-up)','Barra fixa pegada neutra','Barra fixa com carga','Barra fixa assistida','Barra fixa pegada aberta','Barra fixa com pausa no topo']],
  ['Costas','Puxada frontal','Cabo','Sente com as coxas presas e segure a barra mais larga que os ombros.|Puxe a barra até a altura da clavícula com o peito aberto.|Suba devagar até alongar o dorso.','Evite balançar o tronco para trás para ganhar impulso.',['Puxada com triângulo','Puxada supinada','Puxada unilateral','Puxada com pegada neutra','Pulldown com braços estendidos','Puxada na máquina']],
  ['Costas','Remada curvada com barra','Barra','Com os joelhos semiflexionados e o tronco inclinado cerca de 45°, segure a barra.|Leve a barra em direção ao abdômen, cotovelos para trás.|Desça com controle mantendo a coluna neutra.','Olhe para o chão à frente, sem levantar o pescoço.',['Remada curvada supinada','Remada Pendlay','Remada curvada com halteres','Remada no Smith','Remada T-bar (cavalinho)']],
  ['Costas','Remada unilateral com halter (serrote)','Halter','Apoie um joelho e uma mão no banco, mantendo a coluna neutra.|Puxe o halter em direção ao quadril.|Desça alongando a dorsal sem girar o tronco.','Imagine puxar com o cotovelo, não com a mão.',['Remada unilateral no cabo','Remada unilateral na máquina']],
  ['Costas','Remada baixa no cabo','Cabo','Sente com os joelhos levemente flexionados e o peito aberto.|Puxe o triângulo até o abdômen unindo as escápulas.|Retorne devagar sem curvar as costas.','Faça uma pausa de um segundo com as escápulas unidas.',['Remada baixa com barra reta','Remada baixa unilateral','Remada sentada na máquina','Remada com peito apoiado na máquina']],
  ['Costas','Levantamento terra','Barra','Posicione a barra sobre o meio dos pés, mãos na largura dos ombros e coluna neutra.|Empurre o chão estendendo quadril e joelhos juntos, com a barra rente ao corpo.|Desça empurrando o quadril para trás e flexionando os joelhos.','Nunca arredonde a lombar; reduza a carga se isso acontecer.',['Terra sumô','Terra romeno','Terra com trap bar','Stiff com barra','Stiff com halteres','Good morning']],
  ['Costas','Face pull','Cabo','Ajuste a polia na altura do rosto e segure a corda.|Puxe a corda em direção ao rosto abrindo os cotovelos.|Retorne controlando o movimento.','Ótimo para a saúde dos ombros; use carga leve.',['Face pull com elástico']],
  ['Costas','Encolhimento com halteres','Halteres','Em pé, segure os halteres ao lado do corpo.|Eleve os ombros em direção às orelhas.|Desça devagar até alongar o trapézio.','Evite girar os ombros; suba e desça em linha reta.',['Encolhimento com barra','Encolhimento no Smith']],
  ['Costas','Hiperextensão','Banco','Posicione o quadril na borda do banco, pés presos.|Desça o tronco com a coluna neutra.|Suba até alinhar o corpo, sem hiperestender a lombar.','Suba até a linha do corpo, não além.',['Hiperextensão com carga','Hiperextensão 45°']],

  ['Ombro','Desenvolvimento militar com barra','Barra','Em pé, apoie a barra na altura da clavícula.|Empurre a barra acima da cabeça, contraindo glúteos e abdômen.|Desça até a clavícula com controle.','Passe a cabeça à frente da barra no topo do movimento.',['Desenvolvimento sentado com barra','Desenvolvimento no Smith','Push press']],
  ['Ombro','Desenvolvimento com halteres','Halteres','Sentado, segure os halteres na altura das orelhas.|Empurre até estender os braços sem bater os halteres.|Desça devagar até os cotovelos formarem 90°.','Mantenha o abdômen firme para não arquear a lombar.',['Desenvolvimento Arnold','Desenvolvimento unilateral','Desenvolvimento na máquina','Desenvolvimento sentado com pegada neutra']],
  ['Ombro','Elevação lateral com halteres','Halteres','Em pé, halteres ao lado do corpo e cotovelos levemente flexionados.|Eleve os braços lateralmente até a altura dos ombros.|Desça devagar sem balançar o corpo.','Leve os cotovelos, não as mãos, em direção ao teto.',['Elevação lateral no cabo','Elevação lateral inclinada','Elevação lateral na máquina','Elevação lateral unilateral apoiada']],
  ['Ombro','Elevação frontal com halteres','Halteres','Em pé, segure os halteres à frente das coxas.|Eleve um braço de cada vez até a altura dos ombros.|Desça com controle.','Evite impulso do quadril.',['Elevação frontal com barra','Elevação frontal na polia','Elevação frontal com anilha']],
  ['Ombro','Crucifixo inverso com halteres','Halteres','Incline o tronco à frente com os halteres abaixo do peito.|Abra os braços lateralmente apertando as escápulas.|Retorne devagar.','Cotovelos levemente flexionados e fixos durante toda a série.',['Crucifixo inverso na máquina','Crucifixo inverso no cabo','Crucifixo inverso inclinado no banco']],
  ['Ombro','Remada alta com barra','Barra','Segure a barra com pegada na largura dos ombros.|Suba a barra rente ao corpo até a altura do peito, cotovelos acima das mãos.|Desça controlando.','Não suba além da altura do peito se sentir desconforto no ombro.',['Remada alta com halteres','Remada alta no cabo']],
  ['Ombro','Landmine press','Barra','Segure a ponta da barra fixa no chão na altura do ombro.|Empurre a barra para cima e à frente até estender o braço.|Retorne com controle.','Boa opção para quem tem desconforto no desenvolvimento reto.',['Landmine press com as duas mãos']],

  ['Bíceps','Rosca direta com barra','Barra','Em pé, segure a barra com pegada supinada na largura dos ombros.|Flexione os cotovelos levando a barra até a altura do peito.|Desça devagar até estender os braços.','Cotovelos colados ao corpo, sem balançar o tronco.',['Rosca direta com barra EZ','Rosca direta no cabo','Rosca 21','Rosca com pegada aberta','Rosca com pegada fechada']],
  ['Bíceps','Rosca alternada com halteres','Halteres','Em pé, halteres ao lado do corpo com palmas para frente.|Flexione um braço de cada vez girando o punho para cima.|Desça devagar e alterne.','Gire o punho para cima durante a subida para ativar mais o bíceps.',['Rosca simultânea com halteres','Rosca martelo com halteres','Rosca martelo na corda','Rosca cross-body','Rosca inclinada no banco']],
  ['Bíceps','Rosca Scott','Barra EZ','Apoie os braços no banco Scott e segure a barra EZ.|Flexione os cotovelos até contrair o bíceps.|Desça devagar quase até estender os braços.','Não solte a parte de baixo; é onde o bíceps trabalha mais alongado.',['Rosca Scott com halter','Rosca Scott na máquina','Rosca Scott no cabo']],
  ['Bíceps','Rosca concentrada','Halter','Sentado, apoie o cotovelo na parte interna da coxa.|Flexione o braço levando o halter ao ombro.|Desça devagar até estender o braço.','Faça uma pausa de um segundo no topo.',['Rosca concentrada no cabo']],
  ['Bíceps','Rosca spider','Barra EZ','Deite de peito no banco inclinado com os braços soltos à frente.|Flexione os cotovelos contraindo o bíceps.|Desça devagar.','A posição elimina o impulso, então reduza a carga.',['Rosca spider com halteres']],
  ['Bíceps','Rosca inversa','Barra EZ','Segure a barra com pegada pronada.|Flexione os cotovelos mantendo os punhos firmes.|Desça controlando.','Também fortalece o antebraço.',['Rosca inversa no cabo','Rosca de punho','Rosca de punho inversa']],

  ['Tríceps','Tríceps testa com barra EZ','Barra EZ','Deitado, segure a barra EZ acima do peito com os braços estendidos.|Flexione somente os cotovelos levando a barra em direção à testa.|Estenda os braços de volta sem mover os ombros.','Cotovelos apontando para o teto, sem abrir.',['Tríceps testa com halteres','Tríceps testa no cabo','Tríceps testa no banco inclinado']],
  ['Tríceps','Tríceps pulley com barra','Cabo','Em pé, segure a barra na polia alta com cotovelos colados ao corpo.|Estenda os braços para baixo contraindo o tríceps.|Retorne até 90° de flexão.','Não deixe os cotovelos subirem para frente.',['Tríceps na corda','Tríceps pulley unilateral','Tríceps pulley com pegada supinada','Tríceps pulley com barra V']],
  ['Tríceps','Tríceps francês com halter','Halter','Sentado, segure um halter com as duas mãos acima da cabeça.|Flexione os cotovelos descendo o halter atrás da cabeça.|Estenda os braços de volta.','Mantenha os cotovelos fechados e apontando para cima.',['Tríceps francês unilateral','Tríceps francês na polia','Tríceps francês com barra EZ']],
  ['Tríceps','Mergulho no banco','Banco','Apoie as mãos no banco atrás do corpo, pernas à frente.|Flexione os cotovelos descendo o quadril.|Empurre para subir estendendo os braços.','Mantenha o quadril próximo ao banco.',['Mergulho no banco com pés elevados','Mergulho no banco com carga']],
  ['Tríceps','Tríceps coice com halter','Halter','Incline o tronco com o cotovelo flexionado a 90° e colado ao corpo.|Estenda o braço para trás.|Volte devagar.','Mantenha o braço parado; só o antebraço se move.',['Tríceps coice no cabo']],
  ['Tríceps','Supino fechado','Barra','Deite no banco e segure a barra com as mãos na largura dos ombros.|Desça a barra até o peito com os cotovelos próximos ao corpo.|Empurre estendendo os braços.','Não feche demais a pegada para poupar os punhos.',['Supino fechado com halteres','Supino fechado no Smith','Mergulho nas paralelas (foco tríceps)','Flexão diamante']],

  ['Perna','Agachamento livre','Barra','Apoie a barra nas costas, pés na largura dos ombros e pontas levemente abertas.|Desça empurrando o quadril para trás e os joelhos na direção dos pés.|Suba empurrando o chão com o corpo inteiro.','Mantenha o tronco firme e os calcanhares no chão.',['Agachamento frontal','Agachamento no Smith','Agachamento com pausa','Agachamento goblet','Agachamento búlgaro','Agachamento sumô','Agachamento hack','Agachamento na máquina','Agachamento no caixote','Agachamento pistol assistido']],
  ['Perna','Leg press 45°','Máquina','Sente com as costas e o quadril apoiados e os pés na plataforma.|Desça até os joelhos chegarem a cerca de 90°.|Empurre sem travar os joelhos no topo.','Não deixe o quadril desgrudar do banco na descida.',['Leg press horizontal','Leg press unilateral','Leg press com pés altos','Leg press com pés baixos']],
  ['Perna','Cadeira extensora','Máquina','Ajuste o encosto e o apoio das canelas.|Estenda os joelhos até contrair o quadríceps.|Desça devagar.','Faça uma pausa no topo para sentir a contração.',['Extensora unilateral','Extensora com pausa']],
  ['Perna','Mesa flexora','Máquina','Deite de bruços com o apoio logo acima dos calcanhares.|Flexione os joelhos trazendo o apoio em direção aos glúteos.|Retorne devagar.','Mantenha o quadril colado ao banco.',['Flexora sentada','Flexora em pé','Flexão nórdica']],
  ['Perna','Afundo com halteres','Halteres','Em pé, halteres ao lado do corpo.|Dê um passo à frente e desça até os dois joelhos formarem cerca de 90°.|Empurre o chão para voltar.','Passo longo foca glúteo; passo curto foca quadríceps.',['Afundo com barra','Afundo caminhando','Afundo reverso','Passada lateral','Step-up com halteres','Afundo no Smith']],
  ['Perna','Panturrilha em pé na máquina','Máquina','Posicione os ombros sob o apoio e a ponta dos pés na plataforma.|Suba o máximo possível nas pontas dos pés.|Desça alongando bem a panturrilha.','Amplitude completa e pausa no alto fazem a diferença.',['Panturrilha sentada','Panturrilha no leg press','Panturrilha unilateral','Panturrilha no degrau']],
  ['Perna','Cadeira adutora','Máquina','Sente com as pernas abertas e apoios na parte interna dos joelhos.|Feche as pernas contraindo a parte interna da coxa.|Abra devagar.','Controle a volta para não perder tensão.',['Adução no cabo']],

  ['Glúteo','Elevação pélvica com barra','Barra','Apoie as costas no banco com a barra sobre o quadril.|Suba o quadril até alinhar tronco e coxas.|Desça sem encostar totalmente o quadril no chão.','Queixo próximo ao peito e costelas baixas evitam arquear a lombar.',['Elevação pélvica na máquina','Elevação pélvica unilateral','Ponte de glúteo','Elevação pélvica com elástico']],
  ['Glúteo','Coice na polia','Cabo','Com a caneleira presa ao tornozelo, apoie as mãos na máquina.|Estenda a perna para trás contraindo o glúteo.|Retorne devagar.','Não arqueie a lombar para subir mais a perna.',['Coice na máquina','Coice com caneleira','Coice em quatro apoios']],
  ['Glúteo','Cadeira abdutora','Máquina','Sente com os apoios na parte externa dos joelhos.|Abra as pernas contra a resistência.|Feche devagar.','Incline levemente o tronco à frente para ativar mais o glúteo.',['Abdução no cabo','Abdução com elástico','Abdução lateral deitado']],

  ['Core','Crunch abdominal','Peso corporal','Deite com os joelhos flexionados e as mãos ao lado da cabeça.|Eleve os ombros do chão contraindo o abdômen.|Desça devagar sem relaxar totalmente.','Pense em aproximar as costelas do quadril.',['Crunch na polia','Crunch declinado','Crunch na máquina','Crunch com giro','Bicicleta no ar']],
  ['Core','Prancha','Peso corporal','Apoie antebraços e pontas dos pés, corpo alinhado.|Contraia abdômen e glúteos.|Mantenha a posição respirando normalmente.','Se a lombar afundar, reduza o tempo.',['Prancha lateral','Prancha com toque no ombro','Prancha com carga','Prancha dinâmica']],
  ['Core','Elevação de pernas','Peso corporal','Deitado, mantenha a lombar apoiada no chão.|Eleve as pernas até 90°.|Desça devagar sem encostar os pés.','Se a lombar levantar do chão, flexione os joelhos.',['Elevação de pernas na barra','Elevação de joelhos','Elevação de pernas na paralela']],
  ['Core','Roda abdominal','Roda','De joelhos, segure a roda à frente do corpo.|Role a roda para frente estendendo o corpo, abdômen firme.|Volte contraindo o abdômen.','Comece com amplitude curta e aumente aos poucos.',['Roda abdominal de joelhos']],
  ['Core','Russian twist','Peso corporal','Sentado com o tronco inclinado para trás e os pés elevados.|Gire o tronco levando as mãos de um lado ao outro.|Mantenha o abdômen contraído.','Gire o tronco inteiro, não só os braços.',['Russian twist com anilha','Lenhador no cabo']],
  ['Core','Dead bug','Peso corporal','Deite com braços e joelhos a 90° apontando para o teto.|Estenda braço e perna opostos sem tirar a lombar do chão.|Volte e alterne.','Respire expirando ao estender.',['Bird dog']],
  ['Core','Pallof press','Cabo','Em pé, lateral à polia, segure o cabo no peito.|Estenda os braços à frente resistindo à rotação.|Volte ao peito.','Quanto mais longe da polia, mais difícil.',['Pallof press ajoelhado']],

  ['Hyrox','SkiErg','Máquina','Fique em pé com os braços acima da cabeça segurando as alças.|Puxe as alças para baixo usando dorsais e quadril.|Retorne e repita em ritmo constante.','Use o corpo todo, não só os braços.',['SkiErg intervalado']],
  ['Hyrox','Sled push','Trenó','Segure o trenó com os braços estendidos e o tronco inclinado.|Empurre com passadas curtas e fortes.|Mantenha o tronco firme durante todo o percurso.','Passos curtos e rápidos rendem mais que passos longos.',['Sled push pesado','Sled push leve rápido']],
  ['Hyrox','Sled pull','Trenó','Fique de frente para o trenó segurando a corda.|Puxe a corda mão sobre mão, ou dê passos para trás.|Mantenha o quadril baixo e o peito aberto.','Use as pernas para ajudar a puxar.',['Sled pull com corda','Sled pull de costas (reverse drag)']],
  ['Hyrox','Burpee broad jump','Peso corporal','Faça um burpee completo.|Salte para frente com os dois pés ao se levantar.|Repita até completar a distância.','Salte para frente, não para cima.',['Burpee','Burpee sobre barra']],
  ['Hyrox','Remo ergômetro','Máquina','Sente com os pés presos e segure a alça.|Empurre com as pernas, incline o tronco e puxe a alça ao abdômen.|Volte na ordem inversa: braços, tronco, pernas.','As pernas fazem a maior parte da força.',['Remo intervalado','Remo 500 m']],
  ['Hyrox','Farmers carry','Halteres','Segure um peso em cada mão, ombros para trás.|Caminhe a distância com passos firmes e tronco ereto.|Apoie os pesos com controle.','Aperte a pegada o tempo todo.',['Farmers carry unilateral (suitcase)','Farmers carry com trap bar']],
  ['Hyrox','Afundo com sandbag','Sandbag','Apoie o sandbag nos ombros.|Dê um passo à frente e desça o joelho de trás perto do chão.|Empurre o chão e alterne as pernas.','Mantenha o tronco ereto com o peso firme nos ombros.',['Sandbag over shoulder','Sandbag carry']],
  ['Hyrox','Wall ball','Bola medicinal','Segure a bola no peito, de frente para a parede.|Agache e suba arremessando a bola ao alvo.|Receba a bola e já desça para a próxima repetição.','Use a extensão das pernas para jogar a bola.',['Wall ball leve','Thruster com halteres']],
  ['Hyrox','Corrida de 1 km','Corrida','Mantenha postura alta e passos curtos.|Respire em ritmo regular.|Mantenha o ritmo planejado até o fim.','Em prova de Hyrox você corre 1 km entre cada estação.',['Corrida intervalada de 400 m','Corrida contínua','Corrida em esteira inclinada','Tiros de 200 m']],
  ['Hyrox','Kettlebell swing','Kettlebell','Pés na largura dos ombros, kettlebell à frente.|Empurre o quadril para trás e lance a kettlebell à altura do peito.|Estenda o quadril com força e deixe o peso balançar de volta.','O movimento vem do quadril, não dos braços.',['Swing russo','Swing americano','Turkish get-up']],
  ['Hyrox','Assault bike','Bicicleta','Sente-se e segure as alças.|Pedale empurrando e puxando as alças ao mesmo tempo.|Controle o ritmo conforme o intervalo planejado.','Comece moderado, pois a resistência sobe com a velocidade.',['Bike intervalada']],
  ['Hyrox','Battle rope ondas alternadas','Corda naval','Em semiagachamento, segure uma ponta em cada mão.|Alterne os braços criando ondas.|Mantenha o ritmo.','Mantenha o core ativo e o quadril baixo.',['Battle rope slams']],
  ['Hyrox','Salto no caixote','Caixote','Fique de frente para o caixote.|Salte com os dois pés caindo suavemente sobre ele.|Desça com controle e repita.','Desça andando para poupar os tendões.',['Jump squat']]
];

const EXERCISES = [];
function guessEquip(n, d) {
  const x = n.toLowerCase();
  if (/halter/.test(x)) return 'Halteres';
  if (/cabo|polia|corda|pulley/.test(x)) return 'Cabo';
  if (/máquina|peck|extensora|flexora/.test(x)) return 'Máquina';
  if (/smith/.test(x)) return 'Smith';
  if (/barra ez/.test(x)) return 'Barra EZ';
  if (/barra/.test(x) && !/fixa/.test(x)) return 'Barra';
  if (/elástico/.test(x)) return 'Elástico';
  if (/carga|assistid/.test(x)) return d;
  return d;
}
RAW.forEach(([g, name, equip, steps, tip, vars]) => {
  const base = { id: EXERCISES.length, name, group: g, equip, steps: steps.split('|'), tip, video: '', variantOf: null };
  EXERCISES.push(base);
  vars.forEach(n => EXERCISES.push({ id: EXERCISES.length, name: n, group: g, equip: guessEquip(n, equip), steps: base.steps, tip, video: '', variantOf: name }));
});
const BY_NAME = new Map(EXERCISES.map(e => [e.name, e]));

const POSTERIOR = /flexora|nórdica|stiff|romeno|good morning/i;
const MUSCLES = [
  { k: 'Peito', d: 'Peitoral completo', f: e => e.group === 'Peito' },
  { k: 'Costas', d: 'Dorsais e trapézio', f: e => e.group === 'Costas' },
  { k: 'Ombro', d: 'Deltoides em 3 cabeças', f: e => e.group === 'Ombro' },
  { k: 'Bíceps', d: 'Braço anterior', f: e => e.group === 'Bíceps' },
  { k: 'Tríceps', d: 'Braço posterior', f: e => e.group === 'Tríceps' },
  { k: 'Quadríceps', d: 'Frente e parte interna da coxa', f: e => e.group === 'Perna' && !POSTERIOR.test(e.name) && !/panturrilha/i.test(e.name) },
  { k: 'Posterior', d: 'Parte de trás da coxa', f: e => (e.group === 'Perna' || e.group === 'Costas') && POSTERIOR.test(e.name) },
  { k: 'Glúteo', d: 'Máximo, médio e mínimo', f: e => e.group === 'Glúteo' },
  { k: 'Panturrilha', d: 'Em pé, sentado e no leg', f: e => e.group === 'Perna' && /panturrilha/i.test(e.name) },
  { k: 'Core', d: 'Abdômen e estabilidade', f: e => e.group === 'Core' },
  { k: 'Hyrox', d: 'Força e condicionamento', f: e => e.group === 'Hyrox' }
];

/* ================= ESTADO, SQLITE SYNC & SESSÃO ================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

let authSession = store.get('tr_auth', null);
let serverOnline = false;
let syncTimer = null;

const DONE_TTL = 6 * 3600e3;
const userKey = () => 'tr:' + String((authSession && (authSession.email || authSession.user)) || 'visitante').trim().toLowerCase() + ':';
let plan, logs, done, routines, favs;

function loadUser() {
  const k = userKey();
  plan = store.get(k + 'plan', null);
  if (!plan || !plan.days || !plan.days.length) plan = { days: [{ id: uid(), name: 'Dia A', items: [] }] };
  plan.active = plan.days.some(d => d.id === plan.active) ? plan.active : plan.days[0].id;
  logs = store.get(k + 'logs', {});
  done = store.get(k + 'done', []);
  routines = store.get(k + 'routines', []);
  favs = store.get(k + 'favs', []);
  purgeDone();
}
function purgeDone() {
  const keep = (done || []).filter(w => Date.now() - w.t < DONE_TTL);
  const changed = keep.length !== (done || []).length;
  done = keep;
  if (changed) store.set(userKey() + 'done', done);
  return changed;
}

function scheduleServerSync() {
  if (!serverOnline || !authSession || !authSession.email) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    try {
      await fetch('/api/data', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, logs, done, routines, favs })
      });
    } catch (e) { /* offline */ }
  }, 400);
}

const saveAll = () => {
  const k = userKey();
  store.set(k + 'plan', plan);
  store.set(k + 'logs', logs);
  store.set(k + 'done', done);
  store.set(k + 'routines', routines);
  store.set(k + 'favs', favs);
  store.set('tr_auth', authSession);
  scheduleServerSync();
};

function setSession(session) {
  authSession = session;
  store.set('tr_auth', authSession);
  loadUser();
  if (typeof prog !== 'undefined') prog.ex = null;
}

function setLoggedIn(userLabel, email, serverData) {
  setSession({ loggedIn: true, user: userLabel || 'Atleta', email: email || '' });
  if (serverData) {
    const k = userKey();
    if (serverData.plan) store.set(k + 'plan', serverData.plan);
    if (serverData.logs) store.set(k + 'logs', serverData.logs);
    if (serverData.done) store.set(k + 'done', serverData.done);
    if (serverData.routines) store.set(k + 'routines', serverData.routines);
    if (serverData.favs) store.set(k + 'favs', serverData.favs);
    loadUser();
  }
  syncAuthUI();
}

function quickConnectGuest() {
  if (!authSession || !authSession.loggedIn) {
    setSession({ loggedIn: true, user: 'Atleta' });
    syncAuthUI();
  }
}

async function logoutSession() {
  saveAll();
  if (serverOnline) {
    try { await fetch('/api/logout', { method: 'POST' }); } catch (e) { }
  }
  setSession(null);
  syncAuthUI();
  showFeedback('Sessão encerrada.', 'info');
}

loadUser();

(async function checkServerSession() {
  const statusEl = $('#server-status');
  try {
    const res = await fetch('/api/me');
    if (res.status === 401) {
      serverOnline = true;
      if (statusEl) statusEl.textContent = 'SQLite Online';
      return;
    }
    if (res.ok) {
      serverOnline = true;
      if (statusEl) statusEl.textContent = 'SQLite Sync';
      const payload = await res.json();
      if (payload.user) {
        setLoggedIn(payload.user.name, payload.user.email, payload.data);
      }
    }
  } catch (e) {
    serverOnline = false;
    if (statusEl) statusEl.textContent = 'Modo Local';
  }
})();

function syncAuthUI() {
  const sessionBox = $('#active-session-box');
  const userLabel = $('#session-user-label');
  const authTabs = $('#auth-tabs');
  const loginForm = $('#login-form');
  const signupForm = $('#signup-form');
  const authTitle = $('#auth-title');
  const authSubtitle = $('#auth-subtitle');

  if (authSession && authSession.loggedIn) {
    if (sessionBox) sessionBox.classList.remove('hidden');
    if (userLabel) userLabel.textContent = authSession.user;
    if (authTabs) authTabs.classList.add('hidden');
    if (loginForm) loginForm.classList.add('hidden');
    if (signupForm) signupForm.classList.add('hidden');
    if (authTitle) authTitle.textContent = `Olá, ${authSession.user}`;
    if (authSubtitle) authSubtitle.textContent = 'Sessão conectada. Seus treinos e recordes estão prontos.';
  } else {
    if (sessionBox) sessionBox.classList.add('hidden');
    if (authTabs) authTabs.classList.remove('hidden');
    switchAuthMode('login');
  }
}

const activeDay = () => plan.days.find(d => d.id === plan.active);
const fmt = n => String(Math.round(n * 100) / 100).replace('.', ',');
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
const ddmm = t => { const d = new Date(t); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); };

const ico = {
  video: '<svg class="i" viewBox="0 0 24 24"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.2v9.4l-6-3.2"/></svg>',
  plus: '<svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check: '<svg class="i" viewBox="0 0 24 24" style="stroke-width:3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  play: '<svg class="i" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>'
};

/* ================= EFEITOS & ÁUDIO ================= */
function burst(x, y, n = 10) {
  if (reduced()) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'); s.className = 'spark';
    const a = Math.PI * 2 * i / n + Math.random() * .5, r = 30 + Math.random() * 34;
    s.style.left = x - 3 + 'px'; s.style.top = y - 3 + 'px';
    s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 750);
  }
}
function beep(freq = 880, duration = 0.25) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) { }
}
let toastT;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2400);
}
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.rp,.btn,.style,.gbtn,.day,.ib,.tab,.seg button,.pick-b'); if (!el) return;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.style.overflow = 'hidden';
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
  const s = document.createElement('span'); s.className = 'ripple';
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  el.appendChild(s); setTimeout(() => s.remove(), 650);
}, { passive: true });

/* ================= CRONÔMETRO DE DESCANSO ================= */
let rtState = { total: 75, left: 0, timer: null };
function startRestTimer(seconds = 75) {
  rtState.total = Math.max(15, seconds);
  rtState.left = rtState.total;
  const box = $('#rest-timer');
  if (box) box.hidden = false;
  clearInterval(rtState.timer);
  renderRestTimer();
  rtState.timer = setInterval(() => {
    rtState.left--;
    renderRestTimer();
    if (rtState.left <= 0) {
      clearInterval(rtState.timer);
      beep(980, 0.45);
      if (navigator.vibrate) navigator.vibrate([200, 120, 200]);
      toast('Descanso encerrado! Hora da próxima série.');
      setTimeout(() => { if (rtState.left <= 0 && box) box.hidden = true; }, 2200);
    }
  }, 1000);
}
function renderRestTimer() {
  const clock = $('#rt-clock');
  const fill = $('#rt-fill');
  const s = Math.max(0, rtState.left);
  if (clock) clock.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  if (fill) fill.style.width = `${Math.max(0, Math.min(100, (s / Math.max(1, rtState.total)) * 100))}%`;
}
function stopRestTimer() {
  clearInterval(rtState.timer);
  rtState.left = 0;
  const box = $('#rest-timer');
  if (box) box.hidden = true;
}

/* ================= RECORDE PESSOAL (PR) + GATO ================= */
let prTimer = null;
function bestEverKg(exId) {
  const arr = logs[exId] || [];
  let max = 0;
  arr.forEach(s => (s.sets || []).forEach(x => { if (Number(x.kg) > max) max = Number(x.kg); }));
  return max;
}
function celebratePR(exName, newKg, prevKg) {
  const banner = $('#pr-banner');
  if (!banner) return;
  $('#pr-title').textContent = `${exName} — ${fmt(newKg)} kg`;
  $('#pr-sub').textContent = prevKg > 0 ? `Superou ${fmt(prevKg)} kg!` : 'Primeiro recorde registrado!';
  banner.hidden = false;
  beep(1046, 0.2);
  setTimeout(() => beep(1318, 0.35), 140);
  if (navigator.vibrate) navigator.vibrate([120, 60, 180]);
  burst(window.innerWidth / 2, 130, 24);
  clearTimeout(prTimer);
  prTimer = setTimeout(() => { banner.hidden = true; }, 4200);
}

/* =========================================================================
2. TELA INICIAL: AUTENTICAÇÃO & CONSTELAÇÃO 3D INTERATIVA
   ========================================================================= */
function switchAuthMode(mode) {
  if (authSession && authSession.loggedIn) return;
  const loginForm = $('#login-form'), signupForm = $('#signup-form');
  const tabLogin = $('#tab-login'), tabSignup = $('#tab-signup');
  const title = $('#auth-title'), subtitle = $('#auth-subtitle');
  hideFeedback();

  if (mode === 'login') {
    loginForm?.classList.remove('hidden');
    signupForm?.classList.add('hidden');
    if (tabLogin) tabLogin.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 bg-purple-600 text-white shadow-md shadow-purple-600/25 cursor-pointer';
    if (tabSignup) tabSignup.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 text-zinc-400 hover:text-zinc-200 cursor-pointer';
    if (title) title.textContent = 'Bem-vindo de volta';
    if (subtitle) subtitle.textContent = 'Acesse suas planilhas, rotinas salvas e recordes em qualquer dispositivo.';
  } else {
    signupForm?.classList.remove('hidden');
    loginForm?.classList.add('hidden');
    if (tabSignup) tabSignup.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 bg-purple-600 text-white shadow-md shadow-purple-600/25 cursor-pointer';
    if (tabLogin) tabLogin.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 text-zinc-400 hover:text-zinc-200 cursor-pointer';
    if (title) title.textContent = 'Crie sua conta de atleta';
    if (subtitle) subtitle.textContent = 'Monte treinos personalizados de força, hipertrofia e estações Hyrox.';
  }
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
  btn?.classList.toggle('text-purple-400', input.type === 'text');
}

function showFeedback(message, type = 'success') {
  const banner = $('#feedback-banner'), text = $('#feedback-text'), icon = $('#feedback-icon');
  if (!banner || !text) return;
  banner.classList.remove('hidden', 'bg-purple-500/15', 'border-purple-500/40', 'text-purple-200', 'bg-emerald-500/15', 'border-emerald-500/40', 'text-emerald-200');
  if (type === 'success') {
    banner.classList.add('bg-purple-500/15', 'border-purple-500/40', 'text-purple-200');
    if (icon) icon.textContent = '🔥';
  } else {
    banner.classList.add('bg-emerald-500/15', 'border-emerald-500/40', 'text-emerald-200');
    if (icon) icon.textContent = '✉️';
  }
  text.textContent = message;
}
function hideFeedback() { $('#feedback-banner')?.classList.add('hidden'); }

function enterWorkoutApp() {
  if (!authSession || !authSession.loggedIn) setSession({ loggedIn: true, user: 'Atleta' });
  if (location.hash !== '#criar') location.hash = '#criar';
  route();
}

async function handleAuthSubmit(event, mode) {
  event.preventDefault();
  if (mode === 'login') {
    const email = ($('#login-email')?.value || '').trim();
    const password = $('#login-password')?.value || '';
    if (serverOnline) {
      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) { showFeedback(data.error || 'Falha no login.', 'info'); return; }
        const meRes = await fetch('/api/me');
        const me = meRes.ok ? await meRes.json() : {};
        setLoggedIn(data.user.name, data.user.email, me.data);
        enterWorkoutApp();
        return;
      } catch (e) { /* fallback local */ }
    }
    setLoggedIn(email ? email.split('@')[0] : 'Atleta', email);
    enterWorkoutApp();
  } else {
    const name = ($('#signup-name')?.value || '').trim();
    const email = ($('#signup-email')?.value || '').trim();
    const focus = $('#signup-focus')?.value || 'hibrido';
    const password = $('#signup-password')?.value || '';
    if (serverOnline) {
      try {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, focus, password })
        });
        const data = await res.json();
        if (!res.ok) { showFeedback(data.error || 'Erro ao cadastrar.', 'info'); return; }
        setLoggedIn(data.user.name, data.user.email, null);
        enterWorkoutApp();
        return;
      } catch (e) { /* fallback local */ }
    }
    setLoggedIn(name || 'Atleta', email);
    enterWorkoutApp();
  }
}

function triggerForgotPassword() { showFeedback('Link de redefinição enviado para o seu e-mail.', 'info'); }
function socialAuth(provider) { setLoggedIn(`Conta ${provider}`); enterWorkoutApp(); }

/* ================= CANVAS DA GALÁXIA & CONSTELAÇÃO 3D ================= */
(function initConstellationCanvas() {
  const canvas = $('#fitness-constellation');
  const wrapper = $('#constellation-wrapper');
  if (!canvas || !wrapper) return;
  const ctx = canvas.getContext('2d');

  let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let galaxyLayer = null, moonLayer = null;
  const pointer = { x: -1000, y: -1000, normX: 0, normY: 0, smoothX: 0, smoothY: 0 };
  let cameraShake = 0, popCount = 0;
  let deepStars = [], brightStars = [], cosmicDust = [];

  const FITNESS_TYPES = [
    { id: 'kettlebell', label: 'Kettlebell Ferro 24kg', tag: '+100 XP FORÇA', radius: 34 },
    { id: 'barbell', label: 'Barra Olímpica 200kg', tag: 'NEW PR! +200 XP', radius: 38 },
    { id: 'sled', label: 'Hyrox Sled Push 152kg', tag: 'HYROX PRO +250 XP', radius: 36 },
    { id: 'dumbbell', label: 'Halter Sextavado 40kg', tag: 'HIPERTROFIA +120 XP', radius: 33 },
    { id: 'wallball', label: 'Wall Ball Hyrox 9kg', tag: '100 REPS UNBROKEN', radius: 33 },
    { id: 'ergometer', label: 'Turbina SkiErg / RowErg', tag: 'PACE 1:38/500m', radius: 34 },
    { id: 'plate', label: 'Anilha Calibrada 25kg', tag: 'CARGA MÁXIMA', radius: 32 }
  ];

  let fitnessNodes = [], fragments = [], particles = [], shockwaves = [], floatingTexts = [], meteors = [];
  const METEOR_INTERVAL_SEC = 40;
  let meteorTimerSec = METEOR_INTERVAL_SEC;

  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  function buildPhotorealisticGalaxyLayer(w, h) {
    const off = document.createElement('canvas'), pad = 80;
    off.width = (w + pad * 2) * dpr; off.height = (h + pad * 2) * dpr;
    const octx = off.getContext('2d'); octx.scale(dpr, dpr);
    const totalW = w + pad * 2, totalH = h + pad * 2, rand = seededRandom(90421);
    const baseGrad = octx.createRadialGradient(totalW * 0.65, totalH * 0.35, 30, totalW * 0.5, totalH * 0.5, Math.max(totalW, totalH) * 0.9);
    baseGrad.addColorStop(0, '#1d0b36'); baseGrad.addColorStop(0.35, '#0f061f'); baseGrad.addColorStop(0.72, '#07030e'); baseGrad.addColorStop(1, '#030106');
    octx.fillStyle = baseGrad; octx.fillRect(0, 0, totalW, totalH);
    octx.save(); octx.translate(totalW * 0.5, totalH * 0.48); octx.rotate(-0.56);
    const bandLength = Math.hypot(totalW, totalH) * 1.3, bandWidth = Math.min(totalW, totalH) * 0.65;
    const outerBand = octx.createLinearGradient(0, -bandWidth, 0, bandWidth);
    outerBand.addColorStop(0, 'rgba(15, 6, 30, 0)'); outerBand.addColorStop(0.5, 'rgba(147, 51, 234, 0.48)'); outerBand.addColorStop(1, 'rgba(15, 6, 30, 0)');
    octx.fillStyle = outerBand; octx.fillRect(-bandLength / 2, -bandWidth, bandLength, bandWidth * 2);
    for (let i = 0; i < 1800; i++) {
      const sx = (rand() - 0.5) * bandLength, sy = (rand() - 0.5) * (rand() - 0.5) * bandWidth * 1.9;
      octx.fillStyle = `rgba(243, 232, 255, ${rand() * 0.7 + 0.15})`;
      octx.fillRect(sx, sy, rand() * 1.1 + 0.2, rand() * 1.1 + 0.2);
    }
    octx.restore();
    return off;
  }

  function buildPhotorealisticMoonLayer(radius) {
    const size = radius * 6, off = document.createElement('canvas');
    off.width = size * dpr; off.height = size * dpr;
    const mctx = off.getContext('2d'); mctx.scale(dpr, dpr);
    const cx = size / 2, cy = size / 2;
    const corona = mctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 2.8);
    corona.addColorStop(0, 'rgba(233, 213, 255, 0.42)'); corona.addColorStop(1, 'rgba(0,0,0,0)');
    mctx.fillStyle = corona; mctx.beginPath(); mctx.arc(cx, cy, radius * 2.8, 0, Math.PI * 2); mctx.fill();
    const g = mctx.createRadialGradient(cx - radius * 0.35, cy - radius * 0.35, radius * 0.1, cx, cy, radius);
    g.addColorStop(0, '#faf5ff'); g.addColorStop(0.55, '#9333ea'); g.addColorStop(1, '#1e0836');
    mctx.fillStyle = g; mctx.beginPath(); mctx.arc(cx, cy, radius, 0, Math.PI * 2); mctx.fill();
    return { canvas: off, size, radius };
  }

  function resizeCanvas() {
    const rect = wrapper.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = rect.width; height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    galaxyLayer = buildPhotorealisticGalaxyLayer(width, height);
    moonLayer = buildPhotorealisticMoonLayer(Math.max(30, Math.min(width, height) * 0.072));
    deepStars = Array.from({ length: Math.floor((width * height) / 2200) }, () => ({
      x: Math.random() * width, y: Math.random() * height, size: Math.random() * 1.4 + 0.35,
      alpha: Math.random() * 0.75 + 0.2, speed: Math.random() * 0.003 + 0.001, phase: Math.random() * Math.PI * 2, depth: 0.25 + Math.random() * 0.75
    }));
    brightStars = Array.from({ length: Math.floor((width * height) / 16000) }, () => ({
      x: Math.random() * width, y: Math.random() * height, size: 1.8 + Math.random() * 1.5, phase: Math.random() * Math.PI * 2, depth: 0.9
    }));
    if (!fitnessNodes.length) initFitnessNodes();
    else fitnessNodes.forEach((node, i) => { const a = getAnchorPosition(i); node.baseX = a.x; node.baseY = a.y; });
  }
  window.resizeIntroCanvas = resizeCanvas;

  function getAnchorPosition(i) {
    const layout = [
      { nx: 0.17, ny: 0.20 }, { nx: 0.48, ny: 0.15 }, { nx: 0.82, ny: 0.24 },
      { nx: 0.28, ny: 0.56 }, { nx: 0.67, ny: 0.52 }, { nx: 0.16, ny: 0.86 }, { nx: 0.84, ny: 0.85 }
    ];
    const p = layout[i % layout.length];
    return { x: 68 + p.nx * Math.max(200, width - 136), y: 100 + p.ny * Math.max(180, height - 320) };
  }
  function initFitnessNodes() {
    fitnessNodes = FITNESS_TYPES.map((item, idx) => {
      const a = getAnchorPosition(idx);
      return { ...item, baseX: a.x, baseY: a.y, x: a.x, y: a.y, orbitRadiusX: 10 + Math.random() * 12, orbitRadiusY: 9 + Math.random() * 11, orbitSpeed: (0.0006 + Math.random() * 0.0004) * (idx % 2 ? 1 : -1), angle: idx * 1.1, rotAngle: 0, state: 'active', respawnAt: 0, scale: 1, hovered: false };
    });
  }
  function popFitnessNode(node) {
    if (node.state !== 'active') return;
    node.state = 'popped'; node.respawnAt = performance.now() + 4000; node.hovered = false; cameraShake = 7;
    popCount++; const el = $('#pop-counter'); if (el) el.textContent = popCount;
    shockwaves.push({ x: node.x, y: node.y, radius: node.radius * 0.3, maxRadius: node.radius * 3, alpha: 0.95, lineWidth: 2.4 });
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2, spd = 2 + Math.random() * 6;
      particles.push({ x: node.x, y: node.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, size: 1.5 + Math.random() * 3, alpha: 1, decay: 0.02, color: i % 2 ? '#c084fc' : '#fff' });
    }
    floatingTexts.push({ x: node.x, y: node.y - 12, vy: -1.3, text: node.tag, subtext: node.label, alpha: 1 });
  }
  window.spawnAmpouleMeteor = function () {
    meteorTimerSec = METEOR_INTERVAL_SEC;
    const el = $('#meteor-countdown'); if (el) el.textContent = `(${meteorTimerSec}s)`;
    const startX = width + 60, startY = 40 + Math.random() * (height * 0.25);
    const dx = -width - 160, dy = height * 0.5;
    const dist = Math.hypot(dx, dy);
    meteors.push({ x: startX, y: startY, vx: (dx / dist) * 6.5, vy: (dy / dist) * 6.5, angle: Math.atan2(dy, dx), trail: [], life: 0, maxLife: dist / 6.5 + 20 });
  };
  setInterval(() => {
    const intro = $('#intro');
    if (intro && intro.hidden) return;
    if (--meteorTimerSec <= 0) window.spawnAmpouleMeteor();
    else { const el = $('#meteor-countdown'); if (el) el.textContent = `(${meteorTimerSec}s)`; }
  }, 1000);

  function animate(now) {
    const intro = $('#intro');
    if (intro && !intro.hidden && width > 0 && height > 0) {
      pointer.smoothX += (pointer.normX - pointer.smoothX) * 0.06;
      pointer.smoothY += (pointer.normY - pointer.smoothY) * 0.06;
      ctx.save();
      if (cameraShake > 0.1) { ctx.translate((Math.random() - 0.5) * cameraShake, (Math.random() - 0.5) * cameraShake); cameraShake *= 0.86; }
      if (galaxyLayer) ctx.drawImage(galaxyLayer, -80 - pointer.smoothX * 18, -80 - pointer.smoothY * 18, width + 160, height + 160);
      if (moonLayer) ctx.drawImage(moonLayer.canvas, width * 0.77 - moonLayer.size / 2 - pointer.smoothX * 26, height * 0.19 - moonLayer.size / 2 - pointer.smoothY * 26, moonLayer.size, moonLayer.size);
      for (const s of deepStars) {
        const sx = (s.x - pointer.smoothX * 14 * s.depth + width) % width, sy = (s.y - pointer.smoothY * 14 * s.depth + height) % height;
        ctx.fillStyle = `rgba(243,232,255,${s.alpha * (0.5 + 0.5 * Math.sin(now * s.speed + s.phase))})`;
        ctx.beginPath(); ctx.arc(sx, sy, s.size, 0, Math.PI * 2); ctx.fill();
      }
      for (const node of fitnessNodes) {
        if (node.state === 'popped') { if (now >= node.respawnAt) { node.state = 'spawning'; node.scale = 0.05; } else continue; }
        if (node.state === 'spawning') { node.scale += (1 - node.scale) * 0.14; if (node.scale > 0.98) { node.scale = 1; node.state = 'active'; } }
        node.angle += node.orbitSpeed * 16;
        node.x = node.baseX + Math.cos(node.angle) * node.orbitRadiusX - pointer.smoothX * 30;
        node.y = node.baseY + Math.sin(node.angle) * node.orbitRadiusY - pointer.smoothY * 30;
        ctx.save(); ctx.translate(node.x, node.y); ctx.scale(node.scale * (node.hovered ? 1.15 : 1), node.scale * (node.hovered ? 1.15 : 1));
        const g = ctx.createRadialGradient(0, 0, 4, 0, 0, node.radius * 1.4);
        g.addColorStop(0, 'rgba(192,132,252,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, node.radius * 1.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#181328'; ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, node.radius * 0.62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f5d0fe'; ctx.font = '700 10px Inter,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(node.id.slice(0, 3).toUpperCase(), 0, 0);
        if (node.hovered) { ctx.fillStyle = '#fff'; ctx.font = '600 11px Inter,sans-serif'; ctx.fillText(node.label, 0, node.radius + 14); }
        ctx.restore();
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) { const sw = shockwaves[i]; sw.radius += (sw.maxRadius - sw.radius) * 0.14; sw.alpha -= 0.032; if (sw.alpha <= 0) { shockwaves.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2); ctx.strokeStyle = `rgba(216,180,254,${sw.alpha})`; ctx.lineWidth = sw.lineWidth; ctx.stroke(); }
      for (let i = particles.length - 1; i >= 0; i--) { const p = particles[i]; p.x += p.vx; p.y += p.vy; p.alpha -= p.decay; if (p.alpha <= 0) { particles.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.globalAlpha = p.alpha; ctx.fill(); ctx.globalAlpha = 1; }
      for (let i = floatingTexts.length - 1; i >= 0; i--) { const ft = floatingTexts[i]; ft.y += ft.vy; ft.alpha -= 0.017; if (ft.alpha <= 0) { floatingTexts.splice(i, 1); continue; } ctx.save(); ctx.globalAlpha = ft.alpha; ctx.textAlign = 'center'; ctx.font = '800 13px Inter,sans-serif'; ctx.fillStyle = '#f5d0fe'; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore(); }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i]; m.x += m.vx; m.y += m.vy; m.life++; m.trail.push({ x: m.x, y: m.y }); if (m.trail.length > 26) m.trail.shift();
        for (let t = 1; t < m.trail.length; t++) { ctx.beginPath(); ctx.moveTo(m.trail[t - 1].x, m.trail[t - 1].y); ctx.lineTo(m.trail[t].x, m.trail[t].y); ctx.strokeStyle = `rgba(168,85,247,${(t / m.trail.length) * 0.85})`; ctx.lineWidth = (t / m.trail.length) * 11; ctx.stroke(); }
        ctx.fillStyle = '#e879f9'; ctx.beginPath(); ctx.arc(m.x, m.y, 7, 0, Math.PI * 2); ctx.fill();
        if (m.life > m.maxLife) meteors.splice(i, 1);
      }
      ctx.restore();
    }
    requestAnimationFrame(animate);
  }
  function updatePointer(cx, cy) {
    const r = canvas.getBoundingClientRect();
    pointer.x = cx - r.left; pointer.y = cy - r.top;
    pointer.normX = (pointer.x / width - 0.5) * 2; pointer.normY = (pointer.y / height - 0.5) * 2;
    let any = false;
    fitnessNodes.forEach(n => { n.hovered = n.state === 'active' && Math.hypot(pointer.x - n.x, pointer.y - n.y) <= n.radius + 12; if (n.hovered) any = true; });
    canvas.style.cursor = any ? 'pointer' : 'default';
  }
  canvas.addEventListener('mousemove', e => updatePointer(e.clientX, e.clientY));
  canvas.addEventListener('mouseleave', () => { pointer.normX = 0; pointer.normY = 0; fitnessNodes.forEach(n => (n.hovered = false)); });
  canvas.addEventListener('click', e => { updatePointer(e.clientX, e.clientY); const hit = fitnessNodes.find(n => n.hovered); if (hit) popFitnessNode(hit); });
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  requestAnimationFrame(animate);
})();

/* =========================================================================
3. ROTAS DO APLICATIVO
   ========================================================================= */
const ROUTES = ['criar', 'treino', 'progressao', 'exercicios'];

function route() {
  const h = location.hash.slice(1);
  const intro = $('#intro'), app = $('#app');
  closeSheet(); closeProfile(); $('#ov-done')?.remove();

  if (!ROUTES.includes(h)) {
    if (intro) intro.hidden = false;
    if (app) app.hidden = true;
    hideFeedback(); syncAuthUI();
    if (window.resizeIntroCanvas) requestAnimationFrame(window.resizeIntroCanvas);
    return;
  }
  if (!authSession || !authSession.loggedIn) setSession({ loggedIn: true, user: 'Atleta' });
  if (intro) intro.hidden = true;
  if (app) app.hidden = false;
  ROUTES.forEach(r => { const v = $('#v-' + r); if (v) v.hidden = r !== h; });
  $$('.tab').forEach(t => t.dataset.tab === h ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  renderProfile();
  window.scrollTo({ top: 0 });
  ({ criar: renderCriar, treino: renderTreino, progressao: renderProg, exercicios: renderExPage })[h]();
}
window.addEventListener('hashchange', route);

/* ================= CORPO HOLOGRÁFICO FUTURISTA + CRIAR ================= */
let criarMode = 'holo';
let holoSide = 'front';
let holoSelected = 'Peito';

function holoBodySVG(side, selected) {
  const active = k => selected === k ? 'is-active' : '';
  if (side === 'front') {
    return `<svg class="holo-svg" viewBox="0 0 320 520" role="img" aria-label="Holograma muscular frontal">
      <path class="body-shell" d="M160 22c18 0 30 14 30 33 0 15-7 27-14 34l36 16c18 8 34 22 44 46l18 92c3 14-12 20-21 10l-22-74-8 66 10 112-8 104c-1 14-26 14-28 0l-6-98-11-64-11 64-6 98c-2 14-27 14-28 0l-8-104 10-112-8-66-22 74c-9 10-24 4-21-10l18-92c10-24 26-38 44-46l36-16c-7-7-14-19-14-34 0-19 12-33 30-33z"/>
      <path class="muscle ${active('Ombro')}" data-holo="Ombro" d="M126 106c-18 5-30 17-36 36l22 10 18-32z"/>
      <path class="muscle ${active('Ombro')}" data-holo="Ombro" d="M194 106c18 5 30 17 36 36l-22 10-18-32z"/>
      <path class="muscle ${active('Peito')}" data-holo="Peito" d="M128 112h30v54c-18 2-31-8-34-26z"/>
      <path class="muscle ${active('Peito')}" data-holo="Peito" d="M162 112h30l4 28c-3 18-16 28-34 26z"/>
      <path class="muscle ${active('Core')}" data-holo="Core" d="M138 174h44v84h-44z"/>
      <path class="muscle ${active('Bíceps')}" data-holo="Bíceps" d="M98 158l18 6-6 58-18-6z"/>
      <path class="muscle ${active('Bíceps')}" data-holo="Bíceps" d="M222 158l-18 6 6 58 18-6z"/>
      <path class="muscle ${active('Quadríceps')}" data-holo="Quadríceps" d="M122 268h34l-6 108-26-4z"/>
      <path class="muscle ${active('Quadríceps')}" data-holo="Quadríceps" d="M164 268h34l2 104-26 4z"/>
      <path class="muscle ${active('Panturrilha')}" data-holo="Panturrilha" d="M126 392h22l-4 76h-16z"/>
      <path class="muscle ${active('Panturrilha')}" data-holo="Panturrilha" d="M172 392h22l2 76h-16z"/>
    </svg>`;
  }
  return `<svg class="holo-svg" viewBox="0 0 320 520" role="img" aria-label="Holograma muscular posterior">
    <path class="body-shell" d="M160 22c18 0 30 14 30 33 0 15-7 27-14 34l36 16c18 8 34 22 44 46l18 92c3 14-12 20-21 10l-22-74-8 66 10 112-8 104c-1 14-26 14-28 0l-6-98-11-64-11 64-6 98c-2 14-27 14-28 0l-8-104 10-112-8-66-22 74c-9 10-24 4-21-10l18-92c10-24 26-38 44-46l36-16c-7-7-14-19-14-34 0-19 12-33 30-33z"/>
    <path class="muscle ${active('Ombro')}" data-holo="Ombro" d="M126 106l20 14-22 24-24-12z"/>
    <path class="muscle ${active('Ombro')}" data-holo="Ombro" d="M194 106l-20 14 22 24 24-12z"/>
    <path class="muscle ${active('Costas')}" data-holo="Costas" d="M128 118h64l-14 114h-36z"/>
    <path class="muscle ${active('Tríceps')}" data-holo="Tríceps" d="M98 158l18 6-6 58-18-6z"/>
    <path class="muscle ${active('Tríceps')}" data-holo="Tríceps" d="M222 158l-18 6 6 58 18-6z"/>
    <path class="muscle ${active('Glúteo')}" data-holo="Glúteo" d="M122 244h76l-6 48h-64z"/>
    <path class="muscle ${active('Posterior')}" data-holo="Posterior" d="M125 298h31l-4 82-25-2z"/>
    <path class="muscle ${active('Posterior')}" data-holo="Posterior" d="M164 298h31l2 80-25 2z"/>
    <path class="muscle ${active('Panturrilha')}" data-holo="Panturrilha" d="M126 392h22l-4 76h-16z"/>
    <path class="muscle ${active('Panturrilha')}" data-holo="Panturrilha" d="M172 392h22l2 76h-16z"/>
  </svg>`;
}

function renderCriar() {
  const v = $('#v-criar');
  if (!v) return;
  const m = MUSCLES.find(x => x.k === holoSelected) || MUSCLES[0];
  const count = EXERCISES.filter(m.f).length;
  const lastDone = done[0];

  v.innerHTML = `<div class="criar-top">
    <div><h1 class="h">Qual treino <em>hoje?</em></h1><p class="sub">Toque no holograma muscular ou nos cards para montar sua sessão.</p></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <div class="seg" role="group">
        <button type="button" data-act="criarmode" data-mode="holo" aria-pressed="${criarMode === 'holo'}">Holograma 3D</button>
        <button type="button" data-act="criarmode" data-mode="cards" aria-pressed="${criarMode === 'cards'}">Cards</button>
      </div>
      ${lastDone ? `<button type="button" class="btn sm pri" data-act="repeat-last">↻ Repetir último treino</button>` : ''}
      <button type="button" class="btn sm" data-act="save-routine">+ Salvar rotina</button>
    </div>
  </div>

  ${routines.length ? `<div class="routines-bar"><span class="rlbl">Rotinas salvas</span>${routines.map(r => `<button type="button" class="rchip" data-act="load-routine" data-rid="${r.id}">${esc(r.name)} <span class="rx" data-act="del-routine" data-rid="${r.id}" title="Excluir">✕</span></button>`).join('')}</div>` : ''}

  <div class="sec">
    ${criarMode === 'holo' ? `<div class="holo-wrap">
      <div class="holo-stage">
        <i class="holo-scan" aria-hidden="true"></i>
        <div class="holo-hud">
          <span class="holo-status">Holograma Ativo</span>
          <div class="seg">
            <button type="button" data-act="holoside" data-side="front" aria-pressed="${holoSide === 'front'}">Frente</button>
            <button type="button" data-act="holoside" data-side="back" aria-pressed="${holoSide === 'back'}">Costas</button>
          </div>
        </div>
        ${holoBodySVG(holoSide, holoSelected)}
      </div>
      <div class="holo-panel">
        <div>
          <span class="hp-tag">Análise Muscular</span>
          <h3>${esc(m.k)}</h3>
          <p class="hp-desc">${esc(m.d)}</p>
          <div class="hp-stat" style="margin-top:14px">
            <div><small>Exercícios</small><strong class="num">${count}</strong></div>
            <div><small>No dia atual</small><strong class="num">${activeDay().items.length}</strong></div>
          </div>
          <div class="hp-quick" style="margin-top:14px">
            ${MUSCLES.map(x => `<button type="button" class="gbtn" data-act="holopick" data-k="${x.k}" aria-pressed="${x.k === holoSelected}">${x.k}</button>`).join('')}
          </div>
        </div>
        <button type="button" class="btn pri" data-act="muscle" data-k="${m.k}">Escolher exercícios de ${esc(m.k)} →</button>
      </div>
    </div>` : `<div class="styles">${MUSCLES.map((x, i) => `<button class="style stg" style="--i:${i}" data-act="muscle" data-k="${x.k}" aria-haspopup="dialog"><span class="n">${x.k}</span><span class="d">${x.d}</span></button>`).join('')}</div>`}
  </div>`;
}

/* ================= BIBLIOTECA & FAVORITOS ================= */
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const libStates = {};
const isFav = id => (favs || []).includes(id);
function toggleFav(id) {
  favs = favs || [];
  const i = favs.indexOf(id);
  if (i > -1) favs.splice(i, 1); else favs.push(id);
  saveAll();
}

function libHTML(key, addable) {
  const st = libStates[key] || (libStates[key] = { q: '', g: 'Todos', lim: 60, favOnly: false });
  return `<div class="lib-ctl">
    <input class="inp" id="q-${key}" type="search" placeholder="Buscar exercício (ex.: supino, agachamento)" value="${esc(st.q)}" data-lib="${key}" data-act-in="libq" autocomplete="off">
    <div class="lib-g" role="group">
      <button class="gbtn" data-act="libfav" data-lib="${key}" aria-pressed="${!!st.favOnly}">★ Favoritos</button>
      ${['Todos', ...GROUPS].map(g => `<button class="gbtn" data-act="libg" data-lib="${key}" data-g="${g}" aria-pressed="${!st.favOnly && st.g === g}">${g}</button>`).join('')}
    </div>
  </div><div class="count num" id="cnt-${key}"></div><div class="lib-list" id="list-${key}" data-add="${addable ? 1 : 0}"></div>`;
}
function libList(key) {
  const st = libStates[key], box = $('#list-' + key); if (!box) return;
  const addable = box.dataset.add === '1';
  const q = norm(st.q.trim());
  const all = EXERCISES.filter(e =>
    (!st.favOnly || isFav(e.id)) &&
    (st.favOnly || st.g === 'Todos' || e.group === st.g) &&
    (!q || norm(e.name + ' ' + e.equip + ' ' + e.group).includes(q))
  );
  const shown = all.slice(0, st.lim);
  const cntEl = $('#cnt-' + key);
  if (cntEl) cntEl.textContent = `${all.length} exercício${all.length === 1 ? '' : 's'}`;
  box.innerHTML = shown.map(e => `<div class="lrow">
    <button class="ib fav" data-act="fav" data-ex="${e.id}" aria-pressed="${isFav(e.id)}" aria-label="Favoritar ${esc(e.name)}">★</button>
    <div class="t"><button data-act="info" data-ex="${e.id}">${esc(e.name)}</button><div class="m">${e.group} · ${esc(e.equip)}</div></div>
    <button class="ib vid" data-act="info" data-ex="${e.id}">${ico.video}<span>Vídeo</span></button>
    ${addable ? `<button class="ib add" data-act="add" data-ex="${e.id}">${ico.plus}</button>` : ''}
  </div>`).join('') + (all.length > shown.length ? `<button class="btn" style="grid-column:1/-1" data-act="libmore" data-lib="${key}">Mostrar mais (${all.length - shown.length})</button>` : '');
}
function renderExPage() {
  const v = $('#v-exercicios'); if (!v) return;
  v.innerHTML = `<h1 class="h">Biblioteca de <em>exercícios</em></h1><p class="sub">Favorite seus preferidos e toque em qualquer exercício para ver o passo a passo.</p><div class="sec">${libHTML('page', false)}</div>`;
  libList('page');
}
function openLib() {
  $('#modals').insertAdjacentHTML('beforeend', `<div class="ov" id="ov-lib" data-act="closeov"><div class="pnl" role="dialog"><div class="pnl-h"><h2>Adicionar ao ${esc(activeDay().name)}</h2><button class="ib" data-act="close" data-t="lib">${ico.x}</button></div>${libHTML('modal', true)}</div></div>`);
  libList('modal');
}
function openDetail(id) {
  const e = EXERCISES[id]; if (!e) return;
  $('#ov-detail')?.remove();
  $('#modals').insertAdjacentHTML('beforeend', `<div class="ov top2" id="ov-detail" data-act="closeov"><div class="pnl" role="dialog"><div class="pnl-h"><h2>${esc(e.name)}</h2><button class="ib" data-act="close" data-t="detail">${ico.x}</button></div>
    <div class="video">${e.video ? `<video controls playsinline src="${esc(e.video)}"></video>` : `<div class="ph"><span class="p">${ico.play}</span>Vídeo em breve</div>`}</div>
    <div class="tags"><span class="pill">${e.group}</span><span class="pill">${esc(e.equip)}</span></div>
    <p class="hint" style="margin-top:6px">Músculos: ${esc(GROUP_INFO[e.group])}</p>
    <h3 class="disp" style="font-size:22px;margin-top:18px">Como fazer</h3>
    <ol class="steps">${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <div class="tipbox"><b>Dica:</b> ${esc(e.tip)}</div>
    <div class="bar"><button class="btn pri" data-act="add" data-ex="${e.id}">${ico.plus} Adicionar ao ${esc(activeDay().name)}</button></div></div></div>`);
}
function closeTop() { for (const id of ['detail', 'lib', 'done']) { const o = $('#ov-' + id); if (o) { o.remove(); return; } } }

/* ================= SHEET DE ESCOLHA (COM BUSCA & FAVORITOS) ================= */
const sheet = { k: null, q: '', onlyFav: false, picked: new Set(), timer: 0, busy: false };
function sheetEl() {
  let el = $('#sheet'); if (el) return el;
  $('#modals').insertAdjacentHTML('beforeend', `<div class="sh" id="sheet" inert><div class="sh-p" role="dialog">
    <div class="pnl-h"><div><h2 id="sh-t"></h2><p class="hint" style="margin:6px 0 0">Busque, favorite e selecione os exercícios.</p></div><button class="ib" data-act="sh-close">${ico.x}</button></div>
    <div class="sh-search"><input class="inp" id="sh-q" type="search" placeholder="Buscar neste músculo..." autocomplete="off"></div>
    <div class="sh-chips" id="sh-chips"></div>
    <div class="sh-list" id="sh-list"></div>
    <div class="sh-foot"><button class="btn pri" id="sh-go" data-act="sh-go"></button></div></div></div>`);
  el = $('#sheet'); el.offsetWidth; return el;
}
function sheetList() {
  const m = MUSCLES.find(x => x.k === sheet.k) || MUSCLES[0];
  const inDay = new Set(activeDay().items.map(i => i.ex));
  const q = norm(sheet.q.trim());
  $('#sh-t').textContent = m.k;
  $('#sh-chips').innerHTML = `<button class="gbtn" data-act="sh-fav" aria-pressed="${sheet.onlyFav}">★ Favoritos</button>` +
    MUSCLES.map(x => `<button class="gbtn" data-act="sh-chip" data-k="${x.k}" aria-pressed="${!sheet.onlyFav && x.k === m.k}">${x.k}</button>`).join('');
  const items = EXERCISES.filter(e =>
    (sheet.onlyFav ? isFav(e.id) : m.f(e)) &&
    (!q || norm(e.name + ' ' + e.equip).includes(q))
  );
  $('#sh-list').innerHTML = items.map(e => {
    const has = inDay.has(e.id);
    return `<div class="pick${has ? ' has' : ''}">
      <button class="pick-b" data-act="pick" data-ex="${e.id}" ${has ? 'disabled' : `aria-pressed="${sheet.picked.has(e.id)}"`}>
        <span class="box">${ico.check}</span><span class="t"><b>${esc(e.name)}</b><small>${has ? 'Já está no treino' : esc(e.equip)}</small></span></button>
      <button class="ib fav" data-act="fav" data-ex="${e.id}" aria-pressed="${isFav(e.id)}">★</button>
      <button class="ib vid" data-act="info" data-ex="${e.id}">${ico.video}</button></div>`;
  }).join('') || `<div class="empty">Nenhum exercício encontrado.</div>`;
  sheetCount();
}
function sheetCount() {
  const b = $('#sh-go'), n = sheet.picked.size;
  if (!b) return;
  b.disabled = !n;
  b.textContent = n ? `Começar treino (${n}) →` : 'Selecione um exercício';
}
function openSheet(k, x, y) {
  const el = sheetEl();
  clearTimeout(sheet.timer);
  sheet.k = k; sheet.q = ''; sheet.onlyFav = false;
  const qi = $('#sh-q'); if (qi) qi.value = '';
  sheetList();
  const p = $('.sh-p', el), r = p.getBoundingClientRect();
  p.style.setProperty('--ox', (x - r.left) + 'px'); p.style.setProperty('--oy', (y - r.top) + 'px');
  el.inert = false; el.classList.add('on');
  document.documentElement.style.overflow = 'hidden';
}
function closeSheet() {
  const el = $('#sheet'); if (!el) return;
  el.classList.remove('on'); el.inert = true; document.documentElement.style.overflow = '';
  clearTimeout(sheet.timer); sheet.timer = setTimeout(() => sheet.picked.clear(), 400);
}
function addToDay(exId, sets, reps) {
  const d = activeDay(), e = EXERCISES[exId], hy = e.group === 'Hyrox';
  sets = sets || (hy ? 1 : 3); reps = reps || (hy ? 'livre' : '10');
  d.items.push({ id: uid(), ex: exId, sets, reps, rows: Array.from({ length: sets }, () => ({ kg: '', reps: '', done: false })) });
  saveAll(); return e;
}
function startPicked(btn) {
  if (sheet.busy || !sheet.picked.size) return;
  sheet.busy = true;
  const inDay = new Set(activeDay().items.map(i => i.ex));
  [...sheet.picked].forEach(id => { if (!inDay.has(id)) addToDay(id); });
  btn.animate([{ scale: '1' }, { scale: '.9 .86', offset: .4 }, { scale: '1.07 1.1', offset: .75 }, { scale: '1' }], { duration: 380 });
  setTimeout(() => { sheet.busy = false; closeSheet(); location.hash = '#treino'; }, 350);
}

/* ================= PERFIL ================= */
function renderProfile() {
  const box = $('#profile'); if (!box) return;
  const u = authSession || {}, name = u.user || 'Atleta', ini = esc([...name.trim()][0] || 'A').toUpperCase();
  const email = u.email || '';
  box.innerHTML = `<button class="av" data-act="profile" aria-expanded="false">${ini}</button>
    <div class="pop" id="pop" inert>
      <div class="pop-h"><span class="av big">${ini}</span><div class="pop-id"><b>${esc(name)}</b><span>${email ? esc(email) : 'Sessão local'}</span></div></div>
      <div class="pop-row"><small>Sincronização</small><span>${serverOnline && email ? 'SQLite conectado' : 'Local (offline)'}</span></div>
      <button class="btn pop-out" data-act="logout">${email ? 'Sair da conta' : 'Entrar com e-mail'}</button></div>`;
}
function toggleProfile(open) {
  const p = $('#pop'), b = $('#profile .av'); if (!p) return;
  open = open ?? !p.classList.contains('on');
  p.classList.toggle('on', open); p.inert = !open; b?.setAttribute('aria-expanded', String(open));
}
function closeProfile() { if ($('#pop')?.classList.contains('on')) toggleProfile(false); }
document.addEventListener('pointerdown', e => { if (!e.target.closest('#profile')) closeProfile(); });

/* ================= TREINO ================= */
function lastLog(exId) {
  const a = logs[exId]; if (!a || !a.length) return null;
  const s = a[a.length - 1]; let best = null;
  s.sets.forEach(x => { if (!best || x.kg >= best.kg) best = x; });
  return { t: s.t, best };
}
function renderTreino() {
  const v = $('#v-treino'), d = activeDay(); if (!v || !d) return;
  purgeDone();
  v.innerHTML = `<h1 class="h">Meu <em>treino</em></h1><p class="sub">Marque cada série para iniciar o descanso automático. Ao salvar, recordes disparam comemoração.</p>
  ${done.length ? `<button class="donebtn" data-act="opendone"><span class="dc">${ico.check}</span><span class="dt"><b>Treinos feitos hoje</b><small>${done.length} treino${done.length > 1 ? 's' : ''} · expira em 6h</small></span><span class="dgo">→</span></button>` : ''}
  <div class="sec"><div class="days">${plan.days.map(x => `<button class="day" data-act="day" data-id="${x.id}" data-re="treino" aria-pressed="${x.id === plan.active}">${esc(x.name)}</button>`).join('')}</div>
  ${d.items.length ? `<div class="wk">${d.items.map(it => {
    const e = EXERCISES[it.ex], l = lastLog(e.id), pr = bestEverKg(e.id);
    return `<div class="wcard stg" style="--i:${Math.min(d.items.indexOf(it), 8)}" data-item="${it.id}">
      <div class="whead"><div><h3>${esc(e.name)}</h3><div class="hint">${e.group} · ${esc(e.equip)} · PR ${fmt(pr)} kg</div>
      ${l ? `<div class="last num">Última: ${fmt(l.best.kg)} kg × ${esc(l.best.reps)} (${ddmm(l.t)})</div>` : ''}</div>
      <div class="wacts"><button class="ib vid" data-act="info" data-ex="${e.id}">${ico.video}<span>Vídeo</span></button><button class="ib" data-act="rmex" data-item="${it.id}">${ico.x}</button></div></div>
      <div class="srow head"><span>#</span><span>Carga (kg)</span><span>Reps</span><span></span></div>
      ${it.rows.map((r, i) => `<div class="srow"><span class="sn num">${i + 1}</span>
        <input inputmode="decimal" data-f="kg" data-item="${it.id}" data-row="${i}" placeholder="${l ? fmt(l.best.kg) : '0'}" value="${esc(r.kg)}">
        <input inputmode="text" data-f="reps" data-item="${it.id}" data-row="${i}" placeholder="${esc(it.reps)}" value="${esc(r.reps)}">
        <button class="ck" data-act="done" data-item="${it.id}" data-row="${i}" aria-pressed="${r.done}">${ico.check}</button></div>`).join('')}
      <div class="wfoot"><button class="btn sm" data-act="addset" data-item="${it.id}">${ico.plus} Série</button><button class="btn sm ghost" data-act="rmset" data-item="${it.id}" ${it.rows.length < 2 ? 'disabled' : ''}>Remover série</button></div></div>`;
  }).join('')}</div>
    <div class="bar"><button class="btn pri" data-act="saveday">${ico.check} Salvar treino de hoje</button><button class="btn" data-act="save-routine">Salvar rotina</button><a class="btn" href="#criar" style="text-decoration:none">${ico.plus} Adicionar</a></div>`
    : `<div class="empty">${done.length ? 'Treino concluído. Pode montar o próximo.' : `Seu ${esc(d.name)} está vazio.`}<div class="bar" style="justify-content:center"><a class="btn pri" href="#criar" style="text-decoration:none">Montar treino</a></div></div>`}</div>`;
}
function saveDay() {
  const d = activeDay(), now = new Date().toISOString(), finished = [];
  let topPR = null;
  d.items.forEach(it => {
    const prevBest = bestEverKg(it.ex);
    const sets = it.rows.filter(r => r.done).map(r => ({ kg: num(r.kg) ?? 0, reps: r.reps !== '' ? r.reps : it.reps }));
    if (sets.length) {
      const maxKg = Math.max(...sets.map(x => x.kg));
      if (maxKg > 0 && maxKg > prevBest) {
        topPR = { name: EXERCISES[it.ex].name, kg: maxKg, prev: prevBest };
      }
      (logs[it.ex] = logs[it.ex] || []).push({ t: now, sets });
      finished.push({ id: it.id, name: EXERCISES[it.ex].name, sets });
    }
  });
  if (!finished.length) { toast('Marque ao menos uma série como feita.'); return; }
  const ids = new Set(finished.map(x => x.id));
  d.items = d.items.filter(it => !ids.has(it.id));
  done.unshift({ id: uid(), t: Date.now(), items: finished });
  saveAll();
  if (topPR) celebratePR(topPR.name, topPR.kg, topPR.prev);
  else toast(`Treino concluído: ${finished.length} exercício${finished.length > 1 ? 's' : ''}`);
  setTimeout(() => { renderTreino(); window.scrollTo({ top: 0, behavior: 'smooth' }); }, 450);
}
function openDone() {
  purgeDone(); $('#ov-done')?.remove();
  const hm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  $('#modals').insertAdjacentHTML('beforeend', `<div class="ov" id="ov-done" data-act="closeov"><div class="pnl"><div class="pnl-h"><h2>Treinos feitos hoje</h2><button class="ib" data-act="close">${ico.x}</button></div>
    <div class="dlist">${done.map(w => `<div class="dcard"><div class="dhead"><b>Concluído às ${hm(w.t)}</b></div>${w.items.map(x => `<div class="dex"><span>${esc(x.name)}</span><small>${x.sets.map(z => `${fmt(z.kg)} kg × ${esc(z.reps)}`).join(' · ')}</small></div>`).join('')}</div>`).join('')}</div></div></div>`);
}

/* ================= PROGRESSÃO, CALENDÁRIO & GRÁFICO POR MÚSCULO ================= */
let prog = { ex: null, metric: 'kg' };
const METRICS = { kg: { label: 'Carga máxima', unit: 'kg' }, vol: { label: 'Volume', unit: 'kg·reps' }, reps: { label: 'Reps máximas', unit: 'reps' } };
function sampleLogs() {
  const loads = [40, 42.5, 45, 45, 47.5, 50, 52.5];
  return loads.map((kg, i) => ({ t: new Date(Date.now() - (loads.length - 1 - i) * 7 * 864e5).toISOString(), sets: [{ kg, reps: '8' }, { kg, reps: '8' }] }));
}
function series(sessions, metric) {
  return sessions.map(s => {
    let v = metric === 'kg' ? Math.max(...s.sets.map(x => x.kg)) : metric === 'vol' ? s.sets.reduce((a, x) => a + x.kg * (num(x.reps) || 0), 0) : Math.max(...s.sets.map(x => num(x.reps) || 0));
    return { t: s.t, v, sets: s.sets };
  }).filter(p => isFinite(p.v));
}
function computeStreakAndDays() {
  const daySet = new Set();
  Object.values(logs || {}).forEach(arr => (arr || []).forEach(s => {
    const d = new Date(s.t);
    daySet.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  }));
  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (daySet.has(key)) { streak++; cursor.setDate(cursor.getDate() - 1); }
    else break;
  }
  return { daySet, streak };
}
function computeMuscleStats() {
  const map = Object.fromEntries(GROUPS.map(g => [g, 0]));
  Object.entries(logs || {}).forEach(([exId, arr]) => {
    const ex = EXERCISES[Number(exId)]; if (!ex) return;
    (arr || []).forEach(s => (s.sets || []).forEach(x => { map[ex.group] = (map[ex.group] || 0) + (Number(x.kg) || 0) * (num(x.reps) || 1); }));
  });
  return map;
}

function renderProg() {
  const v = $('#v-progressao'); if (!v) return;
  const logged = Object.keys(logs).filter(k => logs[k] && logs[k].length).map(Number);
  const sample = !logged.length;
  if (prog.ex === null || (!sample && !logged.includes(prog.ex))) prog.ex = sample ? BY_NAME.get('Supino reto com barra').id : logged[0];

  const { daySet, streak } = computeStreakAndDays();
  const now = new Date(), year = now.getFullYear(), month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calCells = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return `<div class="cal-day${daySet.has(key) ? ' hit' : ''}${day === now.getDate() ? ' today' : ''}">${day}</div>`;
  }).join('');

  const mStats = computeMuscleStats();
  const maxM = Math.max(1, ...Object.values(mStats));

  v.innerHTML = `<h1 class="h"><em>Progressão</em> de cargas</h1><p class="sub">Evolução por exercício, sequência de dias e equilíbrio muscular.</p>
  <div class="sec pgrid"><div class="card">
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;justify-content:space-between">
      <div class="field" style="flex:1;min-width:200px"><label for="pex">Exercício</label>
      <select class="inp" id="pex">${(sample ? [prog.ex] : logged).map(id => `<option value="${id}" ${id === prog.ex ? 'selected' : ''}>${esc(EXERCISES[id].name)}</option>`).join('')}</select></div>
      <div class="seg">${Object.entries(METRICS).map(([k, m]) => `<button data-act="metric" data-m="${k}" aria-pressed="${prog.metric === k}">${m.label}</button>`).join('')}</div></div>
    ${sample ? '<p class="hint" style="margin-top:12px"><span class="example">Exemplo</span> Salve um treino para ver seus dados reais.</p>' : ''}
    <div class="chartbox" id="chart"></div><div class="stats" id="stats"></div></div>
  <div style="display:grid;gap:14px;align-content:start">
    <div class="card"><h3>Anotar carga</h3>
      <div class="field"><label for="qex">Exercício</label><input class="inp" id="qex" list="exlist" placeholder="Digite para buscar"></div>
      <datalist id="exlist">${EXERCISES.map(e => `<option value="${esc(e.name)}"></option>`).join('')}</datalist>
      <div class="qrow"><div class="field"><label for="qkg">Carga (kg)</label><input class="inp" id="qkg" inputmode="decimal" placeholder="50"></div><div class="field"><label for="qreps">Reps</label><input class="inp" id="qreps" inputmode="numeric" placeholder="10"></div></div>
      <div class="bar"><button class="btn pri" data-act="quicklog">${ico.plus} Anotar</button></div></div>
    <div class="card"><h3>Histórico</h3><ul class="hist" id="hist"></ul></div></div></div>

  <div class="extras-grid">
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center"><h3>Calendário do mês</h3><span class="streak-pill">🔥 ${streak} dia${streak === 1 ? '' : 's'} seguidos</span></div>
      <div class="cal-grid">${calCells}</div>
    </div>
    <div class="card">
      <h3>Volume por grupo muscular</h3>
      <div class="mbars">${GROUPS.map(g => {
        const val = Math.round(mStats[g] || 0);
        const pct = Math.round((val / maxM) * 100);
        return `<div class="mbar"><span>${g}</span><div class="mbar-track"><i style="width:${pct}%"></i></div><span class="num" style="text-align:right;color:var(--muted)">${pct}%</span></div>`;
      }).join('')}</div>
    </div>
  </div>`;
  drawProg(true);
}
function drawProg(animate) {
  const sample = !Object.keys(logs).some(k => logs[k] && logs[k].length);
  const sessions = sample ? sampleLogs() : (logs[prog.ex] || []);
  const pts = series(sessions, prog.metric), m = METRICS[prog.metric];
  const box = $('#chart'); if (!box || !pts.length) return;
  const W = Math.max(280, box.clientWidth), H = 260, pad = { l: 44, r: 18, t: 20, b: 30 }, iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  let lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v));
  if (lo === hi) { lo = Math.max(0, lo - 2); hi += 2; }
  const X = i => pad.l + (pts.length === 1 ? iw / 2 : (i * iw) / (pts.length - 1));
  const Y = v => pad.t + ih - ((v - lo) / (hi - lo)) * ih;
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' ');
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><path d="${line}" fill="none" stroke="#a78bfa" stroke-width="2.6" stroke-linecap="round"/>${pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.v)}" r="4.5" fill="#a78bfa"/>`).join('')}</svg>`;
  const first = pts[0].v, last = pts[pts.length - 1].v, best = Math.max(...pts.map(p => p.v)), pct = first ? ((last - first) / first) * 100 : 0;
  $('#stats').innerHTML = `<div class="stat"><div class="k">Atual</div><div class="v num">${fmt(last)}</div></div><div class="stat"><div class="k">Melhor</div><div class="v num">${fmt(best)}</div></div><div class="stat"><div class="k">Evolução</div><div class="v num ${pct > 0 ? 'up' : ''}">${pct > 0 ? '+' : ''}${fmt(pct)}%</div></div><div class="stat"><div class="k">Sessões</div><div class="v num">${pts.length}</div></div>`;
  $('#hist').innerHTML = [...sessions].reverse().slice(0, 6).map(s => `<li><span class="num">${ddmm(s.t)}</span><span class="num">${s.sets.map(x => `${fmt(x.kg)}×${esc(x.reps)}`).join(', ')}</span></li>`).join('');
}

/* ================= EVENTOS GLOBAIS ================= */
document.addEventListener('click', e => {
  const holoMuscle = e.target.closest('[data-holo]');
  if (holoMuscle) {
    holoSelected = holoMuscle.dataset.holo;
    renderCriar();
    return;
  }
  const target = e.target.closest('[data-act]');
  if (!target) return;
  const act = target.dataset.act;

  if (act === 'criarmode') { criarMode = target.dataset.mode; renderCriar(); }
  else if (act === 'holoside') { holoSide = target.dataset.side; renderCriar(); }
  else if (act === 'holopick') { holoSelected = target.dataset.k; renderCriar(); }
  else if (act === 'muscle') {
    const r = target.getBoundingClientRect();
    openSheet(target.dataset.k, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  } else if (act === 'sh-chip') { sheet.onlyFav = false; sheet.k = target.dataset.k; sheetList(); }
  else if (act === 'sh-fav') { sheet.onlyFav = !sheet.onlyFav; sheetList(); }
  else if (act === 'pick') {
    const id = Number(target.dataset.ex), on = !sheet.picked.has(id);
    on ? sheet.picked.add(id) : sheet.picked.delete(id);
    target.setAttribute('aria-pressed', String(on)); sheetCount();
  } else if (act === 'sh-go') startPicked(target);
  else if (act === 'sh-close') closeSheet();
  else if (act === 'fav') {
    toggleFav(Number(target.dataset.ex));
    target.setAttribute('aria-pressed', String(isFav(Number(target.dataset.ex))));
    toast('Favoritos atualizados.');
  } else if (act === 'save-routine') {
    const d = activeDay();
    if (!d.items.length) { toast('Adicione exercícios antes de salvar a rotina.'); return; }
    const name = prompt('Nome da rotina (ex.: Treino A - Peito):', d.name);
    if (!name) return;
    routines.push({ id: uid(), name: name.trim(), items: d.items.map(x => ({ ex: x.ex, sets: x.sets, reps: x.reps })) });
    saveAll(); renderCriar(); toast(`Rotina "${name.trim()}" salva!`);
  } else if (act === 'load-routine') {
    const r = routines.find(x => x.id === target.dataset.rid);
    if (!r) return;
    const d = activeDay();
    r.items.forEach(x => addToDay(x.ex, x.sets, x.reps));
    location.hash = '#treino';
    toast(`Rotina "${r.name}" carregada.`);
  } else if (act === 'del-routine') {
    e.stopPropagation();
    routines = routines.filter(x => x.id !== target.dataset.rid);
    saveAll(); renderCriar();
  } else if (act === 'repeat-last') {
    const last = done[0]; if (!last) return;
    last.items.forEach(x => {
      const ex = EXERCISES.find(item => item.name === x.name);
      if (ex) addToDay(ex.id, x.sets.length || 3, x.sets[0]?.reps || '10');
    });
    location.hash = '#treino';
    toast('Último treino repetido!');
  } else if (act === 'profile') toggleProfile();
  else if (act === 'logout') { logoutSession(); location.hash = ''; }
  else if (act === 'rmex') {
    const d = activeDay(), id = target.dataset.item;
    d.items = d.items.filter(x => x.id !== id); saveAll(); renderTreino();
  } else if (act === 'info') openDetail(Number(target.dataset.ex));
  else if (act === 'add') {
    const ex = addToDay(Number(target.dataset.ex));
    toast(`${ex.name} adicionado ao ${activeDay().name}`);
    if (location.hash === '#treino') renderTreino();
  } else if (act === 'day') { plan.active = target.dataset.id; saveAll(); renderTreino(); }
  else if (act === 'done') {
    const it = activeDay().items.find(x => x.id === target.dataset.item);
    const row = it && it.rows[Number(target.dataset.row)];
    if (row) {
      row.done = !row.done; saveAll();
      target.setAttribute('aria-pressed', String(row.done));
      if (row.done) startRestTimer(75);
    }
  } else if (act === 'addset') {
    const it = activeDay().items.find(x => x.id === target.dataset.item);
    if (it) { it.rows.push({ kg: '', reps: '', done: false }); it.sets = it.rows.length; saveAll(); renderTreino(); }
  } else if (act === 'rmset') {
    const it = activeDay().items.find(x => x.id === target.dataset.item);
    if (it && it.rows.length > 1) { it.rows.pop(); it.sets = it.rows.length; saveAll(); renderTreino(); }
  } else if (act === 'opendone') openDone();
  else if (act === 'saveday') saveDay();
  else if (act === 'metric') { prog.metric = target.dataset.m; drawProg(false); $$('[data-act="metric"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === prog.metric))); }
  else if (act === 'quicklog') {
    const nameVal = ($('#qex')?.value || '').trim();
    const ex = BY_NAME.get(nameVal) || EXERCISES.find(x => norm(x.name) === norm(nameVal));
    const kgVal = num($('#qkg')?.value), repsVal = ($('#qreps')?.value || '').trim();
    if (!ex || kgVal === null || !repsVal) { toast('Preencha exercício, carga e reps.'); return; }
    const prev = bestEverKg(ex.id);
    (logs[ex.id] = logs[ex.id] || []).push({ t: new Date().toISOString(), sets: [{ kg: kgVal, reps: repsVal }] });
    prog.ex = ex.id; saveAll();
    if (kgVal > 0 && kgVal > prev) celebratePR(ex.name, kgVal, prev);
    else toast(`Anotado: ${ex.name}`);
    renderProg();
  } else if (act === 'libfav') { const st = libStates[target.dataset.lib]; if (st) { st.favOnly = !st.favOnly; libList(target.dataset.lib); } }
  else if (act === 'libg') { const st = libStates[target.dataset.lib]; if (st) { st.favOnly = false; st.g = target.dataset.g; libList(target.dataset.lib); } }
  else if (act === 'libmore') { const st = libStates[target.dataset.lib]; if (st) { st.lim += 60; libList(target.dataset.lib); } }
  else if (act === 'rt-adj') { rtState.left = Math.max(0, rtState.left + Number(target.dataset.d)); renderRestTimer(); }
  else if (act === 'rt-preset') startRestTimer(Number(target.dataset.s));
  else if (act === 'rt-stop') stopRestTimer();
  else if (act === 'close') closeTop();
  else if (act === 'closeov') { if (e.target === target) closeTop(); }
});

document.addEventListener('input', e => {
  const inp = e.target;
  if (inp.id === 'sh-q') { sheet.q = inp.value; sheetList(); return; }
  if (inp.dataset.actIn === 'libq') { const st = libStates[inp.dataset.lib]; if (st) { st.q = inp.value; libList(inp.dataset.lib); } }
  else if (inp.dataset.f && inp.dataset.item) {
    const it = activeDay().items.find(x => x.id === inp.dataset.item);
    const row = it && it.rows[Number(inp.dataset.row)];
    if (row) { row[inp.dataset.f] = inp.value; saveAll(); }
  }
});

document.addEventListener('change', e => {
  if (e.target && e.target.id === 'pex') { prog.ex = Number(e.target.value); drawProg(true); }
});

route();

/* ================= GATINHO DE FUNDO (só na tela "Qual treino hoje?") ================= */
(function catBackground() {
  const box = document.createElement('div');
  box.id = 'cat'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<video muted loop playsinline preload="none" poster="gato.jpg" src="gato.mp4"></video>';
  $('#app').prepend(box);
  const v = $('video', box); v.muted = true;
  const sync = () => {
    const on = location.hash === '#criar';
    document.documentElement.classList.toggle('cat-on', on);
    if (on && !document.hidden && !reduced()) v.play().catch(() => { });
    else v.pause();
  };
  window.addEventListener('hashchange', sync);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('pointerdown', () => { if (v.paused) sync(); }, { passive: true });
  sync();
})();

/* ================= PWA SERVICE WORKER ================= */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => { }));
}