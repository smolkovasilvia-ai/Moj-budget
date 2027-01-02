WORK QUEEN (predtým Work Bitch)
WORK BITCH v15 FINAL — TRAVEL HUB

Nahraj všetkých 7 súborov priamo do koreňa GitHub repozitára a nahraď nimi staré.

Novinky v15:
- Travel Hub: aktívne, plánované a archivované výlety
- aktívny Travel Mode sa ovláda cez ✈️ pill vpravo hore
- upravenie, ukončenie, reaktivácia a bezpečné vymazanie výletu
- archivované výlety sú defaultne iba na čítanie
- všetky travel výdavky sa dajú znovu otvoriť, upraviť a uložiť
- tvoje travel výdavky sa obojsmerne synchronizujú s bežným budgetom
- partnerove travel výdavky nikdy nevstupujú do tvojho budgetu
- nové grafické vyrovnanie spoločných výdavkov Ty vs. Partner
- svetlozelený stĺpec = menej zaplatené, svetločervený = viac zaplatené
- presné sumy, rozdiel, 50:50 podiel a finálna suma na vyrovnanie
- prepínač Spoločné / Všetky travel výdavky
- Travel Wrapped a Travel Excel/PDF report
- Travel tagy sa pri archivácii prestanú ponúkať pri novom výdavku, história zostáva

Dáta ostávajú v rovnakom localStorage (mb-v8). Existujúce travel dáta sa pri načítaní migrujú.

v15.1 — opravy (dáta ostávajú v mb-v8, formát sa nemení):
- import JSON zálohy spustí migrácie a appku znovu načíta
- tlačidlo „Predvolený“ pri príjme funguje
- ochrana pri plnom úložisku (najprv sa uvoľnia staré zálohy, potom upozornenie)
- skryté fixné kategórie sa nezapočítavajú
- ťuknutie na kategóriu otvorí detail, dlhé podržanie ju upraví
- úprava / zmazanie prepojeného výdavku sa prejaví aj vo výlete
- apostrof v tagoch a poznámkach už nerozbije tlačidlá
- graf funguje aj na starších iPhonoch, opravené preklepy a PDF šablóna
- Under Control = celkové variabilné výdavky pod súčtom limitov

v15.2:
- automatické zálohy sú v samostatnom kľúči mb-v8-snapshots, hlavné dáta sa ukladajú vždy prvé
- import zálohy sa dá vrátiť cez Posledné zálohy
- ročný PDF a Excel report so súhrnom za celý rok a prehľadom po mesiacoch
- reporty ukazujú sumy aj pri zapnutom Privacy mode
- CSV: fixné a odložené položky, podkategória, mood, výlet; oddeľovač ; a desatinná čiarka

Detská appka „Mami, nudím sa!“ je v priečinku mami/.

v16 — nový vzhľad (všetky funkcie a dáta zachované, kľúč mb-v8 bez zmeny):
- nové spodné menu: Domov · Prehľad · + · Ciele · Profil
- Domov: „Dnes môžeš minúť“, kategórie ako dlaždice s krúžkami, fixné výdavky zbalené, séria dní bez výdavku
- nový výdavok: veľká suma, kategórie ako ikony, detaily pod „Viac možností“
- Prehľad: kompaktné záložky, „Vedela si, že…“ karty
- Ciele: Wishlist, Výzvy (vyzdvihnutie XP jedným ťuknutím) a Výlety na jednom mieste
- Profil: nastavenia rozdelené do podstránok

v17 — chytré funkcie (Profil → Chytré funkcie):
- Koľko hodín práce to stojí: pri novom výdavku a vo Wishliste
- Zapisovanie platieb Apple Pay: Skratky skopírujú sumu a obchod, v appke „📋 Vložiť platbu zo schránky“;
  v Safari funguje aj odkaz ?amount=12.50&merchant=Lidl
- Pauza pred kúpou (predvolene 48 h) a počítadlo „Nekúpené = zarobené“
- Wrapped ako obrázok 9:16 na Instagram (Prehľad → Wrapped → Zdieľať)
Nové údaje: workHoursMonth, showWorkHours, wishPauseHours, autoCapture, notBought; existujúce dáta bez zmeny.

=== v18 ===
- Nové logo Money Ring (logo.svg, icon-192/512.png).
- Prehľad: skóre Finančného zdravia 0–100 (sporenie, rozpočet, vankúš, dlhy, predplatné) s tipmi.
- Ciele > 🛡️ Istota:
  - Finančný vankúš (na koľko mesiacov vydržíš bez príjmu).
  - Predplatné radar (automatická detekcia, upozornenie pred platbou a koncom skúšobnej verzie, zrušenie = ročná úspora do počítadla).
  - Dlhy (deň finančnej slobody, snehová guľa/lavína, extra splátka a ušetrené úroky).
- Domov: 🛑 SOS nákup (30 s dýchanie, hodiny práce, hodnota o 10 rokov, nekúpim/wishlist/kúpim), odpočet do výplaty, upozornenia na predplatné.
- Pri zadávaní výdavku: „Budúca ty“ – hodnota sumy o 10 rokov pri 7 %.
- Profil > Chytré funkcie: deň výplaty, zapnutie Budúcej ty.
- Nové údaje: subs, subIgnore, debts, debtExtra, debtMethod, cushion, payday, showFuture (kľúč mb-v8 nezmenený).

=== v19 ===
- Ciele > 💑 Pár: spoločný rozpočet pre pár.
  - Kto platil, pomer (aj podľa príjmov), kto komu dlží, vyrovnanie.
  - Synchronizácia cez kód v správe, bez servera. Zlúčenie podľa id, novšia zmena vyhráva.
- Prehľad: 📸 zdieľanie skóre ako obrázok 1080×1920 (bez súm).
- Prehľad: 📈 Moja inflácia (posledné 3 mesiace vs. pred rokom alebo predošlý štvrťrok; kategórie aj opakované nákupy).
- 🗓️ Týždenné zhrnutie: automaticky v prvý deň nového týždňa (vypínateľné v Chytrých funkciách), aj tlačidlo v Prehľade.
- Nové údaje: couple, weeklyAuto, lastWeekly (kľúč mb-v8 nezmenený).

=== v20 ===
- Nový Domov: osobný pozdrav podľa dennej doby a dňa (výplata, piatok, pondelok, koniec mesiaca). Na meno sa ťukne.
- Stories ako na Instagrame: Dnes, Týždeň, Skóre, Výzvy, Wishlist, Istota, Pár, SOS.
- „Dnes“ = celoobrazovkový príbeh: citát, tip dňa, tvoj deň, tvoj cieľ.
- Citát dňa podľa tónu (Sweet/Boss/Bitch) – ďalší citát, poslať kamoške.
- Preteky s mesiacom: koľko mesiaca ubehlo vs. koľko rozpočtu je minuté, s vtipným komentárom.
- Hlavný údaj na Domove je pomenovaný podľa tónu.
- Nové údaje: userName, storySeen (kľúč mb-v8 nezmenený).

=== v21 ===
- Bočné menu (☰ vľavo hore):
  - SOS nákup a Dnešná dávka.
  - Prehľad (Súhrn, Kalendár, Výdavky, Tagy, Wrapped, Týždeň).
  - Ciele, Istota, Pár.
  - Všetky stránky Profilu.
- Čistejší Domov:
  - Pozdrav s jedným krúžkom „Dnes“; rad stories je presunutý do menu.
  - Kompaktný citát, skrytá textová hláška v hlavnej karte.
  - Výplata ako čip, preteky s mesiacom s krátkym štítkom.

=== v22 ===
- Premenované na Work Queen: názov na ploche, manifest, hlavička, PDF, obrázky na zdieľanie, súbory exportu.
- Ikony premenované na icon-queen-192/512.png, aby si ich telefóny načítali nanovo. Cache SW: work-queen-v24.
- Údaje ostávajú v mb-v8, nič sa nestratí.

=== v23 ===
- Úvodný sprievodca pre nových používateľov.
  - Kroky: meno, príjem, výplata, tón, kategórie, pravidelné platby.
  - Existujúcim používateľom s dátami sa nezobrazí. Dá sa spustiť znova v Chytrých funkciách.
- Pripomienka zálohy raz za 7 dní na Domove. Zálohovať = zdieľanie súboru (iCloud/Súbory), inak stiahnutie.
- Domov: Príjem/Minuté/Odložené sa rozbalí ťuknutím.
- Odznaky (18) v Profile a v menu. Za 3/6/10 odznakov sa odomknú motívy Levanduľa, Champagne, Cherry.
- Výzva s kamoškami: rebríček dní bez míňania cez kód v správe (bez servera).
- privacy.html: pracovná verzia zásad ochrany súkromia, odkaz v Profil › Súkromie.

=== v24 (návrh, zatiaľ len vo vývojovej vetve) ===
- Jemné doladenie pôvodného vzhľadu:
  - rámiky kariet, nadpis „Tvoj mesiac“, štítok „Citát dňa“;
  - zaoblené prepínače, matná horná a spodná lišta, viac miesta medzi sekciami.
- Obsahové prečistenie:
  - Domov: Zostatok a Koniec mesiaca sú pod „Detaily“, logo z karty preč.
  - Prehľad: tlačidlo Týždeň preč (je v menu); TOP kategórie, zmeny, prečo míňam, vývoj a inflácia sú pod „Ďalšie analýzy“; skóre ukazuje 1 tip.

=== v25 ===
- Tmavý režim: vedľajšie tlačidlá a motívy majú tmavé pozadie (premenné --btnBg/--btnBg2), opravené kontrasty štítkov, menu, story a sprievodcu.
- „Nekúpené = zarobené (tzv. girl math 😛)“.
- Výzvy:
  - 48 výziev (12 sezónnych). Každý nový mesiac appka vyberie 5: 1–2 sezónne, zvyšok rotuje bez opakovania z minulého mesiaca.
  - Ostatné sú v knižnici, mimosezónne sa v nej neukazujú.
  - Existujúce mesiace ostali bez zmeny.
- Profil › Dáta › Začať odznova: vymaže výdavky, wishlist, výzvy, výlety, Istotu, Pár a odznaky. Kategórie a nastavenia ostanú. Predtým sa uloží automatická záloha.

=== v26 ===
- Prednastavené kategórie pre nové používateľky sú všeobecné (fixné 0 €, variabilné orientačné limity) a predvolený príjem je 1500 €.
- Uložené údaje existujúcich používateliek sa nemenia.

=== v27 ===
- Pri každej kategórii v Profil › Rozpočet a kategórie je tlačidlo 🗑. Kategóriu s výdavkami ide zmazať s presunom výdavkov do inej kategórie, alebo ju len skryť. Pred zmazaním sa robí záloha.

=== v28 ===
- Podržaním prsta na fixnom výdavku sa dá upraviť jeho suma len pre zobrazený mesiac (uložené v months[mesiac].fixAmt). Ďalší mesiac platí znova prednastavená suma. Upravené položky majú značku ✎.
- Text „Čaká na odloženie“ je teraz „Čaká na odloženie / zaplatenie“.

=== v29 ===
- Fixné výdavky majú 3 druhy (c.bucket): spent = 🔁 automatická platba, pay = ✅ platba s checkboxom a dňom splatnosti (c.due), saved = 🐷 odkladanie.
- Pri prvom spustení sa Sociálka a Zdravotka preklopia na „pay“ (s.mig29).
- Nezaplatené platby sú rezervované v pending(); po zaplatení sa rátajú do minutých.
- Pripomienky platieb: karta „Na zaplatenie“ 3 dni pred splatnosťou a po nej. Export do kalendára (.ics, mesačne, upozornenie deň vopred a v deň splatnosti).
- Nový mesačný box: názov mesiaca, „Na míňanie ti ostáva“ (variabilné limity mínus minuté), odporúčaný denný výdavok dailyRec(), Príjem/Fixné/Odložené, čakajúce položky.
- V Detailoch je rozdelenie príjmu v %. Minulé mesiace ukazujú „Ušetrené v [mesiaci]“.
- Percentá variabilných kategórií na dlaždiciach a v správe kategórií.
- Odhad dôvodu nákupu (moodGuess) podľa histórie (s.moodMem), poznámky, kategórie a času; nový dôvod 🎀 Darček; prepínač s.autoMood. Opravený výber dôvodu, ktorý sa predtým neukladal.
- Odstránená „Budúca ty“ (o 10 rokov). Pri sume ostal len „≈ X h práce“.

=== v31 ===
- Rozpočtové obdobie (s.periodMode 'cal'|'pay', s.payday): od výplaty do výplaty, napríklad 15. 1. – 14. 2. = „Január 2027“. Kľúč obdobia je mesiac, v ktorom prišla výplata. Pri výplate 29.–31. sa v kratšom mesiaci začne posledným dňom. Pri zmene sa výdavky preradia podľa dátumu (rebucket) a pred tým sa uloží záloha.
- K(d) je keyOf obdobia. Aktuálne zobrazené obdobie je cur (1. deň mesiaca obdobia). Dni obdobia dávajú pDay/pDate/pIdx/periodLen.
- Variabilné výdavky (s.varMode 'eur'|'pct'): pri percentách L(c) = voľný cash × c.pct / súčet. Pri pridaní alebo zmene percent sa ostatné pomerne upravia.
- Príjem: úprava len pre obdobie alebo natrvalo. Jednorazové príjmy months[k].extra: dest spend, free alebo save.
- Jednotný formulár kategórie catForm (nová aj upravovaná).
- Text na Domove „Do najbližšej výplaty ti ostáva“ (pri kalendárnom mesiaci „Do konca mesiaca ti ostáva“).

=== v32 ===
- Kasičky: priebežný zostatok každej odkladacej položky (potBal). Tvoria ho počiatočný stav, odškrtnuté mesiace, jednorazové príjmy do kasičky a vklady/výbery (s.potTx). Kasičky môžu mať cieľ a termín.
- Pri odškrtnutí Zaplatené/Odložené sa appka pýta na skutočnú sumu (uloží sa ako suma len pre to obdobie). Dá sa vypnúť: s.confirmAmt.
- Kontrola účtu: porovná očakávaný a skutočný stav bežného účtu (months[k].acct). Automatické platby s dňom splatnosti sa rátajú až po splatnosti. Na Domove pripomína raz týždenne.
- Po uložení výdavku sa ukáže, koľko v kategórii ostáva alebo o koľko je prekročená.
- Návrhy limitov z priemeru posledných 3 období (v Prehľade › Obdobie a vo formulári kategórie).
- Percentuálny režim: strop na míňanie (s.pctCap). Zvyšok ide do automatickej kasičky 🤖 Auto-sporenie (kategória s auto:true).
- Večerná pripomienka do kalendára (.ics, denne).
- Prehľad › Obdobie: súhrn obdobia, kategórie oproti minulému obdobiu, fixné, kasičky.
- Hravá zóna (bočné menu): stories, level, preteky, odznaky, výzvy, kamošky a pár (beta). Z Domova zmizli stories a preteky.
- Moja inflácia odstránená.
- Na Domove je tlačidlo „Vložiť platbu z Apple Pay“ (schránka zo Skratiek).

=== v33 (zo simulácie 6 týždňov používania) ===
- Domov ukazuje reálny zostatok: menšie z (limity − minuté) a (príjem − fixné − odložené − minuté). Keď sú limity vyššie než voľné peniaze, zobrazí sa upozornenie a tlačidlo „Zladiť limity“ (fitLimits).
- Vyrovnanie minulého obdobia (carryHTML): mínus pokryť z kasičky (najviac jej zostatok, zvyšok sa odpočíta), odpočítať z tohto obdobia, alebo ignorovať. Prebytok: do kasičky alebo k míňaniu.
- Presun peňazí medzi kategóriami len pre toto obdobie (M().varAdj), tlačidlo v detaile kategórie.
- Peňažná akadémia: 15 krátkych lekcií s vlastnými číslami, lekcia týždňa na Domove, s.learn.
- Orientačné limity pre 1 osobu vo formulári kategórie (BENCH).
- Opravy: odhad konca obdobia (projection) – bez dvojitého rátania odloženého, s prihliadnutím na plán na začiatku obdobia; vankúš ráta aj kasičku Rezerva (alebo kasičky označené ako vankúš); kontrola účtu ráta výbery a vklady kasičiek; porovnanie v Prehľade › Obdobie k rovnakému dňu minulého obdobia; príjem z úvodného sprievodcu sa zapíše aj do už vytvorených mesiacov.

=== v34 ===
- Ročné výdavky (openSeason): Vianoce, dovolenka, auto, oslavy, poplatky → kasičky s mesačnou sumou. Ponúkne sa po úvodnom sprievodcovi, v Kasičkách a v menu.
- Zapísať jedným ťuknutím (frequentExp): opakované výdavky za 75 dní. Pri rovnakej sume sa zapíšu hneď (s tlačidlom Späť), pri rôznej sa otvorí formulár.
- Nákupný zoznam (s.shop, s.shopMem): odhad ceny, porovnanie so zostatkom v Potravinách, „Nakúpené“ → výdavok.
- Číslo na ikone appky (s.badgeOn, Badging API): koľko môžeš dnes minúť.
- Zhrnutie obdobia (openRecap, s.recapSeen): karta na Domove po skončení obdobia, 3 tipy, zdieľanie.
- Import výpisu z banky (CSV): nájde nezapísané výdavky (duplicitu určuje rovnaká suma ±3 dni), fixné platby preskočí a kategóriu odhadne podľa obchodníka.

=== v35 ===
- Nákupný zoznam s cenníkom PRICES: ~150 položiek potravín a drogérie, orientačné bežné ceny v SR (úroveň Lidl/Kaufland). Cenu mlieka, masla, vajec, chleba, kuracích pŕs a zemiakov podložili slovenské zdroje z 2026, ostatné sú odborný odhad.
- Rozumie množstvám: „2x mlieko“, „10 rožkov“, „zemiaky 2 kg“, „šunka 20 dkg“, „3 banány“ (prepočet na kg), „20 vajec“ (2 balenia).
- Výber obchodu (Tesco +6 %, Billa +12 %, COOP/večierka +18 %), vlastné ceny sa pamätajú (s.shopMem), odhady sa učia z bločkov (s.shopRatio).
- Pri „Nakúpené“ sa nákup rozdelí na Potraviny a Drogériu podľa odhadu; odškrtnuté položky idú preč, ostatné ostávajú.
- Testy: t19 (nákupný zoznam, ručné prepočty), t20 (náhodné dáta, 6 nastavení, kontrola všetkých bilancií).
- v35b: návrhy pri písaní ponúkajú aj tvoje vlastné položky (⭐, s.shopHist). Bežné veci sú prvé (POP), pri 2–3 písmenách sa hľadá len od začiatku slova, dlhé názvy sa zalamujú. Test t21 píše na iPhone klávesnici (40 kontrol).

=== v36 ===
- Návrhy pri písaní sa učia od každej používateľky zvlášť (s.shopFreq v jej telefóne): čo kupuje často a nedávno, ide dopredu. Staré nákupy sa postupne zabúdajú (polčas 60 dní). Test t22.

=== v37 ===
- Spoľahlivá aktualizácia: sw.js načítava index.html s cache:'no-cache', registrácia s updateViaCache:'none'. Pri návrate appky z pozadia sa kontroluje nová verzia a po prepnutí sa stránka sama obnoví s hláškou „Appka aktualizovaná“.
- Profil › Dáta: tlačidlo „Skontrolovať aktualizáciu“ (APP_VER). Test t23.
