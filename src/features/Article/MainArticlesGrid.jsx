import React from 'react';
import { motion as Motion } from 'framer-motion';
import { User, Clock, MessageSquare, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FALLBACK_ARTICLES, FALLBACK_ARTICLE_COVER } from '../../App/Public/data/fallbackCatalog';

const MainArticlesGrid = ({ articles = [] }) => {
  const source = articles.length > 0 ? articles.slice(0, 4) : FALLBACK_ARTICLES;

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6]/60 border-y border-[#E7E0D4]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <span className="inline-block text-xs font-black text-[#0F5E42] bg-[#0F5E42]/10 px-3 py-1 rounded-full mb-2">
            قراءات معمقة
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917]">
            ملفات <span className="text-[#0F5E42]">ومختارات المجلة</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {source.map((art, idx) => {
            const artId = art.content_id || art.id || idx;
            const isFeatured = idx === 0;
            return (
              <Link
                key={artId}
                to={`/ArticleDetail/${artId}`}
                className={`${isFeatured ? 'md:col-span-2 lg:col-span-2' : ''} group block`}
              >
                <Motion.div
                  whileHover={{ y: -4 }}
                  className="h-full bg-white border border-[#E7E0D4] rounded-3xl p-4 sm:p-5 flex flex-col hover:border-[#0F5E42]/45 hover:shadow-lg transition-all"
                >
                  <div
                    className={`relative overflow-hidden rounded-2xl mb-4 bg-[#F3EFE6] ${
                      isFeatured ? 'aspect-[16/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={art.img_path || FALLBACK_ARTICLE_COVER}
                      alt={art.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_ARTICLE_COVER;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-[#1C1917]/90 text-[#FDE68A] text-[11px] font-black px-3 py-1 rounded-full">
                      {art.category || 'مقال مميز'}
                    </span>
                  </div>

                  <h3
                    className={`text-[#1C1917] font-black leading-snug mb-2 group-hover:text-[#0F5E42] transition-colors ${
                      isFeatured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                    }`}
                  >
                    {art.title}
                  </h3>

                  {art.description && (
                    <p className="text-xs sm:text-sm text-[#57534E] line-clamp-2 mb-4 leading-relaxed">
                      {art.description}
                    </p>
                  )}

                  <div className="mt-auto pt-3 border-t border-[#F3EFE6] flex flex-wrap items-center justify-between gap-3 text-[#78716C] text-xs font-bold">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <User size={13} className="text-[#0F5E42]" />
                        {art.author_id || 'كاتب المنصة'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} className="text-[#C87D20]" />
                        {art.readTime || '٦ دقائق'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare size={13} /> {art.comments || 14}
                      </span>
                      <span className="inline-flex items-center gap-1 text-rose-600">
                        <Heart size={13} /> {art.likes || 85}
                      </span>
                    </div>
                  </div>
                </Motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MainArticlesGrid;
