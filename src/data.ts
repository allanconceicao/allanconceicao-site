import { Pattern, Benefit, SocialLink } from './types';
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

export { REFLECTIONS_DATA } from './data/essays';

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Instagram", url: "https://www.instagram.com/sopercebidepois", iconName: "Instagram", handle: "@sopercebidepois" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/allan-conceição-b92322238", iconName: "Linkedin", handle: "Allan Conceição" },
  { platform: "Facebook", url: "https://www.facebook.com/profile.php?id=61590717812760", iconName: "Facebook", handle: "Allan Conceição" },
  { platform: "YouTube", url: "", iconName: "Youtube", handle: "Em breve" }
];
