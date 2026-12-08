import { Pattern, Reflection, Benefit, SocialLink } from './types';
import portraitImg from './assets/images/allan_portrait_1784294160923.png';
import bookCoverImg from './assets/images/book_cover_1783150653654.jpeg';

export const HERO_DATA = {
  authorName: "Allan Conceição",
  tagline: "Escritor e Ensaísta",
  impactPhrase: "Como percebemos o tempo, a memória e as nossas próprias escolhas? Em meus ensaios, convido você a olhar para o que costuma passar sem que a gente note e a descobrir o que de fato preenche os nossos dias.",
  portraitPath: portraitImg
};

export const QUESTION_DATA = {
  question: "Como entender o que nos cerca se raramente paramos para notar a forma como enxergamos o mundo?",
  context: "Passamos a maior parte do tempo apenas reagindo ao que acontece ao nosso redor, confundindo a agitação dos pensamentos com a própria vida. Escrever e ler sobre essas coisas não é buscar respostas prontas, mas abrir um espaço para olhar com calma para a nossa rotina e para a forma como habitamos os nossos dias."
};

export const PATTERNS_DATA: Pattern[] = [
  {
    id: "what-we-inherit",
    title: "O que herdamos sem perceber",
    subtitle: "Os comportamentos que recebemos antes mesmo de saber que estávamos aprendendo.",
    description: "Algumas heranças não chegam embrulhadas para presente. Algumas chegam disfarçadas de comportamento.",
    reflection: "Quando enxergamos o padrão, ele deixa de ser invisível. E aquilo que deixa de ser invisível pode finalmente ser questionado.",
    essaySlug: "o-que-herdamos-sem-perceber"
  },
  {
    id: "rest-guilt",
    title: "A Culpa do Descanso",
    subtitle: "A dificuldade de simplesmente parar.",
    description: "A sensação incômoda de que parar por alguns instantes ou não fazer nada produtivo é um erro ou um desperdício de tempo.",
    reflection: "O descanso virou apenas um intervalo estratégico, uma pausa para recarregar as energias e voltar a produzir. Sentir culpa por parar revela o quanto fomos condicionados a medir nosso valor pessoal apenas pelo que somos capazes de entregar.",
    essaySlug: "a-culpa-do-descanso"
  },
  {
    id: "future-filter",
    title: "A Espera Inventada",
    subtitle: "O hábito de viver no passo seguinte.",
    description: "A crença de que a vida de verdade só vai começar quando alcançarmos a próxima etapa, o próximo projeto ou o fim de semana.",
    reflection: "Acabamos tratando o agora como um obstáculo, um corredor que precisamos atravessar para chegar a um lugar melhor. Ao projetar nossa atenção sempre para frente, transformamos a rotina em um ensaio geral para uma vida que nunca parece começar de verdade.",
    essaySlug: "a-espera-inventada"
  },
  {
    id: "invisible-haste",
    title: "A Pressa Sem Destino",
    subtitle: "O hábito de correr por inércia.",
    description: "Fazer as tarefas do dia a dia com uma urgência inexplicável, mesmo quando não há prazos ou motivos reais para correr.",
    reflection: "Caminhamos, comemos e respondemos mensagens como se estivéssemos sempre atrasados para um compromisso invisível. Mas se pararmos para perguntar para onde estamos correndo, raramente encontramos uma resposta clara.",
    essaySlug: "a-pressa-sem-destino"
  }
];

export const BOOK_DATA = {
  title: "Pensar Demais Está Te Impedindo de Viver",
  subtitle: "Ensaios sobre o ruído do pensamento, a pressa do tempo e o resgate da presença",
  description: "Este não é um manual de desenvolvimento pessoal ou um livro de respostas fáceis. Trata-se de uma coletânea de ensaios breves sobre as nossas pequenas distrações diárias, as tentativas de controlar o amanhã e a dificuldade de habitarmos o presente.",
  extendedDescription: "A cada página, o autor propõe uma conversa simples e honesta, convidando o leitor a olhar de perto para os próprios hábitos e a redescobrir a clareza que muitas vezes fica encoberta pelo cansaço do dia a dia.",
  coverPath: bookCoverImg,
  benefits: [
    {
      title: "Por que descansar parece um erro?",
      description: "Uma reflexão sobre a cobrança constante por produtividade e a dificuldade de simplesmente parar sem sentir culpa."
    },
    {
      title: "Por que corremos sem destino?",
      description: "Um olhar sobre o hábito automático de apressar o passo na rotina, mesmo quando não há um motivo real."
    },
    {
      title: "O que a pressa está nos fazendo perder?",
      description: "Uma conversa honesta sobre o que deixamos de notar quando nossa atenção está sempre voltada para a próxima tarefa."
    },
    {
      title: "Como perceber a vida enquanto ela acontece?",
      description: "Um convite para resgatar a atenção e enxergar o valor que existe nos momentos comuns do dia a dia."
    }
  ] as Benefit[],
  amazonUrl: "https://a.co/d/03ZLCSUk",
  uiclapUrl: "https://loja.uiclap.com/titulo/ua180053"
};

export const BOOKS_SECTION_DATA = {
  title: "Livros",
  intro: "Algumas ideias encontram nas palavras o caminho para se tornarem livros. Aqui estão as obras que nasceram desse percurso."
};

export const SECOND_BOOK_DATA = {
  title: "Depois da Meia-Noite",
  author: "Allan Conceição",
  genre: "Romance literário com elementos fantásticos.",
  description: "Miguel tem 38 anos e acredita ter aprendido a conviver com as escolhas que fez e com aquelas que adiou. Ao longo de sete noites, encontros inesperados o colocam diante de lembranças e questões que talvez tenha passado a vida inteira evitando. Uma história sobre o tempo, a memória e as versões de nós mesmos que deixamos pelo caminho.",
  coverPath: "/assets/aistudio/Depois_da_Meia_Noite_CAPA_EBOOK_Kindle_29d516fb.jpg",
  amazonUrl: "https://www.amazon.com.br/dp/B0HTQY6VVT",
  uiclapUrl: "https://loja.uiclap.com/titulo/ua223814"
};

export const ABOUT_DATA = {
  heading: "Escrever não é oferecer respostas. É encontrar palavras para perguntas que quase todo mundo já sentiu, mas nem sempre conseguiu explicar.",
  paragraphs: [
    "Allan Conceição escreve sobre aquilo que normalmente passa despercebido. Seus ensaios partem de situações cotidianas para explorar perguntas que muitos carregam há anos, mas raramente conseguem colocar em palavras.",
    "Sem recorrer a promessas de mudança rápida ou respostas prontas, sua escrita prefere a honestidade às certezas. Em vez de dizer ao leitor como viver, Allan compartilha reflexões que convidam cada pessoa a olhar para a própria vida com mais atenção e menos julgamento.",
    "Para ele, um livro é uma conversa que continua mesmo depois da última página. Ao escrever sobre as próprias dúvidas, descobriu que elas quase nunca eram apenas suas. É nesse reconhecimento silencioso entre autor e leitor que seus textos encontram sentido."
  ]
};

export const AUTHOR_DATA = {
  name: "Allan Conceição",
  image: portraitImg,
  bio: ABOUT_DATA.paragraphs
};

export const REFLECTIONS_DATA: Reflection[] = [
  {
    id: "what-we-inherit",
    slug: "o-que-herdamos-sem-perceber",
    category: "ENSAIO",
    title: "O que herdamos sem perceber",
    excerpt: "Algumas heranças não chegam embrulhadas para presente. Algumas chegam disfarçadas de comportamento.",
    content: `O que herdamos sem perceber
Existe uma coisa estranha nas famílias.
Às vezes, você passa anos tentando entender por que reage de determinada maneira. Por que certas palavras incomodam tanto. Por que precisa controlar tudo. Por que tem dificuldade de pedir ajuda. Por que, quando alguém se aproxima demais, você sente vontade de se afastar. Por que uma discussão pequena parece grande demais. Por que o silêncio de alguém consegue dizer mais do que qualquer palavra.
Você procura a resposta em si mesmo.
Na sua personalidade.
Na sua infância.
Nas escolhas que fez.
E talvez ela esteja um pouco antes.
Em alguém que veio antes de você.
Porque nem tudo aquilo que recebemos de uma família chega embrulhado para presente.
Algumas heranças chegam disfarçadas de comportamento.
Um pai que nunca aprendeu a demonstrar carinho pode ensinar ao filho que amor é uma coisa que se sente, mas não se diz.
Uma mãe que cresceu com medo de perder tudo pode ensinar à filha que segurança significa controlar cada detalhe.
Um homem que passou a vida inteira ouvindo que precisava ser forte pode criar um filho que confunde vulnerabilidade com fraqueza.
Uma família que atravessou períodos de escassez pode transformar dinheiro em uma fonte permanente de ansiedade, mesmo quando a escassez já terminou há décadas.
E então existe o filho.
Ele cresce dentro daquele ambiente.
Observa.
Absorve.
Aprende.
Não necessariamente aquilo que lhe ensinaram.
Mas aquilo que viu.
Talvez seja por isso que algumas coisas parecem existir dentro de nós antes mesmo de sabermos dar nome a elas.
Uma criança não precisa entender o medo para aprender a ter medo.
Ela não precisa saber o que é abandono para perceber quando alguém está prestes a ir embora.
Ela não precisa compreender o conceito de rejeição para começar a acreditar que precisa agradar para ser amada.
Antes de aprender a explicar o mundo, a criança aprende a senti-lo.
Ela percebe o tom de voz.
A porta batendo.
O silêncio depois de uma discussão.
O abraço que nunca acontece.
O pai que chega, mas não conversa.
A mãe que está presente, mas parece distante.
O pedido de desculpas que nunca vem.
A tensão que ninguém explica.
A felicidade que parece sempre depender de alguma coisa.
E, aos poucos, constrói uma teoria particular sobre a vida.
Não uma teoria consciente.
Uma espécie de conclusão silenciosa.
É melhor não incomodar.
É melhor não precisar de ninguém.
Se eu fizer tudo certo, talvez não me abandonem.
Se eu controlar tudo, nada de ruim acontecerá.
Homens precisam ser fortes.
Amor sempre machuca.
As pessoas vão embora.
Não confie demais.
Não demonstre fraqueza.
Você precisa conseguir sozinho.
Talvez ninguém tenha dito exatamente essas frases.
Mas alguém as ensinou.
Não com palavras.
Com a própria maneira de viver.
________________________________________
É aqui que a história começa a ficar mais difícil.
Porque é muito confortável acreditar que aquilo que nos machucou terminou em nós.
Que o passado pertence ao passado.
Que nossos pais fizeram o que puderam, nossos avós fizeram o que conseguiram e nós somos, finalmente, indivíduos independentes daquela história.
Mas não somos tão independentes quanto gostaríamos.
Carregamos marcas de pessoas que sequer conhecemos direito.
Carregamos medos que começaram antes de nós.
Carregamos maneiras de amar que aprendemos observando.
Carregamos silêncios que alguém precisou fazer antes que chegássemos.
E, às vezes, carregamos até mesmo problemas que não começaram conosco.
Isso não significa que exista uma espécie de destino biológico inevitável esperando para ser repetido.
Significa algo mais simples — e talvez mais incômodo.
Nós aprendemos relacionamentos dentro de relacionamentos.
Aprendemos a amar sendo amados.
Aprendemos a discutir observando discussões.
Aprendemos a lidar com frustração vendo como os adultos lidavam com a própria frustração.
Aprendemos o que fazer com a dor observando o que os outros fizeram com a deles.
E aquilo que se repete durante tempo suficiente começa a parecer normal.
É assim que um padrão pode atravessar gerações sem jamais ser anunciado.
Ninguém se reúne em torno da mesa para decidir:
“Vamos ensinar nossos filhos a não falar sobre sentimentos.”
Isso simplesmente acontece.
O pai não fala.
O filho observa.
O filho cresce.
Torna-se pai.
E também não fala.
Não porque tenha decidido repetir o pai.
Mas porque nunca aprendeu outra linguagem.
________________________________________
Talvez essa seja uma das coisas mais dolorosas sobre os padrões familiares:
muitas pessoas repetem aquilo que um dia prometeram combater.
O menino que cresceu dizendo:
“Quando eu tiver filhos, nunca vou ser como meu pai.”
Cresce.
Tem um filho.
E, anos depois, ouve da própria boca uma frase que reconhece imediatamente.
A mesma dureza.
O mesmo tom.
A mesma distância.
Por alguns segundos, talvez ele perceba.
Talvez fique em silêncio.
Talvez se pergunte:
“Como eu cheguei até aqui?”
E essa pergunta pode ser mais profunda do que parece.
Porque, às vezes, passamos tanto tempo tentando fugir de uma história que acabamos continuando dentro dela.
Existe uma armadilha nisso.
Quando alguém organiza a própria identidade em oposição ao passado, o passado continua sendo o centro.
“Eu não vou ser como ele.”
“Eu nunca vou fazer isso com meus filhos.”
“Eu jamais vou tratar alguém assim.”
A vida continua sendo construída em torno daquela pessoa.
Só que agora pelo avesso.
Talvez liberdade não seja simplesmente deixar de ser aquilo que nossos pais foram.
Talvez seja descobrir quem podemos ser quando finalmente deixamos de organizar nossa existência em reação a eles.
________________________________________
Existe também uma forma mais silenciosa de repetição.
Aquela que não parece violência.
Parece cuidado.
Parece responsabilidade.
Parece amor.
Uma mãe que passou a infância em um ambiente imprevisível pode se tornar extremamente controladora.
Ela verifica.
Pergunta.
Insiste.
Prevê.
Tenta evitar qualquer possibilidade de sofrimento.
Talvez diga que faz tudo isso porque ama.
E ama.
Esse não é o problema.
O problema é quando o amor começa a obedecer ao medo.
Ela não está apenas cuidando do filho.
Está tentando impedir que ele viva aquilo que ela viveu.
Só que, ao fazer isso, pode acabar transmitindo ao filho uma mensagem diferente:
“O mundo é perigoso demais para você.”
E então o filho cresce acreditando que precisa de alguém para protegê-lo de tudo.
O medo atravessou uma geração.
Só mudou de roupa.
Antes era abandono.
Agora é controle.
________________________________________
Há famílias em que o sofrimento vira regra.
“Não conte nossos problemas para ninguém.”
“Família é família.”
“Engole o choro.”
“Você precisa ser forte.”
“Dinheiro não dá em árvore.”
“Não confie nas pessoas.”
“Casamento é assim mesmo.”
“Homem tem que aguentar.”
“Mulher precisa suportar.”
“Filho não responde para pai.”
“Você precisa vencer na vida porque nós nunca tivemos nada.”
São frases comuns.
Algumas até parecem sabedoria.
Mas toda regra familiar carrega uma pergunta escondida:
Que experiência fez alguém precisar criar essa regra?
“Não confie em ninguém.”
Quem precisou aprender isso?
“Não dependa de ninguém.”
Quem foi abandonado?
“Você precisa ser forte.”
Quem não teve permissão para desmoronar?
“Dinheiro é tudo.”
Quem viveu a falta?
“Não deixe ninguém chegar perto demais.”
Quem se machucou quando deixou?
Às vezes, uma geração transforma uma ferida em conselho.
A seguinte transforma o conselho em personalidade.
E a próxima já nem sabe de onde veio.
________________________________________
Talvez seja por isso que algumas famílias parecem carregar atmosferas.
Você entra em uma casa e sente.
Ninguém está brigando.
Ninguém está gritando.
Mas existe alguma coisa no ar.
Uma tensão antiga.
Uma maneira particular de conversar.
Ou de não conversar.
Algumas famílias possuem muito afeto e pouca capacidade de demonstrá-lo.
Outras possuem muito amor e pouco espaço para vulnerabilidade.
Algumas sabem trabalhar juntas, mas não sabem conversar sobre sentimentos.
Outras sabem cuidar de todos, menos de si mesmas.
E talvez o mais interessante seja perceber que quase sempre existe uma história por trás da forma como uma família ama.
Porque até o silêncio possui uma genealogia.
________________________________________
É tentador olhar para tudo isso e procurar culpados.
Culpar os pais.
Culpar os avós.
Culpar a criação.
Culpar a infância.
Mas talvez a culpa seja uma ferramenta pobre para compreender histórias complexas.
Nossos pais também foram filhos.
Antes de serem nossos pais, foram crianças tentando entender o mundo com os recursos que tinham.
Talvez aquele pai emocionalmente distante também tenha crescido acreditando que demonstrar sentimentos era perigoso.
Talvez aquela mãe controladora tenha aprendido que relaxar era uma forma de convidar a tragédia.
Talvez o avô que nunca abraçava os filhos tenha passado a vida inteira tentando sobreviver a uma época em que ninguém lhe ensinou a ser delicado.
Isso não transforma o dano em algo aceitável.
Compreender não é absolver.
Mas compreender muda uma coisa importante:
permite enxergar que algumas pessoas feriram outras enquanto ainda carregavam feridas que nunca souberam tratar.
E talvez seja justamente aí que a responsabilidade começa.
Não quando encontramos um culpado.
Mas quando percebemos o padrão.
________________________________________
Porque existe uma diferença enorme entre herdar uma história e ser condenado a repeti-la.
Nós não escolhemos tudo aquilo que recebemos.
Mas podemos escolher o que fazemos com aquilo que recebemos.
Esse talvez seja um dos trabalhos mais difíceis da vida adulta.
Descobrir quais comportamentos são realmente nossos.
E quais apenas se tornaram familiares.
Porque familiaridade pode ser confundida com identidade.
Você pode pensar:
“Eu sou assim.”
Quando talvez devesse perguntar:
“Quando foi que aprendi a ser assim?”
A pergunta muda tudo.
“Eu sou uma pessoa fria.”
Quando começou?
“Eu preciso controlar tudo.”
Do que você está tentando se proteger?
“Eu não consigo confiar.”
Quem ensinou você a desconfiar?
“Eu não gosto de demonstrar carinho.”
O que você acredita que acontecerá se demonstrá-lo?
“Eu sempre escolho pessoas emocionalmente indisponíveis.”
Por que esse tipo de relação parece familiar?
Não são perguntas fáceis.
Algumas respostas podem incomodar.
Porque talvez descobramos que certas características que chamávamos de personalidade foram, em algum momento, estratégias de sobrevivência.
E uma estratégia que foi útil na infância pode se tornar uma prisão na vida adulta.
________________________________________
Existe algo profundamente humano em repetir.
O cérebro gosta do conhecido.
As relações também.
Mesmo quando o conhecido machuca.
Por isso, às vezes, aquilo que deveria parecer estranho parece confortável.
Uma pessoa acostumada à distância pode estranhar alguém que oferece proximidade.
Alguém acostumado ao conflito pode interpretar tranquilidade como falta de interesse.
Quem cresceu precisando provar seu valor pode sentir culpa quando simplesmente descansa.
Quem aprendeu que amor precisa ser conquistado pode desconfiar de quem oferece amor sem exigir desempenho.
Não porque queira sofrer.
Mas porque o familiar possui uma força silenciosa.
Ele não pergunta se é saudável.
Pergunta apenas se é conhecido.
E, muitas vezes, confundimos essas duas coisas.
________________________________________
Romper um padrão não significa tornar-se o oposto de tudo aquilo que recebemos.
Se você cresceu em uma casa silenciosa, talvez romper o silêncio não signifique transformar sua vida em barulho.
Se cresceu em uma família controladora, liberdade não significa abandonar toda responsabilidade.
Se cresceu sem afeto, não significa tornar-se alguém que demonstra sentimentos o tempo inteiro.
A ruptura verdadeira é mais sofisticada.
É poder escolher.
É conseguir permanecer em silêncio sem usar o silêncio como punição.
É conseguir cuidar sem controlar.
É conseguir amar sem possuir.
É conseguir dizer “não” sem abandonar.
É conseguir pedir ajuda sem sentir vergonha.
É conseguir conversar antes que a raiva transforme tudo em distância.
É conseguir olhar para o próprio filho e perceber:
“Ele não precisa carregar aquilo que eu carreguei.”
Talvez esse seja o verdadeiro significado de interromper um ciclo.
Não apagar o passado.
Mas impedir que ele continue usando o futuro como extensão.
________________________________________
Existe uma cena que talvez aconteça milhares de vezes sem que ninguém perceba sua importância.
Um pai, durante uma discussão com o filho, sente a raiva subir.
Por um instante, sua boca prepara a mesma frase que ouviu durante toda a infância.
A frase está pronta.
Quase sai.
Mas ele para.
Respira.
Olha para o filho.
E escolhe outra coisa.
Talvez peça desculpas.
Talvez diga:
“Eu estou nervoso. Vamos conversar depois.”
Parece pequeno.
Mas não é.
Porque, naquele instante, alguma coisa que vinha atravessando gerações encontrou um obstáculo.
Não houve discurso.
Não houve cerimônia.
Não houve testemunhas.
Apenas uma pessoa percebendo que tinha recebido uma maneira de agir e decidiu não entregá-la adiante.
Talvez grandes mudanças familiares comecem assim.
Em pequenos momentos que ninguém fotografa.
________________________________________
Durante muito tempo, talvez tenhamos acreditado que amadurecer significava afastar-nos dos nossos pais.
Depois descobrimos que existe uma distância mais difícil.
A distância entre aquilo que fizeram conosco e aquilo que faremos com os outros.
Porque é possível reconhecer nossas feridas sem transformar nossas feridas em justificativa.
É possível dizer:
“Isso aconteceu comigo.”
Sem precisar concluir:
“Por isso, será assim comigo para sempre.”
O passado explica muita coisa.
Mas explicar não é determinar.
Talvez essa seja uma das formas mais bonitas de liberdade.
Não escolher de onde viemos.
Mas escolher o que continuará vindo conosco.
________________________________________
No fim, talvez todos sejamos um pouco arqueólogos de nós mesmos.
Passamos a vida encontrando pequenos vestígios.
Uma frase.
Uma reação.
Um medo.
Uma escolha repetida.
Uma relação que sempre termina da mesma maneira.
Uma raiva que parece maior do que o acontecimento.
Uma necessidade de aprovação que não sabemos explicar.
E, quando começamos a cavar, encontramos outras pessoas.
Nossos pais.
Nossos avós.
As histórias deles.
As perdas deles.
Os medos deles.
As coisas que nunca disseram.
As coisas que nunca conseguiram elaborar.
Percebemos então que algumas partes de nós têm uma idade muito maior do que a nossa.
Mas talvez essa descoberta não precise ser motivo de desespero.
Pode ser o começo de uma escolha.
Porque existe algo extraordinário em perceber aquilo que antes apenas repetíamos.
Quando enxergamos o padrão, ele deixa de ser invisível.
E aquilo que deixa de ser invisível pode finalmente ser questionado.
Talvez não consigamos mudar tudo.
Talvez algumas marcas permaneçam.
Talvez certas dores nunca desaparecerem completamente.
Mas podemos fazer uma coisa que aqueles que vieram antes talvez não tenham conseguido fazer.
Podemos olhar para a nossa dor antes de entregá-la a alguém.
Podemos segurar por alguns segundos aquilo que recebemos.
Perguntar de onde veio.
Perguntar se ainda precisamos dela.
E, se a resposta for não, deixá-la terminar em nós.
Talvez seja isso que significa interromper uma herança.
Não negar aqueles que vieram antes.
Não condená-los.
Não fingir que nada aconteceu.
Mas olhar para a história inteira e dizer:
“Eu entendo de onde isso veio.
Mas não precisa ir além de mim.”
Porque algumas heranças não são feitas para ser preservadas.
Algumas foram feitas para serem compreendidas.
E depois, finalmente,
devolvidas ao passado.`,
    date: "Agosto, 2026"
  },
  {
    id: "rest-guilt",
    slug: "a-culpa-do-descanso",
    category: "ENSAIO",
    title: "A Culpa do Descanso",
    excerpt: "A sensação incômoda de que parar por alguns instantes ou não fazer nada produtivo é um erro ou um desperdício de tempo.",
    content: `A Culpa do Descanso
Existe um desconforto silencioso que aparece quando tentamos simplesmente não fazer nada.
A sensação incômoda de que deveríamos estar adiantando alguma tarefa, respondendo a uma mensagem ou produzindo algo útil. O descanso, que deveria ser um direito humano básico, passou a ser tratado como um luxo imerecido ou como uma pausa estratégica para voltar a produzir mais rápido.

Sentir culpa por parar revela o quanto fomos condicionados a medir nosso valor pessoal apenas pelo que somos capazes de entregar.
Acreditamos que a utilidade é a única métrica de dignidade. Mas quando a vida é reduzida ao desempenho, qualquer intervalo parece uma falha de caráter.

O descanso de verdade não precisa de justificativa.
Ele não é uma recompensa acumulada por horas de exaustão; é a base necessária para mantermos a lucidez e a humanidade em um mundo que nos exige aceleração contínua.`,
    date: "Julho, 2026"
  },
  {
    id: "future-filter",
    slug: "a-espera-inventada",
    category: "ENSAIO",
    title: "A Espera Inventada",
    excerpt: "A crença de que a vida de verdade só vai começar quando alcançarmos a próxima etapa, o próximo projeto ou o fim de semana.",
    content: `A Espera Inventada
Passamos boa parte da vida esperando por uma etapa futura em que as coisas finalmente se ajeitarão.
"Quando este projeto terminar", "quando as férias chegarem", "quando o fim de semana se aproximar", "quando os filhos crescerem". Tratamos o presente como um rascunho, um corredor que precisamos atravessar para chegar à vida de verdade.

Ao projetar nossa atenção sempre para a frente, transformamos a rotina em um ensaio geral.
Mas a vida acontece no intervalo das nossas expectativas. Não haverá um momento mágico no futuro em que tudo estará perfeitamente sob controle e livre de ruídos.

Pousar a atenção no agora não significa renunciar aos planos.
Significa perceber que o presente é o único lugar onde podemos efetivamente existir, sentir e fazer escolhas reais.`,
    date: "Junho, 2026"
  },
  {
    id: "aimless-hurry",
    slug: "a-pressa-sem-destino",
    category: "ENSAIO",
    title: "A Pressa Sem Destino",
    excerpt: "Fazer as tarefas do dia a dia com uma urgência inexplicável, mesmo quando não há prazos ou motivos reais para correr.",
    content: `A Pressa Sem Destino
Caminhamos apressados, comemos correndo e respondemos mensagens com uma urgência inexplicável, mesmo quando não há nenhum prazo ou motivo real para tanta velocidade.
A pressa se tornou um estado de espírito automático, um hábito muscular.

Corremos por inércia.
Se pararmos para perguntar para onde estamos correndo e o que acontecerá quando chegarmos lá, raramente encontramos uma resposta clara. Apenas aprendemos a andar rápido porque todo o ambiente ao redor parece acelerado.

Desacelerar não é apenas diminuir a velocidade dos passos.
É recuperar a capacidade de observar o caminho enquanto o percorremos, devolvendo a intenção às nossas ações mais simples.`,
    date: "Maio, 2026"
  },
  {
    id: "ref-1",
    slug: "a-necessidade-de-concluir",
    category: "Julgamentos",
    title: "A necessidade de concluir",
    excerpt: "Explicar tudo antes da hora é uma forma silenciosa de parar de observar.",
    content: "Antes mesmo de entendermos o que está acontecendo, já estamos prontos para concordar ou discordar. Criamos o hábito de rotular cada situação para não termos que lidar com a dúvida. Mas quando tudo já tem uma resposta pronta, paramos de olhar de verdade para as coisas. O mundo deixa de ser algo a ser compreendido e passa a ser apenas um cenário que confirma o que nós já achávamos antes.",
    date: "Junho, 2026"
  },
  {
    id: "ref-2",
    slug: "o-que-fica-dos-nossos-dias",
    category: "Tempo",
    title: "O que fica dos nossos dias",
    excerpt: "A sensação de que os anos correm rápido demais talvez seja apenas falta de memória.",
    content: "Sempre que o ano termina, repetimos que os meses voaram. Mas o tempo físico é o mesmo de sempre. O que muda é que dividimos nossa atenção em tantas frentes que quase nada do que vivemos deixa um rastro real. Quando passamos o dia pensando no próximo compromisso enquanto respondemos a alguém no celular, não guardamos o agora. Sem memória, não há registro de vida. A impressão de que os dias estão mais curtos talvez venha do fato de que estamos habitando cada vez menos o lugar onde estamos.",
    date: "Maio, 2026"
  },
  {
    id: "ref-3",
    slug: "o-habito-de-evitar-o-vazio",
    category: "Distração",
    title: "O hábito de evitar o vazio",
    excerpt: "Procuramos qualquer som de fundo para não ter que lidar com o que aparece quando o barulho acaba.",
    content: "Ligamos o rádio assim que entramos no carro, colocamos fones para caminhar até a esquina e pegamos o telefone no primeiro segundo livre. Evitamos o vazio não porque ele seja ruim, mas porque ele nos obriga a ouvir nossos próprios pensamentos sem filtro. Quando não há nenhum estímulo por perto, a poeira das nossas pendências internas começa a baixar, e somos forçados a encarar o que estamos sentindo. No fim, preencher cada instante com som é apenas uma forma de adiar conversas que precisamos ter conosco.",
    date: "Abril, 2026"
  },
  {
    id: "ref-4",
    slug: "a-insistencia-em-pedir-licenca",
    category: "Relações",
    title: "A insistência em pedir licença",
    excerpt: "Pedimos desculpas por atrasar um e-mail ou fazer uma pergunta, como se estivéssemos sempre incomodando.",
    content: "Costumamos pedir desculpas por quase tudo: por fazer uma pergunta óbvia, por demorar um pouco para responder uma mensagem ou por discordar de alguém em uma reunião. Há uma preocupação constante em não ser um peso para os outros, como se precisássemos de autorização para ter nossas próprias necessidades e limites. A gentileza é importante, mas quando nos desculpamos por simplesmente ocupar espaço ou por não sermos perfeitos, estamos apenas alimentando o receio de sermos vistos como realmente somos.",
    date: "Março, 2026"
  },
  {
    id: "ref-5",
    slug: "a-seguranca-dos-imprevistos",
    category: "Planos",
    title: "A segurança dos imprevistos",
    excerpt: "Acreditamos que planejar cada detalhe nos protege, mas os planos costumam falhar onde a vida de fato acontece.",
    content: "Passamos horas organizando roteiros, definindo metas e tentando antecipar os cenários de cada decisão. Fazemos isso porque o inesperado nos assusta. Mas, quando olhamos para trás, percebermos que as lembranças mais bonitas e os caminhos mais importantes surgiram justamente quando algo deu errado. Tentar prever tudo nos dá uma falsa sensação de segurança, mas nos custa caro: o preço de estarmos fechados para o que não estava programado.",
    date: "Fevereiro, 2026"
  },
  {
    id: "ref-6",
    slug: "o-valor-das-coisas-sem-importancia",
    category: "Olhar",
    title: "O valor das coisas sem importância",
    excerpt: "Esperamos por grandes marcos para nos sentirmos vivos, ignorando o que nos cerca no intervalo.",
    content: "Guardamos nossa expectativa para as férias, para as grandes conquistas ou para os momentos que parecem dignos de um registro. Enquanto isso, o intervalo entre esses eventos — que é onde a maior parte da nossa vida acontece — é tratado apenas como tempo de espera. Uma manhã comum, o som de um carro passando na rua, o café esfriando na mesa. Essas coisas não são pequenos milagres, são apenas a realidade. Mas quando aprendemos a olhar para elas sem a urgência de passar para a próxima tarefa, descobrimos que elas são suficientes.",
    date: "Janeiro, 2026"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Instagram", url: "https://www.instagram.com/sopercebidepois", iconName: "Instagram", handle: "@sopercebidepois" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/allan-conceição-b92322238", iconName: "Linkedin", handle: "Allan Conceição" },
  { platform: "Facebook", url: "https://www.facebook.com/profile.php?id=61590717812760", iconName: "Facebook", handle: "Allan Conceição" },
  { platform: "YouTube", url: "", iconName: "Youtube", handle: "Em breve" }
];
