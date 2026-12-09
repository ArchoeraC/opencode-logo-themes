/** @jsxImportSource @opentui/solid */
import type { TuiPlugin, TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { renderWord } from "./common"

// ================= 主要改这 5 行 =================
const WORD = "FIREFLY"
const SUBTITLE = "ホタル · Firefly"
const MAIN = "#3BE38C"
const SOFT = "#C7F8DC"
const LINE = "#1E9C58"
// =================================================
const ACCENT = "#FFD740"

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

      <text fg={ACCENT}>{" ✦ 飞萤扑火，向死而生 ✦ "}</text>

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
