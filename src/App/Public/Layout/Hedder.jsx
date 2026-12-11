import React, { useState, useContext, useRef, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  LogIn,
  LogOut,
  LayoutDashboard,
  Shield,
  Menu,
  X,
  BookOpen,
  Feather,
  User,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../features/auth/auther';
import { useToast } from '../Contexts/ToastContext';
import { useCart } from '../Contexts/cartState';
import { FALLBACK_BOOK_COVER } from '../data/fallbackCatalog';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const { toast } = useToast();
  const {
    cartItems,
    cartCount,
    cartTotal,
    isCartOpen,
    toggleCart,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    checkoutCart,
  } = useCart();

  const location = useLocation();
  const navigate = useNavigate();
  const cartContainerRef = useRef(null);

  // إغلاق بطاقة السلة عند النقر خارجها أو عند الضغط على Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isCartOpen &&
        cartContainerRef.current &&
        !cartContainerRef.current.contains(event.target)
      ) {
        closeCart();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeCart();
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  // إغلاق السلة والقائمة عند الانتقال بين الصفحات
  useEffect(() => {
    closeCart();
    setMobileMenuOpen(false);
  }, [location.pathname, closeCart]);

  const handleLogout = () => {
    logout();
    toast.info('تم تسجيل الخروج بنجاح. نتمنى رؤيتك قريباً!');
    setMobileMenuOpen(false);
  };

  const handleCheckout = async () => {
    if (!isAuthenticated || !user) {
      closeCart();
      toast.warning('يرجى تسجيل الدخول أولاً لإتمام شراء الكتب في سلتك.', 'تسجيل الدخول مطلوب');
      navigate('/login');
      return;
    }
    setIsCheckingOut(true);
    try {
      await checkoutCart(user);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'المكتبة والكتب', path: '/homeBook' },
    { name: 'المقالات', path: '/articlenew' },
    { name: 'التصنيفات', path: '/Categories' },
  ];

  const isAdmin = user?.is_superuser || user?.type === 'Admin' || user?.role === 'Admin';
  const dashboardPath = isAdmin ? '/dashboard' : '/dashboardUser';
  const dashboardLabel = isAdmin ? 'لوحة الإدارة' : 'لوحة الكاتب';

  const isActive = (p) => location.pathname === p;

  return (
    <header
      dir="rtl"
      className="fixed top-0 inset-x-0 z-[100] bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#E7E0D4] shadow-[0_4px_24px_-12px_rgba(28,25,23,0.12)] transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 relative">
        {/* 1. الشعار والهوية */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F5E42] to-[#14532D] flex items-center justify-center shadow-md shadow-[#0F5E42]/20 border border-[#C87D20]/30 group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5 text-[#FDE68A]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[#1C1917] font-black text-base sm:text-lg tracking-tight leading-none group-hover:text-[#0F5E42] transition-colors">
              منصة <span className="text-[#0F5E42]">اليعري</span>
            </span>
            <span className="text-[10px] sm:text-[11px] text-[#78716C] font-semibold mt-0.5">
              متجر الكتب والمعرفة
            </span>
          </div>
        </Link>

        {/* 2. الروابط المركزية (تابلت وكمبيوتر) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#F3EFE6]/80 border border-[#E7E0D4] p-1 rounded-full">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-1.5 rounded-full text-xs lg:text-sm font-bold transition-all duration-200 ${
                isActive(link.path)
                  ? 'bg-[#0F5E42] text-white shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917] hover:bg-white/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* 3. إجراءات المستخدم + أيقونة السلة + زر الجوال */}
        <div className="flex items-center gap-2 sm:gap-3" ref={cartContainerRef}>
          {/* زر أيقونة السلة (ظاهر دائماً في الجوال والتابلت والكمبيوتر) */}
          <div className="relative">
            <Motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setMobileMenuOpen(false);
                toggleCart();
              }}
              aria-label="سلة المشتريات"
              aria-expanded={isCartOpen}
              className={`relative flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-full border transition-all cursor-pointer ${
                isCartOpen
                  ? 'bg-[#0F5E42] text-white border-[#0F5E42] shadow-md shadow-[#0F5E42]/20'
                  : 'bg-white text-[#1C1917] border-[#E7E0D4] hover:border-[#0F5E42]/50 hover:bg-[#F3EFE6]/70 shadow-sm'
              }`}
            >
              <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <span className="hidden lg:inline text-xs font-extrabold">السلة</span>
              <span
                className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-black flex items-center justify-center transition-colors ${
                  cartCount > 0
                    ? isCartOpen
                      ? 'bg-[#FDE68A] text-[#1C1917]'
                      : 'bg-[#C87D20] text-white'
                    : isCartOpen
                    ? 'bg-white/20 text-white'
                    : 'bg-[#F3EFE6] text-[#78716C]'
                }`}
              >
                {cartCount}
              </span>
            </Motion.button>

            {/* بطاقة عرض المنتجات في السلة (Cart Card Dropdown) */}
            <AnimatePresence>
              {isCartOpen && (
                <Motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed sm:absolute top-[70px] sm:top-[calc(100%+12px)] inset-x-3 sm:inset-x-auto sm:left-0 sm:w-[400px] bg-white border border-[#E7E0D4] rounded-3xl shadow-[0_24px_60px_-15px_rgba(28,25,23,0.22)] overflow-hidden z-[150]"
                >
                  {/* رأس بطاقة السلة */}
                  <div className="px-5 py-4 bg-[#FAF8F5] border-b border-[#E7E0D4] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#0F5E42]/10 text-[#0F5E42] flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-[#1C1917]">سلة المشتريات</h3>
                        <p className="text-[11px] text-[#78716C] font-semibold">
                          {cartCount > 0
                            ? `${cartCount} ${cartCount === 1 ? 'منتج مختار' : 'منتجات مختارة'}`
                            : 'لا توجد كتب مضافة بعد'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {cartItems.length > 0 && (
                        <button
                          type="button"
                          onClick={clearCart}
                          className="text-[11px] font-bold text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                        >
                          إفراغ
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={closeCart}
                        aria-label="إغلاق السلة"
                        className="p-1.5 rounded-xl text-[#78716C] hover:text-[#1C1917] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* جسم البطاقة: قائمة المنتجات أو حالة الفراغ */}
                  {cartItems.length === 0 ? (
                    <div className="p-7 text-center flex flex-col items-center">
                      <div className="w-16 h-16 rounded-2xl bg-[#F3EFE6] text-[#C87D20] flex items-center justify-center mb-4">
                        <BookOpen className="w-8 h-8" />
                      </div>
                      <h4 className="text-base font-black text-[#1C1917] mb-1">
                        سلة الكتب فارغة حالياً
                      </h4>
                      <p className="text-xs text-[#78716C] leading-relaxed max-w-[250px] mb-5">
                        تصفح مكتبتنا الرقمية وأضف الكتب التي تهمك لتظهر هنا مع إمكانية الشراء الفوري.
                      </p>
                      <Link
                        to="/homeBook"
                        onClick={closeCart}
                        className="inline-flex items-center gap-2 bg-[#0F5E42] hover:bg-[#0A4631] text-white text-xs font-extrabold px-5 py-2.5 rounded-xl shadow-md shadow-[#0F5E42]/15 transition-all"
                      >
                        <span>تصفح متجر الكتب</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="max-h-[46vh] overflow-y-auto divide-y divide-[#F3EFE6] px-4">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="py-3.5 flex items-start gap-3 group"
                          >
                            <Link
                              to={`/BookCardDeatils/${item.id}`}
                              onClick={closeCart}
                              className="w-14 h-[74px] rounded-xl overflow-hidden bg-[#F3EFE6] border border-[#E7E0D4] flex-shrink-0"
                            >
                              <img
                                src={item.img_path || FALLBACK_BOOK_COVER}
                                alt={item.title}
                                onError={(e) => {
                                  e.currentTarget.src = FALLBACK_BOOK_COVER;
                                }}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </Link>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  to={`/BookCardDeatils/${item.id}`}
                                  onClick={closeCart}
                                  className="text-xs sm:text-sm font-extrabold text-[#1C1917] hover:text-[#0F5E42] transition-colors line-clamp-1"
                                >
                                  {item.title}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.id)}
                                  aria-label={`حذف ${item.title}`}
                                  className="text-[#A8A29E] hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer flex-shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <p className="text-[11px] text-[#78716C] font-medium mt-0.5 line-clamp-1">
                                {item.author}
                              </p>

                              <div className="mt-2.5 flex items-center justify-between">
                                {/* التحكم بالكمية */}
                                <div className="inline-flex items-center gap-1 bg-[#FAF8F5] border border-[#E7E0D4] rounded-lg p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="w-6 h-6 rounded-md flex items-center justify-center text-[#57534E] hover:bg-white hover:text-[#1C1917] transition-colors cursor-pointer"
                                    aria-label="تقليل الكمية"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="w-6 text-center text-xs font-black text-[#1C1917]">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-6 h-6 rounded-md flex items-center justify-center text-[#57534E] hover:bg-white hover:text-[#1C1917] transition-colors cursor-pointer"
                                    aria-label="زيادة الكمية"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>

                                <div className="text-left">
                                  <span className="text-sm font-black text-[#0F5E42]">
                                    ${(Number(item.price) * item.quantity).toFixed(2)}
                                  </span>
                                  {item.quantity > 1 && (
                                    <span className="block text-[10px] text-[#78716C]">
                                      ${Number(item.price).toFixed(2)} للنسخة
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* تذييل بطاقة السلة */}
                      <div className="p-4 bg-[#FAF8F5] border-t border-[#E7E0D4] space-y-3">
                        <div className="flex items-center justify-between text-xs text-[#57534E]">
                          <span className="inline-flex items-center gap-1 text-[#0F5E42] font-bold">
                            <Sparkles className="w-3.5 h-3.5 text-[#C87D20]" />
                            تسليم رقمي فوري (PDF / ePub)
                          </span>
                          <span className="font-semibold">ضمان ١٠٠٪</span>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-sm font-bold text-[#57534E]">الإجمالي الكلي</span>
                          <span className="text-xl font-black text-[#1C1917]">
                            ${cartTotal.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCheckout}
                            disabled={isCheckingOut}
                            className="flex-1 bg-[#0F5E42] hover:bg-[#0A4631] text-white font-black text-xs sm:text-sm py-3 rounded-xl shadow-lg shadow-[#0F5E42]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                          >
                            {isCheckingOut ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>جاري إتمام الطلب...</span>
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="w-4 h-4" />
                                <span>إتمام الشراء الآن</span>
                              </>
                            )}
                          </button>
                          <Link
                            to="/homeBook"
                            onClick={closeCart}
                            className="px-3.5 py-3 rounded-xl bg-white border border-[#E7E0D4] text-[#1C1917] hover:bg-[#F3EFE6] text-xs font-extrabold flex items-center justify-center transition-colors"
                          >
                            المزيد
                          </Link>
                        </div>
                      </div>
                    </>
                  )}
                </Motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* حساب المستخدم (كمبيوتر وتابلت) */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 bg-white border border-[#E7E0D4] pl-2 pr-3 py-1 rounded-full shadow-sm">
                <Link
                  to={dashboardPath}
                  className="flex items-center gap-2 text-[#1C1917] hover:text-[#0F5E42] transition-colors"
                  title={dashboardLabel}
                >
                  <div className="w-7 h-7 rounded-full bg-[#0F5E42]/10 border border-[#0F5E42]/30 flex items-center justify-center text-xs font-black text-[#0F5E42]">
                    {user.first_name
                      ? user.first_name[0]
                      : user.name
                      ? user.name[0]
                      : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-extrabold text-[#1C1917] line-clamp-1 max-w-[90px]">
                      {user.first_name || user.name || user.username || 'حسابي'}
                    </span>
                    <span className="text-[10px] text-[#0F5E42] font-bold flex items-center gap-0.5">
                      {isAdmin ? <Shield className="w-2.5 h-2.5" /> : <Feather className="w-2.5 h-2.5" />}
                      {dashboardLabel}
                    </span>
                  </div>
                </Link>

                <div className="w-px h-4 bg-[#E7E0D4] mx-1" />

                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-[#78716C] hover:text-rose-600 p-1.5 rounded-full hover:bg-rose-50 transition-colors cursor-pointer"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link to="/login">
                <Motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 bg-[#1C1917] hover:bg-[#0F5E42] text-white px-4 py-2 rounded-full text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>دخول / تسجيل</span>
                </Motion.button>
              </Link>
            )}
          </div>

          {/* زر القائمة في الهواتف */}
          <div className="flex md:hidden items-center gap-1.5">
            {isAuthenticated && user && (
              <Link
                to={dashboardPath}
                className="w-9 h-9 rounded-full bg-[#0F5E42]/10 border border-[#0F5E42]/30 flex items-center justify-center text-xs font-black text-[#0F5E42]"
                aria-label={dashboardLabel}
              >
                {user.first_name
                  ? user.first_name[0]
                  : user.name
                  ? user.name[0]
                  : <User className="w-4 h-4" />}
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                closeCart();
                setMobileMenuOpen((prev) => !prev);
              }}
              className="text-[#1C1917] hover:text-[#0F5E42] p-2 rounded-xl bg-white border border-[#E7E0D4] shadow-sm cursor-pointer"
              aria-label="القائمة"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. القائمة المنسدلة للهواتف (Mobile Drawer) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-[#E7E0D4] bg-[#FAF8F5] px-4 py-4 shadow-xl"
          >
            <div className="flex flex-col gap-1.5 max-w-7xl mx-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    isActive(link.path)
                      ? 'bg-[#0F5E42] text-white shadow-sm'
                      : 'text-[#1C1917] bg-white border border-[#E7E0D4]/70 hover:bg-[#F3EFE6]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive(link.path) && <span className="w-2 h-2 rounded-full bg-[#FDE68A]" />}
                </Link>
              ))}

              <div className="h-px bg-[#E7E0D4] my-2" />

              {isAuthenticated && user ? (
                <div className="flex flex-col gap-2">
                  <Link
                    to={dashboardPath}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0F5E42]/10 text-[#0F5E42] font-extrabold text-sm border border-[#0F5E42]/20"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>{dashboardLabel}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 font-bold text-sm text-right cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#0F5E42] hover:bg-[#0A4631] text-white py-3 rounded-xl font-extrabold text-sm shadow-md"
                >
                  <LogIn className="w-4 h-4 text-[#FDE68A]" />
                  <span>دخول / تسجيل حساب جديد</span>
                </Link>
              )}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
