import { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import IntroScreen from './components/IntroScreen';
import AmbientEffects from './components/RelaxingEffects';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './pages/ArticlePage';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {/* 开场动画 */}
      {!introComplete && (
        <IntroScreen onComplete={() => setIntroComplete(true)} />
      )}

      {/* 主应用 */}
      <Router>
        <AmbientEffects />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home onResetIntro={() => setIntroComplete(false)} />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/article/:articleId" element={<ArticlePage />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}
