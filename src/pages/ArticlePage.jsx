import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getArticleById, CATEGORIES } from '../data/articles';
import { playDeep, playSwitch } from '../utils/sounds';

export default function ArticlePage() {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const article = getArticleById(articleId);
  const [activeTab, setActiveTab] = useState('original'); // 'original', 'optimized', 'mirror'

  if (!article) {
    return (
      <div className="article-reader">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p className="empty-state-text">文章未找到</p>
        </div>
      </div>
    );
  }

  const category = CATEGORIES[article.category];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#34d399'; // 绿色
    if (score >= 60) return '#fbbf24'; // 黄色
    return '#f43f5e'; // 红色
  };

  return (
    <div className="article-reader fade-in">
      {/* Back Button */}
      <button
        className="article-reader-back"
        onClick={() => {
          playDeep();
          navigate(-1);
        }}
      >
        ← 返回
      </button>

      {/* Article Header */}
      <header className="article-reader-header">
        <h1 className="article-reader-title">{article.title}</h1>
        <div className="article-reader-meta" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span className={`article-card-tag ${article.category}`}>
            {category.icon} {category.name}
          </span>
          <span className="article-card-sub-tag">/ {article.subcategory}</span>
          <span style={{ marginLeft: 'auto', marginRight: '1rem', color: 'var(--text-dim)' }}>{formatDate(article.date)}</span>
          
          {/* 版本切换胶囊按钮 (三段式) */}
          <div className="version-toggle-pill">
            <button 
              className={`toggle-option ${activeTab === 'original' ? 'active' : ''}`}
              onClick={() => {
                if (activeTab !== 'original') playSwitch();
                setActiveTab('original');
              }}
            >
              📝 原始灵感
            </button>
            <button 
              className={`toggle-option ${activeTab === 'optimized' ? 'active' : ''}`}
              onClick={() => {
                if (activeTab !== 'optimized') playSwitch();
                setActiveTab('optimized');
              }}
            >
              ✨ 深度打磨
            </button>
            {article.reflection && (
              <button 
                className={`toggle-option ${activeTab === 'mirror' ? 'active' : ''}`}
                onClick={() => {
                  if (activeTab !== 'mirror') playSwitch();
                  setActiveTab('mirror');
                }}
              >
                🪞 认知镜像
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Content Rendering based on Tab */}
      <div className="article-content fade-in" key={activeTab}>
        {activeTab === 'original' && (
          <ReactMarkdown>{article.originalContent || article.content}</ReactMarkdown>
        )}
        
        {activeTab === 'optimized' && (
          <ReactMarkdown>{article.optimizedContent || article.content}</ReactMarkdown>
        )}

        {activeTab === 'mirror' && article.reflection && (
          <div className="mirror-panel">
            {/* 多维度打分模块 */}
            {article.reflection.scores && (
              <div className="scoring-module">
                <h3 className="scoring-title">📊 多维度认知分析</h3>
                <div className="scoring-grid">
                  <div className="score-item">
                    <div className="score-label">
                      <span>逻辑严密性</span>
                      <span className="score-value">{article.reflection.scores.logic}</span>
                    </div>
                    <div className="score-bar-bg">
                      <div className="score-bar-fill" style={{ width: `${article.reflection.scores.logic}%`, backgroundColor: getScoreColor(article.reflection.scores.logic) }}></div>
                    </div>
                  </div>
                  <div className="score-item">
                    <div className="score-label">
                      <span>思维深度</span>
                      <span className="score-value">{article.reflection.scores.depth}</span>
                    </div>
                    <div className="score-bar-bg">
                      <div className="score-bar-fill" style={{ width: `${article.reflection.scores.depth}%`, backgroundColor: getScoreColor(article.reflection.scores.depth) }}></div>
                    </div>
                  </div>
                  <div className="score-item">
                    <div className="score-label">
                      <span>原创发散性</span>
                      <span className="score-value">{article.reflection.scores.originality}</span>
                    </div>
                    <div className="score-bar-bg">
                      <div className="score-bar-fill" style={{ width: `${article.reflection.scores.originality}%`, backgroundColor: getScoreColor(article.reflection.scores.originality) }}></div>
                    </div>
                  </div>
                  <div className="score-item">
                    <div className="score-label">
                      <span>落地可行性</span>
                      <span className="score-value">{article.reflection.scores.feasibility}</span>
                    </div>
                    <div className="score-bar-bg">
                      <div className="score-bar-fill" style={{ width: `${article.reflection.scores.feasibility}%`, backgroundColor: getScoreColor(article.reflection.scores.feasibility) }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mirror-card flaws">
              <h3 className="mirror-card-title">🚨 思维破壁</h3>
              <p>{article.reflection.flaws}</p>
            </div>
            <div className="mirror-card corrections">
              <h3 className="mirror-card-title">🛠️ 路径纠正</h3>
              <p>{article.reflection.corrections}</p>
            </div>
            <div className="mirror-card analogy">
              <h3 className="mirror-card-title">🎭 万物类比</h3>
              <p>{article.reflection.analogy}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
