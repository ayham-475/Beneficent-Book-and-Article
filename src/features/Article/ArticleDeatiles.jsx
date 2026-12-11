import React, { useContext, useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, Bookmark, Quote, Clock, ArrowRight } from 'lucide-react';
import Navbar from '../../App/Public/Layout/Hedder';
import Footer from '../../App/Public/Layout/Fotter';
import CommentsSection from './CommentsSection';
import { ContentDataContext } from '../../pages/User/Content Adminstorition/ArticlesHome/ArticlesContext';
import { useToast } from '../../App/Public/Contexts/ToastContext';
import { api } from '../../services/apiClient';
import { FALLBACK_ARTICLES, FALLBACK_ARTICLE_COVER } from '../../App/Public/data/fallbackCatalog';

const CreativeArticleView = () => {
  const { ArticleId } = useParams();
  const { toast } = useToast();
  const ContentData = useContext(ContentDataContext);

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(128);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const getContent = async () => {
      try {
        setLoading(true);
        const data = await api.get('/rest/Content-articles/');
        if (Array.isArray(data)) {
          const onlyArticles = data.filter((item) => item.content_type === 'ARTICLE' || !item.content_type);
          setArticles(onlyArticles);
        }
      } catch {
        // fallback handled below
      } finally {
        setLoading(false);
      }
    };
    getContent();
  }, []);

  const allArticles =
    articles.length > 0
      ? articles
      : Array.isArray(ContentData) && ContentData.length > 0
      ? ContentData
      : FALLBACK_ARTICLES;

  const article =
    allArticles.find(
      (b) => String(b.content_id) === String(ArticleId) || String(b.id) === String(ArticleId)
    ) || FALLBACK_ARTICLES.find((a) => String(a.id) === String(ArticleId));

  const handleLike = () => {
    if (!liked) {
      setLiked(true);
      setLikesCount((prev) => prev + 1);
      toast.success('شكراً لتفاعلك! تم تسجيل إعجابك بالمقال.', 'إعجاب بالمقال');
    } else {
      setLiked(false);
      setLikesCount((prev) => prev - 1);
      toast.info('تم إلغاء الإعجاب بالمقال.');
    }
  };

  const handleSave = () => {
    if (!saved) {
      setSaved(true);
      toast.success('تمت إضافة المقال إلى قائمتك المحفوظة للقراءة لاحقاً.', 'تم الحفظ');
    } else {
      setSaved(false);
      toast.info('تمت إزالة المقال من قائمتك المحفوظة.');
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.info('تم نسخ رابط المقال إلى الحافظة للمشاركة!', 'رابط المقال');
    }
  };

  if (loading && !article) {
    return (
      <div className="bg-[#FAF8F5] text-[#1C1917] min-h-screen flex flex-col items-center justify-center gap-4" dir="rtl">
        <div className="w-10 h-10 border-4 border-[#0F5E42]/20 border-t-[#0F5E42] rounded-full animate-spin" />
        <p className="text-[#57534E] font-bold text-sm">جاري تحميل المقال...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="bg-[#FAF8F5] text-[#1C1917] min-h-screen flex flex-col items-center justify-center p-6 text-center" dir="rtl">
        <Navbar />
        <div className="max-w-md bg-white border border-[#E7E0D4] p-8 rounded-3xl shadow-lg">
          <h2 className="text-xl font-black mb-2">عفواً، لم يتم العثور على هذا المقال</h2>
          <p className="text-[#78716C] text-sm mb-6">قد يكون تم نقله أو حذفه بواسطة الكاتب.</p>
          <Link
            to="/articlenew"
            className="inline-block bg-[#0F5E42] hover:bg-[#0A4631] text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-colors"
          >
            العودة إلى المقالات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#1C1917]" dir="rtl">
      <Navbar />

      {/* غلاف المقال */}
      <header className="relative h-[52vh] sm:h-[60vh] w-full overflow-hidden mt-16 sm:mt-[72px]">
        <Motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          src={article.img_path || FALLBACK_ARTICLE_COVER}
          className="w-full h-full object-cover"
          alt={article.title}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_ARTICLE_COVER;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171513] via-[#171513]/55 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end pb-10 sm:pb-14">
          <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8">
            <Link
              to="/articlenew"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-200 hover:text-[#FDE68A] mb-4"
            >
              <ArrowRight size={14} />
              <span>جميع المقالات</span>
            </Link>

            <span className="block w-fit bg-[#C87D20] text-white px-3.5 py-1 rounded-full text-xs font-black mb-3">
              {article.category || 'مقالات معرفية مختارة'}
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-white/90">
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                <div className="w-7 h-7 rounded-full bg-[#0F5E42] flex items-center justify-center font-black text-white text-xs">
                  {article.author_id ? String(article.author_id)[0] : 'ك'}
                </div>
                <span className="font-bold text-xs sm:text-sm">{article.author_id || 'كاتب المنصة'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-200 text-xs sm:text-sm font-medium">
                <Clock size={15} className="text-[#FDE68A]" />
                <span>{article.readTime || '٥ دقائق للقراءة'}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* محتوى المقال */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 pb-16">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* أزرار التفاعل */}
          <aside className="lg:w-16 flex lg:flex-col gap-3 lg:sticky lg:top-24 h-fit order-2 lg:order-1 justify-center">
            <button
              type="button"
              onClick={handleLike}
              className="flex flex-col items-center gap-1 cursor-pointer"
              title="إعجاب بالمقال"
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm transition-all ${
                  liked
                    ? 'bg-rose-50 text-rose-600 border-rose-200'
                    : 'bg-white text-[#78716C] border-[#E7E0D4] hover:text-rose-600'
                }`}
              >
                <Heart size={20} className={liked ? 'fill-rose-600' : ''} />
              </div>
              <span className="text-[11px] font-bold text-[#78716C]">{likesCount}</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="flex flex-col items-center gap-1 cursor-pointer"
              title="حفظ المقال"
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm transition-all ${
                  saved
                    ? 'bg-[#0F5E42]/10 text-[#0F5E42] border-[#0F5E42]/30'
                    : 'bg-white text-[#78716C] border-[#E7E0D4] hover:text-[#0F5E42]'
                }`}
              >
                <Bookmark size={20} className={saved ? 'fill-[#0F5E42]' : ''} />
              </div>
              <span className="text-[11px] font-bold text-[#78716C]">{saved ? 'محفوظ' : 'حفظ'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="flex flex-col items-center gap-1 cursor-pointer"
              title="مشاركة المقال"
            >
              <div className="w-12 h-12 bg-white shadow-sm rounded-2xl flex items-center justify-center text-[#78716C] border border-[#E7E0D4] hover:text-[#C87D20] transition-all">
                <Share2 size={20} />
              </div>
              <span className="text-[11px] font-bold text-[#78716C]">مشاركة</span>
            </button>
          </aside>

          {/* جسم المقال */}
          <article className="flex-1 bg-white border border-[#E7E0D4] p-6 sm:p-10 md:p-12 rounded-3xl shadow-sm order-1 lg:order-2">
            <p className="text-base sm:text-xl font-bold text-[#44403C] mb-8 leading-relaxed border-r-4 border-[#0F5E42] pr-4 bg-[#FAF8F5] py-3 rounded-l-2xl">
              {article.description || 'هذا المقال يستعرض أفكاراً معمقة حول الموضوع بأسلوب تحليلي وتطبيقي يثري القارئ بالمعرفة العميقة.'}
            </p>

            {article.TextContent && (
              <div className="relative my-8 py-3">
                <Quote className="text-[#C87D20]/20 absolute -right-2 -top-3 w-12 h-12" />
                <h3 className="text-lg sm:text-2xl font-black text-[#1C1917] pr-5 border-r-4 border-[#C87D20] leading-snug">
                  {article.TextContent}
                </h3>
              </div>
            )}

            <div className="space-y-5 text-[#292524] text-base sm:text-lg leading-[1.95]">
              {article.content ? (
                <p className="whitespace-pre-line">{article.content}</p>
              ) : (
                <>
                  <p>
                    المعرفة هي الركيزة الأساسية التي تبنى عليها الحضارات وتزدهر بها العقول. في عالمنا المعاصر، تتسارع وتيرة تدفق المعلومات مما يجعل القراءة الانتقائية العميقة مهارة استثنائية تميز الباحث الحقيقي عن المتصفح العابر.
                  </p>
                  <p>
                    إن الأثر الحقيقي للقراءة لا يكمن في عدد الصفحات التي نطويها، بل في مقدار الأسئلة التي نثيرها والرؤى الجديدة التي تتشكل داخل وعينا. كل فكرة نكتسبها تفتح نافذة جديدة لفهم ذواتنا ومحيطنا.
                  </p>
                </>
              )}
            </div>

            <div className="mt-12 pt-8 border-t border-[#E7E0D4]">
              <CommentsSection articleId={ArticleId} />
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CreativeArticleView;
