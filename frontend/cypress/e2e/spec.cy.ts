/**
 * Tests adding new observation
 */
describe("Add new observation", () => {
    it("Add new observation", () => {
        cy.visit("http://localhost:5173/project2#/fungi/1");
        cy.get('[data-testid="AddIcon"]').click(); // clicks on new observation button
        cy.get(".MuiInputAdornment-root > .MuiButtonBase-root").click();
        cy.get('[data-timestamp="1699484400000"]').click(); // clicks date 09/11/2023
        cy.get("#navn").type("Randi Berg");
        cy.get("#beskrivelse").type(
            "Denne er god i suppe, fant den i hagen :3"
        );
        // Tries to submit without picking a place on the map:
        cy.get(
            ".css-1cqcnnz-MuiDialogContent-root > .MuiBox-root > .MuiButtonBase-root"
        ).click();
        // Checks if this returns error message "* Vennligst velg et observasjonssted i Norge eller Svalbard:"
        cy.contains(
            ".MuiDialogContentText-root",
            "* Vennligst velg et observasjonssted i Norge eller Svalbard:"
        );
        // Sets location to current location
        cy.get(".css-1vdcpup > .MuiBox-root > .MuiButtonBase-root").click();
        cy.get(
            ".css-1cqcnnz-MuiDialogContent-root > .MuiBox-root > .MuiButtonBase-root"
        ).click();
        // Checks that the most recent observations is from Randi Berg on 09.11.2023
        cy.contains(":nth-child(1)", "Randi Berg");
        cy.contains(":nth-child(1)", "09.11.2023");
    });
});

/**
 * Tests the searchbar, filter-buttons and sorting
 */
describe("Searchresults", () => {
    /**
     * Test if "se alle" button on landing page returns searchResult with 336 fungi
     */
    it("Display all fungi", () => {
        cy.visit("http://localhost:5173/project2");
        cy.contains("Se alle").click();
        cy.contains(".css-8mckkc", "Søket fant 336 sopper");
    });

    /**
     * Test if filtering on "korallsopper" returns "broket korallsopp first"
     */
    it("Uses filter genus button", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");
        cy.contains("Slekt er").click();
        cy.get('[data-value="Korallsopper"]').click();
        cy.contains(":nth-child(1)", "Broket korallsopp");
    });

    /**
     * Test if filtering on risk "EN" returns fungi with risk level EN
     */
    it("Uses filter risk button", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");
        cy.contains("Risikonivå er").click(); // click "Risiko er Alle
        cy.get('[data-value="EN"]').click(); // click "EN"
        cy.contains(":nth-child(1)", "Gullskjellet slørsopp");
    });
    /**
     * Test if sorting from Å-A returns "Vårluthette"
     */
    it("Uses sort button", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");
        cy.contains("Sorter på").click();
        cy.get('[data-value="Navn Å-A"]').click();
        cy.contains(":nth-child(1)", "Vårluthette");
    });
});
