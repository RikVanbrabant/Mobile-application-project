# Strandmaatje

**Samen vermiste kinderen terugvinden aan de Belgische kust.**

Een ouder meldt een vermist kind, en iedereen in dezelfde kustgemeente ziet de melding en kan laten weten dat hij het kind gezien heeft. Redders kunnen melden dat het kind veilig op hun post is. Project voor Mobile Applications (UCLL), gebouwd op de UCLL-boilerplate (Expo SDK 52, React Native, Expo Router, Zustand) met Supabase als backend.

- **Android-app (.apk):** [download bij de releases](https://github.com/RikVanbrabant/Mobile-application-project/releases/latest)
- **Live PWA:** https://strandmaatje.vercel.app/
- **Versie:** 2.0.0 (opdracht 2: native Android-app)
- **Student:** Rik Vanbrabant

---

## Testaccounts

| Rol | E-mail | Wachtwoord | Wat deze rol extra kan |
| --- | --- | --- | --- |
| Bezoeker | `marina@gmail.com` | `wachtwoord123` | Meldingen zien, zelf melden, "Ik heb dit kind gezien" |
| Redder | `jef@gmail.com` | `wachtwoord123` | Ook: "Kind is bij onze redderspost", reacties lezen en meldingen afsluiten in de eigen gemeente |
| Admin | `rik@gmail.com` | `wachtwoord123` | Ook: alle reacties lezen, elke melding afsluiten of verwijderen (misbruik) |

Alle testaccounts staan in **Koksijde**. Daar staat de voorbeeldmelding van Lotte (6 jaar). Een nieuw account via **Account maken** is altijd een bezoeker. Alleen een beheerder kan iemand redder of admin maken, en niemand kan zijn eigen rol wijzigen.

---

## Wat de app kan

| Scherm | Wat je er doet |
| --- | --- |
| **Start** | Je kustgemeente kiezen (lijst die van onder openschuift) en de actieve meldingen van die gemeente zien |
| **Kind vermist melden** | In twee korte stappen: *wie?* (naam, leeftijd, geslacht, kleding, optionele foto) en *waar?* (gemeente, ter hoogte van, laatst gezien) |
| **Melding actief** (voor de ouder) | Timer, de melding, live reacties van anderen, "… is gevonden" en "Bel 112" |
| **Heb je dit kind gezien?** (voor anderen) | De melding met foto, "Ik heb dit kind gezien", voor redders "Kind is bij onze redderspost" |
| **Meldingen** | Je eigen actieve meldingen |
| **Instellingen** | Naam, kustgemeente, thema (Systeem/Licht/Donker), je rol en afmelden |

Wat je ziet, hangt af van je **rol** en van **wie je bent voor een melding**: de ouder die meldde krijgt "Melding actief", alle anderen "Heb je dit kind gezien?". Alle regels staan ook in de database (Row Level Security), niet alleen in de app.

---

## Native features

### 1. Camera en foto-upload (verplichte native feature)

Bij het melden kan de ouder een foto van het kind toevoegen. Ze neemt die met de **camera** of kiest ze uit de **galerij** van het toestel (`expo-image-picker`). De foto gaat naar een **privé**-bucket in Supabase Storage. Alleen ingelogde gebruikers kunnen ze zien, via links die na een uur vervallen. Is het kind gevonden, dan wordt de foto verwijderd.

**Zo test je het** (op de .apk of in Expo Go op een Android-toestel of -emulator):

1. Log in als `marina@gmail.com` en tik op **Kind vermist melden**.
2. Tik op **Neem foto**. Android vraagt toestemming voor de camera: kies **Toestaan** en neem een foto. De foto verschijnt als voorbeeld.
3. Tik op **Foto verwijderen** en daarna op **Kies uit galerij**. De fotokiezer van Android opent (die heeft geen toestemming nodig). Kies een foto.
4. Vul de rest in, ga naar **Volgende** en tik op **Melding versturen**. De foto staat op het scherm "Melding actief" en in de lijst op het startscherm van die gemeente.
5. Tik op **… is gevonden** en dan op **Ja, gevonden**. De melding en de foto zijn weg.
6. Weiger je de camera, dan zie je: "Geef Strandmaatje toegang tot je camera of foto's in de instellingen van je toestel."

Tip voor de emulator: de galerij is daar leeg. Neem eerst een foto met de app **Camera** van de emulator.

### 2. Settings takeover: thema (licht en donker)

In **Instellingen → Weergave** kies je **Systeem**, **Licht** of **Donker**. De hele app wisselt meteen van kleuren. Met **Systeem** volgt de app de instelling van je toestel. De keuze wordt op het toestel bewaard.

**Zo test je het:** kies **Donker** en sluit de app. Open ze opnieuw: ze is nog steeds donker. Kies dan **Systeem** en zet op je toestel het donkere thema aan of uit (**Instellingen → Display → Dark theme**). De app wisselt mee.

---

## Instellingenscherm

Tab **Instellingen** onderaan:

- **Account:** je e-mailadres en je rol (Bezoeker, Redder of Admin)
- **Naam:** je naam wijzigen en opslaan
- **Kustgemeente:** dezelfde lijst als op het startscherm
- **Weergave:** het thema
- **Afmelden**

---

## ADF en agents

De `.ADF`-map beschrijft de app voor een AI-codeerassistent, in drie delen:

| Map | Inhoud |
| --- | --- |
| [`.ADF/features/`](.ADF/features/) | Alle features (F00–F06), met de exacte Nederlandse teksten, wie wat mag per rol, en de status |
| [`.ADF/develop/`](.ADF/develop/) | De regels om de code te schrijven: mappenstructuur, één ding per bestand, de lagen route → component → store → service, TypeScript zonder `as`, de componenten, stijlen en de stijlgids, Supabase en de technische beslissingen |
| [`.ADF/tests/`](.ADF/tests/) | Hoe de app getest wordt: de regels voor de Cypress-tests, per feature de testgevallen, en een checklist voor de native features op Android |

De Cypress-tests zelf staan in `cypress/e2e/` (51 tests, één spec per feature).

---

## Consistente UX en UI

- Alle schermen zijn gebouwd met dezelfde basiscomponenten (`src/components/primitives`) en app-componenten.
- Kleuren en lettertypes komen uit één stijlgids (`src/theme`), met een licht en een donker palet: zandkleurige achtergrond, oranjerood voor dringende acties ("Kind vermist melden", "Ik heb dit kind gezien"), zeeblauw voor gewone acties, en groen voor "veilig bij de post".
- Titels in Bricolage Grotesque, tekst in DM Sans.
- De belangrijkste knop staat onderaan in de duimzone. Elk veld heeft voorbeeldtekst, en elke fout een korte Nederlandse uitleg.

---

## De Android-app installeren

1. Download `Strandmaatje-2.0.0.apk` bij de [releases](https://github.com/RikVanbrabant/Mobile-application-project/releases/latest).
2. **Op een Android-gsm:** open het bestand en sta "installeren uit onbekende bronnen" toe als Android dat vraagt.
   **Op de Android-emulator:** sleep het .apk-bestand op het scherm van de emulator.
3. Open **Strandmaatje** en log in met een testaccount.

Er is geen iOS-versie. Op een iPhone kan je de PWA gebruiken: https://strandmaatje.vercel.app/

---

## Lokaal starten

```bash
git clone https://github.com/RikVanbrabant/Mobile-application-project.git
cd Mobile-application-project
npm install
```

Maak in de hoofdmap een bestand `.env`. Dat staat bewust niet op GitHub:

```
EXPO_PUBLIC_SUPABASE_URL=https://aemnatxmzjxbgywtpskj.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_fYrH1qhnDUW85XA6vKPEwA_H2ex-eIP
```

Dit is de *publishable* key: die mag in de app staan, want wat elke gebruiker mag lezen en schrijven, bepalen de RLS-regels in de database.

- **Web:** `npx expo start --web`
- **Android-emulator:** start een emulator in Android Studio, dan `npx expo start` en druk op `a` (Expo Go voor SDK 52 wordt vanzelf geïnstalleerd).

## Testen

1. Start de app op het web (`npx expo start --web`) en wacht tot ze geladen is.
2. In een tweede terminal: `npm run cypress:run` (alle tests) of `npm run cypress:open` (interactief).
3. De native features test je met de checklist in [`.ADF/tests/manual-android.md`](.ADF/tests/manual-android.md).

## Build en deploy

- **Android (.apk):** met EAS, `eas build -p android --profile preview`. De Supabase-variabelen staan in de EAS-omgeving `preview`.
- **PWA:** Vercel bouwt automatisch bij elke push naar `main` (`npx expo export -p web`, map `dist/`).

## Backend (Supabase)

- **Tabellen:** `profiles` (naam, kustgemeente, rol), `reports` (meldingen), `sightings` (reacties "gezien" en "bij onze post").
- **Storage:** privé-bucket `report-photos` voor de foto's.
- **Realtime** voor nieuwe reacties.
- Alle rechten per rol staan in **Row Level Security**-policies.
- Het gratis project pauzeert na een week zonder gebruik: werkt inloggen niet, dan moet het project in het Supabase-dashboard hervat worden ("Resume").

---

## Release notes

### 2.0.0 (opdracht 2: native Android-app)

- Android-app (.apk) gebouwd met EAS.
- Kustgemeente kiezen en de echte meldingen van die gemeente zien.
- Kind vermist melden in twee stappen, met validatie.
- Native feature: foto van het kind met de camera of uit de galerij, privé opgeslagen en verwijderd zodra het kind gevonden is.
- "Ik heb dit kind gezien" voor iedereen, "Kind is bij onze redderspost" voor redders, met live reacties voor de ouder.
- Scherm "Melding actief" voor de ouder, met "Gevonden".
- Redders sluiten meldingen in hun gemeente af, admins mogen elke melding afsluiten of verwijderen.
- Tab "Meldingen" met je eigen meldingen.
- Instellingenscherm met naam, gemeente, rol, afmelden en thema (licht, donker of systeem).
- `.ADF` met features, develop en tests, en 51 Cypress-tests.

### 1.0.0 (opdracht 1: PWA)

- Inloggen, registreren en afmelden met Supabase.
- Rollen admin, redder en bezoeker.
- Startscherm en scherm "Wat anderen zien" volgens de mockups.
- Installeerbare PWA op Vercel.

---

## Idee van de app

### Het probleem

In juli 2026 registreerden de kustredders 377 verloren gelopen kinderen tussen 0 en 12 jaar aan de Belgische kust ([VRT NWS](https://www.vrt.be/vrtnws/nl/2026/08/03/drukke-julimaand-voor-strandredders-231-interventies-en-466-ver/)). Een ouder die zijn kind kwijt is, kan vandaag alleen zelf rondlopen of naar een redderspost gaan. De mensen die het kind misschien net gezien hebben, weten niet dat iemand het zoekt.

Strandmaatje maakt van iedereen op hetzelfde strand een extra paar ogen. Locatie werkt per kustgemeente (de tien Belgische kustgemeenten, van De Panne tot Knokke-Heist) in plaats van met live GPS: eenvoudiger, zuiniger voor de batterij, en zonder de exacte locatie van gebruikers te delen.

### Doelgroep

| Wie | Wat ze nodig hebben |
| --- | --- |
| **Ouders en begeleiders** van jonge kinderen aan de kust, ook toeristen | Een kind snel en zonder gedoe kunnen melden, en weten of iemand het gezien heeft |
| **Strandgangers** in dezelfde gemeente | Snel herkennen of het kind voor hen staat, en dat met één tik laten weten |
| **Redders** (rol `redder`) | Alle meldingen in hun gemeente zien, mee zoeken en laten weten dat een kind op hun post is |
| **Beheerders** (rol `admin`) | Rollen toekennen en misbruik opvolgen |

### Persona's

#### Sofie (36), moeder van Noor (5)

- **Situatie:** Sofie is een dagje in Oostende met haar twee kinderen. Ze helpt de jongste met zijn emmertje, draait zich om, en Noor is weg.
- **Doel:** Zo snel mogelijk zoveel mogelijk mensen laten weten dat ze Noor zoekt, en horen of iemand haar gezien heeft.
- **Frustraties:** Ze panikeert en heeft maar één hand vrij, want met de andere houdt ze haar zoontje vast. Voor een lang formulier heeft ze geen tijd, en de redderspost is honderden meters verder.
- **Hoe Strandmaatje helpt:** Een grote knop "Kind vermist melden" onderaan, waar haar duim vanzelf komt. Een kort formulier in twee stappen (wie en waar). De reacties van anderen verschijnen meteen op haar scherm.

#### Karim (42), vader op vakantie

- **Situatie:** Karim huurt een week een appartement in Middelkerke. Hij kent de buurt niet, en Nederlands is zijn tweede taal.
- **Doel:** Duidelijk kunnen doorgeven waar zijn kind het laatst was, ook al kent hij de straatnamen niet.
- **Frustraties:** Lange of moeilijke teksten, en formulieren waarbij hij niet weet wat hij moet invullen.
- **Hoe Strandmaatje helpt:** Korte, eenvoudige woorden en voorbeeldtekst in elk veld (bv. "redderspost 4, strandbar Zeezicht"). De kustgemeente kiest hij uit een lijst in plaats van ze te typen.

#### Mia (19), studente op het strand

- **Situatie:** Mia ligt met vrienden op het strand van Knokke-Heist. Ze installeerde de app nadat ze een affiche zag aan de redderspost.
- **Doel:** In een paar seconden zien of het kind dat alleen aan de waterlijn staat, het kind is dat gezocht wordt.
- **Frustraties:** Ze wil niet door lange teksten scrollen, en ze twijfelt of ze een vreemd kind wel mag aanspreken.
- **Hoe Strandmaatje helpt:** Foto, leeftijd en kleding staan bovenaan de melding. Met één knop, "Ik heb dit kind gezien", laat ze de ouder weten waar en wanneer ze het kind zag.

#### Jef (24), redder in Koksijde

- **Situatie:** Jef werkt op redderspost 4 in Sint-Idesbald. Op drukke dagen brengen strandgangers verloren gelopen kinderen naar zijn post.
- **Doel:** De ouders zo snel mogelijk laten weten dat hun kind veilig bij hem is.
- **Frustraties:** Een omroep bereikt alleen wie in de buurt is. Soms zoeken ouders nog een halfuur verder terwijl hun kind al op de post zit.
- **Hoe Strandmaatje helpt:** Als redder ziet Jef bij een melding een extra knop "Kind is bij onze redderspost". De ouder ziet dat als een opvallende groene kaart, apart van de gewone reacties.

### Roadmap

- [x] **1.0.0: PWA** (opdracht 1)
- [x] **2.0.0: native Android-app** (opdracht 2)
  - [x] Echte meldingen per kustgemeente
  - [x] Kind vermist melden in twee stappen
  - [x] Foto van het kind (camera of galerij)
  - [x] Reacties "gezien" en "bij onze post", live
  - [x] Melding afsluiten met "Gevonden"
  - [x] Rechten per rol (bezoeker, redder, admin)
  - [x] Instellingenscherm met thema
  - [x] E2E-tests met Cypress
  - [x] Android-build met EAS
- [ ] **Pitch en video** (9/01)

### Concurrenten

| Bestaande oplossing | Hoe het werkt | Verschil met Strandmaatje |
| --- | --- | --- |
| Gratis polsbandje van de kustredders (IKWV) | Bandje met naam en gsm-nummer van de ouder ([VRT NWS](https://www.vrt.be/vrtnws/nl/2026/08/03/drukke-julimaand-voor-strandredders-231-interventies-en-466-ver/)) | Helpt pas als iemand het kind al gevonden heeft; niemand weet dat er gezocht wordt |
| Verdwaalpalen (Studio 100 en Child Focus) | Vaste ontmoetingspunten op het strand ([VRT NWS](https://www.vrt.be/vrtnws/nl/2022/07/09/hoe-kan-je-vermijden-dat-je-kind-verdwaalt-en-wat-als-het-toch/)) | Werkt alleen als het kind de afspraak onthoudt en de paal vindt |
| Omroepen via de redders | Redders roepen om en zoeken met alle posten ([VRT NWS](https://www.vrt.be/vrtnws/nl/2022/07/09/hoe-kan-je-vermijden-dat-je-kind-verdwaalt-en-wat-als-het-toch/)) | Bereikt alleen wie in de buurt is en het hoort; Strandmaatje vult dit aan |
| GPS-kinderhorloge (bv. Kigo) | Ouder volgt het kind via een app ([iCulture](https://www.iculture.nl/nieuws/vodafone-kinderbrigade-kigo-horloge/)) | Kost ongeveer €189 plus een abonnement, en het kind moet het horloge dragen |
| FBI Child ID-app (VS) | Bewaart foto's en gegevens van je kind om aan de politie te tonen ([KVIA](https://kvia.com/news/2024/05/28/abc-7-at-4-fbis-new-child-id-app-helpful-tool-for-parents)) | Alleen voor de politie; verwittigt geen mensen in de buurt |

**Wat Strandmaatje anders doet:** het kind hoeft niets te dragen, en de melding bereikt meteen iedereen op hetzelfde strand, niet alleen de redders of de politie.