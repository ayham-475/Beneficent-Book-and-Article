import React from 'react';
import { BookOpen, FileText, Mail, ArrowUpLeft, Crown } from 'lucide-react';

export const ReviewCard = ({ item, isSelected }) => {
  return (
    <div
      className={`relative group cursor-pointer transition-all duration-200 bg-white border rounded-2xl p-5 shadow-xs ${
        isSelected
          ? 'border-[#0F5E42] ring-2 ring-[#0F5E42]/15'
          : 'border-[#E2E4E0] hover:border-[#0F5E42]/45'
      }`}
    >
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="relative shrink-0">
          <img
            src={item.cover}
            onError={(e) => {
              e.currentTarget.src = 'https://i.pravatar.cc/150?u=default';
            }}
            alt={item.author}
            className="w-16 h-16 rounded-2xl object-cover border border-[#E2E4E0]"
          />
          <span
            className={`absolute -bottom-1 -left-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
              item.is_active ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
        </div>

        <div className="flex-1 min-w-0 w-full">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-[#1C1917] group-hover:text-[#0F5E42] transition-colors truncate">
                  {item.author}
                </h3>
                {item.is_staff && (
                  <span className="inline-flex items-center gap-0.5 bg-[#141E1B] text-[#FDE68A] text-[10px] px-2 py-0.5 rounded-md font-black shrink-0">
                    <Crown size={10} /> مشرف
                  </span>
                )}
              </div>
              <p className="text-[#78716C] text-xs font-semibold flex items-center gap-1 truncate mt-0.5">
                <Mail size={12} className="text-[#0F5E42] shrink-0" />
                <span className="truncate">{item.email}</span>
              </p>
            </div>

            <div className="text-left shrink-0">
              <span className="text-[10px] text-[#78716C] font-bold block">العوائد</span>
              <span className="text-base font-black text-[#0F5E42] tabular-nums">
                ${Number(item.earnings || 0).toFixed(2)}
              </span>
            </div>
          </div>

          <p className="text-[#57534E] text-xs line-clamp-1 mb-3">{item.summary}</p>

          <div className="flex items-center justify-between pt-3 border-t border-[#F1F2EF] text-xs">
            <div className="flex items-center gap-4 text-[#57534E] font-bold">
              <span className="inline-flex items-center gap-1">
                <BookOpen size={13} className="text-[#0F5E42]" /> {item.booksCount} كتاب
              </span>
              <span className="inline-flex items-center gap-1">
                <FileText size={13} className="text-[#C87D20]" /> {item.articlesCount} مقال
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-black text-[#0F5E42]">
              <span>إدارة الكيان</span>
              <ArrowUpLeft size={14} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
