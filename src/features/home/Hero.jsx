import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  Sparkles,
  ArrowLeft,
  Search,
  PenTool,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  Star,
} from 'lucide-react';

const MainHomeHero = () => {
  const [searchType, setSearchType] = useState('all'); // 'all' | 'books' | 'articles'
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    const target = searchType === 'articles' ? '/articlenew' : '/homeBook';
    navigate(q ? `${target}?q=${encodeURIComponent(q)}` : target);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      dir="rtl"
      className="relative w-full overflow-hidden bg-[#FAF8F5] text-[#1C1917] pt-24 sm:pt-28 pb-14 sm:pb-20 border-b border-[#E7E0D4]"
    >
      {/* خلفية دافئة ناعمة بنمط ورقي هندسي */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-[#0F5E42]/8 blur-[120px] rounded-full -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[380px] h-[380px] bg-[#C87D20]/10 blur-[120px] rounded-full translate-y-1/3 -translate-x-1/4" />
        <div className="absolute inset-0 bg-[radial-gradient(#D6CFC2_1px,transparent_1px)] [background-size:28px_28px] opacity-35" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* العمود الرئيسي: النص والبحث */}
          <Motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-right flex flex-col items-center lg:items-start"
          >
            {/* الشارة العلوية */}
            <Motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-white border border-[#E7E0D4] px-3.5 py-1.5 rounded-full mb-5 shadow-sm"
            >
              <Sparkles size={15} className="text-[#C87D20]" />
              <span className="text-[#57534E] text-xs sm:text-sm font-bold">
                منصة النشر الرقمي ومتجر المعرفة العربي الأول
              </span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F5E42] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F5E42]" />
              </span>
            </Motion.div>

            {/* العنوان الرئيسي */}
            <Motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2] mb-5 text-[#1C1917]"
            >
              اصنع أثرك الفكري.. واكتشف{' '}
              <span className="text-[#0F5E42] underline decoration-[#C87D20]/50 decoration-4 underline-offset-8">
                عمق المعرفة
              </span>{' '}
              في متجر واحد
            </Motion.h1>

            {/* الوصف */}
            <Motion.p
              variants={itemVariants}
              className="text-[#57534E] text-sm sm:text-base lg:text-lg max-w-2xl mb-8 leading-relaxed font-medium"
            >
              الوجهة العربية المتكاملة التي تجمع بين{' '}
              <strong className="text-[#1C1917] font-extrabold">متجر الكتب الرقمية</strong> و
              <strong className="text-[#1C1917] font-extrabold">المقالات الفكرية الموثقة</strong>.
              تصفّح، أضف إلى سلتك، اقرأ فورياً، أو انشر مؤلفاتك ليصل صداها للقرّاء.
            </Motion.p>

            {/* محرك البحث التفاعلي */}
            <Motion.form
              onSubmit={handleSearch}
              variants={itemVariants}
              className="w-full max-w-2xl mb-7"
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-3">
                {[
                  { id: 'all', label: 'الكل', icon: Search },
                  { id: 'books', label: 'الكتب الرقمية', icon: BookOpen },
                  { id: 'articles', label: 'المقالات', icon: FileText },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSearchType(tab.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      searchType === tab.id
                        ? 'bg-[#0F5E42] text-white shadow-sm'
                        : 'bg-white text-[#57534E] border border-[#E7E0D4] hover:border-[#0F5E42]/40'
                    }`}
                  >
                    <tab.icon size={13} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 bg-white border-2 border-[#E7E0D4] focus-within:border-[#0F5E42] rounded-2xl p-1.5 sm:p-2 shadow-[0_14px_35px_-15px_rgba(28,25,23,0.16)] transition-all">
                <div className="pr-2.5 text-[#0F5E42] flex-shrink-0">
                  <Search size={20} />
                </div>

                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    searchType === 'books'
                      ? 'ابحث عن اسم كتاب، مؤلف، أو تصنيف...'
                      : searchType === 'articles'
                      ? 'ابحث عن عنوان مقال، فكرة، أو كاتب...'
                      : 'ابحث في الكتب والمقالات وأسماء الكتّاب...'
                  }
                  className="w-full bg-transparent border-none outline-none text-[#1C1917] text-sm sm:text-base placeholder:text-[#A8A29E] py-2 font-semibold"
                />

                <button
                  type="submit"
                  className="bg-[#0F5E42] hover:bg-[#0A4631] text-white px-4 sm:px-7 py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center gap-2 shadow-md shadow-[#0F5E42]/20 active:scale-95 shrink-0 cursor-pointer"
                >
                  <span>بحث</span>
                  <ArrowLeft size={16} className="hidden sm:block" />
                </button>
              </div>
            </Motion.form>

            {/* أزرار الدعوة للإجراء */}
            <Motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full sm:w-auto mb-10"
            >
              <Link
                to="/homeBook"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1C1917] hover:bg-[#0F5E42] text-white font-black text-sm sm:text-base px-7 py-3.5 rounded-2xl shadow-lg shadow-[#1C1917]/15 transition-all hover:-translate-y-0.5"
              >
                <BookOpen size={18} className="text-[#FDE68A]" />
                <span>تصفح متجر الكتب</span>
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F3EFE6] border border-[#E7E0D4] text-[#1C1917] font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-2xl transition-all shadow-sm"
              >
                <PenTool size={18} className="text-[#C87D20]" />
                <span>ابدأ النشر والتأليف</span>
              </Link>
            </Motion.div>

            {/* شريط الإحصائيات */}
            <Motion.div
              variants={itemVariants}
              className="pt-6 border-t border-[#E7E0D4] w-full grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center lg:text-right"
            >
              <div>
                <span className="text-xl sm:text-2xl font-black text-[#1C1917] block">+50,000</span>
                <span className="text-xs text-[#78716C] font-semibold">كتاب ومقال رقمي</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-[#0F5E42] block">+100,000</span>
                <span className="text-xs text-[#78716C] font-semibold">قارئ وكاتب نشط</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-[#1C1917] block">+5,000</span>
                <span className="text-xs text-[#78716C] font-semibold">ناشر ومؤلف موثق</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-[#C87D20] inline-flex items-center justify-center lg:justify-start gap-1">
                  4.9 <CheckCircle2 size={16} className="text-[#0F5E42]" />
                </span>
                <span className="text-xs text-[#78716C] font-semibold block">تقييم القرّاء</span>
              </div>
            </Motion.div>
          </Motion.div>

          {/* العمود الجانبي: عرض بصري احترافي للمكتبة */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden border border-[#E7E0D4] bg-white p-3 sm:p-4 shadow-[0_25px_60px_-20px_rgba(28,25,23,0.18)]">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-2xl overflow-hidden bg-[#171513]">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop"
                  alt="مكتبة منصة اليعري"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/85 via-transparent to-transparent" />

                <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <span className="inline-flex items-center gap-1 bg-[#C87D20] text-white text-[11px] font-black px-2.5 py-1 rounded-lg mb-2">
                      <TrendingUp size={12} /> الأكثر مبيعاً هذا الأسبوع
                    </span>
                    <h3 className="text-base sm:text-lg font-black leading-snug">
                      مكتبة شاملة للكتب والمقالات المختارة
                    </h3>
                  </div>
                  <div className="hidden sm:flex items-center gap-1 bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-xs font-bold shrink-0">
                    <Star size={14} className="text-[#FDE68A]" fill="currentColor" />
                    <span>4.9</span>
                  </div>
                </div>
              </div>

              {/* بطاقتا مميزات سريعتان أسفل الصورة */}
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Link
                  to="/homeBook"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3EFE6] border border-[#E7E0D4] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0F5E42]/10 text-[#0F5E42] flex items-center justify-center shrink-0">
                    <BookOpen size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#1C1917] group-hover:text-[#0F5E42] truncate">
                      متجر الكتب
                    </p>
                    <p className="text-[11px] text-[#78716C] truncate">تحميل فوري PDF</p>
                  </div>
                </Link>

                <Link
                  to="/articlenew"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3EFE6] border border-[#E7E0D4] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C87D20]/15 text-[#B45309] flex items-center justify-center shrink-0">
                    <ShieldCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#1C1917] group-hover:text-[#B45309] truncate">
                      مقالات النخبة
                    </p>
                    <p className="text-[11px] text-[#78716C] truncate">تحليلات ورؤى عميقة</p>
                  </div>
                </Link>
              </div>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default MainHomeHero;
