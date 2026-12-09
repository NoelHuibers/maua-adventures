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
| pl | impersonal, *Państwo* where the reader must be addressed | No *ty* or *wy* in prose. Impersonal phrasing (*można*, *warto*, *trzeba*, *idzie się*) by default; itineraries in the first person plural, as the group walks together (*odbieramy Państwa z hotelu*, *podchodzimy*, *nocujemy*); *Państwo* with third-person plural verbs where the reader must be named (*zobaczą Państwo*). Short buttons and UI hints keep the plain imperative (*Zarezerwuj*, *Wybierz*). Latin names are declined where the Latin form takes Polish endings (*z Arushy*, *na Zanzibarze*, *Pemby*); names that do not (Moshi, Kilimanjaro, Serengeti) stay unchanged. „…” quotes |
| tr | siz | Suffixes join a Latin name with an apostrophe ’ (*Moshi’den*, *Barafu Camp’e*, *Uhuru Peak’e*), following the pronunciation. Month names in lower case outside a date (*ocak–mart*). Route names take *rotası* (*Machame rotası*); Masai for the people (*Masailer*), but Maasai Mara stays. “…” quotes |
| ru | вы (lower case) | Place names in Cyrillic, declined like any Russian noun (*из Аруши*, *на Занзибаре*, *к Стелла-Пойнту*); see [Russian and Ukrainian](#russian-and-ukrainian-names-in-cyrillic). Floors follow Russian use (ground floor = первый этаж). «…» quotes |
| uk | ви (lower case) | Ukrainian, not Russian, wording and spelling (*сходження*, *мапа*, *трекінг*, apostrophe ’ in *п’ять*, *в’їзд*). Place names in Cyrillic with Ukrainian letters and endings (*з Аруші*, *на Занзібарі*, *до Стелла-Пойнта*); see [Russian and Ukrainian](#russian-and-ukrainian-names-in-cyrillic). Countries and peoples in the Ukrainian forms (*Танзанія*, *Кенія*, *масаї*). Floors as in ru. «…» quotes |
| ar | Modern Standard Arabic, polite plural (*أنتم*: *تصلون*, *يمكنكم*) | Neutral MSA, no dialect. Every name in the list below stays in Latin script inside the Arabic sentence; a generic Arabic noun in front carries the grammar (*مسار Lemosho*, *فوهة Ngorongoro*), and *و* joins straight onto a Latin name (*وMount Meru*). Short buttons use the plural imperative (*احجزوا*) or a verbal noun (*الحجز*). Leopard is *نمر*, cheetah *فهد*. «…» quotes. Text is right to left; write no direction marks by hand |
| hi | आप | Plain modern Hindi as a travel magazine writes it, with the English loanwords Hindi speakers use (रूट, पोर्टर, गाइड, टेंट, ट्रेक, कैंप) rather than formal Sanskrit coinages. Nukta for borrowed sounds (ज़्यादा, सफ़ारी, फ़ीट, तारीख़). Every name in the list below stays in Latin script and the postposition follows as a separate word (*Moshi से*, *Lemosho रूट पर*); countries and peoples in Devanagari (*तंज़ानिया*, *केन्या*, *मासाई*). Sentences end with ।. Floors as in British English (*भूतल*, *पहली मंज़िल*). “…” quotes |
| id | Anda | *Anda* with a capital A. Plain, friendly travel Indonesian, no slang. *jalur* in lower case before a name (*jalur Lemosho*), capital only at the start of a sentence. Generic place words that belong to a name are capitalised (*Kawah Ngorongoro*, *Danau Momella*, *Air Terjun Materuni*). “…” quotes |
| vi | bạn; quý khách in booking and legal text | *bạn* in prose and UI. *quý khách* only in the booking form (`booking_*`) and on the terms and privacy pages, where a formal tone is expected. A route is *cung đường*, before a name just *cung* (*cung Lemosho*, `climb_route_name` *Cung {name}*). Generic Vietnamese nouns before a Latin name, in lower case (*miệng núi lửa Ngorongoro*, *thung lũng Rift*, *các hồ Momella*). Months as numbers (*tháng 6*, *tháng 1–3*). Floors as in the south (*tầng trệt*, *tầng một*). “…” quotes |
| th | polite, no gendered particles | *คุณ* where the reader must be named, otherwise left out; no ครับ/ค่ะ. A space separates phrases and sentences, as Thai uses no full stop; a space before and after a Latin name (*ปีน Kilimanjaro และซาฟารี*) and before and after ๆ (*ค่อย ๆ*). A Thai noun in front of a Latin name (*เส้นทาง Lemosho*, *ปล่องภูเขาไฟ Ngorongoro*, *ทะเลสาบ Momella*). *เดินป่า* for trek, as in the menu. Floors follow Thai use (ground floor = *ชั้นล่าง*, first floor = *ชั้น 2*). “…” quotes |
| ja | です・ます, no pronoun | Plain polite です・ます with light honorifics only where they are normal travel Japanese (*お迎えします*, *ご希望*); no *いたします* or *させていただきます* chains. Leave the reader out of the sentence (no *あなた*); *お客様* only where someone must be named. Itineraries describe what happens (*ホテルへお迎えに行き、…へ向かいます*). Full-width punctuation 、。「」（）：, no space between Japanese and a Latin name (*Moshi発*, *Lemoshoルート*, *Shira高原*). Generic parts of names are Japanese (*Ngorongoroクレーター*, *Barranco渓谷*, *Tarangire川*); camps, huts, gates and peaks keep the English name. Peoples with *族* (*マサイ族*, *チャガ族*). Animals and birds in katakana as in Japanese field guides. Day titles "X to Y" as *X → Y*, as in the `day_route` message. 「…」 quotes |
| ko | 합니다체; requests with *-세요* / *-해 주세요* | Statements in 합니다체 (*출발합니다*, *묵습니다*), as `messages/ko.json` already was. Requests and advice to the reader use *-세요* or *-해 주세요*, not the stiff *-십시오*. FAQ questions in 합니다체 (*필요합니까?*). No *당신*; leave the reader out, or *여러분* / *고객님* where someone must be named. Normal word spacing; particles join a Latin name directly and follow its pronunciation (*Kilimanjaro를*, *Moshi에서*, *Kibo Hut으로*, *Northern Circuit을*, *Lake Natron과*). Generic parts of names are Korean (*Ngorongoro 분화구*, *Barranco 계곡*, *Tarangire강*); camps, huts, gates and peaks keep the English name. Day titles "X to Y" as *X → Y*. Western punctuation, “…” quotes |
| zh | 您 throughout | Simplified Chinese with mainland vocabulary (*网站*, *视频*, *信息*). 您 on every page, booking and legal text included; 你 would be friendlier, but mixing the two on one site reads oddly and the UI strings already use 您. Leave the pronoun out where the sentence works without it. Full-width punctuation （），、。：；？ and “…” quotes. No space between Chinese and a Latin name or a digit (*从Moshi出发*, *第2天*, *Lemosho路线*); a space only between two Latin words. Generic Chinese nouns after a Latin name (*Ngorongoro火山口*, *Shira高原*, *Momella湖群*). Trek is *徒步*, safari *游猎*, porter *背夫*, hut *小屋*, altitude sickness *高原反应*. Floors as in mainland use (ground floor = *一楼*, first floor = *二楼*) |
| zh-Hant | 您 throughout | Traditional Chinese written for Taiwan, not converted from zh: *網站*, *行程*, *登山*, *健行*, *嚮導*, *挑夫*, *山屋*, *高山症*, *牛羚* (wildebeest), *紅鶴* (flamingo), *花豹* (leopard), *飯店* (hotel), *旅遊保險*, *資訊*. Safari is *野生動物之旅* as in the menu; a game drive is *乘車觀賞野生動物*. Peoples take 族 (*馬賽族*, *查加族*). Full-width punctuation （），、。：；？ and 「…」 quotes. No space between Chinese and a Latin name or a digit, as in zh. Floors as in Taiwan (ground floor = *一樓*, first floor = *二樓*) |

## Names that stay as they are

Write these exactly as in English, in Latin script, in every language except Russian and
Ukrainian, which write them in Cyrillic (see
[Russian and Ukrainian](#russian-and-ukrainian-names-in-cyrillic)). Phrase the sentence so the
name needs no inflection where your grammar would change it.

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

## Russian and Ukrainian: names in Cyrillic

Russian and Ukrainian readers expect place names in their own script, and a Latin name cannot
take a case ending. So ru and uk write the names above in Cyrillic and decline them like any
other noun. Every other language keeps the Latin rule.

**How to spell a name.** Use the established spelling where the language has one
(Килиманджаро, Занзибар, Серенгети, Нгоронгоро, Дар-эс-Салам / Дар-ес-Салам, Ханс Мейер /
Ганс Маєр). Otherwise transcribe by sound, the same way every time: Swahili *h* is х in both
languages (Хоромбо), English *h* in a person's name is х in Russian and г in Ukrainian
(Хемингуэй / Гемінгвей), and the parts of a foreign compound are joined with hyphens
(Стоун-Таун, Лава-Тауэр / Лава-Тауер, Стелла-Пойнт). Ukrainian uses its own letters (і, ї, є,
the apostrophe ’) and never copies the Russian spelling.

**How to decline it.** Names now take case endings (*из Аруши*, *на Занзибаре*, *у
Лава-Тауэра*; *з Аруші*, *на Занзібарі*, *біля Лава-Тауера*). Names ending in -и, -у, -о, -е
do not decline (*в Моши*, *из Серенгети*, *маршрут Лемошо*). -Пойнт and -Тауэр/-Тауер decline
as masculine nouns (*к Стелла-Пойнту*, *до Стелла-Пойнта*). A name after a generic noun stays
in the nominative (*к воротам Мвека*, *в лагере Каранга*). Drop a generic noun that was only
there to carry the case (*в Моши*, not *в городе Моши*), and keep one where Russian or
Ukrainian would use it anyway (*гора Меру*, *озеро Натрон*, *ворота Лондоросси*, *лагерь
Барафу*).

**What stays in Latin script:**

- The brand Maua Adventures and the motto "One dream. One team.".
- Company, organisation and product names: KINAPA, KIATO, Kilimanjaro Porters Assistance
  Project, Exim Bank, Safari Blue, SafariBookings, Moivaro Tented Camp, Fanaka Hotel, Zanzibar
  Palace, The Swahili House, Toyota Land Cruiser, Universities' Mission to Central Africa, and
  beer brands (Serengeti, Safari, Kilimanjaro, Tusker).
- E-mail addresses, URLs, slugs and codes (JRO, USD, TZS).
- The Swahili kanga sayings on the kanga home page, which are quotations marked `lang="sw"`
  and have the translation next to them.

**What is written in Cyrillic:**

- Towns, regions, islands and mountains: Моши / Моші, Аруша, Занзибар / Занзібар, гора Меру.
- Routes: "Route" is маршрут before the name (*маршрут Лемошо*). Northern Circuit and Southern
  Circuit are translated: Северный круговой маршрут / Північний круговий маршрут, Южный
  круговой маршрут / Південний круговий маршрут. Western Breach is Западный пролом / Західний
  пролом.
- Gates, camps and huts: a Russian or Ukrainian noun in front (ворота, лагерь / табір, хижина
  / хатина, кемпинг / кемпінг) and the name transcribed (*лагерь Барафу*, *хижина Кибо*). A
  name that is a plain description is translated (*лагерь Третья пещера*, *последний источник
  воды*).
- Landmarks, parks and areas: пик Ухуру, национальный парк Тарангире, природоохранная зона
  Нгоронгоро.
- Peoples, well-known people and team members: масаи / масаї, чагга, Эрнест Хемингуэй /
  Ернест Гемінгвей, Джексон Чарльз. Team names are transcribed as they are
  pronounced.
- Swahili words: in Cyrillic, with the explanation in brackets as before (*поле-поле
  («медленно» на суахили)*, *поле-поле («повільно» мовою суахілі)*).

The office address is in Cyrillic in the footer and on the contact page (`company_address`).
The legal pages and the structured data keep the postal address in Latin, as the post office
needs it. Social images (Open Graph cards) are one English set for every language.

The names the site builds in code (routes, camps and stops on the mountain, the altitude
profile, day titles) come from `src/content/kilimanjaro/place-names.ts`. Keep it in step with
this table. The booking message adds the English route name in brackets (*Маршрут Лемошо
(Lemosho), 8 дней*) so the staff in Moshi know the trip.

| English | ru | uk |
| --- | --- | --- |
| Moshi | Моши | Моші |
| Arusha | Аруша | Аруша |
| Karatu | Карату | Карату |
| Mto wa Mbu | Мто-ва-Мбу | Мто-ва-Мбу |
| Nale Moru | Нале-Мору | Нале-Мору |
| Ngare Sero | Нгаре-Серо | Нгаре-Серо |
| Shanti Town | Шанти-Таун | Шанті-Таун |
| Hai District | округ Хаи | округ Хаї |
| Dar es Salaam | Дар-эс-Салам | Дар-ес-Салам |
| Loliondo | Лолиондо | Лоліондо |
| Kogatende | Когатенде | Когатенде |
| Seronera | Серонера | Серонера |
| Lobo | Лобо | Лобо |
| Fumba | Фумба | Фумба |
| Paje | Паже | Паже |
| Jambiani | Джамбиани | Джамбіані |
| Kiwengwa | Кивенгва | Ківенгва |
| Nungwi | Нунгви | Нунгві |
| Matemwe | Матемве | Матемве |
| Kendwa | Кендва | Кендва |
| Pongwe | Понгве | Понгве |
| Stone Town | Стоун-Таун | Стоун-Таун |
| Muscat | Маскат | Маскат |
| Mdawi | Мдави | Мдаві |
| Uru | Уру | Уру |
| Mbokomu | Мбокому | Мбокому |
| Kidia | Кидиа | Кідіа |
| Zanzibar | Занзибар | Занзібар |
| Unguja | Унгуджа | Унгуджа |
| Pemba | Пемба | Пемба |
| Mnemba Island | остров Мнемба | острів Мнемба |
| Prison Island | остров Призон | острів Призон |
| Kilimanjaro | Килиманджаро | Кіліманджаро |
| Kibo | Кибо | Кібо |
| Mawenzi | Мавензи | Мавензі |
| Mount Meru | гора Меру | гора Меру |
| Little Meru | Малая Меру | Мала Меру |
| Socialist Peak | пик Социалист | пік Соціаліст |
| Rhino Point | Райно-Пойнт | Райно-Пойнт |
| Ol Doinyo Lengai | Ол-Доиньо-Ленгаи | Ол-Доіньо-Ленгаї |
| Olmoti | Олмоти | Олмоті |
| Empakaai | Эмпакаи | Емпакаї |
| Lent Hills | холмы Лент | пагорби Лент |
| Little Lent Hill | холм Литл-Лент | пагорб Літл-Лент |
| Shira Ridge | хребет Шира | хребет Шира |
| Buffalo Ridge | хребет Баффало | хребет Баффало |
| Pare Mountains | горы Паре | гори Паре |
| Lemosho | Лемошо | Лемошо |
| Machame | Мачаме | Мачаме |
| Marangu | Марангу | Марангу |
| Rongai | Ронгаи | Ронгаї |
| Shira | Шира | Шира |
| Umbwe | Умбве | Умбве |
| Mweka | Мвека | Мвека |
| Northern Circuit | Северный круговой маршрут | Північний круговий маршрут |
| Southern Circuit | Южный круговой маршрут | Південний круговий маршрут |
| Western Breach | Западный пролом | Західний пролом |
| Whiskey Route | маршрут «Виски» | маршрут «Віскі» |
| Londorossi Gate | ворота Лондоросси | ворота Лондороссі |
| Lemosho Gate | ворота Лемошо | ворота Лемошо |
| Machame Gate | ворота Мачаме | ворота Мачаме |
| Marangu Gate | ворота Марангу | ворота Марангу |
| Mweka Gate | ворота Мвека | ворота Мвека |
| Umbwe Gate | ворота Умбве | ворота Умбве |
| Shira Gate | ворота Шира | ворота Шира |
| Momella Gate | ворота Момелла | ворота Момелла |
| Nalemoru Gate | ворота Налемору | ворота Налемору |
| Lemosho Glades | поляна Лемошо | галявина Лемошо |
| Big Tree Camp | лагерь Биг-Три | табір Біг-Трі |
| Mti Mkubwa | Мти-Мкубва | Мті-Мкубва |
| Simba Camp | лагерь Симба | табір Сімба |
| Shira 1 Camp | лагерь Шира 1 | табір Шира 1 |
| Shira 2 Camp | лагерь Шира 2 | табір Шира 2 |
| Moir Camp | лагерь Моир | табір Моїр |
| Moir Hut | хижина Моир | хатина Моїр |
| Buffalo Camp | лагерь Баффало | табір Баффало |
| Pofu Camp | лагерь Пофу | табір Пофу |
| Third Cave Camp | лагерь Третья пещера | табір Третя печера |
| Second Cave Camp | лагерь Вторая пещера | табір Друга печера |
| School Hut | хижина Скул | хатина Скул |
| Outward Bound Hut | хижина Аутворд-Баунд | хатина Аутворд-Баунд |
| Barranco Camp | лагерь Барранко | табір Барранко |
| Karanga Camp | лагерь Каранга | табір Каранга |
| Barafu Camp | лагерь Барафу | табір Барафу |
| Millennium Camp | лагерь Миллениум | табір Міленіум |
| Arrow Glacier Camp | лагерь Эрроу-Глейшер | табір Ерроу-Глейшер |
| Crater Camp | лагерь Кратер | табір Кратер |
| Mandara Hut | хижина Мандара | хатина Мандара |
| Horombo Hut | хижина Хоромбо | хатина Хоромбо |
| Kibo Hut | хижина Кибо | хатина Кібо |
| Mawenzi Tarn Hut | хижина Мавензи-Тарн | хатина Мавензі-Тарн |
| Miriakamba Hut | хижина Мириакамба | хатина Міріакамба |
| Saddle Hut | хижина Саддл | хатина Саддл |
| Twiga Campsite | кемпинг Твига | кемпінг Твіга |
| Lobo Campsite | кемпинг Лобо | кемпінг Лобо |
| Seronera Campsite | кемпинг Серонера | кемпінг Серонера |
| Simba A Campsite | кемпинг Симба А | кемпінг Сімба А |
| Fanaka Campsite | кемпинг Фанака | кемпінг Фанака |
| Uhuru Peak | пик Ухуру | пік Ухуру |
| Stella Point | Стелла-Пойнт | Стелла-Пойнт |
| Gilman’s Point | Гилманс-Пойнт | Гілманс-Пойнт |
| Lava Tower | Лава-Тауэр | Лава-Тауер |
| Shark’s Tooth | Акулий Зуб | Акулячий Зуб |
| Great Barranco Wall | Большая стена Барранко | Велика стіна Барранко |
| Barranco Wall | стена Барранко | стіна Барранко |
| Hans Meyer Cave | пещера Ханса Мейера | печера Ганса Маєра |
| Last Water Point | последний источник воды | останнє джерело води |
| Kikelewa Caves | пещеры Кикелева | печери Кікелева |
| Maundi Crater | кратер Маунди | кратер Маунді |
| Mawenzi Tarn | озеро Мавензи-Тарн | озеро Мавензі-Тарн |
| Ash Pit | Пепельная яма | Попелова яма |
| Mgongo wa Tembo | Мгонго-ва-Тембо | Мгонго-ва-Тембо |
| Maio Falls | водопад Майо | водоспад Майо |
| Engero Sero | Энгеро-Серо | Енгеро-Серо |
| Serengeti National Park | национальный парк Серенгети | національний парк Серенгеті |
| Serengeti | Серенгети | Серенгеті |
| Tarangire National Park | национальный парк Тарангире | національний парк Тарангіре |
| Tarangire | Тарангире | Тарангіре |
| Lake Manyara National Park | национальный парк Озеро Маньяра | національний парк Озеро Маньяра |
| Lake Manyara | озеро Маньяра | озеро Маньяра |
| Lake Natron | озеро Натрон | озеро Натрон |
| Arusha National Park | национальный парк Аруша | національний парк Аруша |
| Kilimanjaro National Park | национальный парк Килиманджаро | національний парк Кіліманджаро |
| Ngorongoro Conservation Area | природоохранная зона Нгоронгоро | природоохоронна територія Нгоронгоро |
| Ngorongoro Highlands | нагорье Нгоронгоро | нагір’я Нгоронгоро |
| Crater Highlands | Нагорье кратеров | Нагір’я кратерів |
| Ngorongoro | Нгоронгоро | Нгоронгоро |
| Kilimanjaro International Airport | международный аэропорт Килиманджаро | міжнародний аеропорт Кіліманджаро |
| Mara River | река Мара | річка Мара |
| Maasai Mara | Масаи-Мара | Масаї-Мара |
| Olduvai Gorge | ущелье Олдувай | ущелина Олдувай |
| Hippo Pool | пруд Хиппо-Пул | ставок Гіппо-Пул |
| Shifting Sands | Движущиеся пески | Рухомі піски |
| Jozani Forest | лес Джозани | ліс Джозані |
| Menai Bay | залив Менай | затока Менай |
| Amboseli | Амбосели | Амбоселі |
| Chemka Hot Springs | горячие источники Чемка | гарячі джерела Чемка |
| Materuni | Матеруни | Матеруні |
| Palace Museum | Дворцовый музей | Палацовий музей |
| National Museum | Национальный музей | Національний музей |
| Beit el Amani | Бейт-эль-Амани | Бейт-ель-Амані |
| Ernest Hemingway | Эрнест Хемингуэй | Ернест Гемінгвей |
| Jackson Charles | Джексон Чарльз | Джексон Чарльз |
| Lilian Kilenga | Лилиан Киленга | Ліліан Кіленга |
| Justine Valentino | Джастин Валентино | Джастін Валентино |
| Fadhir Hamza | Фадхир Хамза | Фадхір Хамза |
| Chrispin Augustino | Криспин Аугустино | Кріспін Аугустіно |
| Emmanuel Magoma | Эммануэль Магома | Еммануель Магома |
| Omary Mduli | Омари Мдули | Омарі Мдулі |
| pole pole | поле-поле | поле-поле |
| nyama choma | ньяма-чома | ньяма-чома |
| ugali | угали | угалі |
| chapati | чапати | чапаті |
| kachumbari | качумбари | качумбарі |
| mchicha | мчича | мчича |
| ndizi nyama | ндизи-ньяма | ндізі-ньяма |
| mahindi maharage | махинди-махараге | махінді-махараге |
| mbege | мбеге | мбеге |
| Hans Meyer | Ханс Мейер | Ганс Маєр |
| Louis and Mary Leakey | Луис и Мэри Лики | Луїс і Мері Лікі |
| Seyyid Said | султан Саид ибн Султан | султан Саїд ібн Султан |
| Furtwängler (glacier) | ледник Фуртвенглер | льодовик Фуртвенглер |
| Kersten (glacier) | ледник Керстен | льодовик Керстен |
| Heim (glacier) | ледник Хайм | льодовик Гайм |
| the Chagga | чагга | чагга |

## Terms with a fixed translation

Use these every time, so a climber who reads the FAQ and a route page meets the same word.
Later locales fill their column.

| English | de | fr | es | it | pt | nl | pl | tr | ru | uk | ar | hi | id | vi | th | ja | ko | zh | zh-Hant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tanzania / Tanzanian | Tansania / tansanisch | Tanzanie / tanzanien | Tanzania / tanzano | Tanzania / tanzaniano | Tanzânia / tanzaniano | Tanzania / Tanzaniaans | Tanzania / tanzański | Tanzanya / Tanzanyalı | Танзания / танзанийский | Танзанія / танзанійський | تنزانيا / تنزاني | तंज़ानिया / तंज़ानियाई | Tanzania / (orang) Tanzania | Tanzania / (người) Tanzania | แทนซาเนีย / ชาวแทนซาเนีย | タンザニア / タンザニアの | 탄자니아 / 탄자니아의 | 坦桑尼亚 / 坦桑尼亚的 | 坦尚尼亞 / 坦尚尼亞的 |
| Kenya | Kenia | Kenya | Kenia | Kenya | Quênia | Kenia | Kenia | Kenya | Кения | Кенія | كينيا | केन्या | Kenya | Kenya | เคนยา | ケニア | 케냐 | 肯尼亚 | 肯亞 |
| the Maasai / Maasai (adj.) | die Massai / Massai- | les Massaï / massaï | los masáis / masái | i masai / masai | os massais / massai | de Maasai / Maasai- | Masajowie / masajski | Masailer / Masai | масаи / масайский | масаї / масайський | الماساي / ماساي | मासाई / मासाई | suku Maasai / Maasai | người Maasai / Maasai | ชาวมาไซ / มาไซ | マサイ族 / マサイの | 마사이족 / 마사이 | 马赛人 / 马赛 | 馬賽族 / 馬賽 |
| Swahili | Swahili | swahili | suajili | swahili | suaíli | Swahili | suahili | Svahili, Svahilice (language) | суахили | суахілі | السواحيلية | स्वाहिली | Swahili, bahasa Swahili | tiếng Swahili, Swahili | สวาฮีลี, ภาษาสวาฮีลี | スワヒリ語 | 스와힐리어 | 斯瓦希里语 | 史瓦希里語 |
| climb (noun) | Besteigung | ascension | ascenso | scalata | escalada | beklimming | wejście | tırmanış | восхождение | сходження | تسلّق | चढ़ाई | pendakian | chuyến leo | การปีน, ทริปปีนเขา | 登山 | 등반 | 登山 | 登山 |
| trek, trekking | Trekking, Tour | trek | trekking | trekking | trekking | trektocht | trekking | yürüyüş, trekking | треккинг | трекінг | رحلة مشي | ट्रेक, ट्रेकिंग | trekking | trekking | เดินป่า | トレッキング | 트레킹 | 徒步 | 健行 |
| route (on Kilimanjaro) | Route (die Lemosho-Route) | voie (la voie Lemosho) | ruta (la ruta Lemosho) | via (la via Lemosho) | rota (a rota Lemosho) | route (de Lemosho-route) | szlak (szlak Lemosho) | rota (Lemosho rotası) | маршрут (маршрут Лемошо) | маршрут (маршрут Лемошо) | مسار (مسار Lemosho) | रूट (Lemosho रूट) | jalur (jalur Lemosho) | cung đường (cung Lemosho) | เส้นทาง (เส้นทาง Lemosho) | ルート（Lemoshoルート） | 루트(Lemosho 루트) | 路线（Lemosho路线） | 路線（Lemosho路線） |
| itinerary | Reiseverlauf | programme | itinerario | programma | roteiro | reisschema | plan, program | program | программа | програма | برنامج الرحلة | कार्यक्रम | rencana perjalanan | lịch trình | แผนการเดินทาง, กำหนดการ | 日程 | 일정 | 行程 | 行程 |
| guide / mountain guide | Guide / Bergführer | guide / guide de montagne | guía / guía de montaña | guida / guida di montagna | guia / guia de montanha | gids / berggids | przewodnik / przewodnik górski | rehber / dağ rehberi | гид / горный гид | гід / гірський гід | مرشد / مرشد جبلي | गाइड / पहाड़ी गाइड | pemandu / pemandu gunung | hướng dẫn viên / hướng dẫn viên leo núi | ไกด์ / ไกด์ภูเขา | ガイド / 山岳ガイド | 가이드 / 산악 가이드 | 向导 / 高山向导 | 嚮導 / 高山嚮導 |
| assistant guide | Assistenz-Guide | guide adjoint | guía asistente | guida assistente | guia assistente | assistent-gids | asystent przewodnika | yardımcı rehber | помощник гида | помічник гіда | مرشد مساعد | सहायक गाइड | asisten pemandu | hướng dẫn viên phụ | ผู้ช่วยไกด์ | アシスタントガイド | 보조 가이드 | 助理向导 | 助理嚮導 |
| porter | Träger | porteur | porteador | portatore | carregador | drager | tragarz | taşıyıcı | носильщик | носій | حمّال | पोर्टर | porter | người khuân vác | ลูกหาบ | ポーター | 포터 | 背夫 | 挑夫 |
| cook | Koch | cuisinier | cocinero | cuoco | cozinheiro | kok | kucharz | aşçı | повар | кухар | طاهٍ (الطاهي) | रसोइया | juru masak | đầu bếp | พ่อครัว | コック | 요리사 | 厨师 | 廚師 |
| mountain crew | Team am Berg | équipe de montagne | equipo de montaña | squadra di montagna | equipe de montanha | bergteam | ekipa górska | dağ ekibi | горная команда | гірська команда | فريق الجبل | पहाड़ी दल | kru gunung | đội ngũ trên núi | ทีมงานบนภูเขา | 山のスタッフ | 산악 팀 | 高山团队 | 高山團隊 |
| driver-guide | Fahrer-Guide | chauffeur-guide | conductor-guía | autista-guida | motorista-guia | chauffeur-gids | kierowca-przewodnik | şoför-rehber | водитель-гид | водій-гід | سائق مرشد | ड्राइवर-गाइड | sopir-pemandu | tài xế kiêm hướng dẫn viên | คนขับรถนำเที่ยว | ドライバーガイド | 드라이버 가이드 | 司机兼向导 | 司機兼嚮導 |
| park ranger (armed) | (bewaffneter) Parkranger | ranger (armé) | guardaparques (armado) | ranger (armato) | guarda-parque (armado) | (gewapende) parkranger | (uzbrojony) strażnik parku | (silahlı) park korucusu | (вооружённый) рейнджер парка | (озброєний) рейнджер парку | حارس محمية (مسلّح) | (हथियारबंद) पार्क रेंजर | jagawana (bersenjata) | kiểm lâm (có vũ trang) | เจ้าหน้าที่อุทยาน (ติดอาวุธ) | （武装した）レンジャー | (무장한) 공원 레인저 | 公园巡护员（持枪） | 公園巡守員（持槍） |
| summit | Gipfel | sommet | cumbre | vetta | cume | top | szczyt | zirve | вершина | вершина | القمة | शिखर | puncak | đỉnh | ยอด, ยอดเขา | 山頂 | 정상 | 山顶 | 山頂 |
| summit night | Gipfelnacht | nuit du sommet | noche de cumbre | notte della vetta | noite do cume | topnacht | noc ataku szczytowego | zirve gecesi | ночь штурма | ніч штурму | ليلة القمة | शिखर की रात | malam puncak | đêm lên đỉnh | คืนพิชิตยอด | 山頂アタックの夜 | 정상 등정의 밤 | 冲顶之夜 | 攻頂之夜 |
| summit day | Gipfeltag | jour du sommet | día de cumbre | giorno della vetta | dia do cume | topdag | dzień ataku szczytowego | zirve günü | день штурма вершины | день штурму вершини | يوم القمة | शिखर का दिन | hari pendakian puncak | ngày lên đỉnh | วันพิชิตยอด | 山頂アタックの日 | 정상 등정일 | 冲顶日 | 攻頂日 |
| summit attempt | Gipfelversuch | tentative au sommet | intento de cumbre | tentativo di vetta | tentativa de cume | toppoging | próba zdobycia szczytu, atak szczytowy | zirve denemesi, zirve tırmanışı | попытка восхождения, штурм вершины | спроба сходження, штурм вершини | محاولة بلوغ القمة | शिखर की कोशिश | upaya mencapai puncak, pendakian puncak | lần lên đỉnh | การพิชิตยอด | 山頂アタック | 정상 등정 | 冲顶 | 攻頂 |
| reach the summit | den Gipfel erreichen | atteindre le sommet | hacer cumbre | raggiungere la vetta | chegar ao cume | de top halen / bereiken | zdobyć szczyt, dotrzeć na szczyt | zirveye ulaşmak | подняться на вершину | піднятися на вершину | بلوغ القمة | शिखर पर पहुँचना | mencapai puncak | lên đến đỉnh | ถึงยอด | 登頂する、山頂に着く | 정상에 오르다 | 登顶 | 登頂 |
| summit success rate | Gipfelerfolgsquote | taux de réussite au sommet | tasa de éxito en la cumbre | percentuale di successo in vetta | taxa de sucesso no cume | slagingspercentage (top) | skuteczność wejść na szczyt | zirve başarı oranı | процент восхождений | відсоток сходжень | نسبة بلوغ القمة | शिखर तक पहुँचने की सफलता दर | tingkat keberhasilan mencapai puncak | tỷ lệ lên đỉnh | อัตราการพิชิตยอด | 登頂率 | 정상 등정률 | 登顶成功率 | 攻頂成功率 |
| summit certificate | Gipfelurkunde | certificat de sommet | certificado de cumbre | certificato di vetta | certificado de cume | topcertificaat | certyfikat zdobycia szczytu | zirve sertifikası | сертификат о восхождении | сертифікат про сходження | شهادة بلوغ القمة | शिखर प्रमाणपत्र | sertifikat puncak | giấy chứng nhận lên đỉnh | ใบรับรองการพิชิตยอด | 登頂証明書 | 정상 등정 증명서 | 登顶证书 | 登頂證書 |
| acclimatisation / acclimatise | Akklimatisierung / sich akklimatisieren | acclimatation / s'acclimater | aclimatación / aclimatarse | acclimatamento / acclimatarsi | aclimatação / aclimatar-se | acclimatisatie / acclimatiseren | aklimatyzacja / aklimatyzować się | aklimatizasyon, uyum / uyum sağlamak | акклиматизация / акклиматизироваться | акліматизація / акліматизуватися | التأقلم / يتأقلم | अनुकूलन / ऊँचाई के अनुकूल होना | aklimatisasi / beraklimatisasi | thích nghi độ cao / thích nghi | การปรับตัวกับความสูง / ปรับตัว | 高度順応 / 高度に順応する | 고소 적응 / 고소에 적응하다 | 适应海拔 / 适应 | 高度適應 / 適應高度 |
| acclimatisation walk | Akklimatisierungswanderung | marche d'acclimatation | caminata de aclimatación | camminata di acclimatamento | caminhada de aclimatação | acclimatisatiewandeling | wyjście aklimatyzacyjne | aklimatizasyon yürüyüşü | акклиматизационный выход | акліматизаційний вихід | مشية تأقلم | अनुकूलन के लिए सैर | jalan aklimatisasi | đi bộ thích nghi | เดินปรับตัว | 高度順応のために歩く | 고소 적응 산행 | 适应海拔的徒步 | 高度適應健行 |
| walk high, sleep low | hoch gehen, tief schlafen | monter haut, dormir bas | subir alto, dormir bajo | salire in alto, dormire in basso | subir alto, dormir baixo | hoog lopen, laag slapen | „wchodź wysoko, śpij nisko” | “yüksekte yürü, alçakta uyu” | «иди высоко, спи низко» | «йди високо, спи низько» | «امشِ عاليًا ونَم منخفضًا» | “ऊपर चलो, नीचे सोओ” | “berjalan tinggi, tidur rendah” | “đi cao, ngủ thấp” | “เดินขึ้นสูง นอนต่ำ” | 「高く登って低く寝る」 | “높이 오르고 낮게 자라” | “高爬低睡” | 「高爬低睡」 |
| altitude sickness | Höhenkrankheit | mal des montagnes | mal de altura | mal di montagna | mal de altitude | hoogteziekte | choroba wysokościowa | yükseklik hastalığı | горная болезнь | гірська хвороба | داء المرتفعات | ऊँचाई की बीमारी | penyakit ketinggian | say độ cao | โรคแพ้ความสูง | 高山病 | 고산병 | 高原反应 | 高山症 |
| crater rim | Kraterrand | bord du cratère | borde del cráter | bordo del cratere | borda da cratera | kraterrand | krawędź krateru | krater kenarı | край кратера | край кратера | حافة الفوهة | क्रेटर का किनारा | bibir kawah | vành miệng núi lửa | ขอบปากปล่อง | クレーターの縁 | 분화구 가장자리 | 火山口边缘 | 火山口邊緣 |
| crater floor | Kraterboden | fond du cratère | fondo del cráter | fondo del cratere | fundo da cratera | kraterbodem | dno krateru | krater tabanı | дно кратера | дно кратера | قاع الفوهة | क्रेटर का तल | dasar kawah | đáy miệng núi lửa | ก้นปล่อง | クレーターの底 | 분화구 바닥 | 火山口底部 | 火山口底部 |
| scree | Geröll | éboulis | pedrera | ghiaione | cascalho | puin, puinhelling | piarg | kayşat | осыпь | осип | الركام الصخري | ढीले पत्थर (स्क्री) | kerikil lepas | đá vụn | ลาดหินร่วน | ガレ場 | 너덜(길), 너덜 비탈 | 碎石坡 | 碎石坡 |
| the Saddle (Kibo–Mawenzi) | der Sattel | la Selle | el Saddle | la Sella | a Sela | het Zadel | Siodło (the Saddle) | Saddle | седловина | сідловина | السرج (Saddle) | Saddle | Saddle | Saddle | Saddle | 鞍部（Saddle） | 안부(Saddle) | 鞍部 | 鞍部 |
| rainforest | Regenwald | forêt tropicale | bosque lluvioso | foresta pluviale | floresta tropical | regenwoud | las deszczowy | yağmur ormanı | тропический лес | тропічний ліс | الغابة المطيرة | वर्षावन | hutan hujan | rừng mưa | ป่าฝน | 熱帯雨林 | 열대우림 | 雨林 | 雨林 |
| heath / moorland | Heide / Moorland | bruyère / lande | brezal / páramo | brughiera / landa | urzal / charneca | heide / hoogveen | wrzosowiska | fundalık / turbalık | вересковые пустоши | вересові пустища | الخلنج / الأراضي الخلنجية | हीथ / मूरलैंड | semak belukar / padang | thạch nam / đồng hoang | ทุ่งเฮเทอร์ / ทุ่งมัวร์ | ヒース / 荒れ地 | 히스 / 황야 | 石楠灌丛 / 高沼地 | 石楠灌叢 / 高沼地 |
| alpine (high) desert | alpine Wüste | désert alpin | desierto alpino | deserto alpino | deserto alpino | alpiene woestijn | pustynia wysokogórska | alpin çöl | альпийская пустыня | альпійська пустеля | الصحراء الألبية | अल्पाइन रेगिस्तान | gurun alpin | sa mạc núi cao | ทะเลทรายอัลไพน์ | 高山砂漠 | 고산 사막 | 高山荒漠 | 高山荒漠 |
| Shira Plateau | Shira-Plateau | plateau de Shira | meseta de Shira | altopiano di Shira | planalto de Shira | Shira-plateau | płaskowyż Shira | Shira Platosu | плато Шира | плато Шира | هضبة Shira | Shira पठार | Dataran Tinggi Shira | cao nguyên Shira | ที่ราบสูง Shira | Shira高原 | Shira 고원 | Shira高原 | Shira高原 |
| Barranco Valley | Barranco-Tal | vallée du Barranco | valle del Barranco | valle del Barranco | vale do Barranco | Barranco-vallei | dolina Barranco | Barranco Vadisi | долина Барранко | долина Барранко | وادي Barranco | Barranco घाटी | Lembah Barranco | thung lũng Barranco | หุบเขา Barranco | Barranco渓谷 | Barranco 계곡 | Barranco山谷 | Barranco山谷 |
| Northern Icefields | nördliche Eisfelder | champs de glace du nord | campos de hielo del norte | campi di ghiaccio settentrionali | campos de gelo do norte | noordelijke ijsvelden | północne pola lodowe | Kuzey Buz Alanları | северные ледяные поля | північні льодові поля | الحقول الجليدية الشمالية | उत्तरी बर्फ़ के मैदान | Ladang Es Utara | các cánh đồng băng phía bắc | ลานน้ำแข็งด้านเหนือ | 北氷原 | 북쪽 빙원 | 北部冰原 | 北部冰原 |
| Ngorongoro Crater | Ngorongoro-Krater | cratère du Ngorongoro | cráter del Ngorongoro | cratere di Ngorongoro | cratera de Ngorongoro | Ngorongoro-krater | krater Ngorongoro | Ngorongoro Krateri | кратер Нгоронгоро | кратер Нгоронгоро | فوهة Ngorongoro | Ngorongoro क्रेटर | Kawah Ngorongoro | miệng núi lửa Ngorongoro | ปล่องภูเขาไฟ Ngorongoro | Ngorongoroクレーター | Ngorongoro 분화구 | Ngorongoro火山口 | Ngorongoro火山口 |
| Rift Valley | Rift Valley (Großer Grabenbruch) | vallée du Rift | valle del Rift | Rift Valley | vale do Rift | Riftvallei | Wielki Rów Afrykański | Rift Vadisi | Рифтовая долина (Великая рифтовая долина) | Рифтова долина (Велика рифтова долина) | الوادي المتصدع | रिफ़्ट घाटी (ग्रेट रिफ़्ट घाटी) | Lembah Rift | thung lũng Rift (Đại Thung lũng Rift) | หุบเขาทรุด (หุบเขาทรุดใหญ่) | 大地溝帯 | 리프트 밸리 (그레이트 리프트 밸리) | 大裂谷（东非大裂谷） | 大裂谷（東非大裂谷） |
| Momella Lakes | Momella-Seen | lacs Momella | lagos Momella | laghi Momella | lagos Momella | Momella-meren | jeziora Momella | Momella gölleri | озёра Момелла | озера Момелла | بحيرات Momella | Momella झीलें | Danau Momella | các hồ Momella | ทะเลสาบ Momella | Momella湖群 | Momella 호수 | Momella湖群 | Momella湖群 |
| Materuni Waterfalls | Materuni-Wasserfälle | cascades de Materuni | cascadas de Materuni | cascate di Materuni | cascatas de Materuni | Materuni-watervallen | wodospady Materuni | Materuni şelaleleri | водопады Матеруни | водоспади Матеруні | شلالات Materuni | Materuni झरने | Air Terjun Materuni | thác Materuni | น้ำตก Materuni | Materuniの滝 | Materuni 폭포 | Materuni瀑布 | Materuni瀑布 |
| park fees | Parkgebühren | droits du parc | tasas del parque | tasse del parco | taxas do parque | parkgelden | opłaty parkowe | park ücretleri | парковые сборы | паркові збори | رسوم المتنزهات | पार्क शुल्क | biaya taman nasional | phí vườn quốc gia | ค่าธรรมเนียมอุทยาน | 国立公園入園料 | 국립공원 입장료 | 公园费 | 公園費 |
| entrance fees | Eintrittsgebühren | droits d'entrée | tasas de entrada | tasse d'ingresso | taxas de entrada | entreegelden | opłaty za wstęp | giriş ücretleri | входные сборы | вхідні збори | رسوم الدخول | प्रवेश शुल्क | biaya masuk | phí vào cổng | ค่าเข้า | 入園料、入場料 | 입장료 | 门票 | 門票 |
| camping fees | Campinggebühren | frais de camping | tasas de acampada | tasse di campeggio | taxas de camping | kampeergelden | opłaty campingowe | kamp ücretleri | сборы за кемпинг | збори за кемпінг | رسوم التخييم | कैंपिंग शुल्क | biaya berkemah | phí cắm trại | ค่าแคมป์ | キャンプ料 | 캠핑 요금 | 露营费 | 露營費 |
| rescue fees | Rettungsgebühren | frais de secours | tasas de rescate | tasse di soccorso | taxas de resgate | reddingskosten | opłaty ratownicze | kurtarma ücretleri | спасательные сборы | рятувальні збори | رسوم الإنقاذ | बचाव शुल्क | biaya penyelamatan | phí cứu hộ | ค่ากู้ภัย | 救助費 | 구조 비용 | 救援费 | 救援費 |
| VAT | MwSt. | TVA | IVA | IVA | IVA | btw | VAT | KDV | НДС | ПДВ | ضريبة القيمة المضافة | VAT | PPN | VAT | VAT | 付加価値税（VAT） | 부가가치세(VAT) | 增值税 | 加值稅 |
| deposit | Anzahlung | acompte | depósito | acconto | sinal | aanbetaling | zaliczka | ön ödeme | предоплата | передоплата | دفعة مقدّمة | अग्रिम राशि | uang muka | tiền cọc, đặt cọc | เงินมัดจำ | 手付金 | 계약금 | 定金 | 訂金 |
| tip / tipping | Trinkgeld | pourboire | propina | mancia | gorjeta | fooi | napiwek | bahşiş | чаевые | чайові | إكرامية / الإكراميات | टिप | tip | tiền tip | ทิป | チップ | 팁 | 小费 | 小費 |
| safari | Safari | safari (m.) | safari (m.) | safari (m., invariable) | safári (m.) | safari (mv. safari’s) | safari (n., nieodm.) | safari (safariler) | сафари (ср., нескл.) | сафарі (с., невідм.) | سفاري (رحلات السفاري) | सफ़ारी (स्त्री.) | safari | safari | ซาฟารี | サファリ | 사파리 | 游猎 | 野生動物之旅 |
| game drive | Pirschfahrt | safari en 4x4 (sortie de safari) | recorrido de safari | safari in fuoristrada (game drive) | safári de carro | wildrit (game drive) | safari samochodowe | safari turu, araçla safari | выезд на сафари | виїзд на сафарі | جولة سفاري بالسيارة | सफ़ारी ड्राइव | safari berkendara (game drive) | đi xe ngắm thú | นั่งรถชมสัตว์ | ゲームドライブ | 게임 드라이브 | 乘车游猎 | 乘車觀賞野生動物 |
| game viewing | Tierbeobachtung | observation des animaux | observación de fauna | avvistamento degli animali | observação de animais | wild spotten | obserwacja zwierząt | hayvan gözlemi | наблюдение за животными | спостереження за тваринами | مشاهدة الحيوانات | जानवर देखना | pengamatan satwa | ngắm thú | ชมสัตว์ | 動物観察 | 동물 관찰 | 观赏野生动物 | 觀賞野生動物 |
| walking safari | Fußsafari | safari à pied | safari a pie | safari a piedi | safári a pé | wandelsafari | piesze safari | yürüyüş safarisi | пешее сафари | піше сафарі | سفاري سيرًا على الأقدام | पैदल सफ़ारी | safari jalan kaki | safari đi bộ | ซาฟารีเดินเท้า | ウォーキングサファリ | 워킹 사파리 | 徒步游猎 | 步行觀賞野生動物 |
| the Big Five | die Big Five | les Big Five | los Big Five | i Big Five | os Big Five | de Big Five | Wielka Piątka | Büyük Beşli | «большая пятёрка» | «велика п’ятірка» | الخمسة الكبار | Big Five | Big Five | Big Five | บิ๊กไฟว์ | ビッグファイブ | 빅 파이브 | 非洲五霸 | 非洲五霸 |
| the great migration | die große Migration | la grande migration | la gran migración | la grande migrazione | a grande migração | de grote migratie | wielka migracja | Büyük Göç | Великая миграция | Велика міграція | الهجرة الكبرى | महान प्रवास | migrasi besar | cuộc đại di cư | การอพยพครั้งใหญ่ | 大移動 | 대이동 | 动物大迁徙 | 動物大遷徙 |
| wildebeest | Gnus | gnous | ñus | gnu (pl. gnu) | gnus | gnoes | gnu | gnu | антилопы гну | антилопи гну | حيوانات النو | वाइल्डबीस्ट | wildebeest | linh dương đầu bò | วิลเดอบีสต์ | ヌー | 누 | 角马 | 牛羚 |
| pop-up roof | Hubdach | toit relevable | techo elevable | tetto apribile | teto elevável | klapdak | podnoszony dach | açılır tavan | поднимающаяся крыша | підйомний дах | سقف قابل للرفع | पॉप-अप छत | atap yang bisa dinaikkan | mui bật | หลังคาเปิดได้ | ポップアップルーフ | 팝업 루프 | 可升降车顶 | 可掀式車頂 |
| 4x4 (vehicle) | Geländewagen (4x4) | 4x4 | 4x4 | fuoristrada (4x4) | 4x4 | terreinwagen (4x4) | samochód terenowy (4x4) | 4x4 (arazi aracı) | внедорожник (4x4) | позашляховик (4x4) | رباعية الدفع (4x4) | 4x4 गाड़ी | 4x4 | xe 4x4 | รถ 4x4 | 4x4、四輪駆動車 | 4x4, 사륜구동 차량 | 四驱车 | 四輪傳動車 |
| lodge / tented camp | Lodge / Zeltcamp | lodge / camp de toile | lodge / campamento de tiendas | lodge / campo tendato | lodge / acampamento de tendas | lodge / tentenkamp | lodge (lodge’a, lodge’ach) / obóz namiotowy | lodge (lodge’lar) / çadır kamp | лодж / палаточный лагерь | лодж / наметовий табір | نُزُل / مخيم خيام | लॉज / टेंटेड कैंप | lodge / kemah tenda | lodge / trại lều | ลอดจ์ / แคมป์เต็นท์ | ロッジ / テントキャンプ | 롯지 / 텐트 캠프 | 旅馆 / 帐篷营地 | 旅館 / 帳篷營地 |
| campsite | Campingplatz | camping | camping | campeggio | área de camping | camping | pole namiotowe | kamp alanı | кемпинг | кемпінг | موقع التخييم | कैंपसाइट | perkemahan | khu cắm trại | ลานกางเต็นท์ | キャンプ場 | 캠프장 | 露营地 | 露營區 |
| hut | Hütte | refuge | refugio | rifugio | abrigo | hut | schronisko | kulübe | хижина | хатина | كوخ | झोपड़ी | pondok | nhà nghỉ trên núi | กระท่อม | 山小屋 | 산장 | 小屋 | 山屋 |
| budget / mid-range / luxury | Budget / Mittelklasse / Luxus | économique / intermédiaire / luxe | económico / gama media / lujo | economico / di fascia media / di lusso | econômico / intermediário / luxo | budget / middenklasse / luxe | budżetowy / średni standard / luksusowy | ekonomik / orta sınıf / lüks | эконом / стандарт / люкс | економ / стандарт / люкс | اقتصادي / متوسط / فاخر | बजट / मिड-रेंज / लग्ज़री | hemat / menengah / mewah | tiết kiệm / tầm trung / cao cấp | ประหยัด / ระดับกลาง / หรูหรา | エコノミー / スタンダード / ラグジュアリー | 실속형 / 중급 / 럭셔리 | 经济型 / 中档 / 豪华型 | 經濟型 / 中價位 / 豪華型 |
| duffel bag | Reisetasche | sac de voyage | bolsa de viaje | borsone | bolsa de viagem | plunjezak | torba podróżna | seyahat çantası | дорожная сумка | дорожня сумка | حقيبة سفر قماشية | डफ़ल बैग | tas duffel | túi duffel | กระเป๋าดัฟเฟิล | ダッフルバッグ | 더플백 | 行李袋 | 行李袋 |
| daypack | Tagesrucksack | sac à dos de journée | mochila de día | zaino da giornata | mochila de dia | dagrugzak | plecak dzienny | günlük sırt çantası | дневной рюкзак | денний рюкзак | حقيبة ظهر يومية | डे-पैक | ransel harian | ba lô nhỏ | เป้สะพายหลังใบเล็ก | デイパック | 데이팩 | 随身背包 | 隨身背包 |
| head torch | Stirnlampe | lampe frontale | linterna frontal | lampada frontale | lanterna de cabeça | hoofdlamp | latarka czołowa (czołówka) | kafa lambası | налобный фонарь | налобний ліхтарик | مصباح رأس | हेड टॉर्च | senter kepala | đèn pin đội đầu | ไฟฉายคาดหัว | ヘッドランプ | 헤드램프 | 头灯 | 頭燈 |
| trekking poles | Trekkingstöcke | bâtons de randonnée | bastones de trekking | bastoncini da trekking | bastões de caminhada | wandelstokken | kijki trekkingowe | trekking batonu | треккинговые палки | трекінгові палиці | عصي المشي | ट्रेकिंग पोल | tongkat trekking | gậy trekking | ไม้เท้าเดินป่า | トレッキングポール | 등산 스틱 | 登山杖 | 登山杖 |
| gaiters | Gamaschen | guêtres | polainas | ghette | polainas | beenkappen | stuptuty | tozluk | гамаши | гамаші | واقيات الساق | गेटर | gaiter | gaiter (xà cạp) | ปลอกหุ้มขา (เกเตอร์) | ゲイター（スパッツ） | 게이터 | 绑腿 | 綁腿 |
| packing list | Packliste | liste de bagages | lista de equipaje | cosa mettere in valigia, lista dell'attrezzatura | lista do que levar | paklijst | lista rzeczy | eşya listesi | список вещей | список речей | قائمة الأمتعة | सामान की सूची | daftar perlengkapan | danh sách đồ cần mang | รายการของที่ต้องเตรียม | 持ち物リスト | 준비물 목록 | 装备清单 | 裝備清單 |
| day trip | Tagesausflug | excursion d'une journée | excursión de un día | escursione giornaliera | passeio de um dia | dagtocht | wycieczka jednodniowa | günübirlik gezi | однодневная экскурсия | одноденна екскурсія | رحلة يوم واحد | एक दिन की सैर | wisata sehari | tour trong ngày | ทริปไปเช้าเย็นกลับ, ทริปวันเดียว | 日帰りツアー | 당일 여행 | 一日游 | 一日遊 |
| pick-up / drop-off | Abholung / Rückfahrt | prise en charge / dépose | recogida / regreso | prelievo / rientro | busca / retorno | ophalen / terugbrengen | odbiór / odwiezienie | otelden alma / bırakma | встреча / трансфер обратно | зустріч / трансфер назад | الاستقبال / التوصيل | पिक-अप / ड्रॉप | penjemputan / pengantaran | đón / trả khách | รับ / ส่ง | お迎え / お送り（送迎） | 픽업 / 샌딩 | 接 / 送（接送） | 接 / 送（接送） |
| e-mail | E-Mail | e-mail | correo electrónico | e-mail | e-mail | e-mail | e-mail | e-posta | электронная почта (эл. почта) | електронна пошта (ел. пошта) | البريد الإلكتروني | ईमेल | email | email | อีเมล | メール | 이메일 | 电子邮件 | 電子郵件 |

## Numbers, units and times

Numbers in the long texts are prose, so they follow the locale the way `Intl.NumberFormat`
writes them on the same page (the fact tables use `Intl`). Units stay metric with the
English imperial value in brackets where the English has one.

| | en | de | fr | es | it | pt | nl | pl | tr | ru | uk | ar | hi | id | vi | th | ja | ko | zh | zh-Hant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Thousands | 5,895 m | 5.895 m | 5 895 m (narrow no-break space U+202F) | 5895 m, but 14.763 km² (no separator below 10 000) | 5895 m, but 14.763 km² (as es) | 5.895 m | 5.895 m | 5895 m, but 14 763 km² (no-break space U+00A0, no separator below 10 000) | 5.895 m | 5 895 м (no-break space U+00A0) | 5 895 м (as ru) | 5,895 م (Western digits, comma) | 5,895 मीटर; Indian grouping from a lakh: 2,00,000 | 5.895 m | 5.895 m | 5,895 เมตร | 5,895 m (no-break space U+00A0) | 5,895m (no space) | 5,895米 | 5,895公尺 |
| Decimals | 19.2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 км | 19,2 км | 19.2 كم | 19.2 किमी | 19,2 km | 19,2 km | 19.2 กม. | 19.2 km | 19.2km | 19.2公里 | 19.2公里 |
| Ranges | 4–5 hours | 4–5 Stunden | 4 à 5 heures | de 4 a 5 horas | 4–5 ore, da 4 a 5 ore | 4 a 5 horas, de 4 a 5 horas | 4 à 5 uur, 4–5 uur | 4–5 godzin | 4–5 saat | 4–5 часов | 4–5 годин | من 4 إلى 5 ساعات (in words, no dash) | 4–5 घंटे | 4–5 jam | 4–5 giờ | 4–5 ชั่วโมง | 4～5時間 | 4~5시간 | 4–5小时 | 4–5小時 |
| Percent | 10% | 10 % | 10 % | 10 % | 10% | 10% | 10% | 10% | %10 | 10 % | 10% | 10% | 10% | 10% | 10% | 10% | 10% | 10% | 10% | 10% |
| Prices | USD 1,905 | 1.905 USD | 1 905 USD | 1905 USD | 1905 USD | USD 1.905 | USD 1.905 | 1905 USD | USD 1.905 | 1 905 USD | 1 905 USD | 1,905 USD | USD 1,905 | USD 1.905 | 1.905 USD | USD 1,905 | USD 1,905 | USD 1,905 | USD 1,905 | USD 1,905 |
| Clock | 08:00, 11 pm | 8:00 Uhr, 23 Uhr | 8 h, 23 h | las 8:00, las 23:00 | alle 8:00, alle 23:00 | às 8h, às 23h | om 8.00 uur, om 23.00 uur | o 8:00, o 23:00 | 08:00, 23:00 | в 8:00, в 23:00 | о 8:00, о 23:00 | 8:00 صباحًا، 11:00 ليلًا | सुबह 8 बजे, रात 11 बजे | pukul 08.00, pukul 23.00 | 8:00, 23:00 | 08:00 น., 23:00 น. | 8:00, 23:00 | 오전 8시, 밤 11시 | 8:00、23:00 | 8:00、23:00 |
| Units | m, km, km², kg (lb), ft | same, space before the unit | same | same | same | same | same | same; stóp, funty/funtów for ft, lb | same; ft, lb, mil | м, км, км², кг; футов, фунтов | м, км, км², кг; футів, фунтів | م، كم، كم²، كغ؛ قدم، رطل، ميل | मीटर, किमी, वर्ग किमी, किलो; फ़ीट, पाउंड, मील | same; kaki, lb, mil | same; ft, lb, dặm | เมตร, กม., ตร.กม., กก.; ฟุต, ปอนด์, ไมล์ | same; マイル for miles | same, no space; 마일 for miles | 米, 公里, 平方公里, 公斤; 英尺, 磅, 英里 | 公尺, 公里, 平方公里, 公斤; 英尺, 磅, 英里 |

- Metres, kilometres, square kilometres and kilograms keep their symbols (m, km, km², kg).
  Write out "metres" only when English does.
- Prices are US dollars. Write the ISO code `USD` after the number in de, fr, es, it, pl, ru,
  uk, ar and vi, and before it in pt, nl, tr, hi, id, th, ja, ko, zh and zh-Hant, where the currency
  comes first.
- In pl, ru and uk the space in a grouped number and between a number and its unit, `%` or
  `USD` is a no-break space (U+00A0), as `Intl` writes it. Years stay ungrouped (2016). tr, ar
  and id use the same no-break space between a number and its unit and between `USD` and the
  number. So do hi, vi and th.
- ar writes Western digits (0–9) with a comma for thousands and a point for decimals, because
  that is what `Intl.NumberFormat("ar")` gives and what the fact tables on the same page show;
  Arabic-Indic digits (٠–٩) would mix two digit systems on one page. Units are written in
  Arabic (م, كم, كم², كغ, قدم, رطل, ميل); `USD` stays Latin after the number. Ranges are
  written in words (*من 4 إلى 5 ساعات*, *ساعة إلى ساعتين*) because an en dash between Western
  digits reads in the wrong order in right-to-left text. Clock times use the 12-hour clock with
  *صباحًا*, *ظهرًا*, *مساءً* or *ليلًا*, as `Intl` does for ar. A phone code is written in words
  (*255، تسبقه علامة +*) rather than with a leading `+`, which would jump to the other end.
- tr writes `%` before the number (*%10*), as `Intl` does. id writes clock times with a point
  (*pukul 08.00*), as `Intl` does.
- hi, vi and th write Western digits (0–9), because that is what `Intl.NumberFormat` gives for
  these locales and what the fact tables show; Devanagari (०–९) and Thai (๐–๙) digits would mix
  two digit systems on one page. hi groups thousands the Indian way, as `Intl` does: the same as
  English up to 99,999, then *1,50,000*, *8,29,200*. Units are written out in Devanagari in hi
  (*मीटर*, *किमी*, *वर्ग किमी*, *किलो*, *फ़ीट*, *पाउंड*, *मील*) and in Thai in th (*เมตร*, *กม.*,
  *ตร.กม.*, *กก.*, *ฟุต*, *ปอนด์*, *ไมล์*); vi keeps the symbols and writes *dặm* for miles.
- Clock times: hi uses the 12-hour clock with a word for the time of day (*सुबह 8 बजे*, *दोपहर
  1 बजे*, *शाम 6 बजे*, *रात 11:30 बजे*), as `Intl` writes 12-hour time for hi; vi writes 24-hour
  time without a leading zero (*8:00*, *23:00*); th writes 24-hour time with a leading zero and
  *น.* (*08:00 น.*).
- th: `Intl` dates in th use the Buddhist era (*6 มกราคม 2570*), so the departure list shows
  Buddhist years. A year in the prose is a historical Gregorian year and carries *ค.ศ.*
  (*ค.ศ. 1883*) so it is not read as a Buddhist year; a decade is *ทศวรรษ 1960*, a century
  *คริสต์ศตวรรษที่ 19*. hi writes *1960 के दशक* and *19वीं सदी*; vi *những năm 1960* and
  *thế kỷ 19*.
- ru and uk write units in Cyrillic (м, км, кг); the code `USD` stays Latin. Centuries are
  Roman numerals in all three (*XIX wiek*, *XIX век*, *XIX століття*); a decade is *lata 60.
  XX wieku* in pl and *1960-х годов* / *1960-х років* in ru and uk.
- ja and ko follow `Intl.NumberFormat("ja")` and `("ko")`: a comma for thousands and a point for
  decimals. ja puts a no-break space (U+00A0) between a number and a Latin unit symbol
  (*5,895 m*, *15 kg*, *17,126 ft*), as `Intl` does; ko writes them together (*5,895m*,
  *15kg*), as `Intl` does. Neither puts a space before `%` or before a native counter (*4時間*,
  *7日間*, *2泊*; *4시간*, *7일*, *2박*); `Intl`'s own unit output (*5 時間*) is not prose.
  Ranges use the range sign `Intl` gives: the full-width wave dash ～ in ja, the tilde ~ in ko.
  `USD` comes first with a no-break space (*USD 1,905*), as `formatUsd` shows it.
- ja writes clock times on the 24-hour clock without a leading zero (*8:00*, *23:30*), as
  `Intl` does. ko writes them in words on the 12-hour clock (*오전 8시*, *오후 1시*,
  *밤 11시 30분*, *자정*), which is what Korean itineraries use; `Intl` gives *오전 8:00*.
- Large round numbers in prose use the myriad units both languages count in (*20万頭*,
  *25万年前*; *20만 마리*, *25만 년 전*); areas and exact counts stay in digits (*829,200
  ヘクタール*, *14,763km²*). Centuries and decades: *19世紀*, *1960年代*; *19세기*, *1960년대*.
  Floors are counted from 1 (ground floor = 1階 / 1층).
- zh and zh-Hant write Western digits with a comma for thousands and a point for decimals, as
  `Intl` does. Units are Chinese words: zh *米*, *公里*, *平方公里*, *公斤*, *英尺*, *磅*, *英里*
  (mainland); zh-Hant *公尺* for metres (Taiwan) and the rest the same in Traditional characters.
  The English imperial value stays in full-width brackets (*5,895米（19,340英尺）*). `USD` comes
  first with a no-break space (*USD 1,905*), as `formatUsd` shows it.
- In prose the number and the unit or counter are closed up in both scripts (*8天*, *4–5小时*,
  *5,895公尺*). `Intl` writes zh-Hant units with a space (*8 天*, *5,895 公尺*); the fact tables
  and unit labels such as `mountain_days` keep it, but in a sentence the half-spaced form
  (*走8 天*) reads badly, so the prose follows Chinese print, as ja does. Ranges take an en dash
  (*4–5小时*, *1–3月*); small counts may be words where English writes words (*两到四周*,
  *七到九天*). Clock times are 24-hour without a leading zero (*8:00*, *23:00*); midnight is
  *午夜* in zh and *半夜* in zh-Hant. Dates as `Intl` writes them (*2016年11月23日*). A decade is
  *20世纪60年代* in zh and *1960年代* in zh-Hant; a century *19世纪* / *19世紀*. Large round
  numbers use 万 / 萬, as ja and ko use their myriads (*25万年前*, *20万只斑马*, *200万–300万年前*);
  areas and exact counts stay in digits (*829,200公顷*, *14,763平方公里*).
- A price, altitude or time that differs from the English is a bug, even if it looks more
  plausible. Questions about doubtful facts belong in `docs/content-questions.md`.
- The URLs, e-mail addresses and the list syntax (`- ` at the start of a line, a blank line
  between paragraphs, `[label](https://…)` links) stay as they are; translate only the link
  label.
