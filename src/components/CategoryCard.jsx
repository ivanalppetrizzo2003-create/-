import { Link } from 'react-router-dom';
import { CATEGORIES, getArticleCountByCategory } from '../data/articles';

export default function CategoryCard({ categoryId }) {
  const cat = CATEGORIES[categoryId];
  const count = getArticleCountByCategory(categoryId);

  return (
    <Link to={`/category/${categoryId}`} className="category-card" data-category={categoryId}>
      <span className="category-card-icon">{cat.icon}</span>
      <div className="category-card-info">
        <div className="category-card-title">{cat.name}</div>
        <div className="category-card-count">{count} 篇文章</div>
      </div>
      <span className="category-card-arrow">→</span>
    </Link>
  );
}
