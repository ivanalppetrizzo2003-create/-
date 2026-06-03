import { useState, useEffect, useMemo } from 'react';
import { QUOTES } from '../quotes';
import { playIntroPiano } from '../utils/sounds';

export default function IntroScreen({ onComplete }) {
  const [phase, setPhase] = useState('prism');
  const [fadeOut, setFadeOut] = useState(false);
  const [visible, setVisible] = useState(true);

  // 播放启动钢琴音效
  useEffect(() => {
    playIntroPiano();
  }, []);

  // 棱镜动画完成后显示激励语
  useEffect(() => {
    const quoteTimer = setTimeout(() => setPhase('quote'), 3500);
    return () => clearTimeout(quoteTimer);
  }, []);

  const handleEnter = () => {
    if (phase !== 'quote') return;
    setFadeOut(true);
    setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 800);
  };

  // 生成warp speed星光
  const stars = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    angle: Math.random() * 360,
    delay: Math.random() * 1.5,
  })), []);

  // 随机抽取并在四周漂浮的句子：数量增加到 40 句，遍布全屏但避开中心
  const floatingTexts = useMemo(() => {
    const shuffled = [...QUOTES].sort(() => 0.5 - Math.random());
    
    // 生成避开中心的坐标
    const generateCoord = () => {
      let x, y;
      do {
        x = Math.random() * 100;
        y = Math.random() * 100;
        // 避开中心 25% 到 75% 的区域（留给中心的引言和按钮）
      } while (x > 25 && x < 75 && y > 25 && y < 75);
      
      return { x, y };
    };

    return shuffled.slice(0, 40).map((text, i) => {
      const { x, y } = generateCoord();
      return {
        id: i,
        text,
        top: `${y}%`,
        left: `${x}%`,
        // 速度更快，形成连绵不绝的效果
        animDuration: `${5 + Math.random() * 8}s`,
        animDelay: `${Math.random() * 6}s`,
        fontSize: `${0.8 + Math.random() * 0.8}rem`,
        opacity: 0.8 + Math.random() * 0.2,
      };
    });
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`intro-screen ${fadeOut ? 'fade-out' : ''}`}
      onClick={handleEnter}
    >
      {/* === 棱镜爆发阶段 === */}
      <div className={`intro-prism-phase ${phase !== 'prism' ? 'shrink' : ''}`}>
        
        {/* 背景：星际穿越效果 */}
        <div className="warp-speed-container">
          {stars.map(star => (
            <div 
              key={star.id} 
              className="warp-star" 
              style={{
                '--angle': `${star.angle}deg`,
                animationDelay: `${star.delay}s`
              }} 
            />
          ))}
        </div>

        {/* 爆发光环 */}
        <div className="center-burst" />

        {/* 氛围色块散开 */}
        <div className="color-splash" />

        <div className="light-beam-in" />
        
        <div className="prism-shape">
          <div className="prism-triangle" />
        </div>
        
        <div className="light-beams-out">
          <div className="beam beam-1" />
          <div className="beam beam-2" />
          <div className="beam beam-3" />
          <div className="beam beam-4" />
          <div className="beam beam-5" />
          <div className="beam beam-6" />
        </div>
      </div>

      {/* === 激励语阶段 === */}
      {phase === 'quote' && (
        <div className="intro-quote-phase">
          {/* 四周漂浮的句子 - 更密集、遍布屏幕 */}
          <div className="floating-quotes-container">
            {floatingTexts.map(item => (
              <div 
                key={item.id} 
                className="floating-quote-item"
                style={{
                  top: item.top,
                  left: item.left,
                  fontSize: item.fontSize,
                  animationDuration: item.animDuration,
                  animationDelay: item.animDelay,
                  '--target-opacity': item.opacity 
                }}
              >
                {item.text}
              </div>
            ))}
          </div>

          <div className="intro-quote-content">
            <div className="intro-quote-mark">"</div>
            <div className="intro-quote-text">
              偏见源于视角的单一。<br />
              让白光穿过棱镜，<br />
              看清世界的本来面目。
            </div>
            <div className="intro-quote-divider" />
            <div className="intro-quote-name">棱 镜 · Prism</div>
            <div className="intro-enter-btn">
              ▶ 开启折射
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
