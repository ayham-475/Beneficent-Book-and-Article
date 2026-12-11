import React, { useState, useMemo } from 'react';
import { motion as Motion } from 'framer-motion';

export const RevenueAnalyticsChart = ({ purchases = [] }) => {
  const [mode, setMode] = useState('transactions'); // 'transactions' | 'methods'

  const series = useMemo(() => {
    if (mode === 'methods') {
      const grouped = purchases.reduce((acc, p) => {
        const method = p.payment_method || 'أخرى';
        acc[method] = (acc[method] || 0) + Number(p.price || 0);
        return acc;
      }, {});
      const entries = Object.entries(grouped).map(([label, value]) => ({ label, value }));
      const max = Math.max(1, ...entries.map((e) => e.value));
      return entries.map((e) => ({
        ...e,
        pct: Math.max(12, Math.round((e.value / max) * 100)),
        sub: `$${e.value.toFixed(0)}`,
      }));
    }

    const latest = purchases.slice(-7);
    const max = Math.max(1, ...latest.map((p) => Number(p.price || 0)));
    return latest.map((p) => {
      const val = Number(p.price || 0);
      return {
        label: p.transaction_reference || String(p.purchase_id).slice(0, 6),
        value: val,
        pct: Math.max(14, Math.round((val / max) * 100)),
        sub: `$${val.toFixed(0)}`,
      };
    });
  }, [purchases, mode]);

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl p-5 sm:p-6 mb-6 shadow-xs" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#F1F2EF]">
        <div>
          <h3 className="text-base sm:text-lg font-black text-[#1C1917]">تحليلات التدفق المالي</h3>
          <p className="text-xs text-[#78716C] font-semibold mt-0.5">
            تمثيل بياني حي لإيرادات العمليات ووسائل الدفع المعتمدة
          </p>
        </div>

        <div className="inline-flex bg-[#F5F6F4] border border-[#E2E4E0] p-1 rounded-xl self-start">
          {[
            { id: 'transactions', label: 'أحدث العمليات' },
            { id: 'methods', label: 'وسائل الدفع' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                mode === tab.id
                  ? 'bg-[#0F5E42] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {series.length === 0 ? (
        <div className="h-56 flex items-center justify-center text-xs font-bold text-[#78716C] bg-[#FAFAF9] rounded-xl border border-dashed border-[#E2E4E0]">
          لا توجد عمليات مالية مسجلة للرسم البياني بعد.
        </div>
      ) : (
        <>
          <div className="h-56 flex items-end justify-around gap-3 sm:gap-5 px-2 sm:px-4 pt-4 pb-2 border-b border-[#E2E4E0]">
            {series.map((item, idx) => (
              <div key={item.label + idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                <span className="text-xs font-black text-[#1C1917] mb-1.5 tabular-nums">
                  {item.sub}
                </span>
                <Motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${item.pct}%` }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="w-full max-w-[48px] bg-gradient-to-t from-[#0F5E42] to-[#16875F] rounded-t-xl shadow-xs group-hover:from-[#C87D20] group-hover:to-[#D97706] transition-colors"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-around gap-2 pt-3 text-center">
            {series.map((item, idx) => (
              <span key={item.label + idx} className="flex-1 text-[10px] sm:text-[11px] font-bold text-[#57534E] truncate">
                {item.label}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
