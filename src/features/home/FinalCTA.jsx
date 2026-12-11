import React from 'react';
import { motion as Motion } from 'framer-motion';
import { UserPlus, BookOpen, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const FinalCTA = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-6xl mx-auto relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#0F2922] via-[#171513] to-[#231B12] text-white p-8 sm:p-14 lg:p-16 shadow-2xl">
        {/* زخرفة إضاءة دافئة */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#C87D20]/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#0F5E42]/30 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <Motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#FDE68A] text-xs font-extrabold mb-6"
          >
            <Star size={14} fill="currentColor" />
            <span>انضم إلى نخبة القراء والمبدعين</span>
          </Motion.div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            مكتبتك الرقمية القادمة <br className="hidden sm:inline" />
            بانتظارك <span className="text-[#FDE68A]">اليوم</span>
          </h2>

          <p className="text-stone-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            ابدأ الآن بتصفح أحدث الكتب والمقالات المتميزة، أو افتح حسابك ككاتب وشارك مؤلفاتك مع آلاف القراء.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#C87D20] hover:bg-[#D97706] text-white px-8 py-4 rounded-2xl font-black text-sm sm:text-base transition-all shadow-lg shadow-[#C87D20]/30"
            >
              <UserPlus size={18} />
              <span>سجّل الآن مجاناً</span>
            </Link>

            <Link
              to="/homeBook"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white px-8 py-4 rounded-2xl font-bold text-sm sm:text-base transition-all"
            >
              <BookOpen size={18} className="text-[#FDE68A]" />
              <span>تصفح المتجر</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
