import React, { useContext, useEffect, useState, useMemo } from 'react';
import { Star, ShoppingBag, Eye, SlidersHorizontal, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContentDataContext } from '../../pages/User/Content Adminstorition/ArticlesHome/ArticlesContext';
import { useCart } from '../../App/Public/Contexts/cartState';
import { api } from '../../services/apiClient';
import { FALLBACK_BOOKS, FALLBACK_BOOK_COVER } from '../../App/Public/data/fallbackCatalog';

const BooksGrid = ({ searchQuery = '', selectedCategory = 'الكل', onResetFilters }) => {
  const contextContent = useContext(ContentDataContext);
  const { addToCart } = useCart();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'price_asc' | 'rating'

  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoading(true);
        const data = await api.get('/rest/Content-articles/');
        if (Array.isArray(data)) {
          const apiBooks = data.filter((item) => item.content_type === 'BOOK');
          if (apiBooks.length > 0) {
            setBooks(apiBooks);
            return;
          }
        }
        const ctxBooks = Array.isArray(contextContent)
          ? contextContent.filter((item) => item.content_type === 'BOOK')
          : [];
        setBooks(ctxBooks.length > 0 ? ctxBooks : FALLBACK_BOOKS);
      } catch {
        const ctxBooks = Array.isArray(contextContent)
          ? contextContent.filter((item) => item.content_type === 'BOOK')
          : [];
        setBooks(ctxBooks.length > 0 ? ctxBooks : FALLBACK_BOOKS);
      } finally {
        setLoading(false);
      }
    };
    loadBooks();
  }, [contextContent]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = books.filter((b) => {
      const matchesCategory =
        !selectedCategory ||
        selectedCategory === 'الكل' ||
        (b.category && b.category.includes(selectedCategory)) ||
        (b.tag && b.tag.includes(selectedCategory));

      const matchesQuery =
        !q ||
        (b.title && b.title.toLowerCase().includes(q)) ||
        (b.nameWriter && b.nameWriter.toLowerCase().includes(q)) ||
        (b.category && b.category.toLowerCase().includes(q)) ||
        (b.description && b.description.toLowerCase().includes(q));

      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price_asc') {
      list = [...list].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => Number(b.rate || 4.8) - Number(a.rate || 4.8));
    }
    return list;
  }, [books, searchQuery, selectedCategory, sortBy]);

  return (
    <section id="books-catalog" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* رأس القسم وخيارات الترتيب */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E7E0D4]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917] flex items-center gap-2.5">
              <span className="w-1.5 h-7 rounded-full bg-[#0F5E42] inline-block" />
              <span>
                {selectedCategory && selectedCategory !== 'الكل'
                  ? `كتب ${selectedCategory}`
                  : 'مكتبة الكتب الرقمية'}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#78716C] font-semibold mt-1">
              عرض {filteredBooks.length} {filteredBooks.length === 1 ? 'كتاب' : 'كتب'} متاحة للشراء والتحميل الفوري
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <SlidersHorizontal size={15} className="text-[#78716C]" />
            <div className="flex items-center gap-1.5 bg-white border border-[#E7E0D4] p-1 rounded-xl">
              {[
                { id: 'featured', label: 'المميزة' },
                { id: 'rating', label: 'الأعلى تقييماً' },
                { id: 'price_asc', label: 'الأقل سعراً' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    sortBy === opt.id
                      ? 'bg-[#0F5E42] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* حالة التحميل */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-[#E7E0D4] rounded-3xl p-4 animate-pulse space-y-3"
              >
                <div className="aspect-[3/4] rounded-2xl bg-[#F3EFE6]" />
                <div className="h-4 bg-[#F3EFE6] rounded w-3/4" />
                <div className="h-3 bg-[#F3EFE6] rounded w-1/2" />
                <div className="h-9 bg-[#F3EFE6] rounded-xl w-full" />
              </div>
            ))}
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="bg-white border border-[#E7E0D4] rounded-3xl p-10 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#F3EFE6] text-[#C87D20] flex items-center justify-center mx-auto mb-4">
              <BookOpen size={28} />
            </div>
            <h3 className="text-lg font-black text-[#1C1917] mb-2">
              لم نجد كتباً مطابقة لبحثك
            </h3>
            <p className="text-sm text-[#78716C] mb-5">
              جرّب البحث بكلمة مختلفة أو أعد ضبط التصنيف لعرض جميع الكتب المتوفرة.
            </p>
            {onResetFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="bg-[#0F5E42] text-white px-6 py-2.5 rounded-xl text-xs font-black hover:bg-[#0A4631] transition-colors cursor-pointer"
              >
                عرض جميع الكتب
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {filteredBooks.map((book, idx) => {
              const bookId = book.content_id || book.id || idx;
              const price = Number(book.price || 15);
              return (
                <div
                  key={bookId}
                  className="group bg-white border border-[#E7E0D4] rounded-2xl sm:rounded-3xl p-3 sm:p-4 flex flex-col hover:border-[#0F5E42]/45 hover:shadow-[0_18px_38px_-15px_rgba(28,25,23,0.14)] transition-all duration-300 relative"
                >
                  {/* غلاف الكتاب */}
                  <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden mb-3 bg-[#F3EFE6]">
                    <Link to={`/BookCardDeatils/${bookId}`} className="block w-full h-full">
                      <img
                        src={book.img_path || FALLBACK_BOOK_COVER}
                        alt={book.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_BOOK_COVER;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    {book.tag && (
                      <span className="absolute top-2.5 right-2.5 z-10 bg-[#1C1917]/90 text-[#FDE68A] text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-lg shadow">
                        {book.tag}
                      </span>
                    )}

                    {/* أزرار سريعة على الشاشات الكبيرة */}
                    <div className="hidden md:flex absolute inset-0 items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#171513]/45 backdrop-blur-[2px]">
                      <Link
                        to={`/BookCardDeatils/${bookId}`}
                        className="p-2.5 bg-white text-[#1C1917] rounded-full hover:bg-[#C87D20] hover:text-white transition-colors shadow-lg"
                        title="عرض التفاصيل"
                      >
                        <Eye size={17} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(book)}
                        className="p-2.5 bg-[#0F5E42] text-white rounded-full hover:bg-[#0A4631] transition-colors shadow-lg cursor-pointer"
                        title="أضف للسلة"
                      >
                        <ShoppingBag size={17} />
                      </button>
                    </div>
                  </div>

                  {/* معلومات الكتاب */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] sm:text-xs font-bold text-[#0F5E42] truncate">
                        {book.category || 'كتاب رقمي'}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <Star size={12} className="text-[#C87D20]" fill="currentColor" />
                        <span className="text-[#1C1917] text-[11px] sm:text-xs font-black">
                          {book.rate || '4.9'}
                        </span>
                      </div>
                    </div>

                    <Link to={`/BookCardDeatils/${bookId}`}>
                      <h3 className="text-[#1C1917] font-black text-sm sm:text-base mb-0.5 line-clamp-1 group-hover:text-[#0F5E42] transition-colors">
                        {book.title}
                      </h3>
                    </Link>

                    <p className="text-[#78716C] text-[11px] sm:text-xs font-medium line-clamp-1 mb-3">
                      {book.nameWriter || 'مؤلف المنصة'}
                    </p>

                    {/* السعر وزر الإضافة للسلة */}
                    <div className="mt-auto pt-3 border-t border-[#F3EFE6] flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[#0F5E42] font-black text-base sm:text-lg leading-none">
                          ${price}
                        </span>
                        {book.oldPrice && (
                          <span className="text-[#A8A29E] line-through text-[11px]">
                            ${book.oldPrice}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(book)}
                        className="inline-flex items-center justify-center gap-1.5 bg-[#0F5E42] hover:bg-[#0A4631] text-white px-3 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition-all active:scale-95 shadow-sm cursor-pointer"
                      >
                        <ShoppingBag size={14} />
                        <span className="hidden sm:inline">أضف للسلة</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default BooksGrid;
