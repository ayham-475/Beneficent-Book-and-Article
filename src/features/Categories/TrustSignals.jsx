import React from 'react';
import { ShieldCheck, Zap, Award } from 'lucide-react';

export const TrustSignals = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 py-8 border-y border-[#E7E0D4] my-8 sm:my-12" dir="rtl">
    <div className="flex items-start gap-4 bg-white border border-[#E7E0D4] rounded-2xl p-4 sm:p-5">
      <div className="w-11 h-11 bg-[#0F5E42]/10 rounded-xl flex items-center justify-center text-[#0F5E42] shrink-0">
        <ShieldCheck size={22} />
      </div>
      <div>
        <h4 className="font-black text-[#1C1917] text-sm">حماية وضمان المشتري</h4>
        <p className="text-[#78716C] text-xs mt-1 leading-relaxed">
          جودة مضمونة للكتب الرقمية مع دعم فني متواصل للقراء.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-4 bg-white border border-[#E7E0D4] rounded-2xl p-4 sm:p-5">
      <div className="w-11 h-11 bg-[#C87D20]/15 rounded-xl flex items-center justify-center text-[#B45309] shrink-0">
        <Zap size={22} />
      </div>
      <div>
        <h4 className="font-black text-[#1C1917] text-sm">وصول وتحميل فوري</h4>
        <p className="text-[#78716C] text-xs mt-1 leading-relaxed">
          بمجرد إتمام الطلب تصبح النسخة متاحة في مكتبتك فوراً.
        </p>
      </div>
    </div>

    <div className="flex items-start gap-4 bg-white border border-[#E7E0D4] rounded-2xl p-4 sm:p-5">
      <div className="w-11 h-11 bg-[#0F5E42]/10 rounded-xl flex items-center justify-center text-[#0F5E42] shrink-0">
        <Award size={22} />
      </div>
      <div>
        <h4 className="font-black text-[#1C1917] text-sm">محتوى عربي حصري</h4>
        <p className="text-[#78716C] text-xs mt-1 leading-relaxed">
          إصدارات ومؤلفات منتقاة من نخبة الكتّاب والمفكرين.
        </p>
      </div>
    </div>
  </div>
);
