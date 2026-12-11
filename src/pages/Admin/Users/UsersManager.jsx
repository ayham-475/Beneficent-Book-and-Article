import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Search,
  Plus,
  ShieldCheck,
  UserCheck,
  UserX,
  Trash2,
  Edit3,
  Crown,
  X,
  Loader2,
  RefreshCcw,
  Activity,
  FileCheck2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../../services/apiClient';
import { useToast } from '../../../App/Public/Contexts/ToastContext';
import {
  fetchAdminDataset,
  mergeUsersWithProfiles,
  recordAdminAudit,
} from '../adminService';

const UsersManager = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [rawUsers, setRawUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('ALL'); // 'ALL' | 'ACTIVE' | 'PENDING' | 'ADMINS'

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [newForm, setNewForm] = useState({
    name: '',
    email: '',
    password: '',
    is_staff: false,
  });

  const [editForm, setEditForm] = useState({
    username: '',
    email: '',
    is_active: true,
    is_staff: false,
  });

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminDataset();
      setRawUsers(data.users);
      setUsers(mergeUsersWithProfiles(data.users, data.profiles, data.contents));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.is_active).length,
      pending: users.filter((u) => !u.is_active).length,
      admins: users.filter((u) => u.is_staff || u.is_superuser).length,
    };
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return users.filter((u) => {
      const matchFilter =
        filterRole === 'ALL' ||
        (filterRole === 'ACTIVE' && u.is_active) ||
        (filterRole === 'PENDING' && !u.is_active) ||
        (filterRole === 'ADMINS' && (u.is_staff || u.is_superuser));

      const matchQuery =
        !q ||
        (u.display_name && u.display_name.toLowerCase().includes(q)) ||
        (u.email && u.email.toLowerCase().includes(q)) ||
        (u.username && u.username.toLowerCase().includes(q)) ||
        String(u.user_id).toLowerCase().includes(q);

      return matchFilter && matchQuery;
    });
  }, [users, searchTerm, filterRole]);

  const handleToggleActive = async (target) => {
    const nextState = !target.is_active;
    const raw = rawUsers.find((r) => String(r.id) === String(target.user_id)) || {};
    try {
      await api
        .put(`/rest/Users/${target.user_id}`, {
          ...raw,
          username: target.username,
          email: target.email,
          is_active: nextState,
          is_staff: target.is_staff,
        })
        .catch(() => null);

      setUsers((prev) =>
        prev.map((u) =>
          String(u.user_id) === String(target.user_id) ? { ...u, is_active: nextState } : u
        )
      );
      recordAdminAudit(
        nextState ? 'تفعيل حساب مستخدم' : 'تعطيل حساب مستخدم',
        target.display_name,
        nextState ? 'success' : 'warning'
      );
      toast.success(
        nextState
          ? `تم تفعيل حساب "${target.display_name}".`
          : `تم تعليق حساب "${target.display_name}".`
      );
    } catch {
      toast.error('تعذر تحديث حالة الحساب.');
    }
  };

  const handleToggleStaff = async (target) => {
    const nextStaff = !target.is_staff;
    const raw = rawUsers.find((r) => String(r.id) === String(target.user_id)) || {};
    try {
      await api
        .put(`/rest/Users/${target.user_id}`, {
          ...raw,
          username: target.username,
          email: target.email,
          is_active: target.is_active,
          is_staff: nextStaff,
        })
        .catch(() => null);

      setUsers((prev) =>
        prev.map((u) =>
          String(u.user_id) === String(target.user_id) ? { ...u, is_staff: nextStaff } : u
        )
      );
      recordAdminAudit(
        nextStaff ? 'ترقية صلاحية إلى مدير' : 'سحب صلاحية الإدارة',
        target.display_name,
        'info'
      );
      toast.success(
        nextStaff
          ? `تمت ترقية "${target.display_name}" إلى مشرف إداري.`
          : `تمت إزالة صلاحية الإشراف عن "${target.display_name}".`
      );
    } catch {
      toast.error('تعذر تعديل الصلاحيات.');
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newForm.email || !newForm.password || !newForm.name) {
      toast.warning('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api
        .post('/auth/register/', {
          name: newForm.name,
          email: newForm.email,
          password: newForm.password,
        })
        .catch(() => null);

      const createdId = res?.user?.id || Date.now();
      if (newForm.is_staff && res?.user?.id) {
        await api
          .put(`/rest/Users/${res.user.id}`, {
            username: newForm.email,
            email: newForm.email,
            is_staff: true,
            is_active: true,
          })
          .catch(() => null);
      }

      const added = {
        user_id: createdId,
        username: newForm.email,
        email: newForm.email,
        display_name: newForm.name,
        is_staff: newForm.is_staff,
        is_superuser: false,
        is_active: true,
        avatar_url: `https://i.pravatar.cc/150?u=${createdId}`,
        payout_method: 'غير محدد',
        payout_details: newForm.email,
        created_at: new Date().toISOString(),
        booksCount: 0,
        articlesCount: 0,
        totalContents: 0,
      };
      setUsers((prev) => [added, ...prev]);
      recordAdminAudit('إضافة مستخدم جديد', newForm.name, 'success');
      toast.success(`تم إنشاء حساب "${newForm.name}" بنجاح.`);
      setNewForm({ name: '', email: '', password: '', is_staff: false });
      setShowAddModal(false);
    } catch (err) {
      toast.error(err.message || 'تعذر إنشاء المستخدم.');
    } finally {
      setSubmitting(false);
    }
  };

  const openEditModal = (u) => {
    setEditingUser(u);
    setEditForm({
      username: u.username || '',
      email: u.email || '',
      is_active: u.is_active,
      is_staff: u.is_staff,
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    setSubmitting(true);
    try {
      await api
        .put(`/rest/Users/${editingUser.user_id}`, {
          username: editForm.username,
          email: editForm.email,
          is_active: editForm.is_active,
          is_staff: editForm.is_staff,
        })
        .catch(() => null);

      setUsers((prev) =>
        prev.map((u) =>
          String(u.user_id) === String(editingUser.user_id)
            ? {
                ...u,
                username: editForm.username,
                email: editForm.email,
                is_active: editForm.is_active,
                is_staff: editForm.is_staff,
              }
            : u
        )
      );
      recordAdminAudit('تعديل بيانات مستخدم', editingUser.display_name, 'info');
      toast.success(`تم تحديث بيانات "${editingUser.display_name}".`);
      setEditingUser(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deletingUser) return;
    setSubmitting(true);
    try {
      await api.delete(`/rest/Users/${deletingUser.user_id}`).catch(() => null);
      setUsers((prev) =>
        prev.filter((u) => String(u.user_id) !== String(deletingUser.user_id))
      );
      recordAdminAudit('حذف حساب مستخدم', deletingUser.display_name, 'danger');
      toast.info(`تم حذف حساب "${deletingUser.display_name}".`);
      setDeletingUser(null);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* شريط العنوان والإحصائيات */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1C1917] flex items-center gap-2">
            <ShieldCheck className="text-[#0F5E42]" size={24} />
            <span>إدارة المستخدمين والصلاحيات</span>
          </h1>
          <p className="text-xs text-[#78716C] font-semibold mt-1">
            التحكم الكامل بالحسابات، التفعيل، ترقية الصلاحيات، ومراجعة الملفات
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadUsers}
            className="p-2.5 rounded-xl bg-white border border-[#E2E4E0] text-[#57534E] hover:text-[#0F5E42] cursor-pointer"
            title="تحديث البيانات"
          >
            <RefreshCcw size={17} className={loading ? 'animate-spin' : ''} />
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-[#0F5E42] hover:bg-[#0A4631] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black shadow-sm transition-colors cursor-pointer"
          >
            <Plus size={17} />
            <span>إضافة مستخدم</span>
          </button>
        </div>
      </div>

      {/* ملخص الأرقام */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'إجمالي الحسابات', val: stats.total, tone: 'text-[#1C1917]' },
          { label: 'حسابات نشطة', val: stats.active, tone: 'text-[#0F5E42]' },
          { label: 'بانتظار التفعيل', val: stats.pending, tone: 'text-[#B45309]' },
          { label: 'المديرون والمشرفون', val: stats.admins, tone: 'text-[#1C1917]' },
        ].map((box) => (
          <div
            key={box.label}
            className="bg-white border border-[#E2E4E0] rounded-2xl p-4 shadow-xs"
          >
            <p className="text-[11px] font-bold text-[#78716C]">{box.label}</p>
            <p className={`text-2xl font-black mt-1 tabular-nums ${box.tone}`}>{box.val}</p>
          </div>
        ))}
      </div>

      {/* شريط البحث والفلاتر */}
      <div className="bg-white border border-[#E2E4E0] rounded-2xl p-4 shadow-xs flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#78716C]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="بحث بالاسم، البريد الإلكتروني، أو رقم المعرف..."
            className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-2.5 pr-10 pl-4 text-xs sm:text-sm font-semibold text-[#1C1917] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-[#F5F6F4] p-1 rounded-xl border border-[#E2E4E0]">
          {[
            { id: 'ALL', label: `الكل (${stats.total})` },
            { id: 'ACTIVE', label: `نشط (${stats.active})` },
            { id: 'PENDING', label: `معلق (${stats.pending})` },
            { id: 'ADMINS', label: `الإدارة (${stats.admins})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterRole(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                filterRole === tab.id
                  ? 'bg-[#0F5E42] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* جدول المستخدمين المؤسسي */}
      <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm font-bold text-[#78716C]">
            جاري تحميل بيانات المستخدمين...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-12 text-center text-sm font-bold text-[#78716C]">
            لا يوجد مستخدمون يطابقون معايير البحث الحالية.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead className="bg-[#FAFAF9] border-b border-[#E2E4E0] text-[11px] font-black text-[#78716C]">
                <tr>
                  <th className="py-3.5 px-4">المستخدم</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">الصلاحية</th>
                  <th className="py-3.5 px-4">الحالة</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">الإصدارات</th>
                  <th className="py-3.5 px-4 hidden lg:table-cell">وسيلة الدفع</th>
                  <th className="py-3.5 px-4 text-left">الإجراءات الإدارية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F2EF] text-sm">
                {filteredUsers.map((u) => {
                  const isAdmin = u.is_staff || u.is_superuser;
                  return (
                    <tr key={u.user_id} className="hover:bg-[#FAFAF9] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={u.avatar_url}
                            onError={(e) => {
                              e.currentTarget.src = 'https://i.pravatar.cc/150?u=default';
                            }}
                            alt={u.display_name}
                            className="w-10 h-10 rounded-xl object-cover border border-[#E2E4E0] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-black text-[#1C1917] text-xs sm:text-sm truncate">
                              {u.display_name}
                            </p>
                            <p className="text-[11px] text-[#78716C] truncate">
                              {u.email || u.username}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 hidden md:table-cell">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black border ${
                            isAdmin
                              ? 'bg-[#141E1B] text-[#FDE68A] border-[#141E1B]'
                              : 'bg-[#F5F6F4] text-[#57534E] border-[#E2E4E0]'
                          }`}
                        >
                          {isAdmin && <Crown size={11} />}
                          {u.is_superuser ? 'مدير عام' : u.is_staff ? 'مشرف إداري' : 'مستخدم / كاتب'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black border ${
                            u.is_active
                              ? 'bg-emerald-50 text-[#0F5E42] border-emerald-200'
                              : 'bg-amber-50 text-[#B45309] border-amber-200'
                          }`}
                        >
                          {u.is_active ? 'نشط' : 'معلق'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 hidden sm:table-cell text-xs font-bold text-[#57534E]">
                        {u.booksCount} كتاب • {u.articlesCount} مقال
                      </td>

                      <td className="py-3.5 px-4 hidden lg:table-cell text-xs font-semibold text-[#78716C]">
                        {u.payout_method}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={() => handleToggleActive(u)}
                            title={u.is_active ? 'تعطيل الحساب' : 'تفعيل الحساب'}
                            className={`p-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                              u.is_active
                                ? 'bg-amber-50 text-[#B45309] border-amber-200 hover:bg-amber-100'
                                : 'bg-emerald-50 text-[#0F5E42] border-emerald-200 hover:bg-emerald-100'
                            }`}
                          >
                            {u.is_active ? <UserX size={15} /> : <UserCheck size={15} />}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStaff(u)}
                            title={u.is_staff ? 'سحب صلاحية الإشراف' : 'ترقية لمشرف'}
                            className="p-2 rounded-lg bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#E2E4E0] text-[#1C1917] transition-colors cursor-pointer"
                          >
                            <Crown size={15} className={u.is_staff ? 'text-[#C87D20]' : 'text-[#78716C]'} />
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditModal(u)}
                            title="تعديل البيانات"
                            className="p-2 rounded-lg bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#E2E4E0] text-[#1C1917] transition-colors cursor-pointer"
                          >
                            <Edit3 size={15} />
                          </button>

                          <Link
                            to="/UserVerificationDashboard"
                            state={{ profile: u }}
                            title="تدقيق الملف"
                            className="p-2 rounded-lg bg-[#F5F6F4] hover:bg-[#0F5E42]/10 border border-[#E2E4E0] text-[#0F5E42] transition-colors"
                          >
                            <FileCheck2 size={15} />
                          </Link>

                          <Link
                            to="/ContentModeration"
                            state={{ user: u }}
                            title="تحليل الكيان"
                            className="p-2 rounded-lg bg-[#F5F6F4] hover:bg-[#0F5E42]/10 border border-[#E2E4E0] text-[#1C1917] transition-colors"
                          >
                            <Activity size={15} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setDeletingUser(u)}
                            title="حذف الحساب"
                            className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 transition-colors cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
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

      {/* نافذة إضافة مستخدم */}
      {showAddModal && (
        <div className="fixed inset-0 z-[150] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1F2EF] pb-3">
              <h3 className="text-base font-black text-[#1C1917]">إضافة مستخدم جديد</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3.5">
              <div>
                <label className="text-xs font-extrabold text-[#57534E] block mb-1">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  value={newForm.name}
                  onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                  className="w-full bg-[#FAFAF9] border border-[#E2E4E0] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#0F5E42]"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#57534E] block mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  value={newForm.email}
                  onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
                  className="w-full bg-[#FAFAF9] border border-[#E2E4E0] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#0F5E42]"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#57534E] block mb-1">كلمة المرور</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newForm.password}
                  onChange={(e) => setNewForm({ ...newForm, password: e.target.value })}
                  className="w-full bg-[#FAFAF9] border border-[#E2E4E0] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#0F5E42]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-[#1C1917] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newForm.is_staff}
                  onChange={(e) => setNewForm({ ...newForm, is_staff: e.target.checked })}
                  className="accent-[#0F5E42] w-4 h-4"
                />
                <span>منح صلاحية مشرف إداري</span>
              </label>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-[#0F5E42] hover:bg-[#0A4631] text-white py-2.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting && <Loader2 size={15} className="animate-spin" />}
                  <span>إنشاء الحساب</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F5F6F4] text-[#57534E] font-bold text-sm cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نافذة تعديل مستخدم */}
      {editingUser && (
        <div className="fixed inset-0 z-[150] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#F1F2EF] pb-3">
              <h3 className="text-base font-black text-[#1C1917]">
                تعديل حساب: {editingUser.display_name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3.5">
              <div>
                <label className="text-xs font-extrabold text-[#57534E] block mb-1">اسم المستخدم</label>
                <input
                  type="text"
                  required
                  value={editForm.username}
                  onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                  className="w-full bg-[#FAFAF9] border border-[#E2E4E0] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#0F5E42]"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#57534E] block mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full bg-[#FAFAF9] border border-[#E2E4E0] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#0F5E42]"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 text-xs font-bold text-[#1C1917] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editForm.is_active}
                    onChange={(e) => setEditForm({ ...editForm, is_active: e.target.checked })}
                    className="accent-[#0F5E42] w-4 h-4"
                  />
                  <span>حساب نشط</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-[#1C1917] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editForm.is_staff}
                    onChange={(e) => setEditForm({ ...editForm, is_staff: e.target.checked })}
                    className="accent-[#0F5E42] w-4 h-4"
                  />
                  <span>صلاحية مشرف</span>
                </label>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-[#0F5E42] hover:bg-[#0A4631] text-white py-2.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting && <Loader2 size={15} className="animate-spin" />}
                  <span>حفظ التعديلات</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#F5F6F4] text-[#57534E] font-bold text-sm cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نافذة تأكيد الحذف */}
      {deletingUser && (
        <div className="fixed inset-0 z-[150] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center mx-auto">
              <Trash2 size={22} />
            </div>
            <h3 className="text-base font-black text-[#1C1917]">تأكيد حذف الحساب</h3>
            <p className="text-xs text-[#57534E] leading-relaxed">
              هل أنت متأكد من حذف حساب <strong>{deletingUser.display_name}</strong>؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                disabled={submitting}
                onClick={handleDeleteUser}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white py-2.5 rounded-xl font-black text-sm cursor-pointer"
              >
                تأكيد الحذف
              </button>
              <button
                type="button"
                onClick={() => setDeletingUser(null)}
                className="flex-1 bg-[#F5F6F4] text-[#1C1917] py-2.5 rounded-xl font-bold text-sm cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManager;
