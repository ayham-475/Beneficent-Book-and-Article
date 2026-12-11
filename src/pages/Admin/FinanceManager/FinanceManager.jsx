import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Download, RefreshCcw, AlertTriangle } from 'lucide-react';
import { FinancialSummaryCards } from './FinancialSummaryCards';
import { RevenueAnalyticsChart } from './RevenueAnalyticsChart';
import { WithdrawalRequests } from './WithdrawalRequests';
import { TransactionHistory } from './TransactionHistory';
import { api } from '../../../services/apiClient';
import { useToast } from '../../../App/Public/Contexts/ToastContext';
import { fetchAdminDataset, recordAdminAudit, getPlatformSettings } from '../adminService';

const FinanceManager = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [data, setData] = useState({ purchases: [], profiles: [], contents: [] });
  const settings = getPlatformSettings();

  const loadFinance = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminDataset();
      setData({
        purchases: res.purchases,
        profiles: res.profiles,
        contents: res.contents,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFinance();
  }, [loadFinance]);

  const metrics = useMemo(() => {
    const totalRevenue = data.purchases.reduce((s, p) => s + Number(p.price || 0), 0);
    const totalCommission = data.purchases.reduce(
      (s, p) => s + Number(p.platform_commission || 0),
      0
    );
    const totalAuthorShare = data.purchases.reduce((s, p) => s + Number(p.author_amount || 0), 0);
    const pendingList = data.purchases.filter((p) => p.payment_status === 'PENDING');
    const pendingAmount = pendingList.reduce((s, p) => s + Number(p.price || 0), 0);

    return {
      totalRevenue,
      totalCommission,
      totalAuthorShare,
      pendingAmount,
      pendingCount: pendingList.length,
    };
  }, [data.purchases]);

  const handleUpdateStatus = async (purchase, nextStatus) => {
    setUpdatingId(purchase.purchase_id);
    try {
      await api
        .put(`/rest/Purchases_pk/${purchase.purchase_id}`, {
          ...purchase,
          payment_status: nextStatus,
        })
        .catch(() => null);

      setData((prev) => ({
        ...prev,
        purchases: prev.purchases.map((p) =>
          String(p.purchase_id) === String(purchase.purchase_id)
            ? { ...p, payment_status: nextStatus }
            : p
        ),
      }));

      recordAdminAudit(
        nextStatus === 'COMPLETED' ? 'اعتماد عملية مالية' : 'رفض عملية مالية',
        purchase.transaction_reference,
        nextStatus === 'COMPLETED' ? 'success' : 'warning'
      );
      toast.success(
        nextStatus === 'COMPLETED'
          ? `تم اعتماد العملية ${purchase.transaction_reference} بنجاح.`
          : `تم رفض العملية ${purchase.transaction_reference}.`
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Transaction Reference',
      'Payment Method',
      'Status',
      'Price',
      'Platform Commission',
      'Author Amount',
      'Purchased At',
    ];
    const rows = data.purchases.map((p) => [
      p.transaction_reference,
      p.payment_method,
      p.payment_status,
      p.price,
      p.platform_commission,
      p.author_amount,
      p.purchased_at,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    recordAdminAudit('تصدير تقرير مالي CSV', `${data.purchases.length} عملية`, 'info');
    toast.info('تم تنزيل التقرير المالي بصيغة CSV.');
  };

  return (
    <div className="space-y-6" dir="rtl">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1C1917]">الإدارة المالية والمشتريات</h1>
          <p className="text-xs text-[#78716C] font-semibold mt-0.5">
            مراقبة السيولة، العمولات ({settings.commissionRate}%)، واعتماد المدفوعات
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadFinance}
            className="p-2.5 rounded-xl bg-white border border-[#E2E4E0] text-[#57534E] hover:text-[#0F5E42] cursor-pointer"
            title="تحديث البيانات المالية"
          >
            <RefreshCcw size={17} className={loading ? 'animate-spin' : ''} />
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 bg-[#0F5E42] hover:bg-[#0A4631] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black shadow-sm transition-colors cursor-pointer"
          >
            <Download size={16} />
            <span>تصدير التقرير المالي</span>
          </button>
        </div>
      </header>

      <FinancialSummaryCards {...metrics} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <RevenueAnalyticsChart purchases={data.purchases} />
          <WithdrawalRequests
            purchases={data.purchases}
            profiles={data.profiles}
            contents={data.contents}
            onUpdateStatus={handleUpdateStatus}
            updatingId={updatingId}
          />
        </div>

        <div className="lg:col-span-4 space-y-6">
          <TransactionHistory purchases={data.purchases} />

          <div className="p-5 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
            <AlertTriangle size={18} className="text-[#B45309] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-[#B45309] mb-1">تنبيه القواعد المالية</h4>
              <p className="text-xs text-[#57534E] leading-relaxed">
                نسبة العمولة الحالية للمنصة هي <strong>{settings.commissionRate}%</strong> والحد الأدنى للسحب{' '}
                <strong>${settings.minWithdrawal}</strong> بعملة <strong>{settings.defaultCurrency}</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceManager;
