/**
 * Tests "se alle", filter-buttons and sorting
 */
describe("Searchresults", () => {
    // Test if "se alle" button on landing page returns searchResult with 336 fungi
    it("Display all fungi", () => {
        cy.visit("http://localhost:5173/project2");
        cy.contains("Se alle").click();
        cy.contains(".css-8mckkc", "Søket fant 336 sopper");
    });

    // Test if filtering on "korallsopper" returns "broket korallsopp first"
    it("Uses filter genus button", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");
        cy.contains("Slekt er").click();
        cy.get('[data-value="Korallsopper"]').click();
        cy.contains(":nth-child(1)", "Broket korallsopp");
    });

    // Test if filtering on risk "EN" returns fungi with risk level EN
    it("Uses filter risk button", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");
        cy.contains("Risikonivå er").click(); // click "Risiko er Alle
        cy.get('[data-value="EN"]').click(); // click "EN"
        cy.contains(":nth-child(1)", "Gullskjellet slørsopp");
    });

    // Test if sorting from Å-A returns "Vårluthette"
    it("Uses sort button", () => {
        cy.visit("http://localhost:5173/project2#/searchresults");
        cy.contains("Sorter på").click();
        cy.get('[data-value="Navn Å-A"]').click();
        cy.contains(":nth-child(1)", "Vårluthette");
    });
});
