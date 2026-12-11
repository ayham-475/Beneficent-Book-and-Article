import React, { useMemo, useState } from 'react';
import { RefreshCcw, Search, BookOpen, FileText, Clock, CheckCircle2 } from 'lucide-react';
import { FALLBACK_BOOK_COVER } from '../../../App/Public/data/fallbackCatalog';

const ReviewList = ({
  items = [],
  loading = false,
  selectedId,
  onSelect,
  onRefresh,
}) => {
  const [statusFilter, setStatusFilter] = useState('PENDING'); // 'PENDING' | 'ALL' | 'PUBLISHED'
  const [typeFilter, setTypeFilter] = useState('ALL'); // 'ALL' | 'BOOK' | 'ARTICLE'
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const isPublished = item.status === 'PUBLISHED';
      const matchStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'PENDING' && !isPublished) ||
        (statusFilter === 'PUBLISHED' && isPublished);

      const matchType = typeFilter === 'ALL' || item.content_type === typeFilter;

      const matchSearch =
        !q ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.category_id && item.category_id.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q));

      return matchStatus && matchType && matchSearch;
    });
  }, [items, statusFilter, typeFilter, search]);

  const pendingTotal = items.filter((i) => i.status !== 'PUBLISHED').length;

  return (
    <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs flex flex-col lg:h-[calc(100vh-140px)] lg:sticky lg:top-24 overflow-hidden">
      {/* رأس القائمة */}
      <div className="p-4 sm:p-5 border-b border-[#E2E4E0] bg-[#FAFAF9] space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-black text-[#1C1917]">طابور مراجعة المحتوى</h3>
            <p className="text-[11px] text-[#78716C] font-semibold">
              {pendingTotal} بانتظار الاعتماد من أصل {items.length}
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="p-2 rounded-xl bg-white border border-[#E2E4E0] text-[#57534E] hover:text-[#0F5E42] transition-colors cursor-pointer"
            title="تحديث القائمة"
          >
            <RefreshCcw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* بحث سريع */}
        <div className="relative">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالعنوان أو التصنيف..."
            className="w-full bg-white border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-2 pr-9 pl-3 text-xs font-semibold text-[#1C1917] outline-none"
          />
        </div>

        {/* فلاتر الحالة */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#F1F2EF] p-1 rounded-xl">
          {[
            { id: 'PENDING', label: `معلق (${pendingTotal})` },
            { id: 'ALL', label: `الكل (${items.length})` },
            { id: 'PUBLISHED', label: 'منشور' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`py-1.5 rounded-lg text-[11px] font-black transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-[#0F5E42] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* فلاتر النوع */}
        <div className="flex items-center gap-1.5">
          {[
            { id: 'ALL', label: 'جميع الأنواع' },
            { id: 'BOOK', label: 'الكتب' },
            { id: 'ARTICLE', label: 'المقالات' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTypeFilter(t.id)}
              className={`flex-1 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                typeFilter === t.id
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#57534E] border-[#E2E4E0] hover:bg-[#F5F6F4]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* قائمة العناصر */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#F1F2EF] max-h-[420px] lg:max-h-none">
        {loading ? (
          <div className="p-10 text-center text-xs font-bold text-[#78716C]">
            جاري تحميل طابور المراجعة...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#0F5E42] mx-auto mb-2" />
            <p className="text-xs font-black text-[#1C1917]">لا توجد عناصر مطابقة للفلتر الحالي</p>
            <p className="text-[11px] text-[#78716C] mt-1">
              جرّب عرض "الكل" أو تحديث القائمة.
            </p>
          </div>
        ) : (
          filtered.map((item) => {
            const id = item.content_id || item.id;
            const isSelected = String(id) === String(selectedId);
            const isPublished = item.status === 'PUBLISHED';

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(item)}
                className={`w-full text-right p-4 transition-colors flex items-start gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F5E42]/8 border-r-4 border-[#0F5E42]'
                    : 'hover:bg-[#F5F6F4]/70'
                }`}
              >
                <img
                  src={item.img_path || FALLBACK_BOOK_COVER}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_BOOK_COVER;
                  }}
                  alt={item.title}
                  className="w-12 h-14 rounded-xl object-cover border border-[#E2E4E0] shrink-0 bg-[#F5F6F4]"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#57534E]">
                      {item.content_type === 'BOOK' ? (
                        <BookOpen size={11} className="text-[#0F5E42]" />
                      ) : (
                        <FileText size={11} className="text-[#C87D20]" />
                      )}
                      {item.content_type === 'BOOK' ? 'كتاب' : 'مقال'}
                    </span>

                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        isPublished
                          ? 'bg-emerald-50 text-[#0F5E42] border border-emerald-200'
                          : 'bg-amber-50 text-[#B45309] border border-amber-200'
                      }`}
                    >
                      {isPublished ? 'منشور' : 'قيد المراجعة'}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-black text-[#1C1917] line-clamp-1">
                    {item.title}
                  </h4>

                  <div className="flex items-center justify-between gap-2 mt-1.5 text-[11px] text-[#78716C] font-semibold">
                    <span className="truncate">{item.category_id || item.category || 'عام'}</span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <Clock size={11} />
                      {item.created_at ? item.created_at.split('T')[0] : 'حديث'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ReviewList;
