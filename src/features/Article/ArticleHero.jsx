import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Search, Sparkles, ArrowLeft, Feather } from 'lucide-react';

const ArticleHero = ({ searchQuery = '', setSearchQuery = () => {} }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('articles-feed');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      dir="rtl"
      className="relative w-full overflow-hidden bg-[#F3EFE6] text-[#1C1917] pt-24 sm:pt-28 pb-14 sm:pb-20 border-b border-[#E7E0D4]"
    >
      {/* خلفية دافئة ناعمة */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-80 h-80 bg-[#C87D20]/15 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#0F5E42]/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <Motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-white border border-[#E7E0D4] px-4 py-1.5 rounded-full mb-5 shadow-sm"
        >
          <Sparkles size={15} className="text-[#C87D20]" />
          <span className="text-[#57534E] text-xs sm:text-sm font-bold">
            مجلة منصة اليعري • مقالات ودراسات عربية
          </span>
        </Motion.div>

        <Motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1C1917] leading-[1.2] mb-4"
        >
          عالم من <span className="text-[#0F5E42]">الأفكار العميقة</span>
          <br className="hidden sm:inline" /> بانتظار قراءتك
        </Motion.h1>

        <p className="text-[#57534E] text-sm sm:text-base lg:text-lg max-w-2xl mb-8 font-medium leading-relaxed">
          مقالات تحليلية، رؤى فكرية، وتجارب إبداعية يكتبها نخبة الباحثين والكتّاب لتثري معرفتك اليومية.
        </p>

        {/* حقل البحث */}
        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
          <div className="flex items-center gap-2 bg-white border-2 border-[#E7E0D4] focus-within:border-[#0F5E42] rounded-2xl p-1.5 sm:p-2 shadow-[0_14px_35px_-15px_rgba(28,25,23,0.14)] transition-all">
            <div className="pr-2.5 text-[#0F5E42]">
              <Search size={20} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن عنوان مقال، فكرة، أو اسم كاتب..."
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

          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#78716C] ml-1">
              <Feather size={13} className="text-[#C87D20]" /> مواضيع رائجة:
            </span>
            {['فلسفة', 'تكنولوجيا', 'أدب', 'تاريخ'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchQuery(tag)}
                className="text-xs font-bold text-[#57534E] hover:text-white hover:bg-[#0F5E42] border border-[#E7E0D4] rounded-full px-3.5 py-1 bg-white transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
};

export default ArticleHero;
