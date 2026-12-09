# 贡献指南

本仓库收录 opencode TUI 首页 Logo 插件 custom-logo 的主题，
可配合插件内 /logo-sync 一键同步使用。

> ⚠️ 仅支持 opencode 1.x。2.x 的 TUI 重写后移除了 home_logo 插槽，
> 无法替换首页 Logo（官方 issue #51916）。

主题列表、安装方式与命令用法见 [README.md](./README.md)。

---

## 第一部分 · 主题文件编写指南

一个主题 = 一个 .tsx 文件 = 一个函数组件，返回终端排版树。

### 1. 最小可运行模板

```tsx
/** @jsxImportSource @opentui/solid */
// ↑ 固定第一行：告诉运行时「JSX 用 opentui 渲染」，删了会直接报错

import type { TuiThemeCurrent } from "@opencode-ai/plugin/tui"
// ↑ 只是类型声明，不会产生运行时开销，保留即可

import { renderWord } from "./common"
// ↑ 引入插件提供的方块字工具（common.tsx 在插件目录里，不在本仓库）

// ================= 新手主要改这 5 行 =================
const WORD = "NEKO"          // 方块大字内容：只能用 A-Z、0-9、空格
const SUBTITLE = "catnya.cn" // 副标题：可以写中文
const MAIN = "#FF9ECD"       // 大字颜色（主色）
const SOFT = "#FFD9EA"       // 副标题颜色（浅一档）
const LINE = "#C46B92"       // 装饰线颜色（深一档）
// =====================================================

function HomeLogo(_p: { theme: TuiThemeCurrent }) {
  // ↑ 组件本体。参数 _p 是宿主传进来的主题信息（如 _p.theme.primary），
  //   不用的时候前面加下划线，避免被当成未使用变量

  return (
    <box flexDirection="column" alignItems="center">
      {/* 最外层容器：column = 竖着排；alignItems="center" = 水平居中 */}

      <text> </text>
      {/* 顶部空一行，让 logo 不贴着屏幕边缘 */}

      <box flexDirection="column">
        {/* 包住 5 行大字，每行一个 <text> */}
        {renderWord(WORD).map((l) => (
          // renderWord("NEKO") 返回 5 个字符串，这里逐行渲染
          <text fg={MAIN} bold>{l}</text>
          // fg = 文字颜色，bold = 加粗
        ))}
      </box>

      <text> </text>
      {/* 大字和副标题之间的空行 */}

      <box flexDirection="row" gap={1}>
        {/* row = 横着排；gap={1} = 每个元素间隔 1 个空格 */}
        <text fg={LINE}>─────</text>
        {/* 左装饰线，长度可以自己加减 */}
        <text fg={SOFT}>{SUBTITLE}</text>
        {/* 副标题文字 */}
        <text fg={LINE}>─────</text>
        {/* 右装饰线，建议和左边等长，看起来对称 */}
      </box>

      <text> </text>
      {/* 底部空行 */}
    </box>
  )
}

export default HomeLogo
// ↑ 固定结尾：自动扫描靠这一行识别主题，改名或删掉都会导致主题不显示
```

#### 三个硬性要求

1. 第一行必须是 /** @jsxImportSource @opentui/solid */
2. 必须 export default 一个函数组件（名字习惯叫 HomeLogo）
3. 必须 import { ... } from "./common" —— common.tsx 由插件提供，位于插件目录，本仓库不包含它

---

### 1.5 新手只需要改这些（其它都别动）

如果你只是想做一套「换字 + 换色」的主题，只改下面 5 行就够了：

| 行 | 例子 | 作用 | 怎么选 |
|---|---|---|---|
| const WORD | "MIKU" | 首页那个方块大字的内容 | 4~8 个字母最好看；超过 10 个会撑破屏幕 |
| const SUBTITLE | "Hatsune Miku" | 大字下方的小字 | 可以中文、可以带 · 符号 |
| const MAIN | "#39C5BB" | 大字颜色 | 想显眼的颜色 |
| const SOFT | "#CFF7F5" | 副标题颜色 | 主色提亮 40% 左右（浅色） |
| const LINE | "#1F7A75" | 两侧装饰线颜色 | 主色压暗 30% 左右（深色） |

#### 还可以顺手改的小地方（可选）

| 想改什么 | 改哪里 | 注意 |
|---|---|---|
| 少一点留白 | 删掉几个 <text> </text> | 删多了字会贴边，不好看 |
| 装饰线长短 | <text fg={LINE}>─────</text> 里 ─ 的数量 | 左右两条要一样长 |
| 不要副标题 | 删掉整个 <box flexDirection="row" gap={1}>…</box> 和它前面的空行 | 别把外层 box 也删了 |
| 加一行小彩蛋 | 底部空行前加 <text fg="#FF9ECD">{"♪ 39 ♪"}</text> | 含 < > 的文字要写成字符串 |

#### 绝对不要动的部分（动了会坏）

| 位置 | 原因 |
|---|---|
| 第一行 /** @jsxImportSource @opentui/solid */ | 删了 JSX 无法渲染 |
| import … from "./common" | 方块字工具来源 |
| function HomeLogo(...) 的声明与 return ( | 组件结构 |
| 最后一行 export default HomeLogo | 自动扫描靠它识别 |
| 最外层那两个 box 的 flexDirection | 布局骨架，改错会变成一坨横排 |

#### 改坏了怎么快速回退

- 网页编辑：提交前点 Preview 看一眼；改坏了去 History 找上一次提交恢复
- 本地：直接复制一份现成主题（如 furina.tsx）当模板最稳妥
- 插件端：删掉坏文件重启即可，其它主题不受影响（加载失败只会跳过该文件）

#### 想进阶再往下看

- 逐字母不同色 → 第 5 节
- 自动对齐的字符边框 → 第 6 节
- JSX 转义规则 → 第 7 节

---

### 2. 可用的元素只有两个

| 元素 | 作用 | 说明 |
|---|---|---|
| <box> | 容器 / 布局 | 可嵌套，负责排列子元素 |
| <text> | 文字 | 只能放文本或字符串表达式 |

终端里没有图片、圆角、阴影，一切皆字符。

### 3. 常用属性

#### box

| 属性 | 取值 | 作用 |
|---|---|---|
| flexDirection | "column" / "row" | 子元素竖排 / 横排 |
| alignItems | "center" / "flex-start" / "flex-end" | 交叉轴对齐 |
| justifyContent | "center" / "flex-start" / "flex-end" | 主轴对齐 |
| gap | 数字 | 子元素间距 |
| padding / margin | 数字 | 内边距 / 外边距 |
| width / height | 数字或 "100%" | 尺寸 |
| backgroundColor | "#RRGGBB" | 背景色 |

#### text

| 属性 | 取值 | 作用 |
|---|---|---|
| fg | "#RRGGBB" | 文字颜色 |
| bg | "#RRGGBB" | 文字背景色 |
| bold | 写属性名即可 | 加粗 |
| italic | 同上 | 斜体 |
| underline | 同上 | 下划线 |

### 4. 方块大字：renderWord()

common.tsx 导出的工具：

renderWord(word: string): string[]

把单词渲染成 5 行字符串，每行由 █ 和空格拼成。

```tsx
{renderWord("NEKO").map((l) => (
  <text fg={MAIN} bold>{l}</text>
))}
```

规则

- 只支持 A-Z、0-9、空格，其他字符渲染为空白
- 小写会自动转大写
- 每字母占 6 列（5 列字 + 1 列间距），总宽 = 6 × 字母数 − 1

| 字母数 | 宽度 | 建议 |
|---|---|---|
| 4 | 23 | 很宽松 |
| 6 | 35 | 舒适 |
| 8 | 47 | 舒适 |
| 10 | 59 | 偏宽，80 列终端可容纳 |
| 12 | 71 | 危险，窄终端会折行 |

超过 10 个字母建议拆成「大字 + 副标题」。

### 5. 逐字母不同色（进阶）

renderWord() 一行一个 text，整行只能同色。要每个字母不同色，需要直接取 GLYPHS 并按行横排：

```tsx
import { GLYPHS } from "./common"

const LETTERS = ["M", "T", "F"] as const
const COLORS = ["#A8D8FF", "#FFFFFF", "#FFC8DE"] as const

// 在 JSX 中：
{[0, 1, 2, 3, 4].map((row) => (
  <box flexDirection="row" gap={1}>
    {LETTERS.map((ch, i) => (
      <text fg={COLORS[i]} bold>{GLYPHS[ch][row]}</text>
    ))}
  </box>
))}
```

### 6. 排版套路

| 想要 | 写法 |
|---|---|
| 竖排居中 | box flexDirection="column" alignItems="center" |
| 横排一行 | box flexDirection="row" gap={1} |
| 留空行 | text 内容为一个空格 |
| 字符边框 | 用 "─".repeat(n) 或 "╭────╮" 画 |
| 跟随宿主主题色 | 用参数 _p.theme.primary、_p.theme.textMuted 等 |

#### 自动对齐的边框

```tsx
const rows = renderWord(WORD)
const width = rows[0].length
const top = "╭" + "─".repeat(width + 2) + "╮"
const bottom = "╰" + "─".repeat(width + 2) + "╯"

<text fg={LINE}>{top}</text>
{rows.map((l) => <text fg={MAIN} bold>{"│ " + l + " │"}</text>)}
<text fg={LINE}>{bottom}</text>
```

换单词时边框自动跟着变宽，不用手数格子。

### 7. JSX 转义对照

| 想显示 | 写法 | 说明 |
|---|---|---|
| > ^ < | {" > ^ < "} | < 会被当成标签，必须包字符串 |
| /\_/\ | {"/\\_/\\"} | 反斜杠要写两次 |
| { } | {"{ }"} | 花括号会被当表达式 |
| 变量 | {WORD} | 直接插值 |
| 空行 | text 内容为一个空格 | 一个空格 |

口诀：文字里出现 <、\、{，就用 {"..."} 包起来。

### 8. 不要做的事

| 禁止 | 原因 |
|---|---|
| 在主题里用 createSignal / onMount | 调度器直接调用组件函数，没有生命周期宿主 |
| import 外部 npm 包 | 插件运行时不一定能解析，保持零依赖 |
| 在主题里写 api.slots.register(...) | 插槽由 tui.tsx 统一注册，主题里写了无效 |
| 改掉 export default HomeLogo 这一行 | 自动扫描靠它识别主题 |
| 文件名带空格或中文 | 文件名就是命令名 /logo-xxx |

### 9. 调试

加载失败会打印 [custom-logo] 加载 xxx.tsx 失败: ...，排查命令：

```bash
tail -n 50 $(ls -t ~/.local/share/opencode/log/*.log | head -1)
```

定位法：把可疑主题移出目录后重启，看是否恢复。

---

## 第二部分 · 提交注意事项

### 1. 文件放哪、怎么命名

themes/<name>.tsx

| 规则 | 说明 |
|---|---|
| 全小写英文 + 数字 | miku.tsx、mtf.tsx、neko-2.tsx |
| 不要空格、中文、大写 | 文件名会成为 /logo-<name> 命令名 |
| 名字唯一 | 重名会互相覆盖 |
| 必须是 .tsx | .ts / .txt 不会被扫描 |

### 2. 不要手动改 index.json

index.json 由 GitHub Actions 在 themes/** 变更后自动重建，包含：

- name / title / subtitle / color
- file 路径
- sha256 校验值

手改会在下次 CI 运行时被覆盖。若确需手动修复，请确保：

- 合法 JSON（无注释、无末尾逗号、英文双引号）
- file 与真实路径大小写一致
- 若写了 sha256，必须与文件字节完全匹配（否则插件拒绝安装）
- 不确定时不要写 sha256，插件会自动跳过校验

### 3. 元数据怎么被提取（影响菜单显示）

| 字段 | 来源 | 提取失败时 |
|---|---|---|
| title | const WORD = "..." | 用文件名大写 |
| subtitle | const SUBTITLE = "..." | 空 |
| color | const MAIN = "..." 或 const COLORS = ["...", ...] 的第一个 | #FFFFFF |
| name | 文件名（不含 .tsx） | — |

建议保持这几个常量名不变，否则菜单里的显示信息会退化。

### 4. 提交前自检清单

- [ ] 文件位于 themes/ 下，扩展名 .tsx
- [ ] 第一行是 /** @jsxImportSource @opentui/solid */
- [ ] 最后一行是 export default HomeLogo
- [ ] 只 import "./common"，无外部依赖
- [ ] 方块大字不超过 10 个字母（宽度 = 6n−1）
- [ ] 配色可读（避免深色字配深色背景）
- [ ] 缩进 2 空格，文件编码 UTF-8，换行 LF
- [ ] 中文副标题保存后无乱码
- [ ] 未提交 .current、.random、node_modules、编辑器临时文件

### 5. 提交方式

#### 网页

1. Add file → Create new file
2. 文件名填 themes/<name>.tsx
3. 粘贴内容 → Commit changes

#### 本地

```bash
git add themes/<name>.tsx
git commit -m "feat: add <name> theme"
git push
```

提交后去 Actions 确认 rebuild index 变绿，并检查 index.json 已自动更新。

### 6. 修改已有主题

- 直接编辑对应 themes/*.tsx，不要新建文件
- 若改了 WORD / SUBTITLE / 主色，CI 会自动同步到 index.json
- 用户端需重新同步；若本地已有同名文件，同步会被跳过，需先删除本地副本再拉取

### 7. 删除主题

- 删除 themes/<name>.tsx
- 提交后 CI 会把它从 index.json 移除
- 用户端已安装的副本不会被自动删除

### 8. PR 描述建议

```
#### 主题信息
- 名称：<name>
- 大字：<WORD>
- 副标题：<SUBTITLE>
- 主色：<#RRGGBB>

#### 截图
（贴一张首页效果图，可选但很有帮助）

#### 自检
- [ ] 已通过上方自检清单
- [ ] 本地实测 /logo-<name> 显示正常
```

### 9. 安全提醒

主题是 .tsx 代码，安装即执行。请只提交可读、无网络请求、无文件系统访问的主题；
拒绝混淆代码与来路不明的主题。

---

### 附：兼容性

| opencode 版本 | 状态 |
|---|---|
| 1.x | 支持（home_logo 插槽） |
| 2.x | 不支持（官方移除插槽，见 issue #51916） |
