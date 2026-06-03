import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/articles';
import { playPop } from '../utils/sounds';

export default function ArticleCard({ article }) {
  const cat = CATEGORIES[article.category];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Link to={`/article/${article.id}`} className="article-card" onClick={playPop}>
      <div className="article-card-meta">
        <span className={`article-card-tag ${article.category}`}>
          {cat.icon} {cat.name}
        </span>
        <span className="article-card-sub-tag">/ {article.subcategory}</span>
        <span className="article-card-date">{formatDate(article.date)}</span>
      </div>
      <h3 className="article-card-title">{article.title}</h3>
      <p className="article-card-excerpt">{article.excerpt}</p>
    </Link>
  );
}
