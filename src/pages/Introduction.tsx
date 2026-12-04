import { Link } from 'react-router-dom';
import Article from '../components/Article';
import PageNav from '../components/PageNav';

const TOC = [
  { id: 'difference', label: 'Ghost 有何不同' },
  { id: 'background', label: '背景与理念' },
  { id: 'features', label: '核心功能' },
  { id: 'memberships', label: '会员与订阅' },
  { id: 'api', label: '开发者 API' },
  { id: 'editor', label: '专业编辑器' },
  { id: 'routing', label: '站点结构' },
  { id: 'roles', label: '角色与权限' },
  { id: 'themes', label: '自定义主题' },
  { id: 'integrations', label: '集成生态' },
  { id: 'seo', label: '搜索引擎优化' },
];

export default function Introduction() {
  return (
    <Article
      crumb="简介"
      title={<>这不是<em>又一个</em>博客程序。</>}
      lead="Ghost 是世界上最受欢迎的开源项目之一 —— GitHub 上排名第一的 CMS。每天，它为互联网上阅读量最大的一些文章提供服务，在数万个站点上处理数亿次请求。Apple、Sky News、DuckDuckGo、Mozilla、Kickstarter、Square、Cloudflare、Tinder 与比特币基金会都在生产环境中使用它。"
      toc={TOC}
    >
      <h2 id="difference">Ghost 有何不同</h2>
      <p>大多数人的第一个问题是：Ghost 与市面上的其他平台有什么不同？开放平台通常老旧、缓慢且臃肿；封闭平台则完全不给你任何控制权或内容所有权。Ghost 两者兼优，且更胜一筹。</p>

      <div className="compare">
        <table>
          <caption className="sr-only">Ghost 与开放平台、封闭平台的功能对比</caption>
          <thead>
            <tr><th scope="col" className="sr-only">特性</th><th scope="col" className="center us">Ghost<small>就是我们</small></th><th scope="col" className="center">开放平台<small>如 WordPress</small></th><th scope="col" className="center">封闭平台<small>如 Substack</small></th></tr>
          </thead>
          <tbody>
            {[['极致速度','有','无','有'],['可靠安全','有','无','有'],['优秀设计','有','无','有'],['现代技术栈','有','无','有'],['内置新闻通讯','有','无','有'],['会员与付费订阅','有','无','有'],['开源','有','有','无'],['拥有品牌与数据','有','有','无'],['自定义域名','有','有','无'],['完全控制站点设计','有','有','无'],['0% 支付交易费','有','无','无'],['内置 SEO 功能','有','无','无'],['原生 REST API','有','无','无'],['非营利 + 可持续商业模式','有','无','无']].map(([label, a, b, c]) => (
              <tr key={label}><th scope="row">{label}</th><td className={`center ${a === '有' ? 'yes' : 'no'}`}>{a}</td><td className={`center ${b === '有' ? 'yes' : 'no'}`}>{b}</td><td className={`center ${c === '有' ? 'yes' : 'no'}`}>{c}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="background">背景与理念</h2>
      <p>Ghost 由 <a href="https://twitter.com/johnonolan" target="_blank" rel="noreferrer">John O'Nolan</a> 和 <a href="https://twitter.com/erisds" target="_blank" rel="noreferrer">Hannah Wolfe</a> 于 2013 年创立，源于一次极其成功的 Kickstarter 众筹活动，目标是为专业出版商打造一个全新的、现代化的发布平台。</p>
      <p>此前，John 是 WordPress 的核心贡献者，他目睹了那个平台随时间推移变得越来越复杂、越来越不专注。Ghost 起初只是一个"解药"式的小想法，随后迅速流行 —— 因为人们对现代开源方案的需求早已明显。</p>
      <blockquote><p>我们构建 Ghost，是为了创造我们自己一直想用的产品、一直想合作的公司，以及一直想身处的工作环境。</p></blockquote>

      <div className="feature-list">
        <div><strong>独立的组织结构</strong><p>Ghost 是<a href="https://ghost.org/about/" target="_blank" rel="noreferrer">非营利组织</a>，法律上永远不会被出售，永远保持独立。</p></div>
        <div><strong>可持续的商业模式</strong><p>软件免费开源，同时销售高端托管服务，让基金会 100% 自给自足。</p></div>
        <div><strong>分布式团队</strong><p>核心团队完全远程，成员住在自己选择的任何地方。</p></div>
        <div><strong>默认透明</strong><p>公开收入数据与全部代码，任何人都能验证我们做了什么。</p></div>
        <div><strong>无条件开源</strong><p>所有项目基于 MIT 许可发布，即使公司消失代码也不受影响。</p></div>
      </div>

      <h2 id="features">核心功能</h2>
      <p>Ghost 的强大功能直接内置在核心中，可根据每个站点的需求自定义配置。以下是你入门时最可能关心的部分。</p>

      <h3 id="memberships">内置<em>会员与订阅</em></h3>
      <p>Ghost 原生支持会员注册和付费订阅商务，让你把受众直接变成一份业务。它是唯一默认内置、且深度集成会员功能的平台，并支持礼品订阅与自动欢迎邮件序列。</p>

      <h3 id="api">对开发者友好的 API</h3>
      <p>Ghost 核心是一个自消费的 RESTful JSON API，管理端与前端完全解耦。归根结底它只是 <strong>Just JSON™</strong> —— 想完全以无头方式使用、自己写前端，完全可以。HackerNews 首页任意时刻都有 2–5 篇文章由 Ghost 提供服务。</p>

      <h3 id="editor">一个真正<em>专业的编辑器</em></h3>
      <p>所有内容以标准化的 JSON 文档格式 <strong>Lexical</strong> 存储，支持可扩展的富媒体 Cards（卡片）。想象一下 Medium 编辑器里拥有 Slack 集成，同时数据完全可通过 API 访问。</p>

      <h3 id="routing">自定义站点结构</h3>
      <p>路由完全可配置。多语言 <code>/en/</code> + <code>/de/</code>，或层级目录 <code>/europe/uk/london/</code> —— Ghost 的路由层都能满足。</p>

      <h3 id="roles">角色与权限</h3>
      <ul>
        <li><strong>贡献者</strong> —— 可登录撰写文章，但不能发布。</li>
        <li><strong>作者</strong> —— 可创建并发布新文章与标签。</li>
        <li><strong>编辑</strong> —— 可邀请、管理并编辑作者与贡献者。</li>
        <li><strong>管理员</strong> —— 拥有编辑全部数据与设置的完整权限。</li>
        <li><strong>所有者</strong> —— 不可被删除的管理员，且可访问账单详情。</li>
      </ul>

      <h3 id="themes">自定义主题</h3>
      <p>内置简洁的 Handlebars.js 前端主题层。<a href="https://ghost.org/marketplace/" target="_blank" rel="noreferrer">主题市场</a>提供多种预制方案，也可构建自己的主题或用完全不同的前端。</p>

      <h3 id="integrations">应用与集成</h3>
      <p>完全开源 + JSON API + webhooks + 完全前端控制 = 本质上能与任何东西集成。浏览<a href="https://ghost.org/integrations/" target="_blank" rel="noreferrer">集成目录</a>，或自己写 JavaScript 构建自定义集成。</p>

      <h3 id="seo">世界级<em>搜索引擎优化</em></h3>
      <ul>
        <li><strong>无需插件</strong> —— 所有基础 SEO 优化直接在核心中。</li>
        <li><strong>自动 XML 站点地图</strong> —— 覆盖站点每一页。</li>
        <li><strong>JSON-LD 结构化数据</strong> —— 自动生成，含 OpenGraph + Twitter Cards。</li>
        <li><strong>规范标签</strong> —— 自动 <code>rel="canonical"</code>。</li>
      </ul>

      <div className="callout">
        <span className="icon">✦</span>
        <p>准备动手了？前往<Link to="/install">安装指南</Link>，用 Ghost-CLI 在一分钟内启动本地实例。</p>
      </div>

      <PageNav prev={{ to: '/', label: '首页' }} next={{ to: '/install', label: '安装 Ghost' }} />
    </Article>
  );
}
