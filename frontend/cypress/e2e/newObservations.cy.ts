/**
 * Tests adding new observation, one form field at the time.
 * Checks for erorr messages and if they dissappear when its been filled out
 */
describe("Add new observation", () => {
    it("Add new observation", () => {
        cy.visit("http://localhost:5173/project2#/fungi/1");
        cy.get('[data-testid="AddIcon"]').click(); // clicks on new observation button

        // Tests only filling in date
        cy.get(
            ".css-1cqcnnz-MuiDialogContent-root > .MuiBox-root > .MuiButtonBase-root"
        ).click();
        cy.contains("Vennligst velg en gyldig dato");
        cy.get(".MuiInputAdornment-root > .MuiButtonBase-root").click();
        cy.get('[data-timestamp="1699484400000"]').click();

        // And name
        cy.contains("#navn-helper-text", "Vennligst fyll inn ditt navn");
        cy.get("#navn").type("Randi Berg");
        cy.contains("#navn-helper-text", "Vennligst fyll inn ditt navn").should(
            "not.exist"
        );

        // And description
        cy.contains(
            "#beskrivelse-helper-text",
            "Vennligst fyll inn en beskrivelse"
        );
        cy.get("#beskrivelse").type(
            "Denne er god i suppe, fant den i hagen hehe klem Randi"
        );
        cy.contains(
            "#beskrivelse-helper-text",
            "Vennligst fyll inn en beskrivelse"
        ).should("not.exist");

        // And map
        cy.contains(
            ".MuiDialogContentText-root",
            "* Vennligst velg et observasjonssted i Norge eller Svalbard:"
        );
        cy.get(".css-1vdcpup > .MuiBox-root > .MuiButtonBase-root").click();
        cy.contains(
            "* Vennligst velg et observasjonssted i Norge eller Svalbard:"
        );

        // Submits
        cy.get(
            ".css-1cqcnnz-MuiDialogContent-root > .MuiBox-root > .MuiButtonBase-root"
        ).click();
        cy.get(".css-qsfli3-MuiButtonBase-root-MuiIconButton-root").click();

        // Checks that the most recent observations is from Randi Berg on 09.11.2023
        cy.contains(":nth-child(1)", "Randi Berg");
        cy.contains(":nth-child(1)", "09.11.2023");
    });
});
