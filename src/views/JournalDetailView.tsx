import React from 'react';
import { useStore } from '../context/StoreContext';
import { JOURNAL_ARTICLES } from '../data/journal';
import { ArrowLeft, Share2, Sparkles, Check } from 'lucide-react';

export const JournalDetailView: React.FC = () => {
  const { selectedJournalSlug, navigateTo, openJournalArticle, showToast } = useStore();

  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === selectedJournalSlug) ||
    JOURNAL_ARTICLES[0];

  const relatedArticles = JOURNAL_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Article link copied to clipboard.');
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-4 mb-8">
          <button
            onClick={() => navigateTo('journal')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#5C5449] hover:text-[#0E0D0C]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>The Journal</span>
          </button>

          <button
            onClick={handleShare}
            className="text-xs uppercase tracking-luxury text-[#8E8474] hover:text-[#0E0D0C] flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Essay</span>
          </button>
        </div>

        {/* Article Header */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-3 text-xs uppercase tracking-ultra text-[#8E8474]">
            <span className="text-[#C5A880] font-semibold">{article.category}</span>
            <span>•</span>
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#0E0D0C] leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-3 pt-2 text-xs text-[#5C5449]">
            <span>Words by <strong>{article.author}</strong></span>
          </div>
        </div>

        {/* Full Width Hero Image */}
        <div className="aspect-[16/9] bg-[#F3EFE6] border border-[#E8E2D5] overflow-hidden mb-12 rounded-xs">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Essay Content Body */}
        <article className="prose prose-stone max-w-none text-[#22211F] text-sm sm:text-base leading-relaxed space-y-6 font-sans">
          <p className="font-serif text-lg sm:text-xl text-[#0E0D0C] font-medium leading-relaxed italic border-l-2 border-[#C5A880] pl-4">
            {article.excerpt}
          </p>

          <div className="space-y-6 pt-4 text-xs sm:text-sm text-[#5C5449] leading-relaxed">
            {article.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="font-serif text-xl sm:text-2xl font-semibold text-[#0E0D0C] pt-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={idx} className="font-serif text-2xl sm:text-3xl font-semibold text-[#0E0D0C] pt-6">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              return (
                <p key={idx} className="leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </article>

        {/* Next Articles / Related */}
        <div className="mt-16 pt-12 border-t border-[#E8E2D5] space-y-6">
          <h3 className="font-serif text-2xl font-semibold text-[#0E0D0C]">
            Related Editorial Perspectives
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <div
                key={rel.id}
                onClick={() => openJournalArticle(rel.slug)}
                className="p-4 bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer hover:bg-white transition-colors group"
              >
                <span className="text-[10px] uppercase tracking-ultra text-[#C5A880] font-semibold">{rel.category}</span>
                <h4 className="font-serif text-base font-semibold text-[#0E0D0C] group-hover:text-[#9A7B50] mt-1">
                  {rel.title}
                </h4>
                <p className="text-xs text-[#8E8474] mt-1 line-clamp-2">{rel.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
