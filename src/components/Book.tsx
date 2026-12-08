import { BOOK_DATA, BOOKS_SECTION_DATA, SECOND_BOOK_DATA } from '../data';
import { motion } from 'motion/react';
import { BookOpen, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Book() {
  return (
    <section id="livros" className="relative py-24 bg-cream-100 border-y border-cream-200/50">
      <div id="livro" className="absolute top-0 left-0 w-px h-px pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section Header: Livros */}
        <div className="space-y-4 mb-16 pb-10 border-b border-charcoal-900/10 max-w-3xl">
          <span className="font-mono text-xs tracking-[0.25em] text-bronze-500 uppercase block">
            Obras Publicadas
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal-900 tracking-tight leading-tight">
            {BOOKS_SECTION_DATA.title}
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal-800/80 leading-relaxed font-light">
            {BOOKS_SECTION_DATA.intro}
          </p>
        </div>

        {/* LIVRO 1: Pensar Demais Está Te Impedindo de Viver */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Cover Image */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-sm sm:max-w-md overflow-hidden shadow-2xl border border-cream-200 bg-cream-50 p-2"
            >
              <img
                src={BOOK_DATA.coverPath}
                alt="Capa do livro Pensar Demais Está Te Impedindo de Viver"
                referrerPolicy="no-referrer"
                className="w-full h-auto block shadow-inner"
              />
              <div className="absolute top-4 left-4 bg-charcoal-900 text-cream-50 font-mono text-[9px] tracking-widest px-3 py-1 uppercase">
                Obra Impressa
              </div>
            </motion.div>
          </div>

          {/* Right Column: Book Details */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.25em] text-bronze-500 uppercase block">
                Coletânea de Ensaios
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight leading-tight">
                {BOOK_DATA.title}
              </h3>
              <p className="font-serif text-lg text-bronze-600 italic">
                {BOOK_DATA.subtitle}
              </p>
            </div>

            <div className="space-y-4 font-sans text-sm sm:text-base text-charcoal-800/80 leading-relaxed font-light">
              <p>{BOOK_DATA.description}</p>
              <p>{BOOK_DATA.extendedDescription}</p>
            </div>

            {/* Benefit Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-charcoal-900/10">
              {BOOK_DATA.benefits.map((benefit, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center space-x-2 text-bronze-500">
                    <CheckCircle2 size={16} />
                    <h4 className="font-serif text-base text-charcoal-900 font-medium">
                      {benefit.title}
                    </h4>
                  </div>
                  <p className="font-sans text-xs text-charcoal-800/60 leading-relaxed pl-6">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Buying Action CTAs */}
            <div className="space-y-4 pt-6">
              <span className="font-mono text-[10px] tracking-widest text-charcoal-900/40 uppercase block">
                Edição física e digital
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={BOOK_DATA.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-8 py-4 bg-charcoal-900 text-cream-50 font-sans text-xs tracking-widest uppercase hover:bg-bronze-600 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <BookOpen size={14} />
                  <span>Comprar na Amazon</span>
                  <ArrowUpRight size={12} className="opacity-50" />
                </a>
                <a
                  href={BOOK_DATA.uiclapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-8 py-4 border border-charcoal-900 bg-transparent text-charcoal-900 font-sans text-xs tracking-widest uppercase hover:bg-charcoal-900 hover:text-cream-50 transition-all duration-300"
                >
                  <BookOpen size={14} />
                  <span>Comprar na Uiclap</span>
                  <ArrowUpRight size={12} className="opacity-50" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Editorial Divider */}
        <div className="border-t border-charcoal-900/10 my-20" />

        {/* LIVRO 2: Depois da Meia-Noite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Cover Column: Top on mobile, Right on desktop */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-sm sm:max-w-md overflow-hidden shadow-2xl border border-cream-200 bg-cream-50 p-2"
            >
              <img
                src={SECOND_BOOK_DATA.coverPath}
                alt={`Capa do livro ${SECOND_BOOK_DATA.title} de ${SECOND_BOOK_DATA.author}`}
                className="w-full h-auto block shadow-inner"
              />
            </motion.div>
          </div>

          {/* Info Column: Below cover on mobile, Left on desktop */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.25em] text-bronze-500 uppercase block">
                {SECOND_BOOK_DATA.author}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight leading-tight">
                {SECOND_BOOK_DATA.title}
              </h3>
              <p className="font-serif text-lg text-bronze-600 italic">
                {SECOND_BOOK_DATA.genre}
              </p>
            </div>

            <div className="space-y-4 font-sans text-sm sm:text-base text-charcoal-800/80 leading-relaxed font-light border-l border-bronze-500/30 pl-6">
              <p>{SECOND_BOOK_DATA.description}</p>
            </div>

            {/* Buying Action CTAs */}
            <div className="space-y-4 pt-6 border-t border-charcoal-900/10">
              <span className="font-mono text-[10px] tracking-widest text-charcoal-900/40 uppercase block">
                Edição digital e impressa
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                <a
                  href={SECOND_BOOK_DATA.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-4 py-4 bg-charcoal-900 text-cream-50 font-sans text-[11px] tracking-wider uppercase hover:bg-bronze-600 transition-all duration-300 shadow-md hover:shadow-lg text-center"
                >
                  <BookOpen size={14} className="shrink-0" />
                  <span>Comprar eBook na Amazon</span>
                  <ArrowUpRight size={12} className="opacity-50 shrink-0" />
                </a>
                <a
                  href={SECOND_BOOK_DATA.uiclapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-4 py-4 border border-charcoal-900 bg-transparent text-charcoal-900 font-sans text-[11px] tracking-wider uppercase hover:bg-charcoal-900 hover:text-cream-50 transition-all duration-300 text-center"
                >
                  <BookOpen size={14} className="shrink-0" />
                  <span>Comprar edição impressa na UICLAP</span>
                  <ArrowUpRight size={12} className="opacity-50 shrink-0" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
