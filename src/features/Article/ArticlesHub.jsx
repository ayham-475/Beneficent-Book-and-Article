import React, { useContext, useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import TrendingArticles from './TrendingArticle';
import ArticleCategories from './ArticleCategories';
import MainArticlesGrid from './MainArticlesGrid';
import EliteAuthors from './EliteAuthors';
import ArticleHero from './ArticleHero';
import ArticleCTA from './ArticleCTA';
import Header from '../../App/Public/Layout/Hedder';
import Footer from '../../App/Public/Layout/Fotter';
import { ContentDataContext } from '../../pages/User/Content Adminstorition/ArticlesHome/ArticlesContext';
import { api } from '../../services/apiClient';
import { FALLBACK_ARTICLES } from '../../App/Public/data/fallbackCatalog';

const Articles = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const contextContent = useContext(ContentDataContext);

  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  useEffect(() => {
    const getContent = async () => {
      try {
        const data = await api.get('/rest/Content-articles/');
        if (Array.isArray(data)) {
          const apiArticles = data.filter((item) => item.content_type === 'ARTICLE');
          if (apiArticles.length > 0) {
            setArticles(apiArticles);
            return;
          }
        }
        const ctxArticles = Array.isArray(contextContent)
          ? contextContent.filter((item) => item.content_type === 'ARTICLE')
          : [];
        setArticles(ctxArticles.length > 0 ? ctxArticles : FALLBACK_ARTICLES);
      } catch {
        const ctxArticles = Array.isArray(contextContent)
          ? contextContent.filter((item) => item.content_type === 'ARTICLE')
          : [];
        setArticles(ctxArticles.length > 0 ? ctxArticles : FALLBACK_ARTICLES);
      }
    };
    getContent();
  }, [contextContent]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchCat =
        !selectedCategory ||
        selectedCategory === 'الكل' ||
        (a.category && a.category.includes(selectedCategory));

      const matchQuery =
        !q ||
        (a.title && a.title.toLowerCase().includes(q)) ||
        (a.description && a.description.toLowerCase().includes(q)) ||
        (a.author_id && String(a.author_id).toLowerCase().includes(q)) ||
        (a.category && a.category.toLowerCase().includes(q));

      return matchCat && matchQuery;
    });
  }, [articles, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('الكل');
    if (searchParams.has('q')) setSearchParams({});
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#1C1917] overflow-x-hidden" dir="rtl">
      <Header />
      <ArticleHero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ArticleCategories
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <TrendingArticles
        Articles={filteredArticles}
        title={
          selectedCategory && selectedCategory !== 'الكل'
            ? `مقالات ${selectedCategory}`
            : 'أحدث المقالات والدراسات'
        }
        onResetFilters={handleResetFilters}
      />
      <MainArticlesGrid articles={articles} />
      <EliteAuthors contentType="ARTICLE" />
      <ArticleCTA />
      <Footer />
    </div>
  );
};

export default Articles;
