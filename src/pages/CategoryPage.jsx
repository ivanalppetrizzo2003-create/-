import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CATEGORIES, filterArticles, getSubcategoriesWithCount } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import { playDeep } from '../utils/sounds';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [activeSubcategory, setActiveSubcategory] = useState(null);

  const category = CATEGORIES[categoryId];

  if (!category) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p className="empty-state-text">未找到该分类</p>
        </div>
      </div>
    );
  }

  const articles = filterArticles(categoryId, activeSubcategory);
  const subcategoriesWithCount = getSubcategoriesWithCount(categoryId);
  // Get all possible subcategories from the category definition
  const allSubcategories = category.subcategories;

  return (
    <div className="page-container fade-in">
      {/* Category Header */}
      <button
        className="article-reader-back"
        onClick={() => {
          playDeep();
          navigate('/');
        }}
        style={{ marginBottom: '2rem', display: 'inline-block' }}
      >
        ← 返回首页
      </button>

      <div className="category-header">
        <div className={`category-header-icon ${categoryId}`}>
          {category.icon}
        </div>
        <div className="category-header-info">
          <h1 className="category-header-title">{category.name}</h1>
          <p className="category-header-desc">{category.description}</p>
        </div>
      </div>

      <div className="category-layout">
        {/* 左侧：思维盲区与缺陷 */}
        <div className="category-sidebar">
          {category.weaknesses && category.weaknesses.length > 0 && (
            <div className="reflection-widget weakness fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="reflection-title">
                <span style={{ fontSize: '1.2rem' }}>⚠️</span> 思维盲区
              </h3>
              <div className="reflection-list">
                {category.weaknesses.map((item, i) => (
                  <div key={i} className="reflection-item">{item}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 中间：文章列表 */}
        <div className="category-main">
          {articles.length > 0 ? (
            <div className="article-list">
              {articles.map((article, index) => (
                <div key={article.id} className="stagger-item" style={{ animationDelay: `${index * 0.08}s` }}>
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📝</div>
              <p className="empty-state-text">该分类下暂无文章，等待灵感降临...</p>
            </div>
          )}
        </div>

        {/* 右侧：思维优势与长处 */}
        <div className="category-sidebar">
          {category.strengths && category.strengths.length > 0 && (
            <div className="reflection-widget strength fade-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="reflection-title">
                <span style={{ fontSize: '1.2rem' }}>💡</span> 思维优势
              </h3>
              <div className="reflection-list">
                {category.strengths.map((item, i) => (
                  <div key={i} className="reflection-item">{item}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
