export interface UserObservation {
  observationId: string;
  fungusId: string;
  speciesName: string;
  authorName: string;
  description: string;
  date: string;
  county:
    | "Oslo"
    | "Rogaland"
    | "Møre of Romsdal"
    | "Nordland"
    | "Viken"
    | "Innlandet"
    | "Vestfold og Telemark"
    | "Agder"
    | "Vestland"
    | "Trøndelag"
    | "Troms og Finnmark";
  coordinates: {
    lat: string;
    long: string;
  };
}

/**
 * Temporary array of user object. This will be added to a database at a later stage.
 */
export const userObservations: UserObservation[] = [
  {
    observationId: "1",
    fungusId: "1",
    speciesName: "Hasselslørsopp",
    authorName: "Jarl Sterkenburg",
    description:
      "Kom over denne Hasselslørsoppen ute på tur. Det var ganske kult å oppdage denne soppen i sitt naturlige miljø. Naturen her er virkelig fascinerende, og slike funn minner oss om den mangfoldige verdenen rundt oss.",
    date: "10.10.2023",
    county: "Trøndelag",
    coordinates: {
      lat: "63.413126",
      long: "10.305924",
    },
  },
  {
    observationId: "2",
    fungusId: "2",
    speciesName: "Gullskjellet slørsopp",
    authorName: "Magnus Syndgot",
    description:
      "Oppdagelsen av denne sjeldne Gullskjellet slørsoppen var virkelig bemerkelsesverdig. Jeg var ute i naturen en flott dag og kom over denne vakre soppen i en av de gamle skogene i bygda. Den hadde en forbløffende farge og form som fanget øyet mitt umiddelbart. Det er slike øyeblikk som dette som minner meg om den fantastiske skjønnheten i den naturlige verden rundt oss. Å utforske og oppdage slike skatter er virkelig en spesiell opplevelse.",
    date: "08.10.2023",
    county: "Viken",
    coordinates: {
      lat: "60.8629300",
      long: "8.5533700",
    },
  },
  {
    observationId: "3",
    fungusId: "1",
    speciesName: "Hasselslørsopp",
    authorName: "Emma Rønningstad",
    description:
      "I dag hadde jeg den gleden av å komme over en vakker Hasselslørsopp i nærområdet. Naturen her i nærheten av hjemmet mitt skuffer aldri, og dette funnet var intet unntak. Soppen hadde en unik utstråling, og det var en glede å studere den nøye. Det minner meg om viktigheten av å sette pris på det som omgir oss, selv de små skattene i hverdagen.",
    date: "11.10.2023",
    county: "Agder",
    coordinates: {
      lat: "58.707654",
      long: "8.127935",
    },
  },
  {
    observationId: "4",
    fungusId: "3",
    speciesName: "Frygiaslørsopp",
    authorName: "Håvar Hagelund",
    description:
      "I dag skapte naturen en spesiell overraskelse da jeg støtte på en Frygiaslørsopp i skogen. Å oppdage slike sjeldne arter er alltid spennende, og det minnet meg om skogens skjulte mangfold. Funnet ble gjort i en av de gamle skogene her, og det var som å finne en skatt. Det understreket også viktigheten av å bevare våre naturlige habitater, slik at slike skatter kan eksistere for kommende generasjoner.",
    date: "11.10.2023",
    county: "Nordland",
    coordinates: {
      lat: "67.969279",
      long: "15.115209",
    },
  },
];
