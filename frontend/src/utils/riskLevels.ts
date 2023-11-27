import ex from "/icons/risk_EX_base.png";
import ew from "/icons/risk_EW_base.png";
import cr from "/icons/risk_CR_base.png";
import en from "/icons/risk_EN_base.png";
import vu from "/icons/risk_VU_base.png";
import nt from "/icons/risk_NT_base.png";
import lc from "/icons/risk_LC_base.png";
import dd from "/icons/risk_DD_base.png";
import ne from "/icons/risk_NE_base.png";

export type RiskLevel = {
    code: string;
    fullFormNorwegian: string;
    fullFormEnglish: string;
    description: string;
    severityRanking: number;
    icon: string;
};

/**
 * Information about the different risk levels fungi species may have
 */
export const riskLevels: RiskLevel[] = [
    {
        code: "EX",
        fullFormNorwegian: "Utryddet",
        fullFormEnglish: "Extinct",
        description: "Arten har opphørt å eksistere.",
        severityRanking: 1,
        icon: ex,
    },
    {
        code: "EW",
        fullFormNorwegian: "Utryddet i vill tilstand",
        fullFormEnglish: "Extinct in the wild",
        description:
            "Brukes om arter som er antatt å være utryddet i vill tilstand, men som fortsatt overlever i fangenskap.",
        severityRanking: 2,
        icon: ew,
    },
    {
        code: "CR",
        fullFormNorwegian: "Kritisk truet",
        fullFormEnglish: "Critically Endangered",
        description:
            "Arter som er direkte truet og som har 50 % risiko for å dø ut fra 10 til 100 år fram i tid.",
        severityRanking: 3,
        icon: cr,
    },
    {
        code: "EN",
        fullFormNorwegian: "Sterkt truet",
        fullFormEnglish: "Endangered",
        description:
            "Arter som har høy risiko for å dø ut, nærmere bestemt 20 % risiko for å dø ut fra 20 til 100 år fram i tid.",
        severityRanking: 4,
        icon: en,
    },
    {
        code: "VU",
        fullFormNorwegian: "Sårbar",
        fullFormEnglish: "Vulnerable",
        description:
            "Arter som er truet og har 10 % risiko for å dø ut innen 100 år.",
        severityRanking: 5,
        icon: vu,
    },
    {
        code: "NT",
        fullFormNorwegian: "Nær truet",
        fullFormEnglish: "Near Threatened",
        description:
            "Hensynskrevende arter som ikke tilhører kategori CR, EN eller VU, men som på grunn av tilbakegang krever spesielle hensyn og tiltak. I Norge har disse artene 5 % sannsynlighet for å dø ut innen 100 år.",
        severityRanking: 6,
        icon: nt,
    },
    {
        code: "LC",
        fullFormNorwegian: "Livskraftig",
        fullFormEnglish: "Least concern",
        description: "Dette er arter som ikke er direkte truet.",
        severityRanking: 7,
        icon: lc,
    },
    {
        code: "DD",
        fullFormNorwegian: "Mangelfullt datagrunnlag",
        fullFormEnglish: "Data deficient",
        description:
            "I denne kategorien havner arter som mangler nødvendig informasjon til å vurdere trusselbildet. Som oftest er dette arter som allikevel ville havnet på rødlista, dersom kunnskapen om dem var tilstrekkelig.",
        severityRanking: 8,
        icon: dd,
    },
    {
        code: "NE",
        fullFormNorwegian: "Ikke evaluert",
        fullFormEnglish: "Not evaluated",
        description:
            "Arten har av ukjente årsaker ikke blitt evaluert/vurdert. Det kan være flere årsaker til dette, for eksempel at arten er relativt nyoppdaget og derfor mangler anerkjennelse som egen art av IUCN eller den er utdødd for så lenge siden at den ikke er interessant å kategorisere.",
        severityRanking: 9,
        icon: ne,
    },
];
