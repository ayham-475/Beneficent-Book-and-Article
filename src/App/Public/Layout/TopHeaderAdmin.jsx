import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bell,
  Menu,
  ShieldCheck,
  FileText,
  Users,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { fetchAdminDataset } from '../../../pages/Admin/adminService';

const PAGE_TITLES = {
  '/dashboard': { title: 'لوحة القيادة التنفيذية', sub: 'نظرة شاملة على المؤشرات والأداء العام' },
  '/content': { title: 'مراجعة واعتماد المحتوى', sub: 'تدقيق الكتب والمقالات قبل النشر' },
  '/users': { title: 'إدارة المستخدمين والصلاحيات', sub: 'التحكم الكامل بالحسابات والأدوار' },
  '/UserVerificationDashboard': { title: 'توثيق وتدقيق الحسابات', sub: 'مراجعة ملفات المؤلفين وتفعيل الحسابات' },
  '/ContentModeration': { title: 'تحليل الكيانات والرقابة', sub: 'مؤشرات صناع المحتوى والمحافظ المالية' },
  '/FinanceManager': { title: 'الإدارة المالية والمشتريات', sub: 'متابعة الإيرادات والعمولات وطلبات الاعتماد' },
  '/SettingsManager': { title: 'إعدادات النظام والأمان', sub: 'تهيئة قواعد المنصة وسجل التدقيق الإداري' },
};

export default function TopHeaderAdmin({ onOpenSidebar }) {
  const location = useLocation();
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const dropdownRef = useRef(null);

  const meta = PAGE_TITLES[location.pathname] || {
    title: 'نظام الإدارة المؤسسي',
    sub: 'منصة اليعري للكتب والمعرفة',
  };

  useEffect(() => {
    let mounted = true;
    const loadAlerts = async () => {
      try {
        const data = await fetchAdminDataset();
        if (!mounted) return;
        const nextAlerts = [];
        const pendingContents = data.contents.filter((c) => c.status !== 'PUBLISHED');
        const pendingUsers = data.users.filter((u) => u.is_active === false);
        const pendingPurchases = data.purchases.filter((p) => p.payment_status === 'PENDING');

        if (pendingContents.length > 0) {
          nextAlerts.push({
            id: 'al-content',
            title: `${pendingContents.length} محتوى بانتظار المراجعة`,
            desc: 'كتب أو مقالات في حالة المسودة تحتاج اعتماداً.',
            path: '/content',
            icon: FileText,
            tone: 'text-[#B45309] bg-amber-50',
          });
        }
        if (pendingUsers.length > 0) {
          nextAlerts.push({
            id: 'al-users',
            title: `${pendingUsers.length} حساب غير مفعّل`,
            desc: 'طلبات انضمام تحتاج تدقيقاً وتفعيلاً.',
            path: '/UserVerificationDashboard',
            icon: Users,
            tone: 'text-[#0F5E42] bg-emerald-50',
          });
        }
        if (pendingPurchases.length > 0) {
          nextAlerts.push({
            id: 'al-finance',
            title: `${pendingPurchases.length} عملية مالية معلقة`,
            desc: 'حوالات ومشتريات بانتظار الاعتماد المالي.',
            path: '/FinanceManager',
            icon: ShieldCheck,
            tone: 'text-rose-700 bg-rose-50',
          });
        }
        setAlerts(nextAlerts);
      } catch {
        // ignore
      }
    };
    loadAlerts();
    return () => {
      mounted = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAlertsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E4E0] px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 shrink-0"
    >
      <div className="flex items-center gap-3 min-w-0">
        {onOpenSidebar && (
          <button
            type="button"
            onClick={onOpenSidebar}
            className="lg:hidden p-2 rounded-xl bg-[#F5F6F4] border border-[#E2E4E0] text-[#1C1917] hover:bg-[#EAECE8] cursor-pointer"
            aria-label="فتح القائمة الجانبية"
          >
            <Menu size={20} />
          </button>
        )}

        <div className="min-w-0">
          <h2 className="text-sm sm:text-base font-black text-[#1C1917] truncate">{meta.title}</h2>
          <p className="hidden sm:block text-[11px] text-[#78716C] font-semibold truncate">
            {meta.sub}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          to="/"
          className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#E2E4E0] text-xs font-extrabold text-[#1C1917] transition-colors"
        >
          <span>عرض المتجر</span>
          <ExternalLink size={14} className="text-[#0F5E42]" />
        </Link>

        {/* مركز التنبيهات */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setAlertsOpen((prev) => !prev)}
            aria-label="التنبيهات الإدارية"
            className="relative p-2.5 rounded-xl bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#E2E4E0] text-[#1C1917] transition-colors cursor-pointer"
          >
            <Bell size={18} />
            {alerts.length > 0 && (
              <span className="absolute top-1.5 left-1.5 w-2.5 h-2.5 bg-[#C87D20] rounded-full border-2 border-white" />
            )}
          </button>

          {alertsOpen && (
            <div className="absolute left-0 top-[calc(100%+10px)] w-80 bg-white border border-[#E2E4E0] rounded-2xl shadow-xl overflow-hidden z-50">
              <div className="px-4 py-3 bg-[#F5F6F4] border-b border-[#E2E4E0] flex items-center justify-between">
                <span className="text-xs font-black text-[#1C1917]">التنبيهات والإشعارات</span>
                <span className="text-[11px] font-bold text-[#0F5E42]">
                  {alerts.length} مهام
                </span>
              </div>

              {alerts.length === 0 ? (
                <div className="p-6 text-center">
                  <CheckCircle2 className="w-8 h-8 text-[#0F5E42] mx-auto mb-2" />
                  <p className="text-xs font-bold text-[#1C1917]">لا توجد مهام معلقة حالياً</p>
                  <p className="text-[11px] text-[#78716C] mt-0.5">جميع العمليات محدثة بالكامل.</p>
                </div>
              ) : (
                <div className="divide-y divide-[#F1F2EF]">
                  {alerts.map((al) => {
                    const Icon = al.icon;
                    return (
                      <Link
                        key={al.id}
                        to={al.path}
                        onClick={() => setAlertsOpen(false)}
                        className="flex items-start gap-3 p-3.5 hover:bg-[#F5F6F4] transition-colors"
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${al.tone}`}>
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-[#1C1917]">{al.title}</p>
                          <p className="text-[11px] text-[#78716C] mt-0.5 leading-snug">{al.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0F5E42]/10 border border-[#0F5E42]/20">
          <ShieldCheck size={16} className="text-[#0F5E42]" />
          <span className="text-xs font-black text-[#0F5E42]">صلاحية المدير</span>
        </div>
      </div>
    </header>
  );
}
