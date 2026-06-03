import { useLocation } from 'react-router-dom';

export default function Footer() {
  const location = useLocation();

  // 首页全屏沉浸，不需要底部信息栏
  if (location.pathname === '/') return null;

  return (
    <footer className="footer">
      <p>◈ 棱镜 · Prism — 折射世界的多面色彩</p>
      <p style={{ marginTop: '4px' }}>© {new Date().getFullYear()}</p>
    </footer>
  );
}
