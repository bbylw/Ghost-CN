import { Link } from 'react-router-dom';

interface FooterProps {
  /** full = big hero footer (home); compact = single-line (article pages) */
  variant?: 'full' | 'compact';
}

export default function Footer({ variant = 'compact' }: FooterProps) {
  if (variant === 'full') {
    return (
      <footer className="footer">
        <div className="wrap">
          <p className="footer-hero reveal">
            拥有你的
            <br />
            <em>品牌与受众</em>。
          </p>
          <div className="footer-grid">
            <div>
              <Link to="/" className="brand">
                Ghost<span className="dot"></span>
              </Link>
              <p style={{ color: 'var(--mute)', fontSize: 14, marginTop: 16, maxWidth: '34ch' }}>
                中文文档 —— 基于 Ghost 官方文档翻译整理，帮助中文创作者更快上手。
              </p>
            </div>
            <div>
              <h5>文档</h5>
              <ul>
                <li><Link to="/introduction">简介</Link></li>
                <li><Link to="/install">安装</Link></li>
                <li><Link to="/publishing">内容发布</Link></li>
                <li><Link to="/members">会员系统</Link></li>
              </ul>
            </div>
            <div>
              <h5>资源</h5>
              <ul>
                <li><Link to="/product">产品方向</Link></li>
                <li><a href="https://docs.ghost.org/themes/" target="_blank" rel="noreferrer">主题</a></li>
                <li><a href="https://docs.ghost.org/content-api/" target="_blank" rel="noreferrer">API</a></li>
                <li><a href="https://docs.ghost.org/migration/" target="_blank" rel="noreferrer">迁移</a></li>
              </ul>
            </div>
            <div>
              <h5>官方</h5>
              <ul>
                <li><a href="https://ghost.org/" target="_blank" rel="noreferrer">Ghost 官网</a></li>
                <li><a href="https://github.com/TryGhost/Ghost" target="_blank" rel="noreferrer">GitHub</a></li>
                <li><a href="https://forum.ghost.org/" target="_blank" rel="noreferrer">论坛</a></li>
                <li><a href="https://ghost.org/pricing/" target="_blank" rel="noreferrer">Ghost(Pro)</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © 2013–2026 Ghost Foundation ·{' '}
              <a href="https://github.com/TryGhost/Ghost/blob/main/LICENSE" target="_blank" rel="noreferrer">
                MIT 许可协议
              </a>
            </span>
            <span>
              非官方中文文档 · 内容译自{' '}
              <a href="https://docs.ghost.org" target="_blank" rel="noreferrer">docs.ghost.org</a>
            </span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-bottom">
          <span>
            © 2013–2026 Ghost Foundation ·{' '}
            <a href="https://github.com/TryGhost/Ghost/blob/main/LICENSE" target="_blank" rel="noreferrer">MIT</a>
          </span>
          <span>
            内容译自{' '}
            <a href="https://docs.ghost.org" target="_blank" rel="noreferrer">
              docs.ghost.org
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
