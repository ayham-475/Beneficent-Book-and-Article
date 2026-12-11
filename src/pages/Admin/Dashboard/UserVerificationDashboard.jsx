import React, { useEffect, useState, useCallback } from 'react';
import {
  Mail,
  Calendar,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  FileText,
  CreditCard,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { api } from '../../../services/apiClient';
import { useToast } from '../../../App/Public/Contexts/ToastContext';
import {
  fetchAdminDataset,
  mergeUsersWithProfiles,
  recordAdminAudit,
} from '../adminService';

export default function UserVerificationDashboard() {
  const location = useLocation();
  const { toast } = useToast();

  const [allUsers, setAllUsers] = useState([]);
  const [rawUsers, setRawUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(location.state?.profile || null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [showRevisionModal, setShowRevisionModal] = useState(false);
  const [adminNote, setAdminNote] = useState('');

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminDataset();
      setRawUsers(data.users);
      const merged = mergeUsersWithProfiles(data.users, data.profiles, data.contents);
      setAllUsers(merged);

      setSelectedUser((prev) => {
        if (prev) {
          const found = merged.find((u) => String(u.user_id) === String(prev.user_id));
          return found || prev;
        }
        return merged.find((u) => !u.is_active) || merged[0] || null;
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  const handleDecision = async (activate, customNote = '') => {
    if (!selectedUser) return;
    setSubmitting(true);
    try {
      const raw = rawUsers.find((r) => String(r.id) === String(selectedUser.user_id)) || {};
      await api
        .put(`/rest/Users/${selectedUser.user_id}`, {
          ...raw,
          username: selectedUser.username,
          email: selectedUser.email,
          is_active: activate,
          is_staff: selectedUser.is_staff,
        })
        .catch(() => null);

      setAllUsers((prev) =>
        prev.map((u) =>
          String(u.user_id) === String(selectedUser.user_id)
            ? { ...u, is_active: activate }
            : u
        )
      );
      setSelectedUser((prev) => (prev ? { ...prev, is_active: activate } : null));

      if (customNote) {
        recordAdminAudit('طلب تعديل بيانات مستخدم', `${selectedUser.display_name}: ${customNote}`, 'warning');
        toast.warning(`تم إرسال ملاحظة التعديل لحساب "${selectedUser.display_name}".`);
      } else if (activate) {
        recordAdminAudit('اعتماد وتفعيل حساب', selectedUser.display_name, 'success');
        toast.success(`تم اعتماد وتفعيل حساب "${selectedUser.display_name}" بنجاح.`);
      } else {
        recordAdminAudit('رفض / إيقاف حساب', selectedUser.display_name, 'danger');
        toast.info(`تم إيقاف حساب "${selectedUser.display_name}".`);
      }

      setAdminNote('');
      setShowRevisionModal(false);
    } catch {
      toast.error('تعذر تنفيذ الإجراء، يرجى المحاولة لاحقاً.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && !selectedUser) {
    return (
      <div className="p-12 text-center text-sm font-bold text-[#78716C]">
        جاري تحميل بيانات التوثيق...
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* شريط العنوان واختيار المستخدم */}
      <div className="bg-white border border-[#E2E4E0] rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#0F5E42]/10 border border-[#0F5E42]/20 text-[#0F5E42] flex items-center justify-center shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-black text-[#1C1917]">
                تدقيق وتوثيق الحسابات
              </h1>
              {selectedUser && <StatusBadge active={selectedUser.is_active} />}
            </div>
            <p className="text-xs text-[#78716C] font-semibold mt-0.5">
              مراجعة بيانات الكتّاب والمستخدمين قبل التفعيل الكامل في المنصة
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <select
            value={selectedUser?.user_id || ''}
            onChange={(e) => {
              const chosen = allUsers.find((u) => String(u.user_id) === String(e.target.value));
              if (chosen) setSelectedUser(chosen);
            }}
            className="bg-[#FAFAF9] border border-[#E2E4E0] rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#1C1917] outline-none focus:border-[#0F5E42]"
          >
            {allUsers.map((u) => (
              <option key={u.user_id} value={u.user_id}>
                {u.display_name} ({u.is_active ? 'نشط' : 'بانتظار التفعيل'})
              </option>
            ))}
          </select>

          <Link
            to="/users"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#E2E4E0] text-xs font-extrabold text-[#1C1917]"
          >
            <ArrowRight size={14} />
            <span>قائمة المستخدمين</span>
          </Link>
        </div>
      </div>

      {selectedUser && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* العمود الجانبي: الهوية والإجراءات */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 shadow-xs text-center">
              <img
                src={selectedUser.avatar_url}
                onError={(e) => {
                  e.currentTarget.src = 'https://i.pravatar.cc/150?u=default';
                }}
                alt={selectedUser.display_name}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#F5F6F4] mx-auto mb-3 shadow-sm"
              />
              <h2 className="text-lg font-black text-[#1C1917]">{selectedUser.display_name}</h2>
              <p className="text-xs font-bold text-[#0F5E42] mt-0.5">
                {selectedUser.is_staff ? 'مشرف إداري' : 'عضو / مؤلف بالمنصة'}
              </p>

              <hr className="border-[#F1F2EF] my-5" />

              <div className="space-y-2.5 text-right text-xs">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFAF9] border border-[#E2E4E0]">
                  <Mail size={15} className="text-[#0F5E42] shrink-0" />
                  <span className="font-semibold text-[#1C1917] truncate">
                    {selectedUser.email || selectedUser.username}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFAF9] border border-[#E2E4E0]">
                  <CreditCard size={15} className="text-[#C87D20] shrink-0" />
                  <span className="font-semibold text-[#1C1917] truncate">
                    {selectedUser.payout_method} ({selectedUser.payout_details})
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFAF9] border border-[#E2E4E0]">
                  <Calendar size={15} className="text-[#78716C] shrink-0" />
                  <span className="font-semibold text-[#57534E]">
                    تاريخ التسجيل: {selectedUser.created_at?.split('T')[0]}
                  </span>
                </div>
              </div>
            </div>

            {/* لوحة القرار */}
            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#1C1917]">اتخاذ قرار التحقق</h3>
              <p className="text-xs text-[#78716C] leading-relaxed">
                حدّد الإجراء المناسب بعد مراجعة ملف المستخدم ومحتوياته المنشورة.
              </p>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleDecision(true)}
                className="w-full py-3 rounded-xl bg-[#0F5E42] hover:bg-[#0A4631] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                <span>اعتماد وتفعيل الحساب</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowRevisionModal(true)}
                className="w-full py-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-[#B45309] border border-amber-200 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw size={16} />
                <span>طلب استكمال / تعديل البيانات</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => handleDecision(false)}
                className="w-full py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <XCircle size={16} />
                <span>إيقاف / تعليق الحساب</span>
              </button>
            </div>
          </div>

          {/* العمود الرئيسي: التفاصيل */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 shadow-xs">
              <h3 className="text-sm font-black text-[#1C1917] mb-3">النبذة التعريفية للمستخدم</h3>
              <p className="text-sm text-[#44403C] leading-relaxed bg-[#FAFAF9] p-4 rounded-xl border border-[#E2E4E0]">
                {selectedUser.bio}
              </p>
            </div>

            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 shadow-xs">
              <h3 className="text-sm font-black text-[#1C1917] mb-4">البيانات الأساسية للتدقيق</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DataBox label="الاسم المعروض" value={selectedUser.display_name} />
                <DataBox label="معرف المستخدم" value={`#${selectedUser.user_id}`} />
                <DataBox label="البريد الإلكتروني" value={selectedUser.email || selectedUser.username} />
                <DataBox label="وسيلة استلام الأرباح" value={selectedUser.payout_method} />
                <DataBox label="تفاصيل الدفع" value={selectedUser.payout_details} />
                <DataBox
                  label="حالة الحساب"
                  value={selectedUser.is_active ? 'مفعّل بالكامل' : 'معلق / بانتظار التفعيل'}
                />
              </div>
            </div>

            <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 shadow-xs">
              <h3 className="text-sm font-black text-[#1C1917] mb-4">ملخص النشاط والمحتوى</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAFAF9] border border-[#E2E4E0] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0F5E42]/10 text-[#0F5E42] flex items-center justify-center">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-[#78716C] font-bold">الكتب المرفوعة</p>
                    <p className="text-xl font-black text-[#1C1917]">{selectedUser.booksCount}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAFAF9] border border-[#E2E4E0] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#C87D20]/15 text-[#B45309] flex items-center justify-center">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-[#78716C] font-bold">المقالات المنشورة</p>
                    <p className="text-xl font-black text-[#1C1917]">{selectedUser.articlesCount}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* نافذة طلب تعديل البيانات */}
      {showRevisionModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white border border-[#E2E4E0] w-full max-w-lg rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F2EF] pb-3">
              <h3 className="text-base font-black text-[#1C1917] flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-[#B45309]" />
                <span>طلب تعديل بيانات المستخدم</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowRevisionModal(false)}
                className="text-[#78716C] hover:text-[#1C1917] p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#57534E] leading-relaxed">
              اكتب الملاحظات أو البيانات المطلوب استكمالها من المستخدم ليتم تسجيلها وإيقاف التفعيل لحين التصحيح.
            </p>

            <textarea
              rows={4}
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder="مثال: يرجى استكمال بيانات الحساب البنكي أو توضيح النبذة التعريفية..."
              className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl p-3.5 text-sm text-[#1C1917] outline-none resize-none"
            />

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                disabled={submitting || !adminNote.trim()}
                onClick={() => handleDecision(false, adminNote.trim())}
                className="flex-1 bg-[#C87D20] hover:bg-[#B45309] text-white font-black py-2.5 rounded-xl text-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                إرسال الملاحظات وتعليق الحساب
              </button>
              <button
                type="button"
                onClick={() => setShowRevisionModal(false)}
                className="px-5 bg-[#F5F6F4] hover:bg-[#EAECE8] text-[#1C1917] font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DataBox({ label, value }) {
  return (
    <div className="bg-[#FAFAF9] p-3.5 rounded-xl border border-[#E2E4E0] space-y-1">
      <span className="text-[11px] font-bold text-[#78716C] block">{label}</span>
      <span className="text-sm font-black text-[#1C1917] block truncate">{value || '—'}</span>
    </div>
  );
}

function StatusBadge({ active }) {
  return active ? (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-50 text-[#0F5E42] border border-emerald-200">
      <CheckCircle2 size={12} /> حساب معتمد
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-50 text-[#B45309] border border-amber-200">
      <AlertCircle size={12} /> قيد المراجعة
    </span>
  );
}
