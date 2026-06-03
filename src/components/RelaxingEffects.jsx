import { useEffect, useRef, useCallback } from 'react';

import { useLocation } from 'react-router-dom';

// 画布星空组件，提供极致的星空沉浸感
function StarfieldCanvas() {
  const canvasRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      // 在屏幕上生成更多星星，进一步拉满沉浸感
      const starCount = Math.floor((canvas.width * canvas.height) / 800); 
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        // 星星变得更大、更有层次感
        radius: Math.random() * 2.2 + 0.3,
        // 初始透明度提高，整体更亮
        alpha: Math.random() * 0.7 + 0.3,
        // 移动速度（视差感）稍微加快
        speed: Math.random() * 0.25 + 0.05,
        // 闪烁速度
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
        // 颜色偏好：稍微偏蓝/紫/黄，增加真实感
        hue: [220, 240, 280, 40, 60][Math.floor(Math.random() * 5)]
      }));
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(star => {
        // 星星缓慢向上飘动
        star.y -= star.speed;
        
        // 稍微加一点横向漂移，感觉更像置身宇宙
        star.x -= star.speed * 0.2;

        // 如果超出边界，重新从底部/右侧生成
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }
        if (star.x < 0) {
          star.x = canvas.width;
          star.y = Math.random() * canvas.height;
        }

        // 星星闪烁逻辑
        star.alpha += star.twinkleSpeed * star.twinkleDir;
        if (star.alpha > 1) {
          star.alpha = 1;
          star.twinkleDir = -1;
        } else if (star.alpha < 0.1) {
          star.alpha = 0.1;
          star.twinkleDir = 1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${star.hue}, 80%, 80%, ${star.alpha})`;
        
        // 为稍微大一点的星星添加发光效果
        if (star.radius > 1.2) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = `hsla(${star.hue}, 80%, 80%, ${star.alpha})`;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1, // 确保在深色背景之上
        opacity: location.pathname === '/' ? 0.9 : 0.15, // 非首页降低透明度
        transition: 'opacity 1s ease-in-out' // 切换页面时平滑过渡
      }}
    />
  );
}



export default function RelaxingEffects() {
  const glowRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (glowRef.current) {
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    }
  }, []);

  const handleClick = useCallback((e) => {
    // 更多层的波纹，更明显的特效
    for (let i = 0; i < 3; i++) {
      const ripple = document.createElement('div');
      ripple.className = 'click-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.style.animationDelay = `${i * 0.15}s`;
      ripple.style.borderColor = `hsla(${250 + i * 20}, 80%, 70%, ${0.5 - i * 0.15})`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1200);
    }
    
    // 点击处的粒子爆破
    for (let i = 0; i < 8; i++) {
      const burst = document.createElement('div');
      burst.className = 'click-burst';
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;
      const angle = (Math.PI * 2 / 8) * i;
      const distance = 40 + Math.random() * 40;
      burst.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      burst.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
      burst.style.background = `hsl(${Math.random() * 360}, 80%, 70%)`;
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 600);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
    };
  }, [handleMouseMove, handleClick]);

  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      {/* 极高沉浸感：全屏星空画布 */}
      <StarfieldCanvas />

      <div className="mouse-glow" ref={glowRef} />
    </>
  );
}
