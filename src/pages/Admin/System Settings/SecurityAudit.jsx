import React from 'react';

export const SecurityAudit = ({ settings, onChange, auditLogs = [] }) => (
  <div className="space-y-5" dir="rtl">
    <div className="space-y-3">
      <div className="flex items-center justify-between p-4 bg-[#FAFAF9] border border-[#E2E4E0] rounded-2xl">
        <div>
          <h4 className="text-sm font-black text-[#1C1917]">التحقق الإلزامي للمشرفين</h4>
          <p className="text-xs text-[#78716C] mt-0.5">
            تطبيق سياسات التحقق الصارمة عند تعديل بيانات المستخدمين أو المدفوعات.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange('requireTwoFactorAdmin', !settings.requireTwoFactorAdmin)}
          className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
            settings.requireTwoFactorAdmin ? 'bg-[#0F5E42]' : 'bg-[#D6D3CD]'
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
              settings.requireTwoFactorAdmin ? 'left-1' : 'right-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between p-4 bg-[#FAFAF9] border border-[#E2E4E0] rounded-2xl">
        <div>
          <h4 className="text-sm font-black text-[#1C1917]">النشر التلقائي للمؤلفين الموثقين</h4>
          <p className="text-xs text-[#78716C] mt-0.5">
            السماح بنشر أعمال الكتّاب المعتمدين مباشرة دون انتظار طابور المراجعة.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange('autoApproveVerified', !settings.autoApproveVerified)}
          className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
            settings.autoApproveVerified ? 'bg-[#0F5E42]' : 'bg-[#D6D3CD]'
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
              settings.autoApproveVerified ? 'left-1' : 'right-1'
            }`}
          />
        </button>
      </div>
    </div>

    <div className="bg-white border border-[#E2E4E0] rounded-2xl overflow-hidden">
      <div className="px-4 py-3 bg-[#FAFAF9] border-b border-[#E2E4E0]">
        <h4 className="text-xs font-black text-[#1C1917]">سجل التدقيق الإداري الحي</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead className="bg-[#FAFAF9] text-[#78716C] font-black border-b border-[#E2E4E0]">
            <tr>
              <th className="p-3.5">المسؤول</th>
              <th className="p-3.5">الإجراء</th>
              <th className="p-3.5">الهدف</th>
              <th className="p-3.5">الوقت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F2EF]">
            {auditLogs.map((log) => (
              <tr key={log.id} className="hover:bg-[#FAFAF9]">
                <td className="p-3.5 font-black text-[#1C1917]">{log.admin}</td>
                <td className="p-3.5 font-bold text-[#0F5E42]">{log.action}</td>
                <td className="p-3.5 text-[#57534E]">{log.target}</td>
                <td className="p-3.5 text-[#78716C]">
                  {new Date(log.timestamp).toLocaleString('ar-SA', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
