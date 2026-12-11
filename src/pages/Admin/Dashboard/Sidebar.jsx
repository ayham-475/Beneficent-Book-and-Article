import React, { useState, useEffect, useContext } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Users,
  DollarSign,
  LogOut,
  Settings,
  LayoutDashboard,
  Menu,
  X,
  ShieldCheck,
  Activity,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../../features/auth/auther';
import LogoutModal from '../../../features/auth/LogoutModal';
import { fetchAdminDataset, getPlatformSettings } from '../adminService';

const Sidebar = ({ isMobileOpen: externalOpen, setIsMobileOpen: setExternalOpen }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isMobileOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  const setIsMobileOpen = setExternalOpen || setInternalOpen;

  const { user, logout } = useContext(AuthContext);
  const [showLogout, setShowLogout] = useState(false);
  const [adminProfile, setAdminProfile] = useState(null);
  const [pendingCounts, setPendingCounts] = useState({ content: 0, users: 0 });
  const location = useLocation();
  const settings = getPlatformSettings();

  useEffect(() => {
    let mounted = true;
    const loadSidebarMeta = async () => {
      try {
        const data = await fetchAdminDataset();
        if (!mounted) return;
        const prof = data.profiles.find((p) => String(p.user) === String(user?.id));
        if (prof) setAdminProfile(prof);

        const pendingContent = data.contents.filter((c) => c.status !== 'PUBLISHED').length;
        const pendingUsers = data.users.filter((u) => u.is_active === false).length;
        setPendingCounts({ content: pendingContent, users: pendingUsers });
      } catch {
        // ignore
      }
    };
    loadSidebarMeta();
    return () => {
      mounted = false;
    };
  }, [user?.id, location.pathname]);

  const menuItems = [
    {
      id: 'dashboard',
      icon: LayoutDashboard,
      label: 'لوحة القيادة',
      path: '/dashboard',
    },
    {
      id: 'content',
      icon: FileText,
      label: 'مراجعة المحتوى',
      path: '/content',
      badge: pendingCounts.content > 0 ? pendingCounts.content : null,
    },
    {
      id: 'users',
      icon: Users,
      label: 'إدارة المستخدمين',
      path: '/users',
    },
    {
      id: 'verification',
      icon: ShieldCheck,
      label: 'توثيق الحسابات',
      path: '/UserVerificationDashboard',
      badge: pendingCounts.users > 0 ? pendingCounts.users : null,
    },
    {
      id: 'moderation',
      icon: Activity,
      label: 'تحليل الكيانات',
      path: '/ContentModeration',
    },
    {
      id: 'finance',
      icon: DollarSign,
      label: 'الإدارة المالية',
      path: '/FinanceManager',
    },
    {
      id: 'settings',
      icon: Settings,
      label: 'إعدادات النظام',
      path: '/SettingsManager',
    },
  ];

  const displayName =
    adminProfile?.display_name || user?.first_name || user?.name || user?.username || 'مدير المنصة';
  const avatarSrc = adminProfile?.avatar_url || 'https://i.pravatar.cc/150?u=admin1';

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#141E1B] text-[#FAF8F5] select-none">
      {/* رأس القائمة: شعار المؤسسة */}
      <div className="h-20 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link
          to="/dashboard"
          onClick={() => setIsMobileOpen(false)}
          className="flex items-center gap-3 min-w-0"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0F5E42] border border-[#C87D20]/40 flex items-center justify-center shadow-md shrink-0">
            <BookOpen className="w-5 h-5 text-[#FDE68A]" />
          </div>
          <div className="min-w-0">
            <span className="text-sm font-black text-white block truncate">
              {settings.platformName?.split(' ').slice(0, 2).join(' ') || 'منصة اليعري'}
            </span>
            <span className="text-[11px] font-bold text-[#FDE68A]/85 block">
              الإدارة التنفيذية
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10"
          aria-label="إغلاق القائمة"
        >
          <X size={20} />
        </button>
      </div>

      {/* روابط التنقل الإدارية */}
      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto no-scrollbar">
        <p className="px-3 text-[10px] font-extrabold text-stone-400 uppercase tracking-wider mb-2">
          الوحدات الإدارية
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                isActive
                  ? 'bg-[#0F5E42] text-white shadow-md shadow-[#0F5E42]/25'
                  : 'text-stone-300 hover:bg-white/8 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  size={18}
                  className={isActive ? 'text-[#FDE68A] shrink-0' : 'text-stone-400 shrink-0'}
                />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge !== null && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                    isActive
                      ? 'bg-[#FDE68A] text-[#1C1917]'
                      : 'bg-[#C87D20] text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-stone-300 hover:bg-white/8 hover:text-[#FDE68A] transition-colors"
          >
            <span>معاينة المتجر العام</span>
            <ExternalLink size={14} />
          </Link>
        </div>
      </nav>

      {/* بطاقة المدير السفلي */}
      <div className="p-4 border-t border-white/10 bg-black/20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <img
              src={avatarSrc}
              onError={(e) => {
                e.currentTarget.src = 'https://i.pravatar.cc/150?u=admin1';
              }}
              className="w-10 h-10 rounded-xl object-cover border border-white/20"
              alt={displayName}
            />
            <span className="absolute -bottom-0.5 -left-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#141E1B] rounded-full" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-white truncate">{displayName}</p>
            <p className="text-[10px] text-[#FDE68A] font-bold">مدير النظام الأعلى</p>
          </div>

          <button
            type="button"
            onClick={() => setShowLogout(true)}
            title="تسجيل الخروج"
            aria-label="تسجيل الخروج"
            className="p-2 rounded-xl text-stone-300 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>

      <LogoutModal
        isOpen={showLogout}
        onClose={() => setShowLogout(false)}
        onConfirm={logout}
      />
    </div>
  );

  return (
    <>
      {/* زر القائمة للجوال والتابلت يظهر فقط إذا لم يتم تمرير تحكم خارجي */}
      {externalOpen === undefined && (
        <div className="lg:hidden fixed bottom-5 left-5 z-[120]">
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-3.5 bg-[#0F5E42] text-white rounded-2xl shadow-xl border border-[#C87D20]/40 active:scale-95 transition-transform cursor-pointer"
            aria-label="قائمة الإدارة"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      )}

      {/* القائمة الثابتة على الشاشات الكبيرة */}
      <aside className="hidden lg:block w-64 shrink-0 border-l border-[#E2E4E0] h-screen sticky top-0 z-30">
        {SidebarContent}
      </aside>

      {/* الدرج المنبثق للجوال والتابلت */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[110] lg:hidden"
            />
            <Motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="fixed inset-y-0 right-0 w-72 z-[120] lg:hidden shadow-2xl"
            >
              {SidebarContent}
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
