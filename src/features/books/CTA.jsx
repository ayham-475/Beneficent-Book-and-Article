import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PromoBanner = () => (
  <section className="px-4 sm:px-6 lg:px-8 py-8" dir="rtl">
    <div className="max-w-7xl mx-auto relative rounded-3xl bg-gradient-to-r from-[#0F2922] via-[#14532D] to-[#171513] overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 p-8 sm:p-12 text-white shadow-xl">
      <div className="z-10 space-y-4 text-center md:text-right">
        <span className="inline-block bg-[#C87D20] text-white font-black px-4 py-1 rounded-full text-xs">
          خصم 40% لفترة محدودة
        </span>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight">
          مكتبة النخبة <br /> <span className="text-[#FDE68A]">للفكر والتطوير</span>
        </h2>
        <Link
          to="/homeBook"
          className="inline-flex items-center gap-2 bg-white text-[#1C1917] hover:bg-[#FDE68A] px-6 py-3 rounded-xl font-black text-sm transition-colors shadow-lg"
        >
          <span>تسوق الآن</span>
          <ArrowLeft size={16} />
        </Link>
      </div>
      <div className="relative w-44 h-56 sm:w-56 sm:h-72 flex items-center justify-center shrink-0">
        <div className="absolute inset-0 bg-[#C87D20]/25 blur-3xl rounded-full" />
        <img
          src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
          alt="عرض خاص"
          className="w-full h-full object-cover rounded-2xl shadow-2xl relative z-10 border border-white/15"
        />
      </div>
    </div>
  </section>
);

export default PromoBanner;
