import React, { useState, useEffect, useCallback } from 'react';
import ReviewList from './ReviewList';
import ContentPreview from './ContentPreview';
import DecisionPanel from './DecisionPanel';
import { fetchAdminDataset } from '../adminService';

const AdminPendingReviews = () => {
  const [items, setItems] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookDetails, setBookDetails] = useState([]);
  const [articleDetails, setArticleDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContent, setSelectedContent] = useState(null);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminDataset();
      setItems(data.contents);
      setUsers(data.users);
      setBookDetails(data.bookDetails);
      setArticleDetails(data.articleDetails);

      setSelectedContent((prev) => {
        if (prev) {
          const prevId = prev.content_id || prev.id;
          const refreshed = data.contents.find(
            (c) => String(c.content_id || c.id) === String(prevId)
          );
          if (refreshed) return refreshed;
        }
        return data.contents.find((c) => c.status !== 'PUBLISHED') || data.contents[0] || null;
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const handleSelect = (item) => {
    setSelectedContent(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDecisionComplete = (event) => {
    if (!event) return;
    if (event.type === 'DELETE') {
      const remaining = items.filter((c) => String(c.content_id || c.id) !== String(event.id));
      setItems(remaining);
      setSelectedContent(remaining.find((c) => c.status !== 'PUBLISHED') || remaining[0] || null);
    } else if (event.type === 'UPDATE') {
      const updated = items.map((c) =>
        String(c.content_id || c.id) === String(event.id)
          ? { ...c, status: event.status }
          : c
      );
      setItems(updated);
      setSelectedContent((prev) => (prev ? { ...prev, status: event.status } : null));
    }
  };

  const selectedId = selectedContent?.content_id || selectedContent?.id;
  const authorId = selectedContent?.author || selectedContent?.user;
  const authorUser = users.find((u) => String(u.id) === String(authorId)) || {};
  const matchedBookDetail = bookDetails.find((b) => String(b.content) === String(selectedId));
  const matchedArticleDetail = articleDetails.find((a) => String(a.content) === String(selectedId));

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1C1917]">مركز مراجعة واعتماد المحتوى</h1>
          <p className="text-xs text-[#78716C] font-semibold mt-0.5">
            تدقيق الكتب والمقالات الواردة قبل نشرها للجمهور في المنصة
          </p>
        </div>
      </div>

      <div className="flex flex-col-reverse lg:flex-row gap-6 items-start">
        <div className="w-full lg:flex-1 space-y-6 min-w-0">
          <ContentPreview
            ContentPreviewData={selectedContent}
            user={authorUser}
            bookDetail={matchedBookDetail}
            articleDetail={matchedArticleDetail}
          />
          <DecisionPanel
            ContentPreviewData={selectedContent}
            onDecisionComplete={handleDecisionComplete}
          />
        </div>

        <aside className="w-full lg:w-[360px] xl:w-[390px] shrink-0">
          <ReviewList
            items={items}
            loading={loading}
            selectedId={selectedId}
            onSelect={handleSelect}
            onRefresh={loadQueue}
          />
        </aside>
      </div>
    </div>
  );
};

export default AdminPendingReviews;
