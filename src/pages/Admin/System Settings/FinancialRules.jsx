import React from 'react';
import { Percent, DollarSign, Coins } from 'lucide-react';

export const FinancialRules = ({ settings, onChange }) => (
  <div className="space-y-6" dir="rtl">
    <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl">
      <h4 className="text-[#0F5E42] font-black text-sm mb-1">سياسة العمولات والتحويلات</h4>
      <p className="text-[#57534E] text-xs leading-relaxed">
        النسبة والضوابط المطبقة على عمليات بيع الكتب الرقمية والمقالات وحساب صافي مستحقات المؤلفين.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-[#FAFAF9] p-5 rounded-2xl border border-[#E2E4E0]">
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#78716C] mb-3">
          <Percent size={15} className="text-[#0F5E42]" />
          <span>نسبة عمولة المنصة (%)</span>
        </div>
        <input
          type="number"
          min={0}
          max={80}
          value={settings.commissionRate}
          onChange={(e) => onChange('commissionRate', Number(e.target.value))}
          className="bg-white border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl px-3 py-2 text-xl font-black text-[#1C1917] outline-none w-full"
        />
      </div>

      <div className="bg-[#FAFAF9] p-5 rounded-2xl border border-[#E2E4E0]">
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#78716C] mb-3">
          <DollarSign size={15} className="text-[#C87D20]" />
          <span>أدنى حد للسحب ($)</span>
        </div>
        <input
          type="number"
          min={1}
          value={settings.minWithdrawal}
          onChange={(e) => onChange('minWithdrawal', Number(e.target.value))}
          className="bg-white border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl px-3 py-2 text-xl font-black text-[#1C1917] outline-none w-full"
        />
      </div>

      <div className="bg-[#FAFAF9] p-5 rounded-2xl border border-[#E2E4E0]">
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#78716C] mb-3">
          <Coins size={15} className="text-[#0F5E42]" />
          <span>العملة الافتراضية</span>
        </div>
        <select
          value={settings.defaultCurrency}
          onChange={(e) => onChange('defaultCurrency', e.target.value)}
          className="bg-white border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl px-3 py-2.5 text-base font-black text-[#1C1917] outline-none w-full"
        >
          <option value="USD">USD ($)</option>
          <option value="SAR">SAR (ر.س)</option>
          <option value="YER">YER (ر.ي)</option>
        </select>
      </div>
    </div>
  </div>
);
