import React from 'react';
import { ShieldCheck, Globe, Mail, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-[#171513] text-[#FAF8F5] border-t border-[#2E2924] relative overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* الشعار */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-[#0F5E42] rounded-xl flex items-center justify-center border border-[#C87D20]/30 shadow-md">
              <BookOpen className="w-4 h-4 text-[#FDE68A]" />
            </div>
            <div>
              <span className="text-lg font-black text-white tracking-tight block leading-none">
                منصة اليعري <span className="text-[#C87D20]">.</span>
              </span>
              <span className="text-[11px] text-stone-400">متجر الكتب والمقالات الرقمية</span>
            </div>
          </Link>

          {/* الروابط */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-stone-300 text-xs sm:text-sm font-bold">
            <Link to="/homeBook" className="hover:text-[#FDE68A] transition-colors">
              المكتبة والكتب
            </Link>
            <Link to="/articlenew" className="hover:text-[#FDE68A] transition-colors">
              المقالات
            </Link>
            <Link to="/Categories" className="hover:text-[#FDE68A] transition-colors">
              التصنيفات
            </Link>
            <span className="inline-flex items-center gap-1 text-stone-400">
              <ShieldCheck size={14} className="text-[#0F5E42]" /> محتوى موثق
            </span>
            <span className="inline-flex items-center gap-1 text-stone-400">
              <Globe size={14} className="text-[#C87D20]" /> نشر عالمي
            </span>
            <Link to="/login" className="inline-flex items-center gap-1 hover:text-[#FDE68A] transition-colors">
              <Mail size={14} className="text-[#C87D20]" /> انضم ككاتب
            </Link>
          </div>

          {/* الحقوق */}
          <div className="text-stone-400 text-xs font-medium border-t border-white/10 md:border-none pt-4 md:pt-0 w-full md:w-auto text-center">
            &copy; {new Date().getFullYear()} <span className="text-white font-bold">منصة اليعري</span> • جميع الحقوق محفوظة.
          </div>
        </div>
      </div>

      {/* إضاءة دافئة ناعمة */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-[#C87D20] blur-[20px] opacity-30 pointer-events-none" />
    </footer>
  );
}

export default Footer;
