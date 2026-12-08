import { localeCookie } from "#/lib/locale-routing.ts";
import { company, logRetentionDays, operator } from "#/lib/site.ts";
import { themeStorageKey } from "#/lib/theme.ts";
import type { LegalText } from "./section.ts";

const controllerAddress = `${operator.name}, ${operator.careOf}, ${operator.street}, ${operator.city}`;

/**
 * The privacy policy. Hashi's structure and Entwirren's Vercel text, cut down to what this site
 * does: static pages on Vercel, a language cookie after a switch, the pinned theme in local
 * storage, and enquiries by email or WhatsApp straight to Maua. No forms, no analytics, nothing
 * loaded from other servers. Anything that changes this (a map, a video, a review widget,
 * analytics, a form) needs a new section here first.
 */
export const datenschutz: LegalText = {
  de: [
    {
      heading: "Verantwortlicher",
      blocks: [`${controllerAddress}, Deutschland`, `E-Mail: ${operator.email}`],
    },
    {
      heading: "Das Wichtigste in Kürze",
      blocks: [
        [
          "Diese Website verwendet keine Analysewerkzeuge, kein Tracking und keine Werbung.",
          "Die Seiten laden keine Skripte, Schriften oder eingebetteten Inhalte von fremden Servern.",
          "Ein Cookie setzen wir nur für Ihre Sprachwahl, wenn Sie die Sprache selbst umschalten.",
          "Im Browser speichern wir nur den hellen oder dunklen Modus, und nur dann, wenn Sie ihn selbst wählen.",
          `Die Website hat kein Formular. Anfragen zu Reisen schicken Sie per E-Mail oder WhatsApp direkt an ${company.name}; über unseren Server laufen sie nicht.`,
        ],
      ],
    },
    {
      heading: "Hosting und Server-Logs",
      blocks: [
        "Diese Website wird bei der Vercel Inc. mit Sitz in den USA betrieben. Vercel stellt die Server bereit und liefert die Seiten über sein Netz von Rechenzentren aus. Vercel verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO).",
        "Bei jedem Aufruf verarbeitet Vercel die technisch notwendigen Zugriffsdaten: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, den Statuscode der Antwort und die Angaben Ihres Browsers (User-Agent). Ohne diese Daten kann die Seite nicht ausgeliefert werden. Vercel legt sie in Protokollen ab, die wir nur zur Fehlersuche und zur Abwehr von Angriffen auswerten.",
        `Die Protokolle werden nach ${logRetentionDays} Tagen gelöscht.`,
        "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist es, die Website sicher und zuverlässig bereitzustellen.",
        "Vercel verarbeitet Daten auch in den USA. Vercel ist nach dem EU-US Data Privacy Framework zertifiziert. Die Übermittlung stützt sich deshalb auf den Angemessenheitsbeschluss der EU-Kommission vom 10. Juli 2023 (Art. 45 DSGVO).",
      ],
    },
    {
      heading: "Keine Analyse, kein Tracking, keine Inhalte Dritter",
      blocks: [
        "Wir setzen keine Analyse- oder Statistikwerkzeuge, keine Werbe- oder Tracking-Dienste und keine Plugins sozialer Netzwerke ein. Schriften, Symbole und alle Skripte liefert diese Website selbst aus. Beim Aufruf der Seiten lädt Ihr Browser nichts von fremden Servern.",
        "Einige Seiten verlinken auf andere Websites. Erst wenn Sie einem solchen Link folgen, ruft Ihr Browser die andere Website auf. Dort gilt die Datenschutzerklärung des jeweiligen Anbieters.",
      ],
    },
    {
      heading: "Cookie und Speicherung im Browser",
      blocks: [
        `Welche Sprache Sie beim ersten Besuch sehen, richtet sich nach der Spracheinstellung Ihres Browsers, die er mit jeder Anfrage mitschickt. Wir lesen sie nur und speichern sie nicht. Wählen Sie mit dem Sprachumschalter eine Sprache, legen wir Ihre Wahl im Cookie „${localeCookie}“ ab, damit die Website beim nächsten Besuch in dieser Sprache öffnet. Das Cookie enthält nur das Kürzel der Sprache (etwa „de“), gilt ein Jahr und geht mit jeder Anfrage an uns. Wer den Sprachumschalter nicht benutzt, bekommt dieses Cookie nicht.`,
        `Ohne Ihre Wahl folgt die Website dem hellen oder dunklen Modus Ihres Geräts. Stellen Sie den Modus mit dem Schalter selbst ein, legen wir „light“ oder „dark“ im lokalen Speicher Ihres Browsers (Local Storage) unter „${themeStorageKey}“ ab, damit er beim nächsten Besuch erhalten bleibt. Der Eintrag bleibt in Ihrem Browser und wird nicht an uns übertragen.`,
        "Sie können Cookie und Eintrag jederzeit in Ihrem Browser löschen; ein erneuter Wechsel überschreibt sie.",
        "Beides ist unbedingt erforderlich, um die von Ihnen gewünschte Sprache und Darstellung bereitzustellen (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht nötig.",
      ],
    },
    {
      heading: "Anfragen per E-Mail und WhatsApp",
      blocks: [
        `Die Reisen auf dieser Website bietet ${company.legalName}, ${company.addressDe}, an. Für Anfragen verlinkt die Website auf deren E-Mail-Adresse (${company.email}) und deren WhatsApp-Nummer. Klicken Sie auf einen solchen Link, öffnet Ihr Gerät Ihr E-Mail-Programm oder WhatsApp, gegebenenfalls mit einem vorausgefüllten Text, den Sie vor dem Senden ändern können. Erst wenn Sie die Nachricht selbst abschicken, geht sie an ${company.name}. Über unseren Server läuft sie nicht, und wir speichern sie nicht.`,
        `Für Ihre Anfrage und eine Buchung ist ${company.legalName} verantwortlich. Das Unternehmen sitzt in Tansania, einem Land außerhalb der EU, für das die EU-Kommission kein angemessenes Datenschutzniveau festgestellt hat.`,
        "Wenn Sie WhatsApp nutzen, verarbeitet außerdem WhatsApp Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland, Ihre Nachricht und Ihre Telefonnummer nach deren eigener Datenschutzrichtlinie.",
      ],
    },
    {
      heading: "E-Mail an den Betreiber",
      blocks: [
        `Wenn Sie uns an ${operator.email} schreiben, verwenden wir Ihre Nachricht nur, um sie zu beantworten. Die E-Mail erreicht uns über Proton Mail (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Schweiz). Proton verarbeitet die E-Mails in unserem Auftrag (Art. 28 DSGVO); für die Schweiz besteht ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).`,
        "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist es, Ihre Nachricht zu beantworten. Wir löschen sie, sobald sie erledigt ist, sofern keine gesetzliche Aufbewahrungspflicht entgegensteht.",
      ],
    },
    {
      heading: "Empfänger",
      blocks: [
        "Diese Dienstleister verarbeiten Daten in unserem Auftrag:",
        [
          "Vercel Inc., USA: Hosting der Website",
          "Proton AG, Schweiz: Postfach für E-Mails an den Betreiber",
        ],
        "Darüber hinaus geben wir keine Daten weiter, es sei denn, ein Gesetz verpflichtet uns dazu.",
      ],
    },
    {
      heading: "Speicherdauer",
      blocks: [
        `Server-Logs löscht Vercel nach ${logRetentionDays} Tagen, E-Mails an uns löschen wir, sobald sie erledigt sind. Das Sprach-Cookie läuft ein Jahr nach Ihrer letzten Sprachwahl ab; der gespeicherte Modus bleibt, bis Sie ihn in Ihrem Browser löschen.`,
      ],
    },
    {
      heading: "Ihre Rechte",
      blocks: [
        "Sie haben uns gegenüber diese Rechte:",
        [
          "Auskunft über die Daten, die wir zu Ihnen verarbeiten (Art. 15 DSGVO)",
          "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
          "Löschung Ihrer Daten (Art. 17 DSGVO)",
          "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
          "Herausgabe Ihrer Daten in einem gängigen, maschinenlesbaren Format (Art. 20 DSGVO)",
          "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)",
        ],
        `Wenden Sie sich dafür an ${operator.email}.`,
      ],
    },
    {
      heading: "Widerspruchsrecht",
      blocks: [
        "Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.",
      ],
    },
    {
      heading: "Beschwerde bei einer Aufsichtsbehörde",
      blocks: [
        "Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.",
      ],
    },
    {
      heading: "Pflicht zur Bereitstellung und automatisierte Entscheidungen",
      blocks: [
        "Sie sind nicht verpflichtet, uns Daten bereitzustellen. Ohne die Zugriffsdaten kann die Website aber nicht ausgeliefert werden.",
        "Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.",
      ],
    },
  ],
  en: [
    {
      heading: "Controller",
      blocks: [`${controllerAddress}, Germany`, `Email: ${operator.email}`],
    },
    {
      heading: "In brief",
      blocks: [
        [
          "This website uses no analytics, no tracking and no advertising.",
          "The pages load no scripts, fonts or embedded content from other servers.",
          "We set a cookie only for your choice of language, if you switch the language yourself.",
          "In your browser we store only light or dark mode, and only once you choose it yourself.",
          `The website has no form. You send enquiries about trips by email or WhatsApp directly to ${company.name}; they do not pass through our server.`,
        ],
      ],
    },
    {
      heading: "Hosting and server logs",
      blocks: [
        "This website is run by Vercel Inc., based in the USA. Vercel provides the servers and delivers the pages through its network of data centres. Vercel processes the data on our behalf (Art. 28 GDPR).",
        "On every request, Vercel processes the access data that are technically necessary: your IP address, the date and time, the requested address, the status code of the response and the details your browser sends (user agent). Without these data the page cannot be delivered. Vercel keeps them in logs, which we use only to find faults and to fend off attacks.",
        `The logs are deleted after ${logRetentionDays} days.`,
        "The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is to provide the website securely and reliably.",
        "Vercel also processes data in the USA. Vercel is certified under the EU-US Data Privacy Framework, so the transfer relies on the European Commission's adequacy decision of 10 July 2023 (Art. 45 GDPR).",
      ],
    },
    {
      heading: "No analytics, no tracking, no third-party content",
      blocks: [
        "We use no analytics or statistics tools, no advertising or tracking services and no social media plugins. This website serves its fonts, icons and all scripts itself. When you open its pages, your browser loads nothing from other servers.",
        "Some pages link to other websites. Your browser opens the other website only when you follow such a link. The privacy policy of that provider applies there.",
      ],
    },
    {
      heading: "Cookie and storage in your browser",
      blocks: [
        `The language you see on your first visit follows your browser's language setting, which your browser sends with every request. We read it and do not store it. If you choose a language with the language switch, we keep your choice in the cookie "${localeCookie}" so that the website opens in that language on your next visit. The cookie holds only the language code (such as "de"), lasts one year and is sent to us with every request. If you do not use the language switch, you get no such cookie.`,
        `Until you choose, the website follows your device's light or dark mode. If you set the mode with the switch, we keep "light" or "dark" in your browser's local storage under "${themeStorageKey}" so that it is still there on your next visit. The entry stays in your browser and is not sent to us.`,
        "You can delete the cookie and the entry in your browser at any time, and switching again replaces them.",
        "Both are strictly necessary to provide the language and display you asked for (§ 25(2) no. 2 TDDDG). No consent is needed for this.",
      ],
    },
    {
      heading: "Enquiries by email and WhatsApp",
      blocks: [
        `The trips on this website are offered by ${company.legalName}, ${company.address}. For enquiries, the website links to their email address (${company.email}) and their WhatsApp number. When you click such a link, your device opens your email app or WhatsApp, possibly with a prefilled text that you can change before sending. Only when you send the message yourself does it go to ${company.name}. It does not pass through our server, and we do not store it.`,
        `${company.legalName} is responsible for your enquiry and any booking. The company is based in Tanzania, a country outside the EU for which the European Commission has not found an adequate level of data protection.`,
        "If you use WhatsApp, WhatsApp Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Ireland, also processes your message and your phone number under its own privacy policy.",
      ],
    },
    {
      heading: "Email to the operator",
      blocks: [
        `If you write to us at ${operator.email}, we use your message only to answer it. The email reaches us through Proton Mail (Proton AG, Route de la Galaise 32, 1228 Plan-les-Ouates, Switzerland), which processes it on our behalf (Art. 28 GDPR); Switzerland has an EU adequacy decision (Art. 45 GDPR).`,
        "The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is to answer your message. We delete it once it is dealt with, unless a statutory retention duty applies.",
      ],
    },
    {
      heading: "Recipients",
      blocks: [
        "These service providers process data on our behalf:",
        [
          "Vercel Inc., USA: hosting of the website",
          "Proton AG, Switzerland: mailbox for email to the operator",
        ],
        "We pass on no other data unless the law obliges us to.",
      ],
    },
    {
      heading: "Retention",
      blocks: [
        `Vercel deletes the server logs after ${logRetentionDays} days, and we delete email to us once it is dealt with. The language cookie expires one year after your last choice of language; the stored mode stays until you delete it in your browser.`,
      ],
    },
    {
      heading: "Your rights",
      blocks: [
        "You have these rights towards us:",
        [
          "access to the data we process about you (Art. 15 GDPR)",
          "rectification of inaccurate data (Art. 16 GDPR)",
          "erasure of your data (Art. 17 GDPR)",
          "restriction of processing (Art. 18 GDPR)",
          "receiving your data in a common, machine-readable format (Art. 20 GDPR)",
          "objection to the processing (Art. 21 GDPR)",
        ],
        `To use them, write to ${operator.email}.`,
      ],
    },
    {
      heading: "Right to object",
      blocks: [
        "Where we process data on the basis of Art. 6(1)(f) GDPR, you may object to this processing at any time on grounds relating to your particular situation. We then stop processing the data unless we can demonstrate compelling legitimate grounds that override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims.",
      ],
    },
    {
      heading: "Complaints to a supervisory authority",
      blocks: [
        "You can lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), in particular in the member state of your habitual residence, your place of work or the place of the alleged infringement.",
      ],
    },
    {
      heading: "Obligation to provide data and automated decisions",
      blocks: [
        "You are not obliged to provide us with any data. Without the access data, however, the website cannot be delivered.",
        "There is no automated decision-making, including profiling (Art. 22 GDPR).",
      ],
    },
  ],
};
