import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';

export const PremiumHero = ({ category }) => (
  <section
    className="relative w-full pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0F2922] via-[#171513] to-[#1C1917] text-white overflow-hidden"
    dir="rtl"
  >
    <div className="absolute inset-0 z-0">
      <img
        src={category.bgImage}
        className="w-full h-full object-cover opacity-20"
        alt={category.name}
      />
      <div className="absolute inset-0 bg-gradient-to-l from-[#171513]/95 via-[#171513]/80 to-transparent" />
    </div>

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="max-w-2xl space-y-5">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full">
          <Sparkles size={14} className="text-[#FDE68A]" />
          <span className="text-[#FDE68A] text-xs font-black">إصدارات مختارة • تصنيفات النخبة</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.2]">
          استثمر في <br />
          <span className="text-[#FDE68A]">أثمن أصولك: عقلك.</span>
        </h1>

        <p className="text-stone-300 text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
          انضم لـ {category.subscribers} قارئ اختاروا التميز في مجال{' '}
          <strong className="text-white">{category.name}</strong>. كتب منتقاة بعناية تختصر لك سنوات من الخبرة والمعرفة.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/homeBook"
            className="inline-flex items-center gap-2 bg-[#C87D20] hover:bg-[#D97706] text-white px-6 py-3.5 rounded-2xl font-black text-sm transition-all shadow-lg"
          >
            <span>تصفح جميع الكتب</span>
            <ArrowLeft size={16} />
          </Link>
          <Link
            to="/articlenew"
            className="bg-white/10 border border-white/15 text-white px-6 py-3.5 rounded-2xl font-bold text-sm hover:bg-white/20 transition-all"
          >
            استكشف المقالات
          </Link>
        </div>
      </div>
    </div>
  </section>
);
