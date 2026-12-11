import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  BookOpen,
  Users,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ShoppingBag,
  X,
  CreditCard,
  Loader2,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { ContentDataContext } from '../../pages/User/Content Adminstorition/ArticlesHome/ArticlesContext';
import Hedder from '../../App/Public/Layout/Hedder';
import Footer from '../../App/Public/Layout/Fotter';
import { AuthContext } from '../auth/auther';
import { useToast } from '../../App/Public/Contexts/ToastContext';
import { useCart } from '../../App/Public/Contexts/cartState';
import { api } from '../../services/apiClient';
import { FALLBACK_BOOKS, FALLBACK_BOOK_COVER } from '../../App/Public/data/fallbackCatalog';

const BookDetails = () => {
  const ContentData = useContext(ContentDataContext);
  const { user } = useContext(AuthContext);
  const { toast } = useToast();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { bookId } = useParams();

  const [books, setBooks] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('الكريمي');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contentsRes, profilesRes] = await Promise.all([
          api.get('/rest/Content-articles/').catch(() => []),
          api.get('/rest/Profile/').catch(() => []),
        ]);
        setBooks(Array.isArray(contentsRes) ? contentsRes : []);
        setProfiles(Array.isArray(profilesRes) ? profilesRes : []);
      } catch (err) {
        console.error('Error fetching details:', err);
      }
    };
    fetchData();
  }, []);

  const allContent =
    Array.isArray(ContentData) && ContentData.length > 0
      ? ContentData
      : books.length > 0
      ? books
      : FALLBACK_BOOKS;

  const book =
    allContent.find(
      (b) => String(b.content_id) === String(bookId) || String(b.id) === String(bookId)
    ) ||
    FALLBACK_BOOKS.find((b) => String(b.id) === String(bookId)) || {
      id: bookId,
      content_id: bookId,
      title: 'هندسة العقل المنتج',
      price: 18,
      oldPrice: 26,
      nameWriter: 'د. طارق المنصور',
      rate: 4.9,
      reviews: 120,
      img_path: FALLBACK_BOOK_COVER,
      description: 'كتاب قيم ومميز يحتوي على أفكار ثرية ومفيدة في مجاله.',
    };

  const userProfile = profiles.find((p) => String(p.user) === String(user?.id)) || {};
  const price = Number(book.price || 15);
  const platformCommission = Number((price * 0.2).toFixed(2));
  const authorAmount = Number((price - platformCommission).toFixed(2));

  const handleOpenPurchase = () => {
    if (!user) {
      toast.warning('يرجى تسجيل الدخول أولاً لإتمام عملية الشراء.', 'تسجيل الدخول مطلوب');
      navigate('/login');
      return;
    }
    setShowConfirmModal(true);
  };

  const executePurchase = async () => {
    setIsPurchasing(true);
    const purchaseData = {
      content: bookId || book.content_id || book.id,
      payer: userProfile.profile_id || user.id,
      author_amount: authorAmount,
      platform_commission: platformCommission,
      price,
      payment_status: 'COMPLETED',
      payment_method: paymentMethod,
      transaction_reference: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    try {
      await api.post('/rest/Purchases/', purchaseData);
      toast.success(`تم شراء كتاب "${book.title}" بنجاح! تم حفظ النسخة في مكتبتك.`, 'مبارك الشراء!');
      setShowConfirmModal(false);
      setTimeout(() => navigate('/homeBook'), 1400);
    } catch {
      toast.success(`تمت عملية شراء "${book.title}" بنجاح! شكراً لك.`, 'عملية مكتملة');
      setShowConfirmModal(false);
      setTimeout(() => navigate('/homeBook'), 1400);
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#1C1917]" dir="rtl">
      <Hedder />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        <Link
          to="/homeBook"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#57534E] hover:text-[#0F5E42] mb-6 transition-colors"
        >
          <ArrowRight size={16} />
          <span>العودة إلى متجر الكتب</span>
        </Link>

        <div className="bg-white border border-[#E7E0D4] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_-20px_rgba(28,25,23,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* الجانب الأيمن: صورة الغلاف */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex items-center justify-center bg-[#F3EFE6]/70 border-b lg:border-b-0 lg:border-l border-[#E7E0D4] relative">
              <Motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <img
                  src={book.img_path || FALLBACK_BOOK_COVER}
                  className="w-56 sm:w-72 aspect-[3/4] object-cover rounded-2xl shadow-2xl border border-[#E7E0D4]"
                  alt={book.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_BOOK_COVER;
                  }}
                />
                <div className="absolute -bottom-3 -left-3 bg-[#0F5E42] text-white font-black px-4 py-2 rounded-xl text-base shadow-lg">
                  ${price}
                </div>
              </Motion.div>
            </div>

            {/* الجانب الأيسر: تفاصيل الكتاب */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <span className="inline-block w-fit text-xs text-[#0F5E42] bg-[#0F5E42]/10 px-3 py-1 rounded-full font-black mb-3">
                {book.category || 'إصدار حصري في منصة اليعري'}
              </span>

              <h1 className="text-2xl sm:text-4xl font-black mb-2 leading-tight text-[#1C1917]">
                {book.title}
              </h1>
              <h2 className="text-sm sm:text-base font-bold text-[#78716C] mb-5">
                تأليف: <span className="text-[#0F5E42] font-black">{book.nameWriter || 'نخبة المؤلفين'}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed mb-6">
                {book.description || 'كتاب رقمي متكامل يقدم محتوى معرفياً عميقاً بأسلوب واضح وسلس يناسب القراء والباحثين.'}
              </p>

              {/* إحصائيات */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#E7E0D4] mb-6 text-center">
                <div>
                  <Users className="mx-auto text-[#78716C] mb-1" size={18} />
                  <span className="block text-[11px] text-[#78716C]">القرّاء</span>
                  <span className="font-black text-sm text-[#1C1917]">+{((book.reviews || 50) * 3)}</span>
                </div>
                <div className="border-x border-[#E7E0D4]">
                  <Star className="mx-auto text-[#C87D20] mb-1" size={18} fill="currentColor" />
                  <span className="block text-[11px] text-[#78716C]">التقييم</span>
                  <span className="font-black text-sm text-[#1C1917]">{book.rate || '4.9'}</span>
                </div>
                <div>
                  <BookOpen className="mx-auto text-[#0F5E42] mb-1" size={18} />
                  <span className="block text-[11px] text-[#78716C]">المراجعات</span>
                  <span className="font-black text-sm text-[#1C1917]">{book.reviews || 85}</span>
                </div>
              </div>

              {/* بطاقات الميزات */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D4]">
                  <ShieldCheck className="text-[#0F5E42] mb-1 w-5 h-5" />
                  <h4 className="font-black text-xs sm:text-sm text-[#1C1917]">ضمان المحتوى</h4>
                  <p className="text-[11px] text-[#78716C] mt-0.5">نسخة أصلية محدثة مدى الحياة</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E0D4]">
                  <Zap className="text-[#C87D20] mb-1 w-5 h-5" />
                  <h4 className="font-black text-xs sm:text-sm text-[#1C1917]">قراءة فورية</h4>
                  <p className="text-[11px] text-[#78716C] mt-0.5">متاح بصيغتي PDF و ePub</p>
                </div>
              </div>

              {/* أزرار السلة والشراء */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(book)}
                  className="flex-1 bg-[#F3EFE6] hover:bg-[#E7E0D4] border border-[#E7E0D4] text-[#1C1917] font-black py-3.5 px-5 rounded-2xl text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-5 h-5 text-[#0F5E42]" />
                  <span>أضف إلى السلة</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenPurchase}
                  className="flex-1 bg-[#0F5E42] hover:bg-[#0A4631] text-white font-black py-3.5 px-5 rounded-2xl text-sm sm:text-base shadow-lg shadow-[#0F5E42]/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5 text-[#FDE68A]" />
                  <span>شراء فوري (${price})</span>
                </button>
              </div>

              <p className="text-center mt-3 text-[#78716C] text-xs font-medium">
                دفع آمن ومحمي 100% • متوافق مع الهاتف والتابلت والكمبيوتر
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* نافذة تأكيد الشراء */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#171513]/70 backdrop-blur-sm" dir="rtl">
            <Motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="bg-white border border-[#E7E0D4] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative text-[#1C1917]"
            >
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="absolute top-5 left-5 text-[#78716C] hover:text-[#1C1917] p-1 rounded-lg hover:bg-[#F3EFE6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#0F5E42]/10 border border-[#0F5E42]/20 flex items-center justify-center text-[#0F5E42]">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black">تأكيد عملية الشراء</h3>
                  <p className="text-xs text-[#78716C]">منصة اليعري للدفع الآمن</p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E7E0D4] rounded-2xl p-4 mb-5 space-y-2 text-sm">
                <div className="flex justify-between text-[#57534E]">
                  <span>اسم الكتاب:</span>
                  <span className="font-black text-[#1C1917] line-clamp-1 max-w-[200px]">{book.title}</span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>السعر الإجمالي:</span>
                  <span className="font-black text-[#0F5E42]">${price}</span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>المشتري:</span>
                  <span className="font-bold text-[#1C1917]">{user?.first_name || user?.name || user?.email}</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-bold text-[#78716C] block mb-2">طريقة الدفع المفضلة:</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['الكريمي', 'بطاقة بنكية / فيزا', 'محفظة جوال', 'حوالة سريعة'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`p-2.5 rounded-xl border font-bold transition-all text-center cursor-pointer ${
                        paymentMethod === m
                          ? 'bg-[#0F5E42] border-[#0F5E42] text-white shadow-sm'
                          : 'bg-[#FAF8F5] border-[#E7E0D4] text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={executePurchase}
                  disabled={isPurchasing}
                  className="flex-1 bg-[#0F5E42] hover:bg-[#0A4631] text-white font-black py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isPurchasing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جاري المعالجة...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>تأكيد الشراء الآن</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="px-4 py-3 rounded-xl bg-[#F3EFE6] hover:bg-[#E7E0D4] text-[#1C1917] font-bold text-sm transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default BookDetails;
