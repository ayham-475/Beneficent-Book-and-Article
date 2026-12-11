import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  Users,
  FileText,
  DollarSign,
  AlertCircle,
  BookOpen,
  Feather,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
  RefreshCcw,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from './Dashboard/StatCard';
import RecentUsers from './Dashboard/RecentUsers';
import {
  fetchAdminDataset,
  mergeUsersWithProfiles,
  getAdminAuditLog,
  recordAdminAudit,
} from './adminService';
import { api } from '../../services/apiClient';
import { useToast } from '../../App/Public/Contexts/ToastContext';

const Dashboard = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [dataset, setDataset] = useState({
    isLive: false,
    users: [],
    profiles: [],
    contents: [],
    purchases: [],
  });
  const [chartMode, setChartMode] = useState('overview'); // 'overview' | 'finance'
  const [auditLogs, setAuditLogs] = useState(() => getAdminAuditLog().slice(0, 4));

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminDataset();
      setDataset(data);
      setAuditLogs(getAdminAuditLog().slice(0, 4));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const mergedUsers = useMemo(
    () => mergeUsersWithProfiles(dataset.users, dataset.profiles, dataset.contents),
    [dataset]
  );

  const metrics = useMemo(() => {
    const activeUsers = mergedUsers.filter((u) => u.is_active).length;
    const pendingUsers = mergedUsers.filter((u) => !u.is_active).length;
    const totalBooks = dataset.contents.filter((c) => c.content_type === 'BOOK').length;
    const totalArticles = dataset.contents.filter((c) => c.content_type === 'ARTICLE').length;
    const publishedCount = dataset.contents.filter((c) => c.status === 'PUBLISHED').length;
    const pendingContent = dataset.contents.filter((c) => c.status !== 'PUBLISHED').length;

    const totalRevenue = dataset.purchases.reduce((s, p) => s + Number(p.price || 0), 0);
    const totalCommission = dataset.purchases.reduce(
      (s, p) => s + Number(p.platform_commission || 0),
      0
    );
    const pendingPurchases = dataset.purchases.filter((p) => p.payment_status === 'PENDING').length;

    return {
      totalUsers: mergedUsers.length,
      activeUsers,
      pendingUsers,
      totalContents: dataset.contents.length,
      totalBooks,
      totalArticles,
      publishedCount,
      pendingContent,
      totalRevenue,
      totalCommission,
      pendingPurchases,
      pendingActions: pendingContent + pendingUsers + pendingPurchases,
    };
  }, [mergedUsers, dataset]);

  const handleQuickActivate = async (userItem) => {
    try {
      const rawUser = dataset.users.find((u) => String(u.id) === String(userItem.user_id)) || {};
      await api
        .put(`/rest/Users/${userItem.user_id}`, {
          ...rawUser,
          is_active: true,
        })
        .catch(() => null);

      setDataset((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          String(u.id) === String(userItem.user_id) ? { ...u, is_active: true } : u
        ),
      }));
      recordAdminAudit('تفعيل حساب مستخدم', userItem.display_name, 'success');
      setAuditLogs(getAdminAuditLog().slice(0, 4));
      toast.success(`تم تفعيل حساب "${userItem.display_name}" بنجاح.`);
    } catch {
      toast.error('تعذر تفعيل الحساب، يرجى المحاولة مجدداً.');
    }
  };

  // بيانات الرسم البياني التفاعلي
  const chartBars = useMemo(() => {
    if (chartMode === 'finance') {
      const completed = dataset.purchases.filter((p) => p.payment_status === 'COMPLETED').length;
      const pending = dataset.purchases.filter((p) => p.payment_status === 'PENDING').length;
      return [
        { label: 'العمليات المكتملة', val: completed || 2, pct: Math.min(100, (completed || 2) * 20), color: 'bg-[#0F5E42]' },
        { label: 'عمليات قيد الانتظار', val: pending, pct: Math.min(100, Math.max(12, pending * 25)), color: 'bg-[#C87D20]' },
        { label: 'إجمالي المبيعات ($)', val: `$${metrics.totalRevenue.toFixed(0)}`, pct: 85, color: 'bg-[#14532D]' },
        { label: 'عمولة المنصة ($)', val: `$${metrics.totalCommission.toFixed(0)}`, pct: 55, color: 'bg-[#D97706]' },
      ];
    }

    const total = Math.max(1, metrics.totalContents);
    return [
      { label: 'الكتب الرقمية', val: metrics.totalBooks, pct: Math.max(18, Math.round((metrics.totalBooks / total) * 100)), color: 'bg-[#0F5E42]' },
      { label: 'المقالات الفكرية', val: metrics.totalArticles, pct: Math.max(18, Math.round((metrics.totalArticles / total) * 100)), color: 'bg-[#C87D20]' },
      { label: 'المحتوى المنشور', val: metrics.publishedCount, pct: Math.max(18, Math.round((metrics.publishedCount / total) * 100)), color: 'bg-[#14532D]' },
      { label: 'قيد المراجعة', val: metrics.pendingContent, pct: Math.max(14, Math.round((metrics.pendingContent / total) * 100)), color: 'bg-amber-500' },
      { label: 'الحسابات النشطة', val: metrics.activeUsers, pct: Math.max(25, Math.round((metrics.activeUsers / Math.max(1, metrics.totalUsers)) * 100)), color: 'bg-[#1C1917]' },
    ];
  }, [chartMode, dataset.purchases, metrics]);

  return (
    <div className="space-y-6" dir="rtl">
      {/* الترويسة التنفيذية */}
      <Motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-l from-[#141E1B] via-[#172621] to-[#0F2922] text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-[#243630] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FDE68A] text-[11px] font-black">
            <ShieldCheck size={14} />
            <span>{dataset.isLive ? 'متصل بقاعدة البيانات المباشرة' : 'وضع المعاينة الإدارية'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            مركز القيادة الإدارية والمؤسسية
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            متابعة شاملة لمؤشرات النمو، اعتماد الكتب والمقالات، تدقيق الحسابات، ومراقبة التدفق المالي للمنصة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/content"
            className="inline-flex items-center gap-2 bg-[#C87D20] hover:bg-[#D97706] text-white px-4 py-2.5 rounded-xl text-xs font-black transition-colors shadow-sm"
          >
            <FileText size={15} />
            <span>مراجعة المحتوى ({metrics.pendingContent})</span>
          </Link>
          <Link
            to="/FinanceManager"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-colors"
          >
            <DollarSign size={15} className="text-[#FDE68A]" />
            <span>التقارير المالية</span>
          </Link>
          <button
            type="button"
            onClick={loadDashboard}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
            title="تحديث المؤشرات"
          >
            <RefreshCcw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </Motion.section>

      {/* بطاقات المؤشرات الرئيسية KPI */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        <StatCard
          title="إجمالي المستخدمين"
          value={metrics.totalUsers}
          subtitle={`${metrics.activeUsers} حساب نشط • ${metrics.pendingUsers} معلق`}
          badgeText="الأعضاء"
          icon={<Users size={20} />}
          tone="emerald"
          delay={0.04}
        />
        <StatCard
          title="إجمالي المحتوى"
          value={metrics.totalContents}
          subtitle={`${metrics.totalBooks} كتاب • ${metrics.totalArticles} مقال`}
          badgeText={`${metrics.publishedCount} منشور`}
          icon={<BookOpen size={20} />}
          tone="slate"
          delay={0.08}
        />
        <StatCard
          title="إجمالي المبيعات"
          value={`$${metrics.totalRevenue.toFixed(2)}`}
          subtitle={`عمولة المنصة: $${metrics.totalCommission.toFixed(2)}`}
          badgeText="مالي"
          icon={<DollarSign size={20} />}
          tone="amber"
          delay={0.12}
        />
        <StatCard
          title="مهام تتطلب قراراً"
          value={metrics.pendingActions}
          subtitle="محتوى معلق + حسابات + حوالات"
          badgeText={metrics.pendingActions > 0 ? 'يتطلب إجراء' : 'مكتمل'}
          icon={<AlertCircle size={20} />}
          tone={metrics.pendingActions > 0 ? 'rose' : 'emerald'}
          delay={0.16}
        />
      </section>

      {/* القسم الرئيسي: التحليلات + الحسابات الحديثة */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* لوحة التحليلات */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          <div className="bg-white border border-[#E2E4E0] rounded-2xl p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#F1F2EF]">
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#1C1917]">
                  تحليل توزيع المنصة والأداء
                </h3>
                <p className="text-xs text-[#78716C] font-semibold mt-0.5">
                  قراءة رقمية مباشرة من بيانات الكتب والمقالات والمبيعات
                </p>
              </div>

              <div className="inline-flex bg-[#F5F6F4] border border-[#E2E4E0] p-1 rounded-xl self-start">
                {[
                  { id: 'overview', label: 'المحتوى والأعضاء' },
                  { id: 'finance', label: 'الأداء المالي' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setChartMode(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                      chartMode === tab.id
                        ? 'bg-[#0F5E42] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* الرسم البياني العمودي المتجاوب */}
            <div className="h-60 flex items-end justify-around gap-3 sm:gap-6 px-2 sm:px-6 pt-4 pb-2 border-b border-[#E2E4E0]">
              {chartBars.map((bar, idx) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center h-full justify-end group">
                  <span className="text-xs sm:text-sm font-black text-[#1C1917] mb-2 tabular-nums">
                    {bar.val}
                  </span>
                  <Motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.pct}%` }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`w-full max-w-[54px] rounded-t-xl ${bar.color} opacity-90 group-hover:opacity-100 transition-opacity shadow-sm`}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 text-center">
              {chartBars.map((bar) => (
                <span key={bar.label} className="text-[11px] font-bold text-[#57534E] truncate">
                  {bar.label}
                </span>
              ))}
            </div>
          </div>

          {/* آخر إجراءات التدقيق والوصول السريع */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* اختصارات إدارية */}
            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-5 shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#1C1917] mb-2">إجراءات مؤسسية سريعة</h3>
              {[
                { label: 'اعتماد الكتب والمقالات المعلقة', path: '/content', icon: Feather },
                { label: 'إدارة المستخدمين وتعديل الصلاحيات', path: '/users', icon: Users },
                { label: 'اعتماد الحوالات والتدفق المالي', path: '/FinanceManager', icon: DollarSign },
                { label: 'تهيئة العمولات وإعدادات المنصة', path: '/SettingsManager', icon: CheckCircle2 },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAFAF9] hover:bg-[#F5F6F4] border border-[#E2E4E0] transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <item.icon size={16} className="text-[#0F5E42] shrink-0" />
                    <span className="text-xs font-extrabold text-[#1C1917] group-hover:text-[#0F5E42] truncate">
                      {item.label}
                    </span>
                  </div>
                  <ArrowLeft size={14} className="text-[#78716C] group-hover:text-[#0F5E42] shrink-0" />
                </Link>
              ))}
            </div>

            {/* آخر سجل تدقيق إداري */}
            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#1C1917]">سجل النشاط الإداري</h3>
                <Link to="/SettingsManager" className="text-[11px] font-extrabold text-[#0F5E42] hover:underline">
                  عرض الكل
                </Link>
              </div>
              <div className="space-y-2.5">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-[#FAFAF9] border border-[#E2E4E0]/80 flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-black text-[#1C1917] truncate">{log.action}</p>
                      <p className="text-[11px] text-[#78716C] truncate mt-0.5">{log.target}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#78716C] font-bold shrink-0">
                      <Clock size={11} />
                      {new Date(log.timestamp).toLocaleTimeString('ar-SA', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* العمود الجانبي: الحسابات الحديثة */}
        <div className="lg:col-span-5 xl:col-span-4">
          <RecentUsers
            users={mergedUsers}
            loading={loading}
            onRefresh={loadDashboard}
            onQuickActivate={handleQuickActivate}
          />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
