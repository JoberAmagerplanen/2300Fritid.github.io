/**
 * activities.js
 * 
 * Datastruktur for lokale aktiviteter.
 * 
 * VIGTIG: x og y er procent-koordinater (0-100) på kortbilledet.
 * x = procent fra venstre (0 = helt til venstre, 100 = helt til højre)
 * y = procent fra top (0 = helt øverst, 100 = helt nederst)
 * 
 * Så selvom billedet skalerer responsivt, placeres pins korrekt i forhold til billedets proportioner.
 * 
 * ===== FELTER PÅ HVER AKTIVITET =====
 * id, title, category, x, y, location, description, time, contact
 * price: "Gratis" eller fx "Kræver betaling - ..." (vises som badge og bruges af "Kun gratis"-filteret)
 * age:   (valgfri) alder, skrevet som én linje lige efter time:
 *        age: { min: 8, max: 15, text: "valgfri tekst" }
 *        - Alle tre nøgler er valgfrie (min, max, text).
 *        - Aldersfilteret viser en aktivitet, hvis den valgte alder ligger mellem min og max.
 *        - Mangler min eller max, er der ingen grænse på den side.
 *        - Aktiviteter UDEN age-felt vises for alle aldre.
 *        - Hvis text udelades, laves teksten automatisk: "8-15 år" / "Fra 13 år" / "Op til 10 år".
 * 
 * ===== KATEGORI-MAPPING (id til kategori) =====
 * id: 1 = Bold (grøn #2ecc71)
 * id: 2 = Dans & bevægelse (blå #3498db)
 * id: 3 = Krea & kultur (orange #e67e22)
 * id: 4 = Kampsport (lyserosa #f1a3d6)
 * id: 5 = Andet (brun #a0522d)
 * 
 * NOTE: x/y-koordinater herunder er sat til tilfældige placeholder-værdier
 * og skal justeres senere efter vejledningen nederst i filen.
 */
const activities = [
  {
    id: 1,
    title: "Leg og Bold (Idrætsprojektet)",
    category: "Bold",
    x: 11.6,
    y: 47.5,
    location: "A-huset",
    description: "\"Leg og Bold\" fodbold med Idrætsprojektet, B1908 og Brobold – kræver ingen tilmelding, bare duk op!",
    time: "Torsdage kl. 15-17",
    contact: "Cecilie på tlf. 20 14 80 18",
    price: "Gratis"
  },
  {
    id: 1,
    title: "Street fodbold (GAME)",
    category: "Bold",
    x: 44.8,
    y: 54.2,
    location: "Blå Bane",
    description: "Street fodbold med GAME. Fra 8-15 år – kræver ingen tilmelding, bare duk op!",
    time: "Fredage kl. 17-18",
    age: { min: 8, max: 15 },
    contact: "https://www.instagram.com/game_weloveasphalt/",
    price: "Gratis"
  },
  {
    id: 1,
    title: "Street café for piger (Street Society)",
    category: "Bold",
    x: 43.9,
    y: 86.6,
    location: "Sundby idrætspark",
    description: "Street café rykker indenfor, og starter på igen 28.10. Street fodbold for piger med Street Society – kræver ingen tilmelding, bare duk op!",
    time: "Onsdage kl. 19.30-20.00",
    contact: "https://www.instagram.com/streetsocietydk/",
    price: "Gratis"
  },
  {
    id: 1,
    title: "Street fodbold (Street Society)",
    category: "Bold",
    x: 40.5,
    y: 86.6,
    location: "Sundby Idrætspark",
    description: "Street fodbold med Street Society – kræver ingen tilmelding, bare duk op!",
    time: "Fredage kl. 17-19",
    contact: "https://www.instagram.com/streetsocietydk/",
    price: "Gratis"
  },
  {
    id: 1,
    title: "Åben onsdagstræning (B1908)",
    category: "Bold",
    x: 38.7,
    y: 86.6,
    location: "Sundby Idrætspark",
    description: "Åben onsdagstræning med B1908 - åbent for alle uanset køn, alder og fodboldevner.",
    time: "Onsdage kl. 12.30-14.30",
    age: { text: "Alle aldre" },
    contact: "https://www.facebook.com/B1908",
    price: "Gratis"
  },
  {
    id: 5,
    title: "Fællesskab og aktiviteter",
    category: "Andet",
    x: 43,
    y: 54.2,
    location: "Blå Bane",
    description: "Containeren er åben og man kan låne forskelligt udstyr hyggelige og sjove aktiviteter sammen med to trænere fra Idrætsprojektet – kræver ingen tilmelding, bare duk op!",
    time: "Tirsdage kl. 16-18",
    contact: "Cecilie på tlf. 20 14 80 18",
    price: "Gratis"
  },
  {
    id: 5,
    title: "Street basket (GAME)",
    category: "Bold",
    x: 46.4,
    y: 54.2,
    location: "Blå Bane",
    description: "Street basket med GAME. Fra 8-15 år – kræver ingen tilmelding, bare duk op!",
    time: "Onsdage kl. 17-18",
    age: { min: 8, max: 15 },
    contact: "https://www.instagram.com/game_weloveasphalt/",
    price: "Gratis"
  },
  {
    id: 5,
    title: "Idrætscontaineren - mødested for unge",
    category: "Andet",
    x: 24.8,
    y: 78.8,
    location: "Idrætscontaineren i Remiseparken",
    description: "Mødested og aktiviteter for børn og unge arrangeret af Ungeværket Jokeren – kræver ikke klubmedlemsskab eller tilmelding, bare duk op!",
    time: "Alle hverdage",
    contact: "https://fc-amagermidt-kk.aula.dk/praestevaenget/gaest-i-fritidsklubben",
    price: "Gratis"
  },
  {
    id: 5,
    title: "Buret - mødested for unge",
    category: "Andet",
    x: 59.6,
    y: 10.1,
    location: "Buret på Prags Boulevard",
    description: "Mødested og aktiviteter for børn og unge mellem 10-17 år arrangeret af Ungeværket Amager Nordøst– kræver ikke klubmedlemsskab eller tilmelding, bare duk op!",
    time: "Alle hverdage kl. 14-17.30. Lørdage i ulige uger kl. 10.30-13.30",
    age: { min: 10, max: 17 },
    contact: "https://fc-amagernordoest-kk.aula.dk/buret/om-buret",
    price: "Gratis"
  },
  {
    id: 3,
    title: "Garncafé",
    category: "Krea & kultur",
    x: 24.2,
    y: 90,
    location: "LykkeBazaren, Urmagerstien 26",
    description: "Fordyb dig i garn og håndarbejde i Garncaféen i Lykkebazaren. Her kan du arbejde med tufting, strik og hækling i kreative rammer, uanset om du er nybegynder eller erfaren – kræver ingen tilmelding, bare duk op!",
    time: "Mandage i ulige uger kl. 14-16.30",
    contact: "https://kbhgenbruger.kk.dk/aktiviteter-og-events/garn-cafe-paa-remiseparken-naergenbrugsstation-lykkebazaren-0",
    price: "Gratis"
  },
   {
    id: 3,
    title: "Sycafé",
    category: "Krea & kultur",
    x: 26,
    y: 90,
    location: "LykkeBazaren, Urmagerstien 26",
    description: "Kom i gang med dine egne sy-projekter. Sycaféen er et åbent fællesskab, hvor der er plads til fordybelse, idéudveksling og inspiration fra andre – kræver ingen tilmelding, bare duk op!",
    time: "Mandage i lige uger kl. 14.30-17.30",
    contact: "https://kbhgenbruger.kk.dk/aktiviteter-og-events/garn-cafe-paa-remiseparken-naergenbrugsstation-lykkebazaren-0",
    price: "Gratis"
  },
  {
    id: 3,
    title: "Kreacafé",
    category: "Krea & kultur",
    x: 22.1,
    y: 90,
    location: "LykkeBazaren, Urmagerstien 26",
    description: "Fordyb dig i kreative projekter lavet af genbrugsmaterialer fra byens genbrugsstationer. Her kan du give materialer nyt liv og skabe noget helt dit eget – kræver ingen tilmelding, bare duk op!",
    time: "Søndage kl. 13.30-15.30",
    contact: "https://kbhgenbruger.kk.dk/aktiviteter-og-events/krea-cafe-i-remiseparken-naergenbrugsstation-lykkebazaren-0",
    price: "Gratis"
  },
  {
    id: 3,
    title: "Sycafé",
    category: "Krea & kultur",
    x: 23.3,
    y: 50.4,
    location: "Hørgårdens Nærgenbrugsstation",
    description: "Kom i gang med dine egne sy-projekter. Sycaféen er et åbent fællesskab, hvor der er plads til fordybelse, idéudveksling og inspiration fra andre – kræver ingen tilmelding, bare duk op!",
    time: "Torsdage i lige kl. 14.30-17.30",
    contact: "https://kbhgenbruger.kk.dk/aktiviteter-og-events/sy-cafe-paa-hoergaarden-naergenbrugsstation-2",
    price: "Gratis"
  },
  {
    id: 3,
    title: "Garncafé",
    category: "Krea & kultur",
    x: 22.7,
    y: 51.4,
    location: "Hørgårdens Nærgenbrugsstation",
    description: "Kom i gang med dine egne sy-projekter. Sycaféen er et åbent fællesskab, hvor der er plads til fordybelse, idéudveksling og inspiration fra andre – kræver ingen tilmelding, bare duk op!",
    time: "Torsdage i ulige uger kl. 14.30-17.30",
    contact: "https://kbhgenbruger.kk.dk/garn-cafe",
    price: "Gratis"
  },
  {
    id: 3,
    title: "Strikkecafé",
    category: "Krea & kultur",
    x: 19.7,
    y: 93.8,
    location: "Solvang bibliotek",
    description: "Strikkecafé. Alle er velkomne, og er du ny til strik, har vi strikkepinde og garn til rådighed. Det er helt uforpligtende og gratis at deltage – kræver ingen tilmelding, bare duk op!",
    time: "Onsdage kl. 15-17",
    contact: "https://bibliotek.kk.dk/solvang-bibliotek/aktiviteter/faellesskaber/kreative-faellesskaber/strikkecafe",
    price: "Gratis"
  },
  {
    id: 5,
    title: "Bemandede legepladser Bonderen & Byggeren",
    category: "Andet",
    x: 32.1,
    y: 73.7,
    location: "Remiseparken",
    description: "De bemandede legepladser \"Bonderen\" og \"Byggeren\". Der tilbydes løbende aktiviteter, som er åbne for alle. Det kan blandt andet være bålaktiviteter og grønne aktiviteter",
    time: "Alle dage",
    contact: "https://www.facebook.com/profile.php?id=100064149578520",
    price: "Gratis"
  },
  {
    id: 5,
    title: "Bemandet legeplads Øselsgade",
    category: "Andet",
    x: 36.1,
    y: 34.8,
    location: "Øselsgade 5",
    description: "Den bemandede legeplads i Øselsgade. Legeplads med indendørs mødested, med pool, bordtennis og bordfodbold. Man kan også være kreativ eller spille brætspil.",
    time: "Alle dage",
    contact: "https://www.facebook.com/DenbemandedelegepladsKornblomstparken",
    price: "Gratis"
  },
  {
    id: 2,
    title: "Dans: Afro (Amager SK)",
    category: "Dans & bevægelse",
    x: 93.8,
    y: 4.1,
    location: "Nordøstamager Skole",
    description: "Kan du lide at danse, give den gas og lære nye moves? På holdet danser vi til fed musik og arbejder med forskellige genrer. Uanset om du har prøvet at danse før, eller det er første gang, er du velkommen. Dansene tilpasses, så alle kan følge med og have det sjovt. To hold fra 0.-9. klasse - kræver tilmelding.",
    time: "Onsdage kl. 17.15-18.15 & kl. 18.30-19.30",
    age: { min: 5, max: 15, text: "0.-9. klasse" },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/afro-0-3-kl-onsdag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Dans: K-pop (Amager SK)",
    category: "Dans & bevægelse",
    x: 92.7,
    y: 3.9,
    location: "Nordøstamager Skole",
    description: "Træd ind i K-pop-verdenen! Dette sjove og energifyldte dansehold er inspireret af bevægelserne og musikken fra dine yndlings K-pop-idoler. To hold fra 9-16 år - kræver tilmelding.",
    time: "Torsdage kl. 17-18 & kl. 18-19.30",
    age: { min: 9, max: 16 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/k-pop-dance-9-12-ar-torsdag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Gymnastik (Amager SK)",
    category: "Dans & bevægelse",
    x: 91.5,
    y: 3.7,
    location: "Sundbyøsterhallen",
    description: "Gå til gymnastik med Amager SK. Forskellige gymnastikhold fra 1-14 år. Tjek linket under for at se de forskellige hold.",
    time: "Alle ugens dage",
    age: { min: 1, max: 14 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/sider/forside",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Afrodans og leg (Amager SK)",
    category: "Dans & bevægelse",
    x: 70,
    y: 7.5,
    location: "Prismen",
    description: "Elsker du at danse, lege og bevæge dig til fed musik? Så kom med på Amager SK’s Afro dans og leg for børn i alderen 6–9 år! - kræver tilmelding.",
    time: "Fredage kl. 16-16:45",
    age: { min: 6, max: 9 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/afrodans-og-leg-6-9-ar-fredag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Afrodans og leg (Amager SK)",
    category: "Dans & bevægelse",
    x: 68.9,
    y: 7.5,
    location: "Prismen",
    description: "Afro Fusion er en energisk dansestil, hvor afrikanske rytmer og dansetraditioner møder moderne musik og stilarter som hiphop, dancehall og R&B. Her danser vi til rytmer med masser af groove, attitude og personlighed, mens vi udforsker forskellige bevægelser og udtryk. For 10-13 år - kræver tilmelding.",
    time: "Fredage kl. 17-17:45",
    age: { min: 10, max: 13 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/afro-fusion-10-13-ar-fredag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Gymnastik for de mindste (Amager SK)",
    category: "Dans & bevægelse",
    x: 67.8,
    y: 7.5,
    location: "Sundbyøsterhallen",
    description: "Gå til gymnastik med Amager SK. To forskellige gymnastikhold for de 2-3 årige. Tjek linket under for at se de forskellige hold.",
    time: "Torsdage og lørdage",
    age: { min: 2, max: 3 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/sider/forside",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 4,
    title: "Boksning (Street Society)",
    category: "Kampsport",
    x: 19.8,
    y: 43.2,
    location: "Laden",
    description: "Boksning med Street Society for unge +13 år – kræver ingen tilmelding, bare duk op!",
    time: "Onsdag kl. 18-20 og søndag kl. 14-16",
    age: { min: 13 },
    contact: "https://www.instagram.com/streetsocietydk/",
    price: "Gratis"
  },
  {
    id: 2,
    title: "Cirkus & akrobatik (Glimt Amager)",
    category: "Dans & bevægelse",
    x: 16.4,
    y: 37.5,
    location: "Maskinhallen",
    description: "Bliv undervist i cirkusdiscipliner og fysisk teater af professionelle cirkusartister og performere. Lær bl.a. luftakrobatik, akrobatik på gulv, partnerakrobatik, linedans og jonglering. Vi har to hold: 7-9 år og 10-13 år - Kræver tilmelding.",
    time: "Onsdage",
    age: { min: 7, max: 13, text: "7-9 år og 10-13 år" },
    contact: "https://www.glimtamager.dk/portfolio-item/centrifugal/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Cirkus & akrobatik (Glimt Amager)",
    category: "Dans & bevægelse",
    x: 17.6,
    y: 37.5,
    location: "Maskinhallen",
    description: "Her er luftakrobatik i højsædet. Uanset om du tænder på at svæve i trapezen højt oppe under loftet eller svinge rundt i aerial silks er der plads til dig på Luftakrobatik. Vi skal skabe højt flyvende og poetisk samtidscirkus sammen, udforske cirkusdiscipliner og integrere fysisk teater og performance. Fra 13-18 år – Kræver tilmelding.",
    time: "Tirsdag kl. 16-18",
    age: { min: 13, max: 18 },
    contact: "https://www.glimtamager.dk/portfolio-item/ungdomshold/ ",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
   },
   {
    id: 2,
    title: "Cirkus & akrobatik (Glimt Amager)",
    category: "Dans & bevægelse",
    x: 24.1,
    y: 63.1,
    location: "Peder Lykke Skolen",
    description: "Bliv undervist i cirkusdiscipliner og fysisk teater af professionelle cirkusartister og performere. Lær bl.a. luftakrobatik, akrobatik på gulv, partnerakrobatik, linedans og jonglering. Vi har to hold: Fra 1.-3. klasse og 4.-6. klasse - Kræver tilmelding",
    time: "Mandage",
    age: { min: 6, max: 12, text: "1.-3. klasse og 4.-6. klasse" },
    contact: "https://www.glimtamager.dk/portfolio-item/cirkushold-pederlykkeskolen/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 3,
    title: "Kulturpiloterne",
    category: "Krea & kultur",
    x: 21.8,
    y: 93.8,
    location: "Remisevej 14",
    description: "Kulturpiloterne er en gruppe børn og unge, der arbejder med forskellige former for kunst og kultur. Fra 10-16 år. Skriv og hør om vi har plads og hvornår det kan passe at du starter på holdet. Vi forventer, at du møder op hver gang, på samme vis som til alle andre fritidsaktiviteter.",
    time: "Eftermiddage",
    age: { min: 10, max: 16 },
    contact: "https://kulturogfritids.kk.dk/huse/kulturpilot-amager",
    price: "Gratis"
  },
  {
    id: 2,
    title: "Yoga for piger (Amager Healthy Girls)",
    category: "Dans & bevægelse",
    x: 12.9,
    y: 46.1,
    location: "A-huset, Amagerfælledvej 73",
    description: "Yoga er en populær træningsform til at styrke og smidiggøre krop og sind. På dette hold kan du let være med, uanset om du har dyrket yoga før. Fra 15 år - kræver tilmelding.",
    time: "Tirsdage kl. 18.45-19.45",
    age: { min: 15 },
    contact: "https://amagerhealthygirls.dk/yoga/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 5,
    title: "Svømning for piger (Amager Healthy Girls)",
    category: "Andet",
    x: 69.7,
    y: 23.3,
    location: "Frankrigsgade Svømmehal",
    description: "Hold for begyndere, letøvede og øvede. Alle trænere og livreddere er kvinder og undervisningen foregår i afskærmede rum. Fra 6-17 år - Kræver tilmelding.",
    time: "Søndage kl. 15.30-16.30",
    age: { min: 6, max: 17 },
    contact: "https://amagerhealthygirls.dk/svomning/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Aerobic for piger (Amager Healthy Girls)",
    category: "Dans & bevægelse",
    x: 15.2,
    y: 46.1,
    location: "A-huset, Amagerfælledvej 73",
    description: "Aerobic er en kombination af dans og fitness, hvor du får pulsen op og sved på panden. Aerobic er for alle uanset hvilken form du er i eller om du har dyrket motion i forvejen. Fra 13 år - kræver tilmelding.",
    time: "Tirsdage kl. 18.45-19.45",
    age: { min: 13 },
    contact: "https://amagerhealthygirls.dk/zumba/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 4,
    title: "Judo (Amager judo skole)",
    category: "Kampsport",
    x: 23.2,
    y: 93.8,
    location: "Dyvekeskolen",
    description: "Judotræning med fokus på motorik, beveægelse sjov og leg. Træningen foregår i skolens idrætssal. Fra 0.-2. klasses børn - kræver tilmelding.",
    time: "Mandage kl. 13-14",
    age: { min: 5, max: 8, text: "0.-2. klasse" },
    contact: "https://www.amagerjudo.dk/hold-og-tilmeldinger/hold-og-traningstider",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 4,
    title: "Judo (Amager judo skole)",
    category: "Kampsport",
    x: 23.5,
    y: 63.1,
    location: "Peder Lykke Skolen",
    description: "Judotræning med fokus på motorik, beveægelse sjov og leg. Træningen foregår i skolens idrætssal. Fra 0.-3. klasses børn - kræver tilmelding.",
    time: "Torsdage kl. 14-15",
    age: { min: 5, max: 9, text: "0.-3. klasse" },
    contact: "https://www.amagerjudo.dk/hold-og-tilmeldinger/hold-og-traningstider",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 5,
    title: "Rollespil (Rollespilsfabrikken)",
    category: "Andet",
    x: 3,
    y: 50.3,
    location: "Amager Fælled",
    description: "Rollespillet foregår i det magiske univers Jarkwelt. Her kan du være med selvom du aldrig har spillet rollespil før. Fra 7-13-år, men dispensation kan gives på begge sider. - Kræver tilmelding.",
    time: "Søndage i lige uger kl. 11-15.30",
    age: { min: 7, max: 13 },
    contact: "https://juniorrollespil.dk/amager-faelled/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 2,
    title: "Dans: Afro fusion (Global Kidz)",
    category: "Dans & bevægelse",
    x: 66.3,
    y: 19.2,
    location: "Skolen på Amagerbro",
    description: "Afro eller Afro Fusion er ikke én enkelt dansestil, men en dynamisk blanding af dansestilarter fra hele det afrikanske kontinent. Fra 6-8 år - kræver tilmelding.",
    time: "Torsdage kl. 16-16.45",
    age: { min: 6, max: 8 },
    contact: "https://www.globalkidz.dk/holdoversigt/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
   id: 2,
    title: "Dans: Afro fusion (Global Kidz)",
    category: "Dans & bevægelse",
    x: 67.6,
    y: 19.2,
    location: "Skolen på Amagerbro",
    description: "Afro eller Afro Fusion er ikke én enkelt dansestil, men en dynamisk blanding af dansestilarter fra hele det afrikanske kontinent. Fra 9-12 år - kræver tilmelding.",
    time: "Torsdage kl. 17-18",
    age: { min: 9, max: 12 },
    contact: "https://www.globalkidz.dk/holdoversigt/",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
   },
  {
    id: 1,
    title: "Håndbold (Amager SK)",
    category: "Bold",
    x: 24.8,
    y: 63.1,
    location: "Peder Lykke Skolen",
    description: "Håndbold for alle køn. For børn op til 10 år - kræver tilmelding",
    time: "Onsdage kl. 16-17",
    age: { max: 10 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/amager-sk-u7-u9-u11-og-kkfo-hold",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
   {
   id: 2,
    title: "Gymnastik: Springerne (Amager SK)",
    category: "Dans & bevægelse",
    x: 24.5,
    y: 93.8,
    location: "Dyvekeskolen",
    description: "Tre gymnastikhold med Amager SK. Fra 0.-5. klasse. Disse hold er en sjov og tryg introduktion til springgymnastikkens verden - kræver tilmelding.",
    time: "Mandage kl. 16-17, kl. 17-18 & kl. 18-19.30",
    age: { min: 5, max: 11, text: "0.-5. klasse" },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/springerne-0-1-kl-mandag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
   },
  {
   id: 2,
    title: "Gymnastik: Lopperne og Spilopperne (Amager SK)",
    category: "Dans & bevægelse",
    x: 25.7,
    y: 93.8,
    location: "Dyvekeskolen",
    description: "To gymnastikhold med Amager SK. Fra 4-6 år. Disse hold giver en tryg og legende introduktion til både gymnastik og foreningslivet - kræver tilmelding.",
    time: "Tirsdag kl. 16.15-17.15 & kl. 17.15-18.15",
    age: { min: 4, max: 6 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/lopperne-4-5-ar-tirsdag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
   },
   {
    id: 2,
    title: "Street dance (GAME)",
    category: "Dans & bevægelse",
    x: 11.4,
    y: 46.1,
    location: "A-huset, Amagerfælledvej 73",
    description: "Er du mellem 8-15 år - og vil du gerne gå til dans, hvor det vigtigste er at have det sjovt? Så kom og vær med. Du behøver ikke at have prøvet at danse før - Kræver ingen tilmelding, bare duk op!",
    time: "Mandage kl. 17-18",
    age: { min: 8, max: 15 },
    contact: "https://www.instagram.com/game_weloveasphalt/",
    price: "Gratis"
    },
   {
    id: 5,
    title: "Joker (UngeVærk)",
    category: "Andet",
    x: 42.7,
    y: 86.6,
    location: "Englandsvej 61",
    description: "For børn og unge fra 14-18 år. I Joker har de unge mulighed for at få et frirum til at slappe af og hygge lige som de ønsker. Der er også månedlige ture og forskellige gratis eller billige aktiviteter, som man tilmelder sig gennem deres instagram (se link) - det kræver ingen tilmelding at være i UngeVærket, bare duk op!",
    time: "tirsdag, torsdag og søndag: 17:30-22:00",
    age: { min: 14, max: 18 },
    contact: "https://www.instagram.com/ungevaerk_joker_garagen/",
    price: "Gratis"
    },
  {
    id: 5,
    title: "Garagen (UngeVærk)",
    category: "Andet",
    x: 21.3,
    y: 50.4,
    location: "Brydes Allé 42",
    description: "For børn og unge fra 14-18 år. I Garagen har de unge mulighed for at få et frirum til at slappe af og hygge lige som de ønsker. Der er også månedlige ture og forskellige gratis eller billige aktiviteter, som man tilmelder sig gennem deres instagram (se link) - det kræver ingen tilmelding at være i UngeVærket, bare duk op!",
    time: "mandag, onsdag og fredag: 14:00-22:00, tirsdag og torsdag: 14:00-18:00",
    age: { min: 14, max: 18 },
    contact: "https://www.instagram.com/ungevaerk_joker_garagen/",
    price: "Gratis"
    },
  {
    id: 5,
    title: "UngeVærk Nordøst",
    category: "Andet",
    x: 32.3,
    y: 20.9,
    location: "Brydes Allé 42",
    description: "Ungeværket er for børn og unge mellem 14 og 17 år. Alle unge er velkomne. I Ungeværket kan du blandt andet spille pool, billard, bordtennis og PlayStation. Derudover har vi et lydstudie, musik øvelokale, træningslokale og en stor sal hvor man blandt andet kan spille fodbold, basket og badminton - det kræver ingen tilmelding at være i UngeVærket, bare duk op!",     
    time: "mandag, onsdag og fredag: 14:00-22:00, tirsdag og torsdag: 14:00-18:00",
    age: { min: 14, max: 17 },
    contact: "https://www.instagram.com/ungevaerk_nordoest/",
    price: "Gratis"
    },
   {
    id: 5,
    title: "Fritidsjobcafé",
    category: "Andet",
    x: 47.4,
    y: 13.3,
    location: "Kvarterhuset, 2. sal",
    description: "Er du mellem 14-24 år og søger et fritidsjo? Så kom forbi fritidsjobcaféen, hvor du kan få hjælp til at skrive ansøgning, søge job, UU-vejledning, rådgivning i statsborgerskab, fritidsaktiviteter og meget mere - kræver ingen tilmelding, bare duk op!",     
    time: "mandage kl. 15-16.30",
    age: { min: 14, max: 24 },
    contact: "https://amagerplanen.dk/495-2/",
    price: "Gratis"
    },
  {
    id: 5,
    title: "Lektiehjælp",
    category: "Andet",
    x: 48.3,
    y: 13.3,
    location: "Kvarterhuset, 2. sal",
    description: "Sundby Bibliotek og lektiehjælpere fra Dansk Flygtningehjælp tilbyder gratis lektiehjælp på folkeskole- og gymnasieniveau til børn og voksne - kræver ingen tilmelding, bare duk op!",     
    time: "mandag-onsdag kl. 17-18.30",
    age: { text: "Børn og voksne" },
    contact: "https://bibliotek.kk.dk/sundby-bibliotek/aktiviteter/radgivning/lektiehjaelp/lektiehjaelp",
    price: "Gratis"
    },
   {
    id: 5,
    title: "Skakklub for børn",
    category: "Andet",
    x: 17.4,
    y: 93.8,
    location: "Solvang bibliotek",
    description: "Skakklub. Alle børn er velkomne, både nye og øvede spillere. Det er gratis at deltage – kræver ingen tilmelding, bare duk op!",
    time: "Onsdage kl. 13-13.30",
    contact: "",
    price: "Gratis"
  },
   {
    id: 2,
    title: "Dans: Showmix og MGP-Dans (Amager SK)",
    category: "Dans & bevægelse",
    x: 84.2,
    y: 74.2,
    location: "Sundbyøsterhallen",
    description: "To forskellige dansehold. MGP-dans for 6-8 år og Showmix for 8-11 år. Uanset om du har prøvet at danse før, eller det er første gang, er du velkommen",
    time: "Tirdage kl. 17-18 & 18-19",
    age: { min: 6, max: 11, text: "MGP-dans: 6-8 år, Showmix: 8-11 år" },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/hold/mgp-dans-6-8-ar-tirsdag",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
   {
    id: 1,
    title: "Håndbold (Amager SK)",
    category: "Bold",
    x: 85.4,
    y: 74.2,
    location: "Sundbyøsterhallen",
    description: "Gå til håndbold med Amager SK. Forskellige hold for både piger og drenge, voksne og børn helt ned til 1 år. Tjek linket under for at se de forskellige hold.",
    time: "Alle unges dage",
    age: { min: 1, text: "Børn fra 1 år og voksne" },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/sider/forside",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
   {
    id: 2,
    title: "Gymnastik for de mindste (Amager SK)",
    category: "Dans & bevægelse",
    x: 86.5,
    y: 74.2,
    location: "Sundbyøsterhallen",
    description: "Tre forskellige gymnastikhold for de 2-4 årige. hold. MGP-dans for 6-8 år og Showmix for 8-11 år. Tjek linket under for at se de forskellige hold.",
    time: "Mandage & tirdage",
    age: { min: 2, max: 4 },
    contact: "https://www.amager-sk.dk/klub/amager-sk--3/sider/forside",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
  {
    id: 3,
    title: "Børnekulturhus Ama'r",
    category: "Krea & kultur",
    x: 69.1,
    y: 48.1,
    location: "Øresundsvej 8B",
    description: "Gå til kultur! Vi tilbyder et væld af forskellige fritidsaktiviteter tilrettelagt for børn og unge i alle aldre. Du kan fx gå til manga-tegningserie, teater, animation og stop-motion, musik og meget mere",     
    time: "hverdage",
    age: { text: "Børn og unge i alle aldre" },
    contact: "https://bornekulturhusamar.kk.dk/hold",
    price: "Kræver betaling - vi kan hjælpe med at søge støtte til betaling"
  },
];
/**
 * VEJLEDNING TIL JUSTERING AF PIN-PLACERING:
 * 
 * 1. Åbn browserens Developer Tools (F12)
 * 2. Åbn fanen "Console"
 * 3. Klik på et sted på kortbilledet – koordinaterne vises i konsollen
 * 4. Kopier x og y værdierne og indsæt dem i aktivitetens x og y felt ovenfor
 * 5. Gem filen og genindlæs siden (Ctrl+F5) for at se resultatet
 * 
 * Eksempel output i konsollen:
 *   Map clicked at: x: 48.5%, y: 62.3%
 * 
 * Så indsætter du x: 48.5 og y: 62.3 i den ønskede aktivitet.
 */
