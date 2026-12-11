import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Search, Sparkles, Star, ArrowLeft, Flame, BookmarkCheck, TrendingUp } from 'lucide-react';

const BookHero = ({ searchQuery = '', setSearchQuery = () => {} }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('books-catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      dir="rtl"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#171513] via-[#1C1917] to-[#102A22] text-white pt-24 sm:pt-28 pb-14 sm:pb-20"
    >
      {/* خلفية مكتبة دافئة مع تدرج متوازن */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1920&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-25"
          alt="مكتبة منصة اليعري"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#171513]/80 via-[#171513]/65 to-[#102A22]/95" />
        <div className="absolute top-[15%] right-[15%] w-72 h-72 bg-[#C87D20]/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] left-[10%] w-80 h-80 bg-[#0F5E42]/30 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* شارة ترحيبية */}
          <Motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full mb-5"
          >
            <Sparkles size={15} className="text-[#FDE68A]" />
            <span className="text-stone-100 text-xs sm:text-sm font-bold">
              متجر الكتب الرقمية والمؤلفات الحصرية
            </span>
          </Motion.div>

          {/* العنوان */}
          <Motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2] mb-4"
          >
            اختر كتابك القادم، وابدأ{' '}
            <span className="text-[#FDE68A]">رحلة بين الصفحات</span>
          </Motion.h1>

          <p className="text-stone-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            آلاف الكتب المختارة بعناية في الأدب، الإدارة، التقنية، والتاريخ — أضف ما يعجبك إلى السلة واحصل على نسختك فورياً.
          </p>

          {/* شريط البحث */}
          <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-6">
            <div className="flex items-center gap-2 bg-white rounded-2xl p-1.5 sm:p-2 shadow-2xl border-2 border-transparent focus-within:border-[#C87D20] transition-all">
              <div className="pr-2.5 text-[#0F5E42]">
                <Search size={20} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم الكتاب، اسم المؤلف، أو الموضوع..."
                className="w-full bg-transparent border-none outline-none text-[#1C1917] text-sm sm:text-base placeholder:text-[#A8A29E] py-2 font-semibold"
              />
              <button
                type="submit"
                className="bg-[#0F5E42] hover:bg-[#0A4631] text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span>ابحث</span>
                <ArrowLeft size={16} className="hidden sm:block" />
              </button>
            </div>
          </form>

          {/* وسوم البحث السريع */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1 text-[#FDE68A] font-bold ml-1">
              <Flame size={14} /> الأكثر طلباً:
            </span>
            {['تطوير الذات', 'ريادة الأعمال', 'الأدب العالمي', 'علم النفس'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchQuery(tag)}
                className="bg-white/10 hover:bg-[#C87D20] hover:text-white text-stone-200 border border-white/15 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* بطاقات ثقة سريعة */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto mt-10 pt-6 border-t border-white/15">
            <div className="flex flex-col items-center">
              <BookmarkCheck size={18} className="text-[#FDE68A] mb-1" />
              <span className="text-base sm:text-xl font-black">+12K</span>
              <span className="text-[11px] text-stone-300">كتاب رقمي</span>
            </div>
            <div className="flex flex-col items-center border-x border-white/15">
              <TrendingUp size={18} className="text-[#6EE7B7] mb-1" />
              <span className="text-base sm:text-xl font-black">+45K</span>
              <span className="text-[11px] text-stone-300">قارئ نشط</span>
            </div>
            <div className="flex flex-col items-center">
              <Star size={18} className="text-[#FDE68A] mb-1" fill="currentColor" />
              <span className="text-base sm:text-xl font-black">4.9</span>
              <span className="text-[11px] text-stone-300">تقييم المتجر</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookHero;
