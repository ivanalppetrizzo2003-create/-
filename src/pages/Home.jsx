import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { playPop, playDeep } from '../utils/sounds';

const CATEGORIES = [
  { 
    id: 'politics', label: '政治', icon: '🏛️', angle: 0, 
    desc: '权力博弈与社会结构的深度解析', color: 'var(--politics)',
    meshColors: ['#ec4899', '#be185d', '#831843'] 
  },
  { 
    id: 'economics', label: '经济', icon: '📊', angle: 60, 
    desc: '财富流动与商业逻辑的底层思考', color: 'var(--economics)',
    meshColors: ['#3b82f6', '#1d4ed8', '#1e3a8a'] 
  },
  { 
    id: 'culture', label: '文化', icon: '🎭', angle: 120, 
    desc: '思想流变与人类文明的璀璨结晶', color: 'var(--culture)',
    meshColors: ['#a855f7', '#7e22ce', '#581c87'] 
  },
  { 
    id: 'health', label: '健康', icon: '🧬', angle: 180, 
    desc: '生命科学与身心平衡的终极密码', color: 'var(--health)',
    meshColors: ['#10b981', '#047857', '#064e3b'] 
  },
  { 
    id: 'learning', label: '学习', icon: '📚', angle: 240, 
    desc: '认知升级与知识体系的构建法则', color: 'var(--learning)',
    meshColors: ['#f59e0b', '#b45309', '#78350f'] 
  },
  { 
    id: 'other', label: '其他', icon: '✨', angle: 300, 
    desc: '灵感碎片与生活感悟的未命名角落', color: 'var(--other)',
    meshColors: ['#94a3b8', '#475569', '#0f172a'] 
  },
];

export default function Home({ onResetIntro }) {
  const navigate = useNavigate();
  const [hoveredCat, setHoveredCat] = useState(null);
  const [bgBurst, setBgBurst] = useState(null);
  const [exitingCat, setExitingCat] = useState(null);
  const [portalPos, setPortalPos] = useState({ x: 0, y: 0 });

  // 当悬停类别改变时，触发炸裂重绘动画
  useEffect(() => {
    if (hoveredCat && !exitingCat) {
      setBgBurst(hoveredCat);
    } else if (!exitingCat) {
      setBgBurst(null);
    }
  }, [hoveredCat, exitingCat]);

  // 生成中心粒子的初始数据
  const centerParticles = useMemo(() => {
    return Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      angle: Math.random() * 360,
      distance: 200 + Math.random() * 500, 
      size: 1 + Math.random() * 7,
      rotation: Math.random() * 720,
      delay: Math.random() * 0.5, 
    }));
  }, []);

  const handleCategoryClick = (cat, e) => {
    if (exitingCat) return; // 阻止多次点击
    
    // 获取点击位置
    const rect = e.currentTarget.getBoundingClientRect();
    setPortalPos({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    });
    
    setExitingCat(cat.id);
    playPop();
    
    // 延迟 1 秒后跳转，让满屏色彩扩散动画播完
    setTimeout(() => {
      navigate(`/category/${cat.id}`);
    }, 1000);
  };

  const activeColor = hoveredCat ? CATEGORIES.find(c => c.id === hoveredCat)?.color : 'transparent';

  return (
    <div className={`home-container ${exitingCat ? 'exiting' : ''}`}>
      
      {/* 炫酷的页面切换特效：点击位置扩散出的色彩传送门 */}
      {exitingCat && (
        <div 
          className="transition-portal" 
          style={{ 
            background: CATEGORIES.find(c => c.id === exitingCat).color,
            left: portalPos.x,
            top: portalPos.y
          }} 
        />
      )}

      {/* 流体渐变网格背景 (Mesh Gradients) */}
      {CATEGORIES.map((cat) => (
        <div 
          key={`bg-${cat.id}`} 
          className={`dynamic-bg mesh-bg ${bgBurst === cat.id ? 'active burst' : ''}`}
        >
          <div className="mesh-blob blob-1" style={{ backgroundColor: cat.meshColors[0] }} />
          <div className="mesh-blob blob-2" style={{ backgroundColor: cat.meshColors[1] }} />
          <div className="mesh-blob blob-3" style={{ backgroundColor: cat.meshColors[2] }} />
        </div>
      ))}
      
      {/* 质感叠层：噪点与精密网格 */}
      <div className="texture-overlay noise-overlay" />
      <div className="texture-overlay grid-overlay" />
      <div className="texture-overlay glowing-lines" />

      {/* 随选项变色的环境光遮罩 - 让底色保持深邃 */}
      <div 
        className={`dynamic-bg-overlay ${bgBurst ? 'active' : ''}`} 
        style={{
          background: hoveredCat 
            ? `radial-gradient(circle at center, transparent 0%, rgba(12,12,18,0.7) 40%, rgba(8,8,12,0.95) 100%)`
            : `radial-gradient(circle at center, rgba(18,18,27,0.7) 0%, rgba(18,18,27,1) 100%)`
        }}
      />

      <div className="orbit-section">
        
        <div className={`orbit-container ${(hoveredCat || exitingCat) ? 'paused' : ''}`}>
          
          {/* 超大光束：化作光照亮背景 */}
          <div 
            className={`center-light-beam ${hoveredCat ? 'exploded' : ''}`}
            style={{
              background: `radial-gradient(circle, ${activeColor} 0%, transparent 60%)`
            }}
          />

          {/* 中心 - 粒子散开/聚拢效果 */}
          <div className="orbit-center-wrapper">
            {centerParticles.map((p) => (
              <div
                key={p.id}
                className={`center-particle ${hoveredCat ? 'exploded' : ''}`}
                style={{
                  '--angle': `${p.angle}deg`,
                  '--distance': `${p.distance}px`,
                  '--rotation': `${p.rotation}deg`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  transitionDelay: hoveredCat ? `${p.delay * 0.3}s` : `${p.delay}s`, 
                  background: activeColor !== 'transparent' ? activeColor : '#fff',
                  boxShadow: `0 0 ${p.size * 2}px ${activeColor !== 'transparent' ? activeColor : '#fff'}`,
                  borderRadius: p.size > 4 ? '50%' : '2px',
                }}
              />
            ))}
            
            <div 
              className={`orbit-center-core ${hoveredCat ? 'exploded' : ''}`}
              onClick={() => {
                playDeep();
                onResetIntro();
              }}
              style={{ cursor: 'pointer' }}
              title="重新观看开场动画"
            >
              <div className="orbit-center-icon">◈</div>
            </div>
          </div>

          <div className="orbit-track" />

          {/* 旋转星环 */}
          <div className="orbit-ring">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className={`orbit-item ${hoveredCat && hoveredCat !== cat.id ? 'dimmed' : ''}`}
                style={{ '--angle': `${cat.angle}deg` }}
                onMouseEnter={() => setHoveredCat(cat.id)}
                onMouseLeave={() => setHoveredCat(null)}
                onClick={(e) => handleCategoryClick(cat, e)}
              >
                <div className="orbit-item-counter-spinner">
                  <div className={`orbit-item-inner ${cat.id} ${hoveredCat === cat.id ? 'hovered' : ''}`}>
                    <span className="orbit-item-icon">{cat.icon}</span>
                    <span className="orbit-item-name">{cat.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 动态描述 */}
        <div className={`orbit-description ${hoveredCat ? 'visible' : ''}`}>
          {hoveredCat && (
            <>
              <span className="orbit-desc-icon">
                {CATEGORIES.find(c => c.id === hoveredCat)?.icon}
              </span>
              <span className="orbit-desc-text">
                {CATEGORIES.find(c => c.id === hoveredCat)?.desc}
              </span>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
