import React from 'react';
import { ShieldCheck, Zap, Award, BookOpen } from 'lucide-react';

const StatsBar = () => {
  const stats = [
    { label: 'قارئ ومشتري نشط', value: '+45,000', icon: BookOpen },
    { label: 'كتاب وإصدار رقمي', value: '+12,000', icon: Award },
    { label: 'تحميل فوري وآمن', value: '100%', icon: Zap },
    { label: 'متوسط التقييم العام', value: '4.9 / 5', icon: ShieldCheck },
  ];

  return (
    <div className="bg-[#F3EFE6] border-y border-[#E7E0D4] py-6 sm:py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-white/80 border border-[#E7E0D4] rounded-2xl p-3.5 sm:p-4 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0F5E42]/10 text-[#0F5E42] flex items-center justify-center shrink-0">
              <stat.icon size={20} />
            </div>
            <div>
              <h4 className="text-base sm:text-xl font-black text-[#1C1917] leading-none">
                {stat.value}
              </h4>
              <p className="text-[#78716C] text-[11px] sm:text-xs font-bold mt-1">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;
