import React from 'react';
import { RefreshCcw, ShieldAlert, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const RecentUsers = ({ users = [], loading = false, onRefresh, onQuickActivate }) => {
  // إعطاء الأولوية للحسابات التي تحتاج تفعيل ثم أحدث المستخدمين
  const prioritized = [...users].sort((a, b) => {
    if (a.is_active !== b.is_active) return a.is_active ? 1 : -1;
    return new Date(b.created_at) - new Date(a.created_at);
  }).slice(0, 6);

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs flex flex-col h-full overflow-hidden">
      <div className="px-5 py-4 border-b border-[#E2E4E0] flex items-center justify-between bg-[#FAFAF9]">
        <div>
          <h3 className="text-sm sm:text-base font-black text-[#1C1917]">
            طلبات التوثيق والحسابات الحديثة
          </h3>
          <p className="text-[11px] text-[#78716C] font-semibold mt-0.5">
            مراجعة سريعة لتفعيل الحسابات الجديدة
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          title="تحديث القائمة"
          className="p-2 rounded-xl bg-white border border-[#E2E4E0] text-[#57534E] hover:text-[#0F5E42] transition-colors cursor-pointer"
        >
          <RefreshCcw size={15} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="flex-1 divide-y divide-[#F1F2EF] overflow-y-auto max-h-[420px]">
        {loading ? (
          <div className="p-8 text-center text-xs font-bold text-[#78716C]">
            جاري تحميل بيانات الحسابات...
          </div>
        ) : prioritized.length === 0 ? (
          <div className="p-8 text-center text-xs font-bold text-[#78716C]">
            لا توجد حسابات مسجلة حالياً
          </div>
        ) : (
          prioritized.map((u) => (
            <div
              key={u.user_id}
              className="p-4 flex items-center justify-between gap-3 hover:bg-[#F5F6F4]/70 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={u.avatar_url}
                  onError={(e) => {
                    e.currentTarget.src = 'https://i.pravatar.cc/150?u=default';
                  }}
                  alt={u.display_name}
                  className="w-10 h-10 rounded-xl object-cover border border-[#E2E4E0] shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs sm:text-sm font-black text-[#1C1917] truncate">
                      {u.display_name}
                    </p>
                    {!u.is_active ? (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-[#B45309] bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded-md shrink-0">
                        <ShieldAlert size={10} /> معلق
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-[#0F5E42] bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md shrink-0">
                        <CheckCircle2 size={10} /> نشط
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#78716C] truncate mt-0.5">{u.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {!u.is_active && onQuickActivate && (
                  <button
                    type="button"
                    onClick={() => onQuickActivate(u)}
                    className="px-2.5 py-1.5 rounded-lg bg-[#0F5E42] hover:bg-[#0A4631] text-white text-[11px] font-black transition-colors cursor-pointer"
                  >
                    تفعيل
                  </button>
                )}
                <Link
                  to="/UserVerificationDashboard"
                  state={{ profile: u }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#E2E4E0] text-[#1C1917] text-[11px] font-extrabold transition-colors"
                >
                  تدقيق
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3.5 bg-[#FAFAF9] border-t border-[#E2E4E0]">
        <Link
          to="/users"
          className="w-full py-2 rounded-xl bg-white hover:bg-[#F5F6F4] border border-[#E2E4E0] text-xs font-black text-[#0F5E42] flex items-center justify-center gap-1.5 transition-colors"
        >
          <span>إدارة كافة المستخدمين</span>
          <ArrowLeft size={14} />
        </Link>
      </div>
    </div>
  );
};

export default RecentUsers;
