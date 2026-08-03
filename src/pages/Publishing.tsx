import Article from '../components/Article';
import PageNav from '../components/PageNav';

const TOC = [
  { id: 'overview', label: '概述' },
  { id: 'writing', label: '写作体验' },
  { id: 'cards', label: '动态卡片' },
  { id: 'storage', label: '文档存储' },
  { id: 'pages', label: '页面' },
  { id: 'tags', label: '标签' },
  { id: 'tag-archives', label: '标签归档' },
];

export default function Publishing() {
  return (
    <Article crumb="内容发布" title={<>写作者的<em>愉悦</em>，开发者的<em>秩序</em>。</>} lead="默认情况下 Ghost 以传统博客格式返回时间倒序的文章流。但这一行为可以被大量自定义 —— 而底层规范的 JSON 文档存储，让数据处理同样令人愉快。" toc={TOC}>
      <h2 id="overview">概述</h2>
      <p>文章（Posts）通过 Ghost-Admin 编辑器创建，构成站点主要内容。包含标题、描述、slug、元数据、作者、标签等全部字段，以及<strong>代码注入</strong>字段。</p>

      <h2 id="writing">写作体验</h2>
      <p>类似 Medium 的体验，支持纯文本 + Markdown 混合编写，实时转换预览。智能粘贴逻辑让从外部复制内容变得无缝。</p>

      <h2 id="cards">动态卡片</h2>
      <p>可扩展的富媒体对象 —— <strong>Cards</strong>。按 <code>+</code> 或 <code>/</code> 触发，例如 Unsplash 集成直接插入免版税照片。</p>

      <h2 id="storage">文档存储</h2>
      <p>所有内容存储在 <a href="https://lexical.dev/" target="_blank" rel="noreferrer">Lexical</a> 中，极其可移植，可转换为 HTML、移动端或任何格式。</p>

      <h2 id="pages">页面</h2>
      <p>页面是独立于内容流的静态实体，用于"关于"或"联系"等页面。支持自定义模板 <code>page-about.hbs</code> 等。</p>

      <h2 id="tags">标签</h2>
      <ul>
        <li><strong>常规标签</strong> —— 自动生成归档页和站点地图。</li>
        <li><strong>主标签 primary_tag</strong> —— 文章的第一个标签，用于单一最重要分类。</li>
        <li><strong>内部标签 #</strong> —— 不公开渲染，用于驱动主题逻辑。</li>
      </ul>

      <h2 id="tag-archives">标签归档</h2>
      <p>所有公共标签自动生成归档页，带分页与 RSS。仅为分配给已发布文章的标签生成。</p>

      <PageNav prev={{ to: '/install', label: '安装 Ghost' }} next={{ to: '/members', label: '会员与订阅' }} />
    </Article>
  );
}
