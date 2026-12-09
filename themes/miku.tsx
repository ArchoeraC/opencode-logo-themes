/** @jsxImportSource @opentui/solid */
import type { TuiPlugin, TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { renderWord } from "./common"

const WORD = "MIKU"
const SUBTITLE = "Hatsune Miku"
const MAIN = "#39C5BB"
const SOFT = "#CFF7F5"
const LINE = "#1F7A75"
const ACCENT = "#E12885"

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
        <text fg={LINE}>─────</text>
        <text fg={SOFT}>{SUBTITLE}</text>
        <text fg={LINE}>─────</text>
      </box>
      <text> </text>
      <text fg={ACCENT}>{"  ♪  39  ♪  "}</text>
      <text> </text>
    </box>
  )
}

const tui: TuiPlugin = async (api) => {
  api.slots.register({
    mode: "replace",
    slots: { home_logo: (ctx) => <HomeLogo theme={ctx.theme.current} /> },
  })
}
export default HomeLogo
