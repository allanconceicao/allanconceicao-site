import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Bookmark, BookmarkCheck, Share2, Check, BookOpen, ChevronRight, Type } from 'lucide-react';
import { REFLECTIONS_DATA, AUTHOR_DATA, BOOK_DATA } from '../data';
import {
  SITE_URL,
  HOME_SEO,
  buildHomeJsonLd,
  getEssaySeoMetadata,
} from '../data/seo';
import { navigateTo, scrollToSectionById } from '../navigation';
import Header from './Header';
import Footer from './Footer';

interface EssayPageProps {
  slug: string;
}

type FontSizeOption = 'sm' | 'base' | 'lg' | 'xl';
type ReadingThemeOption = 'cream' | 'sepia' | 'dark';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  const selector = `meta[${attrName}="${attrValue}"]`;
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertStructuredData(data: Record<string, unknown> | null) {
  document.getElementById('essay-json-ld')?.remove();
  const existing = document.getElementById('structured-data-json-ld') as HTMLScriptElement | null;

  if (!data) {
    existing?.remove();
    return;
  }

  let script = existing;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data-json-ld';
    document.head.appendChild(script);
  }
  script.text = JSON.stringify(data);
}

function getHomeBookCoverUrl(): string {
  try {
    return new URL(BOOK_DATA.coverPath, SITE_URL).toString();
  } catch {
    return `${SITE_URL}/images/book_cover.jpg`;
  }
}

function restoreHomeMetadata() {
  const homeBookCoverUrl = getHomeBookCoverUrl();

  document.title = HOME_SEO.title;
  upsertMeta('name', 'description', HOME_SEO.description);
  upsertMeta('name', 'keywords', HOME_SEO.keywords);
  upsertMeta('name', 'robots', HOME_SEO.robots);
  upsertCanonical(HOME_SEO.canonical);

  upsertMeta('property', 'og:type', HOME_SEO.ogType);
  upsertMeta('property', 'og:url', HOME_SEO.ogUrl);
  upsertMeta('property', 'og:title', HOME_SEO.ogTitle);
  upsertMeta('property', 'og:description', HOME_SEO.ogDescription);
  upsertMeta('property', 'og:image', homeBookCoverUrl);
  upsertMeta('property', 'og:image:alt', HOME_SEO.ogImageAlt);

  upsertMeta('name', 'twitter:card', HOME_SEO.twitterCard);
  upsertMeta('name', 'twitter:url', HOME_SEO.twitterUrl);
  upsertMeta('name', 'twitter:title', HOME_SEO.twitterTitle);
  upsertMeta('name', 'twitter:description', HOME_SEO.twitterDescription);
  upsertMeta('name', 'twitter:image', homeBookCoverUrl);

  upsertStructuredData(buildHomeJsonLd(homeBookCoverUrl));
}

export default function EssayPage({ slug }: EssayPageProps) {
  const essay = REFLECTIONS_DATA.find((r) => r.slug === slug) || null;
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [fontSize, setFontSize] = useState<FontSizeOption>('base');
  const [readingTheme, setReadingTheme] = useState<ReadingThemeOption>('dark');

  // Handle Bookmarks
  useEffect(() => {
    const loadBookmarks = () => {
      const stored = localStorage.getItem('allan_bookmarks');
      if (stored) {
        try {
          setBookmarkedIds(JSON.parse(stored));
        } catch {
          setBookmarkedIds([]);
        }
      }
    };
    loadBookmarks();
    window.addEventListener('bookmarks-updated', loadBookmarks);
    return () => window.removeEventListener('bookmarks-updated', loadBookmarks);
  }, []);

  // Restore Home metadata only when unmounting EssayPage
  useEffect(() => {
    return () => {
      restoreHomeMetadata();
    };
  }, []);

  // Update SEO metadata & JSON-LD for active essay (or 404 state)
  useEffect(() => {
    const homeBookCoverUrl = getHomeBookCoverUrl();

    if (!essay) {
      const notFoundUrl = `${SITE_URL}${window.location.pathname}`;
      document.title = 'Ensaio não encontrado | Allan Conceição';
      upsertMeta('name', 'description', 'O ensaio solicitado não foi encontrado no caderno de ensaios de Allan Conceição.');
      upsertMeta('name', 'keywords', 'Allan Conceição, Só Percebi Depois, ensaios');
      upsertMeta('name', 'robots', 'noindex, nofollow');
      upsertCanonical(notFoundUrl);
      upsertMeta('property', 'og:type', 'website');
      upsertMeta('property', 'og:title', 'Ensaio não encontrado | Allan Conceição');
      upsertMeta('property', 'og:description', 'O ensaio solicitado não foi encontrado no caderno de ensaios de Allan Conceição.');
      upsertMeta('property', 'og:url', notFoundUrl);
      upsertMeta('property', 'og:image', homeBookCoverUrl);
      upsertMeta('property', 'og:image:alt', 'Allan Conceição — Só Percebi Depois');
      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', 'Ensaio não encontrado | Allan Conceição');
      upsertMeta('name', 'twitter:description', 'O ensaio solicitado não foi encontrado no caderno de ensaios de Allan Conceição.');
      upsertMeta('name', 'twitter:url', notFoundUrl);
      upsertMeta('name', 'twitter:image', homeBookCoverUrl);
      upsertStructuredData(null);
      return;
    }

    const seo = getEssaySeoMetadata(essay, homeBookCoverUrl);

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', seo.robots);
    upsertCanonical(seo.canonical);

    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:title', seo.ogTitle);
    upsertMeta('property', 'og:description', seo.ogDescription);
    upsertMeta('property', 'og:url', seo.ogUrl);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('property', 'og:image:alt', seo.ogImageAlt);

    upsertMeta('name', 'twitter:card', seo.twitterCard);
    upsertMeta('name', 'twitter:title', seo.twitterTitle);
    upsertMeta('name', 'twitter:description', seo.twitterDescription);
    upsertMeta('name', 'twitter:url', seo.twitterUrl);
    upsertMeta('name', 'twitter:image', seo.twitterImage);

    upsertStructuredData(seo.jsonLd);
  }, [essay]);

  // Handle scroll progress
  useEffect(() => {
    setReadProgress(0);

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const toggleBookmark = (id: string) => {
    const isBookmarked = bookmarkedIds.includes(id);
    const next = isBookmarked ? bookmarkedIds.filter((x) => x !== id) : [...bookmarkedIds, id];
    setBookmarkedIds(next);
    localStorage.setItem('allan_bookmarks', JSON.stringify(next));
    window.dispatchEvent(new Event('bookmarks-updated'));
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: essay?.title,
          text: essay?.excerpt,
          url,
        });
        return;
      } catch {
        // Fallback to copy clipboard if user canceled or failed
      }
    }
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const fontSizeClasses: Record<FontSizeOption, string> = {
    sm: 'text-sm sm:text-base leading-relaxed',
    base: 'text-base sm:text-lg leading-relaxed',
    lg: 'text-lg sm:text-xl leading-relaxed',
    xl: 'text-xl sm:text-2xl leading-relaxed',
  };

  const themeClasses: Record<ReadingThemeOption, string> = {
    cream: 'bg-[#FAF7F0] text-[#1A1A1A] border-[#D8D0C0]',
    sepia: 'bg-[#F4ECD8] text-[#43301B] border-[#D4C3A3]',
    dark: 'bg-[#0F0F0F] text-[#E0D7C6] border-[#26231E]',
  };

  const accentTextClass = readingTheme === 'dark' ? 'text-bronze-500' : 'text-[#7A5C38]';

  if (!essay) {
    return (
      <div className="min-h-screen bg-cream-50 text-charcoal-900 flex flex-col justify-between font-sans selection:bg-bronze-500/30 selection:text-cream-50">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto my-24">
          <div className="w-16 h-16 rounded-full bg-cream-100 border border-cream-200 flex items-center justify-center mb-6 text-bronze-500">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-4">
            Ensaio não encontrado
          </h1>
          <p className="text-charcoal-800/80 mb-8 text-base leading-relaxed font-light">
            O texto que você procura pode ter sido movido ou o endereço acessado está incorreto.
          </p>
          <button
            id="back-home-404"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal-900 text-cream-50 hover:bg-bronze-600 transition-colors text-xs font-mono uppercase tracking-widest cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para a página inicial
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  const isBookmarked = bookmarkedIds.includes(essay.id);
  const wordCount = essay.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 180));
  const contentSections = essay.content
    .split(/\r?\n\s*(?:_{3,}|-{3,})\s*\r?\n/)
    .map((section) => section.trim())
    .filter(Boolean);

  // Find other essays for navigation at bottom
  const otherEssays = REFLECTIONS_DATA.filter((r) => r.id !== essay.id && r.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 font-sans selection:bg-bronze-500/30 selection:text-cream-50">
      {/* Scroll Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-bronze-500 z-50 transition-all duration-150"
        style={{ width: `${readProgress}%` }}
      />

      <Header />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {/* Top Breadcrumb & Back Navigation */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <button
            id="back-to-home-btn"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal-800/80 hover:text-charcoal-900 transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-bronze-500" />
            <span>Voltar para o início</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              id={`bookmark-essay-${essay.id}`}
              onClick={() => toggleBookmark(essay.id)}
              className={`p-2.5 rounded-full border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-bronze-500 text-cream-50 border-bronze-500'
                  : 'bg-cream-100 border-cream-200 text-charcoal-800 hover:text-charcoal-900 hover:border-bronze-500/50'
              }`}
              title={isBookmarked ? 'Remover dos salvos' : 'Salvar para ler depois'}
              aria-label={isBookmarked ? 'Remover dos salvos' : 'Salvar para ler depois'}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              id="share-essay-btn"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cream-100 border border-cream-200 text-charcoal-800 hover:text-charcoal-900 hover:border-bronze-500/50 transition-colors text-xs font-mono uppercase tracking-wider cursor-pointer"
              title="Compartilhar ensaio"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-bronze-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link copiado!' : 'Compartilhar'}</span>
            </button>
          </div>
        </div>

        {/* Essay Header Info & Reading Surface */}
        <motion.article
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`border rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm mb-12 transition-colors duration-300 ${themeClasses[readingTheme]}`}
        >
          {/* Reading Settings Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-current/10 select-none">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Theme Switcher */}
              <div className="flex items-center gap-2 border-r border-current/15 pr-4" role="group" aria-label="Tema de leitura">
                <button
                  type="button"
                  onClick={() => setReadingTheme('cream')}
                  className={`w-5 h-5 rounded-full bg-[#FAF7F0] border border-[#B8B0A0] cursor-pointer transition-shadow ${
                    readingTheme === 'cream' ? 'ring-2 ring-bronze-500' : ''
                  }`}
                  title="Tema Claro"
                  aria-label="Ativar tema claro"
                  aria-pressed={readingTheme === 'cream'}
                />
                <button
                  type="button"
                  onClick={() => setReadingTheme('sepia')}
                  className={`w-5 h-5 rounded-full bg-[#F4ECD8] border border-[#C3B299] cursor-pointer transition-shadow ${
                    readingTheme === 'sepia' ? 'ring-2 ring-bronze-500' : ''
                  }`}
                  title="Tema Sépia Editorial"
                  aria-label="Ativar tema sépia"
                  aria-pressed={readingTheme === 'sepia'}
                />
                <button
                  type="button"
                  onClick={() => setReadingTheme('dark')}
                  className={`w-5 h-5 rounded-full bg-[#0F0F0F] border border-[#3A352D] cursor-pointer transition-shadow ${
                    readingTheme === 'dark' ? 'ring-2 ring-bronze-500' : ''
                  }`}
                  title="Tema Escuro"
                  aria-label="Ativar tema escuro"
                  aria-pressed={readingTheme === 'dark'}
                />
              </div>

              {/* Font Size Switcher */}
              <div className="flex items-center gap-1 sm:gap-2" role="group" aria-label="Tamanho da fonte">
                <Type size={14} className="opacity-50 mr-1" aria-hidden="true" />
                {([
                  { key: 'sm', label: 'A-', title: 'Fonte menor' },
                  { key: 'base', label: 'A', title: 'Fonte normal' },
                  { key: 'lg', label: 'A+', title: 'Fonte grande' },
                  { key: 'xl', label: 'A++', title: 'Fonte extra grande' },
                ] as const).map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setFontSize(option.key)}
                    className={`text-xs font-mono px-2 py-0.5 rounded-xs hover:bg-current/10 transition-colors cursor-pointer ${
                      fontSize === option.key ? `${accentTextClass} font-bold` : 'opacity-65'
                    }`}
                    title={option.title}
                    aria-label={option.title}
                    aria-pressed={fontSize === option.key}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-widest opacity-45">
              Leitura
            </span>
          </div>

          <header className="mb-10 pb-8 border-b border-current/10">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest font-mono opacity-75 mb-4">
              <span className={`px-2.5 py-1 rounded-full bg-current/10 font-semibold text-[10px] ${accentTextClass}`}>
                {essay.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className={`w-3.5 h-3.5 ${accentTextClass}`} />
                {readingTime} min de leitura
              </span>
              <span>•</span>
              <span>{essay.date}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-inherit leading-tight font-normal mb-6">
              {essay.title}
            </h1>

            {essay.excerpt && (
              <p className="text-lg sm:text-xl opacity-80 italic font-serif leading-relaxed border-l-2 border-bronze-500/60 pl-4 my-4">
                &ldquo;{essay.excerpt}&rdquo;
              </p>
            )}
          </header>

          {/* Essay Body Content */}
          <div className={`prose prose-stone max-w-none font-serif text-inherit opacity-90 font-light ${fontSizeClasses[fontSize]}`}>
            {contentSections.map((section, sectionIdx) => (
              <React.Fragment key={sectionIdx}>
                <div className="space-y-6">
                  {section.split(/\r?\n\r?\n/).map((paragraph, pIdx) => (
                    <p key={pIdx} className="whitespace-pre-line leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {sectionIdx < contentSections.length - 1 && (
                  <div aria-hidden="true" className="my-10 flex items-center justify-center gap-4">
                    <span className="h-[1px] w-12 bg-current/15" />
                    <span className={`h-1.5 w-1.5 rotate-45 border border-current/70 ${accentTextClass}`} />
                    <span className="h-[1px] w-12 bg-current/15" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* End Marker */}
          <div className="mt-12 pt-8 border-t border-current/10 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs font-mono opacity-75 uppercase tracking-wider">
              Escrito por <strong className="text-inherit font-serif normal-case text-sm opacity-100">{AUTHOR_DATA.name}</strong>
            </div>

            <button
              id="bottom-share-btn"
              onClick={handleShare}
              className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${accentTextClass} hover:text-inherit transition-colors cursor-pointer`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link copiado!' : 'Compartilhar este texto'}</span>
            </button>
          </div>
        </motion.article>

        {/* Author Bio Card */}
        <section className="bg-cream-100/80 border border-cream-200/60 rounded-2xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row gap-6 items-start">
          <img
            src={AUTHOR_DATA.image}
            alt={AUTHOR_DATA.name}
            className="w-16 h-16 rounded-full object-cover border border-cream-200 flex-shrink-0"
          />
          <div>
            <h3 className="font-serif text-lg text-charcoal-900 font-medium mb-2">
              Sobre {AUTHOR_DATA.name}
            </h3>
            <p className="text-sm text-charcoal-800/80 leading-relaxed mb-4 font-light">
              {AUTHOR_DATA.bio[0]}
            </p>
            <button
              id="learn-more-author-btn"
              onClick={() => scrollToSectionById('autor')}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-bronze-500 hover:text-charcoal-900 transition-colors font-medium cursor-pointer"
            >
              <span>Saber mais sobre o autor</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Other Essays Section */}
        {otherEssays.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 mb-6 border-b border-charcoal-900/10 pb-3">
              Outras leituras
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherEssays.map((item) => (
                <a
                  key={item.id}
                  href={`/ensaios/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/ensaios/${item.slug}`);
                  }}
                  className="bg-cream-100 border border-charcoal-900/10 hover:border-bronze-500/40 rounded-xl p-5 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-bronze-500 mb-2 block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base text-charcoal-900 font-medium group-hover:text-bronze-500 mb-2 line-clamp-2 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-charcoal-800/70 line-clamp-3 leading-relaxed mb-4 font-light italic">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-bronze-500 group-hover:translate-x-1 transition-transform">
                    <span>Ler ensaio</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
