import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CategorySliderResponsive = ({ selectedCategory = 'الكل', onSelectCategory }) => {
  const cats = [
    { n: 'الكل', i: '📚', accent: 'bg-[#0F5E42]/10 text-[#0F5E42]' },
    { n: 'ريادة الأعمال', i: '💼', accent: 'bg-amber-500/10 text-amber-800' },
    { n: 'الأدب العالمي', i: '🖋️', accent: 'bg-emerald-500/10 text-emerald-800' },
    { n: 'تطوير الذات', i: '🌱', accent: 'bg-teal-500/10 text-teal-800' },
    { n: 'البرمجة والذكاء', i: '💻', accent: 'bg-stone-500/10 text-stone-800' },
    { n: 'علم النفس', i: '🧠', accent: 'bg-orange-500/10 text-orange-800' },
    { n: 'التاريخ', i: '📜', accent: 'bg-yellow-500/10 text-yellow-800' },
  ];

  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl sm:text-3xl font-black text-[#1C1917]">
              تصفح <span className="text-[#0F5E42]">حسب التصنيف</span>
            </h3>
            <p className="text-[#78716C] text-xs sm:text-sm mt-1 font-medium">
              اختر المجال المفضل لديك أو استعرض جميع التصنيفات
            </p>
          </div>

          <Link
            to="/Categories"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#0F5E42] hover:text-[#0A4631] shrink-0"
          >
            <span>صفحة التصنيفات</span>
            <ArrowLeft size={15} />
          </Link>
        </div>

        {/* شريط التصنيفات المتجاوب */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {cats.map((cat) => {
            const active = selectedCategory === cat.n;
            return (
              <Motion.button
                key={cat.n}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectCategory && onSelectCategory(cat.n)}
                className={`flex-none flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl border text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0F5E42] text-white border-[#0F5E42] shadow-md shadow-[#0F5E42]/20'
                    : 'bg-white text-[#1C1917] border-[#E7E0D4] hover:border-[#0F5E42]/40 hover:bg-[#F3EFE6]/60'
                }`}
              >
                <span className="text-lg">{cat.i}</span>
                <span className="whitespace-nowrap">{cat.n}</span>
              </Motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySliderResponsive;
