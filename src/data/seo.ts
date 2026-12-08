import type { Reflection } from '../types';

export const SITE_URL = 'https://allanconceicao.com.br';
export const AUTHOR_NAME = 'Allan Conceição';
export const SECOND_BOOK_COVER_URL =
  'https://allanconceicao.com.br/assets/aistudio/Depois_da_Meia_Noite_CAPA_EBOOK_Kindle_29d516fb.jpg';

export const HOME_SEO = {
  title: 'Allan Conceição — Só Percebi Depois | Ensaios e Livros',
  description:
    'Portfólio literário de Allan Conceição: caderno de ensaios e os livros Pensar Demais Está Te Impedindo de Viver e Depois da Meia-Noite.',
  keywords:
    'Allan Conceição, Só Percebi Depois, Pensar Demais Está Te Impedindo de Viver, Depois da Meia-Noite, ensaios filosóficos, literatura brasileira, reflexões cotidianas',
  robots: 'index, follow',
  canonical: SITE_URL,
  ogType: 'website',
  ogUrl: SITE_URL,
  ogTitle: 'Allan Conceição — Só Percebi Depois | Ensaios e Livros',
  ogDescription:
    'Ensaios sobre rotina, atenção e memória, além dos livros Pensar Demais Está Te Impedindo de Viver e Depois da Meia-Noite, de Allan Conceição.',
  ogImageAlt: 'Capa do livro Pensar Demais Está Te Impedindo de Viver, de Allan Conceição',
  twitterCard: 'summary_large_image',
  twitterUrl: SITE_URL,
  twitterTitle: 'Allan Conceição — Só Percebi Depois | Ensaios e Livros',
  twitterDescription:
    'Ensaios e obras literárias de Allan Conceição: Pensar Demais Está Te Impedindo de Viver e Depois da Meia-Noite.',
};

const PORTUGUESE_MONTHS: Record<string, string> = {
  janeiro: '01',
  fevereiro: '02',
  'março': '03',
  marco: '03',
  abril: '04',
  maio: '05',
  junho: '06',
  julho: '07',
  agosto: '08',
  setembro: '09',
  outubro: '10',
  novembro: '11',
  dezembro: '12',
};

export function formatEssayDateToIso(dateText: string): string | undefined {
  const match = dateText.trim().match(/^([A-Za-zÀ-ÿ]+),?\s+(\d{4})$/);
  if (!match) return undefined;
  const month = PORTUGUESE_MONTHS[match[1].toLowerCase()];
  if (!month) return undefined;
  return `${match[2]}-${month}`;
}

export function buildHomeJsonLd(book1CoverUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        jobTitle: 'Escritor e Ensaísta',
        description:
          'Escritor e ensaísta brasileiro, autor de Pensar Demais Está Te Impedindo de Viver e Depois da Meia-Noite. Dedica-se a ensaios e narrativas sobre o tempo, a memória, a rotina e as escolhas cotidianas.',
        url: SITE_URL,
        sameAs: [
          'https://www.instagram.com/sopercebidepois',
          'https://www.linkedin.com/in/allan-conceição-b92322238',
          'https://www.facebook.com/profile.php?id=61590717812760',
        ],
      },
      {
        '@type': 'Book',
        '@id': `${SITE_URL}/#book-pensar-demais`,
        name: 'Pensar Demais Está Te Impedindo de Viver',
        bookEdition: '1ª Edição',
        author: {
          '@id': `${SITE_URL}/#person`,
        },
        description:
          'Este não é um manual de desenvolvimento pessoal ou um livro de respostas fáceis. Trata-se de uma coletânea de ensaios breves sobre as nossas pequenas distrações diárias, as tentativas de controlar o amanhã e a dificuldade de habitarmos o presente.',
        genre: 'Ensaios, Filosofia do Cotidiano, Não Ficção Literária',
        inLanguage: 'pt-BR',
        image: book1CoverUrl,
        url: `${SITE_URL}/#livros`,
        potentialAction: {
          '@type': 'BuyAction',
          target: ['https://a.co/d/03ZLCSUk', 'https://loja.uiclap.com/titulo/ua180053'],
        },
      },
      {
        '@type': 'Book',
        '@id': `${SITE_URL}/#book-depois-da-meia-noite`,
        name: 'Depois da Meia-Noite',
        author: {
          '@id': `${SITE_URL}/#person`,
        },
        description:
          'Miguel tem 38 anos e acredita ter aprendido a conviver com as escolhas que fez e com aquelas que adiou. Ao longo de sete noites, encontros inesperados o colocam diante de lembranças e questões que talvez tenha passado a vida inteira evitando. Uma história sobre o tempo, a memória e as versões de nós mesmos que deixamos pelo caminho.',
        genre: 'Romance literário com elementos fantásticos',
        inLanguage: 'pt-BR',
        image: SECOND_BOOK_COVER_URL,
        url: `${SITE_URL}/#livros`,
        potentialAction: {
          '@type': 'BuyAction',
          target: [
            'https://www.amazon.com.br/dp/B0HTQY6VVT',
            'https://loja.uiclap.com/titulo/ua223814',
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Allan Conceição — Só Percebi Depois',
        description: 'Portfólio literário, caderno de ensaios e livros de Allan Conceição.',
        inLanguage: 'pt-BR',
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
      },
    ],
  };
}

export function buildEssayJsonLd(essay: Reflection, imageUrl?: string): Record<string, unknown> {
  const canonicalUrl = `${SITE_URL}/ensaios/${essay.slug}`;
  const isoDate = formatEssayDateToIso(essay.date);

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: essay.title,
    description: essay.excerpt,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
    },
    url: canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    inLanguage: 'pt-BR',
  };

  if (isoDate) {
    jsonLd.datePublished = isoDate;
  }

  if (imageUrl) {
    jsonLd.image = imageUrl;
  }

  return jsonLd;
}

export function getEssaySeoMetadata(essay: Reflection, fallbackImageUrl: string) {
  const canonicalUrl = `${SITE_URL}/ensaios/${essay.slug}`;
  const pageTitle = `${essay.title} | ${AUTHOR_NAME}`;
  const imageUrl = essay.ogImage || fallbackImageUrl;

  return {
    title: pageTitle,
    description: essay.excerpt,
    keywords: `${AUTHOR_NAME}, Só Percebi Depois, ${essay.title}, ${essay.category}, ensaios, reflexões cotidianas`,
    robots: 'index, follow',
    canonical: canonicalUrl,
    ogType: 'article',
    ogUrl: canonicalUrl,
    ogTitle: pageTitle,
    ogDescription: essay.excerpt,
    ogImage: imageUrl,
    ogImageAlt: `${essay.title} — ${AUTHOR_NAME}`,
    twitterCard: 'summary_large_image',
    twitterUrl: canonicalUrl,
    twitterTitle: pageTitle,
    twitterDescription: essay.excerpt,
    twitterImage: imageUrl,
    jsonLd: buildEssayJsonLd(essay, imageUrl),
  };
}
