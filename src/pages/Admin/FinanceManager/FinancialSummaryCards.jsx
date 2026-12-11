import React from 'react';
import { DollarSign, TrendingUp, Wallet, Clock } from 'lucide-react';

const FinancialCard = ({ title, amount, subtext, icon, accent }) => (
  <div className="bg-white border border-[#E2E4E0] rounded-2xl p-5 shadow-xs flex items-start justify-between gap-3">
    <div className="min-w-0">
      <p className="text-xs font-extrabold text-[#78716C] mb-1.5 truncate">{title}</p>
      <h2 className="text-2xl font-black text-[#1C1917] tabular-nums">{amount}</h2>
      <p className="text-[11px] font-bold text-[#57534E] mt-2 truncate">{subtext}</p>
    </div>
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${accent}`}>
      {icon}
    </div>
  </div>
);

export const FinancialSummaryCards = ({
  totalRevenue = 0,
  totalCommission = 0,
  totalAuthorShare = 0,
  pendingAmount = 0,
  pendingCount = 0,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6" dir="rtl">
    <FinancialCard
      title="إجمالي حجم المبيعات"
      amount={`$${totalRevenue.toFixed(2)}`}
      subtext="إجمالي قيمة المشتريات المسجلة"
      icon={<DollarSign size={20} />}
      accent="bg-[#0F5E42]/10 text-[#0F5E42] border-[#0F5E42]/20"
    />
    <FinancialCard
      title="صافي عمولة المنصة"
      amount={`$${totalCommission.toFixed(2)}`}
      subtext="عوائد المنصة التشغيلية"
      icon={<TrendingUp size={20} />}
      accent="bg-[#C87D20]/15 text-[#B45309] border-[#C87D20]/25"
    />
    <FinancialCard
      title="مستحقات المؤلفين"
      amount={`$${totalAuthorShare.toFixed(2)}`}
      subtext="صافي أرباح الكتّاب والناشرين"
      icon={<Wallet size={20} />}
      accent="bg-stone-100 text-[#1C1917] border-[#E2E4E0]"
    />
    <FinancialCard
      title="عمليات بانتظار الاعتماد"
      amount={`$${pendingAmount.toFixed(2)}`}
      subtext={`${pendingCount} ${pendingCount === 1 ? 'عملية معلقة' : 'عمليات معلقة'}`}
      icon={<Clock size={20} />}
      accent="bg-rose-50 text-rose-700 border-rose-200"
    />
  </div>
);
