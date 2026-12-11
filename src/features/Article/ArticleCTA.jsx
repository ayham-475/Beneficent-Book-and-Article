import React from 'react';
import { Feather, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArticleCTA = () => {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-6xl mx-auto relative bg-gradient-to-br from-[#0F2922] via-[#171513] to-[#231B12] rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-14 overflow-hidden text-center text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#C87D20]/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#0F5E42]/30 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
          <div className="w-14 h-14 bg-white/10 border border-white/15 rounded-2xl flex items-center justify-center mb-5 text-[#FDE68A]">
            <Feather size={26} />
          </div>

          <h2 className="text-2xl sm:text-4xl font-black mb-3 leading-tight">
            هل لديك <span className="text-[#FDE68A]">فكرة تستحق النشر؟</span>
          </h2>
          <p className="text-stone-300 text-sm sm:text-base mb-8 leading-relaxed">
            شارك مقالاتك ودراساتك مع آلاف القرّاء العرب في بيئة تحريرية أنيقة ومجتمع يقدّر الكلمة.
          </p>

          <Link
            to="/login"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#C87D20] hover:bg-[#D97706] text-white rounded-2xl font-black text-sm sm:text-base shadow-lg shadow-[#C87D20]/30 transition-all"
          >
            <span>ابدأ بكتابة مقال</span>
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ArticleCTA;
