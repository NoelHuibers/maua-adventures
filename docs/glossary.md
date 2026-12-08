# Translation glossary

The terms, numbers and tone every translation of the site follows: the long texts in
`src/content/locales/<locale>/` and the UI strings in `messages/`. English is the source.
Read this before you translate, and add a column's words for your language when you start
one. The rules for UI strings are in `.claude/skills/localize-ui/SKILL.md`; this file adds
the travel vocabulary.

## Tone

Maua Adventures is a small, locally owned operator in Moshi. Write as a travel writer of your
language would for a guide book: warm, direct and practical. Say what happens, where and for
how long. No sales words ("breathtaking", "unforgettable", "once in a lifetime"), no
exclamation marks, no filler. Translate the meaning, not the word order; split or join
sentences where your language reads better. Keep every fact: prices, altitudes, distances,
times, days, numbers of people and animals.

| Locale | Address the reader as | Notes |
| --- | --- | --- |
| de | Sie | „…" quotes. Compound words with a hyphen after a name: Lemosho-Route, Ngorongoro-Krater |
| fr | vous | « … » quotes with a no-break space inside; no-break space before `:` `;` `?` `!` |
| es | usted | «…» quotes; neutral Spanish that reads well in Spain and Latin America |
| it | Lei, often impersonal | Courtesy pronouns in lower case (*la accompagniamo*, *il suo gruppo*), and impersonal phrasing (*si cammina*, *è possibile*) where it reads naturally. «…» quotes |
| pt | você, often impersonal | One text for Brazil and Portugal. Spelling follows Brazil (AO1990: *econômico*, *ônibus*), as do `messages/pt.json` and `og:locale` pt_BR. Use third-person *você* verb forms and leave the pronoun out where the verb is enough; avoid object pronouns for the reader (*levamos você*, *levamo-lo*) by rephrasing; no gerund for ongoing action (*caminha*, not *está caminhando*); where the countries use different words, take the one both understand (*cascata*, *equipe*) or rephrase. “…” quotes |
| nl | je | Informal, as Dutch and Flemish travel companies write; *u* sounds distant on a travel site. *Jij*/*jouw* only for stress. Legal pages use *je* too. “…” quotes |
| pl | impersonal or plural forms | |
| tr | siz | |
| ru | вы (lower case) | |
| uk | ви (lower case) | |
| ar | Modern Standard Arabic, polite plural | |
| hi | आप | |
| id | Anda | |
| vi | bạn; quý khách in booking and legal text | |
| th | polite, no gendered particles | |
| ja | です・ます | |
| ko | 합니다체 | |
| zh, zh-Hant | 您 | |

## Names that stay as they are

Write these exactly as in English, in Latin script, in every language. Phrase the sentence so
the name needs no inflection where your grammar would change it.

- **Brand**: Maua Adventures. The motto "One dream. One team." stays in English.
- **Towns and regions**: Moshi, Arusha, Karatu, Mto wa Mbu, Marangu (village), Nale Moru,
  Ngare Sero, Mweka (village), Shanti Town, Hai District, Dar es Salaam, Loliondo, Kogatende,
  Seronera, Lobo, Fumba, Paje, Jambiani, Kiwengwa, Nungwi, Matemwe, Kendwa, Pongwe, Stone Town,
  Muscat. Chagga villages: Mdawi, Uru, Mbokomu, Kidia.
- **Islands**: Zanzibar (not Sansibar, Zanzíbar), Unguja, Pemba, Mnemba Island, Prison Island.
- **Mountains**: Kilimanjaro (not Kilimandscharo, Kilimandjaro), Kibo, Mawenzi, Mount Meru,
  Little Meru, Socialist Peak, Rhino Point, Ol Doinyo Lengai, Olmoti, Lent Hills, Little Lent
  Hill, Shira Ridge, Buffalo Ridge, Pare Mountains.
- **Routes**: Lemosho, Machame, Marangu, Rongai, Shira, Umbwe, Mweka, Northern Circuit,
  Southern Circuit, Western Breach. "Route" itself is translated (see the table). Northern
  Circuit and Southern Circuit are names and stay in English.
- **Gates**: Londorossi Gate, Lemosho Gate, Machame Gate, Marangu Gate, Mweka Gate, Umbwe Gate,
  Shira Gate, Momella Gate. Keep "Gate" in English: it is what the signs say.
- **Camps and huts**: Big Tree Camp (Mti Mkubwa), Simba Camp, Shira 1 Camp, Shira 2 Camp,
  Moir Camp, Moir Hut, Buffalo Camp, Pofu Camp, Third Cave Camp, Second Cave Camp, School Hut
  (Outward Bound Hut), Barranco Camp, Karanga Camp, Barafu Camp, Millennium Camp, Arrow Glacier
  Camp, Crater Camp, Mandara Hut, Horombo Hut, Kibo Hut, Mawenzi Tarn Hut, Miriakamba Hut,
  Saddle Hut, Twiga Campsite, Lobo Campsite, Seronera Campsite, Simba A Campsite, Fanaka
  Campsite.
- **Landmarks on the mountain**: Uhuru Peak, Stella Point, Gilman's Point, Lava Tower, Shark's
  Tooth, Barranco Wall (Great Barranco Wall), Hans Meyer Cave, Last Water Point, Kikelewa Caves,
  Maundi Crater, Mawenzi Tarn, Ash Pit, Mgongo wa Tembo, Maio Falls, Engero Sero.
- **Parks and areas**: Serengeti, Serengeti National Park, Tarangire, Tarangire National Park,
  Lake Manyara, Lake Manyara National Park, Lake Natron, Arusha National Park, Kilimanjaro
  National Park, Ngorongoro, Ngorongoro Conservation Area, Kilimanjaro International Airport
  (JRO), Mara River, Olduvai Gorge, Hippo Pool, Shifting Sands, Jozani Forest, Menai Bay.
- **Organisations and businesses**: KINAPA, KIATO, Kilimanjaro Porters Assistance Project, Exim
  Bank, Safari Blue, SafariBookings, Deluxe Zanzibar, BKite, Moivaro Tented Camp, Fanaka Hotel,
  Zanzibar Palace, The Swahili House, Toyota Land Cruiser, Universities' Mission to Central
  Africa.
- **People**: every team member's name, Hans Meyer, Louis and Mary Leakey, Ernest Hemingway,
  Seyyid Said.
- **Swahili and local words**: pole pole, jambo, maua, nyama choma, ugali, chapati,
  kachumbari, mchicha, ndizi nyama, mahindi maharage, mbege, Beit el Amani. Keep them as
  plain text and translate the explanation in brackets next to them.

Places with a common name in your language that is only a description are translated, not
kept: the Shira Plateau, the Ngorongoro Crater, the Barranco Valley, the Rift Valley, the
Momella Lakes, the Northern Icefields, the Materuni Waterfalls, glacier names (Heim,
Kersten, Furtwängler keep their names). See the table.

Countries and peoples are translated: Tanzania, Kenya, the Maasai, the Chagga, Swahili.

## Terms with a fixed translation

Use these every time, so a climber who reads the FAQ and a route page meets the same word.
Later locales fill their column.

| English | de | fr | es | it | pt | nl | pl | tr | ru | uk | ar | hi | id | vi | th | ja | ko | zh | zh-Hant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tanzania / Tanzanian | Tansania / tansanisch | Tanzanie / tanzanien | Tanzania / tanzano | Tanzania / tanzaniano | Tanzânia / tanzaniano | Tanzania / Tanzaniaans | | | | | | | | | | | | | |
| Kenya | Kenia | Kenya | Kenia | Kenya | Quênia | Kenia | | | | | | | | | | | | | |
| the Maasai / Maasai (adj.) | die Massai / Massai- | les Massaï / massaï | los masáis / masái | i masai / masai | os massais / massai | de Maasai / Maasai- | | | | | | | | | | | | | |
| Swahili | Swahili | swahili | suajili | swahili | suaíli | Swahili | | | | | | | | | | | | | |
| climb (noun) | Besteigung | ascension | ascenso | scalata | escalada | beklimming | | | | | | | | | | | | | |
| trek, trekking | Trekking, Tour | trek | trekking | trekking | trekking | trektocht | | | | | | | | | | | | | |
| route (on Kilimanjaro) | Route (die Lemosho-Route) | voie (la voie Lemosho) | ruta (la ruta Lemosho) | via (la via Lemosho) | rota (a rota Lemosho) | route (de Lemosho-route) | | | | | | | | | | | | | |
| itinerary | Reiseverlauf | programme | itinerario | programma | roteiro | reisschema | | | | | | | | | | | | | |
| guide / mountain guide | Guide / Bergführer | guide / guide de montagne | guía / guía de montaña | guida / guida di montagna | guia / guia de montanha | gids / berggids | | | | | | | | | | | | | |
| assistant guide | Assistenz-Guide | guide adjoint | guía asistente | guida assistente | guia assistente | assistent-gids | | | | | | | | | | | | | |
| porter | Träger | porteur | porteador | portatore | carregador | drager | | | | | | | | | | | | | |
| cook | Koch | cuisinier | cocinero | cuoco | cozinheiro | kok | | | | | | | | | | | | | |
| mountain crew | Team am Berg | équipe de montagne | equipo de montaña | squadra di montagna | equipe de montanha | bergteam | | | | | | | | | | | | | |
| driver-guide | Fahrer-Guide | chauffeur-guide | conductor-guía | autista-guida | motorista-guia | chauffeur-gids | | | | | | | | | | | | | |
| park ranger (armed) | (bewaffneter) Parkranger | ranger (armé) | guardaparques (armado) | ranger (armato) | guarda-parque (armado) | (gewapende) parkranger | | | | | | | | | | | | | |
| summit | Gipfel | sommet | cumbre | vetta | cume | top | | | | | | | | | | | | | |
| summit night | Gipfelnacht | nuit du sommet | noche de cumbre | notte della vetta | noite do cume | topnacht | | | | | | | | | | | | | |
| summit day | Gipfeltag | jour du sommet | día de cumbre | giorno della vetta | dia do cume | topdag | | | | | | | | | | | | | |
| summit attempt | Gipfelversuch | tentative au sommet | intento de cumbre | tentativo di vetta | tentativa de cume | toppoging | | | | | | | | | | | | | |
| reach the summit | den Gipfel erreichen | atteindre le sommet | hacer cumbre | raggiungere la vetta | chegar ao cume | de top halen / bereiken | | | | | | | | | | | | | |
| summit success rate | Gipfelerfolgsquote | taux de réussite au sommet | tasa de éxito en la cumbre | percentuale di successo in vetta | taxa de sucesso no cume | slagingspercentage (top) | | | | | | | | | | | | | |
| summit certificate | Gipfelurkunde | certificat de sommet | certificado de cumbre | certificato di vetta | certificado de cume | topcertificaat | | | | | | | | | | | | | |
| acclimatisation / acclimatise | Akklimatisierung / sich akklimatisieren | acclimatation / s'acclimater | aclimatación / aclimatarse | acclimatamento / acclimatarsi | aclimatação / aclimatar-se | acclimatisatie / acclimatiseren | | | | | | | | | | | | | |
| acclimatisation walk | Akklimatisierungswanderung | marche d'acclimatation | caminata de aclimatación | camminata di acclimatamento | caminhada de aclimatação | acclimatisatiewandeling | | | | | | | | | | | | | |
| walk high, sleep low | hoch gehen, tief schlafen | monter haut, dormir bas | subir alto, dormir bajo | salire in alto, dormire in basso | subir alto, dormir baixo | hoog lopen, laag slapen | | | | | | | | | | | | | |
| altitude sickness | Höhenkrankheit | mal des montagnes | mal de altura | mal di montagna | mal de altitude | hoogteziekte | | | | | | | | | | | | | |
| crater rim | Kraterrand | bord du cratère | borde del cráter | bordo del cratere | borda da cratera | kraterrand | | | | | | | | | | | | | |
| crater floor | Kraterboden | fond du cratère | fondo del cráter | fondo del cratere | fundo da cratera | kraterbodem | | | | | | | | | | | | | |
| scree | Geröll | éboulis | pedrera | ghiaione | cascalho | puin, puinhelling | | | | | | | | | | | | | |
| the Saddle (Kibo–Mawenzi) | der Sattel | la Selle | el Saddle | la Sella | a Sela | het Zadel | | | | | | | | | | | | | |
| rainforest | Regenwald | forêt tropicale | bosque lluvioso | foresta pluviale | floresta tropical | regenwoud | | | | | | | | | | | | | |
| heath / moorland | Heide / Moorland | bruyère / lande | brezal / páramo | brughiera / landa | urzal / charneca | heide / hoogveen | | | | | | | | | | | | | |
| alpine (high) desert | alpine Wüste | désert alpin | desierto alpino | deserto alpino | deserto alpino | alpiene woestijn | | | | | | | | | | | | | |
| Shira Plateau | Shira-Plateau | plateau de Shira | meseta de Shira | altopiano di Shira | planalto de Shira | Shira-plateau | | | | | | | | | | | | | |
| Barranco Valley | Barranco-Tal | vallée du Barranco | valle del Barranco | valle del Barranco | vale do Barranco | Barranco-vallei | | | | | | | | | | | | | |
| Northern Icefields | nördliche Eisfelder | champs de glace du nord | campos de hielo del norte | campi di ghiaccio settentrionali | campos de gelo do norte | noordelijke ijsvelden | | | | | | | | | | | | | |
| Ngorongoro Crater | Ngorongoro-Krater | cratère du Ngorongoro | cráter del Ngorongoro | cratere di Ngorongoro | cratera de Ngorongoro | Ngorongoro-krater | | | | | | | | | | | | | |
| Rift Valley | Rift Valley (Großer Grabenbruch) | vallée du Rift | valle del Rift | Rift Valley | vale do Rift | Riftvallei | | | | | | | | | | | | | |
| Momella Lakes | Momella-Seen | lacs Momella | lagos Momella | laghi Momella | lagos Momella | Momella-meren | | | | | | | | | | | | | |
| Materuni Waterfalls | Materuni-Wasserfälle | cascades de Materuni | cascadas de Materuni | cascate di Materuni | cascatas de Materuni | Materuni-watervallen | | | | | | | | | | | | | |
| park fees | Parkgebühren | droits du parc | tasas del parque | tasse del parco | taxas do parque | parkgelden | | | | | | | | | | | | | |
| entrance fees | Eintrittsgebühren | droits d'entrée | tasas de entrada | tasse d'ingresso | taxas de entrada | entreegelden | | | | | | | | | | | | | |
| camping fees | Campinggebühren | frais de camping | tasas de acampada | tasse di campeggio | taxas de camping | kampeergelden | | | | | | | | | | | | | |
| rescue fees | Rettungsgebühren | frais de secours | tasas de rescate | tasse di soccorso | taxas de resgate | reddingskosten | | | | | | | | | | | | | |
| VAT | MwSt. | TVA | IVA | IVA | IVA | btw | | | | | | | | | | | | | |
| deposit | Anzahlung | acompte | depósito | acconto | sinal | aanbetaling | | | | | | | | | | | | | |
| tip / tipping | Trinkgeld | pourboire | propina | mancia | gorjeta | fooi | | | | | | | | | | | | | |
| safari | Safari | safari (m.) | safari (m.) | safari (m., invariable) | safári (m.) | safari (mv. safari’s) | | | | | | | | | | | | | |
| game drive | Pirschfahrt | safari en 4x4 (sortie de safari) | recorrido de safari | safari in fuoristrada (game drive) | safári de carro | wildrit (game drive) | | | | | | | | | | | | | |
| game viewing | Tierbeobachtung | observation des animaux | observación de fauna | avvistamento degli animali | observação de animais | wild spotten | | | | | | | | | | | | | |
| walking safari | Fußsafari | safari à pied | safari a pie | safari a piedi | safári a pé | wandelsafari | | | | | | | | | | | | | |
| the Big Five | die Big Five | les Big Five | los Big Five | i Big Five | os Big Five | de Big Five | | | | | | | | | | | | | |
| the great migration | die große Migration | la grande migration | la gran migración | la grande migrazione | a grande migração | de grote migratie | | | | | | | | | | | | | |
| wildebeest | Gnus | gnous | ñus | gnu (pl. gnu) | gnus | gnoes | | | | | | | | | | | | | |
| pop-up roof | Hubdach | toit relevable | techo elevable | tetto apribile | teto elevável | klapdak | | | | | | | | | | | | | |
| 4x4 (vehicle) | Geländewagen (4x4) | 4x4 | 4x4 | fuoristrada (4x4) | 4x4 | terreinwagen (4x4) | | | | | | | | | | | | | |
| lodge / tented camp | Lodge / Zeltcamp | lodge / camp de toile | lodge / campamento de tiendas | lodge / campo tendato | lodge / acampamento de tendas | lodge / tentenkamp | | | | | | | | | | | | | |
| campsite | Campingplatz | camping | camping | campeggio | área de camping | camping | | | | | | | | | | | | | |
| hut | Hütte | refuge | refugio | rifugio | abrigo | hut | | | | | | | | | | | | | |
| budget / mid-range / luxury | Budget / Mittelklasse / Luxus | économique / intermédiaire / luxe | económico / gama media / lujo | economico / di fascia media / di lusso | econômico / intermediário / luxo | budget / middenklasse / luxe | | | | | | | | | | | | | |
| duffel bag | Reisetasche | sac de voyage | bolsa de viaje | borsone | bolsa de viagem | plunjezak | | | | | | | | | | | | | |
| daypack | Tagesrucksack | sac à dos de journée | mochila de día | zaino da giornata | mochila de dia | dagrugzak | | | | | | | | | | | | | |
| head torch | Stirnlampe | lampe frontale | linterna frontal | lampada frontale | lanterna de cabeça | hoofdlamp | | | | | | | | | | | | | |
| trekking poles | Trekkingstöcke | bâtons de randonnée | bastones de trekking | bastoncini da trekking | bastões de caminhada | wandelstokken | | | | | | | | | | | | | |
| gaiters | Gamaschen | guêtres | polainas | ghette | polainas | beenkappen | | | | | | | | | | | | | |
| packing list | Packliste | liste de bagages | lista de equipaje | cosa mettere in valigia, lista dell'attrezzatura | lista do que levar | paklijst | | | | | | | | | | | | | |
| day trip | Tagesausflug | excursion d'une journée | excursión de un día | escursione giornaliera | passeio de um dia | dagtocht | | | | | | | | | | | | | |
| pick-up / drop-off | Abholung / Rückfahrt | prise en charge / dépose | recogida / regreso | prelievo / rientro | busca / retorno | ophalen / terugbrengen | | | | | | | | | | | | | |
| e-mail | E-Mail | e-mail | correo electrónico | e-mail | e-mail | e-mail | | | | | | | | | | | | | |

## Numbers, units and times

Numbers in the long texts are prose, so they follow the locale the way `Intl.NumberFormat`
writes them on the same page (the fact tables use `Intl`). Units stay metric with the
English imperial value in brackets where the English has one.

| | en | de | fr | es | it | pt | nl |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Thousands | 5,895 m | 5.895 m | 5 895 m (narrow no-break space U+202F) | 5895 m, but 14.763 km² (no separator below 10 000) | 5895 m, but 14.763 km² (as es) | 5.895 m | 5.895 m |
| Decimals | 19.2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km |
| Ranges | 4–5 hours | 4–5 Stunden | 4 à 5 heures | de 4 a 5 horas | 4–5 ore, da 4 a 5 ore | 4 a 5 horas, de 4 a 5 horas | 4 à 5 uur, 4–5 uur |
| Percent | 10% | 10 % | 10 % | 10 % | 10% | 10% | 10% |
| Prices | USD 1,905 | 1.905 USD | 1 905 USD | 1905 USD | 1905 USD | USD 1.905 | USD 1.905 |
| Clock | 08:00, 11 pm | 8:00 Uhr, 23 Uhr | 8 h, 23 h | las 8:00, las 23:00 | alle 8:00, alle 23:00 | às 8h, às 23h | om 8.00 uur, om 23.00 uur |
| Units | m, km, km², kg (lb), ft | same, space before the unit | same | same | same | same | same |

- Metres, kilometres, square kilometres and kilograms keep their symbols (m, km, km², kg).
  Write out "metres" only when English does.
- Prices are US dollars. Write the ISO code `USD` after the number in de, fr, es and it, and
  before it in pt and nl, where the currency comes first.
- A price, altitude or time that differs from the English is a bug, even if it looks more
  plausible. Questions about doubtful facts belong in `docs/content-questions.md`.
- The URLs, e-mail addresses and the list syntax (`- ` at the start of a line, a blank line
  between paragraphs, `[label](https://…)` links) stay as they are; translate only the link
  label.
