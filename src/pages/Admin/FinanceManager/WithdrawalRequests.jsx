import React, { useState, useMemo } from 'react';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

const STATUS_BADGE = {
  COMPLETED: 'bg-emerald-50 text-[#0F5E42] border-emerald-200',
  PENDING: 'bg-amber-50 text-[#B45309] border-amber-200',
  REJECTED: 'bg-rose-50 text-rose-700 border-rose-200',
};

const STATUS_LABEL = {
  COMPLETED: 'مكتملة',
  PENDING: 'بانتظار الاعتماد',
  REJECTED: 'مرفوضة',
};

export const WithdrawalRequests = ({
  purchases = [],
  profiles = [],
  contents = [],
  onUpdateStatus,
  updatingId,
}) => {
  const [filter, setFilter] = useState('ALL');

  const rows = useMemo(() => {
    return purchases.filter((p) => filter === 'ALL' || p.payment_status === filter);
  }, [purchases, filter]);

  const getPayerName = (payerId) => {
    const prof = profiles.find(
      (pr) => String(pr.profile_id) === String(payerId) || String(pr.user) === String(payerId)
    );
    return prof?.display_name || `حساب #${String(payerId).slice(0, 6)}`;
  };

  const getContentTitle = (contentId) => {
    const item = contents.find(
      (c) => String(c.content_id || c.id) === String(contentId)
    );
    return item?.title || `محتوى #${String(contentId).slice(0, 6)}`;
  };

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs overflow-hidden" dir="rtl">
      <div className="p-5 border-b border-[#E2E4E0] bg-[#FAFAF9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-black text-[#1C1917]">سجل المشتريات واعتماد المدفوعات</h3>
          <p className="text-xs text-[#78716C] font-semibold mt-0.5">
            إدارة ومراجعة الحوالات والعمولات لكل عملية شراء
          </p>
        </div>

        <div className="flex flex-wrap gap-1 bg-[#F1F2EF] p-1 rounded-xl">
          {[
            { id: 'ALL', label: 'الكل' },
            { id: 'PENDING', label: 'معلقة' },
            { id: 'COMPLETED', label: 'مكتملة' },
            { id: 'REJECTED', label: 'مرفوضة' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#0F5E42] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="p-10 text-center text-xs font-bold text-[#78716C]">
          لا توجد عمليات مالية مطابقة لهذا الفلتر.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead className="bg-[#FAFAF9] border-b border-[#E2E4E0] text-[11px] font-black text-[#78716C]">
              <tr>
                <th className="py-3.5 px-4">المرجع / المحتوى</th>
                <th className="py-3.5 px-4 hidden sm:table-cell">المشتري</th>
                <th className="py-3.5 px-4">المبلغ (العمولة)</th>
                <th className="py-3.5 px-4 hidden md:table-cell">الوسيلة</th>
                <th className="py-3.5 px-4">الحالة</th>
                <th className="py-3.5 px-4 text-left">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F2EF] text-xs sm:text-sm">
              {rows.map((p) => {
                const status = p.payment_status || 'PENDING';
                const isBusy = String(updatingId) === String(p.purchase_id);
                return (
                  <tr key={p.purchase_id} className="hover:bg-[#FAFAF9] transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-black text-[#1C1917] line-clamp-1">
                        {getContentTitle(p.content)}
                      </p>
                      <p className="text-[11px] font-mono text-[#78716C]">
                        {p.transaction_reference}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 hidden sm:table-cell font-bold text-[#57534E]">
                      {getPayerName(p.payer)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-black text-[#0F5E42] tabular-nums">
                        ${Number(p.price || 0).toFixed(2)}
                      </span>
                      <span className="block text-[10px] text-[#B45309] font-bold">
                        عمولة: ${Number(p.platform_commission || 0).toFixed(2)}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 hidden md:table-cell text-xs font-semibold text-[#57534E]">
                      {p.payment_method}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-black border ${
                          STATUS_BADGE[status] || STATUS_BADGE.PENDING
                        }`}
                      >
                        {STATUS_LABEL[status] || status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {status !== 'COMPLETED' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onUpdateStatus(p, 'COMPLETED')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#0F5E42] hover:bg-[#0A4631] text-white text-[11px] font-black rounded-lg cursor-pointer disabled:opacity-50"
                          >
                            {isBusy ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle2 size={12} />}
                            <span>اعتماد</span>
                          </button>
                        )}
                        {status !== 'REJECTED' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onUpdateStatus(p, 'REJECTED')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-black rounded-lg cursor-pointer disabled:opacity-50"
                          >
                            <XCircle size={12} />
                            <span>رفض</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
