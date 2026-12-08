import { useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { useIdleImport } from "#/lib/idle.ts";
import { MenuButtonFace, StandInTrigger } from "./header-button-faces.tsx";
import { menuButtonClass } from "./header-buttons.ts";

const loadSheet = () => import("./menu-sheet.tsx");

/**
 * The menu at every width: a button at the header's end that opens a sheet with every page
 * (`menu-sheet.tsx`). The page renders a stand-in button until the first press, which opens the
 * sheet; its code loads once the page is idle, or at that press. The menu closes on navigation.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [sheet, request] = useIdleImport(loadSheet);
  const path = useRouterState({ select: (state) => state.location.pathname });
  const search = useRouterState({ select: (state) => state.location.searchStr });
  // Close whenever the page changes: adjusted while rendering, as React advises over an effect.
  const [shownPath, setShownPath] = useState(path);
  if (path !== shownPath) {
    setShownPath(path);
    setOpen(false);
  }
  if (sheet !== undefined && pressed) {
    return (
      <sheet.MenuSheet
        focusTrigger={focused}
        onOpenChange={setOpen}
        open={open}
        path={`${path}${search}`}
      />
    );
  }
  return (
    <StandInTrigger
      className={menuButtonClass(false)}
      onFocusChange={setFocused}
      onPress={() => {
        setPressed(true);
        setOpen(true);
        request();
      }}
    >
      <MenuButtonFace />
    </StandInTrigger>
  );
}
