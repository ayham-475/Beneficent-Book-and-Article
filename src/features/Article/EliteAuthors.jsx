import React, { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { api } from '../../services/apiClient';

const FALLBACK_AUTHORS = [
  { id: 'auth-1', name: 'د. طارق المنصور', pic: 'https://i.pravatar.cc/150?u=a1', books: 14 },
  { id: 'auth-2', name: 'أ. سارة العلي', pic: 'https://i.pravatar.cc/150?u=a4', books: 11 },
  { id: 'auth-3', name: 'د. محمد الشمري', pic: 'https://i.pravatar.cc/150?u=a2', books: 9 },
  { id: 'auth-4', name: 'م. مهند الزهراني', pic: 'https://i.pravatar.cc/150?u=a3', books: 7 },
];

const EliteAuthors = ({ contentType = 'BOOK' }) => {
  const [authors, setAuthors] = useState(FALLBACK_AUTHORS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEliteAuthors = async () => {
      try {
        const [users, contents, profiles] = await Promise.all([
          api.get('/rest/Users/').catch(() => []),
          api.get('/rest/Content-articles/').catch(() => []),
          api.get('/rest/Profile/').catch(() => []),
        ]);

        if (!Array.isArray(users) || !Array.isArray(contents) || users.length === 0) {
          setAuthors(FALLBACK_AUTHORS);
          return;
        }

        const profileList = Array.isArray(profiles) ? profiles : [];
        const counts = contents.reduce((acc, item) => {
          if (item.content_type === contentType) {
            const uid = item.user || item.author_id;
            acc[uid] = (acc[uid] || 0) + 1;
          }
          return acc;
        }, {});

        const compiled = users
          .map((u, idx) => {
            const prof = profileList.find((p) => p.user === u.id);
            return {
              id: u.id,
              name: prof?.display_name || u.username || u.name || 'كاتب المنصة',
              pic: prof?.avatar_url || `https://i.pravatar.cc/150?u=${u.id || idx}`,
              books: counts[u.id] || 0,
            };
          })
          .filter((a) => a.books > 0)
          .sort((a, b) => b.books - a.books)
          .slice(0, 4);

        setAuthors(compiled.length > 0 ? compiled : FALLBACK_AUTHORS);
      } catch {
        setAuthors(FALLBACK_AUTHORS);
      } finally {
        setLoading(false);
      }
    };

    fetchEliteAuthors();
  }, [contentType]);

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6]/70 border-y border-[#E7E0D4]" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-black text-[#0F5E42] bg-[#0F5E42]/10 px-3 py-1 rounded-full mb-2">
            صنّاع المحتوى
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-[#1C1917]">
            نخبة <span className="text-[#0F5E42]">الكُتّاب والمؤلفين</span>
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-[#E7E0D4] animate-pulse h-44" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {authors.map((author) => (
              <Motion.div
                key={author.id}
                whileHover={{ y: -5 }}
                className="text-center bg-white border border-[#E7E0D4] rounded-3xl p-5 sm:p-6 shadow-sm hover:border-[#0F5E42]/40 hover:shadow-lg transition-all group"
              >
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3">
                  <img
                    src={author.pic || 'https://i.pravatar.cc/150?u=default'}
                    onError={(e) => {
                      e.currentTarget.src = 'https://i.pravatar.cc/150?u=default';
                    }}
                    className="w-full h-full rounded-full object-cover border-2 border-[#E7E0D4] group-hover:border-[#0F5E42] transition-colors"
                    alt={author.name}
                  />
                  <span className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-[#0F5E42] text-white flex items-center justify-center border-2 border-white">
                    <BadgeCheck size={13} />
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-[#1C1917] group-hover:text-[#0F5E42] transition-colors truncate">
                  {author.name}
                </h3>
                <p className="text-[#78716C] text-xs font-bold mt-1">
                  <span className="text-[#0F5E42] font-black">{author.books}</span>{' '}
                  {contentType === 'ARTICLE'
                    ? author.books === 1
                      ? 'مقال'
                      : 'مقالات'
                    : author.books === 1
                    ? 'كتاب'
                    : 'كتب'}
                </p>
              </Motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default EliteAuthors;
