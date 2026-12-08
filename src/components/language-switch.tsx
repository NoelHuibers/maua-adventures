import { useState } from "react";
import { useIdleImport } from "#/lib/idle.ts";
import { m } from "#/paraglide/messages.js";
import { LanguageButtonFace, StandInTrigger } from "./header-button-faces.tsx";
import { languageButtonClass } from "./header-buttons.ts";

const loadMenu = () => import("./language-menu.tsx");

/**
 * The language switch in the header: a button with the language code that opens a popover with
 * every language (`language-menu.tsx`). The page renders a stand-in button until the first press,
 * which opens the popover; its code loads once the page is idle, or at that press. Rendering it
 * no earlier keeps its work (Tailwind merging its classes, among others) out of the page load.
 */
export function LanguageSwitch() {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [menu, request] = useIdleImport(loadMenu);
  if (menu !== undefined && pressed) {
    return <menu.LanguageMenu focusTrigger={focused} onOpenChange={setOpen} open={open} />;
  }
  return (
    <StandInTrigger
      className={languageButtonClass(false)}
      onFocusChange={setFocused}
      onPress={() => {
        setPressed(true);
        setOpen(true);
        request();
      }}
      title={m.language()}
    >
      <LanguageButtonFace />
    </StandInTrigger>
  );
}
