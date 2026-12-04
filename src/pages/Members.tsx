import Article from '../components/Article';
import PageNav from '../components/PageNav';

const TOC = [
  { id: 'memberships', label: '一 · 会员' },
  { id: 'access', label: '访问级别' },
  { id: 'manage', label: '管理会员' },
  { id: 'subscriptions', label: '二 · 订阅' },
  { id: 'stripe', label: '连接 Stripe' },
  { id: 'fees', label: '交易费用' },
  { id: 'portability', label: '数据可移植性' },
  { id: 'gifts', label: '礼品订阅' },
  { id: 'sequences', label: '邮件序列' },
  { id: 'gateways', label: '其他支付网关' },
];

export default function Members() {
  return (
    <Article crumb="会员系统" title={<>你的受众，<em>就是</em>你的业务。</>} lead="任何希望为受众提供支持方式的发布者，都可以用会员功能分享内容、构建受众并产生收入。将 Ghost 站点变成会员出版物只需两个部分。" toc={TOC}>
      <h2 id="memberships">一 · 会员</h2>
      <p>Ghost 会员使用<strong>无密码 JWT 邮件链接</strong>登录 —— 快速、可靠、安全。注册和登录都使用同一套邮件认证。</p>

      <h3 id="access">访问级别</h3>
      <div className="feature-list">
        <div><strong>公开</strong><p>所有人可见。</p></div>
        <div><strong>仅限会员</strong><p>已注册的会员可见。</p></div>
        <div><strong>仅限付费会员</strong><p>付费订阅者可见。</p></div>
        <div><strong>特定层级</strong><p>指定会员层级可见。</p></div>
      </div>
      <p>内容在<strong>服务器层面</strong>保护 —— 无法绕过。</p>

      <h3 id="manage">管理会员</h3>
      <ul>
        <li><code>email</code> —— 必填</li>
        <li><code>name</code>、<code>note</code>、<code>subscribed_to_emails</code></li>
        <li><code>stripe_customer_id</code></li>
        <li><code>status</code> —— free / paid / complimentary</li>
        <li><code>labels</code>、<code>created_at</code></li>
      </ul>
      <p><strong>导入：</strong>通过 CSV、Zapier 或 API 从任何平台导入。</p>

      <h2 id="subscriptions">二 · 订阅</h2>
      <p>Ghost 与 <a href="https://ghost.org/integrations/stripe/" target="_blank" rel="noreferrer">Stripe 直连</a>，实现全球快速支付。</p>

      <h3 id="stripe">连接 Stripe</h3>
      <ol>
        <li>在设置中搜索 <code>Tiers</code> 或 <code>Stripe</code>，找到"连接到 Stripe"按钮。</li>
        <li>确认已注册 Stripe 账户。</li>
        <li>按指引完成连接并生成安全密钥。</li>
      </ol>
      <p>支付由 Stripe 处理，账单信息存储在<strong>你自己的</strong> Stripe 账户中。</p>

      <h3 id="fees">交易费用</h3>
      <blockquote><p>Ghost 抽取 0% 的收入分成。无论你从付费博客、新闻通讯还是社区赚到多少，全部归你。仅适用 Stripe 的标准处理费。</p></blockquote>

      <h3 id="portability">数据可移植性</h3>
      <p>所有会员、客户与业务数据都由你控制。会员列表可随时导出；订阅和计费在你自己的 Stripe 账户中，你保留完整所有权。</p>

      <h3 id="gifts">礼品订阅</h3>
      <p>读者可以购买一个月或一年的付费订阅，作为礼物送给他人。站点自带 <code>/#/portal/gift</code> 礼品链接：送礼者选择层级与时长并完成支付，收礼者确认姓名与邮箱即可开始阅读，无需信用卡。礼品订阅会计入付费会员分析，会员列表也支持按礼品订阅者筛选；到期前一周 Ghost 会自动发送提醒，收礼者可随时转为正式付费订阅，剩余礼品时长自动折算为免费试用。</p>

      <h3 id="sequences">邮件序列</h3>
      <p>为新加入的免费会员与付费会员设置自动欢迎邮件序列，按时间节奏逐步发送。Ghost 提供邮件序列的表现分析，方便持续优化欢迎流程。</p>

      <h3 id="gateways">其他支付网关</h3>
      <p>目前 Stripe 是唯一原生支持的支付服务商。如果所在地区无法使用 Stripe，可以通过 Patreon、PayPal 等第三方支付渠道收款，再借助 API 或 Zapier 在 Ghost 中创建会员。</p>

      <div className="callout"><span className="icon">✦</span><p>有想法或问题？访问<a href="https://forum.ghost.org/c/members" target="_blank" rel="noreferrer">论坛分类</a>，或关注<a href="https://ghost.org/changelog/" target="_blank" rel="noreferrer">更新日志</a>。</p></div>

      <PageNav prev={{ to: '/publishing', label: '内容发布' }} next={{ to: '/product', label: '产品方向' }} />
    </Article>
  );
}
