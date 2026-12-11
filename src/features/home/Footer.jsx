import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#171513] text-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8 border-t border-[#2E2924]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* الجزء العلوي */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-8 text-center md:text-right">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#0F5E42] flex items-center justify-center border border-[#C87D20]/30">
                <BookOpen className="w-4 h-4 text-[#FDE68A]" />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">
                منصة <span className="text-[#C87D20]">اليعري</span>
              </h3>
            </Link>
            <p className="text-stone-400 text-sm max-w-xs leading-relaxed">
              متجر ومنصة عربية متكاملة للكتب الرقمية والمقالات الفكرية، تجمع بين متعة القراءة واحترافية النشر.
            </p>
          </div>

          <div className="flex gap-4">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <Motion.a
                key={i}
                whileHover={{ y: -3 }}
                href="#top"
                aria-label="التواصل الاجتماعي"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-stone-400 hover:text-[#FDE68A] hover:border-[#C87D20]/40 transition-colors"
              >
                <Icon size={18} />
              </Motion.a>
            ))}
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-l from-transparent via-white/10 to-transparent mb-8" />

        {/* الجزء السفلي */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <nav className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-bold">
            <Link to="/homeBook" className="text-stone-300 hover:text-[#FDE68A] flex items-center gap-1 transition-colors">
              المكتبة والكتب <ArrowUpRight size={14} />
            </Link>
            <Link to="/articlenew" className="text-stone-300 hover:text-[#FDE68A] flex items-center gap-1 transition-colors">
              المقالات <ArrowUpRight size={14} />
            </Link>
            <Link to="/Categories" className="text-stone-300 hover:text-[#FDE68A] flex items-center gap-1 transition-colors">
              التصنيفات <ArrowUpRight size={14} />
            </Link>
            <Link to="/login" className="text-stone-300 hover:text-[#FDE68A] flex items-center gap-1 transition-colors">
              انضم ككاتب <ArrowUpRight size={14} />
            </Link>
          </nav>

          <p className="text-stone-500 text-xs font-medium">
            &copy; {new Date().getFullYear()} منصة اليعري • جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
