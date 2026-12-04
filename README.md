&nbsp;
<p align="center">
  <a href="https://ghost.org/#gh-light-mode-only" target="_blank">
    <img src="https://user-images.githubusercontent.com/65487235/157884383-1b75feb1-45d8-4430-b636-3f7e06577347.png" alt="Ghost" width="200px">
  </a>
  <a href="https://ghost.org/#gh-dark-mode-only" target="_blank">
    <img src="https://user-images.githubusercontent.com/65487235/157849205-aa24152c-4610-4d7d-b752-3a8c4f9319e6.png" alt="Ghost" width="200px">
  </a>
</p>
&nbsp;

<p align="center">
    <a href="https://ghost.org/">Ghost 官网</a> •
    <a href="https://forum.ghost.org">论坛</a> •
    <a href="https://docs.ghost.org">文档</a> •
    <a href="https://github.com/TryGhost/Ghost/blob/main/docs/README.md">参与贡献</a> •
    <a href="https://twitter.com/ghost">Twitter</a>
    <br /><br />
    <a href="https://ghost.org/">
        <img src="https://img.shields.io/badge/downloads-100M+-brightgreen.svg" alt="Downloads" />
    </a>
    <a href="https://github.com/TryGhost/Ghost/releases/">
        <img src="https://img.shields.io/github/release/TryGhost/Ghost.svg" alt="Latest release" />
    </a>
    <a href="https://github.com/TryGhost/Ghost/actions">
        <img src="https://github.com/TryGhost/Ghost/actions/workflows/ci.yml/badge.svg?branch=main" alt="Build status" />
    </a>
    <a href="https://github.com/TryGhost/Ghost/contributors/">
        <img src="https://img.shields.io/github/contributors/TryGhost/Ghost.svg" alt="Contributors" />
    </a>
    <a href="https://digitalpublicgoods.net/r/ghost"><img src="https://img.shields.io/badge/Verified-DPG-3333AB?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iMzEiIGhlaWdodD0iMzMiIHZpZXdCb3g9IjAgMCAzMSAzMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE0LjIwMDggMjEuMzY3OEwxMC4xNzM2IDE4LjAxMjRMMTEuNTIxOSAxNi40MDAzTDEzLjk5MjggMTguNDU5TDE5LjYyNjkgMTIuMjExMUwyMS4xOTA5IDEzLjYxNkwxNC4yMDA4IDIxLjM2NzhaTTI0LjYyNDEgOS4zNTEyN0wyNC44MDcxIDMuMDcyOTdMMTguODgxIDUuMTg2NjJMMTUuMzMxNCAtMi4zMzA4MmUtMDVMMTEuNzgyMSA1LjE4NjYyTDUuODU2MDEgMy4wNzI5N0w2LjAzOTA2IDkuMzUxMjdMMCAxMS4xMTc3TDMuODQ1MjEgMTYuMDg5NUwwIDIxLjA2MTJMNi4wMzkwNiAyMi44Mjc3TDUuODU2MDEgMjkuMTA2TDExLjc4MjEgMjYuOTkyM0wxNS4zMzE0IDMyLjE3OUwxOC44ODEgMjYuOTkyM0wyNC44MDcxIDI5LjEwNkwyNC42MjQxIDIyLjgyNzdMMzAuNjYzMSAyMS4wNjEyTDI2LjgxNzYgMTYuMDg5NUwzMC42NjMxIDExLjExNzdMMjQuNjI0MSA5LjM1MTI3WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==" alt="DPG Badge"/></a>
</p>

&nbsp;

> [!NOTE]
> 热爱开源？我们正在招聘！Ghost 正在寻找 Staff 工程师[加入团队](https://careers.ghost.org)，与我们全职共事。

<a href="https://ghost.org/"><img src="https://user-images.githubusercontent.com/353959/169805900-66be5b89-0859-4816-8da9-528ed7534704.png" alt="彻底独立的专业内容发布平台。Ghost 是最受欢迎的开源无头 Node.js CMS，可与你熟悉和喜爱的各种工具无缝协作。" /></a>

&nbsp;

<a href="https://ghost.org/pricing/#gh-light-mode-only" target="_blank"><img src="https://user-images.githubusercontent.com/65487235/157849437-9b8fcc48-1920-4b26-a1e8-5806db0e6bb9.png" alt="Ghost(Pro)" width="165px" /></a>
<a href="https://ghost.org/pricing/#gh-dark-mode-only" target="_blank"><img src="https://user-images.githubusercontent.com/65487235/157849438-79889b04-b7b6-4ba7-8de6-4c1e4b4e16a5.png" alt="Ghost(Pro)" width="165px" /></a>

部署生产环境实例最简单的方式，是使用我们官方的 **[Ghost(Pro)](https://ghost.org/pricing/)** 托管服务。只需约 2 分钟即可启动一个新站点，全球 CDN、备份、安全与维护全部由我们代为处理。

对大多数人来说，这是性价比最高的选择，因为它能[节省大量时间](https://ghost.org/docs/hosting/)——并且全部收入都归 Ghost 基金会所有，用于资助项目本身的维护和后续开发。因此你既支持了开源软件，*又*获得了优质服务！

&nbsp;

# 快速安装

如果你想运行自己的 Ghost 实例，大多数情况下最佳方式是使用我们的 **CLI 工具**

```
npm install ghost-cli -g
```

&nbsp;

然后，如果是本地安装，加上 `local` 参数即可在一分钟内启动运行 - [本地安装文档](https://ghost.org/docs/install/local/)

```
ghost install local
```

&nbsp;

或者在服务器上执行完整安装，包括通过 LetsEncrypt 自动配置 SSL - [生产环境安装文档](https://ghost.org/docs/install/ubuntu/)

```
ghost install
```

&nbsp;

查看我们的[官方文档](https://ghost.org/docs/)，了解更多关于[推荐托管架构](https://ghost.org/docs/hosting/)和正确[升级 Ghost](https://ghost.org/docs/update/)的信息，以及开发自己的 Ghost [主题](https://ghost.org/docs/themes/)或使用[我们的 API](https://ghost.org/docs/content-api/) 所需的一切内容。

### 贡献者与进阶开发者

如果你想为 Ghost 贡献代码，请从[贡献者指南](https://github.com/TryGhost/Ghost/blob/main/.github/CONTRIBUTING.md)开始；需要在 monorepo 中开发，请参阅[代码库文档](https://github.com/TryGhost/Ghost/blob/main/docs/README.md)。

&nbsp;

# Ghost 赞助商

非常感谢让 Ghost 成为可能的赞助商与合作伙伴。如果你有兴趣赞助 Ghost 并支持这个项目，欢迎查看我们在 [GitHub Sponsors](https://github.com/sponsors/TryGhost) 上的主页 :heart:

**[DigitalOcean](https://m.do.co/c/9ff29836d717)** • **[Fastly](https://www.fastly.com/)** • **[Tinybird](https://tbrd.co/ghost)** • **[BairesDev](https://www.bairesdev.com)**

&nbsp;

# 获取帮助

任何人都可以在 [Ghost 论坛](https://forum.ghost.org/)上从庞大的开发者社区获得帮助与支持。**Ghost(Pro)** 客户可享受 7×24 小时邮件支持。

想及时了解最新动态和产品更新，请[订阅我们的更新日志邮件](https://ghost.org/changelog/)——如果你更喜欢简短诙谐的资讯，也可以[在 Twitter 上](https://twitter.com/Ghost)关注我们。:saxophone::turtle:

&nbsp;

# 许可协议与商标

版权所有 (c) 2013-2026 Ghost Foundation - 基于 [MIT 许可协议](https://github.com/TryGhost/Ghost/blob/main/LICENSE)发布。
Ghost 及 Ghost Logo 是 Ghost Foundation Ltd. 的商标。有关允许的使用方式，请参阅我们的[商标政策](https://ghost.org/trademark/)。
