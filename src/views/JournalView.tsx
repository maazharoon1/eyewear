import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { JOURNAL_ARTICLES } from '../data/journal';
import { ArrowRight, Sparkles } from 'lucide-react';

export const JournalView: React.FC = () => {
  const { openJournalArticle } = useStore();
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const categories = ['all', 'Style Guide', 'Heritage & Craft', 'Optical Care', 'Design & Architecture', 'Health & Vision'];

  const filteredArticles = selectedTag === 'all'
    ? JOURNAL_ARTICLES
    : JOURNAL_ARTICLES.filter((a) => a.category.toLowerCase() === selectedTag.toLowerCase());

  const featuredArticle = JOURNAL_ARTICLES[0];

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
            EDITORIAL PERSPECTIVES
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            The VÉRANO Journal
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5449] font-sans max-w-xl mx-auto leading-relaxed">
            Essays on architectural eyewear design, optical technology, sustainable material provenance, and the art of looking closely.
          </p>
        </div>

        {/* Featured Top Editorial Story */}
        <div
          onClick={() => openJournalArticle(featuredArticle.slug)}
          className="group cursor-pointer bg-[#F3EFE6] border border-[#E8E2D5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 mb-16 shadow-xs hover:shadow-xl transition-all duration-500 rounded-xs"
        >
          <div className="lg:col-span-7 h-80 sm:h-96 lg:h-[420px] overflow-hidden">
            <img
              src={featuredArticle.coverImage}
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-ultra text-[#8E8474]">
                <span className="text-[#C5A880] font-semibold">{featuredArticle.category}</span>
                <span>•</span>
                <span>{featuredArticle.readTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0E0D0C] group-hover:text-[#9A7B50] transition-colors leading-tight">
                {featuredArticle.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5449] leading-relaxed font-sans line-clamp-3">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 text-xs font-sans tracking-luxury uppercase font-semibold text-[#0E0D0C] group-hover:text-[#C5A880] transition-colors">
                <span>Read Full Essay</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex justify-start sm:justify-center overflow-x-auto pb-4 gap-2 mb-12 border-b border-[#E8E2D5] scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedTag(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-luxury font-medium whitespace-nowrap transition-all ${
                selectedTag === cat
                  ? 'bg-[#0E0D0C] text-[#FDFBF7]'
                  : 'bg-transparent text-[#5C5449] hover:bg-[#F3EFE6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => openJournalArticle(article.slug)}
              className="group cursor-pointer bg-[#FDFBF7] border border-[#E8E2D5] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#F3EFE6]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-ultra text-[#8E8474]">
                    <span className="text-[#C5A880] font-semibold">{article.category}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0E0D0C] group-hover:text-[#9A7B50] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#5C5449] line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8E2D5] flex items-center justify-between text-xs text-[#8E8474]">
                  <span>{article.author}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:text-[#0E0D0C] transition-all" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
