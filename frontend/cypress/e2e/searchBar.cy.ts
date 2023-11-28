/**
 * Tests searching for fungi
 */
describe("Search for fungi", () => {
    it("Search for fungi", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");

        // searching for "broket" should return one fungi; broket korallsopp
        cy.get(".css-1m4e04b > .MuiBox-root > .MuiFormControl-root").type(
            "broket"
        );
        cy.get('[data-testid="searchConfirmButton"]').click();
        cy.contains("Søket fant 1 sopp");
        cy.contains(".MuiTypography-h6", "Broket korallsopp");

        // reset filter/search
        cy.get(".MuiButtonGroup-firstButton").click();

        // searching for gyllen should return two fungi
        cy.get(".css-1m4e04b > .MuiBox-root > .MuiFormControl-root").type(
            "gyllen"
        );
        cy.get('[data-testid="searchConfirmButton"]').click();
        cy.contains("Søket fant 2 sopper");
        cy.contains("Gyllenbrun slørsopp");
        cy.contains("Gyllenkantslørsopp");

        // reset filter/search
        cy.get(".MuiButtonGroup-firstButton").click();

        // searching for oliven should return four fungi
        cy.get(".css-1m4e04b > .MuiBox-root > .MuiFormControl-root").type(
            "oliven"
        );
        cy.get('[data-testid="searchConfirmButton"]').click();
        cy.contains("Søket fant 4 sopper");
        cy.contains("Oliven slimslørsopp");
        cy.contains("Rødoliven slørsopp");
        cy.contains("Oliven rådyrslørsopp");
        cy.contains("Olivenbrun luthette");
        // filtering on Hettesopper should leave only one
        cy.contains("Slekt er").click();
        cy.get('[data-value="Hettesopper"]').click();
        cy.contains("Søket fant 1 sopp");
        cy.contains("Olivenbrun luthette");
    });
});
