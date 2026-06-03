import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  // 首页不显示顶栏
  if (location.pathname === '/') return null;

  return (
    <nav className="navbar" style={{ justifyContent: 'flex-start', padding: '1rem 2rem' }}>
      <button className="nav-back-btn" onClick={() => navigate(-1)}>
        <span className="navbar-logo-icon" style={{marginRight: '8px', fontSize: '1.2rem'}}>←</span>
        返回上页
      </button>
    </nav>
  );
}
