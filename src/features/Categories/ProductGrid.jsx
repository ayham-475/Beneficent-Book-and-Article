import React from 'react';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../App/Public/Contexts/cartState';
import { FALLBACK_BOOK_COVER } from '../../App/Public/data/fallbackCatalog';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const bookId = book.content_id || book.id || encodeURIComponent(book.title);

  return (
    <div className="group bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-[#E7E0D4] hover:border-[#0F5E42]/45 hover:shadow-[0_18px_38px_-15px_rgba(28,25,23,0.14)] transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden mb-3 bg-[#F3EFE6]">
        <Link to={`/BookCardDeatils/${bookId}`} className="block w-full h-full">
          <img
            src={book.cover || book.img_path || FALLBACK_BOOK_COVER}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_BOOK_COVER;
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            alt={book.title}
          />
        </Link>

        {(book.badge || book.tag) && (
          <span className="absolute top-2.5 right-2.5 bg-[#1C1917]/90 text-[#FDE68A] text-[10px] font-black px-2.5 py-1 rounded-lg">
            {book.badge || book.tag}
          </span>
        )}

        <div className="hidden md:flex absolute inset-0 bg-[#171513]/40 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center gap-2">
          <Link
            to={`/BookCardDeatils/${bookId}`}
            className="bg-white text-[#1C1917] hover:bg-[#C87D20] hover:text-white p-2.5 rounded-full shadow-lg transition-colors"
            title="معاينة"
          >
            <Eye size={16} />
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] sm:text-xs font-bold text-[#0F5E42]">
            {book.category || 'المال والأعمال'}
          </span>
          <div className="flex items-center gap-0.5 text-[#C87D20] text-xs font-black">
            <Star size={12} fill="currentColor" />
            <span className="text-[#1C1917]">{book.rate || '4.9'}</span>
          </div>
        </div>

        <Link to={`/BookCardDeatils/${bookId}`}>
          <h3 className="text-sm sm:text-base font-black text-[#1C1917] group-hover:text-[#0F5E42] transition-colors line-clamp-1">
            {book.title}
          </h3>
        </Link>
        <p className="text-[#78716C] text-[11px] sm:text-xs font-medium line-clamp-1 mb-3">
          {book.author || book.nameWriter}
        </p>

        <div className="mt-auto pt-3 border-t border-[#F3EFE6] flex items-center justify-between gap-2">
          <div>
            <span className="text-base sm:text-lg font-black text-[#0F5E42]">${book.price}</span>
            {book.oldPrice && (
              <span className="text-[11px] text-[#A8A29E] line-through mr-1.5">${book.oldPrice}</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(book)}
            aria-label={`أضف ${book.title} إلى السلة`}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0F5E42] hover:bg-[#0A4631] text-white rounded-xl text-[11px] sm:text-xs font-extrabold transition-all active:scale-95 cursor-pointer"
          >
            <ShoppingBag size={14} />
            <span className="hidden sm:inline">أضف للسلة</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
