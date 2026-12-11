import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Heart, Reply, Send, MessageCircle } from 'lucide-react';
import { useToast } from '../../App/Public/Contexts/ToastContext';

const INITIAL_COMMENTS = [
  {
    id: 1,
    user: 'أحمد العلوي',
    avatar: 'https://i.pravatar.cc/150?u=1',
    date: 'منذ ساعتين',
    text: 'مقال رائع جداً، أسلوب الكتابة سلس والمعلومات قيمة للغاية.',
    likes: 12,
  },
  {
    id: 2,
    user: 'سارة محمود',
    avatar: 'https://i.pravatar.cc/150?u=2',
    date: 'منذ 5 ساعات',
    text: 'أعجبني الربط بين الفلسفة والواقع الرقمي، نحتاج لمثل هذه الرؤى.',
    likes: 19,
  },
  {
    id: 3,
    user: 'ياسين المنصوري',
    avatar: 'https://i.pravatar.cc/150?u=3',
    date: 'منذ يوم',
    text: 'تجربة القراءة الجديدة مريحة جداً للعين والتصميم متناسق.',
    likes: 8,
  },
];

const CommentsSection = () => {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const { toast } = useToast();

  const handleAddComment = (e) => {
    e.preventDefault();
    const text = newComment.trim();
    if (!text) return;
    setComments((prev) => [
      {
        id: Date.now(),
        user: 'قارئ المنصة',
        avatar: 'https://i.pravatar.cc/150?u=9',
        date: 'الآن',
        text,
        likes: 0,
      },
      ...prev,
    ]);
    setNewComment('');
    toast.success('تمت إضافة تعليقك بنجاح.');
  };

  return (
    <div className="w-full" dir="rtl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-[#0F5E42]/10 rounded-xl border border-[#0F5E42]/20">
          <MessageCircle className="text-[#0F5E42]" size={20} />
        </div>
        <h4 className="text-lg sm:text-xl font-black text-[#1C1917]">
          التعليقات{' '}
          <span className="text-[#0F5E42] text-xs bg-[#0F5E42]/10 px-2.5 py-0.5 rounded-full mr-2">
            {comments.length}
          </span>
        </h4>
      </div>

      {/* صندوق الإضافة */}
      <form
        onSubmit={handleAddComment}
        className="mb-6 bg-[#FAF8F5] border border-[#E7E0D4] p-2 rounded-2xl focus-within:border-[#0F5E42] transition-all"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="شاركنا رأيك أو سؤالك حول المقال..."
            className="flex-1 bg-transparent border-none outline-none text-[#1C1917] placeholder:text-[#A8A29E] text-sm font-medium px-3 py-2"
          />
          <button
            type="submit"
            className="bg-[#0F5E42] hover:bg-[#0A4631] text-white px-4 py-2.5 rounded-xl flex items-center gap-1.5 font-bold text-xs sm:text-sm transition-all cursor-pointer shrink-0"
          >
            <span>إرسال</span>
            <Send size={15} className="rotate-180" />
          </button>
        </div>
      </form>

      {/* قائمة التعليقات */}
      <div className="space-y-3 max-h-[380px] overflow-y-auto no-scrollbar">
        {comments.map((comment) => (
          <Motion.div
            key={comment.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#FAF8F5] border border-[#E7E0D4] p-4 rounded-2xl hover:border-[#0F5E42]/30 transition-colors"
          >
            <div className="flex gap-3">
              <img
                src={comment.avatar}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-[#E7E0D4] shrink-0"
                alt={comment.user}
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h5 className="font-black text-[#1C1917] text-sm truncate">{comment.user}</h5>
                  <span className="text-[11px] text-[#78716C]">{comment.date}</span>
                </div>
                <p className="text-[#44403C] leading-relaxed text-xs sm:text-sm mb-2">
                  {comment.text}
                </p>
                <div className="flex gap-4 pt-2 border-t border-[#E7E0D4]/60">
                  <button
                    type="button"
                    className="flex items-center gap-1 text-[#78716C] hover:text-rose-600 transition-colors text-xs font-bold cursor-pointer"
                  >
                    <Heart size={13} /> <span>{comment.likes}</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-1 text-[#78716C] hover:text-[#0F5E42] transition-colors text-xs font-bold cursor-pointer"
                  >
                    <Reply size={13} /> <span>رد</span>
                  </button>
                </div>
              </div>
            </div>
          </Motion.div>
        ))}
      </div>
    </div>
  );
};

export default CommentsSection;
