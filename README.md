# clash-script-starter

数据驱动的 Clash 分流脚本。规则与策略组以数据表形式维护，新增规则通常只需增补对应条目，无需改动核心处理函数。

适用于 Clash Verge Rev 的扩展脚本与 FlClash 的覆写脚本，既可直接应用，也可作为个人配置的调整起点。

## 为什么选择本脚本

订阅负责提供节点列表，策略组与分流规则由脚本统一维护。规则与策略组均以数据表形式组织，日常维护主要围绕配置条目展开：

- **增补规则无需改写处理逻辑**：分流规则集中在 `ruleSets`，策略组集中在 `proxyGroups`
- **订阅切换无需重写规则**：默认代理组在运行时从订阅识别，`节点选择` 占位符会替换为实际默认组名
- **策略组引用保持完整**：脚本按配置补齐业务策略组，降低规则指向缺失策略组的风险
- **重复应用自动去重**：规则按「规则类型 + 匹配目标」去重，多次应用不会叠加重复规则
- **插入位置明确**：`position: 1` 插入规则列表头部，`position: -1` 追加到末尾，数组顺序即为执行顺序
- **异常兜底不中断网络**：主流程捕获异常后回退返回原配置，不会因脚本报错导致整体配置失效
- **多客户端兼容**：适配 Clash Verge Rev 扩展脚本与 FlClash 覆写脚本

适合需要长期维护并频繁调整分流规则的使用场景。

## 核心功能

订阅负责提供节点列表，本脚本负责维护策略组与分流规则：

- 按配置自动生成或补充业务策略组：`🎮 Steam`、`🤖 OpenAI`、`🍎 Microsoft`、`🟦 Bing`、`🔍 Google`、`🐟 漏网之鱼`
- 在规则列表头部插入业务分流规则，并在末尾替换 `MATCH` 兜底规则
- 当订阅中已存在同名策略组时直接沿用，不重复创建
- 规则按「规则类型 + 匹配目标」去重，重复应用不会叠加重复条目
- 注入广告拦截规则集 `anti-AD`（策略为 `REJECT`）

脚本不修改 `dns`、`tun` 与监听端口等基础网络配置。

## 快速开始

仓库脚本文件为 [script.js](script.js)，打开文件后可通过右上角 **Copy raw file** 复制完整内容。

### Clash Verge Rev（2.5.x）

1. 打开仓库中的 `script.js`，点击右上角 **Copy raw file** 复制全文
2. 在配置页面右键目标订阅，选择「编辑扩展脚本」
3. 粘贴脚本内容并保存
4. 重新选中该订阅或点击刷新使脚本生效
5. 前往代理页面确认对应业务策略组已生成

### FlClash（0.8.85+）

1. 打开「工具 → 进阶配置 → 脚本 → 新建」
2. 点击右上角菜单中的「外部获取 → 通过 URL 导入」，填入以下地址：

   ```text
   https://raw.githubusercontent.com/heimenkyou/clash-script-starter/main/script.js
   ```

3. 前往「配置」，在目标订阅右侧菜单选择「覆写」，勾选该脚本并下拉刷新

## 使用前提

- 客户端运行在规则模式（`mode: rule`）
- 推荐在 `TUN` 配合 `fake-ip` 模式下使用
- 订阅中至少包含一个可用代理组，供脚本自动识别默认组

## 行为说明

1. **默认策略组动态识别**：脚本选取订阅中首个非 `DIRECT`、`REJECT` 且非 `🐟 漏网之鱼` 的代理组作为默认组，`节点选择` 占位符与 `group: "default"` 的规则将替换为该组。
2. **同名策略组沿用既有定义**：若订阅中已存在 `🤖 OpenAI` 等同名组，规则将绑定到已有策略组，不再新建重复组。
3. **`PROCESS-NAME` 平台差异**：进程名匹配规则仅在 Windows 生效，在 Linux 或 macOS 上会自动跳过且不报错。
4. **规则列表全量重排**：脚本会在头部插入业务规则并在末尾处理 `MATCH`，导致原有规则顺序发生调整。
5. **`include-all: true` 节点范围**：启用 `include-all: true` 的策略组会纳入订阅全部节点，节点数量较多时组内选项会相应变长。

## 自定义示例

新增一条直连规则时，可在 `ruleSets` 中补充对应配置项：

```js
{
    group: "DIRECT",
    position: 1,
    rules: [
        "DOMAIN-SUFFIX,example.com",
    ]
},
```

新增业务策略组时，可在 `ruleSets` 添加分流规则并在 `proxyGroups` 补充组定义：

```js
// ruleSets
{
    group: "🎬 YouTube",
    position: 1,
    rules: [
        "DOMAIN-SUFFIX,youtube.com",
        "DOMAIN-SUFFIX,ytimg.com",
    ]
},

// proxyGroups
{
    name: "🎬 YouTube",
    position: -1,
    options: {
        type: "select",
        "include-all": true,
        proxies: ["节点选择", "DIRECT"],
    }
},
```

其中 `position: 1` 表示插入规则列表头部，`position: -1` 表示追加到末尾，数组元素顺序即为最终规则顺序。如需固定默认策略组，可在 `injectCustomRouting` 中调整 `defaultProxyGroup` 的初始值。

## 广告规则集说明

脚本注入的是 [anti-AD](https://github.com/privacy-protection-tools/anti-AD)：

- 来源：`https://github.com/privacy-protection-tools/anti-AD`，使用官方分发的 `mihomo.mrs`（`https://anti-ad.net/mihomo.mrs`）
- 形式：以 `rule-provider` 远程拉取，`format: mrs`（mihomo 二进制规则集），`interval: 86400`（按秒计，即 24 小时更新一次）
- 规模：加载后约 10 万条域名规则
- 位置：作为 `RULE-SET` 插入规则列表最前面，策略为 `REJECT`

`mrs` 格式需要 `mihomo` 内核版本不低于 `1.18.7`，Clash Verge Rev 2.5.x 与 FlClash 0.8.85+ 均满足要求。规则集从 `anti-ad.net` 获取，拉取失败时该条 `RULE-SET` 不会生效，其余分流规则不受影响。如需停用广告拦截，可移除 `injectAdsRule` 中的注入逻辑，或将规则集地址替换为自定义源。

## 备份建议

应用脚本前请先备份当前的 `rules` 与 `proxy-groups` 配置，以便在规则顺序或分流结果不符合预期时快速回退对照。

## 开源许可

[MIT](LICENSE)
