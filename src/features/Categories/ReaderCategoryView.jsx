import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PremiumHero } from './PremiumHero';
import { TrustSignals } from './TrustSignals';
import BookCard from './ProductGrid';
import Hedder from '../../App/Public/Layout/Hedder';
import Footer from '../../App/Public/Layout/Fotter';

const booksCatalog = [
  { id: 'cat-1', title: 'سيكولوجية المال', author: 'مورجان هاوسل', category: 'المال والأعمال', price: 19.99, oldPrice: 25.0, cover: 'https://images.unsplash.com/photo-1592492159418-39f319320569?w=500', badge: 'الأكثر مبيعاً' },
  { id: 'cat-2', title: 'الأب الغني والأب الفقير', author: 'روبرت كيوساكي', category: 'المال والأعمال', price: 15.0, cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500', badge: 'كتاب الأسبوع' },
  { id: 'cat-3', title: 'فكر وازدد ثراءً', author: 'نابليون هيل', category: 'تطوير الذات', price: 12.5, cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500', badge: 'كلاسيكي' },
  { id: 'cat-4', title: 'نموذج العمل الشخصي', author: 'تيم كلارك', category: 'ريادة الأعمال', price: 22.0, cover: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=500', badge: 'مميز' },
  { id: 'cat-5', title: 'مبدأ 80/20', author: 'ريتشارد كوخ', category: 'الإدارة', price: 18.0, cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500', badge: 'تطوير' },
  { id: 'cat-6', title: 'عادات ذرية', author: 'جيمس كلير', category: 'تطوير الذات', price: 20.0, cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500', badge: 'الأكثر طلباً' },
  { id: 'cat-7', title: 'مدن الحرير والمخطوطات', author: 'خالد السقاف', category: 'التاريخ', price: 16.0, cover: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500', badge: 'جديد' },
  { id: 'cat-8', title: 'معمارية الأنظمة الذكية', author: 'مهند الزهراني', category: 'التقنية', price: 24.0, cover: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500', badge: 'تقني' },
];

const ReaderCategoryView = () => {
  const [activeTab, setActiveTab] = useState('الكل');
  const tabs = ['الكل', 'المال والأعمال', 'تطوير الذات', 'ريادة الأعمال', 'الإدارة', 'التاريخ', 'التقنية'];

  const visibleBooks =
    activeTab === 'الكل' ? booksCatalog : booksCatalog.filter((b) => b.category === activeTab);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] overflow-x-hidden" dir="rtl">
      <Hedder />

      <main>
        <PremiumHero
          category={{
            name: 'المال والأعمال والتطوير',
            subscribers: '50,000+',
            bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrustSignals />

          {/* فلاتر التصنيف */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1C1917]">إصدارات التصنيفات</h2>
              <div className="h-1 w-12 bg-[#0F5E42] mt-2 rounded-full" />
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex-none px-4 py-2 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-[#0F5E42] text-white border-[#0F5E42]'
                      : 'bg-white text-[#57534E] border-[#E7E0D4] hover:border-[#0F5E42]/40'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* شبكة الكتب المتجاوبة */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 mb-16">
            {visibleBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {/* قسم العرض الحصري */}
          <div className="bg-gradient-to-br from-[#0F2922] via-[#14532D] to-[#171513] rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-14 mb-16 relative overflow-hidden text-white shadow-xl">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-right">
                <span className="bg-[#C87D20] text-white px-4 py-1 rounded-full text-xs font-black mb-4 inline-block">
                  عرض خاص للقراء
                </span>
                <h2 className="text-2xl sm:text-4xl font-black mb-2 leading-tight">
                  باقة الرواد المعرفية بخصم 40%
                </h2>
                <p className="text-stone-300 text-sm sm:text-base max-w-xl">
                  احصل على أهم كتب الإدارة وتطوير الذات في متجرنا بأسعار حصرية وتحميل فوري.
                </p>
              </div>
              <Link
                to="/homeBook"
                className="w-full md:w-auto text-center bg-white text-[#1C1917] hover:bg-[#FDE68A] px-10 py-4 rounded-2xl font-black text-sm sm:text-base transition-all shadow-lg shrink-0"
              >
                اغتنم العرض الآن
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ReaderCategoryView;
