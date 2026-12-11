import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Star, ArrowLeft, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const publishers = [
  { id: 1, name: 'دار المعرفة الرقمية', specialty: 'إدارة واقتصاد', books: 125, rating: 4.9, avatar: 'https://i.pravatar.cc/150?u=a1' },
  { id: 2, name: 'أحمد صالح اليعري', specialty: 'فكر وأدب', books: 45, rating: 4.8, avatar: 'https://i.pravatar.cc/150?u=a2' },
  { id: 3, name: 'مؤسسة اقرأ للنشر', specialty: 'علوم وتاريخ', books: 88, rating: 4.7, avatar: 'https://i.pravatar.cc/150?u=a3' },
  { id: 4, name: 'سارة العلي', specialty: 'تطوير وتقنية', books: 32, rating: 4.9, avatar: 'https://i.pravatar.cc/150?u=a4' },
];

const TopPublishers = () => {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* العنوان */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12 border-b border-[#E7E0D4] pb-5">
          <div>
            <span className="text-xs font-black text-[#C87D20] uppercase tracking-wider block mb-1">
              شركاء الإبداع
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#1C1917]">
              نخبة <span className="text-[#0F5E42]">الناشرين والمؤلفين</span>
            </h2>
          </div>

          <Link
            to="/homeBook"
            className="inline-flex items-center gap-2 text-[#0F5E42] hover:text-[#0A4631] text-sm font-black transition-colors self-start sm:self-auto"
          >
            <span>استكشف إصداراتهم</span>
            <ArrowLeft size={16} />
          </Link>
        </div>

        {/* شبكة الناشرين */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {publishers.map((pub, idx) => (
            <Motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white border border-[#E7E0D4] rounded-3xl p-4 sm:p-6 text-center hover:border-[#0F5E42]/40 hover:shadow-[0_18px_40px_-15px_rgba(28,25,23,0.12)] transition-all duration-300 group"
            >
              <div className="relative inline-block mb-4">
                <img
                  src={pub.avatar}
                  alt={pub.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#E7E0D4] object-cover group-hover:border-[#0F5E42] transition-colors"
                />
                <span className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-[#0F5E42] text-white flex items-center justify-center border-2 border-white">
                  <BadgeCheck size={13} />
                </span>
              </div>

              <h3 className="text-sm sm:text-lg font-black text-[#1C1917] mb-1 group-hover:text-[#0F5E42] transition-colors line-clamp-1">
                {pub.name}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#78716C] font-semibold mb-3">
                {pub.specialty} • {pub.books} إصداراً
              </p>

              <div className="inline-flex items-center gap-1 bg-[#FAF8F5] border border-[#E7E0D4] px-3 py-1 rounded-full">
                <Star size={13} className="text-[#C87D20]" fill="currentColor" />
                <span className="text-[#1C1917] font-black text-xs">{pub.rating}</span>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopPublishers;
