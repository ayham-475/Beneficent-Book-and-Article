import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  Zap,
  BookOpen,
  PenTool,
  Globe,
  BrainCircuit,
  Rocket,
  Palette,
  Landmark,
  ArrowLeft,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { n: 'الكل', i: <BookOpen size={18} /> },
  { n: 'فلسفة العقل', i: <BrainCircuit size={18} /> },
  { n: 'تكنولوجيا المستقبل', i: <Rocket size={18} /> },
  { n: 'أدب وفنون', i: <Palette size={18} /> },
  { n: 'أسرار التاريخ', i: <Landmark size={18} /> },
  { n: 'ما وراء الطبيعة', i: <Zap size={18} /> },
  { n: 'أدب المهجر', i: <PenTool size={18} /> },
  { n: 'الجيوسياسة', i: <Globe size={18} /> },
];

const ArticleCategoriesElite = ({ selectedCategory = 'الكل', onSelectCategory }) => {
  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl sm:text-3xl font-black text-[#1C1917]">
              استكشف <span className="text-[#0F5E42]">مسارات القراءة</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#78716C] font-medium mt-1">
              اختر مجالاً لتصفية المقالات أو استعرض مجلة الأعمال
            </p>
          </div>

          <Link
            to="/CategoriesArticle"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#0F5E42] hover:text-[#0A4631] self-start sm:self-auto"
          >
            <span>تصنيفات المقالات المختارة</span>
            <ArrowLeft size={15} />
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.n;
            return (
              <Motion.button
                key={cat.n}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectCategory && onSelectCategory(cat.n)}
                className={`flex-none inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl border text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0F5E42] text-white border-[#0F5E42] shadow-md shadow-[#0F5E42]/20'
                    : 'bg-white text-[#1C1917] border-[#E7E0D4] hover:border-[#0F5E42]/40 hover:bg-[#F3EFE6]/60'
                }`}
              >
                <span className={active ? 'text-[#FDE68A]' : 'text-[#0F5E42]'}>{cat.i}</span>
                <span className="whitespace-nowrap">{cat.n}</span>
              </Motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ArticleCategoriesElite;
