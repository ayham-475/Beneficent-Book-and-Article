import React, { useContext, useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Star, ShoppingBag, ArrowLeft, BookOpen, FileText, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../App/Public/Contexts/cartState';
import { ContentDataContext } from '../../pages/User/Content Adminstorition/ArticlesHome/ArticlesContext';
import { api } from '../../services/apiClient';
import {
  FALLBACK_BOOKS,
  FALLBACK_ARTICLES,
  FALLBACK_BOOK_COVER,
  FALLBACK_ARTICLE_COVER,
} from '../../App/Public/data/fallbackCatalog';

const FeaturedShowcase = () => {
  const contextContent = useContext(ContentDataContext);
  const { addToCart } = useCart();
  const [books, setBooks] = useState(FALLBACK_BOOKS.slice(0, 4));
  const [articles, setArticles] = useState(FALLBACK_ARTICLES.slice(0, 3));

  useEffect(() => {
    const loadData = async () => {
      let items = Array.isArray(contextContent) && contextContent.length > 0 ? contextContent : [];
      if (items.length === 0) {
        try {
          const res = await api.get('/rest/Content-articles/');
          if (Array.isArray(res)) items = res;
        } catch {
          // keep fallback
        }
      }
      if (items.length > 0) {
        const apiBooks = items.filter((i) => i.content_type === 'BOOK');
        const apiArticles = items.filter((i) => i.content_type === 'ARTICLE');
        if (apiBooks.length > 0) setBooks(apiBooks.slice(0, 4));
        if (apiArticles.length > 0) setArticles(apiArticles.slice(0, 3));
      }
    };
    loadData();
  }, [contextContent]);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* 1. مختارات متجر الكتب */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#0F5E42] bg-[#0F5E42]/10 px-3 py-1 rounded-full mb-2">
                <BookOpen size={13} />
                إصدارات المتجر
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917]">
                أبرز <span className="text-[#0F5E42]">الكتب المختارة</span>
              </h2>
            </div>

            <Link
              to="/homeBook"
              className="inline-flex items-center gap-2 text-sm font-black text-[#0F5E42] hover:text-[#0A4631] transition-colors self-start sm:self-auto"
            >
              <span>تصفح جميع الكتب</span>
              <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {books.map((book, idx) => {
              const bookId = book.content_id || book.id;
              return (
                <Motion.div
                  key={bookId || idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-white border border-[#E7E0D4] rounded-2xl sm:rounded-3xl p-3 sm:p-4 flex flex-col hover:border-[#0F5E42]/45 hover:shadow-[0_18px_38px_-15px_rgba(28,25,23,0.14)] transition-all group"
                >
                  <Link
                    to={`/BookCardDeatils/${bookId}`}
                    className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F3EFE6] mb-3 block"
                  >
                    <img
                      src={book.img_path || FALLBACK_BOOK_COVER}
                      alt={book.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_BOOK_COVER;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {book.tag && (
                      <span className="absolute top-2.5 right-2.5 bg-[#1C1917]/90 text-[#FDE68A] text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-lg shadow">
                        {book.tag}
                      </span>
                    )}
                  </Link>

                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] sm:text-xs font-bold text-[#0F5E42] truncate">
                        {book.category || 'كتاب رقمي'}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-black text-[#1C1917] shrink-0">
                        <Star size={12} className="text-[#C87D20]" fill="currentColor" />
                        {book.rate || '4.9'}
                      </span>
                    </div>

                    <Link to={`/BookCardDeatils/${bookId}`}>
                      <h3 className="text-sm sm:text-base font-black text-[#1C1917] group-hover:text-[#0F5E42] transition-colors line-clamp-1 mb-0.5">
                        {book.title}
                      </h3>
                    </Link>
                    <p className="text-[11px] sm:text-xs text-[#78716C] font-medium line-clamp-1 mb-3">
                      {book.nameWriter || 'مؤلف المنصة'}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#F3EFE6] flex items-center justify-between gap-2">
                      <div>
                        <span className="text-base sm:text-lg font-black text-[#0F5E42]">
                          ${book.price || 15}
                        </span>
                        {book.oldPrice && (
                          <span className="text-[11px] text-[#A8A29E] line-through mr-1.5">
                            ${book.oldPrice}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(book)}
                        aria-label={`إضافة ${book.title} إلى السلة`}
                        className="inline-flex items-center gap-1.5 bg-[#0F5E42] hover:bg-[#0A4631] text-white text-[11px] sm:text-xs font-extrabold px-3 py-2 rounded-xl transition-all active:scale-95 cursor-pointer shadow-sm"
                      >
                        <ShoppingBag size={14} />
                        <span className="hidden sm:inline">أضف للسلة</span>
                      </button>
                    </div>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        </div>

        {/* 2. أحدث المقالات الفكرية */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#B45309] bg-[#C87D20]/15 px-3 py-1 rounded-full mb-2">
                <FileText size={13} />
                قراءات ومقالات
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917]">
                مقالات <span className="text-[#C87D20]">تُثري فكرك</span>
              </h2>
            </div>

            <Link
              to="/articlenew"
              className="inline-flex items-center gap-2 text-sm font-black text-[#B45309] hover:text-[#92400E] transition-colors self-start sm:self-auto"
            >
              <span>جميع المقالات</span>
              <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {articles.map((article, idx) => {
              const artId = article.content_id || article.id;
              return (
                <Link
                  key={artId || idx}
                  to={`/ArticleDetail/${artId}`}
                  className="bg-white border border-[#E7E0D4] rounded-3xl overflow-hidden hover:border-[#C87D20]/50 hover:shadow-[0_18px_38px_-15px_rgba(28,25,23,0.12)] transition-all group flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#F3EFE6] overflow-hidden">
                    <img
                      src={article.img_path || FALLBACK_ARTICLE_COVER}
                      alt={article.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_ARTICLE_COVER;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-white/95 text-[#1C1917] text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                      {article.category || 'مقال فكري'}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg font-black text-[#1C1917] group-hover:text-[#0F5E42] transition-colors line-clamp-2 mb-2">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57534E] line-clamp-2 mb-4 leading-relaxed">
                      {article.description || 'قراءة معمقة بأسلوب تحليلي مبسط يربط الفكرة بالتطبيق.'}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#F3EFE6] flex items-center justify-between text-xs text-[#78716C] font-bold">
                      <span>{article.author_id || 'كاتب المنصة'}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} className="text-[#C87D20]" />
                        {article.readTime || article.created_at?.split('T')[0] || '٥ دقائق'}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedShowcase;
