import React from 'react';
import { ArrowDownLeft, Clock } from 'lucide-react';

export const TransactionHistory = ({ purchases = [] }) => {
  const recent = [...purchases].slice(0, 6);

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs overflow-hidden" dir="rtl">
      <div className="p-5 border-b border-[#E2E4E0] bg-[#FAFAF9]">
        <h3 className="text-base font-black text-[#1C1917]">سجل التدفقات الأخير</h3>
        <p className="text-[11px] text-[#78716C] font-semibold mt-0.5">
          أحدث قيود الشراء والعمولات المسجلة
        </p>
      </div>

      {recent.length === 0 ? (
        <div className="p-8 text-center text-xs font-bold text-[#78716C]">
          لا توجد حركات مسجلة حتى الآن.
        </div>
      ) : (
        <div className="divide-y divide-[#F1F2EF]">
          {recent.map((item) => (
            <div
              key={item.purchase_id}
              className="flex items-center justify-between p-4 hover:bg-[#FAFAF9] transition-colors gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#0F5E42]/10 text-[#0F5E42] flex items-center justify-center shrink-0">
                  <ArrowDownLeft size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black text-[#1C1917] truncate">
                    {item.payment_method} • {item.transaction_reference}
                  </p>
                  <p className="text-[11px] text-[#78716C] flex items-center gap-1 mt-0.5">
                    <Clock size={11} />
                    {item.purchased_at ? item.purchased_at.split('T')[0] : 'حديث'}
                  </p>
                </div>
              </div>

              <div className="text-left shrink-0">
                <span className="text-sm font-black text-[#0F5E42] tabular-nums block">
                  +${Number(item.price || 0).toFixed(2)}
                </span>
                <span className="text-[10px] font-bold text-[#B45309]">
                  عمولة +${Number(item.platform_commission || 0).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
