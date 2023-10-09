export interface FungiSpecies {
  id: string;
  name: string;
  latinName: string;
  classifictation: {
    division: string;
    class: string;
    order: string;
    family: string;
    genus: string;
    subgenus: string;
  };
  riskLevel: string;
  description: string;
  characteristics: string;
  habitatAndPrevalence: string;
  similarSpecies: string;
}

export const fungiData: FungiSpecies[] = [
  {
    id: "1",
    name: "Hasselslørsopp",
    latinName: "Cortinarius cotoneus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Cortinarius",
    },
    riskLevel: "VU",
    description:
      "Hasselslørsopp er en middels til relativt stor og kraftig art, med olivengrønne til olivenbrune farger og en filtet hatt. Den er lokalt tallrik i edellauvskog med ektomykorrhiza-dannende treslag, særlig i kalklindeskog.",
    characteristics: `Arten har en halvkuleformet til hvelvet hatt, der hattkanten lenge er bøyd nedover. Den er kjøttfull og ikke hygrofan, og har en filtet til finskjellet overflate. Skivene er olivengule, og stilken er blekt olivengrønn og klubbeformet til oppsvulmet knollet ved basis. De nedre to tredjedelene av stilken er dekket av tiltrykte olivenfargete, ofte olivenbrune, belter. Lukten er tydelig reddikaktig.

    Hasselslørsopp tilhører en liten gruppe av slørsopper (underslekt Cortinarius, seksjon Veneti (i gammel klassisk inndeling av slørsoppene tilhørte den underslekt Leprocybe, seksjon Veneti)), som karakteriseres av olivenfargete fruktlegemer som reagerer på UV-lys og avgir gul fluorescens.`,
    habitatAndPrevalence:
      "Hasselslørsopp har en begrenset, først og fremst sørøstlig utbredelse, som er sterkt konsentrert til kambrosilurområdet omkring Oslofjorden; fra Grenlandsområdet i sør til Gran/Brandbu på Hadeland i nord. Den er særlig knyttet til den sjeldne og truete naturtypen kalklindeskog, der den helt lokalt kan være av de vanligste artene, ofte med et stort antall fruktlegemer på hver forekomst (blant annet på Bygdøy, Oslo). På de nordligste forekomstene uten lind vokser den typisk på kalkrik jord med hassel knyttet til kulturlandskapet.",
    similarSpecies:
      "En mulig forvekslingsart til hasselslørsopp er grønn slørsopp Cortinarius venetus, som er mindre kraftig, har mindre sporer og olivengult velum. Grønn slørsopp er også noe hygrofan, med relativt mørk olivengrønn til olivenbrun hatt i fuktig vær, mens den i tørke er lyst olivengul. Dessuten er den først og fremst en barskogsart, men unntaksvis funnet i ren bøkeskog i Sør-Sverige. Det er kun noen få funn av grønn slørsopp i kalklindeskog, og disse er gjort under gran.",
  },
  {
    id: "2",
    name: "Gullskjellet slørsopp",
    latinName: "Cortinarius humicola",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Cortinarius",
    },
    riskLevel: "EN",
    description:
      "Gullskjellet slørsopp er svært iøynefallende og kan knapt forveksles med noen annen slørsopp. Med sine livlige gul- og okerfarger og skjellete hatt og stilk minner den mest om en skjellsopp (Pholiota sp.).",
    characteristics: `Hatten er 2–6 cm bred, klokkeformet til kjegleformet, siden utbredt med pukkel. Hele hattoverflaten er dekket med oppstående skjell. Hattfargen er okergul, noe mørkere gulbrun i sentrum og på skjellspissene.

    Skivene er middels tette og okerbleke som unge. Stilken er 5–10 x 0,5–1 cm, jevntykk eller spoleformet, dels rotlig forlenget, med blekoker topp, men gulbrun fra basis med alderen. Velum i form av utstående skjell dekker stilkoverflaten. Kjøttet er blekt til okerblekt, men gulbrunt mot stilkbasis. Lukten er som sedertre eller blyant.
    
    Sporene er 7,5–9,5 x 5,5–6 µm, bredt ellipsoide, middels til sterkt vortet.`,
    habitatAndPrevalence:
      "Det finnes noen svært få funn fra det sørligste Norge, der arten kan vokse i rik eik- og lindeskog eller eik-/ospeskog. Gullskjellet slørsopp er en svært sjelden art også i Sør-Sverige, der den først og fremst er knyttet til bøk, men også til eik og agnbøk. Arten er ikke funnet i Finland.",
    similarSpecies:
      "Karakterene for denne arten burde være entydige. Størst likhet måtte eventuelt være med andre okergule slørsopparter, som, i likhet med gullskjellet slørsopp, før i tiden ble klassifisert til tidligere underslekt Leprocybe; eksempelvis flammeslørsopp Cortinarius callisteus og løveslørsopp Cortinarius tofaceus.",
  },
  {
    id: "3",
    name: "Frygiaslørsopp",
    latinName: "Cortinarius phrygianus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Cortinarius",
    },
    riskLevel: "EN",
    description:
      "Frygiaslørsopp er en stor og svært karakteristisk art, med olivenoker til rødlig gul hatt med små svartbrune skjell, og stilk med velumbelter av olivengråbrun farge.",
    characteristics: `Frygiaslørsopp er en art med et svært karakteristisk utseende. Hatten er olivenoker til rødlig gul, og dekket av tydelige, små svartbrune skjell. Dermed kan den minne litt om en honningsopp Armillaria (sp.) sett ovenfra.

    Stilken er også lett kjennelig, beltet, og vatret av tiltrykte olivengråbrune velumrester. Hatten er ellers halvkuleformet til bredt hvelvet, og ikke hygrofan. Skivene er okergule, og stilken er sylindrisk til klubbeformet.
    
    Sporene er små og nesten runde; 5,5–6,5 x 4,5–5 µm.`,
    habitatAndPrevalence:
      "Frygiaslørsopp ble av uvisse grunner oppkalt etter Frygia; et kongedømme på 700-tallet f.Kr. i dagens Tyrkia, da den ble beskrevet av Elias Fries for to hundre år siden (kanskje han fikk tilsendt materiale derfra?). Dette er en svært sjelden art i hele Norden. Typisk er også at det bare finnes ett til to fruktlegemer av den på hvert sted den oppdages. Den vokser i rike furuskoger; dels i ulike typer kalkfuruskog og dels i rikere sandfuruskoger. I Norge er den til nå funnet noen få steder i Sørøst-Norge. Ettersom frygiaslørsopp har et meget iøynefallende utseende er det logisk å tenke seg at den ville vært oppdaget flere steder dersom den var mer utbredt. Da dette imidlertid ikke er tilfelle verken her til lands eller ellers i Norden, er det rimelig å anta at den virkelig er en sjelden art.",
    similarSpecies:
      "Arten tilhører underslekt Cortinarius seksjon Veneti (i gammel klassisk inndeling av slørsoppene tilhørte den underslekt Leprocybe), som er karakterisert ved sine olivenfargete fruktlegemer, som reagerer på UV-lys og avgir gul fluorescens. Frygiaslørsopp har ingen andre norske forvekslingsarter. Den arten som likner mest er Cortinarius melanotus, som i Norden bare er funnet i kalkfuruskog på Öland og Gotland, og som har mye finere og tettere skjell og mørkere, olivenbrun farge.",
  },
  {
    id: "4",
    name: "Løveslørsopp",
    latinName: "Cortinarius tofaceus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Cortinarius",
    },
    riskLevel: "NT",
    description:
      "Løveslørsopp er en stor, gyllengul art, som har tett med små skjell.",
    characteristics: `Løveslørsopp er en middels til stor slørsopp med hvelvet til avflatet hatt, som ikke er hygrofan. Den har gyllengule til oransjegule farger, og er tett bekledt med små, mørkere brune skjell. Hele hatten blir etter hvert oransjebrun.

    Skivene er relativt fjernstilte, og gulbrune som unge. Stilken er 4–10 x 0,7–1,5(–2) cm, ofte med klubbeformet basis, og okerfarget, med alderen mer brunlig. Velumrestene fremstår som oransjebrune, ufullstendige belter. Lukten er sterk; rå eller som gammel kjeller.
    
    Sporene er 7,5–8 x 5,5–6,5 µm, rundaktige og middels vortete.`,
    habitatAndPrevalence:
      "Løveslørsopp danner mykorrhiza med eik, og trolig også med lind og hassel, i varm, tørr lågurteikeskog, og i blant i barskog med innslag av eik.",
    similarSpecies:
      "Arten er karakteristisk, men har vært lite kjent, og kan forveksles med flammeslørsopp, som likner, men som har glatt til finere skjellet hatt.",
  },
  {
    id: "5",
    name: "Elfenbensslørsopp",
    latinName: "Cortinarius barbatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Myxacium",
    },
    riskLevel: "NT",
    description:
      "Elfenbensslørsopp er den eneste helt bleke Myxacium-arten (slimet både på hatt og stilk) som sikkert er påvist i Norge.",
    characteristics: `Hatten er 3–7 cm, halvkuleformet til bredt hvelvet, hygrofan, og hvit som ung. Senere får den et svakt okerskjær og blir slimet, senere klebrig, med bitter smak både i hatthuden og kjøttet.

    Skivene er som unge gråaktig hvite, senere brungule av modne sporer. Stilken er 4–8 x 0,5–1,5 cm, slimet som ung, jevntykk eller noe avsmalnende mot basis. Den er først hvit, senere får den okerskjær. Arten har en noe søtaktig eller reddikaktig lukt.
    
    Sporene er 7,5–8,5 x 4,5–5 µm, mandelformete og fint til middels vortet.`,
    habitatAndPrevalence:
      "Elfenbensslørsopp er en sjelden edellauvskogsart, som er blitt funnet både i kalklindeskog, rasmarkskog med lind og hassel, samt i middels rik og rikere lågurteikeskog. Det er også rapportert noen få funn av arten fra menneskeskapte naturtyper, som plen/park under edle lauvtrær.",
    similarSpecies:
      "Det finnes arter som likner elfenbensslørsopp, men ingen av disse er foreløpig angitt fra Norge. Nærmest er Cortinarius emollitoides, med funn i Danmark og Sør-Sverige. Sistnevnte er svært svakt klebrig til nesten tørr, og smaken er bitter i hatthuden, men ofte mild i kjøttet. Hatten er høyst bare svakt hygrofan, stilken er svakt klebrig, lukten er ubetydelig og sporene er litt smalere enn hos elfenbensslørsopp.",
  },
  {
    id: "6",
    name: "Blå bitterslørsopp",
    latinName: "Cortinarius croceocaeruleus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Myxacium",
    },
    riskLevel: "EN",
    description:
      "Dette er en av de aller enkleste artene å artsbestemme innenfor den store og vanskelige slekta slørsopp, også på makroskopisk nivå, iallfall når den er ung.",
    characteristics: `Blå bitterslørsopp tilhører underslekt Myxacium, som er slimete på både hatt og stilk. Dette er den eneste arten som er fiolett og samtidig bitter. Det er en liten art, og hatten er bare 2–4,5 cm bred, halvkuleformet til bredt hvelvet. Den fiolette fargen kan delvis forsvinne etter hvert og gå over i oker. Dette er et alders-/modningsfenomen. Hatten er ikke hygrofan.

    Skivene er tettstilte til middels tette, som unge blekgrå, noen ganger med fiolettskjær, mens stilken (4–9 cm lang og 4–8 mm bred) er jevntykk til noe klubbeformet og tilspisset helt i basis. Det ytre velumet, som i denne underslekta dekker stilken som en slimkappe, er blekt til fiolett, men relativt sparsomt, og stilken er derfor mer klebrig enn slimet (som ellers altså er det mest typiske innenfor Myxacium). Kjøttet er blekt gulaktig med søtlig lukt og, som navnet tilsier, svært bitter smak.
    
    Sporene er 7,5–8,5 x 4,5–5 µm, og middels til sterkt vortet.`,
    habitatAndPrevalence: `Dette er en svært kalkkrevende art, som i litteraturen er kjent som en ren lauvskogsart og assosiert med ulike lauvtreslag; i Norden først og fremst med bøk (i Danmark og Sør-Sverige), men også knyttet til eik- og hassellunder i Mellom-Sverige. Lokaliteter med lind, hassel og eik i ulike kombinasjoner stemmer også med noen av de få norske funnene, men det virker som blå bitterslørsopp (iallfall den som vokser i Norden) også vokser i ren kalkbarskog, men bare her i Norge (Hadeland og Snåsa), der den er funnet i både blandingsskog av gran og furu og i ren kalkgranskog.

    Per sesongstart 2019 var det gjort seks norske funn av denne arten, med Snåsa, Nord-Trøndelag som det nordligste, trolig på verdensbasis. Det synes å være en sørlig art, som i Sverige er funnet nord til Medelpad, men den er sjelden også der. Blå bitterslørsopp er ikke funnet i Finland, men har en god del funn i Danmark, og rapporteres fra Sør- og Mellom-Europa som ganske vanlig, iallfall lokalt.`,
    similarSpecies:
      "Det er ingen forvekslingsarter for blå bitterslørsopp (det måtte eventuelt være i avbleket tilstand). Den tilhører Myxacium seksjon Vibratiles, der de andre artene i seksjonen har hvit eller gul (oransjebrun) hattfarge.",
  },
  {
    id: "7",
    name: "Ferskenslørsopp",
    latinName: "Cortinarius lustrabilis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Myxacium",
    },
    riskLevel: "DD",
    description:
      "Med sin ofte livlige fersken-/aprikosaktige farge og særegne økologi og utbredelse, er ferskenslørsopp en meget karakteristisk art.",
    characteristics: `Hatten er 3,5–6 cm, halvkuleformet til hvelvet, senere avflatet. Den er glatt, noe klebrig, først blek av velumrester nærmest kanten. Videre er den hygrofan, og blir etter hvert livlig fersken-/aprikosfarget til mer rødbrun.

    Skivene er gulbrune som unge. Stilken er 6–10 x 0,7–1,2 cm, mer eller mindre jevntykk, og gult stilktrama kommer til syne etter at et tynt dekke av overflatefibriller sprekker opp. De sparsomme velumrestene er litt klebrige. Lukten er søtaktig og smaken litt bitter, iallfall i hattkjøttet.
    
    Sporene er 8,5–9,5 x 5–6 µm, eggformete til mandelformete, og fint eller middels vortet, mest i spissen; det vil si fjernest fra festepunktet.`,
    habitatAndPrevalence: `Ferskenslørsopp har en sjelden kombinasjon av økologi og utbredelse, ettersom den vokser i relativt sure gran- og furuskoger, samtidig som den norske utbredelsen er tydelig oseanisk (kystpreget), med spredte funn langs hele vestkysten. Dette er sjeldent for storsopparter som slørsoppene. Den er så vidt funnet også i Oslofjordområdet. Ferskenslørsopp synes generelt å være en svært sjelden art i hele Europa; men er rapportert fra Finland, Tyskland, Ungarn og Frankrike (den ble beskrevet derfra i 2000).

    De ikke-nordiske funnene tyder imidlertid ikke på noen mer allmenngyldig oseanitetstendens, og det faktum at arten er funnet i både Finnmark og Nord-Finland tyder ikke på noen sørlig utbredelsestrend. Arten burde med sine karakterer, som sterke farger og ikke spesielt liten størrelse, ikke være oversett i noen særlig stor grad. Utbredelsesmønsteret man til nå har observert ut fra funn av ferskenslørsopp synes dermed å være reelt.`,
    similarSpecies:
      "Den systematiske tilhørigheten innen slørsoppene har ikke vært helt opplagt for ferskenslørsopp, men etter DNA-undersøkelser har den vist seg å høre hjemme i seksjon Vibratiles (underslekt Myxacium), som den også opprinnelig ble beskrevet under. Den assosieres likevel ikke med de andre gule til rødbrune artene i seksjonen, som oftest er både skikkelig slimet og har en sterkere bitter smak.",
  },
  {
    id: "8",
    name: "Blå slimslørsopp",
    latinName: "Cortinarius salor",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Myxacium",
    },
    riskLevel: "VU",
    description:
      "Blå slimslørsopp en relativt stor kalkart, med dypfiolett hattfarge som ung. Den har tradisjonelt vært ført til underslekt Myxacium, som dekker arter som er slimet både på hatt og stilk. DNA-studier viser imidlertid at denne underslekten er svært kunstig, og dekker flere grupper som ikke har noe nært slektskap.",
    characteristics: `Hatten er 4 til 9 cm bred og halvkuleformet til bredt hvelvet. Den fiolette fargen blekner etter hvert og går over i okerfarge fra sentrum og utover.

    Skivene er også fiolette fra begynnelsen, etter hvert grålige, før sporene farger dem brune. Stilken (6–12 cm lang og 0,5–1,5 cm bred) har vanligvis klubbeformet basis, er opp til 2,5 cm bred, og blekt fiolett som ung. Den er lysere enn hatten, og blir etter hvert blek til nærmest olivengul (dels tiltrykt beltet av slimkappen som utgjør velumrestene, som sprekker opp). Kjøttet er blekt med fiolettskjær, særlig i stilktopp, og lukten er ubetydelig.
    
    Sporene er 7,5–10 x 6–8,5 µm, rundaktige, og relativt sterkt og tett vortete.`,
    habitatAndPrevalence:
      "Blå slimslørsopp er kalkkrevende, men har vid økologi med tanke på mykorrhizapartner. Det er en sørlig art, som nok har sin hovedtilknytning til lauvtrær. I sørligere deler av Europa – der den er vanligere – er den typisk knyttet til bøk og eik, men i Norge inngår den også i kalklindeskog med (kun) lind og hassel. I Norden finnes den også i ren barskog; i kalkfuruskog eller kalkgranskog, men bare helt unntaksvis høyere/nordligere enn sørboreal sone. Den er så vidt også registrert i mer ordinær (ikke så kalkrik) lågurtgranskog.",
    similarSpecies:
      "Denne arten er rapportert og samlet fra relativt mange lokaliteter; de aller fleste på Østlandet, men den er angitt helt nord til Grane, Nordland. Det antas imidlertid at flere av disse funnene kan dreie seg om den nærstående oliven slimslørsopp Cortinarius transiens, som kan være vanskelig å bestemme; den har mer gråfiolett farge som blekner til oker (men med olivenskjær) mye raskere enn hos blå slimslørsopp. En tredje art i dette komplekset er slank slimslørsopp Cortinarius betulinus, som er en mindre, gråfiolett art, uten olivenskjær. Alle de tre artene har svært like, rundlige sporer av tilnærmet samme størrelse.",
  },
  {
    id: "9",
    name: "Oliven slimslørsopp",
    latinName: "Cortinarius transiens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Myxacium",
    },
    riskLevel: "NT",
    description:
      "Dette er en relativt stor rikskogsart med gråfiolett hattfarge, som blekner til oker og har et skjær av oliven som er typisk for arten.",
    characteristics: `Oliven slimslørsopp er den olivenfargete «broren» til blå slimslørsopp Cortinarius salor, med samme størrelse og form. Også denne starter med en fiolett hattfarge som helt ung, men fargen er mer gråfiolett enn hos blå slimslørsopp, og avfarging og overgang til okerfarge går mye fortere, med en mellomfase der bare hattkanten er fiolett (til også dette helt forsvinner). I tillegg har den et karakteristisk olivenskjær knyttet til okerfargen.

    Skivene er som unge gråfiolette. Stilken er som ung også gråfiolett, senere okerfarget, gjerne med olivenskjær.
    
    Sporene er 7,5–10 x 6–8,5 µm, rundaktige, og tett vortete.`,
    habitatAndPrevalence:
      "Dette er en art knyttet til rike granskoger; både lågurt- og høgstaudetype, samt rik fjellbjørkeskog, og som synes å ha en nordlig utbredelsestyngde. Arten er samlet fra gjerne litt høyereliggende skoger på Østlandet, og har hovedtyngde i Midt-Norge og nord til søndre del av Nordland. Den er ikke så ofte å finne, men har en vid utbredelse og er for øvrig også kjent fra Mellom-Europa.",
    similarSpecies:
      "Oliven slimslørsopp har et overlapp med blå slimslørsopp Cortinarius salor i sørboreal sone, og artene glir såpass mye over i hverandre i karakterer at det noen ganger er vanskelig å skille dem fra hverandre. De er da heller ikke mikroskopisk skillbare. Slank slimslørsopp Cortinarius betulinus er en mulig forvekslingsart, men er mindre, mangler olivenskjær, og vokser først og fremst i fattige skogtyper, både blåbærgranskog og tilsvarende fjellbjørkeskog.",
  },
  {
    id: "10",
    name: "Hvit sokkelslørsopp",
    latinName: "Cortinarius albertii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Hvit sokkelslørsopp er lysende hvit når den en sjelden gang stikker opp av lindelauvet. Hatten blir snart brunflekkete, og den kan da forveksles med flere svært sjeldne kalkarter i fagerslørsopp­gruppen (Calochroi). Hvit sokkelslørsopp røper seg imidlertid ved en svært sterk og umiddelbar rosarød til blodrød reaksjon ved tilføring av en dråpe sterk lut på overflaten.",
    characteristics: `Hvit sokkelslørsopp er karakterisert av sin hvite, senere brunflekkete, slimete hatt, sine helt lyst himmelblå skiver som ung, en bred, flat, kantet knoll ved basis, samt den kraftige rosarøde reaksjonen med lut (KOH; kaliumhydroksid).`,
    habitatAndPrevalence:
      "Hvit sokkelslørsopp er i Norge kun kjent fra kalklindeskog; fra noen ganske få lokaliteter i Porsgrunn, Asker og Hole. Den er ytterst sjelden også ellers i Norden, der den opptrer i kalkbøkeskog og kalkeik-/hasselskog. I motsetning til en del av sine samboere som ofte står i rein mineralgrus, opptrer denne på små hyller eller mellom kalkblokker der det har samlet seg en del lindelauv. Ofte kan den gjemme seg helt under lauvet.",
    similarSpecies: `Enkelte slektninger i fagerslørsoppgruppa (seksjon Calochroi) har liknende voksestedskrav som hvit sokkelslørsopp, og disse kan opptre omtrent side om side. Dette gjelder blant annet katriinaslørsopp Cortinarius catharinae, perleslørsopp Cortinarius insignibulbus, urslørsopp Cortinarius parasuaveolens, frierslørsopp Cortinarius subgracilis og kanskje lindefagerslørsopp Cortinarius sublilacinopes, som alle skiller seg fra hvit sokkelslørsopp ved å ha sterkt lilla-fiolette skiver som unge, og aldri helt kritthvit hatt.

    Katriinaslørsopp kan reagere nesten like sterkt med lut som hvit sokkelslørsopp, men skilles fra sistnevnte ved gjerne å ha en gultone på hatten allerede som ganske ung, og tydelig lilla-fiolette skiver. Urslørsopp, som ble dokumentert ny for Norge i 2018, har også en rød lutreaksjon, men skiller seg ut med en svak lillatone på hatten som helt ung, og ofte en sterk lillatone på stilken.
    
    Først de seinere årene, ved hjelp av DNA-studier, har man blitt i stand til å sortere ut de ulike og svært sjeldne artene i fagerslørsopp-gruppa på en god måte. Således er de fleste ovennevnte artene nye for Norge siden 2010. De lyse artene i fagerslørsopp-gruppa er nærmere behandlet i Brandrud mfl. (2018).`,
  },
  {
    id: "11",
    name: "Flasslørsopp",
    latinName: "Cortinarius arcifolius",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Flasslørsopp er en sjelden art som kjennes igjen på de hudaktige lappene på hatten, som kan minne om flass. Den vokser i kalklindeskog og kalkhasselskog, gjerne i skogkanter.",
    characteristics: `Flasslørsopp er karakterisert ved sin olivenbrune, seinere okerbrune til rødbrune, klebrige hatt med sølvhvite lapper («flass»). Dette "flasset" er rester av velum (hylster). Skivene på soppen er som unge blåfiolette, men denne fargen forsvinner fort, og skivene blir da gråbrune til brune. Stilken er som ung blankt blåhvit til gråhvit, med en kantet knoll nederst. På knollkanten sitter det ofte igjen tykke, hudaktige velumrester, nærmest som en slire. Sporene er mandel- til sitronformete, med tydelig ornamentering av klart avgrensete vorter.`,
    habitatAndPrevalence:
      "Flasslørsopp er funnet mest i kalklindeskog, men også i rein kalkhasselskog, og ofte i skogkanter, i ett tilfelle også i mer parkaktig terreng under lind, nær en kalklindeskog. Arten er kun funnet i indre Oslofjord (i området Oslo-Bærum-Asker; på et titalls lokaliteter per 2021). Den er ytterst sjelden ellers i Norden, med kun noen få funn fra Sør-Sverige. Ellers i Europa er den kun kjent fra Tyskland og Frankrike.",
    similarSpecies: `I kalklindeskog vil denne arten som regel bare kunne forveksles med birislørsopp Cortinarius camptoros, som dog mangler de hudaktige velumlappene på hatten og på knollkanten.

    Artskomplekset omkring fibret slørsopp (Cortinarius glaucopus coll.) kan også utgjøre forvekslingsarter. Alle artene i dette komplekset kan imidlertid skilles fra flasslørsopp fordi de har grovt innvokst trådet hatt, gjerne uten velumrester, og mindre, mer ellipsoide (aldri sitronformete) sporer.`,
  },
  {
    id: "12",
    name: "Gullslørsopp",
    latinName: "Cortinarius aureofulvus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description:
      "Gullslørsopp er en vakker, iøynefallende slørsopp med guloransje hatt og gule skiver. Arten er sjelden og kalkkrevende, knyttet til både gran og furu, men finnes oftest i moserik kalkgranskog. Den er en god indikatorart; der den opptrer er det gjerne også andre, sjeldne kalkbarskogsarter.",
    characteristics: `Gullslørsopp tilhører en gruppe av Phlegmacium-slørsopper som fra begynnelsen av har grønngule skiver som skyldes en gruppe antrakinon-pigmenter (phlegmaciner). Gullslørsopp er som ung vakkert gul til grønngul på hatt, skiver og på stilken. Hatten blir snart oransjebrun til sterkt rødbrun fra hattsentrum. Fargeforandringen skyldes at det grønngule phlegmacin-pigmentet blir oksidert til rødbrunt ved eksponering for sollys. I kjøttet kan man se en gul stripe under hatthuden og i «barken» nederst i knollen. Ellers er kjøttet hvitt. Knollkanten er som ung gul av velum-(slør-)tråder. Ved tilførsel av en dråpe kalilut (KOH; kaliumhydroksid) blir hattoverflaten og knollkanten blodrød (grunnet oksidering av phlegmacin).`,
    habitatAndPrevalence: `Gullslørsopp er knyttet til kalkgranskog og kalkfuruskog, iblant også til rikere, tørr sandfuruskog (Nord-Gudbrandsdalen, Ringerike). Den opptrer ofte sammen med sine «brødre»; kalkbarskogsartene kopperød slørsopp Cortinarius cupreorufus og svovelslørsopp C. sulfurinus, som begge inneholder phlegmacin-pigmenter. Den står også ofte sammen med tvillingslørsopp C. metarius. Denne «firer-banden» betraktes som gode indikatorer for kalkrikt jordsmonn, og spesielt når de opptrer samtidig gir de et klart signal om at man er i en kalkgranskog eller kalkfuruskog, og ikke i en lågurt gran-/furuskog (som ikke er så kalkrik) (Nitare 2019). Det kan ellers være vanskelig å skille disse skogtypene. Disse fire artene har også omtrent samme, vide utbredelse gjennom den boreale taigaen i Eurasia, og forekommer blant annet i rik, tørrsteppe-aktig sandfuruskog i Sibir. Disse er også funnet i vestre Nord-Amerika.

    I Norge har gullslørsoppen en svakt nordlig utbredelse; fra Ringerike og indre Telemark, over det meste av Østlandet (med et tyngdepunkt i Gudbrandsdalen), Trøndelag og nord til kalkområdene i Nordland (nord til Vefsn-Grane-Hattfjelldal). Arten er funnet også i indre fjordstrøk i Sogn, og langs fjordene på Nordvestlandet (i kalkfuruskog). På Østlandet går arten stedvis opp i fjellgranskogen, og i Alpene er dette en av Phlegmacium-slørsoppene som går høyest opp, med høydegrense på ca. 2000 moh.`,
    similarSpecies:
      "Gullslørsopp forveksles særlig med svovelslørsopp Cortinarius sulfurinus. Men den sistnevnte er mer grågrønn, etter hvert jevnt okerbrun i fargene, aldri livlig gullfarget, og reagerer heller ikke rødt ved tilførsel av en dråpe KOH på hatt og knollkant. Derimot reagerer den sterkt rosarødt med KOH på det hvite mycelet (sopptrådene) på undersiden av knollen. Her har gullslørsoppen ingen reaksjon.",
  },
  {
    id: "13",
    name: "Barbarslørsopp",
    latinName: "Cortinarius barbaricus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description:
      "Barbarslørsopp er karakterisert ved sin (som ung) vakkert okergule hatt, som står i kontrast til lilla skiver. Sporene er blant de største innenfor fagerslørsoppgruppen (Calochroi sensu stricto). Arten kan imidlertid være meget vanskelig å skille fra tvillingslørsopp.",
    characteristics: `Barbarslørsopp tilhører et artskompleks, der tvillingslørsopp C. metarius (=C. barbarorum) er den vanligste og mest kjente arten. Disse er vanskelig å skille, men er som kompleks godt karakterisert ved livlig okergule hattfarger hos unge individer, lillafarge på skiver, og en meget sterkt rosarød til blodrød fargereaksjon ved tilførsel av en dråpe kalilut (10–40 % KOH, kaliumhydroksid) på knollundersiden og hattkanten. Begge artene har store sporer, men barbarslørsoppen har de største.`,
    habitatAndPrevalence:
      "Arten er funnet i moserik kalkgranskog og iblant i kalkfuruskog, og danner mykorrhiza trolig mest med gran. Den er rimelig sikkert påvist fra Buskerud, Oppland, Møre og Romsdal og Nord-Trøndelag, men detaljutbredelsen er svært usikker på grunn av forveksling med den vanligere arten tvillingslørsopp. Barbarslørsopp synes å være en nordlig art («fra barbarenes land»), som så langt ikke er påvist utenfor Norden.",
    similarSpecies:
      "Barbarslørsopp skilles fra den svært nærstående arten tvillingslørsopp på større sporer. Det kan imidlertid være et overlapp i sporestørrelsene mellom disse (barbarslørsopp: sporer 11,5–13,5(–14) µm lange, mot tvillingslørsopp: 9,5–11,5(–12) µm lange; se Schmidt-Stohn mfl. 2017). Videre skilles tvillingslørsopp i blant på en sterkere og mer vedvarende lillafarge på stilktoppen, men denne karakteren er ikke konstant.",
  },
  {
    id: "14",
    name: "Kalksteinslørsopp",
    latinName: "Cortinarius caesiocinctus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Kalksteinslørsopp er karakterisert av en kantet, avflatet knoll nederst på stilken, og en okerbrun hatt med blåskjær i kanten som ung. Arten er sammen med den sterkere blå «storebror» koboltslørsopp Cortinarius cobaltinus blant våre sjeldneste og mest eksklusive kalkbarskogsopper, og opptrer bare i våre rikeste og mest velutviklede kalkgranskoger.",
    characteristics: `Kalksteinslørsopp har en lyst gråokerbrun hatt med et svakt blåskjær som ung, helst langs kanten. Skivene er lyst lilla, men lillatonen opptrer ofte bare i skiveeggen. Stilken er blågrå, med en sterkt kantet og flattrykt knoll nederst. En dråpe med kaliumhydroksid (KOH 10–40 %) gir sterkt rosarød farge på knoll og hattkant.`,
    habitatAndPrevalence: `Kalksteinslørsopp er funnet mest i kjerneområdene for kalkgranskog i Norge; med et fåtalls funn ved Randsfjorden og Mjøsa på Østlandet, dessuten enkeltfunn i Etnedal og Østerdalen, men hovedutbredelsen er i Steinkjer-Snåsa-området i Nord-Trøndelag med et titalls funn (per 2021). Arten er registrert nord til Grane i Nordland. Sammen med funn på omtrent samme breddegrad i Sverige, representerer dette verdensnordgrensen for arten. Arten har et kjerneområde i Jämtland i Sverige, og er funnet sør til Dalarne. Den har en tilsvarende utbredelse i nordøstre og midtre deler av Finland.

    Arten er kun så vidt kjent utenfor Norden (funn fra Nordøst-Frankrike og Nord-Italia; Schmidt-Stohn mfl. 2018), og har mer enn 25 % av sine totale forekomster i Norge.`,
    similarSpecies: `Kalksteinslørsopp er nært beslektet med koboltslørsopp Cortinarius cobaltinus, og de opptrer i samme områder; koboltslørsopp har imidlertid en mer sørlig tendens i Norden, og skiller seg ut ved å være kraftig lillablå på deler av hatten som helt ung. Videre har kalksteinslørsopp litt lengre og smalere sporer enn koboltslørsopp, men sporevariasjonen mellom de to overlapper, slik at artene ikke alltid kan identifiseres på grunnlag av denne karakteren (Schmidt-Stohn mfl. 2018).

    For øyeblikket er disse to å betrakte som semi-kryptiske arter, det vil si arter som har forskjeller i utseende (morfologiske karakterer), men der disse karakterene overlapper, og det ikke alltid er mulig å skille dem uten en DNA-analyse (Schmidt-Stohn mfl. 2018).`,
  },
  {
    id: "15",
    name: "Rasmarkslørsopp",
    latinName: "Cortinarius caesiocortinatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description:
      "Rasmarkslørsopp er en av de hyppigst forekommende Phlegmacium-slørsoppene i kalklindeskog. Denne arten forekommer ofte tallrik der den først finnes, og danner store buer eller hekseringer i rasmarkene.",
    characteristics: `Arten er karakterisert ved å ha en varmt gulbrun hatt, som ung med reint gul hattkant. Hatten mangler rester av velum (hylster). Skivene er blekt grå til gråblå, men blåtonen forsvinner svært hurtig, og de blir snart gråbrune. Stilken er gjerne hvitaktig, men med en karakteristisk gultone på, og litt over, knollkanten. Knollen skiller seg fra mange liknende arter på at den er mer langsmal; altså gjerne dypere/lengre enn den er bred. Knollkanten er avrundet, ikke skarpt kantet. Arten har rikelig med slørrester øverst på stilken, som farges mørkebrune av det mørke sporepulveret som drysser fra skivene. Er man i tvil om man har funnet rasmarkslørsopp, bør den studeres under mikroskopet; denne arten har nemlig svært karakteristiske, rundaktige, sterkt ornamenterte sporer med høye vorter (skorper).`,
    habitatAndPrevalence:
      "Rasmarkslørsopp er, med et par unntak, funnet i kalklindeskog, og oftest i bratte, ustabile rasmarker der man beveger seg med kurven i munnen og begge armene i godt grep omkring lindegreinene som henger utover ras-skarene. Arten er per 2019 kjent fra et snaut tredvetalls lokaliteter i Norge, og er utbredt i hele kalklindeskogs­arealet, fra Grenland til Ringerike, med en nordlig utpost under hassel og eik ved Randsfjorden. I Sørøst-Sverige opptrer rasmarkslørsopp i kalkeik- og hasselskog, og i Mellom-Europa under bøk. Flere nærstående arter opptrer på tørre, varme lokaliteter under eik sørover i Europa.",
    similarSpecies: `Rasmarkslørsopp kan forveksles med flere kalklindeskogsarter i fagerslørsopp-gruppa (seksjon Calochroi) som har gul hattkant som ung, slik som lindefagerslørsopp Cortinarius sublilacinopes. Artene i denne gruppa har imidlertid tydelig lilla skiver som unge, og dessuten en bred, flat, kantet knoll nederst.

    Osloslørsopp Cortinarius osloensis og prinsesseslørsopp Cortinarius mariekristinae (=C. aff. humolens) kan også forveksles med rasmarkslørsopp, men disse har gule skiver som unge, og har også en markert, kantet knoll.`,
  },
  {
    id: "16",
    name: "Birislørsopp",
    latinName: "Cortinarius marklundii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Birislørsopp tilhører et artskompleks med tyngdepunkt i Middelhavsområdet. Genetiske analyser viser at den varianten vi finner i Norge, trolig utgjør en egen art, som har et tyngdepunkt i skandinaviske lindeskoger. Birislørsoppen er karakterisert av en olivenbrun, seinere rødbrun hatt som skifter farge i tørt og vått vær (hygrofan hatt), samt blå skiver som ung.",
    characteristics: `Birislørsoppen er karakterisert ved en olivenbrun hatt, som seinere anløper mer varmt oker til rødbrunt, iallfall hvis den står litt lysåpent. Hatten er videre ofte tofarget; ytre del er mørk og vasstrukket (hygrofan) i normalt fuktig vær, men endrer farge til lysere i tørt vær. Hatten er dessuten fettaktig til klebrig, og ofte med et fint glimmeraktig/sølvaktig skinn av fine velumtråder som ung. Skivene og stilken er blå hos unge individer, men blåfargen forsvinner raskt. Sporene er mandel- til sitronformete, med velavgrensete vorter.`,
    habitatAndPrevalence:
      "Birislørsoppen ble opprinnelig beskrevet i 1983 basert på materiale fra Biri og Schwarzwald, derav det norske navnet. Siden har det vist seg at varianten fra Norge er genetisk avvikende, og er knyttet til kalklindeskog, samt til kalkbøkeskog enkelte steder i Tyskland og Frankrike, og til reinroseheier i Spania. Arten har et tyngdepunkt i Oslofjord-Ringerike-Biri-området og Vänern-Öland-Gotland-området i Sverige. Arten er nå (per 2021) kjent fra ca. 20 lokaliteter i Norge (tilsvarende i Sverige).",
    similarSpecies:
      "Birislørsoppen kan forveksles med flasslørsopp Cortinarius arcifolius. Den sistnevnte kan dog skilles ut på som regel tydelige, hudaktige velumlapper på hatten og på knollkanten. Også arter i fibret slørsopp Cortinarius glaucopus-komplekset kan forveksles med birislørsopp, men disse opptrer som regel i barskog, og de har en grovt, innvokst fibret hattoverflate.",
  },
  {
    id: "17",
    name: "Katriinaslørsopp",
    latinName: "Cortinarius catharinae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Katriinaslørsopp er en av våre aller sjeldneste kalklindeskogsarter, og er bare kjent fra noen få funn i Grenlandsområdet. Arten kan forveksles med et knippe liknende arter i fagerslørsoppgruppa (seksjon Calochroi) som også opptrer i dette habitatet.",
    characteristics: `Fruktlegemene hos katriinaslørsopp er middels store, med ofte ganske langsmal stilk. Hatten er gjerne 3–8 cm bred, glatt, og sterkt slimet i fuktig vær. Den er ganske variabel i fargen, først gjerne lyst okergul til hvitaktig hvis den er gjemt under et lag med lauv. Seinere blir den mer okerbrun fra sentrum. Skivene er vakkert og ganske vedvarende lyst lillablå, tilslutt mer gråbrune. Stilken blir gjerne 4–7 cm lang og 0,8–1,5 cm bred. Knollen nederst er kantet, bred og flat, opp til ca. 4 cm bred.

    Stilkfargen er normalt gråhvit, sjelden med en svak lillatone øverst. Kjøttet er (grå)hvitt. Lukten kan være svak i begynnelsen, men blir gjerne tydelig jord/støvaktig med alder. Dryppes kaliumhydroksid-løsning (KOH 10–40 %) på hatten gir dette en sterkt blodrød farge, mens KOH på knollundersiden gir en sterk rosafarge.
    
    Sporene er mellomstore, 9,5–10,5 x 5,5–6,5 µm, mandelformete til noe mer ellipsoide, iblant svakt sitronformete, og sterkt og grovt skorpeaktig eller nettaktig vortet. Hatthuden er tykk, og en del hyfer blir tydelig rosa ved reaksjon med KOH-løsning.`,
    habitatAndPrevalence:
      "Katriinaslørsopp er her til lands kun kjent fra et par sikre, verifiserte lokaliteter i Skien-Porsgrunn-området (per 2021). Arten forekommer i kalklindeskog under lind og hassel, på små kalkhyller med anrikning av en del lauvstrø. I Mellom-Europa opptrer den mest i kalkbøkeskog, og i Middelhavsområdet mest i steineikeskog. Arten er en av de vanligere i fagerslørsoppgruppen i kalkbøkeskoger i Mellom-Europa.",
    similarSpecies: `Tidligere ble fagerslørsopper (seksjon Calochroi) med hvitaktig hattkant som ung regnet som én art (Cortinarius parvus eller C. calochrous var. parvus). Det viser seg imidlertid at dette komplekset består av en hel serie med arter, alle knyttet til kalklindeskog i Norge, og alle er svært sjeldne. Det er kjent kun noen ytterst få funn av hver av disse artene i Norge (Brandrud mfl. 2018); hvit sokkelslørsopp Cortinarius albertii, katriinaslørsopp Cortinarius catharinae, perleslørsopp Cortinarius insignibulbus, urslørsopp Cortinarius parasuaveolens og frierslørsopp Cortinarius subgracilis. Katriinaslørsopp skiller seg fra perleslørsopp blant annet ved å ha en blodrød kaliumhydroksid (KOH)-reaksjon på hatten. Perleslørsopp blir bare rød ved reaksjon med KOH på knollen, ikke hatten.

    Hvit sokkelslørsopp har en sterkt (rosa-)rød KOH-reaksjon også på hatten, men denne skilles fra katriinaslørsopp ved at den har reint hvit hattfarge som ung, og skiver som kun er svakt og forgjengelig lillagrå (mens katriinaslørsopp har vedvarende lilla skiver). Urslørsopp har også rød reaksjon med KOH, men skilles fra katriinaslørsopp ved å gjerne ha lilla toner på hatt, stilk og velum på knollkanten som ung. Dessuten er hatten gjerne hakket mer hudfarget (nesten rosabrun). Frierslørsopp har en middels sterk KOH-reaksjon på hatten; KOH gir en svakt rosagrå farge på hattkanten på denne.`,
  },
  {
    id: "18",
    name: "Solroseslørsopp",
    latinName: "Cortinarius cisticola",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "CR",
    description:
      "Solroseslørsopp er en middelshavsart som har noen nordlige utpostlokaliteter på tørre, varme og ganske solåpne plasser i Sør-Skandinavia. Arten skiller seg fra andre fagerslørsopper (seksjon Calochroi) ved at den som ung kombinerer en gul hattkant med en ganske smal, kantet knoll nederst.",
    characteristics: `Solroseslørsoppen er karakterisert ved en okergul hatt, lilla skiver og en stilk med en markert, kantet (men ikke bred og flat) knoll. Når man påfører en dråpe med kalilut (10–40 % KOH; kaliumhydroksid), blir knollundersiden tydelig rosarød, mens hatt(kanten) blir mer ureint rødbrun til rosabrun.`,
    habitatAndPrevalence: `Denne arten er en sørlig og varmekjær art som trives best i ganske «öppna landskap», enten det er i middelhavsvegetasjon under solrose Helianthemum spp., diverse Cistus-arter og steineik, eller i de åpne løvengene på Gotland under eik og hassel. På Öland-GotIand og i England kan den også opptre i tørr-enger med solrose, som den etter alt å dømme danner mykorrhiza med (derav det norske navnet).

    I Norge, per 2021, er den kun kjent fra et par, ekstreme utpostlokaliteter i Askerskjærgården, i tørr kalkskifergrus i solvarm kalklindeskog. Artens voksested i Norge, kalklindeskog, er godt undersøkt for slike slørsopper, og det er grunn til å tro at dette er en av Norges sjeldneste sopper. De norske forekomstene er trolig svært gamle rest-forekomster (relikter) fra varmetida.`,
    similarSpecies: `Arten kan forveksles med flere okerfargete arter i fagerslørsopp-komplekset Cortinarius calochrous, men disse opptrer gjerne i kalkbarskog. I kalklindeskogen kan solroseslørsopp nok forveksles med gul fagerslørsopp Cortinarius sublilacinopes, som også er varmt okergul på hatten. Men sistnevnte reagerer negativt med KOH.

    Katriinaslørsopp Cortinarius catharinae likner også (med omtrent samme KOH-reaksjon), men er lysere i hattkanten som ung. Begge forvekslingsartene har også en bredere, flatere knoll, og opptrer gjerne i organisk jord (tykt lauvstrø), mens solroseslørsopp står i tørr mineralgrus.`,
  },
  {
    id: "19",
    name: "Koboltslørsopp",
    latinName: "Cortinarius cobaltinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Koboltslørsopp er en art som har lillablå hattkant og skiver som ung, og er blant våre aller sjeldneste og mest eksklusive kalkbarskogsopper. Den er bare funnet på grunnlendt kalkstein i noen få områder på Ringerike, Hadeland og Mjøs-området.",
    characteristics: `Koboltslørsopp er karakterisert ved sine vakre lillablå farger på hattkant eller hele hatten på helt unge fruktlegemer. Snart anløper hatten okerbrunt fra sentrum, og kan iblant få olivengrønne toner der blått møter okerbrunt. Skivene er lyst lilla på unge individer. Ser man nøyere etter, er skivene ofte egentlig grå, med en sterkt lillafarget skiveegg. Stilken har en markert, sterkt kantet, og avflatet knoll nederst. En dråpe kalilut (10-40 % KOH; kaliumhydroksid) gir sterkt rosarød farge på knollkant, knollunderside og hattkant.`,
    habitatAndPrevalence: `Koboltslørsopp har streng tilknytning til kalkbarskog, og vokser nesten alltid i kalkgranskog, men kan muligens opptre også i rein kalkfuruskog. Den vokser alltid på tynt jordsmonn, ofte bare i et tynt moselag over kalkstein, og ofte på overflater med karstformer, det vil si kalkstein med hull og sprekker som skyldes kjemisk forvitring. Den er også funnet i kanten av gamle kalkbrudd, der slike kalkknauser kan være eksponert.

    Arten har et lite utbredelsesområde i Norge; fra Ringerike og Tyrifjorden over Hadeland til Mjøs-traktene. Fra Sverige og Finland er det foreløpig bare gjort noen få funn (i Finland nord til Kuusamo i Nordøst-Finland), og fra utenfor Norden er arten bare dokumentert med et par funn fra Østerrike og Frankrike.`,
    similarSpecies:
      "Koboltslørsopp har en lysere «lillebror», nemlig kalksteinslørsopp Cortinarius caesiocinctus. Sistnevnte har kun en svak blåtone i hattkanten som ung, men ellers er de ganske like. Sporene er ofte litt mindre på koboltslørsopp, men de kan overlappe i størrelse mellom artene. I Norge kan artene et stykke på veg skilles på utbredelsen; koboltslørsopp er kun funnet på lavere deler av Østlandet, mens kalksteinslørsopp har sin hovedutbredelse i Trøndelag (-Nordland), der koboltslørsopp aldri er funnet. Se for øvrig mer om disse artene under kalksteinslørsopp.",
  },

  {
    id: "20",
    name: "Krattslørsopp",
    latinName: "Cortinarius caerulescentium",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Krattslørsopp opptrer mest i kalklindeskog i Norge, men er også funnet flere ganger i hasselkratt på kalk, derav det norske navnet. Den har en karakteristisk, lyst gråblå hatt som ung.",
    characteristics: `Krattslørsopp er den «bleke lillebroren» til indigoslørsopp Cortinarius eucaeruleus. Som helt ung er krattslørsoppen vakkert, lyst himmelblå til gråblå, men blekner snart til lyst gråbrun eller okerhvit. Hatten er karakterisert av et fint mønster av radiære, innvokste, mørke tråder. Dette finnes også hos indigoslørsopp, men denne skilles fra krattslørsopp ved å ha dypt blåfiolette farger på hatt (og skiver) som helt ung. Sporene hos begge er ellipsoide, men noe sterkere ornamenterte (vortete) hos sistnevnte.`,
    habitatAndPrevalence:
      "Denne arten har, som indigoslørsopp, et tyngdepunkt i kalklindeskogen i indre Oslofjord til Ringerike, men er i motsetning til indigoslørsopp også så vidt funnet i Grenland (Porsgrunn). Den skiller seg dessuten markert ut ved at den også forekommer i svært gamle kalk-hasselkratt i kulturlandskapet på Ringerike og Hadeland. Verdens nordligste kjente forekomst, per 2021, ligger i Tingelstad, Gran på Hadeland. Et titalls lokaliteter er kjent i dag, og generelt vurderes forekomstene å være svært gamle, reliktpregete bestander.",
    similarSpecies:
      "Krattslørsopp og den dypblå indigoslørsoppen Cortinarius eucaeruleus kan være temmelig like når blåfargen på sistnevnte blekes av sol og regn. Se ellers Kjennetegn for sammenlikning.",
  },
  {
    id: "21",
    name: "Ladegårdsslørsopp",
    latinName: "Cortinarius cordatae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Ladegårdslørsopp er en karakteristisk, vakker art, som i Norge kun er kjent fra et par steder på Bygdøy, Oslo («Ladegårdsøen») og fra skjærgården i Bærum-Asker-Røyken. Antagelig er dette en av Europas sjeldneste slørsopper, med et tyngdepunkt i kalklindeskog i Norge og Sverige.",
    characteristics: `Ladegårdslørsopp karakteriseres av en sterkt kantet, knollet stilk (knollen er bred og flat), sterkt slimet hatt som nærmest gir et filtet inntrykk som tørr, og en hattfarge som er lillagrå eller lillaflekket hos unge individer (seinere musegrå). Videre er skivene og stilken sterkt og ganske vedvarende lilla. Når man påfører en dråpe med kalilut (10–40 % KOH; kaliumhydroksid) blir knollundersiden tydelig rosarød, mens hattkanten blir mer ureint rødbrun til rosabrun.`,
    habitatAndPrevalence:
      "Dette er en av de mest eksklusive kalklindeskogsartene. Det ser ut til at ladegårdsslørsopp har en hovedtilknytning til kalklindeskog; i Oslofjordsområdet og ved Vänern i Sverige. Utbredelsen ellers i Europa er lite kjent, men gruppen arten tilhører er etterhvert rimelig godt undersøkt, også med DNA-undersøkelser, og arten er åpenbart svært sjelden; utenfor Skandinavia er den så langt, per 2021, kun dokumentert fra et par funn i eikeskoger i Ungarn og Spania.",
    similarSpecies: `Ladegårdsslørsopp kan primært forveksles med ringeriksslørsopp Cortinarius molochinus, som også har lillaflekket hatt som ung, men mindre sporer. Dessuten er ringeriksslørsopp, per 2021, bare funnet på et par lokaliteter ved Tyrifjorden/Holsfjorden, og ved Slemmestad (Røyken). Ladegårdsslørsopp ser ut til å være den eneste arten med lillatoner på hatten og rosarød KOH-reaksjon som opptrer i skjærgården i Oslo-Bærum-Asker. Den nærmeste europeiske slektningen av ladegårdslørsopp er lys ametystslørsopp Cortinarius violaceipes (som ung har denne gjerne sterkt lilla hatt, men mindre sporer), men den er i Norge kun påvist i Bamble.

    Ladegårdsslørsopp står også nær arter i fagerslørsopp-komplekset, som katriinaslørsopp Cortinarius catharinae og solroseslørsopp Cortinarius cisticola, som også har en sterkt rosa KOH-reaksjon på undersiden av knollen. Sistnevnte arter er imidlertid mer okergule på hatten, og helt uten lillatoner. Også arter tilhørende andre slørsoppgrupper, med helt andre mikrokarakterer (annen type hatthud, andre slags sporer) kan ha lillablå hatt. Dette gjelder særlig indigoslørsopp Cortinarius eucaeruleus, som er dypt blåfiolett som ung, men skilles fra ladegårdslørsopp blant annet på at hattoverflaten har et mønster av innvokste tråder. Indigoslørsopp reagerer dessuten aldri rosa med KOH.`,
  },
  {
    id: "22",
    name: "Loffslørsopp",
    latinName: "Cortinarius corrosus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description:
      "Loffslørsopp er del av en hel rekke med arter i fagerslørsopp-gruppen (Calochroi) som ofte opptrer sammen i kalkbarskog. Det norske navnet sitt har den fått fra fargen på hatten, som er gyllenbrun, omtrent som en loff.",
    characteristics: `Loffslørsopp er en ganske stor art (med opp til ca. 10 cm bred hatt), og har som navnet antyder, en jevn, okerbrun farge på hatten, som kan påminne om en loff eller et franskbrød. Skivene er gråhvite hos unge individer, og stilken har en markert avsatt, kantet knoll. Hattkanten og knollundersiden reagerer negativt (svakt brunaktig) når en dråpe med kalilut (10–40 % KOH, kaliumhydroksid) blir påført.`,
    habitatAndPrevalence: `Denne arten opptrer i grunnlent, moserik kalkgranskog, gjerne på kalkknauser med karstoverflater med hull og groper. Ofte opptrer den sammen og samtidig med en rekke andre kalkgranskogsarter på såkalte hotspots. Loffslørsopp står ofte sammen med for eksempel kopperrød slørsopp Cortinarius cupreorufus, silurslørsopp C. dalecarlicus, svolvelslørsopp C. sulfurinus og rosaskivet slørsopp C. piceae.

    Loffslørsopp er bare med sikkerhet kjent fra Sørøstlandet, i kalkområdene fra Eikeren over Ringerike-Randsfjordsområdet og nord til Mjøsa, med enkeltfunn sør til Porsgrunn. I Sverige er arten funnet nord til Jämtland, og den har ellers en vid utbredelse i høyereliggende kalkbarskogsområder i Mellom-Europa.`,
    similarSpecies:
      "Loffslørsopp kan være vanskelig å skille fra silurslørsopp Cortinarius dalecarlicus som den kan opptre sammen med. Men sistnevnte har en hatt som er mer okergul, og blir ganske mørkt og livlig rødbrun med alder, ofte med hvite velumlapper. Silurslørsopp har også en svak rosa-lilla fargetone i skiveeggen som ung. Som utvokste kan loffslørsopp og svovelslørsopp Cortinarius sulfurinus se svært like ut, men sistnevnte har grønngule skiver som ung.",
  },
  {
    id: "23",
    name: "Gul vrangslørsopp",
    latinName: "Cortinarius cruentipellis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description:
      "Gul vrangslørsopp er en av de vanligere kalklindeskogs-spesialistene med et førtitalls kjente forekomster i Norge per 2021. Arten er ganske liten, og karakteriseres av okergul-okerbrun, litt sølvskimrende hattoverflate, gråhvite skiver og hvitaktig stilk som gjerne anløper noe gulaktig med alder.",
    characteristics: `Gul vrangslørsopp tilhører en gruppe arter som har en tynn, tosjiktet hatthud. Denne typen hatthud opptrer blant annet hos fibret slørsopp Cortinarius glaucopus og birislørsopp C. camptoros. Hattoverflaten hos disse har en ofte innvokst trådet struktur av mørkere og lysere striper/fiber. De fleste av disse artene har imidlertid blå skiver som unge, mens gul vrangslørsopp har gråhvite skiver. Gul vrangslørsopp er også, som navnet indikerer, mer gul på hatten og anløper også etterhvert mer gulaktig farge på stilken og i kjøttet.`,
    habitatAndPrevalence:
      "Arten er utbredt i nesten hele det norske kalklindeskogsområdet; Grenland, Røyken-Asker-Oslo, samt Ringerike-Hadeland. Oftest opptrer den på løs mineralgrus (kalkskifergrus) i rasmark. Den opptrer også i rein kalkhasselskog (uten lind), i gammel beiteskog og i tilknytning til gamle gravhauger, særlig på Ringerike-Hadeland. Som i kalklindeskogen, vurderes forekomstene her å være gamle rest-forekomster (relikter) fra varmetida, og indikerer at disse hassellundene kan være meget gamle elementer i kulturlandskapet.",
    similarSpecies: `I kalklindeskog er det bare én annen art med gråhvite skiver som kan forveksles med denne arten, nemlig vrangslørsopp Cortinarius multiformium. Vrangslørsopp er en litt kraftigere art, med en gjerne tilspisset knoll, og mer rødbrun til okerbrun, tydelig innvokst trådet hatt.

    Eldre eksemplarer av gul vrangslørsopp kan være vanskelig å skille også fra osloslørsopp Cortinarius osloensis, men sistnevnte har gule skiver som ung.`,
  },
  {
    id: "24",
    name: "Kopperrød slørsopp",
    latinName: "Cortinarius cupreorufus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description:
      "Kopperrød slørsopp er en fargeglad kameleon, som opptrer både med blå, grønne og purpurbrune farger. Dette er en av de klareste og mest brukte indikatorartene på kalkbarskogs-hotspots med mange sjeldne og truete kalksopper.",
    characteristics: `Kopperrød slørsopp er en fargeglad kameleon, som opptrer både med blå, grønne og purpurbrune farger. Dette er en av de klareste og mest brukte indikatorartene på kalkbarskogs-hotspots med mange sjeldne og truete kalksopper.`,
    habitatAndPrevalence: `Kopperrød slørsopp er en trofast kalkbarskogsart; det vil si at den opptrer regelmessig i våre rikeste kalkgranskoger og kalkfuruskoger. Innenfor granas naturlige utbredelse (Østlandet, Trøndelag og Nordland) opptrer den mest i moserik kalkgranskog, gjerne på helt grunnlendt, knudrete og hullete kalkstein (karst-overflater). I fjordstrøk på Nordvestlandet opptrer den i noe rasmarkspreget og svakt sesongfuktig kalkfuruskog, og i et par tilfeller er den funnet i rik, tørr, kontinental sandfuruskog.

    Arten er utbredt over det meste av Sør- og Midt-Norge fra Bamble til Hemnes i Nordland, men mangler på Sørlandet og Vestlandet bortsett fra enkelte forekomster i indre Hardanger og indre Sogn. Den har sitt tyngdepunkt i kalkområdene på (Eikeren-)Ringerike til Mjøsa, og i enkelte tilliggende dalstrøk som Sigdal-Rollag, Nordre Land samt i Nord-Gudbrandsdalen. Den har også et isolert kjerneområde i fjordsidene langs Storfjorden i Møre og Romsdal. Arten regnes som en av våre viktigste indikatorarter på kalkbarskog (Nitare 2019). 
    
    Kopperrød slørsopp opptrer gjerne sammen med en rekke andre kalkbarskogs-Phlegmacium arter, for eksempel gullslørsopp C. aureofulvus, tvillingslørsopp C. metarius og svovelslørsopp C. sulfurinus. Disse fire artene har også en liknende, vid utbredelse gjennom den boreale taigaen i Eurasia og i vestre Nordamerika. I Sibir virker det som steppeliknende sandfuruskoger er det viktigste voksestedet.`,
    similarSpecies: `Kopperrød slørsopp kan med sine grønne skiver og sin grågrønne, etter hvert purpurbrune hatt knapt forveksles med noen andre arter i sitt voksested (kalkbarskog). I kalklindeskog kan den forveksles med den mer lillagråblå rødoliven slørsopp Cortinarius rufo-olivaceus (når denne er ung), men rødoliven slørsopp er bare kjent fra to kalklindeskoger; i Sandvika og på Nes i Hole ved Tyrifjorden.

    Gotlandslørsopp Cortinarius prasinus kan også likne, men har grønnere hatt som sjelden anløper purpur, og voksested i kalklindeskog (Oslo, Asker).`,
  },
  {
    id: "25",
    name: "Silurslørsopp",
    latinName: "Cortinarius dalecarlicus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description:
      "Silurslørsopp er karakterisert av kombinasjonen av lyse, gråhvite skiver og en varmt okerbrun til rødbrun hatt. Arten er knyttet i hovedsak til kalkgranskog, og er blant våre mest eksklusive og kravfulle kalkbarskogsarter, kun funnet på de rikeste hotspot-områdene.",
    characteristics: `Silurslørsopp tilhører fagerslørsopp-gruppa (Calochroi), og har flere typiske trekk for denne; velumrester som fortoner seg som lyse lapper i hattsentrum, livlige hattfarger og en avflatet, sterkt kantet knoll nederst. Arten er videre karakterisert ved en lyst okerbrun hatt på unge individer, som gradvis anløper rødbrunt fra sentrum ved eksponering for sollys. Skivene er lyst gråhvite, men ved nærmere ettersyn ser man oftest en svak lillatone på skiveeggen. Arten reagerer mer eller mindre negativt ved tilførsel av kalilut (10–40 % KOH; kaliumhydroksid) på hattkant og knoll, det vil si at den ikke skifter farge (en meget svak rosagrå fargereaksjon kan imidlertid spores iblant).`,
    habitatAndPrevalence: `Silurslørsoppen er, som navnet hentyder, mest knyttet til kalkstein fra kambrosilur. Arten opptrer som regel på grunnlendte, moserike kalkrygger i kalkgranskog, gjerne med karstformer (hull, groper og striper) i kalksteinen, iblant sees den også på eksponert kalkstein i kanten av kalkbrudd. Noen få ganger (Snåsa) er arten registrert i kalkfuruskog, med et lite innslag av små graner. Den opptrer ofte sammen med andre sterkt kravfulle kalkbarskogsopper, som kalksteinslørsopp Cortinarius caesiocinctus, koboltslørsopp C. cobaltinus og loffslørsopp C. corrosus.

    Silurslørsopp har en ganske vid utbredelse på Sørøstlandet, med kjerneområde på Ringerike-Hadeland-Toten, men er også funnet i Drammensdalen, Røyken, Etnedal og Hallingdal. I tillegg har arten et kjerneområde i Trøndelag, på kalkstripene omkring Snåsavatnet. Arten er svært sjelden i Mellom-Europa, med sikre funn bare fra Foralpene i Frankrike og Østerrike.`,
    similarSpecies: `Silurslørsopp kan forveksles med loffslørsopp Cortinarius corrosus, men sistnevnte har ikke så livlig okerbrune og rødbrune farger, men større sporer. Dessuten har aldri loffslørsopp noe lillaskjær i skiveeggen.

    Silurslørsopp kan videre forveksles med rosaskiveslørsopp Cortinarius piceae, men denne har små, tiltrykte brune velumskjell på hatten og tydelig lillaskjær på (hele) skiveflaten (ikke bare i eggen), og det har ikke silurslørsopp.`,
  },
  {
    id: "26",
    name: "Gyllenbrun slørsopp",
    latinName: "Cortinarius elegantior",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "LC",
    description:
      "Gyllenbrun slørsopp regnes som en kalkbarskogsart, men har faktisk flertallet av sine forekomster utenfor kalkbarskogen. Arten karakteriseres av (oliven-)okerbrun til mørkt rødbrun hatt, og lyst voksgule skiver.",
    characteristics: `Gyllenbrun slørsopp er en kraftig, storvokst art (hatten blir opp til 12 cm bred). Som ung er hatten okerbrun til olivenoker, seinere blir den mer gyllent rødbrun. Skivene er som unge lyst voksgule, snart mer okerbrune.

    Stilken er hvitaktig til svakt messingfarget, med en markert, kantet knoll nederst. Kjøttet er hvitt til gulhvitt, iblant svakt safrangult til lakserosa i basis av knollen. Når en dråpe med kalilut (10–40 % KOH; kaliumhydroksid) tilføres kjøttet nederst i knollen, reagerer kjøttet med en vinrød reaksjon, mens resten av fruktlegemet reagerer negativt med KOH.`,
    habitatAndPrevalence: `Denne arten danner mykorrhiza oftest med gran, og dernest med hassel, lind og iblant med lavlandsbjørk. Den opptrer mest i rik lågurtgranskog, en del i kalkgranskog (ofte sammen med kanarigul slørsopp Cortinarius meinhardii), og iblant også i kalklindeskog (gjerne der det forekommer gran), samt i rike hasselskoger. I hagemark og på kalkmark i parker kan arten opptre under lavlandsbjørk.

    Gyllenbrun slørsopp har en ganske sørlig kystutbredelse, og forekommer mest i boreonemoral og sørboreal sone. På Østlandet opptrer den bare i lavlandet inn til Mjøsa, og langs kysten mest til Møre, muligens med et par utpost-lokaliteter i Sør-Trøndelag.`,
    similarSpecies: `Gyllenbrun slørsopp kan lett forveksles med svovelslørsopp Cortinarius sulfurinus, men sistnevnte har en tydeligere grønngul til svovelgul tone på hatten som ung, skivene er sterkere grønngule, og arten har tydelige grønngule velum-(slør-)rester på knollkanten. Disse forskjellene viskes imidlertid ut med alder, og da er den eneste sikre skille-karakteren reaksjonen med kalilut.

    Når KOH tilføres kjøttet nederst i knollen på gyllenbrun slørsopp, blir det en vinrød reaksjon, mens svovelslørsopp reagerer negativt. Motsatt gir en dråpe KOH på det hvite mycelet på undersiden av knollen ingen reaksjon hos gyllenbrun slørsopp, mens mycelet på svovelslørsopp reagerer med en intens rosarød farge. Svovelslørsopp har også en videre mellom- og nordboreal utbredelse innover på Østlandet, og i Trøndelag nord til Nordland, noe gyllenbrun slørsopp ikke har.`,
  },
  {
    id: "27",
    name: "Indigoslørsopp",
    latinName: "Cortinarius eucaeruleus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Som ung er indigoslørsoppen umulig å ta feil av, der den lyser mot deg i kalklindeskogen med dypt blåfiolett hatt. Arten kan danne hekseringer med mange fruktlegemer, og har store bestander på enkelte lokaliteter, mens den kan mangle helt på nabo-lokalitetene.`,
    characteristics: `Indigoslørsopp er som ung iøynefallende sterkt blåfiolett på hatten, og med noe lysere blåfiolette skiver, stilk og kjøtt. Stilken har en middels bred, kantet knoll nederst. Arten er videre karakterisert ved et tydelig innvokst trådet mønster på hatten som dannes av radiære striper/årer av mørkere tråder. Disse trådene framtrer særlig tydelig når hatten blekes med alder. Sporene er ellipsoide, og sterkt, nesten «piggete» ornamentert.`,
    habitatAndPrevalence: `Arten har, til tross for sine stedvis ganske store forekomster, en meget begrenset utbredelse, knyttet til indre Oslofjord (Røyken-Asker-Oslo), samt et par forekomster på Nes ved Tyrifjorden (Holsfjorden). Den mangler helt i Grenland. Den er kjent fra et titalls forekomster per 2021. Indigoslørsopp vokser mest i ustabil skifergrus i små rasmarker, men kan også opptre på små, helt grunnlendte kalkknauser.`,
    similarSpecies: `Den iøynefallende, mørkt fiolette fargen på unge fruktlegemer avblekes raskt med alder, og arten kan da være vanskelig å skille fra krattslørsopp Cortinarius caerulescentium som er lyst blågrå. Den dype blå fargen sitter imidlertid ofte igjen under bladrester (som beskytter mot sollys). Dessuten har indigoslørsopp sterkere ornamenterte sporer enn krattslørsopp.

    Overflatisk kan indigoslørsopp også likne andre arter i kalklindeskog med lillablå hatt (som ametystslørsopp Cortinarius sodagnitus), men disse reagerer rødt ved tilførsel av en dråpe kaliumhydroksid (KOH) på hatt eller knollkant. Indigoslørsopp har ingen fargereaksjon med KOH.`,
  },
  {
    id: "28",
    name: "Skyggeslørsopp",
    latinName: "Cortinarius flavipallens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Skyggeslørsopp er ganske anonym, og en svært sjelden Phlegmacium-slørsopp, som per 2021 kun er funnet én gang i Norge. Den er meget sjelden også ellers i Norden, men ut i fra dagens kunnskap om voksested, tyder alt på at denne, som sine slektninger i fagerslørsoppgruppa (Calochroi), er strengt bundet til kalkskog.`,
    characteristics: `Skyggeslørsopp er, som flere av sine mer kjente slektninger i fagerslørsoppgruppa (Calochroi), strengt bundet til kalkskog. Den har en okerbrun til okergul hattoverflate, grå (til blågrå?) skiver, og gråhvit stilk med en avflatet, skarpt kantet knollet stilkbasis. Undersiden av knollen blir rosarød ved tilførsel av en dråpe kalilut (10–40 % KOH; kaliumhydroksid), mens hattkanten blir rødbrun.`,
    habitatAndPrevalence: `Skyggeslørsoppen har levd en anonym «skyggetilværelse» i de dype, norske kalkgranskoger, inntil den ble funnet for første – og foreløpig eneste – gang i Norge i 2017 (i Etnedal). Dette skjedde omtrent samtidig med at den ble funnet som ny art for Sverige, fra Jämtland i 2016 (Schmidt-Stohn mfl. 2017).

    Per 2021 er denne arten altså kjent fra kun én lokalitet i Norge, en i Sverige, og tre i Finland, alle i kalkgranskog. Både det norske og det svenske funnet var fra mer eller mindre sesongfuktig kalkgranskog som var påvirket av kalkrikt sigevann.`,
    similarSpecies: `Skyggeslørsopp er, med sitt ganske anonyme utseende, mulig å forveksle med en rekke andre fagerslørsopper (Calochroi). Mest likner den nok på silurslørsopp Cortinarius dalecarlicus, men sistnevnte har som ung gråhvite skiver med en svakt lilla skiveegg, og reagerer negativt ved tilførsel av kalilut.

    Rosaskiveslørsopp Cortinarius piceae kan antagelig også forveksles med skyggeslørsopp, men den har alltid en lilla-rosatone på unge skiver, og som regel tett med små, tiltrykte brune velumskjell i hattsentrum. Materiale som så langt er undersøkt tyder på at skyggeslørsopp er helt uten lillatoner på unge skiver, og at den har lite eller manglende velumrester på hatten.
    
    Kristinslørsopp Cortinarius kristinae likner også på skyggeslørsopp, og har samme sterke reaksjon med KOH på knollundersiden. Kristinslørsopp har imidlertid ikke så avflatet og skarpt kantet knoll, og vokser som regel i lågurtgranskog, ikke kalkgranskog, og er dessuten ofte funnet i yngre skog.`,
  },
  {
    id: "29",
    name: "Gulgrønn melslørsopp",
    latinName: "Cortinarius flavovirens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Gulgrønn melslørsopp er en kraftig art som er svært sjelden, men når den først forekommer, danner den ofte store hekseringer med mange fruktlegemer. Arten er gulgrønn til grågrønn som ung, snart mer olivenbrun, men kjennes best igjen ved sin karakteristiske lukt når man snitter soppen; en blanding av lukten av rått mel, og en søtlig, fruktaktig til parfymert lukt. Mellukten kommer tydelig fram hvis man smaker på soppen.`,
    characteristics: `Gulgrønn melslørsopp tilhører en gruppe arter med grønngule pigmenter (antrakinon-pigmenter) blant annet i skivene på unge eksemplarer. På denne arten er riktignok gultonene i skivene iblant svært svake, og kjøttet er reint hvitt. Men hatten, og særlig den innrullete hattkanten på unge eksemplarer, er alltid tydelig gulgrønn. Det er imidlertid lukten som er det viktigste kjennemerket på denne arten, og som gjør at man sikkert kan artsbestemme også eldre eksemplarer der det er lite igjen av de gulgrønne fargene. Lukten har to komponenter; én søtlig og én som påminner om rått mel.`,
    habitatAndPrevalence: `Gulgrønn melslørsopp forekommer i kalklindeskog på helt grunt til litt dypere jordsmonn, og er også funnet i rein kalkhasselskog. Den har sine største norske forekomster på Bygdøy, men finnes også i Askerskjærgården fra Løkenes/Vettre til Elnestangen, samt på Hadeland (gamle hasselkratt/hassellunder i kulturlandskapet). Utenfor Norge har arten et tyngdepunkt i kalk-løvengene på Gotland under eik og hassel, samt i kalkhasselskoger på Öland, og enkelte kalkrike bøkeskoger i Danmark. I Mellom-Europa kryper arten oppover i høyden og har sine hovedforekomster i fjellnære bøkeskoger.`,
    similarSpecies: `Enkelte andre arter med grønngule til voksgule skiver hos unge individer, som for eksempel osloslørsopp Cortinarius osloensis og gyllenbrun slørsopp Cortinarius elegantior, finnes i likhet med gulgrønn melslørsopp i kalklindeskog, men disse har alle en annen lukt, og dessuten betydelig større sporer.`,
  },
  {
    id: "30",
    name: "Dueblå slørsopp",
    latinName: "Cortinarius foetens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Dueblå slørsopp er en stor art med gråblå farger, innvokst trådet-fibret hatt og med tykke, slireaktige velumrester på knollkanten på unge individer. Arten er knyttet mest til sesongfuktig kalkgranskog.`,
    characteristics: `Dueblå slørsopp tilhører samme gruppe som indigoslørsopp Cortinarius eucaeruleus og krattslørsopp C. caerulescentium, som er karakterisert av blå farger og innvokst trådet-fibret hattoverflate. Dueblå slørsopp er videre som art kjennetegnet først og fremst ved de tykke velum (slør)restene som danner hvite lapper på hatten hos unge individer, og av en slire i forlengelsen av knollkanten nederst. Videre har arten gråblå (dueblå) farger på hatten.

    Skivene er som unge grå til svakt gråblå, og danner kontrast til den (som ung) dypt blåfiolette stilktoppen. Som eldre utvikler denne arten, som flere av sine slektninger, en ubehagelig lukt, derav navnet Cortinarius foetens som betyr "den som lukter vondt".
    
    Tidligere ble dueblå slørsopp kalt for Cortinarius caesiocanescens, men det viser seg at den ekte C. caesiocanescens er en søsterart til dueblå slørsopp, og vi må til kalkfuruskogene på Gotland for å finne den ekte C. caesiocanescens i Norden. I motsetning til de fleste artene i fagerslørsopp-gruppa (Calochroi) som vokser i de samme kalkgranskogene, reagerer dueblå slørsopp helt negativt (aldri rosa eller rød) når hatten eller knollen tilføres en dråpe med kalilut (KOH; kaliumhydroksid).`,
    habitatAndPrevalence: `Dueblå slørsopp er en av våre sjeldneste kalkgranskogsarter, og er kun kjent fra noen få funn i kalkområdet omkring Oslofjorden (Porsgrunn, Nedre Eiker, Asker, Bærum) og opp til Ringerike-Hadeland. Den kan opptre i grunnlendt kalkgranskog, men mest typisk opptrer den i orkiderik, sesongfuktig kalkgranskog, i storkransemosematter nederst i grunne skråninger og små forsenkninger der det kommer ut kalkrikt grunnvann. I Sverige er arten først og fremst kjent fra Uppsala-Stockholm-traktene og Gotland. I Mellom-Europa finnes arten i høyereliggende kalkgranskog og kalk-edelgranskog.`,
    similarSpecies: `I Norge kan arten knapt forveksles med noen andre slørsopper. Som eldre/utvokst kan den kanskje forveksles med fibret slørsopp Cortinarius glaucopus, som den gjerne vokser sammen med, men denne har varmere, okerbrune farger på hatten, og under mikroskopet vil man se at den har langt mindre sporer enn dueblå slørsopp. Fibret slørsopp har aldri blå til blågrå farger på hatten som ung, og sjelden en veldig tydelig slire-aktig knollkant.

    Kalksteinslørsopp Cortinarius caesiocinctus og koboltslørsopp Cortinarius cobaltinus er kalkgranskogsarter med lillablå farger på hatten som (helt) unge, men disse har ikke en innvokst trådet-fibret hattoverflate, og de reagerer positivt rosarødt når en dråpe KOH blir tilført hattkanten og knollen.`,
  },
  {
    id: "31",
    name: "Frøkenslørsopp",
    latinName: "Cortinarius gracilior",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description: `Frøkenslørsopp er en ganske liten og uanselig art; den er mindre enn vanlig innenfor Phlegmacium-gruppen. Den er ganske karakteristisk, med få forvekslingsmuligheter. Det norske navnet henspiller på at arten er liten og lett.`,
    characteristics: `I tillegg til små fruktlegemer og lys hatt, er frøkenslørsopp karakterisert av gråhvite skiver, hvit stilk og hvitt kjøtt, og ved gjennomskjæring har den en svak honninglukt. Under mikroskopet kan man merke seg de mandel- til sitronformete sporene, og sterile celler (cheilocystider) i skiveeggen. Dette er celler som skiller seg i størrelse og form fra de sporebærende basidiene som ellers dominerer på skivene. `,
    habitatAndPrevalence: `Mange av kalklindeskogsoppene tilhørende Phlegmacium-gruppen (arter med slimet hatt) opptrer ofte i grupper på samme sted (hotspots), men denne arten går like ofte sine egne veier, og kan for eksempel opptre i reine hasselbestander. Den er kjent fra et tyvetalls lokaliteter og har sitt tyngdepunkt i Grenland (et titalls funn herfra per 2021).`,
    similarSpecies: `Få arter likner frøkenslørsopp i kalklindeskogen, men hvis man er litt uheldig, kan man forveksle denne med små eksemplarer av gul vrangslørsopp Cortinarius cruentipellis. Sistnevnte har liknende mikrokarakterer, men er langt mer varmt gulbrun på hatten, og anløper gjerne noe (safran)gult på stilken med alder.`,
  },
  {
    id: "32",
    name: "Uventet slørsopp",
    latinName: "Cortinarius inexspectatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Mens de andre kalkbarskogsartene har sin sesong fra slutten av august og ut i oktober, kommer denne arten i juni; et helt uventet tidspunkt for Phlegmacium-slørsopper i kalkbarskogen. Uventet slørsopp er dessuten meget sjelden, og fruktifiserer bare etter perioder med fuktig vårvær, og det kan derfor gå mange år mellom hver gang denne blir funnet.`,
    characteristics: `Uventet slørsopp kjennetegnes først og fremst på det uvanlige tidspunkt for fruktifisering. Arten opptrer i moserik kalkgranskog og kalkfuruskog med innslag av gran, der den i Norge er funnet fra 30. mai til slutten av juni. I enkelte mer høyereliggende lokaliteter i Valdres kan det se ut som den kan fruktifisere også et stykke ut i juli. På denne tiden av sesongen er det svært lite sopp å se i kalkskogen, og nesten ikke slørsopper (og ingen slørsopper av underslekt Phlegmacium).

    De eneste slørsoppene man normalt kan finne i kalkskog i juni er oliven sommerslørsopp C. colymbadinus, ravneslørsopp C. coracis og svartnende slørsopp C. uraceus. Disse hører alle til underslekt Telamonia, og har mørkt olivenbrune til gråsvarte farger. Hvis man finner en kraftig, glinsende rødbrun til okerbrun slørsopp med hvite skiver, hvit stilk og hvitt kjøtt, og gjerne med en kraftig deigaktig/gjæraktig lukt i kalkbarskogen i juni, kan man være temmelig sikker på at det er uventet slørsopp. Stilken har en svakt kantet knollet basis, og litt over knollkanten sitter gjerne et tynt belte av rødbrunt til okerbrunt velum (slørrester), som kan ha en klebrig og blank overflate.`,
    habitatAndPrevalence: `Uventet slørsopp kjennetegnes først og fremst på det uvanlige tidspunkt for fruktifisering. Arten opptrer i moserik kalkgranskog og kalkfuruskog med innslag av gran, der den i Norge er funnet fra 30. mai til slutten av juni. I enkelte mer høyereliggende lokaliteter i Valdres kan det se ut som den kan fruktifisere også et stykke ut i juli. På denne tiden av sesongen er det svært lite sopp å se i kalkskogen, og nesten ikke slørsopper (og ingen slørsopper av underslekt Phlegmacium).

    De eneste slørsoppene man normalt kan finne i kalkskog i juni er oliven sommerslørsopp C. colymbadinus, ravneslørsopp C. coracis og svartnende slørsopp C. uraceus. Disse hører alle til underslekt Telamonia, og har mørkt olivenbrune til gråsvarte farger. Hvis man finner en kraftig, glinsende rødbrun til okerbrun slørsopp med hvite skiver, hvit stilk og hvitt kjøtt, og gjerne med en kraftig deigaktig/gjæraktig lukt i kalkbarskogen i juni, kan man være temmelig sikker på at det er uventet slørsopp. Stilken har en svakt kantet knollet basis, og litt over knollkanten sitter gjerne et tynt belte av rødbrunt til okerbrunt velum (slørrester), som kan ha en klebrig og blank overflate.`,
    similarSpecies: `Når uventet slørsopp fruktifiserer i kalkgranskogen i juni, er det knapt mulig å forveksle den med noen annen. Lærslørsopp Cortinarius balteatus kan riktignok opptre så tidlig, men normalt ikke i kalkbarskog. Dessuten har lærslørsopp en fibret/filtet (ikke blank og klebrig) hattoverflate, og får en gul reaksjon når man tilfører en dråpe kalilut (10–40 % KOH; kaliumhydroksid) i kjøttet. Uventet slørsopp reagerer alltid negativt med KOH.`,
  },
  {
    id: "33",
    name: "Perleslørsopp",
    latinName: "Cortinarius insignibulbus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Perleslørsopp er en vakker art med gråhvit til beigehvit hatt, og lilla skiver og stilk. Hvis man tilfører kaliumhydroksid (KOH) til den blir reaksjonen positiv rosarød på knollundersiden, mens på hatten er reaksjonen negativ.`,
    characteristics: `Fruktlegemene er middels til ganske store. Hatten er 4–10 cm bred, sterkt slimet i fuktig vær, og glatt til nærmest filtet som tørr. Hos unge individer er den gjerne hvitaktig; gråhvit til beigehvit («perlehvit»). Den lyse fargen holder seg ofte lenge, men hatten kan anløpe noe okerbrunt med tiden.

    Skivene er vakkert og ganske vedvarende lyst lillablå. Stilken blir gjerne 5–7 cm lang, og 1–1,5 cm bred. Knollen nederst er kantet, bred og flat, opp til ca. 3,5 cm bred. Stilkfargen er lyst til sterkt og vedvarende lilla, særlig i stilktoppen, iblant også med lillatone på knollkanten som ung.
    
    Kjøttet er (grå)hvitt, lilla i stilksidene, og iblant også i randen av knollen. Lukten er svak hos unge individer, men blir gjerne tydelig jord/støvaktig med alder. Reaksjon med kaliumhydroksid (10-40 % KOH) er negativ på hatten (svakt gråbrun), mens knollundersiden blir sterkt rosafarget ved tilførsel av KOH.
    
    Sporene er 10–12 x 6–7 µm, mandelformete til svakt sitronformete, og sterkt og grovt (skorpeaktig til nettaktig) vortet. Hatthuden er tykk, og hyfene blir med alder noen ganger fylt med sterkt gule pigmentklumper.`,
    habitatAndPrevalence: `Perleslørsopp opptrer i Norge i kalklindeskog under lind og hassel, nærmere bestemt i rasmark i kalkskifergrus med litt lauvstrø. I Danmark og Mellom-Europa er denne arten mest kjent fra bøkeskog, i Frankrike også fra agnbøkeskog.

    Perleslørsopp er meget sjelden i Norge, per 2021 er den kun kjent fra et fåtall små forekomster, men fra alle deler av det norske kalklindeskogsområdet (Gjøvik, Asker, Røyken, Porsgrunn, Bamble). Arten er ellers i Norden bare funnet på et par lokaliteter i Danmark. Den er lite kjent og åpenbart sjelden også ellers i Europa, med sikre funn bare fra Frankrike, Tyskland, Italia og Ungarn.`,
    similarSpecies: `Det som tidligere ble bestemt til fagerslørsopp i kalklindeskog (Cortinarius calochrous i vid forstand) har vist seg å inkludere en serie med arter, hvorav alle er svært sjeldne. Perleslørsopp er den eneste av disse som er kjent fra mer enn tre forekomster (per 2021). De fleste av artene har mer eller mindre hvit hatt(kant) som ung og en sterkt rosarød reaksjon med KOH på undersiden av knollen (C. «calochrous var. parvus»). Dette komplekset omfatter fem arter i Europa (Brandrud mfl. 2018), og alle fem er nå funnet i kalklindeskog i Norge: hvit sokkelslørsopp Cortinarius albertii, katriinaslørsopp Cortinarius catharinae, perleslørsopp Cortinarius insignibulbus, frierslørsopp Cortinarius subgracilis og urslørsopp Cortinarius parasuaveolens.

    Perleslørsopp skiller seg fra de andre fire, lyse fagerslørsoppene ved å ha en helt negativ KOH-reaksjon på hatten. Frierslørsopp har en ureint rosarød til svakere rødbrun reaksjon på hatten (hattkanten), mens de andre blir sterkt rosarøde til blodrøde også på hatten ved reaksjon med KOH. Perleslørsopp er videre karakterisert ved en nokså vedvarende lys beigehvit til gråhvit hatt i kontrast til den lilla stilktoppen. Iblant kan stilken være ganske intens og vedvarende lilla, og da er det liten tvil om hva man har i hånden. Vesterslørsopp Cortinarius verterholtii er også intens lilla på stilken, men er mer okerbrun på hatten, har en helt negativ KOH-reaksjon i alle deler av fruktlegemet og er dessuten bare funnet i rik lindeskog (men ikke kalklindeskog) ved Sognefjorden. Perleslørsopp har forøvrig litt større sporer enn de andre, lyse artene i denne gruppen.
    
    Resultater fra DNA-studier (ITS-strekkoding) indikerer at perleslørsopp er nærmere beslektet med arter med lillafarger på hatten (som ladegårdslørsopp Cortinarius cordatae, lys ametystslørsopp Cortinarius violaceipes og ringerikeslørsopp Cortinarius molochinus) enn den er med artene i fagerslørsopp-komplekset. Som eldre kan disse slektningene mangle lillatonene på hatten, og er da vanskelig å skille fra perleslørsopp.`,
  },
  {
    id: "34",
    name: "Kristinslørsopp",
    latinName: "Cortinarius kristinae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "LC",
    description: `Kristinslørsopp er ingen «ekte» kalkbarskogsopp; den har sitt tyngdepunkt i rik lågurtgranskog, både i yngre, plantet skog og i eldre skog. Arten er funnet mest i kystnære granskoger, slike som på Voss og langs Trøndelagsfjorden. Arten har en kombinasjon av varmt okergul hatt, gråhvite skiver og en sterk rosarød reaksjon med kalilut (KOH) på undersiden av knollen nederst. Arten er nesten bare kjent fra Norge og Sverige.`,
    characteristics: `Kristinslørsopp tilhører gruppen av fagerslørsopper (Calochroi), med en del typiske karakterer for gruppen: Hatten er livlig okergul til okerbrunfarget, sterkt slimet i fuktig vær, glinsende i tørt vær, og er tykk og lett å dra av. Som flere av sine nære slektninger har denne også en sterk reaksjon med kalilut (10–40 % KOH): Hvis man drypper en dråpe KOH på undersiden av knollen gir dette en sterkt rosarød reaksjon. KOH på hattkanten gir en kraftig blodrød farge. Av mer artsspesifikke karakterer må nevnes reint gråhvite skiver som ung, og en ganske smal, kantet knoll nederst på stilken. Kombinasjonen av en som ung livlig okergul hatt, gråhvite skiver (uten lillatone), og sterk KOH-reaksjon, gjør denne forholdsvis grei å skille fra nærstående fagerslørsopper.`,
    habitatAndPrevalence: `Kristinslørsopp er funnet mest i rik lågurtgranskog, både eldre skog, og yngre plantet skog. Arten står ofte i barnålteppet, og blir iblant funnet langs stier. Arten er også påvist i kalkgranskog, men ser normalt ut til å ikke opptre sammen med de typiske kalkgranskogsartene.

    De fleste funnene så langt er gjort i granskogsområdet på Voss-Ulvik, samt langs Trondheimsfjorden. Arten har sin type-lokalitet i S.Oppdalen, Lunner på Hadeland, og er også registrert i Østerdalen. Arten er lite kjent, og detalj-utbredelsen er usikker på grunn av forveksling med liknende arter. Trolig har arten en meget vid utbredelse innenfor granas utbredelsesområde i Norge. Arten er ellers kjent fra flere steder i Sverige, samt ett funnsted i Tyskland. Det ser ut som arten har et klart tyngdepunkt i Skandinavia.`,
    similarSpecies: `Kristinslørsopp forveksles nok lettest med rosaskivet slørsopp Cortinarius piceae, men sistnevnte har en litt mørkere hatt med mer rødbrunt, tiltrykt skjellet sentrum, dessuten lilla-rosa farge på unge skiver, en negativ KOH-reaksjon på undersiden av knollen, og et annet voksested (kalkgranskog).

    Kristinslørsopp kan også forveksles med silurslørsopp C. dalecarlicus og loffslørsopp C. corrosus, men disse mangler den livlig okergule hattkanten som ung, er også negativ med KOH, og vokser i kalkbarskog.
    
    Tvillingslørsopp C. metarius har en like intens rosarød reaksjon med KOH som C. kristinae, men tvillingslørsopp skilles lett på de tydelig og vedvarende lilla skivene.`,
  },
  {
    id: "35",
    name: "Prinsesseslørsopp",
    latinName: "Cortinarius mariekristinae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Prinsesseslørsopp Cortinarius mariekristinae (=C. aff. humolens sensu Brandrud) er en nesten helnorsk art; kun kjent fra et lite antall lokaliteter i kalklindeskog langs Oslofjorden og Mjøsa, samt én lokalitet under lind i Tyskland, og et par forekomster i Estland. Arten er en av flere slørsopper som har en sterk tilknytning til lind i de gamle, reliktpregete kalklindeskogene i Oslofjordsområdet. Arten karakteriseres ved sin okergule hatt, voksgule til sitrongule skiver og ofte blå flekker på stilken.`,
    characteristics: `Arten har gjerne middels store til relativt store fruktlegemer. Hatten er 4–9 cm bred, sterkt slimet i fuktig vær og som ung gul, gjerne til svakt grønngul i hattkanten, seinere mere okergul, ofte med safrangulbrune flekker der den er sneglespist. Skivene er som unge blekt gule, fra strågule til voksgule(sitrongule).

    Stilken blir gjerne 6–7 cm lang, og 0,8–1,5 cm bred; knollen er kantet, bred og flat, opp til ca. 3,5 cm bred. Stilkfargen er hvitgul som helt ung, snart hvitaktig uten gult, anløper noe safrangult fra basis med alder, særlig der den er sneglespist. Ofte har stilktoppen lillablå flekker. Slørrestene (velumrestene) på knollkanten har tydelig grønngul farge som helt ung (seinere er dette ofte vanskelig å se).
    
    Kjøttet er hvitaktig på unge fruktlegemer, med ofte lilla flekker i stilktoppen, iblant med safrangulbrune flekker der kjøttet er sneglespist. Lukten er tydelig reddikaktig til jord/støvaktig, og blir sterkere med alder. Makrokjemisk reaksjon med kaliumhydroksid (10-40 % KOH) er negativ (svakt brunaktig) i kjøtt og på overflater.
    
    Sporene er meget store; 12–13,5(–14) x 6,5–7,5 µm, sitronformete og meget sterkt og grovt (skorpeaktig eller nettaktig) vortet. Hatthuden er tykk, en del hyfer inneholder gult pigment, først oppløst i cytoplasma, seinere som gulbrune korn, tilslutt som oljeaktig gulbrun substans. Tilsvarende, men ofte tydeligere gult til gulbrunt pigment forekommer i velum(slør-)hyfer.
    
    Vi ble først klar over denne arten under første omløp av overvåkingsprogrammet for kalklindeskog 2013–2015, og arten ble beskrevet som ny for vitenskapen i Brandrud et.al (2019). Fram til 2019 har den gått under arbeidsnavnet C. aff. humolens, blant annet i Rødlista for arter 2015 og i prosjektet Tiltak for å ta vare på truet natur.`,
    habitatAndPrevalence: `Prinsesseslørsopp Cortinarius mariekristinae opptrer i tørr kalklindeskog under lind, på naken mineraljord uten humus, gjerne i ustabil kalkskifergrus eller på små, helt grunnlendte kalkhyller, gjerne i stupbratt og vanskelig tilgjengelig terreng.

    Prinsesseslørsopp er, som sin mer kjente slektning osloslørsopp, bare kjent fra Oslofjord- Mjøs-området, dessuten er det per 2021 ett funn fra Tyskland (i Rhindalen) og to funn fra Estland. Prinsesseslørsopp er registrert i Oslo, Asker og Røyken i indre Oslofjord, i Bamble i ytre Oslofjord, samt på Biri, Gjøvik ved Mjøsa. 
    
    Antageligvis er de norske forekomstene meget gamle, og trolig hadde prinsesseslørsopp en videre europeisk utbredelse i kalklindeskog rett etter istida, da denne naturtypen hadde en større forekomst. Artens habitat (kalklindeskog) er godt bevart i vårt «hjørne» av Europa, fordi enkelte andre skogtyper aldri har nådd fram og greid å overta her. Det ene funnet fra Rhindalen i Tyskland og de to fra Estland indikerer at arten fortsatt kan finnes hist og her i rester av kalklindeskog som finnes bevart ellers i Europa. Den artsgruppen prinsesseslørsopp tilhører (seksjon Humolentes) er imidlertid nå meget godt undersøkt med DNA-sekvensering fra de fleste deler av Europa, uten at flere funn av arten foreløpig er dokumentert.`,
    similarSpecies: `Prinsesseslørsopp likner mye på osloslørsopp Cortinarius osloensis, som også er en nesten helnorsk kalklindeskogsart, men prinsesseslørsopp skiller seg ut ved å ha større sporer (>12 µm lange), og som ung en sterkere grønngul hattkant og knollkant, samt ofte lillablå flekker på stilk. Et slikt blåskjær er aldri observert på osloslørsopp.

    Begge disse artene er karakterisert ved gule til voksgule skiver på unge eksemplarer. Når hatten er utvokst, og skivene blir (gul)brune, kan disse lett forveksles med arter i fagerslørsoppgruppen, f.eks. med lindefagerslørsopp Cortinarius sublilacinopes, som kan ha en liknende okergulbrun hatt med okergul hattkant. Prinsesseslørsopp har gjerne rikelige slørrester på stilken, som farges kraftig, mørkt kanelbrunt av de mørke sporene. Med dette kan arten som moden også påminne mye om rasmarkslørsopp C. caesiocortinatus. Men sistnevnte skilles på lyst himmelblå skiver som ung, og sporer som er nesten runde.`,
  },
  {
    id: "36",
    name: "Kanarigul slørsopp",
    latinName: "Cortinarius meinhardii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description: `Kanarigul slørsopp er det guleste slørsopp-verdenen kan by på: Kjøttet, stilken og skivene har en knallgul farge på unge individer. Selv mycel-strengene ved basis og sopptrådene som omspinner trerøttene (mykorrhiza) er knallgule. Arten finnes bare i de aller rikeste kalkgranskogene, og stedvis også i kalkfuruskog.`,
    characteristics: `Kanarigul slørsopp er intenst gul til grønngul i alle deler som helt ung, men hatten blir snart olivenbrun og tilslutt rødbrun fra hattsentrum. Arten har en eiendommelig lukt, som en blanding av en pepperlukt og en mer søtlig, maltaktig lukt. Særlig det vedvarende, sterkt gulfargete kjøttet er et unikt kjennetegn for denne arten.`,
    habitatAndPrevalence: `Arten opptrer i særlig rik kalkgranskog og i kalkfuruskog, gjerne med innslag av gran. Den står alltid i svart moldjord med høyt kalsium-nivå og pH-verdien er gjerne over 6. Den kan stå tørt og grunnlent rett på kalken, men oftest står den i små sprekkedaler og på sesongfuktige flater, der det kommer ut kalkrike vannsig. Arten påtreffes også i kalklindeskog med innslag av gran. Arten går gjerne litt «sine egne veier», og opptrer ofte ikke sammen med de andre Phlegmacium-artene i kalkbarskog.

    Kanarigul slørsopp har sitt tyngdepunkt langs Oslofjorden, og særlig på kalkplatåene i Porsgrunn og Bamble, gjerne i litt opprevet topografi, mellom kalkblokker eller i små sprekkedaler. Den er også ganske vanlig på kalken ved nordre del av Eikeren og i Drammensdalen, samt i Askerskjærgården. Så tynnes bestandene ut innover Østlandet, og stopper ved Etnedal og Mjøsa. Noen ytterst få utpost-forekomster i Trøndelag danner verdens-nordgrensa for denne arten. I Sverige er den kjent nord til Medelpad. I Mellom-Europa har den gode bestander i kalkgranskog og kalk-edelgranskog blant annet i Schwarzwald i Sørvest-Tyskland, samt i Foralpene, og når også fjellområder omkring Middelhavet. Dette er en av de mest iøynefallende og karakteristiske artene for kalkbarskog.`,
    similarSpecies: `På sitt typiske voksested, det vil si moserik kalkgranskog, er kanarigul slørsopp umulig å forveksle med andre arter (ingen har så intenst og vedvarende gult kjøtt). Men når arten iblant opptrer i kalklindeskog, kan den forveksles med edellauvskogsarten gul giftslørsopp Cortinarius splendens. Kanarigul slørsopp skilles imidlertid vanligvis ut på sine litt bredere sporer, og gjerne også på mørkebrune velumskjell i hattsentrum. Slike er sjelden å se på gul giftslørsopp, men iblant har vi måttet ty til DNA-metoder (strekkoding) for å være sikker på hvilken av disse to artene vi har hatt med å gjøre.

    I kalkgranskog med hassel i Porsgrunn-Bamble står kanarigul slørsopp gjerne sammen med bananslørsopp Cortinarius nanceiensis. Som modne kan disse overflatisk likne mye, men bananslørsoppen mangler en kantet knoll, og er aldri gjennomfarget sterkt gul i kjøttet.`,
  },
  {
    id: "37",
    name: "Tvillingslørsopp",
    latinName: "Cortinarius metarius",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description: `Tvillingslørsopp er med sin kombinasjon av en livlig okergul, seinere okerbrun hatt, vedvarende lilla skiver og ofte vedvarende lilla stilktopp, en karakteristisk art i kalkbarskogen. Arten kan dog forveksles med «sin tvilling» barbarslørsopp Cortinarius barbaricus, men er langt vanligere enn sistnevnte.`,
    characteristics: `Tvillingslørsopp Cortinarius metarius (tidligere ofte kalt C. barbarorum) tilhører fagerslørsopp-gruppa (Calochroi), der flere arter kan ha varmt okergule til okerbrune farger på hatten og en markert, flattrykt og skarpt randet knoll nederst. Tvillingslørsoppen skiller seg fra nærstående arter ved at den som oftest har sterkt lillablå skiver som ung. Denne fargen varer ofte lenge, særlig nær skivefestet mot stilken, stilken er ofte vedvarende lillablå, i hvert fall helt i toppen.

    Som ung er gjerne tvillingslørsopp vakkert okergul i hattkanten, men iblant kan den være nesten grønnaktig. Seinere blir den jevnt okerbrun. Hattsentrum har gjerne noen hvite velumlapper. Som andre fagerslørsopper har denne gjerne en sterk jord/støvlukt som moden, særlig hvis man lukter på skivene. Som en del andre fagerslørsopper har denne også en kraftig reaksjon når man drypper en dråpe med kalilut (10–40 % KOH; kaliumhydroksid) på undersiden av knollen, men få reagerer så sterkt som tvillingslørsopp; knollen blir intenst rosarød, og hattkanten blir blodrød ved tilførsel av en dråpe KOH.`,
    habitatAndPrevalence: `Tvillingslørsopp har en vid utbredelse i kalkgranskog, stedvis i kalkfuruskog, rik olivinfuruskog, og kan også iblant dukke opp i de rikeste lågurtgranskogene. Den står ofte sammen med andre kalkbarskogsarter, slike som gullslørsopp Cortinarius aureofulvus, kopperrød slørsopp C. cupreorufus og svovelslørsopp C. sulfurinus. På grunn av forveksling med den svært like barbarslørsoppen C. barbaricus er detaljer i utbredelsen noe usikker, men arten er, per 2021, kjent fra nærmere 100 lokaliteter med tyngdepunkt over breibygdene på Østlandet (Ringerike-Hadeland-Mjøstraktene) og i omkringliggende dalstrøk som Sigdal, Hallingdal, Valdres, Gudbrandsdalen og Østerdalen. Neste tyngdepunkt finner vi i fjordstrøk på Nordvestlandet (der den står i kalkfuruskog og olivinfuruskog).

    Videre opptrer tvillingslørsopp i kalkområdene i Trøndelag (særlig langs Snåsavatnet) og så langt nord som til Saltdal i Nordland, som trolig er verdens nordligste funn av arten. I Sverige har arten en liknende, vid utbredelse i kalkområdene, iallfall nord til Jämtland (Schmidt-Stohn mfl. 2017). I Dalarne opptrer den i kalkrik sandfuruskog. I Finland er arten også vidt utbredt, og med funn i steppe-aktig sandfuruskog i Sørvest-Sibir, og barskog i Colorado, har arten trolig en vid og sammenhengende utbredelse over den boreale barskogstaigaen fra Skandinavia til Russisk Sibir, og videre over til Vestre Nordamerika. Utbredelsen i Mellom-Europa virker noe mer spredt, men det er dokumentert funn fra Frankrike, Tyskland, Østerrike, Sveits, og med utposter sørvest til Kaukasus.`,
    similarSpecies: `Tvillingslørsopp Cortinarius metarius og barbarslørsopp Cortinarius barbaricus kan med dagens kunnskap regnes som semi-kryptiske arter: De er godt adskilt genetisk, men vanskelig å skille fra hverandre utseendemessig. Sporene på barbarslørsopp er noe større (opp til 13 µm store) enn på tvillingslørsopp, men størrelsen overlapper. Barbarslørsoppen er ikke observert med en sterkt og vedvarende lilla stilktopp, men denne karakteren varierer også en god del innenfor komplekset. For å være helt sikker på bestemmelsen, må disse artene DNA-strekkodes.

    Tvillingslørsopp kan også forveksles med rosaskiveslørsopp Cortinarius piceae, men sistnevnte har små, tiltrykte okerbrune skjell i hattsentrum, lysere skiver og mindre sporer.`,
  },
  {
    id: "38",
    name: "Ringeriksslørsopp",
    latinName: "Cortinarius molochinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "CR",
    description: `Ringeriksslørsopp er en mer eller mindre lillafarget art som lenge kun var kjent fra én lokalitet ved Holsfjorden (Tyrifjorden) på 1980-tallet. Siden er denne lokaliteten blitt hogd, og arten har ikke blitt gjenfunnet. Nylig har imidlertid ringeriksslørsoppen igjen blitt funnet, sør for Slemmestad i Røyken kommune. Arten har dermed per 2021 én sikker, intakt forekomst i Norge. Det antas at ringeriksslørsopp tilhører elementet av svært gamle sopp-forekomster knyttet til de flere tusen år gamle, reliktpregete lindeskogene omkring Oslofjorden og Tyrifjorden.`,
    characteristics: `Ringeriksslørsopp har som ung en lys hatt med lilla felter. Skivene er dypt lilla, mens stilken i begynnelsen er hvitaktig eller svakt lilla øverst. Knollen nederst er bred, flat og kantet. Etterhvert blir hatten mer okerbrun eller brunflekket, og lillaskjæret forsvinner. Lukten på modne og eldre eksemplarer er jord- eller støvaktig. Sporene er moderat store; det vil si mindre enn 11 µm lange.`,
    habitatAndPrevalence: `Om man har en lys, brunflekket slørsopp fra lindeskog som reagerer med rosa farge ved reaksjon med kaliumhydroksid (KOH), og man lurer på om dette eksemplaret har hatt lillatoner på hatten som ung, så er sjansene faktisk ganske små for det. Ringeriksslørsopp er per 2021 nemlig funnet bare to ganger; ved Holsfjorden/Tyrifjorden på Ringerike (lokaliteten er siden blitt hogd, og arten ble ikke gjenfunnet), og i Bøsnipa, Røyken, sør for Slemmestad. Nærmeste kjente lokalitet er Lammön i Bohuslän, Sverige, og dette er den eneste forekomsten man vet om der.`,
    similarSpecies: `Når soppen er utvokst og blåskjæret på hatten forsvinner, kan ringeriksslørsopp minne om en rekke andre kalklindeskogsarter som tilhører fagerslørsoppgruppen (seksjon Calochroi), faktisk er det et titalls arter med lillafarge på skivene. Av artene i fagerslørsoppgruppen er det imidlertid bare fire som har lillablå farger på hatten som ung. Av disse igjen er det lett å skille ut ametystslørsopp Cortinarius sodagnitus, ringeriksslørsopp Cortinarius molochinus og ladegårdslørsopp Cortinarius cordatae. Ametystslørsopp er sterkt lillablå på hele hatten som ung. Av de gjenværende artene kan ladegårdslørsopp skilles ut på noe mer gråbrune («musegrå») hattfarger, mer intens lillablå stilk, samt på større sporer (det vil si større enn 11 µm) enn ringeriksslørsopp. Lys ametystslørsopp Cortinarius violaceipes har gjerne mer intens lillablå stilk som ung enn ringeriksslørsopp.`,
  },
  {
    id: "39",
    name: "Vrangslørsopp",
    latinName: "Cortinarius multiformium",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Vrangslørsopp er forholdsvis anonym, og kan være en vrang og vrien art å bestemme. Den har en jevnt okerbrun hatt med et radiært, innvokst trådet mønster. Arten danner gjerne mange fruktlegemer, som utgjør buer eller hele hekseringer på voksestedet.`,
    characteristics: `Vrangslørsopp er en nokså lite kjent og ofte feilbestemt art, som karakteriseres av sin jevnt okerbrune hatt med et radiært innvokst trådet mønster, iblant også med et radiært rynket mønster. Arten har gråhvite skiver som ung, en hvit stilk, og en moderat kantet knoll som gjerne er tilspisset nederst, slik at knollen blir lengre enn den er bred. Vrangslørsopp opptrer ofte med relativt mange fruktlegemer, gjerne i rader eller buer (som del av en heksering).`,
    habitatAndPrevalence: `Vrangslørsopp opptrer både på grunne kalkknauser og i kalkskifergrus i rasmarker, men alltid i kalklindeskog, og alltid under store, gamle lindetrær. Arten er kjent fra et drøyt tyvetalls lokaliteter (per 2021), som er nokså jevnt fordelt på Grenland og indre Oslofjord, med et par utpost-lokaliteter på Nes i Hole ved Tyrifjorden/Holsfjorden. `,
    similarSpecies: `Vrangslørsopp er med sin okerbrune hatt og hvite skiver og stilk svært lik moltegul slørsopp Cortinarius multiformis, men sistnevnte har en helt annen økologi, i mer fattige granskoger, og disse artene har aldri blitt funnet sammen. Moltegul slørsopp har dessuten mer ellipsoide sporer, mens sporene på vrangslørsopp er mandel- eller sitronformete. Disse artene er i virkeligheten kun fjernt beslektet.

    I kalklindeskogen kan vrangslørsopp lett forveksles med gul vrangslørsopp Cortinarius cruentipellis, men sistnevnte er mindre, har gulere hatt, og anløper gjerne en gulaktig farge på stilken.`,
  },
  {
    id: "40",
    name: "Stor bananslørsopp",
    latinName: "Cortinarius mussivus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description: `Stor bananslørsopp er stor og kraftig, og en av våre vanligere kalkbarskogsarter. Den har en karakteristisk lukt av bananskall ved gjennomskjæring, med alder får den gjerne også en ubehagelig, gjennomtrengende jordlukt.`,
    characteristics: `Stor bananslørsopp tilhører en gruppe Phlegmacium-slørsopper (sammen med blant annet bananslørsopp Cortinarius nanceiensis og duftslørsopp C. percomis) som mangler en kantet knoll nederst på stilken. Stor bananslørsopp har en stilk som gjerne er tykkest på midten, og avsmalende nedover, med en ofte rotlig forlenget basis som stikker dypt ned i bakken. Noen ganger kan stilken være sterkt oppsvulmet og nesten deformert.

    Hatten er grågul i hattkanten hos unge individer, mens en mer olivengrå til olivenbrun farge etter hvert sprer seg fra hattsentrum. Skivene er først lyst grågule til voksgule, mens stilk og kjøtt er tydeligere grønngult farget (særlig i stilktoppen). Soppen har en lukt av bananskall ved gjennomskjæring, med alder – og særlig hvis soppen ligger framme på utstilling – utvikles en gjennomtrengende jordaktig lukt som gjør at noen personer har problemer med å befinne seg i samme rom som den.`,
    habitatAndPrevalence: `Stor bananslørsopp trives best i moserik kalkgranskog, kalkfuruskog og rik olivinfuruskog, gjerne i tidligere beiteskog, med spredte, grove furuer og yngre graner imellom. Arten opptrer også i rik lågurtgran- og furuskog, selv om tyngdepunktet er i kalkskog. Den er, per 2021, kjent fra et drøyt hundretalls lokaliteter, og med tre kjerneområder; fjordstrøk i Møre og Romsdal (inkludert olivinfuruskoger), kambro-silur-bygdene over Ringerike-Hadeland og Mjøstrakten, samt Snåsavatn-området i Nord-Trøndelag.

    Forøvrig er det gjort funn fra indre Telemark, Sigdal, Hallingdalen, Valdres, Etna-Dokka-dalførene, Lesja, Sør-Trøndelag, samt ved verdensnordgrensa i Hattfjelldal i Nordland. I Sverige har arten et lite utbredelsesområde i Jämtland-Dalarne, men ellers i Europa er denne ytterst sjelden (noen få funn blant annet fra Tyskland, Russland i Kaukasus).`,
    similarSpecies: `I kalkbarskog kan stor bananslørsopp forveksles med duftslørsopp Cortinarius percomis, men sistnevnte har en helt annen lukt; den lukter behagelig, krydder- eller fruktaktig, mot stor bananslørsopps banan- og jordlukt.`,
  },
  {
    id: "41",
    name: "Bananslørsopp",
    latinName: "Cortinarius nanceiensis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description: `Bananslørsopp er en av de mer velkjente og vidt utbredte kalklindeskogsoppene våre.`,
    characteristics: `Bananslørsopp er karakterisert ved sin rødbrune hatt og stilkbasis (velumrester), og gulaktige farger ellers. Fruktlegemene av bananslørsopp er middels store og slanke. Hatten er 4–7 cm bred, sterkt slimet i fuktig vær, og hattsentrum har gjerne et svakt oppsprukket eller kornet mønster. Som ung er hatten okerbrun med lyst gul til grønngul tone mot kanten, men sentrum blir snart farget varmt rødbrunt eller kastanjebrunt. 

    Skivene er voksgule til ganske lyst grønngule som unge (før de blir kanelbrune på grunn av sporene). Stilken blir 4–7 cm lang og 1–1,5 cm bred, er sylindrisk til svakt, uregelmessig knollet, og knollen blir opp til ca. 2 cm bred. Stilkfargen er blekt (grønn)gul, omtrent som hattkanten. Slørrester/velumrester er tydelige på stilken, blankt klebrige, og danner gjerne et belte/sokk på de nedre 2–2,5 cm. Fargen på velumbeltet er først gulaktig, men snart anløper den purpurbrunt til rødbrunt (av og til mer olivenbrunt). Basis har iblant blekgule mycelstrenger.
    
    Kjøttet er hvitgult, men tydeligere grønngult i en 3–4 mm bred sone mot stilkoverflaten. Basis av knollen har gjerne en grålilla tone, iblant tydelig olivengrønn i knollen med alder. Lukten er tydelig og behagelig, og påminner om bananskall eller mais, epler eller nyklipt gras ved gjennomskjæring. Makrokjemisk reaksjon med kaliumhydroksid (KOH 10–40 %) gir urein rødfarge i kjøttet, men blir særlig tydelig rød på modne og eldre eksemplarer, og spesielt i knollbasis. Friskt kjøtt blir bare svakt gråoliven-farget ved svakere oppløsning (2 %) av KOH, men går da over i rødt etter ca. 5–10 minutter.
    
    Sporene er ganske store; 10–12 x 6–7 µm, svakt sitronformete til mandelformete, og ganske sterkt og grovt vortet, og vortene flyter sammen til en linseaktig fortykket vegg i spissen. Hatthuden er tykk, og en del hyfer har grønngult pigment inni og i tilknytning til veggen.`,
    habitatAndPrevalence: `Dette er en av de vanligere kalklindeskogsartene under lind og hassel. Arten opptrer også i rein kalkhasselskog (uten lind), og i blant også i kalkgranskog med hassel. Bananslørsopp danner ofte store rader eller hekseringer med mange fruktlegemer, ofte i mineralgrus i rasmark, og svært ofte sammen med blå slimslørsopp Cortinarius salor. I Mellom- og Sør-Europa opptrer arten mest i høyereliggende områder i kalkbøkeskog og i barskog med edelgran på kalk. I Pyreneene er arten observert helt opp til over tregrensa, sammen med reinrose, som den trolig kan danne mykorrhiza med.

    Arten er per 2021 kjent fra omtrent 60 forekomster her til lands, med tyngdepunkt i Grenland. I de to første omløpene av overvåkingsprogrammet for kalklindeskog (2013–2015 og 2019–2021) var dette en av de vanligste artene som ble funnet, med forekomst på over halvparten av overvåkingslokalitetene, og med funn på 10 av 12 lokaliteter i Porsgrunn/Bamble. En må regne med at arten finnes i tilnærmet alle kalklindeskogene i Grenland, og kanskje er den like vanlig under hassel utenfor kalklindeskogene i dette distriktet. Arten er ellers vidt utbredt i det meste av Europa, og lokalt vanlig i edelgranskog i Mellom-Europa.`,
    similarSpecies: `Bananslørsopp skiller seg fra de fleste fargesterke Phlegmacium-slørsopper («slimhatter») i kalklindeskog ved at den mangler en kantet knoll nederst. Det vil si at stilken er gjerne sylindrisk til svakt knollet, men aldri med en tydelig kantet knoll. Den behagelige lukten ved snitting, som dels kan minne om mais eller epler, og dels om bananer (bananskall) er også karakteristisk. Videre er det en ledetråd at arten blir rødaktig og senere blodrød når man drypper sterk KOH på kjøttet.

    Arten kan forveksles med søsterslørsopp Cortinarius stjernegaardii, som er nærstående og har samme KOH-reaksjon, men sistnevnte er kraftigere knollet nederst, mangler purpurbrun tone på velumrester på knollen, og er mer grønngul til olivenbrun (ikke rødbrun) på hatten.`,
  },
  {
    id: "42",
    name: "Safranslørsopp",
    latinName: "Cortinarius olearioides",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description: `Safranslørsopp er en varmekjær edellauvskogsart, men i motsetning til de fleste slike slørsopper, er dette ingen «ekte» kalklindeskogsopp, det vil si; den har flertallet av sine forekomster utenfor kalklindeskogen. De fleste lokalitetene er i rike rasmarkslindeskoger og tilsvarende hassel-dominerte skoger i fjordstrøk på Vestlandet. Arten er vakkert safrangul.`,
    characteristics: `Safranslørsopp er, som navnet sier, mer eller mindre safrangul til safranbrun i alle deler. Arten inneholder gule og rødgule antrakinonpigmenter. I motsetning til de andre antrakinon-holdige slørsoppartene med gulaktige skiver, slike som osloslørsopp C. osloensis, bananslørsopp C. nanceiensis eller gotlandsslørsopp C. prasinus, har denne arten varmt gule til safrangule skiver, og ikke grønngule toner som de fleste andre.`,
    habitatAndPrevalence: `Safranslørsopp er ingen «ekte kalklindeskogsopp», det vil si, den har flertallet av sine forekomster utenfor kalklindeskogen. De fleste lokalitetene er i rike rasmarkslindeskoger og ditto hassel-dominerte skoger i fjordstrøk på Vestlandet. Arten kan betegnes som en «vestlandssopp» eller «fjordsopp», og forekomstene vestpå utgjør antageligvis de største forekomstene i Norden. Likevel opptrer den også i kalklinde- og hasselskog i Oslofjordsområdet, samt i løvenger med eik og hassel på Gotland og Öland.  Arten har en vid utbredelse ellers i Europa, og er kjent helt øst til søndre deler av Sibir, der den opptrer i kalkbjørkeskog (Brandrud et al. 2019).`,
    similarSpecies: `Safranslørsopp er med sine ganske vedvarende safrangule skiver, stilk og kjøtt forholdsvis lett å identifisere, men kan nok i visse stadier forveksles med osloslørsopp Cortinarius osloensis og prinsesseslørsopp Cortinarius mariekristinae som iblant kan få safranbrune flekker, blant annet der de er sneglespiste. De sistnevnte har dog alltid lysere okergul hatt, grønngule til voksgule skiver, en støv-/jordlukt, og har større sporer (>11 µm lange) enn safranslørsopp.`,
  },
  {
    id: "43",
    name: "Osloslørsopp",
    latinName: "Cortinarius osloensis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Dette er en eksklusiv «aristokrat» med tilhold på beste vestkant i Oslo- og Asker-området. Lenge var den betraktet som en norsk endemisme; det vil si at arten kun er kjent fra Norge. Nylig er den imidlertid også funnet på én lokalitet i lindeskog i Ungarn samt i Nord-Italia.`,
    characteristics: `Arten har gjerne middels store til relativt små fruktlegemer. Hatten er 3–7 cm bred, og sterkt slimet i fuktig vær. Ofte er hatten tydelig tofarget, ytre del er okergul, i sentrum er fargen okerbrun, og innrullet hattkant er hvitgul. Skivene er som unge blekt gule, fra strågule eller voksgule (-sitrongule) til grågule. Stilken blir gjerne 4–6(–7) cm lang og 0,8–1,5 cm bred, knollen er kantet, bred og flat, opp til ca. 3,5 cm bred. Stilkfargen er hvitgul på unge individer, senere blir den hvitaktig uten gult, og stilken anløper noe okergult fra basis med alder.

    Slørrestene (velumrestene) på knollkanten er gulaktige på unge individer (seinere er dette ofte vanskelig å se). Kjøttet på unge eksemplarer er hvitaktig med grågule flekker i stilktoppen, iblant med safrangulbrune flekker der kjøttet er sneglespist. Lukten er tydelig reddikaktig til jord- /støvaktig, og blir sterkere med alder. Makrokjemisk reaksjon med kaliumhydroksid (10–40 % KOH) er negativ (svakt brunaktig) i kjøttet og på overflatene av fruktlegemet.
    
    Sporene er store; 11–12,5 x 6,5–7,5 µm, sitronformete og meget sterkt og grovt (skorpeaktig eller nettaktig) vortet. Hatthuden er tykk, og en del hyfer har gult pigment, som først er oppløst i cellevæsken, seinere fremstår det gulbrunt og kornet. Tilsvarende gult til gulbrunt pigment forekommer også i velum(slør-)hyfer.`,
    habitatAndPrevalence: `Osloslørsopp opptrer i tørr kalklindeskog under lind, på naken mineraljord uten humus, gjerne i ustabil kalkskifergrus eller langs små kalkhyller. Arten påtreffes gjerne i små hotspots med mange andre sjeldne og sterkt spesialiserte kalklindeskogslørsopper (ofte sammen med ladegårdsslørsopp Cortinarius cordatae). Den er bare kjent fra indre Oslofjord- og Ringerike-området, samt fra ett funn i Ungarn.

    Arten forekommer på de fleste av de rikeste kalklindeskogene med kalkhylle/rasmark-topografi i indre Oslofjord, fra Oslo til nordre Røyken, samt på noen ytterst få lokaliteter på Nes ved Holsfjorden/Tyrifjorden (Hole kommune). På de fleste forekomstene er arten kun funnet med noen ganske få fruktlegemer; bare på Dronningberget, Reinsdyrlia (Bygdøy, Oslo) og Elnestangen ved Håkavik/Vollen (Asker) er den funnet med mer vitale individer med mange fruktlegemer.
    
    Artens typelokalitet («referanse-lokalitet») er Reinsdyrlia i Oslo. I overvåkingsprogrammet for kalklindeskog 2013–2021 er arten funnet på fire nye lokaliteter (Brandrud m. fl. 2016, 2020), slik at arten per 2021 er kjent fra et titalls lokaliteter, litt avhengig av hvordan lokalitetene avgrenses. Forekomstene i Norge antas å utgjøre hoveddelen av den totale (globale) forekomsten av osloslørsopp.
    
    Osloslørsopp tilhører elementet av sterkt lindetilknyttede slørsopparter som er antatt å være reliktpregete forekomster i de svært gamle restene av kalklindeskoger fra varmetida for 6000–7000 år siden. Flere av disse artene har kun noen ytterst få forekomster i tilsvarende små, reliktpregete lindeskoger utenfor Norge. Antageligvis hadde osloslørsopp en større europeisk utbredelse i kalklindeskog rett etter istida, men senere kan den ha utgått i en del områder fordi lindeskogene her har blitt erstattet av andre, mer konkurransesterke kalkskoger dominert av bøk og agnbøk.
    
    Artens habitat (kalklindeskog) er godt bevart i vårt «hjørne» av Europa, fordi andre skogtyper aldri har nådd fram og greid å overta her. Funnene fra Ungarn og Italia indikerer at arten fortsatt kan finnes hist og her i rester av kalklindeskog som finnes bevart enkelte steder ellers i Europa, for eksempel i Tsjekkia (der flere av «oslofjordsartene», som lindeslørsopp Cortinarius tiliae, såvidt er funnet). Den artsgruppen osloslørsopp tilhører (seksjon Humolentes) er imidlertid nå meget godt undersøkt med DNA-sekvensering fra de fleste deler av Europa, uten at flere funn av den foreløpig er dokumentert. Det ser derfor ut til at restene av de opprinnelig større populasjonene av denne varmekjære arten i hovedsak befinner seg i «kalde Norge».`,
    similarSpecies: `De seinere års kartlegging og overvåking av kalklindeskogsopper har avslørt at osloslørsopp har en dobbeltgjenger med nesten nøyaktig samme utbredelse, nemlig prinsesseslørsopp Cortinarius mariekristinae. Denne skilles fra osloslørsopp ved å ha tydeligere grønngul farge på hattkanten og knollkanten som ung, samt ofte lilla flekker på stilken. Dessuten er sporene på prinsesseslørsopp klart større enn på osloslørsoppen.

    Osloslørsopp kan også likne okergule arter i fagerslørsopp-gruppen (Cortinarius calcochrous coll.), men skilles entydig fra disse ved å ha gule skiver og negativ KOH-reaksjon.`,
  },
  {
    id: "44",
    name: "Brun jordbærslørsopp",
    latinName: "Cortinarius osmophorus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Brun jordbærslørsopp virker som en nokså anonym, lyst gulbrun slørsopp – helt til man lukter på den. Den har en intens, søtlig lukt som kan sammenliknes med appelsinblomster eller en «kunstig» jordbærlukt.`,
    characteristics: `Brun jordbærslørsopp har både som ung og gammel en eiendommelig søtlig, parfymert, fruktaktig lukt, som ofte sammenliknes med appelsinblomster eller jordbær. Mer presist minner lukten om de gode, gamle rosa viskelærene med jordbærlukt som var populære for 30–40 år siden. Denne lukten finner man også hos en annen art i kalklindeskogen, nemlig lilla jordbærslørsopp Cortinarius suaveolens, men sistnevnte har altså lilla farger på hatt og stilk. Brun jordbærslørsopp er nokså anonym i fargene; med en jevnt lyst okergul til seinere mer okerbrun hatt, samt gråhvite skiver og stilk som ung. Stilken har en markert, flat og kantet knoll nederst.`,
    habitatAndPrevalence: `Brun jordbærslørsopp føyer seg inn i rekken av sjeldne slørsopper knyttet til edellauvskoger på kalkgrunn. Arten er kun kjent fra Europa, og har sine aller nordligste forekomster i Oslofjordsområdet. Ellers er den utbredt fra England i vest, til Øst-Europa i øst og Middelhavsområdet i sør. Arten opptrer under lind og eik i Sørøst-Norge, gjerne på hyller med mye lauvstrø.

    Når man plukker brun jordbærslørsopp sitter det gjerne igjen rikelig med bladrester på hatten og lauvrester/lauvstrø ved basis, mens mange av de andre kalklindeskogsartene har rester av mineraljord og småstein sittende igjen på undersiden når man drar dem opp. Arten opptrer ofte med få fruktlegemer på hver lokalitet, og det ble gjort mange nye funn av denne under overvåkingsprogrammet for kalklindeskog i årene 2013–2015 og 2019. Den er nå (2021) kjent fra et drøyt titalls lokaliteter. Ellers i Europa er arten vanligst under bøk, men den opptrer også i varme, tørre duneikeskoger i Øst- og Sør-Europa.`,
    similarSpecies: `En tilsvarende lukt som hos brun jordbærslørsopp Cortinarius suaveolens finnes hos lilla jordbærslørsopp, duftreddiksopp Hebeloma sacchariolens og jordbærkantarell Hygrophoropsis olida. Lilla jordbærslørsopp er tydelig lilla, særlig på stilken, men også (som ung) på hatten (senere er den mer lillabrun). Videre har den et svakt lillaskjær på skivene, og er således lett å skille fra brun jordbærslørsopp.

    Brun jordbærslørsopp kan også likne arter i fagerslørsoppgruppen som opptrer i kalklindeskog, som for eksempel katriinaslørsopp Cortinarius catharinae, men disse har gjennomgående en sterkt rosarød reaksjon når man drypper en dråpe med kalilut (KOH; kaliumhydroksid) på hattkanten og undersiden av knollen. Brun jordbærslørsopp har en helt negativ reaksjon med KOH.`,
  },
  {
    id: "45",
    name: "Urslørsopp",
    latinName: "Cortinarius parasuaveolens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "",
    description: `Urslørsopp Cortinarius parasuaveolens (=C. pseudogracilior Remaux) er fra Norge bare kjent ved et ganske lite, helt umodent fruktlegeme fra Bråtafjellet ved Nes i Hole i Buskerud, som nylig ble verifisert ved DNA-sekvensering (strekkoding).`,
    characteristics: `Urslørsopp har ganske små og slanke til kraftigere fruktlegemer. Hatten er 4–7 cm bred, sterkt slimet i fuktig vær og glatt. Ofte har den hvite slør(velum)rester i sentrum. På unge individer er hattfargen (oker)hvit mot kanten, med en oker(grå)brun tone mot midten, iblant også med et lillaskjær mot kanten, og da blir hatten seinere gjerne mer hudfarget. Skivene er som helt unge lyst grålilla; lillafargen sitter mest i skiveeggen, og blekes fort, og skivene blir da gråbrune med tydelig lys skiveegg.

    Stilken er 4–6(–8) cm lang og 0,7–1,5 cm bred. Knollen er kantet, men ikke spesielt bred og flat, opp til ca. 2 cm bred. Slørrester (velumrester) på knollkanten er okerhvite i fargen. Som helt ung har stilken en lillablå tone, noen ganger er den ganske sterkt lilla i stilktoppen, ofte også med lillaflekker på knollkanten, senere får den gråhvit farge. Kjøttet er (grå)hvitt, som helt ungt er det lilla i stilksidene og i en tynn rand i knollen.
    
    Lukten er angitt som ubetydelig (men kun noen få fruktlegemer er registrert av urslørsopp), og en jordlukt som er vanlig på alle artens slektninger kan trolig utvikles på modne fruktlegemer også hos denne arten. Makrokjemisk reaksjon med kaliumhydroksid (10–40 % KOH) på hattkanten gir rød farge, på knollundersiden sees en sterk rosarød farge, og på knollkanten en litt svakere rosarød farge.
    
    Sporene er middels store; 10–11 x 5,5–6.5 µm, mandelformete til ellipsoide, middels sterkt og grovt vortet. Hatthuden er tykk, og har en del hyfer med gulaktig pigment. Hyfene blir rosa ved tilførsel av KOH.
    
    Urslørsopp har ført en anonym tilværelse inntil den ble nærmere beskrevet i flere publikasjoner i 2017–2018 (se Brandrud mfl. 2018). Det norske navnet baserer seg på at arten (i Norge) er funnet i steinur, og at forekomsten sannsynligvis er en «urgammel» reliktforekomst; like gammel som lindeskogen på stedet, som trolig stammer fra den post-glasiale varmetid for 5000–7000 år siden.`,
    habitatAndPrevalence: `I Norge er urslørsopp funnet i kalklindeskog, i steinete rasmark med mineralgrus og anrikning av en del lauvstrø. Omkring Middelhavet er den funnet i varmekjær, tørr eikeskog på kalk, dessuten i eik- og agnbøkeskog, og på Öland er den samlet i eik- og hasselskog, også da på kalkgrunn (Brandrud mfl. 2018).`,
    similarSpecies: `Arten står nær katriinaslørsopp Cortinarius catharinae, men skilles normalt fra denne ved å ha svake lillatoner på hatt og/eller stilk som ung. Det ser også ut til at sporene på urslørsopp er litt større enn på katriinaslørsopp, men tilsynelatende er det ikke alltid mulig å skille disse to artene på annet enn DNA-sekvenser.

    Urslørsopp likner også frierslørsopp Cortinarius subgracilis, men frierslørsoppen er funnet i et annet område av landet (Grenland), og ser ut til å ha en flatere, bredere, mer kantet knoll enn urslørsopp, og gjerne en mer tofarget hatt (blir mer okerbrun i midten). Den har også en svakere rød reaksjon med KOH.`,
  },
  {
    id: "46",
    name: "Rosaskiveslørsopp",
    latinName: "Cortinarius piceae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description: `Rosaskiveslørsopp er en ganske liten art, med okerbrun hatt med brune, små skjell og lyst lilla til rosa skiver.`,
    characteristics: `Fruktlegemene er middels til ganske små. Hatten er gyllent okerbrun, med en livlig okergulfarget hattkant som helt ung. I hattsentrum har rosaskiveslørsopp gjerne tett med små, brune velumskjell. Dette er rester fra det ytre sløret som dekker hele hatten hos helt unge fruktlegemer. Skivene er i begynnelsen lyst lillablå, men blåfargen svinner raskt. Stilken har en markert, kantet knoll, med okerbrune velumrester som en glinsende bord på knollkanten (sees best på unge eksemplarer). Hvis man tilfører kalilut (KOH; kaliumhydroksid) blir reaksjonen rødbrun på knollundersiden og på hattkanten.`,
    habitatAndPrevalence: `Denne arten er knyttet til grunnlendt kalkgranskog, gjerne på kalkknauser med karstoverflater (hull og groper i kalksteinen), iblant er den trolig også knyttet til kalkfuruskog. Arten har sitt klare tyngdepunkt på kalkryggene på Ringerike, Hadeland og Mjøs-området, med utposter i Nord-Trøndelag (Steinkjer) og Nordland (Grane). Sistnevnte utgjør trolig verdens nordligste funn av arten. Funn utenom disse områdene er i stor grad usikre, grunnet forveksling med blant annet den vanligere arten tvillingslørsopp Cortinarius metarius, og bør derfor undersøkes nærmere.`,
    similarSpecies: `Rosaskiveslørsopp blir ofte forvekslet med tvillingslørsopp Cortinarius metarius, som nok er en vanligere og mer utbredt art. Disse har begge som unge en varmt okergul hatt, i kontrast til (lyst) lilla skiver. Rosaskiveslørsopp skilles imidlertid blant annet ut på sitt tette mønster av små, tiltrykte, brune velumskjell på hatten, lysere (aldri vedvarende lilla) skiver, og en svakere/negativ reaksjon med kalilut (KOH). En dråpe KOH på undersiden av knollen på tvillingslørsopp gir en øyeblikkelig og sterk rosarød eller blodrød farge, mens en dråpe på rosaskiveslørsopp gir negativ reaksjon (kun svakt gråbrun misfarging). KOH på hattkanten på rosaskiveslørsopp gir videre bare en svak rødbrun reaksjon, mens KOH på tvillingslørsopp gir en mørkt blodrød farge.

    Rosaskiveslørsopp kan også forveksles med andre kalkbarskogsarter i fagerslørsopp-gruppen (Calochroi); for eksempel arter som silurslørsopp Cortinarius dalecarlicus og kristinslørsopp Cortinarius kristinae, men disse mangler gjerne tiltrykte, brune velumskjell på hatten, og har i tillegg gråhvite skiver.`,
  },
  {
    id: "47",
    name: "Tyrislørsopp",
    latinName: "Cortinarius pini",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description: `Tyrislørsopp er en ganske anonym, okerbrun art. Den er knyttet til kalkfuruskog og lågurtfuruskog, og har sin internasjonale hovedutbredelse i Norge og Sverige.`,
    characteristics: `Tyrislørsopp er en middels til stor, ganske slank art med lyst okerbrun, fint innvokst trådet hatt, og lyst lilla skiver. Skivefargen endrer seg raskt til lyst grå, og deretter gråbrun på grunn av de modne sporene. Stilken er kølleformet til iblant sylindrisk, og gråhvit. Også kjøttet er gråhvitt.`,
    habitatAndPrevalence: `Denne arten er knyttet til furu, og opptrer i tørr moserik kalkfuruskog og iblant i lågurtfuruskog, gjerne i skråninger med ustabil kalkskifer. Det vitenskapelige og norske navnet henspiller på at arten har mykorrhiza bare med furu, men også at den har sitt tyngdepunkt omkring Tyrifjorden på Ringerike. Ellers her til lands er den per 2021 med sikkerhet kun funnet på Hadeland, Toten, samt et funn i Oppdal (Sør-Trøndelag). I Sverige er den kjent fra et begrenset område omtrent fra Uppsala til Jämtland. Arten er ytterst sjelden utenfor Norden.`,
    similarSpecies: `Tyrislørsopp er en lite iøynefallende kalkskogsart, som kan forveksles med flere andre arter som kan opptre i slik skog, særlig klumpslørsopp Cortinarius varius. Sistnevnte er riktignok alltid knyttet til gran, men artene kan opptre sammen i kalkfuruskog med innslag av gran. Klumpslørsoppen er livligere okerbrun på hatten, og forekommer aldri med fine, innvokste tråder/fiber som tyrislørsoppen. Klumpslørsopp har også normalt mer intens og vedvarende lillafarger på skivene, og blir gulaktig i kjøttet ved tilførsel av en dråpe kalilut (10–40 % KOH; kaliumhydroksid). Tyrislørsopp reagerer helt negativt med KOH.

    Dråpeslørsopp Cortinarius turmalis er en annen forvekslingsart, men denne er heller ikke innvokst trådet på hatten, og skivene er hvitaktig, aldri blå.`,
  },
  {
    id: "48",
    name: "Kjempeslørsopp",
    latinName: "Cortinarius praestans",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description: `Kjempeslørsopp er stor, staselig og iøynefallende, og kan danne store hekseringer med opptil et hundretalls kjempestore fruktlegemer. Arten har sitt tyngdepunkt i kalklindeskog, men finnes også i rein kalkhasselskog, og på Vestlandet opptrer den i rike rasmarkslindeskoger og hasselskoger i varme fjordstrøk.`,
    characteristics: `Dette er den største av alle slørsoppene, med hatt og stilk som kan bli opptil 30(–40) cm. Arten har også de største sporene av alle norske slørsopper. Hatten er mørkt blåbrun eller purpurbrun på unge individer, men avfarges etterhvert til mer okerbrun. Helt unge knoller er dekket av tykke, hvitblå velumrester (slørrester). Snart sprekker det hvite velumlaget opp, og den mørke fargen på selve hatten kommer flekkvis til syne. Navnet «ugleøye», som har vært brukt om denne arten, henspiller på dette unge stadiet. Etterhvert sitter velumrestene igjen bare som en hvit bord eller hvite flekker, gjerne nær hattkanten. Når stilken strekker seg, danner velumrestene blåhvite tykke belter på stilken. Stilken er jevnt oppsvulmet knollet nederst, og er ikke kantet knollet som de fleste andre Phlegmacium-slørsoppene.`,
    habitatAndPrevalence: `Kjempeslørsopp er ikke nær beslektet med andre kalklindeskogslørsopper, og den oppfører seg også nokså annerledes. Mens mange kalklindeskogslørsopper opptrer sammen til samme tid, opptrer denne ofte mer for seg selv, og gode «kjempeslørsoppår» er ofte ikke ensbetydende med gode år for de andre artene. I gode år opptrer kjempeslørsopp i store hekseringer, og kan produsere mange hundre fruktlegemer per lokalitet. Arten hadde gode år i 2013, 2014, 2017 og 2019, og det er registrert hele 75 nye lokaliteter siden 2010, slik at det nå (2021) er kjent mer enn 100 lokaliteter.

    Arten har sine kjerneområder i kalklindeskogsområdene i Oslo og Asker og i Skien-Porsgrunn-Bamble, og her opptrer arten også i reine kalkhasselskoger, eller i hasselskog med enkelte store trær av bjørk. I fjordstrøk på Vestlandet opptrer arten også utenfor kalkområdene, med et kjerneområde i Hardanger-Sogn-Sunnmøre i rike rasmarks­linde- og hasselskoger. Tingvoll på Nordmøre utgjør verdens nordligste kjente forekomst av kjempeslørsopp.
    
    Arten har også et kjerneområde i Øst-Sverige, der den for eksempel i Stockholms skjærgård opptrer i hassel- og eikelunder. Ellers i Norden er arten meget sjelden, og man må ned til Mellom-Europa omkring Alpene for å finne igjen større forekomster av den. Her opptrer den ofte i bøkeskog, men også i eik- og agnbøkeskoger.`,
    similarSpecies: `Kjempeslørsopp er med sin store størrelse lett å kjenne igjen. Den kan muligens forveksles med eikeslørsopp Cortinarius balteatocumatilis, som også kan være veldig stor og robust, men sistnevnte har kjøtt som blir gult ved reaksjon med sterke baser (KOH; kaliumhydroksid), og den har mindre sporer og opptrer svært sjelden i kalklindeskog.`,
  },
  {
    id: "49",
    name: "Reliktslørsopp",
    latinName: "Cortinarius prasinocyaneus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "CR",
    description: `Reliktslørsopp er en vakker art med grønne og lilla farger som ble funnet på én lokalitet ved Holsfjorden (Tyrifjorden) på 1980-tallet. Etter dette er denne lokaliteten blitt hogd, og arten kan være utgått fra norsk natur. Dog virker det mest sannsynlig at arten fortsatt forekommer i de stedvis lite kartlagte kalklindeskogene ved Holsfjorden.`,
    characteristics: `Dette er en av de sjeldneste, og samtidig en av de mest karakteristiske, slørsoppene i Europa. Arten har en unik kombinasjon av (som ung) grønntoner på hatt og intense lilla- til purpurfarger på stilk, samtidig som sporene skiller seg fra de fleste andre arter ved å være rundaktige og sterkt ornamenterte (vortete). Grønntonene på hatten forsvinner etter hvert, men lillafargene på stilken består.`,
    habitatAndPrevalence: `Reliktslørsopp er kun kjent fra én lokalitet i Norge (Nes ved Holsfjorden/Tyrifjorden på Ringerike), der arten ikke har vært funnet siden 1980-tallet. Den kan være utgått her til lands på grunn av hogst. Arten finnes ellers i Norden kun på Kinnekulle ved Vänern og på Öland-Gotland, og er ytterst sjelden ellers i Europa.

    Det kan se ut til at den er mest knyttet til gamle, reliktpregete linde-hasselskoger i store deler av, kanskje hele, sitt utbredelsesområde. Reliktslørsopp kan gradvis ha blitt sjeldnere ettersom de gamle linde-dominerte skogene over det meste av Europa over tid har blitt erstattet med kalkbøkeskoger og eik- og agnbøkeskoger.`,
    similarSpecies: `Reliktslørsopp står nær rasmarkslørsopp Cortinarius caesiocortinatus som også har runde sporer, men rasmarkslørsopp har gul hatt og hvitaktig stilk helt uten lillafarger.

    Reliktslørsopp kan også minne om arter i fagerslørsoppgruppen (Cortinarius calochrous coll.) som kan ha sterkt og vedvarende lilla stilk, slik som perleslørsopp Cortinarius insignibulbus og vesterslørsopp Cortinarius vesterholtii, men disse blir enten rosarøde ved reaksjon med kaliumhydroksid (KOH) på knollbasis (perleslørsopp), eller de skilles på sporene og den markerte, kantete knollen (vesterholts slørsopp).`,
  },
  {
    id: "50",
    name: "Gotlandsslørsopp",
    latinName: "Cortinarius prasinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "CR",
    description: `Gotlandsslørsopp er en av våre mange svært sjeldne kalklindeskogslørsopper; arten er i Norge kun funnet på Bygdøy i Oslo og på Elnestangen i Asker (per 2021). Gotlandsslørsopp er karakterisert ved sine livlige farger, og spesielt ved kombinasjonen av både blå og grønne toner på unge skiver, og rød reaksjon når en dråpe med kaliumhydroksid (KOH) dryppes på den.`,
    characteristics: `Gotlandsslørsopp tilhører en gruppe Phlegmacium-slørsopper (arter med slimet hatt) som inneholder grønngule pigmenter av antrakinon-natur. Denne arten inneholder pigmentet phlegmacin, som er grønngult, men som lett oksideres til purpurrødt ved eksponering for mye lys og luft eller sterke baser.

    Disse antrakinon-pigmentene arter seg altså gjerne som grønngule farger på unge skiver og hatt. Gotlandsslørsopp skiller seg imidlertid ut ved å ha en blanding av blå og gulgrønne pigmenter i unge skiver; iblant kan skivene være nesten helt blå. Arten kan videre kjennes igjen på sterkt gulgrønne farger i hatt(kant) som ung. Seinere utvikles livlige rødbrune farger fra hattsentrum. Velumrester (slørrester) på knollkanten er også grønnaktige på unge individer, men oksideres seinere til rødbrunt eller purpurbrunt. KOH gir en blodrød reaksjon når den dryppes på hatten eller på knollkanten til gotlandsslørsopp, på grunn av oksidasjon av de grønngule antrakinon-pigmentene.`,
    habitatAndPrevalence: `Denne arten var i Norge lenge kjent bare fra Bygdøy, men den er i det seinere også funnet på Elnestangen i Asker. På sistnevnte lokalitet er arten funnet sammen med solroseslørsopp Cortinarius cisticola, en annen av våre aller mest eksklusive og varmekjære slørsopper på beste vestkant av hovedstaden. Begge disse artene finnes ofte sammen også på løvengene på Gotland, som er det viktigste voksestedet deres i Norden. På Gotland vokser artene under eik og hassel.`,
    similarSpecies: `Gotlandsslørsopp har, med sin grønne hatt og blågrønne skiver hos unge individer, knapt noen forvekslingsart i kalklindeskog i Norge. Kalkbarskogsarten kopperrød slørsopp Cortinarius cupreorufus kan imidlertid en sjelden gang forville seg inn i lindeskogen, hvis det står en gran eller furu i nærheten. Denne kan likne gotlandsslørsopp, men har alltid sterkt grønne skiver som ung (uten blåtone), og hatten blir purpurbrun med alder (grunnet oksidering). Denne siste karakteren gjelder også rødoliven slørsopp Cortinarius rufo-olivaceus, som som oftest har en lilla hatt som ung, helt uten grønntoner.`,
  },
  {
    id: "51",
    name: "Lillaknollslørsopp",
    latinName: "Cortinarius pseudoglaucopus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Lillaknollslørsopp er en ganske stor og kraftig kalkbarskogsart med en olivenbrun hatt, gråhvite skiver, og en karakteristisk lillaflekket kant på knollen nederst. Arten har et kjerneområde fra Ringerike og vest til Sigdal-Numedal, med forekomster også på Hadeland, i Porsgrunn, i Hallingdalen (Gol) og på Kaupanger i Sogn.`,
    characteristics: `Lillaknollslørsopp er karakterisert ved ganske store fruktlegemer (hatten er opp til 10 cm bred), og en hatt som er olivengrå til mørkt olivenbrun, nesten rødbrun med alder. I motsetning til mange andre arter innenfor fagerslørsoppgruppen (Calochroi), er hatten nokså jevnt farget, og anløper ikke markert mørkere farge i sentrum i forhold til resten av hatten.

    Skivene er lyst okergrå, iblant med en svak oliventone (men uten blåtoner). Stilken er (oliven)grå til lyst lillablå, og en markert, bred, avsatt knoll nederst har som regel tydelig lilla flekker på knollkanten. Kjøttet er gråhvitt, iblant med en oliventone, og iblant med safrangule flekker nederst i knollen. Lukten minner om reddiker, eller er mer jordaktig. Sporene hos lillaknollslørsopp er ganske store; 11–13 µm lange.`,
    habitatAndPrevalence: `Lillaknollslørsopp er knyttet til kalkfuruskog og kalkgranskog, og kan danne mykorrhiza både med furu og gran. I ett tilfelle er den også funnet i rik sandfuruskog (Modum), og dette voksestedet er også kjent fra Sverige. I Norge har arten sin hovedutbredelse i et belte fra Ringerike over Modum til Sigdal-Numedal i Buskerud (kalkbarskog på grunnfjell), samt noen forekomster i kalkområdet på Hadeland. Videre er det gjort enkeltfunn i Porsgrunn, Gol i Hallingdal og Kaupanger i indre Sogn. I Sverige er lillaknollslørsopp utbredt fra Jämtland og sørøst til Gotland. Den har en ganske vid utbredelse i høyereliggende kalkbarskog med gran eller edelgran ellers i Europa; sør til Alpene, sørvest til Pyreneene, og sørøst til Kaukasus.`,
    similarSpecies: `Som ung og velutviklet er denne arten nokså lett å kjenne på sin lilla knollkant. Men hos utvokste fruktlegemer forsvinner ofte denne karakteren, og da kan arten forveksles med flere andre Phlegmacium arter i kalkskog: Fibret slørsopp Cortinarius glaucopus skilles på den fibrete til innvokst trådete hattoverflaten og sterkt blåfiolette skiver og stilk hos unge individer.

    Videre likner lillaknollslørsopp på silurslørsopp Cortinarius dalecarlicus og kanskje på tvillingslørsopp Cortinarius metarius, men disse har varmere, mer gulbrune hattfarger, og sistnevnte skilles også fra de andre artene på sine lilla skiver, mens førstnevnte har klart mindre sporer.
    
    Mindre sporer har også loffslørsopp Cortinarius corrosus, som i tillegg har en lysere hatt.`,
  },
  {
    id: "52",
    name: "Gulnende trevleslørsopp",
    latinName: "Cortinarius pseudovulpinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Gulnende trevleslørsopp ser mer ut som en trevlesopp (slekt Inocybe) enn en slørsopp, med sin fibrete hatt og slanke stilk. Arten er imidlertid lett å kjenne ved at den gulner ved gjennomskjæring, og har en nokså ubehagelig lukt som av overmoden camembert.`,
    characteristics: `Gulnende trevleslørsopp tilhører Phlegmacium-slørsoppene; det vil si en gruppe arter som gjerne har slimete hatt, men denne arten er ikke slimete, men fibrete til trådete på hatten. Hattfargen er okerhvit til lyst okerbrun. Skivene er lyst lillablå som unge, mens stilken og kjøttet er hvitaktig, men anløper gult ved gjennomskjæring og skraping på stilken.`,
    habitatAndPrevalence: `Arten er funnet mest under hassel øverst langs bergrota i rasmarkspregete kalklindeskoger. Den er per 2021 kjent fra et snaut titalls lokaliteter i Norge. På Öland og Gotland i Sverige er arten funnet under hassel på kalkgrunn, mens den i Mellom-Europa alltid er angitt fra agnbøkeskog.`,
    similarSpecies: `Med sin fibrete hatt, gulnende kjøtt, samt lukt av overmoden camembert, bør denne arten være lett å skille fra andre slørsopper i kalklindeskog.`,
  },
  {
    id: "53",
    name: "Rødoliven slørsopp",
    latinName: "Cortinarius rufo-olivaceus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "CR",
    description: `Rødoliven slørsopp er en iøynefallende «fargeklatt», med både grønne, blålilla og purpurrøde farger. Til tross for sitt iøynefallende utseende, er arten bare kjent fra noen svært få lokaliteter i Norge (Bærum, Oslo og Hole).`,
    characteristics: `Rødoliven slørsopp tilhører gruppen av Phlegmacium-slørsopper (arter med slimet hatt) som inneholder grønngule pigmenter av antrakinon-natur. Denne arten (sammen med gotlandslørsopp Cortinarius prasinus og, i barskog, kopperrød slørsopp C. cupreorufus) inneholder pigmentet phlegmacin, som er grønngult, men som lett oksideres til purpurrødt ved eksponering for mye lys og luft, eller for sterke baser.

    Den inneholder også et annet pigment, rufoolivacin, som er enda mer ustabilt, og som danner en serie med oksidasjonsprodukter med ulike farger. Til sammen er det registrert mer enn 60 slike ulike fargestoffer (oksidasjonsprodukter) i denne arten. I hovedsak er rødoliven slørsopp lillablå til grågrønn på hatten som ung, og blir sterkt purpurrød med alder. Skivene er grønne som unge, mens stilken gjerne er noe blå med en purpurrød bord av slørrester (velum) nederst på knollkanten.`,
    habitatAndPrevalence: `Mens denne arten er ytterst sjelden i Norge (bare kjent fra Løkkeåsen i Bærum, Malmøya i Oslo og Nes i Hole ved Tyrifjorden), er den en av de mer vanlige og vidt utbredte Phlegmacium-slørsoppene i kalk-edellauvskog i Mellom-Europa.`,
    similarSpecies: `Arten skilles fra gotlandslørsopp Cortinarius prasinus blant annet på den sterkt purpurrøde fargen som utvikles på hatten, og mangel på blåfarger på unge skiver. Gotlandslørsopp er dessuten også funnet i andre områder (Bygdøy, Oslo; Elnestangen, Asker).`,
  },
  {
    id: "54",
    name: "Skrentslørsopp",
    latinName: "Cortinarius saporatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "VU",
    description: `Skrentslørsopp er en av de vanligste kalklindeskogslørsoppene, med særlig mange funn i Skien, Porsgrunn og Bamble. Under blader er hatten lyst okerbrun, men når den kommer fram fra løvet blir den mørkt kastanjebrun. Unge skiver er gråhvite (uten blått) og stilken er hvit, med en kraftig, markert kantet knoll.`,
    characteristics: `Skrentslørsopp er en av flere okerbrune Phlegmacium-slørsopper i kalklindeskog. Denne arten kan skilles fra de andre blant annet på den etter hvert livlige, kastanjebrune fargen, og at den har tykkere slørrester (velumrester) som ung. Disse restene arter seg gjerne som lyse lapper (flekker) i hattsentrum på unge fruktlegemer, og som regel har arten også en smal, rødbrun bord av klebrig, glinsende velum på knollkanten som ung. Skrentslørsopp kan bli stor og kraftig.`,
    habitatAndPrevalence: `Skrentslørsopp opptrer nesten alltid under lind (iblant under hassel) i Sørøst-Norge, men finnes også på kalkgrunn og unntaksvis på andre, relativt kalkrike bergarter, blant annet på gabbro i Tokke i indre Telemark. Ellers i Europa finnes arten mest under bøk. Skrentslørsopp liker seg i dyp lauvstrø, og når man tar den opp, følger det alltid med bladrester på undersiden.

    I Sørøst-Norge er arten vidt utbredt i kalklindeskogsområdet; fra Bamble og opp til utpost-lokaliteter ved Mjøsa og Randsfjorden. Arten er særlig vanlig på kalken i området Skien-Porsgrunn-Bamble. Under de første omløp av overvåkingsprogrammet for kalklindeskog 2013–2015, 2018–2021 ble arten funnet på ni av tolv undersøkte lokaliteter i Porsgrunn og Bamble (Brandrud m.fl. 2016, 2020), og det er grunn til å anta at den her forekommer i de aller fleste lindebestand. Arten kan iblant også finnes under enkeltstående lindetrær i kalkfuruskog i dette området. Det er kjent et femtitalls lokaliteter i Norge (per 2021).`,
    similarSpecies: `Arten forveksles ofte med rasmarkslørsopp Cortinarius caesiocortinatus, som ofte opptrer sammen med skrentslørsopp. Rasmarkslørsopp skilles imidlertid fra sistnevnte ved at den har en mer avrundet (mindre kantet) knoll nederst, en mer varmt gul hattkant (og knollkant), samt lyst himmelblå eller lillablå skiver som ung, til forskjell fra skrent­slørsoppen, som nesten alltid har gråhvite skiver uten blått som ung.

    Videre skilles skrentslørsopp fra brun jordbærslørsopp Cortinarius osmophorus ved å mangle en søtlig lukt, og fra de mange lyse artene i fagerslørsoppgruppen («Cortinarius calochrous var. parvus») ved å ha en negativ reaksjon når man drypper en dråpe av sterk base (kaliumhydroksid, KOH) på hattkanten eller på undersiden av knollen.`,
  },
  {
    id: "55",
    name: "Ametystslørsopp",
    latinName: "Cortinarius sodagnitus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "CR",
    description: `Ametystslørsopp er en av våre aller vakreste slørsopper; som ung har den en dypt lillablå hatt, ofte med små dråpeflekker (små «kratere») mot kanten. Den er samtidig en av de mest sjeldne og eksklusive av våre kalklindeskogsopper; bare kjent fra et lite område langs Frierfjorden (Åsstranda/Frierflogene) i Porsgrunn kommune, samt et funn fra Bamble.`,
    characteristics: `Denne arten er lett å kjenne igjen som ung, med sin sterkt lillablå hatt, lillablå stilktopp og sterk reaksjon med sterk base (kaliumhydroksid, KOH). KOH gir rosarød farge på hatt og knoll, og ofte svakt rosa farge også i kjøttet. De små dråpeflekkene som gjerne opptrer nær hattkanten er også karakteristiske for ametystslørsopp. Som utvokst kan imidlertid blåfargen på fruktlegemet fort avblekes flekkvis, og hatten blir gul- til brunflekket.`,
    habitatAndPrevalence: `Ametystslørsopp er per 2021 kjent fra et fåtalls lokaliteter i Porsgrunn-Bamble, med kjerneområde langs Frierfjorden; fra Åsstranda naturreservat i nord, via Kongkleivåsen, til Blekebakken naturreservat ved Brevik. Det er også gjort et funn av den ved Langesund. Arten har vært ettersøkt over lang tid i hele kalklindeskogsområdet nord til Mjøsa, men alt tyder på at arten er reelt begrenset til dette lille området i Norge. `,
    similarSpecies: `Som utvokst kan arten lett forveksles med andre lillaflekkete arter, særlig ladegårdslørsopp Cortinarius cordatae. Sistnevnte har imidlertid påtagelig større sporer, og svakere KOH-reaksjon på hatten. Ringerikeslørsopp Cortinarius molochinus er gjerne lysere okergul-flekket, og kun svak/lys lilla som ung.

    Ametystslørsopp forveksles iblant også med indigoslørsopp Cortinarius eucaeruleus, som også har en dypt blå hatt. Indigoslørsopp tilhører imidlertid en annen gruppe av slørsopper, med helt andre mikroskopiske karakterer (blant annet en to-sjiktet hatthud, mot ametystslørsoppens ensjiktede). På indigoslørsoppen er hattfargen blåfiolett (ikke lilla), arten har innvokste, mørke tråder på hatten, og den reagerer negativt med KOH. Indigoslørsopp forekommer dessuten også i andre deler av utbredelsesområdet for kalklindeskog i Norge (Oslo, Asker og Ringerike).`,
  },
  {
    id: "56",
    name: "Gul giftslørsopp",
    latinName: "Cortinarius splendens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Gul giftslørsopp er en knallgul Phlegmacium-slørsopp (art med slimet hatt), som i Norge forekommer i kalklindeskog i Skien, Porsgrunn og Bamble, samt i rike rasmarkslindeskoger i Sognefjordsområdet.`,
    characteristics: `Gul giftslørsopp er den guleste slørsoppen en kan påtreffe i kalklindeskog; som ung opptrer den som en lysende gul kule som stikker fram fra lindelauvet; med gul hatt, gule skiver, og vedvarende knallgult kjøtt. Arten er angitt som giftig fra Frankrike og Sveits, og inntil vi vet mer om potensielle giftstoffer og forgiftning, må vi regne denne som en giftsopp.`,
    habitatAndPrevalence: `Gul giftslørsopp er per 2021 kjent fra et snaut titalls lokaliteter i Norge, hvorav flertallet er fra kalklindeskogslokaliteter i Skien-Porsgrunn-Bamble-området. Arten opptrer alltid i et lag av lindelauv, slik at det også sitter festet lauvrester til basis, og ikke mineraljord eller småstein, som på en del andre kalklindeskogsarter.`,
    similarSpecies: `Denne arten kan ikke forveksles med andre arter knyttet til kalklindeskog, men iblant opptrer barskogsarten kanarigul slørsopp Cortinarius meinhardii under en gran eller furu i kalklindeskog, og da kan det være vanskelig å skille disse artene fra hverandre. Sistnevnte har riktignok litt bredere sporer, samt en hatt som med alder gjerne anløper mørkebrunt flekket og tiltrykt skjellet i hattsentrum.`,
  },
  {
    id: "57",
    name: "Søsterslørsopp",
    latinName: "Cortinarius stjernegaardii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Søsterslørsopp er en nesten rent skandinavisk art, med sine hovedforekomster i kalklindeskog langs Oslofjorden. Vi har kjent til denne arten i mange år, men den ble først beskrevet og navnsatt i 2017. Som sin «søster» bananslørsopp er arten gul på unge skiver, stilken og i kjøttet, og begge har en lukt av bananskall.`,
    characteristics: `Søsterslørsopp kjennetegnes ved en grønngul hatt med olivenbrunt til kastanjebrunt sentrum, grågule skiver, gul stilk og gult kjøtt (hvitgult i kjernen). Nederst er det en avrundet til svakt kantet, bred knoll, med olivenbrune slørrester. Lukten er behagelig og spesiell; den påminner om bananskall eller mais, epler eller nyklipt gras ved gjennomskjæring. Makrokjemisk reaksjon med kaliumhydroksid, KOH (10-40 %), gir urein rødfarge i kjøtt, som blir særlig tydelig med alder.`,
    habitatAndPrevalence: `Søsterslørsopp er sterkt knyttet til lind og hassel, og har sitt internasjonale tyngdepunkt i kalklindeskogene i Oslofjordsområdet, der den er kjent fra et tyvetalls lokaliteter. Videre forekommer arten i kalklindeskog ved Vänern, og i eik- og hasselskogene på Öland-Gotland, med kun et par verifiserte funn utenfor Skandinavia (Estland, Rhindalen i Tyskland, under lind).

    Arten har tidligere gått under navnet Cortinarius bulbopodius (Chevassut & R. Henry) Bidaud & Remaux, men dette navnet kan ikke brukes på vår nordiske art, og arten ble derfor i 2017 nybeskrevet med navnet C. stjernegaardii (Frøslev mfl. 2017).`,
    similarSpecies: `Søsterslørsopp er «tvillingsøsteren» til bananslørsopp Cortinarius nanceiensis. Begge er grønngule i skivene, på stilken og i kjøttet. Søsterslørsoppen skilles imidlertid på mer grønngul hattkant og mer olivenbrun i hattsentrum (mens bananslørsopp er rødbrun til purpurbrun), samt en stilk som er svakt kantet knollet nederst (mens bananslørsopp er tilnærmet sylindrisk). Velumrestene (slørrestene) nederst på knollen på bananslørsopp blir dessuten snart vinrøde, mens borden av velum hos søsterslørsopp er okerbrun til olivenbrun, aldri vinfarget.`,
  },
  {
    id: "58",
    name: "Lilla jordbærslørsopp",
    latinName: "Cortinarius suaveolens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Noen av slørsoppene i kalklindeskogen er utstyrt med enkelte umiskjennelige karakterer. Lilla jordbærslørsopp kan for eksempel entydig bestemmes på kombinasjonen av lukt (søtlig og jordbær-liknende) og farge (lilla stilk, og lillabrun hatt som ung).`,
    characteristics: `Lilla jordbærslørsopp har en gjennomtrengende, søtlig lukt, som har vært sammenliknet med frukt-ester, eller lukten av appelsin- eller kirsebærblomster. Lukten minner også om kunstig jordbærlukt («rosa viskelær»), og finnes også hos andre sopper som brun jordbærslørsopp Cortinarius osmophorus og duftreddiksopp Hebeloma sacchariolens. Lilla jordbærslørsopp har lillabrun til kjøttbrun hatt og lilla stilk, og kan med disse fargene minne om enkelte andre kalklindeskogsarter med lillaflekket hatt.`,
    habitatAndPrevalence: `Arten har sitt nordiske tyngdepunkt i Oslofjordsområdet, med et drøyt tyvetalls lokaliteter per 2021, og verdensnordgrense på Ringerike. I Sverige er arten kun kjent fra noen ganske få lokaliteter på Öland og Gotland, og arten har sammen med et par andre av de sjeldneste «Öland-Gotlands-artene» fått sin egen handlingsplan («åtgärdsplan»). Arten er kun kjent fra Europa, og er rødlistet i de fleste land den forekommer i.`,
    similarSpecies: `Lilla jordbærslørsopp kan som nevnt minne om enkelte andre kalklindeskogsarter med lillaflekket hatt, som ringerikeslørsopp Cortinarius molochinus og ladegårdslørsopp Cortinarius cordatae, men skiller seg fra disse på lukten, negativ kaliumhydroksid-(KOH-)reaksjon, og på mindre skarpt kantet og avflatet knoll.`,
  },
  {
    id: "59",
    name: "Barstrøslørsopp",
    latinName: "Cortinarius subfraudulosus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "NT",
    description: `Barstrøslørsopp Cortinarius subfraudulosus (=C. fraudulosus) er en ganske umiskjennelig kalkbarskogsart med begrenset utbredelse i Norge. Den forekommer hovedsakelig på kalkryggene på Ringerike, Hadeland og Toten, med et par utpost-lokaliteter i Trøndelag. Fruktlegemene er nesten hvite hos unge individer, med en fibret hatt, og en ofte lang, iblant noe rotlig forlenget stilk.`,
    characteristics: `Barstrøslørsopp skiller seg fra andre Phlegmacium-slørsopper ved å være svært lite slimete på hatten i fuktig vær. Etter hvert blir hatten helt tørr (ikke-slimete), og svakt til tydelig fibret. Hatten er hvit som ung, men anløper brunlig farge med alder. Skivene er brede og fjernstilte, og hvite som unge. Stilken er hvit, lang og gjerne noe tilspisset til rotlig forlenget nederst. Som ung har den tydelige belter av hvitt velum. Kjøttet er hvitt. Kjøtt og stilkoverflate kan anløpe rosa og deretter mørkt blågrønt ved skraping, eller hvis arten ligger lenge framme, for eksempel på en sopputstilling. Tilførsel av etanol eller metanol gir samme fargereaksjon.

    Tidligere ble vår barstrøslørsopp kalt Cortinarius fraudulosus, men DNA-studier tilsier at dette egentlig er et artskompleks som består av to arter. Fordi man har beholdt navnet C. fraudulosus på den sjeldneste arten av de to; det vil si den som ikke er kjent fra Norge, betyr det at «vår art» i barstrøslørsopp-komplekset endrer navn til C. subfraudulosus.`,
    habitatAndPrevalence: `Barstrøslørsopp vokser, som navnet hentyder, i dyp nålestrø, ofte under vidkronete graner, og ofte i kanten av maurtuer. Arten opptrer i grunnlendt kalkgranskog, men også ganske ofte i kalkfuruskog der det finnes spredte graner. Arten synes å være strengt bundet til gran (med mykorrhiza). Den fruktifiserer gjerne langt utover høsten og kan være en av de siste artene man finner i god tilstand rett før snøen legger seg.

    Barstrøslørsopp har en begrenset utbredelse i Norge. Kjerneområdet er over breibygdene Ringerike-Hadeland-Toten, der arten lokalt kan være ganske vanlig i kalkgranskogen. Videre er det kjent utposter så langt sør som til Sandebukta i Oslofjorden, vest til Kaupanger i Sogn, og nord til Trondheimsfjorden. Funn utenfor dette området er trolig feilbestemmelser, og bør sjekkes. Arten har antagelig en vid utbredelse i kalkgranskoger og kalkedelgranskoger i Europa, men grunnet forveksling med den andre arten i komplekset (som altså skal hete Cortinarius fraudulosus), er informasjonen om den totale utbredelsen usikker.`,
    similarSpecies: `Barstrøslørsopp kan lett forveksles med maurtueslørsopp Cortinarius rosargutus. Sistnevnte er imidlertid vanligvis en mindre og slankere art, med tettere skiver og mindre, mer rundaktige sporer. Maurtueslørsopp er mindre kalkkrevende, og kan opptre i maurtuer i fattig blåbærganskog så vel som i lågurtgranskog. De fleste funn fra denne gruppa utenom kalkområdene representerer denne arten.

    Barstrøslørsopp kan også lett forveksles med hvit slørsopp Cortinarius argutus, men hvit slørsopp har tettere skiver, mindre sporer og alltid voksested under osp, gjerne i hagemarkskog på leirbakker.`,
  },
  {
    id: "60",
    name: "Frierslørsopp",
    latinName: "Cortinarius subgracilis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Frierslørsopp er en av flere kalklindeskogsarter som, per 2021, bare er kjent fra én lokalitet her til lands (fra Frierflaugene, Porsgrunn). Frierslørsopp opptrer i to varianter i Europa; én variant i kalkeike(-linde)skog, og én i kalkedelgran(/-furu)skog. "Vår" frierslørsopp tilhører den første varianten, og man må helt til Middelhavet for å finne nærmeste andre kjente forekomster av denne.`,
    characteristics: `Fruktlegemene er middels til ganske små (ifølge norsk materiale fra kalklindeskog). Hatten er 4–6(–7) cm bred, sterkt slimet i fuktig vær, og glatt. På unge individer er hatten lyst okerhvit med nesten hvit hattkant, men sentrum anløper noe mer okerbrun farge med alder; iblant er hatten tydelig tofarget (med brunt sentrum og lys kant). Skivene er lyst grålilla, lillatonen forsvinner ofte relativt fort.

    Stilken er gjerne 4–5(–6) cm lang, og 0,8–1,2(–1,5) cm bred. Knollen er kantet, bred og flat, opp til ca. 2,5 cm bred. Knollkanten har ofte tydelige slør(velum-)rester som kan danne en slags slire (volva). Stilkfargen er hvit til okerhvit. Kjøttet er (grå)hvitt, og lukten er svak eller tydelig jord/støvaktig. Ved makrokjemisk reaksjon med kaliumhydroksid (10–40 % KOH) på hatt(kanten) blir fargen svakt rosarød til mer rødbrun, på knollundersiden sterkt rosafarget, med tydelig rødtone også på slørrestene på knollkanten.
    
    Sporene er 10–11,5 x 6–7 µm, mandelformete til svakt sitronformete, og sterkt og grovt (skorpeaktig til nettaktig) vortet. Hatthuden er tykk av langsmale hyfer; noen av disse er fylt med gulbrunt innhold.`,
    habitatAndPrevalence: `Denne arten vokser i kalklindeskog under lind og eik, på små kalkhyller og kalkknauser med noe lauvstrø. I Mellom-Europa opptrer arten i sterkt kalkrike edelgranskoger, i Sverige (Gotland) i kalkfuruskog. I Sør-Europa opptrer den i steineikeskog i Middelhavsområdet.  

    Frierslørsopp er per 2021 kun funnet på én eneste lokalitet i Norge; ved Kongkleivåsen langs Frierflaugene i Porsgrunn, Grenland i 2010, der den er registrert med to ulike forekomster. Siden avgrensningen av de mange, lyse artene i fagerslørsoppgruppen («Cortinarius calochrous var. parvus») har vært usikker, må man anta at frierslørsopp forekommer på flere steder. Til tross for gode sesonger og mye leting gjennom overvåkingsprogrammet for kalklindeskog er arten imidlertid ikke funnet på ny.
    
    Ellers i Europa har frierslørsopp et tyngdepunkt i de mest kalkrike, montane edelgranskogene (eller i blandingskog med edelgran) omkring Alpene i Sveits og fransk Jura, nord til Schwarzwald, med utposter på Gotland. Den norske forekomsten i Frierflaugene er den eneste, kjente forekomsten av denne arten nord for Alpene fra edellauvskog (med eik og lind). Ellers må man helt ned til Middelhavet for å finne igjen denne varianten, som muligens skiller seg ørlite genetisk fra varianten som opptrer i kalkedelgran(-furu)skog. Hvis denne lille forskjellen viser seg å være konstant, må antageligvis den norske bestanden betraktes som en ekstremt isolert reliktforekomst.`,
    similarSpecies: `Frierslørsopp  er en lys art med bred knoll, som er vanskelig å skille fra andre lyse arter i fagerslørsopp-komplekset i kalklindeskog, som hvit sokkelslørsopp Cortinarius albertii, katriinaslørsopp Cortinarius catharinae, perleslørsopp Cortinarius insignibulbus og urslørsopp Cortinarius parasuaveolens. Alle disse artene blir sterkt rosa når man drypper KOH på knollundersiden, men drypper man en dråpe KOH på hattkanten av frierslørsopp blir denne svakt, ureint rosarød til rødbrun, mens hvit sokkelslørsopp og katriinaslørsopp (som finnes i det samme Frierflaugene-området) har en sterkt rosarød til blodrød reaksjon på hatten. Urslørsopp har også en svakere, rosagrå reaksjon på hatten, men denne er bare funnet på Ringerike.`,
  },
  {
    id: "61",
    name: "Gul fagerslørsopp",
    latinName: "Cortinarius sublilacinopes",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Gul fagerslørsopp tilhører komplekset av okergule fagerslørsopper (Cortinarius calochrous-gruppen). Disse er karakterisert av okergule til okerbrune hattfarger, lyst lilla skiver og en flat, bred, kantet knoll nederst. De er blant de vanskeligste å skille fra hverandre innenfor Phlegmacium-slørsoppene, og iblant må man ty til DNA-strekkoding for å være helt sikker på artsbestemmelsene.`,
    characteristics: `Gul fagerslørsopp er karakterisert av en okergul hatt, der unge individer har en lyst okergul farge på hattkanten (sjelden helt hvit), og senere utvikles en mer okerbrun farge fra sentrum. Skivene er lyst lilla som unge, og stilken er hvit, med en bred, flat, sterkt kantet knoll nederst.`,
    habitatAndPrevalence: `Gul fagerslørsopp er foreløpig funnet og verifisert kun fra ytterst få lokaliteter i Norge (Røyken og Hole, Buskerud; Porsgrunn og Bamble, Telemark). Den opptrer i rasmarkspreget kalklindeskog, der den står i lindelauv. På grunn av tidligere stor usikkerhet rundt artsbestemmelser, kan enkelte eldre funn av fagerslørsopper på andre lokaliteter muligens også representere denne arten.`,
    similarSpecies: `Gul fagerslørsopp skilles fra andre arter i fagerslørsopp-komplekset på den negative reaksjonen den har med kaliumhydroksid (KOH). Hvis man drypper en dråpe med KOH eller andre sterke baser på hatten eller knollen får man bare en svak, brunlig, negativ reaksjon; iblant rødlig, men aldri sterkt rosa som hos de andre artene i dette komplekset.

    I kalklindeskog kjenner vi kun én ytterligere art i komplekset med okergul til okerbrun hatt; nemlig solroseslørsopp Cortinarius cisticola. Sistnevnte reagerer imidlertid sterkt rosa med KOH på knollundersiden. Den er heller ikke så slank, og har ikke så sterkt avsatt, flat knoll som gul fagerslørsopp. Solroseslørsopp er kun kjent fra Asker-skjærgården, ikke langt fra forekomstene av gul fagerslørsopp ved Slemmestad. Solroseslørsopp vokser videre i tørr, solvarm skifergrus, mens gul fagerslørsopp altså står i lauvstrø, med rester av lauv (ikke grus) på undersiden av knollen.
    
    Også rosaskiveslørsopp Cortinarius piceae kan opptre i kalklindeskog, selv om den er knyttet til gran, men denne skilles fra gul fagerslørsopp på at den har små, tiltrykte brune skjell i hattsentrum og reagerer rødbrunt med KOH på hattkanten, og negativt på knollundersiden.`,
  },
  {
    id: "62",
    name: "Svovelslørsopp",
    latinName: "Cortinarius sulfurinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "LC",
    description: `Svovelslørsopp er en av de mer trofaste kalkbarskogsartene, med en vid utbredelse i Norge. Den er en god indikatorart for artsrike kalkgranskoger og kalkfuruskoger.`,
    characteristics: `Svovelslørsopp tilhører gruppen av Phlegmacium-arter med (grønn)gule skiver og grønngule antrakinon-pigmenter (phlegmaciner). Denne arten har tydelige gulgrønne phlegmacin-pigmenter i skivene, hattkanten, i velumet på knollkanten, og dessuten et svakt gulgrønt skjær som ung på stilken og i kjøttet.

    Ved gjennomskjæring lukter soppen eiendommelig krydderaktig; en lukt som har vært sammenliknet med persille eller selleri. Svovelslørsopp kan være ganske stor og kraftig, med hattbredde opp til 10 cm. Det grønngule velum-båndet på knollkanten er tydeligst på helt unge eksemplarer, da dette står i kontrast til det rikelige, hvite mycelet (sopptrådene) nedenfor på knollundersiden. Det hvite mycelet anløper en sterk og umiddelbart rosarød farge ved tilførsel av en dråpe kalilut (10–40 % kaliumhydroksid; KOH), mens fruktlegemet ellers reagerer negativt med KOH.`,
    habitatAndPrevalence: `Svovelslørsopp vokser i moserik, gjerne helt grunnlendt kalkgranskog og kalkfuruskog, der den ofte opptrer sammen med sine nære slektninger gullslørsopp Cortinarius aureofulvus og kopperrød slørsopp C. cupreorufus, pluss en rekke andre kalkbarskogsarter. I Nordvest-Gudbrandsdalen er den også funnet i rik sandfuruskog. Arten kan også opptre i rik lindeskog, i Sverige også funnet i rik bøkeskog.

    Svolvelslørsopp har en vid utbredelse i Norge; primært i de rikeste kalkområdene; i Oslofjordsområdet, «bredbygdene» over Ringerike-Hadeland-Mjøs-regionen, og kalkstripene fra indre Trondheimsfjorden til Snåsavatnet i Nord-Trøndelag. Men arten har også en ganske stor utbredelse i indre fjordstrøk i Sogn, samt fjordstrøk i Møre og Romsdal. Her opptrer den iblant i rik rasmarkslindeskog. Den går også innover i dalstrøkene på Østlandet, og iblant opp i fjellnær granskog (for eksempel til 700 moh. i Atnadalen i Østerdalen).`,
    similarSpecies: `Svovelslørsopp forveksles ofte med gyllenbrun slørsopp Cortinarius elegantior. Denne har også gulaktige skiver som ung, men skilles på en mer jevnt (oliven)brun hatt uten tydelige grønngule toner, dessuten har gyllenbrun slørsopp svært store sporer; større enn sporene på svovelslørsopp (11,5–13 µm mot 12,5–15 µm store).

    Den beste skillekarakteren er imidlertid reaksjon med kalilut (10–40 % KOH). På gyllenbrun slørsopp gir en dråpe KOH nederst i knoll-kjøttet en vinrød reaksjon, mens mycelet (sopptrådene) på undersiden reagerer negativt. På svovelslørsopp er det omvendt; KOH i kjøttet i knollen gir negativ reaksjon, men en dråpe på det hvite mycelet på undersiden gir en skarp rosarød fargereaksjon.
    
    Svovelslørsopp kan også forveksles med gullslørsopp Cortinarius aureofulvus, men sistnevnte blir også rød i hattkanten ved reaksjon med KOH. Når fruktlegemene av svovelslørsopp begynner å bli modne, er det ikke lengre så lett å se at skivene har vært gule, og da kan den lett forveksles med arter der unge skiver er gråhvite, for eksempel loffslørsopp Cortinarius corrosus. Loffslørsopp kan imidlertid skilles fra svovelslørsopp på mindre sporer.`,
  },
  {
    id: "63",
    name: "Lindeslørsopp",
    latinName: "Cortinarius tiliae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Phlegmacium",
    },
    riskLevel: "EN",
    description: `Sammen med blant annet osloslørsopp og prinsesseslørsopp utgjør lindeslørsopp en liten, eksklusiv gruppe av slørsopper, som bare er kjent fra kalklindeskog i hele sitt utbredelsesområde. Siden kalklindeskog er en tilnærmet «særnorsk» naturtype, er disse artenes utbredelse dermed mer eller mindre begrenset til Norge og til Oslofjordsområdet.`,
    characteristics: `Lindeslørsopp er en relativt anonym, okerbrun art, men som normalt bør være grei å bestemme når den er ung og velutviklet. Da har hatten et fint, innvokst trådet mønster, skivene er lyst himmelblå, og stilken er hvit og sylindrisk til klubbeformet (aldri kantet knollet), med svake okerbrune belter eller skjell. Vanligvis opptrer denne arten i kalkskifergrus i ustabil, bratt rasmark.`,
    habitatAndPrevalence: `Lindeslørsopp er nesten helnorsk; den er, per 2021, kjent fra et drøyt titalls lokaliteter i Norge (Oslo, Bærum-Asker, Røyken og Hole), dessuten fra et par lokaliteter (i kalklindeskog) i Tsjekkia, samt ett funn i Ungarn og ett i Italia. Alt tyder på at arten er knyttet til svært gamle, reliktpregete bestander (restforekomster) av kalklindeskog, og artens forekomster kan være like gamle som lindebestandene selv.`,
    similarSpecies: `Blant kalklindeskog­soppene finnes det knapt forvekslingsarter for lindeslørsopp, men den kan i andre naturtyper forveksles med for eksempel kransslørsopp Cortinarius triumphans (ikke-innvokst trådet hatt, tykke, markerte okerbrune kranser på stilken) og klumpslørsopp Cortinarius varius (sterkere lillablå skiver, helt glatt stilk uten slørbelter/skjell). Felles for alle disse er imidlertid at de har ganske sære mykorrhiza-forhold (symbiose); lindeslørsopp danner kun mykorrhiza med lind, kransslørsopp kun med bjørk, og klumpslørsopp kun med gran. Kransslørsopp kan iblant opptre i kalklindeskog under bjørk.`,
  },
  {
    id: "64",
    name: "Gubbeslørsopp",
    latinName: "Cortinarius adustorimosus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Gubbeslørsopp er en stor og kjøttfull, brun art med innvokst trådet hatt og oppsvulmet fot.`,
    characteristics: `Hatten på gubbeslørsopp er 4,5–8 cm bred, halvkuleformet til bredt hvelvet, med kant som lenge er nedbøyd og som i ung tilstand har en hinneaktig, hvit sone ytterst. Dette er rester etter velum, som opptrer rikelig hos unge fruktlegemer. Hatten er bare svakt hygrofan, ofte med en stripete eller spettete til marmorert struktur, og fargen er relativt mørk brun.

    Skivene er middels tette, som unge lyst gråbrune, noen ganger med fiolett skjær, snart mørkebrune. Stilken er 6–10 cm lang og 0,8–1,3 cm bred, oppsvulmet mot basis og her opptil 2,5 cm bred. Den er langsfibret og først grålig blek, siden brun, med et velutviklet velumdekke som danner en sokk og sprekker opp i belter oppover stilken og ender i en ringsone. Kjøttet er mørkebrunt, marmorert, hygrofant, med fiolettskjær, sterkest i stilktoppen. Lukten er ubetydelig eller svakt reddikaktig.
    
    Sporene er små, 6,5–7,5 x 4,5–5 µm, og relativt svakt vortet.`,
    habitatAndPrevalence: `Gubbeslørsopp synes å være en relativt sjelden art med forholdsvis få funn i Norden, selv om den er kraftig og relativt lett å artsbestemme. Arten har en vid utbredelse i boreale områder, helt øst til Sibir (Brandrud et al. 2019). Gubbeslørsopp er ellers kjent fra høyereliggende områder i Mellom-Europa (beskrevet fra Frankrike) og Canada (påvist fra DNA i en mykorrhizaprøve). Både de nordiske og sibirske funnene kan tyde på at den har en preferanse for sandfuruskog, mens den fra Finland/Sverige også er angitt fra fuktigere skogtyper med gran. (Se også Niskanen et al. (2009), der arten er omtalt som Cortinarius pseudorubricosus.)`,
    similarSpecies: `Det finnes forvekslingsmuligheter for gubbeslørsopp, selv om den med sin karakteristisk spettete hatt, små sporer og «typiske seksjon Brunnei-karakter» med svarte/brunsvarte eksikater (tørkede fruktlegemer) skulle være ganske entydig. En annen, noe mindre Brunnei-art, Cortinarius albogaudis, er ikke funnet i Norge; den har annerledes, rundlige sporer.

    Mørk moslørsopp Cortinarius suberi kan også få svært mørke eksikater, men den har større sporer enn gubbeslørsopp.
    
    Arter innen kuslørsoppgruppen Cortinarius bovinus, seksjon Bovini, har også større sporer og dessuten lysere eksikater. Fyldig omtale av arten er gitt hos Niskanen et al. (2009).`,
  },
  {
    id: "65",
    name: "Anisslørsopp",
    latinName: "Cortinarius anisatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "DD",
    description: `I likhet med fiolslørsopp Cortinarius boreasensis er anisslørsopp en anonym, brun art, men den røper sin identitet ved å inneha en helt spesiell, anisliknende lukt.`,
    characteristics: `Fruktlegemene på anisslørsopp er middels store, med en 3–7 cm bred hatt. Hatten er butt kjegleformet til hvelvet som ung, og avflatet, lavt puklet med lenge nedbøyd hattkant, ofte med en smal stripet kantsone og med flyktige hvite velumrester som ung. Hatten er okerbrun til rødbrun, noen ganger med mørkere prikker eller streker. Videre er den hygrofan, med konsentrisk uttørking i voksende sone rundt sentrum og ut mot kanten i form av blekere radiære striper, til sist blir den blekt okerfarget eller gråbrun.

    Skivene er middels tette, utpreget lyse, og okerbrune som unge. Stilken er 5–12 cm lang og 0,4–1cm bred. Den er relativt jevntykk, men med oppsvulmet basis, og er langsfibret og grålig i øvre del, nedover mer brunlig. På unge individer kan velumrester danne tiltrykte ringsoner, men disse er flyktige og lite synlige etter hvert. Anisslørsopp lukter altså typisk av anis, spesielt på skivene, men lukten kan også være reddikaktig eller mangle helt.
    
    Sporene er 7–9 x 5–6 µm, eggformete, og middels vortete.`,
    habitatAndPrevalence: `Norske funn av anisslørsopp er fra sandfuruskog og rik lågurtgranskog. Selv om arten synes å forekomme relativt sparsomt, virker det som den har stor økologisk spennvidde i Norden. Den synes først og fremst å være en granskogsart, og vokser både i lågurtgranskog på kalkrik berggrunn og i ordinær blåbærgranskog. Det aller første funnet av arten, fra Småland i Sverige i 1987, var imidlertid i bøkeskog.

    Arten har per 2021 bare to norske funn; fra Lesja i Nord-Gudbrandsdalen og Vestre Slidre i Valdres, men det antas at den kan ha blitt oversett. Svensk-finsk utbredelse tilsier at anisslørsopp er en art med nordlig utbredelsestyngde, som bør kunne finnes flere steder her til lands i mellomboreal sone i indre strøk på Østlandet og nordover. Arten er funnet også i boreonemoral sone både i Sør-Sverige og i Estland.`,
    similarSpecies: `Kun tre slørsopparter med anislukt er kjent fra Norge. Foruten lakrisslørsopp Cortinarius odorifer, som tilhører underslekt Phlegmacium, og ser helt annerledes ut enn anisslørsopp (stor art med slimet hatt, andre farger, sporer, og stilkknoll) kan også mørknende anisslørsopp Cortinarius clarobrunneus noen ganger ha et svakere, men tydelig snev av anislukt. Anisslørsopp kan være vanskelig å skille fra denne, men C. clarobrunneus tilhører en annen seksjon (Brunnei), som er kjennetegnet ved at tørkete fruktlegemer blir helt svarte, mens anisslørsopp som tørr får en mer skittenbrun farge. Mørknende anisslørsopp har også tykkere (og ikke sokkaktig) velum, samt sterkere vortete og mer jevnt rundaktige sporer.

    Det finnes også andre slørsopp-arter som ved første øyekast kan forveksles med anisslørsopp, men som ikke lukter anis. Spesielt bør man merke seg Cortinarius sordidemaculatus, som er kraftigere, har noe tykkere velum og litt annerledes sporekarakterer, men liknende økologi, og videre mørknende sandslørsopp Cortinarius neofurvolaesus, som er karakterisert ved dyp og mørkt rødbrun hattfarge, og som hovedsakelig er en furuskogsart.
    
    Beskrivelsen av anisslørsopp på denne siden er hovedsakelig hentet fra Kytövuori et al. (2005), der arten ble beskrevet for første gang.`,
  },
  {
    id: "66",
    name: "Anne-maritslørsopp",
    latinName: "Cortinarius annae-maritae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NE",
    description: `Arten anne-maritslørsopp karakteriseres ved sine spinkle fruktlegemer, sin rødbrune hattfarge og fiolettskjæret på øvre del av stilken, som står i kontrast til de rødbrune skivene uten fiolettskjær. Den er oppkalt etter hun som gjorde det første funnet av arten; nemlig datteren til soppekspert Egil Bendiksen.`,
    characteristics: `Hatten på denne arten er 2,5–3 cm, butt kjeglet til klokkeformet, og senere utbredt–puklet. Som ung har den fibrøse, bleke velumrester i en bred kantsone. Den er hygrofan, rødbrun (fiolettbrun som helt ung ifølge notater fra dansk funn) og konsentrisk avbleknende ved uttørring. Denne blekingen går først via livlig oransjebrune farger i sentrum, mens til slutt er hele hatten blekt okerfarget.

    Skivene er relativt tettstilte, og livlig okerbrune som unge, senere blir de mørkere og rødbrune. Stilken er 6–9 cm lang og 0,4–0,6 cm bred, jevntykk til noe avsmalnende mot basis, som ung med tydelige hvite velumrester. Den er sølvskinnende, fibret og blek, og øvre del har tydelig fiolettskjær som ung. Kjøttet har ingen spesiell lukt.
    
    Sporene er (6,5–)7–7,5(–8) x 5–5,5(–6) µm, bredt ellipsoide til rundaktige, og relativt svakt og tett vortet.`,
    habitatAndPrevalence: `Det eneste norske funnet per 2021, fra Alta i Finnmark, langs Altaelva i Storelvdalen, er fra sandfuruskog med bjørk. De eneste andre kjente funn av denne arten er fra Sjælland i Danmark (nær Ringsted) og fra Quebec i Kanada. I Danmark er arten funnet i bøkeskog, noe som kan tyde på at bjørk er den mest sannsynlige mykorrhizapartneren på den norske lokaliteten, ettersom lauvtrærne er nærmere beslektet med hverandre enn de er med furu. Det danske funnet stammer fra et mykorrhizaprosjekt, der bøk som mykorrhizapartner ble konkret påvist.`,
    similarSpecies: `Små og spinkle Telamonia-arter med brun hatt og fiolettskjær på stilken (ofte forbundet med navnet Cortinarius decipiens) har alltid vært vanskelige å identifisere morfologisk. Anne-maritslørsopp Cortinarius annae-maritae kan derfor svært vel være oversett, selv om den har relativt tydelige skillekarakterer mot andre fiolettstilkete arter som den kunne forveksles med, som mørkpuklet slørsopp Cortinarius decipiens og storsporeslørsopp Cortinarius casimiri (med henholdsvis større og mye større sporer), samt liten vinslørsopp Cortinarius praestigiosus med velum som blir rødfarget.

    Arten er også vel definert genetisk. Det store økologiske og geografiske spennet mellom de to funnene indikerer at arten bør kunne ha en vid utbredelse; kanskje noe liknende som andre bøk- og bjørkeassosierte arter vi kjenner, som stråleslørsopp Cortinarius balaustinus og nektarslørsopp C. talus.`,
  },
  {
    id: "67",
    name: "Villsvinslørsopp",
    latinName: "Cortinarius aprinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Villsvinslørsopp er en “devil in disguise”; kritthvit utenpå som helt ung, men mørkebrun og snart svartnende inni. Snart anløper hatten også (flekkvis) korkbrunt-sjokoladebrunt, og fargene må sies å være svært variable. Finner man en kraftig, gråbrun-mørkebrun, fibret-trådet slørsopp i gjerne knastørr kalklindeskog, så er sjansene store for at det er denne.`,
    characteristics: `Fruktlegemene er middels til store og ofte kraftige og tykkjøttede. Hatten er 4–10 cm bred, og som ung helt hvitfibret av velumrester; mørkner flekkvis til sjokoladebrun-mørkebrun-korkbrun med alder. Den er ofte uregelmessig, radiært hygrofan-året, sjelden mer regulært innvokst trådet.

    Skivene er som unge okerbrune-rødbrune, seinere mørkebrune. Stilken er klubbeformet til kraftig oppsvulmet knollformet. Som helt ung er den hvit, snart hvitbrun, anløper flekkvis mørkebrun-svartbrun fra basis; som ung tydelig beltet av tykke, hvite velumrester.
    
    Kjøttet er allerde som ung tydelig brunt, i flekker/striper (marmorert/hygrofan-stripet), fra okerbrunt til korkbrunt (til nesten karamell-brunt som i brunkjøtt-bukkesopp), ofte mørkbrunt helt i knollbasis allerede som ung, seinere mørkebrunt anløpet fra basis. Lukten er svak. Den kan minne om rå jordkjeller, redikker eller rågummi.
    
    Sporer: 8,5-10(-10,5) x (5,5-)6-6,5 um, bredt mandelformete-ellipsoide, sterkt og relativt grovt vortet.`,
    habitatAndPrevalence: `Villsvinslørsopp finnes i kalklindeskog under lind og hassel, unntaksvis også i rein kalkhasselskog. Den er ofte i ustabile, bratte rasmarker i mineralgrus, men også i dypere lauvstrø. Ved Bandak i Telemark er den også funnet i overgangstyper til annen, rik lindeskog (på kalkrik gabbro). I SØ Sverige er den mest i kalkeik-hasselskog (løvenger; særlig Öland-Gotland), ellers i Europa finnes den i kalkeik-agnbøkeskog og kalkbøkeskog.

    Dette er en av de vanligere og mest typiske kalklindeskogsoppene, og den er utbredt i hele kalklinde­skogsområdet, fra Grenland i sør via indre Oslofjord og til Tyrifjorden-Mjøsa. Flere utpostforekomster finnes også utenfor dette, som nord til Gudbrandsdalen (i hasselkratt; verdensnordgrense), samt med vestlig utpost i indre Telemark (Bandak, rik rasmarkslindeskog). Etter en intensiv registrerings­fase i forbindelse med artsprosjekt (2011–2012), og handlingsprogram, inkludert overvåkingsprogram for kalklindeskog og kalk­linde­skogsopper 2013–2015, har arten nå per 2021 ca. doblet sine kjente forekomster, til et 50-talls lokaliteter. Arten er vidt utbredt ellers i Europa.`,
    similarSpecies: `Arten skilles fra andre arter i villsvinslørsoppgruppen først og fremst på hattoverflaten som i begynnelsen er sterkt trådet-fibrøs på grunn av tykke velum(hylster)rester. Ellers skilles den fra glatt villsvinslørsopp Cortinarius hillieri på mangelen på blåtoner på (helt) unge fruktlegemer. Som eldre kan dog disse være svært vanskelige å skille.

    Marmorert villsvinslørsopp Cortinarius cf. strenuisporus) har en noe mindre mørknende, fint innvokst trådet-marmorert hattoverflate, og framfor alt, større sporer (10,5–12 um lange).
    
    I 2015 ble det funnet en ny art i denne gruppa i Norge; finfibret villsvinslørsopp Cortinarius sordescens, men denne ser ut til å ha en mørkere, og fint innvokst trådet hatt fra begynnelsen av.`,
  },
  {
    id: "68",
    name: "Gyllenkantslørsopp",
    latinName: "Cortinarius flammeouraceus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "LC",
    description: `Gyllenkantslørsopp er livlig farget og kan minne om en kanelslørsopp (Dermocybe sp.), og også om svartnende slørsopp Cortinarius uraceus, som den ofte vokser sammen med i rik granskog. Den har et oransje pigment, som kan oksideres til purpurrøde toner, og velumet er oransjegult – en uvanlig karakter i underslekt Telamonia.`,
    characteristics: `Hatten til gyllenkantslørsopp er 1–6 cm, kjegle- til klokkeformet, senere hvelvet til utbredt lavt puklet. Den har sparsomt med velum, som sees som oransjegule trådrester i hattkanten. Hatten er ellers glatt, med en kort kantsone som er gjennomskinnelig stripet og hygrofan, livlig oransjebrun til rødbrun og kan bli ganske mørkt rødbrun særlig i indre deler. Som tørr er den blekere brungul.

    Skivene er middels tette, mørkt rødbrune til oransjebrune, med gulaktig, fimbriert egg. Stilken er 2–10 cm lang og 4–8 mm bred, jevntykk eller med svakt utvidet basisparti. Den er grågult fibret, ofte med et blåskjær øverst, og svartner fra basis med alderen. Mycelet er oransjefarget til rødt, velumet er gyllent, oransjegult til brunrødt, og sparsomt, som svake bånd eller flekker. Kjøttet er blekbrunt til rustbrunt, har ofte blåskjær i stilktopp og svartner fra basis. Lukten er svak, eller mer tydelig av sedertre.
    
    Sporene er 7,5–9 x 5–5,5 µm, mandelformete, og relativt sterkt vortete.`,
    habitatAndPrevalence: `Denne arten vokser under gran i lågurtgranskog, og foretrekker muligens kalkskog. Det er også gjort enkeltfunn under gran i kalklindeskog og i granplantefelt. I Sverige er gyllenkantslørsopp også kjent fra beitemark med spredte trær.

    Det er kun gjort noen få og spredte funn av gyllenkantslørsopp i Norge, og alle er fra Østlandet. I Norden er den ellers kjent fra Sverige og Finland. Utenfor Norden er den foreløpig (2022) identifisert bare fra USA og Canada.`,
    similarSpecies: `Gyllenkantslørsopp er karakteristisk med sine spesielle farger. Den kan minne om svartnende slørsopp Cortinarius uraceus, som har liknende økologi, og disse to artene er observert voksende sammen. Sistnevnte art mangler imidlertid det oransje pigmentet, og den har ofte et olivenaktig skjær, spesielt i stilktoppen, noe gyllenkantslørsopp ikke har. Velumet hos svartnende slørsopp er dessuten grålig, ofte med et grønnskjær, og lukten er ubetydelig.`,
  },
  {
    id: "69",
    name: "Eremittslørsopp",
    latinName: "Cortinarius badiolaevis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Eremittslørsopp er en svært anonym art med mørkebrun hatt. Dens fremste særtrekk er økologien. Sammen med blant annet sotbelteslørsopp Cortinarius fuscoperonatus er dette en av de få Telamonia-artene som bare vokser i de mest kalkrike barskogene.`,
    characteristics: `Fruktlegemene er relativt små. Hatten er 2–5 cm, halvkuleformet til bredt hvelvet, til avflatet og bredt puklet med bleke tråder av velumrester i kanten. Hattoverflaten er ellers voksaktig glatt som fuktig, mørk rødbrun og hygrofan, og blekner i voksende sone rundt sentrum.

    Skivene er middels tette og okerbrune, stilken er 3,5–7,5 cm lang og 0,6–0,9 cm bred, blek og langsfibret og noe oppsvulmet i basispartiet. Velumet er svært tynt og flyktig. Lukten er ubetydelig til svakt reddikaktig.
    
    Sporene er 7–8,5 x 4,5–5 µm, mandelformete til ellipsoide, og svakt til middels vortete.`,
    habitatAndPrevalence: `Eremittslørsopp Cortinarius badiolaevis ble beskrevet så sent som 2011, og oppdaget ved at den den gang utgjorde en ukjent DNA-sekvens i en undersøkelse av slørsopper. Den er per 2021 kjent fra noen få lokaliteter i Spania, Sverige, Norge og Finland. I Norge er det bare gjort ett funn; ved Snarøya i Bærum (Akershus). Arten vokser i kalkbarskog og kan trolig ha mykorrhiza både med furu og gran. Det norske funnet er fra kalkfuruskog.`,
    similarSpecies: `Eremittslørsopp vil trolig være svært vanskelig å identifisere uten å ta i bruk DNA-sekvensering. Den kan forveksles med arter innenfor underslekt Telamonia seksjon Bovini, seksjon Brunnei, og flere andre grupper nærmere diskutert hos Niskanen et al. (2011), der arten er beskrevet, med eneste publiserte og kjente foto. Eremittslørsopp har imidlertid mindre sporer enn mange av de aktuelle forvekslingsartene.

    Funn av en slik anonym Telamonia-art i kalkbarskog kan vekke mistanke om denne arten på rent økologisk grunnlag. Det er usikkert om arten kun er begrenset til kalkskog ettersom det er gjort såpass få funn av den. Den økologiske angivelsen «blåbærgranskog» fra et av de svenske funnene indikerer i alle fall at det har vært en del blåbær på lokaliteten, som antyder noe fattigere grunn, og det er derfor neppe kun ren kalkskog denne arten trives i.`,
  },
  {
    id: "70",
    name: "Fiolslørsopp",
    latinName: "Cortinarius boreasensis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "LC",
    description: `Utseendemessig er dette nok en ytterst anonym, brun art innen underslekt Telamonia, men den har en umiskjennelig sterk og karakteristisk, søtlig lukt. Fiolslørsopp er mellomstor i størrelsen, med hattbredde opp til ca. 8 cm, men er likevel en tynnstilket og relativt spinkel art.`,
    characteristics: `Hatten til fiolslørsopp er butt kjeglet til klokkeformet, senere utbredt, bredt puklet med bleke velumrester i hattkanten. Den er ellers glatt og hygrofan; gulbrun til rødbrun og kantstripet i fuktig tilstand, mens i tørrvær er den blekt okerfarget. Skivene er lyst gråbrune og stilken er blek, med alderen gråbrun, og dekket av flyktige hvite velumrester; dels som tiltrykte belter og med relativt stiv konsistens. Den søtlige lukten hos denne arten minner om hageplanten marsfiol Viola odorata, og det er fra denne fiolslørsopp har fått sitt norske navn.`,
    habitatAndPrevalence: `Fiolslørsopp er en nordlig barskogsart, som vokser under gran både i lågurtgranskog og i blåbær- og småbregnegranskog. Hovedutbredelsen er fra de indre og høyereliggende granskogene på Østlandet og nordover. De fleste norske funn er gjort i Trøndelag, der arten ikke er sjelden å treffe på. Det er observert spredte utpost-lokaliteter mot lavlandet og kysten sør til Oslo. Arten finnes også i Sverige og Finland, samt i høyereliggende skoger i Mellom-Europa. Den er opprinnelig beskrevet fra Nord-Amerika.`,
    similarSpecies: `Det er en lang rekke mulige forvekslingsarter for fiolslørsopp. Lukten er imidlertid entydig. Artens habitus; det vil si kombinasjonen av ytre karakterer samt økologi, gjør at man, etter å ha støtt på den noen ganger, raskt får mistanke om fiolslørsopp, tar soppen opp og lar lukten avsløre den.`,
  },
  {
    id: "71",
    name: "Kuslørsopp",
    latinName: "Cortinarius bovinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Kuslørsopp representerer en gruppe kraftige Telamonia-arter. Disse har ofte oppsvulmet, klubbeformet stilkbasis og – i motsetning til de fleste andre Telamonia-arter – tilknytning til kalkrik grunn.`,
    characteristics: `Hatten på kuslørsoppene er først halvkuleformet, etter hvert hvelvet og avflatet, noen ganger med et lavt og bredt pukkelparti og med hvite velumrester i kanten som ung. Fargen er mørkt rødbrun og hygrofan, og i Funga Nordica karakteriseres uttørringen som tilsvarende den hos stubbeskjellsopp Kuehneromyces mutabilis; fruktlegemene sees ofte i en tofarget fase, der hatten snart tørker ut i midten til en lysere rødbrun til oransjebrun farge. Skivene kan være noe fjernstilte, som unge er de blekt gråbrune. Den klubbeformete stilken kan bli opptil 4 cm bred ved basis, og er først grålig, men med alder og håndtering blir den mørkere gråbrun. Lukten er svak eller noe reddikaktig. Alle artene i komplekset har relativt brede sporer, det vil si over 5,5 µm.

    Cortinarius bovinus ble beskrevet av Fries for snart 200 år siden, men etter at nye teknikker med DNA-sekvensering er blitt tatt i bruk, er den forenklet sagt blitt delt opp i syv arter. Selv om enkeltartene i samlegruppen kuslørsopp angis å ha distinkte morfologiske karakterer som skiller dem og som har gjort det mulig å lage en bestemmelsesnøkkel, er dette et svært vanskelig kompleks å artsbestemme. For eksempel er en hovedskillekarakter mellom artene fargen på tørkete fruktlegemer etter at friske fruktlegemer er tørket i tørkeskap, noe som ikke alltid er så lett å sjekke. Ellers skilles artene blant annet på små sporeforskjeller og på fargenyanser. Et problem er også at alle artene i gruppen er ganske sjeldne, og at man sjelden får anledning til å sammenlikne de ulike artene mot hverandre. Resultater av DNA-sekvensering er derfor ofte en nødvendighet for helt sikker bestemmelse.
    
    Mens den arten som har fått beholde navnet kuslørsopp Cortinarius bovinus har rødbrun hattfarge, går de andre artene mer i gråbrunt. Førstnevnte passer best med Fries’ originalbeskrivelse (samt også med funn fra Fries’ samleområder).`,
    habitatAndPrevalence: `Seks av de sju artene i kuslørsopp-komplekset er beskrevet så seint som 2013, og det er foreløpig derfor ikke mulig å angi nøyaktig utbredelse for de ulike artene, men iallfall fem av syv arter er per 2021 registrert i Norge ifølge DNA-analyser som er blitt gjort. Alle er barskogsarter, dels rene granarter, og omtrent halvparten er angitt å vokse med både gran og furu. Generelt vokser de på kalkrik grunn, og er foreløpig kollektivt gode indikatorarter for kalkbarskog. Muligens har noen av dem nordlig utbredelsestyngde, men en av dem, Cortinarius anisochrous, synes å ha sørlig tyngdepunkt.`,
    similarSpecies: `Artene i kuslørsoppgruppen er meget like hverandre, men har samlet sett et relativt karakteristisk utseende. Det finnes likevel flere muligheter for å forveksle noen av disse artene med andre slørsopparter. Ulveslørsopp Cortinarius malachius kan likne spesielt de gråbrune artene, med sin størrelse, form og ofte tofargete hatt, men er likevel klart lysere. Søskenslørsopp Cortinarius disjungendus og liknende arter i seksjonene Brunnei og Uracei har nærmest svarte eksikater (tørkete fruktlegemer). Mørk moslørsopp Cortinarius suberi har sterkt fibrøs hatt og mindre sporer enn kuslørsoppene.`,
  },
  {
    id: "72",
    name: "Tofargeslørsopp",
    latinName: "Cortinarius cagei",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Tofargeslørsopp er en karakteristisk art i rik lauvskog, som har klare likheter med lillastilket slørsopp Cortinarius evernius. Særlig typisk er at tofargeslørsopp er sterkt hygrofan. Dette gjør at fruktlegemene blir nesten hvite i tørt vær.`,
    characteristics: `Hatten på tofargeslørsopp er 1,5–6 cm, kjegle- til klokkeformet, etter hvert hvelvet til puklet. Kanten er lenge innbøyd og ofte oppsprukket. Velumet er flyktig, og hattoverflaten blir fort helt glatt med noen hvite trådrester ytterst i kanten. Fargen på fruktlegemene er først rødbrun, men hatten er sterkt hygrofan og blir raskt svært blek.

    Skivene er middels tette, og eggen er noen ganger hvitflekket av sterilceller, ellers er de lyst sjokoladebrune til fiolettbrune. Stilken er 4–10 cm høy og 0,5–0,9 cm bred, utpreget tilspisset i nedre del, ellers jevntykk. Stilkfargen er fiolett hos unge individer, deretter blek og fiolett nær basis. Velumdekket er sparsomt og kan være konsentrert i svake ringsoner. Kjøttet i stilken er hvitt eller i nedre del mer eller mindre fiolett, i hatten er det rødbrunt mot ytre deler. Stilken blir noe uthulet. Lukten av tofargeslørsopp er distinkt; og kjeller-, jord- eller reddikaktig.
    
    Sporene er 8,5–9,5 x 5–6 µm, relativt bredt ellipsoide, og relativt sterkt vortete.`,
    habitatAndPrevalence: `Tofargeslørsopp er funnet i edellauvskog; både lågurteikeskog og trolig også fattigere eikeskoger samt i rasmarks-linde- og hasselskog. Den vokser i knipper på naken jord eller i lauvstrø, og ofte rikelig der den først finnes. Ellers i Norden er den også funnet under bøk.

    Arten er funnet noen få steder her til lands, alle steder er i kystnære strøk; først og fremst i Risør- og Grimstadområdet, samt langs Hardangerfjorden. Den er sjelden både i Norge, Sverige og Danmark. I Sør- og Mellom-Europa er den imidlertid ikke uvanlig; der den vokser både i mediterran, nemoral og montan lauvskog.`,
    similarSpecies: `Tofargeslørsopp kan først og fremst forveksles med lillastilket slørsopp Cortinarius evernius, som er en av våre vanligste slørsopparter, særlig når man befinner seg i sure, litt fuktige, moserike granskoger. Lillastilket slørsopp mangler imidlertid lukt, og er gjennomsnittlig en noe kraftigere art, den har mer fjernstilte skiver og sporene er større og sterkere vortet enn hos tofargeslørsopp.

    De noe liknende artene kjellerslørsopp Cortinarius cinnamomeoviolaceus (=C.imbutus) og Cortinarius mattiae er barskogsarter, med fiolett stilktopp og smalere sporer enn tofargeslørsopp.`,
  },
  {
    id: "73",
    name: "Liten billeslørsopp",
    latinName: "Cortinarius carabus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Liten billeslørsopp er én av tre små, mørkebrune slørsopparter i seksjon Brunnei som vokser i sandfuruskog; det vil si at denne arten tilhører samme gruppe som mørkebrun slørsopp Cortinarius brunneus.`,
    characteristics: `Hatten til liten billeslørsopp er 0,5–2,5 cm bred, hvelvet eller kjegleformet til utbredt puklet, og den kan være fint innvokst trådet. Den er hygrofan, og som fuktig er den mørkebrun til nesten svartbrun. Skivene er også mørkebrune, og middels tette til noe fjernstilte.

    Stilken er 2–5 x 0,2–0,4 cm, jevntykk, med svært flyktig, blekt velum. Den er først gråblekt fibret, senere blir den brun til mørkebrun. Den har ingen spesiell lukt. Sporene er smalt dråpeformete, 7,5–9 x 4,5–5 µm, middels vortet, og mørke i fargen.
    
    Det er i senere tid (Liimatainen et al. 2017) også beskrevet en annen, nærstående art til liten billeslørsopp Cortinarius carabus; nemlig C. subcarabus, observert fra tørr furu (og gran-)skog, inkludert sandfuruskog, og gjerne på forstyrrete steder. Denne er foreløpig kjent fra noen få steder i Finland, samt ett funn fra Sverige (Jemtland). Eventuelle morfologiske forskjeller fra C. carabus er ikke kartlagt. Det antydes at C. subcarabus kan være videre utbredt og hittil oversett i Fennoskandia. Den bør dermed også kunne finnes i Norge.`,
    habitatAndPrevalence: `Liten billeslørsopp er knyttet til sandfuruskog, men den er i våre naboland også rapportert fra mindre tørkepregete furuskoger, ofte i lave mosematter eller langs stier. Arten ble beskrevet i 2009, den er liten og anonym, med nesten alle nordiske funn gjort av de finske forskerne som beskrev den.

    Reell utbredelse her til lands er nok mye større enn de få funnstedene vi kjenner per 2021 på Sørøstlandet. Arten bør spesielt være videre utbredt i sandfuruskogsområdene, og kanskje også utover dette. Stor tetthet av funn i Tornedalsområdet indikerer for eksempel at den burde være utbredt i sandfuruskogene i Finnmark. Denne arten er angitt som vanlig i Finland. Videre er den funnet i Estland, og DNA-analyser har påvist at den også finnes i Nord-Amerika.`,
    similarSpecies: `De to artene som er mest nærliggende å forveksle med liten billeslørsopp er billeslørsopp Cortinarius coleoptera og Cortinarius cicindela. Billeslørsopp er mer rødbrun og har mindre og rundaktige sporer enn liten billeslørsopp. Cortinarius cicindela har noe bredere, og sterkt vortete sporer, og dens typiske økologi er i torvmoser i furumyrskog eller gransumpskog, eller i lokale fuktige forsenkninger i ellers tørrere barskog. Tyttebærslørsopp Cortinarius glandicolor er både større og har større og annerledes sporer enn C. carabus. Opplysningene på denne siden er hentet fra blant annet Niskanen et al. (2009).`,
  },
  {
    id: "74",
    name: "Middelhavsslørsopp",
    latinName: "Cortinarius chevassutii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "CR",
    description: `Middelhavslørsopp er en Telamonia-slørsopp (ikke-slimet, silkefibret hatt), men ser ut som en Phlegmacium-slørsopp: Arten har som eneste Telamonia-slørsopp en avsatt, kantet knoll nederst på stilken. Arten er karakteristisk og godt ettersøkt, og er åpenbart en av våre aller mest sjeldne slørsopper, per 2021 kun funnet på to lokaliteter i sørkantene av kalkplatåene i Porsgrunn-Bamble.`,
    characteristics: `Middelhavsslørsopp kan med sin i begynnelsen lyse, fint innvokst trådete hatt minne om sølvslørsopp Cortinarius urbicus, villsvinslørsopp Cortinarius aprinus og glatt villsvinslørsop Cortinarius hillieri, men skiller seg fra disse ved sin markerte, avsatt, kantet knollete stilkbasis. Sporene er også mindre enn hos villsvinslørsopp-artene, og arten mørkner mer i kjøttet enn sølvslørsopp.`,
    habitatAndPrevalence: `De to, kjente norske forekomstene per 2021 er begge ekstremt varme lokaliteter, under sørvendte kalkbergvegger, henholdsvis Blekebakken naturreservat (ved Frierflaugene) i Porsgrunn, samt Stokkevannet Ø i Bamble. Disse er de eneste kjente i Norden, og er trolig å betrakte som ekstreme, reliktpregete utpostforekomster, restforekomster fra en større utbredelse i varmetida. Arten har i dag sin hovedutbredelse i steineikeskoger ved Middelhavet samt i enkelte varme eikeskoger i Mellom-Europa. På grunn av sitt karakteristiske utseende, og grundig ettersøking av arten i de varmeste og mest utilgjengelige, bratte kalklindeskogene, må denne regnes som en de reelt mest sjeldne slørsoppene i Norge og Norden, og en av relativt få eksempler der vi og ikke for eksempel Sørøst-Sverige har ekstreme utposter av sørlige middelhavsarter.`,
    similarSpecies: `Middelhavsslørsopp har med sitt karakteristiske utseende, knapt noen forvekslingsarter i Norden. Men hvis den kantete knollen nederst på stilken av en eller annen grunn skulle mangle, kan denne blandes med både sølvslørsopp Cortinarius urbicus, villsvinslørsopp Cortinarius aprinus og glatt villsvinslørsopp Cortinarius hillieri.`,
  },
  {
    id: "75",
    name: "Sinoberslørsopp",
    latinName: "Cortinarius cinnabarinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Sinoberslørsopp er en relativt liten, men kjøttfull art, som er svært karakteristisk ved at hele fruktlegemet er livlig sinoberrødt til brunrødt.`,
    characteristics: `Også det sparsomme ytre velumet på sinoberslørsopp er rødt, og mycelet er sterkt rødt. Kjøttet er brunrødt. Hatten er hygrofan, 3–6 cm bred, og i fuktig tilstand har den relativt dype farger. I tørrvær endrer den farge ved å blekne fra sentrum og bli lysere oransje til gulrød. Stilken er 3,5–7 cm lang og 0,4–0,9 cm bred. Arten har en reddikaktig lukt.

    Sporene er 7,5–8,5 x 4,8–5,3 µm, mandelformete og sterkt vortet.`,
    habitatAndPrevalence: `Sinoberslørsopp danner mykorrhiza med hassel, lind, eik og bøk, og vokser i rike sørvendte berg med hassel, i rike rasmarkslind-og hasselskoger, samt i rik eik-lind-hasselskog på skjellsand og på den rikere bergarten amfibolitt (i lågurteikeskog). Arten har kjerneområder i Møre og Romsdal og det ytre Oslofjords-området, men er også funnet i en stor del av kystområdet nord til Tingvoll her til lands.

    I Sverige finnes den spredt i de sørlige delene av landet og med tyngdepunkt helt i sør, i Skåne og Blekinge; der den særlig vokser i rikere bøkeskoger. Den vokser også under agnbøk. Arten regnes som en indikatorart for lauvskog som har langvarig kontinuitet og høye naturverdier. Den er ikke funnet i Finland. Sinoberslørsopp er spredt over store deler av Europa, men er ikke særlig vanlig noen av stedene.`,
    similarSpecies: `I form og størrelse, og med sine sterkt røde skiver, kan sinoberslørsopp minne en del om kanelslørsoppene (gikk tidligere under navnet Dermocybe sp.), som den tidligere også ble regnet til, men den skiller seg fra disse med sin tydelig hygrofane hatt. Kanelslørsoppen som likner mest på sinoberslørsopp er blodrød kanelslørsopp, som altså er blodrød og vokser i barskog.`,
  },
  {
    id: "76",
    name: "Marmorslørsopp",
    latinName: "Cortinarius conterminus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Marmorslørsopp er en brun og relativt anonym art, som i form og farger minner noe om kuslørsopp (Cortinarius bovinus)-gruppen. En typisk karakter for arten er imidlertid den purpurbrune fargetonen hos unge fruktlegemer.`,
    characteristics: `Hatten er 3–6 cm bred, hvelvet til svakt kjegleformet. Den har et fint silkeaktig dekke av hvitt velum som ung, men blir snart glatt. Velumet sitter en stund igjen som et blekt dekke nærmest kanten. Videre er hatten hygrofan og mer eller mindre tofarget når den ikke er helt fuktig. Fargen er mørkt purpurbrun, sjokoladebrun eller mer rødbrun, og som tørr mer okergråbrun.

    Skivene er tettstilte med jevn skiveegg, som unge er de relativt blekt gråbrune, med et fiolett- eller purpurbrunt skjær. Stilken er 3–6 x 0,8–1,5 cm med sterkt oppsvulmet basis, opp til 2,2 cm bred, med tråder av sølvskinnende hvite velumrester, som også kan danne svake, tiltrykte belter. Grunnfargen er først gråhvit med blåaktig skjær øverst, men særlig nedre del mørkner snart til mørk gråbrun eller nesten svart farge mot basis.
    
    Kjøttet er (purpur)brunt marmorert med fiolettskjær i stilktoppen hos unge individer, men mørkner etter hvert, særlig i stilkbasis. Soppen har en noe rå, jord- eller reddikliknende lukt (som er typisk også for mange Bovini-arter).
    
    Sporene er 7,5–9 x 4,5–5,5 µm, ellipsoide, og ganske sterkt og tett vortet.`,
    habitatAndPrevalence: `Denne arten er funnet i granskog, henholdsvis kalkskog og mer intermediært rik skog. Noen vanlig art er det neppe (jamfør morfologisk og økologisk likhet med de relativt lite vanlige Bovini-artene), men den vil nok med tiden bli funnet flere steder her til lands, til tross for at det er en brun og relativt anonym art.`,
    similarSpecies: `Marmorslørsopp likner altså på arter av kuslørsopp Cortinarius bovinus-gruppen, men skiller seg fra sistnevnte ved å ha purpurbrune fargetoner som ung og på de små sporene. Den har også affinitet til de kanskje enda mer anonyme Cortinarius sordidemaculatus, som mangler purpurtoner og har litt større sporer, anisslørsopp Cortinarius anisatus, som er mer gråbrun og lukter anis og Cortinarius neofurvolaesus, som er mer rødbrun. Marmorslørsopp er også diskutert av Brandrud et al. (2015).`,
  },
  {
    id: "77",
    name: "Ravneslørsopp",
    latinName: "Cortinarius coracis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Ravneslørsopp er en mørkebrun rikbunnsart, der velumet har grønnskjær, men er sparsomt utviklet, og selve soppen har et metallglinsende skjær.`,
    characteristics: `Ravneslørsopp er mørkebrun til sjokoladebrun, og kan ved første øyekast likne veldig på artene mørkebrun slørsopp Cortinarius brunneus eller tyttebærslørsopp Cortinarius glandicolor etter at disse har mistet velumet. Ved nærmere øyesyn viser det seg imidlertid at ravneslørsopp Cortinarius coracis har to helt spesielle karakterer, som den deler med svartnende slørsopp Cortinarius uraceus: fruktlegemene har et metallglinsende skjær, og det svært sparsomme velumet er gråaktig med grønnskjær.

    Hatten er 3,5–8 cm bred, hvelvet og etter hvert utbredt-puklet. Kanten er stripete ytterst og den er sterkt hygrofan. Skivene er middels tette til noe fjernstilte, og av samme farge som hatten. Stilken er 6–13 cm lang og 0,6–1,3 cm bred, jevntykk, eventuelt noe oppsvulmet ved basis, og langsfibret, grålig blek med et grønnlig skjær, særlig i øvre del. Kjøttet er mørkebrunt og lukten er ubetydelig, eller litt reddikaktig.
    
    Sporene er 10,5–12,5 x 6,2–7,5 µm, mørke, eggformete til mandelformete og sterkt vortete, særlig i spissen.`,
    habitatAndPrevalence: `Ravneslørsopp er næringskrevende og en typisk kalkart, som først og fremst vokser i kalkgranskog og ulike typer kalkfuruskog. Sjeldnere kan den også finnes i mer ordinær lågurtgranskog. Den har en relativt vid utbredelse både i det geologiske rike Oslofeltet og i kalkområdene i Nord-Trøndelag (Steinkjer- og Snåsa-området), men har også en del funn i rikere barskoger i indre dalstrøk på Østlandet. Arten kan starte fruktifisering allerede i juni, og på den årstiden kan den knapt forveksles med andre arter.`,
    similarSpecies: `Bortsett fra den mer overflatiske likheten med arter i gruppen omkring mørkebrun slørsopp Cortinarius brunneus er den mest nærliggende forvekslingsarten den nærstående svartnende slørsopp Cortinarius uraceus; som morfologisk skiller seg fra Cortinarius coracis ved å være spinklere, gjennomskinnelig stripet helt inn til omtrent en tredel av hatten, ha middels tette skiver, mangle reddiklukt og viktigst; den har klart mindre sporer, som er mindre sterkt vortet. Informasjonen på denne siden er delvis hentet fra Liimatainen (2014a), hvor arten er formelt beskrevet.`,
  },
  {
    id: "78",
    name: "Karstslørsopp",
    latinName: "Cortinarius diosmus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "EN",
    description: `Karstslørsopp er én av flere nesten hvite, mellomstore arter i seksjon Urbici. Disse artene kjennetegnes ved at hatten har en form for hygrofane årer.`,
    characteristics: `Hatten på karstslørsopp er 2–8 cm bred, bredt hvelvet til klokkeformet og senere avflatet, og svakt puklet. Den har hygrofane striper og innvokste tråder og et silkeglinsende belegg som ung. Fargen er hvit til blekt brungrå, og blir etter hvert grålig gulbrun til rødbrun i de midtre delene av hatten.

    Skivene er middels tette og som unge blekgrå. Stilken er 4,5–9 cm lang og 0,6–1,5 cm bred, jevntykk eller klubbeformet, hvit og silkeglinsende langsfibret. Også stilken blir etter hvert skittenfarget gulbrun, men i ung tilstand er det mulig å se et sparsomt og flyktig, hvitt og silkeglinsende velum, som dekker den nedre delen. Lukten til karstslørsopp er svak, men noe fruktaktig i skivene og reddikaktig i kjøttet.
    
    Sporene er 8,5–9,5 x 5–5,5 µm, eggformete til ellipsoide, og svakt til middels vortet; sterkest vortet i spissen (enden lengst unna festepunktet).`,
    habitatAndPrevalence: `Karstslørsopp er en typisk kalkart med høye næringskrav, og vokser både i kalkfuruskog og i ren kalkgranskog.

    I Norge er den (per 2021) bare funnet noen få steder i de rikeste kalkområdene i Trøndelag; i området rundt Steinkjer og Snåsa. Det er en sjelden art både i Norge, Sverige og Finland. Den finnes også i Mellom-Europa, og er opprinnelig beskrevet fra Frankrike.`,
    similarSpecies: `Karstslørsopp står svært nær sølvslørsopp Cortinarius urbicus, en relativt sjelden, men lokalt mer hyppig lauvskogsart, som kan være assosiert med ulike lauvtreslag. De to artene er genetisk atskilt, men det er vanskelig å avgjøre om det finnes noen morfologiske skillekarakterer mellom dem.

    Ellers står silkeslørsopp Cortinarius turgidus også nær karstslørsoppen, men silkeslørsopp skiller seg ut på blant annet mangel på lukt og på noe større sporer, og den kan også ha blåskjær øverst på stilken. Det er ikke helt klart om denne arten er funnet i Norge. Lauvskogsartene snøballslørsopp Cortinarius niveoglobosus og snøslørsopp Cortinarius alboglobosus skiller seg fra karstslørsopp ved å ha glatt og ikke-hygrofan hatt.`,
  },
  {
    id: "79",
    name: "Dysterslørsopp",
    latinName: "Cortinarius ectypus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `På tross av sine mørkebrune farger, som mange andre Telamonia-arter også har, er dysterslørsopp en karakteristisk art på grunn av en grovt skjellet til trådet hatt og små, rundaktige sporer; som begge er avvikende karakterer innen Telamonia.`,
    characteristics: `Hatten er 3–7 cm, av variabel form, der velumet fortoner seg som beigebrune tråder i hattkanten på unge eksemplarer, men forsvinner fort. Hattfargen er lite foranderlig med fuktighetsforholdene, men har hygrofane årer, som fremtrer som blekere radiære streker ved uttørring. Hattoverflaten er typisk tett skjellet til radiært trådet, som fuktig er hatten dystert mørkebrun, i sentrum er den mer rødbrun.

    Skivene er middels tette til noe fjernstilte, og lyst gråbrune til purpurbrune. Stilken er 3–10 cm lang og 0,5–1,6 cm bred. Den er jevntykk eller noe avsmalnende helt i basis, og blekt gråbrun med svake, brunlige velumrester, noen ganger med fiolettskjær i øvre del og med hvit eller fiolett mycelfilt i basis. Kjøttet er gråbrunt og marmorert, hos unge fruktlegemer har det fiolettskjær i stilktoppen. Lukten kan være litt rå.
    
    Sporene er 5,5–7 x 4,5–5,5 µm, eggformet til rundaktige, og relativt fint vortete. I skiveeggen er det knipper av klubbeformete sterilceller.`,
    habitatAndPrevalence: `Dysterslørsopp er utpreget sjelden her til lands, men har likevel vid økologi; den vokser først og fremst under gran på næringsrik grunn i lågurtgranskog og kalkbarskog, men også i fattig, moserik blåbærgranskog.

    Arten er funnet noen spredte steder i Sør- og Midt-Norge og er ellers i Norden sjelden også i Sverige og Finland. Den er opprinnelig beskrevet fra høyereliggende barskog i Mellom-Europa.`,
    similarSpecies: `De dystre, mørkebrune fargene, som er årsak til artsnavnet, den skjellete hatten og de små, rundaktige sporene gjør dysterslørsopp til en karakteristisk art, selv om den kan minne om både mørkebrun slørsopp Cortinarius brunneus og flere andre arter, som alle har glattere hatt og større sporer.`,
  },
  {
    id: "80",
    name: "Daddelslørsopp",
    latinName: "Cortinarius fragrantior",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Daddelslørsopp er en mellomstor, men spinkel og karakteristisk art, som har trekk som minner noe om jodslørsopp Cortinarius obtusus eller spissfotslørsopp Cortinarius duracinus. Den er også plassert nærmest sistnevnte i livets tre; i seksjonen Acetosi. Typisk for daddelslørsopp er den lange stilken i forhold til hattbredden. Det norske navnet kommer av hattfargen, som altså er daddelfarget.`,
    characteristics: `Hatten på daddelslørsopp er 1,5–6 cm bred, og har typisk ofte et hvitt, rimaktig belegg på indre del. Som ung er den ofte svært mørkt rødbrun, særlig i indre deler, men rimovertrekket kan også gi den et mer gråbrunt preg. Fargen blir etter hvert daddelbrun over det meste, men i ytre del, mellom tydelige kantstriper av skiver som skinner igjennom, er den også livlig, relativt lyst gulbrun. Disse kantstripene kan strekke seg halvveis innover mot sentrum på utvokste fruktlegemer.

    Hatten er hygrofan og blekner som en voksende lys sirkel utover fra sentrum ved uttørring. Til slutt er hele overflaten blekt okerfarget. Skivene er fjernstilte og blekbrune, med jevnfarget eller litt lysere egg. Stilken er fast, opptil 12 cm lang og mer enn 1 cm bred, jevntykk, og med tydelig tilspisset basis. Den er hvit og glatt når flyktige, hvite velumrester etter hvert forsvinner. Lukten er jodaktig i stilkbasis, mens den er mer reddikaktig i skivene (Funga Nordica beskriver sedertre-lukt).`,
    habitatAndPrevalence: `Daddelslørsopp er svært sjelden, men framtrer med sine få funn som en sørlig kalkskogsart assosiert med furu, men kanskje også med andre treslag. I Norge er to av tre funn gjort i kalkfuruskog, og det tredje funnet (Vestlandet) er fra et habitat der også lind, hassel og kanskje eik er til stede. Funnene er per 2021 fra Malmøya i Oslo (forekomst på 61 fruktlegemer), Huglo i Stord (også svær forekomst) og Kvam i Hardanger (Hordaland).

    Et par funn fra Danmark finnes også, men arten synes så langt å mangle i Sverige og Finland. Ellers finnes den også i Mellom-Europa; den er beskrevet fra Frankrike, og også angitt fra iallfall Tyskland og Storbritannia (Nord-Irland).`,
    similarSpecies: `Forvekslingsmuligheter for daddelslørsopp er først og fremst store arter nær (eller former av) jodslørsopp Cortinarius obtusus, på grunn av liknende lukt og farger. En annen forvekslingsart er voksslørsopp Cortinarius acetosus, som også har rimet hattoverflate, fast stilk og vokser i klynger; den kan muligens være noe mer fargeglad som fuktig, men en sikker skillekarakter er uansett markert større og mye sterkere vortete sporer hos voksslørsopp enn hos daddelslørsopp. Voksslørsopp er for øvrig en lauvskogsart.`,
  },
  {
    id: "81",
    name: "Sotbelteslørsopp",
    latinName: "Cortinarius fuscoperonatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Sotbelteslørsopp er en stor og relativt kraftig art, og en av de få, større Telamonia-arter som er knyttet til rik barskog. Den er først og fremst karakterisert av at den har sotsvarte velumbelter, som er en svært uvanlig karakter hos slørsopper.`,
    characteristics: `Denne arten har halvkuleformet til bredt hvelvet hatt, etter hvert med et bredt pukkelparti. Hattkanten holder seg lenge innbøyd under modning av fruktlegemene. Det er en kjøttfull art, og hatten forandrer ikke farge som typisk hygrofane arter, men har hygrofane årer. Fargen er mørkt rødbrun, svartbrun mot sentrum, og mot kanten lysere gråbrun. Kanten er fibret eller finskjellet av svartbrune velumrester, ellers er hatten glatt.

    Skivene er middels tette og lyst gråbrune som unge. Stilken er oppsvulmet mot basis, og blek til gråblek med svartbrune velumbelter. Stilktoppen kan ha et fiolettskjær. Lukten til sotbelteslørsopp er ubetydelig eller svakt fruktaktig.
    
    Sporene er 10,5–12 x 6,5–7,5 µm, og bredt ellipsoide.`,
    habitatAndPrevalence: `Sotbelteslørsopp er en god indikator på kalkbarskog; den er en næringskrevende art, som mangler i den mer ordinære lågurtskogen. Den kan ha mykorrhiza både med gran og furu, og finnes både i kalkgranskog og de rikeste kalkfuruskogstypene. De strenge kravene til næringsrik grunn og tilknytning til skogtyper som har liten arealutbredelse begrenser følgelig også artens utbredelse. Den er funnet i østlige deler av landet, nord til Skibotndalen i Troms, og det er også gjort enkeltfunn i kalkfuruskog på Nordvestlandet. På de rikeste kalkforekomstene i kambrosilurområdet i det geologiske Oslofeltet kan den lokalt ha en del forekomster, men kan likevel ikke sies å være vanlig noe sted.`,
    similarSpecies: `Genetisk sett virker denne arten å være relativt isolert, og danner sin egen seksjon; Fuscoperonati. Den kan ellers minne om enkelte slørsopparter med rødlige velumbelter, men velumet hos sotbelteslørsopp er altså gråbrunt til svartbrunt, og helt uten rødskjær.`,
  },
  {
    id: "82",
    name: "Svartbrun edelslørsopp",
    latinName: "Cortinarius fuscoumbrinus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Svartbrun edelslørsopp Cortinarius fuscoumbrinus er en ganske liten, men kjøttfull art, karakterisert ved mørke hattfarger, mørknende stilk og små, sterkt vortete sporer.`,
    characteristics: `Hatten er 1,5–4,2 cm, butt kjegleformet eller bredt hvelvet med noe opphøyd midtparti, senere blir den avflatet til nedtrykt og bredt puklet. Som ung er den fint fibret av blekt til brunaktig velum i hattkanten, deretter glatt eller fint skjellet. Videre er hatten hygrofan, mørkebrun til mørkt rødbrun, og tørker ut konsentrisk fra sentrum. Fargen går fra livlig rødbrun til blekoker.

    Skivene er 2–6 mm brede, fjernstilte, og blekbrune som unge. Stilken er 3–8 cm lang og 0,4–0,9 (1,2) cm bred, jevntykk eller svakt utvidet mot basis, av og til igjen avsmalnende. Den er brungrå med rødbrunt skjær, mørkebrun mot basis og mørkner med alder. På unge individer kan man observere trådrester etter et sparsomt, hvitt velum. Kjøttet er blekt med brunskjær, og mørkest mot overflaten. Et par fruktlegemer av denne arten er observert med sterk fargeforandring til purpur i stilkbasis og i basalmycel ved gjennomskjæring. Arten har ingen spesiell lukt.
    
    Sporene er 7.5–9 × 5.5–6(–6.5) µm, bredt ellipsoide til eggformete, og sterkt vortete; særlig i spissen (lengst unna festepunkt).`,
    habitatAndPrevalence: `Arten har noen ytterst få funn fra kalklindeskog og kalkhasselskog, langs Oslofjorden (jfr. Brandrud et al. 2015). I Sverige er arten funnet i tilsvarende, tørr, kalkrik eike- og hasselskog; på Kinnekulle i Västergötland og fra Öland (Liimatainen 2014b). Arten synes å ha en sørlig til sørøstlig utbredelse i Skandinavia, og er ikke kjent utenfor dette området.`,
    similarSpecies: `Svartbrun edelslørsopp Cortinarius fuscoumbrinus minner kanskje mest om små arter i kuslørsopp-(Bovini-)gruppa, og har også fellestrekk med mørkende- og grå edelslørsopp (C. subbulliardioides og C. aff. phaeosmus). De førstnevnte opptrer imidlertid i barskog, og de sistnevnte har større sporer. Fylogenetisk sett synes C. fuscoumbrinus å være relativt isolert fra andre arter, men er kanskje nærmest noen grupper av små Telamonia-arter.`,
  },
  {
    id: "83",
    name: "Glatt villsvinslørsopp",
    latinName: "Cortinarius hillieri",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "EN",
    description: `Glatt villsvinslørsopp er som de andre villsvinslørsoppene en nokså kraftig, kjøttfull art med en mer eller mindre silkefibret, ikke- til lite hygrofan hatt. Det vil si, hatten skifter normalt ikke farge, den blir normalt ikke mørk og vasstrukken i fuktig vær. Dette skiller denne gruppen fra de fleste andre Telamonia-slørsoppene. Videre anløper kjøttet mørkebrunt, særlig i knoll(basis) på disse artene. Glatt villsvinslørsopp kan bare skilles sikkert fra andre villsvinslørsopper når den er ung og velutviklet, og da kjennetegnes den blant annet ved blåtoner på skiver og stilktopp.`,
    characteristics: `Fruktlegemene er middels til relativt store og kjøttfulle. Hatten er 4–8 cm bred, gjerne noe radiært innvokst trådet iblant med mørke, hygrofane («vasstrukne») felter eller radiære årer; i begynnelsen (lyst) fiolettbrun-purpurbrun, men snart mer anonymt mørkebrun-korkbrun.

    Skivene er som unge purpurbrune, snart mer jevnt brune(-rødbrune), tilslutt mørkebrune. Stilken er klubbeformet, gjerne litt tilspisset i basis, hvitbrun med et blåskjær som ung (særlig øverst), anløper flekkvis (mørke)brun fra basis; som ung gjerne svakt beltet av tynne, hvitaktige velumrester. Kjøttet er lyst gråbrunt, som (helt) ung purpurbrun øverst i stilken, anløper snart mørkere brunt i stilkbasis. Lukten er svak, ikke påfallende.
    
    Sporene er 8,5–10(–10,5) x 5,5–6,5 um, bredt mandelformete-ellipsoide og sterkt og relativt grovt vortet.`,
    habitatAndPrevalence: `I kalklindeskog under lind og hassel, unntaksvis også i rein kalkhasselskog, ofte i ustabile, bratte rasmarker i mineralgrus. I SØ Sverige mest i løvenger og lunder med eik og hassel på kalk (; særlig Öland-Gotland), ellers i Europa I kalkeik-agnbøkeskog, steineikeskog og antagelig også kalkbøkeskog.

    Det er kjent et drøyt titalls sikre (genetisk verifiserte) lokaliteter i Norge, sterkt konsentrert til indre Oslofjord, og med utposter nord til Hadeland (under hassel). Det virkelige antallet lokaliteter antas å ikke overstige 60. Utbredelsen ellers i Europa er noe usikker pga. forveksling  med andre arter i villsvinslørsoppgruppa. Arten er imidlertid funnet og verifisert fra flere steder i SØ Sverige, og med forekomster sør til Middelhavsområdet i S Frankrike.`,
    similarSpecies: `Artene i villsvinslørsoppgruppen er i Norge knyttet til kalklindeskog (og kalkhasselskog). Fire arter er så langt kjent, og denne er kanskje av de mer anonyme. Glatt villsvinslørsopp kan imidlertid normalt gjenkjennes som ung på blåtoner i hatt, skiver og øverst i stilk. Dessuten er hatten nokså glatt, ikke tykt hvittrådet av velum som den ekte villsvinslørsoppen, og ofte litt hygrofan-flekket til fint innvokst trådet-marmorert. Denne hattstrukturen kan minne om marmorert villsvinslørsopp (C. strenuisporus), men denne har større sporer og er gjerne noe lysere, mer okerbrun.`,
  },
  {
    id: "84",
    name: "Falsk stripeslørsopp",
    latinName: "Cortinarius intempestivus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Falsk stripeslørsopp tilhører stripeslørsopp-komplekset (Cortinarius puellaris-komplekset), som nå omfatter fire arter i Norge. To av disse artene er kun kjent fra et fåtalls forekomster, mens de to andre, falsk stripeslørsopp Cortinarius intempestivus (=C. cristatosporus) og stripeslørsopp Cortinarius puellaris, er vidt utbredte i kalklindeskogen. Ute i felt er de to sistnevnte knapt mulig å skille fra hverandre, men under mikroskopet ser man at stripeslørsopp har mindre sporer.  `,
    characteristics: `Stripeslørsopp-gruppen omfatter svært små arter, som kan minne om klokkehatter (Galerina sp.). Disse artene har vært mye oversett, og faller inn under den nokså uhøytidelige betegnelsen «SBM»; eller «Small Brown Mushrooms», som har vært brukt om grupper av små, brunsporete sopper som tradisjonelt har vært tilnærmet umulig å bestemme. Med nye DNA-metoder har vi imidlertid fått betydelig mer kontroll over artsavgrensningen av disse artene, og mange nye arter har nylig blitt beskrevet, eller er under beskrivelse.

    Artene i stripeslørsopp-gruppen har varmt brun til mørkebrun, kantstripet hatt, og stilk som gjerne anløper noe vassgrå eller mørk gråbrun farge fra basis. De har også sterkt ornamenterte (vortete), nærmest piggete, sporer.
    
    Følgende mål er blitt oppgitt for falsk stripeslørsopp: Hatt 0,5–2 cm bred, stilk 3–7 x 0,2–0,4 cm og sporer 9–10 x 5,5–6,5 µm.`,
    habitatAndPrevalence: `To arter i stripeslørsoppgruppen, kryptisk stripeslørsopp Cortinarius subpuellaris og mjøsslørsopp Cortinarius biriensis, som ble beskrevet i 2017, er svært sjeldne, mens stripeslørsopp og falsk stripeslørsopp er langt vanligere, med mer enn et tyvetalls kjente lokaliteter til sammen per 2021. Norske funn er fra kalklindeskog.`,
    similarSpecies: `For helt sikker identifikasjon av artene i stripeslørsoppgruppen kreves DNA-analyse. En annen sak er at man bør plukke med omtrent hvert eneste eksemplar man finner av disse, omtrent som man må gjøre med klokkehatter (Galerina sp.). Ikke helt sjelden har man påvist begge de to vanligere stripeslørsopp-artene på samme lokalitet. Artene har små sporeforskjeller, men også her er det overlapp i karakterer som for eksempel størrelse og ornamentering.

    Stripeslørsopp Cortinarius puellaris har gjennomgående mindre og litt bredere sporer enn falsk stripeslørsopp. Kryptisk stripeslørsopp Cortinarius subpuellaris har enda litt mindre og bredt ellipseformete sporer, mens mjøsslørsopp Cortinarius biriensis har sporestørrelse nærmere falsk stripeslørsopp, men sporene er litt svakere vortet. Fra henholdsvis Mellom-Europa og Mexico er ytterligere to arter i denne gruppa identifisert; foreløpig kun basert på DNA-analyse av mykorrhiza. Førstnevnte er nylig også påvist i Norge, slik at vi nå (2021) har 5 arter i komplekset. Arter som er såpass vanskelige å skille på morfologiske karakterer, men der det faktisk er funnet karakterer som til en viss grad skiller dem, kaller vi for semikryptiske arter (litteratur: Brandrud et al. 2015, Brandrud et al. 2017).`,
  },
  {
    id: "85",
    name: "Huldreslørsopp",
    latinName: "Cortinarius ionophyllus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Huldreslørsopp er en relativt kraftig Telamonia-art, karakterisert av en fibret eller finskjellet hatt, fiolette skiver og stilk. Velumet er velutviklet og med et skittenbrunt skjær. Denne kombinasjonen av litt spesielle karakterer gjør at huldreslørsopp er en art man kan gjenkjenne kun på utseendet. Det norske navnet har den fått etter voksestedet sitt; som som oftest er i moserik gammel naturskog av gran.`,
    characteristics: `Arten har en hvelvet eller butt kjegleformet hatt, som blir opptil ca. 8 cm bred. Hatten er fibret eller fint skjellet, gråbrun, og delvis med purpurskjær, etter hvert blir den mer gulbrun i midtre deler. Velumet sitter en stund igjen som overhengende lapper i hattkanten. Skivene er temmelig fjernstilte og som regel mørkfiolette som unge.

    Stilken (5–10 x 5–11 cm) er jevntykk til svakt utvidet mot basis, brunlig blek med tydelig fiolett skjær, og over tid blir den mørkere brun mot basis. Velumet er blekbrunt og forekommer i ganske rikelig mengde, og danner ufullstendige ringsoner og lapper, som ender i en mer markert ringsone øverst på stilken. Kjøttet til huldreslørsopp er fiolett hos unge individer, senere blir det mer brunlig, særlig i foten. Lukten er svak og behagelig, i kjøttet er den reddikaktig.
    
    Sporene er 10–11,5 x 5,5–6 µm, bredt ellipsoide, og middels sterkt vortete.`,
    habitatAndPrevalence: `Huldreslørsopp synes særlig å være knyttet til granskog, der den kan vokse både på helt fattig grunn, i blåbærgranskog, eller på rikere grunn, som i høgstaudeskog. Den vokser også i fjellbjørkeskog, men er ikke vanlig der. Arten er sjelden å finne, men er likevel vidt utbredt i mesteparten av Fennoskandia; kanskje hyppigst i de midtre og nordlige delene. Den synes å ha sterk tilknytning til gammel naturskog.`,
    similarSpecies: `Med tanke på farger og andre karakterer har huldreslørsopp likhetstrekk med bøkeringslørsopp Cortinarius torvus og granringslørsopp Cortinarius agathosmus. Disse har imidlertid begge en tydelig fruktaktig lukt, noe huldreslørsopp ikke har, og de har også enda mer velum, med en mer velutviklet ring, på stilken. Bøkeringslørsopp er en edellauvskogsart, mens granringslørsopp har sitt optimale voksested i granskog, i likhet med huldreslørsopp.

    I 2017 ble det beskrevet to nye, svært nærstående arter til huldreslørsopp; Cortinarius subionophyllus og Cortinarius ultimiionophyllus (Liimatainen et al. 2017). Den første av dem er rapportert med fire funn på verdensbasis så langt (2021); tre fra plantet barskog i Troms og ett fra rik barskog i Jemtland. Den andre arten rapporteres å være kjent fra Finland og Canada; fra boreal blandingsskog.
    
    Særlig Cortinarius ultimiionophyllus er skilt fra huldreslørsopp kun ved noen svært små forskjeller i DNA, og ut fra beskrivelsen må disse tre anses som kryptiske arter, ettersom det er vanskelig å trekke ut noen konkrete morfologiske forskjeller mellom dem. Det betyr også at til nå rapporterte og innsamlete funn av huldreslørsopp teoretisk sett kan være hvilken som helst av de tre artene, og at herbariebelegg bør undersøkes på nytt med DNA-analyse for å finne ut hvilken art hvert belegg tilhører.`,
  },
  {
    id: "86",
    name: "Liten sandslørsopp",
    latinName: "Cortinarius laetus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Liten sandslørsopp er en brun, uanselig liten art med gult velum, knyttet til sandfuruskog.`,
    characteristics: `Hatten er bare 1–2,5 cm, mørk rødbrun til gulbrun, og med små okerfargete skjell. Den er halvkuleformet eller butt kjegleformet til utvidet med pukkel, hygrofan og blekner til lyst gulbrun ved uttørring. Skivene er middels tette og lyst gulbrune hos unge individer.

    Stilken er jevntykk, opp til 1,5 cm bred, blekt grålig langsfibret og med okergule velumtråder som kan danne ufullstendige, tiltrykte ringsoner. Velumet blir mer synlig ved å betrakte stilken fra litt ulike vinkler for å oppnå den rette refleksen. Det framtrer da tydelig på yngre fruktlegemer dersom trådene ikke er slitt av ved berøring.
    
    Sporene er relativt store, 9,5–11 x 5–6 µm, smalt mandelformete og middels vortete.`,
    habitatAndPrevalence: `Denne arten er knyttet til sandfuruskog med glissen og reinlavdominert vegetasjon. Det er kort tid siden man ble klar over den i Norden, og siden det finnes flere nærstående og liknende slørsopparter (dog med annerledes økologi), er den trolig blitt oversett tidligere. I Norge vil den trolig kunne finnes i store deler av sandfuruskogsområdene, iallfall i Sør-Norge (jamfør funn fra Elverum, Vågå og Lesja). Arten har flere funn fra Sverige og Finland, og er opprinnelig beskrevet fra Mellom-Europa.`,
    similarSpecies: `Liten sandslørsopp Cortinarius laetus (tidligere kalt C. bayeri) tilhører seksjon Fulvescentes, der det er mange arter som likner den; de fleste har rosa til rødlig velumfarge og er knyttet til fuktigere og mer moserike barskoger. Morfologisk er den mest liknende arten trolig messingslørsopp Cortinarius detonsus, som også er en liten art. Den har en hatt på opptil 5 cm og har også gult velum, men mangler skjell på hatten og vokser i granskog.`,
  },
  {
    id: "87",
    name: "Gulbeltet stråleslørsopp",
    latinName: "Cortinarius microglobisporus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Gulbeltet stråleslørsopp Cortinarius microglobisporus er en relativt kraftig Telamonia-art, karakterisert av en sterkt hygrofan hatt, som oftest gir et tofarget preg med livlige okerfarger. Spesielt karakteristisk er også det gule velumet og de små, nesten runde sporene.`,
    characteristics: `Hatten er opp til 7 cm bred, hvelvet og etter hvert avflatet, med en kant som lenge er innbøyd. Velumrester gjør at hattoverflaten kan være innvokst fibret. Hatten er i tillegg hygrofan; ofte med karakteristiske mørkere årer og flekker på blekere bunn. I gjennomfuktet tilstand er fargen også i sentrum av hatten mørkt okerbrun, mens kanten er mørk okerbrun til mørkebrun. Noen ganger ses også en oliventone. Under middels fuktige værforhold er hatten ofte halvt uttørret og tofarget, med et bredt midtparti med lyse, livlige okerfarger med oransjebrune og kjøttfargete partier. I tørrvær er hele hatten lyst okerbrun.

    Skivene er relativt tettstilte og livlig okergulbrune som unge. Stilken varierer fra å være jevntykk til klubbeformet, og har gjerne tilspisset basis. Den er 3–6 x 1–1,6 (basis opp til 2,5) cm lang, med tydelig lysgule velumrester, som øverst er konsentrert i en trådet ringsone på blek bunn. Nedre stilkdel blir mørkere okerbrun ved trykk og aldring. Lukten hos denne arten er ubetydelig.
    
    Sporene er 5–6,5 x 4–5 µm, runde til nesten runde, og tett og middels sterkt vortete.`,
    habitatAndPrevalence: `Det norske funnet av denne arten er fra middels rik lågurteikeskog. Det var også eik (frynseeik, Quercus cerris) på typelokaliteten i Italia, der den ble beskrevet fra for første gang.

    Arten har altså, per 2021, kun to publiserte forekomster på verdensbasis, og ble funnet med 3 ukers mellomrom i 2011; fra Telemark, Drangedal (Brandrud et al. 2015) i Norge, og Appenninene i Italia (Peintner et al. 2014). Trolig er arten virkelig sjelden, og ikke bare uoppdaget mange steder, ettersom den er såpass stor og iøynefallende og med distinkte kjennetegn.`,
    similarSpecies: `Med det klart gulfargete velumet skulle det ikke være noen problematiske forvekslingsarter for denne arten. Stråleslørsopp Cortinarius balaustinus likner både makroskopisk og mikroskopisk ved at den er en av de andre få Telamonia-artene med rundaktige sporer, men stråleslørsopp har hvitt velum, og vokser under bjørk (inkludert i fjellbjørkeskog) og bøk. Ifølge DNA-analyser står Cortinarius microglobisporus nærmest rundsporeslørsopp Cortinarius illuminus (Peintner et al. (2014); en vanlig og sterkt hygrofan, mørkt rødbrun art med ørlite større, men også rundaktige sporer, som typisk vokser i blåbærgranskog.`,
  },
  {
    id: "88",
    name: "Oliven rådyrslørsopp",
    latinName: "Cortinarius milvinicolor",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Rådyrslørsopp-gruppen utgjør et av de vanskeligste kompleksene av kalklindeskogslørsopper. Det består av små okerbrune-olivenoker arter, og artsavgrensningen og navnsettingen her må betraktes som foreløpig og ikke ferdig utredet. Dog er oliven rådyrslørsopp den kanskje letteste å skille ut, med sin påfallende mørkt olivengråbrune hatt og olivengrå skiver.`,
    characteristics: `Som viktige karakteristika for rådyrslørsoppgruppen anføres gjerne en litt hard, bruskaktig, ofte rotlig forlenget stilk som ofte anløper litt safrangult i de midtre deler (derav navn som Cortinarius safranopes). Videre har artene små, bredt ellipsoide, sterkt vortete sporer, og reagerer svartfiolett når en dråpe KOH tilføres stilk og stilkkjøtt. Andre Telamonia-slørsopper reagerer svartlig uten blåtone med KOH, men disse forskjellene kan være subtile og vanskelige å bruke. Vi har trolig minst fire ulike arter i rådyrslørsoppgruppen i kalklindeskog, ofte opptrer flere sammen på samme lokalitet, og foreløpig greier vi ikke å skille alle disse uten med genetiske metoder. Oliven rådyrslørsopp skilles fra de andre på en mørkere olivenbrunsvart hatt og mer gråoliven farge på skiver når de er unge og velutviklede, men i mikroskopiske karakterer er disse svært like.`,
    habitatAndPrevalence: `Grunnet usikker bestemmelse er detaljutbredelsen av de ulike artene i rådyrslørsoppgruppen nokså usikker, men de synes alle å være sterkt knyttet til kalklindeskog, og flere ser ut til å ha et tyngdepunkt i Oslo-Asker-området.`,
    similarSpecies: `Artene i rådyrslørsoppgruppen er i Norge knyttet mest til kalklindeskog og kalkhasselskog. To arter er tatt med her; oliven rådyrslørsopp Cortinarius milvinicolor og rådyrslørsopp Cortinarius parhonestus. Flere arter går an å skille ut, basert på DNA-sekvensering, men foreløpig er ikke disse fullstendig utredet, og de virker til dels vanskelig å skille fra hverandre basert på utseende og mikroskop-karakterer. Generelt ser det imidlertid ut til at oliven rådyrslørsopp kan greit skilles fra de andre artene på grunn av sin mørkt olivenbrunsvarte hatt og mørkt gråoliven farge på unge skiver.`,
  },
  {
    id: "89",
    name: "Skiferslørsopp",
    latinName: "Cortinarius nefastus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "EN",
    description: `Skiferslørsopp er, til tross for sine mørke og dystre farger, en staselig art med sine store fruktlegemer, som kan forekomme i stort antall. Et karakteristisk trekk er at den som eldre kan få svarte partier og flekker. Det norske navnet er inspirert av at den ofte vokser på skifergrunn.`,
    characteristics: `Fruktlegemene er ofte store, men med et slankt preg. Hatten er 4–10 cm bred; på unge individer har den et tynt, skinnende og tiltrykt velumdekke, og mørkebrun eller rødbrun farge. Med alder kan den få svarte partier og flekker, og i tørrvær endrer den farge til blekt brun. Skivene hos unge individer er utpreget bleke, beigegrå, og uten blåskjær.

    Stilken er jevntykk, eller oftere oppsvulmet til klubbeformet, 5,5–10,5 x 1–1,8 cm, og på unge individer sees flyktige, hvite velumrester. Ellers er fargen blekt gråbrun, i nedre del er den mer kjøttfarget til vinrødbrun, senere mørkebrun ved basis. Lukten hos denne arten er ubetydelig.
    
    Sporene er 9–10 x (5,5)6–6,5 µm, ellipsoide og sterkt vortet; særlig i spissen, lengst fra festepunktet.`,
    habitatAndPrevalence: `Skiferslørsopp opptrer i kalklindeskog under lind og hassel; ofte i ustabile, bratte rasmarker i mineralgrus, men også i dypere lauvstrø. I Sørøst-Sverige finnes den mest i kalkeik- og kalkhasselskog (som i løvenger på Gotland), ellers i Europa er den i kalkedellauvskog og dessuten i edelgranskog (på kalk).

    Arten er sjelden, men lokalt vanlig i kalklindeskogsområdet fra Indre Oslofjorden og sørover til Grenland. Etter en intensiv registreringsfase i forbindelse med Artsprosjekt Cortinarius (2011–2012) og overvåkingsprogram for kalklindeskog og kalklindeskogssopper 2013–2021, har arten per 2021 kommet opp i et antall av 40 kjente lokaliteter i Norge.`,
    similarSpecies: `Skiferslørsopp er en stor art med lang stilk, som gjerne vokser i store klynger med ti eller flere fruktlegemer. Denne størrelsen og fargene, i kombinasjon med andre morfologiske karakterer og ikke minst med dens økologi, gjør at dette er en ganske distinkt art. Den kan likevel forveksles med enkelte andre kalklindeskogsarter, men skiller seg fra disse på sin glatte, nærmest skinnende hatt, med tynne, sølvskinnende velumrester og mørkebrune til rødbrune farger.

    Som utvokst kan arten forveksles med glatt villsvinslørsopp Cortinarius hillierii, men sistnevnte har en mindre hygrofan, innvokst-trådet hatt, et fiolettskjær på unge skiver og stilktopp, samt mandelformete og svært ornamenterte, nesten piggete sporer. Edelslørsopp Cortinarius serratissimus, som skiferslørsopp kan vokse sammen med, har liknende, men større sporer. Fruktlegemene til edelslørsopp har også tydelig fiolettskjær som unge, og skivene er mørkere enn hos skiferslørsopp.
    
    Genetisk skiller skiferslørsopp seg klart ut fra de andre nevnte artene. Skiferslørsopp er nylig identifisert til det vitenskapelige navnet Cortinarius nefastus ved hjelp av DNA-analyse. Den er i ulike sammenhenger (blant annet i rapporter og rødlister) blitt kalt Cortinarius holophaeus i Norge gjennom noen år.`,
  },
  {
    id: "90",
    name: "Mørknende sandslørsopp",
    latinName: "Cortinarius neofurvolaesus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "NT",
    description: `Mørknende sandslørsopp er en mørk rødbrun og mellomstor art, med mange forvekslingsmuligheter. Den vokser først og fremst i sandfuruskog.`,
    characteristics: `Hatten til mørknende sandslørsopp er 3–7 cm og hvelvet, og blir med tiden avflatet med bredt pukkelparti og noe nedbøyd hattkant, som sjelden er stripet, med flyktige hvite velumrester som ung. Fargen er dypt mørk rødbrun, etter hvert får den mørkere flekker. Videre er hatten hygrofan, og ved uttørking blekner den konsentrisk utover fra sentrum.

    Skivene er middels tette og okerbrune. Stilken er jevntykk med oppsvulmet basis, først grålig blek, siden mer gulbrun og etter hvert skittenbrun i nedre deler. Den er først dekket av hvitt velum, som kan danne en tynn, tiltrykt ringsone midt på stilken. Lukten til denne arten er ubetydelig, eventuelt svakt reddikaktig.
    
    Sporene er 7–9 x 5–5,5 µm, ellipsoide til svakt mandelformete, og middels vortet.`,
    habitatAndPrevalence: `Mørknende sandslørsopp Cortinarius neofurvolaesus er rapportert fra sandfuruskog i Norge. Ut fra svenske og finske funn virker den å typisk være knyttet til næringsfattige voksesteder; særlig til sandfuruskog også der, men den er også angitt fra grunnlendt bergfuruskog og fra granskog iblandet furu. Arten dukker opp relativt sent i sesongen; fra slutten av august.

    De norske funnene per 2021 er fra Elverum og Vågå. Dette er en vanskelig art å bestemme, men ut fra funnene som er gjort i Sverige og Finland er det sannsynlig at den kan ha en videre utbredelse i våre sandfuruskogsområder i Sør-Norge. I Finland er den angitt som vanlig, men sandfuruskog er da også svært utbredt der. Det er derfor usikkert i hvor stor grad den kan vokse i grunnlendte skogtyper. Arten er lokalt vanlig i sandfuruskog i Sibir, og har trolig en vid utbredelse i Fennoskandia og Russland. Den er for øvrig angitt også fra Estland.`,
    similarSpecies: `Dette er en relativt anonym art, med mange mulige forvekslingsarter. Spesielt skal nevnes luktløse eksemplarer av anisslørsopp Cortinarius anisatus og Cortinarius sordidemaculatus, begge opptrer imidlertid med mer rent brun hattfarge, ikke dypt rødbrun som mørknende sandslørsopp. Cortinarius sordidemaculatus er også en mer robust art, som vokser i granskog.
    
    Fra arter i seksjon Brunnei, som mørkebrun slørsopp Cortinarius brunneus og mørknende anisslørsopp Cortinarius clarobrunneus, skiller mørknende sandslørsopp seg blant annet ut på at tørkete fruktlegemer blir mørkt brune, aldri svarte, slik som artene i Brunnei. Artene i seksjon Bovini har bredere sporer, og er ellers typiske rikskogsarter. Informasjon om denne arten er hovedsakelig hentet fra Kytövuori et al. (2005), der arten ble formelt beskrevet.`,
  },
  {
    id: "91",
    name: "Svartnende løvslørsopp",
    latinName: "Cortinarius nodosisporus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Svartnende løvslørsopp er en lauvskogsart, og kjennetegnet ved olivengråaktig hatt og stilk, sparsomt velum med grønnskjær og fruktlegemer med en metallisk glans. Arten var lenge kun kjent fra to funn i Norge, men ble i 2018 også funnet ved foten av Altaifjellene i Sibir.`,
    characteristics: `Denne arten tilhører samme gruppe som svartnende slørsopp Cortinarius uraceus og ravneslørsopp Cortinarius coracis. Den er karakterisert ved sine grønnoliven toner, særlig på velum på hattkant og stilk, og mycel i stilkbasis, men disse tonene er ofte bare mulig å se på helt unge eksemplarer. Arten mørkner etter hvert. Under mikroskopet har arten påfallende sterkt vortete, nærmest piggete sporer (derav det latinske navnet). `,
    habitatAndPrevalence: `Svartnende løvslørsopp Cortinarius nodosisporus synes å være en edellauvskogsart hos oss, men det er bare gjort to norske funn av svartnende løvslørsopp per 2021. Den er funnet i kalklindeskog på Bygdøy i Oslo. Det første funnet av svartnende løvslørsopp i Norge ble gjort på Vestlandet (Leikanger), i rasmarksskog med hassel og trolig lind. På Bygdøy er ett funn genetisk verifisert (fra Reinsdyrlia), men et eldre funn av en olivenbrunsvart art fra Dronningberget hører sannsynligvis også hit. Siden har arten blitt funnet i en kalkbjørkeskog i Altai, Sibir, flere tusen km unna de norske funnene (Brandrud mfl. 2019).`,
    similarSpecies: `Svartnende løvslørsopp kan forveksles med barskogsartene svartnende slørsopp Cortinarius uraceus og ravneslørsopp Cortinarius coracis, som også har svake grønnoliven toner som unge, og som svartner med alder. Svartnende løvslørsopp er kun beskrevet i kortversjon i forbindelse med publiseringen som ny art i Index Fungorum (Liimatainen 2014b) – uten noen diskusjon av skillekarakterer mot nærstående arter. Detaljert sammenlikning av karakterer mot beskrivelsen av C. uraceus finnes imidlertid hos Dima et al. (2014). Den viktigste skillekarakteren mot C. uraceus og C. coracis er at sporene hos svartnende løvslørsopp er sterkere ornamenterte, dvs. de er sterkt vortete til grovt piggete. Videre er sporene hos svartnende løvslørsopp noe større enn sporene hos C. uraceus, og mindre enn sporene hos C. coracis. Svartnende løvslørsopp har nok også gjennomgående noe mer oliventoner enn C. uraceus og C. coracis, og fruktlegemene virker noe kraftigere enn hos C. uraceus. Artene skilles også på voksested (lind-hasselskog versus barskog), men ravneslørsopp C. coracis er en gang funnet under furu i kalklindeskog, og når disse opptrer sammen, kan spore-ornamenteringen være eneste, sikre skillekarakter.`,
  },
  {
    id: "92",
    name: "Rådyrslørsopp",
    latinName: "Cortinarius parhonestus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Rådyrslørsopp-gruppen utgjør et av de vanskeligste kompleksene av kalklindeskogslørsopper. Det består av små okerbrune-olivenoker arter, og artsavgrensningen og navnsettingen her må betraktes som foreløpig og ikke ferdig utredet. Foreløpig er kun to arter presentert her; rådyrslørsopp og oliven rådyrslørsopp.`,
    characteristics: `Som viktige karakteristika for rådyrslørsoppgruppen anføres gjerne en litt hard, bruskaktig, ofte rotlig forlenget stilk som ofte anløper litt safrangult i de midtre deler (derav artens tidligere navn Cortinarius pseudosafranopes). Videre har artene små, bredt ellipsoide, sterkt vortete sporer, og reagerer svartfiolett når en dråpe KOH tilføres stilk og stilkkjøtt. Andre Telamonia-slørsopper reagerer svartlig uten blåtone med KOH, men disse forskjellene kan være subtile og vanskelige å bruke. Vi har trolig minst fire ulike arter i rådyrslørsoppgruppen i kalklindeskog, ofte opptrer flere sammen på samme lokalitet, og foreløpig greier vi ikke å skille alle disse uten med genetiske metoder. Rådyrslørsopp skiller seg fra oliven rådyrslørsopp på en mørkere olivenbrunsvart hatt og mer gråoliven farge på skiver når de er unge og velutviklede, men i mikroskopiske karakterer er disse svært like.`,
    habitatAndPrevalence: `Grunnet usikker bestemmelse er detaljutbredelsen av de ulike artene i rådyrslørsoppgruppen nokså usikker, men de synes alle å være sterkt knyttet til kalklindeskog, og flere ser ut til å ha et tyngdepunkt i Oslo-Asker-området.`,
    similarSpecies: `Artene i rådyrslørsoppgruppen er i Norge knyttet mest til kalklindeskog og kalkhasselskog. To arter er tatt med her; oliven rådyrslørsopp Cortinarius milvinicolor og rådyrslørsopp Cortinarius parhonestus. Flere arter går an å skille ut, basert på DNA-sekvensering, men foreløpig er ikke disse fullstendig utredet, og de virker til dels vanskelig å skille fra hverandre basert på utseende og mikroskop-karakterer. Siden disse ser ut til bare å kunne skilles genetisk, kan de betegnes som kryptiske arter.`,
  },
  {
    id: "93",
    name: "Grå edelslørsopp",
    latinName: "Cortinarius phaeosmus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Grå edelslørsopp er en nokså liten og slank Telamonia-slørsopp med gråbrune farger, som mørkner i stilk og kjøtt.`,
    characteristics: `Grå edelslørsopp er én av flere middelstore til relativt små, og mørkebrune eller gråbrune Telamonia-slørsopper i kalklindeskog. Flere av disse artene er ytterst sjeldne og vanskelige å identifisere. Arten beskrevet her karakteriseres av en mer gråbrun farge enn sine forvekslingsarter. Den forveksles nok oftest med den langt vanligere edelslørsopp Cortinarius serratissimus, men sistnevnte har tydelige blåtoner som ung.

    Mørknende edelslørsopp Cortinarius subbulliardioides, som er svært sjelden, er kanskje den arten som likner mest på grå edelslørsopp, men den har mer mørkebrun eller sjokoladebrun hatt og mørkner enda sterkere. Villsvinslørsoppene mørkner også, og kan også likne grå edelslørsopp, men disse er alle større, mer kjøttfulle, og har gjerne en ikke-hygrofan hatt.`,
    habitatAndPrevalence: `Etter nøye kartlegging av de vanskelige små og middelstore Telamonia-slørsoppene i kalklindeskog de seinere årene, og utførelse av DNA-sekvensering på de fleste innsamlinger, er det fortsatt ganske mange arter fra denne skogtypen som viser seg å ha ytterst få forekomster. Disse kan meget vel være små, gamle rest-forekomster fra postglasial varmetid, da lindeskogene var mer utbredt og disse sørlige artene antagelig var vanligere.

    Denne arten er per 2021 kun funnet i Bøsnipa øst i Røyken (nær Slemmestad; 2015) og i Nes ved Holsfjorden/Tyrifjorden på Ringerike (2011) her til lands, og begge funnene ble gjort i nokså rasmarkspreget kalklindeskog. Arten er ellers nesten ukjent, og foreløpig bare kjent fra én annen lokalitet i Belgia.
    
    Det har ikke vært mulig å finne noe korrekt, vitenskapelig navn for denne arten, og Cortinarius aff. phaeosmus må regnes som et arbeidsnavn. Arten er nå under beskrivelse som en ny art for vitenskapen. Den ekte C. phaeosmus (som lukter av persille/selleri) er foreløpig ikke påvist i Norge.`,
    similarSpecies: `Med sine «kalde», nokså grå farger, kan grå edelslørsopp minne om enkelte reddiksopper (Hebeloma sp.). Den likner nok ellers på edelslørsopp Cortinarius serratissimus, men mangler blåfarge. 

    Mørknende edelslørsopp Cortinarius subbulliardioides, som er svært sjelden, er kanskje den arten som likner mest på grå edelslørsopp, men den har mer mørkebrun eller sjokoladebrun hatt og mørkner enda sterkere.
    
    Villsvinslørsoppene Cortinarius aprinus mørkner også, og kan også likne grå edelslørsopp, men disse er alle større, mer kjøttfulle, og har gjerne en ikke-hygrofan hatt (som ikke skifter farge i tørt og fuktig vær). Grå edelslørsopp har også en mørkere hatt enn villsvinslørsoppene.`,
  },
  {
    id: "94",
    name: "Småskjellet slørsopp",
    latinName: "Cortinarius psammocephalus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Småskjellet slørsopp er en uanselig liten art, og i formen er den nokså lik mange andre spinkle slørsopper med kjegleformet hatt. Den skiller seg imidlertid ut på den spesielle fargen på velumet. Det er brunt eller gulbrunt og opptrer også i rikelig mengde, slik at hatten fremstår grovskjellet på utvokste individer.`,
    characteristics: `Fruktlegemene hos småskjellet slørsopp er små og spinkle. Hatten er 1–3 cm bred, klokke- til kjegleformet som ung, etter hvert utbredt, oftest med tydelig pukkel. Hele hattoverflaten på unge individer er tydelig mørkebrunt fibret til skjellet, og hatten er hygrofan. Hattfargen er mørkebrun som fuktig, og blekner fra sentrum til lysere gulbrun.

    Skivene er noe fjernstilte, og mørkt okerbrune. Stilken er 3–6 cm lang og 1,8–7 mm bred, jevntykk til noe avsmalnende mot basis, gulbrun, men mørkere mot basis. På unge individer er stilken tydelig fibret til skjellet av rikelig, gulbrunt velum. Kjøttet er blekbrunt, og lukten er ubetydelig.
    
    Sporene er 7,5–8,5 x 4,5–5 µm, middels til ganske grovt ornamenterte, og ellipsoide til mandelformete.`,
    habitatAndPrevalence: `Småskjellet slørsopp er en sørlig art som først og fremst synes å være knyttet til mykorrhizadannende treslag i edellauvskog; muligens er den særlig knyttet til eik i lågurteikeskog, men den er også assosiert med blant annet hassel. Til nå er det bare gjort noen få norske funn av denne arten, langs kysten i Sør-Norge. Ellers i Norden er den rapportert fra Sverige, Finland og Danmark.`,
    similarSpecies: `Det finnes flere slørsopparter som likner småskjellet slørsopp, men som vokser under vier (Salix sp.) i fjellet. I lavlandet er det bare én art som likner, som også er kjennetegnet ved rikelig gulbrunt velum og ellers liknende habitus. Det er okerskjellet slørsopp Cortinarius angelesianus, som imidlertid vokser i sure gran- og furuskoger, noe småskjellet slørsopp altså ikke gjør. Okerskjellet slørsopp er også noe kraftigere og har ikke fullt så fjernstilte skiver.`,
  },
  {
    id: "95",
    name: "Blå krageslørsopp",
    latinName: "Cortinarius pseudofallax",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "LC",
    description: `Dette er en liten, okergulbrun art, med farge som minner om hjorteslørsopp Cortinarius hinnuleus. Den har ofte en tykk velumring på stilken og en ganske intens blåfiolett stilktopp; som har gitt opphav til det norske navnet, samt en særpreget blyantliknende lukt.`,
    characteristics: `Hatten hos blå krageslørsopp er 0,5–2,5 cm, klokkeformet til butt kjegleformet og mer bredt hvelvet til puklet. Den er sterkt hygrofan. På unge individer er hattkanten dekket av hvite, fibrøse velumrester; noen ganger som små lapper eller flak, og stripet opp til halvveis mot sentrum når soppen er fuktig. Fargen er okergulbrun, gyllengulbrun eller lysbrun, og kan minne litt om hjorteslørsopp Cortinarius hinnuleus.

    Skivene er relativt tettstilte, og ganske livlig gulbrune på unge individer. Stilken er 2,5–8 x 0,2–0,4 cm, med oppsvulmet basis og rikelige velumrester i form av ett til to belter, eller som en tydelig, hvit ringsone, som hos krageslørsopp Cortinarius parvannulatus. Stilktoppen er blek, men kan også ofte være tydelig blåfiolett, i vakker kontrast til de gulbrune skivene. Blåfargen kan også være til stede i nedre del av stilken, som ellers går mest i okerfarger, og er tydelig også i selve kjøttet i stilktoppen. Lukten er svak eller noe sedertre-/blyantaktig.`,
    habitatAndPrevalence: `De norske funnene av denne arten er fra kalklindeskog i Oslofjordsområdet, der det også ble registrert seljetrær på funnstedene. Den er også funnet langs veg i rik sandfuruskog med selje. Utenfor Norge er den vanligvis funnet i fuktigere naturtyper under ulike vier-, selje- og pile-arter (Salix sp.) eller osp Populus tremula.`,
    similarSpecies: `Blå krageslørsopp tilhører et kompleks av svært nærstående arter, som for tiden er under utredning. Opprinnelig ble alle artene ført til én art, som, basert blant annet på lukten, lenge gikk under navnet Cortinarius cedriolens (senere endret til C. parvannulatus, som fortsatt brukes  som samlenavn).

    Artene kan til en viss grad skilles fra hverandre på hattfarge (noen, som Cortinarius parvannulatus s.str., er mer rødbrune). Andre skillekarakterer er i hvor stor grad velumet danner en ring i øvre del av stilken og om stilken har fiolettskjær. Artene synes jevnt over å være knyttet til lauvtrær. Se ellers omtale og diskusjon hos Esteve-Raventos (2013) og Brandrud et al. (2015).`,
  },
  {
    id: "96",
    name: "Stripeslørsopp",
    latinName: "Cortinarius puellaris",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Stripeslørsopp tilhører et kompleks som nå omfatter fire arter i Norge. To av disse er kun kjent fra én og to forekomster, mens de to andre; falsk stripeslørsopp Cortinarius intempestivus (=C. cristatosporus) og stripeslørsopp C. puellaris, er vidt utbredte i kalklindeskogen, med mer enn et tyvetalls lokaliteter til sammen. I felt er stripeslørsopp og falsk stripeslørsopp knapt mulig å skille, men under mikroskopet kan stripeslørsopp skilles ut på at den har mindre sporer.`,
    characteristics: `Stripeslørsopp-gruppen omfatter svært små arter som kan minne om klokkehatter (Galerina sp.). Disse artene faller inn under gruppen av små, brunsporete sopper som tradisjonelt har vært tilnærmet umulig å bestemme («SBM’s»; Small Brown Mushrooms»), og har derfor vært mye oversett og lite kjent. Med nye DNA-metoder har vi nå en betydelig bedre kontroll over disse artene, og mange har nylig blitt beskrevet som nye arter eller er fortsatt under beskrivelse.

    Artene i stripeslørsopp-gruppen har varmt brun til mørkebrun, kantstripet hatt, og stilk som gjerne anløper noe vassgrå til mørkt gråbrun farge fra basis. De har også sterkt ornamenterte (vortete), nærmest piggete sporer.
    
    Følgende mål er oppgitt for stripeslørsopp: Hatt 0,5–3 cm bred, stilk 3–6 x 0,2–0,4 cm og sporer 8–9 x 5,5–6 µm.`,
    habitatAndPrevalence: `Stripeslørsopp ble beskrevet som ny for vitenskapen i det norske sopptidsskriftet «Agarica» i 2015, men er trolig vidt utbredt i kalkedellauvskoger i hele Europa; den er per 2021 foreløpig påvist sør til Middelhavet i Italia og Sør-Frankrike. De norske funnene er fra kalklindeskog i Oslofjordsområdet.`,
    similarSpecies: `For helt sikker identifikasjon av artene i stripeslørsoppgruppen kreves DNA-analyse. En annen sak er at man bør plukke med omtrent hvert eneste eksemplar man finner av disse, omtrent som man må gjøre med klokkehatter (Galerina sp.). Ikke helt sjelden har man påvist begge de to vanligere artene på samme lokalitet. Artene har små sporeforskjeller, men også her er det overlapp i karakterer som for eksempel størrelse og ornamentering.

    Stripeslørsopp har gjennomgående mindre, og litt bredere sporer enn falsk stripeslørsopp Cortinarius intempestivus. Kryptisk stripeslørsopp Cortinarius subpuellaris har enda litt mindre og bredt ellipseformete sporer, mens mjøsslørsopp Cortinarius biriensis har sporestørrelse nærmere falsk stripeslørsopp, men litt svakere vortet. Fra henholdsvis Mellom-Europa og Mexico er ytterligere to arter i denne gruppa identifisert; foreløpig kun basert på DNA-analyse av mykorrhiza. Nylig er førstnevnte også påvist i Norge. Arter som er såpass vanskelige å skille på morfologiske karakterer, men der det faktisk er funnet karakterer som til en viss grad skiller dem, kaller vi for semikryptiske arter (Litteratur: Brandrud et al. 2015, Brandrud et al. 2017).`,
  },
  {
    id: "97",
    name: "Eventyrslørsopp",
    latinName: "Cortinarius rubrovioleipes",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "EN",
    description: `Eventyrslørsopp er en ytterst sjelden art, beskrevet fra Norge etter et funn fra 1984, og hos oss er den fortsatt bare kjent fra typelokaliteten i Aust-Torpa, Nordre Land i Oppland. Eventyrslørsopp har fiolett stilk og røde velumbelter, som er en svært spesiell kombinasjon. Funnet av en så spektakulær art, som ikke har dukket opp igjen i Norge på så lang tid, føles som et eventyr; derav det norske navnet.`,
    characteristics: `Hatten på eventyrslørsopp er 2–6 cm bred, og hvelvet, etter hvert avflatet med en bred pukkel. Den er blekt fibret i kanten og med røde velumrester hos unge individer. Videre er den sterkt hygrofan; med mørkt rødbrun til grålig rødbrun farge som fuktig, som tørr er den lyst gråbrun med et kjøttfarget skjær.

    Skivene er middels tette, og grålig okerfarget på unge individer. Stilken er 4,5–9 cm lang og 0,7–1,5 cm bred, jevntykk eller noe oppsvulmet, og klubbeformet mot basis. Videre er den langsfibret, med rikelig rødt velum (grunnet røde antrakinonpigmenter), først som et sammenhengende dekke, siden oppsprukket i belter, på fiolett bunn. Kjøttet er blekt fiolett, etter hvert mer brunlig, og rødner i stilkbasis. Det har ingen utpreget lukt.
    
    Sporene er 7–9 x 4,5–6 µm, ellipsoide, og fint vortete.`,
    habitatAndPrevalence: `Det norske funnet (per 2021) av eventyrslørsopp er fra en liten øy med blåbærgranskog omgitt av lågurt- og høgstaudegranskog. Senere er den rapportert fra noen få steder i Finland; fra ordinær fattig blåbærgranskog og lyngfuruskog, samt at det er identifisert et gammelt funn fra plantet bestand av sibiredelgran Abies sibirica. Det er også et trolig funn fra Sverige (Jemtland), samt et funn fra Sveits (under navnet C. boulderensis var pallidulus.`,
    similarSpecies: `Denne arten viser seg å stå svært nær den nordamerikanske Cortinarius boulderensis, som er regnet som en endemisme (finnes bare der), med de fleste funn fra vernet skog, trolig urskog. Bare fire basepar skiller dem i DNA-markøren man har undersøkt. Genetisk står de to artene ikke i nærheten av seksjon Armillati (med blant annet rødbelteslørsopp C. armillatus), selv om det er nærliggende å tro (ut fra at alle har røde stilkbelter av antrakinonpigmenter, som kunne tilsi en slik tilhørighet). Den fiolette stilken og hygrofane hatten til eventyrslørsopp er morfologiske karakterer man ikke finner i seksjon Armillati. For mer informasjon om denne arten, se Bendiksen & Bendiksen (1993) og Niskanen et al. (2006).`,
  },
  {
    id: "98",
    name: "Sivslørsopp",
    latinName: "Cortinarius salicticola",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "DD",
    description: `Sivslørsopp er en ganske liten, men kjøttfull art, som kan minne litt om en trevlesopp (Inocybe sp.). Den har mørkebrun hatt, mørknende fruktlegemer og fint vortete sporer, så vel som et ganske utypisk slørsopp-voksested; nemlig på fuktige steder under diverse vierarter (Salix sp.).`,
    characteristics: `Hatten er 1,5–3,5(–5) cm, uregelmessig hvelvet til butt kjegleformet, etter hvert utbredt og ofte med en lav pukkel. Hos unge individer har den fibrøse, bleke velumrester i hattkanten, delvis også med større litt brunaktige velumflak, senere er den glatt. Hatten er hygrofan; som fuktig er den svært mørkt brun med nesten svart senter, men blir blekere brun ved uttørring, som skjer konsentrisk ut fra sentrum.

    Skivene er 2–5 mm brede, middels tette til noe fjernstilte, med jevn skiveegg, og er først blekt okerfarget til gråbrune, senere mørkere. Stilken er 2,5–4,5 (–7) cm lang og 0,2–0,5(–0,8) cm bred, jevntykk, dels noe kroket og fibrøs. Først er den gråblek med kjøttfarget skjær, senere mer brunlig og mørkere rødbrun ved trykk. Unge individer er svakt beltet av temmelig tynne, bleke til blekbrune velumrester.
    
    Sporene er 8–10 × 4.5–5,5 µm, mandelformete til noe mer ellipsoide og svakt, men tett vortete.`,
    habitatAndPrevalence: `Eneste norske funn, per 2021, av denne arten er fra et gråselje-kratt i kanten av en næringsrik innsjø; Østensjøvannet i Ås, Akershus. Der ble den funnet i selskap med planter som mjødurt, fredløs og skogrørkvein, og dessuten mengder av polert rødspore Entoloma politum. Fra Belgia er den kjent fra liknende voksested (gråselje, hvitpil og en tredje vierart) ved Antwerpen-Limburg-området (se Brandrud et al. 2015). Utover dette er det ikke gjort andre funn av arten på verdensbasis.`,
    similarSpecies: `Sivslørsopp minner først og fremst om jordslørsopp Cortinarius umbrinolens, men mangler jordslørsoppens karakteristiske jordaktige lukt, og har mer mandelformete sporer. Genetisk sett ser de ikke ut til å ha noe spesielt nært slektskap.`,
  },
  {
    id: "99",
    name: "Edelslørsopp",
    latinName: "Cortinarius serratissimus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Edelslørsopp er den vanligste av de mellomstore og ganske slanke Telamonia-slørsoppene med mørkebrune og gråbrune farger i kalklindeskog. Den kjennetegnes først og fremst ved sine mørke, blå- eller brunfiolette skiver, og blåtoner i stilkspissen på unge individer. Trolig finnes edelslørsopp på de fleste kalklindeskogslokaliteter her til lands.`,
    characteristics: `Edelslørsopp er hygrofan. Det vil si at den skifter farge mellom tørt og fuktig vær. I fuktig vær er hatten mørkt sjokoladebrun eller purpurbrun. Den tørker ut konsentrisk fra midten og utover, slik at den under uttørking gjerne er tofarget, med lysere brunt hattsentrum. Hattoverflaten har ofte et fint overtrekk av sølvliknende skimmer, særlig mot kanten på unge individer. De mørkt blåfiolette–brunfiolette–purpurbrune skivene er karakteristiske for denne arten, det er også blåtonene i kjøttet og stilktoppen på unge individer. Videre karakteriseres arten av relativt store sporer; 10-11,5 x 6-7 µm, som er eggformete til ellipsoide.`,
    habitatAndPrevalence: `Denne arten er en av de vanligste kalklindeskogsartene, og opptrer både på tynt jordsmonn på kalkhyller og i kalkskifergrus i brattlendt rasmark. I overvåkingsprogrammet for kalklindeskog 2013–2015 ble den registrert på 19 av 31 undersøkte lokaliteter, og var med dette den kalklindeskogsarten som hadde flest forekomster.

    Edelslørsopp forekommer også unntaksvis i annen svært rik lind- og hasselskog. Det er per 2021 kjent nærmere 70 lokaliteter av edelslørsopp i Norge; de fleste er innenfor kalklindeskogsområdet langs Oslofjorden, med enkelte utposter nord til Oppland (Mjøsområdet) på Østlandet, samt i fjordstrøk nord til Trondheimsfjorden. Det totale antallet lokaliteter i Norge anslås til nærmere 250. Arten er trolig vidt utbredt, men har en relativt lite kjent utbredelse ellers i Europa.`,
    similarSpecies: `Forvekslingsfaren er trolig størst med ikke-kalklindeskogsarter av slørsopp som har «forvillet» seg inn i kalklindeskogen. Blant annet kan nok edelslørsopp blandes med brunfiolett slørsopp Cortinarius saturninus, men sistnevnte opptrer ofte i påfallende store knipper, har langt mindre sporer, og er knyttet mest til selje og bjørk (men kan også i sjeldnere tilfeller ha mykorrhiza med hassel).`,
  },
  {
    id: "100",
    name: "Finfibret villsvinslørsopp",
    latinName: "Cortinarius sordescens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "EN",
    description: `Finfibret villsvinslørsopp er det siste tilskuddet på stammen av villsvinslørsopper. Denne ble funnet ny for Norge i 2015. Denne skilles fra sine søstre primært på den mørke, innvokste trådete hattoverflaten.`,
    characteristics: `Finfibret villsvinslørsopp er «one too many» av villsvinslørsopper. Når vi etterhvert hadde lært oss å se forskjell på de tre, nokså vidt utbredte villsvinslørsoppene i kalklindeskogen, dukket det opp enda en, og som åpenbart blir vanskelig å skille fra de andre. Finfibret villsvinslørsopp blir raskt mørkbrun på hatten, og kan således se ut som en villsvinslørsopp C. aprinus. Dog er sistnevnte klart lysere og mer fibret (av tykt, hvitt velum) som helt ung. Finfibret villsvinslørsopp er innvokst trådet på hatten, og kan i denne karakteren minne mye om marmorert villsvinslørsopp C. strenuisporus. Den sistnevnte er imidlertid vedvarende lysere, og har større sporer. Tilslutt burde det gå an å skille denne nye fra glatt villsvinslørsopp C. hillieri ved at sistnevnte har blåtoner på skiver og stilktopp som ung.`,
    habitatAndPrevalence: `Finfibret villsvinslørsopp er så langt funnet i kalklindeskog ved Holsfjorden/Tyrifjorden, og ved Kongsberg, men på grunn av forvekslingsmuligheter med de andre artene i gruppa, må man anta at arten har en del flere forekomster.`,
    similarSpecies: `Finfibret villsvinslørsopp blir raskt mørkbrun på hatten, og kan således se ut som en villsvinslørsopp Cortinarius aprinus. Dog er sistnevnte klart lysere og mer fibret (av tykt, hvitt velum) som helt ung.

    Finfibret villsvinslørsopp er innvokst trådet på hatten, og kan i denne karakteren minne mye om marmorert villsvinslørsopp Cortinarius strenuisporus. Den sistnevnte er imidlertid vedvarende lysere, og har større sporer.
    
    Finfibret villsvinslørsopp skilles fra glatt villsvinslørsopp Cortinarius hillieri ved at sistnevnte har blåtoner på skiver og stilktopp som ung.`,
  },
  {
    id: "101",
    name: "Marmorert villsvinslørsopp",
    latinName: "Cortinarius strenuisporus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "EN",
    description: `Marmorert villsvinslørsopp er kanskje den største av villsvinslørsoppene, med hatter som som kan nå godt over 10 cm i diameter, og den oppsvulmete knollen nederst kan bli opp mot 5 cm bred. Arten skilles ellers fra de andre artene i gruppa på den fint innvokst trådete-marmorerte hattoverflaten, samt de store sporene.`,
    characteristics: `Fruktlegemene er middels til (meget) store og kjøttfulle. Hatten er 4–10(–12) cm bred, og som ung tydelig radiært innvokst trådet-marmorert. Dette mønsteret skyldes lyse, silkeaktige overflatehyfer i kontrast til mørke hyfer under dette; iblant også med litt større mørke, hygrofane («vasstrukne») radiære årer. Fargen som ung er relativt lyst okerbrun til mer gråbrun, seinere mørkere brun-korkbrun. Skivene er som unge okerbrune, snart mørkere brune(-rødbrune).

    Stilken er klubbeformet, gjerne kraftig oppsvulmet, hvitbrun, ofte litt okerbrunt flekket i sentrale deler. Den anløper noe mørkere (grå)brunt fra basis. Som ung er den gjerne svakt beltet av tynne, hvitaktige velumrester. Kjøttet er mer eller mindre gråbrunt, anløper snart mørkere brunt i stilkbasis. Lukten er svak, ikke påfallende.
    
    Sporene er 8,5–10(–10,5) x 5,5–6,5 µm, bredt mandelformete-ellipsoide, sterkt til meget sterkt og relativt grovt vortet.`,
    habitatAndPrevalence: `Marmorert villsvinslørsopp finnes i kalklindeskog under lind og hassel, unntaksvis også i rein kalkhasselskog, både i ustabile, bratte rasmarker og mer flatlendte partier. I SØ Sverige er den funnet mest i løvenger og lunder med eik og hassel på kalk (særlig Öland-Gotland), ellers i Europa I kalkeik-agnbøkeskog og antagelig også kalkbøkeskog.

    Det er per 2021 kjent et tyvetalls lokaliteter i Norge, sterkt konsentrert til Grenland og indre Oslofjord. Utbredelsen ellers i Europa er noe usikker på grunn av forveksling med andre arter i villsvinslørsoppgruppa. Arten har trolig en vid utbredelse i varme kalkområder.`,
    similarSpecies: `Arten kan lett skilles fra de andre artene i villsvinslørsoppgruppa på de store sporene (>10,5 um lange). Forøvrig skilles arten fra villsvinslørsopp Cortinarius aprinus på den fint innvokst trådet-marmorerte hattstrukturen og tynnere/mindre velum-rester.

    Fra glatt villsvinslørsopp Cortinarius hillieri skilles den på mangel på blåtoner.
    
    Den marmorerte villsvinslørsoppen er også generelt noe mer okergulbrun enn sine søstre. Med sine farger og innvokst trådete struktur kan denne også minne litt om tobelteslørsopp Cortinarius bivelus, men denne er knyttet til bjørk, og anløper ikke mørkebrunt i knollbasis.`,
  },
  {
    id: "102",
    name: "Mørknende edelslørsopp",
    latinName: "Cortinarius subbulliardioides",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Mørknende edelslørsopp er en nokså liten Telamonia-slørsopp som mørkner i stilk og kjøtt. Den minner om edellslørsopp, men mangler blått, og skilles for eksempel fra villsvinslørsopp på en mindre og mørkere, oftest hygrofan hatt (som skifter farge i tørt og fuktig vær). Arten er en åpenbart sørlig kalkart, som hittil er mest kjent fra Middelhavsområdet i Sør-Frankrike.`,
    characteristics: `Mørknende edelslørsopp er en av flere middelstore til relativt små, mørkebrune-gråbrune Telamonia-slørsopper i kalklindeskog. Flere av disse er ytterst sjeldne, og de er ikke lette å identifisere. Denne er karakterisert ved en nokså mørkt sjokoladebrun-rødbrun hatt, sjokoladebrune skiver, samt tydelig mørknende stilk og kjøtt.`,
    habitatAndPrevalence: `Etter nøye kartlegging av de vanskelige små til middelstore Telamonia-slørsoppene i kalklindeskog de seinere årene, inkludert DNA-sekvensering av de fleste innsamlinger, står vi fortsatt igjen med ganske mange arter med ytterst få forekomster. Disse kan meget vel være små, gamle rest-forekomster fra varmetida da lindeskogene var mer utbredt og disse sørlige artene antagelig var vanligere.

    Denne arten er per 2021 kun kjent fra to lokaliteter, som nærmest «ligger i hver sin ende» av kalklindeskogsområdet; Åsstranda NR på Eidangerhalvøya, Porsgrunn og Nes ved Holsfjorden/Tyrifjorden på Ringerike, begge i nokså rasmarkspreget kalklindeskog. Kanskje arten finnes kun på ytterst få, ytterligere lokaliteter, eller kanskje er den fortsatt noe mer oversett og mer utbredt i kalklindeskogen. Arten er ellers kjent i hovedsak fra eviggrønne eikeskoger i Middelhavsområdet i Sør-Frankrike.`,
    similarSpecies: `Mørknende edelslørsopp forveksles nok lettest med edelslørsopp Cortinarius serratissimus, men denne har tydelige blåtoner som ung, og er dessuten langt vanligere.

    Villsvinslørsoppene mørkner, og kan likne, men disse er alle større, mer kjøttfulle, og gjerne med en ikke-hygrofan hatt.`,
  },
  {
    id: "103",
    name: "Pusleslørsopp",
    latinName: "Cortinarius subtilis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "DD",
    description: `Pusleslørsopp er en ganske anonym, liten art, derav navnet. Den er kjennetegnet ved små, rødbrune fruktlegemer, stilk med noe tilspisset basis, små, fint vortete sporer og voksested i kalklindeskog.`,
    characteristics: `Hatten er 1–3 cm, butt til spisst kjegleformet, senere utbredt–puklet. Den har rester av fibrøst velum på unge individer, men blir senere helt glatt. Videre er hatten hygrofan, i fuktig tilstand mørkt rødbrun, og noe lysere mot kanten, hvor den også kan være fint gjennomskinnelig stripet ytterst. Den blekner ved uttørring, og er først tofarget utover fra sentrum og senere også med radiære, blekere striper mot kanten. I en overgangsfase er den livlig oransjebrun omkring sentrum, til slutt blir hele hatten blekt okerfarget.

    Skivene er middels tette, lyst okerbrune, og senere mørkere rustbrune. Stilken er 3–6,5 cm lang og 0,2–0,5 cm bred, jevntykk, ofte med noe tilspisset basis. Den er ofte buet og vridd, med sparsomt dekke av bleke til okerbleke trådformete velumrester, som kan danne svake ringsoner. Stilkfargen er blek med okerskjær på unge individer, senere blir den blekbrun med kjøttfarget skjær, til sist mer rødbrun, iallfall ved håndtering. Stilkbasis har hvit mycelfilt. Kjøttet er blekt i fargen, med brunt til kjøttfarget skjær. Fruktlegemene har ingen spesiell lukt. Sporene er 7–8,5 x 4–5 µm, mandelformete til noe ellipsoide, og svakt, men tett vortet.
    
    Pusleslørsopp er liten og uanselig, og vokser i tørkeutsatt kalkedellauvskog, så den opptrer nok derfor oftest i tørr tilstand, der hatten er avbleket okerfarget, og arten ikke så lett å kjenne igjen. Det er derfor kanskje ikke så rart at den er lite kjent og trolig mye oversett. Det er likevel bemerkelsesverdig at pusleslørsopp ikke ble beskrevet før 2015, fra et norsk funnsted.
    
    Det kan hende at dette er en art som svært sjelden danner fruktlegemer, det vil si at den i tilfelle stort sett bare lever et skjult liv nede i bakken i form av mycel (sopptråder). Fruktlegemer, som vi er avhengige av for å beskrive og gjenkjenne arten, er per 2021 bare kjent fra ett eneste funn – i kalklindeskog på Løkeneshalvøya i Asker (Akershus). Man kan si at dette funnet gav arten «et ansikt». Før dette, med bare DNA-analyser fra jordprøver å forholde seg til, var det nemlig ingen som hadde en anelse om hvordan denne arten så ut.`,
    habitatAndPrevalence: `Fruktlegeme-funnet av pusleslørsopp ble altså gjort i kalklindeskog, under lind og hassel (sommereik og bjørk er også mulige mykorrhizapartnere, da disse treslagene vokste noen meter lenger unna på lokaliteten.) Funnet var en samling på omtrent 20 fruktlegemer, som vokste i bladstrø blant liljekonvall, blåveis, leddved og ormetelg. Ellers er pusleslørsopp blitt identifisert fra mykorrhizaprøver (DNA) fire steder i Mellom-Europa fra kalkbøkeskog, og dels bøk-edelgranskog; tre av dem var prøver av bøke-ektomykorrhiza og én var edelgran-ektomykorrhiza. Dette synes altså å være en varmekjær art som kan danne mykorrhiza med flere ulike treslag, men som er avhengig av kalkholdig grunn.

    De fire mellomeuropeiske funnene er fra henholdsvis Slovenia (to funn), Nord-Italia og Frankrike (Paris-området). Disse spredte funnene fra et stort geografisk område, kombinert med et anonymt utseende og små, uanselige fruktlegemer, indikerer at det her kan dreie seg om en art med vid utbredelse, som kanskje ikke er så uvanlig i sørligere deler av Europa.`,
    similarSpecies: `Med hensyn til størrelse, farge og voksested, er nok klart nærmeste forvekslingsmulighet for denne arten stripeslørsopp-gruppen (Cortinarius puellaris-gruppen). Disse har imidlertid en mer utpreget mørknende stilk og mye sterkere vortete, nesten piggete sporer. Det er også en viss likhet med artene i gruppene omkring hjorteslørsopp og rådyrslørsopp, men dette er som regel klart større arter enn pusleslørsopp.`,
  },
  {
    id: "104",
    name: "Dvergvinslørsopp",
    latinName: "Cortinarius umbrinobellus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "DD",
    description: `Dvergvinslørsopp er en svartbrun, liten art med fiolett stilktopp, og velumrester som med tiden får rosa til vinrød farge.`,
    characteristics: `Hatten er 0,5–1,5 cm, kjegleformet til halvkuleformet, senere utbredt til puklet. Den er hygrofan, og som fuktig blir den svartbrun. Skivene er middels tette og mørkt rødbrune. Stilken er 2,5–4,5 cm lang og 0,2­–0,4 cm bred, jevntykk, og blek med fiolettskjær øverst. Velumrestene er først hvite, men blir etter hvert rosa til vinrøde av farge. Arten har ingen spesiell lukt.

    Sporene er 7,3–8,8 x 4,8–5,4 µm, ellipsoide, og middels til sterkt vortet; sterkest i spissen, det vil si lengst unna festepunktet.`,
    habitatAndPrevalence: `Arten er per 2021 kun registrert fra Gjøvik og Oslo her til lands. Ellers er den på verdensbasis bare kjent fra Öland, der den er rapportert fra moldjord og assosiert med hassel eller eik.`,
    similarSpecies: `Med så få funn av arten totalt har vi foreløpig begrenset erfaring med dens karakterer og variasjon, men den arten som kan virke å være nærmest i utseende er Cortinarius praestigiosus, som har purpurfarget stilktopp og rødfarget velum.`,
  },
  {
    id: "105",
    name: "Svartnende slørsopp",
    latinName: "Cortinarius uraceus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "LC",
    description: `Svartnende slørsopp vokser i rik barskog, og gjenkjennes på gråaktig, sparsomt velum med grønnskjær, og fruktlegemer med en metallisk glans.`,
    characteristics: `Dette er en mørkebrun til sjokoladebrun art, som ved første øyekast kan se ut som en spinkel mørkebrun slørsopp Cortinarius brunneus som har mistet velumet. Den kan også likne tyttebærslørsopp Cortinarius glandicolor. Ved nærmere øyesyn viser det seg imidlertid at svartnende slørsopp har to helt spesielle karakterer, som den deler med ravneslørsopp Cortinarius coracis; fruktlegemene har nemlig et metallglinsende skjær, og det svært sparsomme velumet er gråaktig med grønnskjær.

    Hatten er 3–6,5 cm bred, hvelvet til butt kjegleformet og senere utbredt til puklet. Kanten er stripet inn til omtrent en tredel mot sentrum, og den er sterkt hygrofan. Skivene er middels tette, og av samme farge som hatten. Stilken er 6–10 cm lang og 4–9 cm bred, jevntykk, eventuelt noe oppsvulmet ved basis, og langsfibret. Videre er den grålig blek med et grønnlig skjær, særlig i øvre del. Kjøttet er mørkebrunt, og lukten er ubetydelig.
    
    Sporene er 8,5–9,5 x 5–5,5 µm, mørke og mandelformete, og middels til relativt sterkt vortet, særlig i spissen; det vil si fjernest fra festepunktet.`,
    habitatAndPrevalence: `Svartnende slørsopp er næringskrevende og en typisk kalkart, som først og fremst vokser i kalkgranskog og ulike typer kalkfuruskog, samt i de rikeste sandfuruskogene. Den kan også finnes i mer ordinær lågurtgranskog. Den har en relativt vid utbredelse både i det geologisk rike Oslofeltet og i kalkområdene i Nord-Trøndelag (Steinkjer-Snåsa-området), men har også en del funn fra rikere barskoger i indre dalstrøk på Østlandet.`,
    similarSpecies: `Bortsett fra den mer overflatiske likheten med arter i seksjon Brunnei, er den mest nærliggende forvekslingsarten til svartnende slørsopp ravneslørsopp Cortinarius coracis, som morfologisk gjenkjennes ved å være mer kjøttfull og gjennomskinnelig stripet bare ytterst i hattkanten. Ravneslørsopp kan også ha mer fjernstilte skiver og et snev av reddiklukt, men viktigst; klart større sporer, som er svært sterkt vortet; særlig i spissen, fjernest fra festepunktet.

    En annen svært nærstående og kanskje ikke morfologisk skillbar art er Cortinarius rigidipes, som hittil ikke er funnet i Norden. Morfologisk nært står også den nylig beskrevne svartnende løvslørsopp Cortinarius nodosisporus, som vokser i edellauvskog og ellers skilles på sporekarakterer.`,
  },
  {
    id: "106",
    name: "Sølvslørsopp",
    latinName: "Cortinarius urbicus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "LC",
    description: `Sølvslørsopp er en ganske karakteristisk Telamonia-slørsopp; der unge individer har en hvitaktig eller sølvhvit hatt, som med tiden blir (lyst) okerbrun.`,
    characteristics: `Sølvslørsopp kjennetegnes på den først hvitaktige eller sølvhvite hatten. Denne fargen skyldes silkehvite, fine overflatefibre. Etter hvert skinner en noe mørkere farge flekkvis igjennom, og tilslutt er hele hatten mer anonymt okerbrun-aktig. Skivene på unge individer er lyst okerbrune, mens stilken er silkehvit og kjøttet lysebrunt eller korkbrunt.`,
    habitatAndPrevalence: `Sølvslørsopp antas å ha omtrent like mange forekomster utenfor som innenfor kalklindeskog, og er således i grenseland for å regnes som en kalklindeskogsart. I kalklindeskogen opptrer den ofte i litt fattigere utforminger, og gjerne i litt grasrike kantsoner.

    Ellers opptrer den mest i kalkrik blandingsskog med bjørk og hassel, og i kalkbarskog med bjørk. Den er per 2021 kjent fra et femtitalls forekomster.`,
    similarSpecies: `Sølvslørsoppen kan minne om villsvinslørsopp Cortinarius aprinus, som også er hvit som ung. Men sistnevnte er mer fibret (på grunn av tykt velum/slørrester), og når disse overflatefibrene forsvinner blir hatten mørkebrun. Villsvinslørsopp er også mørkere brun i kjøttet, blir flekkvis svartbrun på stilken, og har dessuten større sporer.`,
  },
  {
    id: "107",
    name: "Fiolett stislørsopp",
    latinName: "Cortinarius violilamellatus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Cortinariaceae",
      genus: "Slørsopper",
      subgenus: "Telamonia",
    },
    riskLevel: "VU",
    description: `Denne arten er én av mange som hører til i gruppen rundt den vanlige arten pelargoniumslørsopp Cortinarius flexipes; det vil si små, mørkebrune arter med rikelig beltedannende velum på stilken, og, som hos sistnevnte, ofte pelargoniumliknende lukt.`,
    characteristics: `Hatten er 0,7–2,5 cm, kjegleformet eller klokkeformet, senere utbredt til puklet. Den er sterkt fibret til finskjellet/blekt velumskjellet, senere glatt i midtre deler. Videre er den hygrofan; mørkebrun som fuktig og lyst okergul som tørr. Skivene er middels tette, på unge individer er de lyst gråbrune til gråfiolette.

    Stilken (1,5–5 x 0,2–0,5 cm) er noe utvidet i basis, med rikelige gulbleke velumrester, som fortoner seg som ett eller flere skrå belter eller skjellaktige rester. Den er gulbrun, men kan ha fiolettskjær i øvre del, og blir etter hvert svartbrun ved basis. Kjøttet er ofte hult og lukten er svak eller tydelig av pelargonium. Skiveeggen kan ha rikelig med klubbeformete sterilceller.
    
    Sporene er 9–11 x 4–5 µm, smalt ellipsoide til sylindriske, og svakt vortete.`,
    habitatAndPrevalence: `Denne arten vokser i sandfuruskog, og ofte i sti eller i skogsveikanter. Der den vokser, er det gjerne mye av den, og den er ofte knippevoksende. Den er i all hovedsak kjent fra furumoer på Østlandet.`,
    similarSpecies: `Cortinarius flexipes-gruppen, som denne arten tilhører, er vanskelig å dele opp i distinkte enheter (alle fruktlegemene er små og brune), og den er dermed ikke fullt utredet. Mange arter har pelargoniumlukt. Fiolett stislørsopp har lange, smale sporer, men dét er en karakter som deles med mange andre slørsopper i fattig furuskog. Kanskje mest lik og med liknende sporer er Cortinarius diasemospermus var. leptosporus, men denne har nesten glatt hatt.`,
  },
  {
    id: "108",
    name: "Broket korallsopp",
    latinName: "Ramaria bataillei",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "EN",
    description: `Broket korallsopp er en vakker art, karakterisert av den rosa til oransjerøde eller rustrøde sonen med flekker øverst på foten og på de nederste greinvinklene, samt av fargeforandring ved trykk og brudd til mørke, lillabrune til purpurbrune farger.`,
    characteristics: `Greinene er etter hvert langstrakte og parallelt oppstående. Fargen er i begynnelsen blekgul, snart strå- til beigegul, med alderen mer gråbrun. Vanligvis utvikler det seg en dypt rosa til oransjerød fargesone eller rustrøde flekker øverst på foten, og særlig ved greinbasis, der fargen kan bli sterkt rød, muligens som følge av en reaksjon med luft. Også ellers på soppen kan det utvikles et lakserosa skjær. Ved håndtering endres fargen på hele fruktlegemet til en purpurbrun/vinbrun til nesten svart farge. Ved avbrekking blir kjøttet mørkebrunt. Arten har ingen spesiell lukt, men smaken er bitter.

    Sporene er 12,5–14,5 x 4,5–5,5 µm og uregelmessig boletoide. De er ganske sterkt vortet. Vortene er ikke brede, men høye, og de er ikke i rader. De har gulaktig, kornet innhold. Hyfene har bøyler. Basalmycelhyfene har nåleformete krystaller.`,
    habitatAndPrevalence: `Broket korallsopp er svært sjelden i Norge, med kun noen få funn i eike- og bøkeskog. I Sverige er den bare kjent fra bøkeskog i Skåne, og den er ikke kjent fra Finland. Arten er jevnt over sjelden i hele Europa.

    Natur i Norge (kartleggingsenheter): T4-C-2, T4-C-3, T4-C-6, T4-C-7. Funnet i lågurtskog med eik og svak lågurtskog med bøk.`,
    similarSpecies: `Broket korallsopp er karakteristisk med sin rosarøde sone med flekker og sterkt mørknende kjøtt. Denne sistnevnte karakteren er også typisk for mørknende korallsopp, dens nærmeste slektning. Begge artene har rikelig med basalmycel i fotbasis, som en stor mengde strø og mose fester seg til. Mørknende korallsopp skilles likevel lett fra broket korallsopp på farger og økologi og at førstnevnte er en barskogsart.`,
  },
  {
    id: "109",
    name: "Kjempekorallsopp",
    latinName: "Ramaria boreimaxima",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "",
    description: `Som utvokst og velutviklet er kjempekorallsopp svært karakteristisk med sin størrelse og farge, som raskt forandrer seg fra oransje til mer beigebrun. Den skiller seg også ut på voksested, ettersom den mest typisk vokser i sandfuruskog eller furudominert skog på morenegrunn.`,
    characteristics: `Fruktlegemene er svære; opptil 30 cm høye og 25 cm brede, blomkål-liknende, særlig som unge, og strekker seg som et svært tett greinverk, der greinspissene er smale og tilspisset. Som ung er soppen oransjefarget, men endrer snart farge til mer beigebrun, noen ganger med laksefarget skjær. Foten er kraftig og hvit. Kjøttet er hvitt, i greinspisser blekt oransjebrunt. Lukten er svak og smaken er mild, om enn litt bitter med alder.

    Sporene er 9,7–12,3 x 4–4,8 μm, sylindriske til smalt tåreformete, med små og lave vorter, som for det meste sitter i ujevne rader. Basidier og tramahyfer har bøyler; hyfene i basalmycelet er relativt brede og glatte, og mangler både krystaller og slimlag, men har for det meste bøyler.`,
    habitatAndPrevalence: `Kjempekorallsopp er særlig utbredt i sandfuruskog, men også i furudominert skog på grovere morene. En sjelden gang finnes den i berglendt furuskog. Den er også funnet i grandominert skog. I Norge synes den å være en sørøstlig art, men den er vanligere i Sverige og Finland, der den også er funnet langt mot nord.

    Natur i Norge (kartleggingsenheter): Det er foreløpig uklart hvilken økologisk spennvidde arten har. Det er muligens et optimum i T4-C-5 og T4-C-6. Trolig også i T4-C-2 og T4-C-10 og antakelig også på lågurttrinnet T4-C-3, T4-C-7, T4-C-11.`,
    similarSpecies: `Kjempekorallsopp er en nylig beskrevet, tilsynelatende boreal art (Kytövuori & Toivonen 2014). Arten kan likne både stor korallsopp og jodkorallsopp, men disse har mer rent gule farger som unge. Stor korallsopp har annerledes, sterkt vortete sporer og foretrekker rikere skogtyper, og er dessuten en mer sørlig art. Jodkorallsopp kan vokse i liknende habitater som kjempekorallsopp, men er vanligvis mindre i størrelsen, med mindre, mer tilspisset fot, samt hygrofant-marmorert fotkjøtt som blir brunaktig ved tørking. Jodkorallsopp har dessuten en karakteristisk safran- eller jodliknende lukt, og sporer med noe annerledes sylindrisk form, som er enda lavere vortet (begge har så svake vorter at det kan være vanskelig å oppdage i vanlig lysmikroskop). Jodkorallsopp mangler for det meste bøyler i basalmycelhyfene, som kan være dekket med få flate krystaller.

    Kjempekorallsopp har også (særlig i svensk litteratur) blitt kalt Ramaria magnipes, men dette navnet tilhører en amerikansk art i R. flava-gruppen. Kjempekorallsopp synes å ha en genetisk isolert posisjon blant de mykorrhiza-dannende korallsoppene.`,
  },
  {
    id: "110",
    name: "Rødtuppsopp",
    latinName: "Ramaria botrytis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "",
    description: `Rødtuppsopp er karakteristisk med sine gråbleke fruktlegemer med purpurfargete til rosa greinspisser i ung tilstand, og sine ribbete sporer. Det har imidlertid vist seg at den tidligere klassiske og lett kjennelige arten Ramaria botrytis faktisk er et kompleks bestående av flere arter, som sikrest skilles fra hverandre ved spore- og basalmycelkarakterer. Også resultatet av en amyloid reaksjon i fotkjøttet er forskjellig mellom artene. Vi kjenner (per 2019) fem arter i R. botrytis-gruppen fra Norge; her beskrives den «originale» rødtuppsoppen.`,
    characteristics: `Fruktlegemene er middels store til store, og unge individer har purpurrøde til lillarosa greinspisser som snart blekner, slik at fruktlegemene blir gråbleke over det hele, noen ganger med vinrøde flekker. Gamle fruktlegemer får et beigeoker skjær fra modne sporer som dekker greinene. Foten er relativt kort og fotkjøttet er knapt/svakt amyloid. 

    Sporene er store; 12,2–17,2 x 4,5–6,2 μm, boletoide, og med sterk tilspissing i enden. De er sterkt stripete i form av langsgående, noe spiraliserte rygger. Tramahyfene har bøyler. Basalmycelhyfene mangler slimlag og mesteparten av dem (særlig de ytterste) mangler bøyler.`,
    habitatAndPrevalence: `Rødtuppsopp er en typisk art for boreonemorale edellauvskoger, men også for urterik furuskog – forekomster i sistnevnte skogtype er særlig kjent fra indre fjordstrøk på Nordvestlandet. I Sør-Norge er arten oftest funnet i skog med eik og/eller lind, men den forekommer også i ren bøkeskog. Den er også utbredt i sørlige deler av Sverige, mens den er svært sjelden i Finland. Økologi og utbredelse er en del overlappende med den vanligere stor korallsopp, som også vokser i rik, grandominert skog.`,
    similarSpecies: `Ramaria botrytis skiller seg fra andre arter i rødtuppsopp-gruppen med sine store og veldig sterkt stripete sporer med tydelig tilspissing i enden. Ramaria botrytis «coniferous» har noe mindre sporer, med avrundet endeparti og med smalere, tettere og enda mer spiraliserte rygger. Den har også en mer nordlig og kontinental utbredelse og vokser kun i barskog (både med gran og furu). Ramaria rubripermanens sensu Christan har mye smalere og mindre sporer enn begge de to andre artene.

    Det fins enda en sjelden, nylig beskrevet korallsoppart i Norge; Ramaria parabotrytis, på norsk kalt «granrødtuppsopp». Arten kalles R. rubrievanescens i Christans Ramaria-monografi fra 2008. Denne har hittil blitt påvist fra Østlandsområdet; Hadeland og Nedre Buskerud, i kalkgranskog, ved hjelp av DNA-resultater. Foreløpig vet vi for lite om mulige morfologiske forskjeller mellom denne og R. botrytis «coniferous».`,
  },
  {
    id: "111",
    name: "Taigarødtuppsopp",
    latinName: "Ramaria botrytis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "",
    description: `Arten beskrevet her ble tidligere plassert under navnet rødtuppsopp Ramaria botrytis. Dette har imidlertid vist seg å være et kompleks av flere arter, som sikrest skilles ved spore- og basalmycelkarakterer. Ramaria botrytis «coniferous» er, som arbeidsnavnet sier, en boreal barskogsart. Den ble kalt Ramaria aff. rubrievanescens i en mellomperiode, og går også tidvis under navnet Ramaria septentrionalis (ined.). På norsk kalles den «taigarødtuppsopp».`,
    characteristics: `Fruktlegemene er store, med tykk og kraftig fot. Som unge har de dypt purpur- til vinrøde greinspisser, men denne fargen blekner etter hvert, og fruktlegemene blir gråbleke over det hele. Noen eksemplarer får mer vedvarende vinrøde flekker ved skade.

    Sporene er 12–16 x 5–6,3 μm, boletoide med avrundet endeparti, ganske sterkt stripet med langsgående, spiraliserte ribber og avlange vorter. Ornamenteringen er tydelig svakere enn hos den klassiske rødtuppsoppen Ramaria botrytis s.str. Hyfene, inkludert i basalmycel, har bøyler, og basalmycelhyfene er dekket av et tynt gelatinøst lag.`,
    habitatAndPrevalence: `Norske funn av denne korallsoppen er hovedsakelig fra kalkrik skog dominert av gran, og med spredte forekomster innenfor granas naturlige utbredelsesområde, men arten synes å være mer vanlig i nordlige områder (Midt-Norge til Nordland). Det er en kontinental art i Fennoskandia, og den er mer vanlig i Sverige (men ikke funnet i de sørligste deler) og Finland, og har en større økologisk spennvidde der; fra fuktige og rike granskoger til tørre sandfuruskoger.

    Natur i Norge (kartleggingsenheter): T4-C-3, T4-C-4, T4-C-7, T4-C-8. Arten synes å være knyttet til kalkskog (T4-C-4 og T4-C-8) i Sør-Norge.`,
    similarSpecies: `Økologisk skilles denne arten fra Ramaria botrytis s.str. på at Ramaria botrytis «coniferous» er strengt knyttet til barskog og har en mer nordlig, kontinental utbredelse. Morfologisk skiller den seg ut ved sine bredere og kortere sporer, som har mer avrundet endeparti, svakere ornamentering og mer spiralisert striping enn hos R. botrytis s.str. Ribbene er lavere, smalere og tettere. Ramaria rubripermanens sensu Christan skiller seg fra barskogs-rødtuppsoppen ved å ha mye smalere og mindre sporer.
    
    Det fins enda en sjelden, nylig beskrevet korallsoppart i Norge; Ramaria parabotrytis, på norsk kalt «granrødtuppsopp». Arten kalles R. rubrievanescens i Christans Ramaria-monografi fra 2008. Denne har hittil blitt påvist fra Østlandsområdet, Hadeland og Nedre Buskerud i kalkgranskog, ved hjelp av DNA-analyser. Foreløpig vet vi for lite om morfologiske forskjeller mellom denne og R. botrytis «coniferous».`,
  },
  {
    id: "112",
    name: "Gullkorallsopp",
    latinName: "Ramaria brunneicontusa",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Gullkorallsopp er kanskje den vakreste i hele korallsoppslekta. Med sine knall oransje greinspisser som lyser opp skogbunnen i kalkrik granskog, der den kommer opp av mosedekket, er dette en klassiker! Nedover greinene og øverst på foten er den lysende gyllengul. Arten kan opptre i store forekomster der det er gjenværende gammelskog innenfor utbredelsesområdet dens.`,
    characteristics: `Fruktlegemene er rikt forgreinet, men først relativt høyt oppe. Greinene er ofte ganske rett oppadstigende og samlet i små penselliknende knipper, vanligvis robuste. Fruktlegemene er ofte samlet i store klynger som kan danne rader og hekseringer. Greinendene er som unge sterkt oransje, men blekner snart til livlig gule. Foten er først livlig sitrongul, senere blekgul over bakkenivå (gult «magebelte»). Kjøttet er eggeplommegult i greinendene, ellers hvitt. Lukten er behagelig og maisliknende ved gjennomskjæring.

    Sporene er 12–14,5 x 4,8–5,7 μm, smalt ellipsoide til boletoide, grovt vortete, og vortene sitter ikke i rader. Hyfene har bøyler. Basalmycelhyfene er for det meste uten bøyler og uten slim eller krystaller, men man ser ofte små slimdråper rundt hyfene. Helt i fotbasis finnes også noen hyfer som er dekket av store krystaller.`,
    habitatAndPrevalence: `De aller fleste funnene av gullkorallsopp er gjort i Oslofeltet. Arten viser liknende utbredelse som fiolgubbe Gomphus clavatus, men den framtrer som noe mindre kalkkrevende enn denne og arter som Ramaria fennica og R. cf. subtilis. Den er nesten bare funnet i gammel granskog som ikke er resultat av moderne flatehogst. I et mindre område på Hadelands østås i Lunner, der flere populasjoner er fulgt gjennom 30 år, er det registrert en markant nedgang etter hvert som de fleste gammelskoger er blitt flatehogd. Funn på sørlandskysten representerer en sørlig utpost. I Sverige er arten utbredt i sørlige/sentrale kalkområder, mens den fortsatt ikke er funnet i Finland.`,
    similarSpecies: `Arten er lett gjenkjennelig, iallfall som ung, på farge, størrelse/vekstform og store og grovt ornamenterte sporer, samt tilstedeværelse av bøyler. Den har vært kjent i en lengre periode – delvis under navnet «aurea», et svært beskrivende navn – og dels under navnet Ramaria largentii (jf. Petersen 1997). Navnet R. aurea går helt tilbake til Schaeffer (1763), som samlet eksemplarer i Regensburg-området i Bayern. Det er sannsynlig at Fries´ sanksjonerte beskrivelse av R. aurea representerer denne lauvskogsarten, siden noen liknende art i lauvskog ikke er funnet i Norden.
    
    Navnet Ramaria brunneicontusa representerer utvilsomt den aktuelle arten (jf. DNA-studier, Helsinki), og vi har derfor valgt å bruke dette navnet. Ramaria largentii, derimot, er en amerikansk art som representerer et annet, men nærstående (utseendemessig og genetisk) takson.`,
  },
  {
    id: "113",
    name: "Sandkorallsopp",
    latinName: "Ramaria eosanguinea",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Sandkorallsopp (tidligere jodkorallsopp) er gul og tilsynelatende anonym, men sammen med gul korallsopp Ramaria safraniolens deler den viktige diagnostiske karakterer, som for eksempel tilspisset, glatt fot, sterk og karakteristisk lukt (særlig i fot), samt hygrofant eller marmorert kjøtt.`,
    characteristics: `Greinene er jevnfargete og relativt sterkt gule, med sitrongult skjær på unge individer (minner om sitronkorallsopp Ramaria gypsea). Fargen er aldri varmt gul til oransje, og det er sjelden lakserosa skjær på de øverste greinene. Dermed utelukkes mange alternativer til forvekslingsarter. Det hygrofane eller marmorerte kjøttet blir rustbrunt ved tørking. Lukten er karakteristisk og foreslått assosiert med safran, medisin, jodoform eller jordkjeller. Sandkorallsopp har stor likhet med gul korallsopp R. safraniolens.

    Sporene er 9,5–11,8 x 4–4,5 μm, avlange til sylindriske og svakt ornamenterte med svært lave, noe utdratte vorter i uklare rader (sett i overflateperspektiv), som virker nesten glatte i profil. Hyfene har bøyler. Basalmycelet er delvis dekket av tynne krystaller, de fleste skillevegger er uten bøyler. Hyfeendene er ofte spydspiss-aktig oppsvulmet.`,
    habitatAndPrevalence: `Sandkorallsopp er typisk i relativt næringsfattige sandfuruskoger, men også i lågurt- og kalkfuruskog og i lågurtgranskog. Den er vidt utbredt i hele Fennoskandia, men sjelden i de sørligste delene av Norge og Sverige. Den synes å ha størst økologisk spennvidde i våre naboland. Arten ser ut til å være sjelden i Mellom-Europa (skjønt den er opprinnelig beskrevet fra Sveits), og synes altså å ha sitt tyngdepunkt i det boreale Nord-Europa.
    
    Natur i Norge (kartleggingsenheter): T4-C-2, T4-C-3, T4-C-4, T4-C-6.T4-C-7, T4-C-8, T4-C-10, T4-C-11, T4-C-12 og muligens også T4-C-5 og T4-C-9. Det vil si at arten finnes i de fleste grunntyper i gran- og furuskog.`,
    similarSpecies: `Arten er relativt enkel å identifisere til Ramaria flava-gruppen ved de avlange, sylindriske, svakt vortete sporene og ved flate krystaller på basalmycelhyfene. Norske arter i flava-gruppen har i tillegg karakteristisk lukt og marmorert kjøtt. Fra gul korallsopp skiller sandkorallsopp seg ut med sin mer nordlige utbredelse og bredere økologi. I det overlappende utbredelsesområdet mellom artene i lavere/sørligere høydesoner er imidlertid artsbestemmelse vanskeligere. Vanligvis er sporene til sandkorallsopp mindre, smalere og svakere ornamenterte enn hos gul korallsopp, og basalmycelet har færre krystaller. Sammen med sitronkorallsopp er disse artene dem som trolig oftest har vært kalt R. flava i nordisk litteratur. Unge individer av sandkorallsopp kan, som nevnt, minne om sitronkorallsopp i fargen.`,
  },
  {
    id: "114",
    name: "Lakserosa korallsopp",
    latinName: "Ramaria fagetorum",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "EN",
    description: `Lakserosa korallsopp er en liten til mellomstor art som karakteriseres ved sine sterke, vakre lakserøde til vinrøde farger og lyst gule greinspisser på helt unge individer, som snart blekner til okerfarget med svakt rosa skjær. Fruktlegemene vokser ofte enkeltvis.`,
    characteristics: `Fruktlegemene er relativt små til middels store, ofte slanke. Fargen er sterkt rosarød (lakserosa til vinrød), med gule greinspisser/tupper som helt ung. Senere blekner fargen til gråoker med rosaskjær. Også kjøttet er kraftig rosarødt på unge eksemplarer. Arten har ingen spesiell lukt.

    Sporene er 8,5–10(–10,5) x (3–)3,5–4 μm, smalt mandel- til spoleformete, tydelig vortete, og vortene er utdratt og danner rader. Hyfene mangler bøyler.`,
    habitatAndPrevalence: `Lakserosa korallsopp er meget sjelden og strengt knyttet til edellauvskog. I hovedsak finnes den i rik lågurt-(eik-)lindeskog i kjerneområdet i Aust-Agder. Det er en sørlig art, og andre funn er også knyttet til kystnære lokaliteter. I Sverige er den en sørlig bøkeskogsart. Det er ingen funn fra Finland.`,
    similarSpecies: `Når rødfargene blekner og forsvinner, kan lakserosa korallsopp minne om giftkorallsopp, som er blekt lakserosa, og som opptrer i samme habitat. Sporene på lakserosa korallsopp er imidlertid mindre og smalere enn på giftkorallsopp, og fruktlegemene er også mindre. Christan (2008) bruker navnet R. subbotrytis på vår lakserosa korallsopp, for morfologien stemmer, men holotypen for R. subbotrytis er amerikansk (fra North Carolina – DNA-sekvensering av denne ble mislykket), og bare noen få arter fra østlige Nord-Amerika har vist seg å være genetisk identiske eller svært nærstående med europeiske Ramaria-arter. Dermed er det usikkert om navnet R. subbotrytis kan brukes på arten vi kaller R. fagetorum. Lakserosa korallsopp ble først rapportert fra Norge av Dahl (1999) og Brandrud m. fl. (2000).`,
  },
  {
    id: "115",
    name: "Fiolkorallsopp",
    latinName: "Ramaria fennica",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "EN",
    description: `Denne arten, med et vakkert fiolettfarget belte i nedre del, er umiddelbart gjenkjennbar om man befinner seg i en kalkrik barskog uten innslag av edle lauvtrær i form av eik eller bøk. Er det eik eller bøk i nærheten kan nemlig den nærstående Ramaria fumigata også finne på å dukke opp.`,
    characteristics: `Fruktlegemene er relativt små til middels store, ofte slanke, men forekommer typisk i store klynger og hekseringer. Fargen er leirgråbrun med noe olivenskjær. På unge individer er fargen karakteristisk fiolett, à la fiolgubbe Gomphus clavatus, på stamme og i nedre del av greiner, men ved eksponering for luft forsvinner fiolettfargen snart. Flekker av fiolett kan henge igjen på foten der fruktlegemet er beskyttet for eksempel av mose. Greinene er brungrålige, leirfargete til olivengrå, og greinvinklene er u-formete. Fotbasisen er rund. Kjøttet er hvitt.

    Sporene er 9–11 x 4,5–5 μm, smalt tåreformete og middels vortete. Vortene er utdratt, men sitter ikke i rader. Hyfene har bøyler, noe som også gjelder basalmycelet, der hyfene for det meste er glatte, men det finnes også en del basalmycelhyfer som er dekket med krystaller.`,
    habitatAndPrevalence: `Dette er en sjelden og strengt næringskrevende art som vokser i kalklågurtgranskog og bærlyng-kalklågurtskog. Kjerneområdet er i granskog (ofte på lokaliteter med fiolgubbe), på kambrosiluriske bergarter i området Indre Oslofjord til Mjøsa, men den er også funnet på kalkrik grunn i Nord-Trøndelag. I Sverige er arten funnet i kalkområder nord til Jemtland. Fra Finland er det bare rapportert noen få funn helt i sør.

    Natur i Norge (kartleggingsenheter): T4-C-4, T4-C-8 og muligens T4-C-12. Det vil si at arten finnes i kalklågurtskog med gran og også i skog med både gran og furu.`,
    similarSpecies: `Fiolkorallsopp er karakteristisk med sin spesielle fiolettfarge som ung. Den kan vanskelig forveksles med noen annen art i barskog, men har en dobbeltgjenger i eik- og bøkeskog, Ramaria fumigata sensu auct. eur. (se denne), som har enda sterkere lilla-fiolette farger som helt ung og noe lengre/smalere sporer. De to artene er genetisk klart atskilt. Fiolkorallsopp har merkelig nok vært blandet sammen med mørknende korallsopp i Mellom-Europa (jf. Christan som forklarer dette i sin Ramaria-monografi 2008), men sistnevnte har svært annerledes karakterer. Det er beskrevet flere varieteter under navnet R. fennica fra Mellom- og Sør-Europa, og noen av disse kan vise seg å være gode arter.
    
    Fiolkorallsopp ble først funnet i Norge i Gran i 1997. En angivelse fra Ringerike (Brandrud 1997) synes å være basert på gammelt og feilbestemt materiale. Arten ble første gang korrekt publisert i rødlistesammenheng (Brandrud m.fl. 2010a), noe som også gjelder for de fleste andre korallsopparter.`,
  },
  {
    id: "116",
    name: "Stor korallsopp",
    latinName: "Ramaria flavescens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Stor korallsopp er en art med livlige gulfarger (som flere andre korallsopper har). Den kjennes på sine svært kraftige fruktlegemer, med en særlig karakteristisk, tykk fot.`,
    characteristics: `Fruktlegemene er store til noen ganger svært kraftige, med en opptil 7–8 cm bred fot. Herfra vokser et antall rikt greinete, blomkål-liknende hoder. Fargen er livlig gul hos unge individer. Modne fruktlegemer har findelte, gule ytterste greiner, som står i kontrast til en lakserosa farge i partiet under greinspissene. Øverste del av foten, som er eksponert for sollys, har en blekere gul farge.

    Sporene er 9,5–11,5 x 4,3–5 μm, smalt ellipsoide til sylindriske eller svakt boletoide, og grovt vortete. Vortene er ikke ordnet i rader. Hyfene har bøyler. Med sin kraftige fot har arten rikelig med basalmycel. Hyfene her har for det meste bøyler; de er smale og glatte, uten slimlag eller krystaller.`,
    habitatAndPrevalence: `Dette er en sørlig og i all hovedsak boreonemoral art, men med ellers vid økologisk spennvidde. I urterike gran- og furuskoger synes den å være relativt vanlig i et ganske smalt kystbelte omkring Oslofjorden. I Sunnhordland er det funnet noen store forekomster i plantet granskog utenfor granas naturlige utbredelsesområde. Men stor korallsopp vokser også i lågurteikeskog og i kalkskog med lind og eik. På Østlandet er det også noen få forekomster et stykke innover i landet. I Sverige er arten utbredt og dels vanlig i sørlige deler. I Finland er den sjelden og kun angitt noen få steder helt i sør (Kotiranta m.fl. 2009).

    Natur i Norge (kartleggingsenheter): T4-C-3, T4-C-4, T4-C-7, T4-C-8, T4-C-10, T4-C-11. Arten finnes i lågurtskog og kalklågurtskog med gran, i bærlyng-lågurtskog og bærlyng-kalklågurtskog med gran og furu, i lyng-lågurtskog og lyng-kalklågurtskog med furu, i bærlyng-lågurtskog med eik og i lyng-lågurtskog med eik inkludert blandingsskog med eik, lind og hassel.`,
    similarSpecies: `Likhetspunkter kan gå i flere retninger; for det første mot middels store til store arter av korallsopper karakterisert ved sterkt oransje farger som unge, men som blekner med alder, for det andre mot den svært robuste kjempekorallsopp, som imidlertid avviker i farge, og som har annerledes, svakt vortete sporer og dessuten relativt brede hyfer og rikelig med store bøyler i basalmycelet. Gul korallsopp er fargemessig den arten som likner mest på stor korallsopp, men den har kileformet, glatt fot, karakteristisk lukt og sporer med lav ornamentering, samt basalmycel dekket med flate krystaller. Stor korallsopp ble funnet allerede på 1800-tallet av M.N. Blytt, og har nok tidligere blitt inkludert i den store samlesekken «Ramaria flava».`,
  },
  {
    id: "117",
    name: "Solkorallsopp",
    latinName: "Ramaria flavobrunnescens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Solkorallsopp er en ganske liten og tynnkjøttet, fargeglad art med nesten gjennomskinnelige greiner. Svært karakteristisk er de u-formete greinvinklene, som også sees i de kortspissete greintoppene.`,
    characteristics: `Fruktlegemene er relativt små og tynnkjøttete, med tynne greiner (kan minne om forgreiningsmønstret hos reinlav, med åpne, avrundete greinvinkler). Unge greiner er livlig gule til mer oransjegule, greinene er noe hygrofane, og stammen er livlig gul over bakkenivå. Kjøttet er hvitt, med gultone i ytre greiner. Lukten er behagelig, og noe maisaktig ved gjennomskjæring.

    Sporene er små, 8–9,5 x 3,5–4(–4,5) μm, (smalt) ellipsoide til sylindriske og tydelig vortete. Hyfene har bøyler.`,
    habitatAndPrevalence: `Dette er en edellauvskogsart; som vokser i relativt fattig til rik lågurteike-(-linde)skog, inkludert hagemarkskog, samt brattlendt, middels rik lind- og hasselskog på skredjord, enkelte funn stammer også fra middels rik bøkeskog. Kjerneområdene er langs kysten av Aust-Agder og langs Hardangerfjorden. Arten er kjent fra kyststrøk nord til Trøndelag. I Sverige er arten rapportert fra sørlige bøkeskoger (Söderberg 2005), og den forekommer også helt sør i Finland (jf. Kotiranta m. fl. 2009).`,
    similarSpecies: `Solkorallsopp er karakteristisk, og kan knapt forveksles med andre arter i sitt typiske habitat, lågurteikeskog eller rasmarklindeskog. Den har heller ingen genetisk svært nære slektninger i Nord-Europa. Stor korallsopp kan likne, men er mindre livlig gul og langt mer kraftig og kjøttfull. Kruskorallsopp har mer sprikende greiner og tupper og klebrig og gelatinøst kjøtt. Ramaria krieglsteineri kan også ha livlige gul(oransje)-farger, men skiller seg i forgreiningsmønsteret og på betydelig større (mer langsmale) sporer. De to sistnevnte har dessuten hyfer uten bøyler. Holotypen for R. flavobrunnescens er amerikansk (fra North Carolina – DNA-sekvensering av denne ble mislykket), men morfologien til vår europeiske art stemmer med denne. I Norge ble vi først kjent med solkorallsopp etter at den ble påvist av Ilkka Kytövuori under feltarbeid i Hardanger i 2005, og første norske angivelse er i Rødlista for arter fra 2010 (Brandrud m.fl. 2010a). Alt tidligere innsamlet materiale av arten har ligget under andre navn i herbariet (R. aurea, R. flava, m.m.).`,
  },
  {
    id: "118",
    name: "Giftkorallsopp",
    latinName: "Ramaria formosa",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Giftkorallsopp er en karakteristisk art som er kraftig, har tette, laksefargete greiner og lysgule greinspisser, som står i kontrast til hovedfargen. Med en blek til lys okerfarget fot får fruktlegemene preg av tre ulike farger, og de opptrer gjerne i store, mer eller mindre sammenvokste grupper.`,
    characteristics: `Fruktlegemene er kraftige, med tett sammentrykte greiner (gir ofte et kjegle- til pyramideformet utseende). Greinene er karakteristisk og ganske vedvarende tofarget til trefarget; med blekt gule greinspisser/tupper, lakserosa greiner og en mer okergul stamme. Fargene holder seg rimelig godt over tid. Kjøttet er hvitt, med en lakserosa sone nær overflata i greinene. Giftkorallsopp har ingen spesiell lukt, men svakt bitter smak.

    Sporene er 9,5–11,5 x 4,5–5,5 μm, ellipsoide til bredt ellipsoide. Iblant kan man se enkelte lange, spoleformete sporer (opptil 13 μm), ganske sterkt vortete. Hyfene er med eller av og til uten bøyler.`,
    habitatAndPrevalence: `Giftkorallsopp er strengt knyttet til edellauvtrær, hovedsakelig under eik, men på Vestlandet finnes den også under hassel. Den forekommer i tørr, ofte relativt fattig lågurt-eike(-linde)skog, gjerne i små brattheng på noe stabilisert, finkornet skredjord, med klart tyngdepunkt i eikeheier i kyststrøk av Aust-Agder og Telemark, der arten lokalt er en av de vanligste korallsoppene. Den er en av de få korallsoppene som også kan vokse i ganske fattige skogtyper. Den er funnet spredt på Vestlandet, og er sjelden og sørlig også i Sverige. Giftkorallsopp er ikke funnet i Finland.`,
    similarSpecies: `Arten kan i eikeskogene neppe forveksles med annet enn lakserosa korallsopp som er mindre, langt sterkere rosarød farget som ung, og har mindre, smalere og mer mandelformete sporer. Giftkorallsopp skilles videre fra den liknende barskogsarten Ramaria aff. neoformosa sensu Schild på at førstnevnte har kraftigere og mer lakserosa fruktlegemer med større og bredere sporer.

Den foreliggende tolkningen av navnet Ramaria formosa følger Christan (2008). Eldre bruk av dette navnet i Norge/Norden dekker et større antall av noe bittersmakende arter. Ifølge eldre nordiske soppbøker skal denne arten være giftig, derav det norske navnet, men dette synes ikke å være dokumentert (derimot virker det generelt som eldre, svakt bitre fruktlegemer av korallsopper kan gi magetrøbbel).`,
  },
  {
    id: "119",
    name: "Sørlig fiolkorallsopp",
    latinName: "Ramaria fumigata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Dette er en korallsoppart med lilla til fiolette fargetoner. Den er relativt liten og knyttet til sørlige eike- og bøkeskoger.`,
    characteristics: `Fruktlegemene er lyst lilla til fiolette som helt unge (fargen kan være mer vedvarende på små, nedre greiner helt skjult av lauv), senere blir de (oliven-)gråbrune, men beholder den lilla tonen lenge i øvre del av stamme og i overgangen til greiner. Kjøttet er hvitt, ofte hult, og lukten er svakt jordaktig.

    Sporene er 9,5–11 x 4–4,5(–5) μm, relativt smalt mandelformete til ellipsoide og ganske sterkt vortete. Hyfene har bøyler.`,
    habitatAndPrevalence: `Arten vokser i tørre, relativt kalkfattige lågurteikeskoger. Én gang er den registrert i ren blåbærlyng-vegetasjon uten lågurter. Det er også rapportert en forekomst i blandingsskog med bøk og noe eik. Arten er sørlig og synes å ha sitt kjerneområde i kyststrøk fra Risør til Arendal. Det er videre gjort ett funn av den i Drangedal og ett i Larvik. I Sverige er arten kjent fra sørlige bøkeskogsdistrikter.`,
    similarSpecies: `Ramaria fumigata er morfologisk svært lik fiolkorallsopp, men genetisk klart adskilt. Førstnevnte skiller seg ut ved å ha sterkere lilla-fiolette farger som (helt) ung, noe lengre/smalere sporer, og forskjellig habitat (eik- og bøkeskog versus kalkgranskog).

    Norske funn av denne arten har tidligere blitt plassert under navnet Ramaria fumigata (Peck) Corner, og står derfor under denne overskriften også her, men per 2019 velger man å heller kalle arten "Ramaria fumigata sensu auct. eur.". Dette er et arbeidsnavn, og betyr noe sånt som «Ramaria fumigata slik europeiske forskere tolker den». Det er fortsatt usikkert hva som er det rette navnet for arten vi har her i Europa. Holotypen for R. fumigata er amerikansk (fra New York) og det har vært problemer med å få analysert DNA-sekvenser fra den. Liknende problemer har det vært med DNA-undersøkelser til den europeiske typen for Ramaria versatilis. Det trengs derfor videre undersøkelser for å få etablert «riktig» navn på vår nordiske art.`,
  },
  {
    id: "120",
    name: "Flammekorallsopp",
    latinName: "Ramaria ignicolor",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Det fins to arter i flammekorallsopp-gruppen i Norge, og begge er karakteristiske med sine små og hule fruktlegemer, lakserosa kjøtt og greiner i fersk tilstand, og med sine gule greinspisser som står i kontrast til fargen videre nedover greinene.
    Nedenfor beskrives og omtales den vanligst forekommende norske arten, kalt «norsk flammekorallsopp», Ramaria ignicolor «barskogsart» (Ramaria ignicolor "coniferous") eller Ramaria ignicolor «Norge».`,
    characteristics: `Fruktlegemene er små, i løse ansamlinger, med hul og kort fot som er tilspisset mot basis. Formen til greinene er uregelmessig. Greinspissene er klart gule og står i kontrast til fargen videre nedover greinene, som er lakserosa, blandet med en varm, guloransje grunnfarge. Den lakserosa fargen synes særlig å framtre ved at den enda sterkere lakserosa kjøttfargen skinner igjennom og kan sees fra utsida, og gir fruktlegemene en spesiell glød. Indre og ytre farger blekner relativt raskt til en mer anonym blekgul farge. Kjøttet er gelatinøst.

    Sporene er utpreget små og opptrer av ukjent årsak i to ulike former i blanding med hverandre (godt synlig innenfor samme preparat); dels som rundaktige, 7,5–9 x 4,5–5 μm, dels som bredt ellipsoide til sylindriske, 9–11,5 x 4–6 μm, fint vortete. Hyfer, inkludert i basalmycel, mangler bøyler. Basalmycelhyfene mangler også krystaller.`,
    habitatAndPrevalence: `Hovedutbredelsen av flammekorallsopp i Norge synes å være knyttet til noe rikere granskoger, og de fleste funnene kommer fra Østlandet, der arten i alle fall lokalt er relativt vanlig. Den er også funnet på relativt fattig grunn, på helt lokale flekker av lågurtgranskog i terreng som ellers er dominert av blåbærgranskog. Den er videre funnet spredt innenfor granas naturlige utbredelsesområde, og også i urterik furuskog på Nordvestlandet. Arten er blant de første korallsopparter man finner i soppsesongen, da den kan sees fra slutten av juli.

    Første funn i Norge av Ramaria ignicolor (av typen «barskogsart»/«Norge») stammer fra 1967. Den er så langt ikke funnet i Sverige og Finland.`,
    similarSpecies: `Denne barskogsarten er svært karakteristisk med fargen, de hule fruktlegemene, størrelsen og de nevnte sporekarakterene. Det har imidlertid vist seg at det finnes en liknende art med sørligere, ofte kystbunden utbredelse og med de fleste norske funn knyttet til lauvskog. Den er blant annet spinklere, blekere og har en annerledes forgreining, som begynner helt nederst ved fotbasis. Det er nokså sannsynlig at det vitenskapelige navnet Ramaria ignicolor heller hører til dette taksonet (DNA-sekvensering av typen har ikke vært vellykket) enn til flammekorallsoppen som er beskrevet her. Denne andre arten er funnet også i Sverige og Finland. I Mellom-Europa er det kjent ytterligere et par arter som hører til denne gruppen.`,
  },
  {
    id: "121",
    name: "Dyster korallsopp",
    latinName: "Ramaria karstenii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `I frisk tilstand er dyster korallsopp entydig med sin spesielle beigebrune til grårosabrune farge, riktignok hvis vi befinner oss i barskog uten innslag av bøk; det finnes nemlig et par bøkeskogsarter (hvorav en av dem kan være funnet i Norge) som virker å være svært nært beslektet med denne.`,
    characteristics: `Fruktlegemene er relativt små til middels store. Mange greiner starter lavt nede, er lange og står relativt parallelt og er opprette, beigebrune til grårosabrune, ofte med noen varmere okerfargete flekker på nedre del av foten. Ved basis sees et gråokerfarget mycelfilt. Kjøttet er hvitt eller svakt beigebrunt. Smaken er noe bitter.

    Sporene er 9–12 x 5,5–6 μm, ellipsoide til svakt eggformete, sterkt vortete, og vortene er utdratt og sitter oftest i rader. Hyfene mangler bøyler, inkludert basalmycelet, som har relativt brede hyfer som verken har slimlag eller krystaller.`,
    habitatAndPrevalence: `Dyster korallsopp er en sjelden art, som først og fremst er knyttet til kalkgranskog. Den kan danne store hekseringer i kambrosilurområdene på Sørøstlandet og i Trøndelag. Den er relativt vidt utbredt i Sveriges kalkbarskoger nord til Jemtland, og sjelden i det sørligste Finland.`,
    similarSpecies: `På unge individer er fargen på dyster korallsopp karakteristisk, og arten likner ingen annen korallsopp i barskog. I likhet med fiolkorallsopp Ramaria fennica har den imidlertid en dobbeltgjenger i bøkeskog; R. spinulosa, som har noe mindre sporer og er genetisk klart atskilt. Sistnevnte er funnet i det sørligste Sverige og burde kunne finnes i Norge, men angivelser her til lands har til nå (2019) vært feilbestemmelser.

    Når fruktlegemene blir eldre og ikke minst misfarget av sporer, kan dyster korallsopp være vanskelig å skille fra blek korallsopp, som den likner i form og størrelse og også på sporene. For skillekarakterer, se beskrivelsen av blek korallsopp. Ellers er de eneste sikre forskjeller mellom artene knyttet til mikrokarakterer i basalmycelet. Første innsamling av dyster korallsopp er fra Trøndelag i 1998.`,
  },
  {
    id: "122",
    name: "Lindekorallsopp",
    latinName: "Ramaria krieglsteineri",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "EN",
    description: `Ramaria krieglsteineri er én av flere sterkt oransjefargete, men raskt avblekende arter, og den er knyttet til edellauvskog. Den har ganske langt utdratte greiner og dukker opp tidlig i soppsesongen. Dette, sammenholdt med ganske store (lange) og grovt vortete sporer, er de viktigste karakterene for artsbestemmelse.`,
    characteristics: `Fruktlegemene er medium til små i størrelse og ganske slanke, og de ytre greinene er ofte langt utdratte allerede som unge. Greinene er først varmt (oransje-)gule, plommegule til safrangule, men avblekes raskt til rent gule som resten av fruktlegemene (med et lakserosa skjær under tuppene), dernest helt blekt okergule eller hvitgule. Foten er tilspisset og glatt. Kjøttet er plommegult i ytre greiner på unge individer, ellers hvitt. Lukten er behagelig og noe maisaktig ved gjennomskjæring.

    Sporene er store og ganske variable: 11–14(–16) x (3,5–)4–5 μm, smalt mandelformete til spoleformete, tydelig og ganske grovt vortete. Hyfene mangler bøyler.`,
    habitatAndPrevalence: `Arten finnes under lind og hassel i kalklindeskog i Oslofjordsområdet, og i andre typer rike linde- og hasselskoger på rasmark langs kysten. Den har sitt tyngdepunkt i Oslofjordsområdet der den helt lokalt finnes rikelig, dernest langs kysten på Sørlandet og Vestlandet, med utposter (under hassel) nord til Trøndelag. Arten forekommer også i Sverige og Finland, men er vanligere i Norge.

    Det er mulig at Ramaria krieglsteineri har en videre økologi enn man tidligere har antatt. Et DNA-bekreftet funn av arten fra Furuberget, Hamar, var fra kalkbarskog med kun en svært liten hasselbusk et stykke unna. Tilsvarende bekreftede funn fra Sverige er angitt med økologi som «ung granskog med hassel», «blandingsskog gran/furu», «ren barskog» og «bøkeskog».`,
    similarSpecies: `Ramaria krieglsteineri er karakterisert primært av sine lange, spoleformete sporer. Fargen er nokså variabel. Ettersom arten virker sterkt knyttet til lind og hassel på rik (ras)mark, skilles den dermed økologisk fra gule arter som primært er knyttet til eik. Dette er også den eneste Ramaria s.str. som har noen særlig forekomst i kalklindeskog (kruskorallsopp og stor korallsopp opptrer også i kalklindeskog, men da gjerne under eik eller gran). Riktignok forekommer også et morfologisk svært nærstående takson i kalklindeskog, som foreløpig betegnes med arbeidsnavnet «R. tiliae» (kalt «falsk lindekorallsopp» på norsk). Sistnevnte takson skilles best fra R. krieglsteineri ved at det har en annen sporeform enn denne.

    Ramaria krieglsteineri ser ut til å ha et (sør)vestlig tyngdepunkt i Norden, og arten er funnet både i Sør-Sverige og Danmark (I. Kytövuori, herbarierevisjon), der den tidligere antakelig har vært noe oversett. Utenfor Norden ser det ut til at R. krieglsteineri kun er kjent fra typelokaliteten (Sveits; jfr. Christan 2008), samt nylig bekreftede funn fra et fåtall lokaliteter i Nederland. Kanskje kan et nordvestlig tyngdepunkt i Europa forklares ved artens sterke tilknytning til lind og hassel, men det er også mulig at denne dårlig kjente arten i Mellom-Europa ”skjuler seg” under andre navn. Ramaria krieglsteineri ble rapportert for Norge første gang i forbindelse med den XIX Nordiske mykologiske kongress i Steinkjer (Brandrud m. fl. 2010b). Eldre materiale av arten har ligget i herbariet under navnet R. flava før en revisjon ble foretatt av Ilkka Kytövuori.`,
  },
  {
    id: "123",
    name: "Kruskorallsopp",
    latinName: "Ramaria lutea",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Selv om dette er én av mange gule korallsopper, har kruskorallsopp, når man ser nærmere på den, en rekke gode skillekarakterer som kan sees med det blotte øye. Fargen er rent gul til oransjegul, foten er kort, greinene er høye og divergerende, og de ytterste smågreinene gir et kruset preg. Videre har arten rudimentære smågreiner i nedre del og gelatinøst kjøtt som sveller med alder.`,
    characteristics: `Fruktlegemene er ofte bredere enn høye, med uregelmessige, ofte sprikende greiner og kort stamme som gjerne er lite synlig på grunn av mye skjell/rudimentære greiner. De rent gule til oransjegule fargene på greinene står i kontrast til det hvite kjøttet, men gulfargen avblekes fort. Karakteristisk er pudderaktig sterkt (gull)gule og mer vedvarende flekker i nedre greinvinkler. Kjøttet er blankt, fuktig til klebrig, og kan bli glassaktig oppsvulmet og gelatinøst med alder. Lukten er maisaktig ved gjennomskjæring, men ofte (sterkt) reddikaktig på overflaten.

    Sporene er 7,5–8,5(–9) x 3,5–4(–4,5) μm, ellipsoide og tydelig vortete. Hyfene mangler bøyler.`,
    habitatAndPrevalence: `Kruskorallsopp er hovedsakelig knyttet til eik, primært i rik lågurteikeskog, men er også funnet i kalklind- og eikeskog, lågurtfuruskog med eik, samt i blandingsskog med eik og bøk (sett i kalkbøkeskog i Tyskland) og i ren barskog med furu. Barskogsforekomster er også kjent fra Finland. Arten har en sørlig kystutbredelse, men vokser også i varme dalstrøk på Østlandet (Telemark, Buskerud) der det forekommer eike-blandingsskog. Den synes å være lokalt vanlig på egnete steder i Arendal- og Grimstadområdet (Aust-Agder), men er sjelden på vestkysten.`,
    similarSpecies: `Kruskorallsopp er genetisk og morfologisk nærstående granskogsarten i Ramaria flavoides-gruppen. Disse artene er som gruppe godt karakterisert ved sine ”rotete” fruktlegemer nesten uten stamme og med sprikende greiner, pudret gult overflatepigment, klebrig kjøtt og sin ofte tydelige reddiklukt. Kruskorallsopp og R. flavoides (norsk granart) er vanskelig å skille på ytre karakterer (gulfargen hos R. flavoides er vanligvis dypere og varmere, men fargen er veldig aldersbetinget). Sporene er imidlertid tydelig mindre og smalere på kruskorallsopp, og økologien og utbredelsen til de to artene er forskjellig.
    
    De små sporene har kruskorallsopp felles med den ofte samlokaliserte solkorallsopp, men førstnevnte skiller seg ut ved annerledes forgreining, det pudderaktige gule pigmentet (kun i overflaten), det klebrige kjøttet og hyfer uten bøyler. Stor korallsopp har større, kraftigere fruktlegemer og større sporer.
    
    Kruskorallsopp ble angitt fra Norge av Weholt allerede i 1990 (det. Weholt, confirm. Schild), men dette viste seg å være en feilbestemmelse. Arten var derfor å regne som ny for Norge da den ble oppdaget under Artsprosjektet på korallsopper.`,
  },
  {
    id: "124",
    name: "Aurorakorallsopp",
    latinName: "Ramaria neoformosa",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Denne arten er gulfarget, og greinene skifter etter hvert farge til lakserosa, ikke så ulikt den mer vanlige gul korallsopp Ramaria safraniolens, men R. neoformosa skiller seg fra denne ved at kjøttet i foten er uforanderlig hvitt, foten tilspisses ikke mot basis, og lukten er annerledes.`,
    characteristics: `Fruktlegemene har et tydelig fotparti og ganske opprette til noe sprikende greiner. Greinspissene er varmt gule, og greinene nedover er blekgule til nesten helt hvite, men blir raskt safrangule til blekt laksefargete, med alder avbleket. Foten har avrundet basis, og kjøttet i foten er rent hvitfarget, men ofte med gult eller laksefarget skjær i greinene. Lukten er behagelig, noen ganger maisliknende.

    Sporene er 8,5–11,5 x 3,5–4,5 µm, smale, sylindriske og svakt vortet med tendens til at vortene sitter i rader. Hyfene er mest uten bøyler, men noen bøyler ved basidiebasis kan finnes. Basalmycelhyfer mangler også bøyler. De er dekket av et tynt slimlag, noen har også krystaller.`,
    habitatAndPrevalence: `Denne arten vokser i barskog; de norske funnene er fra lågurtgranskog og kalkfuruskog, mens i Sverige er arten ikke uvanlig å finne i sandfuruskog i nordlige halvdel av landet. Den finnes også spredt i sandfuruskog i Finland.`,
    similarSpecies: `Ramaria neoformosa sensu Schild likner gul korallsopp og jodkorallsopp, men har rundere fotbasis, rent hvitt kjøtt i foten, annerledes lukt, mindre sporer, skillevegger uten bøyler og annerledes basalmycel. Den er også mer laksefarget enn jodkorallsopp. Den skilles fra kruskorallsopp og R. primulina ved å ha sterkere farger, kraftigere greiner med ikke-gelatinøst kjøtt, kraftigere fot og smalere sporer.
    
    Basert på DNA-analyse har man funnet at det er tre arter som hører til denne korallsoppgruppen i Fennoskandia, og to av disse er funnet i Norge. Beskrivelsen her gjelder den mest kontinentale av dem; med bare få og tilfeldige forekomster hos oss, men som er vanligere i våre naboland i øst. Den andre norske arten virker å ha en mer sørvestlig utbredelse. Foreløpig vet vi for lite om eventuelle morfologiske forskjeller mellom dem.`,
  },
  {
    id: "125",
    name: "Blek korallsopp",
    latinName: "Ramaria pallida",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Blek korallsopp er den eneste mykorrhiza-dannende korallsoppen som har helt blek farge som fersk, men den kan være vanskelig å identifisere i felt som eldre, når fargen blir oker som følge av modne sporer. Dette er en relativt næringskrevende barskogsart.`,
    characteristics: `Fruktlegemene er middels store, slanke, og ofte løst samlet i store klynger. Greinene er opprette, tallrike og tettsittende. Fargen er blek, gråhvit og med et svakt lillagrått skjær hos unge individer, særlig i greinendene. Med alderen får soppen etter hvert et mer okergult skjær som følge av at sporene modner. Kjøttet er hvitt. Lukten er litt krydderaktig, og smaken er litt bitter.

    Sporene er 10–12 x 4,5–6 μm, avlange til ellipsoide med tydelige, relativt store og langaktige vorter med tendens til rader. Hyfene, inkludert basalmycelet, mangler bøyler og har ikke krystaller, men kjennetegnes av et tykt slimlag.`,
    habitatAndPrevalence: `Blek korallsopp vokser hovedsakelig i rik, eldre barskog fra Indre Oslofjord til Mjøsdistriktet, men arten er også funnet i edellauvskog med eik/lind/hassel på Telemarkskysten. I Vest-Norge og Midt-Norge er den sjelden. Arten framtrer som noe mindre kalkkrevende enn dyster korallsopp Ramaria karstenii og fiolkorallsopp R. fennica og har også en del funn utenom den rikeste kalkskogen. I Sør-Sverige vokser den også i bøkeskog og er ellers observert et stykke nordover Østersjøkysten. I Finland er den spredt i sørlige deler av landet.`,
    similarSpecies: `Som ung er dette en av de lettest kjennelige artene, med sin bleke farge og lillagrått skjær. Mest liknende i farge er arter som svensk korallsopp Ramaria suecica og duftkorallsopp R. gracilis, men disse er spinklere, vokser saprotrofisk og har andre sporekarakterer. Eldre fruktlegemer hos blek korallsopp blir som nevnt okerfarget på grunn av sporene og kan da være vanskelig å skille spesielt fra dyster korallsopp, med liknende sporer og dels samme vekstform. Sistnevnte har en karakteristisk gråokerfarget mycelfilt i fotbasis. Sikreste skillekarakter er imidlertid knyttet til mikrokarakterer i basalmycelet; hyfene har tykt slimlag hos blek korallsopp, mens de er glatte/uten slimlag hos dyster korallsopp.
    
    Nesten alle funnene av blek korallsopp fra rik barskog i Sørøst-Norge er funnet sammen med jordbærkantarell Aphroditeola olida, trolig som følge av parasittisme eller mutualisme (egen observasjon).
    
    Navnet Ramaria pallida er her brukt slik tradisjonen har vært de siste hundre år; basert på Bresadolas oppfatning. Hva Schaeffer (1763) refererte til med sin plansje og korte beskrivelse; en art som synes å gå i gule-oransje fargetoner (om det er unge fruktlegemer som er representert er uklart), er egentlig umulig å få vite. To navn fra omkring 1930, som også er en del brukt og som trolig representerer samme art, er R. paludosa og R. mairei. Blek korallsopp er i Norge samlet både av M.N. Blytt og N.G. Moe allerede på 1800-tallet, men er først på plass i litteraturen i «Norske soppnavn» (1985).
    
    Franchi & Marchetti (2017) har, ved å definere en lektotype av Ramaria pallida, definert hvordan navnet skal tolkes, basert på både opprinnelig (skjønt mangelfull) beskrivelse og hvordan navnet er brukt tradisjonelt.`,
  },
  {
    id: "126",
    name: "Mokorallsopp",
    latinName: "Ramaria primulina",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "DD",
    description: `Ramaria primulina er en blekgul art med rudimentære greiner nederst og gelatinøst kjøtt. Sporestørrelsen ligger mellom den til kruskorallsopp og R. flavoides-gruppen, som står nærmest i karakterer. Når R. primulina vokser som mest typisk i sandfuruskog, kan man imidlertid stort sett utelukke de to andre.`,
    characteristics: `Fruktlegemene er middels store, tett greinete med noe krusete greinspisser, en liten fot og gelatinøst kjøtt. Fargen er blekt sitrongul, men når soppen er tørket er den nesten hvit.
    
    Sporene er 8,8–11,5 x 4,3–5,5 μm, eggformete–sylindriske–tåreformete til skjevt pæreformete og relativt sterkt vortete. Vortene er brede og relativt lave og sitter ikke i rader. Hyfene mangler for det meste bøyler. Tramahyfene i greinene sees for det meste med olivengrønne korn eller oljedråper. Basalmycelhyfene mangler bøyler og er dekket av et ganske tynt gelatinøst lag.`,
    habitatAndPrevalence: `Arten vokser mest i tørre sandfuruskoger, men også på kalkrike lokaliteter; det siste er tilfelle for de ganske få norske funnene, som er fra de sørøstlige delene av landet. Arten vokser spredt, men er mer vanlig i Sverige og Finland; i Sverige er den utbredt særlig i de nordlige landsdelene.`,
    similarSpecies: `Ramaria primulina skiller seg fra de fleste andre fennoskandiske korallsopparter ved sin blekgule farge, sine relativt tynne, tette og krusete greiner, den lille foten, gelatinøst kjøtt, samt sporeformen og vorter som ikke er ordnet i rader. Kruskorallsopp likner, men er ofte noe mindre, mindre kruset, med mindre sporer og voksested, og med de fleste funn under edle lauvtrær. Arter i R. flavoides-gruppen har livligere farger, større sporer og annerledes økologi.
    
    Ramaria primulina er beskrevet fra Nord-Amerika (Canada: Nova Scotia), er stadfestet ved DNA-studier, og er en av få arter blant mykorrhiza-dannende korallsopper som er felles for Nord-Amerika og Europa.`,
  },
  {
    id: "127",
    name: "Sørlig rødtuppsopp",
    latinName: "Ramaria rubripermanens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Arten beskrevet her ble tidligere plassert under navnet rødtuppsopp Ramaria botrytis. Dette har imidlertid vist seg å være et kompleks av flere arter, som sikrest skilles ved spore- og basalmycelkarakterer. Som gruppe er rødtuppsoppene karakteristiske med sine gråbleke fruktlegemer med purpurfargete til rosa greinspisser i ung tilstand, og med de ribbete sporene sine.`,
    characteristics: `Fruktlegemene er middels store til store, ofte med tilspisset fot. Forgreiningene er regelmessige og kandelaberliknende (minner om begerfingersopp Artomyces pyxidatus). Hos unge individer har greinendene og ofte de ytre smågreinene en purpurrød til vinrød farge, men denne fargen blekner etter hvert og fargen blir gråblek over det hele. Noen greiner kan ha mer vedvarende vinrøde flekker ved skade. Fotkjøttet er amyloid, det vil si at det har en blåfiolett reaksjon med Melzers reagens.
    
    Sporene er 10–13 x 4–4.8 μm og stripet på grunn av langsgående, spiraliserte ribber og avlange vorter. Både fruktkjøttvev (trama) og basalmycelhyfene har bøyler. Basalmycelet er dekket av et tydelig gelatinøst lag/slimlag.`,
    habitatAndPrevalence: `De norske funnene av denne arten er hovedsakelig fra grunnlendt lågurteikeskog, men også fra bøkeskog og kystnær kalkfuruskog i sørlige landsdeler. I Sverige er arten funnet spredt, fra bøkeskog i Skåne i sør og nordover helt til Dalarna. I Finland vokser den nordover helt til Koillismaa. De fleste funn fra våre naboland er fra næringsrike grandominerte skoger med lauvinnblanding.`,
    similarSpecies: `Denne arten kjennes lett igjen på kombinasjonen av bleke fruktlegemer med purpurrøde greinender, og smale og tydelig stripete sporer. Rødfargen er noe sterkere og mer vedvarende enn hos Ramaria botrytis. De andre to artene som er beskrevet her i rødtuppsopp-gruppen (R. botrytis og R. botrytis «coniferous») har mye større og bredere sporer. Ramaria rubripermanens er opprinnelig beskrevet fra Nord-Amerika (Washington), men viser seg å være noe annet og klart genetisk forskjellig fra arten som er beskrevet her (jf. DNA-undersøkelser). Ramaria rubripermanens må derfor anses som et arbeidsnavn på arten i Europa.`,
  },
  {
    id: "128",
    name: "Bruntuppkorallsopp",
    latinName: "Ramaria rufescens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Dette er en stor og utseendemessig ganske spektakulær art, med sprikende greiner og gulfarge bare som helt ung, før fargen blir gråblek. Allerede tidlig i voksestadiet utvikles de karakteristiske rødbrune greinspissene.`,
    characteristics: `Fruktlegemene er store til svært store og blomkål-liknende. Foten er kraftig, av og til tilspisset, med skjell og rudimentære greiner. Utvokste greiner er ofte sprikende og med de tynnere delene tilbakebøyd og likner derfor en rikt forgreinet, gammel eik i miniatyr. Soppen er aller først blekgul, kan hende med lakserødt skjær på foten, deretter blir den gråhvit til blek med brunlig skjær. Allerede tidlig i voksestadiet får greinspissene en rødbrun farge, som er særlig utpreget når soppen vokser i åpent lende. Kjøttet er hvitt, og noe marmorert.
    
    Sporene er 8,5–10,7 x 3,5–4 μm og sylindriske med fine vorter, som har tendens til å opptre i rader. Hyfene, inkludert basalmycelet, mangler bøyler. Mange av hyfene i basalmycelet er sterkt dekket med krystaller og har for det meste et tynt og utydelig slimlag.`,
    habitatAndPrevalence: `Bruntuppkorallsopp vokser i kalkbarskog, og har en sørøstlig utbredelse i Norge, med tre kjerneområder: kalkgranskog i området rundt Hadeland og Toten (ofte med fiolgubbe Gomphus clavatus), samt Nedre Buskerud og i kalkfuruskog i Grenland, Telemark (ofte med glatt storpigg Sarcodon leucopus; se Brandrud (2010c)). I Sverige er arten funnet på Gotland, i Stockholmstraktene, nordlige Uppland og Jemtland. Den er ikke funnet i Finland.`,
    similarSpecies: `Ramaria rufescens synes å være morfologisk isolert; den likner ikke så mye på andre korallsopper. Den kan først og fremst likne arter fra R. botrytis-gruppa, særlig R. botrytis «coniferous», som også har en svært grov fot (men uten skjell/abortive greiner) og dessuten liknende økologi. Disse har imidlertid alltid vinrøde pigmenter i greinspissene som unge, noe bruntuppkorallsopp ikke har, og dessuten sporer som ser helt annerledes ut. Blek korallsopp har annerledes vekstform og sporer. Bruntuppkorallsopp er også diskutert hos Nitare og Brandrud (2012), der de norske funnene er angitt.`,
  },
  {
    id: "129",
    name: "Gul korallsopp",
    latinName: "Ramaria safraniolens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "",
    description: `Denne arten er gul og tilsynelatende anonym, men sammen med jodkorallsopp deler den viktige diagnostiske karakterer, som tilspisset, glatt fot, sterk og karakteristisk lukt og hygrofant/marmorert kjøtt. Typisk for gul korallsopp er også det lakserosa skjæret på greinene og egg-gule greinspisser hos ferske, utvokste fruktlegemer.`,
    characteristics: `Fruktlegemene er middels store og vokser i vifteformete klynger. Foten er glatt og tilspisset mot basis. Fargen er variabelt gul, etter hvert noe varmere gul til eggeplommegul i greinspissene, og ofte med tydelig lakserosa skjær et stykke nedover greinene før fargen blekner til okergul. Kjøttet er hygrofant/marmorert og først skittent grågult (iallfall i foten), aldri rent hvitt. Noen ganger blir kjøttet grålig med alder. Lukten er karakteristisk, og særlig sterk i foten, og er foreslått assosiert med safran, medisin, jodoform eller jordkjeller.
    
    Sporene er 10,7–12,5 x 4,3–5 μm, sylindriske til smalt avlange, mandelformete og med lave, brutte ribber i rader. Hyfene har bøyler, men bøyler mangler stort sett i basalmycelet, som har hyfer med tiltrykte krystaller. Hyfeendene er ofte spydspiss-aktig oppsvulmet.`,
    habitatAndPrevalence: `Gul korallsopp vokser i næringsrike gran- og furuskoger, inkludert på yngre plantefelt, og danner ofte store hekseringer. Den er en vanlig art i næringsrike områder i Sørøst-Norge. Utbredelsen ellers er lite kjent på grunn av forveksling med sandkorallsopp Ramaria eosanguinea, men gul korallsopp synes å kunne være en relativt sørlig art. Den svenske utbredelsen er uklar, men den er funnet nord til Jemtland. I Finland er den hittil bare identifisert fra Åland.`,
    similarSpecies: `Gul korallsopp ble omtalt som Ramaria flava var. scandinavica hos Bendiksen et al. (2013). Den nært beslektede sandkorallsopp har en mer sitrongul farge enn gul korallsopp, og sjelden laksefarget skjær. Sporene hos sandkorallsopp er også litt kortere og smalere, og basalmycelhyfene har vanligvis færre tynne krystaller (som er typiske for hele R. flava-gruppen) enn gul korallsopp. Formen og lukten er lik for de to artene. Begge har tidligere blitt plassert under en vid R. flava-etikett, som viser seg å være et kompleks av flere arter, der det er funnet et par arter til i Sverige, inkludert en sørlig art som er neotypifisert til R. flava.`,
  },
  {
    id: "130",
    name: "Blodflekkorallsopp",
    latinName: "Ramaria sanguinea",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Med sin sitron- til svovelgule farge og sine blodrøde flekker, er blodflekkorallsopp en svært karakteristisk art.`,
    characteristics: `Fruktlegemene er middels store og ganske kompakte, med tette, opprette greiner. Foten er noe tilspisset. Fargen er vakker sitron- til svovelgul hos unge individer, og med svært karakteristiske vin- til blodrøde (mørkt purpurfargete) flekker, spesielt på foten og tykkere greinpartier. Disse flekkene er ikke resultat av at kjøttet berøres eller brytes. Kjøttet er hvitt og lukten er svak og behagelig.
    
    Sporene er 9–10,5 x 4,3–5 μm, ellipsoide til avlange, middels sterkt vortete, med vorter som har tendens til å ligge i rader. Hyfene mangler bøyler og basalmycelhyfene har ikke krystaller, men kjennetegnes av et tykt slimlag.`,
    habitatAndPrevalence: `Blodflekkorallsopp er først og fremst en kalkart, med kjerneområder i kalkfuruskog og kalkgranskog i de kalkrike kambrosilurområdene i Oslofeltet og i kalkfuruskog i indre fjordstrøk på Nordvestlandet. Den vokser også i Sør-Sverige og er i Skåne angitt fra bøkeskog. Den er ikke kjent fra Finland. Arten er blant dem i gruppen som fruktifiserer seinest (det vil si i september/oktober).`,
    similarSpecies: `Arten er svært karakteristisk og enkel å gjenkjenne på ytre karakterer med sin farge og lett kjennbare flekker. Under mikroskopet er den mulig å kjenne på relativt brede, langaktige sporer og mangel på bøyler, og dessuten har basalmycelhyfene et tykt slimlag. Likevel er blodflekkorallsoppens identitet i Norge blitt avklart først i de seinere år.`,
  },
  {
    id: "131",
    name: "Sitronkorallsopp",
    latinName: "Ramaria gypsea",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `En sitron- til svovelgul (til blek) farge, karakteristisk lukt, særlig i fotbasis, og ikke minst sekundære grårosa flekker karakteriserer denne relativt vanlige arten. Den kommer tidlig og er vanligst i mellomrik granskog. Dette er også den eneste mykorrhiza-dannende korallsoppen med helt glatte sporer.`,
    characteristics: `Fruktlegemene er middels store, typisk med en karakteristisk finoppdelt forgreining ytterst. Foten er glatt med tilspisset basis. Fargen er variabel, typisk sitron- til svovelgul, men kan bli nesten helt blek. Kjøttet og overflaten får grårosa til lillagrå flekker ved trykk og aldring. Sitronkorallsopp har karakteristisk lukt; som er foreslått assosiert med safran, medisin, jodoform eller jordkjeller. Smaken er litt bitter i greinendene.
    
    Sporene er 12–15 x 4–4,5 μm, sylindriske, ofte noe uregelmessige/tykkere i midtre del, og helt glatte. Hyfene har bøyler. Basalmycelhyfene er ganske brede og har for det meste bøyler, mangler slimlag. De opptrer stort sett uten krystaller, men noen krystalldekkede basalmycelhyfer forekommer.`,
    habitatAndPrevalence: `Sitronkorallsopp er vanlig både i Sørøst-Norge og i Trøndelag og Nordland. Den er trolig vår vanligste store korallsopp i barskog, nest etter mørknende korallsopp Ramaria testaceoflava. Sitronkorallsopp synes knyttet til middels rike og ofte litt fuktige granskoger, mens den stort sett mangler i de rikeste kalkskogene. Det virker som den har et klart vestlig tyngdepunkt i Norden. I Sverige framtrer den langt sjeldnere. I Finland har den bare få, spredte funn i sør. Den synes imidlertid å være en av de vanligste store korallsopper i Mellom-Europa.`,
    similarSpecies: `Arten er karakteristisk og vanligvis lett å identifisere makroskopisk på farge, finoppdeling av ytre greiner, fargeforandring ved trykk og aldring, og på lukt. Lukten og den tilspissete foten er felleskarakterer med gul korallsopp og sandkorallsopp. Ellers er de lange og helt glatte sporene hos sitronkorallsopp helt entydige.
    
    Sitronkorallsopp har tidligere vært inkludert i et vidt Ramaria flava-begrep; i Nordic Macromycetes (Petersen 1997) er arten feilaktig kalt/inkludert i R. obtusissima. Navnet R. schildii ble først brukt for skandinavisk materiale av Petersen (1999), og var i bruk i Norden i mange år (bl.a. hos Bendiksen et al. 2013), inntil det viste seg å være et synonym til (representerte samme art som) det litt eldre navnet R. gypsea.`,
  },
  {
    id: "132",
    name: "Kyllingkorallsopp",
    latinName: "Ramaria subtilis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "NT",
    description: `Dette er en liten og, som ung, oransjegul kalkskogsart, som sikrest skilles fra liknende korallsopparter ved å se på mikroskopiske karakterer.`,
    characteristics: `Fruktlegemene er små med opprette greiner, som først er livlig-gule til oransjegule, men som raskt blekner og ender opp som blekt okergule. Arten har pudderliknende, klart sitrongule flekker på øvre del av foten og på nedre deler av hovedgreinene (gult «magebelte»), som har mer vedvarende farge. Kjøttet er hvitt, unntatt på yttergreinene, som har okerskjær.
    
    Sporene er 10–12,5 x 4,5–5 μm og smalt ellipsoide til sylindriske eller smalt boletoide. De er middels til sterkt vortete, og vortene sitter for det meste ikke i rader. Hyfene, inkludert basalmycelhyfer, mangler bøyler. Basalmycelhyfene mangler krystaller, men er dekket av små slimballer/-dråper.`,
    habitatAndPrevalence: `Med få unntak vokser denne arten i kalkgran(-furuskoger), ofte i unge plantefelt. Den er hovedsakelig kjent fra de kalkrike kambrosilurområdene i Oslofeltet (særlig Hadeland og Toten) og tilsvarende i Midt-Norge med søndre del av Nordland. Arten er vidt utbredt i Finland og også registrert fra Sverige, der den er kjent nord til Norrbotten.`,
    similarSpecies: `Dette er en lite kjent og trolig oversett art. Den kjennes best på at den har små fruktlegemer med livlige farger som ung, kombinert med blant annet relativt sterkt ornamenterte sporer og manglende bøyler. Mest lik er kanskje lauvskogsarten Ramaria krieglsteineri, som også mangler bøyler, men som har større, fusiforme sporer og en helt annen økologi. En annen forvekslingsart, gullkorallsopp, har større fruktlegemer, sterkt oransje greinspisser som ung, større sporer og den har bøyler. Det finnes også en liknende, liten, ubeskrevet barskogsart med bøyler og annerledes sporer.
    
    Navnet Ramaria subtilis er amerikansk, og det 90 år gamle typematerialet har vært DNA-analysert, men uten vellykket resultat. Nyere amerikansk materiale, som passer den opprinnelige artsbeskrivelsen, er testet genetisk, og det finnes iallfall én art som er svært nærstående, men ikke identisk. De få norske funnene som er gjort før denne undersøkelsen (første funn er muligens fra 1953) har vært ført under andre navn og er bestemt til Ramaria aff. subtilis (kalt «kyllingkorallsopp») i ettertid. Kalkbarskogstypene der arten har flest funn, er rødlistede naturtyper.`,
  },
  {
    id: "133",
    name: "Mørknende korallsopp",
    latinName: "Ramaria testaceoflava",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Denne vanlige, først gule arten kjennetegnes særlig ved at fruktlegemene endrer farge til mørk grå- til vinbrun eller purpurbrun farge ved håndtering eller brudd. Mørkning skjer også etter hvert nedenfra med alderen.`,
    characteristics: `Fruktlegemene har greiner som først er gule, siden tofargete, med okergule greinspisser og røykgråbrune farger nedover greinene. Soppen endrer farge til mørk grå- til vinbrun eller purpurbrun ved håndtering eller brudd. Etter hvert får den relativt parallelt opprette greiner med butte greinspisser. Smaken er bitter.
    
    Sporene er 10–13,5 x 4,5–5,5 μm, sylindriske og med smale, men relativt høye vorter, som ikke sitter i rader. Basidier og sporer får gulaktig, kornet innhold ved reaksjon med Melzers reagens. Hyfene har bøyler. Basalmycelet, helt i basis, er dekket av nåleformete krystaller og har bøyler.`,
    habitatAndPrevalence: `Arten er vanlig og vidt utbredt i lågurtgranskog, også svak lågurtgranskog dominert av blåbær, men sjelden i lågurtfuruskog. Den er vidt utbredt i mesteparten av Fennoskandia.`,
    similarSpecies: `Mørknende korallsopp er den vanligste, videst utbredte og kanskje mest velkjente av de gule store korallsoppene i Fennoskandia. Den er lett å kjenne igjen blant barskogs-korallsoppene med fargene sine, kjøttet som forandrer farge til mørk grå- til vinbrunt eller purpurbrunt, de spesielle sporene og de rikelige nåleformete krystallene på basalhyfene. I tillegg til fargeforandringen kjennetegnes mørknende korallsopp og dens nærmeste slektning, broket korallsopp, også på det rikelige basalmycelet i fotbasis, som en stor mengde strø og mose fester seg til. Sistnevnte art skilles lett fra mørknende korallsopp på farger og økologi (den er en lauvskogsart).`,
  },
  {
    id: "134",
    name: "Alvekorallsopp",
    latinName: "Ramaria tridentina",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Fiolgubbeordenen",
      family: "Gomphaceae",
      genus: "Korallsopper",
      subgenus: "",
    },
    riskLevel: "EN",
    description: `Dette er en middels stor, vakker, oransjefarget art, som blekner raskt, og fruktlegemene er påfallende kortlivete.`,
    characteristics: `Fruktlegemene er små til middels store med opprette greiner, ofte løst samlet i en klynge. Foten er hvit og glatt og smalt klubbeformet med rund fotbasis. Fruktlegemene er, som unge, utpreget oransjefargete, med oransjerosa til lakserosa greiner og med gule greinspisser i kontrast til den hvite fargen lenger ned (gult «magebelte» mangler). Etter kort tid blekner soppen og blir til slutt beigeaktig. Fruktlegemene visner bokstavelig talt bort etter kort tid. De har ikke noen spesiell lukt eller smak.
    
    Sporene er 11–15 x 4,5–6,5 μm og smalt ellipsoide til boletoide, middels til sterkt vortete, og tramahyfene mangler bøyler.`,
    habitatAndPrevalence: `Denne arten synes å være svært sjelden i både Norge og Sverige, som også er de to landene den er kjent fra i Norden. I Norge er det til nå gjort to funn av arten, begge på kalkrik grunn i Oslofeltet; det første i Lunner i 2010, det andre i Jevnaker i 2017. Dette er en barskogsart, som er funnet under både gran og furu på næringsrik grunn. I Sverige er den funnet på tilsvarende voksesteder i Värmland, Uppland, Dalarna og Medelpad.`,
    similarSpecies: `Dette er en sjelden, lite kjent og trolig oversett art som kan forveksles med flere oransjefargete arter som gullkorallsopp og Ramaria krieglsteineri. Sistnevnte, som er en lauvskogsart, mangler også bøyler og har som regel smalere, fusiforme sporer og annen økologi enn R. tridentina. Gullkorallsopp har større fruktlegemer og sterkt oransje greinspisser som ung og gult «magebelte» øverst på foten, og i tillegg har den bøyler.
    
    Det finnes også en liknende, liten, ubeskrevet barskogsart med bøyler og annerledes sporer enn Ramaria tridentina.
    
    Ramaria tridentina er beskrevet basert på materiale fra Italia, i Trento-traktene. Arten ble oppdaget i Norge under et nordisk korallsopp-prosjekt (Artsdatabanken: Artsprosjektet) i forbindelse med DNA-sjekk av europeiske korallsopptyper.`,
  },
  {
    id: "135",
    name: "Pudderhette",
    latinName: "Mycena tenerrima",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Sacchariferae",
    },
    riskLevel: "LC",
    description: `En liten hvit eller gråhvit hettesopp med tydelig pudret hatt og en stilk som springer ut av en liten basalskive. Mikroskopisk kjennes pudderhette på cheilocystidier som ofte har et midtparti med vortete utvekster og med en lang, smal spiss. Den har oftest 2-sporede basidier. Den sjeldne arten grå sokkelhette likner, men har blant annet runde sporer. Pudderhette forekommer fra tidlig sommer på små pinner, mosekledde stubber, hasselnøtter, nedfalne løv og planterester, og er sjelden eller oversett i sørlige deler av Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "136",
    name: "Hvit sokkelhette",
    latinName: "Mycena mucor",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Basipedes",
    },
    riskLevel: "LC",
    description: `Hvit sokkelhette er en bitteliten hettesopp som vokser på nedfalne, råtnende eikeblad. Den er først blekt grå til gråbrun, men temmelig raskt framstår fruktlegemene som fullstendig hvite. Ved basis av stilken er det en bitteliten skive som fester soppen til substratet. Den er lett å overse og ses best med lupe, men er viktig for å skille arten fra eikebladhette i felt. Mikroskopisk er disse artene helt forskjellige. Hvit sokkelhette har cheilocystidier med bare noen få lange, tynne utvekster, mens eikebladhette har cheilocystidier av pinnsvintypen, tett besatt med vorter og korte utvekster. Hvit sokkelhette har også lange, glatte caulocystider. Det er om høsten man kan forvente å finne hvit sokkelhette, gjerne etter lengre nedbørsperioder. Den er sjelden i Norge, men trolig oversett på grunn av størrelsen. En rekke funn på vier- og bjørkeblad fra alpine områder er foreløpig oppfattet som hvit sokkelhette, men vil muligens vise seg å være en egen art.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "137",
    name: "Stjernesokkelhette",
    latinName: "Mycena stylobates",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Basipedes",
    },
    riskLevel: "LC",
    description: `Stjernesokkelhette er en liten gråbrun til gråhvit hettesopp som springer ut fra en liten, stjerneformet skive som fester soppen til substratet. Soppen er 4-sporet, har amyloide sporer og cheilocystidier med ganske grove utvekster. Det finnes flere hettesopp-arter som springer ut fra en basalskive. Hvit sokkelhette kan likne, men er mindre og vokser på nedfalne eikeblad. Dessuten er cheilocystidiene annerledes, med svært tynne utvekster. Sivsokkelhette vokser på ulike grasarter i våtmarksområder og har inamyloide sporer. Hårsokkelhette har en pigget hatt og stilk(ses best i lupe) som synes i mikroskopet som lange, tjukkveggete celler. I tillegg har den inamyloide sporer og annerledes cheilocystidier. Den arten som kanskje likner mest, er Mycena tenuispinosa. Den er foreløpig ikke funnet i Norge. Denne arten kjennes på en hatt som er dekket med korte hår. Den har cheilocystidier med tynne utvekster og fra hatthuden stikker det ut karakteristiske klynger av "hårceller". Stjernesokkelhette vokser enkeltvis eller i grupper på pinner, løv, barnåler og annet strø på bakken. Den forekommer sommer og høst og er utbredt over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "138",
    name: "Sivsokkelhette",
    latinName: "Mycena bulbosa",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Bulbosae",
    },
    riskLevel: "LC",
    description: `Sivsokkelhette er en liten hettesopp som forekommer på ulike gras-arter i våtmarksområder. Den er lett gjenkjennelig på en liten filtet skive som fester stilken til substratet og på en gelatinøs, avtrekkbar hatthud. Mikroskopisk kjennes arten på inamyloide sporer og mer eller mindre sylindriske til kølleformede cheilocystidier, besatt med to-tre grove utvekster. Den skiller seg fra de andre artene som har en basalskive som stilkbasis ved at den vokser på enfrøbladete planter i våtmark. Stjernesokkelhette, som av og til kan finnes i samme habitat, har amyloide sporer. Sivsokkelhette forekommer sommer og høst og er relativt vanlig på egnede lokaliteter i Sør-Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "139",
    name: "Grå sokkelhette",
    latinName: "Mycena clavularis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Clavulares",
    },
    riskLevel: "NT",
    description: `Grå sokkelhette er en liten, gråhvit hettesopp på stammer av mer eller mindre mosekledte edelløvtrær. Den kjennes på en bitteliten, dunet basalskive, 4-sporede basidier, runde sporer og fravær av bøyler. Noen ganger kjennes også en nitrøs lukt. Den har knapt noen forvekslingsarter i Norge, selv om den vokser i habitater hvor flere andre arter også kan forekomme. Pudderhette har også basalskive, men har gjerne 2-sporede basidier, ellipsoide sporer og helt annerledes cheilocystidier. Blek barkhette mangler basalskive, har ellipsoide sporer og glatte cheilocystidier. Grå sokkelhette forekommer seint på høsten og er sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "140",
    name: "Hårsokkelhette",
    latinName: "Mycena aciculata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Longisetae",
    },
    riskLevel: "LC",
    description: `En liten grå til gråbrun hettesopp med karakteristiske hår på hatt og stilk (som ses tydelig i lupe) og en liten basalskive som fester stilken til substratet. Mikroskopisk kjennes den på cheilocystidier med lange, tynne utvekster og inamyloide sporer, men først og fremst på lange, tykkveggete celler (hår) som springer ut av hatt-og stilkhudshyfer. Hårsokkelhette forekommer sommer og høst og vokser på bakken på små pinner, løvrester, vissent gras, kongler o.l. I Norge er den kjent opp til Nord-Trøndelag. Stedvis er den temmelig vanlig, men blir trolig oversett på grunn av størrelsen.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "141",
    name: "Blåfothette",
    latinName: "Mycena cyanorhiza",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Viscipelles",
    },
    riskLevel: "DD",
    description: `Blåfothette er en liten, karakteristisk hettesopp på barved med en iøynefallende himmelblå stilkbasis. Hatten er blekt brun til blek-grå eller nesten hvit. Cheilocystidene er omgitt av et gelatinøst lag, mer eller mindre pæreformede med noen få fingeraktige utvekster. Irishette kan også ha blålig stilkbasis, men den arten er større og har glatte, nesten sylinderformede cheilocystidier. Blåfothette forekommer sommer og høst på bark og kvist av bartrær og er sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "142",
    name: "Irishette",
    latinName: "Mycena amicta",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Amictae",
    },
    riskLevel: "LC",
    description: `Irishette er en liten hettesopp med en karakteristisk pudret, gråbrun stilk, som av og til er blålig ved basis. Hatten er gråbrun, ofte med en blå-grønn eller gul kant. Soppen har ingen spesiell lukt. Mikroskopisk kjennes arten på at hatthudshyfene er innhyllet i et tjukt gelatinøst lag, og på ganske sylindriske cheilocystidier. Irishette kan vanskelig forveksles med andre arter, men den enda mindre blåfothette har også blå stilkbasis. Den har imidlertid helt annerledes cheilocystidier: kølle- til pæreformede med noen få, tynne utvekster. Irishette forekommer fra seinsommer til utover høsten på råtne stubber, røtter og annen ved i fortrinnsvis barskog. Finnes over hele landet og er ikke uvanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "143",
    name: "Einerbarkhette",
    latinName: "Mycena juniperina",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Supinae",
    },
    riskLevel: "LC",
    description: `Einerbarkhette er en liten gulbrun hettesopp som vokser på bark av levende einer. Sporene er runde og cheilocystidene er kølleformede med fingeraktige utvekster. Den er nært beslektet med barkhette og blå barkhette, som har henholdsvis vinrød og blå hatt, og som begge vokser på løvtrær. Det er større mulighet for å forveksle einerbarkhette med greinseigsopp, som har liknende hattfarge, og som finnes i samme habitat. Den har imidlertid helt andre mikroskopiske karakterer. Einerbarkhette forekommer på høsten, gjerne seint i sesongen og inn i milde vintre. Den er foreløpig funnet bare noen få steder langs kysten av Norge, men er trolig oversett.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "144",
    name: "Barkhette",
    latinName: "Mycena meliigena",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Supinae",
    },
    riskLevel: "LC",
    description: `Barkhette er en liten, vakker vinrød hettesopp som vokser på mer eller mindre mosekledte stammer av edelløvtrær. Den har runde sporer, cheilocystidier med lange, fingeraktige utvekster og lange divertikulate caulocystider. Den forekommer ofte i stort antall og vokser ikke sjelden sammen med blå barkhette. Gamle, avblekete eksemplarer av de to artene kan være vanskelige å skille i felt. Blå barkhette har imidlertid kortere caulocystider. Barkhette forekommer om høsten og i milde perioder om vinteren, og opptrer vanligst etter kraftig nedbør. Den er temmelig vanlig på sør-østlandet, mer sjelden andre steder.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "145",
    name: "Blå barkhette",
    latinName: "Mycena pseudocorticola",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Supinae",
    },
    riskLevel: "LC",
    description: `Blå barkhette er en liten gråblå hettesopp som typisk vokser i grupper på stammer av edelløvtrær. Sporene er runde, og cheilocystidiene er kølleformede med lange utvekster. Den opptrer ofte sammen med barkhette, som likner og som også er svært lik mikrokopisk. Barkhette har midlertid en vinrød hatt. Eldre, avblekede eksemplarer kan skilles mikroskopisk på at de divertikulate caulocystidiene hos blå barkhette er korte (ikke lengre enn 37 µm), mens de ofte er mye lengre og slankere hos barkhette. Avblekede eksemplarer kan også lede tankene mot brun barkhette, men denne har cheilocystidier med mye kortere utvekster og mindre sporer. Helt hvite eksemplarer (med blygrå stilk) av blå barkhette er også observert. Blå barkhette forekommer om høsten og er vanligst seinhøstes. Den kan også forekomme i milde vinterperioder. Den er vanlig i Sør-Norge og er funnet opp til Nordland.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "146",
    name: "Brun barkhette",
    latinName: "Mycena supina",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Supinae",
    },
    riskLevel: "NT",
    description: `Brun barkhette er en liten hettesopp som vokser på stammer av edelløvtrær. Som ung er den brunlig på hatten, men blekner raskt og blir nesten helt hvit. Skivene er bredt tilvokste som hos de andre barkhettene, og sporene er runde. Sporene er imidlertid mindre enn hos barkhette og blå barkhette. I tillegg har cheilocystidiene mye kortere utvekster. Den kan forveksles med krembarkhette, som også har runde sporer, men som har glatte cheilocystidier. Glatte cheilocystidier har også blek barkhette, som makroskopisk også kan ha en viss likhet, men som har ellipsoide sporer. Brun barkhette vokser om høsten og er svært sjelden i Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "147",
    name: "Okerhette",
    latinName: "Mycena alexandri",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `En middels stor hettesopp med okerbrune farger som kan minne om en Galerina. Mikroskopisk er den karakterisert ved kølleformede cheilocystidier besatt med vorter og tynne utvekster. I tillegg mangler den pleurocystider. Okerhette forekommer seinsommer og høst under vier i alpine områder. Sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "148",
    name: "Jodoformhette",
    latinName: "Mycena arcangeliana",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "NT",
    description: `Jodoformhette er en middels stor hettesopp som opptrer i to forskjellige fargeformer. Den kan være gul til gulbrun eller mørkere, grå til gråbrun. De hvite skivene får ofte et rosa skjær med alderen. I frisk tilstand har den ingen spesifikk lukt, men lukter av jodoform når den tørker. Mikroskopisk kjennes den ved at cheilocystidene er store, kølleformede til ballongformede, og tett besatt med vorter eller korte utvekster. Den kan av og til forveksles med andre vedboende arter, som f. eks. rynkehette og sommerhette, men disse skilles lett mikroskopisk. Jodoformhette er langt vanligere sørover i Europa, men forekommer sjelden over hele Norge. Den vokser om høsten på stubber og nedfalte, mosekledde stammer av løvtrær.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "149",
    name: "Gulgrønn hette",
    latinName: "Mycena chlorantha",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "VU",
    description: `Gulgrønnhette er en mellomstor hettesopp med gulgrønn hatt, lukt av iodoform og med cheilocystidier tett besatt med vorter og korte utvekster. Den vokser om høsten i kystnære sanddyner og grasmark. Den har knapt noen forvekslingsarter i Norge, men kan likne jodoformhette, som har samme lukt og liknende farger, men som vokser på ved i løvskog. I Norge er gulgrønnhette naturlig nok sjelden, siden den har få naturlige voksesteder.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "150",
    name: "Stripehette",
    latinName: "Mycena filopes",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `Stripehette er en liten til mellomstor, grå til gråbrun hettesopp. Hatten er ofte silketrådig krakelert, og den lukter iodoform når den tørker (kjennes godt når soppen har vært oppbevart i en tett boks). Mikroskopisk kjennes den på små chelocystider av pinnsvin-typen, oftest 2-sporede basidier og forholdsvis rik forekomst av caulocystider. Den skilles ikke alltid så lett fra frosthette, men sistnevnte har gjerne et rødskjær på hatten; den har større og oftest mer langstilkede cheilocystidier og mangler caulocystider nesten helt. Stripehette forekommer sommer og høst i mange slags habitater og er temmelig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "151",
    name: "Potethette",
    latinName: "Mycena flavescens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `Mycena flavescens er en litt anonym, liten til mellomstor hettesopp med en hatt som varierer fra mørk brun til nesten hvit. Den har som oftest en svakt blekgul skiveegg, som imidlertid kan være vanskelig å se til og med i lupe. Lukten er svært karakteristisk, ubehagelig, som av rå potet. Mikroskopisk kjennes den på cheilocystidier av pinnsvin-typen og svært tjukke hatthudceller (opptil 25 µm). Den vokser om høsten blant strø på bakken, ofte på plener. Den er funnet nord til Nordland, men er forholdsvis sjelden. Både jodoformhette og gulgrønnhette likner, men de lukter begge av iodoform når de tørker.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "152",
    name: "Frosthette",
    latinName: "Mycena metata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `Frosthette er en liten til mellomstor hettesopp. Hatten er gråbrun, men oftest med et rødlig skjær i midten. Den lukter av iodoform når soppen tørker. Cheilocystidiene er av pinnsvintypen, tett besatt med vorter og korte utvekster. Fra stripehette, som likner, kan den skilles på de store, langstilkede cheilocystidiene, og at caulocystidier mangler (eller er svært sjeldne). Frosthette kan forekomme både sommer og høst, men er absolutt vanligst seinhøstes. Da kan den opptre i store mengder i nåledekket i granskog. Den kan imidlertid også finnes i mange andre miljøer, både i løv- og barskog. Av og til kan man finne frosthetter langt oppover stammene av edelløvtrær. Arten er vanlig og utbredt over hele landet, også i alpine områder.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "153",
    name: "Småhette",
    latinName: "Mycena mirata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `Småhette er en liten anonym, gråbrun til nesten hvit hettesopp. Den har 1-2-sporede basidier, store sylindriske sporer og små cheilocystidier av pinnsvintypen. Dette er en mindre art enn de andre i gruppa med tilsvarende cheilocystidier. Den skilles fra stripehette på et mindre antall skiver, den sylindriske sporeformen og bredere hatthudhyfer. Hvite eksemplarer kan forveksles med bladhetter, som for eksempel seljebladhette. Småhette har imidlertid bøyler også i 2-sporet form, mens 2-sporede bladhetter mangler bøyler. Småhette forekommer sommer og høst i mange slags habitater. Den vokser på mosedekte løvtrestammer, på småpinner og strø av både løv- og bartrær. Den er ofte å finne i nålestrø under einer. Småhette er sjelden i Norge, men trolig oversett på grunn av størrelsen.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "154",
    name: "Nepehette",
    latinName: "Mycena rapiolens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "",
    description: `Mycena rapiolens er en liten, mørk hettesopp med 4-sporede basidier, cheilocystidier tett besatt med korte utvekster og manglende bøyler. Den kan lett forveksles med frosthette, men skilles blant annet på svært brede hatthudshyfer og manglende bøyler. Den er også beskrevet med en reddikaktig lukt. Arten er meget sjelden i Norge og foreløpig bare registrert i Vestfold.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "155",
    name: "Blåbærhette",
    latinName: "Mycena septentrionalis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `Blåbærhette er en liten til mellomstor hettesopp med blåsvart til jordbrun hatt og en karakteristisk lukt av pelargonium. Cheilocystidiene er sekkeformede, ofte nærmest uten stilk og med en innsnevring på midten som et timeglass, og med noen få korte utvekster. Den vokser ofte sammen med frosthette, som mangler den karakteristiske pelargonium-lukten og isteden lukter av jodoform ved inntørking. Dessuten har frosthette gjerne store, langstilkede cheilocystidier uten innsnevring i midtpartiet. Blåbærhette forekommer om høsten og vokser i barskog, ofte i nålestrø under gran. Den er utbredt nord til Troms, men er ikke spesielt vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "156",
    name: "Gråfiolett hette",
    latinName: "Mycena urania",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "LC",
    description: `Gråfiolett hette er en forholdsvis liten hettesopp med en blågrå til gråfiolett hatt og ofte også med et blågrått skjær over både skiver og stilk. Den har cheilocystidier av pinnsvintypen (som frosthette), men lukter ikke av jodoform ved inntørking. Dermed bør den heller ikke kunne forveksles med andre norske hettesopper. Gråfiolett hette forekommer sommer og høst og kan finnes i ulike habitater, typisk blant mose og lyng i barskog. Den er funnet i alle deler av landet, men er forholdsvis sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "157",
    name: "Kremhette",
    latinName: "Mycena xantholeuca",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Filipedes",
    },
    riskLevel: "",
    description: `Mycena xantholeuca er en mellomstor, gulhvit hettesopp som på mange vis kan minne om elefenbenshette. Denne kjennes imidlertid på non-amyloide sporer og glatte, spoleformede cystidier. Fra de andre artene med "pinnsvinscystidier", skiller M. xantholeuca seg ved den gulhvite fargen i kombinasjon med lukt av jodoform ved inntørking, i tillegg til at den mangler pleurocystidier og at cheilocystidienes utvekster ofte har et lite, rundt hode. Mycena xantholeuca forekommer om høsten og er svært sjelden i Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "158",
    name: "Sylinderhette",
    latinName: "Mycena picta",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Pictae",
    },
    riskLevel: "LC",
    description: `Sylinderhette er en liten og svært karakteristisk hettesopp med sylinderformet hatt, brede, horisontale skiver og brungule hår ved stilkbasis. Cheilocystidiene er runde, ellipseformede eller kølleformede og har tynne, fingeraktige utvekster. Den kan ikke forveksles med noen annen hettesopp i Norge. Sylinderhette forekommer sommer og høst i mange slags habitater og er svært sjelden i Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "159",
    name: "Einerhette",
    latinName: "Mycena citrinovirens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "DD",
    description: `Einerhette er en liten, gulgrønn hettesopp, som vokser seinhøstes i nåledekket under einer. Mikroskopisk kjennes den på 2-sporede basidier, cheilocystidier med utvekster og fravær av bøyler. I felt kan den forveksles med gulhette, men denne har glatte cheilocystidier. I Norge er einerhette bare funnet på Tjøme i Vestfold, men er ganske sikkert oversett på grunn av et svært utilgjengelig habitat, og kan trolig finnes under einer også i andre kystnære deler av landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "160",
    name: "Bøkebladhette",
    latinName: "Mycena fagetorum",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "LC",
    description: `Bøkebladhette er en mellomstor, temmelig anonym, gråbrun hettesopp som vokser på nedfalne bøkeblad. Ytterligere kjennetegn er en seig, ofte bøyd stilk, en svak mellukt og smale, nesten sylindriske sporer og cheilocystidier med fingeraktige utvekster. Den kan lett forveksles med andre arter i samme habitat, og sikker bestemmelse er oftest avhengig av mikroskop. Bøkebladhette vokser om høsten og er knyttet til bøkens utbredelse, men er i Norge sjelden også i dette området.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "161",
    name: "Rynkehette",
    latinName: "Mycena galericulata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "LC",
    description: `Rynkehette er en foholdsvis stor, grå til gråbrun hettesopp, som fortrinnsvis vokser på løvved, men som også kan forekomme på barved. Den har en karakteristisk rynket hatt, en meget seig stilk og tydelig melsmak. Typisk er også de klubbeformede cheilocystidene med fingeraktige utvekster. Sommerhette kan være til forveksling lik, men skilles lett på glatte cheilocystidier. Flekkskivehette likner også og er dessuten ganske lik mikroskopisk. Men den har oftest rødbrune flekker, mangler melsmaken, har mindre sporer og nesten glatte hatthudceller. Rynkehette kan finnes hele året, så lenge det er plussgrader, og er svært vanlig i hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "162",
    name: "Eikehette",
    latinName: "Mycena inclinata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "LC",
    description: `Eikehette er en mellomstor, knippevoksende hettesopp, som først og fremst vokser på eikestubber. Den kan variere en del i fargene, men kjennes på en karakteristisk bølget hattkant, en stilk som blir rødbrun fra basis og oppover og på en sterk, krydret, mer eller mindre melaktig lukt. Cheilocystidene har fingeraktige utvekster. Sølvhette kan vokse i samme habitat, men skilles både på farger, lukt og mikroskopiske karakterer. Eikehette forekommer om høsten og følger eiketreets utbredelse, men er ikke spesielt vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "163",
    name: "Flekkskivehette",
    latinName: "Mycena maculata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "LC",
    description: `Flekkskivehette er en mellomstor til stor hettesopp som vokser i knipper på råtnende stubber av både løv- og bartrær. Typisk er den karakterisert av en forholdsvis mørk hatt som får rødbrune flekker med alderen, og som til slutt kan bli fullstendig rødbrun. Også skiver og stilk antar den samme rødbrune misfargingen. Hyfene i hatthuden er tilnærmet helt glatte, noe som skiller den klart fra rynkehette når rødflekkingen ikke er tydelig. Den sistnevnte skilles også på at den smaker av mel. En lite påaktet forvekslingsart er sølvhette, som også kan få rødbrune flekker. Den skilles imidlertid lett på mikroskopiske karakterer, blant annet sterkt divertikulate hatthudhyfer. Flekkskivehette opptrer om høsten og utbredt over store deler av landet, om enn ikke så vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "164",
    name: "Myrhette",
    latinName: "Mycena megaspora",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "LC",
    description: `Myrhette er en mellomstor til stor hettesopp, med en mørk grå-brun hatt og en seig, robust konsistens. Den kraftige, seige stilken har ofte langsgående furer (nesten som sølvhette) og er noe rotaktig forlenget. Arten kan være både 2- og 4-sporet og er karakterisert ved store, brede sporer, cheilocystidier med fingeraktige utvekster og divertiklate hatthudhyfer. Den kan likne på rynkehette, som generelt er lysere i fargene og som vokser på ved, og som i tillegg har noe mindre sporer. Myrhette kan forekomme sommer og høst og vokser typisk i Sphagnum i tørre myrer, men kan også vokse i andre habitater, som brent mark og fuktige plasser i barskog. Den er utbredt over hele landet, også i alpine områder.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "165",
    name: "Vinterhette",
    latinName: "Vinterhette",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Mycena",
    },
    riskLevel: "NT",
    description: `Vinterhette er en mellomstor hettesopp som vokser i klynger på gamle bøkestubber i milde vinterperioder. Hatten er brun og har en tjukk, gelatinøs hatthud, som sees tydelig i mikroskop. En annen karakteristisk mikroskopisk karakter er de små sporene. Vinterhette kan neppe forveksles med noen annen norsk hettesopp. Den er svært sjelden i Norge og er bare funnet i bøkeskog noen få steder i landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "166",
    name: "Gullkanthette",
    latinName: "Mycena aurantiomarginata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Luculentae",
    },
    riskLevel: "LC",
    description: `Gullkanthette er en middels stor hettesopp som er lett kjennelig på en sterkt oransje skiveegg, gul til oransjefarget hattkant og stilkbasis dekket av gul-oransje fibre. Mikroskopisk kjennes den på 4-sporede basidier og kølleformede cheilocystidier, tett besatt med korte utvekster. Gullkanthette forekommer temmelig vanlig i barskog sommer og høst, men kan også finnes i løvskog. Den har ingen spesielle forvekslingsarter i Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "167",
    name: "Rosehette",
    latinName: "Mycena rosella",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Luculentae",
    },
    riskLevel: "LC",
    description: `Rosehette er en liten til mellomstor hettesopp med en nydelig rosa hatt og rød skiveegg. Cheilocystidiene er glatte eller med noen få tynne utvekster. Den har knapt noen forvekslingsarter. Rosehette vokser i barskog, ofte i store grupper i lyng og nåledekke. Den forekommer om høsten og er ganske vanlig over hele landet opp til Troms.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "168",
    name: "Bregnehette",
    latinName: "Mycena pterigena",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Pterigenae",
    },
    riskLevel: "LC",
    description: `Bregnehette er en liten rosa hettesopp med rødoransje skiveegg, 4-sporede basidier og cheilocystidier med lange, tynne utvekster. Den vokser sommer og høst på råtnende stengler av ulike arter av bregner. Bregnehette har knapt noen forvekslingarter. Tuet bregnehette vokser også på bregner, men har en blekbrun til hvitaktig hatt og et større antall skiver. Bregnehette er funnet over hele landet og er temmelig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "169",
    name: "Bladhette",
    latinName: "Mycena capillaris",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "LC",
    description: `Bladhette er en svært liten hettesopp, som vokser senhøstes, ofte i store mengder, på nedfalne bøkeblad. Hatten er hvit til blek-grå; de fjernstilte skivene er hvite, og stilken er ofte temmelig mørk. Mikroskopisk er den karakterisert ved smale, sylindriske sporer og pæreformede cheilocystidier, tett besatt med små vorter eller korte utvekster. Den er svært lik eikebladhette, som utelukkende vokser på nedfalne eikeblad. De to artene kan som oftest skilles på fargen på hatt og stilk, skivefeste og sporebredde. Observasjoner av eikebladhette på bøkeblad og bladhette på eikeblad er tvilsomme, men kan ikke utelukkes. De bør i framtida undersøkes med DNA-analyser. Bladhette er utbredt i Sør-Norge der det finnes bøk.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "170",
    name: "Vierbladhette",
    latinName: "Mycena exilis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "LC",
    description: `Vierbladhette er en liten hettesopp som kan finnes på nedfalne, råtnende vierblad i alpint terreng. Den har en blekt brun til brun-rosa hatt, av og til helt rosa. Mikroskopisk kjennes den på cheilocystidier av pinnsvin-typen og 4-sporede basidier med bøyler. Den er svært lik grårosa bladhette, men skiller seg fra denne ved en noe mer brunlig hatt, 4-sporede basidier og ved at den har bøyler. Eikebladhette likner mikroskopisk, men har en hvit hatt og vokser på eikeblad. Vierbladhette er ikke uvanlig i tett vierkratt i fjellheimen og er funnet i flere fylker opp til 1400 m.o.h. De få registrerte funnene av arten skyldes nok først og fremst at den blir oversett.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "171",
    name: "Groshette",
    latinName: "Mycena guldeniana",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "",
    description: `Gros hette er en svært liten, gråbrun hettesopp som vokser på nedfalne, råtnende blad i alpine vierkratt. Den vokser ofte sammen med vierbladhette, men skilles på den brunlige hatten og glatte cheilocystidier. I lavlandet finnes seljebladhette, som også har glatte cheilocystidier. Den har imidlertid en nesten hvit hatt, litt bredere sporer og mindre prominente endeceller i hatthuden. Molekylære data gir støtte for å skille de to artene. Gros hette opptrer gjerne seint på høsten og har en kort sesong. Den er funnet i flere fylker og er antakelig ikke sjelden i egnede områder. Trolig er den først og fremst oversett på grunn av liten størrelse og utilgjengelig habitat.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "172",
    name: "Tuet bregnehette",
    latinName: "Mycena lohwagii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "LC",
    description: `Tuet bregnehette er en liten blekbrun til hvitaktig hettesopp som vokser ved basis av bregner, særlig strutseving. Den bør ikke kunne forveksles med den langt vanligere bregnehetten, som har en rosa hatt og rosafarget skiveegg. Tuet bregnehette vokser i knipper, noe bregnehetten ikke gjør. Tuet bregnehette forekommer om høsten og er sjelden. De fleste funn er fra nordlige deler av landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "173",
    name: "Eikebladhette",
    latinName: "Mycena polyadelpha",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "LC",
    description: `Eikebladhette er en bitteliten hvit hettesopp som forekommer seinhøstes på nedfalne, råtnende eikeløv. Hele soppen er hvit; den har temmelig fjernstilte, bredt tilvokste skiver og små pæreformede cheilocystidier tett besatt med vorter og korte utvekster. I felt kan den lett forveksles med hvit sokkelhette, som imidlertid har en liten basalskive ved stilkbasis og helt andre mikroskopiske karakterer. Rapporterte funn fra bøkeskog er trolig bladhette, som er svært lik. Det er få registreringer av eikebladhette i Norge, men den kan opptre i store mengder på sør-Østlandet i langvarige nedbørsperioder, og er nok oversett på grunn av størrelsen.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "174",
    name: "Starrhette",
    latinName: "Mycena riparia",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "DD",
    description: `Starrhette er en liten rosa-farget hettesopp som vokser på starr og ulike grasarter i våtmarksområder. Den har uregelmessige, divertikulate cheilocystidier, kølleformede til nesten runde, divertikulate caulocystidier og mangler bøyler. Rosa sumphette likner, men kjennes på mer nedløpende, brede skiver med gelatinøs egg, en gelatinøs hatthud, større sporer, og ved at den har bøyler. Starrhette forekommer om høsten og er sjelden. Den er bare funnet sør i landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "175",
    name: "Grårosa bladhette",
    latinName: "Mycena smithiana",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "LC",
    description: `Grårosa bladhette er en liten, rosa hettesopp som vokser på nedfalt, råtnende eikeløv. Skivene er forholdsvis brede, cheilocystidiene er små, pæreformede og tett besatt med vorter og små utvekster, basidiene er 2-sporede, og sporene temmelig smale. Den mangler bøyler. Vierbladhette er svært lik, men vokser på nedfalne vierblad i alpine vierkratt og av og til på bjørkeløv i samme områder, i tillegg til at den er 4-sporet og har bøyler. Grårosa bladhette vokser om høsten og er funnet nord til Troms, men er ikke vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "176",
    name: "Seljebladhette",
    latinName: "Mycena terena",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Polyadelphia",
    },
    riskLevel: "DD",
    description: `Seljebladhette er en liten hettesopp som kan finnes i små grupper på nedfalne, fuktige og råtnende seljeblad. Den har en hatt som først er blekt grå eller beige, men som snart blir hvit. Den tynne stilken er svart på svært unge eksemplarer, og den svarte fargen blir ofte værende i øvre del av stilken etter hvert som soppen vokser og utvikles. Til slutt blir hele stilken hvitaktig vannklar. I motsetning til de andre bladhettene, som har cheilocystidier med vorter og korte utvekster, har seljebladhette glatte cheilocystidier. I seinere år er det oppdaget en ny art med glatte cheilocystidier, som vokser på vierblad i alpine strøk. Den har fått navnet Gros hette, og skilles blant annet på en mer brunlig hatt. Seljebladhette vokser om høsten og er svært sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "177",
    name: "Rosa sumphette",
    latinName: "Mycena tubarioides",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Saetulipedes",
    },
    riskLevel: "DD",
    description: `Rosa sumphette er en liten rosa hettesopp som vokser på ulike grasarter i våtmark. Den har brede, nesten triangulære skiver med en elastisk, gelatinøs egg. Mikroskopisk kjennes den på en tydelig gelatinøs hatthud, gelatinøs skiveegg og relativt store sporer. En liknende art, som vokser i samme habitat, er starrhette. Den har imidlertid ikke gelatinøs hatthud og skiveegg, og mangler dessuten bøyler. Rosa sumphette forekommer om høsten. Den er sjelden i Norge, men kan godt være oversett på grunn av utilgjengelig habitat.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "178",
    name: "Melhette",
    latinName: "Mycena cinerella",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Cinerellae",
    },
    riskLevel: "LC",
    description: `Melhette er en liten hettesopp med grå-brun hatt, nedløpende skiver og mellukt. Den har 2- eller 4-sporede basidier og temmelig små cheilocystidier, besatt med få til mange fingeraktige utvekster. Melhette kan finnes både i barskog og løvskog og opptrer ofte i store mengder senhøstes. Den vokser over hele landet, også i alpine områder, og er ganske vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "179",
    name: "Furuhette",
    latinName: "Mycena clavicularis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Cinerellae",
    },
    riskLevel: "LC",
    description: `Furuhette er en liten til mellomstor hettesopp med brun hatt, nedløpende skiver og klebrig stilk. Mikroskopisk kjennes den blant annet på cheilocystidier med både korte og lange utvekster. Den forekommer sommer og høst og vokser typisk i nåledekket under bartrær, særlig furu. Klisterhette er en mulig forvekslingsart, men denne har en gelatinøs, avtrekkbar hatthud, og skiveeggen kan trekkes av som en elastisk tråd.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "180",
    name: "Høstmyrhette",
    latinName: "Mycena concolor",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Cinerellae",
    },
    riskLevel: "LC",
    description: `Høstmyrhette er en liten til mellomstor hettesopp som typisk vokser i Sphagnum. Hatten er mørk, skivene noe nedløpende, og den har ingen spesiell lukt. Mikroskopisk kjennes den blant annet på 4-sporede basidier med bøyler, ganske smale sporer og cheilocystidier med ulike utvekster. Melhette kan likne, men har vanligvis lysere hatt og lukter sterkt av mel. Høstmyrhette forekommer helst seint på høsten og er temmelig sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "181",
    name: "Falsk melhette",
    latinName: "Mycena pseudopicta",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Cinerellae",
    },
    riskLevel: "DD",
    description: `Mycena pseudopicta er en liten til mellomstor hettesopp med brun til gråbrun hatt, nedløpende skiver, 2-sporede basidier og cheilocystidier med grove utvekster, uten bøyler. Arten står nær melhette, som også kan opptre med 2-sporede basidier, men som har en sterk mellukt og cheilocystidier med mye tynnere utvekster. Den vokser om høsten i åpent landskap og lav buskvegetasjon. Foreløpig er Mycena pseudopicta ikke registrert med sikkerhet i Norge`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "182",
    name: "Alvehette",
    latinName: "Mycena latifolia",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Intermediae",
    },
    riskLevel: "NT",
    description: `Alvehette er en mellomstor, forholdsvis mørk hettesopp, som lett identifiseres mikroskopisk på grunn av store, spindelformede, glatte cystider som er tett besatt med korte utvekster i midtpartiet. Skivene er grå og forholdsvis bredt tilvokste, og stilken er mørk. Den lukter vanligvis ikke, men kan av og til ha en svak mellukt. En mulig forvekslingsart er Mycena silvae-pristinae, som er funnet i Danmark, men foreløpig ikke i Norge. Den skilles på at de korte utvekstene er plassert på spissen av cystidiene og ikke rundt midten. Alvehette kan finnes både i skog og myr og i åpen grasmark og forekommer om høsten. I Norge er den relativt sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "183",
    name: "Svelthette",
    latinName: "Mycena oligophylla",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Rarifoliatae",
    },
    riskLevel: "DD",
    description: `Svelthette er en bitteliten, hvit hettesopp som vokser dypt nede i Juncus-tuer. Den er bare funnet i typelokaliteten på Tjøme i Vestfold, hvor den ble samlet regelmessig i flere år. Svelthette minner påfallende mye om en vranghette (Hemimycena), og kan lett tas for å være en art i denne slekta. Men svelthette har amyloide sporer, noe som skiller den fra vranghettene. Den har glatte cystidier og temmelig smale sporer. Svelthette er funnet om høsten og er svært sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "184",
    name: "Prikkskivehette",
    latinName: "Mycena capillaripes",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Rubromarginatae",
    },
    riskLevel: "LC",
    description: `Prikkskivehette er en liten til mellomstor hettesopp med mørk rødbrun skiveegg og nitrøs lukt. Navnet har den fått fordi det som oftest med lupe er mulig å se mørke, rødbrune prikker på skiveflatene (pleurocystider). Mikroskopisk er arten karakterisert ved glatte cheilocystidier og rikelig med tilsvarende pleurocystider. Rødkanthette mangler den nitrøse lukten, har bredere sporer, mangler pleurocystider og vokser på ved. Brunkanthette, som også vokser på bakken, kan av og til likne, men skilles på cheilocystidier med utvekster og mangel på pleurocystider. Prikkskivehette opptrer sommer og høst på nåledekket under bartrær, en sjelden gang også under løvtrær. Den forekommer relativt sjelden i Sør-Norge, men er trolig oversett.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "185",
    name: "Brunkanthette",
    latinName: "Mycena olivaceomarginata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Rubromarginatae",
    },
    riskLevel: "LC",
    description: `Brunkanthette er en mellomstor hettesopp som gjerne finnes i åpen grasmark. Den kan være svært variabel, men hatten er oftest brunlig med en tone av gult, oliven, rosa eller rødt. Skiveeggen er farget med samme tone. Den har ofte en svak nitrøs lukt, men kan også være luktfri. Cheilocystidiene er gjerne spoleformede med lange, fingeraktige utvekster. Den nærmeste forvekslingsarten er gulhette, som kan være temmelig lik både makroskopisk og mikroskopisk. Noen mykologer anser dem til og med for å være samme art. Gulhette er imidlertid blekere og mer gul i fargene. Den har en sitrongul til hvitaktig skiveegg, mens skiveeggen hos brunkanthette har en eller annen variant av brunt. Gulhette og brunkanthette kan også skilles mikroskopisk, selv om forskjellene kan synes marginale. Cheilocystidiene er mer variable hos brunkanthette og har mer typisk fingeraktige utvekster. Den mangler caulocystidier, mens de er temmelig tallrike hos gulhette. I tillegg har de to artene forskjellig økologi. Brunkanthette forekommer om høsten og er relativt vanlig på egnede lokaliteter.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "186",
    name: "Fiolettkanthette",
    latinName: "Mycena purpureofusca",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Rubromarginatae",
    },
    riskLevel: "LC",
    description: `Fiolettkanthette er en mellomstor, vedboende hettesopp, med mer eller mindre framtredende lilla komponent i brunfargen på hatt og stilk og med sterkt fiolett-farget skiveegg. Cheilocystidiene er glatte og bredt avrundet, og mangler som regel bøyler. Rødkanthette er nærstående, men mangler det fiolette skjæret, i tillegg til at skiveeggen er mer rødbrun. Dessuten har den cheilocystidier med tilspisset, smal hals og med bøyler. Fiolettkanthette vokser om høsten på råtnende ved av bartrær og finnes ofte ved basis av gran- eller furutrær. Den er funnet opp til Nordland, men er ikke særlig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "187",
    name: "Prydhette",
    latinName: "Mycena renati",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Rubromarginatae",
    },
    riskLevel: "LC",
    description: `Prydhette er en mellomstor, nydelig farget hettesopp, med rødbrun hatt og gul stilk. Cheilocystidiene er glatte og spoleformede, og hatthudshyfene har grove, oppsvulmede utvekster. Den kan vanskelig forveksles med andre arter, og kjennes også lett i felt på grunn av den gule stilken. Den vokser sommer og høst mer eller mindre i knipper på løvved. Prydhette er utbredt i Sør-Norge og er relativt hyppig registrert. Den er imidlertid ikke så vanlig, og blir nok registrert fordi den er lett kjennelig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "188",
    name: "Rødkanthette",
    latinName: "Mycena rubromarginata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Rubromarginatae",
    },
    riskLevel: "LC",
    description: `Rødkanthette er en liten til mellomstor vedboende hettesopp med gråbrun hatt og tydelig rødbrun skiveegg. Den har bøyler og chelocystidier med tilspisset hals. Dette er en art som er lett kjennelig i felt. Fiolettkanthette likner, men har cheilocystidier med avrundet topp og mangler bøyler. Rødkanthette forekommer sommer og høst og vokser typisk på nedfalne greiner og kvister av bartrær, men kan også vokse på løvved. Den er utbredt over hele landet og er temmelig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "189",
    name: "Sommerhette",
    latinName: "Mycena abramsii",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `En mellomstor, gråbrun Mycena som vokser på stubber, mosekledde stammer og nedfalne greiner av fortrinnsvis løvtrær. Den er karakterisert av en vannholdig stilk, glatte, tilspissede cheilocystidier og nesten sylindriske sporer. Lukten er oftest mer eller mindre nitrøs. Sommerhette kan i felt lett forveksles med andre gråbrune hettesopper, som rynkehette, liten luthette og gråhette. Identifikasjonen kan være vanskelig blant annet fordi både lukten og den vannklare væsken i stilken av og til er temmelig fraværende, spesielt i litt tørre eksemplarer. De tilspissede cheilocystidiene, kombinert med ganske sylindriske sporer og divertikulate hyfer i pileipellis og stipitipellis, vil imidlertid avsløre identiteten. Sommerhette opptrer gjerne tidlig på året, allerede fra mai måned, men kan også finnes utover høsten. Den er utbredt over hele landet, og finnes også i fjellet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "190",
    name: "Gråhette",
    latinName: "Mycena aetites",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `En mellomstor til stor hettesopp som vokser om høstenpå plener, beitemarker og åpent grasland. Den har en mørk brun til nesten svart hatt, som blekner til lys grå i tørke. Skivene er grå til mørkt grå, og den har ofte en syrlig til reddikaktig lukt. Den lukter ikke nitrøst som den snarlike liten luthette. Mikroskopisk kan gråhette kjennes på glatte cheilocystidier som ofte er noe uregelmessig formet og med noen få grove utvekster, og divertikulate hyfer i både hatt- og stilkhud. Gråhette er funnet over hele landet nord til Nordland og forekommer om høsten.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "191",
    name: "Mørk stubbehette",
    latinName: "Mycena algeriensis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "NE",
    description: `Mørk stubbehette er en mellomstor til stor hettesopp karakterisert av vekst på stubber, mørk hatt, store, glatte cystidier og glatte hyfer både i hatthud og stilkhud. Den er sjelden over hele Europa og dårlig utredet. Den kan nok forveksles både med sølvhette og rynkehette, men disse skilles lett mikroskopisk. En mer nærstående art er vårhette, som kan være svært mørk som ung, men som blekner til nesten hvit med alderen og som har en sølvglinsende stilk.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "192",
    name: "Dysterhette",
    latinName: "Mycena austera",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "DD",
    description: `Dysterhette er en liten til mellomstor hettesopp med mørk, grå-svart hatt og mørkegrå skiver. Den hører til en gruppe av jordboende hettesopper med nitrøs lukt, der liten luthette er den vanligste. Dysterhette kan skilles fra disse ved at den har 4-sporede basidier, men mangler bøyler, og ved at de ytre hatthudshyfene avsluttes med noen svært karakteristiske, store og voluminøse celler med forholdvis grove utvekster. Arten er funnet to steder i Norge (Akershus og Vestfold) og forekommer seinhøstes.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "193",
    name: "Gulhette",
    latinName: "Mycena citrinomarginata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Gulhette er en liten til mellomstor hettesopp. Den er svært variabel i farger og utseende, men har som typisk kjennetegn en mer eller mindre gulaktig farge på hatten og gul skiveegg (som kan være vanskelig å se uten lupe). Det er også vanlig at stilken, som kan variere i farge fra gul til brun, er tett besatt med lange hår fra basis og et godt stykke oppover. Mikroskopisk kjennes arten blant annet på glatte cheilocystidier som er flaskeformede med forholdsvis lang spiss. Gulhette finnes i mange slags habitater. Den vokser på pinner og annet strø på bakken og er utbredt over hele landet, også i fjellet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "194",
    name: "Rimet luthette",
    latinName: "Mycena cretata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "DD",
    description: `Mycena cretata er en mellomstor, grå til gråbrun hettesopp i grasmark, med en karakteristisk hvit-pruinøs overflate på hatt og stilk, mørkegrå skiver og nitrøs lukt, og med svært lange, hårformede caulocystider. Arten er svært sjelden og er bare funnet på et par lokaliteter på Tjøme i Vestfold. Den tilhører komplekset rundt liten luthette, som bør utredes nærmere med DNA-studier.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "195",
    name: "Bruskhette",
    latinName: "Mycena laevigata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Bruskhette er en mellomstor, hvit hettesopp som vokser i knipper på barved. Skivene er bredt tilvokste med nedløpende tann; stilken er hvit, men mørkner fra basis. Mikroskopisk er den karakterisert ved glatte hatthudshyfer og divertikulate stilkhudshyfer, i tillegg til cheilocystidier med en lang og tynn spiss.Trolig har den ingen forvekslingsarter i Norge. Den forekommer sommer og høst og er temmelig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "196",
    name: "Liten luthette",
    latinName: "Mycena leptocephala",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Liten luthette er en liten til mellomstor, gråbrun hettesopp, som kan variere både i størrelse og farge, men som gjerne avsløres av en sterk nitrøs lukt. Det er flere arter som lukter nitrøst, så en sikrere karakter er de glatte stilkhudhyfene og de karakteristiske, oppsvulmede caulocystidene. Mørk luthette likner, men har mer lageniforme cheilocystidier, ugreinede utvekster i hatthudhyfene, og caulocystidiene er smalt sylindriske, hvis de i det hele tatt forekommer. Den sjeldne dysterhetten kjennes blant annet på at hatthudhyfene termineres av store, mangeformede celler, og ved at den mangler bøyler. Gråhette kan også likne, men den lukter ikke nitrøst og har divertikulate stilkhudhyfer. Liten luthette forekommer i mange slags habitater fra tidlig vår til sein høst. Den er svært vanlig over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "197",
    name: "Vårhette",
    latinName: "Mycena niveipes",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Vårhette er en mellomstor til stor hettesopp som vokser på løvved. Hatten er først mørk brun eller brunsvart, men blekner fort og blir grå til nesten hvit. Stilken er sprø, gråhvit eller hvit og har et skinnende, silkeaktig uttrykk. Den har store, glatte cheilocystidier og glatte hyfer både i hatt- og stilkhud. Sommerhette kan av og til likne, men mangler den silkehvite stilken. Den har også divertikulate hyfer i hatt- og stilkhud. En annen forvekslingsart er rynkehette, som har en mørkere og seig stilk, en rynket hattkant og som skilles lett mikroskopisk, bl. a. på cheilocystidier med fingeraktige utvekster. Vårhette er en art som typisk kommer i mai/juni, men den kan også dukke opp på høsten. Den er ikke vanlig, men utbredt over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "198",
    name: "Mørk luthette",
    latinName: "Mycena parca",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "DD",
    description: `Mørk luthette er en mellomstor, brunsvart til grå hettesopp. Den lukter nitrøst og kan lett forveksles med liten luthette. Den kan skilles fra liten luthette på den glatte stilken, ugreinede utvekster i pileipellis, lageniforme cheiolocystidier og nærmest fraværende (ikke-oppsvulmede) caulocystidier. Gråhette kan også likne, og vokser i samme habitat, men lukter ikke nitrøst og har divertikulate hyfer i stipitipellis. Mørk luthette forekommer om høsten i åpen grasmark og er sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "199",
    name: "Konglehette",
    latinName: "Mycena plumipes",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Konglehette er en mellomstor til stor hettesopp som vokser om våren på nedfalne grankongler. Hatten er daddelbrun og som oftest helt ustripet; den lukter nitrøst og har glatte cheilocystidier og glatte hyfer både i hatt- og stilkhud. I tillegg mangler den bøyler. Også andre nitrøst luktende hettesopper kan forekomme i samme habitat om våren, og særlig vårluthette kan være en mulig forvekslingsart. Den vokser oftest på morkne stubber, men kan også finnes på nedgravde grankongler. Den har imidlertid 2-sporede basidier, cheilocystidier med grove utvekster og divertikulate hyfer i hatt- og stilkhud. Konglehette er temmelig vanlig i granskog på Østlandet opp til Trøndelag.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "200",
    name: "Sølvhette",
    latinName: "Mycena polygramma",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Sølvhette er en ganske stor, gråbrun hettesopp som oftest har en sølvgrå, langsgående furet stilk. Den har brede sporer, cheilocystidier med utvekster og divertikulate hyfer i hatt- og stilkhud. Det fins flere aktuelle forvekslingsarter, men den sølvgrå, furete stilken vil oftest avsløre sølvhetta. Furingen er som oftest i hvert fall synlig øverst på stilken. Rødflekkingen, som av og til kan forekomme på hatt og skiver, kan føre til forveksling med flekkskivehette, men den skilles mikroskopisk, bl. a. på smalere sporer og annerledes cheilocystidier. Når furingen på stilken er lite framtredende kan sølvhette av og til være vanskelig å skille fra store eksemplarer av blankstilkhette. Denne har imidlertid færre antall skiver, smalere sporer og mangler bøyler. Sølvhette forekommer sommer og høst og vokser typisk både enslig og i grupper ved basis av eiketrær eller -stubber. Ganske vanlig i Sør-Norge. Funnet opp til Troms.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "201",
    name: "Raggsokkhette",
    latinName: "Mycena scirpicola",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "",
    description: `Mycena scirpicola er en liten til mellomstor gråbrun hettesopp med en svært karakteristisk "pudret" stilk, forårsaket av lange "håraktige" celler som lett sees i mikroskop. Arten er svært sjelden og har svakt utredet taksonomi. Den står nær liten luthette, men karakteriseres blant annet på de lange caulocystidiene, som kan bli helt opp til 300 µm lange. Ett funn fra Vestfold.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "202",
    name: "Vårluthette",
    latinName: "Mycena silvae-nigrae",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Vårluthette er en mellomstor, brun hettesopp med tydelig nitrøs lukt og som vokser på morkne barvedstubber om våren. Den har 2-sporede basidier og mangler bøyler. På grunn av årstiden kan den ikke forveksles med så mange andre arter. Konglehette lukter også nitrøst, men vokser på nedfalne grankongler og har 4-sporede basidier. Knippeluthette kan også av og til forekomme om våren, men den er også 4-sporet og har en tendens til at stilkhudshyfene gelatineres, i tillegg til at den har bøyler. Vårluthette er utbredt nord til Trøndelag og er temmelig vanlig rundt Oslofjorden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "203",
    name: "Knippeluthette",
    latinName: "Mycena stipata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Knippeluthette lukter nitrøst, som navnet antyder. Det er en middels stor hettesopp, som vokser i knipper på barved. Hatten er brun, skivene grå, og den brune stilken er ofte noe glatt og fuktig. Mikroskopisk kjennes den på 4-sporede basidier, glatte cheilocystidier og både hatt- og stilkhudshyfer innhyllet i et tynt, gelatinøst lag. Vårluthette kan likne, men er 2-sporet og har hatthuds- og stilkhudshyfer med utvekster. Knippeluthette forekommer fra sein sommer og utover høsten og er temmelig vanlig i alle deler av landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "204",
    name: "Svarthette",
    latinName: "Mycena ustalis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "DD",
    description: `Svarthette er en ganske karakteristisk, nitrøst luktende hettesopp. Hatten er jordbrun med et svart sentrum, og stilken er blygrå med et fint, hvitt pudderlag. Den bruner med alderen. Mikroskopisk kjennes arten på glatte hyfer både i stilk- og hatthud og glatte cheilocystidier. Svarthette har ingen nære forvekslingsarter. Det finnes flere arter som lukter nitrøst. Den vanligste er liten luthette. Den har imidlertid en blekere, brungrå hatt, sterkt divertikulate hatthudshyfer og oppsvulmede caulocystidier. Den sjeldne dysterhette har også divertikulate hatthudshyfer med svært karakteristiske, store endeceller, store, spoleformede cheilocystidier i tillegg til at den mangler bøyler. Svarthette er funnet i kystnært landskap, der den vokser i tett kratt av einer og nyperose. Svarthette vokser om høsten og er regelmessig i stort antall på typelokaliteten, men er pussig nok ikke registrert andre steder.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "205",
    name: "Olivenbrun luthette",
    latinName: "Mycena viridimarginata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Olivenbrun luthette er en mellomstor hettesopp med mer eller mindre olivenbrun farge på hatt, og honningfarget stilk, grønnbrun til gråbrun skiveegg og en svakt nitrøs lukt. Det er en temmelig variabel art, men bør likevel være mulig å bestemme allerede i felt på grunn av fargene. Mikroskopisk kjennes den på spoleformede til nesten sylindriske, glatte cheilocystidier og fravær av pleurocystidier. Olivenbrun luthette vokser på nedfalne greiner og morkne bartrestubber, av og til også på løvved. Den forekommer sommer og høst og er utbredt over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "206",
    name: "Blankstilkhette",
    latinName: "Mycena vitilis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Blankstilkhette er en forholdsvis liten grå til gråbrun hettesopp med en skinnende fuktig-glatt til nesten klebrig stilk, cheilocystidier med fingeraktige utvekster og mangel på bøyler. Den er temmelig variabel og har ingen åpenbare karaktertrekk i felt utover den fuktig-glatte, elastisk-stive stilken som blir skinnende blank når den tørker. Sølvhette kan av og til likne, men skilles i slike tilfeller på et større antall skiver, noe bredere sporer og hyppig forekommende bøyler. Blankstilkhette forekommer sommer og høst og vokser enkeltvis eller i små grupper på små barkbiter eller pinner av løvtrær på bakken, ofte delvis nedgravd. Den er funnet over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "207",
    name: "Flekkhette",
    latinName: "Mycena zephirus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fragilipedes",
    },
    riskLevel: "LC",
    description: `Flekkhette er en forholdsvis stor hettesopp med en brun til hvitaktig hatt dekket med brune flekker og en svært skjør, grå til brun stilk med et hvitfnokket eller sølvgrått dekke. Den vokser på bakken, ofte i store grupper, og kan finnes både i løv- og barskog. Mikroskopisk karakteriseres den av glatte hatthudshyfer, glatte cheilocystidier med en eller få grove utvekster og temmelig avlange sporer. Flekkhette forekommer om høsten og er vanlig i alle landsdeler.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "208",
    name: "Gallehette",
    latinName: "Mycena erubescens",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Lactipedes",
    },
    riskLevel: "NT",
    description: `Gallehette er en liten til mellomstor hettesopp som vokser om høsten på stammer av edelløvtrær. Den kjennes på en bitter smak, en utvannet hvit melkesaft i stilken, tendens til rødning ved brudd, svært variable cheilocystidier, spindelformede pleurocystider som ofte er fylt med lysbrytende partikler. Arten kan forveksles med små eksemplarer av sølvhette, som også kan forekomme i samme habitat. De mangler imidlertid den bitre smaken og har helt annerledes mikroskopiske karakterer. I Norge er gallehette relativt sjelden, men er trolig også oversett.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "209",
    name: "Melkehette",
    latinName: "Mycena galopus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Lactipedes",
    },
    riskLevel: "LC",
    description: `Melkehette er en mellomstor gråbrun hettesopp med hvit melkesaft som kommer til syne i brudd. Mikroskopisk kjennes den blant annet på store, spindelformede cheilocystidier. Den vokser sommer og høst i mange slags habitater og er vanlig over hele landet. Tørre eksemplarer viser av og til lite melkesaft, og da kan arten være vanskelig å skille fra andre gråbrune hettesopper i felt. De store, smale sporene og de store spoleformede cystidene er da gode karakterer. Både en nesten svart og en hvit form av melkehette er kjent. Disse kjennes som var. leucogala og var. candida. Den første har ofte vært regnet som en egen art.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "210",
    name: "Kantblodhette",
    latinName: "Mycena sanguinolenta",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Sanguinolentae",
    },
    riskLevel: "LC",
    description: `Kantblodhette er en liten til mellomstor hettesopp med brunlig hatt med rosa til vinrødt skjær. Den har skiver med rødbrun egg og blodrød væske i hatt og stilk, som kommer til syne i brudd. Cheilocystidiene har lang, tilspisset hals. Blodhette mangler den rødbrune skiveeggen og vokser på ved. Rødkanthette vokser også på ved og har ikke farget væske i hatt og stilk. Kantblodhette forekommer sommer og høst både i løv- og barskog. Den er utbredt over hele landet og er temmelig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "211",
    name: "Blodhette",
    latinName: "Mycena haematopus",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Galactopoda",
    },
    riskLevel: "LC",
    description: `Blodhette er en mellomstor, vedboende hettesopp som utgyder en blodrød melkesaft når den kuttes. Eneste mulige forvekslingsart er kantblodhette, som også har en blodrød melkesaft, om enn i mindre mengde. Sistnevnte har tydelig vinrød skiveegg (noe som vanligvis mangler hos blodhette) og dessuten spissere cheilo- og caulocystider. Blodhette forekommer sommer og høst på nedfalne greiner og råtnende løvved; i sjeldne tilfeller også på barved. Den er forholdsvis vanlig over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "212",
    name: "Safranhette",
    latinName: "Mycena crocata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Crocatae",
    },
    riskLevel: "LC",
    description: `Safranhette er en mellomstor hettesopp som typisk vokser på nedfalne kvister av bøk. Den har en oransje stilk og safranfarget melkesaft, og har knapt noen forvekslingsarter. Den kan finnes både sommer og høst, men er begrenset til bøkens utbredelse.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "213",
    name: "Flåhette",
    latinName: "Mycena epipterygia",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hygrocyboideae",
    },
    riskLevel: "LC",
    description: `Flåhette er en mellomstor hettesopp som vokser i mange slags habitater. Den er svært variabel, men har gjerne gule farger på hatt og stilk. Dessuten kjennes den lett ved en klebrig hatt og stilk, ved at den gelatinøse hatthuden lett kan flås av, og ved at skiveeggen kan trekkes av som en elastisk tråd. Det er beskrevet en rekke varieteter av denne arten; noen har også vært regnet som egne arter. Det er få holdepunkter for dette synet, men var. badiceps, som er vanlig i alpine områder, skiller seg ut ved at den har en svært mørk, nesten svart hatt og 2-sporede basidier. Mycena epipterygia var. pelliculosa mangler fullstendig gule farger og er muligens en egen art.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "214",
    name: "Tjømehette",
    latinName: "Mycena agrestis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fuliginellae",
    },
    riskLevel: "DD",
    description: `Tjømehette er en mellomstor hettesopp som typisk vokser i grasmark. Den har en gråsvart til gråbrun hatt med en gelatinøs, avtrekkbar hatthud og tydelig nedløpende skiver med avtrekkbar egg og klubbeformede cheilocystidier med grove utvekster. Den kan likne på klisterhette, men denne har mindre sporer og sylindriske cheilocystidier og forekommer med bartrær. Den kan også minne om flåhettene, som imidlertid skiller seg fra tjømehette ved at de har fruktlegemer med mer eller mindre gulfarge til stede. Et spørsmål som bør utredes nærmere, er om tjømehette kan være identisk med Mycena pelliculosa (beitehette), som har vært ansett som en varietet av flåhette, men som muligens er en egen art. Det er bare gjort noen få registreringer av tjømehette, og alle er fra Tjøme i Vestfold. Den forekommer om høsten.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "215",
    name: "Klisterhette",
    latinName: "Mycena vulgaris",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Fuliginellae",
    },
    riskLevel: "LC",
    description: `Klisterhette er en liten til mellomstor, gråbrun hettesopp med klebrig hatt og stilk og nedløpende skiver med elastisk, avtrekkbar egg. Den sjeldne tjømehetten likner, men skiller seg ved at den har noe større sporer og kølleformede cheilocystidier med grove utvekster. Den vokser i grasmark og er ikke funnet i barskog. På grunn av klebrigheten på hatt og stilk kan klisterhette også bringe tankene mot flåhette, men denne har gjerne fruktlegemer med mer eller mindre innslag av gulfarge, noe klisterhette ikke har. Flåhette har heller ikke nedløpende skiver. En annen art med svakt klebrig hatt og stilk er furuhette. Den har imidlertid ikke avtrekkbar hatthud og skiveegg og er helt annerledes mikroskopisk. Klisterhette forekommer om høsten og vokser gruppevis i nålestrø under bartrær. Den er vanlig og utbredt over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "216",
    name: "Mørkskivereddikhette",
    latinName: "Mycena diosma",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Calodontes",
    },
    riskLevel: "NE",
    description: `Mycena diosma er en mellomstor til stor hettesopp som lett kan forveksles med reddikhette. Den vokser i rik bøkeskog og kjennes på fiolett hatt, mørk-fiolette skiver og en svak lukt av sigarkasse blandet med reddiklukt. Mikroskopisk skilles den fra reddikhette ved at den (så godt som helt) mangler pleurocystider. I Norge er den svært sjelden og bare registrert sikkert én gang.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "217",
    name: "Bøkereddikhette",
    latinName: "Mycena kuehneriana",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Calodontes",
    },
    riskLevel: "NE",
    description: `Mycena kuehneriana er en mellomstor, reddikluktende hettesopp med brunlig rosa-lilla hatt, nedløpende skiver og amyloide sporer. Den hører til gruppen av reddiksopper og likner mest på sumpreddikhette, som imidlertid har inamyloide sporer og mangler pleurocystider. Mycena kuehneriana er svært sjelden, og bare funnet én gang i Norge. Den er oppgitt å vokse under eik, men det norske funnet er fra bøkeskog.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "218",
    name: "Sumpreddikhette",
    latinName: "Mycena pearsoniana",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Calodontes",
    },
    riskLevel: "LC",
    description: `Sumpreddikhette er en mellomstor hettesopp med rosa- til fiolettbrune farger, reddiklukt, nedløpende skiver, non-amyloide sporer og fravær av pleurocystidier. Den står nær reddikhette, men skilles fra denne på nedløpende skiver, non-amyloide sporer og manglende pleurocystidier. Aller mest likner nok den sjeldne Mycena kuehneriana, men den har amyloide sporer og har pleurocystidier. Sumpreddikhette forekommer sommer og høst i litt fuktige habitater, både i løvskog og barskog. Den er ikke uvanlig i fuktig vierkratt i alpine områder. I Norge er sumpreddikhette ganske sjelden og er først og fremst funnet på Østlandet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "219",
    name: "Lundreddikhette",
    latinName: "Mycena pelianthina",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Calodontes",
    },
    riskLevel: "VU",
    description: `Lundhette er en stor og kraftig hettesopp med brunlilla til grålilla hatt, reddiklukt og svartfiolett skiveegg. Den kan ikke forveksles med noen annen norsk hettesopp, men Mycena lammiensis, som foreløpig bare er funnet i Finland, er svært lik. Den siste identifiseres først og fremst på noe bredere sporer (alltid bredere enn 4 µm). Lundhette forekommer om høsten. Den vokser typisk på bakken i europeiske bøkeskoger. I Norge er den funnet i sørlige bøkeskoger (Vestfold), men vokser under or i Midt-Norge og Nord-Norge. Unntaksvis er den også funnet under gran. Lundhette er svært sjelden i Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "220",
    name: "Reddikhette",
    latinName: "Mycena pura",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Calodontes",
    },
    riskLevel: "LC",
    description: `Reddikhette er en mellomstor til stor, kraftig hettesopp. Den kan variere mye i fargene, men det går som regel i varianter av fiolett. Ellers kjennes arten på en sterk reddiklukt. Det har vært beskrevet en mengde varieteter og former av reddikhette basert på ulike farger, men det er svake holdepunkter for å opprettholde disse som egne taksonomiske enheter. Mycena diosma, som gjerne har en umiskjennelig komponent av sigareske blandet med reddiklukten, er også funnet i Norge. Den kjennes ellers på sterkere lillafarger og at den så godt som fullstendig mangler pleurocystidier. Reddikhette kan finnes sommer og høst både i løvskog og barskog og er temmelig vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "221",
    name: "Blekrosa reddikhette",
    latinName: "Mycena rosea",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Calodontes",
    },
    riskLevel: "LC",
    description: `Blekrosa reddikhette er en stor og kraftig hettesopp med rosa hatt, hvite til rosa skiver og stilk, og med reddikaktig lukt. Den likner reddikhette, men er mer rosa på hatten. Et godt kjennetegn er også stilken som ofte er utvidet mot basis. Blekrosa reddikhette forekommer sommer og høst og vokser typisk under eik og bøk. Den ser ut til å ha en preferanse for kalkholdig jord. Den er utbredt i Sør-Norge, men er ikke vanlig.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "222",
    name: "Fagerhette",
    latinName: "Atheniella adonis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Adonideae",
    },
    riskLevel: "LC",
    description: `En liten til middels stor hette med rød hatt, rosa til hvite skiver og rosa til hvit stilk. Mikroskopisk kjennes den på 2-sporede basidier, glatte cheilocystidier og inamyloide sporer. Fagerhette vokser om høsten blant gras og mose, på små pinner eller annen ved i både barskog og løvskog. Den forekommer også i alpine vierkratt. I Norge er fagerhette ikke vanlig, men er funnet over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "223",
    name: "Elfenbenshette",
    latinName: "Atheniella flavoalba",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Adonideae",
    },
    riskLevel: "LC",
    description: `Elfenbenhette er en mellomstor, elfenbenshvit eller gulhvit hettesopp med inamyloide sporer og glatte cheilocystidier. Den vokser sommer og høst i mange slags habitater, ofte på mosepåvirkede grasplener. Elfenbenhette har flere karaktertrekk felles med vranghettene (Hemimycena) og kan være vanskelig å skille fra nålevranghette, Hemimycena lactea. Sistnevnte har imidlertid helt hvit hatt og annerledes cheilocystidier. Mycena xantholeuca kan også likne, men har amyloide sporer og cheilocystidier av pinnsvintypen. Prakthette, som vanligvis er delikat rosa i fargen, kan blekne og bli nesten hvit. Derfor har noen oppfattet den som en rosa form av elfenbenhette. Mikroskopisk er det lite som skiller dem. (Se prakthette.) Elfenbenhette er forholdsvis vanlig over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "224",
    name: "Prakthette",
    latinName: "Atheniella floridula",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Adonideae",
    },
    riskLevel: "LC",
    description: `Prakthette er en mellomstor hettesopp med rød til rosa hatt, som blekner mot gulhvit, oftest med et rosa skjær. Den forekommer i samme slags habitat som elfenbenhette, som den likner når den blekner, og som den vanskelig kan skilles fra mikroskopisk. Prakthette har av noen vært betraktet som en rosa form av elfenbenhette, men her regnes den som en egen art. Grundigere studier er nødvendig for å få avklart dette spørsmålet. En skillekarakter kan være at avblekede prakthetter gjenvinner sin rosa farge ved tørking, mens elfenbenhette forblir gulhvit. Prakthette forekommer sommer og høst og er relativt sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "225",
    name: "Aprikoshette",
    latinName: "Atheniella leptophylla",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Adonideae",
    },
    riskLevel: "NE",
    description: `Aprikoshette er en vakker liten hettesopp med aprikos-farget hatt og en rotforlenget stilk som mørkner fra basis. Den har inamyloide sporer og er beslektet med elfenbenhette, prakthette og fagerhette, men skilles lett fra disse allerede i felt. Arten forekommer om høsten i løv- eller blandingsskog. Den er ikke med sikkerhet registrert i Norge, men kan kanskje forventes å bli funnet i sørligere deler av landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "226",
    name: "Rød gulfothette",
    latinName: "Mycena acicula",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Aciculae",
    },
    riskLevel: "LC",
    description: `En svært karakteristisk, liten hettesopp med oransjerød hatt og gul stilk. Mikroskopisk kjennes den på glatte cheilocystidier og inamyloide sporer. Den vokser på nedfalne pinner, bark, nålestrø og visne plantestilker i fuktig miljø, og er temmelig vanlig i Norge. Ofte blir den funnet sammen med kvisthette. Rød gulfothette kan forekomme fra tidlig på sommeren til seinhøstes. Fagerhette kan likne, men skilles blant annet på glatte stilkhudshyfer. Enda mer lik er kanskje kromgul bregnehette, men den har en mer gul hatt, skivene er bredt tilvokste eller nedløpende med en kort tann, og skiveeggen er oransje eller gul.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "227",
    name: "Kromgul bregnehette",
    latinName: "Mycena oregonensis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Oregonenses",
    },
    riskLevel: "NT",
    description: `Kromgul bregnehette er en liten oransjegul hettesopp med en karakteristisk spiss hatt og gul skiveegg. Denne vakre hettesoppen kan neppe forveksles med noen annen hettesopp. Rød gulfothette kan likne noe, men den har en mer rødlig hatt og har ikke farget skiveegg. Dessuten er de mikroskopisk svært forskjellige. Rød gulfothette har en hypoderm bygd opp av runde celler, mens de er avlange hos kromgul bregnehette. Stipitipellis er divertikulat hos rød gulfothette, mens den er glatt hos kromgul bregnehette. Dessuten mangler kromgul bregnehette bøyler. Arten kan finnes både sommer og høst på fuktig jord i gran- og blandingsskog, i strø av blad, nåler og bregnerester. Den er ganske sjelden i Norge.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "228",
    name: "Krembarkhette",
    latinName: "Phloeomana alba",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hiemales",
    },
    riskLevel: "NT",
    description: `En liten hvit til brun-beige hettesopp som vokser om høsten på mer eller mindre mosekledde stammer av edelløvtrær. De hvite skivene er bredt tilvokste til noe nedløpende. Mikroskopisk kjennes krembarkhette på runde sporer, glatte cheilocystidier og glatte hatthudshyfer med grove, avrundede utvekster. Den kan forveksles med blek barkhette, som imidlertid ikke har nedløpende skiver, og som mikroskopisk blant annet skilles på hatthudshyfer med tynnere utvekster og ellipsoide sporer. Kvisthette har noe nedløpende skiver, men sporene er ellipsoide, og hatthudshyfene har tynnere utvekster. Krembarkhette forekommer om høsten og er forholdsvis vanlig i sørlige deler av landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    name: "Svartpukkelhette",
    latinName: "Phloeomana atropapillata",
    id: "229",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hiemales",
    },
    riskLevel: "VU",
    description: `Mycena atropapillata er en forholdsvis liten til mellomstor hettesopp som er karakterisert av en distinkt, svart papill og rotforlenget stilk, som riktignok noen ganger kan være temmelig redusert. Den vokser alltid på bakken, og ser i Norge ut til å ha en forkjærlighet for tørre, kalkholdige bergknauser. Mulige forvekslingsarter, som kvisthette og blek barkhette, vokser på ved. Typiske mikroskopiske karakterer er inamyloide sporer, hatthudceller med fingeraktige utvekster, en heterogen skiveegg med sylinderformede cheilocystidier blandet med basidier. Arten forekommer sommer og høst og er svært sjelden over hele Europa. I Norge er den funnet noen få ganger på sør-østlandet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "230",
    name: "Barkvisthette",
    latinName: "Phloeomana clavata",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hiemales",
    },
    riskLevel: "LC",
    description: `Barkvisthette er en liten gråbrun hettesopp som vokser på barved. Den har nedløpende skiver, non-amyloide, bredt ellipsoide til nesten runde sporer og glatte, spindel- til flaskeformede cheilocystidier. Den kan være både 2- og 4-sporet. Bøyler forekommer i 4-sporet form, men ikke i 2-sporet form. Kvisthette kan likne, men har smalere sporer og nesten sylindriske cheilocystidier. Barkvisthette opptrer om høsten. Den er sjelden, men forekommer ikke så uvanlig på einer langs kysten.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "231",
    name: "Blek barkhette",
    latinName: "Phloeomana hiemalis",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hiemales",
    },
    riskLevel: "LC",
    description: `Blek barkhette er en liten hettesopp som vokser på mer eller mindre mosekledte edelløvtrestammer, ofte sammen med andre arter av hettesopp. Den har oftest en ganske blek, lys brun, beige til nesten hvit hatt, men med et mye mørkere sentrum. Skivene er smalt tilvokste, sporene bredt eplekjerneformede, non-amyloide. Den kan forveksles med flere arter i samme habitat, kanskje først og fremst krembarkhette og gipshette, men også kvisthette kan være en forvekslingsart. Krembarkhette har runde sporer og litt nedløpende skiver. Gipshette er vanligvis helt hvit eller elfenbenhvit og mangler den mørke midten på hatten som er typisk for blek barkhette. I tillegg har den nesten helt glatte hatthudhyfer, mens de er divertikulate hos blek barkhette. Kvisthette skilles også på noe nedløpende skiver, i tillegg til nesten sylinderformede cheilocystidier. Blek barkhette forekommer sommer og høst, gjerne seint i sesongen. Den kan også opptre i milde vintermåneder. De fleste registreringer i Norge er gjort på sør-østlandet, hvor den er ganske vanlig. Den er funnet nord til Nordland.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "232",
    name: "Gipshette",
    latinName: "Phloeomana minutula",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hiemales",
    },
    riskLevel: "NT",
    description: `Gipshette er en liten til mellomstor, gulhvit hettesopp som vokser på mer eller mindre mosedekte løvtrestammer. Den kan lett forveksles med andre hettesopper i samme habitat, som f. eks. blek barkhette og krembarkhette. Gipshette skiller seg fra disse ved at den har glatte hyfer i hatthuden. Blek barkhette er gjerne mye mørkere i sentrum av hatten, og krembarkhette har noe nedløpende skiver og runde sporer. Gipshette ser nesten ut som en elfenbenhette, men denne vokser ikke på ved og har annerledes cheilocystidier og tydelig divertikulate hyfer i hatthuden. Gipshette forekommer om høsten og er sjelden.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "233",
    name: "Kvisthette",
    latinName: "Phloeomana speirea",
    classifictation: {
      division: "Stilksporesopper",
      class: "Ekte hymeniesopper",
      order: "Skivesoppordenen",
      family: "Mycenaceae",
      genus: "Hettesopper",
      subgenus: "Hiemales",
    },
    riskLevel: "LC",
    description: `Kvisthette er en liten gråbrun til gulbrun hettesopp, som vokser på stubber og nedfalne kvister og greiner av løvtrær. Den har litt nedløpende skiver, 2-sporede basidier, non-amyloide, ellipsoide sporer, nærmest sylinderformede cheilocystidier og mangler bøyler. Kvisthette er stort sett lett å bestemme i felt. Blek barkhette har ikke nedløpende skiver, og har mer spoleformede cheilocystidier. Krembarkhette har runde sporer og annerledes ornamentering i hatthudshyfene. Barkvisthette kan også likne, men vokser vanligvis på barved; sporene er bredt ellipsoide til nesten runde, og cheilocystidiene er spoleformede med lang hals. Kvisthette forekommer sommer og høst og er vanlig over hele landet.`,
    characteristics: ``,
    habitatAndPrevalence: ``,
    similarSpecies: ``,
  },
  {
    id: "234",
    name: "Fjellkartlav",
    latinName: "Rhizocarpon alpicola",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Fjellkartlav er en vanlig art på stein i fjellet, og kan, sammen med vanlig kartlav, gi hele fjellsider et gult preg. Arten er synlig på lang avstand. Fjellkartlav gjenkjennes på de store, gule areolene, men for sikker bestemmelse må man kontrollere at den også har store, to-rommete (én tverrvegg mellom) sporer, og at den ikke reagerer ved tilførsel av kalilutløsning (K–).`,
    characteristics: `Fjellkartlav har et areolert thallus som er opptil 20 cm i diameter. Prothalluset er godt utviklet, svart, og noen ganger svakt pruinøst. Areolene er 1,5–3 mm i diameter, sterkt gule (svært sjelden er de blekt grå), og matte. De er sammenstilte til vidt spredte, vanligvis oppsprukne, og ganske tykke. Videre er areolene runde til kantete eller irregulære, flate til moderat konvekse, og glatte eller sjeldent svakt ru. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1,5 mm i diameter, svarte, og ikke pruinøse. De er runde til kantete, flate til svakt konvekse, og med utydelig kant. Excipulumet er rødbrunt, og reagerer rødt med tilførsel av K (K+ rødt), mens hypotheciet er mørkebrunt, og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst, og epihymeniet er lyst brunt eller delvis mørkebrunt, og reagerer svakt rødt med tilførsel av K (K+ svakt rødt). Fjellkartlav har ingen krystaller eller gryn i apotheciene. I hver ascus er det 8 ascosporer, som er 1-septerte, mørkebrune, og 18–32 × 9–15 µm. `,
    habitatAndPrevalence: `Fjellkartlav er vanlig på silikatstein i fjellet, og er også spredt i lavlandet. Den forekommer fra eksponerte rabber og topper til snøleier.`,
    similarSpecies: ``,
  },
  {
    id: "235",
    name: "Elvekartlav",
    latinName: "Rhizocarpon amphibium",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Elvekartlav vokser på svaberg og steiner langs elver og innsjøer i hele landet. Den er ganske vanlig, selv om den er relativt lite samlet. Arten kjennes i felt på grå areoler som vokser jevnhøyt med apothecieskiven og delvis litt innover den.`,
    characteristics: `Thallus er areolert til oppsprukket og opp til 5 cm i diameter. Prothallus er ofte dårlig utviklet, svart og vanligvis svakt pruinøst. Areolene er opp til 0,5 mm i diameter, mellomgrå og matte. Areolene er sammenhengende, kantete, flate til svakt konvekse eller ofte vorteformete. Margen reagerer ikke med KI (KI–). Apotheciene er opptil 1 mm i diameter, svarte og ikke pruinøse.
    
    Apotheciene er ofte nedsenket mellom areolene, de er runde til kantete, holder seg mer eller mindre flate og er vanligvis med utydelig kant. Excipulumet er smalt og brunlig, eller delvis grønnsvart i randen og innvendig noen ganger lysere brunt. Excipulumet reagerer ikke med tilførsel av K (K–). Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst. Epihymeniet er grønnlig til rødbrunt og reagerer enten ikke med tilførsel av K, eller det blir svakt rødt (K– eller K+ svakt rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Ascosporene er muriforme, vedvarende fargeløse eller svakt brune når de blir gamle, 25–32 × 11–16 µm. `,
    habitatAndPrevalence: `Arten vokser på silikatberg i sprøyte- og oversvømmelsesonene ved bekker og innsjøer. Den er sparsomt samlet.`,
    similarSpecies: ``,
  },
  {
    id: "236",
    name: "Rhizocarpon anaperum",
    latinName: "Rhizocarpon anaperum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon anaperum er en lite kjent art som må studeres nærmere. Den er beskrevet fra Finland og er ellers kjent fra spredte funn i Nordvest-Europa og Nord-Amerika. Det norske materialet er med noe tvil bestemt til arten.`,
    characteristics: `Thallus er areolert og blir opptil 5 cm i diameter. Hypothallus er tynt, svart og delvis manglende. Areolene er dårlig utviklet, flate eller svakt konvekse og danner en tynn, grynet og sammenhengende skorpe. Areolene er blekt brune eller blekt grå, matte og ikke pruinøse. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opp til 0,5 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde, flate til svakt konvekse og med en vedvarende kant. Excipulumet er mørkt olivenbrunt i randen, blekt til fargeløst i indre del og inneholder spredte krystaller som løses i K. Excipulumet reagerer ikke når K tilføres (K–). Hypotheciet er middels brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst og inneholder ingen krystaller. Epihymeniet er olivenbrunt og reagerer ikke når K tilføres (K–). Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse og måler 31–39 × 14–17 µm.`,
    habitatAndPrevalence: `Rhizocarpon anaperum vokser på silikatstein.`,
    similarSpecies: ``,
  },
  {
    id: "237",
    name: "Rhizocarpon atroflavescens",
    latinName: "Rhizocarpon atroflavescens",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon atroflavescens tilhører komplekset rundt vanlig kartlav (R. geographicum), og skilles fra denne hovedsakelig ved å ha pruinøst hypothallus og noe mindre sporer. Den vokser på kalkrik stein, noe som kan forklare forekomsten av pruina, som er utskilt kalsiumoksalat. Genetiske studier er nødvendige for å avgjøre om dette er en distinkt art.`,
    characteristics: `Thallus er areolert eller delvis oppsprukket og blir opp til 3 cm i diameter eller flere thalli er sammenvokst. Prothallus er godt utviklet, er svart og vanligvis hvit-pruinøst. Areolene er opptil 1,2 mm i diameter, sterk gule, matte og vanligvis svakt hvit-pruinøse. Areolene er sammenstilte, tykke, kantete, flate til moderat konvekse og glatte. Margen blir mørk fiolett med tilførsel av KI (KI+ mørk fiolett).
    
    Apotheciene er opptil 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til kantete, flate til svakt konkave og med tynn kant. Excipulumet er bruntsvart og blir rødt når K tilføres (K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mellombrunt og blir rødt når K tilføres (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er (1–) 3-septerte til submuriforme, ofte med uregelmessig størrelse og form, mørkt grønnbrune og måler 10–24 × 6–10 µm.`,
    habitatAndPrevalence: `Rhizocarpon atroflavescens vokser på kalkrikt berg i fjellet. Arten er sparsomt samlet.`,
    similarSpecies: ``,
  },
  {
    id: "238",
    name: "Brunsvart kartlav",
    latinName: "Rhizocarpon badioatrum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Brunsvart kartlav er en vanlig art på stein i Norge, både i lavlandet og i fjellet. Den vokser ofte på litt fuktige steder, som ved bekker eller innsjøstrender. Den tilhører en liten gruppe arter som har store, brune, to-rommete sporer og rødbrunt epihymenium som ikke inneholder krystaller. Blant disse artene, kjennes brunsvart kartlav på mangel på lavsyrer i thallus. Gruppen er under revisjon, og taksonomien som presenteres her er midlertidig.`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er vanligvis godt utviklet, og er svart. Areolene er opptil 2 mm i diameter, mellombrune til mørkebrune, noen ganger delvis gråbrune og de er matte. Areolene er sammenhengende, tykke, vanligvis kantete eller tannete og mer eller mindre flate. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte og uten pruina. Apotheciene er runde til kantete, forblir mer eller mindre flate og har kant. Excipulumet er brunsvart i randen, rødbrunt i indre del og blir rødt når K tilføres (excipulum K+ rødt). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet rødbrunt og blir rødt når K tilføres (K+ rødt). Epihymeniet kan inneholde små, røde gryn som løses i K. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, blir snart mørkebrune og måler 27–38 × 13–19 µm.`,
    habitatAndPrevalence: `Brunsvart kartlav vokser på silikatberg, ofte på fuktige steder eller nær innsjøer og elver, både i lavlandet og i fjellet. Arten er vanlig.`,
    similarSpecies: ``,
  },
  {
    id: "239",
    name: "Tosporet skjoldkartlav",
    latinName: "Rhizocarpon bolanderi",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "CR",
    description: `Tosporet skjoldkartlav er en overveiende Nord-Amerikansk art som i Europa bare er kjent fra en eneste lokalitet, på svabergene ved Hallandsfossen i Valle. Her ble den oppdaget i 1955, og bestanden er fortsatt tilstede. Arten er lett å kjenne på de store, skjoldformede, brune areolene med grå kant og ved at den har bare to sporer i hver ascus. Våre to andre skjoldkartlaver har åtte sporer i ascus.`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er godt utviklet, og er svart. Areolene er opptil 1,2 mm i diameter, mellombrune og matte til glinsende, med en grå til svart og noe buktet kant. Areolene er spredtstilte til sammenstilte, mer eller mindre runde, flate til dypt konkave og skjoldformede. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde, forblir mer eller mindre flate og har en distinkt kant. Excipulumet er lysebrunt i indre del og inneholder krystaller som løses i K. Randen er brunsvart og reagerer rødt når K tilføres (K+ rød). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mellombrunt, inneholder krystaller som løses i K og blir rødt når K tilføres (epihymenium K+ rødt). Det er 2 ascosporer i hver ascus. Sporene er eumuriforme, mørkt grønnbrune og måler 40–50 × 18–32 µm.`,
    habitatAndPrevalence: `Tosporet skjoldkartlav vokser på surt, eksponert, hellende berg nær elv. I Norge (og Europa) er arten kun kjent fra én lokalitet, Hallandsfoss i Valle i Aust-Agder, hvor den ble oppdaget i 1955.`,
    similarSpecies: ``,
  },
  {
    id: "240",
    name: "Rhizocarpon caeruleoalbum",
    latinName: "Rhizocarpon caeruleoalbum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon caeruleoalbum er en kritthvit art på kalkrik stein som i Norge bare er kjent fra noen få funn i Nord-Norge. Den er antagelig mye oversett da den er morfologisk svært lik langt vanligere arter i samme habitat, særlig kalkkartlav R. umbilicatum, snøkartlav R. chioneum og Porpidia speirea. Ved mikroskopisk og kjemisk undersøkelse er den imidlertid lett å bestemme.`,
    characteristics: `Thallus er areolert eller oppsprukket til delvis sammenhengende og blir opptil 5 cm i diameter. Hypothallus er dårlig utviklet eller fraværende, svart, og hvit-pruinøst. Areolene er opp til 1,5 mm i diameter, rent hvite til gråhvite, matte og pruinøse. Areolene er hovedsakelig kantete, flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1,5 mm i diameter og svarte. Apotheciene er hovedsakelig runde, flate til svakt konvekse, med en tykk, vedvarende og vanligvis tydelig pruinøs kant og med en ikke-pruinøs eller mer sjelden svakt pruinøs skive. Excipulumet er mørkt grønnbrunt i randen, innvendig lysebrunt til fargeløst, inneholder krystaller som delvis løses i K og excipulumet reagerer gult når K tilføres (excipulum K+ gult). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (hypthecium K–). Hymeniet er fargeløst. Epihymeniet er olivengrønt og inneholder krystaller som løses i K. Epihymeniet blir klarere grønt når K tilføres og krystallene blir gule (epihymenium K– krystaller K+ gule). Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, vedvarende fargeløse eller blir etter hvert svakt grønne og måler 16–20 × 8–10 µm`,
    habitatAndPrevalence: `Rhizocarpon caeruleoalbum vokser på kalkrikt berg.`,
    similarSpecies: ``,
  },
  {
    id: "241",
    name: "Snøkartlav",
    latinName: "Rhizocarpon chioneum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Snøkartlav er en relativt sjelden art som finnes på kalkrik grunn i fjellet i Sør-Norge og også i lavlandet i Nord-Norge. Den danner små, snøhvite flekker, mest under en centimeter i diameter, gjerne på litt fuktige bergvegger. I mikroskopet er den kjennetegnet ved rødbrunt epihymenium og to-cellete, fargeløse sporer.`,
    characteristics: `Thallus er sammenhenende til oppsprukket og kan bli opptil 1 cm i diameter eller flere thalli er sammenflytende. Thallus er rent hvitt, pruinøst og matt. Hypothallus er utydelig. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte med pruinøs kant og vanligvis ikke-pruinøs skive. Apotheciene er runde, forblir mer eller mindre flate og med kant. Excipulumet er mørkebrunt i randen, innvendig lysere brunt og inneholder krystaller som løses i K. Pigmentet i excipulumet blir rødt og krystallene løses til gul væske når K tilføres (pigment K+ rødt, krystaller K+ gule). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til blekt brunt og inneholder krystaller som i det minste delvis løses i K. Epihymeniet er rødbrunt og reagerer rødt når K tilføres (K+ rødt). Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, forblir lenge fargeløse, senere vanligvis ujevnt grønne eller brune og måler 12–16 × 6–10 µm. `,
    habitatAndPrevalence: `Snøkartlav vokser på kalkrikt berg. I Sør-Norge vokser den i fjellet, mens i Nord-Norge også i lavlandet. Arten er relativt sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "242",
    name: "Rhizocarpon cinereonigrum",
    latinName: "Rhizocarpon cinereonigrum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon cinereonigrum tilhører komplekset omkring brunsvart kartlav R. badioatrum, som for tiden er under revisjon. Den aksepteres her kun midlertidig.`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er vanligvis godt utviklet, og er svart. Areolene er opptil 1 mm i diameter, gråbrune til mørkebrune og matte. Areolene er vanligvis mer eller mindre sammenstilte, runde eller kantete til svakt tannete og flate til middels konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1 mm diameter, svarte og ikke pruinøse. Apotheciene er runde, vedvarende mer eller mindre flate og med vedvarende kant. Exipulumet er svartbrunt og blir rødt eller reagerer ikke når K tilføres (K+ rødt eller K–). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mørkebrunt og reagerer rødt når K tilføres (epihymenium K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, blir tidlig mørkebrune og måler 26-36 × 13 -16 µm.`,
    habitatAndPrevalence: `Rhizocarpon cinereonigrum vokser på silikatstein i lavlandet og er vanlig.
    
    `,
    similarSpecies: ``,
  },
  {
    id: "243",
    name: "Rhizocarpon cinereovirens",
    latinName: "Rhizocarpon cinereovirens",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon cinereovirens er en gråhvit art på steinblokker i lavlandet som er lite samlet men trolig ganske vanlig. Den inneholder norstictinsyre, som gir en tydelig K+ gul til rød fargereaksjon i margen. Den kan lett forveksles med den langt vanligere blokkartlav R. euptraeum, som inneholder samme lavsyre. De to skilles på sporekarakterer, dvs. deres farge og antall rom.`,
    characteristics: `Thallus er areolert, og blir opptil 5 cm i diameter. Hypothallus er vanligvis godt utviklet, og er svart. Areolene er opptil 0,5 (–0,8) mm i diameter, lyst grå til middels grå og matte. Areolene er sammenstilte, mer eller mindre runde og middels til sterkt konvekse eller delvis halvkuleformete. Margen reagerer ikke med KI (marg KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte og ikke-pruinøse. Apotheciene er runde til litt kantete, vedvarende flate til litt konvekse og med en tynn og vedvarende kant. Excipulumet er brunsvart i kanten, indre del lysere brun og inneholder krystaller som løses i K. Excipulumet blir rødt når K tilføres og nåleformede krystaller felles ut (K+ rødt, utfelling av nålformede krystaller). Hypotheciet er rødbrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst og inneholder krystaller som løses i K. Epihymeniet er olivengrønt til grønnsvart og blir mer klart grønt når K tilsettes (K–). Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, vedvarende fargeløse eller blir etter hvert svakt brune og måler 15–24 × 6–9 µm. `,
    habitatAndPrevalence: `Rhizocarpon cinereovirens vokser på silikatstein i lavlandet. Arten er sparsomt samlet, men antagelig ganske vanlig.`,
    similarSpecies: ``,
  },
  {
    id: "244",
    name: "Polarkartlav",
    latinName: "Rhizocarpon copelandii",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Polarkartlav er en vanlig art i fjellet i Sør-Norge og også i lavlandet i Nord-Norge og i Arktis. Den er nært beslektet med rimkartlav, som har et mer sørlig og lavereliggende tyngdepunkt. De to artene minner om gruppen av arter omkring brunsvart kartlav, men skiller seg fra denne gruppen ved å ha et grønnlig epihymenium som inneholder krystaller av lavsyrer, ikke brunt epihymenium uten krystaller. `,
    characteristics: `Thallus er areolert, og opp til 10 cm i diameter. Hypothallus er godt utviklet, og det er svart. Areolene er opp til 1 mm i diameter, lysegrå til mørkegrå eller mørkebrune. Areolene er matte eller glinsende, spredte eller sammenstilte, runde til kantete, svakt konkave til sterkt konvekse eller blæreformete. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opp til 1,5 mm i diameter og svarte. Apotheciene er ikke pruinøse, de er mer eller mindre runde, vedvarende mer eller mindre flate og med vedvarende kant eller blir etter hvert konvekse og kantløse. Exipulumet er brunsvart i randen, indre deler er lysere brunt og inneholder krystaller som løses i K, de reagerer K+ gult eller K+ rødt (utfelling av nåleformede, røde krystaller). Hypotheciet er gulbrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst og inneholder krystaller som løses i K. Epihymeniet er olivenbrunt til grønnsvart, reagerer ikke med tilførsel av K (K–), men blir mer klart grønt. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, snart mørkegrønne eller mørkebrune, 21–30 × 9–12 µm.`,
    habitatAndPrevalence: `Arten vokser på silikatstein. Hovedsakelig i fjellet`,
    similarSpecies: ``,
  },
  {
    id: "245",
    name: "Glanskartlav",
    latinName: "Rhizocarpon dinothetes",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Glanskartlav er en parasitt på slekten glanslav (Protoparmelia), særlig på vanlig glanslav P. badia, og danner små felter med gule areoler på den brune verten. Den overtar ikke vertens thallus fullstendig som andre kartlaver kan gjøre, men forblir en parasitt. Arten er sjelden i Norge, bare kjent fra noen få funn, hovedsakelig i lavalpin region i Sør-Norge.`,
    characteristics: `Thallus er areolert, vokser i thallus til Protoparmelia-arter og blir opptil 1 cm i diameter. Hypothallus er utydelig. Areolene er opptil 1 mm i diameter, grønngule og glinsende. Areolene er spredte til sammenstilte, mer eller mindre runde, flate til konvekse og glatte. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 0,7 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate til svakt konvekse og som unge med kant, men senere kantløse. Exipulumet er mørkt rødbrunt i randen, blekere i indre del og reagerer rødt når K tilføres (exipulum K+ rødt). Hypotheciet er lysebrunt til brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er rødbrunt og reagerer rødt når K tilføres (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er muriforme, mørkebrune og måler 16–22 × 9–12 µm.`,
    habitatAndPrevalence: `Glanskartlav vokser parasittisk på Protoparmelia badia og P. memnonica på silikatstein. Den finnes hovedsakelig i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "246",
    name: "Énsporekartlav",
    latinName: "Rhizocarpon disporum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Til tross for det latinske epitetet «disporum», har énsporekartlav bare én spore i hver ascus. Navnet skyldes nok en opprinnelig sammenblanding med den svært like tvillingkartlav R. geminatum, som har to sporer i ascus. Énsporekartlav er en kontinental art som i Norden bare finnes på lysåpne, tørre berg i Østlandets indre dalfører og Drivdalen i Trøndelag.`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er godt utviklet, og er svart. Areolene er opptil 0,8 mm i diameter, mellomgrå og matte. Areolene er sammenstilte, runde eller delvis kantete og svakt til moderat konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til kantete, flate til svakt konvekse og med vedvarende kant. Exipulumet er brunsvart i randen, lysebrun i indre del og inneholder ofte krystaller som løses i K. Det brune pigmentet i exipulumet blir rødt mår K tilførs (K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til svakt grønt. Epihymeniet er rødbrunt, mangler krystaller og reagerer rødt når K tilføres (epihymenium K+ rødt). Det er 1 ascospore i hver ascus. Sporene er eumuriforme, snart mørkt grønnbrune og måler 48–78 × 18–33 µm.`,
    habitatAndPrevalence: `Énsporekartlav vokser på mer eller mindre kalkrike berg på eksponerte, sør- til vestvendte lokaliteter.`,
    similarSpecies: ``,
  },
  {
    id: "247",
    name: "Rhizocarpon distinctum",
    latinName: "Rhizocarpon distinctum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Denne dobbeltgjengeren til mørk kartlav må mikroskoperes for bestemmelse. Den har svakt muriforme ascosporer, ikke to-rommete. Den er mindre vanlig enn mørk kartlav, men problemene med å kjenne den i felt gjør at den kanskje er oversett. Foreløpig synes den å være mer varmekjær enn mørk kartlav, selv om den går helt til Finnmark.`,
    characteristics: `Thallus er areolert og blir opptil 5 cm i diameter. Hypothallus er godt utviklet og det er svart. Areolene er opptil 0,4 mm i diameter, mørkebrune og matte. Areolene er sammenstilte eller mer sjeldent spredte, hovedsakelig kantete og flate til svakt konvekse. Margen blir mørk fiolett når KI tilføres (KI+ mørk fiolett).
    
    Apotheciene er opptil 0,6 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til kantete, vedvarende mer eller mindre flate og med en smal og vedvarende kant. Excipulumet er brunsvart i randen, lysere brun i indre del og blir rødt når K tilføres (excipulum K+ rødt). Hypothallus er mørkebrunt og reagerer ikke når K tilføres (hypothallus K–). Hymeniet er fargeløst. Epihymeniet er mørkebrunt og reagerer rødt når K tilføres (epihymenium K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er submuriforme, vedvarende fargeløse eller blir etter hvert noe grønbrune og måler 16–27 × 8–13 µm. `,
    habitatAndPrevalence: `Rhizocarpon distinctum vokser på silikatberg i lavlandet. Arten er sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "248",
    name: "Rosettkartlav",
    latinName: "Rhizocarpon effiguratum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rosettkartlav er den eneste kartlaven der areolene kan radiere og gi thallus utseende av en liten rosett. Det er bare en antydning, og hos noen eksemplarer er det knapt synlig. Arten tilhører gruppen av gule kartlaver med små, to-rommete sporer. I Norge er den kjent fra noen få funn i fjellstrøk i Sør-Norge. I Mellom-Europa vokser den ofte parasittisk i thallus av klorlavarter når den er ung, men dette er ikke observert i Norge.`,
    characteristics: `Thallus er areolert og blir opptil 2 cm i diameter. Hypothallus er godt utviklet, spesielt langs kanten og det er svart. Areolene blir opptil 0,7 mm i diameter, klart gule og matte til litt glinsende. Areolene er sammenstilte, vanligvis kantete, ofte litt langstrakte og radierende i kanten, flate til sterkt konvekse og glatte eller ru. Margen blir mørk fiolett når KI tilføres (KI+ mørk fiolett).
    
    Apotheciene blir opptil 0,7 mm i diameter, er svarte og ikke pruinøse. Apotheciene er runde til kantete, flate til svakt konvekse og med utydelig kant. Excipulumet er brunsvart i randen, lysere i indre del og blir enten svakt rødt når K tilføres eller reagerer ikke (excipulum K+ svakt rødt eller K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er brunsvart og blir svakt rød når K tilføres (K+ svakt rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkebrune og måler 9–14 × 4–8 µm. `,
    habitatAndPrevalence: `Rosettkartlav vokser på eksponerte berg i fjellet. Arten er sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "249",
    name: "Rhizocarpon eupetraeoides",
    latinName: "Rhizocarpon eupetraeoides",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon eupetraeoides er vanskelig å skille fra lappkartlav, og er for tiden under taksonomisk revisjon.`,
    characteristics: `Thallus er areolert og blir vanligvis opptil 10 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene er opptil 1,5 mm i diameter, klart gule og matte. Areolene er sammenstilte til noe spredte, vanligvis oppsprukkete, ganske tykke, runde til kantete og flate til moderat konvekse. Margen blir mørk fiolett når KI tilføres (KI+ mørk fiolett).
    
    Apotheciene er opptil 1,5 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate til svakt konvekse og med en tydelig til utydelig kant. Exicpulumet er olivengrønt i randen, lysebrunt til fargeløst i indre del og inneholder krystaller. Når K tilføres blir pigmentet i excipulumet klarere grønt og nåleformede, røde krystaller felles ut (pigment K–, krystaller K+ røde, utfelling av nåleformede krystaller). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er olivengrønt og inneholder krystaller. Når K tilføres blir pigmentet i epihymeniet klarere grønt og nåleformede, røde krystaller felles ut (pigment K–, krystaller K+ røde, utfelling av nåleformede krystaller).  Det er 8 ascosporer i hver ascus. Sporene 1-septerte, mørkebrune og måler 18–32 × 10–15 µm. `,
    habitatAndPrevalence: `Rhizocarpon euptraeoides vokser på silikatberg i fjellet. Arten er sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "250",
    name: "Blokkartlav",
    latinName: "Rhizocarpon eupetraeum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Blokkartlav er en vanlig art på silikatberg i hele Norge, og er særlig karakteristisk for større steinblokker i furuskog og grov ur. Den danner konvekse, lyst grå areoler på et svart hypothallus, og inneholder norstictinsyre som gir en gul til rød fargereaksjon i margen når K tilføres (K+).`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er vanligvis godt utviklet, og er svart. Areolene blir opp til 1 mm i diameter, de er lysegrå til middels grå og matte. Areolene er sammenstilte eller delvis spredte, mer eller mindre runde, svakt konvekse når de er unge og senere blir de sterkt konvekse til halvkuleformete. Margen blir sakte svakt fiolett når den tilføres KI (marg KI+ sakte svakt fiolett).
    
    Apotheciene blir opptil 1 mm i diameter, er svarte og ikke pruinøse. Apotheciene er runde til kantete, forblir mer eller mindre flate og har en vedvarende kant. Excipulumet er svartbrunt i randen, lysebrunt til fargeløst i indre del og inneholder krystaller. Når K tilføres blir det brune pigmentet rødt og nåleformede, røde krystaller felles ut (brunt pigment K+ rødt, krystaller K+ røde, utfelling av nåleformede krystaller). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst eller svakt grønt. Epihymeniet er brunsvart, inneholder krystaller som løses i K, og epihymeniet blir mer grønnlig når K tilføres (K–). Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, snart mørkebrune til svarte og måler 19–34 × 12-16 µm. `,
    habitatAndPrevalence: `Blokkartlav vokser på silikatberg. Arten er vanlig, særlig på steinblokker i åpen barskog og i urer. Den går også opp i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "251",
    name: "Rhizocarpon expallescens",
    latinName: "Rhizocarpon expallescens",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon expallescens er en lite samlet art, men trolig oversett fordi den ligner andre vanligere arter som f. eks. kalkkartlav og Porpidia speirea. Ved mikroskopisk og kjemisk undersøkelse er den imidlertid lett å bestemme.`,
    characteristics: `Thallus er oppsprukket til areolert og blir opptil 5 cm i diameter. Hypothallus er vanligvis tydelig, og er svart. Areolene er opptil 0,5 mm i diameter, gråhvite til mellomgrå og matte. Areolene er sammenstilte eller spredte, mer eller mindre kantete og flate. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde, vedvarende mer eller mindre flate eller blir moderat konvekse og med smal kant. Excipulumet er brunsvart i randen, lysere brunt i indre del og reagerer ikke når K tilføres (excipulum K–). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er klart grønt til grønnsvart og reagerer ikke når K tilføres (epihymenium K–). Arten har parafyser med skarpt avgrenset, grønn pigmentkappe i apikalcellen. Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, vedvarende fargeløse og måler 14–17 × 6-9 µm.`,
    habitatAndPrevalence: `Rhizocarpon expallescens vokser på krystallinsk skifer.`,
    similarSpecies: ``,
  },
  {
    id: "252",
    name: "Månekartlav",
    latinName: "Rhizocarpon ferax",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Månekartlav er en av de to norske artene der areolene omgir apotheciene som en halvmåne. Den andre er taksteinkartlav, og de to artene skilles best på kjemien. Begge inneholder det gule pigmentet rhizocarpsyre, og månekartlav inneholder i tillegg psoromsyre mens taksteinkartlav inneholder stictinsyre. Månekartlav vokser hovedsaklig på små steiner på rabber i fjellet, men den forekommer også på bergvegger i lavlandet. Det er riktignok usikkert om slike forekomster representerer samme art.`,
    characteristics: `Thallus er areolert og består av spredte areoler eller danner et sammenhengende thallus som kan bli opptil 10 cm i diameter (men ofte er langt mindre). Hypothallus varierer fra mer eller mindre fraværende til godt utviklet og er svart. Areolene blir opptil 1 mm i diameter, klart gule og matte. Areolene er delvis halvmåneformede og omkranser apotheciene, og delvis spredte og runde. Areolene er flate til konvekse og glatte. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opptil 0,8 mm i diameter, er svarte og ikke pruinøse. Apotheciene er runde, flate og med vedvarende kant. Excipulumet er brunsvart og reagerer ikke når K tilføres (K–). Hypotheciet er brunsvart og reagerer ikke når K tilføres (K–). Hymeniet er svakt brunt eller grønt. Epihymeniet er olivenbrunt og blir klarere grønt når K tilføres (K–). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkebrune og måler 25–40 × 14–18 µm. `,
    habitatAndPrevalence: `Månekartlav vokser på silikatstein eller noe kalkholdig stein, hovedsakelig på småsteiner på bakken på rabber i fjellet. Den forekommer også på vertikale til overhengende bergvegger, ofte skyggefullt, i lavlandet.`,
    similarSpecies: ``,
  },
  {
    id: "253",
    name: "Grynkartlav",
    latinName: "Rhizocarpon furfurosum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Grynkartlav er vår eneste ikke-gule kartlav som sprer seg vegetativt, dvs. med korte, skjøre isidier eller grove soredier. Den vokser bare på berg som inneholder jernmineraler. Apothecier er sjeldne, og den er derfor, som mange andre sterile skorpelaver, trolig noe oversett.`,
    characteristics: `Thallus er oppsprukket til sammenhengende og noen ganger delvis areolert nær kanten. Det er opptil 5 cm diameter eller flere thalli er sammenflytende. Hypothallus er dårlig utviklet, og er svart. Areolene er opptil 1 mm i diameter, sammenstilte, brungrå til mørkegrå og matte. Areolene er hovedsakelig kantete og tett dekket av korte, skjøre isidier eller grynaktige soredier. Margen reagerer ikke når KI tilføres (KI–).
    
    Apothecier er ikke vanlig, men de er opptil 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde, vedvarende flate eller blir etter hvert svakt konvekse, med en tykk og mer eller mindre vedvarende kant og en ofte umbonat skive. Excipulumet er mørkebrunt i randen, lysebrunt i indre del og inneholder krystaller som delvis løses i K. Excipulumet blir gult når K tilføres (K+ gult). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst eller blekt brunt. Epihymeniet er mellombrunt og inneholder krystaller som løses i K. Epihymeniet blir gult når K tilføres (K+ gult). Det er 8 ascosporer i hver ascus. Sporene er muriforme, vedvarende fargeløse og måler 14–24 × 7–12 µm.`,
    habitatAndPrevalence: `Arten vokser på lysåpent silikatberg rikt på jernmineraler.`,
    similarSpecies: ``,
  },
  {
    id: "254",
    name: "Tvillingkartlav",
    latinName: "Rhizocarpon geminatum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Tvillingkartlav tilhører den lille gruppen av kartlaver der antallet sporer i ascus er redusert fra det vanlige åtte. Tvillingkartlav inneholder to sporer i ascus, og dens nære slektning énsporekartlav har kun én. Tosporet skjoldkartlav er også nær beslektet med disse, men har annerledes, skjoldformete areoler. Alle tre arter har mørkt brune sporer i motsetning til de to øvrige norske artene med redusert sporeantall, Rhizocarpon subgeminatum og R. suomiense, som har nærmest fargeløse sporer. Tvillingkartlav er en vanlig art på tørre, solåpne silikatberg i hele landet.`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene er opptil 0,8 mm i diameter, mellomgrå til mørkebrune og matte. Areolene er spredte til sammenstilte, runde til kantete og flate til halvkuleformede. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate til svakt konvekse og med vedvarende kant. Excipulumet er brunsvart i randen, lysere brunt i indre del, inneholder vanligvis krystaller som løses i K og der brune pigmentet blir rødt når K tilføres (brunt pigment K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er rødbrunt, inneholder vanligvis krystaller som løses i K og pigmentet i epihymeniet blir rødt når K tilføres (pigment K+ rødt). Det er 2 ascosporer i hver ascus. Sporene er eumuriforme, blir snart mørkt grønbrune og måler 45–68 × 18–28 µm. `,
    habitatAndPrevalence: `Tvillingkartlav vokser på eksponert silikatberg og kalkrike berg. Arten er vanlig i hele landet.`,
    similarSpecies: ``,
  },
  {
    id: "255",
    name: "Vanlig kartlav",
    latinName: "Rhizocarpon geographicum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description:
      "Vanlig kartlav vokser på berg i hele landet, helst på lysåpen, hard, kalkfattig stein. Den står ofte i mosaikk med andre skorpelaver, og sammen kan de danne mønstre som minner om fargelagte landområder på et kart - derav Linnés navn `Lichen geographicus` og det norske `kartlav`. Arten er variabel og dens avgrensing mot andre arter er uklar.",
    characteristics: `Thallus er areolert og blir opptil 15 cm i diameter. Hypothallus er vanligvis godt utviklet, og er svart. Areolene er opptil 2,5 mm i diameter, er sterkt gule eller mer sjelden grønnlige eller grågule og er matte eller glinsende. Areolene er sammenstilte til spredte, mer eller mindre kantete, flate til konvekse eller svakt konkave og vanligvis glatte. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene er opptil 1,5 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde eller kantete, flate til svakt konvekse og med en tykk til utydelig kant. Excipulumet er mørkebrunt i randen, lysere i indre del og blir vanligvis rødt når K tilføres (vanligvis K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til svakt grønt eller svakt brunt. Epihymeniet er lyst grønt til lyst brunt og reagerer ikke eller blir svakt rødt når K tilføres (epihymenium K– til K+ svakt rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkt grønnbrune og måler 20–40 × 10–22 µm.`,
    habitatAndPrevalence: `Thallus er areolert og blir opptil 15 cm i diameter. Hypothallus er vanligvis godt utviklet, og er svart. Areolene er opptil 2,5 mm i diameter, er sterkt gule eller mer sjelden grønnlige eller grågule og er matte eller glinsende. Areolene er sammenstilte til spredte, mer eller mindre kantete, flate til konvekse eller svakt konkave og vanligvis glatte. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene er opptil 1,5 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde eller kantete, flate til svakt konvekse og med en tykk til utydelig kant. Excipulumet er mørkebrunt i randen, lysere i indre del og blir vanligvis rødt når K tilføres (vanligvis K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til svakt grønt eller svakt brunt. Epihymeniet er lyst grønt til lyst brunt og reagerer ikke eller blir svakt rødt når K tilføres (epihymenium K– til K+ svakt rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkt grønnbrune og måler 20–40 × 10–22 µm.`,
    similarSpecies: ``,
  },
  {
    id: "256",
    name: "Rhizocarpon glaucescens",
    latinName: "Rhizocarpon glaucescens",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon glaucescens er i Norge bare kjent fra noen få funn i fjellet. Den er beskrevet fra Nord-Sverige, og det foreligger ellers svært få funn av arten.`,
    characteristics: `Thallus er areolert og usammenhengende. Hypothallus er utydelig. Areolene er opptil 0,8 mm i diameter, lyst grå og noe glinsende. Areolene er spredtstilte, runde til kantete og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opptil 0,6 mm i diameter, er svarte og ikke pruinøse. Apotheciene er runde, flate til svakt konvekse og med en smal og tydelig kant. Excipulumet er brunsvart i randen, lysere i indre del, mangler krystaller og reagerer rødt når K tilføres (excipulum K+ rødt). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst og inneholder krystaller som løses i K. Epihymeniet er mørkebrunt reagerer rødt når K tilføres (K+ rødt). Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, vedvarende fargeløse og måler 9–12 × 4–6 µm. `,
    habitatAndPrevalence: `Arten vokser på silikatstein i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "257",
    name: "Klippekartlav",
    latinName: "Rhizocarpon grande",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Klippekartlav er en vanlig art på bergvegger i hele landet. Den minner morfologisk om blokkartlav og tvillingkartlav, men areolene er gjerne litt mindre og mer brune enn hos de to andre. At margen reagerer rødt med tilførsel av C er karakteristisk og skyldes forekomst av gyrophorsyre (C+ rød).`,
    characteristics: `Thallus er areolert og blir opptil 10 cm diameter. Hypothallus er godt utviklet og er svart. Areolene er opptil 0,8 mm i diameter er mellombrune til mørkebrune, vanligvis med et grått anstrøk og er matte. Areolene er spredte til sammenstilte, mer eller mindre runde og konvekse til halvkuleformete. Margen blir sakt svakt fiolett i reakjson med KI (KI+ sakte svakt fiolett).
    
    Apotheciene er opptil 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate og med smal kant når de er unge, senere sterkt konvekse og uten kant. Excipulumet er mørkebrunt i randen, lysere brunt til fargeløst i indre del og inneholder vanligvis krystaller. Excipulumet har et brunt pigment som ikke reagerer når K tilføres eller som blir svakt rødt, og krystaller som blir røde når C tilføres (brunt pigment K– eller K+ svakt rødt, krystaller C+ røde). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mørkebrunt, inneholder krystaller som løses i K og blir røde når C tilføres (C+ røde). Epihymeniet reagerer ikke eller blir svakt rødt når K tilføres (K– eller K+ svakt rødt). Det er 8 ascosporer i hver per ascus. Sporene er eumuriforme, blir snart mørkt grønne eller brune og måler 24–48 × 11–16 µm.`,
    habitatAndPrevalence: `Klippekartlav vokser på silikatberg, og er vanlig både i lavlandet og i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "258",
    name: "Sildrekartlav",
    latinName: "Rhizocarpon hochstetteri",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Sildrekartlav er vanlig på bergvegger i hele landet, særlig på litt fuktige flater. Den kan minne om brunsvart kartlav, som ofte vokser på samme steder, men har tynnere, mer sammenhengende thallus, mer skarpt avsatt apotheciekant, grønt epihymenium og fargeløse sporer.`,
    characteristics: `Thallus er oppsprukket til areolert og blir opp til 10 cm i diameter. Hypothalluset er vanligvis dårlig utviklet og er svart. Areolene er opp til 0,5 mm i diameter, mellombrune til mørkebrune, vanligvis med et grått anstrøk og matte. Areolene er hovedsakelig sammestilte, kantete, flate til svakt konvekse og ofte tynne. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opptil 0,7 (–1,5) mm diameter, er svarte og ikke pruinøse. Apotheciene er hovedsakelig runde eller ofte med noe bølget kant, vedvarende flate og med en smal og vedvarende kant. Excipulumet er gjennomgående brunsvart eller lysere brunt i indre del, mangler krystaller og reagerer ikke når K tilføres (excipulum K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst eller grønt, særlig i øvre del. Epihymeniet er mørkebrunt, inneholder noen ganger krystaller som løses i K og reagerer ikke når K tilføres (epihymenium K–). Arten har parafyser med skarpt avgrenset, mørkebrun pigmentkappe i apikalcellen Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, vedvarende fargeløse eller blir svakt brunlige og måler 17–28 × 9–13 µm.`,
    habitatAndPrevalence: `Sildrekartlav er vanlig på silikatberg, særlig på fuktige eller periodisk overrislede bergvegger.`,
    similarSpecies: ``,
  },
  {
    id: "259",
    name: "Lappkartlav",
    latinName: "Rhizocarpon inarense",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Lappkartlav er en vanlig art i fjellet i Norge og forekommer også i lavlandet i Nord-Norge. Det er en gul art som ligner på vanlig kartlav og fjellkartlav, men kan skilles fra disse i felt ved at apotheciene er mer konvekse, runde og ofte litt hevet over thallus. Sporene er to-cellete som hos fjellkartlav, men artene er kjemisk forskjellige. Lappkartlav inneholder norstictinsyre (K+ rød) i margen, mens fjellkartlav inneholder psoromsyre (K–).`,
    characteristics: `Thallus er areolert og blir opptil 15 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene blir opptil 1 mm i diameter, er grålig til grønnlig gule og matte eller av og til glinsende. Areolene er mer eller mindre sammenstilte, ganske tykke, runde til kantete og vanligvis moderat konvekse. Margen reagerer ikke med KI eller blir svakt til mørkt fiolett (KI– eller KI+ svakt til mørkt fiolett).
    
    Apotheciene blir opptil 1,2 mm i diameter, er svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, svakt til sterkt konvekse, med vedvarende kant og de er ofte hevet over areolene. Excipulumet er mørkebrunt i randen, lysebrunt eller fargeløst i indre del og inneholder krystaller. Pigmentet i excipulumet blir mer grønt når K tilføres, mens krystallene blir røde (excipulum K–, krystaller K+ røde, dvs. løses først og deretter felles nåleformede, røde krystaller). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er olivengrønt og inneholder krystaller. Pigmentet i epihymeniet blir mer grønt når K tilføres, mens krystallene blir røde (epihymenium K–, krystaller K+ røde, det felles nåleformede krystaller). Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkebrune og måler 21–30 × 10–12 µm. `,
    habitatAndPrevalence: `Lappkartlav er vanlig på silikatberg eller svakt kalkholdig berg i fjellet, og i lavlandet i Nord-Norge.`,
    similarSpecies: ``,
  },
  {
    id: "260",
    name: "Liten sildrekartlav",
    latinName: "Rhizocarpon infernulum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon infernulum er i Norge lite samlet og dårlig forstått. Den står nær sildrekartlav, og skilles fra denne hovedsakelig ved å ha mindre sporer.`,
    characteristics: `Thallus er oppsprukket til areolert, og blir opp til 2 cm diameter. Hypothallus er dårlig utviklet og er svart. Areolene blir opptil 0,4 mm i diameter, er mellombrune til grålige og matte. Areolene er hovedsakelig sammenstilte, kantete og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apothecier blir opptil 0,5 mm i diameter, er svarte og ikke pruinøse. Apotheciene er hovedsakelig runde eller ofte noe kantete, vedvarende flate og med en smal og vedvarende kant. Excipulumet er gjennomgående brunsvart eller lysere brun i indre del, mangler krystaller og reagerer ikke når K tilføres (excipulum K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er grønt, inneholder ikke krystaller og reagerer ikke når K tilføres (K–). Parafysene har en skarpt avgrenset mørkebrun kappe i apikalcellen. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, vedvarende fargeløse og måler 15–19 × 7–10 µm. `,
    habitatAndPrevalence: `Liten sildrekartlav er svært sjelden samlet, og kun på Vestlandet og i Nord-Norge.`,
    similarSpecies: ``,
  },
  {
    id: "261",
    name: "Småkartlav",
    latinName: "Rhizocarpon intermediellum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Småkartlav er en av de små, gule artene som vokser som parasitt på andre skorpelaver når den er ung. Den kan forbli parasittisk eller bli selvstendig ved å overta vertens thallus helt. Arten er relativt lite samlet, men synes å være en pionérart, ofte på litt kalkrikt eller jernrikt berg.`,
    characteristics: `Thallus er areolert, og blir opptil 2 cm i diameter. Småkartlav vokser som ung i thallus av ulike skorpelaver, kan senere bli selvstendig. Hypothallus er mer eller mindre utydelig og er svart. Areolene er opp til 0,7 mm i diameter, sterkt gule og matte. Areolene er sammenstilte eller delvis spredte, hovedsakelig kantete, flate til moderat konvekse og glatte eller litt ru. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opptil 0,5 mm i diameter er svarte og ikke pruinøse. Apotheciene er runde til kantete, flate og med ganske tykk og vedvarende kant. Excipulumet er brunsvart i randen, er lysere i indre del og reagerer ikke når K tilføres eller blir svakt rødt (excipulum K– eller K+ svakt rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til blekbrunt. Epihymeniet er brunt og reagerer rødt når K tilføres (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascoporer i hver ascus. Sporene er (1–) 3-septerte til submuriforme, mørkt grønnbrune, og måler 12–21 × 6–10 µm. `,
    habitatAndPrevalence: `Småkartlav er parasittisk, i det minste når den er ung, i thallus av gneislaver (Aspicilia), bønnelaver (Buellia), skivelaver (Lecidea), Polysporina, kartlaver (Rhizocarpon), og mønjelav (Tremolecia atrata). Arten vokser på mer eller mindre kalkrikt eller jernrikt berg i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "262",
    name: "Vrangkartlav",
    latinName: "Rhizocarpon intersitum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Vrangkartlav er en relativt dårlig kjent art. Den synes å være mest vanlig på metallrikt berg, kanskje særlig i gamle gruveområder.`,
    characteristics: `Thallus er areolert og blir opptil 5 cm i diameter. Hypothallus er godt utviklet og svart. Areolene er opptil 0,8 mm i diameter, lyst grå til mellombrune og matte. Areolene er spredte til sammenstilte, mer eller mindre kantete og flate til svakt konvekse. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opptil 1 mm i diameter, svarte og ikke pruinøse, er runde til kantete, svakt konkave til svakt konvekse, ofte umbonate eller gyrøse og med en smal og vedvarende kant. Excipulumet er mørkt rødbrunt i randen, lysere i indre del, mangler krystaller og reagerer rødt når K tilføres (excipulum K+ rødt). Hypotheciet er brunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet har vanligvis en blanding av mørkt rødbrune og mørkegrønne pigmenter og inneholder noen ganger krystaller som løses i K. Det brune pigment i epihymeniet blir svakt rødt når K tilsettes, mens grønne områder blir klarere grønne (epihymenium K+ svakt rødt eller K–). Det er 8 ascosporer i hver ascus. Sporene er submuriforme eller delvis 3-septerte, snart mørkegrønne til brune og måler 17–29 × 8–13 µm.`,
    habitatAndPrevalence: `Vrangkartlav vokser på mer eller mindre jernholdig berg på lysåpne lokaliteter.`,
    similarSpecies: ``,
  },
  {
    id: "263",
    name: "Rimkartlav",
    latinName: "Rhizocarpon jemtlandicum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rimkartlav er en vanlig art på bergflater og steinblokker i høyereliggende barskog og i fjellet. Den står nær polarkartlav, R. copelandii, og kan også forveksles med brunsvart kartlav, R. badioatrum, og dens slektninger.`,
    characteristics: `Thallus er areolert og den blir opptil 10 cm i diameter. Hypothallus er vanligvis godt utviklet og er svart. Areolene blir opp til 1,5 mm i diameter, er mørkebrune, ofte med et svakt grått anstrøk (rim) og matte. Areolene er vanligvis sammenstilte, uregelmessig avrundete eller kantete og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 1,5 mm i diameter, svarte og ikke pruinøse, runde, forblir mer eller mindre flate eller blir svakt konvekse og har en tykk og vedvarende kant. Excipulumet er brunsvart i randen, lysere i indre del, reagerer ikke når K tilføres (K–) og inneholder krystaller som løses i K. Hypotheciet er brunsvart, og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er olivengrønt og blir mer klart grønt når K tilføres (K–). Epihymeniet inneholder krystaller som løses i K. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, snart mørkegrønne til brune, og måler 25–30 × 13–15 µm.`,
    habitatAndPrevalence: `Rimkartlav vokser på silikatberg i åpent landskap. Arten er vanlig i fjellet, men mer sjelden i lavlandet.`,
    similarSpecies: ``,
  },
  {
    id: "264",
    name: "Bekkekartlav",
    latinName: "Rhizocarpon lavatum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Bekkekartlav er en vanlig art som vokser på fuktige berg, ofte i spray- eller oversvømmingssoner på svaberg og steiner i bekker. Det er en stor art med grått, ofte litt rustfarget thallus og store apothecier med tykk kant.`,
    characteristics: `Thallus er oppsprukket og blir opptil 10 cm i diameter. Hypothallus er utydelig. Areolene blir opptil 0,5 (–1) mm i diameter, er mellomgrå til lyst oker og matte. Areolene er kantete og flate. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opptil 1,5 mm i diameter er svarte og ikke pruinose, runde, svakt konkave til svakt konvekse, med en tykk og vedvarende kant og noen ganger en umbonat skive. Excipulumet er mørkebrunt i randen, lysere i indre del og reagerer ikke når K tilføres (K–). Hypotheciet er rødbrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er olivengrønt til olivenbrunt og reagerer ikke når K tilføres (K–). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse eller etter hvert svakt brune og måler 30–40 × 14–18 µm.`,
    habitatAndPrevalence: `Bekkekartlav vokser på silikatberg, hovedsakelig i oversvømmelse- og spraysoner ved bekker, elver og innsjøer.`,
    similarSpecies: ``,
  },
  {
    id: "265",
    name: "Taksteinkartlav",
    latinName: "Rhizocarpon lecanorinum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Taksteinkartlav er en vanlig art i lavlandet i Sør-Norge. Den vokser ofte på litt næringsrike steder i kulturlandskapet, som f.eks. på steinmurer, stabbesteiner og taksteiner. Den er kjennetegnet ved at areolene omgir apotheciene helt eller delvis.`,
    characteristics: `Thallus er areolert,og blir vanligvis opptil 10 cm i diameter, men kan utbre seg uregelmessig. Hypothallus er mer eller mindre tydelig og det er svart. Areolene blir opptil 1,2 mm i diameter, er sterkt gule til grønngule og matte. Areolene er vanligvis sammenstilte, delvis kantete og delvis halvmåneformet til å fullstendig omslutte apotheciene. Areolene er flate til moderat konvekse og glatte. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opptil 1 mm i diameter, er svarte og ikke pruinøse, mer eller mindre runde, flate og med en vedvarende men vanligvis utydelig kan. Excipulumet er brunsvart i randen, fargeløst i indre del, og reagerer ikke eller blir svakt rødt når K tilføres (excipulum K– eller K+ svakt rødt). Hypotheciet er tynt, brunsvart og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til svakt grønt. Epihymeniet er lyst olivenbrunt og reagerer ikke når K tilføres (K–). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkebrune og måler 27–45 × 11–19 µm.`,
    habitatAndPrevalence: `Taksteinkartlav er en pionerart på steinflater, ofte på steder eksponert for støv som for eksempel takstein. Den er vanlig i kulturlandskapet i lavlandet.`,
    similarSpecies: ``,
  },
  {
    id: "266",
    name: "Liten skjoldkartlav",
    latinName: "Rhizocarpon leptolepis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Liten skjoldkartlav har skjoldformete areoler, dvs. de brune areolene er festet i midtpartiet på undersiden og har en mer eller mindre fri, grå kant. Arten danner mindre areoler enn de to andre norske skjoldkartlavene og er kjemisk unik innen slekten da den inneholder det sjeldne stoffet confriesii-syre. Den vokser på bratte til overhengte bergvegg i høyereliggende barskog og i fjellet.`,
    characteristics: `Thallus er areolert og blir opptil 10 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene er opptil 0,5 mm i diameter, mellombrune, vanligvis noe glinsende og med en mellomgrå til mørkegrå kant. Areolene er spredtstilte til sammenstilte, mer eller mindre runde, flate til konkave og litt skjoldformede. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opptil 0,8 mm i diameter, er svarte og ikke pruinøse, runde, flate til moderat konvekse og har en smal til utydelig kant. Excipulumet er brunsvart i randen, lysere i indre del og inneholder krystaller som løses i K. Det  brune pigmentet i excipulumet reagerer rødt når K tilføres (K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (hypothecium K–). Hymeniet er fargeløst til svakt grønt. Epihymeniet er olivenbrunt og inneholder krystaller som løses i K. Epihymeniet blir klarere grønt når K tilføres (K–). Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, snart mørkt grønnbrune og måler 28–38 × 14–21 µm.`,
    habitatAndPrevalence: `Liten skjoldkartlav vokser på bratte til overhengte, ofte litt fuktige og skyggefulle silikatbergvegger i høyereliggende barskog og i fjellet. Den er sparsom samlet.`,
    similarSpecies: ``,
  },
  {
    id: "267",
    name: "Rhizocarpon macrosporum",
    latinName: "Rhizocarpon macrosporum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon macrosporum tilhører komplekset rundt vanlig kartlav, R. geographicum, og skilles fra denne hovedsakelig ved å ha større sporer. Genetiske studier er nødvendig for å avgjøre om dette er en distinkt art.`,
    characteristics: `Thallus er areolert og blir opptil 15 cm i diameter. Hypothallus er godt utviklet og det er svart. Areolene blir opptil 1 (–1,5) mm i diameter, er grålige gule eller grønngule og matte til litt glinsende. Areolene er sammenstilte til spredtstilte, uregelmessige til runde eller kantete, flate til sterkt konvekse og glatte. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opptil 1 mm i diameter, de er svarte og ikke pruinøse, kantete til runde, flate til konkave eller svakt konvekse og med vanligvis vedvarende kant. Excipulumet er mørkebrunt i randen, lysere i indre del og reagerer rødt når K tilføres (excipulum K+ rødt). Hypothecium er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst eller svakt grønt. Epihymeniet er grønt eller brunt og reagerer ikke når K tilføres eller blir rødt (epihymenium K– eller K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkebrune og måler 30–50 × 12–22 µm.`,
    habitatAndPrevalence: `Arten vokser på åpne steiner, særlig på steder som er eksponert for støv som i jordbrukslandskapet. Den finnes i lavlandet og er sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "268",
    name: "Parasittkartlav",
    latinName: "Rhizocarpon malenconianum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon malenconianum er en parasitt på skorpelavslekten Diploschistes. Den danner ikke et eget thallus, og er kun synlig som svarte apothecier på verten. Arten forekommer i tørre områder rundt den nordlige halvkule og er i Norden kun kjent fra én lokalitet i steppelignende vegetasjon i Vågå.`,
    characteristics: `Thallus mangler hos denne arten. Arten er ikke lichenisert og vokser i thallus til Diploschistes-arter.
    
    Apotheciene er opp til 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til noe uregelmessige, svakt til sterkt konvekse og snart uten kant. Excipulum er dårlig utviklet. Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (hypothecium K–). Hymeniet er blekt brunt til fargeløst. Epihymeniet er mørkt brunt og blir rødt når K tilføres (epihymenium K+ rødt). Det er noen få, spredte krystaller i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er (1–) 3-septerte (–submuriforme), mørkebrune og måler 15–22 × 7–9 µm.`,
    habitatAndPrevalence: `Rhizocarpon malenconianum vokser parasittisk i thallus til Diploschistes-arter på kalkrik jord i åpne, eksponerte habitater. Den er svært sjelden og kun kjent fra Vågå.`,
    similarSpecies: ``,
  },
  {
    id: "269",
    name: "Norsk kartlav",
    latinName: "Rhizocarpon norvegicum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Norsk kartlav er en liten pionérart på skifer og jernrikt berg. Den tilhører de små, gule artene, og er ofte parasittisk på arter i familien Acarosporaceae når den er ung. Det parasittiske stadiet er imidlertid kort og uten spor på velutviklete eksemplarer. Arten er relativt vanlig i hele landet, men mest på soleksponert stein og berg i fjellet.`,
    characteristics: `Thallus består av spredtstilte til sammenvokste grupper av areoler, hvor hver gruppe sjelden blir mer enn 1 cm i diameter. Arten ofte parasittisk som ung og blir senere selvstendig. Hypothallus varierer fra tilsynelatende fraværende til ganske godt utviklet og er svart. Areolene blir opptil 1 mm i diameter, sterkt gule og matte. Areolene er enkeltstående eller sammenstilte. De er kantete til runde, flate til halvkuleformete og glatte eller svakt ru. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opptil 1 mm i diameter, er svarte og ikke pruinøse. Apotheciene er runde til kantete, flate til svakt konvekse og med utydelig kant. Excipulumet er brunsvart i randen, lysere i indre del og blir rødt når K tilføres (K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er brunsvart og blir rødt når K tilsettes (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkebrune og måler 9–15 × 6–7 µm.`,
    habitatAndPrevalence: `Norsk kartlav vokser på soleksponerte stein med få konkurrerende lav. Som ung er den ofte parasittisk på sprekklaver (Acarospora), Polysporina og ringlaver (Rinodina) og mest vanlig på rustsprekklav (A. sinopica). Den finnes hovedsakelig i fjellet og er mest vanlig på kalkrik skifer eller jernholdig stein, fra småstein på marken til store blokker.`,
    similarSpecies: ``,
  },
  {
    id: "270",
    name: "Rustkartlav",
    latinName: "Rhizocarpon oederi",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rustkartlav er en vanlig art på jernrike berg i hele Norge. Den danner rustfargete flekker på berg, ofte sammen med andre rustfargete arter som Lecidea silacea og Tremolecia atrata. Den ligner malmkartlav, men skiller seg fra denne i felt særlig ved å ha gyrøs apothecieskive, dvs. med folder av sterilt vev i skiven.`,
    characteristics: `Thallus er oppsprukket til areolert og blir opp til 5 cm i diameter. Hypothallus er utydelig. Areolene blir opp til 0,2 (–0,5) mm i diameter og er rust- eller okerfargete og matte. Areolene er vanligvis kantete og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opptil 0,5 i diameter, er svarte og ikke pruinøse. Apotheciene er kantete, vedvarende flate og med tydelig kant, med en umbonat til gyrøs skive, dvs. med navleformet til foldet sterilt vev i skiven. Excipulumet er brunsvart og reagerer ikke når K tilføres (K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst til svakt grønt i øvre del. Epihymeniet er oliven- til grønnsvart og reagerer ikke når K tilføres (K–). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er hovedsakelig 3-septerte, vedvarende fargeløse og måler 12–18 × 3–7 µm.`,
    habitatAndPrevalence: `Rustkartlav vokser på jernrikt berg og stein, og er ganske vanlig både i lavlandet og i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "271",
    name: "Rhizocarpon parvum",
    latinName: "Rhizocarpon parvum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "EN",
    description: `Rhizocarpon parvum er med sikkerhet kun kjent fra holotypen samlet i 1907 på Hardangervidda og ett nytt funn i Sør-Fron i 2018. Den tilhører de små, gule artene og vokser parasittisk på mønjelav Tremolecia atrata.`,
    characteristics: `Thallus er areolert og blir opptil 1 cm i diameter. Den vokser parasittisk på Tremolecia atrata som ung, senere muligens selvstendig. Hypothallus er godt utviklet og er svart. Areolene er opptil 0,2 mm i diameter, sterkt gule og svakt glinsende. Areolene er spredtstilte, kantete til runde, flate og glatte. Margen blir mørk fiolett når KI tilføres (KI+ mørk fiolett).
    
    Apotheciene er opptil 0,3 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til kantete, flate til svakt konvekse og med en tydelig kant. Excipulumet er brunsvart i randen, lysere i indre del og blir rødt når K tilføres (excipulum K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er brunsvart og blir rødt når K tilføres (epihymeniet K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkegrønne til mørkebrune og måler 9–14 × 5–7 µm. `,
    habitatAndPrevalence: `Rhizocarpon parvum vokser på kalkskifer eller tungmetallholdig stein i fjellet. Den var lenge med sikkerhet kun kjent fra én lokalitet, Finnabubjørnen i Ullensvang, 1200 m o.h., men ble i 2018 funnet i et gammelt gruveområde i fjellet i Sør-Fron, 1130 m o.h.`,
    similarSpecies: ``,
  },
  {
    id: "272",
    name: "Ringkartlav",
    latinName: "Rhizocarpon petraeum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Ringkartlav er en relativt vanlig art i lavlandet i Norge. Den vokser både på kalkrike og kalkfattige berg, ofte på periodevis fuktig steinflater. Navnet refererer til apothecienes plassering, de står i mer eller mindre konsentriske ringer på thallus.`,
    characteristics: `Thallus er oppsprukket til sammenhengende, mer sjelden delvis areolert og blir opp til 10 cm i diameter. Hypothallus er dårlig utviklet og er svart. Areolene blir opp til 0,5 mm i diameter, hvitgrå til mellomgrå og matte. Areolene er sammenstilte, hovedsakelig kantete og de er flate. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opptil 1 mm i diameter, de er svarte med en svakt til tydelig pruinøs kant og en ikke-pruinøs skive. Apotheciene er hovedsakelig runde, vedvarende flate og med tydelig kant. De er ofte gruppert i mer eller mindre konsentriske ringer. Excipulumet er brunlig eller grønnsvart i randen, indre del er lyst brun til fargeløs og inneholder krystaller som delvis løses i K. Excipulumet blir gult når K tilføres (K+ gult). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (hypohecium K–). Hymeniet er fargeløst. Epihymeniet er olivenbrunt og inneholder krystaller som løses i K. Epihymeniet reagerer ikke når K tilføres, mens krystallene blir gule (epihymenium K– og krystaller K+ gule). Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse og måler 20–50 × 13–24 µm.`,
    habitatAndPrevalence: `Ringkartlav vokser på silikat- eller kalkberg i lavlandet, ofte nær bekker eller på periodisk fuktige steinflater.`,
    similarSpecies: ``,
  },
  {
    id: "273",
    name: "Mørk kartlav",
    latinName: "Rhizocarpon polycarpum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Mørk kartlav er en av de vanligste kartlavene i lavlandet i Norge. Den danner relativt små thalli, ofte i mosaikk med andre skorpelaver på kalkfattige steiner, på alt fra småstein på marken til store steinblokker og bergvegger.`,
    characteristics: `Thallus er areolert og blir opp til 5 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene blir opp til 0,5 mm i diameter, mørkebrune, noen ganger med et grått anstrøk og de er matte. Areolene er sammenstilte eller spredtstilte, runde til kantete og flate til svakt konvekse. Margen blir mørk fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opp til 0,7 mm i diameter, de er svarte og ikke pruinøse. Apotheciene er runde eller kantete, vanligvis vedvarende flate og med en smal og vedvarende kant. Excipulumet er brunsvart og reagerer ikke når K tilføres (K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mørkebrunt eller rødbrunt og reagerer ikke eller blir rødt når K tilføres (epihymenium K– eller K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er hovedsakelig 1-septerte, vedvarende fargeløse eller blir etterhvert svakt brune og måler 17–30 × 8–11 µm.`,
    habitatAndPrevalence: `Mørk kartlav vokser på silikatberg, hovedsakelig i lavlandet men også i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "274",
    name: "Rhizocarpon postumum",
    latinName: "Rhizocarpon postumum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon postumum er en lite samlet og dårlig forstått art i Norge.`,
    characteristics: `Thallus er oppsprukket til areolert, ofte tynt og noen ganger delvis innsunket i steinen (endolittisk). Hypothallus er utydelig. Areolene blir opp til 0,2 mm i diameter, lysebrune, noen ganger med et grått anstrøk og matte. Areolene er mer eller mindre kantete og glatte. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 0,4 mm i diameter, brunsvarte til svarte og ikke pruinøse, runde, vedvarende flate og med tydelig kant. Excipulumet er olivenbrunt eller grønnsvart og reagerer ikke når K tilføres (excipulum K–). Hypotheciet er rent brunt eller delvis olivenbrunt og reagerer ikke når K tilføres (hypothecium K–). Hymeniet er fargeløst. Epihymeniet er mellombrunt og inneholder krystaller som løses i K. Epihymeniet reagerer ikke når K tilføres (K–). Det er 8 ascosporer i hver ascus. Sporene er 3-septerte til submuriforme, vedvarende fargeløse og måler 15–21 × 8–11 µm.`,
    habitatAndPrevalence: `Arten vokser på skifer i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "275",
    name: "Dvergkartlav",
    latinName: "Rhizocarpon pusillum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Dvergkartlav vokser parasittisk i thallus til Sporastatia testudinea. Her danner den gule, centimeterstore flekker og forblir parasittisk, i motsetning til andre kartlaver, f.eks. norsk kartlav (R. norvegicum), som kun spirer i vertsarten og etter hvert danner selvstendige thalli. Både dvergkartlav og dens vert vokser på bergvegger på eksponerte steder i fjellet.`,
    characteristics: `Thallus er areolert og vanligvis opp til 1 cm i diameter. Arten vokser i thallus til Sporastatia testudinea. Hypothallus er utydelig eller manglende. Areolene blir opp til 0,5 mm i diameter, sterkt gule og matte til glinsende. Areolene er sammenstilte, runde til kantete, flate til moderat konvekse og glatte. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 0,7 mm i diameter, svarte og ikke pruinøse, er runde til kantete, flate til svakt konvekse og med utydelig kant. Excipulumet er brunsvart i randen, lysere i indre del og blir svakt rødt når K tilføres (K+ svakt rødt). Hypotheciet er mørkbrunt og reagerer ikke når K tilføres (hypothecium K–). Hymeniet er fargeløst til svakt brunt. Epihymeniet er brunsvart og blir svakt rødt når K tilføres (epihymenium K+ svakt rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkebrune og måler 9–14 × 4–6 µm.`,
    habitatAndPrevalence: `Dvergkartlav vokser i thallus til Sporastatia testudinea på mer eller mindre loddrette, store, eksponerte bergvegger i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "276",
    name: "Malmkartlav",
    latinName: "Rhizocarpon pycnocarpoides",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Malmkartlav er en sjelden samlet art som vokser på jernrike berg, særlig i gamle gruveområder men også i naturlig forekommende jernrike berg. Den er sterkt rustfarget og ligner den langt vanligere rustkartlav, R. oederi, men har større, muriforme, ikke 3-septerte ascosporer.`,
    characteristics: `Thallus er fint areolert eller grynet, og blir opp til 5 cm i diameter. Hypothallus er svart, men er ofte dårlig utviklet. Areolene opp til 0,3 mm i diameter, rustfargete, matte, konvekse eller uregelmessige. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opp til 0,6 mm i diameter, svarte og uten pruina. De er runde, vedvarende flate og med tydelig kant, med glatt til umbonat skive. Excipulumet er brunsvart og reagerer ikke når K tilføres (K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mørkt olivenbrunt og reagerer ikke når K tilføres (K–). Det er ingen krystaller eller gryn i apotheciet. Det er 8 sporer i hver ascus. Sporerene er sub- til eumuriforme, vedvarende fargeløse, og måler 22–30 × 10–16 µm.`,
    habitatAndPrevalence: `Malmkartlav vokser på jernrikt, åpent soleksponert berg og stein. Arten er funnet både i gamle gruveområder og på naturlig forkommende jernrike berg. Den forekommer i lavlandet og opp til lavalpin region.`,
    similarSpecies: ``,
  },
  {
    id: "277",
    name: "Rhizocarpon reductum",
    latinName: "Rhizocarpon reductum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Grå kartlav er en vanlig art i Norge, særlig i lavlandet. Den vokser på kalkfattig berg, ofte litt næringspåvirket som i veikanter eller i kulturlandskapet.`,
    characteristics: `Thallus er oppsprukket til areolert og blir opp til 10 cm i diameter. Hypothallus er vanligvis tydelig og svart. Areolene blir opp til 0,5 (–1) mm i diameter, mellomgrå til mørkebrune og matte. Areolene er kantete til mer eller mindre runde og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 1 mm i diameter, er svarte og ikke pruinøse, er runde, svakt konkave til svakt konvekse, med en tykk og vedvarende kant og ofte umbonat (med navlelignende, sentralt sterilt vev) skive. Excipulumet er brunsvart i randen, noe lysere i indre del og reagerer ikke når K tilføres (excipulum K–). Hypotheciet er rødbrunt og reagerer ikke når K tilføres (hypothecium K–). Hymeniet er fargeløst. Epihymeniet er olivengrønt eller olivenbrunt og reagerer ikke når K tilføres (epihymenium K–). De er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse eller svakt brune etter hvert og måler 20–32 × 9–15 µm.`,
    habitatAndPrevalence: `Grå kartlav vokser på silikatberg. Arten er vanlig, særlig i lavlandet`,
    similarSpecies: ``,
  },
  {
    id: "278",
    name: "Havkartlav",
    latinName: "Rhizocarpon richardii",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Havkartlav vokser på kalkfattige svaberg nær sjøen langs hele kysten fra Østfold til Finnmark. Den er nærmest beslektet med mørk kartlav, men skiller seg fra denne særlig ved å ha et lysere thallus og ved karakterer i epihymeniet.`,
    characteristics: `Thallus er areolert og blir opp til 10 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene blir opp til 0,5 mm i diameter, mellombrune, vanligvis med et grått anstrøk og matte. Areolene er sammenstilte, kantete og mer eller mindre flate. Margen reagerer mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opp til 1 mm i diameter, svarte og ikke pruinøse, er mer eller mindre runde, vedvarende flate eller blir svakt konvekse og med en utydelig, men vanligvis vedvarende kant. Excipulumet er brunsvart i randen, lysere til fargeløst i indre del og inneholder krystaller som løses i K. Excipulumet reagerer ikke når K tilføres (K–). Hypotheciet er mørk rødbrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mørk olivengrønt til gråsvart og inneholder krystaller som løses i K. Epihymeniet blir klarere grønt når K tilføres (K–). Det er 8 ascosporer i hver ascus. Sporene er hovedsakelig 1-septerte, vedvarende fargeløse eller blir svakt brune etter hvert og måler 22–27 × 11–14 µm.`,
    habitatAndPrevalence: `Havkartlav er vanlig på strandberg langs hele kysten, særlig på silikatberg.`,
    similarSpecies: ``,
  },
  {
    id: "279",
    name: "Pulverkartlav",
    latinName: "Rhizocarpon ridescens",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Pulverkartlav er den eneste gule, sorediøse kartlaven i Norge. Apothecier er ikke vanlige, og arten sprer seg overveiende vegetativt. Den er sjelden, og kjent hovedsakelig fra innlandsfunn på Østlandet. Den vokser mest på bratte eller loddrette bergvegger, særlig på jernrike bergarter.`,
    characteristics: `Thallus er areolert, og blir opptil 10 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene er opptil 1 mm i diameter, sterkt gule og matte. Areolene er for det meste spredtstilte, tykke, mer eller mindre runde, moderat konvekse til halvkuleformete, glatte og sprekker opp i soral. Margen blir mørk fiolett når KI tilføres (KI+ mørk fiolett).
    
    Apothecier er ikke vanlig, men de er opptil 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate og med vedvarende kant. Excipulumet er brunsvart i randen, lysere i indre deler og blir rødt når K tilføres (excipulum K+ rødt). Hypotheciet mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst eller svakt brunt. Epihymeniet er mørkt rødbrunt og blir rødt når K tilføres (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Ascosporene er dårlig utviklet, og det er opptil 8 i hver ascus. Sporene er submuriforme, mørkebrune og måler 20–30 × 12–16 µm. `,
    habitatAndPrevalence: `Pulverkartlav vokser på solåpne silikatberg som vanligvis er rike på jernmineraler. Den finnes både i lavlandet og i fjellet. Arten er sjelden.`,
    similarSpecies: ``,
  },
  {
    id: "280",
    name: "Stor skjoldkartlav",
    latinName: "Rhizocarpon rittokense",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Stor skjoldkartlav er i Norge kjent hovedsakelig fra høyereliggende barskog og fjellet i Sør-Norge samt fra noen få funn i Nord-Norge. Den vokser på bratte eller vertikale flater på store steinblokker og bergvegger. Arten er karakteristisk med sine store skjoldformede, glinsende brune og gråkantede areoler.`,
    characteristics: `Thallus er areolert og blir opp til 10 cm i diameter. Hypothallus er godt utviklet og det er svart. Areolene blir opp til 1 mm i diameter, mellombrune, glinsende og med en mellomgrå til gråsvart kant. Areolene er spredtstilte til sammenstilte, mer eller mindre runde, flate til dypt konkave og skjoldformete. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 0,7 mm i diameter, de er svarte og ikke pruinøse. Apotheciene er runde, forblir mer eller mindre flate og har en tydelig kant. Excipulumet er brunsvart i randen som blir rødt når K tilføres (K+ rødt), lysebrunt i indre del og inneholder krystaller som løses i K. Hypotheciet er mørkebrunt og det reagerer ikke når K tilføres (K–). Hymeniet er fargeløst eller lysebrunt til lysegrønt. Epihymeniet er mørkebrunt, inneholder krystaller som løses i K og epihymeniet blir svakt rødt når K tilføres (K+ svakt rødt). Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, lysebrune som unge, senere mørkebrune og måler 20–26 × 12–16 µm.`,
    habitatAndPrevalence: `Stor skjoldkartlav vokser på silikatstein på soleksponerte bergvegger og store steinblokker, ofte i grov ur, hovedsakelig i fjellet men også i åpen barskog. Den er ganske sjelden.`,
    similarSpecies: ``,
  },
  {
    id: "281",
    name: "Doggkartlav",
    latinName: "Rhizocarpon roridulum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Doggkartlav er den eneste kartlaven med kraftig pruinøs (dogget) apothecieskive. Karakteren er imidlertid ikke alltid godt utviklet, og arten kan da lett forveksles eller overses. Den er sjelden samlet i Norge, og er kanskje begrenset til relativt kalkrike bergarter i fjellet.`,
    characteristics: `Thallus er areolert, og blir opp til 5 cm i diameter. Hypothallus er utydelig. Areolene blir opp til 1,5 (–2) mm i diameter, er lysegrå eller svakt brunlig grå og matte. Areolene er sammenstilte, kantete, flate til svakt konvekse, glatte og tykke. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 1,5 mm i diameter, svarte og ofte med en hvit-pruinøs skive. Apotheciene er hovedsakelig runde, flate til svakt konvekse og med en vedvarende og vanligvis ikke-pruinøs kant. Excipulumet er brunsvart i randen, lysere brunt i indre del, mangler krystaller og blir rødt når K tilføres (K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er mørkebrunt og inneholder ofte krystaller som ikke løses i K. Epihymeniet blir rødt når K tilføres (K+ rødt). Det er 8 ascosporer i hver ascus. Sporene er submuriforme, vedvarende fargeløse eller blir svakt brune etter hvert og måler 20–40 × 12–22 µm.`,
    habitatAndPrevalence: `Doggkartlav vokser på stein i fjellet. Den er sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "282",
    name: "Rhizocarpon rubescens",
    latinName: "Rhizocarpon rubescens",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon rubescens er en karakteristisk art med sine sterkt muriforme, fargeløse sporer og gråbrune areoler som inneholder norstictinsyre. Allikevel er den kjent fra svært få norske funn, og er sannsynligvis oversett hos oss.`,
    characteristics: `Thallus er areolert og blir opptil 5 cm i diameter. Hypothallus er utydelig og svart. Areolene er opptil 0,5 mm i diameter, mellomgrå til lyst brune og matte. Areolene er sammenstilte, runde til kantete og moderat til sterkt konvekse eller vorteformete. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opptil 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde, vedvarende flate til svakt konvekse og med en vedvarende kant. Excipulumet er brunsvart i randen, lysere i indre del og inneholder krystaller som løses i K. Pigmentet i excipulumet reagerer ikke når K tilføres (K–). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (hypothecium K–). Hymeniet er fargeløst og inneholder krystaller som løses i K. Epihymeniet er mellombrunt og reagerer ikke når K tilføres (epihymenium K–). Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse og måler 24–32 × 10–14 µm. `,
    habitatAndPrevalence: `Rhizocarpon rubescens vokser på silikatberg. Arten er svært sjeldent samlet i Norge.`,
    similarSpecies: ``,
  },
  {
    id: "283",
    name: "Rhizocarpon saanaense",
    latinName: "Rhizocarpon saanaense",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon saanaense tilhører komplekset rundt vanlig kartlav (R. geographicum), og skilles fra denne hovedsakelig ved å ha større sporer og svakt pruinøst thallus. Genetiske studier er nødvendig for å avgjøre om dette er en distinkt art.`,
    characteristics: `Thallus er areolert eller oppsprukket og blir opp til 10 cm i diameter. Hypothallus er godt utviklet, særlig langs thalluskanten, det er svart og ofte svakt hvit-pruinøst. Areolene blir opp til 2 mm i diameter og de er sterkt gule og matte, og vanligvis svakt hvit-pruinøse. Areolene er sammenstilte eller sjelden delvis spredtstilte, hovedsakelig kantete og flate til noe konvekse. Margen blir mørkt fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene blir opptil 1 mm i diameter, de er svarte og ikke pruinøse. Apotheciene er runde eller kantete, flate til svakt konvekse og ofte med en tydelig kant. Excipulumet er mørkt brunt i randen, lysere brunt til fargeløst i indre del, og reagerer ikke med tilførsel av K eller blir svakt rødt (K– eller K+ svakt rødt). Hypotheciet er mørkt brunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst til svakt grønt. Epihymeniet er mellombrunt, og reagerer ikke med tilførsel av K eller blir svakt rødt (epihymenium K– eller K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkt grønnbrune og måler 25–70 × 12–25 µm.`,
    habitatAndPrevalence: `Arten vokser på eksponert, kalkholdig berg, hovedsakelig i fjellet. Den er sjelden samlet.`,
    similarSpecies: ``,
  },
  {
    id: "284",
    name: "Mønjekartlav",
    latinName: "Rhizocarpon santessonii",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Mønjekartlav vokser parasittisk i thallus til mønjelav. Den danner grå til blekgule flekker på verten, og utvikler aldri et selvstendig thallus. Verten er vanlig på mer eller mindre jernrike bergarter i hele Norge, mens parasitten er sjelden, oftest funnet i gamle gruveområder.`,
    characteristics: `Thallus er oppsprukket til areolert og består av spredte til sammenvokste partier i thallus til verten mønjelav (Tremolecia atrata). Enkeltpartier er vanligvis opp til 5 mm i diameter. Hypothallus er utydelig eller manglende. Areolene blir opp til 0,5 mm i diameter, mellomgrå som unge, senere grågule, og alltid matte. Areolene er uregelmessig avrundede til kantete og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 0,7 mm i diameter, er svarte og ikke pruinøse. Apotheciene er runde til kantete, flate eller etter hvert mer eller mindre konvekse og kantløse. Excipulumet er brunsvart og blir rødt med tilførsel av K (K+ rødt). Hypotheciet er brunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst. Epihymeniet er brunsvart og blir rødt med tilførsel av K (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, forblir fargeløse eller blir ujevnt brune etter hvert, og måler 12–15 × 6–8 µm.`,
    habitatAndPrevalence: `Mønjekartlav vokser parastitisk i thallus til mønjelav (Tremolecia atrata), hovedsakelig på jernrik stein. Den finnes i barskogsregionen og i fjellet. Arten er sparsomt samlet og ganske sjelden. De fleste funn er gjort i gamle gruveområder.`,
    similarSpecies: ``,
  },
  {
    id: "285",
    name: "Rhizocarpon simillimum",
    latinName: "Rhizocarpon simillimum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon simillimum er beskrevet fra Italia, og er i Norden lite samlet og dårlig forstått.`,
    characteristics: `Thallus er areolert og blir opp til 5 cm i diameter. Hypothallus er godt utviklet og det er svart. Areolene blir opp til 0,6 mm i diameter, mørkebrune, vanligvis med et lyst grått anstrøk og matte. Areolene er sammenstilte eller spredtstilte, runde til kantete, flate til svakt konvekse. Margen blir mørk fiolett med KI (KI+ mørk fiolett).
    
    Apotheciene er opp til 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til kantete, flate til svakt konvekse og med en vedvarende eller forsvinnende kant. Excipulumet er brunsvart og det kan enten ikke reagere med tilførsel av K eller bli svakt rødlig (excipulum K– eller K+ svakt rødt). Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst eller svakt brunt. Epihymeniet er brunsvart, og reagerer ikke med tilførsel av K, eller kan bli svakt rødt (epihymenium K– eller K+ svakt rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkebrune og måler 14–18 × 7–9 µm.`,
    habitatAndPrevalence: `Arten vokser på kalkskifer. Den er svært sjelden eller oversett.`,
    similarSpecies: ``,
  },
  {
    id: "286",
    name: "Rhizocarpon subgeminatum",
    latinName: "Rhizocarpon subgeminatum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon subgeminatum hører til gruppen med arter med redusert antall sporer i ascus. Hos denne, og dens nære slekting R. suomiense, forblir sporene fargeløse, mens de hos de andre få-sporete artene blir tidlig mørkt brune. Arten er kjent fra spredte funn i Sør-Norge og er trolig mye oversett.`,
    characteristics: `Thallus er areolert og blir opp til 10 cm i diameter. Hypothallus er godt utviklet og det er svart. Areolene blir opp til 1 mm i diameter, mørkt brune til mørkt grå og matte. Areolene er spredtstilte til sammenstilte, kantete til delvis runde og flate til noe konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 1 mm i diameter, de er svarte og ikke pruinøse. Apoheciene er mer eller mindre runde, flate til svakt konvekse og med en vedvarende kant. Excipulumet er brunsvart i randen, lysere brun til fargeløs i indre del og inneholder krystaller som løses i K. Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst eller svakt grønnlig. Epihymeniet er olivengrønt til rødbrunt, inneholder ikke krystaller og reagerer ikke med tilførsel av K, men blir klarere grønt eller det kan bli rødlig (epihymenium K– til K+ rødt). Det er 1 eller 2 (–4) ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse eller etter hvert svakt grønnlige og de måler 30–50 × 20–28 µm.`,
    habitatAndPrevalence: `Arten vokser på silikatberg, både i lavlandet og i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "287",
    name: "Rhizocarpon sublavatum",
    latinName: "Rhizocarpon sublavatum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon sublavatum er en nylig beskrevet art som foreløpig er kjent fra noen få funn på Sør- og Vestlandet.`,
    characteristics: `Thallus er areolert og opp til 2 cm i diameter eller sammenflytende. Hypothallus er vanligvis godt utviklet og det er svart. Areolene er opp til 0,4 mm i diameter, gråbrune til mørkebrune og matte. Areolene er spredstilte eller sammestilte, runde til kantete og flate til svakt konvekse. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 0,7 mm diameter, de er svarte og ikke pruinøse. Apotheciene er runde, flate eller svakt konvekse, med vedvarende kant. Exipulumet er brunsvart og reagerer ikke med tilførsel av K (K–). Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst. Epihymeniet er olivenbrunt og reagerer ikke med tilførsel av K (K–). Det er ingen krystaller i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse og måler 29–40 × 11–18 µm.`,
    habitatAndPrevalence: `Arten vokser på silikatstein og skifer, ofte på risleflater eller nær bekker. Den er sjelden samlet og muligens mye oversett.`,
    similarSpecies: ``,
  },
  {
    id: "288",
    name: "Rhizocarpon subpostumum",
    latinName: "Rhizocarpon subpostumum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon subpostumum er en lite samlet og dårlig forstått art i Norge.`,
    characteristics: `Thallus er oppsprukket til areolert, blir opp til 5 cm i diameter og tynt. Hypothallus er utydelig. Areolene er opptil 0,5 mm i diameter, lyst grå og matte. Areolene er kantete til uregelmessige. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opp til 0,5 mm i diameter, svarte og ikke-pruinøse. Apotheciene er runde til kantete, flate og med en tydelig kant. Excipulumet er rødbrunt i randen, lysere i indre del, inneholder ikke krystaller, og blir rødt når K tilføres (excipulum K+ rødt). Hypotheciet er mellombrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst og inneholder krystaller som løses i K. Epihymeniet er olivenbrunt og reagerer ikke når K tilføres (K–). Det er 8 ascosporer i hver ascus. Sporene er 3-septerte til submuriforme, vedvarende fargeløse og måler 17–25 × 9–13 µm. `,
    habitatAndPrevalence: `Rhizocarpon subpostumum vokser på silikatberg i lavlandet. Den er i Norge bare kjent fra et par lokaliteter, og er ikke samlet her i landet på mer enn hundre år.`,
    similarSpecies: ``,
  },
  {
    id: "289",
    name: "Rhizocarpon suomiense",
    latinName: "Rhizocarpon suomiense",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon suomiense hører til gruppen med arter med redusert antall sporer i ascus. Hos denne, og dens nære slekting R. subgeminatum, forblir sporene fargeløse, mens de hos de andre få-sporete artene blir tidlig mørkt brune. Arten er kjent fra relativt få funn i lavlandet og i fjellet i det østlige Norge og er trolig mye oversett.`,
    characteristics: `Thallus er areolert og blir opp til 10 cm i diameter. Hypothallus er godt utviklet og det er svart. Areolene blir opp til 1 mm i diameter og de er middels grå til mørkt grå, noen ganger med et brunt anstrøk og matte. Areolene er spredtstilte til sammenstilte, runde til noe kantete og svakt konvekse til halvkuleformete. Margen reagerer ikke med KI (KI–).
    
    Apotheciene blir opp til 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate til svakt konvekse og med en vedvarende kant. Excipulumet er brunsvart i kanten, lysere brun til fargeløs i indre del og inneholder krystaller som løses i K og reagerer med å gi gul væske hvor det deretter felles ut røde krystaller (K+ gult til rødt). Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst eller svakt grønnlig. Epihymeniet er olivengrønt og det inneholder ikke krystaller, og det reagerer ikke med tilførsel av K men blir heller klarere grønt (K–). Det er 1 eller 2 (–4) ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse eller etter hvert svakt grønnlige og måler 29–44 × 16–27 µm.`,
    habitatAndPrevalence: `Arten vokser på silikatberg, både i lavlandet og i fjellet.`,
    similarSpecies: ``,
  },
  {
    id: "290",
    name: "Rhizocarpon superficiale",
    latinName: "Rhizocarpon superficiale",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Rhizocarpon superficiale (uten norsk navn) ligner i felt på vanlig kartlav (R. geographicum) og er vel derfor mye oversett i Norge. De to er imidlertid ikke nær beslektet, og arten skiller seg fra vanlig kartlav ved å ha små, to-rommete sporer og ikke-amyloid (KI–) marg. Dermed minner den om fjellkartlav (R. alpicola) og lappkartlav (R. inarense), men den er heller ikke nær beslektet med de to som begge har større areoler, apothecier og ascosporer. Arten er variabel, både kjemisk og morfologisk, og bør studeres genetisk.`,
    characteristics: `Thallus er areolert og opp til 10 cm i diameter. Hypothallus er godt utviklet, og det er svart. Areolene er opp til 1,5 (–2,5) mm i diameter, grønngule til sterkt gule og matte. Areolene er spredtstilte til sammenstilte, kantete til runde, svakt konkave til sterkt konvekse og glatte til ru. Margen reagerer ikke med tilførsel av KI (KI–).
    
    Apotheciene blir opp til 1 mm i diameter og de er svarte og ikke-pruinøse. Apotheciene er runde til noe kantete, flate til svakt konvekse og vanligvis med vedvarende kant. Excipulumet er brunsvart i randen, det reagerer rødt med tilførsel av K (K+ rødt), og det er lysere brunt i indre del. Excipulumet inneholder krystaller som løses i K (reagerer K+ gult, eller K+ rødt med utfelling av nålformete, røde krystaller). Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst. Epihymeniet er brunsvart og reagerer svakt rødt med tilførsel av K (K+ svakt rødt) eller delvis til helt grønnbrunt (K–). Det er ingen krystaller eller gryn i hymeniet. Det er 8 ascosporer i hver ascus. Sporene er 1-septerte, mørkebrune, og måler 11–18 × 6–8 µm.`,
    habitatAndPrevalence: `Arten vokser på silikatberg på eksponerte steder i fjellet (ssp. boreale) eller nær kysten (ssp. splendidum).`,
    similarSpecies: ``,
  },
  {
    id: "291",
    name: "Rhizocarpon tetramerum",
    latinName: "Rhizocarpon tetramerum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Rhizocarpon tetramerum er kun kjent fra ett funn i Norge, på jernholdig berg i en veikant nær Oslo. Den minner i felt om et lite, litt rustfarget eksemplar av den vanlige arten grå fargelav R. reductum. Arten er likevel karakteristisk ved mikrospering, med sine 4-rommete til svakt muriforme, fargeløse sporer.`,
    characteristics: `Thallus areolert, opp til 5 cm i diameter; hypothallus tynt, svart; areoler opp til 0,3 mm i diameter, lys grå til brungrå eller okerfargete, matte, runde til kantete, flate til moderat konvekse; marg KI–. – Apothecier opp til 0,3 mm i diameter, svarte, ikke-pruinøse, runde, flate til moderat konvekse, med en vedvarende eller forsvinnende kant; excipulum grønnsvart i randen, lysere grønt til fargeløst i indre del, inneholder krystaller som løses i K, K– (krystaller K+ gule, pigmentet blir grønnere); hypothecium mellombrunt, K–; hymenium fargeløst, inneholder krystaller som løses i K; epihymenium olivengrønt, K– (krystaller K+ gule, pigmentet blir grønnere); ascosporer 8 per ascus, 3-septerte til submuriforme, vedvarende fargeløse, 15–20 × 6–9 µm. – Konidiomata ikke sett.
    
    Thallus er areolert og blir opptil 5 cm i diameter. Hypothallus er tynt og svart. Areolene er opptil 0,3 mm i diameter, lyst grå til brungrå eller okerfargete og matte. Areolene er runde til kantete og flate til moderat konvekse. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opptil 0,3 mm i diameter, svarte og ikke-pruinøse. Apotheciene er runde, flate til moderat konvekse og med en vedvarende eller forsvinnende kant. Excipulumet er grønnsvart i randen, lysere grønt til fargeløst i indre del og inneholder krystaller som løses i K. Når K tilføres blir pigmentet i excipulumet grønnere mens krystallene blir gule (excipulum: krystaller K+ gule, pigment K–). Hypotheciet er mellombrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst og inneholder krystaller som løses i K. Epihymeniet er olivengrønt, og når K tilføres blir pigmentet grønnere mens krystallene blir gule (epihymenium: krystaller K+ gule, pigment K–). Det er 8 ascosporer i hver ascus. Sporene er 3-septerte til submuriforme, vedvarende fargeløse og måler 15–20 × 6–9 µm`,
    habitatAndPrevalence: `Rhizocarpon tetramerum vokser på jernholdig silikatberg i lavlandet.`,
    similarSpecies: ``,
  },
  {
    id: "292",
    name: "Strandkartlav",
    latinName: "Rhizocarpon timdalii",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "NE",
    description: `Strandkartlav vokser på berg ved innsjøer i lavlandet i sørøst-Norge. Den er beskrevet fra USA og kjent fra noen få funn i Norge. Arten er trolig oversett da den i felt lett kan forveksles med andre grå og brune kartlaver. `,
    characteristics: `Thallus er areolert og blir opptil 5 cm i diameter. Hypothallus er godt utviklet og er svart. Areolene er opptil 0,5 mm i diameter, mellomgrå til mellombrune og matte. Areolene er spredtstilte til sammenstilte, runde til delvis kantete og moderat til sterkt konvekse. Margen reagerer ikke når KI tilføres (KI–).
    
    Apotheciene er opptil 0,6 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, svakt til sterkt konvekse og med en tynn, mer eller mindre forsvinnende kant. Excipulumet er mørkt rødbrunt i randen, lysere brun i indre del og blir rødt når K tilføres (excipulum K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er fargeløst. Epihymeniet er grønt og reagerer ikke når K tilføres (K–). Det er ingen krystaller i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, forblir fargeløse og måler 32–42 × 14–20 µm.`,
    habitatAndPrevalence: `Strandkartlav vokser på eksponert silikatberg, ofte nær innsjøer i lavlandet.`,
    similarSpecies: ``,
  },
  {
    id: "293",
    name: "Kalkkartlav",
    latinName: "Rhizocarpon umbilicatum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Kalkkartlav er en vanlig art på kalkrike berg i Norge, særlig i fjellet. Den danner hvite flekker på bergvegger og steinblokker, og kjennes bl.a. på de svarte apotheciene som har en tykk, hvit-pruinøs (dogget) kant og ofte lett blåhvitt-pruinøs skive. Det finnes imidlertid en dobbeltgjenger, Porpidia speirea, så mikroskopering er ofte nødvendig. Kalkkartlav har muriforme sporer mens P. speirea har encellete.`,
    characteristics: `Thallus er sammenhengende til delvis oppsprukket og opp til 5 cm i diameter. Det er rent hvitt, matt og pruinøst (dogget). Hypothallus er vanligvis dårlig utviklet, det er svart og hvit-pruinøst. Margen reagerer ikke med KI (KI–).
    
    Apotheciene er opp til 1,5 mm i diameter og svarte. Apotheciene er hovedsakelig runde, flate eller blir etterhvert moderat konvekse, med en tykk og vanligvis vedvarende kant. Skiven til apotheciet er ikke pruinøs, men kanten er tydelig pruinøs. Excipulumet er brunsvart eller grønnsvart i randen og lysere brun til fargeløs i indre del. Excipulumet inneholder krystaller som delvis løses i K, og reagerer gult (K+ gult). Hypotheciet er mørkebrunt og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst. Epihymeniet er olivenbrunt og inneholder krystaller som løses i K (krystaller K+ gule). Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, vedvarende fargeløse og måler 20–30 × 10–16 µm.`,
    habitatAndPrevalence: `Kalkkartlav vokser på kalkberg, hovedsakelig i fjellet, men også spredt i lavlandet.`,
    similarSpecies: ``,
  },
  {
    id: "294",
    name: "Snyltekartlav",
    latinName: "Rhizocarpon viridiatrum",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "LC",
    description: `Snyltekartlav lever i thallus til andre skorpelaver, særlig Aspicilia- og skivelav- (Lecidea) arter. Her danner den blekt gule flekker når den er ung, men kan etter hvert bli selvstendig. Det er en vidt utbredt, men hovedsakelig sørlig og varmekjær art som er uvanlig i Norge.`,
    characteristics: `Thallus er areolert og vanligvis opp til 5 cm i diameter. Arten vokser i thallus av ulike skorpelaver når den er ung, men kan senere bli selvstendig. Hypothallus er utydelig. Areolene er opp til 1 mm i diameter, grønngule og matte. Areolene er sammenstilte, mer eller mindre runde, flate til sterkt konvekse og glatte. Margen reagerer ikke med KI (KI–) eller den blir svakt fiolett ved tilførsel av KI (KI+ svakt fiolett).
    
    Apotheciene er opp til 1 mm i diameter, svarte og ikke pruinøse. Apotheciene er mer eller mindre runde, flate til sterkt konvekse, med en vanligvis forsvinnende kant. Excipulumet er brunsvart i randen, lysere i indre del og det reagerer svakt rødt ved tilførsel av K (K+ svak rødt). Hypotheciet er mørkebrunt og reagerer ikke med K (K–). Hymeniet er fargeløst til lysebrunt. Epihymeniet er brunsvart og reagerer rødt med tilførsel av K (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascosporer i hver ascus. Sporene er muriforme, mørkebrune, og måler 19–30 × 10–14 µm.`,
    habitatAndPrevalence: `Snyltekartlav lever parasittisk i thalluset til ulike arter av Aspicilia, skivelav (Lecidea) og mønjelav (Tremolecia), i det minste når den er ung. Den vokser på silikatberg, hovedsakelig i lavlandet, ofte i kulturlandskapet.`,
    similarSpecies: ``,
  },
  {
    id: "295",
    name: "Parasittkartlav",
    latinName: "Rhizocarpon vorax",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "VU",
    description: `Parasittkartlav er en obligat parasitt på slekten vortelav Pertusaria. Den danner små brune flekker på verten, og forblir parasittisk i hele livsløpet. Arten er sjelden, i Norden bare kjent fra noen få lokaliteter i kontinentale deler av Oppland og Hedmark.`,
    characteristics: `Thallus er sammenhengende til areolert og blir opptil 2 cm i diameter. Thallus vokser parasittisk på thalluset til Pertusaria-arter og er gråbrunt og matt. Hypothallus er utydelig. Margen reagerer ikke når KI tilføres eller blir svakt fiolett (KI– eller svakt fiolett).
    
    Apotheciene er opp til 0,8 mm i diameter, svarte og ikke pruinøse. Apotheciene er runde til noe sammenflytende, svakt til sterkt konvekse og uten kant. Excipulumet er brunsvart i randen, mørkebrunt i indre del og blir rødt når K tilføres (excipulum K+ rødt). Hypotheciet er mørkebrunt og reagerer ikke når K tilføres (K–). Hymeniet er svakt rødbrunt. Epihymeniet er mørkt rødbrunt og blir rødt når K tilføres (epihymenium K+ rødt). Det er ingen krystaller i apotheciet, men hymeniet inneholder mørkfiolette gryn. Det er 8 ascosporer i hver ascus. Sporene er eumuriforme, mørkegrønne til mørkebrune og måler 25–34 × 15–20 µm.`,
    habitatAndPrevalence: `Parasittkartlav vokser på thalluset av Pertusaria-arter på kalkskifer i kontinentale områder i det nordlige Hedmark og Oppland.`,
    similarSpecies: ``,
  },
  {
    id: "296",
    name: "Rhizocarpon vulgare",
    latinName: "Rhizocarpon vulgare",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Rhizocarpaceae",
      genus: "Kartlaver",
      subgenus: "",
    },
    riskLevel: "",
    description: `Rhizocarpon vulgare er en ubeskrevet art nært beslektet med brunsvart kartlav (R. badioatrum). Den har vært kjent som en varietet av R. badioatrum siden 1850-årene, og som R. badioatrum sp. 2 i Norge siden 1988. Komplekset er under aktivt studium.`,
    characteristics: `Thallus er areolert og opp til 10 cm i diameter. Hypothallus er vanligvis godt utviklet, og det er svart. Areolene kan bli opp til 1 mm i diameter, gråbrune til mørkt brune og matte. Areolene er vanligvis mer eller mindre sammenstilte, runde eller kantete til svakt tannete og flate til moderat konvekse. Margen reagerer ikke med KI (KI–).

    Apotheciene er opp til 1 mm i diameter, og de er svarte og ikke pruinøse. Apotheciene er runde, forblir mer eller mindre flate og med vedvarende kant. Excipulumet er brunsvart, og reagerer rødt med tilførsel av K, eller reagerer ikke i det hele tatt (K+ rødt eller K–). Hypotheciet er brunt, og reagerer ikke med tilførsel av K (K–). Hymeniet er fargeløst. Epihymenet er mørkt brunt, og reagerer rødt med tilførsel av K (K+ rødt). Det er ingen krystaller eller gryn i apotheciet. Det er 8 ascospores i hver ascus. Sporene er 1-septerte og blir tidlig mørkt brune, de måler 26–35 × 12–17 µm. `,
    habitatAndPrevalence: `Arten vokser på silikatberg i åpent landskap både i lavlandet og i fjellet. Den er vanlig.`,
    similarSpecies: ``,
  },
  {
    id: "297",
    name: "Gaffelrødtopp",
    latinName: "Cladonia alpina",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Gaffelrødtopp er en sjelden begerlav som ligner melrødtopp og kystrødtopp. Den skilles fra disse på rikere forgreining og annen kombinasjon av lavsyrer. Gaffelrødtopp er utbredt langs kysten fra Rogaland til Trøndelag.`,
    characteristics: `Podetiene er stavforma, opp til 6 cm høye, og er som regel noe greina mot spissene. Svært godt utvikla former kan være rikt greina. Fargen på tallus er gråhvit til grågrønn eller gråbrun. Overflata av podetiene er som regel finsorediøs, av og til med barkkledde gryn, og barkkledd mot basis. Basalskjellene er små, men vedvarende, med mange innskjæringer. Av og til har basalskjellene et okergult pigment ved basis.`,
    habitatAndPrevalence: `Arten er utbredt langs kysten fra Rogaland til Nord-Trøndelag, men er gjennomgående sjelden og lite samlet. Den er ikke kjent fra de andre nordiske landene.`,
    similarSpecies: `Arten kan forveksles med melrødtopp Cladonia macilenta og kystrødtopp C. floerkeana.`,
  },
  {
    id: "298",
    name: "Blomsterlav",
    latinName: "Cladonia bellidiflora",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Blomsterlav er som regel lett kjennelig med sterkt skjellete podetier, som normalt er helt uten tydelige begre. Den er ofte fertil med skarlagensrøde fruktlegemer og er vanlig i hele landet.`,
    characteristics: `Podetiene er opp til 8 cm høye, og som regel tett besatt med utstående skjell. Vanligvis er podetiene uten begre, men noen former kan ha smale og uregelmessige begre som kan danne nye begre fra kanten. Fargen er som regel variasjoner i gulgrønt og ofte med en okergul basis. Basalskjellene er som regel vedvarende og rikt innskåret.`,
    habitatAndPrevalence: `Blomsterlav er utbredt i hele landet, men er vanligst i fjellet og i mellom- og nordboreal vegetasjonssone. Den er også kjent fra Svalbard og Bjørnøya. Arten er også utbredt i Sverige, Danmark og Finland, men er sjelden i sør. Blomsterlav er også påvist på Færøyene og Island.`,
    similarSpecies: `Blomsterlav kan forveksles med fnaslav Cladonia squamosa og dårlig utvikla materiale av begerforma arter i rødbegergruppen, f.eks. glattrødbeger Cladonia borealis og grynrødbeger Cladonia coccifera.`,
  },
  {
    id: "299",
    name: "Glattrødbeger",
    latinName: "Cladonia borealis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Glattrødbeger danner podetier med breie begre og forholdsvis glatt overflate uten tydelige gryn. Den er vanlig i hele landet, men er ofte vanskelig å skille fra grynrødbeger kun på morfologien. Den kan bestemmes enkelt på kjemien.`,
    characteristics: `Podetiene er vanligvis 1–2 (opp til 4) cm høye med normalt opp til 7 mm breie begre. Avvikende former kan ha opp til 10–12 mm breie begre. Nye begre kan av og til dannes fra kanten av det gamle. Fargen på podetiene er overveiende gulgrønn. Overflaten på podetiene er sammenhengende barkkledd nederst, i øvre del er de mer preget av barkkledde, flattrykte segmenter (areoler) som halvveis løsner i nedre del. Barkkledde gryn mangler normalt. Eldre eksemplarer kan ha eroderte flekker uten bark. Basalskjellene er som regel vedvarende, ofte 5–10 mm lange, med okergule flekker mot basis.`,
    habitatAndPrevalence: `Glattrødbeger er relativt vanlig i hele landet, både i lavlandet og i fjellnære områder. Arten er også kjent fra Svalbard, Jan Mayen og Bjørnøya. Den er også utbredt i Sverige, Finland og Danmark, men mer sjelden lengst sør. Glattrødbeger er også vanlig på Island og Færøyene.`,
    similarSpecies: `Glattrødbeger kan forveksles med grynrødbeger Cladonia coccifera og pulverrødbeger Cladonia pleurota.`,
  },
  {
    id: "300",
    name: "Grynrødbeger",
    latinName: "Cladonia coccifera",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Grynrødbeger har normalt ganske regelmessige, breie begre og barkkledde gryn på utsida og inni begrene. Den vokser både på humusrik og mineralrik jord, på berg og blokker og er vanlig i hele landet, både i lavlandet og i fjellet.`,
    characteristics: `Podetiene er begerformet med opp til 4 cm lang stilk og 1,5 cm breie begre. Det kan dannes nye begre fra kanten av det gamle. Fargen på podetiene varierer fra gulgrønt og grønnaktig til gråhvit. Overflaten av podetiene har ofte usammenhengende bark (areolert) og danner gryn i øvre del og innvendig i begrene. Basalskjellene er vedvarende, med grunne innskjæringer, og er ofte okergule i hendøende partier.`,
    habitatAndPrevalence: `Grynrødbeger er utbredt i hele landet. Den finnes også på Svalbard. Arten er også utbredt i Sverige, Finland og Danmark samt på Island og Færøyene. Grynrødbeger er vanligst i kystnære områder.`,
    similarSpecies: `Grynrødbeger kan forveksles med andre arter i rødbeger-gruppen, særlig glattrødbeger Cladonia borealis, heirødbeger Cladonia diversa og pulverrødbeger Cladonia pleurota.`,
  },
  {
    id: "301",
    name: "Begerfausklav",
    latinName: "Cladonia deformis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Begerfausklav er en grågrønn til gulgrønn begerlav med slanke podetier og regelmessige begre uten sprekker og hull. Den vokser mest på humusrik jord og død ved i åpne, furudominerte skoger i innlandet.`,
    characteristics: `Podetiene er slanke, opp til 9 cm høye, og har smale, regelmessige og ofte noe tannete begre. Overflata av podetiene er finsorediøs på beger og øvre del av stilken. Nær basis er podetiene barkkledd og sjelden også noe småskjellete. Fargen er overveiende grågrønn til gulgrønn. Basalskjellene er relativt små og forsvinner etter hvert på godt utviklet materiale.`,
    habitatAndPrevalence: `Begerfausklav er utbredt i det meste av landet, men den er vanlig bare i barskogsområder på Østlandet. Arten er forholdsvis sjelden langs kysten. Den er også påvist på Svalbard. Begerfausklav er også utbredt i Sverige, Finland og Danmark, særlig i de indre sommervarme områdene.`,
    similarSpecies: `Begerfausklav kan forveksles med fausklav Cladonia sulphurina og pulverrødbeger Cladonia pleurota.`,
  },
  {
    id: "302",
    name: "Fingerbeger",
    latinName: "Cladonia digitata",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Fingerbeger kjennes på sine store basalskjell med sorediøs kant og underside samt uregelmessige begre med utvekster langs kantene. Den vokser på død ved, særlig stubber og læger av bartrær, og på humusrik jord. Arten er utbredt i det meste av landet.`,
    characteristics: `Podetiene er opp til 4 cm høye, med begre som danner uregelmessige, fingeraktige utvekster fra kanten. Fargen er overveiende grågrønn til gråhvit. Overflaten av podetiene er finsorediøs i øvre del, flekkvis barkkledd og med økende barkdekke mot basis. Begrene er barkkledd innvendig. Basalskjellene er vedvarende, påfallende store og runde, opp til 2 cm i diameter, med sorediøs og ofte noe innrulla kant. Ofte finnes eksemplarer som bare består av basalskjell eller hvor podetiene er dårlig utviklet. Velutvikla materiale har et okergult pigment på basis av podetiene og basalskjellene.`,
    habitatAndPrevalence: `Fingerbeger er utbredt i hele landet, men er klart vanligst i barskogsområdene på Østlandet og i Trøndelag. Den er noe mer sjelden langs kysten i Sør-Norge og i Nord-Norge. Arten er også vanlig i Sverige, Finland og Danmark, men er ikke kjent fra Island.`,
    similarSpecies: `Fingerbeger kan forveksles med kystrødbeger Cladonia polydactyla.`,
  },
  {
    id: "303",
    name: "Heirødbeger",
    latinName: "Cladonia diversa",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "",
    description: `Heirødbeger danner slanke podetier med smale begre, og har som regel barkkledde gryn og små skjell. Den vokser særlig i kystområder, men er fortsatt noe dårlig forstått og forveksles ofte med andre begerlaver, særlig grynrødbeger.`,
    characteristics: `Podetiene er relativt slanke, opp til 3 cm høye, med smale begre. Av og til dannes nye begre fra kanten av det gamle. Fargen på podetiene er overveiende gulgrønn, eller gønnaktig til gråhvit, ofte med okergule flekker ved basis. Overflaten av podetiene har som regel små barkkledde skjell eller gryn. Heirødbeger mangler soredier, men den har som regel flekkvis barkløs overflate på utvokste eksemplarer. Basalskjellene er vedvarende, små og uanselige.`,
    habitatAndPrevalence: `Heirødbeger er utbredt i kystområder fra Østfold til Lofoten, mer sjelden i innlandet. Arten er også kjent fra sørlige og sørvestlige deler av Sverige og Finland og fra Danmark. Den er også påvist på Island og Færøyene.`,
    similarSpecies: `Heirødbeger kan forveksles med andre arter i rødbeger-gruppen, særlig grynrødbeger Cladonia coccifera og pulverrødbeger C. pleurota.`,
  },
  {
    id: "304",
    name: "Kystrødtopp",
    latinName: "Cladonia floerkeana",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Kystrødtopp er en vakker begerlav med stavforma til svakt forgreina podetier og røde fruktlegemer i klynger. Den vokser på berg og blokker eller på død ved i heier og åpen skog, mest langs kysten.`,
    characteristics: `Podetiene er oftest stavforma og ugreina med butte ender eller svakt forgreina i toppen, opp til 3 cm høye. Fargen er overveiende gråhvit til grågrønn, mer sjelden gråbrun. Overflata av podetiene har ruglete og ujevn bark som løser seg opp i barkkledde gryn og delvis går over til skjell nær basis. Grove soredier kan også forekomme. Basalskjellene er vedvarende og ganske små med innskjæringer. Avvikende former kan være rikt greina i toppen.`,
    habitatAndPrevalence: `Kystrødtopp er utbredt i kyst- og fjordstrøk fra Østfold til Finnmark. Den er forholdsvis sjelden i innlandet. Arten er også påvist på Svalbard. Den er ellers vanlig i Danmark, søndre deler av Sverige og i sørvestre Finland, men er sjelden nordover. Kystrødtopp finnes også på Færøyene og Island.`,
    similarSpecies: `Kystrødtopp kan forveksles med gaffelrødtopp Cladonia alpina og melrødtopp Cladonia macilenta.`,
  },
  {
    id: "305",
    name: "Dvergrødtopp",
    latinName: "Cladonia incrassata",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "CR",
    description: `Dvergrødtopp er en bitteliten rødfruktet begerlav med sorediøse basalskjell og korte sorediøse podetier. Det er en sjelden art som hovedsakelig vokser på humusrik jord og torv, og den er kun kjent fra den sørøstligste delen av landet.`,
    characteristics: `Podetiene er små og uanselige, sylindriske til klubbeformede. De er oftest ugreina, opp til 7 mm høye. Overflata på podetiene er ujevnt barkkledd, vortete eller småskjellet, og flekkvis med soredier. Fargen er overveiende grågul med okergule flekker ved basis. Basalskjellene er vedvarende og små, opp til 3 mm lange. De er sorediøse på kanten og på undersiden. Dvergrødtopp kan danne en mer eller mindre sammenhengende masse av brungrønne soredier og barkkledde gryn uten podetier.`,
    habitatAndPrevalence: `Dvergrødtopp er en svært sjelden, sørlig art som bare er kjent fra Akershus og fra Hvaler i Østfold. Den er ellers kjent fra Danmark, Sør-Sverige og lengst sør i Finland.`,
    similarSpecies: `Det er ingen åpenbare forvekslingsarter, men dårlig utvikla eksemplarer av kystrødtopp Cladonia floerkeana kan være en mulighet.`,
  },
  {
    id: "306",
    name: "Melrødtopp",
    latinName: "Cladonia macilenta",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Melrødtopp kan kjennes på stavforma, ugreina eller svakt greina finsorediøse, grå til grågrønne podetier med butte ender. Den vokser på død ved og humsrik jord i det meste av landet.`,
    characteristics: `Podetiene er stavformet og ugreina eller svært sparsomt greina nær spissen. De kan bli opp til 3, sjelden 4 cm høye og har normalt butte spisser, men kan i sjeldne tilfeller være sylformet tilspisset. Fargen på podetiene er overveiende lyst grå til grågrønt, sjelden gulgrønt. Overflaten av podetiene er normalt dekket av relativt fine soredier, men kan være barkkledd nær basis. Avvikende former kan ha barkkledde gryn og/eller skjell, særlig mot basis. Basalskjellene er vedvarende, små, ca 1 mm lange, og kan være med eller uten soredier.`,
    habitatAndPrevalence: `Melrødtopp er utbredt i hele landet. Kjemotype 1 er vanligst i kyststrøk, mens kjemotype 2 finnes i alle deler av landet. Arten er vanlig også i Sverige, Finland og Danmark. Kjemotype 1 har en markert suboseanisk utbredelse mens kjemotype 2 er vidt utbredt. Melrødtopp forekommer sjelden også på Island.`,
    similarSpecies: `Melrødtopp kan forveksles med kystrødtopp Cladonia floerkeana og gaffelrødtopp Cladonia alpina.`,
  },
  {
    id: "307",
    name: "Pulverrødbeger",
    latinName: "Cladonia pleurota",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Pulverrødbeger har oftest regelmessige begre som danner soredier både på utsiden og inni begrene. Det er en vanlig art i hele landet, både på humusrik jord og på død ved.`,
    characteristics: `Podetiene er opp til 3 cm høye, med regelmessige og ofte jevnt avsmalnende begre. Begrene er forholdsvis breie, normalt til 7 mm, sjelden opp til 15 mm breie. Fargen er overveiende gulgrønn til grågrønn. Overflaten av podetiene er dekket av grove til ganske fine soredier i øvre del og innvendig i begrene. Nedre del av podetiene er som regel barkkledd. Eldre og rikt fertile eksemplarer kan ha få eller ingen soredier. Basalskjellene er vedvarende, runde til avlange, ca 2 mm lange. De har ofte okergule flekker ved basis.`,
    habitatAndPrevalence: `Pulverrødbeger er utbredt og vanlig i hele landet. Den er også påvist på Svalbard og Bjørnøya. Arten er ellers utbredt i Sverige, Finland og Danmark. Den forekommer sjelden på Island og Færøyene.`,
    similarSpecies: `Arten kan forveksles med grynrødbeger Cladonia coccifera, begerfausklav Cladonia deformis, heirødbeger Cladonia diversa og bleikbeger Cladonia carneola.`,
  },
  {
    id: "308",
    name: "Kystrødbeger",
    latinName: "Cladonia polydactyla",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Kystrødbeger er en ganske slank, rødfruktet begerlav med soredier og uregelmessige begre som danner utvekster langs kantene. Den vokser skyggefullt, helst på død ved, i kystnære skoger.`,
    characteristics: `Podetiene er slanke og ugreina eller rikt greina i øvre del. De er normalt opp til 3 cm, sjelden 5 cm høye, med uregelmessige begre av varierende bredde. Fargen er overveiende grågrønn til gråhvit. Overflata av podetiene er dekket av relativt grove soredier, men er ofte noe barkkledd og småskjellet mot basis. Basalskjellene er som regel vedvarende, rikt innskåret, ca 1 mm, og ofte med okergule flekker.`,
    habitatAndPrevalence: `Kystrødbeger er utbredt langs kysten i et bredt belte fra Østfold til Nordland. Den er sjelden i innlandet. Arten forekommer også i søndre deler av Sverige, i sørvestre Finland, i Danmark og på Færøyene. Kystrødbeger har et typisk suboseanisk utbredelsesmønster i Norden.`,
    similarSpecies: `Kystrødbeger kan forveksles med melrødbeger Cladonia umbricola.`,
  },
  {
    id: "309",
    name: "Skjellrødbeger",
    latinName: "Cladonia straminea",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Skjellrødbeger har som regel nokså smale begre og nedoverretta skjell. Eroderte podetier har ofte karakteristiske svarte flekker. Den er ganske vanlig på blokker og berg med tynt humusdekke i store deler av landet.`,
    characteristics: `Podetiene er forholdsvis slanke, opp til 3 cm høye, og har ganske smale begre. Typisk er at podetiene som regel har regelmessige og noe nedoverretta skjell. Fargen er grønnaktig eller gulgrønn til gråhvit. Avbarkete, eroderte partier av podetiene har en markert gråbrun til svart farge, både inni og utenpå begrene og på deler av stilken. Basalskjellene er vedvarende og uanselige. De er opp til 4 mm lange.`,
    habitatAndPrevalence: `Hovedrasen av skjellrødbeger er utbredt i hele landet, men er forholdsvis sjelden lengst sør. Den andre kjemiske rasen, var. reagens, er bare påvist i Trøndelag og søndre deler av Nordland samt fra Jämtland på svensk side. Ellers i Norden er hovedrasen av skjellrødbeger nokså vidt utbredt i Sverige og Finland, men med nordlig tendens. Den er også kjent fra Færøyene.`,
    similarSpecies: `Skjellrødbeger kan forveksles med grynrødbeger Cladonia coccifera og blomsterlav Cladonia bellidiflora.`,
  },
  {
    id: "310",
    name: "Fausklav",
    latinName: "Cladonia sulphurina",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Fausklav er en gulgrønn begerlav med slanke podetier som har karakteristiske sprekker og hull. Begrene er ofte uregelmessige og den vokser på død ved og humusrik jord i hele landet.`,
    characteristics: `Podetiene er slanke og langstrakte, opp til 8 cm høye, og har som regel smale uregelmesige begre. Stilken har ofte langsgående sprekker og hull inn til innersylinderen. Begrene har også ofte hull og blir gjerne deformert og kan forgreine seg fra kanten. Overflata av podetiene er finsorediøs i øvre del. Nær basis har podetiene bark, og ofte også utstående skjell. Fargen er som regel bleikgul til grågul, ofte med okergule flekker nederst. Basalskjellene er vedvarende og ganske store, opp til 8 mm lange.`,
    habitatAndPrevalence: `Fausklav er utbredt og vanlig i hele landet, men avtar i frekvens langs kysten og lengst sør. Den er også kjent fra Svalbard. Arten er vanlig i Sverige, Finland og Danmark, men avtar i sør. Den er sjelden på Island.`,
    similarSpecies: `Fausklav kan forveksles med begerfausklav Cladonia deformis.`,
  },
  {
    id: "311",
    name: "Melrødbeger",
    latinName: "Cladonia umbricola",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Rødbegergruppen",
    },
    riskLevel: "LC",
    description: `Melrødbeger er en finsorediøs rødfruktet begerlav med smale begre og kraftig blåhvit UV-reaksjon. Det er en kystart som er vanligst på død ved i fuktige granskoger i Midt-Norge. Den er svært lik kystrødbeger og skilles enklest fra den på UV-reaksjonen.`,
    characteristics: `Podetiene er opp til 3 cm høye, vanligvis finsorediøse, med smale begre i toppen. Begrene kan danne korte utvekster fra kantene. Fargen er overveiende lyst grågrønn til gråhvit. Avvikende former kan ha brede, uregelmessige begre og utvikle grovere soredier og skjell mot basis. Basalskjellene er vedvarende, med dype innskjæringer, og er delvis noe sorediøs på undersiden. Ofte dannes et okergult pigment på basalskjellene.`,
    habitatAndPrevalence: `Melrødbeger er utbredt langs kysten fra Hordaland til Træna i Nordland. Den er forholdsvis sjelden på Vestlandet og er relativt vanlig bare i Trøndelag. Arten er ikke kjent fra de andre nordiske landene.`,
    similarSpecies: `Melrødbeger kan forveksles med kystrødbeger Cladonia polydactyla.`,
  },
  {
    id: "312",
    name: "Morknelav",
    latinName: "Cladonia bacilliformis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Bleikbegergruppen",
    },
    riskLevel: "LC",
    description: `Morknelav er en forholdsvis liten begerlav. Vanligvis er podetiene ugreina, korte, stav- eller sylforma og fargen er gulgrønn. Den vokser på død ved av bartrær og er mest vanlig i kontinentale skoger. Arten har en noe østlig utbredelse.`,
    characteristics: `Podetiene er sylformet, tilspisset eller butte og ugreinet eller svært sparsomt greinet. De er ofte breiest ovenfor midten og blir opp til 2 cm høye. På velutviklet materiale kan smale begre forekomme, men det er ikke vanlig. Fargen er overveiende gulgrønn, men skyggeformer er oftest mer grågrønne. Overflaten på podetiene er sorediøs helt ned til basis. Basalskjellene er uanselige og sorediøse og er som oftest vedvarende.`,
    habitatAndPrevalence: `Morknelav er en østlig art. Den er utbredt i innlandet østafjells, fra Aust-Agder og Telemark nordover til Finnmark. Arten er sjelden i Trøndelag og er ikke funnet i fjellet på Sør- og Vestlandet. Morknelav er også utbredt i Sverige og Finland, men mangler lengst sør. Den er ikke kjent fra Danmark og Island.`,
    similarSpecies: `Morknelav kan forveksles med blåfotlav Cladonia cyanipes og sylforma arter i brunbegergruppen, f.eks. stubbesyl Cladonia coniocraea.`,
  },
  {
    id: "313",
    name: "Stubbelav",
    latinName: "Cladonia botrytes",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Bleikbegergruppen",
    },
    riskLevel: "LC",
    description: `Stubbelav er en liten og karakteristisk begerlav med bleikt kjøttfarga fruktlegemer i grupper. Det er en barskogsart med svakt østlig utbredelse. Den vokser på død ved, fortrinnsvis av bartrær, ofte på snittflaten av stubber.`,
    characteristics: `Podetiene er opp til 3 cm høye, ugreina eller sparsomt greina i toppen, opp til 3 cm høye. Fargen er gulgrønn til gråhvit. Overflaten av podetiene har en noe småruglete bark i øvre del. I nedre del mot basis utvikles det av og til tydelige gryn og små skjell. Basalskjellene er små og uanselige, som regel vedvarende.`,
    habitatAndPrevalence: `Stubbelav er vanlig på Østlandet og vokser mer spredt i midtre og indre deler av Trøndelag og nordover til Finnmark. Den er sjelden eller mangler på Sør- og Vestlandet. Arten er også påvist i Sverige, Finland og Danmark, men er forholdsvis sjelden lengst sør.`,
    similarSpecies: `Stubbelav har ingen åpenbare forvekslingsarter.`,
  },
  {
    id: "314",
    name: "Bleikbeger",
    latinName: "Cladonia carneola",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Bleikbegergruppen",
    },
    riskLevel: "LC",
    description: `Bleikbeger er en ganske lett kjennelig begerlav. Den har bleike, finsorediøse begre og som regel nokså mørke stiftforma pyknidier. Arten har ofte hvitaktige eroderte flekker og danner bleikt kjøttfarga fruktlegemer. Bleikbeger er utbredt i hele landet, men er vanligst i barskogsområder.`,
    characteristics: `Podetiene er opp til 5 cm høye, med relativt breie begre som kan danne nye begre fra kanten av det gamle. Fargen er overveiende bleikgrønn til gulhvit. Overflata av podetiene er finsorediøs, men etter hvert kan sorediene forsvinne flekkvis og danner hvite, nesten gjennomskinnelige felt. Sjelden forekommer små skjell nær basis av podetiene. Basalskjellene kan være vedvarende, men forsvinner ofte tidlig.`,
    habitatAndPrevalence: `Bleikbeger er utbredt i hele landet, men er vanligst i fjellnære områder og i nord- og mellomboreale skogsområder på Østlandet og i Trøndelag. Den er forholdsvis sjelden på Sør- og Vestlandet. Arten er også kjent fra Svalbard. Bleikbeger er også utbredt i Danmark, Finland og Sverige, men er generelt sjelden i sør. Den opptrer også sjelden på Island.`,
    similarSpecies: `Bleikbeger kan forveksles med pulverrødbeger Cladonia pleurota og noen arter i brunbeger-gruppen Cladonia chlorophaea s.lat.`,
  },
  {
    id: "315",
    name: "Blåfotlav",
    latinName: "Cladonia cyanipes",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Bleikbegergruppen",
    },
    riskLevel: "LC",
    description: `Blåfotlav er en sylforma eller svakt greina, slank begerlav med finsorediøs overflate. Den har overveiende gulgrønn til bleikgrønn farge, men har ofte et svakt blåaktig basisparti. Arten vokser på berg og blokker eller på død ved, og utbredelsen er noe østlig.`,
    characteristics: `Podetiene er sylforma og tilspissa, noe buktende, ugreina eller svakt til middels greina i øvre del. De er normalt fra 4 til 8 cm, men kan bli opp til 10 cm høye og kan en sjelden gang danne smale, tannete begre. Fargen er overveiende bleikgul til gulgrønn, eller svakt blågrønn. Hendøende partier nær basis får ofte (men ikke alltid) en bleik blåaktig farge. Overflata av podetiene er dekket av fine soredier som lett eroderer til nakne, gråhvite partier. Eldre eksemplarer kan ha utstående skjell ved basis. Basalskjellene er uanselige og forsvinner forholdsvis tidlig.`,
    habitatAndPrevalence: `Blåfotlav er utbredt i det meste av landet, men er vanligst i fjellet og i mellom- og nordboreale skogstrakter på Østlandet og indre deler av Trøndelag til Finnmark. Den er sjelden eller mangler helt på Sør- og Vestlandet. Arten er også kjent fra Svalbard. Blåfotlav er også utbredt i Sverige og Finland, men er sjelden lengst sør og mangler i Danmark. Den er også påvist på Island.`,
    similarSpecies: `Blåfotlav kan forveksles med morknelav Cladonia bacilliformis.`,
  },
  {
    id: "316",
    name: "Bleiksyl",
    latinName: "Cladonia norvegica",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Bleikbegergruppen",
    },
    riskLevel: "LC",
    description: `Bleiksyl kan kjennes på sine ugreina podetier og bleikt kjøttfarga fruktlegemer. Den opptrer av og til med rødflekka basalskjell i sør. Arten er utbredt hovedsakelig på død ved i barskog på Østlandet og i Trøndelag og er ellers nokså sjelden.`,
    characteristics: `Podetiene er spinkle og som regel ugreina, opp til 3 cm lange. De er langt tilspissa og ofte bøyde i spissene. Overflata av podetiene er finsorediøs med unntak av helt nederst hvor det er noe bark. Fargen er overveiende grønn til grågrønn, ofte med lyse, nesten gjennomskinnelige soner der hvor sorediene er erodert bort. Basalskjellene er små og uanselige, med relativt dype innskjæringer, ofte forsvinnende blant moser på velutviklet materiale. På Østlandet opptrer en form med røde flekker på basalskjellene som trolig er forårsaket av beiting fra midd.`,
    habitatAndPrevalence: `Bleiksyl er utbredt hovedsakelig på Østlandet og i Trøndelag og Nordland nord til Rana. Den er sjelden på Sør- og Vestlandet. Arten er mest vanlig i fuktig granskog i Midt-Norge og på Østlandet. Bleiksyl er også kjent fra midtre deler av Sverige og fra Finland, men forekommer ikke lengst nord.`,
    similarSpecies: `Bleiksyl kan forveksles med stubbesyl Cladonia coniocraea og melrødtopp Cladonia macilenta, særlig var. bacillaris.`,
  },
  {
    id: "317",
    name: "Spisslav",
    latinName: "Cladonia acuminata",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "LC",
    description: `Spisslav har som regel sylforma til svakt greina podetier med lengdestriper, små skjell og gryn. Den er sjelden fertil og er en kalkkrevende art med spredt utbredelse i det meste av landet.`,
    characteristics: `Podetiene er sylforma, ugreina eller svakt forgreina i toppen, og blir fra 2 til 5 cm høye. De har som regel tydelige langsgående furer. Podetiene har ofte utstående skjell nær basis og små gryn i øvre del. Fargen er overveiende grågrønn til gråhvit. Basalskjellene er ofte dårlig utvikla og forsvinner som regel på eldre eksemplarer.`,
    habitatAndPrevalence: `Spisslav er utbredt i store deler av Norge fra Østfold og Aust-Agder til Finnmark, inklusive fjellet, men den er sjelden eller mangler i kystområdene i sør og vest. Arten er også utbredt i Sverige og Finland, men mangler i Danmark og lengst sør i Sverige. Spisslav er også påvist på Island.`,
    similarSpecies: `Spisslav kan forveksles med småtrevlelav Cladonia cariosa og skjelltrevlelav Cladonia decorticata.`,
  },
  {
    id: "318",
    name: "Småtrevlelav",
    latinName: "Cladonia cariosa",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "LC",
    description: `Småtrevlelav har rikt fertile, stripete podetier med noe greina topp og små brune, nesten kuleforma fruktlegemer. Den vokser på kalkrikt substrat på åpne berg og i kalkfuruskog.`,
    characteristics: `Podetiene er slanke, med tydelig hovedstamme som forgreiner seg i øvre del. De har markerte langsgående furer og sprekker eller perforeringer inn til hulrommet. Podetiene er fra 1 til 3 cm, sjelden opp til 5 cm høye. Fargen er overveiende gråhvit til grågrønn, av og til noe blågrå eller brunaktig. Overflata av podetiene er glatt til areolert, som regel lett pruinøs. Basalskjellene er vedvarende og kan danne sterile puteaktige strukturer uten podetier.`,
    habitatAndPrevalence: `Småtrevlelav er utbredt i store deler av landet fra Agder til Finnmark, men opptrer generelt ganske spredt i kalktrakter. Den er sjelden eller mangler på indre Østlandet, lengst sør i landet og på Vestlandet. Arten er også kjent fra Svalbard. Småtrevlelav er også utbredt i Danmark, Finland og Sverige samt på Island.`,
    similarSpecies: `Småtrevlelav kan forveksles med spisslav Cladonia acuminata og kalkpolster Cladonia symphycarpa.`,
  },
  {
    id: "319",
    name: "Skjelltrevlelav",
    latinName: "Cladonia decorticata",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "LC",
    description: `Skjelltrevlelav er en sjelden art med løstsittende skjell på podetiene. Den forveksles lett med spisslav og skilles enklest fra denne på kjemien. Skjelltrevlelav fluorescerer under UV-lys og har ingen reaksjon med K. Den vokser ofte i tørkeutsatte beitemarker, gjerne på kalkrik grunn.`,
    characteristics: `Podetiene er ugreina eller sparsomt greina helt øverst, uten begre, og kan bli opp til 4 cm høye. Overflata av podetiene er ruglete og brytes ofte opp i gryn eller utstående til nedoverretta skjell. Fargen er overveiende gråhvit til grågrønn. Basalskjellene er små og uanselige og forsvinner på utvokst materiale.`,
    habitatAndPrevalence: `Skjelltrevlelav er en sjelden art i Norge og finnes spredt i indre og høyereliggende strøk fra Aust-Agder til Troms. Den er utbredt, men forholdsvis sjelden også i Sverige og Finland.`,
    similarSpecies: `Skjelltrevlelav kan forveksles med spisslav Cladonia acuminata, trevlelav Cladonia macrophylla og piggbeger Cladonia ramulosa.`,
  },
  {
    id: "320",
    name: "Trevlelav",
    latinName: "Cladonia macrophylla",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "LC",
    description: `Trevlelav er en karakteristisk begerlav. Den danner ugreina til svakt greina podetier med langsgående striper og tiltrykte skjell. Fargen er overveiende grågrønn til blågrå. Basalskjellene er påfallende store med få innskjæringer. Arten er vanlig i store deler av landet.`,
    characteristics: `Podetiene hos trevlelav er ugreina eller svakt greina i toppen. De er butte og danner ikke beger og kan bli opp til 6 cm høye. Fargen er overveiende grågrønn eller gråblå til gråhvit. Overflata av podetiene har langsgående striper og tiltrykte, skjoldforma skjell. Basalskjellene er som regel ganske store og vedvarende. De er avlange til avrunda med grunne innskjæringer og kan bli opp til 10 mm lange. Nedre del av podetiene og undersiden av basalskjellene kan av og til ha et gulaktig pigment.`,
    habitatAndPrevalence: `Trevlelav er utbredt i hele landet, men den er vanligst i fjellet i Sør-Norge og fra Trøndelag og nordover. Arten er også ganske vanlig på Svalbard. Trevlelav er også vidt utbredt i Finland og Sverige, men sjelden lengst i sør.`,
    similarSpecies: `Trevlelav kan forveksles med skjelltrevlelav Cladonia decorticata.`,
  },
  {
    id: "321",
    name: "Furuskjell",
    latinName: "Cladonia parasitica",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "NT",
    description: `Furuskjell er en liten, men karakteristisk begerlav som kan kjennes på sine koralloide basalskjell med pyknidier. Den opptrer av og til med små podetier som alltid har fruktlegemer. Furuskjell vokser på død ved av furu og eik i eldre skog.`,
    characteristics: `Basalskjellene er vedvarende og som regel dominerende. De er oppstigende, koralloide og svært skjøre, og blir ca 2 mm lange og 1 mm breie. Fargen er overveiende gråaktig, eller grågrønn til brunaktig. Furuskjell kan danne en sammenhengende matte av basalskjell som i velutviklet stand kan dekke flere desimeter. Podetier er sjeldne. De kan bli opp til 10 mm høye og er som regel ugreina, men kan av og til være sparsomt greina i spissene. Overflata av podetiene har lengdestriper og danner barkkledde gryn eller grove soredier og små skjell.`,
    habitatAndPrevalence: `Furuskjell er utbredt i barskogsområder på Østlandet. Arten opptrer mer sjelden i Trøndelag og enkelte steder i indre deler av Nord-Norge som Saltdalen, Dividalen og Pasvik. Den er sjelden eller mangler på Sør- og Vestlandet og langs kysten videre nordover. Furuskjell har en østlig, kontinental tendens i sin utbredelse. Den er også kjent fra Sverige, Finland og Danmark, men er sjelden lengst i sør.`,
    similarSpecies: `Furuskjell har ingen åpenbare forvekslingsarter.`,
  },
  {
    id: "322",
    name: "Polsterlav",
    latinName: "Cladonia strepsilis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "LC",
    description: `Polsterlav er en putedannende begerlav som sjelden danner podetier. Den bestemmes enklest på at den gir en kraftig irrgrønn fargereaksjon med en dråpe klorin. Polsterlav er vanlig langs hele norskekysten i åpne kystheier, mer sjelden i innlandet.`,
    characteristics: `Basalskjellene er dominerende. De sitter tett sammen i konvekse puter som kan bli opp til 10 cm i diameter. Enkle basalskjell er barkkledde, avlange, svakt innskåret og oppstigende. De er ruglete og ofte noe flekkete på grunn av ujevn fordeling av alger og kan bli opp til 2 cm lange. Fargen er overveiende grågrønn til bleikt gulbrun, sjelden brunaktig.

    Podetier er forholdsvis sjeldne. De er korte og uregelmessige med sprekker og skjell, uten egentlige begre, og kan bli opp til 2 cm høye. Overflata på podetiene er barkkledd og ruglete. Fargen er omtrent som fargen på basalskjellene, men ofte noe mørkere.`,
    habitatAndPrevalence: `Polsterlav er utbredt i et bredt belte langs kysten fra Østfold til Finnmark. Den er sjelden i fjellområder lenger inn i landet. Arten er også utbredt i sørlige deler av Sverige og Finland, samt i Danmark. Den opptrer også i oseanisk påvirkete fjell i midtre deler av Sverige. Polsterlav er sjelden på Island og Færøyene.`,
    similarSpecies: `Polsterlav kan forveksles med andre putedannende begerlaver.`,
  },
  {
    id: "323",
    name: "Kalkpolster",
    latinName: "Cladonia symphycarpa",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Trevlelavgruppen",
    },
    riskLevel: "LC",
    description: `Kalkpolster er en putedannende begerlav som sjelden danner podetier. Basalskjellene er ofte delvis oppstigende, grågrønne til blågrønne. Den er kalkkrevende og er utbredt i kalkdistrikter i store deler av landet.`,
    characteristics: `Basalskjellene er dominerende og vedvarende. De er flate til oppstigende og tilbakebøyd og kan danne store kolonier i løse puter. Enkeltskjellene kan bli opp til 2 cm lange og 1 cm breie. Fargen er overveiende grågrønn med noe blågrønn tone og brunaktige kanter. Undersiden av basalskjellene er hvit. Podetier er sjeldne, stavforma og ugreina eller uregelmessige, opp til 2 cm høye. Overflata av podetiene er barkkledd og glatt, men har langsgående sprekker og kan ha et tynt rimaktig belegg.`,
    habitatAndPrevalence: `Kalkpolster er utbredt i store deler av landet, men mangler eller er sjelden på Sør- og Vestlandet samt i indre Hedmark. Arten er også påvist på Svalbard. Den vokser også i kalkområder i Finland, Sverige og Danmark, men er sjelden lengst sør og rundt Bottenviken. Kalkpolster er også kjent fra Island og Færøyene.`,
    similarSpecies: `Kalkpolster kan forveksles med småtrevlelav Cladonia cariosa.`,
  },
  {
    id: "324",
    name: "Meltraktlav",
    latinName: "Cladonia cenotea",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Traktlavgruppen",
    },
    riskLevel: "LC",
    description: `Meltraktlav har smale, åpne, traktforma begre som danner nye begre fra kanten av det gamle i flere etasjer. Overflata er dekket av fine soredier. Arten vokser oftest på død ved og humusrik jord og torv i barskogslandskapet og er vanlig.`,
    characteristics: `Meltraktlav har ugrenia eller sparsomt greina podetier. De har smale uregelmessige, traktforma og vidåpne begre. Begrene har innbøyd kant og utvekster fra kantene og danner ofte nye begre i flere etasjer fra kantene av det gamle. Podetiene kan bli opp til 6 cm høye. Fargen er overveiende gråhvit eller gråbrun til lysebrun, men skyggeformer kan være lysegrønn. Overflata av podetiene er finsorediøs over det hele, men danner ofte utstående skjell og bark nær basis. Basalskjellene er vedvarende, men kan forsvinne helt på eldre eksemplarer som vokser sammen med moser.`,
    habitatAndPrevalence: `Meltraktlav er utbredt i hele landet, men den er forholdsvis sjelden på Sør- og Vestlandet. Arten er vanligst i barskogslandskapet på Østlandet og i Trøndelag. Den er også kjent fra Svalbard. Meltraktlav forekommer også i Sverige, Finland og Danmark, men er vanligst i midtre og nordlige områder.`,
    similarSpecies: `Meltraktlav har ingen åpenbare forvekslingsarter.`,
  },
  {
    id: "325",
    name: "Traktlav",
    latinName: "Cladonia crispata",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Traktlavgruppen",
    },
    riskLevel: "LC",
    description: `Traktlav har brunaktige podetier som danner vidåpne, tannete begre. Fra begerkanten dannes nye begre i flere etasjer. Podetiene har glatt bark og danner aldri soredier. Arten er vanlig på næringsfattig mark og på død ved, mest i lysåpne habitat.`,
    characteristics: `Podetiene er uregelmessig forgreina med vidåpne, tannete begre. Fra begerkanten dannes nye begre i flere etasjer. Podetiene kan bli opp til 8 cm høye. Overflata er barkkledd og glatt, vanligvis noe flekkete og alltid uten soredier, men av og til utvikles skjell i nedre del. Fargen er overveiende brunaktig til olivengrønn i varierende nyanser, som regel mørkest nær spissene. Skyggeformer er gjerne bleikt grågrønne til gråbrune. Basalskjellene er ganske små og uanselige og fint innskåret. De er forsvinnende eller vedvarende.`,
    habitatAndPrevalence: `Traktlav er utbredt i hele landet, men er noe mer sjelden nær kysten. Den er også kjent fra Svalbard og Jan Mayen. Traktlav er vanlig i Sverige, Finland og Danmark og den er også påvist på Island og Færøyene.`,
    similarSpecies: `Typisk utviklet traktlav har ingen åpenbare forvekslingsarter.`,
  },
  {
    id: "326",
    name: "Narreskjell",
    latinName: "Cladonia turgida",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Traktlavgruppen",
    },
    riskLevel: "LC",
    description: `Narreskjell kan kjennes på kombinasjonen av store, uregelmessige basalskjell og oppsvulma podetier med sprekker og perforeringer. Den vokser ofte lysåpent på rike berg i kalkskog og i kulturlandskap. Arten er utbredt i store deler av landet, men er vanligst på Østlandet.`,
    characteristics: `Podetiene hos narreskjell er oftest ganske uregelmessige, sparsomt forgreina, oppblåste og tannete, med perforeringer og langsgående sprekker. De har åpne grenvinkler og kan bli opp til 10 cm høye. Overflata av podetiene er barkkledd, glatt, uten skjell, gryn og soredier. Fargen er overveiende grågrønn til grønn, ofte med brunaktig tone i greinspissene. Basalskjellene er store og som regel vedvarende og kan bli opp til 3 cm lange. De er uregelmessige med forgreininger og innrulla kant, ofte oppstigende og noe tilbakebøyd. Fargen er grågrønn til brunaktig grønn, sjelden blågrønn og undersiden er kritthvit. Basispartiet er ikke svertet.`,
    habitatAndPrevalence: `Narreskjell er utbredt i hele landet, men den er vanligst på Østlandet og i lavlandet i Trøndelag. Den har avtagende frekvens nordover og er forholdsvis sjelden i indre Hedmark og på Sør- og Vestlandet. Arten er også påvist på Svalbard. Narreskjell er utbredt i Sverige og Finland samt på Island, men den mangler i Danmark.`,
    similarSpecies: `Narreskjell har ingen åpenbare forvekslingsarter.`,
  },
  {
    id: "327",
    name: "Lys reinlav",
    latinName: "Cladonia arbuscula",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Lys reinlav danner gulhvite podetier med rik forgreining og ensidig bøyde greinspisser. Den er et vanlig innslag i lavfuruskog i innlandet og heiområder både langs kysten og i fjellet. Arten vokser også på fattige myrer og på berg og i blokkmark. Lys reinlav er ofte vanskelig å skille fra fjellreinlav.`,
    characteristics: `Podetiene er ganske kraftige, rikt forgreina med overveiende firedelt og tredelt forgreining, med ensidig bøyde greinspisser. Mer sjelden opptrer også gaffelgreina podetier. Podetiene kan bli opp til 12 cm høye. Overflata av podetiene er filtaktig, uten bark og skjell. Fargen er overveiende grågul til gulhvit, ofte med grønnaktige flekker på grunn av ujevn fordeling av algene i margsjiktet. Greinspissene er brunaktig. Basalskjell mangler.`,
    habitatAndPrevalence: `Lys reinlav er utbredt og vanlig i hele landet, men noe mindre frekvent i ytre kyststrøk. Den er sjelden på Svalbard. Arten er vidt utbredt i Sverige, Finland og Danmark og er også kjent fra Island og Færøyene.`,
    similarSpecies: `Lys reinlav kan forveksles med fjellreinlav Cladonia mitis.`,
  },
  {
    id: "328",
    name: "Gaffelreinlav",
    latinName: "Cladonia ciliata",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Gaffelreinlav er en spinkel, slank reinlavart med overveiende to- til tredelt forgreining og gulgrønn eller sjelden grågrønn farge med brunlig innslag. Den opptrer i et belte langs kysten fra Østfold til Lofoten og er et fast innslag i kystheilandskapet.`,
    characteristics: `Podetiene hos gaffelreinlav er slanke, med hovedsakelig todelt og tredelt forgreining. De kan bli opp til 10 cm høye. Overflata av podetiene er filtaktig, uten bark, skjell og soredier, men som regel noe grønnflekkete pga. ujevn fordeling av algene i margsjiktet. Fargen er overveiende gulgrønn til grågrønn med noe brunaktig eller blågrønt innslag. Basalskjell mangler.`,
    habitatAndPrevalence: `Gaffelreinlav er utbredt i kystområder fra Østfold til nordlige deler av Nordland. Arten finnes også i sørlige deler av Sverige og Finland og er ellers kjent fra Danmark, Island og Færøyene.`,
    similarSpecies: `Gaffelreinlav kan forveksles med grå reinlav Cladonia rangiferina og fjellreinlav Cladonia mitis.`,
  },
  {
    id: "329",
    name: "Fjellreinlav",
    latinName: "Cladonia mitis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Fjellreinlav er en lys gulhvit reinlavart med relativt slanke greiner, tredelt forgreining og flersidig bøyde greinspisser. Den er vanligst i indre, kontinentale strøk og i fjellet, men forekommer i hele landet. Den er ofte vanskelig å skille fra lys reinlav.`,
    characteristics: `Podetiene hos fjellreinlav er relativt slanke og rikt forgreina med overveiende tredelt forgreining. Greinspissene er stort sett opprette eller allsidig bøyde. Podetiene kan bli opp til 10 cm høye. Overflata av podetiene er filtaktig, uten bark og skjell. Fargen er overveiende gulhvit til grågul med grønnaktige flekker som skyldes ujevn fordeling av algene. Basalskjell mangler.`,
    habitatAndPrevalence: `Fjellreinlav er utbredt i hele landet, men den er vanligst i indre strøk og i fjellet. Den er også kjent fra Svalbard, Bjørnøya og Jan Mayen. Arten er også utbredt i Sverige, Finland og Danmark. Den er ellers påvist på Færøyene og er vanlig på Island.`,
    similarSpecies: `Fjellreinlav kan forveksles både med lys reinlav Cladonia arbuscula og gaffelreinlav Cladonia ciliata.`,
  },
  {
    id: "330",
    name: "Kystreinlav",
    latinName: "Cladonia portentosa",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Kystreinlav er en ganske tettgreina grågrønn til grågul reinlavart med mer eller mindre avrunda topper. Den vokser i løse tuer og er et vanlig innslag i kystheier, åpne, blokkrike skoger og ombrotrofe myrer i kyststrøk.`,
    characteristics: `Podetiene er rikt forgreina med varierende forgreining inklusive både tre- og firedelt forgreining eller gaffelgreining. Toppene er mer eller mindre avrunda med opprette eller allsidig bøyde greinspisser. Podetiene kan bli opp til 10 cm høye. Overflata av podetiene er filtaktig, uten skjell og bark. Fargen er overveiende grågrønn eller grålig, men som regel med svakt gulaktig anstrøk. Basalskjell mangler.`,
    habitatAndPrevalence: `Kystreinlav er utbredt i kyst- og fjordstrøk fra Østfold til nordre del av Nordland, Lofoten, Vesterålen og Senja. Den er sjelden lenger inn i landet. Arten er også utbredt lengst sør i Sverige og Finland samt i Danmark. Kystreinlav er sjelden på Island og Færøyene.`,
    similarSpecies: `Kystreinlav kan forveksles med kvitkrull Cladonia stellaris og fjellreinlav Cladonia mitis.`,
  },
  {
    id: "331",
    name: "Grå reinlav",
    latinName: "Cladonia rangiferina",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Grå reinlav kjennes på lysegrå podetier med rik forgreining og som regel ensidig bøyde greinspisser. Greinene og innersylinderen er bleike helt til basis til forskjell fra svartfotreinlav. Den er vanlig på berg og blokker i kystheier og på bakken i lavfuruskog.`,
    characteristics: `Podetiene hos grå reinlav er rikt forgreinet, med hovedsakelig firedelt forgreining, men også tredelt forgreining og gaffelgreining er vanlig. Som regel har podetiene tydelige hovedgreiner og ensidig bøyde greinspisser, men mer eller mindre allsidig bøyde greinspisser forekommer også. Podetiene kan bli opp til 15 cm høye. Overflata av podetiene er filtaktig, uten skjell og bark, og har ofte grønne flekker som skyldes ujevn fordeling av algene. Fargen er overveiende bleikgrå til askegrå med brune greinspisser. Hovedgreina og innersylinderen er som regel bleik helt ned til basis. Basalskjell mangler.`,
    habitatAndPrevalence: `Grå reinlav er utbredt og vanlig i hele landet. Den er også kjent fra Svalbard, Bjørnøya og Jan Mayen. Arten er også utbredt i Sverige og Finland, men opptrer noe mer spredt i Danmark. Den forekommer også på Island og Færøyene.`,
    similarSpecies: `Grå reinlav kan forveksles med svartfotreinlav Cladonia stygia og gaffelreinlav Cladonia ciliata f. ciliata.`,
  },
  {
    id: "332",
    name: "Kvitkrull",
    latinName: "Cladonia stellaris",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Kvitkrull er en lett kjennelig reinlavart med sine tettgreina, hodeforma topper og gråhvit til gulhvit farge. Den er særlig vanlig i åpne, næringsfattige, kontinentale skoger og heiområder.`,
    characteristics: `Podetiene hos kvitkrull er rikt forgreina med variabel, men overveiende firedelt forgreining. De danner tettgreina, regelmessig avrunda hoder med opprette eller allsidig bøyde greinspisser. Podetiene kan bli opp til 15 cm høye. Overflata av podetiene er filtaktig, uten bark og skjell. Fargen er overveiende gulhvit til gråhvit med små gulgrønne flekker som skyldes ujevn fordeling av alger. Basalskjell mangler hos kvitkrull.`,
    habitatAndPrevalence: `Kvitkrull er utbredt i hele landet, men den er noe mer sjelden i kystområder på Sør- og Vestlandet. Den finnes også på Svalbard. Kvitkrull er også utbredt i Sverige, Finland og Danmark, men mangler på Island.`,
    similarSpecies: `Kvitkrull kan muligens forveksles med kystreinlav Cladonia portentosa.`,
  },
  {
    id: "333",
    name: "Svartfotreinlav",
    latinName: "Cladonia stygia",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Reinlavgruppen",
    },
    riskLevel: "LC",
    description: `Svartfotreinlav kan ligne grå reinlav, men har som regel en varm, rødbrun fargetone i greinspissene og små runde, lyse areoler på mørk bunn og dyster svartgrå farge nederst. Den vokser generelt fuktig og er særlig vanlig på ombrotrofe myrer og i fuktige kystheier.`,
    characteristics: `Podetiene er som regel rikt forgreina med tydelig hovedgrein og oftest tre- til firedelt forgreining, sjelden gaffelgreining. Greinspissene kan være opprette eller ensidig til allsidig bøyd. Podetiene er vanligvis fra 5 til 10 cm, men kan bli opp til 15 cm høye. Fargen er overveiende askegrå til brunlig grå med markert rødbrun tone i greinspissene. Den rødbrune fargetonen er særlig tydelig på eksemplarer som har vokst lysåpent. Nedre del av hovedgreinene og innersylinderen er tydelig svartflekka. Overflata av podetiene er tydelig filtet og areolert i nedre halvdel av greinene som tydelig viser den svarte grunnfargen. Basalskjell mangler.`,
    habitatAndPrevalence: `Svartfotreinlav er utbredt i hele landet, men øker noe i frekvens i høyereliggende og nordlige strøk. Den er forholdsvis sjelden på Sør- og Vestlandet. Arten er kjent fra Svalbard og Bjørnøya. Den er også utbredt i Sverige, Finland og Danmark, men er sjelden lengst i sør, og finnes trolig også på Island.`,
    similarSpecies: `Svartfotreinlav kan forveksles med grå reinlav Cladonia rangiferina.`,
  },
  {
    id: "334",
    name: "Begerpigglav",
    latinName: "Cladonia amaurocraea",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Pigglavgruppen",
    },
    riskLevel: "LC",
    description: `Begerpigglav er en nokså lett kjennelig begerlav. Den skiller seg fra pigglav på slankere greiner med smale, tannete begre og mer brunfarge i greinspissene. Arten vokser i fattige skoger, lavalpin hei og blokkmark. Den er vidt utbredt i det meste av landet, men med nordlig tendens.`,
    characteristics: `Podetiene hos begerpigglav er ganske slanke og sparsomt forgreina. De kan ha smale tannete begre og blir opp til 12 cm høye. Fargen er overveiende gulgrønn til grågrønn, med brunaktig tone i greinspissene. Overflata på podetiene er glatt med grønne flekker som skyldes ujevn fordeling av algene. Basalskjell mangler.`,
    habitatAndPrevalence: `Begerpigglav er utbredt i det meste av landet, men den er nokså sjelden i lavlandet i Sør-Norge og mangler i de ytre kyststrøkene på Sør- og Vestlandet. Arten er også kjent fra Svalbard og andre arktiske øyer. Den er utbredt i Sverige og Finland og på Island, men mangler i Danmark og lengst sør i Sverige.`,
    similarSpecies: `Begerpigglav kan forveksles med slanke former av pigglav Cladonia uncialis.`,
  },
  {
    id: "335",
    name: "Pigglav",
    latinName: "Cladonia uncialis",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Pigglavgruppen",
    },
    riskLevel: "LC",
    description: `Pigglav er en svakt til middels greina, gulgrønn begerlav med hule greiner og karakteristisk brunpiggete greinspisser. Den er vidt utbredt og vanlig i det meste av landet. Pigglav vokser gjerne i regelmessige tuer, ofte i blanding med reinlavarter.`,
    characteristics: `Podetiene hos pigglav er regelmessig gaffelgreina, eller med tredelt forgreining og åpne greinvinkler. De mangler begre og skjell og blir vanligvis fra 5 til 8, sjelden opp til 10–12 cm høye. Fargen er overveiende gulgrønn med mer eller mindre brunlig tone, avhengig av voksestedet, og alltid med brune spisser. Overflata av podetiene er barkkledd og glatt med grønne flekker som skyldes ujevn fordeling av alger i margsjiktet. Basalskjell mangler hos pigglav.`,
    habitatAndPrevalence: `Hovedformen av pigglav, ssp uncialis, er vidt utbredt i Norge, men vanligst i innlandet og forholdsvis sjelden langs kysten. Underarten ssp biuncialis er mest vanlig i et bredt belte langs kysten fra Østfold til Finnmark og er sjelden eller mangler i innlandet. Hovedformen er kjent fra Svalbard, Bjørnøya og Jan Mayen og vidt utbredt også i Sverige og Finland, men relativt sjelden i Danmark. Underarten ssp. biuncialis har en sørlig utbredelse i Finland og Sverige og er vanlig i Danmark samt på Island og Færøyene.`,
    similarSpecies: `Pigglav kan forveksles med begerpigglav Cladonia amaurocraea og blåpigglav Cladonia zopfii.`,
  },
  {
    id: "336",
    name: "Blåpigglav",
    latinName: "Cladonia zopfii",
    classifictation: {
      division: "Sekksporesopper",
      class: "Kantlaver",
      order: "Kantlavordenen",
      family: "Cladoniaceae",
      genus: "Begerlavslekta",
      subgenus: "Pigglavgruppen",
    },
    riskLevel: "LC",
    description: `Blåpigglav ligner pigglav, men podetiene er ofte delvis nedliggende og har lukkede greinvinkler. Arten har også som regel en annen farge, grågrønn til svakt blågrønn. Den vokser på sanddyner og i heier og furuskog langs kysten.`,
    characteristics: `Podetiene hos blåpigglav er uregelmessig gaffelgreina, ofte nedliggende og kan bli opp til 7 cm lange. Greinvinklene er lukkede. Fargen er overveiende lyst gul til gulgrønn eller grågrønn med svakt blågrått skjær. Greinspissene er brune. Overflata av podetiene er som regel ruglete og barkkledd, uten skjell eller soredier. Basalskjellene er små og forsvinnende og er ikke observert i norsk materiale.`,
    habitatAndPrevalence: `Blåpigglav er utbredt hovedsakelig langs kysten i Sør-Norge fra Østfold til Rødøy i Nordland, men med spredte forekomster i innlandet. Den er vanligst på Vestlandet. Arten er ellers utbredt i søndre deler av Sverige inklusive Øland og Gotland samt i Danmark. Blåpigglav mangler i Finland og på Island.`,
    similarSpecies: `Blåpigglav kan forveksles med hovedformen av pigglav Cladonia uncialis.`,
  },
];
