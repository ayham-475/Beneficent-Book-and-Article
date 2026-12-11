import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'د. محمد الشمري',
    role: 'باحث ومؤلف',
    comment: 'منصة اليعري غيّرت طريقة نشري للمقالات والكتب العلمية. سرعة الوصول للجمهور وتنظيم المتجر تجربة ممتازة بحق.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=b1',
  },
  {
    id: 2,
    name: 'ريم العتيبي',
    role: 'قارئة شغوفة',
    comment: 'الألوان الدافئة وتصميم صفحات الكتب مريح جداً للعين. أستطيع تصفح المكتبة وإضافة الكتب للسلة من هاتفي بكل سلاسة.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=b2',
  },
  {
    id: 3,
    name: 'مهند الزهراني',
    role: 'كاتب محتوى وتقني',
    comment: 'الجمع بين متجر الكتب والمقالات المعمقة في منصة عربية واحدة بهذه الجودة يجعلها وجهتي اليومية الأولى.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=b3',
  },
];

const Testimonials = () => {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6]/70 border-y border-[#E7E0D4]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* العنوان */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black text-[#B45309] bg-[#C87D20]/15 px-3.5 py-1.5 rounded-full mb-3">
            ثقة المجتمع
          </span>
          <h2 className="text-2xl sm:text-4xl font-black mb-3 text-[#1C1917]">
            ماذا يقول <span className="text-[#0F5E42]">قرّاؤنا ومؤلفونا؟</span>
          </h2>
          <p className="text-[#57534E] text-sm sm:text-base max-w-xl mx-auto font-medium">
            تجارب حقيقية من قرّاء وكتّاب يعتمدون على المنصة يومياً لاقتناء الكتب ومشاركة المعرفة.
          </p>
        </div>

        {/* شبكة الآراء */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <Motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative p-6 sm:p-7 rounded-3xl bg-white border border-[#E7E0D4] flex flex-col justify-between shadow-[0_10px_30px_-15px_rgba(28,25,23,0.1)] hover:border-[#0F5E42]/30 transition-all group"
            >
              <Quote size={32} className="text-[#C87D20]/20 absolute top-6 left-6 group-hover:text-[#C87D20]/40 transition-colors" />

              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#C87D20]" fill="currentColor" />
                  ))}
                </div>

                <p className="text-[#44403C] leading-relaxed text-sm sm:text-base mb-6 font-medium">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#F3EFE6]">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#E7E0D4]"
                />
                <div>
                  <h4 className="text-[#1C1917] font-black text-sm">{rev.name}</h4>
                  <p className="text-xs text-[#78716C] font-semibold">{rev.role}</p>
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
