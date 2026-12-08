import { useState } from "react";
import { useIdleImport } from "#/lib/idle.ts";
import { m } from "#/paraglide/messages.js";
import { LanguageButtonFace, StandInTrigger } from "./header-button-faces.tsx";
import { languageButtonClass } from "./header-buttons.ts";

const loadMenu = () => import("./language-menu.tsx");

/**
 * The language switch in the header: a button with the language code that opens a popover with
 * every language (`language-menu.tsx`). The page first renders a stand-in button; the popover's
 * code loads once the page is idle, or at the first press, which then opens it.
 */
export function LanguageSwitch() {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [menu, request] = useIdleImport(loadMenu);
  if (menu !== undefined) {
    return <menu.LanguageMenu focusTrigger={focused} onOpenChange={setOpen} open={open} />;
  }
  return (
    <StandInTrigger
      className={languageButtonClass(false)}
      onFocusChange={setFocused}
      onPress={() => {
        setOpen(true);
        request();
      }}
      title={m.language()}
    >
      <LanguageButtonFace />
    </StandInTrigger>
  );
}
