import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { useReveal } from '../hooks/useReveal';

export default function Home() {
  const ref = useReveal();
  return (
    <div ref={ref}>
      <header className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="wrap hero-inner">
          <div className="reveal">
            <span className="eyebrow">开源 · Node.js · 无头 CMS</span>
            <h1 className="hero-title">
              Publish <em>fearlessly</em>.
              <span className="cn">为独立创作而生</span>
            </h1>
          </div>

          <div className="hero-meta">
            <p className="hero-lead reveal" style={{ '--i': 1 } as React.CSSProperties}>
              Ghost 是 <strong>GitHub 上排名第一的 CMS</strong>，被 Apple、Mozilla、DuckDuckGo、Cloudflare
              等在生产环境中使用。它把开放平台的自由与封闭平台的精致合二为一 ——
              让你真正拥有自己的品牌、内容与受众。
            </p>
            <div className="hero-actions reveal" style={{ '--i': 2 } as React.CSSProperties}>
              <Link to="/introduction" className="btn btn-primary" viewTransition>阅读简介</Link>
              <Link to="/install" className="btn btn-ghost" viewTransition>开始安装</Link>
            </div>
          </div>

          <div className="stats reveal" style={{ '--i': 3 } as React.CSSProperties}>
            <div className="stat"><div className="stat-num"><em>#1</em></div><div className="stat-label">GitHub CMS</div></div>
            <div className="stat"><div className="stat-num">100M<em>+</em></div><div className="stat-label">累计下载</div></div>
            <div className="stat"><div className="stat-num"><em>0</em>%</div><div className="stat-label">支付交易费</div></div>
            <div className="stat"><div className="stat-num">2013</div><div className="stat-label">非营利基金会</div></div>
          </div>
        </div>
      </header>

      <main>
        {/* Chapter 01 */}
        <section className="chapter">
          <div className="wrap">
            <div className="chapter-head">
              <div className="chapter-num reveal">01</div>
              <div className="chapter-title-wrap">
                <span className="chapter-kicker reveal">核心文档</span>
                <h2 className="chapter-title reveal" style={{ '--i': 1 } as React.CSSProperties}>
                  从安装到发布，<em>一路清晰</em>的开发者指南。
                </h2>
              </div>
            </div>
            <div className="doc-grid">
              <Link to="/introduction" className="doc-card wide tall reveal">
                <span className="index">/introduction</span>
                <h3>简介 &amp; 核心功能</h3>
                <p>Ghost 与 WordPress、Substack 有何不同？内置会员、原生 API、专业编辑器、世界级 SEO —— 一次看懂它的全部优势。</p>
                <span className="arrow">开始阅读 →</span>
              </Link>
              <Link to="/install" className="doc-card narrow tall reveal" style={{ '--i': 1 } as React.CSSProperties}>
                <span className="index">/install</span>
                <h3>安装</h3>
                <p>Ghost-CLI、Ubuntu、Docker、本地与云托管。</p>
                <span className="arrow">部署 →</span>
              </Link>
              <Link to="/publishing" className="doc-card narrow reveal" style={{ '--i': 2 } as React.CSSProperties}>
                <span className="index">/publishing</span>
                <h3>内容发布</h3>
                <p>编辑器、动态卡片、Lexical 存储、标签与页面。</p>
                <span className="arrow">创作 →</span>
              </Link>
              <Link to="/members" className="doc-card wide reveal" style={{ '--i': 3 } as React.CSSProperties}>
                <span className="index">/members</span>
                <h3>会员与订阅</h3>
                <p>把受众变成可持续的业务。无密码认证、Stripe 直连、内容分级、0% 收入分成 —— 全部原生内置。</p>
                <span className="arrow">建立收入 →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Chapter 02 */}
        <section className="chapter">
          <div className="wrap">
            <div className="chapter-head">
              <div className="chapter-num reveal">02</div>
              <div className="chapter-title-wrap">
                <span className="chapter-kicker reveal">开发者资源</span>
                <h2 className="chapter-title reveal" style={{ '--i': 1 } as React.CSSProperties}>
                  把 Ghost 当作<em>无头 CMS</em>，接入任何前端。
                </h2>
              </div>
            </div>
            <div className="doc-grid">
              <Link to="/product" className="doc-card reveal">
                <span className="index">/product</span><h3>产品方向</h3>
                <p>我们如何做决策、如何提交功能请求、路线图如何运作。</p><span className="arrow">了解理念 →</span>
              </Link>
              <a href="https://docs.ghost.org/themes/" target="_blank" rel="noreferrer" className="doc-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                <span className="index">/themes</span><h3>主题指南</h3>
                <p>用 Handlebars 构建完全自定义的设计模板。</p><span className="arrow">开始构建 ↗</span>
              </a>
              <a href="https://docs.ghost.org/content-api/" target="_blank" rel="noreferrer" className="doc-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                <span className="index">/content-api</span><h3>Content API</h3>
                <p>Just JSON™。以编程方式读写 Ghost 内容的 REST API。</p><span className="arrow">查看 API ↗</span>
              </a>
              <a href="https://docs.ghost.org/jamstack/" target="_blank" rel="noreferrer" className="doc-card reveal" style={{ '--i': 3 } as React.CSSProperties}>
                <span className="index">/jamstack</span><h3>JAMstack 框架</h3>
                <p>Next、Nuxt、Gatsby、Eleventy —— 任意静态框架皆可。</p><span className="arrow">集成 ↗</span>
              </a>
              <a href="https://docs.ghost.org/migration/" target="_blank" rel="noreferrer" className="doc-card reveal" style={{ '--i': 4 } as React.CSSProperties}>
                <span className="index">/migration</span><h3>迁移指南</h3>
                <p>从 WordPress、Substack、Medium 导入内容、会员与支付。</p><span className="arrow">导入数据 ↗</span>
              </a>
              <a href="https://ghost.org/changelog" target="_blank" rel="noreferrer" className="doc-card reveal" style={{ '--i': 5 } as React.CSSProperties}>
                <span className="index">/changelog</span><h3>更新日志</h3>
                <p>持续发布的改进与新功能，全部公开可见。</p><span className="arrow">查看动态 ↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* Chapter 03 */}
        <section className="chapter" style={{ borderBottom: 0 }}>
          <div className="wrap">
            <div className="chapter-head">
              <div className="chapter-num reveal">03</div>
              <div className="chapter-title-wrap">
                <span className="chapter-kicker reveal">社区</span>
                <h2 className="chapter-title reveal" style={{ '--i': 1 } as React.CSSProperties}>
                  开源意味着，你<em>永远不必独行</em>。
                </h2>
              </div>
            </div>
            <div className="community reveal">
              <a href="https://github.com/tryghost" target="_blank" rel="noreferrer"><strong>GitHub</strong><span>源代码与发布</span></a>
              <a href="https://forum.ghost.org/" target="_blank" rel="noreferrer"><strong>开发者论坛</strong><span>官方社区</span></a>
              <a href="https://www.reddit.com/r/ghost" target="_blank" rel="noreferrer"><strong>Reddit</strong><span>新闻与亮点</span></a>
              <a href="https://twitter.com/ghost" target="_blank" rel="noreferrer"><strong>Twitter</strong><span>简短更新</span></a>
              <a href="https://ghost.org/tutorials/" target="_blank" rel="noreferrer"><strong>教程</strong><span>深入指南</span></a>
              <a href="https://stackoverflow.com/questions/tagged/ghost" target="_blank" rel="noreferrer"><strong>StackOverflow</strong><span>问答</span></a>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="full" />
    </div>
  );
}
