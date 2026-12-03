import { useEffect } from "react";

import { registerCommands } from "../../shortcuts/dispatcher";

/** Desktop-only `window.new`. The File menu owns Cmd/Ctrl+Shift+N even when this is unmounted. */
export function DesktopNewWindowCommand() {
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- registers window.new with the shortcut dispatcher until unmount
  useEffect(() => {
    const openNewWindow = window.desktopBridge?.openNewWindow;
    if (openNewWindow === undefined) return;
    return registerCommands({
      "window.new": (event) => {
        event.preventDefault();
        void openNewWindow();
      },
    });
  }, []);

  return null;
}
