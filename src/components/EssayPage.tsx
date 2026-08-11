import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Bookmark, BookmarkCheck, Share2, Check, BookOpen, Home, ChevronRight } from 'lucide-react';
import { REFLECTIONS_DATA, AUTHOR_DATA } from '../data';
import { Reflection } from '../types';
import { navigateTo } from '../navigation';
import Header from './Header';
import Footer from './Footer';

interface EssayPageProps {
  slug: string;
}

export default function EssayPage({ slug }: EssayPageProps) {
  const [essay, setEssay] = useState<Reflection | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const found = REFLECTIONS_DATA.find((r) => r.slug === slug);
    setEssay(found || null);
  }, [slug]);

  // Handle Bookmarks
  useEffect(() => {
    const loadBookmarks = () => {
      const stored = localStorage.getItem('allan_bookmarks');
      if (stored) {
        try {
          setBookmarkedIds(JSON.parse(stored));
        } catch {}
      }
    };
    loadBookmarks();
    window.addEventListener('bookmarks-updated', loadBookmarks);
    return () => window.removeEventListener('bookmarks-updated', loadBookmarks);
  }, []);

  // Update Title & Inject JSON-LD
  useEffect(() => {
    if (!essay) {
      document.title = 'Ensaio não encontrado | Allan Conceição';
      return;
    }

    const previousTitle = document.title;
    document.title = `${essay.title} | Allan Conceição`;

    // JSON-LD structured data
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: essay.title,
      description: essay.excerpt,
      author: {
        '@type': 'Person',
        name: AUTHOR_DATA.name,
      },
      datePublished: essay.date,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': window.location.href,
      },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'essay-json-ld';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      document.title = previousTitle;
      const existingScript = document.getElementById('essay-json-ld');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [essay]);

  // Handle scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          url: url,
        });
        return;
      } catch (err) {
        // Fallback to copy clipboard if user canceled or failed
      }
    }
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!essay) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#2C2A29] flex flex-col justify-between font-sans selection:bg-[#E8E6E1]">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto my-24">
          <div className="w-16 h-16 rounded-full bg-[#F0EDE6] flex items-center justify-center mb-6 text-[#706D6B]">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#2C2A29] mb-4">
            Ensaio não encontrado
          </h1>
          <p className="text-[#706D6B] mb-8 text-base leading-relaxed">
            O texto que você procura pode ter sido movido ou o endereço acessado está incorreto.
          </p>
          <button
            id="back-home-404"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2C2A29] text-[#FAF9F6] hover:bg-[#423E3C] transition-colors text-sm font-medium"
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

  // Find other essays for navigation at bottom
  const otherEssays = REFLECTIONS_DATA.filter((r) => r.id !== essay.id && r.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2C2A29] font-sans selection:bg-[#E8E6E1]">
      {/* Scroll Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-[#2C2A29] z-50 transition-all duration-150"
        style={{ width: `${readProgress}%` }}
      />

      <Header />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {/* Top Breadcrumb & Back Navigation */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <button
            id="back-to-home-btn"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2 text-sm text-[#706D6B] hover:text-[#2C2A29] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Voltar para o início</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              id={`bookmark-essay-${essay.id}`}
              onClick={() => toggleBookmark(essay.id)}
              className={`p-2 rounded-full border transition-colors ${
                isBookmarked
                  ? 'bg-[#2C2A29] text-[#FAF9F6] border-[#2C2A29]'
                  : 'bg-white/80 border-[#E8E6E1] text-[#706D6B] hover:text-[#2C2A29] hover:border-[#2C2A29]'
              }`}
              title={isBookmarked ? 'Remover dos salvos' : 'Salvar para ler depois'}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              id="share-essay-btn"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/80 border border-[#E8E6E1] text-[#706D6B] hover:text-[#2C2A29] hover:border-[#2C2A29] transition-colors text-xs font-medium"
              title="Compartilhar ensaio"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link copiado!' : 'Compartilhar'}</span>
            </button>
          </div>
        </div>

        {/* Essay Header Info */}
        <motion.article
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/60 border border-[#E8E6E1] rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm mb-12"
        >
          <header className="mb-10 pb-8 border-b border-[#E8E6E1]">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-[#706D6B] mb-4">
              <span className="px-2.5 py-1 rounded-full bg-[#F0EDE6] text-[#423E3C] font-semibold">
                {essay.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {readingTime} min de leitura
              </span>
              <span>•</span>
              <span>{essay.date}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C2A29] leading-tight font-normal mb-6">
              {essay.title}
            </h1>

            {essay.excerpt && (
              <p className="text-lg sm:text-xl text-[#706D6B] italic font-serif leading-relaxed border-l-2 border-[#2C2A29] pl-4 my-4">
                "{essay.excerpt}"
              </p>
            )}
          </header>

          {/* Essay Body Content */}
          <div className="prose prose-stone max-w-none font-serif text-base sm:text-lg text-[#2C2A29] leading-relaxed space-y-6">
            {essay.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* End Marker */}
          <div className="mt-12 pt-8 border-t border-[#E8E6E1] flex items-center justify-between">
            <div className="text-xs text-[#706D6B] uppercase tracking-wider">
              Escrito por <strong className="text-[#2C2A29]">{AUTHOR_DATA.name}</strong>
            </div>

            <button
              id="bottom-share-btn"
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-xs text-[#706D6B] hover:text-[#2C2A29] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link copiado!' : 'Compartilhar este texto'}</span>
            </button>
          </div>
        </motion.article>

        {/* Author Bio Card */}
        <section className="bg-[#F0EDE6] rounded-2xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row gap-6 items-start">
          <img
            src={AUTHOR_DATA.image}
            alt={AUTHOR_DATA.name}
            className="w-16 h-16 rounded-full object-cover border border-[#E8E6E1] flex-shrink-0"
          />
          <div>
            <h3 className="font-serif text-lg text-[#2C2A29] font-medium mb-2">
              Sobre {AUTHOR_DATA.name}
            </h3>
            <p className="text-sm text-[#706D6B] leading-relaxed mb-4">
              {AUTHOR_DATA.bio[0]}
            </p>
            <button
              id="learn-more-author-btn"
              onClick={() => {
                navigateTo('/');
                setTimeout(() => {
                  document.getElementById('autor')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[#2C2A29] font-medium hover:underline"
            >
              <span>Saber mais sobre o autor</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Other Essays Section */}
        {otherEssays.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-xl sm:text-2xl text-[#2C2A29] mb-6 border-b border-[#E8E6E1] pb-3">
              Outras leituras
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherEssays.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigateTo(`/ensaios/${item.slug}`)}
                  className="bg-white border border-[#E8E6E1] hover:border-[#2C2A29] rounded-xl p-5 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#706D6B] mb-2 block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base text-[#2C2A29] font-medium group-hover:text-black mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#706D6B] line-clamp-3 leading-relaxed mb-4">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[#2C2A29] font-medium group-hover:translate-x-1 transition-transform">
                    <span>Ler ensaio</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
