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
| ru | вы (lower case) | Latin names do not decline: put a generic noun before them to carry the case (*город Moshi*, *маршрут Machame*, *кратер Ngorongoro*) or phrase around them. Floors follow Russian use (ground floor = первый этаж). «…» quotes |
| uk | ви (lower case) | Ukrainian, not Russian, wording and spelling (*сходження*, *мапа*, *трекінг*, apostrophe ’ in *п’ять*, *в’їзд*). Latin names do not decline, as in ru. Where Cyrillic is used for countries and peoples, take the Ukrainian forms (*Танзанія*, *Кенія*, *масаї*). Floors as in ru. «…» quotes |
| ar | Modern Standard Arabic, polite plural (*أنتم*: *تصلون*, *يمكنكم*) | Neutral MSA, no dialect. Every name in the list below stays in Latin script inside the Arabic sentence; a generic Arabic noun in front carries the grammar (*مسار Lemosho*, *فوهة Ngorongoro*), and *و* joins straight onto a Latin name (*وMount Meru*). Short buttons use the plural imperative (*احجزوا*) or a verbal noun (*الحجز*). Leopard is *نمر*, cheetah *فهد*. «…» quotes. Text is right to left; write no direction marks by hand |
| hi | आप | Plain modern Hindi as a travel magazine writes it, with the English loanwords Hindi speakers use (रूट, पोर्टर, गाइड, टेंट, ट्रेक, कैंप) rather than formal Sanskrit coinages. Nukta for borrowed sounds (ज़्यादा, सफ़ारी, फ़ीट, तारीख़). Every name in the list below stays in Latin script and the postposition follows as a separate word (*Moshi से*, *Lemosho रूट पर*); countries and peoples in Devanagari (*तंज़ानिया*, *केन्या*, *मासाई*). Sentences end with ।. Floors as in British English (*भूतल*, *पहली मंज़िल*). “…” quotes |
| id | Anda | *Anda* with a capital A. Plain, friendly travel Indonesian, no slang. *jalur* in lower case before a name (*jalur Lemosho*), capital only at the start of a sentence. Generic place words that belong to a name are capitalised (*Kawah Ngorongoro*, *Danau Momella*, *Air Terjun Materuni*). “…” quotes |
| vi | bạn; quý khách in booking and legal text | *bạn* in prose and UI. *quý khách* only in the booking form (`booking_*`) and on the terms and privacy pages, where a formal tone is expected. A route is *cung đường*, before a name just *cung* (*cung Lemosho*, `climb_route_name` *Cung {name}*). Generic Vietnamese nouns before a Latin name, in lower case (*miệng núi lửa Ngorongoro*, *thung lũng Rift*, *các hồ Momella*). Months as numbers (*tháng 6*, *tháng 1–3*). Floors as in the south (*tầng trệt*, *tầng một*). “…” quotes |
| th | polite, no gendered particles | *คุณ* where the reader must be named, otherwise left out; no ครับ/ค่ะ. A space separates phrases and sentences, as Thai uses no full stop; a space before and after a Latin name (*ปีน Kilimanjaro และซาฟารี*) and before and after ๆ (*ค่อย ๆ*). A Thai noun in front of a Latin name (*เส้นทาง Lemosho*, *ปล่องภูเขาไฟ Ngorongoro*, *ทะเลสาบ Momella*). *เดินป่า* for trek, as in the menu. Floors follow Thai use (ground floor = *ชั้นล่าง*, first floor = *ชั้น 2*). “…” quotes |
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
| Tanzania / Tanzanian | Tansania / tansanisch | Tanzanie / tanzanien | Tanzania / tanzano | Tanzania / tanzaniano | Tanzânia / tanzaniano | Tanzania / Tanzaniaans | Tanzania / tanzański | Tanzanya / Tanzanyalı | Танзания / танзанийский | Танзанія / танзанійський | تنزانيا / تنزاني | तंज़ानिया / तंज़ानियाई | Tanzania / (orang) Tanzania | Tanzania / (người) Tanzania | แทนซาเนีย / ชาวแทนซาเนีย | | | | |
| Kenya | Kenia | Kenya | Kenia | Kenya | Quênia | Kenia | Kenia | Kenya | Кения | Кенія | كينيا | केन्या | Kenya | Kenya | เคนยา | | | | |
| the Maasai / Maasai (adj.) | die Massai / Massai- | les Massaï / massaï | los masáis / masái | i masai / masai | os massais / massai | de Maasai / Maasai- | Masajowie / masajski | Masailer / Masai | масаи / масайский | масаї / масайський | الماساي / ماساي | मासाई / मासाई | suku Maasai / Maasai | người Maasai / Maasai | ชาวมาไซ / มาไซ | | | | |
| Swahili | Swahili | swahili | suajili | swahili | suaíli | Swahili | suahili | Svahili, Svahilice (language) | суахили | суахілі | السواحيلية | स्वाहिली | Swahili, bahasa Swahili | tiếng Swahili, Swahili | สวาฮีลี, ภาษาสวาฮีลี | | | | |
| climb (noun) | Besteigung | ascension | ascenso | scalata | escalada | beklimming | wejście | tırmanış | восхождение | сходження | تسلّق | चढ़ाई | pendakian | chuyến leo | การปีน, ทริปปีนเขา | | | | |
| trek, trekking | Trekking, Tour | trek | trekking | trekking | trekking | trektocht | trekking | yürüyüş, trekking | треккинг | трекінг | رحلة مشي | ट्रेक, ट्रेकिंग | trekking | trekking | เดินป่า | | | | |
| route (on Kilimanjaro) | Route (die Lemosho-Route) | voie (la voie Lemosho) | ruta (la ruta Lemosho) | via (la via Lemosho) | rota (a rota Lemosho) | route (de Lemosho-route) | szlak (szlak Lemosho) | rota (Lemosho rotası) | маршрут (маршрут Lemosho) | маршрут (маршрут Lemosho) | مسار (مسار Lemosho) | रूट (Lemosho रूट) | jalur (jalur Lemosho) | cung đường (cung Lemosho) | เส้นทาง (เส้นทาง Lemosho) | | | | |
| itinerary | Reiseverlauf | programme | itinerario | programma | roteiro | reisschema | plan, program | program | программа | програма | برنامج الرحلة | कार्यक्रम | rencana perjalanan | lịch trình | แผนการเดินทาง, กำหนดการ | | | | |
| guide / mountain guide | Guide / Bergführer | guide / guide de montagne | guía / guía de montaña | guida / guida di montagna | guia / guia de montanha | gids / berggids | przewodnik / przewodnik górski | rehber / dağ rehberi | гид / горный гид | гід / гірський гід | مرشد / مرشد جبلي | गाइड / पहाड़ी गाइड | pemandu / pemandu gunung | hướng dẫn viên / hướng dẫn viên leo núi | ไกด์ / ไกด์ภูเขา | | | | |
| assistant guide | Assistenz-Guide | guide adjoint | guía asistente | guida assistente | guia assistente | assistent-gids | asystent przewodnika | yardımcı rehber | помощник гида | помічник гіда | مرشد مساعد | सहायक गाइड | asisten pemandu | hướng dẫn viên phụ | ผู้ช่วยไกด์ | | | | |
| porter | Träger | porteur | porteador | portatore | carregador | drager | tragarz | taşıyıcı | носильщик | носій | حمّال | पोर्टर | porter | người khuân vác | ลูกหาบ | | | | |
| cook | Koch | cuisinier | cocinero | cuoco | cozinheiro | kok | kucharz | aşçı | повар | кухар | طاهٍ (الطاهي) | रसोइया | juru masak | đầu bếp | พ่อครัว | | | | |
| mountain crew | Team am Berg | équipe de montagne | equipo de montaña | squadra di montagna | equipe de montanha | bergteam | ekipa górska | dağ ekibi | горная команда | гірська команда | فريق الجبل | पहाड़ी दल | kru gunung | đội ngũ trên núi | ทีมงานบนภูเขา | | | | |
| driver-guide | Fahrer-Guide | chauffeur-guide | conductor-guía | autista-guida | motorista-guia | chauffeur-gids | kierowca-przewodnik | şoför-rehber | водитель-гид | водій-гід | سائق مرشد | ड्राइवर-गाइड | sopir-pemandu | tài xế kiêm hướng dẫn viên | คนขับรถนำเที่ยว | | | | |
| park ranger (armed) | (bewaffneter) Parkranger | ranger (armé) | guardaparques (armado) | ranger (armato) | guarda-parque (armado) | (gewapende) parkranger | (uzbrojony) strażnik parku | (silahlı) park korucusu | (вооружённый) рейнджер парка | (озброєний) рейнджер парку | حارس محمية (مسلّح) | (हथियारबंद) पार्क रेंजर | jagawana (bersenjata) | kiểm lâm (có vũ trang) | เจ้าหน้าที่อุทยาน (ติดอาวุธ) | | | | |
| summit | Gipfel | sommet | cumbre | vetta | cume | top | szczyt | zirve | вершина | вершина | القمة | शिखर | puncak | đỉnh | ยอด, ยอดเขา | | | | |
| summit night | Gipfelnacht | nuit du sommet | noche de cumbre | notte della vetta | noite do cume | topnacht | noc ataku szczytowego | zirve gecesi | ночь штурма | ніч штурму | ليلة القمة | शिखर की रात | malam puncak | đêm lên đỉnh | คืนพิชิตยอด | | | | |
| summit day | Gipfeltag | jour du sommet | día de cumbre | giorno della vetta | dia do cume | topdag | dzień ataku szczytowego | zirve günü | день штурма вершины | день штурму вершини | يوم القمة | शिखर का दिन | hari pendakian puncak | ngày lên đỉnh | วันพิชิตยอด | | | | |
| summit attempt | Gipfelversuch | tentative au sommet | intento de cumbre | tentativo di vetta | tentativa de cume | toppoging | próba zdobycia szczytu, atak szczytowy | zirve denemesi, zirve tırmanışı | попытка восхождения, штурм вершины | спроба сходження, штурм вершини | محاولة بلوغ القمة | शिखर की कोशिश | upaya mencapai puncak, pendakian puncak | lần lên đỉnh | การพิชิตยอด | | | | |
| reach the summit | den Gipfel erreichen | atteindre le sommet | hacer cumbre | raggiungere la vetta | chegar ao cume | de top halen / bereiken | zdobyć szczyt, dotrzeć na szczyt | zirveye ulaşmak | подняться на вершину | піднятися на вершину | بلوغ القمة | शिखर पर पहुँचना | mencapai puncak | lên đến đỉnh | ถึงยอด | | | | |
| summit success rate | Gipfelerfolgsquote | taux de réussite au sommet | tasa de éxito en la cumbre | percentuale di successo in vetta | taxa de sucesso no cume | slagingspercentage (top) | skuteczność wejść na szczyt | zirve başarı oranı | процент восхождений | відсоток сходжень | نسبة بلوغ القمة | शिखर तक पहुँचने की सफलता दर | tingkat keberhasilan mencapai puncak | tỷ lệ lên đỉnh | อัตราการพิชิตยอด | | | | |
| summit certificate | Gipfelurkunde | certificat de sommet | certificado de cumbre | certificato di vetta | certificado de cume | topcertificaat | certyfikat zdobycia szczytu | zirve sertifikası | сертификат о восхождении | сертифікат про сходження | شهادة بلوغ القمة | शिखर प्रमाणपत्र | sertifikat puncak | giấy chứng nhận lên đỉnh | ใบรับรองการพิชิตยอด | | | | |
| acclimatisation / acclimatise | Akklimatisierung / sich akklimatisieren | acclimatation / s'acclimater | aclimatación / aclimatarse | acclimatamento / acclimatarsi | aclimatação / aclimatar-se | acclimatisatie / acclimatiseren | aklimatyzacja / aklimatyzować się | aklimatizasyon, uyum / uyum sağlamak | акклиматизация / акклиматизироваться | акліматизація / акліматизуватися | التأقلم / يتأقلم | अनुकूलन / ऊँचाई के अनुकूल होना | aklimatisasi / beraklimatisasi | thích nghi độ cao / thích nghi | การปรับตัวกับความสูง / ปรับตัว | | | | |
| acclimatisation walk | Akklimatisierungswanderung | marche d'acclimatation | caminata de aclimatación | camminata di acclimatamento | caminhada de aclimatação | acclimatisatiewandeling | wyjście aklimatyzacyjne | aklimatizasyon yürüyüşü | акклиматизационный выход | акліматизаційний вихід | مشية تأقلم | अनुकूलन के लिए सैर | jalan aklimatisasi | đi bộ thích nghi | เดินปรับตัว | | | | |
| walk high, sleep low | hoch gehen, tief schlafen | monter haut, dormir bas | subir alto, dormir bajo | salire in alto, dormire in basso | subir alto, dormir baixo | hoog lopen, laag slapen | „wchodź wysoko, śpij nisko” | “yüksekte yürü, alçakta uyu” | «иди высоко, спи низко» | «йди високо, спи низько» | «امشِ عاليًا ونَم منخفضًا» | “ऊपर चलो, नीचे सोओ” | “berjalan tinggi, tidur rendah” | “đi cao, ngủ thấp” | “เดินขึ้นสูง นอนต่ำ” | | | | |
| altitude sickness | Höhenkrankheit | mal des montagnes | mal de altura | mal di montagna | mal de altitude | hoogteziekte | choroba wysokościowa | yükseklik hastalığı | горная болезнь | гірська хвороба | داء المرتفعات | ऊँचाई की बीमारी | penyakit ketinggian | say độ cao | โรคแพ้ความสูง | | | | |
| crater rim | Kraterrand | bord du cratère | borde del cráter | bordo del cratere | borda da cratera | kraterrand | krawędź krateru | krater kenarı | край кратера | край кратера | حافة الفوهة | क्रेटर का किनारा | bibir kawah | vành miệng núi lửa | ขอบปากปล่อง | | | | |
| crater floor | Kraterboden | fond du cratère | fondo del cráter | fondo del cratere | fundo da cratera | kraterbodem | dno krateru | krater tabanı | дно кратера | дно кратера | قاع الفوهة | क्रेटर का तल | dasar kawah | đáy miệng núi lửa | ก้นปล่อง | | | | |
| scree | Geröll | éboulis | pedrera | ghiaione | cascalho | puin, puinhelling | piarg | kayşat | осыпь | осип | الركام الصخري | ढीले पत्थर (स्क्री) | kerikil lepas | đá vụn | ลาดหินร่วน | | | | |
| the Saddle (Kibo–Mawenzi) | der Sattel | la Selle | el Saddle | la Sella | a Sela | het Zadel | Siodło (the Saddle) | Saddle | седловина (Saddle) | сідловина (Saddle) | السرج (Saddle) | Saddle | Saddle | Saddle | Saddle | | | | |
| rainforest | Regenwald | forêt tropicale | bosque lluvioso | foresta pluviale | floresta tropical | regenwoud | las deszczowy | yağmur ormanı | тропический лес | тропічний ліс | الغابة المطيرة | वर्षावन | hutan hujan | rừng mưa | ป่าฝน | | | | |
| heath / moorland | Heide / Moorland | bruyère / lande | brezal / páramo | brughiera / landa | urzal / charneca | heide / hoogveen | wrzosowiska | fundalık / turbalık | вересковые пустоши | вересові пустища | الخلنج / الأراضي الخلنجية | हीथ / मूरलैंड | semak belukar / padang | thạch nam / đồng hoang | ทุ่งเฮเทอร์ / ทุ่งมัวร์ | | | | |
| alpine (high) desert | alpine Wüste | désert alpin | desierto alpino | deserto alpino | deserto alpino | alpiene woestijn | pustynia wysokogórska | alpin çöl | альпийская пустыня | альпійська пустеля | الصحراء الألبية | अल्पाइन रेगिस्तान | gurun alpin | sa mạc núi cao | ทะเลทรายอัลไพน์ | | | | |
| Shira Plateau | Shira-Plateau | plateau de Shira | meseta de Shira | altopiano di Shira | planalto de Shira | Shira-plateau | płaskowyż Shira | Shira Platosu | плато Shira | плато Shira | هضبة Shira | Shira पठार | Dataran Tinggi Shira | cao nguyên Shira | ที่ราบสูง Shira | | | | |
| Barranco Valley | Barranco-Tal | vallée du Barranco | valle del Barranco | valle del Barranco | vale do Barranco | Barranco-vallei | dolina Barranco | Barranco Vadisi | долина Barranco | долина Barranco | وادي Barranco | Barranco घाटी | Lembah Barranco | thung lũng Barranco | หุบเขา Barranco | | | | |
| Northern Icefields | nördliche Eisfelder | champs de glace du nord | campos de hielo del norte | campi di ghiaccio settentrionali | campos de gelo do norte | noordelijke ijsvelden | północne pola lodowe | Kuzey Buz Alanları | северные ледяные поля | північні льодові поля | الحقول الجليدية الشمالية | उत्तरी बर्फ़ के मैदान | Ladang Es Utara | các cánh đồng băng phía bắc | ลานน้ำแข็งด้านเหนือ | | | | |
| Ngorongoro Crater | Ngorongoro-Krater | cratère du Ngorongoro | cráter del Ngorongoro | cratere di Ngorongoro | cratera de Ngorongoro | Ngorongoro-krater | krater Ngorongoro | Ngorongoro Krateri | кратер Ngorongoro | кратер Ngorongoro | فوهة Ngorongoro | Ngorongoro क्रेटर | Kawah Ngorongoro | miệng núi lửa Ngorongoro | ปล่องภูเขาไฟ Ngorongoro | | | | |
| Rift Valley | Rift Valley (Großer Grabenbruch) | vallée du Rift | valle del Rift | Rift Valley | vale do Rift | Riftvallei | Wielki Rów Afrykański | Rift Vadisi | Рифтовая долина (Великая рифтовая долина) | Рифтова долина (Велика рифтова долина) | الوادي المتصدع | रिफ़्ट घाटी (ग्रेट रिफ़्ट घाटी) | Lembah Rift | thung lũng Rift (Đại Thung lũng Rift) | หุบเขาทรุด (หุบเขาทรุดใหญ่) | | | | |
| Momella Lakes | Momella-Seen | lacs Momella | lagos Momella | laghi Momella | lagos Momella | Momella-meren | jeziora Momella | Momella gölleri | озёра Momella | озера Momella | بحيرات Momella | Momella झीलें | Danau Momella | các hồ Momella | ทะเลสาบ Momella | | | | |
| Materuni Waterfalls | Materuni-Wasserfälle | cascades de Materuni | cascadas de Materuni | cascate di Materuni | cascatas de Materuni | Materuni-watervallen | wodospady Materuni | Materuni şelaleleri | водопады Materuni | водоспади Materuni | شلالات Materuni | Materuni झरने | Air Terjun Materuni | thác Materuni | น้ำตก Materuni | | | | |
| park fees | Parkgebühren | droits du parc | tasas del parque | tasse del parco | taxas do parque | parkgelden | opłaty parkowe | park ücretleri | парковые сборы | паркові збори | رسوم المتنزهات | पार्क शुल्क | biaya taman nasional | phí vườn quốc gia | ค่าธรรมเนียมอุทยาน | | | | |
| entrance fees | Eintrittsgebühren | droits d'entrée | tasas de entrada | tasse d'ingresso | taxas de entrada | entreegelden | opłaty za wstęp | giriş ücretleri | входные сборы | вхідні збори | رسوم الدخول | प्रवेश शुल्क | biaya masuk | phí vào cổng | ค่าเข้า | | | | |
| camping fees | Campinggebühren | frais de camping | tasas de acampada | tasse di campeggio | taxas de camping | kampeergelden | opłaty campingowe | kamp ücretleri | сборы за кемпинг | збори за кемпінг | رسوم التخييم | कैंपिंग शुल्क | biaya berkemah | phí cắm trại | ค่าแคมป์ | | | | |
| rescue fees | Rettungsgebühren | frais de secours | tasas de rescate | tasse di soccorso | taxas de resgate | reddingskosten | opłaty ratownicze | kurtarma ücretleri | спасательные сборы | рятувальні збори | رسوم الإنقاذ | बचाव शुल्क | biaya penyelamatan | phí cứu hộ | ค่ากู้ภัย | | | | |
| VAT | MwSt. | TVA | IVA | IVA | IVA | btw | VAT | KDV | НДС | ПДВ | ضريبة القيمة المضافة | VAT | PPN | VAT | VAT | | | | |
| deposit | Anzahlung | acompte | depósito | acconto | sinal | aanbetaling | zaliczka | ön ödeme | предоплата | передоплата | دفعة مقدّمة | अग्रिम राशि | uang muka | tiền cọc, đặt cọc | เงินมัดจำ | | | | |
| tip / tipping | Trinkgeld | pourboire | propina | mancia | gorjeta | fooi | napiwek | bahşiş | чаевые | чайові | إكرامية / الإكراميات | टिप | tip | tiền tip | ทิป | | | | |
| safari | Safari | safari (m.) | safari (m.) | safari (m., invariable) | safári (m.) | safari (mv. safari’s) | safari (n., nieodm.) | safari (safariler) | сафари (ср., нескл.) | сафарі (с., невідм.) | سفاري (رحلات السفاري) | सफ़ारी (स्त्री.) | safari | safari | ซาฟารี | | | | |
| game drive | Pirschfahrt | safari en 4x4 (sortie de safari) | recorrido de safari | safari in fuoristrada (game drive) | safári de carro | wildrit (game drive) | safari samochodowe | safari turu, araçla safari | выезд на сафари | виїзд на сафарі | جولة سفاري بالسيارة | सफ़ारी ड्राइव | safari berkendara (game drive) | đi xe ngắm thú | นั่งรถชมสัตว์ | | | | |
| game viewing | Tierbeobachtung | observation des animaux | observación de fauna | avvistamento degli animali | observação de animais | wild spotten | obserwacja zwierząt | hayvan gözlemi | наблюдение за животными | спостереження за тваринами | مشاهدة الحيوانات | जानवर देखना | pengamatan satwa | ngắm thú | ชมสัตว์ | | | | |
| walking safari | Fußsafari | safari à pied | safari a pie | safari a piedi | safári a pé | wandelsafari | piesze safari | yürüyüş safarisi | пешее сафари | піше сафарі | سفاري سيرًا على الأقدام | पैदल सफ़ारी | safari jalan kaki | safari đi bộ | ซาฟารีเดินเท้า | | | | |
| the Big Five | die Big Five | les Big Five | los Big Five | i Big Five | os Big Five | de Big Five | Wielka Piątka | Büyük Beşli | «большая пятёрка» | «велика п’ятірка» | الخمسة الكبار | Big Five | Big Five | Big Five | บิ๊กไฟว์ | | | | |
| the great migration | die große Migration | la grande migration | la gran migración | la grande migrazione | a grande migração | de grote migratie | wielka migracja | Büyük Göç | Великая миграция | Велика міграція | الهجرة الكبرى | महान प्रवास | migrasi besar | cuộc đại di cư | การอพยพครั้งใหญ่ | | | | |
| wildebeest | Gnus | gnous | ñus | gnu (pl. gnu) | gnus | gnoes | gnu | gnu | антилопы гну | антилопи гну | حيوانات النو | वाइल्डबीस्ट | wildebeest | linh dương đầu bò | วิลเดอบีสต์ | | | | |
| pop-up roof | Hubdach | toit relevable | techo elevable | tetto apribile | teto elevável | klapdak | podnoszony dach | açılır tavan | поднимающаяся крыша | підйомний дах | سقف قابل للرفع | पॉप-अप छत | atap yang bisa dinaikkan | mui bật | หลังคาเปิดได้ | | | | |
| 4x4 (vehicle) | Geländewagen (4x4) | 4x4 | 4x4 | fuoristrada (4x4) | 4x4 | terreinwagen (4x4) | samochód terenowy (4x4) | 4x4 (arazi aracı) | внедорожник (4x4) | позашляховик (4x4) | رباعية الدفع (4x4) | 4x4 गाड़ी | 4x4 | xe 4x4 | รถ 4x4 | | | | |
| lodge / tented camp | Lodge / Zeltcamp | lodge / camp de toile | lodge / campamento de tiendas | lodge / campo tendato | lodge / acampamento de tendas | lodge / tentenkamp | lodge (lodge’a, lodge’ach) / obóz namiotowy | lodge (lodge’lar) / çadır kamp | лодж / палаточный лагерь | лодж / наметовий табір | نُزُل / مخيم خيام | लॉज / टेंटेड कैंप | lodge / kemah tenda | lodge / trại lều | ลอดจ์ / แคมป์เต็นท์ | | | | |
| campsite | Campingplatz | camping | camping | campeggio | área de camping | camping | pole namiotowe | kamp alanı | кемпинг | кемпінг | موقع التخييم | कैंपसाइट | perkemahan | khu cắm trại | ลานกางเต็นท์ | | | | |
| hut | Hütte | refuge | refugio | rifugio | abrigo | hut | schronisko | kulübe | хижина | хатина | كوخ | झोपड़ी | pondok | nhà nghỉ trên núi | กระท่อม | | | | |
| budget / mid-range / luxury | Budget / Mittelklasse / Luxus | économique / intermédiaire / luxe | económico / gama media / lujo | economico / di fascia media / di lusso | econômico / intermediário / luxo | budget / middenklasse / luxe | budżetowy / średni standard / luksusowy | ekonomik / orta sınıf / lüks | эконом / стандарт / люкс | економ / стандарт / люкс | اقتصادي / متوسط / فاخر | बजट / मिड-रेंज / लग्ज़री | hemat / menengah / mewah | tiết kiệm / tầm trung / cao cấp | ประหยัด / ระดับกลาง / หรูหรา | | | | |
| duffel bag | Reisetasche | sac de voyage | bolsa de viaje | borsone | bolsa de viagem | plunjezak | torba podróżna | seyahat çantası | дорожная сумка | дорожня сумка | حقيبة سفر قماشية | डफ़ल बैग | tas duffel | túi duffel | กระเป๋าดัฟเฟิล | | | | |
| daypack | Tagesrucksack | sac à dos de journée | mochila de día | zaino da giornata | mochila de dia | dagrugzak | plecak dzienny | günlük sırt çantası | дневной рюкзак | денний рюкзак | حقيبة ظهر يومية | डे-पैक | ransel harian | ba lô nhỏ | เป้สะพายหลังใบเล็ก | | | | |
| head torch | Stirnlampe | lampe frontale | linterna frontal | lampada frontale | lanterna de cabeça | hoofdlamp | latarka czołowa (czołówka) | kafa lambası | налобный фонарь | налобний ліхтарик | مصباح رأس | हेड टॉर्च | senter kepala | đèn pin đội đầu | ไฟฉายคาดหัว | | | | |
| trekking poles | Trekkingstöcke | bâtons de randonnée | bastones de trekking | bastoncini da trekking | bastões de caminhada | wandelstokken | kijki trekkingowe | trekking batonu | треккинговые палки | трекінгові палиці | عصي المشي | ट्रेकिंग पोल | tongkat trekking | gậy trekking | ไม้เท้าเดินป่า | | | | |
| gaiters | Gamaschen | guêtres | polainas | ghette | polainas | beenkappen | stuptuty | tozluk | гамаши | гамаші | واقيات الساق | गेटर | gaiter | gaiter (xà cạp) | ปลอกหุ้มขา (เกเตอร์) | | | | |
| packing list | Packliste | liste de bagages | lista de equipaje | cosa mettere in valigia, lista dell'attrezzatura | lista do que levar | paklijst | lista rzeczy | eşya listesi | список вещей | список речей | قائمة الأمتعة | सामान की सूची | daftar perlengkapan | danh sách đồ cần mang | รายการของที่ต้องเตรียม | | | | |
| day trip | Tagesausflug | excursion d'une journée | excursión de un día | escursione giornaliera | passeio de um dia | dagtocht | wycieczka jednodniowa | günübirlik gezi | однодневная экскурсия | одноденна екскурсія | رحلة يوم واحد | एक दिन की सैर | wisata sehari | tour trong ngày | ทริปไปเช้าเย็นกลับ, ทริปวันเดียว | | | | |
| pick-up / drop-off | Abholung / Rückfahrt | prise en charge / dépose | recogida / regreso | prelievo / rientro | busca / retorno | ophalen / terugbrengen | odbiór / odwiezienie | otelden alma / bırakma | встреча / трансфер обратно | зустріч / трансфер назад | الاستقبال / التوصيل | पिक-अप / ड्रॉप | penjemputan / pengantaran | đón / trả khách | รับ / ส่ง | | | | |
| e-mail | E-Mail | e-mail | correo electrónico | e-mail | e-mail | e-mail | e-mail | e-posta | электронная почта (эл. почта) | електронна пошта (ел. пошта) | البريد الإلكتروني | ईमेल | email | email | อีเมล | | | | |

## Numbers, units and times

Numbers in the long texts are prose, so they follow the locale the way `Intl.NumberFormat`
writes them on the same page (the fact tables use `Intl`). Units stay metric with the
English imperial value in brackets where the English has one.

| | en | de | fr | es | it | pt | nl | pl | tr | ru | uk | ar | hi | id | vi | th |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Thousands | 5,895 m | 5.895 m | 5 895 m (narrow no-break space U+202F) | 5895 m, but 14.763 km² (no separator below 10 000) | 5895 m, but 14.763 km² (as es) | 5.895 m | 5.895 m | 5895 m, but 14 763 km² (no-break space U+00A0, no separator below 10 000) | 5.895 m | 5 895 м (no-break space U+00A0) | 5 895 м (as ru) | 5,895 م (Western digits, comma) | 5,895 मीटर; Indian grouping from a lakh: 2,00,000 | 5.895 m | 5.895 m | 5,895 เมตร |
| Decimals | 19.2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 km | 19,2 км | 19,2 км | 19.2 كم | 19.2 किमी | 19,2 km | 19,2 km | 19.2 กม. |
| Ranges | 4–5 hours | 4–5 Stunden | 4 à 5 heures | de 4 a 5 horas | 4–5 ore, da 4 a 5 ore | 4 a 5 horas, de 4 a 5 horas | 4 à 5 uur, 4–5 uur | 4–5 godzin | 4–5 saat | 4–5 часов | 4–5 годин | من 4 إلى 5 ساعات (in words, no dash) | 4–5 घंटे | 4–5 jam | 4–5 giờ | 4–5 ชั่วโมง |
| Percent | 10% | 10 % | 10 % | 10 % | 10% | 10% | 10% | 10% | %10 | 10 % | 10% | 10% | 10% | 10% | 10% | 10% |
| Prices | USD 1,905 | 1.905 USD | 1 905 USD | 1905 USD | 1905 USD | USD 1.905 | USD 1.905 | 1905 USD | USD 1.905 | 1 905 USD | 1 905 USD | 1,905 USD | USD 1,905 | USD 1.905 | 1.905 USD | USD 1,905 |
| Clock | 08:00, 11 pm | 8:00 Uhr, 23 Uhr | 8 h, 23 h | las 8:00, las 23:00 | alle 8:00, alle 23:00 | às 8h, às 23h | om 8.00 uur, om 23.00 uur | o 8:00, o 23:00 | 08:00, 23:00 | в 8:00, в 23:00 | о 8:00, о 23:00 | 8:00 صباحًا، 11:00 ليلًا | सुबह 8 बजे, रात 11 बजे | pukul 08.00, pukul 23.00 | 8:00, 23:00 | 08:00 น., 23:00 น. |
| Units | m, km, km², kg (lb), ft | same, space before the unit | same | same | same | same | same | same; stóp, funty/funtów for ft, lb | same; ft, lb, mil | м, км, км², кг; футов, фунтов | м, км, км², кг; футів, фунтів | م، كم، كم²، كغ؛ قدم، رطل، ميل | मीटर, किमी, वर्ग किमी, किलो; फ़ीट, पाउंड, मील | same; kaki, lb, mil | same; ft, lb, dặm | เมตร, กม., ตร.กม., กก.; ฟุต, ปอนด์, ไมล์ |

- Metres, kilometres, square kilometres and kilograms keep their symbols (m, km, km², kg).
  Write out "metres" only when English does.
- Prices are US dollars. Write the ISO code `USD` after the number in de, fr, es, it, pl, ru,
  uk, ar and vi, and before it in pt, nl, tr, hi, id and th, where the currency comes first.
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
- A price, altitude or time that differs from the English is a bug, even if it looks more
  plausible. Questions about doubtful facts belong in `docs/content-questions.md`.
- The URLs, e-mail addresses and the list syntax (`- ` at the start of a line, a blank line
  between paragraphs, `[label](https://…)` links) stay as they are; translate only the link
  label.
