import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Search, BookOpen, PenTool, Users } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'اكتشف المعرفة',
    desc: 'ابحث عن الكتب والمقالات من بين آلاف العناوين المختارة بعناية في شتى المجالات.',
    iconClass: 'text-[#0F5E42]',
    bgClass: 'bg-[#0F5E42]/10',
  },
  {
    num: '02',
    icon: BookOpen,
    title: 'اقرأ بذكاء وراحة',
    desc: 'استمتع بتجربة قراءة مريحة للعين مع تحميل فوري بصيغ رقمية متوافقة مع كل الأجهزة.',
    iconClass: 'text-[#B45309]',
    bgClass: 'bg-[#C87D20]/15',
  },
  {
    num: '03',
    icon: PenTool,
    title: 'انشر إبداعك',
    desc: 'انشر مقالاتك الخاصة أو كتبك الرقمية وابدأ بتحقيق عوائد من قرائك بكل سهولة.',
    iconClass: 'text-[#9A3412]',
    bgClass: 'bg-[#C2410C]/10',
  },
  {
    num: '04',
    icon: Users,
    title: 'تفاعل مع المجتمع',
    desc: 'انضم لنقاشات ثرية حول الكتب والمقالات وتابع كُتّابك المفضلين أولاً بأول.',
    iconClass: 'text-[#1C1917]',
    bgClass: 'bg-[#E7E0D4]',
  },
];

const HowItWorks = () => {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6]/65 border-b border-[#E7E0D4]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* العنوان */}
        <div className="text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs font-black text-[#0F5E42] bg-[#0F5E42]/10 px-3.5 py-1.5 rounded-full mb-3">
            تجربة استخدام سلسة
          </span>
          <Motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-4xl font-black text-[#1C1917] mb-3"
          >
            طريقك نحو عالم <span className="text-[#0F5E42]">المعرفة</span>
          </Motion.h2>
          <p className="text-sm sm:text-base text-[#57534E] max-w-2xl mx-auto font-medium">
            منصة اليعري مصممة لتكون رفيقك الموثوق في رحلة البحث، التسوق المعرفي، والقراءة والنشر الرقمي.
          </p>
        </div>

        {/* شبكة البطاقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {steps.map((step, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              whileHover={{ y: -6 }}
              className="relative group p-6 sm:p-7 rounded-3xl bg-white border border-[#E7E0D4] shadow-[0_10px_30px_-15px_rgba(28,25,23,0.1)] hover:border-[#0F5E42]/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`inline-flex p-3.5 rounded-2xl ${step.bgClass}`}>
                  <step.icon size={24} className={step.iconClass} />
                </div>
                <span className="text-2xl font-black text-[#E7E0D4] group-hover:text-[#C87D20]/40 transition-colors">
                  {step.num}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black mb-2.5 text-[#1C1917] group-hover:text-[#0F5E42] transition-colors">
                {step.title}
              </h3>
              <p className="text-[#57534E] text-sm leading-relaxed font-medium">
                {step.desc}
              </p>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
