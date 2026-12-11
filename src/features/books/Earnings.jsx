import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowLeft } from 'lucide-react';

const FlashSales = () => (
  <section className="px-4 sm:px-6 lg:px-8 py-6" dir="rtl">
    <div className="max-w-7xl mx-auto bg-[#171513] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#2E2924] shadow-xl">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#C87D20]/20 text-[#FDE68A] flex items-center justify-center shrink-0">
          <Zap size={24} />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-black">عروض اليوم الحصرية</h3>
          <p className="text-stone-300 text-xs sm:text-sm mt-1">
            خصومات مميزة على مختارات الكتب الرقمية لفترة محدودة
          </p>
        </div>
      </div>

      <Link
        to="/homeBook"
        className="inline-flex items-center gap-2 bg-[#C87D20] hover:bg-[#D97706] text-white px-6 py-3 rounded-xl font-black text-sm transition-colors shrink-0"
      >
        <span>شاهد كل العروض</span>
        <ArrowLeft size={16} />
      </Link>
    </div>
  </section>
);

export default FlashSales;
