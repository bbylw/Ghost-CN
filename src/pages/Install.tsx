import Article from '../components/Article';
import PageNav from '../components/PageNav';

const TOC = [
  { id: 'cli', label: '快速安装' },
  { id: 'local', label: '本地开发' },
  { id: 'production', label: '生产环境' },
  { id: 'self-hosted', label: '自托管方式' },
  { id: 'cloud', label: '云托管' },
];

export default function Install() {
  return (
    <Article crumb="安装" title={<>一行命令，<em>即刻启动</em>。</>} lead="Ghost-CLI 是官方命令行工具，让安装与更新变得快速简单。从本地开发到含自动 SSL 的生产部署，选择适合你的方式。" toc={TOC}>
      <h2 id="cli">快速安装（CLI）</h2>
      <p>全局安装 Ghost-CLI：</p>
      <pre data-lang="bash"><code>npm install ghost-cli -g</code></pre>

      <h3 id="local">本地安装</h3>
      <p>加上 <code>local</code> 参数，一分钟内在本地运行 Ghost：</p>
      <pre data-lang="bash"><code>ghost install local</code></pre>

      <h3 id="production">生产环境安装</h3>
      <p>在 Ubuntu 服务器上执行完整安装，含 Let's Encrypt 自动 SSL：</p>
      <pre data-lang="bash"><code>ghost install</code></pre>

      <h2 id="self-hosted">自托管安装方式</h2>
      <div className="feature-list">
        <div><strong>Ubuntu + Ghost CLI</strong><p>官方推荐的生产环境部署方式。</p></div>
        <div><strong>Docker（预览）</strong><p>使用 Docker Compose 进行容器化部署。</p></div>
        <div><strong>本地安装</strong><p>支持 macOS 与 Linux，Windows 通过 WSL 使用。</p></div>
        <div><strong>从源码安装</strong><p>用于为 Ghost 核心贡献代码的开发者。</p></div>
      </div>

      <h2 id="cloud">云托管</h2>
      <div className="feature-list">
        <div><strong>Ghost(Pro) — 官方托管</strong><p>约 2 分钟启动新站点。全球 CDN、备份、安全与维护全部代为处理。</p></div>
        <div><strong>DigitalOcean</strong><p>预构建的 VPS 镜像，一键部署。</p></div>
        <div><strong>Linode</strong><p>虚拟专用服务器部署。</p></div>
      </div>

      <div className="callout"><span className="icon">✦</span><p>查看<a href="https://ghost.org/docs/" target="_blank" rel="noreferrer">官方文档</a>了解<a href="https://ghost.org/docs/hosting/" target="_blank" rel="noreferrer">推荐托管架构</a>和<a href="https://ghost.org/docs/update/" target="_blank" rel="noreferrer">升级 Ghost</a> 的细节。</p></div>

      <PageNav prev={{ to: '/introduction', label: '简介' }} next={{ to: '/publishing', label: '内容发布' }} />
    </Article>
  );
}
