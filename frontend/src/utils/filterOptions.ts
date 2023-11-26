import {
  checkboxRiskLevelState,
  checkboxGenusState,
} from "../states/filterState";

export const filterVariants = {
  riskLevel: {
    name: "Risikonivå",
    options: ["EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "NE"],
    checkboxState: checkboxRiskLevelState,
    tooltip: "Filtrer på risikonivå",
  },
  genus: {
    name: "Slekt",
    options: [
      "Slørsopper",
      "Korallsopper",
      "Hettesopper",
      "Kartlaver",
      "Begerlavslekta",
    ],
    checkboxState: checkboxGenusState,
    tooltip: "Filtrer på slekt",
  },
};

export type FilterOptionKeys = keyof typeof filterVariants;
