import React from 'react';
import Hero from './Hero';
import FeaturedShowcase from './FeaturedShowcase';
import HowItWorks from './HowItWorks';
import TopPublishers from './TopPublishers';
import Testimonials from './Testimonials';
import FinalCTA from './FinalCTA';
import Header from '../../App/Public/Layout/Hedder';
import Footer from './Footer';

const LandingMain = () => {
  return (
    <div id="top" className="relative bg-[#FAF8F5] min-h-screen w-full overflow-x-hidden text-[#1C1917] antialiased" dir="rtl">
      <Header />

      <main>
        {/* 1. قسم الترحيب والبحث */}
        <Hero />

        {/* 2. أبرز الكتب والمقالات للزوار مع زر السلة */}
        <FeaturedShowcase />

        {/* 3. قسم كيف تعمل المنصة */}
        <HowItWorks />

        {/* 4. قسم أفضل الناشرين والكُتّاب */}
        <TopPublishers />

        {/* 5. آراء القرّاء والمجتمع */}
        <Testimonials />

        {/* 6. دعوة الانضمام والمشاركة */}
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
};

export default LandingMain;
