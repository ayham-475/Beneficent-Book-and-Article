import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Flame, Clock, ArrowLeft, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FALLBACK_ARTICLE_COVER } from '../../App/Public/data/fallbackCatalog';

const TrendingArticles = ({ title = 'مقالات مختارة', Articles = [], onResetFilters }) => {
  return (
    <section id="articles-feed" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* رأس القسم */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 pb-4 border-b border-[#E7E0D4]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#B45309] bg-[#C87D20]/15 px-3 py-1 rounded-full mb-2">
              <Flame size={14} />
              <span>مختارات القراءة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917]">
              {title}
            </h2>
          </div>

          <Link
            to="/CategoriesArticle"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#0F5E42] hover:text-[#0A4631] self-start sm:self-auto"
          >
            <span>تصفح المزيد</span>
            <ArrowLeft size={15} />
          </Link>
        </div>

        {/* شبكة المقالات المتجاوبة */}
        {Articles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {Articles.map((article, idx) => {
              const artId = article.content_id || article.id || idx;
              return (
                <Link key={artId} to={`/ArticleDetail/${artId}`} className="group block">
                  <Motion.article
                    whileHover={{ y: -5 }}
                    className="h-full bg-white border border-[#E7E0D4] rounded-3xl overflow-hidden flex flex-col hover:border-[#0F5E42]/45 hover:shadow-[0_18px_38px_-15px_rgba(28,25,23,0.14)] transition-all duration-300"
                  >
                    <div className="relative aspect-[16/10] bg-[#F3EFE6] overflow-hidden">
                      <img
                        src={article.img_path || FALLBACK_ARTICLE_COVER}
                        loading="lazy"
                        alt={article.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_ARTICLE_COVER;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {article.category && (
                        <span className="absolute top-3 right-3 bg-white/95 text-[#1C1917] text-[11px] font-black px-2.5 py-1 rounded-full shadow-sm">
                          {article.category}
                        </span>
                      )}
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <h3 className="text-[#1C1917] font-black text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#0F5E42] transition-colors">
                        {article.title}
                      </h3>

                      {article.description && (
                        <p className="text-xs text-[#57534E] line-clamp-2 mb-4 leading-relaxed">
                          {article.description}
                        </p>
                      )}

                      <div className="mt-auto pt-3 border-t border-[#F3EFE6] flex items-center justify-between text-xs text-[#78716C] font-bold">
                        <span className="inline-flex items-center gap-1 truncate max-w-[55%]">
                          <User size={13} className="text-[#0F5E42] shrink-0" />
                          <span className="truncate">{article.author_id || 'كاتب المنصة'}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Clock size={13} className="text-[#C87D20]" />
                          <span>{article.readTime || article.created_at?.split('T')[0] || '٥ دقائق'}</span>
                        </span>
                      </div>
                    </div>
                  </Motion.article>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#E7E0D4] rounded-3xl p-10 text-center max-w-lg mx-auto">
            <p className="text-[#1C1917] font-black text-base mb-2">
              لا توجد مقالات مطابقة لبحثك حالياً
            </p>
            <p className="text-xs text-[#78716C] mb-4">
              جرّب تغيير كلمة البحث أو اختيار تصنيف آخر.
            </p>
            {onResetFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="bg-[#0F5E42] text-white text-xs font-black px-5 py-2.5 rounded-xl hover:bg-[#0A4631] transition-colors cursor-pointer"
              >
                عرض جميع المقالات
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingArticles;
