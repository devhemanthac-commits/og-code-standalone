import { TextAttributes } from "@opentui/core"
import { Show } from "solid-js"
import { useTheme } from "../context/theme"
import { useTerminalDimensions } from "../util/terminal-dimensions"

export function Logo() {
  const theme = useTheme()
  const dimensions = useTerminalDimensions()
  return (
    <Show when={dimensions().height >= 12}>
      <box>
        <text fg={theme.text.base} attributes={TextAttributes.BOLD}>OG CODE</text>
      </box>
    </Show>
  )
}
