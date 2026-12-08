<!-- Sources (Rust/Leptos, port to React):
     /home/huibers/repos/Hashiwokakero/src/components/layout/language.rs
     /home/huibers/repos/Hashiwokakero/src/components/layout/settings.rs (use_dismiss)
     /home/huibers/repos/Hashiwokakero/src/lang/mod.rs (native names, og:locale, script fonts, localized paths)
     /home/huibers/repos/Hashiwokakero/i18n/build.rs (LOCALES)
     /home/huibers/repos/Hashiwokakero/style/tailwind.css (font stacks per script)
     /home/huibers/repos/Hashiwokakero/src/components/layout/footer.rs (legal links)
     Verbatim. See docs/conventions.md "Language switch" for the React port. -->

# Language switch reference (Hashi)

## The picker (`src/components/layout/language.rs`)

```rust
//! The language picker in the header.

use leptos::prelude::*;
use leptos_i18n::Locale as _;
use leptos_router::hooks::use_location;

use super::settings::use_dismiss;
use crate::i18n::{Locale, t, t_string, use_i18n};
use crate::lang::{localized, native_name, unlocalized};

/// The language picker: a button with the language code that opens a panel with every language
/// in its own script. The entries are links to the same page in that language, so they work
/// before the app is loaded and crawlers can follow them.
#[component]
pub fn LanguagePicker() -> impl IntoView {
    let i18n = use_i18n();
    let location = use_location();
    let open = RwSignal::new(false);
    let root = NodeRef::<leptos::html::Div>::new();
    let button = NodeRef::<leptos::html::Button>::new();

    use_dismiss(open, root, button);

    // The current page in another language, keeping the query
    let href = move |l: Locale| {
        format!(
            "{}{}",
            localized(l, &unlocalized(&location.pathname.get())),
            location
                .search
                .get()
                .is_empty()
                .then(String::new)
                .unwrap_or_else(|| format!("?{}", location.search.get()))
        )
    };
    // Short label: the language code, the two Chinese scripts by their own name
    let code = |l: Locale| match l.as_str() {
        "zh" => "简".to_string(),
        "zh-Hant" => "繁".to_string(),
        other => other.to_string(),
    };

    view! {
        <div node_ref=root class="relative shrink-0">
            <button
                node_ref=button
                class="grid h-11 min-w-11 place-items-center rounded-lg border bg-card px-2 lg:h-10 lg:min-w-10 text-xs font-bold uppercase transition-transform hover:-translate-y-0.5"
                class:ring-2=move || open.get()
                class:ring-primary=move || open.get()
                aria-haspopup="true"
                aria-expanded=move || open.get().to_string()
                aria-label=move || t_string!(i18n, common.language)
                data-tooltip=move || t_string!(i18n, common.language)
                on:click=move |_| open.update(|o| *o = !*o)
            >
                <span class="flex items-center gap-1" aria-hidden="true">
                    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <span class="hidden sm:inline">{move || code(i18n.get_locale())}</span>
                </span>
            </button>
            <Show when=move || open.get()>
                // Phones: across the screen below the header, the button isn't at the edge
                <div class="fixed inset-x-3 top-[calc(4.25rem+var(--safe-top))] z-50 rounded-xl border bg-card p-2 shadow-2xl animate-in fade-in zoom-in-95 sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-[26rem]">
                    <p class="px-2 pb-2 pt-1 font-pixel text-xs text-muted-foreground">
                        "言語 · " {t!(i18n, common.language)}
                    </p>
                    <ul class="grid max-h-[min(70vh,28rem)] grid-cols-2 gap-1 overflow-y-auto">
                        {Locale::get_all()
                            .iter()
                            .map(|l| {
                                let l = *l;
                                let current = move || i18n.get_locale() == l;
                                view! {
                                    <li>
                                        <a
                                            href=move || href(l)
                                            lang=l.as_str()
                                            hreflang=l.as_str()
                                            aria-current=move || current().then_some("true")
                                            class=move || {
                                                format!(
                                                    "flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors {}",
                                                    if current() {
                                                        "bg-primary text-primary-foreground"
                                                    } else {
                                                        "hover:bg-secondary"
                                                    },
                                                )
                                            }
                                            // English has no prefix, and <I18nRoute> sends an
                                            // unprefixed path back to the remembered language
                                            on:click=move |_| {
                                                i18n.set_locale(l);
                                                open.set(false);
                                            }
                                        >
                                            <span class="truncate">{native_name(l)}</span>
                                            <span class="shrink-0 font-pixel text-[11px] uppercase opacity-70">{code(l)}</span>
                                        </a>
                                    </li>
                                }
                            })
                            .collect_view()}
                    </ul>
                </div>
            </Show>
        </div>
    }
}
```

## Closing on outside click and Escape (`src/components/layout/settings.rs`)

```rust
/// Closes a pop-up on a click outside of `root` and on Escape (focus goes back to `button`).
pub(crate) fn use_dismiss(
    open: RwSignal<bool>,
    root: NodeRef<leptos::html::Div>,
    button: NodeRef<leptos::html::Button>,
) {
    let outside = window_event_listener(leptos::ev::pointerdown, move |ev| {
        if !open.get_untracked() {
            return;
        }
        let inside = root.get_untracked().is_some_and(|root| {
            ev.target()
                .and_then(|t| wasm_bindgen::JsCast::dyn_into::<web_sys::Node>(t).ok())
                .is_some_and(|t| root.contains(Some(&t)))
        });
        if !inside {
            open.set(false);
        }
    });
    let escape = window_event_listener(leptos::ev::keydown, move |ev| {
        if ev.key() == "Escape" && open.get_untracked() {
            open.set(false);
            if let Some(button) = button.get_untracked() {
                let _ = button.focus();
            }
        }
    });
    on_cleanup(move || {
        outside.remove();
        escape.remove();
    });
}
```

## Locales (`i18n/build.rs`)

```rust
/// BCP 47 tags, also the URL prefix of each language (`/de/rules`). English has none.
pub const LOCALES: [&str; 20] = [
    "en", "de", "fr", "it", "es", "pt", "nl", "pl", "tr", "ru", "uk", "ar", "hi", "id", "vi", "th",
    "ja", "ko", "zh", "zh-Hant",
];
```

## Native names, Open Graph locales, script fonts, localized paths (`src/lang/mod.rs`)

```rust
//! Languages: native names, fonts, and locale aware links.

mod names;

use leptos_i18n::Locale as _;

use crate::i18n::Locale;

pub use names::*;

/// Name of a language in itself, for the language picker.
pub fn native_name(locale: Locale) -> &'static str {
    match locale {
        Locale::en => "English",
        Locale::de => "Deutsch",
        Locale::fr => "Français",
        Locale::it => "Italiano",
        Locale::es => "Español",
        Locale::pt => "Português",
        Locale::nl => "Nederlands",
        Locale::pl => "Polski",
        Locale::tr => "Türkçe",
        Locale::ru => "Русский",
        Locale::uk => "Українська",
        Locale::ar => "العربية",
        Locale::hi => "हिन्दी",
        Locale::id => "Bahasa Indonesia",
        Locale::vi => "Tiếng Việt",
        Locale::th => "ไทย",
        Locale::ja => "日本語",
        Locale::ko => "한국어",
        Locale::zh => "简体中文",
        Locale::zh_Hant => "繁體中文",
    }
}

/// Open Graph locale (`og:locale`), language plus region.
pub fn og_locale(locale: Locale) -> &'static str {
    match locale {
        Locale::en => "en_US",
        Locale::de => "de_DE",
        Locale::fr => "fr_FR",
        Locale::it => "it_IT",
        Locale::es => "es_ES",
        Locale::pt => "pt_BR",
        Locale::nl => "nl_NL",
        Locale::pl => "pl_PL",
        Locale::tr => "tr_TR",
        Locale::ru => "ru_RU",
        Locale::uk => "uk_UA",
        Locale::ar => "ar_AR",
        Locale::hi => "hi_IN",
        Locale::id => "id_ID",
        Locale::vi => "vi_VN",
        Locale::th => "th_TH",
        Locale::ja => "ja_JP",
        Locale::ko => "ko_KR",
        Locale::zh => "zh_CN",
        Locale::zh_Hant => "zh_TW",
    }
}

/// Stylesheet in /fonts/ (see scripts/fonts.ts) for a script Murecho doesn't cover.
///
/// Its font goes first in the font stacks (see `--app-font` in tailwind.css). Murecho covers
/// Latin, Cyrillic, Greek and Japanese, but not the Vietnamese diacritics.
pub fn script_font(locale: Locale) -> Option<&'static str> {
    match locale {
        Locale::ko => Some("noto-sans-kr"),
        Locale::zh => Some("noto-sans-sc"),
        Locale::zh_Hant => Some("noto-sans-tc"),
        Locale::ar => Some("noto-sans-arabic"),
        Locale::hi => Some("noto-sans-devanagari"),
        Locale::th => Some("noto-sans-thai"),
        Locale::vi => Some("be-vietnam-pro"),
        _ => None,
    }
}

/// URL prefix of a language, empty for English (the default).
pub fn prefix(locale: Locale) -> String {
    if locale == Locale::default() {
        String::new()
    } else {
        format!("/{}", locale.as_str())
    }
}

/// `path` (e.g. `/rules`) in the given language, e.g. `/de/rules`, `/ja`.
pub fn localized(locale: Locale, path: &str) -> String {
    match (prefix(locale), path) {
        (p, "/") if !p.is_empty() => p,
        (p, path) => format!("{p}{path}"),
    }
}

/// The language prefix of `path`: `/de/rules` -> German, `/rules` -> none.
pub fn path_locale(path: &str) -> Option<Locale> {
    let rest = path.trim_start_matches('/');
    let first = rest.split_once('/').map_or(rest, |(first, _)| first);
    Locale::get_all()
        .iter()
        .copied()
        .find(|l| *l != Locale::default() && l.as_str() == first)
}

/// `path` without its language prefix: `/de/rules` -> `/rules`.
pub fn unlocalized(path: &str) -> String {
    if path_locale(path).is_some() {
        let rest = path.trim_start_matches('/');
        format!("/{}", rest.split_once('/').map_or("", |(_, tail)| tail))
    } else {
        path.to_string()
    }
}

#[cfg(test)]
mod tests {
```

## Font stacks per script (`style/tailwind.css`)

```css
  --app-font: "Murecho Variable", system-ui, sans-serif;
/* … */
html[lang="ko"] { --app-font: "Noto Sans KR Variable", "Murecho Variable", system-ui, sans-serif; }
html[lang="zh"] { --app-font: "Noto Sans SC Variable", "Murecho Variable", system-ui, sans-serif; }
html[lang="zh-Hant"] { --app-font: "Noto Sans TC Variable", "Murecho Variable", system-ui, sans-serif; }
html[lang="ar"] { --app-font: "Noto Sans Arabic Variable", "Murecho Variable", system-ui, sans-serif; }
html[lang="hi"] { --app-font: "Noto Sans Devanagari Variable", "Murecho Variable", system-ui, sans-serif; }
html[lang="th"] { --app-font: "Noto Sans Thai Variable", "Murecho Variable", system-ui, sans-serif; }
html[lang="vi"] { --app-font: "Be Vietnam Pro", "Murecho Variable", system-ui, sans-serif; }
```

## Footer legal links (`src/components/layout/footer.rs`, excerpt)

```rust
#[component]
pub fn Footer() -> impl IntoView {
    let i18n = use_i18n();
    let rules = use_localized("/rules");
    let impressum = use_localized("/impressum");
    let lab = use_localized("/lab");
    let privacy = use_localized("/datenschutz");
    let community = use_localized("/regeln");
    // …
                    <span>{t!(i18n, common.footer.tech)}</span>
                    <span aria-hidden="true">"·"</span>
                    <A href=impressum attr:class="underline decoration-primary/50 underline-offset-4 hover:text-foreground">
                        {t!(i18n, common.legal.imprint)}
                    </A>
                    <span aria-hidden="true">"·"</span>
                    <A href=privacy attr:class="underline decoration-primary/50 underline-offset-4 hover:text-foreground">
                        {t!(i18n, common.legal.privacy)}
                    </A>
                    <span aria-hidden="true">"·"</span>
                    <A href=community attr:class="underline decoration-primary/50 underline-offset-4 hover:text-foreground">
                        {t!(i18n, common.legal.rules)}
```
