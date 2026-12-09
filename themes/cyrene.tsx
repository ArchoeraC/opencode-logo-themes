/** @jsxImportSource @opentui/solid */
import type { TuiPlugin, TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { renderWord } from "./common"

// ================= 主要改这 5 行 =================
const WORD = "CYRENE"            // 6 个字母 → 宽 35 列
const SUBTITLE = "昔涟 · Cyrene"
const MAIN = "#FF9FC7"           // 柔和粉
const SOFT = "#FFDCEC"           // 副标题：主色提亮
const LINE = "#C06A8E"           // 装饰线：主色压暗
// =================================================
const ACCENT = "#E4BEFF"         // 淡薰衣草（羽翼 / 光照感点缀）

function HomeLogo(_p: { theme: TuiThemeCurrent }) {
  return (
    <box flexDirection="column" alignItems="center">
      <text> </text>

      <box flexDirection="column" alignItems="center">
        {renderWord(WORD).map((l) => (
          <text fg={MAIN} bold>{l}</text>
        ))}
      </box>

      <text> </text>

      <box flexDirection="row" gap={1}>
        <text fg={LINE}>─────</text>
        <text fg={SOFT}>{SUBTITLE}</text>
        <text fg={LINE}>─────</text>
      </box>

      <text> </text>

      <text fg={ACCENT} bold>{" ✦ SEE YOU TOMORROW ✦ "}</text>

      <text> </text>
    </box>
  )
}

const tui: TuiPlugin = async (api) => {
  api.slots.register({
    mode: "replace",
    slots: { home_logo: (ctx) => <HomeLogo theme={ctx.theme} /> },
  })
}
export default HomeLogo
