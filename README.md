# Strandmaatje

**Samen vermiste kinderen terugvinden aan de Belgische kust.**

Een ouder meldt een vermist kind, en iedereen in dezelfde kustgemeente ziet de melding en kan laten weten dat hij het kind gezien heeft. Project voor Mobile Applications (UCLL), gebouwd op de UCLL-boilerplate (Expo, React Native, Expo Router, Zustand) met Supabase als backend.

- **Live PWA:** https://strandmaatje.vercel.app/
- **Versie:** 1.0.0 (opdracht 1: PWA)
- **Student:** Rik Vanbrabant

---

## Testaccounts

| Rol | E-mail | Wachtwoord |
| --- | --- | --- |
| Admin | `rik@gmail.com` | `wachtwoord123` |
| Redder | `jef@gmail.com` | `wachtwoord123` |
| Bezoeker | `marina@gmail.com` | `wachtwoord123` |

Een nieuw account via **Account maken** is altijd een bezoeker. Alleen een beheerder kan iemand redder of admin maken. In deze versie zien alle rollen nog hetzelfde.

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
| **Redders** (rol `redder`) | Alle meldingen in hun gemeente zien en mee zoeken |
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

### Wat ik ga bouwen: roadmap

- [x] **1.0.0: PWA** (opdracht 1)
  - [x] Login, registratie en afmelden met Supabase
  - [x] Rollen admin, redder en bezoeker
  - [x] Startscherm en scherm "Wat anderen zien" volgens de mockups
  - [x] Menu onderaan
  - [x] Installeerbare PWA op Vercel
- [ ] **1.1: echte meldingen**
  - [ ] Meldingen uit Supabase op het startscherm
  - [ ] Kind vermist melden in twee stappen: wie en waar
  - [ ] "Ik heb dit kind gezien" opslaan als reactie
  - [ ] Melding afsluiten met "Gevonden"
  - [ ] Kustgemeente kiezen
- [ ] **2.0: native app** (opdracht 2, deadline 31/12)
  - [ ] Builds voor Android en iOS met EAS
  - [ ] Pushmelding bij een nieuwe melding in je gemeente
  - [ ] Foto van het kind (galerij of camera) en optionele kaartpin
  - [ ] Rechten per rol (redders en admins)
  - [ ] E2E-tests met Cypress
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