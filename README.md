# opencode-logo-themes

[opencode](https://opencode.ai) TUI 首页 Logo 的主题仓库，配合 `custom-logo` 插件使用。
把首页的 `opencode` 字样换成自定义方块字与配色，支持一键从本仓库同步新主题。

> ⚠️ 仅支持 **opencode 1.x**。2.x 的 TUI 重写后移除了 `home_logo` 插槽，无法替换首页 Logo。

## 效果

```
█████ █   █ █████ █   █
██    ██ ██   █   █   █
████  █ █ █   █   █   █
██    █   █   █   █   █
██    █   █ █████ █   █

      ───── Hatsune Miku ─────

           ♪  39  ♪
```

## 主题列表

| 名字 | 大字 | 副标题 | 主色 |
|---|---|---|---|
| `furina` | FOCALORS | Furina de Fontaine | `#8FD4FF` |
| `kipfel` | KIPFEL | 小可颂 | `#C08552` |
| `mahiro` | MAHIRO | Mahiro Oyama | `#FFB3D1` |
| `miku` | MIKU | Hatsune Miku | `#39C5BB` |
| `mtf` | MTF | Trans Woman | `#A8D8FF` |
| `neko` | NEKO | catnya.cn | `#FF9ECD` |

## 安装

### 1. 放置插件

```
~/.config/opencode/plugins/custom-logo/
```

目录内至少包含：`package.json`、`common.tsx`、`tui.tsx`。

### 2. 注册插件

`~/.config/opencode/tui.json`：

```json
{
  "$schema": "https://opencode.ai/tui.json",
  "plugin": ["./plugins/custom-logo"]
}
```

> 已有其它插件时，只往 `plugin` 数组追加 `"./plugins/custom-logo"`，不要覆盖原有内容。

### 3. 同步主题

重启 opencode 后执行：

```
/logo-sync
```

同步进度显示在首页 logo 下方，完成后即可使用。

## 使用

| 操作 | 效果 |
|---|---|
| `/logo` | 打开主题菜单（选择已安装主题 / 从仓库同步） |
| `/logo-sync` | 直接从仓库同步全部主题 |
| `/logo-next` | 顺序切换到下一套 |
| `Ctrl+Shift+L` | 同上，快捷键 |

切换结果写入插件目录的 `.current`，下次启动沿用。

## 目录结构

```
.
├── README.md             # 本文件：主题列表、安装与使用
├── CONTRIBUTING.md       # 编写与提交指南
├── index.json            # 主题清单（插件读取，CI 自动生成）
├── themes/               # 主题源码，一个文件一套效果
│   ├── furina.tsx
│   ├── kipfel.tsx
│   ├── mahiro.tsx
│   ├── miku.tsx
│   ├── mtf.tsx
│   └── neko.tsx
└── .github/workflows/    # 自动重建 index.json
```

## 添加主题

1. 在 `themes/` 下新建 `demo.tsx`
2. 从现有主题复制一份当模板，修改这 5 行：

```tsx
const WORD = "新名字"        // 仅支持 A-Z 0-9 空格
const SUBTITLE = "副标题"    // 可中文
const MAIN = "#39C5BB"       // 大字颜色
const SOFT = "#CFF7F5"       // 副标题颜色
const LINE = "#1F7A75"       // 装饰线颜色
```

3. 确保最后一行是 `export default HomeLogo`
4. 提交后 GitHub Actions 自动更新 `index.json`

完整规范（逐行注释的模板、新手只需改哪 5 行、提交自检清单）见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## index.json

供插件读取的主题清单，由 CI 依据 `themes/*.tsx` 自动生成：

```json
{
  "version": 1,
  "themes": [
    {
      "name": "miku",
      "title": "MIKU",
      "subtitle": "Hatsune Miku",
      "color": "#39C5BB",
      "file": "themes/miku.tsx",
      "sha256": "…"
    }
  ]
}
```

- `sha256` 用于完整性校验，下载后比对不一致则拒绝安装
- 请勿手改，下次 CI 运行会覆盖

## 常见问题

**同步后首页没变化？**
需回到首页（不在会话中）才能看到；提示「已是最新」说明主题已安装。

**提示 sha256 不匹配？**
仓库文件被修改但 index.json 未重建，去 Actions 手动运行一次 rebuild index。

**提示 主题文件返回 404？**
index.json 中的 file 路径与真实路径不一致，检查大小写。

**菜单打不开？**
部分 1.x 版本缺少对话框 API。此时用 /logo-sync 同步，再用 /logo-next 或 Ctrl+Shift+L 切换。

**升级到 2.x 后失效？**
2.x 移除了 home_logo 插槽。可在 opencode.jsonc 中设置 "autoupdate": false 锁定 1.x。
