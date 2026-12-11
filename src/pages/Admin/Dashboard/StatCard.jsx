import React from 'react';
import { motion as Motion } from 'framer-motion';

const TONE_MAP = {
  emerald: {
    iconBg: 'bg-[#0F5E42]/10 text-[#0F5E42] border-[#0F5E42]/20',
    badge: 'bg-emerald-50 text-[#0F5E42] border-emerald-200',
    dot: 'bg-[#0F5E42]',
  },
  amber: {
    iconBg: 'bg-[#C87D20]/12 text-[#B45309] border-[#C87D20]/25',
    badge: 'bg-amber-50 text-[#B45309] border-amber-200',
    dot: 'bg-[#C87D20]',
  },
  rose: {
    iconBg: 'bg-rose-50 text-rose-700 border-rose-200',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-600',
  },
  slate: {
    iconBg: 'bg-stone-100 text-[#1C1917] border-[#E2E4E0]',
    badge: 'bg-stone-100 text-[#57534E] border-[#E2E4E0]',
    dot: 'bg-[#1C1917]',
  },
};

const StatCard = ({ title, value, subtitle, badgeText, icon, tone = 'emerald', delay = 0 }) => {
  const style = TONE_MAP[tone] || TONE_MAP.emerald;

  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="bg-white border border-[#E2E4E0] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#0F5E42]/35 hover:shadow-md transition-all flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-[#78716C] mb-1.5 truncate">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-black text-[#1C1917] tabular-nums tracking-tight">
            {value}
          </h3>
        </div>

        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBg}`}>
          {icon}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#F1F2EF] flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[#78716C] truncate">{subtitle}</span>
        {badgeText && (
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black border shrink-0 ${style.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
            {badgeText}
          </span>
        )}
      </div>
    </Motion.div>
  );
};

export default StatCard;
