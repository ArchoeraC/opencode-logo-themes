/** @jsxImportSource @opentui/solid */
import type { TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { renderWord } from "./common"

const WORD = "LUO TIANYI"
const SUBTITLE = "洛天依 · ルオ・テンイ"
const MAIN = "#66CCFF"
const SOFT = "#C6F2FF"
const LINE = "#2F7FB0"
const ACCENT = "#FF7EB6"

function HomeLogo(_p: { theme: TuiThemeCurrent }) {
  return (
    <box flexDirection="column" alignItems="center">
      <text> </text>
      <box flexDirection="column">
        {renderWord(WORD).map((l) => (
          <text fg={MAIN} bold>{l}</text>
        ))}
      </box>
      <text> </text>
      <box flexDirection="row" gap={1}>
        <text fg={LINE}>───────────</text>
        <text fg={SOFT}>{SUBTITLE}</text>
        <text fg={LINE}>───────────</text>
      </box>
      <text> </text>
      <text fg={ACCENT}>{"  ♪ 66CCFF ♪  "}</text>
      <text> </text>
    </box>
  )
}

export default HomeLogo
