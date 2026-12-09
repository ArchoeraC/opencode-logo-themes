/** @jsxImportSource @opentui/solid */
import type { TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { GLYPHS } from "./common"

// 三个字母，每个字母一个颜色喵
const LETTERS = ["M", "T", "F"] as const
const COLORS = ["#A8D8FF", "#FFFFFF", "#FFC8DE"] as const // 淡蓝 / 白 / 淡粉

const SUBTITLE = "Trans Woman"
const SOFT = "#EAF2FF"
const LINE = "#8FA8CC"
const ACCENT = "#FFC8DE"

function HomeLogo(_p: { theme: TuiThemeCurrent }) {
  return (
    <box flexDirection="column" alignItems="center">
      <text> </text>

      {[0, 1, 2, 3, 4].map((row) => (
        <box flexDirection="row" gap={1}>
          {LETTERS.map((ch, i) => (
            <text fg={COLORS[i]} bold>{GLYPHS[ch][row]}</text>
          ))}
        </box>
      ))}

      <text> </text>

      <box flexDirection="row" gap={1}>
        <text fg={LINE}>─────</text>
        <text fg={SOFT}>{SUBTITLE}</text>
        <text fg={LINE}>─────</text>
      </box>

      <text> </text>
      <text fg={ACCENT}>{"✦"}</text>
      <text> </text>
    </box>
  )
}

export default HomeLogo
