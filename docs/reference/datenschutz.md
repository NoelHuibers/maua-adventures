<!-- Source: /home/huibers/repos/Hashiwokakero/src/pages/legal.rs (PRIVACY_DE lines 61-228, PRIVACY_EN lines 230-366), last changed in cb90ba77 (2026-11-25).
     Vercel replacement text: /home/huibers/repos/ai-simulation-harness/apps/web/messages/legal/{de,en}.json (Entwirren, legal texts dated 2026-12-08). -->

# Datenschutzerklärung (reference)

Hashi's privacy policy, copied exactly, with notes on what a static marketing site on Vercel
keeps, replaces and drops. Hashi is a game with accounts, a database and push notifications on
Fly.io; the Maua site is a marketing site on Vercel. Entwirren (ai-simulation-harness) is Noel's
newest privacy policy and is hosted on Vercel, so its hosting, browser-storage and contact-form
text is the better base for those sections. It is copied verbatim at the end.

## How Hashi does it

- Route `/datenschutz` in every language prefix; page title translated (`common.legal.privacy`,
  "Datenschutz"); body German first (`lang="de"`, binding), then English under "English
  version". The legal text itself exists only in German and English; the other 18 languages show
  the same two texts with translated page chrome.
- The text is a Rust constant (`&[(heading, &[paragraph])]`), not in the translation catalogue.
  Emails become `mailto:` links, paths like `/kontakt` become links in the current language.
- Informal "du" in German and plain "we/you" in English. Entwirren uses formal "Sie". For a
  tour operator's customers use **"Sie"** (Entwirren's text below already does).
- The footer links to it on every page (see conventions.md, Legal pages).
- Entwirren instead keeps the legal text in Paraglide (`messages/legal/{de,en}.json`), renders
  each language on its own page and puts "Dies ist eine Übersetzung. Rechtsverbindlich ist allein
  die deutsche Fassung." on the English one.

## Section by section, for Maua

| Hashi section (DE / EN) | For Maua |
| --- | --- |
| Verantwortlicher / Controller | Keep the structure. Name and address depend on the provider decision (see impressum.md). Replace `hashi@huibers.io` and `/kontakt`. |
| Kurz gesagt / In short | Rewrite. Drop Fly.io, Turso, push services, accounts, workshop. Entwirren's "Das Wichtigste in Kürze" list is the model. |
| Hosting / Hosting and database | **Replace** with Entwirren's Vercel hosting text (logs, 30-day retention, DPF transfer). |
| Datenbank | **Drop** unless the site gets a database (no accounts planned). |
| Gastkonto und Konto … SAT Dojo (11 sections) | **Drop**, all game features. Not copied below; see the source lines 90-187 / 252-330. |
| Feedbackformular und E-Mail / Feedback form and email | Keep the Proton Mail paragraph. Drop the GitHub-issue, player-ID, daily-puzzle and diagnostics parts. Entwirren's "Kontaktformular" section (honeypot, signed time stamp, in-memory rate limit, no database) fits a booking-inquiry form better. |
| Cookies und lokaler Speicher | Rewrite. Drop `hashi_session`, games, device ID, service worker, apps. Keep the language cookie only if the language switch sets one (Hashi: `i18n_pref_locale`, session cookie; Entwirren: `entwirren-locale`, one year, only after using the switch). Local storage: only the pinned light/dark mode. Basis § 25 Abs. 2 Nr. 2 TDDDG, no consent banner. |
| Schriftarten und Links / Fonts and links | Keep the self-hosted fonts sentence. Replace WhatsApp/X share buttons, GitHub and Dojo with whatever Maua links to (WhatsApp chat link, TripAdvisor, Instagram). Embedded maps, YouTube or review widgets need their own section or click-to-load; better to avoid them. |
| Speicherdauer / Retention | Rewrite: only server logs and inquiry emails remain. |
| Deine Rechte / Your rights | Keep; switch to "Sie". Entwirren splits rights, objection and authority into separate sections. |
| Stand / Last updated | Keep, with the date of the Maua text. |

Third parties a tour-operator site tends to add, each needs a section or must be left out:
Google Maps embeds, YouTube/Vimeo embeds, TripAdvisor/Google review widgets, payment providers,
a booking engine, analytics (Vercel Web Analytics counts too), Google Fonts (never; self-host).

---

## Hashi, Deutsch (verbatim, kept sections only)

### Verantwortlicher

Noel Huibers, c/o Impressumservice Dein-Impressum, Stettiner Str. 41, 35410 Hungen, Deutschland

E-Mail: hashi@huibers.io, Kontaktformular: /kontakt

### Kurz gesagt

Hashi kommt ohne Werbung, Tracking und Analyse-Tools aus. Wir verarbeiten nur die Daten, die für das Spiel nötig sind, und geben sie an niemanden weiter außer an die Dienstleister, die die Website für uns betreiben (Fly.io, Turso und Proton, siehe unten), und, wenn du Benachrichtigungen einschaltest, im Browser verschlüsselt an den Push-Dienst deines Browsers und in der iOS-App an den Push-Dienst von Apple.

„Spielen“, die Rätselwerkstatt und das Solver-Labor funktionieren ganz ohne Konto. Rätsel, die du dort erzeugen oder lösen lässt, verarbeitet der Server nur für die Antwort und speichert sie nicht.

### Hosting

Die Website läuft bei Fly.io, Inc. (USA) auf Servern in Frankfurt am Main. Bei jedem Aufruf verarbeitet Fly.io technisch notwendige Daten wie deine IP-Adresse, den Zeitpunkt und die aufgerufene Seite, um die Seite auszuliefern und vor Angriffen zu schützen. Unsere Anwendung selbst schreibt keine Zugriffsprotokolle. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist der sichere Betrieb der Website.

Fly.io verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO). Fly.io ist nach dem EU-U.S. Data Privacy Framework zertifiziert, Übermittlungen in die USA stützen sich auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).

### Datenbank

Konten, Ergebnisse, Stempel, Gruppen, Rivalenlisten, Benachrichtigungseinstellungen, Dojo-Einsendungen und Kontaktnachrichten liegen in einer Datenbank von Turso (ChiselStrike Inc., 2093 Philadelphia Pike #6336, Claymont, Delaware 19703, USA) in einem Rechenzentrum von Amazon Web Services in Frankfurt am Main. Turso verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO). Für mögliche Zugriffe aus den USA gelten die EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).

### Feedbackformular und E-Mail

Wenn du uns über das Feedback- und Kontaktformular schreibst, speichern wir deine Nachricht, worum es geht (Fehler, Idee, Frage oder etwas anderes), deinen Namen und deine E-Mail-Adresse, falls du sie angibst, sowie einen Hash deiner IP-Adresse, der mit einem geheimen Schlüssel gebildet wird und jeden Tag anders ist, um die Zahl der Nachrichten pro Netz zu begrenzen.

Mit der Nachricht sendet die Seite einige Angaben, die du vor dem Senden unter „Wird mit deiner Nachricht gesendet“ siehst: die Version der App oder „Website“, die Plattform (Android, iOS oder Web), Betriebssystem und Browser mit Hauptversion (aus der Kennung, die dein Browser jeder Seite schickt), die Sprache der Seite, die Seite, von der aus du das Formular geöffnet hast, die Nummer des heutigen Tagesrätsels, deine Spieler-ID, wenn du angemeldet oder als Gast unterwegs bist, die Größe des Fensters und die letzten Fehler der Seite (höchstens fünf; sie liegen nur im Speicher des geöffneten Tabs und gehen nur mit einer Nachricht an uns). Die Angaben helfen uns, Fehler zu finden und dir in deiner Sprache zu antworten. Löschst du dein Konto, entfernen wir die Spieler-ID aus deinen Nachrichten.

Die Nachricht wird uns außerdem per E-Mail über Proton Mail zugestellt (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Schweiz). Proton verarbeitet die E-Mails in unserem Auftrag (Art. 28 DSGVO); für die Schweiz besteht ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Dasselbe gilt, wenn du uns direkt eine E-Mail schreibst.

Aus einem Fehlerbericht oder einer Idee kann der Betreiber ein öffentliches Ticket (Issue) in unserem Quellcode-Repository bei GitHub machen (GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA). Dafür bearbeitet er den Text vorher von Hand: Das Ticket enthält nur die Beschreibung des Problems und die technischen Angaben oben, nie deinen Namen, deine E-Mail-Adresse oder deine Spieler-ID. Hast du eine E-Mail-Adresse angegeben, prüft unser Server alle paar Stunden, ob das Ticket erledigt ist, und schreibt dir dann einmal, dass das Problem behoben ist. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist, Fehler offen und nachvollziehbar zu beheben und dir Bescheid zu geben.

Wir nutzen deine Angaben nur, um deine Anfrage zu beantworten und Fehler zu beheben, und vermerken, ob eine Nachricht beantwortet oder erledigt ist. Nachrichten in der Datenbank löschen wir spätestens sechs Monate nach ihrem Eingang; E-Mails, sobald wir sie nicht mehr brauchen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist, deine Anfrage zu beantworten und Fehler in Hashi zu beheben.

### Cookies und lokaler Speicher

Neben dem Sitzungs-Cookie „hashi_session“ merkt sich das Cookie „i18n_pref_locale“ deine Sprache, bis du den Browser schließt.

Im lokalen Speicher deines Browsers liegen das Farbschema, die Ton- und Musikeinstellungen, deine laufenden Spiele, die Rätselwerkstatt, die Einstellungen des Solver-Labors und die Geräte-ID, und wenn du Benachrichtigungen in diesem Browser eingeschaltet hast, seine Anmeldung dafür und unser Service Worker (siehe „Benachrichtigungen“). Davon schickt dein Browser nur die Geräte-ID, das Zugprotokoll der Brücke des Tages und die Anmeldung für Benachrichtigungen an uns. Alles bleibt gespeichert, bis du es in deinem Browser löschst.

Die App für Android und iOS setzt kein Sitzungs-Cookie. Sie bewahrt denselben zufälligen Schlüssel im eigenen Speicher der App auf, den andere Apps nicht lesen können, und schickt ihn bei jeder Anfrage mit, zusammen mit ihrer Plattform und Versionsnummer, damit wir veraltete Versionen erkennen. Abmelden oder das Löschen der App-Daten entfernt den Schlüssel. Hast du Benachrichtigungen eingeschaltet, liegt dort auch die Anmeldung des Geräts dafür (siehe „Benachrichtigungen“).

Cookies und lokaler Speicher dienen nur dazu, die Funktionen bereitzustellen, die du nutzt (§ 25 Abs. 2 Nr. 2 TDDDG). Deshalb fragen wir nicht nach einer Einwilligung.

### Schriftarten und Links

Alle Schriftarten liegen auf unserem eigenen Server. Es werden keine Daten an Google Fonts oder andere Drittanbieter übermittelt.

Die Knöpfe zum Teilen laden nichts von Drittanbietern. Erst wenn du auf WhatsApp oder X klickst, öffnet sich deren Seite mit deinem Ergebnis als Text; dort gelten die Datenschutzbestimmungen von Meta bzw. X. Dasselbe gilt für Links zu GitHub und zu Quellcode-Seiten im Dojo.

### Speicherdauer

Dein Konto, deine Ergebnisse, Stempel und Dojo-Einsendungen speichern wir, bis du dein Konto löschst. Das geht jederzeit auf deiner Kontoseite. Dabei löschen wir deinen Namen, dein Passwort, deine Wiederherstellungs-E-Mail mit den Links an sie, deine Stempel, deine Rivalenliste (und deinen Eintrag in den Listen anderer), deine Meldungen und Blockierungen (und die anderer über dich), deine Gruppenmitgliedschaften (deine Gruppen gehen an das dienstälteste Mitglied über, leere Gruppen löschen wir, deine Brücken bleiben ohne Namen in den Flüssen deiner Gruppen), mit wem du Planken gelegt hast, deine gegebenen und erhaltenen Hanko, deine offenen Gruppenrätsel und deine Ergebnisse bei Gruppenrätseln (geschlossene Rätsel bleiben ohne Namen), deine Ergebnisse bei geteilten Rätseln (deine Links bleiben ohne Namen), deine Teilnahmen an Rennen und deine offenen Lobbys, deine Benachrichtigungseinstellungen, Geräte und wartenden Benachrichtigungen (auch die über dich), Dojo-Einsendungen (gezogene Benchmarks bleiben ohne Namen, siehe oben), Zugprotokolle, Geräte-Hashes und ungewerteten Ergebnisse. Deine gewerteten Zeiten bleiben ohne Namen in den Ranglisten vergangener Tage, damit die Plätze und Medaillen der anderen gleich bleiben; mit deiner Person lassen sie sich dann nicht mehr verbinden.

Die nichtöffentliche Datensatz-ID eines gelöschten Kontos bleibt gesperrt, damit eine Kennung und ihre Berechtigungen niemals an ein neues Konto übergehen. Gastkonten, die ein Jahr lang nicht besucht wurden, löschen wir automatisch auf dieselbe Weise, denn ohne gültige Sitzung kommt niemand mehr an sie heran. Sitzungen laufen ein Jahr nach dem letzten Besuch ab, Kontaktnachrichten löschen wir spätestens nach sechs Monaten, erledigte Meldungen sechs Monate, nachdem sie erledigt wurden, die Links unserer E-Mails einen Tag nach dem Versand (siehe „Wiederherstellungs-E-Mail“).

### Deine Rechte

Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15–20 DSGVO) sowie auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO), zum Beispiel der deines Wohnorts. Schreib uns dafür einfach eine E-Mail oder über das Kontaktformular: /kontakt

Widerspruchsrecht: Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, kannst du dem aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).

### Stand

November 2026

## Hashi, English (verbatim, kept sections only)

### Controller

Noel Huibers, c/o Impressumservice Dein-Impressum, Stettiner Str. 41, 35410 Hungen, Germany

Email: hashi@huibers.io, contact form: /kontakt

### In short

Hashi has no ads, tracking or analytics. We only process the data the game needs and share it with nobody except the providers that run the site for us (Fly.io, Turso and Proton) and, if you turn on notifications, your browser's push service (encrypted) or, in the iOS app, Apple's push service. Play, the puzzle workshop and the solver lab need no account; puzzles you generate or solve there are processed only to answer the request and never stored.

### Hosting and database

The site is hosted by Fly.io, Inc. (USA) on servers in Frankfurt, Germany. Fly.io processes technically necessary data such as your IP address, time and page to deliver the site and protect it from attacks; our app itself keeps no access logs (Art. 6 (1) f GDPR). Fly.io is certified under the EU-U.S. Data Privacy Framework (Art. 45 GDPR).

Accounts, results, stamps, groups, rival lists, notification settings, Dojo submissions and contact messages are stored in a Turso database (ChiselStrike Inc., USA) in an Amazon Web Services data centre in Frankfurt, Germany, covered by the EU Standard Contractual Clauses (Art. 46 (2) c GDPR). Both providers act as our processors (Art. 28 GDPR).

### Feedback form and email

When you write to us through the feedback and contact form we store your message, what it is about (bug, idea, question or something else), your name and email address if you give them, and a keyed hash of your IP address that changes every day, to limit messages per network.

Along with the message the page sends a few details, listed under "Sent with your message" before you send it: the app's version or "website", the platform (Android, iOS or web), operating system and browser with their major version (from the identifier your browser sends every site), the page's language, the page you opened the form from, the number of today's daily bridge, your player ID if you are signed in or play as a guest, the window's size and the page's last errors (five at most; they are only kept in the open tab's memory and only reach us with a message). They help us find bugs and answer you in your language. Deleting your account removes the player ID from your messages.

The operator may turn a bug report or an idea into a public issue in our source code repository on GitHub (GitHub Inc., USA). The text is edited by hand first: the issue only has the description of the problem and the technical details above, never your name, email address or player ID. If you gave an email address, our server checks every few hours whether the issue is done and then tells you once that it is fixed (Art. 6 (1) f GDPR; our legitimate interest is fixing bugs openly and letting you know).

The message is also delivered to us by email through Proton Mail (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Switzerland) as our processor (Art. 28 GDPR); Switzerland has an EU adequacy decision (Art. 45 GDPR). The same applies when you email us directly. We only use it all to answer you and to fix bugs, note whether a message is answered or dealt with, delete stored messages six months after they arrived at the latest, and emails once we no longer need them (Art. 6 (1) f GDPR; our legitimate interest is answering you and fixing bugs in Hashi).

### Cookies and local storage

The cookie "i18n_pref_locale" remembers your language until you close the browser. Your colour scheme, sound and music settings, running games, puzzle workshop, solver lab settings and the device ID stay in your browser's local storage until you clear it, and, if you turned on notifications in this browser, its registration for them and our service worker (see "Notifications"); only the device ID, the daily's move log and the notification registration are sent to us. All of these are strictly necessary for the features you use (§ 25 (2) 2 TDDDG), so we don't ask for consent.

The Android and iOS app sets no session cookie. It keeps the same random key in the app's own storage, which other apps can't read, and sends it with every request, along with its platform and version number so we can tell outdated versions. Logging out or clearing the app's data removes the key. If you turned on notifications, the device's registration for them is kept there too (see "Notifications").

### Fonts and links

All fonts are served from our own server. The share buttons load nothing from third parties; only when you click WhatsApp or X does their site open with your result as text, and their privacy policies apply there. The same goes for links to GitHub and to source pages in the Dojo.

### Retention

We keep your account, results, stamps and your open group puzzles and your results on group puzzles (closed puzzles stay without a name), Dojo submissions until you delete your account, which you can do at any time on your account page. That deletes your name, password, recovery email with the links sent to it, stamps, rivals (your list and your place on everyone else's), reports and blocks (yours and those of others about you), group memberships (your groups pass to their longest standing member, empty groups are deleted, the bridges you laid stay in your groups' rivers without a name), with whom you laid planks, the hanko you gave and got, your results on shared puzzles (your links stay without a name), your race entries and open lobbies, your notification settings, devices and queued notifications (also those about you), Dojo submissions (benchmarks a season drew stay without a name, see above), move logs, device hashes and unranked results; your ranked times stay on the leaderboards of past days without a name, so everyone else keeps their places and medals, and can no longer be connected to you. The non-public record ID of a deleted account stays reserved so an identifier and its permissions can never pass to a new account. Guest accounts nobody has visited for a year are deleted the same way automatically, as nobody can get into them any more. Sessions expire a year after the last visit, contact messages are deleted after six months at the latest, reports six months after they were dealt with, the links in our mails a day after they were sent (see "Recovery email").

### Your rights

You have the right to access, rectification, erasure, restriction and portability (Art. 15–20 GDPR) and to lodge a complaint with a supervisory authority (Art. 77 GDPR). Where we rely on Art. 6 (1) f GDPR you can object at any time on grounds relating to your particular situation (Art. 21 GDPR). Just email us or use the contact form: /kontakt

### Last updated

November 2026

---

## Entwirren on Vercel, Deutsch (verbatim message values)

`{days}` is `30` (`logRetentionDays` in src/site/site-config.ts), `{email}` the contact address.
Section titles are the `*_title` keys.

- `privacy_summary_title`: Das Wichtigste in Kürze
- `privacy_summary_tracking`: Diese Website verwendet keine Analysewerkzeuge, kein Tracking und keine Werbung.
- `privacy_summary_third_party`: Die Seiten laden keine Skripte, Schriften oder eingebetteten Inhalte von fremden Servern.
- `privacy_summary_cookies`: Cookies setzen wir nur für die Anmeldung in der Anwendung und für Ihre Sprachwahl, wenn Sie die Sprache selbst umschalten.
- `privacy_summary_storage`: Im Browser speichern wir nur Ihre Wünsche zur Darstellung, etwa den hellen oder dunklen Modus, und nur dann, wenn Sie selbst etwas wählen.
- `privacy_summary_contact`: Nachrichten aus dem Kontaktformular erreichen uns als E-Mail. In einer Datenbank speichern wir sie nicht.
- `privacy_hosting_title`: Hosting und Server-Logs
- `privacy_hosting_provider`: Diese Website und die Anwendung werden bei der Vercel Inc. mit Sitz in den USA betrieben. Vercel stellt die Server bereit und liefert die Seiten über sein Netz von Rechenzentren aus. Vercel verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO).
- `privacy_hosting_logs`: Bei jedem Aufruf verarbeitet Vercel die technisch notwendigen Zugriffsdaten: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, den Statuscode der Antwort und die Angaben Ihres Browsers (User-Agent). Ohne diese Daten kann die Seite nicht ausgeliefert werden. Vercel legt sie in Protokollen ab, die wir nur zur Fehlersuche und zur Abwehr von Angriffen auswerten.
- `privacy_hosting_retention`: Die Protokolle werden nach {days} Tagen gelöscht.
- `privacy_hosting_basis`: Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist es, die Website sicher und zuverlässig bereitzustellen.
- `privacy_hosting_transfer`: Vercel verarbeitet Daten auch in den USA. Vercel ist nach dem EU-US Data Privacy Framework zertifiziert. Die Übermittlung stützt sich deshalb auf den Angemessenheitsbeschluss der EU-Kommission vom 10. Juli 2023 (Art. 45 DSGVO).
- `privacy_no_tracking_title`: Keine Analyse, kein Tracking, keine Inhalte Dritter
- `privacy_no_tracking_body`: Wir setzen keine Analyse- oder Statistikwerkzeuge, keine Werbe- oder Tracking-Dienste und keine Plugins sozialer Netzwerke ein. Schriften, Symbole und alle Skripte liefert diese Website selbst aus. Beim Aufruf der Seiten lädt Ihr Browser nichts von fremden Servern.
- `privacy_no_tracking_links`: Einige Seiten verlinken auf andere Websites, zum Beispiel auf Lizenztexte. Erst wenn Sie einem solchen Link folgen, ruft Ihr Browser die andere Website auf. Dort gilt die Datenschutzerklärung des jeweiligen Anbieters.
- `privacy_storage_title`: Speicherung im Browser
- `privacy_storage_body`: Sie können die Darstellung der Website anpassen. Ihre Wahl legen wir im lokalen Speicher Ihres Browsers (Local Storage) ab, damit sie beim nächsten Besuch erhalten bleibt. Gespeichert wird erst, wenn Sie selbst etwas wählen. Die Einträge bleiben in Ihrem Browser und werden nicht an uns übertragen.
- `privacy_storage_theme`: der helle oder dunkle Modus, wenn Sie ihn festlegen
- `privacy_storage_language`: Welche Sprache Sie beim ersten Besuch sehen, richtet sich nach der Spracheinstellung Ihres Browsers, die er mit jeder Anfrage mitschickt. Wir lesen sie nur und speichern sie nicht. Wählen Sie mit dem Sprachumschalter (DE / EN) eine Sprache, legen wir Ihre Wahl im Cookie „entwirren-locale“ ab, damit die Website beim nächsten Besuch in dieser Sprache öffnet. Das Cookie enthält nur „de“ oder „en“, gilt ein Jahr und geht mit jeder Anfrage an uns. Sie können es jederzeit in Ihrem Browser löschen; ein erneuter Wechsel überschreibt es. Wer den Sprachumschalter nicht benutzt, bekommt dieses Cookie nicht.
- `privacy_storage_delete`: Sie können die Einträge jederzeit in Ihrem Browser löschen. Die Farben setzen Sie auch in den Einstellungen der Anwendung zurück.
- `privacy_storage_basis`: Die Speicherung ist unbedingt erforderlich, um die von Ihnen gewünschte Darstellung bereitzustellen (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht nötig.
- `privacy_contact_title`: Kontaktformular
- `privacy_contact_body`: Über das Kontaktformular auf der Startseite können Sie uns schreiben. Das Formular übermittelt diese Angaben:
- `privacy_contact_required`: Ihre E-Mail-Adresse und Ihre Nachricht (Pflichtangaben)
- `privacy_contact_optional`: Ihren Namen und Ihre Firma, wenn Sie sie angeben
- `privacy_contact_language`: die Sprache der Seite, auf der Sie das Formular abschicken
- `privacy_contact_delivery`: Unser Server setzt daraus eine E-Mail zusammen und sendet sie über eine verschlüsselte Verbindung (SMTP mit STARTTLS) über den E-Mail-Dienst Proton Mail der Proton AG in der Schweiz an unser Postfach. Ihre E-Mail-Adresse steht als Antwortadresse in der E-Mail, damit wir Ihnen antworten können. Die Nachricht wird in keiner Datenbank gespeichert und nicht in Protokolle geschrieben.
- `privacy_contact_spam`: Gegen Spam prüft das Formular selbst, ohne externe Dienste und ohne Captcha:
- `privacy_contact_honeypot`: Ein Feld, das Menschen nicht sehen, muss leer bleiben. Ist es ausgefüllt, wird die Nachricht verworfen.
- `privacy_contact_timing`: Das Formular enthält einen vom Server signierten Zeitwert, der nur festhält, wann das Formular geladen wurde. Nachrichten, die früher als drei Sekunden oder später als sechs Stunden danach abgeschickt werden, nimmt der Server nicht an.
- `privacy_contact_rate`: Von einer IP-Adresse nimmt der Server höchstens fünf Nachrichten in zehn Minuten an. Dazu merkt er sich die IP-Adresse und die Zeitpunkte ihrer Anfragen im Arbeitsspeicher. Sind zehn Minuten vergangen, verwirft er sie bei der nächsten Anfrage an das Formular, spätestens wenn die Serverinstanz endet. In eine Datei oder Datenbank schreibt er sie nicht.
- `privacy_contact_basis`: Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage auf einen Vertrag zielt, sonst Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist es, Anfragen zu beantworten und das Formular vor Missbrauch zu schützen.
- `privacy_contact_retention`: Ihre Nachricht bleibt in unserem Postfach, bis Ihre Anfrage erledigt ist. Danach löschen wir sie, sofern keine gesetzliche Aufbewahrungspflicht entgegensteht, etwa für Handelsbriefe nach § 257 HGB.
- `privacy_contact_transfer`: Für die Schweiz hat die EU-Kommission ein angemessenes Datenschutzniveau festgestellt (Art. 45 DSGVO).
- `privacy_contact_mail`: Sie können uns auch direkt an {email} schreiben.
- `privacy_recipients_title`: Empfänger
- `privacy_recipients_body`: Diese Dienstleister verarbeiten Daten in unserem Auftrag:
- `privacy_recipients_vercel`: Vercel Inc., USA: Hosting der Website und der Anwendung
- `privacy_recipients_proton`: Proton AG, Schweiz: Versand der Nachrichten aus dem Kontaktformular
- `privacy_recipients_other`: Darüber hinaus geben wir keine Daten weiter, es sei denn, ein Gesetz verpflichtet uns dazu.
- `privacy_rights_title`: Ihre Rechte
- `privacy_rights_body`: Sie haben uns gegenüber diese Rechte:
- `privacy_rights_access`: Auskunft über die Daten, die wir zu Ihnen verarbeiten (Art. 15 DSGVO)
- `privacy_rights_rectification`: Berichtigung unrichtiger Daten (Art. 16 DSGVO)
- `privacy_rights_erasure`: Löschung Ihrer Daten (Art. 17 DSGVO)
- `privacy_rights_restriction`: Einschränkung der Verarbeitung (Art. 18 DSGVO)
- `privacy_rights_portability`: Herausgabe Ihrer Daten in einem gängigen, maschinenlesbaren Format (Art. 20 DSGVO)
- `privacy_rights_objection`: Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)
- `privacy_rights_contact`: Wenden Sie sich dafür an {email}.
- `privacy_objection_title`: Widerspruchsrecht
- `privacy_objection_body`: Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
- `privacy_authority_title`: Beschwerde bei einer Aufsichtsbehörde
- `privacy_authority_body`: Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.
- `privacy_obligation_title`: Pflicht zur Bereitstellung und automatisierte Entscheidungen
- `privacy_obligation_body`: Sie sind nicht verpflichtet, uns Daten bereitzustellen. Ohne die Zugriffsdaten kann die Website aber nicht ausgeliefert werden. Ohne E-Mail-Adresse können wir Ihnen nicht antworten, und ohne Konto können Sie die Anwendung nicht nutzen, wenn die Anmeldung eingeschaltet ist.
- `privacy_obligation_automated`: Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.
- `legal_binding_note`: Dies ist eine Übersetzung. Rechtsverbindlich ist allein die deutsche Fassung.

## Entwirren on Vercel, English (verbatim message values)

- `privacy_summary_title`: In brief
- `privacy_summary_tracking`: This website uses no analytics, no tracking and no advertising.
- `privacy_summary_third_party`: The pages load no scripts, fonts or embedded content from other servers.
- `privacy_summary_cookies`: We set cookies only for signing in to the application and for your choice of language, if you switch the language yourself.
- `privacy_summary_storage`: In your browser we store only your display preferences, such as light or dark mode, and only once you choose them yourself.
- `privacy_summary_contact`: Messages from the contact form reach us as email. We do not store them in a database.
- `privacy_hosting_title`: Hosting and server logs
- `privacy_hosting_provider`: This website and the application are run by Vercel Inc., based in the USA. Vercel provides the servers and delivers the pages through its network of data centres. Vercel processes the data on our behalf (Art. 28 GDPR).
- `privacy_hosting_logs`: On every request, Vercel processes the access data that are technically necessary: your IP address, the date and time, the requested address, the status code of the response and the details your browser sends (user agent). Without these data the page cannot be delivered. Vercel keeps them in logs, which we use only to find faults and to fend off attacks.
- `privacy_hosting_retention`: The logs are deleted after {days} days.
- `privacy_hosting_basis`: The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is to provide the website securely and reliably.
- `privacy_hosting_transfer`: Vercel also processes data in the USA. Vercel is certified under the EU-US Data Privacy Framework, so the transfer relies on the European Commission's adequacy decision of 10 July 2023 (Art. 45 GDPR).
- `privacy_no_tracking_title`: No analytics, no tracking, no third-party content
- `privacy_no_tracking_body`: We use no analytics or statistics tools, no advertising or tracking services and no social media plugins. This website serves its fonts, icons and all scripts itself. When you open its pages, your browser loads nothing from other servers.
- `privacy_no_tracking_links`: Some pages link to other websites, for example to licence texts. Your browser opens the other website only when you follow such a link. The privacy policy of that provider applies there.
- `privacy_storage_title`: Storage in your browser
- `privacy_storage_body`: You can adjust how the website looks. We keep your choice in your browser's local storage so that it is still there on your next visit. Nothing is stored until you choose something yourself. The entries stay in your browser and are not sent to us.
- `privacy_storage_theme`: light or dark mode, if you set one
- `privacy_storage_language`: The language you see on your first visit follows your browser's language setting, which your browser sends with every request. We read it and do not store it. If you choose a language with the language switch (DE / EN), we keep your choice in the cookie "entwirren-locale" so that the website opens in that language on your next visit. The cookie holds only "de" or "en", lasts one year and is sent to us with every request. You can delete it in your browser at any time, and switching again replaces it. If you do not use the language switch, you get no such cookie.
- `privacy_storage_delete`: You can delete the entries in your browser at any time. You can also reset the colours in the application's settings.
- `privacy_storage_basis`: Storing them is strictly necessary to provide the display you asked for (§ 25(2) no. 2 TDDDG). No consent is needed for this.
- `privacy_contact_title`: Contact form
- `privacy_contact_body`: You can write to us through the contact form on the home page. The form sends these details:
- `privacy_contact_required`: your email address and your message (required)
- `privacy_contact_optional`: your name and your company, if you give them
- `privacy_contact_language`: the language of the page from which you send the form
- `privacy_contact_delivery`: Our server turns them into an email and sends it over an encrypted connection (SMTP with STARTTLS) through the Proton Mail service of Proton AG in Switzerland to our mailbox. Your email address is set as the reply-to address so that we can answer you. The message is not stored in any database and not written to any log.
- `privacy_contact_spam`: The form checks for spam itself, without external services or a captcha:
- `privacy_contact_honeypot`: A field that people do not see must stay empty. If it is filled in, the message is discarded.
- `privacy_contact_timing`: The form carries a time value signed by the server, which records only when the form was loaded. The server refuses messages sent less than three seconds or more than six hours after that.
- `privacy_contact_rate`: The server accepts at most five messages in ten minutes from one IP address. For this it keeps the IP address and the times of its requests in memory. Once ten minutes have passed, it discards them with the next request to the form, at the latest when the server instance ends. It does not write them to a file or database.
- `privacy_contact_basis`: The legal basis is Art. 6(1)(b) GDPR if your enquiry aims at a contract, and Art. 6(1)(f) GDPR otherwise. Our legitimate interest is to answer enquiries and to protect the form from abuse.
- `privacy_contact_retention`: Your message stays in our mailbox until your enquiry is settled. We then delete it unless a statutory retention duty applies, for example for business letters under § 257 of the German Commercial Code (HGB).
- `privacy_contact_transfer`: The European Commission has found that Switzerland ensures an adequate level of data protection (Art. 45 GDPR).
- `privacy_contact_mail`: You can also write to us directly at {email}.
- `privacy_recipients_title`: Recipients
- `privacy_recipients_body`: These service providers process data on our behalf:
- `privacy_recipients_vercel`: Vercel Inc., USA: hosting of the website and the application
- `privacy_recipients_proton`: Proton AG, Switzerland: delivery of messages from the contact form
- `privacy_recipients_other`: We pass on no other data unless the law obliges us to.
- `privacy_rights_title`: Your rights
- `privacy_rights_body`: You have these rights towards us:
- `privacy_rights_access`: access to the data we process about you (Art. 15 GDPR)
- `privacy_rights_rectification`: rectification of inaccurate data (Art. 16 GDPR)
- `privacy_rights_erasure`: erasure of your data (Art. 17 GDPR)
- `privacy_rights_restriction`: restriction of processing (Art. 18 GDPR)
- `privacy_rights_portability`: receiving your data in a common, machine-readable format (Art. 20 GDPR)
- `privacy_rights_objection`: objection to the processing (Art. 21 GDPR)
- `privacy_rights_contact`: To use them, write to {email}.
- `privacy_objection_title`: Right to object
- `privacy_objection_body`: Where we process data on the basis of Art. 6(1)(f) GDPR, you may object to this processing at any time on grounds relating to your particular situation. We then stop processing the data unless we can demonstrate compelling legitimate grounds that override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims.
- `privacy_authority_title`: Complaints to a supervisory authority
- `privacy_authority_body`: You can lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), in particular in the member state of your habitual residence, your place of work or the place of the alleged infringement.
- `privacy_obligation_title`: Obligation to provide data and automated decisions
- `privacy_obligation_body`: You are not obliged to provide us with any data. Without the access data, however, the website cannot be delivered. Without an email address we cannot answer you, and without an account you cannot use the application when sign-in is on.
- `privacy_obligation_automated`: There is no automated decision-making, including profiling (Art. 22 GDPR).
- `legal_binding_note`: This is a translation. Only the German version is legally binding.
