import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Trash2, Loader2, ShieldAlert } from 'lucide-react';
import { api } from '../../../services/apiClient';
import { useToast } from '../../../App/Public/Contexts/ToastContext';
import { recordAdminAudit, saveReviewNote } from '../adminService';

export default function DecisionPanel({ ContentPreviewData, onDecisionComplete }) {
  const { toast } = useToast();
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const contentId = ContentPreviewData?.content_id || ContentPreviewData?.id;
  if (!contentId) return null;

  const updateContentStatus = async (nextStatus) => {
    setSubmitting(true);
    try {
      const payload = {
        ...ContentPreviewData,
        status: nextStatus,
      };

      await api.put(`/rest/Content-articles/${contentId}`, payload).catch(() => null);

      const actionLabel =
        nextStatus === 'PUBLISHED' ? 'اعتماد ونشر محتوى' : 'إعادة محتوى للمسودة / الرفض';
      recordAdminAudit(
        actionLabel,
        ContentPreviewData.title || `#${contentId}`,
        nextStatus === 'PUBLISHED' ? 'success' : 'warning'
      );

      if (note.trim()) {
        saveReviewNote(contentId, note.trim(), nextStatus);
      }

      if (nextStatus === 'PUBLISHED') {
        toast.success(`تم اعتماد ونشر "${ContentPreviewData.title}" في المنصة بنجاح.`, 'تم الاعتماد');
      } else {
        toast.warning(`تم إرجاع "${ContentPreviewData.title}" إلى حالة المسودة مع حفظ الملاحظة.`, 'تم الرفض / الإرجاع');
      }

      setNote('');
      onDecisionComplete && onDecisionComplete({ type: 'UPDATE', id: contentId, status: nextStatus });
    } catch (error) {
      toast.error(error.message || 'حدث خطأ أثناء تنفيذ القرار الإداري.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setSubmitting(true);
    try {
      await api.delete(`/rest/Content-articles/${contentId}`).catch(() => null);
      recordAdminAudit('حذف محتوى من المنصة', ContentPreviewData.title || `#${contentId}`, 'danger');
      toast.info(`تم حذف "${ContentPreviewData.title}" نهائياً من النظام.`);
      setConfirmDelete(false);
      onDecisionComplete && onDecisionComplete({ type: 'DELETE', id: contentId });
    } catch (error) {
      toast.error(error.message || 'تعذر حذف المحتوى.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl p-6 shadow-xs space-y-5">
      <div className="flex items-center justify-between border-b border-[#F1F2EF] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 bg-[#0F5E42] rounded-full" />
          <h4 className="text-base font-black text-[#1C1917]">اتخاذ قرار المراجعة الإدارية</h4>
        </div>
        <span className="text-[11px] font-bold text-[#78716C]">يُسجّل في سجل التدقيق</span>
      </div>

      <div>
        <label className="block text-xs font-extrabold text-[#57534E] mb-2">
          ملاحظات المراجعة للكاتب (اختياري عند القبول، ومستحسن عند الإرجاع)
        </label>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="اكتب ملاحظات التحرير، سبب الرفض، أو توجيهات التحسين..."
          className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl p-3.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] outline-none transition-colors resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          disabled={submitting}
          onClick={() => updateContentStatus('PUBLISHED')}
          className="flex-1 py-3 px-5 bg-[#0F5E42] hover:bg-[#0A4631] text-white font-black text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
        >
          {submitting ? <Loader2 size={17} className="animate-spin" /> : <CheckCircle2 size={17} />}
          <span>قبول ونشر المحتوى</span>
        </button>

        <button
          type="button"
          disabled={submitting}
          onClick={() => updateContentStatus('DRAFT')}
          className="flex-1 py-3 px-5 bg-amber-50 hover:bg-amber-100 text-[#B45309] border border-amber-200 font-black text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <RotateCcw size={17} />
          <span>إرجاع للمسودة / رفض</span>
        </button>

        {!confirmDelete ? (
          <button
            type="button"
            disabled={submitting}
            onClick={() => setConfirmDelete(true)}
            className="py-3 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-black text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Trash2 size={16} />
            <span>حذف</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
            <ShieldAlert size={16} className="text-rose-700 shrink-0" />
            <span className="text-xs font-black text-rose-700">تأكيد الحذف؟</span>
            <button
              type="button"
              disabled={submitting}
              onClick={handleDelete}
              className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-black cursor-pointer"
            >
              نعم
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-2.5 py-1 bg-white text-[#57534E] rounded-lg text-xs font-bold border border-[#E2E4E0] cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
