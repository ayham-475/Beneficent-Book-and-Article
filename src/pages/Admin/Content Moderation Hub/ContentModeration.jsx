import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Search,
  RefreshCcw,
  Shield,
  Trash2,
  CreditCard,
  X,
  FileText,
  BookOpen,
  Ban,
  Crown,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { ReviewCard } from './ReviewCard';
import { ModerationStats } from './ModerationStats';
import { api } from '../../../services/apiClient';
import { useToast } from '../../../App/Public/Contexts/ToastContext';
import {
  fetchAdminDataset,
  mergeUsersWithProfiles,
  recordAdminAudit,
} from '../adminService';

const UserManagement = () => {
  const location = useLocation();
  const { toast } = useToast();

  const [entities, setEntities] = useState([]);
  const [rawUsers, setRawUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const loadEntities = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminDataset();
      setRawUsers(data.users);
      const merged = mergeUsersWithProfiles(data.users, data.profiles, data.contents);

      // حساب العوائد من المشتريات لكل كيان
      const compiled = merged.map((u) => {
        const userContentIds = new Set(
          data.contents
            .filter((c) => String(c.user) === String(u.user_id))
            .map((c) => String(c.content_id || c.id))
        );
        const userEarnings = data.purchases
          .filter((p) => userContentIds.has(String(p.content)))
          .reduce((sum, p) => sum + Number(p.author_amount || 0), 0);

        return {
          id: u.user_id,
          profile_id: u.profile_id,
          author: u.display_name,
          cover: u.avatar_url,
          email: u.email || u.username,
          username: u.username,
          is_active: u.is_active,
          is_staff: u.is_staff,
          summary: u.bio,
          earnings: userEarnings,
          booksCount: u.booksCount,
          articlesCount: u.articlesCount,
          payout_method: u.payout_method,
          payout_details: u.payout_details,
          joined: u.created_at?.split('T')[0] || '—',
        };
      });

      setEntities(compiled);

      // إذا أتى من صفحة المستخدمين مع state محدد
      const passedUser = location.state?.user;
      if (passedUser) {
        const matched = compiled.find(
          (e) => String(e.id) === String(passedUser.user_id || passedUser.user)
        );
        if (matched) setSelectedUser(matched);
      }
    } finally {
      setLoading(false);
    }
  }, [location.state]);

  useEffect(() => {
    loadEntities();
  }, [loadEntities]);

  const filteredEntities = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return entities;
    return entities.filter(
      (e) =>
        e.author.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        String(e.id).toLowerCase().includes(q)
    );
  }, [entities, searchTerm]);

  const statsSummary = useMemo(() => {
    return {
      totalCreators: entities.length,
      activeCreators: entities.filter((e) => e.is_active).length,
      totalWorks: entities.reduce((s, e) => s + e.booksCount + e.articlesCount, 0),
      totalVolume: entities.reduce((s, e) => s + e.earnings, 0),
    };
  }, [entities]);

  const updateEntityUser = async (entity, patch, auditMsg, level = 'info') => {
    const raw = rawUsers.find((r) => String(r.id) === String(entity.id)) || {};
    await api
      .put(`/rest/Users/${entity.id}`, {
        ...raw,
        username: entity.username,
        email: entity.email,
        is_active: patch.is_active !== undefined ? patch.is_active : entity.is_active,
        is_staff: patch.is_staff !== undefined ? patch.is_staff : entity.is_staff,
      })
      .catch(() => null);

    setEntities((prev) =>
      prev.map((e) => (String(e.id) === String(entity.id) ? { ...e, ...patch } : e))
    );
    setSelectedUser((prev) =>
      prev && String(prev.id) === String(entity.id) ? { ...prev, ...patch } : prev
    );
    recordAdminAudit(auditMsg, entity.author, level);
    toast.success(`${auditMsg}: ${entity.author}`);
  };

  const handleDeleteEntity = async (entity) => {
    await api.delete(`/rest/Users/${entity.id}`).catch(() => null);
    setEntities((prev) => prev.filter((e) => String(e.id) !== String(entity.id)));
    setSelectedUser(null);
    recordAdminAudit('حذف كيان مستخدم', entity.author, 'danger');
    toast.info(`تم حذف كيان "${entity.author}".`);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* الترويسة */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#0F5E42]/10 border border-[#0F5E42]/20 text-[#0F5E42] flex items-center justify-center">
            <Shield size={22} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#1C1917]">تحليل الكيانات والرقابة</h1>
            <p className="text-xs text-[#78716C] font-semibold">
              مراقبة صناع المحتوى، عوائدهم، وصلاحيات الوصول الخاصة بهم
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث بالاسم أو البريد..."
              className="w-full bg-white border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-2.5 pr-10 pl-4 text-xs sm:text-sm font-semibold text-[#1C1917] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={loadEntities}
            className="p-2.5 bg-white border border-[#E2E4E0] rounded-xl text-[#57534E] hover:text-[#0F5E42] cursor-pointer"
            title="تحديث"
          >
            <RefreshCcw size={17} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* الإحصائيات */}
      <ModerationStats {...statsSummary} />

      {/* قائمة الكيانات */}
      {loading ? (
        <div className="bg-white border border-[#E2E4E0] rounded-2xl p-12 text-center text-sm font-bold text-[#78716C]">
          جاري تحميل بيانات الكيانات...
        </div>
      ) : filteredEntities.length === 0 ? (
        <div className="bg-white border border-[#E2E4E0] rounded-2xl p-12 text-center text-sm font-bold text-[#78716C]">
          لا توجد كيانات مطابقة للبحث.
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5">
          {filteredEntities.map((entity) => (
            <div key={entity.id} onClick={() => setSelectedUser(entity)}>
              <ReviewCard item={entity} isSelected={selectedUser?.id === entity.id} />
            </div>
          ))}
        </div>
      )}

      {/* اللوحة الجانبية لتفاصيل الكيان */}
      <AnimatePresence>
        {selectedUser && (
          <>
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedUser(null)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs z-[130]"
            />

            <Motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 left-0 w-full sm:w-[440px] bg-white border-r border-[#E2E4E0] z-[140] shadow-2xl flex flex-col"
            >
              <div className="p-5 border-b border-[#E2E4E0] flex justify-between items-center bg-[#FAFAF9]">
                <span className="text-xs font-black text-[#0F5E42]">ملف الكيان الإداري</span>
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  className="p-1.5 hover:bg-[#EAECE8] rounded-xl text-[#57534E] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="text-center">
                  <div className="relative inline-block mb-3">
                    <img
                      src={selectedUser.cover}
                      onError={(e) => {
                        e.currentTarget.src = 'https://i.pravatar.cc/150?u=default';
                      }}
                      className="w-20 h-20 rounded-2xl object-cover border border-[#E2E4E0]"
                      alt={selectedUser.author}
                    />
                    <span className="absolute -bottom-1 -left-1 bg-[#0F5E42] text-white p-1 rounded-lg border-2 border-white">
                      <CheckCircle2 size={12} />
                    </span>
                  </div>
                  <h3 className="font-black text-xl text-[#1C1917]">{selectedUser.author}</h3>
                  <p className="text-xs text-[#78716C] mt-0.5">
                    {selectedUser.email} • تاريخ الانضمام: {selectedUser.joined}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#FAFAF9] p-3.5 rounded-xl border border-[#E2E4E0] text-center">
                    <FileText size={16} className="text-[#C87D20] mx-auto mb-1" />
                    <p className="text-lg font-black text-[#1C1917]">{selectedUser.articlesCount}</p>
                    <p className="text-[11px] font-bold text-[#78716C]">مقالات</p>
                  </div>
                  <div className="bg-[#FAFAF9] p-3.5 rounded-xl border border-[#E2E4E0] text-center">
                    <BookOpen size={16} className="text-[#0F5E42] mx-auto mb-1" />
                    <p className="text-lg font-black text-[#1C1917]">{selectedUser.booksCount}</p>
                    <p className="text-[11px] font-bold text-[#78716C]">كتب</p>
                  </div>
                </div>

                <div className="bg-[#FAFAF9] border border-[#E2E4E0] rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-[#0F5E42]">
                    <CreditCard size={16} />
                    <h4 className="text-xs font-black">المحفظة والتحويلات</h4>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#78716C]">إجمالي الأرباح الصافية</span>
                    <span className="text-xl font-black text-[#0F5E42]">
                      ${selectedUser.earnings.toFixed(2)}
                    </span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-[#E2E4E0] flex justify-between text-xs">
                    <span className="font-bold text-[#1C1917]">{selectedUser.payout_method}</span>
                    <span className="text-[#78716C] truncate max-w-[180px]">
                      {selectedUser.payout_details}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-black text-[#78716C]">إجراءات الصلاحيات والحالة</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateEntityUser(
                          selectedUser,
                          { is_staff: !selectedUser.is_staff },
                          selectedUser.is_staff ? 'سحب صلاحية الإشراف' : 'ترقية لمشرف إداري'
                        )
                      }
                      className="py-3 px-3 rounded-xl bg-[#141E1B] hover:bg-[#0F5E42] text-white font-black text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Crown size={15} className="text-[#FDE68A]" />
                      <span>{selectedUser.is_staff ? 'سحب الإشراف' : 'ترقية لمشرف'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateEntityUser(
                          selectedUser,
                          { is_active: true },
                          'تنشيط حساب الكيان',
                          'success'
                        )
                      }
                      className="py-3 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#0F5E42] border border-emerald-200 font-black text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <UserCheck size={15} />
                      <span>تنشيط الحساب</span>
                    </button>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateEntityUser(
                          selectedUser,
                          { is_active: false },
                          'تجميد مؤقت للكيان',
                          'warning'
                        )
                      }
                      className="flex-1 py-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-[#B45309] border border-amber-200 font-black text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Ban size={15} />
                      <span>تجميد مؤقت</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteEntity(selectedUser)}
                      className="px-4 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-black text-xs flex items-center justify-center cursor-pointer"
                      title="حذف الحساب"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserManagement;
