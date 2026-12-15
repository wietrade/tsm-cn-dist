<section class="hero" id="top">

<div class="kicker">魔兽世界永续服 · 国服拍卖行数据补全</div>

# TradeSkillMaster 中文国服版（TSMCN）<span class="sub">让官方 TSM 在国服永续服也有完整拍卖行价格与中文界面</span>

官方 TradeSkillMaster 桌面应用不服务国服永续服（Forever-CN），TSM 里的 AuctionDB 价格、鼠标提示、卖店/分解搜索和拍卖操作都会缺少数据。TSMCN 由「全量扫描插件 + 桌面同步应用 + 自建聚合服务」组成，补齐国服永续服 8 个独立拍卖行的行情，通过 TSM 官方 AppData 入口回灌给官方插件，并可由桌面端自动应用中文与鼠标提示显示补丁。

<div class="hero-actions">
  <a class="btn" id="dl-win" href="https://github.com/wietrade/tsm-cn-dist/releases/latest">下载 Windows 版</a>
  <a class="btn ghost" id="dl-addon" href="https://github.com/wietrade/tsm-cn-dist/releases/latest">下载插件包</a>
  <a class="btn ghost" href="#install">查看安装步骤</a>
</div>

<p class="note"><strong>推荐下载桌面应用：</strong>自动识别游戏目录、安装并更新插件、自动上传扫描与同步行情，并自动为官方 TSM 应用中文/鼠标提示显示补丁；也可以单独下载插件包手动安装。</p>

<div class="versions">
  <span class="pill">桌面应用 <b id="app-ver">v—</b></span>
  <span class="pill">TSMCN 插件 <b id="addon-ver">v—</b></span>
  <span class="pill">支持：Windows / macOS / Linux</span>
  <span class="pill">支持客户端：国服永续服 Forever-CN</span>
</div>

</section>

<section id="download">

<div class="download-box">

## 下载 TSMCN（TradeSkillMaster 中文国服版）

选择你的平台下载桌面应用；应用会自动帮你装好游戏内插件，并自动对官方 **TradeSkillMaster 4.15+** 应用中文/显示补丁（可在设置里关闭）。

<div class="row">
  <a class="btn" id="dl-win-2" href="https://github.com/wietrade/tsm-cn-dist/releases/latest">Windows 安装包</a>
  <a class="btn ghost" id="dl-mac" href="https://github.com/wietrade/tsm-cn-dist/releases/latest">macOS (Apple Silicon)</a>
  <a class="btn ghost" id="dl-linux" href="https://github.com/wietrade/tsm-cn-dist/releases/latest">Linux AppImage</a>
  <a class="btn gold" id="dl-addon-2" href="https://github.com/wietrade/tsm-cn-dist/releases/latest">TSMCN 插件包 (.zip)</a>
</div>

<div class="row">
  <a class="btn ghost" id="dl-all" href="https://github.com/wietrade/tsm-cn-dist/releases" target="_blank" rel="noopener">全部版本 / GitHub Releases</a>
  <span class="small">官方 TSM 主插件请从 <a href="https://www.curseforge.com/wow/addons/tradeskill-master" target="_blank" rel="noopener">CurseForge</a> 下载安装。</span>
</div>

<div class="err" id="err"></div>

</div>

</section>

<section id="why">

<div class="card">

## 为什么国服永续服需要 TSMCN？

TradeSkillMaster（TSM）的行情数据来自其官方桌面应用下发的 AuctionDB。但官方桌面应用**不服务国服永续服**：区域键 `Forever-CN` 拿不到官方行情数据，官方插件在永续服上也不启用自带的全量扫描。于是会出现：

- **TSM 里没有价格：** 没有 `dbmarket`、`dbminbuyout`、近期价、历史价，制作成本、上架定价、库存估值等功能缺少基准。
- **鼠标提示没有拍卖行信息：** 看不到 TSM 的最低价、在售数量与市场价。
- **卖店价 / 分解搜索报错：** TSM 要求服务器级 AuctionDB 数据在 12 小时内，否则提示「未找到近期AuctionDB扫描数据」。
- **没有官方扫描入口：** 永续服没有可用的官方全量扫描按钮，无法自行生成 TSM 的价格数据。

<p style="margin-top:14px">TSMCN 用自己的方式补齐这条链路：<strong>游戏内插件扫描 → 桌面应用上传 → 自建服务端聚合 → 写入 <code>TSM_CN_Data\AppData.lua</code> → 官方 TSM 读取</strong>。不依赖任何官方国服接口；数据链路无需修改官方 TSM 本体，桌面应用另外提供可关闭的中文/鼠标提示显示补丁，只在玩家本机自动应用。</p>

</div>

</section>

<section id="compare">

## TSMCN 版 vs 官方 TSM（国服永续服）

<p style="color:var(--dim)">除了补上官方不支持的国服数据，TSMCN 还增加了全量扫描、8 拍卖行隔离、本地兜底与中文体验。</p>

<div class="table-wrap">

| 能力 | 官方 TSM（国服永续服） | TSMCN · TradeSkillMaster 中文国服版 |
|---|---|---|
| **Forever-CN 拍卖行行情** | 官方桌面应用不提供，AuctionDB 为空 | 自建扫描 + 云端聚合，自动下发 AppData |
| **永续服全量扫描** | 官方插件在 FOREVER 下不启用全量扫描 | 插件调用 `C_AuctionHouse.ReplicateItems` 自建全量扫描（15 分钟冷却） |
| **8 个拍卖行维度隔离** | 无国服数据，无法区分 | 按 4 大区 × 2 阵营（Normal / PvP / Roleplay / Roleplay PvP × Alliance / Horde）独立统计，互不串价 |
| **桌面同步应用** | 官方应用不服务国服 | TSM CN 应用：自动上传扫描、拉取聚合结果、写入 AppData、自动更新、检测并安装插件 |
| **没装桌面应用时的兜底** | 无价格数据 | 插件内置本地行情库 `localMarket`，用最近一次全量扫描直接填充 TSM；云端文件过期时自动让位本机最新扫描 |
| **TSM 卖店价 / 分解搜索** | 缺少近期 AuctionDB 数据时报错 | 提供近期扫描快照与 AppData，恢复 TSM 原生卖店/分解搜索 |
| **鼠标提示价格** | 官方 AuctionDB 无数据 | 显示 TSM 云端聚合价（标注单价、`单价 × 数量 = 总价`、统一金币/银币/铜币图标），并在云端区块下方额外显示 TSM-CN 本地最低单价与在售数量（纯本地、不联网） |
| **简体中文与显示补丁** | 部分条目仍为英文；鼠标提示格式与国服常用习惯不一致 | 桌面端自动应用：中文标题（`TSM信息(单价)` / `TSM云端(单价)`）、`NPC回收价格`、金额图标统一、时间绿色、本地单价插入位置等；默认开启，可在设置关闭 |
| **中文补丁自动维护** | 无 | 安装/更新 TSM 后自动重新打补丁；只在本机修改，要求原文唯一匹配，备份原文件，TSM 版本不匹配时跳过并记录日志 |
| **游戏内扫描界面** | 永续服没有官方全量扫描入口 | 拍卖行新增 TSMCN 标签、全量扫描窗与进度条、扫描完成弹窗，也支持 `/cnscan` 命令 |
| **安装与版本更新** | 需要自行处理插件与数据 | 桌面应用自动检测游戏目录、安装/更新插件与数据包，也提供独立插件包下载 |

</div>

</section>

<section id="highlights">

<div class="grid">

<div class="col-4 feature">
<div class="ico">1</div>

### 专为国服永续服设计

围绕 Forever-CN 的服务器键与 8 个独立拍卖行建模，不混算区域中间价，不做假数据。

</div>

<div class="col-4 feature">
<div class="ico">2</div>

### 插件 + 应用 + 云端一条龙

游戏内扫描自动归档、客户端上传、服务端聚合、AppData 下发，登录或 /reload 即可在 TSM 中看到价格。

</div>

<div class="col-4 feature">
<div class="ico">3</div>

### 离线也有本地兜底

没有运行桌面应用时，插件会从本地行情库取最近一次全量扫描直接喂给 TSM，价格与卖店搜索仍可用。

</div>

<div class="col-6 feature">
<div class="ico">4</div>

### 兼容官方 TSM 原有功能

数据通过官方 TSM 的 `TSM_APPHELPER_LOAD_DATA` / AppData 标准入口注入，鼠标提示、Shopping、制作、上架定价等使用 AppData 的功能正常工作。

</div>

<div class="col-6 feature">
<div class="ico">5</div>

### 中文界面与轻量扫描

桌面端自动应用 TSM 简体中文与鼠标提示显示补丁（无需安装 Node，可关闭）；插件在拍卖行内提供 TSMCN 扫描标签、进度条和扫描完成重载提示，全量扫描全区 15 分钟共享冷却。

</div>

</div>

</section>

<section id="install">

<div class="card">

## 安装步骤

<div class="steps">

<div class="step">

### 安装官方 TSM 与 TSMCN 应用

先安装官方 TradeSkillMaster（4.15+），再下载并安装本页的 TSM CN 桌面应用。应用会扫描你的游戏目录，自动安装或更新 TSMCN 插件，并自动应用 TSM 中文/显示补丁。

</div>

<div class="step">

### 游戏内全量扫描

进入游戏打开拍卖行，在 TSMCN 标签点击「开始全量扫描」，或在聊天框输入 `/cnscan scan`。扫描完成后按提示点击「重载界面」。

</div>

<div class="step">

### 同步并查看价格

桌面应用会自动上传扫描并同步云端聚合行情，写入 `TSM_CN_Data\AppData.lua`；下次登录或 `/reload` 后即可在 TSM 中查看价格、使用卖店/分解搜索与拍卖功能。

</div>

</div>

<div class="divider"></div>

<p style="color:var(--dim); margin:0">只想手动安装插件？下载「TSMCN 插件包」解压后，将 <code>TSM_CNScan</code> 文件夹放入游戏目录的 <code>Interface\AddOns</code>（注意保留官方 <code>TradeSkillMaster</code> 插件），退出游戏重进并执行 <code>/cnscan scan</code> 即可。</p>

</div>

</section>

<section id="faq">

## 常见问题

<details open>

<summary>TSMCN 是官方 TradeSkillMaster 吗？需要先安装官方 TSM 吗？</summary>

TSMCN（TradeSkillMaster 中文国服版）是本项目自建的国服数据同步与增强套件，不是 TSM 官方产品。使用前需要安装官方 TradeSkillMaster 4.15+ 主插件；TSMCN 负责提供国服永续服的拍卖行数据、插件扫描界面和中文补丁。

</details>

<details>

<summary>桌面应用会自动修改官方 TSM 吗？</summary>

会，但只修改本机已安装的官方 TSM 显示层：默认自动应用简体中文文案、中文标题、统一金额图标、鼠标提示数量/时间格式，并把 TSM-CN 本地价格插在云端数据下方。该功能可在「游戏设置」里关闭（配置项 `auto_patch_tsm`），不需要安装 Node，也不会分发修改后的 TSM 整包。每处改动都要求原文唯一匹配并备份原文件；TSM 更新后若某处结构变化，会跳过该处并记录日志，不会写坏文件。

</details>

<details>

<summary>如何关闭自动应用的 TSM 补丁？</summary>

打开桌面应用的「游戏设置」页，取消勾选「自动应用 TSM 中文/显示补丁」即可。已经打过的补丁不会自动还原；如需还原，可执行 `node addon\patches\tsm-zhcn\apply.js --addons "<AddOns 目录>" --restore`，或从 TSM 原文件备份 `Locale/zhCN.lua.orig`、`*.orig-tsm-cn` 恢复。

</details>

<details>

<summary>只下载插件包、不装桌面应用可以用吗？</summary>

可以。插件内置「本地兜底」：没装桌面应用或本服没有云端行情时，插件会在登录/重载时把最近一次全量扫描的行情直接喂给 TSM，鼠标提示和卖店/分解搜索都有数据。但行情只来自你自己的扫描，无法获得云端聚合与其他玩家贡献的数据。推荐使用桌面应用获得完整自动同步体验。

</details>

<details>

<summary>为什么卖店价搜索会提示「未找到近期 AuctionDB 扫描数据」？</summary>

官方 TSM 的卖店/分解搜索要求服务器级 AuctionDB 数据在 12 小时内。TSMCN 桌面应用同步后会自动写入最新的 AppData；如果旧云端文件过期而本机有更新的全量扫描，插件会自动改用本机最新快照兜底。正常登录并保持最近一次全量扫描即可避免该提示。

</details>

<details>

<summary>为什么拍卖行价格不会和其他服务器混在一起？</summary>

国服永续服有 4 个大区（Normal / PvP / Roleplay / Roleplay PvP）× 2 个阵营（Alliance / Horde），共 8 个互不相通的拍卖行。TSMCN 按 `大区-阵营` 的服务器键分别聚合和下发，绝不混合算一个区域均价。

</details>

<details>

<summary>支持哪些游戏客户端和平台？</summary>

当前主要支持魔兽世界国服永续服（Forever-CN）。桌面应用提供 Windows、macOS（Apple Silicon）和 Linux（AppImage）版本；游戏内插件随应用自动安装或手动下载 zip 安装。

</details>

<details>

<summary>TSMCN 收费吗？会上传我的什么数据？</summary>

免费使用，不含任何付费解锁功能。桌面应用上传的是全量扫描得到的原始价位与重算行情所必需的元数据（服务器键、扫描时间、角色名等），不会上传你的 TSM 设置、插件配置或本地调试信息。

</details>

</section>
