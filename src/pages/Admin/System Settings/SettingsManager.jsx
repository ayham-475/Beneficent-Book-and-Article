import React, { useState } from 'react';
import { Settings, Shield, CreditCard, Save, RotateCcw } from 'lucide-react';
import { GeneralSettings } from './GeneralSettings';
import { FinancialRules } from './FinancialRules';
import { SecurityAudit } from './SecurityAudit';
import { useToast } from '../../../App/Public/Contexts/ToastContext';
import {
  DEFAULT_PLATFORM_SETTINGS,
  getPlatformSettings,
  savePlatformSettings,
  getAdminAuditLog,
} from '../adminService';

const SettingsManager = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState(() => getPlatformSettings());
  const [auditLogs, setAuditLogs] = useState(() => getAdminAuditLog());

  const handleFieldChange = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    const saved = savePlatformSettings(settings);
    setSettings(saved);
    setAuditLogs(getAdminAuditLog());
    toast.success('تم حفظ إعدادات المنصة وتحديث سجل التدقيق بنجاح.', 'تم الحفظ');
  };

  const handleReset = () => {
    const reset = savePlatformSettings(DEFAULT_PLATFORM_SETTINGS);
    setSettings(reset);
    setAuditLogs(getAdminAuditLog());
    toast.info('تمت استعادة الإعدادات الافتراضية للمنصة.');
  };

  const tabs = [
    { id: 'general', name: 'الإعدادات العامة', icon: Settings },
    { id: 'finance', name: 'القواعد المالية', icon: CreditCard },
    { id: 'security', name: 'الأمان وسجل التدقيق', icon: Shield },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1C1917]">إعدادات النظام والحوكمة</h1>
          <p className="text-xs text-[#78716C] font-semibold mt-0.5">
            تكوين الهوية المؤسسية، العمولات المالية، وضوابط الأمان
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F5F6F4] border border-[#E2E4E0] text-xs font-extrabold text-[#57534E] cursor-pointer"
          >
            <RotateCcw size={15} />
            <span>استعادة الافتراضي</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 bg-[#0F5E42] hover:bg-[#0A4631] text-white px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
          >
            <Save size={16} />
            <span>حفظ التغييرات</span>
          </button>
        </div>
      </header>

      {/* التبويبات */}
      <div className="bg-white border border-[#E2E4E0] rounded-2xl shadow-xs overflow-hidden">
        <div className="flex flex-wrap gap-2 px-4 sm:px-6 pt-3 border-b border-[#E2E4E0] bg-[#FAFAF9]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-black border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0F5E42] text-[#0F5E42]'
                    : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                <Icon size={16} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-8 max-w-4xl">
          {activeTab === 'general' && (
            <GeneralSettings settings={settings} onChange={handleFieldChange} />
          )}
          {activeTab === 'finance' && (
            <FinancialRules settings={settings} onChange={handleFieldChange} />
          )}
          {activeTab === 'security' && (
            <SecurityAudit
              settings={settings}
              onChange={handleFieldChange}
              auditLogs={auditLogs}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsManager;
