import React from 'react';
import {
  User,
  Tag,
  Calendar,
  BookOpen,
  FileText,
  DollarSign,
  Globe,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { FALLBACK_BOOK_COVER } from '../../../App/Public/data/fallbackCatalog';
import { getReviewNote } from '../adminService';

const ContentPreview = ({ ContentPreviewData, user, bookDetail, articleDetail }) => {
  if (!ContentPreviewData || !(ContentPreviewData.content_id || ContentPreviewData.id)) {
    return (
      <div className="bg-white border border-[#E2E4E0] rounded-2xl p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-[#F5F6F4] text-[#0F5E42] flex items-center justify-center mx-auto mb-4">
          <FileText size={26} />
        </div>
        <h3 className="text-lg font-black text-[#1C1917] mb-1">اختر محتوى للمعاينة والتدقيق</h3>
        <p className="text-xs sm:text-sm text-[#78716C] max-w-md mx-auto">
          قم باختيار كتاب أو مقال من طابور المراجعة على اليمين لاستعراض بياناته الكاملة واتخاذ قرار الاعتماد أو الإعادة.
        </p>
      </div>
    );
  }

  const contentId = ContentPreviewData.content_id || ContentPreviewData.id;
  const isPublished = ContentPreviewData.status === 'PUBLISHED';
  const previousNote = getReviewNote(contentId);

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs overflow-hidden">
      {/* رأس المعاينة */}
      <div className="px-6 py-4 border-b border-[#E2E4E0] bg-[#FAFAF9] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {ContentPreviewData.content_type === 'BOOK' ? (
            <BookOpen className="text-[#0F5E42]" size={18} />
          ) : (
            <FileText className="text-[#C87D20]" size={18} />
          )}
          <span className="text-sm font-black text-[#1C1917]">
            معاينة {ContentPreviewData.content_type === 'BOOK' ? 'الكتاب الرقمي' : 'المقال الفكري'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-black border ${
              isPublished
                ? 'bg-emerald-50 text-[#0F5E42] border-emerald-200'
                : 'bg-amber-50 text-[#B45309] border-amber-200'
            }`}
          >
            {isPublished ? 'منشور ومعتمد' : 'مسودة / قيد المراجعة'}
          </span>
          <span className="text-[11px] font-mono text-[#78716C] bg-[#F5F6F4] px-2.5 py-1 rounded-lg border border-[#E2E4E0]">
            #{String(contentId).slice(0, 8)}
          </span>
        </div>
      </div>

      {/* محتوى المعاينة */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* الغلاف والمعلومات الأساسية */}
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <img
            src={ContentPreviewData.img_path || FALLBACK_BOOK_COVER}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_BOOK_COVER;
            }}
            className="w-36 sm:w-44 aspect-[3/4] object-cover rounded-2xl border border-[#E2E4E0] shadow-md shrink-0 bg-[#F5F6F4]"
            alt={ContentPreviewData.title}
          />

          <div className="flex-1 space-y-4 min-w-0">
            <h1 className="text-xl sm:text-3xl font-black text-[#1C1917] leading-snug">
              {ContentPreviewData.title}
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-[#FAFAF9] p-3 rounded-xl border border-[#E2E4E0]">
                <div className="flex items-center gap-1.5 text-[11px] text-[#78716C] font-bold mb-1">
                  <User size={13} className="text-[#0F5E42]" />
                  <span>المؤلف</span>
                </div>
                <p className="text-xs font-black text-[#1C1917] truncate">
                  {user?.username || user?.email || ContentPreviewData.nameWriter || 'كاتب المنصة'}
                </p>
              </div>

              <div className="bg-[#FAFAF9] p-3 rounded-xl border border-[#E2E4E0]">
                <div className="flex items-center gap-1.5 text-[11px] text-[#78716C] font-bold mb-1">
                  <Tag size={13} className="text-[#C87D20]" />
                  <span>التصنيف</span>
                </div>
                <p className="text-xs font-black text-[#1C1917] truncate">
                  {ContentPreviewData.category_id || ContentPreviewData.category || 'عام'}
                </p>
              </div>

              <div className="bg-[#FAFAF9] p-3 rounded-xl border border-[#E2E4E0]">
                <div className="flex items-center gap-1.5 text-[11px] text-[#78716C] font-bold mb-1">
                  <DollarSign size={13} className="text-[#0F5E42]" />
                  <span>السعر</span>
                </div>
                <p className="text-xs font-black text-[#0F5E42]">
                  {Number(ContentPreviewData.price || 0) > 0
                    ? `$${ContentPreviewData.price}`
                    : 'مجاني'}
                </p>
              </div>

              <div className="bg-[#FAFAF9] p-3 rounded-xl border border-[#E2E4E0]">
                <div className="flex items-center gap-1.5 text-[11px] text-[#78716C] font-bold mb-1">
                  <Globe size={13} className="text-[#78716C]" />
                  <span>اللغة</span>
                </div>
                <p className="text-xs font-black text-[#1C1917]">
                  {ContentPreviewData.language === 'ar' ? 'العربية' : ContentPreviewData.language || 'العربية'}
                </p>
              </div>

              <div className="bg-[#FAFAF9] p-3 rounded-xl border border-[#E2E4E0] col-span-2">
                <div className="flex items-center gap-1.5 text-[11px] text-[#78716C] font-bold mb-1">
                  <Calendar size={13} className="text-[#78716C]" />
                  <span>تاريخ الإرسال</span>
                </div>
                <p className="text-xs font-black text-[#1C1917]">
                  {ContentPreviewData.created_at
                    ? new Date(ContentPreviewData.created_at).toLocaleString('ar-SA')
                    : 'غير محدد'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* الوصف والنص */}
        <div className="space-y-4 pt-4 border-t border-[#F1F2EF]">
          <div>
            <h4 className="text-xs font-black text-[#78716C] mb-2">الوصف المختصر</h4>
            <p className="text-sm text-[#44403C] leading-relaxed bg-[#FAFAF9] p-4 rounded-xl border border-[#E2E4E0]">
              {ContentPreviewData.description || ContentPreviewData.desc || 'لا يوجد وصف مرفق.'}
            </p>
          </div>

          {(ContentPreviewData.text_content || ContentPreviewData.TextContent || articleDetail?.body_html) && (
            <div>
              <h4 className="text-xs font-black text-[#78716C] mb-2">نص المحتوى / المقتطف</h4>
              <div className="text-sm text-[#1C1917] leading-loose bg-[#FAFAF9] p-4 rounded-xl border border-[#E2E4E0] max-h-64 overflow-y-auto whitespace-pre-line">
                {ContentPreviewData.text_content ||
                  ContentPreviewData.TextContent ||
                  articleDetail?.body_html}
              </div>
            </div>
          )}

          {bookDetail && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <div>
                <p className="text-xs font-black text-[#0F5E42]">ملف الكتاب المرفق</p>
                <p className="text-[11px] text-[#57534E]">
                  عدد الصفحات: {bookDetail.pages_count || 'غير محدد'}
                </p>
              </div>
              {bookDetail.file_url && (
                <a
                  href={bookDetail.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F5E42] text-white text-xs font-black hover:bg-[#0A4631] transition-colors"
                >
                  <span>فتح الملف للمراجعة</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          )}

          {previousNote && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5">
              <MessageSquare size={16} className="text-[#B45309] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-black text-[#B45309]">آخر ملاحظة مراجعة مسجلة</p>
                <p className="text-xs text-[#57534E] mt-0.5">{previousNote.note}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentPreview;
