import Article from '../components/Article';
import PageNav from '../components/PageNav';

const TOC = [
  { id: 'decisions', label: '我们如何决策' },
  { id: 'feature-requests', label: '功能请求' },
  { id: 'why-not-x', label: '为什么还没做 X' },
  { id: 'upset', label: '当你感到不满' },
  { id: 'roadmap', label: '公开路线图' },
];

export default function Product() {
  return (
    <Article crumb="产品方向" title={<>我们<em>不可能</em>做所有事情。</>} lead="Ghost 是一个小型的、自筹资金的非营利组织，没有外部融资。这决定了我们如何取舍 —— 也决定了为什么开源让你不必等待我们。" toc={TOC}>
      <h2 id="decisions">我们如何做产品决策</h2>
      <p>收入来自 <a href="https://ghost.org/pricing/" target="_blank" rel="noreferrer">Ghost(Pro)</a>，资助少数几位改进软件的开发者。决定下一步做什么时，着眼于：什么能在大多数时候、以大多数方式、让大多数用户受益。</p>
      <p>核心团队之外，Ghost 完全<a href="https://github.com/tryghost/ghost/" target="_blank" rel="noreferrer">开源</a>，世界上任何人都可以贡献代码。</p>

      <h2 id="feature-requests">功能请求</h2>
      <p>在 Ghost 论坛的<a href="https://forum.ghost.org/c/Ideas" target="_blank" rel="noreferrer">想法分类</a>提交。不是民主系统 —— 不会仅因票多就自动构建，但密切关注需求强烈的方向。</p>

      <h2 id="why-not-x">为什么还没做 X？</h2>
      <p>如果核心团队和社区都没有在构建你想要的功能，很可能需求不足。但开源意味着你完全可以在 GitHub 上自己实现或资助别人实现。<strong>没有必要等待核心团队。</strong></p>

      <h2 id="upset">"我很不满你们没做我想要的功能！"</h2>
      <blockquote><p>不友善的评论不会激励任何人来帮你。如果你友好而礼貌，别人通常也会以友好回报。</p></blockquote>
      <p>三条可行路径：</p>
      <ol>
        <li>在 GitHub 上参与并贡献代码。</li>
        <li>雇开发者在 GitHub 上贡献代码。</li>
        <li>在论坛发起话题证明需求 —— 核心团队最可能优先处理的方式。</li>
      </ol>

      <h2 id="roadmap">有公开路线图吗？</h2>
      <p>核心团队维护 1–2 年的宽泛路线图。确切路线图不公开（实践证明干扰大于帮助），但进行中的工作在 <a href="https://github.com/tryghost/ghost" target="_blank" rel="noreferrer">GitHub</a> 上非常可见。</p>

      <div className="callout"><span className="icon">✦</span><p>想参与贡献？查看<a href="https://ghost.org/docs/contributing/" target="_blank" rel="noreferrer">贡献者指南</a>与<a href="https://ghost.org/docs/install/source/" target="_blank" rel="noreferrer">开发者环境搭建</a>。</p></div>

      <PageNav prev={{ to: '/members', label: '会员与订阅' }} next={{ to: '/', label: '首页' }} />
    </Article>
  );
}
