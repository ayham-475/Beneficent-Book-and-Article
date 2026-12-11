import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Hero from './Hero';
import StatsBar from './StatsBar';
import CategorySliderResponsive from './Features';
import BooksGrid from './BooksGrid';
import EliteAuthors from '../Article/EliteAuthors';
import Header from '../../App/Public/Layout/Hedder';
import Footer from '../../App/Public/Layout/Fotter';

const HomeBook = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('الكل');
    if (searchParams.has('q')) setSearchParams({});
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#1C1917] overflow-x-hidden" dir="rtl">
      <Header />

      <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <StatsBar />
      <CategorySliderResponsive
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <BooksGrid
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onResetFilters={handleResetFilters}
      />

      <EliteAuthors contentType="BOOK" />

      {/* دعوة الكتّاب للنشر */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#0F2922] via-[#171513] to-[#231B12] rounded-3xl sm:rounded-[2.5rem] p-7 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-right">
              <span className="inline-block text-xs font-black text-[#FDE68A] bg-white/10 px-3 py-1 rounded-full mb-3">
                للمؤلفين ودور النشر
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-2">
                أدوات احترافية بين يديك
              </h2>
              <p className="text-stone-300 text-sm sm:text-base font-medium max-w-xl">
                انشر كتابك الرقمي بسهولة ووصل إلى آلاف القراء مع نظام أرباح شفاف ولوحة تحكم متكاملة.
              </p>
            </div>

            <Link to="/login" className="shrink-0 w-full md:w-auto">
              <button
                type="button"
                className="w-full md:w-auto px-8 py-4 bg-[#C87D20] hover:bg-[#D97706] text-white rounded-2xl font-black text-sm sm:text-base transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#C87D20]/30 cursor-pointer"
              >
                <span>ابدأ النشر الآن</span>
                <ArrowUpRight size={18} />
              </button>
            </Link>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#0F5E42]/25 rounded-full blur-[90px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomeBook;
