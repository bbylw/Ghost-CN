import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <>
      <header className="article-header">
        <div className="wrap">
          <nav className="crumb" aria-label="面包屑">
            <Link to="/">首页</Link>
            <span className="sep">/</span>
            <span>404</span>
          </nav>
          <h1 className="article-title">
            这个页面<em>不存在</em>。
          </h1>
          <p className="article-lead">
            你要找的内容可能已被移动或从未存在。回到首页，或从导航中选择一个章节继续阅读。
          </p>
        </div>
      </header>
      <main className="wrap" style={{ paddingTop: 56, paddingBottom: 120 }}>
        <div className="doc-grid">
          <Link to="/introduction" className="doc-card wide">
            <span className="index">/introduction</span>
            <h3>简介 &amp; 核心功能</h3>
            <p>从这里开始了解 Ghost。</p>
            <span className="arrow">开始阅读 →</span>
          </Link>
          <Link to="/" className="doc-card narrow">
            <span className="index">/</span>
            <h3>返回首页</h3>
            <p>浏览全部文档章节。</p>
            <span className="arrow">回到首页 →</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
