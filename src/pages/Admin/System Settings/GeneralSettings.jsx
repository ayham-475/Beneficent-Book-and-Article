import React from 'react';
import { Upload } from 'lucide-react';

export const GeneralSettings = ({ settings, onChange }) => {
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange('logoUrl', String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-xs font-extrabold text-[#57534E] block mb-2">اسم المنصة الرسمي</label>
          <input
            type="text"
            value={settings.platformName}
            onChange={(e) => onChange('platformName', e.target.value)}
            className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-3 px-4 text-sm font-bold text-[#1C1917] outline-none transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-extrabold text-[#57534E] block mb-2">وصف المنصة المختصر</label>
          <input
            type="text"
            value={settings.tagline}
            onChange={(e) => onChange('tagline', e.target.value)}
            className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-3 px-4 text-sm font-bold text-[#1C1917] outline-none transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-extrabold text-[#57534E] block mb-2">بريد الدعم والإدارة</label>
          <input
            type="email"
            value={settings.supportEmail}
            onChange={(e) => onChange('supportEmail', e.target.value)}
            className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-3 px-4 text-sm font-bold text-[#1C1917] outline-none transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-extrabold text-[#57534E] block mb-2">بريد الحسابات المالية</label>
          <input
            type="email"
            value={settings.financeEmail}
            onChange={(e) => onChange('financeEmail', e.target.value)}
            className="w-full bg-[#FAFAF9] border border-[#E2E4E0] focus:border-[#0F5E42] rounded-xl py-3 px-4 text-sm font-bold text-[#1C1917] outline-none transition-colors"
          />
        </div>
      </div>

      {/* وضع الصيانة */}
      <div className="flex items-center justify-between p-4 bg-[#FAFAF9] border border-[#E2E4E0] rounded-2xl">
        <div>
          <h4 className="text-sm font-black text-[#1C1917]">وضع الصيانة المؤقت</h4>
          <p className="text-xs text-[#78716C] mt-0.5">
            إيقاف التصفح العام مؤقتاً للزوار مع إبقاء لوحة الإدارة نشطة.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange('maintenanceMode', !settings.maintenanceMode)}
          aria-label="تبديل وضع الصيانة"
          className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
            settings.maintenanceMode ? 'bg-[#C87D20]' : 'bg-[#D6D3CD]'
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
              settings.maintenanceMode ? 'left-1' : 'right-1'
            }`}
          />
        </button>
      </div>

      {/* شعار المنصة */}
      <div>
        <label className="text-xs font-extrabold text-[#57534E] block mb-2">شعار المنصة (Logo)</label>
        <label className="border-2 border-dashed border-[#D6D3CD] hover:border-[#0F5E42] rounded-2xl p-6 flex flex-col items-center justify-center bg-[#FAFAF9] transition-colors cursor-pointer">
          <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
          {settings.logoUrl ? (
            <img
              src={settings.logoUrl}
              alt="شعار المنصة"
              className="h-16 object-contain mb-2 rounded-lg"
            />
          ) : (
            <div className="w-12 h-12 bg-[#0F5E42]/10 text-[#0F5E42] rounded-xl flex items-center justify-center mb-2">
              <Upload size={20} />
            </div>
          )}
          <p className="text-xs font-bold text-[#57534E]">
            {settings.logoUrl ? 'اضغط لتغيير الشعار المرفوع' : 'اضغط لاختيار صورة الشعار (PNG / SVG / JPG)'}
          </p>
        </label>
      </div>
    </div>
  );
};
