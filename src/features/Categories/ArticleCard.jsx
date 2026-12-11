import React from 'react';
import { ArrowLeft, TrendingUp, Zap, ArrowUpRight, ArrowRight, MousePointer2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hedder from '../../App/Public/Layout/Hedder';
import Footer from '../../App/Public/Layout/Fotter';
import { FALLBACK_ARTICLE_COVER } from '../../App/Public/data/fallbackCatalog';

const ArticleCard = ({ article }) => (
  <Link
    to={`/ArticleDetail/${article.id}`}
    className="group bg-white border border-[#E7E0D4] rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col hover:border-[#0F5E42]/45 hover:shadow-lg transition-all"
  >
    <div className="relative aspect-[16/10] overflow-hidden bg-[#F3EFE6]">
      <img
        src={article.image || FALLBACK_ARTICLE_COVER}
        alt={article.title}
        onError={(e) => {
          e.currentTarget.src = FALLBACK_ARTICLE_COVER;
        }}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute top-3 right-3 bg-white/95 text-[#0F5E42] text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-full shadow-sm">
        {article.tag}
      </span>
    </div>

    <div className="p-4 flex-1 flex flex-col">
      <h3 className="text-sm sm:text-base font-black leading-snug text-[#1C1917] group-hover:text-[#0F5E42] transition-colors line-clamp-2 mb-3">
        {article.title}
      </h3>
      <div className="mt-auto pt-2.5 border-t border-[#F3EFE6] flex items-center justify-between text-[11px] text-[#78716C] font-bold">
        <span>{article.author}</span>
        <span>{article.readTime}</span>
      </div>
    </div>
  </Link>
);

const ArticleCategoryView = () => {
  const articles = [
    { id: 'art-1', title: 'استراتيجيات التفاوض في الصفقات الكبرى', tag: 'ريادة أعمال', readTime: '5 دقائق', author: 'خالد منصور', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=500' },
    { id: 'art-2', title: 'مستقبل التكنولوجيا المالية في الشرق الأوسط', tag: 'اقتصاد', readTime: '7 دقائق', author: 'نورة القحطاني', image: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?w=500' },
    { id: 'art-3', title: 'كيف تبني علامة تجارية شخصية قوية؟', tag: 'تسويق', readTime: '4 دقائق', author: 'سمير عادل', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500' },
    { id: 'art-4', title: 'سيكولوجية المستهلك في عصر الذكاء الاصطناعي', tag: 'علم نفس', readTime: '6 دقائق', author: 'د. هالة يوسف', image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=500' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] overflow-x-hidden" dir="rtl">
      <Hedder />

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 pb-14 sm:pb-20 bg-[#F3EFE6] border-b border-[#E7E0D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#0F5E42] text-white px-3.5 py-1.5 rounded-full text-xs font-black">
                <TrendingUp size={14} className="text-[#FDE68A]" />
                <span>الأكثر تأثيراً اليوم</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.18] text-[#1C1917]">
                مقالات تُعيد تعريف <br />
                <span className="text-[#0F5E42]">مشهد الأعمال الحديث.</span>
              </h1>

              <p className="max-w-lg text-[#57534E] text-sm sm:text-base lg:text-lg font-medium leading-relaxed border-r-4 border-[#C87D20] pr-4">
                انضم إلى أكثر من 50,000 قارئ يحصلون على تحليلات يومية معمقة حول الابتكار، القيادة، والتوجهات المستقبلية.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/articlenew"
                  className="bg-[#0F5E42] hover:bg-[#0A4631] text-white px-7 py-3.5 rounded-2xl font-black text-sm flex items-center gap-2 transition-all shadow-md"
                >
                  <span>ابدأ القراءة الآن</span>
                  <ArrowRight size={17} />
                </Link>
                <div className="flex -space-x-2 rtl:space-x-reverse items-center">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-stone-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="قارئ" />
                    </div>
                  ))}
                  <span className="pr-3 text-xs font-bold text-[#78716C]">+10k قارئ نشط</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="bg-white p-7 rounded-3xl border border-[#E7E0D4] shadow-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#0F5E42]/10 text-[#0F5E42] rounded-2xl flex items-center justify-center">
                    <Zap size={22} />
                  </div>
                  <div>
                    <p className="text-xs text-[#C87D20] font-black">مقال الساعة</p>
                    <h4 className="text-lg font-black text-[#1C1917]">الاقتصاد المعرفي 2026</h4>
                  </div>
                </div>
                <p className="text-[#57534E] text-sm leading-relaxed mb-5">
                  "التحول نحو المحتوى الرقمي المتخصص ليس مجرد خيار، بل هو المحرك القادم لأضخم المشاريع الثقافية."
                </p>
                <div className="flex justify-between items-center pt-3 border-t border-[#F3EFE6]">
                  <span className="text-xs font-bold text-[#78716C]">12 دقيقة قراءة</span>
                  <Link to="/ArticleDetail/art-1" className="text-[#0F5E42] hover:text-[#C87D20] transition-colors">
                    <ArrowUpRight size={22} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917]">أحدث ما تم نشره</h2>
            <p className="text-[#0F5E42] text-xs font-black mt-1">مقالات مختارة بعناية</p>
          </div>
          <Link
            to="/articlenew"
            className="text-[#0F5E42] hover:text-[#0A4631] transition-colors text-xs sm:text-sm font-black flex items-center gap-1.5"
          >
            <span>عرض الكل</span>
            <ArrowLeft size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#0F2922] via-[#14532D] to-[#171513] text-white p-8 sm:p-14 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-right">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-4xl font-black mb-3">
                لا تكتفِ بالخبر، <br /> افهم ما وراءه.
              </h2>
              <p className="text-stone-300 text-sm sm:text-base font-medium">
                انضم إلى قرّاء منصة اليعري واستكشف مئات المقالات والكتب المتخصصة يومياً.
              </p>
            </div>
            <Link
              to="/login"
              className="bg-[#C87D20] hover:bg-[#D97706] text-white px-9 py-4 rounded-2xl font-black text-sm sm:text-base transition-all shadow-lg flex items-center gap-3 shrink-0"
            >
              <span>سجل مجاناً</span>
              <MousePointer2 size={18} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ArticleCategoryView;
