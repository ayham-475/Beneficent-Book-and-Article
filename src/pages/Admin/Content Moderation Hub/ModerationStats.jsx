import React from 'react';

export const ModerationStats = ({ totalCreators = 0, activeCreators = 0, totalWorks = 0, totalVolume = 0 }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6" dir="rtl">
    <div className="bg-white border border-[#E2E4E0] p-5 rounded-2xl shadow-xs">
      <p className="text-[11px] font-extrabold text-[#78716C] mb-1">إجمالي الكيانات</p>
      <h3 className="text-2xl font-black text-[#1C1917] tabular-nums">{totalCreators}</h3>
    </div>
    <div className="bg-white border border-[#E2E4E0] p-5 rounded-2xl shadow-xs">
      <p className="text-[11px] font-extrabold text-[#78716C] mb-1">الكيانات النشطة</p>
      <h3 className="text-2xl font-black text-[#0F5E42] tabular-nums">{activeCreators}</h3>
    </div>
    <div className="bg-white border border-[#E2E4E0] p-5 rounded-2xl shadow-xs">
      <p className="text-[11px] font-extrabold text-[#78716C] mb-1">إجمالي الأعمال المنشورة</p>
      <h3 className="text-2xl font-black text-[#1C1917] tabular-nums">{totalWorks}</h3>
    </div>
    <div className="bg-white border border-[#E2E4E0] p-5 rounded-2xl shadow-xs">
      <p className="text-[11px] font-extrabold text-[#78716C] mb-1">حجم مبيعات المحتوى</p>
      <h3 className="text-2xl font-black text-[#C87D20] tabular-nums">${totalVolume.toFixed(2)}</h3>
    </div>
  </div>
);
