/** @jsxImportSource @opentui/solid */
import type { TuiPlugin, TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { renderWord } from "./common"

const WORD = "FOCALORS"
const SUBTITLE = "Furina de Fontaine"
const MAIN = "#8FD4FF"
const SOFT = "#DCEFFF"
const LINE = "#4E7FA8"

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
