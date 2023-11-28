/**
 * A dictionary containing sorting options and corresponding values for queries
 */
export const sortDictionary: {
    [key: string]: string[];
    Standard: string[];
    "Navn A-Å": string[];
    "Navn Å-A": string[];
    "Latin A-Å": string[];
    "Latin Å-A": string[];
    "Risiko Høy": string[];
    "Risiko Lav": string[];
} = {
    Standard: ["", ""],
    "Navn A-Å": ["asc", "name"],
    "Navn Å-A": ["desc", "name"],
    "Latin A-Å": ["asc", "latinName"],
    "Latin Å-A": ["desc", "latinName"],
    "Risiko Høy": ["desc", "riskLevel"],
    "Risiko Lav": ["asc", "riskLevel"],
};
